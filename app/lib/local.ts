import { AVATARS, GRADES } from "./players";
import { type Progress, cleanProgress } from "./progress";

/**
 * SQLite に保存するようになる前の、ブラウザの中の記録。
 * パスキーを決めたときにサーバへ引きつぎ、引きつげたらブラウザからは消す。
 */
export type LocalPlayer = { id: string; name: string; avatar: number; grade?: number };

const PLAYERS_KEY = "nigate-janai:players";
/** プレイヤーを選ぶ機能ができる前の記録。最初に作ったプレイヤーが引きつぐ */
const LEGACY_KEY = "nigate-syakaika:v1";
const progressKey = (id: string) => `nigate-janai:prefectures:${id}`;

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

const isLocalPlayer = (value: unknown): value is LocalPlayer => {
  if (typeof value !== "object" || value === null) return false;
  const { id, name, avatar, grade } = value as Record<string, unknown>;
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    typeof avatar === "number" &&
    AVATARS.includes(avatar) &&
    (grade === undefined || (typeof grade === "number" && GRADES.includes(grade)))
  );
};

export function loadLocalPlayers(): LocalPlayer[] {
  const data = read(PLAYERS_KEY);
  return Array.isArray(data) ? data.filter(isLocalPlayer) : [];
}

export const loadLocalProgress = (id: string): Progress => cleanProgress(read(progressKey(id)));

export function forgetLocalPlayer(id: string) {
  try {
    const rest = loadLocalPlayers().filter((p) => p.id !== id);
    if (rest.length > 0) localStorage.setItem(PLAYERS_KEY, JSON.stringify(rest));
    else localStorage.removeItem(PLAYERS_KEY);
    localStorage.removeItem(progressKey(id));
  } catch {}
}

export const loadLegacyProgress = (): Progress => cleanProgress(read(LEGACY_KEY));

export function forgetLegacyProgress() {
  try {
    localStorage.removeItem(LEGACY_KEY);
  } catch {}
}

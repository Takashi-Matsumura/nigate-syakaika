import { PREFECTURES, TOTAL } from "../data/prefectures";

export type Progress = {
  /** 「わかった」になった都道府県コード */
  collected: number[];
  bestStreak: number;
};

/** プレイヤーを選ぶ機能ができる前の記録。最初に作ったプレイヤーが引きつぐ */
const LEGACY_KEY = "nigate-syakaika:v1";
const keyFor = (playerId: string) => `nigate-janai:prefectures:${playerId}`;
export const EMPTY_PROGRESS: Progress = { collected: [], bestStreak: 0 };

export function loadProgress(playerId: string): Progress {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(keyFor(playerId)) ?? "null");
    if (typeof data !== "object" || data === null) return EMPTY_PROGRESS;
    const { collected, bestStreak } = data as Record<string, unknown>;
    return {
      collected: Array.isArray(collected)
        ? PREFECTURES.map((p) => p.id).filter((id) => collected.includes(id))
        : [],
      bestStreak:
        typeof bestStreak === "number" && Number.isSafeInteger(bestStreak) && bestStreak > 0
          ? bestStreak
          : 0,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveProgress(playerId: string, progress: Progress) {
  try {
    localStorage.setItem(keyFor(playerId), JSON.stringify(progress));
  } catch {
    // 保存できない環境でも、開いているあいだは遊べる
  }
}

export function deleteProgress(playerId: string) {
  try {
    localStorage.removeItem(keyFor(playerId));
  } catch {}
}

export function adoptLegacyProgress(playerId: string) {
  try {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy === null) return;
    localStorage.setItem(keyFor(playerId), legacy);
    localStorage.removeItem(LEGACY_KEY);
  } catch {}
}

/** 「まだ」だった県を、少し間をあけてもう一度出すための予約 */
export type Retry = { id: number; dueTurn: number };

const sample = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

export function pickNext(
  collected: number[],
  retries: Retry[],
  turn: number,
  current: number | null,
): number {
  const due = retries.find((r) => r.dueTurn <= turn && r.id !== current);
  if (due) return due.id;

  const fresh = PREFECTURES.filter(
    (p) => p.id !== current && !collected.includes(p.id) && !retries.some((r) => r.id === p.id),
  );
  if (fresh.length > 0) {
    const easiest = Math.min(...fresh.map((p) => p.level));
    return sample(fresh.filter((p) => p.level === easiest)).id;
  }

  const waiting = retries.find((r) => r.id !== current);
  if (waiting) return waiting.id;

  // 残り1県を「まだ」にした直後は、その県をもう一度
  if (collected.length < TOTAL && current !== null && !collected.includes(current)) return current;

  return sample(PREFECTURES.filter((p) => p.id !== current)).id;
}

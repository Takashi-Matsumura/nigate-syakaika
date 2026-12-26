export type Player = {
  id: string;
  name: string;
  /** アイコンにする都道府県のコード */
  avatar: number;
};

/** 北海道・群馬県・沖縄県。アイコン1つが1人ぶんの登録になる */
export const AVATARS = [1, 10, 47];
export const MAX_NAME_LENGTH = 8;

const KEY = "nigate-janai:players";

const isPlayer = (value: unknown): value is Player => {
  if (typeof value !== "object" || value === null) return false;
  const { id, name, avatar } = value as Record<string, unknown>;
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    typeof avatar === "number" &&
    AVATARS.includes(avatar)
  );
};

export function loadPlayers(): Player[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.filter(isPlayer) : [];
  } catch {
    return [];
  }
}

export function savePlayers(players: Player[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(players));
  } catch {
    // 保存できない環境でも、開いているあいだは遊べる
  }
}

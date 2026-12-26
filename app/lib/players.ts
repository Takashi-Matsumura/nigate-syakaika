export type Player = {
  id: string;
  name: string;
  /** アイコンにする都道府県のコード */
  avatar: number;
  /** 1〜6年生。学年を聞く前に登録した人には無い */
  grade?: number;
};

/** 北海道・群馬県・沖縄県。アイコン1つが1人ぶんの登録になる */
export const AVATARS = [1, 10, 47];
export const MAX_NAME_LENGTH = 8;
export const GRADES = [1, 2, 3, 4, 5, 6];

const KEY = "nigate-janai:players";

const isPlayer = (value: unknown): value is Player => {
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

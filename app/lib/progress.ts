import { PREFECTURES, TOTAL } from "../data/prefectures.ts";

export type Progress = {
  /** 「分かった」になった都道府県コード */
  collected: number[];
  bestStreak: number;
};

export const EMPTY_PROGRESS: Progress = { collected: [], bestStreak: 0 };

/** 外から来た値を、正しい進み具合だけにする */
export function cleanProgress(value: unknown): Progress {
  if (typeof value !== "object" || value === null) return EMPTY_PROGRESS;
  const { collected, bestStreak } = value as Record<string, unknown>;
  return {
    collected: Array.isArray(collected)
      ? PREFECTURES.map((p) => p.id).filter((id) => collected.includes(id))
      : [],
    bestStreak:
      typeof bestStreak === "number" && Number.isSafeInteger(bestStreak) && bestStreak > 0
        ? bestStreak
        : 0,
  };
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

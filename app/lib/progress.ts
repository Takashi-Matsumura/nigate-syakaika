import { LESSONS, type Lesson, type LessonId, type Question } from "../data/lessons.ts";
import type { Seen } from "./flash.ts";

export type Progress = {
  /** 「分かった」になった問題の id */
  collected: number[];
  bestStreak: number;
  /** フラッシュ英単語で、単語ごとに見た回数 */
  seen?: Seen;
};

export const EMPTY_PROGRESS: Progress = { collected: [], bestStreak: 0 };

/** 記録は教材ごとに分ける */
const keyOf = (lesson: LessonId) => `nigate-janai:${lesson}`;

const cleanSeen = (lesson: LessonId, seen: Record<string, unknown>): Seen =>
  Object.fromEntries(
    LESSONS[lesson].questions
      .map(({ id }) => [id, seen[id]] as const)
      .filter((entry): entry is [number, number] => Number.isSafeInteger(entry[1]) && (entry[1] as number) > 0),
  );

/** 保存されていた値を、正しい進み具合だけにする */
function cleanProgress(lesson: LessonId, value: unknown): Progress {
  if (typeof value !== "object" || value === null) return EMPTY_PROGRESS;
  const { collected, bestStreak, seen } = value as Record<string, unknown>;
  return {
    collected: Array.isArray(collected)
      ? LESSONS[lesson].questions.map((q) => q.id).filter((id) => collected.includes(id))
      : [],
    bestStreak:
      typeof bestStreak === "number" && Number.isSafeInteger(bestStreak) && bestStreak > 0
        ? bestStreak
        : 0,
    ...(typeof seen === "object" && seen !== null && { seen: cleanSeen(lesson, seen as Record<string, unknown>) }),
  };
}

export function loadProgress(lesson: LessonId): Progress {
  try {
    return cleanProgress(lesson, JSON.parse(localStorage.getItem(keyOf(lesson)) ?? "null"));
  } catch {
    return EMPTY_PROGRESS;
  }
}

/** 今の学年で出る問題の中で、見つけた数。ほかの学年の問題の記録は、消さずに残っている */
export function countFound({ id, questions }: Lesson) {
  const { collected } = loadProgress(id);
  return questions.filter((q) => collected.includes(q.id)).length;
}

/** 保存できなければ false */
export function saveProgress(lesson: LessonId, progress: Progress): boolean {
  try {
    localStorage.setItem(keyOf(lesson), JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

/** すべての教材の記録を消す */
export function deleteProgress() {
  try {
    for (const { id } of Object.values(LESSONS)) localStorage.removeItem(keyOf(id));
  } catch {}
}

/** 「まだ」だった問題を、少し間をあけてもう一度出すための予約 */
export type Retry = { id: number; dueTurn: number };

const sample = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

export function pickNext(
  questions: Question[],
  collected: number[],
  retries: Retry[],
  turn: number,
  current: number | null,
): number {
  const due = retries.find((r) => r.dueTurn <= turn && r.id !== current);
  if (due) return due.id;

  const fresh = questions.filter(
    (q) => q.id !== current && !collected.includes(q.id) && !retries.some((r) => r.id === q.id),
  );
  if (fresh.length > 0) {
    const easiest = Math.min(...fresh.map((q) => q.level));
    return sample(fresh.filter((q) => q.level === easiest)).id;
  }

  const waiting = retries.find((r) => r.id !== current);
  if (waiting) return waiting.id;

  // 残り1問を「まだ」にした直後は、その問題をもう一度
  if (current !== null && !collected.includes(current)) return current;

  return sample(questions.filter((q) => q.id !== current)).id;
}

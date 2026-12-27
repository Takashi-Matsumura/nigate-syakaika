import type { Question } from "../data/lessons.ts";

/** 単語ごとの、見た回数 */
export type Seen = Record<number, number>;

/** 1枚のカード。2周目は、意味を出す前に「なんだっけ？」の間をあける */
export type Card = { question: Question; recall: boolean };

export const DECK_SIZE = 10;
/** 新しい単語が残っているあいだも、前に会った単語をまぜる数 */
const AGAIN = 3;

export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** 次の1セット。新しい単語に、見た回数の少ない単語をまぜる */
export function pickDeck(questions: Question[], seen: Seen): Question[] {
  const fresh = shuffle(questions.filter(({ id }) => !seen[id]));
  const met = shuffle(questions.filter(({ id }) => seen[id])).toSorted((a, b) => seen[a.id] - seen[b.id]);
  const again = Math.max(Math.min(AGAIN, met.length), DECK_SIZE - fresh.length);
  return shuffle([...met.slice(0, again), ...fresh.slice(0, DECK_SIZE - Math.min(again, met.length))]);
}

/** 同じ単語を2周する。1周目の最後と2周目の最初が、同じ単語にならないようにする */
export function cardsOf(deck: Question[]): Card[] {
  const second = shuffle(deck);
  if (second.length > 1 && second[0] === deck.at(-1)) second.push(second.shift()!);
  return [
    ...deck.map((question) => ({ question, recall: false })),
    ...second.map((question) => ({ question, recall: true })),
  ];
}

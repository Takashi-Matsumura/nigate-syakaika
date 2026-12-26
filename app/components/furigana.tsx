import { createContext, useContext } from "react";
import { canRead } from "../lib/kanji";

/** 遊んでいる人の学年。0 のあいだは、すべての漢字にふりがなをつける */
export const GradeContext = createContext(0);

/**
 * 「{私|わたし}の{!那覇市|なはし}」のような文を、ふりがなつきで表示する。
 * ふつうの言葉は、その学年までに習わない漢字があるときだけ。! のついた固有名詞はかならずつける。
 */
export function Furigana({ text }: { text: string }) {
  const grade = useContext(GradeContext);

  return text.split(/(\{!?[^|{}]+\|[^|{}]+\})/).map((part, i) => {
    const match = /^\{(!?)(.+)\|(.+)\}$/.exec(part);
    if (!match) return part;
    const [, always, word, kana] = match;
    if (!always && canRead(word, grade)) return word;
    return (
      <ruby key={i}>
        {word}
        <rt>{kana}</rt>
      </ruby>
    );
  });
}

/** 読み上げ用に、ふりがなの印を取りのぞく */
export const plainText = (text: string) => text.replace(/\{!?([^|{}]+)\|[^|{}]+\}/g, "$1");

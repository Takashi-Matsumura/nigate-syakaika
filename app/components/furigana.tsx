/** 「{私|わたし}の地図」のように書くと、「私」にふりがなをつけて表示する */
export function Furigana({ text }: { text: string }) {
  return text.split(/(\{[^|{}]+\|[^|{}]+\})/).map((part, i) => {
    const match = /^\{(.+)\|(.+)\}$/.exec(part);
    return match ? (
      <ruby key={i}>
        {match[1]}
        <rt>{match[2]}</rt>
      </ruby>
    ) : (
      part
    );
  });
}

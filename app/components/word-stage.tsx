import { useContext, useEffect } from "react";
import { speak, stopSpeaking } from "../lib/speech";
import { GradeContext } from "./furigana";
import { Burst, type StageProps } from "./japan-stage";
import { WordPicture, hasPicture } from "./word-picture";

/** 音が出ているスピーカー */
const Speaker = () => (
  <g className="picture">
    <path fill="var(--sun)" d="M10 36h18l24-20v68L28 64H10z" />
    <path fill="none" strokeWidth="6" d="M64 38q8 12 0 24M76 26q18 24 0 48" />
  </g>
);

/** 英単語の問題。音だけを聞かせて、答え合わせで絵を見せる。「私の単語」では表にならび、押すと音が出る */
export function WordStage({ lesson, questions, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const word = question?.name;
  const grade = useContext(GradeContext);

  // 問題が出たときと、答えを見たときに、自動で読み上げる
  useEffect(() => {
    if (!word) return;
    speak(word, grade);
    return stopSpeaking;
  }, [word, grade, questionKey, revealed]);

  if (!question || !word)
    return (
      <ul className="word-table" aria-label={`英単語の表。${collected.length}この単語が見えている`}>
        {lesson.groups.flatMap((g) => questions.filter((q) => q.group === g.id)).map(({ id, name, group, sentence }) => (
          <li key={id} data-sentence={sentence}>
            {collected.includes(id) ? (
              <button
                type="button"
                lang="en"
                onClick={() => speak(name, grade)}
                style={{ color: lesson.groups.find((g) => g.id === group)!.color }}
              >
                {hasPicture(name) && (
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <WordPicture word={name} />
                  </svg>
                )}
                {name}
              </button>
            ) : (
              <span className="sr-only">まだ見つけていないよ</span>
            )}
          </li>
        ))}
      </ul>
    );

  const showPicture = revealed && hasPicture(word);
  return (
    <button type="button" className="listen" onClick={() => speak(word, grade)} aria-label="もう一度聞く">
      <svg className="stage-svg question-card" data-revealed={revealed} viewBox="-20 -20 240 240" aria-hidden="true">
        <g key={questionKey} className="silhouette-in">
          <rect className="symbol-cell" data-done="true" width={200} height={200} rx={36} />
          <g transform={showPicture ? "translate(30 18) scale(1.4)" : "translate(45 24) scale(1.1)"}>
            {showPicture ? <WordPicture word={word} /> : <Speaker />}
          </g>
          <text className="listen-label" x={100} y={181} textAnchor="middle">
            もういちどきく
          </text>
          {celebrate > 0 && (
            <g transform="translate(100 100) scale(.3)">
              <Burst x={0} y={0} power={celebrate} />
            </g>
          )}
        </g>
      </svg>
    </button>
  );
}

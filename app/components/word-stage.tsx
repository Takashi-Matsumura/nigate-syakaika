import { useContext, useEffect } from "react";
import { speak, stopSpeaking } from "../lib/speech";
import { GradeContext } from "./furigana";
import { Burst, type StageProps } from "./japan-stage";
import { WordPicture, hasPicture } from "./word-picture";

const COLUMNS = 9;
const CELL = 100;

/** 音が出ているスピーカー */
const Speaker = () => (
  <g className="picture">
    <path fill="var(--sun)" d="M10 36h18l24-20v68L28 64H10z" />
    <path fill="none" strokeWidth="6" d="M64 38q8 12 0 24M76 26q18 24 0 48" />
  </g>
);

/** 英単語の問題。音だけを聞かせて、答え合わせで絵を見せる。「私の単語」では表にならぶ */
export function WordStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const word = question?.name;
  const grade = useContext(GradeContext);

  // 問題が出たときと、答えを見たときに、自動で読み上げる
  useEffect(() => {
    if (!word) return;
    speak(word, grade);
    return stopSpeaking;
  }, [word, grade, questionKey, revealed]);

  if (!question || !word) {
    const rows = Math.ceil(lesson.questions.length / COLUMNS);
    return (
      <svg
        className="stage-svg"
        viewBox={`0 0 ${COLUMNS * CELL} ${rows * CELL}`}
        role="img"
        aria-label={`英単語の表。${collected.length}この単語が見えている`}
      >
        {lesson.questions.map(({ id, name, group }, i) => {
          const done = collected.includes(id);
          return (
            <g key={id} transform={`translate(${(i % COLUMNS) * CELL} ${Math.floor(i / COLUMNS) * CELL})`}>
              <title>{done ? name : "まだ見つけていないよ"}</title>
              <rect className="symbol-cell" data-done={done} x={5} y={5} width={90} height={90} rx={18} />
              {done &&
                (hasPicture(name) ? (
                  <g transform="translate(18 18) scale(.64)">
                    <WordPicture word={name} />
                  </g>
                ) : (
                  <text
                    className="word-cell"
                    x={50}
                    y={56}
                    textAnchor="middle"
                    style={{ fill: lesson.groups.find((g) => g.id === group)!.color }}
                    textLength={name.length > 7 ? 80 : undefined}
                    lengthAdjust="spacingAndGlyphs"
                  >
                    {name}
                  </text>
                ))}
            </g>
          );
        })}
      </svg>
    );
  }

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

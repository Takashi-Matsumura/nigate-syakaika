import { useState } from "react";
import { IT_WORDS } from "../data/it-words";
import { ItScene } from "./it-scene";
import { Burst, type StageProps } from "./japan-stage";

/** ITワードの問題。たとえの絵を動かして見せ、答え合わせで本当の場面の絵に変える。押すと、もう一度動く */
export function ItStage({ lesson, questions, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const [replay, setReplay] = useState(0);

  if (!question)
    return (
      <ul className="word-table it-table" aria-label={`ITワードの表。${collected.length}この言葉が見えている`}>
        {questions.map(({ id, name, group }) => (
          <li key={id}>
            {collected.includes(id) ? (
              <span style={{ color: lesson.groups.find((g) => g.id === group)!.color }}>
                <svg viewBox="0 0 200 160" aria-hidden="true">
                  <ItScene id={id} real={false} move={false} />
                </svg>
                {name}
              </span>
            ) : (
              <span className="sr-only">まだ見つけていないよ</span>
            )}
          </li>
        ))}
      </ul>
    );

  const { alt } = IT_WORDS.find(({ id }) => id === question.id)!;
  return (
    <button
      type="button"
      className="listen"
      onClick={() => setReplay(replay + 1)}
      aria-label={`${revealed ? `${question.name}の絵` : alt}。押すと、もう一度動く`}
    >
      <svg className="stage-svg question-card" data-revealed={revealed} viewBox="-20 -20 240 240" aria-hidden="true">
        <g key={questionKey} className="silhouette-in">
          <rect className="symbol-cell" data-done="true" width={200} height={200} rx={28} />
          {/* 動き始めの物が、カードの外に見えないように切り取る */}
          <svg x={3} y={5} width={194} height={155} viewBox="-8 -8 216 172">
            <g key={`${revealed}-${replay}`} className="silhouette-in">
              <ItScene id={question.id} real={revealed} move />
            </g>
          </svg>
          <text className="listen-label" x={100} y={184} textAnchor="middle">
            もういちどみる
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

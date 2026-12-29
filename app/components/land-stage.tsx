import { useState } from "react";
import { LANDS } from "../data/lands";
import { Furigana } from "./furigana";
import { Burst, type StageProps } from "./japan-stage";
import { LAND_SCENES } from "./land-scenes";

const Scene = ({ id, after, move }: { id: number; after: boolean; move: boolean }) => (
  <g className="picture it-scene" data-move={move}>
    {LAND_SCENES[id][after ? "after" : "before"]}
  </g>
);

/** 昔の土地の絵を見せ、答え合わせで今の絵に変える。押すと、もう一度動く */
export function LandStage({ lesson, questions, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const [replay, setReplay] = useState(0);

  if (!question)
    return (
      <ul className="word-table it-table" aria-label={`工夫の表。${collected.length}この工夫が見えている`}>
        {questions.map(({ id, group }) => (
          <li key={id}>
            {collected.includes(id) ? (
              <span style={{ color: lesson.groups.find((g) => g.id === group)!.color }}>
                <svg viewBox="-8 -8 216 172" aria-hidden="true">
                  <Scene id={id} after move={false} />
                </svg>
                <b>
                  <Furigana text={LANDS.find((land) => land.id === id)!.title} />
                </b>
              </span>
            ) : (
              <span className="sr-only">まだ見つけていないよ</span>
            )}
          </li>
        ))}
      </ul>
    );

  const { alt } = LANDS.find(({ id }) => id === question.id)!;
  return (
    <button
      type="button"
      className="listen"
      onClick={() => setReplay(replay + 1)}
      aria-label={`${revealed ? alt.after : alt.before}。押すと、もう一度動く`}
    >
      <svg className="stage-svg question-card" data-revealed={revealed} viewBox="-20 -20 240 240" aria-hidden="true">
        <g key={questionKey} className="silhouette-in">
          <rect className="symbol-cell" data-done="true" width={200} height={200} rx={28} />
          <clipPath id="land-frame">
            <rect x={8} y={8} width={184} height={146} rx={21} />
          </clipPath>
          <g clipPath="url(#land-frame)">
            <svg x={8} y={8} width={184} height={146.5} viewBox="-8 -8 216 172">
              <g key={`${revealed}-${replay}`} className="silhouette-in">
                <Scene id={question.id} after={revealed} move />
              </g>
            </svg>
          </g>
          <text className="listen-label" x={100} y={184} textAnchor="middle">
            {revealed ? "いま" : "むかし"}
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

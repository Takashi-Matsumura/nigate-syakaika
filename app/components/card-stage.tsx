import { type ReactNode, useState } from "react";
import { AI_QUESTIONS } from "../data/ai";
import { LANDS } from "../data/lands";
import { AI_SCENES } from "./ai-scenes";
import { Furigana } from "./furigana";
import { Burst, type StageProps } from "./japan-stage";
import { LAND_SCENES } from "./land-scenes";

type Sides<T> = { before: T; after: T };

type CardStageProps = StageProps & {
  items: { id: number; title: string; alt: Sides<string> }[];
  scenes: Record<number, Sides<ReactNode>>;
  /** 絵の下に出す言葉 */
  captions: Sides<string>;
  /** 見つけたものの、読み上げでの呼び名 */
  thing: string;
};

const Scene = ({ scene, move }: { scene: ReactNode; move: boolean }) => (
  <g className="picture it-scene" data-move={move}>
    {scene}
  </g>
);

/** 困りごとや問いの絵を見せ、答え合わせで次の絵に変える。押すと、もう一度動く */
function CardStage(props: CardStageProps) {
  const { lesson, questions, question, questionKey, revealed, celebrate, collected } = props;
  const { items, scenes, captions, thing } = props;
  const [replay, setReplay] = useState(0);

  if (!question)
    return (
      <ul className="word-table it-table" aria-label={`${thing}の表。${collected.length}この${thing}が見えている`}>
        {questions.map(({ id, group }) => (
          <li key={id}>
            {collected.includes(id) ? (
              <span style={{ color: lesson.groups.find((g) => g.id === group)!.color }}>
                <svg viewBox="-8 -8 216 172" aria-hidden="true">
                  <Scene scene={scenes[id].after} move={false} />
                </svg>
                <b>
                  <Furigana text={items.find((item) => item.id === id)!.title} />
                </b>
              </span>
            ) : (
              <span className="sr-only">まだ見つけていないよ</span>
            )}
          </li>
        ))}
      </ul>
    );

  const { alt } = items.find(({ id }) => id === question.id)!;
  const side = revealed ? "after" : "before";
  return (
    <button
      type="button"
      className="listen"
      onClick={() => setReplay(replay + 1)}
      aria-label={`${alt[side]}。押すと、もう一度動く`}
    >
      <svg className="stage-svg question-card" data-revealed={revealed} viewBox="-20 -20 240 240" aria-hidden="true">
        <g key={questionKey} className="silhouette-in">
          <rect className="symbol-cell" data-done="true" width={200} height={200} rx={28} />
          <clipPath id="card-frame">
            <rect x={8} y={8} width={184} height={146} rx={21} />
          </clipPath>
          <g clipPath="url(#card-frame)">
            <svg x={8} y={8} width={184} height={146.5} viewBox="-8 -8 216 172">
              <g key={`${revealed}-${replay}`} className="silhouette-in">
                <Scene scene={scenes[question.id][side]} move />
              </g>
            </svg>
          </g>
          <text className="listen-label" x={100} y={184} textAnchor="middle">
            {captions[side]}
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

/** 昔の土地の絵と、今の絵 */
export const LandStage = (props: StageProps) => (
  <CardStage {...props} items={LANDS} scenes={LAND_SCENES} captions={{ before: "むかし", after: "いま" }} thing="工夫" />
);

/** AIの役になって考える絵と、その答えの絵 */
export const AiStage = (props: StageProps) => {
  const mine = props.question?.group === "people";
  return (
    <CardStage {...props} items={AI_QUESTIONS} scenes={AI_SCENES} captions={mine ? { before: "きみなら？", after: "こたえの れい" } : { before: "きみが AIなら？", after: "AIの こたえ" }} thing="AIメモ" />
  );
};

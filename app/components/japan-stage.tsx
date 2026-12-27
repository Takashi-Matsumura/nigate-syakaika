import type { CSSProperties } from "react";
import mapData from "../data/map.json";
import type { Lesson, Question } from "../data/lessons";
import { PREFECTURES } from "../data/prefectures";

type Shape = { map: string; silhouette: string; box: number[]; center: number[] };
const shapes = mapData.shapes as Record<string, Shape>;
export function shapeOf(id: number) {
  return shapes[id];
}

const { width: W, height: H, inset, lake } = mapData;
const SHIGA = 25;

export const mapSize = { width: W, height: H };

/** 沖縄・奄美の別わくの線 */
export const InsetLine = () => (
  <path className="inset-line" d={`M0,${inset[1]}H${inset[0]}V0`} />
);

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** シルエットを画面の中央いっぱいに広げる変形。外すと地図上の本来の位置にもどる */
function enlarged({ box: [x1, y1, x2, y2] }: Shape) {
  const scale = Math.min(680 / (x2 - x1), 660 / (y2 - y1));
  const x = W / 2 - (scale * (x1 + x2)) / 2;
  const y = H / 2 - (scale * (y1 + y2)) / 2;
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

/** 地図の上で小さくて見つけにくい県か */
const isSmall = ({ box: [x1, y1, x2, y2] }: Shape) => Math.max(x2 - x1, y2 - y1) < 75;

export function Burst({ x, y, power }: { x: number; y: number; power: number }) {
  const count = Math.min(10 + power * 4, 50);
  const reach = Math.min(90 + power * 18, 270);
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const distance = reach * (0.55 + ((i * 37) % 45) / 100);
        return (
          <circle
            key={i}
            className="burst"
            r={6 + ((i * 7) % 6)}
            style={vars({
              "--x": `${Math.cos(angle) * distance}px`,
              "--y": `${Math.sin(angle) * distance}px`,
              fill: `var(--burst-${i % 4})`,
            })}
          />
        );
      })}
    </g>
  );
}

export type StageProps = {
  lesson: Lesson;
  /** 練習しているまとまりの問題 */
  questions: Question[];
  /** null のときは「私の地図」 */
  question: Question | null;
  questionKey: number;
  revealed: boolean;
  /** 「分かった」のときの、連続正解数。それ以外は 0 */
  celebrate: number;
  collected: number[];
};

export function JapanStage({ question, questionKey, revealed, celebrate, collected }: StageProps) {
  const shape = question && shapes[question.id];
  const showMap = !question || revealed;

  return (
    <svg
      className="stage-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        !question
          ? `日本地図。${collected.length}この都道府県に色がついている`
          : revealed
            ? `日本地図の中の${question.name}`
            : "ある都道府県のシルエット"
      }
    >
      <g className="map" data-visible={showMap}>
        {PREFECTURES.map((pref) => {
          const done = collected.includes(pref.id);
          return (
            <path
              key={pref.id}
              className="pref"
              d={shapes[pref.id].map}
              style={done ? { fill: `var(--region-${pref.region})` } : undefined}
            >
              {!question && <title>{done ? pref.name : "まだ見つけていないよ"}</title>}
            </path>
          );
        })}
        <path className="lake" d={lake} />
        <InsetLine />
      </g>

      {question && shape && (
        <g key={questionKey} className="silhouette-in">
          {revealed && (
            <circle
              className="ping"
              cx={shape.center[0]}
              cy={shape.center[1]}
              r={46}
            />
          )}
          <g
            className="silhouette"
            style={{ transform: revealed ? "translate(0px, 0px) scale(1)" : enlarged(shape) }}
          >
            <path
              className="silhouette-shape"
              d={shape.silhouette}
              style={celebrate ? { fill: `var(--region-${question.group})` } : undefined}
              data-revealed={revealed}
            />
            {question.id === SHIGA && <path className="lake" d={lake} />}
          </g>
          {revealed && isSmall(shape) && (
            <circle className="marker" cx={shape.center[0]} cy={shape.center[1]} r={52} />
          )}
          {celebrate > 0 && <Burst x={shape.center[0]} y={shape.center[1]} power={celebrate} />}
        </g>
      )}
    </svg>
  );
}

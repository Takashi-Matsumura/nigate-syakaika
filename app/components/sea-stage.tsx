import seaData from "../data/seas.json";
import { SEAS } from "../data/seas";
import { Burst, type StageProps } from "./japan-stage";

/** view は問題のときに見せる広さ。small は、日本全体の地図では見えないほど小さいもの */
type Shape = { d: string; center: number[]; view: number; small: boolean };
const shapes = seaData.shapes as Record<string, Shape>;

const { width: W, height: H } = seaData;

/** その場所を大きくする変形。外すと日本全体にもどる */
function zoomed({ center: [x, y], view }: Shape) {
  if (view >= W) return "translate(0px, 0px) scale(1)";
  const scale = Math.min(W, H) / view;
  return `translate(${W / 2 - scale * x}px, ${H / 2 - scale * y}px) scale(${scale})`;
}

/** 海の形は陸の下に、島や半島は陸の上にかく */
const isWater = (id: number) => ["sea", "bay"].includes(SEAS.find((place) => place.id === id)!.kind);

function Place({ id, className, color }: { id: number; className: string; color?: string }) {
  const { d, center, small } = shapes[id];
  return (
    <>
      <path
        className={className}
        data-water={isWater(id)}
        d={d}
        style={color ? { fill: color, stroke: color } : undefined}
      />
      {small && (
        <path
          className={`${className} halo`}
          d={`M${center.join(",")}h0`}
          style={color ? { stroke: color } : undefined}
        />
      )}
    </>
  );
}

/** 海・島・半島の問題。東西南北のはしの島まで入る、広い地図を使う */
export function SeaStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const shape = question && shapes[question.id];
  const colorOf = (group: string) => lesson.groups.find((g) => g.id === group)!.color;

  const found = question ? [] : lesson.questions.filter((q) => collected.includes(q.id));
  const places = (water: boolean) => (
    <>
      {found
        .filter((q) => isWater(q.id) === water)
        .map((q) => (
          <g key={q.id}>
            <title>{q.name}</title>
            <Place id={q.id} className="found" color={colorOf(q.group)} />
          </g>
        ))}
      {question && isWater(question.id) === water && (
        <Place
          id={question.id}
          className="target"
          color={celebrate ? colorOf(question.group) : undefined}
        />
      )}
    </>
  );

  return (
    <svg
      className="stage-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        !question
          ? `日本とまわりの海の地図。${collected.length}この場所に色がついている`
          : revealed
            ? `日本とまわりの海の地図の中の${question.name}`
            : "日本とまわりの海の地図の一か所が、赤く示されている"
      }
    >
      <g
        key={questionKey}
        className="landforms"
        style={{ transform: shape && !revealed ? zoomed(shape) : "translate(0px, 0px) scale(1)" }}
      >
        {places(true)}
        <path className="lowland coastline" d={seaData.land} />
        {places(false)}

        {shape && revealed && (
          <circle className="ping" cx={shape.center[0]} cy={shape.center[1]} r={60} />
        )}
        {shape && celebrate > 0 && (
          <Burst x={shape.center[0]} y={shape.center[1]} power={celebrate} />
        )}
      </g>
    </svg>
  );
}

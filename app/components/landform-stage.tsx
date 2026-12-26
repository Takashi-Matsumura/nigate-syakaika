import landformData from "../data/landforms.json";
import mapData from "../data/map.json";
import { LANDFORMS } from "../data/landforms";
import { PREFECTURES } from "../data/prefectures";
import { Burst, InsetLine, type StageProps, mapSize, shapeOf } from "./japan-stage";

type Shape = { d: string; box: number[] };
const shapes = landformData.shapes as Record<string, Shape>;

const { width: W, height: H } = mapSize;

const centerOf = ({ box: [x1, y1, x2, y2] }: Shape) => [(x1 + x2) / 2, (y1 + y2) / 2];

/** まわりの県も見えるくらいに、その場所を大きくする変形。外すと日本全体にもどる */
function zoomed(shape: Shape) {
  const [x1, y1, x2, y2] = shape.box;
  const size = Math.min(Math.max((x2 - x1) * 1.7, (y2 - y1) * 1.7, 230), W);
  const scale = Math.min(W, H) / size;
  const [x, y] = centerOf(shape);
  return `translate(${W / 2 - scale * x}px, ${H / 2 - scale * y}px) scale(${scale})`;
}

/** 川は線、ほかは面 */
const Form = ({ id, className, color }: { id: number; className: string; color?: string }) => {
  const line = LANDFORMS.find((form) => form.id === id)!.kind === "river";
  return (
    <path
      className={className}
      data-line={line}
      d={shapes[id].d}
      style={color ? (line ? { stroke: color } : { fill: color, stroke: color }) : undefined}
    />
  );
};

/** 山や川などの問題。地形図の一か所を示す */
export function LandformStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const shape = question && shapes[question.id];
  const colorOf = (group: string) => lesson.groups.find((g) => g.id === group)!.color;

  return (
    <svg
      className="stage-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        !question
          ? `日本の地形図。${collected.length}この場所に色がついている`
          : revealed
            ? `日本の地形図の中の${question.name}`
            : "日本の地形図の一か所が、赤く示されている"
      }
    >
      <g
        key={questionKey}
        className="landforms"
        style={{ transform: shape && !revealed ? zoomed(shape) : "translate(0px, 0px) scale(1)" }}
      >
        {PREFECTURES.map(({ id }) => (
          <path key={id} className="lowland" d={shapeOf(id).map} />
        ))}
        {landformData.relief.map((d, i) => (
          <path key={i} className="relief" d={d} style={{ fill: `var(--relief-${i})` }} />
        ))}
        {PREFECTURES.map(({ id }) => (
          <path key={id} className="border" d={shapeOf(id).map} />
        ))}
        {LANDFORMS.filter((form) => form.kind === "river").map(({ id }) => (
          <Form key={id} id={id} className="stream" />
        ))}
        <path className="lake" d={mapData.lake} />
        <InsetLine />

        {!question &&
          lesson.questions
            .filter((q) => collected.includes(q.id))
            .map((q) => (
              <g key={q.id}>
                <title>{q.name}</title>
                <Form id={q.id} className="found" color={colorOf(q.group)} />
              </g>
            ))}

        {question && shape && (
          <>
            <Form
              id={question.id}
              className="target"
              color={celebrate ? colorOf(question.group) : undefined}
            />
            {revealed && (
              <circle className="ping" cx={centerOf(shape)[0]} cy={centerOf(shape)[1]} r={60} />
            )}
            {celebrate > 0 && (
              <Burst x={centerOf(shape)[0]} y={centerOf(shape)[1]} power={celebrate} />
            )}
          </>
        )}
      </g>
    </svg>
  );
}

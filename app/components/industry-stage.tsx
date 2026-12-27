import { INDUSTRIES, type Industry } from "../data/industries";
import mapData from "../data/map.json";
import { PREFECTURES } from "../data/prefectures";
import { project } from "../lib/map-projection";
import { Burst, InsetLine, type StageProps, mapSize, shapeOf } from "./japan-stage";
import { ProductPicture } from "./product-picture";

const { width: W, height: H } = mapSize;

const pointsOf = (industry: Industry): number[][] =>
  "at" in industry ? industry.at.map(project) : [shapeOf(industry.prefecture).center];

function middleOf(industry: Industry) {
  const xs = pointsOf(industry).map(([x]) => x);
  const ys = pointsOf(industry).map(([, y]) => y);
  const mid = (v: number[]) => (Math.min(...v) + Math.max(...v)) / 2;
  return { x: mid(xs), y: mid(ys), size: Math.max(...xs) - Math.min(...xs) };
}

/** まわりの県も見えるくらいに、その場所を大きくする変形 */
function zoomed(industry: Industry) {
  const { x, y, size } = middleOf(industry);
  const scale = H / Math.max(size * 1.8, 260);
  return `translate(${W / 2 - scale * x}px, ${H / 2 - scale * y}px) scale(${scale})`;
}

/** 県は面、漁港や養殖は点、工業地帯は線 */
function Place({ industry, className, color }: { industry: Industry; className: string; color?: string }) {
  if (!("at" in industry) && (industry.kind === "farm" || className === "target"))
    return (
      <path
        className={className}
        d={shapeOf(industry.prefecture).map}
        style={color ? { fill: color, stroke: color } : undefined}
      />
    );
  const points = pointsOf(industry);
  return (
    <path
      className={`${className} ${points.length > 1 ? "belt" : "spot"}`}
      // 点は、長さのない線の丸いはしでかく。大きくしても太さが変わらない
      d={`M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}${points.length > 1 ? "" : "h0"}`}
      style={color ? { stroke: color } : undefined}
    />
  );
}

/** 産業の問題。作物は絵を見せて県を、漁港と工業は地図の一か所を示して名前をたずねる */
export function IndustryStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const colorOf = (group: string) => lesson.groups.find((g) => g.id === group)!.color;
  const industry = question && INDUSTRIES.find(({ id }) => id === question.id)!;

  if (industry && "product" in industry && !revealed)
    return (
      <svg className="stage-svg" viewBox="-20 -20 240 240" role="img" aria-label={industry.product}>
        <g key={questionKey} className="silhouette-in">
          <rect className="graph-card" width={200} height={200} rx={30} />
          <g transform="translate(40 18) scale(1.2)">
            <ProductPicture name={industry.product} />
          </g>
          <text className="product-name" x={100} y={176} textAnchor="middle">
            {industry.product}
          </text>
        </g>
      </svg>
    );

  const middle = industry && middleOf(industry);
  return (
    <svg
      className="stage-svg industry-map"
      data-revealed={Boolean(question) && revealed}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        !question
          ? `日本地図。${collected.length}この場所に色がついている`
          : revealed
            ? `日本地図の中の${question.name}`
            : "日本地図の一か所が、赤く示されている"
      }
    >
      <g
        key={questionKey}
        className="landforms"
        style={{ transform: industry && !revealed ? zoomed(industry) : "translate(0px, 0px) scale(1)" }}
      >
        {PREFECTURES.map(({ id }) => (
          <path key={id} className="lowland" d={shapeOf(id).map} />
        ))}

        {!question &&
          // 県の面の上に、点と線を重ねる
          INDUSTRIES.filter(({ id }) => collected.includes(id)).map((found) => (
            <g key={found.id}>
              <title>{"product" in found ? `${found.product}：${found.name}` : found.name}</title>
              <Place industry={found} className="found" color={colorOf(found.kind)} />
            </g>
          ))}

        {PREFECTURES.map(({ id }) => (
          <path key={id} className="border" d={shapeOf(id).map} />
        ))}
        <path className="lake" d={mapData.lake} />
        <InsetLine />

        {industry && middle && (
          <>
            <Place industry={industry} className="target" color={celebrate ? colorOf(industry.kind) : undefined} />
            {revealed && <circle className="ping" cx={middle.x} cy={middle.y} r={60} />}
            {celebrate > 0 && <Burst x={middle.x} y={middle.y} power={celebrate} />}
          </>
        )}
      </g>
    </svg>
  );
}

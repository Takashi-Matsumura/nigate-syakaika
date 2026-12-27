import { CLIMATES, CLIMATE_ZONES, type Climate } from "../data/climate";
import { PREFECTURES } from "../data/prefectures";
import { plainText } from "./furigana";
import { Burst, InsetLine, type StageProps, mapSize, shapeOf } from "./japan-stage";

const nameOf = ({ town, zone }: Climate) =>
  `${plainText(town)}：${CLIMATE_ZONES.find(({ id }) => id === zone)!.name}`;

// 地図は scripts/build-map.mjs と同じ図法。沖縄・奄美は左上の別わく
const SCALE = 1000 / (149.1 - 128.1);
const mercator = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = ([lon, lat]: [number, number]) =>
  lat < 30
    ? [14 + (lon - 122.8) * SCALE * 1.35, 14 + (mercator(28.7) - mercator(lat)) * SCALE * 1.35]
    : [(lon - 128.1) * SCALE, (mercator(45.7) - mercator(lat)) * SCALE];

// 教科書の雨温図と同じく、左を気温、右を降水量にする。
// 目もりはどの町でも同じにして、くらべられるようにする
const LEFT = 42;
const RIGHT = 358;
const TOP = 48;
const BOTTOM = 296;
const STEP = (BOTTOM - TOP) / 6;
const MONTH = (RIGHT - LEFT) / 12;
const atTemperature = (t: number) => BOTTOM - ((t + 20) / 10) * STEP;
const atRain = (mm: number) => BOTTOM - (mm / 100) * STEP;
const atMonth = (i: number) => LEFT + MONTH * (i + 0.5);

/** 気温と降水量のグラフ。400×330 */
function ClimateGraph({ climate: { temperature, rain } }: { climate: Climate }) {
  return (
    <g className="climate-graph">
      <rect className="graph-card" width={400} height={330} rx={20} />
      <g className="graph-heading">
        <path className="graph-line" d="M14,21H34" />
        <text x={40} y={26}>
          気温（℃）
        </text>
        <rect className="graph-bar" x={266} y={14} width={12} height={14} rx={2} />
        <text x={386} y={26} textAnchor="end">
          降水量（mm）
        </text>
      </g>
      {Array.from({ length: 7 }, (_, i) => {
        const y = BOTTOM - i * STEP;
        return (
          <g key={i}>
            <path className="graph-grid" data-zero={i === 2 || i === 0} d={`M${LEFT},${y}H${RIGHT}`} />
            <text x={LEFT - 7} y={y + 5} textAnchor="end">
              {i * 10 - 20}
            </text>
            <text x={RIGHT + 7} y={y + 5}>
              {i * 100}
            </text>
          </g>
        );
      })}
      {rain.map((mm, i) => {
        const x = atMonth(i) - 8.5;
        const y = atRain(mm);
        return <path key={i} className="graph-bar" d={`M${x},${BOTTOM}V${y + 3}q0,-3 3,-3h11q3,0 3,3V${BOTTOM}Z`} />;
      })}
      <path
        className="graph-line graph-halo"
        d={temperature.map((t, i) => `${i ? "L" : "M"}${atMonth(i)},${atTemperature(t)}`).join("")}
      />
      <path
        className="graph-line"
        d={temperature.map((t, i) => `${i ? "L" : "M"}${atMonth(i)},${atTemperature(t)}`).join("")}
      />
      {temperature.map((t, i) => (
        <g key={i} className="graph-month">
          <circle className="graph-dot" cx={atMonth(i)} cy={atTemperature(t)} r={4} />
          <text x={atMonth(i)} y={BOTTOM + 20} textAnchor="middle">
            {i + 1}
          </text>
          <rect x={LEFT + MONTH * i} y={TOP} width={MONTH} height={BOTTOM - TOP + 26} fill="transparent">
            <title>{`${i + 1}月　気温 ${t}℃　降水量 ${rain[i]}mm`}</title>
          </rect>
        </g>
      ))}
      <text x={386} y={BOTTOM + 20} textAnchor="end">
        月
      </text>
    </g>
  );
}

/** 気候の問題。「私の地図」では、見つけた町が気候の色の点で地図にのる */
export function ClimateStage({ lesson, question, questionKey, revealed, celebrate, collected }: StageProps) {
  const colorOf = (group: string) => lesson.groups.find((g) => g.id === group)!.color;

  if (!question)
    return (
      <svg
        className="stage-svg"
        viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
        role="img"
        aria-label={`日本地図。${collected.length}この町に点がついている`}
      >
        {PREFECTURES.map(({ id }) => (
          <path key={id} className="pref" d={shapeOf(id).map} />
        ))}
        <InsetLine />
        {CLIMATES.map((climate) => {
          const [cx, cy] = project(climate.at);
          const done = collected.includes(climate.id);
          return (
            <circle
              key={climate.id}
              className="town"
              data-done={done}
              cx={cx}
              cy={cy}
              r={done ? 14 : 7}
              style={done ? { fill: colorOf(climate.zone) } : undefined}
            >
              <title>{done ? nameOf(climate) : "まだ見つけていないよ"}</title>
            </circle>
          );
        })}
      </svg>
    );

  const climate = CLIMATES.find(({ id }) => id === question.id)!;
  return (
    <svg
      className="stage-svg question-card"
      data-revealed={revealed}
      viewBox="-10 -10 420 350"
      role="img"
      aria-label={`${revealed ? nameOf(climate) : "ある町"}の気温と降水量のグラフ。${climate.temperature
        .map((t, i) => `${i + 1}月 ${t}度 ${climate.rain[i]}ミリ`)
        .join("、")}`}
    >
      <g key={questionKey} className="silhouette-in">
        <ClimateGraph climate={climate} />
        {celebrate > 0 && (
          <g transform="translate(200 165) scale(.6)">
            <Burst x={0} y={0} power={celebrate} />
          </g>
        )}
      </g>
    </svg>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { WordPicture } from "./word-picture";

/**
 * 200×160 の中にかく、たとえの絵(like)と、本当の場面の絵(real)。
 * どの絵も「動き終わったところ」をかいておき、共通の動きをつける。動きを止めた端末や表では、そのまま見せる。
 */

type MoveProps = {
  /** どこから来るか。「x y」の形 */
  from: string;
  /** とちゅうで通る所 */
  via?: string;
  /** 動き始めるまでの秒 */
  at?: number;
  children: ReactNode;
};

/** 別の場所から、今の場所へ動いてくる */
const Move = ({ from, via, at = 0, children }: MoveProps) => {
  const [x, y] = from.split(" ").map(Number);
  const [viaX, viaY] = via?.split(" ").map(Number) ?? [x / 2, y / 2];
  return (
    <g
      className="it-move"
      style={{ "--from": `${x}px ${y}px`, "--via": `${viaX}px ${viaY}px`, animationDelay: `${at}s` } as CSSProperties}
    >
      {children}
    </g>
  );
};

/** あとから出てくる */
const Show = ({ at, children }: { at: number; children: ReactNode }) => (
  <g className="it-show" style={{ animationDelay: `${at}s` }}>
    {children}
  </g>
);

const Text = ({ x, y, size = 16, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} fontSize={size} fontWeight="900" textAnchor="middle" fill="var(--ink)" stroke="none">
    {children}
  </text>
);

const Person = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill={color} d="M-16 52V38q0-16 16-16t16 16v14z" />
    <circle fill="var(--relief-0)" r="14" cy="8" />
    <path fill="none" strokeWidth="5" d="M-5 6h.1M5 6h.1" />
  </g>
);

const Robot = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" d="M0-18v-8" />
    <circle fill="var(--coral)" cy="-29" r="4" />
    <rect fill="var(--chara-metal)" x="-20" y="-18" width="40" height="32" rx="8" />
    <path fill="none" strokeWidth="7" d="M-8-4h.1M8-4h.1" />
    <path fill="none" strokeWidth="3" d="M-6 6h12" />
  </g>
);

const Phone = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect fill="var(--ink)" width="60" height="104" rx="10" />
    <rect fill="var(--paper)" x="5" y="9" width="50" height="84" rx="3" stroke="none" />
    {children}
  </g>
);

const Laptop = ({ children }: { children: ReactNode }) => (
  <>
    <rect fill="var(--paper)" x="34" y="14" width="132" height="100" rx="8" />
    <path fill="var(--chara-metal)" d="M20 120h160l8 18H12z" />
    {children}
  </>
);

const Check = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle fill="var(--chara-green)" r="11" />
    <path fill="none" d="m-5 0 4 4 7-8" />
  </g>
);

const Dog = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <WordPicture word="dog" />
  </g>
);

/** 4つに切り分けて送る絵の、1つ分。0〜3 をならべると、山と太陽の絵になる */
const PIECES = ["var(--sea-line)", "var(--sun)", "var(--chara-green)", "var(--chara-orange)"];
const Piece = ({ index }: { index: number }) => (
  <rect fill={PIECES[index]} x={(index % 2) * 24} y={Math.floor(index / 2) * 24} width="24" height="24" strokeWidth="3" />
);

const Books = ({ at }: { at: [number, string, number][] }) =>
  at.map(([x, color, delay]) => (
    <Move key={x} from={`${26 - x} -66`} via={`${70 - x} -84`} at={delay}>
      <rect fill={color} x={x} y="80" width="26" height="22" rx="3" />
      <path fill="none" strokeWidth="3" d={`M${x + 7} 88h12`} />
    </Move>
  ));

const SCENES: Record<number, { like: ReactNode; real: ReactNode }> = {
  // メモリ
  3001: {
    like: (
      <>
        <rect fill="var(--relief-1)" x="8" y="8" width="62" height="136" rx="4" />
        <path fill="none" d="M8 40h62M8 74h62M8 108h62" />
        <path fill="var(--chara-blue)" d="M16 82h10v26H16zM30 86h10v22H30zM46 82h10v26H46z" />
        <path fill="var(--chara-green)" d="M18 116h10v28H18zM36 118h10v26H36z" />
        <path fill="var(--relief-2)" d="M84 102h110v12H84z" />
        <path fill="none" strokeWidth="6" d="M94 116v28M184 116v28" />
        <Books at={[[90, "var(--coral)", 0], [124, "var(--sun)", 0.6], [158, "var(--chara-purple)", 1.2]]} />
      </>
    ),
    real: (
      <>
        <Laptop>
          <rect fill="var(--chara-orange)" x="46" y="26" width="46" height="34" rx="4" />
          <rect fill="var(--chara-blue)" x="108" y="26" width="46" height="34" rx="4" />
          <rect fill="var(--chara-purple)" x="46" y="70" width="46" height="34" rx="4" />
        </Laptop>
        <Move from="0 50">
          <path fill="var(--chara-green)" d="M84 72h104v34H84z" />
          <path fill="var(--ink)" d="M94 80h14v14H94zM118 80h14v14h-14zM142 80h14v14h-14zM166 80h14v14h-14z" />
          <path fill="none" stroke="var(--sun)" strokeWidth="5" strokeDasharray="1 9" d="M92 101h90" />
        </Move>
      </>
    ),
  },
  // センサー
  3002: {
    like: (
      <>
        <rect fill="var(--relief-0)" x="92" y="24" width="100" height="120" />
        <rect fill="var(--ink)" x="106" y="42" width="72" height="102" />
        <Move from="26 0" at={1.1}>
          <rect fill="var(--sea-line)" x="96" y="42" width="18" height="102" />
        </Move>
        <Move from="-26 0" at={1.1}>
          <rect fill="var(--sea-line)" x="170" y="42" width="18" height="102" />
        </Move>
        <rect fill="var(--coral)" x="126" y="12" width="32" height="18" rx="6" />
        <Show at={0.9}>
          <path fill="none" stroke="var(--coral)" d="M116 38q-8 4-12 12M104 32q-14 6-20 22M92 26q-20 8-28 32" />
        </Show>
        <Move from="-22 0">
          <Person x={44} y={92} color="var(--chara-blue)" />
        </Move>
      </>
    ),
    real: (
      <>
        <g className="it-turn">
          <rect fill="var(--ink)" x="34" y="40" width="132" height="76" rx="11" />
        </g>
        <Show at={1}>
          <rect fill="var(--sea-line)" x="46" y="48" width="108" height="60" rx="3" />
          <circle fill="var(--sun)" cx="132" cy="64" r="8" />
          <path fill="var(--chara-green)" d="m46 106 32-36 22 24 14-12 38 24z" />
        </Show>
        <path fill="none" stroke="var(--coral)" d="M22 62q8-32 42-38M54 14l12 9-9 12" />
      </>
    ),
  },
  // パケット
  3011: {
    like: (
      <>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M40 62Q100-20 160 62M40 90h120M40 104q60 72 120 0" />
        <path fill="var(--paper)" d="M4 68 32 42l28 26v48H4zM140 68l28-26 28 26v48h-56z" />
        {[0, 1, 2, 3].map((i) => (
          <Move key={i} from="-136 0" via={["-68 -62", "-68 -34", "-68 38", "-68 4"][i]} at={[0, 0.9, 0.5, 1.4][i]}>
            <g transform="translate(144 66)">
              <Piece index={i} />
            </g>
          </Move>
        ))}
      </>
    ),
    real: (
      <>
        <Phone x={6} y={28}>
          <g transform="translate(6 26)">{[0, 1, 2, 3].map((i) => <Piece key={i} index={i} />)}</g>
        </Phone>
        <Phone x={134} y={28}>
          {[0, 1, 2, 3].map((i) => (
            <Move key={i} from="-128 0" via={["-64 -34", "-64 26", "-64 40", "-64 -10"][i]} at={[0.4, 0, 1.2, 0.8][i]}>
              <g transform="translate(6 26)">
                <Piece index={i} />
              </g>
            </Move>
          ))}
        </Phone>
      </>
    ),
  },
  // クッキー
  3012: {
    like: (
      <>
        <path fill="var(--coral)" d="M112 12h80v20h-80z" />
        <path fill="var(--paper)" stroke="none" d="M128 14h16v16h-16zM160 14h16v16h-16z" />
        <Person x={152} y={56} color="var(--chara-green)" />
        <path fill="var(--relief-2)" d="M108 106h88v38h-88z" />
        <Person x={46} y={92} color="var(--chara-blue)" />
        <Move from="54 -14">
          <rect fill="var(--sun)" x="60" y="104" width="28" height="28" rx="6" />
          <Text x={74} y={125} size={20}>7</Text>
        </Move>
        <Show at={1.8}>
          <path fill="var(--paper)" d="M10 12h92q6 0 6 6v18l16 12-20-4H10q-6 0-6-6V18q0-6 6-6z" />
          <Text x={56} y={34}>またきたね！</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--paper)" x="10" y="10" width="180" height="132" rx="8" />
        <path fill="var(--chara-blue)" d="M10 32V18q0-8 8-8h164q8 0 8 8v14z" />
        <Text x={64} y={58}>おかえり！</Text>
        <path fill="none" strokeWidth="5" d="M26 78h10l12 34h34l10-24H41" />
        <path fill="none" strokeWidth="9" d="M54 126h.1M76 126h.1" />
        <Show at={0.8}>
          <circle fill="var(--coral)" cx="94" cy="80" r="12" />
          <Text x={94} y={86}>2</Text>
        </Show>
        <Move from="0 -40">
          <rect fill="var(--sun)" x="126" y="74" width="46" height="46" rx="8" />
          <Text x={149} y={106} size={26}>7</Text>
        </Move>
      </>
    ),
  },
  // 二段階認証
  3021: {
    like: (
      <>
        <rect fill="var(--relief-2)" x="104" y="10" width="84" height="134" rx="4" />
        <circle fill="var(--sun)" cx="122" cy="80" r="6" />
        <Move from="-46 0">
          <circle fill="var(--sun)" cx="22" cy="46" r="14" />
          <path fill="none" stroke="var(--ink)" strokeWidth="7" d="M38 46h44M70 46v12M80 46v10" />
        </Move>
        <Show at={1}>
          <Check x={158} y={46} />
        </Show>
        <Show at={1.5}>
          <rect fill="var(--paper)" x="8" y="94" width="80" height="34" rx="8" />
          <Text x={48} y={118} size={20}>3 9 5</Text>
        </Show>
        <Show at={2.4}>
          <Check x={158} y={112} />
        </Show>
      </>
    ),
    real: (
      <>
        <Laptop>
          <rect fill="var(--sea-line)" x="46" y="26" width="76" height="28" rx="6" />
          <path fill="none" strokeWidth="8" d="M60 40h.1M76 40h.1M92 40h.1M108 40h.1" />
          <Check x={144} y={40} />
          <rect fill="var(--sea-line)" x="46" y="70" width="76" height="28" rx="6" />
        </Laptop>
        <Show at={1.4}>
          <Text x={84} y={91} size={18}>3 9 5</Text>
        </Show>
        <Show at={2}>
          <Check x={144} y={84} />
        </Show>
        <Move from="50 0">
          <rect fill="var(--ink)" x="146" y="102" width="44" height="50" rx="7" />
          <rect fill="var(--sun)" x="151" y="110" width="34" height="32" rx="3" stroke="none" />
          <Text x={168} y={132}>395</Text>
        </Move>
      </>
    ),
  },
  // 暗号
  3022: {
    like: (
      <>
        <path fill="var(--paper)" d="M14 10h100v46H14z" />
        <Text x={42} y={43} size={30}>い</Text>
        <Text x={86} y={43} size={30}>ぬ</Text>
        <path fill="var(--sun)" d="M14 98h100v46H14z" />
        <Show at={0.6}>
          <path fill="none" stroke="var(--coral)" d="M42 64v24m-7-8 7 8 7-8" />
        </Show>
        <Show at={1}>
          <Text x={42} y={131} size={30}>う</Text>
        </Show>
        <Show at={1.2}>
          <path fill="none" stroke="var(--coral)" d="M86 64v24m-7-8 7 8 7-8" />
        </Show>
        <Show at={1.6}>
          <Text x={86} y={131} size={30}>ね</Text>
        </Show>
        <Move from="26 0" at={1.8}>
          <Person x={160} y={92} color="var(--chara-purple)" />
        </Move>
        <Show at={2.6}>
          <Text x={160} y={76} size={34}>？</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <Phone x={6} y={28}>
          <path fill="none" strokeWidth="7" d="M16 50h.1M26 50h.1M36 50h.1M46 50h.1" />
        </Phone>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M74 80h56" />
        <rect fill="var(--chara-metal)" x="140" y="34" width="52" height="92" rx="6" />
        <path fill="none" d="M150 54h32M150 74h32M150 94h32" />
        <Move from="-22 0">
          <path fill="none" strokeWidth="6" d="M92 72V60q0-12 11-12t11 12v12" />
          <rect fill="var(--sun)" x="84" y="70" width="38" height="32" rx="6" />
          <path fill="none" strokeWidth="6" d="M103 83v6" />
        </Move>
      </>
    ),
  },
  // 機械学習
  3031: {
    like: (
      <>
        {[0, 1, 2].map((i) => (
          <Show key={i} at={i * 0.5}>
            <g transform={`translate(${8 + i * 34} ${8 + i * 6})`}>
              <rect fill={["var(--sea-line)", "var(--sun)", "var(--chara-green)"][i]} width="44" height="44" rx="4" />
              <Dog x={7} y={7} scale={0.3} />
            </g>
          </Show>
        ))}
        <Robot x={150} y={122} />
        <Show at={1.9}>
          <Dog x={16} y={82} scale={0.62} />
        </Show>
        <Show at={2.6}>
          <path fill="var(--paper)" d="M134 26h54q6 0 6 6v26q0 6-6 6h-22l-10 14-4-14h-18q-6 0-6-6V32q0-6 6-6z" />
          <Text x={161} y={52} size={18}>いぬ！</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--ink)" x="14" y="16" width="172" height="124" rx="14" />
        <rect fill="var(--sea-line)" x="28" y="26" width="144" height="104" rx="4" />
        <Dog x={60} y={42} scale={0.8} />
        <Show at={0.8}>
          <path fill="none" stroke="var(--coral)" strokeWidth="6" d="M52 58V38h20M128 38h20v20M148 104v20h-20M72 124H52v-20" />
        </Show>
        <Show at={1.4}>
          <rect fill="var(--sun)" x="114" y="30" width="54" height="26" rx="6" />
          <Text x={141} y={49}>いぬ</Text>
        </Show>
      </>
    ),
  },
  // バグ
  3032: {
    like: (
      <>
        <rect fill="var(--paper)" x="6" y="6" width="188" height="38" rx="8" />
        <path fill="none" d="M20 25h24m-8-7 8 7-8 7M64 25h24m-8-7 8 7-8 7" />
        <rect fill="var(--sun)" stroke="var(--coral)" x="104" y="10" width="38" height="30" rx="6" />
        <path fill="none" stroke="var(--coral)" d="M111 25h24m-8-7 8 7-8 7M168 36V14m-7 8 7-8 7 8" />
        <path fill="none" stroke="var(--ink)" d="M168 36V14m-7 8 7-8 7 8" />
        <path fill="var(--relief-3)" d="M158 90h34v54h-34z" />
        <path fill="none" strokeWidth="3" d="M158 108h34M158 126h34M175 90v18M168 108v18M182 126v18" />
        <path fill="none" d="M104 88V56" />
        <path fill="var(--chara-green)" d="M104 56h24l-7 8 7 8h-24z" />
        <Move from="-104 0">
          <Robot x={132} y={130} />
        </Move>
        <Show at={1.5}>
          <path fill="none" stroke="var(--coral)" strokeWidth="5" d="m146 92-8-12M154 86V74" />
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <path fill="none" stroke="var(--coast)" strokeWidth="7" d="M48 32h56M60 50h44M60 68h26M60 86h60M48 102h30" />
        <Move from="34 -30">
          <path fill="none" strokeWidth="3" d="m100 60-10-7M98 69H86m14 9-10 7m38-25 10-7m-8 16h12m-14 9 10 7M109 54l-5-8m15 8 5-8" />
          <ellipse fill="var(--coral)" cx="114" cy="69" rx="15" ry="17" />
          <path fill="none" strokeWidth="3" d="M114 53v32" />
        </Move>
      </Laptop>
    ),
  },
};

export const hasScene = (id: number) => id in SCENES;

/** move が true のあいだは動き、false なら動き終わったところを見せる */
export function ItScene({ id, real, move }: { id: number; real: boolean; move: boolean }) {
  return (
    <g className="picture it-scene" data-move={move}>
      {SCENES[id][real ? "real" : "like"]}
    </g>
  );
}

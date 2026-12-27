import type { CSSProperties, ReactNode } from "react";
import { WordPicture } from "../word-picture";

/**
 * ITワードの絵の部品。200×160 の中に、たとえの絵(like)と、本当の場面の絵(real)をかく。
 * どの絵も「動き終わったところ」をかいておき、共通の動きをつける。動きを止めた端末や表では、そのまま見せる。
 */
export type Scenes = Record<number, { like: ReactNode; real: ReactNode }>;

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
export const Move = ({ from, via, at = 0, children }: MoveProps) => {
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
export const Show = ({ at, children }: { at: number; children: ReactNode }) => (
  <g className="it-show" style={{ animationDelay: `${at}s` }}>
    {children}
  </g>
);

export const Text = ({ x, y, size = 16, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} fontSize={size} fontWeight="900" textAnchor="middle" fill="var(--ink)" stroke="none">
    {children}
  </text>
);

export const Person = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill={color} d="M-16 52V38q0-16 16-16t16 16v14z" />
    <circle fill="var(--relief-0)" r="14" cy="8" />
    <path fill="none" strokeWidth="5" d="M-5 6h.1M5 6h.1" />
  </g>
);

/** 目かくしをした悪者 */
export const Villain = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Person x={0} y={0} color="var(--ink)" />
    <path fill="var(--ink)" d="M-15 2h30v9h-30z" />
    <path fill="none" stroke="var(--paper)" d="M-5 6h.1M5 6h.1" />
  </g>
);

export const Robot = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" d="M0-18v-8" />
    <circle fill="var(--coral)" cy="-29" r="4" />
    <rect fill="var(--chara-metal)" x="-20" y="-18" width="40" height="32" rx="8" />
    <path fill="none" strokeWidth="7" d="M-8-4h.1M8-4h.1" />
    <path fill="none" strokeWidth="3" d="M-6 6h12" />
  </g>
);

export const Phone = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect fill="var(--ink)" width="60" height="104" rx="10" />
    <rect fill="var(--paper)" x="5" y="9" width="50" height="84" rx="3" stroke="none" />
    {children}
  </g>
);

export const Laptop = ({ children }: { children: ReactNode }) => (
  <>
    <rect fill="var(--paper)" x="34" y="14" width="132" height="100" rx="8" />
    <path fill="var(--chara-metal)" d="M20 120h160l8 18H12z" />
    {children}
  </>
);

export const Check = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle fill="var(--chara-green)" r="11" />
    <path fill="none" d="m-5 0 4 4 7-8" />
  </g>
);

export const Dog = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <WordPicture word="dog" />
  </g>
);

/** 4つに切り分けて送る絵の、1つ分。0〜3 をならべると、山と太陽の絵になる */
const PIECES = ["var(--sea-line)", "var(--sun)", "var(--chara-green)", "var(--chara-orange)"];
export const Piece = ({ index }: { index: number }) => (
  <rect fill={PIECES[index]} x={(index % 2) * 24} y={Math.floor(index / 2) * 24} width="24" height="24" strokeWidth="3" />
);

/** はじめは見えていて、あとで消える */
export const Hide = ({ at, children }: { at: number; children: ReactNode }) => (
  <g className="it-hide" style={{ animationDelay: `${at}s` }}>
    {children}
  </g>
);

export const Cat = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <WordPicture word="cat" />
  </g>
);

/** 吹き出し。しっぽは下に出て、tail だけ横へのびる */
export const Bubble = ({ x, y, w, tail, size, children }: { x: number; y: number; w: number; tail: number; size?: number; children: string }) => (
  <>
    <path
      fill="var(--paper)"
      d={`M${x + 6} ${y}h${w - 12}q6 0 6 6v18q0 6-6 6H${x + w / 2 + 6}l${tail} 11-12-11H${x + 6}q-6 0-6-6V${y + 6}q0-6 6-6z`}
    />
    <Text x={x + w / 2} y={y + 20} size={size}>
      {children}
    </Text>
  </>
);

/** 幅 44 の家 */
export const House = ({ x, y, color = "var(--paper)" }: { x: number; y: number; color?: string }) => (
  <path fill={color} transform={`translate(${x} ${y})`} d="M0 20 22 0l22 20v34H0z" />
);

export const Server = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect fill="var(--chara-metal)" width="48" height="84" rx="6" />
    <path fill="none" d="M10 20h16M10 42h16M10 64h16" />
    <path fill="none" stroke="var(--coral)" strokeWidth="6" d="M37 20h.1M37 42h.1M37 64h.1" />
  </g>
);

export const Lock = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" strokeWidth="5" d="M-9 0v-9q0-9 9-9t9 9v9" />
    <rect fill="var(--sun)" x="-15" width="30" height="24" rx="5" />
    <path fill="none" strokeWidth="5" d="M0 10v4" />
  </g>
);

export const Cross = ({ x, y }: { x: number; y: number }) => (
  <path fill="none" stroke="var(--coral)" strokeWidth="7" transform={`translate(${x} ${y})`} d="m-9-9 18 18m0-18L-9 9" />
);

export const Letter = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect fill="var(--paper)" width="38" height="26" rx="3" />
    <path fill="none" strokeWidth="3" d="m2 3 17 13L36 3" />
  </g>
);

/** ホームページを開いた画面 */
export const Browser = ({ children }: { children: ReactNode }) => (
  <>
    <rect fill="var(--paper)" x="10" y="10" width="180" height="132" rx="8" />
    <path fill="var(--chara-blue)" d="M10 36V18q0-8 8-8h164q8 0 8 8v18z" />
    {children}
  </>
);

/** 悪さをするもの。小さなとげがある */
export const Germ = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" strokeWidth="3" d="M0-17v34M-17 0h34M-12-12l24 24M12-12l-24 24" />
    <circle fill="var(--chara-purple)" r="12" />
    <path fill="none" d="M-4-2h.1M4-2h.1" />
    <path fill="none" strokeWidth="2.5" d="M-4 6q4-4 8 0" />
  </g>
);

/** れんがのかべ */
export const Bricks = ({ x, y, rows }: { x: number; y: number; rows: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: rows }, (_, i) => (
      <g key={i} transform={`translate(0 ${i * 16})`}>
        <rect fill="var(--relief-3)" width="28" height="16" strokeWidth="3" />
        <path fill="none" strokeWidth="3" d={i % 2 ? "M19 0v16" : "M9 0v16"} />
      </g>
    ))}
  </g>
);

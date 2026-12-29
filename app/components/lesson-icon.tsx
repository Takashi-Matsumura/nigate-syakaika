import type { ReactNode } from "react";
import type { LessonId } from "../data/lessons";
import mapData from "../data/map.json";

/** 都道府県のアイコンにする県(愛知県) */
const AICHI = mapData.shapes["23"];
const [x1, y1, x2, y2] = AICHI.box;
const scale = 66 / Math.max(x2 - x1, y2 - y1);

/** 100×100 の中にかいた絵。背景の色は、地図の海や陸と同じ色を使う */
const ICONS: Record<LessonId, { background: string; picture: ReactNode }> = {
  prefectures: {
    background: "var(--paper)",
    picture: (
      <path
        fill="var(--ink)"
        d={AICHI.silhouette}
        transform={`translate(50 50) scale(${scale}) translate(${-(x1 + x2) / 2} ${-(y1 + y2) / 2})`}
      />
    ),
  },
  landforms: {
    background: "var(--sea-line)",
    picture: (
      <>
        <path className="line" fill="var(--relief-3)" d="M44 74 68 26l34 48z" />
        <path className="line" fill="var(--paper)" d="m58 46 10-20 14 20-7 6-7-6-6 6z" />
        <path className="line" fill="var(--relief-2)" d="M-4 78 28 38l32 40z" />
        <path className="line" fill="var(--chara-green)" d="M-4 72q28-8 54 0t54 0v32H-4z" />
        <path fill="none" stroke="var(--ink)" strokeWidth="17" d="M58 73q-26 7-9 15t-15 20" />
        <path fill="none" stroke="var(--chara-blue)" strokeWidth="10" d="M58 73q-26 7-9 15t-15 20" />
      </>
    ),
  },
  seas: {
    background: "var(--chara-blue)",
    picture: (
      <>
        <path className="line" fill="var(--relief-0)" d="M22 66q4-20 20-22 6-16 22-12 18 4 16 34z" />
        <path className="line" fill="var(--chara-green)" d="M30 50q4-6 12-6 6-16 22-12 12 3 15 18-9 7-17 1-8 7-16 1-8 5-16-2z" />
        <path className="line" fill="var(--sea-line)" d="M-6 66q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0v40H-6z" />
        <path className="line" fill="none" d="M10 84q7-7 14 0t14 0M60 84q7-7 14 0t14 0" />
      </>
    ),
  },
  symbols: {
    background: "var(--lowland)",
    picture: (
      <>
        <path fill="none" stroke="var(--ink)" strokeWidth="20" d="M-8 72q30-12 58 4t58-6" />
        <path fill="none" stroke="var(--chara-blue)" strokeWidth="12" d="M-8 72q30-12 58 4t58-6" />
        <path className="line" fill="var(--coral)" d="M50 91Q19 61 19 39a31 31 0 0 1 62 0q0 22-31 52z" />
        <circle className="line" fill="var(--paper)" cx="50" cy="39" r="21" />
        {/* 神社の記号。小さくても見えるように、太い線でかく */}
        <path fill="none" stroke="var(--ink)" strokeWidth="5" d="M37 30h26M41 38h18M42 30v22M58 30v22" />
      </>
    ),
  },
  climate: {
    background: "var(--paper)",
    picture: (
      <>
        <path
          fill="var(--graph-rain)"
          d="M18 84V66h11v18zM36 84V52h11v32zM54 84V42h11v42zM72 84V60h11v24z"
        />
        <path className="line" fill="none" d="M10 84h80" />
        <path
          fill="none"
          stroke="var(--graph-temperature)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 50 40 28l20-8 24 22"
        />
      </>
    ),
  },
  industries: {
    background: "var(--lowland)",
    picture: (
      <>
        <path className="line" fill="var(--chara-metal)" d="M10 84V48l22-14v14l22-14v14l22-14v50z" />
        <path className="line" fill="var(--coral)" d="M72 52V14h14v70H72z" />
        <path className="line" fill="var(--sun)" d="M22 60h10v10H22zM44 60h10v10H44z" />
        <path className="line" fill="none" d="M4 84h92" />
      </>
    ),
  },
  lands: {
    background: "var(--sea-line)",
    picture: (
      <>
        <circle className="line" fill="var(--sun)" cx="76" cy="24" r="12" />
        <path className="line" fill="var(--relief-1)" d="M-4 62q28-26 54-8t54-8v58H-4z" />
        <path className="line" fill="var(--chara-green)" d="M50 104V54q26 14 54-8v58z" />
        <path className="line" fill="none" d="M66 104V60M84 104V56" />
        <path fill="none" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" d="M50 90V30" />
        <path className="line" fill="var(--coral)" d="M50 14 22 24l28 12z" />
      </>
    ),
  },
  flash: {
    background: "var(--chara-purple)",
    picture: (
      <>
        <rect className="line" fill="var(--sea-line)" x="30" y="16" width="54" height="40" rx="8" />
        <rect className="line" fill="var(--paper)" x="16" y="34" width="60" height="46" rx="8" />
        <path className="line" fill="var(--sun)" d="M50 38 32 60h12l-4 16 20-23H47z" />
      </>
    ),
  },
  speak: {
    background: "var(--chara-orange)",
    picture: (
      <>
        <path className="line" fill="var(--paper)" d="M16 16h68q8 0 8 8v40q0 8-8 8H72v16L54 72H16q-8 0-8-8V24q0-8 8-8z" />
        <text x="50" y="56" textAnchor="middle" fontSize="35" fontWeight="900" fill="var(--ink)">
          Hi!
        </text>
      </>
    ),
  },
  it: {
    background: "var(--chara-green)",
    picture: (
      <>
        <rect className="line" fill="var(--ink)" x="28" y="10" width="44" height="80" rx="9" />
        <rect fill="var(--paper)" x="33" y="19" width="34" height="58" rx="3" />
        <path className="line" fill="var(--sun)" d="M50 29a13 13 0 0 1 7 24v6H43v-6a13 13 0 0 1 7-24z" />
        <path className="line" fill="none" strokeLinecap="round" d="M16 36q-8 14 0 28M84 36q8 14 0 28" />
      </>
    ),
  },
  situations: {
    background: "var(--coral)",
    picture: (
      <>
        <path className="line" fill="var(--paper)" d="M50 8q18 12 36 12 2 50-36 72-38-22-36-72 18 0 36-12z" />
        <text x="50" y="66" textAnchor="middle" fontSize="50" fontWeight="900" fill="var(--ink)">
          ?
        </text>
      </>
    ),
  },
  ai: {
    background: "var(--chara-purple)",
    picture: (
      <>
        <path className="line" fill="none" d="M50 30V16" />
        <circle className="line" fill="var(--coral)" cx="50" cy="14" r="7" />
        <path className="line" fill="var(--chara-metal)" d="M10 50h12v20H10zM78 50h12v20H78z" />
        <rect className="line" fill="var(--paper)" x="20" y="30" width="60" height="54" rx="14" />
        <path fill="none" stroke="var(--ink)" strokeWidth="11" strokeLinecap="round" d="M38 52h.1M62 52h.1" />
        <path className="line" fill="none" strokeLinecap="round" d="M38 68q12 9 24 0" />
      </>
    ),
  },
  words: {
    background: "var(--region-kanto)",
    picture: (
      <>
        <path className="line" fill="var(--paper)" d="M16 16h68q8 0 8 8v40q0 8-8 8H46L28 88V72H16q-8 0-8-8V24q0-8 8-8z" />
        <text x="50" y="55" textAnchor="middle" fontSize="33" fontWeight="900" fill="var(--ink)">
          ABC
        </text>
      </>
    ),
  },
};

/** スマホのアプリのような、角の丸い教材のアイコン */
export function LessonIcon({ id }: { id: LessonId }) {
  const { background, picture } = ICONS[id];
  return (
    <svg className="lesson-icon" viewBox="0 0 100 100" aria-hidden="true" style={{ background }}>
      {picture}
    </svg>
  );
}

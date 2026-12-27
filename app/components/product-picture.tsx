import type { ReactNode } from "react";

const leaf = (d: string) => <path fill="var(--kind-plain)" d={d} />;

/** 作物や海の幸の絵。100×100 の中に、アイコンと同じ太い線でかく */
const PICTURES: Record<string, ReactNode> = {
  おこめ: (
    <>
      <path fill="var(--paper)" d="M20 50q4-26 30-26t30 26z" />
      <path fill="var(--coral)" d="M12 50h76q-2 32-26 38H38Q14 82 12 50z" />
      <path fill="none" d="M38 38h1M50 33h1M61 40h1" />
    </>
  ),
  りんご: (
    <>
      <path
        fill="var(--coral)"
        d="M50 34q-10-8-22-4-16 6-14 28 3 30 24 32 6 0 12-3 6 3 12 3 21-2 24-32 2-22-14-28-12-4-22 4z"
      />
      <path fill="none" d="M50 34q0-12 5-20" />
      {leaf("M55 24q8-14 24-8-6 14-24 8z")}
    </>
  ),
  さくらんぼ: (
    <>
      <path fill="none" d="M32 58q4-28 26-44M68 60q0-26-10-46" />
      <circle fill="var(--coral)" cx="30" cy="72" r="17" />
      <circle fill="var(--coral)" cx="68" cy="75" r="17" />
      {leaf("M58 14q16-8 28 6-16 8-28-6z")}
    </>
  ),
  みかん: (
    <>
      <ellipse fill="var(--chara-orange)" cx="50" cy="59" rx="38" ry="31" />
      {leaf("M50 28q8-16 26-12-6 16-26 12z")}
      <path fill="none" d="M34 66h1M50 74h1M64 62h1" />
    </>
  ),
  もも: (
    <>
      <path fill="var(--region-kanto)" d="M50 26q36 4 36 34 0 26-36 30-36-4-36-30 0-30 36-34z" />
      <path fill="none" d="M50 26q-16 26 0 44" />
      {leaf("M50 26q10-16 30-10-8 16-30 10zM50 26Q40 12 24 16q6 14 26 10z")}
    </>
  ),
  ぶどう: (
    <>
      <path fill="none" d="M50 30V10M50 14h16" />
      {[
        [27, 38],
        [50, 36],
        [73, 38],
        [38, 57],
        [62, 57],
        [50, 76],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} fill="var(--chara-purple)" cx={x} cy={y} r="13" />
      ))}
    </>
  ),
  いちご: (
    <>
      <path fill="var(--coral)" d="M50 92q-36-24-34-48 4-16 34-12 30-4 34 12 2 24-34 48z" />
      {leaf("M50 40 24 32l16-9 10-13 10 13 16 9z")}
      <path fill="none" d="M34 54h1M50 58h1M66 54h1M42 70h1M58 70h1" />
    </>
  ),
  メロン: (
    <>
      <circle fill="var(--chara-green)" cx="50" cy="58" r="34" />
      <path fill="none" d="M50 24V10M38 10h24" />
      <path fill="none" strokeWidth="2.5" d="M50 24q-22 34 0 68M50 24q22 34 0 68M18 46q32 14 64 0M18 70q32-14 64 0" />
    </>
  ),
  ピーマン: (
    <>
      <path
        fill="var(--kind-plain)"
        d="M30 32q-16 4-12 30 4 28 20 28 6 0 12-4 6 4 12 4 16 0 20-28 4-26-12-30-10-4-20 2-10-6-20-2z"
      />
      <path fill="none" d="M50 34q0-14 8-22M38 46q-4 16 2 30M62 46q4 16-2 30" />
    </>
  ),
  らっかせい: (
    <>
      <path
        fill="var(--relief-0)"
        d="M50 8q22 0 22 21 0 10-6 18 9 9 9 21 0 24-25 24T25 68q0-12 9-21-6-8-6-18Q28 8 50 8z"
      />
      <path fill="none" strokeWidth="3" d="M42 22v14M56 20v16M40 58v18M52 60v20M63 58v14" />
    </>
  ),
  レタス: (
    <>
      <path
        fill="var(--chara-green)"
        d="M50 14q14-8 22 6 14 2 12 17 10 11 0 22 2 16-14 18-8 15-20 9-12 6-20-9-16-2-14-18-10-11 0-22-2-15 12-17 8-14 22-6z"
      />
      <path fill="none" d="M50 80V42M50 64 34 50M50 60l16-14" />
    </>
  ),
  こんにゃくいも: (
    <>
      <path fill="var(--relief-2)" d="M14 60q0-24 36-24t36 24q0 28-36 30-36-2-36-30z" />
      <path fill="var(--region-kanto)" d="M42 38q-2-18 8-30 10 12 8 30-8 4-16 0z" />
      <path fill="none" d="M28 60h1M42 72h1M60 66h1M72 58h1" />
    </>
  ),
  なす: (
    <>
      <path fill="var(--climate-highland)" d="M62 28q24 10 20 36-6 28-38 26-30-4-28-28 4-14 20-18 12-4 14-14z" />
      {leaf("M46 38q0-16 18-20 14 4 16 20-8 6-16 0-8 6-18 0z")}
      <path fill="none" d="m65 18 5-10" />
    </>
  ),
  レモン: (
    <>
      <path
        fill="var(--sun)"
        d="M10 58q8-4 11-12 9-20 30-20 18 0 26 16 5 8 13 12-5 8-12 10-8 22-29 22-20 0-28-18-4-6-11-10z"
      />
      {leaf("M52 26q6-16 26-14-4 16-26 14z")}
    </>
  ),
  オリーブ: (
    <>
      <path fill="none" d="M12 24q40-8 76 14M36 22v20M64 28v18" />
      <ellipse fill="var(--kind-plain)" cx="36" cy="60" rx="14" ry="19" />
      <ellipse fill="var(--climate-highland)" cx="66" cy="65" rx="14" ry="19" />
      {leaf("M20 24Q26 6 46 8 42 24 20 24zM62 28q12-16 30-8-8 16-30 8z")}
    </>
  ),
  トマト: (
    <>
      <ellipse fill="var(--coral)" cx="50" cy="59" rx="39" ry="32" />
      {leaf("m50 40-18 6 6-14-12-8 16-2 8-12 8 12 16 2-12 8 6 14z")}
    </>
  ),
  すいか: (
    <>
      <path fill="var(--kind-plain)" d="M8 36h84q-4 50-42 50T8 36z" />
      <path fill="var(--coral)" stroke="none" d="M18 38h64q-4 37-32 37T18 38z" />
      <path fill="none" d="M34 50v4M50 54v4M66 50v4M42 64v2M58 64v2" />
    </>
  ),
  おちゃ: (
    <>
      <path fill="none" d="M50 56v36" />
      {leaf("M50 60Q32 34 50 8q18 26 0 52zM50 74Q18 74 10 46q32-4 40 28zM50 74q32 0 40-28-32-4-40 28z")}
    </>
  ),
  さつまいも: (
    <>
      <path fill="var(--chara-purple)" d="M8 72q0-18 24-26 28-18 54-20 10 4 2 14-14 28-44 40-28 8-36-8z" />
      <path fill="none" d="m30 62 8-4M52 46l8-2M50 66l8-4" />
    </>
  ),
  じゃがいも: (
    <>
      <path fill="var(--relief-1)" d="M16 62q-8-28 18-36 32-10 50 12 10 28-14 42-38 14-54-18z" />
      <path fill="none" d="M34 46h2M56 40h2M46 64h2M68 58h2" />
    </>
  ),
  ぎゅうにゅう: (
    <>
      <path fill="var(--paper)" d="m24 38 12-20h28l12 20v54H24zM36 18V8h28v10" />
      <path fill="var(--chara-blue)" d="M24 54h52v20H24z" />
      <path fill="none" d="M24 38h52" />
    </>
  ),
  さとうきび: (
    <>
      <path fill="var(--chara-green)" d="M28 34h14v58H28zM54 28h14v64H54z" />
      <path fill="none" d="M28 54h14M28 74h14M54 46h14M54 68h14" />
      {leaf("M35 34Q30 14 8 14q6 18 27 20zM61 28Q50 8 32 8q8 18 29 20zM61 28q6-18 30-16-8 16-30 16z")}
    </>
  ),
  "かき（貝）": (
    <>
      <path fill="var(--chara-metal)" d="M46 8q42 10 42 48-6 34-38 36-36-4-38-36Q16 18 46 8z" />
      <path fill="var(--paper)" d="M46 26q26 6 26 30-4 20-24 20-20-4-20-22 2-22 18-28z" />
      <path fill="none" d="M40 48q10-6 18 4" />
    </>
  ),
  まだい: (
    <>
      <path fill="var(--region-kanto)" d="M8 54q20-32 46-30 16 4 22 18l18-16v46L76 60q-12 22-34 22-22-2-34-28z" />
      <path fill="none" d="M36 36q8 18-2 36M52 44q8 4 14 0M22 48h1" />
    </>
  ),
  うなぎ: (
    <>
      <path
        fill="var(--relief-3)"
        d="M8 40Q12 24 30 26q18 2 24 18t18 14q10-2 10-20 0-10 10-16 4 24-2 38-8 18-24 16-18-2-26-18t-14-12q-14 4-18-6z"
      />
      <path fill="none" d="M20 35h1M32 34q-6 6-2 12" />
      <path fill="none" strokeWidth="3" d="M50 34q14 2 20 14M8 78q10-8 20 0t20 0" />
    </>
  ),
  わかめ: (
    <>
      {leaf("M44 92q-10-20-4-34-18 4-28-8 16 0 24-10-14-2-20-16 14 6 24 0-2-10 6-18 10 8 8 20 12 4 24-6-2 16-18 20 10 10 28 6-8 14-28 12-4 14 0 34z")}
      <path fill="none" strokeWidth="3" d="M48 20q4 30-1 62M6 92q12-8 22 0h44q10-8 22 0" />
    </>
  ),
  のり: (
    <>
      <path fill="var(--kind-plain)" d="M30 12h56v56H30z" />
      <path fill="var(--climate-highland)" d="M14 30h56v56H14z" />
      <path fill="none" stroke="var(--paper)" strokeWidth="3" d="m24 58 18-18M34 74l26-26" />
    </>
  ),
};

export const PRODUCTS = Object.keys(PICTURES);

export const ProductPicture = ({ name }: { name: string }) => (
  <g className="picture">{PICTURES[name]}</g>
);

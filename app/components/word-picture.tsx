import type { ReactNode } from "react";
import { ProductPicture } from "./product-picture";

const eyes = (y: number, gap = 12) => <path fill="none" strokeWidth="7" d={`M${50 - gap} ${y}h.1M${50 + gap} ${y}h.1`} />;
const product = (name: string) => <ProductPicture name={name} />;
/** 絵の具のしみ */
const paint = (color: string) => (
  <path fill={color} d="M30 20q18-14 34-4 8 6 18 6 14 6 8 22-4 10 0 20 2 18-16 20-10 0-18 6-16 6-24-8-4-8-14-12-14-10-4-24 6-8 6-14 0-8 10-12z" />
);

/** 単語の絵。100×100 の中に、作物の絵と同じ太い線でかく。中学の単語には絵がない */
const PICTURES: Record<string, ReactNode> = {
  dog: (
    <>
      <path fill="var(--relief-1)" d="M24 32q26-20 52 0v30q-4 26-26 26T24 62z" />
      <path fill="var(--relief-3)" d="M26 28Q6 26 8 60q14 6 18-10zM74 28q20-2 18 32-14 6-18-10z" />
      {eyes(48)}
      <path fill="var(--ink)" d="M43 60h14l-7 8z" />
      <path fill="none" d="M50 68v4q-6 8-12 2M50 72q6 8 12 2" />
    </>
  ),
  cat: (
    <>
      <path fill="var(--chara-orange)" d="M16 12 36 26q14-4 28 0l20-14v44q-2 30-34 30T16 56z" />
      {eyes(50, 14)}
      <path fill="var(--ink)" d="M46 60h8l-4 5z" />
      <path fill="none" strokeWidth="3" d="M50 65q-5 8-10 3M50 65q5 8 10 3M26 60 6 56M26 66 8 72M74 60l20-4M74 66l18 6" />
    </>
  ),
  rabbit: (
    <>
      <path fill="var(--paper)" d="M38 46Q22 6 36 6t12 38M62 46Q78 6 64 6T52 44" />
      <ellipse fill="var(--paper)" cx="50" cy="66" rx="30" ry="26" />
      {eyes(62)}
      <path fill="var(--region-kanto)" d="M45 70h10l-5 6z" />
      <path fill="none" strokeWidth="3" d="M50 76v6" />
    </>
  ),
  bear: (
    <>
      <circle fill="var(--relief-3)" cx="24" cy="26" r="13" />
      <circle fill="var(--relief-3)" cx="76" cy="26" r="13" />
      <circle fill="var(--relief-3)" cx="50" cy="54" r="36" />
      <ellipse fill="var(--relief-0)" cx="50" cy="68" rx="16" ry="13" />
      {eyes(48, 14)}
      <path fill="var(--ink)" d="M44 62h12l-6 6z" />
    </>
  ),
  pig: (
    <>
      <path fill="var(--region-kanto)" d="M18 14 38 24 20 42zM82 14 62 24l18 18z" />
      <circle fill="var(--region-kanto)" cx="50" cy="54" r="35" />
      {eyes(44, 16)}
      <ellipse fill="var(--paper)" cx="50" cy="62" rx="16" ry="11" />
      <path fill="none" d="M45 60v4M55 60v4" />
    </>
  ),
  cow: (
    <>
      <path fill="var(--relief-0)" d="M28 28Q14 24 18 8q8 10 18 12zM72 28q14-4 10-20-8 10-18 12z" />
      <path fill="var(--paper)" d="M26 38 6 34q2 18 20 16zM74 38l20-4q-2 18-20 16z" />
      <path fill="var(--paper)" d="M26 26q24-12 48 0l-2 36H28z" />
      <path fill="var(--ink)" d="M56 23q12 0 18 4l-1 22q-14 0-17-26z" />
      <path fill="none" strokeWidth="7" d="M38 44h.1" />
      <path fill="none" stroke="var(--paper)" strokeWidth="7" d="M64 42h.1" />
      <ellipse fill="var(--region-kanto)" cx="50" cy="72" rx="28" ry="18" />
      <path fill="none" d="M40 70v4M60 70v4" />
    </>
  ),
  elephant: (
    <>
      <path fill="var(--chara-metal)" d="M32 24Q4 12 6 44q4 24 28 18zM68 24q28-12 26 20-4 24-28 18z" />
      <path fill="var(--chara-metal)" d="M28 32q22-24 44 0v22q-2 10-12 12v14q0 6 10 2v8q-26 8-28-12V66q-12-2-14-12z" />
      {eyes(44)}
      <path fill="none" strokeWidth="3" d="M44 70h12M44 78h12" />
    </>
  ),
  lion: (
    <>
      <path fill="var(--relief-3)" d="m50 4 12 9 15-3 5 14 13 8-4 15 5 14-13 8-5 14-15-2-13 10-13-10-15 2-5-14-13-8 5-14-4-15 13-8 5-14 15 3z" />
      <circle fill="var(--sun)" cx="50" cy="49" r="27" />
      {eyes(44)}
      <path fill="var(--ink)" d="M44 54h12l-6 6z" />
      <path fill="none" strokeWidth="3" d="M50 60q-6 8-11 3M50 60q6 8 11 3" />
    </>
  ),
  monkey: (
    <>
      <circle fill="var(--relief-0)" cx="16" cy="50" r="11" />
      <circle fill="var(--relief-0)" cx="84" cy="50" r="11" />
      <circle fill="var(--relief-3)" cx="50" cy="50" r="36" />
      <path fill="var(--relief-0)" d="M50 34q24-14 26 8 0 10-6 14 4 24-20 24T30 56q-6-4-6-14 2-22 26-8z" />
      {eyes(46)}
      <path fill="none" d="M38 64q12 10 24 0" />
    </>
  ),
  mouse: (
    <>
      <circle fill="var(--chara-metal)" cx="24" cy="30" r="20" />
      <circle fill="var(--chara-metal)" cx="76" cy="30" r="20" />
      <path fill="var(--chara-metal)" d="M20 52q6-24 30-24t30 24q-4 26-30 38-26-12-30-38z" />
      {eyes(54)}
      <circle fill="var(--region-kanto)" cx="50" cy="82" r="7" />
      <path fill="none" strokeWidth="3" d="m36 74-22 2M38 80l-18 10M64 74l22 2M62 80l18 10" />
    </>
  ),
  bird: (
    <>
      <path fill="var(--sun)" d="M80 34 96 42 78 48z" />
      <path fill="var(--chara-blue)" d="M8 38l18 12q6-8 22-8 2-22 20-22 18 2 16 24-4 38-40 38Q18 80 8 38z" />
      <path fill="var(--paper)" d="M30 54q18-8 30 4-8 16-22 12-8-4-8-16z" />
      <path fill="none" strokeWidth="7" d="M68 36h.1" />
      <path fill="none" d="M42 82v12M54 81v13" />
    </>
  ),
  fish: (
    <>
      <path fill="var(--chara-orange)" d="M6 52q22-30 50-26 14 4 20 18l18-16v48L76 60q-8 18-26 18Q22 78 6 52z" />
      <path fill="none" d="M38 32q10 20 0 42M54 46q8 6 0 12" />
      <path fill="none" strokeWidth="7" d="M23 48h.1" />
    </>
  ),
  penguin: (
    <>
      <path fill="var(--sun)" d="M28 86h18v8H22zM54 86h18l6 8H54z" />
      <path fill="var(--climate-hokkaido)" d="M50 6q26 0 28 34l12 26-12-4q-2 26-28 26T22 62l-12 4 12-26Q24 6 50 6z" />
      <path fill="var(--paper)" d="M50 32q10-14 18 0 4 6 2 16-2 34-20 34T30 48q-2-10 2-16 8-14 18 0z" />
      {eyes(36, 9)}
      <path fill="var(--sun)" d="M42 44h16l-8 10z" />
    </>
  ),
  frog: (
    <>
      <circle fill="var(--kind-plain)" cx="28" cy="28" r="16" />
      <circle fill="var(--kind-plain)" cx="72" cy="28" r="16" />
      <path fill="var(--kind-plain)" d="M8 58q0-26 42-26t42 26q-2 28-42 28T8 58z" />
      <path fill="none" strokeWidth="9" d="M28 27h.1M72 27h.1" />
      <path fill="none" d="M24 60q26 20 52 0M45 46h.1M55 46h.1" />
    </>
  ),

  apple: product("りんご"),
  orange: product("みかん"),
  peach: product("もも"),
  grapes: product("ぶどう"),
  strawberry: product("いちご"),
  melon: product("メロン"),
  cherry: product("さくらんぼ"),
  lemon: product("レモン"),
  watermelon: product("すいか"),
  tomato: product("トマト"),
  lettuce: product("レタス"),
  eggplant: product("なす"),
  "green pepper": product("ピーマン"),
  potato: product("じゃがいも"),
  "sweet potato": product("さつまいも"),
  peanut: product("らっかせい"),
  milk: product("ぎゅうにゅう"),
  rice: product("おこめ"),

  book: (
    <>
      <path fill="var(--coral)" d="M6 22h88v62H6z" />
      <path fill="var(--paper)" d="M50 26q-18-12-36-6v56q18-6 36 6 18-12 36-6V20q-18-6-36 6z" />
      <path fill="none" d="M50 26v56" />
      <path fill="none" strokeWidth="3" d="M22 36q10-2 20 3M22 48q10-2 20 3M78 36q-10-2-20 3M78 48q-10-2-20 3" />
    </>
  ),
  pencil: (
    <>
      <path fill="var(--sun)" d="M26 58 68 16l18 18-42 42z" />
      <path fill="var(--coral)" d="m68 16 6-6q4-3 8 0l10 10q3 4 0 8l-6 6z" />
      <path fill="var(--chara-wood)" d="m26 58 18 18-32 14z" />
      <path fill="var(--ink)" d="m17 78 7 7-12 5z" />
    </>
  ),
  bag: (
    <>
      <path fill="none" strokeWidth="6" d="M34 36V24q0-12 16-12t16 12v12" />
      <path fill="var(--relief-3)" d="M12 34h76l-4 54H16z" />
      <path fill="var(--relief-1)" d="M12 34h76l-2 22H14z" />
      <path fill="var(--sun)" d="M42 50h16v14H42z" />
    </>
  ),
  clock: (
    <>
      <circle fill="var(--coral)" cx="50" cy="50" r="42" />
      <circle fill="var(--paper)" cx="50" cy="50" r="32" />
      <path fill="none" d="M50 28v22l14 10M50 22v2M50 76v2M22 50h2M76 50h2" />
    </>
  ),
  chair: (
    <>
      <path fill="none" strokeWidth="6" d="M28 58v34M72 58v34" />
      <path fill="var(--chara-orange)" d="M28 8h44v38H28z" />
      <path fill="var(--relief-1)" d="M22 46h56v14H22z" />
      <path fill="none" d="M43 10v34M57 10v34" />
    </>
  ),
  desk: (
    <>
      <path fill="var(--relief-2)" d="M14 38h10v52H14zM58 38h28v52H58z" />
      <path fill="var(--relief-1)" d="M4 26h92v12H4z" />
      <path fill="none" d="M58 54h28M58 72h28M70 46h4M70 63h4M70 81h4" />
    </>
  ),
  umbrella: (
    <>
      <path fill="none" strokeWidth="6" d="M50 50v30q0 10-10 10t-10-8" />
      <path fill="var(--chara-purple)" d="M50 10q40 2 42 44-10-8-20 0-11-8-22 0-11-8-22 0-10-8-20 0 2-42 42-44z" />
      <path fill="none" d="M50 10V4M50 10q-18 14-22 44M50 10q18 14 22 44" />
    </>
  ),
  hat: (
    <>
      <path fill="var(--relief-0)" d="M26 62q0-42 24-42t24 42z" />
      <path fill="var(--coral)" d="M26 50h48v14H26z" />
      <path fill="var(--relief-0)" d="M4 66q46-12 92 0-6 16-46 16T4 66z" />
    </>
  ),
  car: (
    <>
      <path fill="var(--coral)" d="M6 74V54l14-6 12-20h36l14 20 12 6v20z" />
      <path fill="var(--sea-line)" d="M30 48l8-12h10v12zM55 36h10l8 12H55z" />
      <circle fill="var(--chara-metal)" cx="28" cy="75" r="11" />
      <circle fill="var(--chara-metal)" cx="72" cy="75" r="11" />
    </>
  ),
  train: (
    <>
      <path fill="none" d="m34 78-14 16M66 78l14 16M24 88h52" />
      <path fill="var(--chara-green)" d="M20 24Q20 8 50 8t30 16v46q0 8-8 8H28q-8 0-8-8z" />
      <path fill="var(--sea-line)" d="M28 26h19v22H28zM53 26h19v22H53z" />
      <circle fill="var(--sun)" cx="33" cy="63" r="5" />
      <circle fill="var(--sun)" cx="67" cy="63" r="5" />
    </>
  ),
  house: (
    <>
      <path fill="var(--paper)" d="M18 44h64v46H18z" />
      <path fill="var(--coral)" d="M50 10 94 48H6z" />
      <path fill="var(--relief-3)" d="M28 60h18v30H28z" />
      <path fill="var(--sun)" d="M56 60h16v14H56z" />
    </>
  ),
  ball: (
    <>
      <circle fill="var(--paper)" cx="50" cy="50" r="40" />
      <path fill="var(--ink)" d="m50 34 15 11-6 18H41l-6-18z" />
      <path fill="none" d="M50 34V11M65 45l22-9M59 63l14 18M41 63 27 81M35 45l-22-9" />
    </>
  ),
  key: (
    <>
      <path fill="var(--sun)" d="M44 44h50v12h-6v14H76V56h-6v10H60V56H44z" />
      <circle fill="var(--sun)" cx="28" cy="50" r="22" />
      <circle fill="var(--paper)" cx="24" cy="50" r="8" />
    </>
  ),
  cup: (
    <>
      <path fill="none" strokeWidth="6" d="M70 46q20-4 20 12T66 72" />
      <path fill="var(--chara-blue)" d="M14 38h58v30q0 20-20 20H34q-20 0-20-20z" />
      <path fill="none" d="M32 28q-6-8 0-16M52 28q-6-8 0-16" />
    </>
  ),

  sun: (
    <>
      <path fill="none" strokeWidth="6" d="M50 6v10M50 84v10M6 50h10M84 50h10M19 19l7 7M74 74l7 7M19 81l7-7M74 26l7-7" />
      <circle fill="var(--sun)" cx="50" cy="50" r="25" />
    </>
  ),
  moon: <path fill="var(--sun)" d="M58 8a43 43 0 1 0 32 60A37 37 0 0 1 58 8z" />,
  star: <path fill="var(--sun)" d="m50 8 13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z" />,
  flower: (
    <>
      <path fill="none" strokeWidth="6" stroke="var(--kind-plain)" d="M50 58v36" />
      <path fill="var(--chara-green)" d="M50 88q4-18 24-16-4 18-24 16z" />
      <path fill="var(--region-kanto)" d="M50 30q-12-24 4-24 16 4-4 24 20-18 26-2 2 16-26 10 24 6 12 20-12 8-18-16-2 26-16 20-14-10 10-22-26 6-26-10 6-16 38 0z" />
      <circle fill="var(--sun)" cx="49" cy="36" r="9" />
    </>
  ),
  tree: (
    <>
      <path fill="var(--relief-3)" d="M42 58h16v34H42z" />
      <path fill="var(--kind-plain)" d="M50 6q20 0 22 16 18 6 14 24-6 18-24 14-12 8-24 0-18 4-24-14-4-18 14-24Q30 6 50 6z" />
    </>
  ),
  rain: (
    <>
      <path fill="var(--chara-metal)" d="M26 54q-18 0-18-16t18-16Q32 6 50 6t24 16q18 0 18 16T74 54z" />
      <path fill="none" stroke="var(--kind-river)" strokeWidth="6" d="m28 66-4 12M50 66l-4 12M72 66l-4 12M38 82l-3 10M60 82l-3 10" />
    </>
  ),
  red: paint("var(--coral)"),
  blue: paint("var(--kind-river)"),
  yellow: paint("var(--sun)"),
  green: paint("var(--kind-plain)"),
  white: paint("white"),
  black: paint("black"),
  pink: paint("oklch(82% 0.11 355)"),
  purple: paint("var(--kind-peninsula)"),
};

export const hasPicture = (word: string) => word in PICTURES;

export const WordPicture = ({ word }: { word: string }) => <g className="picture">{PICTURES[word]}</g>;

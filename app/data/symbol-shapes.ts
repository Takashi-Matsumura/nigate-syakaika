// 国土地理院の「地図記号一覧」(電子地形図25000)を見て、100×100 の中にかいた形

export type SymbolShape = {
  /** 線でかく部分 */
  line?: string;
  /** 線の太さ。書かなければ 7 */
  width?: number;
  /** 細い線でかく部分 */
  thin?: string;
  /** ぬりつぶす部分 */
  solid?: string;
};

const circle = (x: number, y: number, r: number) =>
  `M${x - r},${y}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0Z`;

/** 中心から外へのびる線 */
const rays = (x: number, y: number, from: number, to: number, count: number, turn = 0) =>
  Array.from({ length: count }, (_, i) => {
    const a = turn + (i / count) * Math.PI * 2;
    const at = (r: number) => `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
    return `M${at(from)}L${at(to)}`;
  }).join("");

const anchor = "M50,24V88M10,64Q24,90 50,88Q76,90 90,64";
const anchorTips = "M4,56L24,66L9,80ZM96,56L76,66L91,80Z";

export const SYMBOL_SHAPES: Record<number, SymbolShape> = {
  901: { line: circle(50, 50, 43), thin: circle(50, 50, 29) },
  902: { line: circle(50, 50, 40) },
  903: { line: circle(50, 64, 27) + "M50,7V37", solid: circle(24, 23, 7) + circle(76, 23, 7) },
  904: { line: "M50,10L16,64H84ZM50,64V96" },
  905: { line: "M6,50L50,29L94,50L50,71ZM50,8V29M50,71V92" },
  906: { line: "M16,14A34,34 0 0 0 84,14M50,48V94" },
  907: { line: circle(50, 50, 42) + "M50,20V80M20,50H80" },
  908: { line: circle(50, 50, 42) + "M20.3,20.3L79.7,79.7M79.7,20.3L20.3,79.7" },
  909: { line: "M21,6L79,94M79,6L21,94" },
  910: { line: circle(50, 50, 41) + "M14,32H86M10,51H90M50,51V90", width: 9 },
  911: { line: "M50,10V30M12,30H88M28,38L80,88M72,38L20,88", width: 12 },
  912: { line: circle(50, 50, 42) + "M50,10V30M20,30H80M35,34L76,80M65,34L24,80", width: 9 },
  913: { line: "M14,10H86V68L50,94L14,68ZM50,24V74M25,49H75" },
  914: { line: "M8,36L50,9L92,36M4,36H96M8,90H92M17,36V90M39,36V90M61,36V90M83,36V90" },
  915: { line: "M46,14Q22,10 5,28L21,88Q38,70 60,75ZQ58,1 80,5L96,63Q78,58 60,75", width: 6 },
  916: { line: "M5,48L50,9L95,48M18,38V92M82,38V92M8,92H92M39,62V54A11,11 0 0 1 61,54V92" },
  921: { line: "M6,14H94M22,14V94M78,14V94M22,40H78", width: 9 },
  922: { line: "M14,14H50V86H86M14,86V50H86V14", width: 8 },
  923: { line: "M10,94V38H33V12H67V38H90V94", width: 8 },
  924: { line: "M33,88V32A17,17 0 0 1 67,32V88M29,88H84", width: 8 },
  925: { line: "M29,90V32A21,21 0 0 1 71,32V90M22,90H86", width: 12, thin: "M50,34V76" },
  926: { line: "M50,12V84M14,84H86", width: 9 },
  927: {
    line: "M26,55C-6,64 2,94 50,94S106,64 74,55",
    thin: "M35,70q-8,-9 -1,-20t0,-22M52,70q-10,-13 0,-30t1,-34M70,70q-8,-9 -1,-20t0,-22",
  },
  931: { line: circle(50, 50, 26) + rays(50, 50, 26, 47, 4) + rays(50, 50, 26, 43, 4, Math.PI / 4), solid: circle(50, 50, 9) },
  932: { line: circle(52, 38, 13) + "M48,26L43,5M64,42L86,48M43,47L25,62M52,51V94M34,94H72", width: 6 },
  933: { line: circle(50, 50, 15) + rays(50, 50, 15, 28, 8) + "M24,50H7V86M76,50H93V14" },
  934: { line: circle(36, 70, 23) + "M36,47V12L52,26L57,12L73,26L94,5" },
  935: { line: "M24,94V46H48V94M20,94H68M36,36H58M50,22H74M66,8H92", width: 6 },
  936: { line: circle(50, 14, 10) + "M36,35H64" + anchor, solid: anchorTips },
  937: { line: anchor, solid: circle(50, 15, 10) + anchorTips },
  938: { line: "M50,12L10,84H90Z", solid: circle(50, 60, 8) },
  939: { line: "M14,14H86V86H14Z", solid: circle(50, 50, 9) },
  941: { line: "M34,18V82M66,18V82", width: 10 },
  942: { line: "M14,32L50,68L86,32", width: 9 },
  943: { solid: circle(50, 26, 13) + circle(22, 74, 13) + circle(78, 74, 13) },
  944: { line: circle(50, 62, 28) + "M50,34V6", width: 9 },
  945: { line: circle(46, 44, 31) + "M46,75H92", width: 9 },
  946: { line: "M24,90L48,10L72,90M52,90H94", width: 9 },
  947: { line: "M50,10V88H86M38,16L12,42M62,16L88,42", width: 9 },
  948: { line: "M50,50V92M38,16L12,42M62,16L88,42", width: 9 },
  949: { line: "M20,46V88M50,12V88M80,46V88", width: 9 },
};

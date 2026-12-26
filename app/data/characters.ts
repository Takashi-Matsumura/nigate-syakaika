/**
 * アカウントのキャラクター。「ニガテ」シリーズのどの教科でも使えるように、勉強道具をもとにしている。
 * id は保存されるので、あとから変えない。絵は components/avatar.tsx にある。
 */
export const CHARACTERS = [
  { id: "pencil", name: "カリカリ", line: "{書|か}いて、ためして、{進|すす}もう！" },
  { id: "eraser", name: "ケシまる", line: "まちがえても、だいじょうぶ！" },
  { id: "book", name: "ペラリ", line: "{次|つぎ}のページが{楽|たの}しみだね！" },
  { id: "bulb", name: "ピカリ", line: "ひらめきは、{急|きゅう}にやってくる！" },
  { id: "lens", name: "ミッケ", line: "よく{見|み}ると、{何|なに}か{見|み}つかるよ！" },
] as const;

export type CharacterId = (typeof CHARACTERS)[number]["id"];

export const isCharacterId = (value: unknown): value is CharacterId =>
  CHARACTERS.some((c) => c.id === value);

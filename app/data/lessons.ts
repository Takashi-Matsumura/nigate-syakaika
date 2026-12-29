import { isJuniorHigh } from "../lib/profile.ts";
import { AI_KINDS, AI_QUESTIONS } from "./ai.ts";
import { CLIMATES, CLIMATE_ZONES } from "./climate.ts";
import { FLASH_KINDS, FLASH_WORDS } from "./flash.ts";
import { INDUSTRIES, INDUSTRY_KINDS } from "./industries.ts";
import { IT_KINDS, IT_WORDS } from "./it-words.ts";
import { LANDS, LAND_KINDS } from "./lands.ts";
import { LANDFORMS, LANDFORM_KINDS } from "./landforms.ts";
import { PREFECTURES, REGIONS, hintsFor } from "./prefectures.ts";
import { SEAS, SEA_KINDS } from "./seas.ts";
import { SITUATIONS, SITUATION_KINDS } from "./situations.ts";
import { SYMBOLS, SYMBOL_KINDS } from "./symbols.ts";
import { WORDS, WORD_KINDS } from "./words.ts";

/** どの教材でも同じ形の問題にして、同じクイズの画面で出す */
export type Question = {
  id: number;
  name: string;
  /** 答えの読み。英語には、カタカナの読みをつけない */
  kana?: string;
  /** 1 から順に出題する */
  level: 1 | 2 | 3;
  group: string;
  /** まとまりの中で、中学生にだけ出すか */
  juniorHigh?: boolean;
  ask: string;
  /** 絵や音のかわりに見せる日本語。これを見て英語で言う */
  prompt?: string;
  /** 答えが文か。長いので、空白で折り返して小さめに出す */
  sentence?: boolean;
  /** 声に出して答えてね、の下に出す補足 */
  lead?: string;
  /** 答えの下に小さく出す */
  note: string;
  hints: { label: string; text: string }[];
  trivia: string;
  /** 英語の例文。あるときは、豆知識のかわりに例文と訳(trivia)を出す */
  example?: string;
};

/** 問題のまとまり。「私の地図」で、まとまりごとに色と数を出す */
export type Group = {
  id: string;
  name: string;
  color: string;
  /** 中学生にだけ出すか */
  juniorHigh?: boolean;
};

export type LessonId = "prefectures" | "landforms" | "seas" | "symbols" | "climate" | "industries" | "lands" | "flash" | "words" | "speak" | "it" | "situations" | "ai";

export type Lesson = {
  /** 記録の保存先の名前にもなるので、あとから変えない */
  id: LessonId;
  title: string;
  /** アイコンの下に出す短い名前。7文字まで */
  short: string;
  about: string;
  /** 全部見つけたときに「◯◯ 全部達成！」と出す */
  everything: string;
  /** 見つけたものがならぶもの。「私の◯◯」「◯◯をリセットする？」と出す */
  thing: string;
  /** 答えが1つに決まらない教材での、答え合わせの言い方 */
  talk?: { check: string; yes: string; recap: string };
  /** 答え合わせのときに出すひとこと */
  look?: string;
  groups: Group[];
  questions: Question[];
  /** まとまりごとに練習できるか */
  practice: boolean;
  /** 英語の音を聞く教材か。英語の声がない端末では使えない */
  sound?: boolean;
  /** 問題を出さず、単語を次々に見せる教材か */
  flash?: boolean;
};

const MAP = "{地図|ちず}";

/** 絵の下ではかなで書く作物の、文章の中での書き方 */
const PRODUCT_LABELS: Record<string, string> = {
  おこめ: "お{米|こめ}",
  おちゃ: "お{茶|ちゃ}",
  ぎゅうにゅう: "{牛|ぎゅう}にゅう",
  "かき（貝）": "かき（{貝|かい}）",
};

const OFFICE_KANA: Record<string, string> = {
  都: "とちょう",
  道: "どうちょう",
  府: "ふちょう",
  県: "けんちょう",
};

const prefectures: Lesson = {
  id: "prefectures",
  thing: MAP,
  title: "{都道府県|とどうふけん}シルエット",
  short: "{都道府県|とどうふけん}",
  about: "{形|かたち}を{見|み}て、{都道府県|とどうふけん}を{当|あ}てよう",
  everything: "47{都道府県|とどうふけん}",
  practice: false,
  groups: REGIONS.map(({ id, name }) => ({ id, name, color: `var(--region-${id})` })),
  questions: PREFECTURES.map((pref) => ({
    id: pref.id,
    name: pref.name,
    kana: pref.kana,
    level: pref.level,
    group: pref.region,
    ask: "この{形|かたち}、どこだ？",
    note: `{${pref.name.at(-1)}庁|${OFFICE_KANA[pref.name.at(-1)!]}}のある{所|ところ}：${pref.capital}`,
    hints: hintsFor(pref),
    trivia: pref.trivia,
  })),
};

const placeHints = ({ place, feature, kana }: { place: string; feature: string; kana: string }) => [
  { label: "{場所|ばしょ}", text: place },
  { label: "とくちょう", text: feature },
  { label: "{最初|さいしょ}の{文字|もじ}", text: `「${kana[0]}」から{始|はじ}まる` },
];

const landforms: Lesson = {
  id: "landforms",
  thing: MAP,
  title: "{山|やま}・{川|かわ}・{平野|へいや}",
  short: "{山|やま}・{川|かわ}・{平野|へいや}",
  about: "{地図|ちず}の{赤|あか}い{所|ところ}の{名前|なまえ}を{当|あ}てよう",
  everything: "{山|やま}・{川|かわ}・{平野|へいや}",
  practice: true,
  groups: LANDFORM_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: LANDFORMS.map((form) => ({
    id: form.id,
    name: form.name,
    kana: form.kana,
    level: form.level,
    group: form.kind,
    ask: LANDFORM_KINDS.find((kind) => kind.id === form.kind)!.ask,
    // 範囲を決めた公的なデータがないため、形はおおよそのもの
    lead: form.kind === "river" ? undefined : "{赤|あか}い{所|ところ}は、およその{場所|ばしょ}だよ。",
    note: form.where ?? form.place,
    hints: placeHints(form),
    trivia: form.trivia,
  })),
};

const seas: Lesson = {
  id: "seas",
  thing: MAP,
  title: "{海|うみ}・{島|しま}・{半島|はんとう}",
  short: "{海|うみ}・{島|しま}・{半島|はんとう}",
  about: "{地図|ちず}の{赤|あか}い{所|ところ}の{名前|なまえ}を{当|あ}てよう",
  everything: "{海|うみ}・{島|しま}・{半島|はんとう}",
  practice: true,
  groups: SEA_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: SEAS.map((place) => {
    const kind = SEA_KINDS.find(({ id }) => id === place.kind)!;
    return {
      id: place.id,
      name: place.name,
      kana: place.kana,
      level: place.level,
      group: place.kind,
      ask: kind.ask,
      lead: kind.lead,
      note: place.where ?? place.place,
      hints: placeHints(place),
      trivia: place.trivia,
    };
  }),
};

const symbols: Lesson = {
  id: "symbols",
  title: "{地図|ちず}{記号|きごう}",
  short: "{地図|ちず}{記号|きごう}",
  about: "{何|なん}の{記号|きごう}か、{当|あ}てよう",
  everything: "{地図|ちず}{記号|きごう}",
  thing: "{記号|きごう}",
  look: "{記号|きごう}の{形|かたち}も、もう{一度|いちど}{見|み}ておこう。",
  practice: true,
  groups: SYMBOL_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: SYMBOLS.map((symbol) => ({
    id: symbol.id,
    name: symbol.name,
    kana: symbol.kana,
    level: symbol.level,
    group: symbol.kind,
    ask: "これは、{何|なん}の{記号|きごう}？",
    note: symbol.about,
    hints: [
      { label: "どんな{所|ところ}？", text: symbol.about },
      { label: "{記号|きごう}の{形|かたち}", text: symbol.form },
      { label: "{最初|さいしょ}の{文字|もじ}", text: `「${symbol.kana[0]}」から{始|はじ}まる` },
    ],
    trivia: symbol.trivia,
  })),
};

const climate: Lesson = {
  id: "climate",
  title: "{気候|きこう}グラフ",
  short: "{気候|きこう}",
  about: "グラフを{見|み}て、どこの{気候|きこう}か{当|あ}てよう",
  everything: "{気候|きこう}グラフ",
  thing: MAP,
  look: "グラフの{形|かたち}も、もう{一度|いちど}{見|み}ておこう。",
  // まとまりを選ぶと答えが分かってしまうので、いつもまぜて出す
  practice: false,
  groups: CLIMATE_ZONES.map(({ id, label }) => ({ id, name: label, color: `var(--climate-${id})` })),
  questions: CLIMATES.map(({ id, zone: zoneId, level, town, prefecture, trivia }) => {
    const zone = CLIMATE_ZONES.find((z) => z.id === zoneId)!;
    return {
      id,
      name: zone.name,
      kana: zone.kana,
      level,
      group: zoneId,
      ask: "どこの{気候|きこう}のグラフ？",
      lead: `${CLIMATE_ZONES.map(({ label }) => label).join("・")}のどれかな？`,
      note: `${town}（${prefecture}）のグラフ`,
      hints: [
        { label: "グラフの{形|かたち}", text: zone.look },
        { label: "その{理由|りゆう}", text: zone.reason },
        { label: "{最初|さいしょ}の{文字|もじ}", text: `「${zone.kana[0]}」から{始|はじ}まる` },
      ],
      trivia,
    };
  }),
};

const industries: Lesson = {
  id: "industries",
  title: "{産業|さんぎょう}のさかんな{所|ところ}",
  short: "{産業|さんぎょう}",
  about: "{農業|のうぎょう}・{水産業|すいさんぎょう}・{工業|こうぎょう}のさかんな{所|ところ}を{当|あ}てよう",
  everything: "{産業|さんぎょう}",
  thing: MAP,
  practice: true,
  groups: INDUSTRY_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: INDUSTRIES.map((industry) => ({
    id: industry.id,
    name: industry.name,
    kana: industry.kana,
    level: industry.level,
    group: industry.kind,
    ask:
      "product" in industry
        ? "{生産|せいさん}{日本一|にほんいち}の{都道府県|とどうふけん}は？"
        : industry.kind === "fish"
          ? "この{漁港|ぎょこう}がある{町|まち}は？"
          : industry.name.endsWith("地帯")
            ? "ここは、{何|なに}{工業地帯|こうぎょうちたい}？"
            : "ここは、{何|なに}{工業地域|こうぎょうちいき}？",
    // 工業のさかんな範囲に、公的に決まった線はない
    lead: industry.kind === "factory" ? "{赤|あか}い{線|せん}は、およその{場所|ばしょ}だよ。" : undefined,
    note: "product" in industry ? `${PRODUCT_LABELS[industry.product] ?? industry.product}の{生産|せいさん}が{日本一|にほんいち}` : industry.place,
    hints: placeHints(industry),
    trivia: industry.trivia,
  })),
};

const lands: Lesson = {
  id: "lands",
  title: "{土地|とち}を{変|か}えた{人|ひと}びと",
  short: "{土地|とち}の{工夫|くふう}",
  about: "{昔|むかし}の{人|ひと}が{困|こま}っていたことを{見|み}て、{自分|じぶん}ならどうするか{言|い}ってみよう",
  everything: "{土地|とち}の{工夫|くふう}",
  thing: "{工夫|くふう}",
  talk: { check: "にた{考|かんが}えを{言|い}えた？", yes: "{言|い}えた！", recap: "その{後|あと}の{話|はなし}" },
  look: "{昔|むかし}の{人|ひと}は、こうしたよ。ほかの{考|かんが}えでも、{困|こま}りごとをへらせるならOK。",
  practice: true,
  groups: LAND_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: LANDS.map(({ id, kind, place, level, ask, action, result, look, think, used, trivia }) => ({
    id,
    name: action,
    sentence: true,
    level,
    group: kind,
    ask,
    lead: `ここは、${place}だよ。`,
    note: result,
    hints: [
      { label: "どんな{土地|とち}？", text: look },
      { label: "{考|かんが}えよう", text: think },
      { label: "{使|つか}った{物|もの}", text: used },
    ],
    trivia,
  })),
};

const FLASH_GROUPS: Group[] = FLASH_KINDS.map(({ id, name }) => ({ id, name, juniorHigh: true, color: `var(--kind-${id})` }));

const flash: Lesson = {
  id: "flash",
  title: "フラッシュ{英単語|えいたんご}",
  short: "フラッシュ",
  about: "{覚|おぼ}えなくてOK！{見|み}たことのある{英語|えいご}をふやそう。1{回|かい}1{分|ぷん}くらいだよ。",
  everything: "フラッシュ{英単語|えいたんご}",
  thing: "{単語|たんご}",
  practice: true,
  flash: true,
  groups: FLASH_GROUPS,
  questions: FLASH_WORDS.map(({ id, kind, word, meaning }) => ({
    id,
    name: word,
    level: 1,
    group: kind,
    note: meaning,
    ask: "",
    hints: [],
    trivia: "",
  })),
};

const ASK_MEANING = "この{英語|えいご}の{意味|いみ}は？";
const LISTEN_AGAIN = "{音|おと}は、{何回|なんかい}{聞|き}いてもOK！";

/** 「〜を{見|み}る」のような意味から、「〜を」などを除いた読みを作る */
const kanaOf = (meaning: string) =>
  meaning
    .replace(/\{!?[^|{}]+\|([^|{}]+)\}/g, "$1")
    .replace(/^（[^）]*）/, "")
    .replace(/^〜(について|のように|を|に|の|が)?/, "");

const firstKanaHint = (kana: string) => ({
  label: "{意味|いみ}の{最初|さいしょ}の{文字|もじ}",
  text: `「${kana[0]}」から{始|はじ}まる`,
});

const words: Lesson = {
  id: "words",
  title: "{英単語|えいたんご}の{聞|き}き{取|と}り",
  short: "{英単語|えいたんご}",
  about: "{英語|えいご}を{聞|き}いて、{意味|いみ}を{当|あ}てよう",
  everything: "{英単語|えいたんご}",
  thing: "{単語|たんご}",
  look: "{音|おと}をまねして、{声|こえ}に{出|だ}して{言|い}ってみよう。",
  practice: true,
  sound: true,
  groups: [
    ...FLASH_GROUPS,
    ...WORD_KINDS.filter(({ id }) => id !== "junior").map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  ],
  questions: [
    ...WORDS.map(({ id, word, meaning, kana, level, kind, about, trivia }) => ({
      id,
      name: word,
      level,
      group: FLASH_WORDS.find((w) => w.id === id)?.kind ?? kind,
      ask: ASK_MEANING,
      lead: LISTEN_AGAIN,
      note: meaning,
      hints: [{ label: "どんな{言葉|ことば}？", text: about }, { label: "つづり", text: word }, firstKanaHint(kana)],
      trivia,
    })),
    ...FLASH_WORDS.flatMap(({ id, word, meaning, kind, example, translation }) =>
      example && translation
        ? [
            {
              id,
              name: word,
              level: 1 as const,
              group: kind,
              ask: ASK_MEANING,
              lead: LISTEN_AGAIN,
              note: meaning,
              hints: [{ label: "つづり", text: word }, { label: "{文|ぶん}の{中|なか}では", text: example }, firstKanaHint(kanaOf(meaning))],
              example,
              trivia: translation,
            },
          ]
        : [],
    ),
  ],
};

/** 例文の問題の番号は、もとの単語の番号にこの数を足したもの。記録に保存されるので、あとから変えない */
export const SENTENCE_ID = 10000;

const SAY_IN_ENGLISH = "{英語|えいご}で{何|なん}と{言|い}う？";

/** 「be good at」を「b• g••• a•」のように、最初の文字だけにする */
const initialsOf = (word: string) => word.replace(/\B[a-z]/g, "•");

/** 例文の中の、その単語の所をあける */
const blankOf = (example: string, word: string) =>
  example.replace(new RegExp(`\\b${word.replace(/^be /, "")}\\b`, "i"), "＿＿＿");

const speaking: Lesson = {
  id: "speak",
  title: "{英語|えいご}で{言|い}ってみよう",
  short: "{言|い}ってみよう",
  about: "{日本語|にほんご}を{見|み}て、{英語|えいご}で{言|い}ってみよう",
  everything: "{言|い}ってみよう",
  thing: "{英語|えいご}",
  look: "ほかの{言|い}い{方|かた}でも、{意味|いみ}が{合|あ}っていればOK。{音|おと}をまねして、もう{一度|いちど}{言|い}ってみよう。",
  practice: true,
  sound: true,
  groups: [...FLASH_GROUPS, { id: "sentence", name: "{例文|れいぶん}", juniorHigh: true, color: "var(--kind-sentence)" }],
  questions: [
    ...FLASH_WORDS.map(({ id, kind, word, meaning, example, translation }) => {
      const listening = words.questions.find((q) => q.id === id)!;
      return {
        id,
        name: word,
        level: 2 as const,
        group: kind,
        prompt: meaning,
        ask: SAY_IN_ENGLISH,
        note: meaning,
        hints: [
          example ? { label: "{文|ぶん}の{中|なか}では", text: blankOf(example, word) } : listening.hints[0],
          { label: "{最初|さいしょ}の{文字|もじ}", text: initialsOf(word) },
        ],
        example,
        trivia: translation ?? listening.trivia,
      };
    }),
    ...FLASH_WORDS.flatMap(({ id, word, example, translation }) =>
      example && translation
        ? [
            {
              id: id + SENTENCE_ID,
              name: example,
              level: 3 as const,
              group: "sentence",
              prompt: translation,
              sentence: true,
              ask: SAY_IN_ENGLISH,
              note: translation,
              hints: [
                { label: "{使|つか}う{言葉|ことば}", text: word },
                { label: "{文|ぶん}の{始|はじ}まり", text: `${example.split(" ").slice(0, 2).join(" ")} …` },
              ],
              example,
              trivia: translation,
            },
          ]
        : [],
    ),
  ],
};

const itWords: Lesson = {
  id: "it",
  title: "ITワード",
  short: "ITワード",
  about: "{動|うご}く{絵|え}を{見|み}て、{何|なん}という{言葉|ことば}か{当|あ}てよう",
  everything: "ITワード",
  thing: "ITワード",
  look: "{絵|え}が、{本当|ほんとう}の{場面|ばめん}に{変|か}わったよ。どこがにているかな？",
  practice: true,
  groups: IT_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: IT_WORDS.map(({ id, kind, name, kana, level, juniorHigh, ask, about, like, scene, trivia }) => ({
    id,
    name,
    kana,
    level,
    group: kind,
    juniorHigh,
    ask,
    note: about,
    hints: [
      { label: "たとえると", text: like },
      { label: "{使|つか}う{場面|ばめん}", text: scene },
      { label: "{最初|さいしょ}の{文字|もじ}", text: `「${(/^[A-Z]/.test(name) ? name : (kana ?? name))[0]}」から{始|はじ}まる` },
    ],
    trivia,
  })),
};

const situations: Lesson = {
  id: "situations",
  title: "これ、どうする？",
  short: "どうする？",
  about: "スマホやパソコンに{出|で}た{画面|がめん}を{見|み}て、{自分|じぶん}ならどうするか{言|い}ってみよう",
  everything: "これ、どうする？",
  thing: "{守|まも}り{方|かた}",
  talk: { check: "にた{答|こた}えを{言|い}えた？", yes: "{言|い}えた！", recap: "{覚|おぼ}えておこう" },
  look: "ほかの{答|こた}えでも、{自分|じぶん}や{友|とも}だちを{守|まも}れるならOK。どうしてそうするのかも{言|い}ってみよう。",
  practice: true,
  groups: SITUATION_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: SITUATIONS.map(({ id, kind, level, juniorHigh, action, reason, look, think, trivia }) => ({
    id,
    name: action,
    sentence: true,
    level,
    group: kind,
    juniorHigh,
    ask: "これ、どうする？",
    lead: "{気|き}をつける{所|ところ}は、あるかな？ないかな？",
    note: reason,
    hints: [
      { label: "よく{見|み}よう", text: look },
      { label: "{考|かんが}えよう", text: think },
      { label: "{答|こた}えの{始|はじ}まり", text: `「${action.split(" ")[0].replace("人", "{人|ひと}")}」` },
    ],
    trivia,
  })),
};

const ai: Lesson = {
  id: "ai",
  title: "AIになってみよう",
  short: "AIになろう",
  about: "AIの{役|やく}になって、{何|なん}と{答|こた}えるか{言|い}ってみよう",
  everything: "AIになってみよう",
  thing: "AIメモ",
  talk: { check: "にた{答|こた}えを{言|い}えた？", yes: "{言|い}えた！", recap: "AIのひみつ" },
  look: "ちがう{答|こた}えでも、{理由|りゆう}を{言|い}えたらOK。どうしてそう{考|かんが}えたのかも{言|い}ってみよう。",
  practice: true,
  groups: AI_KINDS.map(({ id, name }) => ({ id, name, color: `var(--kind-${id})` })),
  questions: AI_QUESTIONS.map(({ id, kind, level, juniorHigh, ask, action, reason, look, think, clue, trivia }) => ({
    id,
    name: action,
    sentence: true,
    level,
    group: kind,
    juniorHigh,
    ask,
    lead: kind === "people" ? "ここではAIにならずに、きみの{考|かんが}えを{言|い}おう。" : "きみは、AIだよ。{何|なん}と{答|こた}える？",
    note: reason,
    hints: [
      { label: "よく{見|み}よう", text: look },
      { label: "{考|かんが}えよう", text: think },
      { label: "もう{少|すこ}し", text: clue },
    ],
    trivia,
  })),
};

export const LESSONS: Record<LessonId, Lesson> = { prefectures, landforms, seas, symbols, climate, industries, lands, flash, words, speak: speaking, it: itWords, situations, ai };

/** 教科。教材を選ぶ画面と「見つけた」の数は、教科ごとに分ける */
export type Subject = {
  id: "social" | "english" | "it";
  name: string;
  /** 10問続けて分かったときのほめ言葉 */
  master: string;
  lessons: Lesson[];
};

export const SUBJECTS: Subject[] = [
  {
    id: "social",
    name: "{社会|しゃかい}",
    master: "{地図|ちず}{博士|はかせ}だ！",
    lessons: [prefectures, landforms, seas, symbols, climate, industries, lands],
  },
  { id: "english", name: "{英語|えいご}", master: "{英語|えいご}{博士|はかせ}だ！", lessons: [flash, words, speaking] },
  { id: "it", name: "IT", master: "IT{博士|はかせ}だ！", lessons: [itWords, situations, ai] },
];

/** その学年に出す教材と問題だけにした教科。出す問題のない教材は除く。中学生には、中学生用のまとまりを先にならべる */
export function subjectsFor(grade: number): Subject[] {
  const junior = isJuniorHigh(grade);
  return SUBJECTS.map((subject) => ({
    ...subject,
    lessons: subject.lessons.flatMap((lesson) => {
      const groups = lesson.groups
        .filter(({ juniorHigh }) => junior || !juniorHigh)
        .toSorted((a, b) => Number(b.juniorHigh ?? false) - Number(a.juniorHigh ?? false));
      const questions = lesson.questions.filter((q) => (junior || !q.juniorHigh) && groups.some((g) => g.id === q.group));
      return questions.length > 0 ? [{ ...lesson, groups, questions }] : [];
    }),
  }));
}

/** フラッシュ英単語で出会った単語を、聞き取りで先に出す */
export const metFirst = (lesson: Lesson, seen: Record<number, number>): Lesson =>
  lesson.id !== "words"
    ? lesson
    : {
        ...lesson,
        questions: lesson.questions.map((q) => {
          if (seen[q.id]) return { ...q, level: 1, lead: "フラッシュで{出会|であ}った{単語|たんご}だよ！" };
          return FLASH_GROUPS.some(({ id }) => id === q.group) ? { ...q, level: 2 } : q;
        }),
      };

/** 聞いて分かった単語と、もう言えた単語の例文を、先に出す */
export const heardFirst = (lesson: Lesson, heard: number[], said: number[]): Lesson => ({
  ...lesson,
  questions: lesson.questions.map((q) => {
    if (q.sentence)
      return said.includes(q.id - SENTENCE_ID) ? { ...q, level: 1, lead: "{前|まえ}に{言|い}えた{言葉|ことば}の{文|ぶん}だよ！" } : q;
    return heard.includes(q.id) ? { ...q, level: 1, lead: "{聞|き}き{取|と}りで{分|わ}かった{単語|たんご}だよ！" } : q;
  }),
});

export const subjectOf = ({ id }: Lesson) => SUBJECTS.find(({ lessons }) => lessons.some((l) => l.id === id))!;

export const nameWithKana = ({ name, kana }: { name: string; kana?: string }) => (kana ? `{!${name}|${kana}}` : name);

import assert from "node:assert/strict";
import { test } from "node:test";
import { AI_KINDS, AI_QUESTIONS } from "../app/data/ai.ts";
import { CLIMATES, CLIMATE_ZONES } from "../app/data/climate.ts";
import { INDUSTRIES } from "../app/data/industries.ts";
import landformData from "../app/data/landforms.json" with { type: "json" };
import { IT_WORDS } from "../app/data/it-words.ts";
import { LANDS } from "../app/data/lands.ts";
import { LANDFORMS } from "../app/data/landforms.ts";
import { LESSONS, SENTENCE_ID, SUBJECTS, heardFirst, metFirst, subjectsFor } from "../app/data/lessons.ts";
import seaData from "../app/data/seas.json" with { type: "json" };
import { SEAS } from "../app/data/seas.ts";
import { SITUATIONS } from "../app/data/situations.ts";
import { canRead } from "../app/lib/kanji.ts";
import { SYMBOL_SHAPES } from "../app/data/symbol-shapes.ts";
import { SYMBOLS } from "../app/data/symbols.ts";
import { FLASH_WORDS } from "../app/data/flash.ts";
import { DECK_SIZE, cardsOf, pickDeck } from "../app/lib/flash.ts";
import { WORDS } from "../app/data/words.ts";
import { pickNext } from "../app/lib/progress.ts";

const plain = (text: string) => text.replace(/\{!?([^|{}]+)\|[^|{}]+\}/g, "$1");

test("漢字には、すべてふりがながある", () => {
  for (const { name, master } of SUBJECTS)
    assert.doesNotMatch(`${name}${master}`.replace(/\{!?[^|{}]+\|[ぁ-んァ-ヶー]+\}/g, ""), /[\p{Script=Han}{}|]/u);
  for (const lesson of Object.values(LESSONS)) {
    const texts = [
      lesson.title,
      lesson.short,
      lesson.about,
      lesson.everything,
      lesson.thing,
      lesson.look ?? "",
      ...lesson.groups.map((g) => g.name),
      ...lesson.questions.flatMap((q) => [q.ask, q.prompt ?? "", q.lead ?? "", q.note, q.trivia, ...q.hints.flatMap((h) => [h.label, h.text])]),
    ];
    for (const text of texts) {
      const rest = text.replace(/\{!?[^|{}]+\|[ぁ-んァ-ヶー]+\}/g, "");
      assert.doesNotMatch(rest, /[\p{Script=Han}{}|]/u, text);
    }
  }
});

test("どの教材も、1つの教科に入っている", () => {
  assert.deepEqual(SUBJECTS.flatMap((s) => s.lessons), Object.values(LESSONS));
});

test("フラッシュと中学の単語は中学生にだけ、先頭に出る。社会はどの学年も同じ", () => {
  for (const grade of [1, 6, 7, 9]) {
    const [social, english] = subjectsFor(grade);
    assert.deepEqual(social.lessons.map((l) => l.questions), SUBJECTS[0].lessons.map((l) => l.questions));
    assert.deepEqual(english.lessons.map((l) => l.id), grade > 6 ? ["flash", "words", "speak"] : ["words"]);
    const { groups, questions } = english.lessons.find((l) => l.id === "words")!;
    assert.equal(groups.some((g) => g.id === "phrase"), grade > 6);
    assert.equal(groups[0].id, grade > 6 ? "verb" : "animal");
    assert.equal(questions.length, grade > 6 ? 60 + FLASH_WORDS.length : 60);
  }
});

test("問題の番号は重ならず、地図や記号にはすべて形がある", () => {
  for (const { questions, groups } of Object.values(LESSONS)) {
    assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
    for (const q of questions) assert.ok(groups.some((g) => g.id === q.group));
  }
  assert.deepEqual(Object.keys(landformData.shapes).map(Number), LANDFORMS.map((f) => f.id));
  assert.deepEqual(Object.keys(seaData.shapes).map(Number), SEAS.map((s) => s.id));
  assert.deepEqual(Object.keys(SYMBOL_SHAPES).map(Number), SYMBOLS.map((s) => s.id));
});

test("初めの2つのヒントでは答えが分からない", () => {
  for (const { name, look, reason } of CLIMATE_ZONES)
    for (const hint of [look, reason]) assert.ok(!plain(hint).includes(name.slice(0, 2)), `${name}: ${hint}`);
  for (const { name, about, form } of SYMBOLS)
    for (const hint of [about, form]) assert.ok(!plain(hint).includes(name.slice(0, 2)), `${name}: ${hint}`);
  for (const { name, ask, like, scene, alt } of IT_WORDS)
    for (const hint of [ask, like, scene, alt]) assert.ok(!plain(hint).includes(name.slice(0, 2)), `${name}: ${hint}`);
  for (const { name, place, feature } of [...LANDFORMS, ...SEAS, ...INDUSTRIES]) {
    for (const hint of [place, feature]) assert.ok(!plain(hint).includes(name.slice(0, 2)), `${name}: ${hint}`);
  }
});

test("ITワードは、小学生に24問、中学生に32問を、種類ごとに同じ数だけ出す", () => {
  for (const [grade, each] of [[1, 6], [6, 6], [7, 8], [9, 8]]) {
    const it = subjectsFor(grade).find(({ id }) => id === "it")!.lessons[0];
    assert.equal(it.questions.length, each * 4);
    for (const { id } of it.groups) assert.equal(it.questions.filter((q) => q.group === id).length, each);
  }
  // 漢字やアルファベットの言葉にだけ、読みがいる
  for (const { name, kana } of IT_WORDS) assert.equal(Boolean(kana), /[\p{Script=Han}A-Za-z]/u.test(name), name);
  for (const q of LESSONS.it.questions) assert.match(q.hints[2].text, /^「[ぁ-んァ-ヶA-Z]」/, q.name);
});

test("「これ、どうする？」は、小学生に16問、中学生に20問を、種類ごとに同じ数だけ出す", () => {
  for (const [grade, each] of [[1, 4], [6, 4], [7, 5]]) {
    const { groups, questions } = subjectsFor(grade).find(({ id }) => id === "it")!.lessons[1];
    assert.equal(questions.length, each * 4);
    for (const { id } of groups) assert.equal(questions.filter((q) => q.group === id).length, each);
  }
});

test("「これ、どうする？」の画面は、漢字に読みがあり、気をつける所にだけ印がある", () => {
  for (const { title, screen, safe, action, look, think } of SITUATIONS) {
    const text = [screen.from, ...screen.lines, screen.button ?? ""].join("\n");
    assert.doesNotMatch(`${title}${text}`.replace(/\{!?[^|{}]+\|[ぁ-んァ-ヶー]+\}/g, ""), /[\p{Script=Han}{}|]/u, title);
    assert.doesNotMatch(text.replace(/\[[^[\]]+\]/g, ""), /[[\]]/, title);
    assert.equal(/\[/.test(text), !safe, title);
    // 答えにはふりがなをつけないので、1年生でも読める漢字だけにする
    assert.ok(canRead(action, 1), action);
    for (const hint of [look, think]) assert.ok(!plain(hint).includes(action.split(" ")[0]), action);
  }
  // ふつうの画面もまぜて、全部をうたがう練習にしない
  assert.equal(SITUATIONS.filter((s) => s.safe).length, 3);
});

test("「土地を変えた人びと」は、漢字に読みがあり、ヒントと絵の説明に答えがない", () => {
  /** 問題文、初めの2つのヒント、昔の絵の説明に書いてはいけない言葉 */
  const secrets: Record<number, RegExp> = {
    5001: /松|まつ|林|木/,
    5002: /堤防|ていぼう|かべ/,
    5003: /茶|ちゃ/,
    5004: /作り直|つくりなお|堤防|ていぼう/,
    5005: /ポンプ|くみ|堤防|ていぼう/,
    5006: /しめき|締め切|堤防|ていぼう|湖/,
    5007: /橋|はし|アーチ/,
    5008: /トンネル|ほる|ほって/,
    5009: /遠く|とおく|水路|引/,
    5010: /上流|川の上|水路/,
    5011: /水門|すいもん|調節/,
    5012: /発電|電気|船/,
  };
  assert.deepEqual(Object.keys(secrets).map(Number), LANDS.map((l) => l.id));
  for (const { id, title, place, ask, action, look, think, alt } of LANDS) {
    assert.doesNotMatch(`${title}${place}`.replace(/\{!?[^|{}]+\|[ぁ-んァ-ヶー]+\}/g, ""), /[\p{Script=Han}{}|]/u, title);
    // 答えにはふりがなをつけないので、1年生でも読める漢字だけにする
    assert.ok(canRead(action, 1), action);
    for (const text of [ask, look, think, alt.before]) assert.doesNotMatch(plain(text), secrets[id], title);
  }
  // 1問だけの種類では、次の問題を選べない
  const { groups, questions } = LESSONS.lands;
  for (const { id } of groups) assert.ok(questions.filter((q) => q.group === id).length >= 2, id);
});

test("「AIになってみよう」は、漢字に読みがあり、初めの2つのヒントと絵の説明に答えがない", () => {
  /** 問題文、初めの2つのヒント、問題の絵の説明に書いてはいけない言葉 */
  const secrets: Record<number, RegExp> = { 
    6001: /分からない|わからない|まちが/,
    6002: /ところ|所/,
    6003: /まちが|ちがう/,
    6004: /うさぎ|しか/,
    6005: /雪/,
    6006: /ちがう|ソラ|モモ/,
    6007: /名前|名まえ|まちが/,
    6008: /ときどき/,
    6009: /何の|なんの/,
    6010: /やさしい/,
    6011: /どこ/,
    6012: /じかん|もちもの|時間|持ち物/,
    6013: /自分/,
    6014: /図かん|たしかめ/,
    6015: /ちがい/,
    6016: /著作権|作りなお/,
  };
  assert.deepEqual(Object.keys(secrets).map(Number), AI_QUESTIONS.map((q) => q.id));
  for (const { id, title, ask, action, look, think, alt } of AI_QUESTIONS) {
    assert.doesNotMatch(title.replace(/\{!?[^|{}]+\|[ぁ-んァ-ヶー]+\}/g, ""), /[\p{Script=Han}{}|]/u, title);
    // 答えにはふりがなをつけないので、1年生でも読める漢字だけにする
    assert.ok(canRead(action, 1), action);
    for (const text of [ask, look, think, alt.before]) assert.doesNotMatch(plain(text), secrets[id], title);
  }
  // どの種類も、小学生に3問、中学生に1問多く出す
  for (const { id } of AI_KINDS) {
    const questions = AI_QUESTIONS.filter(({ kind }) => kind === id);
    assert.equal(questions.length, 4, id);
    assert.equal(questions.filter(({ juniorHigh }) => juniorHigh).length, 1, id);
  }
});

test("フラッシュは、新しい単語に会ったことのある単語をまぜ、2周する", () => {
  const { questions } = LESSONS.flash;
  assert.equal(new Set(FLASH_WORDS.map((w) => w.word)).size, FLASH_WORDS.length);
  const seen: Record<number, number> = {};
  for (let set = 0; questions.some(({ id }) => !seen[id]); set++) {
    assert.ok(set < 40);
    const deck = pickDeck(questions, seen);
    assert.equal(new Set(deck).size, DECK_SIZE);
    if (set > 0) assert.ok(deck.filter(({ id }) => seen[id]).length >= 3);
    const cards = cardsOf(deck);
    assert.equal(cards.length, DECK_SIZE * 2);
    cards.forEach(({ question }, i) => assert.notEqual(question, cards[i - 1]?.question));
    for (const { question } of cards) seen[question.id] = (seen[question.id] ?? 0) + 1;
  }
  assert.equal(pickDeck(questions, seen).length, DECK_SIZE);
});

test("聞き取りの例文には、その単語が入っている", () => {
  for (const { id, word, example, translation } of FLASH_WORDS) {
    if (WORDS.some((w) => w.id === id)) continue;
    assert.ok(example && translation, word);
    assert.match(example, new RegExp(`\\b${word.replace(/^be /, "")}\\b`, "i"));
  }
});

test("聞き取りは、フラッシュで出会った単語を先に出す", () => {
  const seen = { 505: 2, 1401: 1 };
  const { questions } = metFirst(LESSONS.words, seen);
  assert.deepEqual(questions.map((q) => q.id), LESSONS.words.questions.map((q) => q.id));
  const junior = questions.filter((q) => FLASH_WORDS.some((w) => w.id === q.id));
  assert.deepEqual(junior.filter((q) => q.level === 1).map((q) => q.id), [505, 1401]);
  assert.equal(metFirst(LESSONS.seas, seen), LESSONS.seas);
  for (const q of junior) assert.match(q.hints[2].text, /^「[ぁ-んァ-ヶ]」/, q.name);
});

test("英語で言う問題は、最初のヒントに答えがなく、同じ意味の言葉も見分けられる", () => {
  const { questions } = LESSONS.speak;
  const spoken = questions.filter((q) => !q.sentence);
  assert.deepEqual(spoken.map((q) => q.id), FLASH_WORDS.map((w) => w.id));
  for (const { name, hints } of spoken) {
    assert.doesNotMatch(hints[0].text, new RegExp(`\\b${name.replace(/^be /, "")}\\b`, "i"), name);
    assert.ok(FLASH_WORDS.find((w) => w.word === name)!.example ? hints[0].text.includes("＿＿＿") : hints[0].text);
  }
  assert.equal(spoken.find((q) => q.name === "be good at")!.hints[1].text, "b• g••• a•");
  assert.equal(new Set(spoken.map((q) => `${q.prompt}/${q.hints[0].text}`)).size, spoken.length);
  for (const q of questions) assert.ok(q.prompt && q.trivia, q.name);
});

test("英語で言う問題は、聞いて分かった単語と、言えた単語の例文を先に出す", () => {
  const { questions } = heardFirst(LESSONS.speak, [505, 1001], [1406]);
  assert.deepEqual(questions.filter((q) => q.level === 1).map((q) => q.id), [505, 1001, 1406 + SENTENCE_ID]);
  assert.ok(questions.every((q) => q.level === 1 || q.level === (q.sentence ? 3 : 2)));
});

test("英単語は重ならず、最初のヒントに答えがない", () => {
  assert.equal(new Set(WORDS.map((w) => w.word)).size, WORDS.length);
  for (const { word, meaning, about, trivia } of WORDS) {
    assert.match(word, /^[a-z]+( [a-z]+)?$/);
    assert.ok(!plain(about).includes(plain(meaning)), `${word}: ${about}`);
    assert.doesNotMatch(about, new RegExp(`\\b${word}\\b`), word);
    assert.ok(trivia);
  }
});

test("気候のグラフは、ヒントの説明と合っている", () => {
  const sum = (values: number[], months: number[]) => months.reduce((total, m) => total + values[m - 1], 0);
  for (const { zone, town, temperature, rain } of CLIMATES) {
    assert.equal(temperature.length, 12);
    assert.equal(rain.length, 12);
    const winter = sum(rain, [12, 1, 2]);
    const summer = sum(rain, [6, 7, 8]);
    const year = rain.reduce((a, b) => a + b);
    const coldest = Math.min(...temperature);
    const hottest = Math.max(...temperature);
    const fits = {
      hokkaido: coldest < 0 && hottest < 23,
      "japan-sea": winter > summer,
      pacific: summer > winter * 2 && year > 1500,
      highland: year < 1400 && hottest - coldest >= 24,
      "inland-sea": year < 1500 && coldest > 4 && hottest - coldest < 24,
      southwest: coldest >= 15,
    }[zone];
    assert.ok(fits, town);
  }
});

test("まとまりを選ぶと、その中だけから、まだの問題を先に出す", () => {
  const basins = LESSONS.landforms.questions.filter((q) => q.group === "basin");
  const ids = basins.map((q) => q.id);
  const seen: number[] = [];
  for (let turn = 0; turn < ids.length; turn++) seen.push(pickNext(basins, seen, [], turn, seen.at(-1) ?? null));
  assert.deepEqual(seen.toSorted(), ids);
  assert.ok(ids.includes(pickNext(basins, ids, [], 9, ids[0])));
});

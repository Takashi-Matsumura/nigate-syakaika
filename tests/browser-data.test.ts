import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { canRead } from "../app/lib/kanji.ts";
import {
  GRADES,
  type Profile,
  createPasskey,
  deleteProfile,
  loadProfile,
  matchesPasskey,
  saveProfile,
} from "../app/lib/profile.ts";
import { rateFor } from "../app/lib/speech.ts";
import { subjectsFor } from "../app/data/lessons.ts";
import { countFound, deleteProgress, loadProgress, saveProgress } from "../app/lib/progress.ts";

const data = new Map<string, string>();
let full = false;
globalThis.localStorage = {
  getItem: (key: string) => data.get(key) ?? null,
  setItem: (key: string, value: string) => {
    if (full) throw new Error("QuotaExceededError");
    data.set(key, value);
  },
  removeItem: (key: string) => data.delete(key),
} as unknown as Storage;

beforeEach(() => {
  data.clear();
  full = false;
});

test("パスキーは、先頭の0も区別し、数字のまま残さない", async () => {
  const passkey = await createPasskey("0123");
  assert.equal(await matchesPasskey("0123", passkey), true);
  assert.equal(await matchesPasskey("1230", passkey), false);
  assert.match(passkey.hash, /^[0-9a-f]{64}$/);
  assert.notEqual((await createPasskey("0123")).hash, passkey.hash);
});

test("登録と記録は、保存して読み出し、消せる", async () => {
  const profile: Profile = { name: "テスト", avatar: "book", grade: 4, passkey: await createPasskey("0123") };
  assert.equal(loadProfile(), null);
  assert.equal(saveProfile(profile), true);
  assert.deepEqual(loadProfile(), profile);
  assert.equal(saveProgress("prefectures", { collected: [25, 47], bestStreak: 2 }), true);
  assert.equal(saveProgress("landforms", { collected: [104], bestStreak: 1 }), true);
  assert.deepEqual(loadProgress("prefectures"), { collected: [25, 47], bestStreak: 2 });
  assert.deepEqual(loadProgress("landforms"), { collected: [104], bestStreak: 1 });
  deleteProfile();
  deleteProgress();
  assert.equal(data.size, 0);
});

test("中学生は、小学校で習わない漢字にだけふりがながいる", async () => {
  const profile: Profile = { name: "テスト", avatar: "book", grade: 7, passkey: await createPasskey("0123") };
  saveProfile(profile);
  assert.deepEqual(loadProfile(), profile);
  assert.equal(canRead("論", 6), true);
  assert.equal(canRead("論", 7), true);
  for (const grade of [7, 8, 9]) assert.equal(canRead("琵琶湖", grade), false);
});

test("英語の読み上げは、学年が上がるほど速い", () => {
  const rates = GRADES.map(rateFor);
  assert.ok(rates.slice(0, 7).every((rate, i) => rate >= 0.5 && (i === 0 || rate > rates[i - 1])));
  assert.deepEqual(rates.slice(6), [1, 1, 1]);
});

test("フラッシュ英単語の見た回数は、正しい値だけを読み出す", () => {
  data.set("nigate-janai:flash", '{"collected":[501],"bestStreak":0,"seen":{"501":3,"502":-1,"503":"2","9999":1}}');
  assert.deepEqual(loadProgress("flash"), { collected: [501], bestStreak: 0, seen: { 501: 3 } });
});

test("ほかの学年の問題の記録は、数えないが残しておく", () => {
  saveProgress("words", { collected: [101, 501], bestStreak: 1 });
  const words = (grade: number) => subjectsFor(grade).flatMap((s) => s.lessons).find((l) => l.id === "words")!;
  assert.equal(countFound(words(4)), 1);
  assert.equal(countFound(words(7)), 2);
  assert.deepEqual(loadProgress("words").collected, [101, 501]);
});

test("こわれた値は使わない", () => {
  for (const bad of ["{", "null", "[]", '{"name":"a","avatar":"book","grade":10,"passkey":{"salt":"","hash":""}}', '{"name":"a","avatar":1,"grade":4}']) {
    data.set("nigate-janai:profile", bad);
    assert.equal(loadProfile(), null);
  }
  data.set("nigate-janai:prefectures", '{"collected":[25,99,"1",25],"bestStreak":-1}');
  assert.deepEqual(loadProgress("prefectures"), { collected: [25], bestStreak: 0 });
});

test("アイコンが都道府県だったころの登録も、消さずに使う", () => {
  data.set("nigate-janai:profile", '{"name":"a","avatar":25,"grade":4,"passkey":{"salt":"s","hash":"h"}}');
  assert.deepEqual(loadProfile(), {
    name: "a",
    avatar: "pencil",
    grade: 4,
    passkey: { salt: "s", hash: "h" },
  });
});

test("保存できないときは false を返す", () => {
  full = true;
  assert.equal(saveProgress("landforms", { collected: [1], bestStreak: 1 }), false);
});

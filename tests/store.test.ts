import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { openStore } from "../app/lib/store.ts";

const base = { name: "テスト", avatar: 1, grade: 4, passkey: "0123" };

function setup() {
  const clock = { now: 1_000_000 };
  const store = openStore(":memory:", () => clock.now);
  const session = store.register(base);
  assert.ok(session.ok);
  return { store, clock, session, id: session.player.id };
}

test("登録すると、先頭が0のパスキーでもログインできる", () => {
  const { store, id } = setup();
  assert.equal(store.login(id, "0123").ok, true);
  assert.deepEqual(store.login(id, "1230"), { ok: false, reason: "wrong" });
});

test("ブラウザの記録を引きつぎ、おかしな値は捨てる", () => {
  const store = openStore(":memory:");
  const session = store.register({ ...base, progress: { collected: [25, 1, 99, "2", 25], bestStreak: 3 } });
  assert.ok(session.ok);
  assert.deepEqual(session.progress, { collected: [1, 25], bestStreak: 3 });
});

test("正しくない入力は登録できない", () => {
  const { store } = setup();
  const other = { ...base, name: "ほか", avatar: 10 };
  for (const bad of [
    null, undefined, "x", {},
    { ...other, passkey: "123" }, { ...other, passkey: "12345" }, { ...other, passkey: "１２３４" },
    { ...other, passkey: "1234\n" }, { ...other, passkey: 1234 }, { ...other, name: "  " },
    { ...other, name: "123456789" }, { ...other, avatar: 2 }, { ...other, grade: 7 },
  ]) {
    assert.deepEqual(store.register(bad), { ok: false, reason: "invalid" });
  }
  assert.deepEqual(store.register({ ...other, avatar: 1 }), { ok: false, reason: "avatarTaken" });
  assert.deepEqual(store.register({ ...other, name: base.name }), { ok: false, reason: "nameTaken" });
  assert.equal(store.players().length, 1);
});

test("5回まちがえると、正しいパスキーでも時間まで入れない", () => {
  const { store, clock, id } = setup();
  for (let i = 0; i < 4; i++) assert.deepEqual(store.login(id, "9999"), { ok: false, reason: "wrong" });
  assert.deepEqual(store.login(id, "9999"), { ok: false, reason: "locked", minutes: 1 });
  assert.deepEqual(store.login(id, "0123"), { ok: false, reason: "locked", minutes: 1 });
  assert.deepEqual(store.remove(id, "0123"), { ok: false, reason: "locked", minutes: 1 });
  clock.now += 60_000;
  for (let i = 0; i < 4; i++) store.login(id, "9999");
  assert.deepEqual(store.login(id, "9999"), { ok: false, reason: "locked", minutes: 2 });
  clock.now += 120_000;
  assert.equal(store.login(id, "0123").ok, true);
  assert.deepEqual(store.login(id, "9999"), { ok: false, reason: "wrong" });
});

test("保存できるのは、ログイン中の本人の記録だけ", () => {
  const { store, clock, session, id } = setup();
  const other = store.register({ ...base, name: "ほか", avatar: 10 });
  assert.ok(other.ok);
  assert.equal(store.save(session.token, { collected: [1, 2], bestStreak: 2 }), true);
  assert.deepEqual(store.players().map((p) => p.collected), [2, 0]);
  for (const token of ["", "x", id, null, {}]) assert.equal(store.save(token, { collected: [] }), false);

  const again = store.login(id, "0123");
  assert.ok(again.ok);
  assert.deepEqual(again.progress, { collected: [1, 2], bestStreak: 2 });
  assert.equal(store.save(session.token, { collected: [] }), false, "前の画面は使えない");
  store.logout(again.token);
  assert.equal(store.save(again.token, { collected: [] }), false, "ログアウト後は使えない");
  clock.now += 8 * 24 * 60 * 60_000;
  assert.equal(store.save(other.token, { collected: [] }), false, "期限切れは使えない");
});

test("学年の変更と削除には、パスキーがいる", () => {
  const { store, session, id } = setup();
  store.login(id, "9999", 6);
  store.remove(id, "9999");
  assert.equal(store.players()[0].grade, 4);
  assert.deepEqual(store.login(id, "0123", 7), { ok: false, reason: "invalid" });
  store.login(id, "0123", 5);
  assert.equal(store.players()[0].grade, 5);
  assert.deepEqual(store.remove(id, "0123"), { ok: true });
  assert.deepEqual(store.players(), []);
  assert.equal(store.save(session.token, { collected: [1] }), false);
  assert.deepEqual(store.login(id, "0123"), { ok: false, reason: "gone" });
});

test("ファイルに残り、パスキーはそのまま書かれず、リセットしても記録は残る", () => {
  const path = join(mkdtempSync(join(tmpdir(), "nigate-")), "data", "test.db");
  let store = openStore(path);
  const session = store.register({ ...base, passkey: "7391", progress: { collected: [47], bestStreak: 1 } });
  assert.ok(session.ok);
  assert.equal(JSON.stringify(store.players()).includes("7391"), false);
  store.close();
  assert.equal(statSync(path).mode & 0o777, 0o600);
  assert.equal(readFileSync(path, "latin1").includes(session.token), false);
  const db = new DatabaseSync(path);
  assert.match(String(db.prepare("SELECT passkey FROM players").get()?.passkey), /^[0-9a-f]{32}:[0-9a-f]{64}$/);
  db.close();

  execFileSync(process.execPath, ["scripts/reset-passkey.mjs", base.name], {
    env: { ...process.env, NIGATE_DB: path },
  });
  store = openStore(path);
  const [player] = store.players();
  assert.deepEqual([player.hasPasskey, player.collected], [false, 1]);
  assert.equal(store.remove(player.id, "7391").ok, false, "パスキーが無いあいだは消せない");
  assert.equal(store.login(player.id, "1111").ok, true);
  assert.equal(store.login(player.id, "7391").ok, false);
  store.close();
});

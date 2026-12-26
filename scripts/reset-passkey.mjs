// パスキーをわすれたときに、おうちの人が使うスクリプト。進み具合は消えない。
//   npm run reset-passkey               … 登録されているニックネームを表示
//   npm run reset-passkey -- ニックネーム … その人のパスキーを取り消す（次に遊ぶときに決め直す）
import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const path = process.env.NIGATE_DB ?? "data/nigate.db";
if (!existsSync(path)) {
  console.error(`記録のファイルがありません: ${path}`);
  process.exit(1);
}

const db = new DatabaseSync(path, { timeout: 5000 });
db.exec("PRAGMA foreign_keys = ON");
const name = process.argv[2];
const player = name && db.prepare("SELECT id FROM players WHERE name = ?").get(name);

if (player) {
  db.prepare("UPDATE players SET passkey = NULL, misses = 0, locked_until = 0 WHERE id = ?").run(player.id);
  db.prepare("DELETE FROM sessions WHERE player_id = ?").run(player.id);
  console.log(`「${name}」のパスキーを取り消しました。次に遊ぶときに、新しく決めてください。`);
} else {
  if (name) console.error(`「${name}」は登録されていません。`);
  const names = db.prepare("SELECT name FROM players ORDER BY avatar").all().map((p) => p.name);
  console.log(`登録されているニックネーム: ${names.join("、") || "なし"}`);
  if (name) process.exitCode = 1;
}
db.close();

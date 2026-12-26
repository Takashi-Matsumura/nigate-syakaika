import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { chmodSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { AVATARS, GRADES, MAX_NAME_LENGTH, PASSKEY_PATTERN, type Player } from "./players.ts";
import { type Progress, cleanProgress } from "./progress.ts";

/** 続けてこの回数まちがえるたびに、しばらく入れなくする */
const TRIES = 5;
const MINUTE = 60_000;
const SESSION_LIFE = 7 * 24 * 60 * MINUTE;

export type Failure =
  | { ok: false; reason: "wrong" | "gone" | "avatarTaken" | "nameTaken" | "invalid" }
  | { ok: false; reason: "locked"; minutes: number };
export type Session = { ok: true; token: string; player: Player; progress: Progress };

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    avatar INTEGER NOT NULL UNIQUE,
    grade INTEGER NOT NULL,
    passkey TEXT,
    misses INTEGER NOT NULL DEFAULT 0,
    locked_until INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
  ) STRICT;
  CREATE TABLE IF NOT EXISTS progress (
    player_id TEXT PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
    collected TEXT NOT NULL,
    best_streak INTEGER NOT NULL
  ) STRICT;
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  ) STRICT;
`;

type Row = {
  id: string;
  name: string;
  avatar: number;
  grade: number;
  passkey: string | null;
  misses: number;
  locked_until: number;
  collected: string;
  best_streak: number;
};

const FIND = `
  SELECT p.*, g.collected, g.best_streak
  FROM players p JOIN progress g ON g.player_id = p.id
`;

function hashPasskey(passkey: string) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${scryptSync(passkey, salt, 32).toString("hex")}`;
}

function matches(passkey: string, stored: string) {
  const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "hex"));
  return timingSafeEqual(scryptSync(passkey, salt, 32), hash);
}

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
const isPasskey = (value: unknown): value is string =>
  typeof value === "string" && PASSKEY_PATTERN.test(value);
const isGrade = (value: unknown): value is number =>
  typeof value === "number" && GRADES.includes(value);

const progressOf = (row: Row) =>
  cleanProgress({ collected: JSON.parse(row.collected), bestStreak: row.best_streak });

const playerOf = (row: Row): Player => ({
  id: row.id,
  name: row.name,
  avatar: row.avatar,
  grade: row.grade,
  hasPasskey: row.passkey !== null,
  collected: progressOf(row).collected.length,
});

/**
 * プレイヤーと進み具合の保存。引数はブラウザから直接届くので、すべてここで確かめる。
 * 処理は同期なので、同時に何度も試して回数の制限をすりぬけることはできない。
 */
export function openStore(path: string, now: () => number = Date.now) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path, { timeout: 5000 });
  if (path !== ":memory:") chmodSync(path, 0o600);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  db.exec(SCHEMA);

  const transaction = <T>(run: () => T): T => {
    db.exec("BEGIN IMMEDIATE");
    try {
      const result = run();
      db.exec("COMMIT");
      return result;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  };

  const find = (id: unknown) =>
    typeof id === "string"
      ? (db.prepare(`${FIND} WHERE p.id = ?`).get(id) as Row | undefined)
      : undefined;

  /** 合っていれば null */
  const check = (row: Row, passkey: string): Failure | null => {
    const wait = row.locked_until - now();
    if (wait > 0) return { ok: false, reason: "locked", minutes: Math.ceil(wait / MINUTE) };
    if (row.passkey !== null && matches(passkey, row.passkey)) {
      db.prepare("UPDATE players SET misses = 0, locked_until = 0 WHERE id = ?").run(row.id);
      return null;
    }
    const misses = row.misses + 1;
    // 5回で1分、10回で2分、15回で4分…と延ばし、最長で1時間
    const minutes = misses % TRIES === 0 ? Math.min(2 ** (misses / TRIES - 1), 60) : 0;
    db.prepare("UPDATE players SET misses = ?, locked_until = ? WHERE id = ?").run(
      misses,
      minutes ? now() + minutes * MINUTE : 0,
      row.id,
    );
    return minutes ? { ok: false, reason: "locked", minutes } : { ok: false, reason: "wrong" };
  };

  /** 前の画面は使えなくなる。古い画面の記録で上書きされるのを防ぐため */
  const startSession = (id: string): Session => {
    const token = randomBytes(32).toString("base64url");
    db.prepare("DELETE FROM sessions WHERE player_id = ? OR expires_at <= ?").run(id, now());
    db.prepare("INSERT INTO sessions VALUES (?, ?, ?)").run(
      hashToken(token),
      id,
      now() + SESSION_LIFE,
    );
    const row = find(id)!;
    return { ok: true, token, player: playerOf(row), progress: progressOf(row) };
  };

  return {
    players(): Player[] {
      return (db.prepare(`${FIND} ORDER BY p.avatar`).all() as Row[]).map(playerOf);
    },

    register(input: unknown): Session | Failure {
      const { name, avatar, grade, passkey, progress } = Object(input) as Record<string, unknown>;
      const trimmed = typeof name === "string" ? name.trim() : "";
      if (
        !trimmed ||
        [...trimmed].length > MAX_NAME_LENGTH ||
        typeof avatar !== "number" ||
        !AVATARS.includes(avatar) ||
        !isGrade(grade) ||
        !isPasskey(passkey)
      ) {
        return { ok: false, reason: "invalid" };
      }
      return transaction(() => {
        if (db.prepare("SELECT 1 FROM players WHERE avatar = ?").get(avatar)) {
          return { ok: false, reason: "avatarTaken" };
        }
        if (db.prepare("SELECT 1 FROM players WHERE name = ?").get(trimmed)) {
          return { ok: false, reason: "nameTaken" };
        }
        const id = randomUUID();
        const { collected, bestStreak } = cleanProgress(progress);
        db.prepare(
          "INSERT INTO players (id, name, avatar, grade, passkey, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        ).run(id, trimmed, avatar, grade, hashPasskey(passkey), now());
        db.prepare("INSERT INTO progress VALUES (?, ?, ?)").run(
          id,
          JSON.stringify(collected),
          bestStreak,
        );
        return startSession(id);
      });
    },

    /** grade があれば、学年も変える */
    login(id: unknown, passkey: unknown, grade?: unknown): Session | Failure {
      if (!isPasskey(passkey) || (grade !== undefined && !isGrade(grade))) {
        return { ok: false, reason: "invalid" };
      }
      return transaction(() => {
        const row = find(id);
        if (!row) return { ok: false, reason: "gone" };
        if (row.passkey === null) {
          db.prepare("UPDATE players SET passkey = ? WHERE id = ?").run(hashPasskey(passkey), row.id);
        } else {
          const failure = check(row, passkey);
          if (failure) return failure;
        }
        if (grade !== undefined) {
          db.prepare("UPDATE players SET grade = ? WHERE id = ?").run(grade, row.id);
        }
        return startSession(row.id);
      });
    },

    remove(id: unknown, passkey: unknown): { ok: true } | Failure {
      if (!isPasskey(passkey)) return { ok: false, reason: "invalid" };
      return transaction(() => {
        const row = find(id);
        if (!row) return { ok: false, reason: "gone" };
        const failure = check(row, passkey);
        if (failure) return failure;
        db.prepare("DELETE FROM players WHERE id = ?").run(row.id);
        return { ok: true };
      });
    },

    /** ログイン中でなければ false */
    save(token: unknown, progress: unknown): boolean {
      if (typeof token !== "string") return false;
      const { collected, bestStreak } = cleanProgress(progress);
      const { changes } = db
        .prepare(
          `UPDATE progress SET collected = ?, best_streak = ?
           WHERE player_id = (SELECT player_id FROM sessions WHERE token_hash = ? AND expires_at > ?)`,
        )
        .run(JSON.stringify(collected), bestStreak, hashToken(token), now());
      return Number(changes) === 1;
    },

    logout(token: unknown) {
      if (typeof token !== "string") return;
      db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
    },

    close: () => db.close(),
  };
}

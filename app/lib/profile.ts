import { CHARACTERS, type CharacterId, isCharacterId } from "../data/characters.ts";

/** 学ぶ人。1つのブラウザに1人だけで、このブラウザの中にだけ保存する */
export type Profile = {
  name: string;
  avatar: CharacterId;
  /** 1〜6 は小学生、7〜9 は中学1〜3年生 */
  grade: number;
  passkey: Passkey;
};

/** 数字をそのまま残さないための形。4けたしかないので、調べれば分かってしまう「かんたんなカギ」 */
export type Passkey = { salt: string; hash: string };

export const MAX_NAME_LENGTH = 8;
export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
/** 小学校の学年の数。これより上は中学生 */
export const ELEMENTARY = 6;
export const isJuniorHigh = (grade: number) => grade > ELEMENTARY;
export const PASSKEY_PATTERN = /^[0-9]{4}$/;

const KEY = "nigate-janai:profile";

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

/** https か localhost でだけ動く */
async function digest(digits: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${digits}`);
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
}

export async function createPasskey(digits: string): Promise<Passkey> {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  return { salt, hash: await digest(digits, salt) };
}

export const matchesPasskey = async (digits: string, { salt, hash }: Passkey) =>
  (await digest(digits, salt)) === hash;

/** アイコンが都道府県だったころの登録も、ほかの内容はそのまま使う */
const isProfile = (value: unknown): value is Omit<Profile, "avatar"> & { avatar: unknown } => {
  if (typeof value !== "object" || value === null) return false;
  const { name, grade, passkey } = value as Record<string, unknown>;
  const { salt, hash } = Object(passkey) as Record<string, unknown>;
  return (
    typeof name === "string" &&
    GRADES.includes(grade as number) &&
    typeof salt === "string" &&
    typeof hash === "string"
  );
};

export function loadProfile(): Profile | null {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!isProfile(data)) return null;
    const { avatar } = data;
    return { ...data, avatar: isCharacterId(avatar) ? avatar : CHARACTERS[0].id };
  } catch {
    return null;
  }
}

/** 保存できなければ false */
export function saveProfile(profile: Profile): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}

export function deleteProfile() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}

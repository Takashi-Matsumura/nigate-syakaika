"use server";

import { store } from "./lib/db";

// ここの関数は、画面を通さず直接呼び出せる。値の確認と本人の確認は store の中で行う

export async function getPlayers() {
  return store().players();
}

export async function register(input: unknown) {
  return store().register(input);
}

export async function login(id: unknown, passkey: unknown, grade?: unknown) {
  return store().login(id, passkey, grade);
}

export async function removePlayer(id: unknown, passkey: unknown) {
  return store().remove(id, passkey);
}

export async function saveProgress(token: unknown, progress: unknown) {
  return store().save(token, progress);
}

export async function logout(token: unknown) {
  store().logout(token);
  return store().players();
}

"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { getPlayers, login, logout, register, removePlayer, saveProgress } from "../actions";
import {
  type LocalPlayer,
  forgetLegacyProgress,
  forgetLocalPlayer,
  loadLegacyProgress,
  loadLocalPlayers,
  loadLocalProgress,
} from "../lib/local";
import type { Player } from "../lib/players";
import type { Progress } from "../lib/progress";
import type { Session } from "../lib/store";
import { Furigana, GradeContext } from "./furigana";
import { Quiz } from "./quiz";
import { type NewPlayer, TitleScreen } from "./title-screen";

const noSubscribe = () => () => {};

/** 出題がランダムで、ブラウザに残る前の記録も読むので、ブラウザでだけ描画する */
export function App({ initialPlayers }: { initialPlayers: Player[] }) {
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  return inBrowser ? (
    <Main initialPlayers={initialPlayers} />
  ) : (
    <main className="game" aria-busy="true" />
  );
}

type SaveError = "failed" | "signedOut" | null;

function Main({ initialPlayers }: { initialPlayers: Player[] }) {
  const [players, setPlayers] = useState(initialPlayers);
  const [locals, setLocals] = useState(loadLocalPlayers);
  const [session, setSession] = useState<Session | null>(null);
  const [saveError, setSaveError] = useState<SaveError>(null);
  /** まだサーバに届いていない、いちばん新しい進み具合 */
  const unsaved = useRef<Progress | null>(null);

  const refresh = async () => setPlayers(await getPlayers());

  const start = (next: Session) => {
    unsaved.current = null;
    setSaveError(null);
    setSession(next);
  };

  const create = async ({ local, ...input }: NewPlayer) => {
    const isFirst = players.length === 0 && locals.length === 0;
    const progress = local
      ? loadLocalProgress(local.id)
      : isFirst
        ? loadLegacyProgress()
        : undefined;
    const result = await register({ ...input, progress });
    if (!result.ok) return result;
    // サーバに保存できてから、ブラウザの記録を消す
    if (local) {
      forgetLocalPlayer(local.id);
      setLocals(loadLocalPlayers());
    } else if (isFirst) {
      forgetLegacyProgress();
    }
    start(result);
    return null;
  };

  const enter = async (player: Player, passkey: string, grade?: number) => {
    const result = await login(player.id, passkey, grade);
    if (!result.ok) return result;
    start(result);
    return null;
  };

  const remove = async (player: Player, passkey: string) => {
    const result = await removePlayer(player.id, passkey);
    if (!result.ok) return result;
    setPlayers(players.filter((p) => p.id !== player.id));
    return null;
  };

  const removeLocal = (player: LocalPlayer) => {
    forgetLocalPlayer(player.id);
    setLocals(loadLocalPlayers());
  };

  const save = async (token: string, progress: Progress) => {
    unsaved.current = progress;
    try {
      const saved = await saveProgress(token, progress);
      if (saved && unsaved.current === progress) unsaved.current = null;
      setSaveError(saved ? null : "signedOut");
    } catch {
      setSaveError("failed");
    }
  };

  const exit = async (token: string) => {
    // 届いていない記録があれば、画面を閉じる前にもう一度送る
    if (unsaved.current && saveError !== "signedOut") {
      await save(token, unsaved.current);
      if (unsaved.current) return;
    }
    try {
      setPlayers(await logout(token));
    } catch {}
    setSession(null);
    setSaveError(null);
  };

  if (!session) {
    return (
      <TitleScreen
        players={players}
        // 同じアイコンがサーバにあるときは、サーバの記録を使う
        locals={locals.filter((local) => !players.some((p) => p.avatar === local.avatar))}
        onCreate={create}
        onLogin={enter}
        onDelete={remove}
        onDeleteLocal={removeLocal}
        onRefresh={refresh}
      />
    );
  }

  const { token, player, progress } = session;
  return (
    <GradeContext value={player.grade}>
      <Quiz
        key={token}
        player={player}
        initialProgress={progress}
        onSave={(next) => save(token, next)}
        onExit={() => exit(token)}
      />
      {saveError && (
        <div className="save-error" role="alert">
          <p>
            <Furigana
              text={
                saveError === "failed"
                  ? "{記録|きろく}を{保存|ほぞん}できなかったよ。"
                  : "ほかの{画面|がめん}で{始|はじ}めたので、ここではもう{記録|きろく}できないよ。"
              }
            />
          </p>
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => {
              if (saveError === "signedOut") exit(token);
              else if (unsaved.current) save(token, unsaved.current);
            }}
          >
            <Furigana text={saveError === "failed" ? "もう{一度|いちど}" : "タイトルへ"} />
          </button>
        </div>
      )}
    </GradeContext>
  );
}

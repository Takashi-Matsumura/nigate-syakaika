"use client";

import { useEffect, useRef, useState } from "react";
import { PREFECTURES, REGIONS, TOTAL, hintsFor } from "../data/prefectures";
import {
  EMPTY_PROGRESS,
  type Retry,
  loadProgress,
  pickNext,
  saveProgress,
} from "../lib/progress";
import type { Player } from "../lib/players";
import { Avatar } from "./avatar";
import { JapanStage } from "./japan-stage";

type Phase = "asking" | "revealed" | "known" | "unknown";

export function MapCredit() {
  return (
    <footer>
      地図：
      <a href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noreferrer">
        「地球地図日本」（国土地理院）
      </a>
      を加工して作成。びわ湖は Natural Earth。はなれた島の一部は省いています。
    </footer>
  );
}

function streakMessage(streak: number) {
  if (streak >= 10) return "ちずはかせ だ！";
  if (streak >= 5) return "すごい いきおい！";
  if (streak >= 3) return "いい ちょうし！";
  return "やったね！";
}

export function Quiz({ player, onExit }: { player: Player; onExit: () => void }) {
  const [progress, setProgress] = useState(() => loadProgress(player.id));
  const [retries, setRetries] = useState<Retry[]>([]);
  const [turn, setTurn] = useState(0);
  const [currentId, setCurrentId] = useState(() => pickNext(progress.collected, [], 0, null));
  const [phase, setPhase] = useState<Phase>("asking");
  const [hintCount, setHintCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mapOpen, setMapOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const pref = PREFECTURES.find((p) => p.id === currentId)!;
  const hints = hintsFor(pref);
  const { collected, bestStreak } = progress;
  const complete = collected.length === TOTAL;
  const answered = phase === "known" || phase === "unknown";

  const update = (next: typeof progress) => {
    setProgress(next);
    saveProgress(player.id, next);
  };

  const showHint = () => setHintCount((n) => Math.min(n + 1, hints.length));
  const reveal = () => setPhase("revealed");

  const judge = (known: boolean) => {
    const others = retries.filter((r) => r.id !== currentId);
    if (known) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setRetries(others);
      update({
        collected: collected.includes(currentId) ? collected : [...collected, currentId],
        bestStreak: Math.max(bestStreak, nextStreak),
      });
      setPhase("known");
    } else {
      setStreak(0);
      setRetries([...others, { id: currentId, dueTurn: turn + 4 }]);
      setPhase("unknown");
    }
  };

  const goNext = () => {
    setCurrentId(pickNext(collected, retries, turn + 1, currentId));
    setTurn(turn + 1);
    setHintCount(0);
    setPhase("asking");
  };

  const reset = () => {
    update(EMPTY_PROGRESS);
    setRetries([]);
    setStreak(0);
    setTurn(turn + 1);
    setCurrentId(pickNext([], [], 0, currentId));
    setHintCount(0);
    setPhase("asking");
    setConfirmReset(false);
    setMapOpen(false);
  };

  const closeMap = () => {
    setMapOpen(false);
    setConfirmReset(false);
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
    // ボタンを選んでいるときの Enter / スペースは、そのボタンにまかせる
    const onButton = event.target instanceof HTMLButtonElement;
    const go = !onButton && (event.key === "Enter" || event.key === " ");
    const key = event.key.toLowerCase();

    if (mapOpen) {
      if (key === "escape" || key === "m") closeMap();
      return;
    }
    if (key === "m") setMapOpen(true);
    else if (phase === "asking" && key === "h") showHint();
    else if (phase === "asking" && go) reveal();
    else if (phase === "revealed" && key === "1") judge(true);
    else if (phase === "revealed" && key === "2") judge(false);
    else if (answered && go) goNext();
    else return;
    event.preventDefault();
  };

  const onKeyRef = useRef(onKey);
  useEffect(() => {
    onKeyRef.current = onKey;
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyRef.current(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <main className="game">
      <section className="stage" aria-label="もんだい">
        <JapanStage
          question={mapOpen ? null : pref}
          questionKey={turn}
          revealed={phase !== "asking"}
          celebrate={phase === "known" ? streak : 0}
          collected={collected}
        />
        <div aria-live="polite">
          {!mapOpen && phase !== "asking" && (
            <div className="answer" key={turn}>
              <p className="answer-kana">{pref.kana}</p>
              <p className="answer-name" aria-label={pref.name}>
                {[...pref.name].map((char, i) => (
                  <span key={i} aria-hidden="true" style={{ animationDelay: `${900 + i * 130}ms` }}>
                    {char}
                  </span>
                ))}
              </p>
              <p className="answer-capital">
                {pref.id === 13 ? "都庁" : pref.id === 1 ? "道庁" : pref.name.endsWith("府") ? "府庁" : "県庁"}
                のある所：{pref.capital}
              </p>
            </div>
          )}
        </div>
      </section>

      <aside className="panel">
        <header className="panel-head">
          <h1 className="sr-only">ニガテじゃない 都道府県シルエット</h1>
          <button type="button" className="btn btn-quiet player-chip" onClick={onExit} aria-label={`${player.name}。タイトルにもどる`}>
            <Avatar id={player.avatar} />
            <span>
              {player.name}
              <small>タイトルへ</small>
            </span>
          </button>
          <button type="button" className="btn btn-quiet" onClick={mapOpen ? closeMap : () => setMapOpen(true)}>
            {mapOpen ? "クイズにもどる" : "わたしの地図"} <kbd>M</kbd>
          </button>
        </header>

        <div className="score">
          <p>
            <strong>{collected.length}</strong> / {TOTAL} 見つけた
          </p>
          <progress max={TOTAL} value={collected.length} aria-label="見つけた都道府県" />
          <p className="streak" data-tier={streak >= 10 ? 3 : streak >= 5 ? 2 : streak >= 2 ? 1 : 0} key={streak}>
            {streak >= 2 ? `${streak}れんぞく！` : bestStreak >= 2 ? `さいこう ${bestStreak}れんぞく` : "\u00a0"}
          </p>
        </div>

        {mapOpen ? (
          <div className="panel-body">
            <h2>{complete ? "47都道府県 ぜんぶ せいは！" : "わたしの地図"}</h2>
            <ul className="regions">
              {REGIONS.map((region) => {
                const all = PREFECTURES.filter((p) => p.region === region.id);
                const done = all.filter((p) => collected.includes(p.id)).length;
                return (
                  <li key={region.id}>
                    <i style={{ background: `var(--region-${region.id})` }} />
                    {region.name}
                    <span>
                      {done} / {all.length}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="actions">
              {confirmReset ? (
                <>
                  <p>地図の色が ぜんぶ消えるよ。いい？</p>
                  <button type="button" className="btn btn-soft" onClick={() => setConfirmReset(false)}>
                    やめておく
                  </button>
                  <button type="button" className="btn btn-quiet" onClick={reset}>
                    ぜんぶ消す
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn-quiet" onClick={() => setConfirmReset(true)}>
                  さいしょから やりなおす
                </button>
              )}
            </div>
          </div>
        ) : phase === "asking" ? (
          <div className="panel-body" key="asking">
            <h2>この形、どこだ？</h2>
            <p>声に出して答えてみよう。ヒントは何回見てもOK！</p>
            <ol className="hints" aria-live="polite">
              {hints.slice(0, hintCount).map((hint) => (
                <li key={hint.label}>
                  <span>{hint.label}</span>
                  {hint.text}
                </li>
              ))}
            </ol>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={reveal}>
                答えを見る <kbd>Enter</kbd>
              </button>
              <button type="button" className="btn btn-soft" onClick={showHint} disabled={hintCount === hints.length}>
                {hintCount === hints.length ? "ヒントは ここまで" : `ヒント ${hintCount + 1}`} <kbd>H</kbd>
              </button>
            </div>
          </div>
        ) : phase === "revealed" ? (
          <div className="panel-body" key="revealed">
            <h2>答えは 合っていた？</h2>
            <p>地図のどこにあるかも、見ておこう。</p>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={() => judge(true)}>
                わかった！ <kbd>1</kbd>
              </button>
              <button type="button" className="btn btn-soft" onClick={() => judge(false)}>
                まだ <kbd>2</kbd>
              </button>
            </div>
          </div>
        ) : (
          <div className="panel-body" key="answered">
            <h2>
              {phase === "unknown"
                ? "だいじょうぶ、また出るよ"
                : complete
                  ? "47都道府県 ぜんぶ せいは！"
                  : streakMessage(streak)}
            </h2>
            <div className="trivia">
              <h3>{pref.name}の まめちしき</h3>
              <p>{pref.trivia}</p>
            </div>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={goNext}>
                次の問題へ <kbd>Enter</kbd>
              </button>
            </div>
          </div>
        )}

        <MapCredit />
      </aside>
    </main>
  );
}

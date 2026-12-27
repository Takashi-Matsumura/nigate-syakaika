import { useContext, useEffect, useRef, useState } from "react";
import type { CharacterId } from "../data/characters";
import type { Lesson, Question } from "../data/lessons";
import { cardsOf, pickDeck } from "../lib/flash";
import type { Progress } from "../lib/progress";
import { speak, stopSpeaking, useCanSpeak } from "../lib/speech";
import { Avatar } from "./avatar";
import { Furigana, GradeContext, plainText } from "./furigana";
import { Footer } from "./quiz";

type Props = {
  lesson: Lesson;
  /** このまとまりだけを見る。null なら全部 */
  group: string | null;
  player: { name: string; avatar: CharacterId };
  initialProgress: Progress;
  onSave: (progress: Progress) => void;
  onExit: () => void;
};

/** つづりだけを見せる時間と、意味もいっしょに見せる時間(ミリ秒) */
const TIMES = {
  first: { word: 1100, meaning: 1500 },
  recall: { word: 2000, meaning: 1300 },
};

/** 単語が次々に流れる画面。答え合わせはなく、見た回数だけを数える */
export function Flash({ lesson, group, player, initialProgress, onSave, onExit }: Props) {
  const grade = useContext(GradeContext);
  const canSpeak = useCanSpeak();
  const questions = lesson.questions.filter((q) => !group || q.group === group);

  const [progress, setProgress] = useState(initialProgress);
  const seen = progress.seen ?? {};
  const [deck, setDeck] = useState(() => pickDeck(questions, seen));
  const [cards, setCards] = useState(() => cardsOf(deck));
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  const card = cards.at(index);
  const word = card?.question.name;
  const met = questions.filter(({ id }) => seen[id]).length;

  /** 意味を出して、見た回数を1つふやす */
  const showMeaning = ({ id }: Question) => {
    const nextSeen = { ...seen, [id]: (seen[id] ?? 0) + 1 };
    const next = {
      ...progress,
      seen: nextSeen,
      collected: progress.collected.includes(id) ? progress.collected : [...progress.collected, id],
    };
    setProgress(next);
    onSave(next);
    setOpen(true);
  };

  /** 意味がまだなら意味を出し、出ていれば次のカードへ */
  const advance = () => {
    if (!card) return;
    if (!open) return showMeaning(card.question);
    setOpen(false);
    setIndex(index + 1);
  };

  const start = (nextDeck: Question[]) => {
    setDeck(nextDeck);
    setCards(cardsOf(nextDeck));
    setIndex(0);
    setOpen(false);
    setPaused(false);
  };

  const advanceRef = useRef(advance);
  useEffect(() => {
    advanceRef.current = advance;
  });

  useEffect(() => {
    if (!card || paused) return;
    const times = card.recall ? TIMES.recall : TIMES.first;
    const timer = setTimeout(() => advanceRef.current(), open ? times.meaning : times.word);
    return () => clearTimeout(timer);
  }, [card, open, paused]);

  useEffect(() => {
    if (!word) return;
    speak(word, grade);
    return stopSpeaking;
  }, [word, index, cards, grade]);

  // ほかの画面を見ているあいだに、単語が流れてしまわないようにする
  useEffect(() => {
    const onHide = () => document.hidden && setPaused(true);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      // ボタンを選んでいるときの Enter / スペースは、そのボタンにまかせる
      if (event.target instanceof HTMLButtonElement) return;
      if (event.key === " ") setPaused((p) => !p);
      else if (event.key === "Enter") advanceRef.current();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const times = card && (seen[card.question.id] ?? 0) + (open ? 0 : 1);

  return (
    <main className="flash">
      <header>
        <h1 className="sr-only">ニガテじゃない {plainText(lesson.title)}</h1>
        <button type="button" className="btn btn-quiet player-chip" onClick={onExit} aria-label={`${player.name}。教材を選ぶ画面にもどる`}>
          <Avatar id={player.avatar} />
          <span>
            {player.name}
            <small>やめる</small>
          </span>
        </button>
        <p>
          <strong>{met}</strong> / {questions.length} <Furigana text="{出会|であ}った" />
        </p>
      </header>
      <progress max={cards.length} value={index} aria-label="このセットの進み具合" />

      {card ? (
        <>
          <section className="flash-card" data-open={open} aria-label="単語カード">
            <p className="flash-times">{times === 1 ? "はじめまして！" : <Furigana text={`${times}{回目|かいめ}`} />}</p>
            <p className="flash-word" lang="en" key={index}>
              {word}
            </p>
            <p className="flash-meaning">
              {open ? <Furigana text={card.question.note} /> : card.recall ? <span>なんだっけ？</span> : "\u00a0"}
            </p>
          </section>
          <p className="flash-lead">
            <Furigana text="{覚|おぼ}えなくてOK。ながめるだけでいいよ。" />
          </p>
          <div className="actions">
            <button type="button" className="btn btn-soft" onClick={() => setPaused(!paused)}>
              {paused ? "つづける" : "とめる"} <kbd>Space</kbd>
            </button>
            <button type="button" className="btn btn-main" onClick={advance}>
              <Furigana text="{次|つぎ}へ" /> <kbd>Enter</kbd>
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>
            <Furigana text={`${deck.length}この{英語|えいご}に{出会|であ}ったよ！`} />
          </h2>
          <ul className="flash-list">
            {deck.map(({ id, name, note }) => (
              <li key={id}>
                <button type="button" onClick={() => speak(name, grade)} disabled={!canSpeak}>
                  <b lang="en">{name}</b>
                  <span>
                    <Furigana text={note} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="actions">
            <button type="button" className="btn btn-soft" onClick={() => start(deck)}>
              <Furigana text="もう1{回|かい}" />
            </button>
            <button type="button" className="btn btn-main" onClick={() => start(pickDeck(questions, seen))}>
              <Furigana text="{次|つぎ}の{単語|たんご}へ" />
            </button>
          </div>
          <Footer lessonId={lesson.id} />
        </>
      )}
    </main>
  );
}

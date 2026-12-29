"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { type Lesson, type LessonId, nameWithKana, subjectOf } from "../data/lessons";
import {
  type Progress,
  type Retry,
  pickNext,
} from "../lib/progress";
import type { CharacterId } from "../data/characters";
import { Avatar } from "./avatar";
import { Furigana, GradeContext, plainText } from "./furigana";
import { AiStage, LandStage } from "./card-stage";
import { ClimateStage } from "./climate-stage";
import { IndustryStage } from "./industry-stage";
import { ItStage } from "./it-stage";
import { JapanStage } from "./japan-stage";
import { LandformStage } from "./landform-stage";
import { SeaStage } from "./sea-stage";
import { SituationStage } from "./situation-stage";
import { SpeakStage } from "./speak-stage";
import { SymbolStage } from "./symbol-stage";
import { WordStage } from "./word-stage";
import { speak } from "../lib/speech";

const STAGES = { prefectures: JapanStage, landforms: LandformStage, seas: SeaStage, symbols: SymbolStage, climate: ClimateStage, industries: IndustryStage, lands: LandStage, words: WordStage, speak: SpeakStage, it: ItStage, situations: SituationStage, ai: AiStage };

type Phase = "asking" | "revealed" | "known" | "unknown";

export function Footer({ lessonId }: { lessonId?: LessonId }) {
  if (lessonId === "words" || lessonId === "flash" || lessonId === "speak")
    return (
      <footer>
        {lessonId !== "words" && (
          <>
            単語：
            <a href="https://www.cefr-j.org/download.html" target="_blank" rel="noreferrer">
              CEFR-J Wordlist Version 1.5
            </a>
            （東京外国語大学投野由紀夫研究室）から選定。
          </>
        )}
        <small className="copyright">© 2026 Takashi Matsumura</small>
      </footer>
    );
  if (lessonId === "ai" || lessonId === "lands" || lessonId === "it" || lessonId === "situations")
    return (
      <footer>
        <small className="copyright">© 2026 Takashi Matsumura</small>
      </footer>
    );
  if (lessonId === "symbols")
    return (
      <footer>
        記号：
        <a
          href="https://www.gsi.go.jp/kohokocho/map-sign-tizukigou-2022-itiran.html"
          target="_blank"
          rel="noreferrer"
        >
          「地図記号一覧」（国土地理院）
        </a>
        をもとに作図。
        <small className="copyright">© 2026 Takashi Matsumura</small>
      </footer>
    );
  return (
    <footer>
      {lessonId === "climate" && (
        <>
          グラフ：
          <a href="https://www.data.jma.go.jp/stats/etrn/index.php" target="_blank" rel="noreferrer">
            「過去の気象データ検索」（気象庁）
          </a>
          の平年値（1991～2020年）をもとに作成。
        </>
      )}
      {lessonId === "industries" && "統計：農林水産省など。"}
      地図：
      <a href="https://www.gsi.go.jp/kankyochiri/gm_jpn.html" target="_blank" rel="noreferrer">
        「地球地図日本」（国土地理院）
      </a>
      を加工して作成。{lessonId !== "climate" && "琵琶湖は Natural Earth。"}はなれた島の一部は省いています。
      <small className="copyright">© 2026 Takashi Matsumura</small>
    </footer>
  );
}

function streakMessage(streak: number, master: string) {
  if (streak >= 10) return master;
  if (streak >= 5) return "すごい{勢|いきお}い！";
  if (streak >= 3) return "いい{調子|ちょうし}！";
  return "やったね！";
}

type QuizProps = {
  lesson: Lesson;
  /** このまとまりだけを練習する。null なら全部 */
  group: string | null;
  player: { name: string; avatar: CharacterId };
  initialProgress: Progress;
  onSave: (progress: Progress) => void;
  onExit: () => void;
};

export function Quiz({ lesson, group, player, initialProgress, onSave, onExit }: QuizProps) {
  const grade = useContext(GradeContext);
  const groups = lesson.groups.filter((g) => !group || g.id === group);
  const questions = lesson.questions.filter((q) => !group || q.group === group);
  const total = questions.length;
  const allDone = `${group ? groups[0].name : lesson.everything} {全部|ぜんぶ}{達成|たっせい}！`;
  const mine = `{私|わたし}の${lesson.thing}`;
  const Stage = STAGES[lesson.id as keyof typeof STAGES];

  const [progress, setProgress] = useState(initialProgress);
  const [retries, setRetries] = useState<Retry[]>([]);
  const [turn, setTurn] = useState(0);
  const [currentId, setCurrentId] = useState(() => pickNext(questions, progress.collected, [], 0, null));
  const [phase, setPhase] = useState<Phase>("asking");
  const [hintCount, setHintCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mapOpen, setMapOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const question = questions.find((q) => q.id === currentId)!;
  const { hints } = question;
  const { collected, bestStreak } = progress;
  /** 練習しているまとまりの中で、見つけたもの */
  const found = questions.map((q) => q.id).filter((id) => collected.includes(id));
  const complete = found.length === total;
  const answered = phase === "known" || phase === "unknown";

  const update = (next: Progress) => {
    setProgress(next);
    onSave(next);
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
    setCurrentId(pickNext(questions, collected, retries, turn + 1, currentId));
    setTurn(turn + 1);
    setHintCount(0);
    setPhase("asking");
  };

  const reset = () => {
    // 最高連続の記録は、がんばったしるしとして残す。練習していないまとまりも、そのまま残す
    const others = collected.filter((id) => !questions.some((q) => q.id === id));
    update({ collected: others, bestStreak });
    setRetries([]);
    setStreak(0);
    setTurn(turn + 1);
    setCurrentId(pickNext(questions, [], [], 0, currentId));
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

    if (confirmReset) {
      if (key === "escape") setConfirmReset(false);
      return;
    }
    if (mapOpen) {
      if (key === "escape" || key === "m") closeMap();
      return;
    }
    if (key === "m") setMapOpen(true);
    // 日本語を見て答える問題では、答えを見るまで音を出さない
    else if (lesson.sound && key === "s" && !(question.prompt && phase === "asking")) speak(question.name, grade);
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
    <main className="game" data-map={mapOpen} data-lesson={lesson.id}>
      <section className="stage" aria-label="もんだい">
        <Stage
          lesson={lesson}
          questions={questions}
          question={mapOpen ? null : question}
          questionKey={turn}
          revealed={phase !== "asking"}
          celebrate={phase === "known" ? streak : 0}
          collected={found}
        />
        <div aria-live="polite">
          {!mapOpen && phase !== "asking" && (
            <div className="answer" key={turn}>
              {question.kana && <p className="answer-kana">{question.kana}</p>}
              <p className="answer-name" aria-label={question.name} data-sentence={question.sentence}>
                {(question.sentence ? question.name.split(/(?<= )/) : [...question.name]).map((char, i) => (
                  <span key={i} aria-hidden="true" style={{ animationDelay: `${900 + i * 130}ms` }}>
                    {char}
                  </span>
                ))}
              </p>
              <p className="answer-capital">
                <Furigana text={question.note} />
              </p>
            </div>
          )}
        </div>
      </section>

      <aside className="panel">
        <header className="panel-head">
          <h1 className="sr-only">ニガテじゃない {plainText(lesson.title)}</h1>
          <button type="button" className="btn btn-quiet player-chip" onClick={onExit} aria-label={`${player.name}。教材を選ぶ画面にもどる`}>
            <Avatar id={player.avatar} />
            <span>
              {player.name}
              <small>
                <Furigana text="ほかの{問題|もんだい}へ" />
              </small>
            </span>
          </button>
          <button type="button" className="btn btn-quiet" onClick={mapOpen ? closeMap : () => setMapOpen(true)}>
            <Furigana text={mapOpen ? "クイズにもどる" : mine} /> <kbd>M</kbd>
          </button>
        </header>

        <div className="score">
          <p>
            <strong>{found.length}</strong> / {total} <Furigana text="{見|み}つけた" />
          </p>
          <progress max={total} value={found.length} aria-label="見つけた数" />
          <p className="streak" data-tier={streak >= 10 ? 3 : streak >= 5 ? 2 : streak >= 2 ? 1 : 0} key={streak}>
            <Furigana
              text={
                streak >= 2
                  ? `${streak}{連続|れんぞく}！`
                  : bestStreak >= 2
                    ? `{最高|さいこう} ${bestStreak}{連続|れんぞく}`
                    : "\u00a0"
              }
            />
          </p>
        </div>

        {confirmReset ? (
          <div className="panel-body" key="reset" data-pair="true">
            <h2>
              <Furigana text={`${lesson.thing}をリセットする？`} />
            </h2>
            <p>
              <Furigana
                text={`${group ? groups[0].name : lesson.thing}の{色|いろ}が{全部|ぜんぶ}{消|き}えて、{最初|さいしょ}からちょうせんできるよ。「{最高|さいこう} ${bestStreak}{連続|れんぞく}」の{記録|きろく}は{残|のこ}るよ。`}
              />
            </p>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={reset}>
                リセットする
              </button>
              <button type="button" className="btn btn-soft" onClick={() => setConfirmReset(false)}>
                やめておく
              </button>
            </div>
          </div>
        ) : mapOpen ? (
          <div className="panel-body" key="map">
            <h2><Furigana text={complete ? allDone : mine} /></h2>
            <ul className="regions">
              {groups.map(({ id, name, color }) => {
                const all = questions.filter((q) => q.group === id);
                const done = all.filter((q) => collected.includes(q.id)).length;
                return (
                  <li key={id}>
                    <i style={{ background: color }} />
                    <b>
                      <Furigana text={name} />
                    </b>
                    <span>
                      {done} / {all.length}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="actions">
              <button type="button" className="btn btn-quiet" onClick={() => setConfirmReset(true)}>
                <Furigana text="リセットして{最初|さいしょ}から" />
              </button>
            </div>
          </div>
        ) : phase === "asking" ? (
          <div className="panel-body" key="asking" data-pair="true">
            <h2>
              <Furigana text={question.ask} />
            </h2>
            <p className="ask-lead" data-hinted={hintCount > 0}>
              <Furigana text={`{声|こえ}に{出|だ}して{答|こた}えてみよう。${question.lead ?? "ヒントは{何回|なんかい}{見|み}てもOK！"}`} />
            </p>
            <ol className="hints" aria-live="polite">
              {hints.slice(0, hintCount).map((hint) => (
                <li key={hint.label}>
                  <span>
                    <Furigana text={hint.label} />
                  </span>
                  <b>
                    <Furigana text={hint.text} />
                  </b>
                </li>
              ))}
            </ol>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={reveal}>
                <Furigana text="{答|こた}えを{見|み}る" /> <kbd>Enter</kbd>
              </button>
              <button type="button" className="btn btn-soft" onClick={showHint} disabled={hintCount === hints.length}>
                {hintCount === hints.length ? "もうないよ" : `ヒント ${hintCount + 1}`} <kbd>H</kbd>
              </button>
            </div>
          </div>
        ) : phase === "revealed" ? (
          <div className="panel-body" key="revealed" data-pair="true">
            <h2>
              <Furigana text={lesson.talk?.check ?? "{答|こた}えは{合|あ}っていた？"} />
            </h2>
            <p>
              <Furigana text={lesson.look ?? "{地図|ちず}のどこにあるかも、{見|み}ておこう。"} />
            </p>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={() => judge(true)}>
                <Furigana text={lesson.talk?.yes ?? (question.prompt ? "{言|い}えた！" : "{分|わ}かった！")} /> <kbd>1</kbd>
              </button>
              <button type="button" className="btn btn-soft" onClick={() => judge(false)}>
                まだ <kbd>2</kbd>
              </button>
            </div>
          </div>
        ) : (
          <div className="panel-body" key="answered" data-pair={complete}>
            <h2>
              <Furigana
                text={
                  phase === "unknown"
                    ? "だいじょうぶ、また{出|で}るよ"
                    : complete
                      ? allDone
                      : streakMessage(streak, subjectOf(lesson).master)
                }
              />
            </h2>
            <div className="trivia">
              <h3>
                <Furigana text={lesson.talk?.recap ?? (question.sentence ? "もう{一度|いちど}{言|い}ってみよう" : `${nameWithKana(question)}の${question.example ? "{使|つか}い{方|かた}" : "{豆知識|まめちしき}"}`)} />
              </h3>
              {question.example && (
                <button type="button" className="say" lang="en" onClick={() => speak(question.example!, grade)}>
                  {question.example}
                </button>
              )}
              <p>
                <Furigana text={question.trivia} />
              </p>
            </div>
            <div className="actions">
              <button type="button" className="btn btn-main" onClick={goNext}>
                <Furigana text="{次|つぎ}の{問題|もんだい}へ" /> <kbd>Enter</kbd>
              </button>
              {complete && (
                <button type="button" className="btn btn-soft" onClick={() => setConfirmReset(true)}>
                  リセット
                </button>
              )}
            </div>
          </div>
        )}

        <Footer lessonId={lesson.id} />
      </aside>
    </main>
  );
}

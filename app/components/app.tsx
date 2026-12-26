"use client";

import { useState, useSyncExternalStore } from "react";
import { type Profile, deleteProfile, loadProfile, saveProfile } from "../lib/profile";
import { type Progress, deleteProgress, loadProgress, saveProgress } from "../lib/progress";
import type { Lesson } from "../data/lessons";
import { Furigana, GradeContext } from "./furigana";
import { LessonSelect } from "./lesson-select";
import { Quiz } from "./quiz";
import { TitleScreen } from "./title-screen";

const noSubscribe = () => () => {};

/** 記録はブラウザの中にあり、出題もランダムなので、ブラウザでだけ描画する */
export function App() {
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  return inBrowser ? <Main /> : <main className="game" aria-busy="true" />;
}

function Main() {
  const [profile, setProfile] = useState(loadProfile);
  /** タイトル画面では null */
  const [playing, setPlaying] = useState<"select" | { lesson: Lesson; group: string | null } | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);

  const save = (next: Profile) => {
    if (!saveProfile(next)) return false;
    // ブラウザが空き容量のために記録を消すのを、できるだけ防ぐ
    navigator.storage?.persist?.().catch(() => {});
    setProfile(next);
    return true;
  };

  const remove = () => {
    deleteProgress();
    deleteProfile();
    setProfile(null);
  };

  if (!profile || !playing) {
    return (
      <TitleScreen
        profile={profile}
        onSave={save}
        onPlay={() => setPlaying("select")}
        onDelete={remove}
      />
    );
  }

  if (playing === "select") {
    return (
      <GradeContext value={profile.grade}>
        <LessonSelect
          player={profile}
          onSelect={(lesson, group) => setPlaying({ lesson, group })}
          onBack={() => setPlaying(null)}
        />
      </GradeContext>
    );
  }

  const { lesson, group } = playing;
  return (
    <GradeContext value={profile.grade}>
      <Quiz
        lesson={lesson}
        group={group}
        player={profile}
        initialProgress={loadProgress(lesson.id)}
        onSave={(progress: Progress) => setSaveFailed(!saveProgress(lesson.id, progress))}
        onExit={() => {
          setPlaying("select");
          setSaveFailed(false);
        }}
      />
      {saveFailed && (
        <p className="save-error" role="alert">
          <Furigana text="このブラウザに{記録|きろく}を{保存|ほぞん}できなかったよ。" />
        </p>
      )}
    </GradeContext>
  );
}

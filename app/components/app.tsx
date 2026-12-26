"use client";

import { useState, useSyncExternalStore } from "react";
import { type Profile, deleteProfile, loadProfile, saveProfile } from "../lib/profile";
import { type Progress, deleteProgress, loadProgress, saveProgress } from "../lib/progress";
import { Furigana, GradeContext } from "./furigana";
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
  const [playing, setPlaying] = useState(false);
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
        onPlay={() => setPlaying(true)}
        onDelete={remove}
      />
    );
  }

  return (
    <GradeContext value={profile.grade}>
      <Quiz
        player={profile}
        initialProgress={loadProgress()}
        onSave={(progress: Progress) => setSaveFailed(!saveProgress(progress))}
        onExit={() => {
          setPlaying(false);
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

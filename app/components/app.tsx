"use client";

import { useState, useSyncExternalStore } from "react";
import { type Profile, deleteProfile, loadProfile, saveProfile } from "../lib/profile";
import { type Progress, deleteProgress, loadProgress, saveProgress } from "../lib/progress";
import { type Lesson, SUBJECTS, heardFirst, metFirst, subjectsFor } from "../data/lessons";
import { Flash } from "./flash";
import { Furigana, GradeContext } from "./furigana";
import { LessonHome, LessonPractice } from "./lesson-select";
import { Quiz } from "./quiz";
import { TitleScreen } from "./title-screen";

type Screen =
  | { name: "title" }
  | { name: "home" }
  | { name: "practice"; lesson: Lesson }
  /** group が null なら、全部の問題 */
  | { name: "quiz"; lesson: Lesson; group: string | null };

/** 前の段階の教材で出会った単語から出す */
const arrange = (lesson: Lesson) =>
  lesson.id === "speak"
    ? heardFirst(lesson, loadProgress("words").collected, loadProgress("speak").collected)
    : metFirst(lesson, loadProgress("flash").seen ?? {});

const noSubscribe = () => () => {};

/** 記録はブラウザの中にあり、出題もランダムなので、ブラウザでだけ描画する */
export function App() {
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  return inBrowser ? <Main /> : <main className="game" aria-busy="true" />;
}

function Main() {
  const [profile, setProfile] = useState(loadProfile);
  const [screen, setScreen] = useState<Screen>({ name: "title" });
  /** 教材からもどったときも、同じ教科を開いておく */
  const [subjectId, setSubjectId] = useState(SUBJECTS[0].id);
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

  if (!profile || screen.name === "title") {
    return (
      <TitleScreen
        profile={profile}
        onSave={save}
        onPlay={() => setScreen({ name: "home" })}
        onDelete={remove}
      />
    );
  }

  /** 教材のはじめの画面。練習する種類がなければ、すぐに問題を出す */
  const open = (lesson: Lesson) =>
    setScreen(lesson.practice ? { name: "practice", lesson } : { name: "quiz", lesson, group: null });

  if (screen.name === "home") {
    const subjects = subjectsFor(profile.grade);
    return (
      <GradeContext value={profile.grade}>
        <LessonHome
          player={profile}
          subjects={subjects}
          subject={subjects.find(({ id }) => id === subjectId)!}
          onSubject={({ id }) => setSubjectId(id)}
          onSelect={open}
          onBack={() => setScreen({ name: "title" })}
        />
      </GradeContext>
    );
  }

  const { lesson } = screen;
  if (screen.name === "practice") {
    return (
      <GradeContext value={profile.grade}>
        <LessonPractice
          lesson={lesson}
          onSelect={(group) => setScreen({ name: "quiz", lesson: arrange(lesson), group })}
          onBack={() => setScreen({ name: "home" })}
        />
      </GradeContext>
    );
  }

  const Play = lesson.flash ? Flash : Quiz;
  return (
    <GradeContext value={profile.grade}>
      <Play
        lesson={lesson}
        group={screen.group}
        player={profile}
        initialProgress={loadProgress(lesson.id)}
        onSave={(progress: Progress) => setSaveFailed(!saveProgress(lesson.id, progress))}
        onExit={() => {
          setScreen(lesson.practice ? { name: "practice", lesson } : { name: "home" });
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

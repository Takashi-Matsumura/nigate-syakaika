import type { Lesson, Subject } from "../data/lessons";
import type { Profile } from "../lib/profile";
import { countFound, loadProgress } from "../lib/progress";
import { useCanSpeak } from "../lib/speech";
import { Avatar } from "./avatar";
import { Furigana } from "./furigana";
import { LessonIcon } from "./lesson-icon";

type HomeProps = {
  player: Profile;
  subjects: Subject[];
  subject: Subject;
  onSubject: (subject: Subject) => void;
  onSelect: (lesson: Lesson) => void;
  onBack: () => void;
};

const Count = ({ found, total }: { found: number; total: number }) => (
  <span className="lesson-count">
    <progress max={total} value={found} aria-label="見つけた数" />
    <span>
      {found} / {total}
    </span>
  </span>
);

/** 教材のアイコンがならぶ画面 */
export function LessonHome({ player, subjects, subject, onSubject, onSelect, onBack }: HomeProps) {
  const canSpeak = useCanSpeak();
  const lessons = subject.lessons.filter(({ sound }) => !sound || canSpeak);
  return (
    <main className="lesson-select">
      <header>
        <Avatar id={player.avatar} follow />
        <h1>
          <Furigana text="どれを{学|まな}ぶ？" />
        </h1>
      </header>

      {subjects.length > 1 && (
        <fieldset className="subjects">
          <legend className="sr-only">教科</legend>
          {subjects.map((s) => (
            <label key={s.id}>
              <input
                type="radio"
                name="subject"
                className="sr-only"
                checked={s.id === subject.id}
                onChange={() => onSubject(s)}
              />
              <Furigana text={s.name} />
            </label>
          ))}
        </fieldset>
      )}

      <ul className="lesson-grid">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <button type="button" className="lesson-app" onClick={() => onSelect(lesson)}>
              <LessonIcon id={lesson.id} />
              <b>
                <Furigana text={lesson.short} />
              </b>
              <Count found={countFound(lesson)} total={lesson.questions.length} />
            </button>
          </li>
        ))}
      </ul>
      {lessons.length < subject.lessons.length && (
        <p>
          <Furigana text="{英語|えいご}の{声|こえ}が{見|み}つからないので、{音|おと}を{聞|き}く{教材|きょうざい}は{使|つか}えないよ。おうちの{人|ひと}に{聞|き}いてね。" />
        </p>
      )}

      <button type="button" className="btn btn-quiet" onClick={onBack}>
        タイトルにもどる
      </button>
    </main>
  );
}

type PracticeProps = {
  lesson: Lesson;
  /** null なら全部、group を選ぶと、そのまとまりだけを練習する */
  onSelect: (group: string | null) => void;
  onBack: () => void;
};

/** 全部か、まとまりごとかをえらぶ画面 */
export function LessonPractice({ lesson, onSelect, onBack }: PracticeProps) {
  const { collected } = loadProgress(lesson.id);
  return (
    <main className="lesson-select">
      <header>
        <LessonIcon id={lesson.id} />
        <h1>
          <Furigana text={lesson.title} />
        </h1>
      </header>

      <section>
        <p>
          <Furigana text={lesson.about} />
        </p>
        <Count found={countFound(lesson)} total={lesson.questions.length} />
        <button type="button" className="btn btn-main" onClick={() => onSelect(null)}>
          <Furigana text="{全部|ぜんぶ}まぜて{始|はじ}める" />
        </button>
        <ul className="lesson-groups">
          {lesson.groups.map((group) => {
            const all = lesson.questions.filter((q) => q.group === group.id);
            const done = all.filter((q) => collected.includes(q.id)).length;
            return (
              <li key={group.id}>
                <button type="button" className="btn btn-soft" onClick={() => onSelect(group.id)}>
                  <i style={{ background: group.color }} />
                  <span>
                    <Furigana text={group.name} />
                  </span>
                  <small>
                    {done} / {all.length}
                  </small>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <button type="button" className="btn btn-quiet" onClick={onBack}>
        <Furigana text="ほかの{教材|きょうざい}を{選|えら}ぶ" />
      </button>
    </main>
  );
}

import { LESSONS, type Lesson } from "../data/lessons";
import type { Profile } from "../lib/profile";
import { loadProgress } from "../lib/progress";
import { Avatar } from "./avatar";
import { Furigana } from "./furigana";

type Props = {
  player: Profile;
  /** group を選ぶと、そのまとまりだけを練習する */
  onSelect: (lesson: Lesson, group: string | null) => void;
  onBack: () => void;
};

/** 教材をえらぶ画面 */
export function LessonSelect({ player, onSelect, onBack }: Props) {
  return (
    <main className="lesson-select">
      <header>
        <Avatar id={player.avatar} follow />
        <h1>
          <Furigana text="どれを{学|まな}ぶ？" />
        </h1>
      </header>

      {Object.values(LESSONS).map((lesson) => {
        const { collected } = loadProgress(lesson.id);
        const total = lesson.questions.length;
        return (
          <section key={lesson.id} aria-labelledby={`lesson-${lesson.id}`}>
            <h2 id={`lesson-${lesson.id}`}>
              <Furigana text={lesson.title} />
            </h2>
            <p>
              <Furigana text={lesson.about} />
            </p>
            <p className="lesson-count">
              <progress max={total} value={collected.length} aria-label="見つけた数" />
              {collected.length} / {total}
            </p>
            <button type="button" className="btn btn-main" onClick={() => onSelect(lesson, null)}>
              <Furigana text={lesson.practice ? "{全部|ぜんぶ}まぜて{始|はじ}める" : "{始|はじ}める"} />
            </button>
            {lesson.practice && (
              <ul>
                {lesson.groups.map((group) => {
                  const all = lesson.questions.filter((q) => q.group === group.id);
                  const done = all.filter((q) => collected.includes(q.id)).length;
                  return (
                    <li key={group.id}>
                      <button type="button" className="btn btn-soft" onClick={() => onSelect(lesson, group.id)}>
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
            )}
          </section>
        );
      })}

      <button type="button" className="btn btn-quiet" onClick={onBack}>
        タイトルにもどる
      </button>
    </main>
  );
}

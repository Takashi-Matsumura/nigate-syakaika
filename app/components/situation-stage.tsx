import type { ReactNode } from "react";
import { SITUATIONS, type Situation } from "../data/situations";
import { Furigana } from "./furigana";
import { House, Person } from "./it-scenes/parts";
import type { StageProps } from "./japan-stage";
import { WordPicture } from "./word-picture";

const ICONS: Record<Situation["screen"]["app"], ReactNode> = {
  message: <path fill="var(--chara-green)" d="M4 5h24v17H16l-7 6v-6H4z" />,
  mail: <path fill="var(--paper)" d="M3 7h26v19H3zl13 10L29 7" />,
  chat: <path fill="var(--chara-green)" d="M4 5h24v17H16l-7 6v-6H4z" />,
  web: <path fill="var(--sea-line)" d="M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm0 0q-10 13 0 26m0-26q10 13 0 26M3 16h26" />,
  post: <path fill="var(--region-kanto)" d="M16 28Q2 18 4 10q5-8 12 0 7-8 12 0 2 8-12 18z" />,
  game: <path fill="var(--chara-purple)" d="M9 8h14q7 0 7 9t-5 8-6-5h-6q-1 5-6 5t-5-8 7-9zm0 5v6m-3-3h6m10 0h.1" />,
  app: <path fill="var(--chara-metal)" d="M6 4h20v24H6zm5 7h10m-10 5h10m-10 5h6" />,
  ai: <path fill="var(--sun)" d="m16 2 4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />,
};

/** 答えを見たときにつく、写真の中の印 */
const Ring = ({ x, y, r }: { x: number; y: number; r: number }) => <circle className="situation-ring" cx={x} cy={y} r={r} />;

/** 160×100 の写真 */
const PICTURES: Record<NonNullable<Situation["screen"]["picture"]>, ReactNode> = {
  bike: (
    <>
      <House x={104} y={14} color="var(--relief-1)" />
      <rect fill="var(--paper)" x="112" y="44" width="28" height="14" strokeWidth="2" />
      <text x="126" y="55" fontSize="10" fontWeight="900" textAnchor="middle" fill="var(--ink)" stroke="none">
        3-12
      </text>
      <Person x={32} y={38} color="var(--chara-blue)" />
      <rect fill="var(--paper)" x="24" y="66" width="17" height="10" strokeWidth="2" />
      <path fill="none" strokeWidth="2" d="M28 71h9" />
      <path fill="none" stroke="var(--coral)" d="m66 82 10-20h18l8 20M76 62l10 20 8-20m-20-6h8m10 0 8-4" />
      <circle fill="none" cx="66" cy="82" r="10" />
      <circle fill="none" cx="102" cy="82" r="10" />
      <Ring x={32} y={71} r={14} />
      <Ring x={126} y={51} r={19} />
    </>
  ),
  friends: (
    <>
      <Person x={34} y={38} color="var(--coral)" />
      <Person x={80} y={34} color="var(--chara-blue)" />
      <Person x={126} y={38} color="var(--coral)" />
      <path fill="none" strokeWidth="3" d="M56 58l-3-10m3 10 5-9M102 56l-4-9m4 9 4-10" />
      <Ring x={34} y={46} r={19} />
      <Ring x={126} y={46} r={19} />
    </>
  ),
  lion: (
    <>
      <path fill="var(--chara-metal)" strokeWidth="3" d="M4 4h36v56H4zM122 10h34v50h-34z" />
      <path fill="none" strokeWidth="3" d="M14 18h16M14 32h16M14 46h16M132 24h14M132 40h14" />
      <path fill="var(--coast)" strokeWidth="3" d="M0 62h160v38H0z" />
      <path fill="none" stroke="var(--paper)" d="M8 88h22M130 88h22" />
      <g transform="translate(48 20) scale(.7)">
        <WordPicture word="lion" />
      </g>
    </>
  ),
};

/** [ ] でかこんだ所に印をつけられるようにした文 */
const Marked = ({ text }: { text: string }) =>
  text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i}>
        <Furigana text={part.slice(1, -1)} />
      </mark>
    ) : (
      <Furigana key={i} text={part} />
    ),
  );

/** スマホなどに出た画面を見せる。答え合わせで、気をつける所に印をつける */
export function SituationStage({ lesson, questions, question, questionKey, revealed, collected }: StageProps) {
  if (!question)
    return (
      <ul className="word-table situation-table" aria-label={`守り方の表。${collected.length}この守り方が見えている`}>
        {questions.map(({ id, name, group }) => (
          <li key={id}>
            {collected.includes(id) ? (
              <div>
                <small>
                  <Furigana text={SITUATIONS.find((s) => s.id === id)!.title} />
                </small>
                <b style={{ color: lesson.groups.find((g) => g.id === group)!.color }}>{name}</b>
              </div>
            ) : (
              <span className="sr-only">まだ見つけていないよ</span>
            )}
          </li>
        ))}
      </ul>
    );

  const { screen, safe } = SITUATIONS.find(({ id }) => id === question.id)!;
  return (
    <div className="situation" data-revealed={revealed}>
      <article key={questionKey} className="situation-card" aria-label="スマホなどに出た画面">
        <header>
          <svg className="picture" viewBox="0 0 32 32" aria-hidden="true">
            {ICONS[screen.app]}
          </svg>
          <span>
            <Furigana text={screen.from} />
          </span>
        </header>
        <div className="situation-body">
          {screen.picture && (
            <svg className="picture" viewBox="0 0 160 100" role="img" aria-label={PICTURE_LABELS[screen.picture]}>
              {PICTURES[screen.picture]}
            </svg>
          )}
          <div>
            {screen.lines.map((line) => (
              <p key={line}>
                <Marked text={line} />
              </p>
            ))}
            {/* 本物のボタンではないので、おせない */}
            {screen.button && (
              <p className="situation-button">
                <Marked text={screen.button} />
              </p>
            )}
          </div>
        </div>
        {revealed && (
          <p className="situation-badge" data-safe={safe}>
            {safe ? "だいじょうぶ！" : "ここに ちゅうい！"}
          </p>
        )}
      </article>
    </div>
  );
}

const PICTURE_LABELS = {
  bike: "写真。名札をつけた子と自転車、番地の書いてある家が写っている",
  friends: "写真。3人がならんで写っている",
  lion: "写真。町の道路にライオンがいる",
};

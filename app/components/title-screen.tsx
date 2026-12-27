import { type FormEvent, type ReactNode, useState } from "react";
import { CHARACTERS, type CharacterId } from "../data/characters";
import { type Subject, subjectsFor } from "../data/lessons";
import {
  ELEMENTARY,
  GRADES,
  MAX_NAME_LENGTH,
  PASSKEY_PATTERN,
  type Profile,
  createPasskey,
  isJuniorHigh,
  matchesPasskey,
} from "../lib/profile";
import { countFound } from "../lib/progress";
import { Avatar } from "./avatar";
import { Furigana, GradeContext } from "./furigana";
import { Footer } from "./quiz";

type Props = {
  profile: Profile | null;
  /** 保存できなければ false */
  onSave: (profile: Profile) => boolean;
  onPlay: () => void;
  onDelete: () => void;
};

/** 登録中の内容。変えるときは、今の内容から始める */
type Draft = { name: string; grade: number; avatar: CharacterId };

type Step =
  | { kind: "home" }
  | { kind: "profile" | "avatar" | "setPasskey"; draft: Draft }
  | { kind: "login" }
  | { kind: "unlock" }
  | { kind: "delete" };

const TITLE = ["ニガテ", "じゃない"];

/** 教科のすべての教材で見つけた数と、問題の数 */
const countOf = ({ lessons }: Subject) => ({
  found: lessons.reduce((sum, lesson) => sum + countFound(lesson), 0),
  total: lessons.reduce((sum, { questions }) => sum + questions.length, 0),
});

const NOT_SAVED = "このブラウザには{保存|ほぞん}できないよ。おうちの{人|ひと}に{聞|き}いてね";

export function TitleScreen({ profile, onSave, onPlay, onDelete }: Props) {
  const [step, setStep] = useState<Step>({ kind: "home" });
  const home = () => setStep({ kind: "home" });

  /** 合っていれば null */
  const check = async (digits: string) =>
    profile && (await matchesPasskey(digits, profile.passkey))
      ? null
      : "パスキーがちがうよ。もう{一度|いちど}ためしてね";

  return (
    <main className="title-screen" data-compact={step.kind !== "home"}>
      <header>
        {/* 1文字ずつ動かすために分ける。読み上げでは、ひと続きのタイトルにする */}
        <h1 aria-label={TITLE.join("")}>
          {TITLE.map((line) => (
            <span key={line} aria-hidden="true">
              {[...line].map((char, i) => (
                <span key={i}>{char}</span>
              ))}
            </span>
          ))}
        </h1>
        <p>
          <Furigana text="{社会|しゃかい}と{英語|えいご}とITの{巻|まき}" />
        </p>
      </header>

      {step.kind === "home" && !profile && (
        <section className="title-body">
          <div className="cast">
            {CHARACTERS.map(({ id }) => (
              <Avatar key={id} id={id} follow />
            ))}
          </div>
          <button
            type="button"
            className="btn btn-main"
            onClick={() =>
              setStep({ kind: "profile", draft: { name: "", grade: 0, avatar: CHARACTERS[0].id } })
            }
          >
            <Furigana text="{始|はじ}める" />
          </button>
        </section>
      )}

      {step.kind === "home" && profile && (
        <GradeContext value={profile.grade}>
          <section className="title-body">
            <Avatar id={profile.avatar} follow />
            <h2>{profile.name}</h2>
            <div>
              {subjectsFor(profile.grade).map((subject) => {
                const { found, total } = countOf(subject);
                return (
                  <p key={subject.id}>
                    <Furigana text={subject.name} /> {found} / {total} <Furigana text="{見|み}つけた" />
                  </p>
                );
              })}
            </div>
            <button type="button" className="btn btn-main" onClick={() => setStep({ kind: "login" })}>
              <Furigana text="{始|はじ}める" />
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setStep({ kind: "unlock" })}>
              <Furigana text="{登録|とうろく}を{変|か}える" />
            </button>
          </section>
        </GradeContext>
      )}

      {step.kind === "login" && profile && (
        <PasskeyForm
          avatar={profile.avatar}
          grade={profile.grade}
          title={profile.name}
          note="4けたの{数字|すうじ}だよ。"
          label="パスキーを{入|い}れてね"
          submitLabel="{始|はじ}める"
          onSubmit={async (digits) => {
            const error = await check(digits);
            if (!error) onPlay();
            return error;
          }}
        >
          <div className="title-tools">
            <button type="button" className="btn btn-quiet" onClick={home}>
              もどる
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setStep({ kind: "delete" })}>
              わすれた
            </button>
          </div>
        </PasskeyForm>
      )}

      {step.kind === "profile" && (
        <ProfileForm
          draft={step.draft}
          onSubmit={(draft) => setStep({ kind: "avatar", draft })}
          onCancel={home}
        />
      )}

      {step.kind === "avatar" && (
        <AvatarForm
          draft={step.draft}
          submitLabel={profile ? "これにする" : "{次|つぎ}へ"}
          onSubmit={(draft) => {
            if (!profile) setStep({ kind: "setPasskey", draft });
            else if (onSave({ ...draft, passkey: profile.passkey })) home();
            else return NOT_SAVED;
            return null;
          }}
          onBack={(draft) => setStep({ kind: "profile", draft })}
        />
      )}

      {step.kind === "setPasskey" && (
        <PasskeyForm
          visible
          avatar={step.draft.avatar}
          grade={step.draft.grade}
          title={step.draft.name}
          label="パスキーを{決|き}めよう！"
          note="4けたの{数字|すうじ}だよ。わすれないように、おうちの{人|ひと}にも{伝|つた}えてね。"
          submitLabel="{始|はじ}める"
          onSubmit={async (digits) => {
            const passkey = await createPasskey(digits);
            if (!onSave({ ...step.draft, passkey })) return NOT_SAVED;
            onPlay();
            return null;
          }}
        >
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setStep({ kind: "avatar", draft: step.draft })}
          >
            もどる
          </button>
        </PasskeyForm>
      )}

      {step.kind === "unlock" && profile && (
        <PasskeyForm
          avatar={profile.avatar}
          grade={profile.grade}
          title={<Furigana text="{登録|とうろく}を{変|か}える" />}
          note="ニックネーム、{学年|がくねん}、キャラクターを{変|か}えられるよ。"
          label="パスキーを{入|い}れてね"
          submitLabel="{次|つぎ}へ"
          onSubmit={async (digits) => {
            const error = await check(digits);
            const { name, grade, avatar } = profile;
            if (!error) setStep({ kind: "profile", draft: { name, grade, avatar } });
            return error;
          }}
        >
          <button type="button" className="btn btn-quiet" onClick={home}>
            もどる
          </button>
        </PasskeyForm>
      )}

      {step.kind === "delete" && profile && (
        <GradeContext value={profile.grade}>
          <section className="title-body">
            <Avatar id={profile.avatar} shadow follow />
            <h2>
              <Furigana text="{最初|さいしょ}からやり{直|なお}す？" />
            </h2>
            <p>
              <Furigana text="わすれたパスキーは、{元|もと}にもどせないよ。{登録|とうろく}と、ぬった{地図|ちず}を{全部|ぜんぶ}{消|け}して、{新|あたら}しく{始|はじ}めることになるよ。" />
            </p>
            <button type="button" className="btn btn-main" onClick={home}>
              やめておく
            </button>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                onDelete();
                home();
              }}
            >
              <Furigana text="{全部|ぜんぶ}{消|け}して、{新|あたら}しく{始|はじ}める" />
            </button>
          </section>
        </GradeContext>
      )}

      {step.kind === "home" && <Footer />}
    </main>
  );
}

type ProfileFormProps = {
  draft: Draft;
  onSubmit: (draft: Draft) => void;
  onCancel: () => void;
};

function ProfileForm({ draft, onSubmit, onCancel }: ProfileFormProps) {
  const [name, setName] = useState(draft.name);
  const [grade, setGrade] = useState(draft.grade);
  const [error, setError] = useState<{ field: "name" | "grade"; text: string } | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return setError({ field: "name", text: "ニックネームを{入|い}れてね" });
    if ([...trimmed].length > MAX_NAME_LENGTH) {
      return setError({ field: "name", text: `${MAX_NAME_LENGTH}{文字|もじ}までにしてね` });
    }
    if (!grade) return setError({ field: "grade", text: "{学年|がくねん}を{選|えら}んでね" });
    onSubmit({ ...draft, name: trimmed, grade });
  };

  return (
    // 学年を選ぶと、この画面のふりがなもすぐに変わる
    <GradeContext value={grade}>
      <form className="title-body" onSubmit={submit}>
        <label className="field">
          <Furigana text="ニックネームを{教|おし}えて！" />
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError(null);
            }}
            autoFocus
            autoComplete="off"
            enterKeyHint="next"
            aria-invalid={error?.field === "name"}
            aria-describedby="form-error"
          />
        </label>
        <fieldset className="grades" aria-describedby="form-error">
          <legend>
            <Furigana text="{今|いま}、{何年生|なんねんせい}？" />
          </legend>
          {GRADES.map((value) => (
            <label key={value} data-junior={isJuniorHigh(value)}>
              <input
                type="radio"
                name="grade"
                className="sr-only"
                checked={grade === value}
                onChange={() => {
                  setGrade(value);
                  setError(null);
                }}
                aria-label={isJuniorHigh(value) ? `中学${value - ELEMENTARY}年生` : `${value}年生`}
              />
              {isJuniorHigh(value) ? <Furigana text={`{中|ちゅう}${value - ELEMENTARY}`} /> : value}
            </label>
          ))}
        </fieldset>
        <p id="form-error" className="field-error" role="alert">
          {error && <Furigana text={error.text} />}
        </p>
        <button type="submit" className="btn btn-main">
          <Furigana text="{次|つぎ}へ" />
        </button>
        <button type="button" className="btn btn-quiet" onClick={onCancel}>
          もどる
        </button>
      </form>
    </GradeContext>
  );
}

type AvatarFormProps = {
  draft: Draft;
  submitLabel: string;
  /** うまくいけば null */
  onSubmit: (draft: Draft) => string | null;
  onBack: (draft: Draft) => void;
};

/** いっしょに学ぶキャラクターを選ぶ */
function AvatarForm({ draft, submitLabel, onSubmit, onBack }: AvatarFormProps) {
  const [avatar, setAvatar] = useState(draft.avatar);
  const [error, setError] = useState("");
  const chosen = CHARACTERS.find((c) => c.id === avatar)!;

  return (
    <GradeContext value={draft.grade}>
      <form
        className="title-body"
        onSubmit={(event) => {
          event.preventDefault();
          setError(onSubmit({ ...draft, avatar }) ?? "");
        }}
      >
        <h2>
          <Furigana text="キャラクターを{選|えら}ぼう！" />
        </h2>
        <div className="avatar-preview" aria-live="polite">
          <Avatar key={avatar} id={avatar} follow />
          <strong>{chosen.name}</strong>
          <p>
            <Furigana text={chosen.line} />
          </p>
        </div>
        <fieldset className="avatar-grid">
          <legend className="sr-only">キャラクター</legend>
          {CHARACTERS.map(({ id, name }) => (
            <label key={id}>
              <input
                type="radio"
                name="avatar"
                className="sr-only"
                checked={avatar === id}
                onChange={() => {
                  setAvatar(id);
                  setError("");
                }}
                aria-label={name}
              />
              <Avatar id={id} />
            </label>
          ))}
        </fieldset>
        <p className="field-error" role="alert">
          {error && <Furigana text={error} />}
        </p>
        <button type="submit" className="btn btn-main">
          <Furigana text={submitLabel} />
        </button>
        <button
          type="button"
          className="btn btn-quiet"
          onClick={() => onBack({ ...draft, avatar })}
        >
          もどる
        </button>
      </form>
    </GradeContext>
  );
}

type PasskeyFormProps = {
  avatar: CharacterId;
  grade: number;
  title: ReactNode;
  label: string;
  note: string;
  submitLabel: string;
  /** 決めるときは、打ちまちがいに気づけるよう数字を見せる */
  visible?: boolean;
  /** うまくいけば null、だめなら理由 */
  onSubmit: (digits: string) => Promise<string | null>;
  children: ReactNode;
};

/** 全角で打った数字も使えるようにする */
const toDigits = (text: string) => text.normalize("NFKC").replace(/[^0-9]/g, "").slice(0, 4);

function PasskeyForm(props: PasskeyFormProps) {
  const { avatar, grade, title, label, note, submitLabel, visible, onSubmit, children } = props;
  const [passkey, setPasskey] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const digits = toDigits(passkey);
    if (!PASSKEY_PATTERN.test(digits)) return setError("4けたの{数字|すうじ}を{入|い}れてね");
    try {
      const problem = await onSubmit(digits);
      if (!problem) return;
      setError(problem);
      if (!visible) setPasskey("");
    } catch {
      // 暗号の機能は、https か localhost でしか使えない
      setError("ここではパスキーを{使|つか}えないよ。おうちの{人|ひと}に{聞|き}いてね");
    }
  };

  return (
    <GradeContext value={grade}>
      <form className="title-body" onSubmit={submit}>
        <Avatar id={avatar} follow />
        <h2>{title}</h2>
        <p id="passkey-note">
          <Furigana text={note} />
        </p>
        <label className="field">
          <Furigana text={label} />
          <input
            className="passkey"
            data-hidden={!visible}
            value={passkey}
            onChange={(event) => {
              const { value } = event.target;
              // 日本語入力の変換中に書きかえると、文字が重なってしまう
              const composing = (event.nativeEvent as InputEvent).isComposing;
              setPasskey(composing ? value : toDigits(value));
              setError("");
            }}
            onCompositionEnd={(event) => setPasskey(toDigits(event.currentTarget.value))}
            autoFocus
            inputMode="numeric"
            autoComplete="off"
            enterKeyHint="go"
            aria-invalid={error !== ""}
            aria-describedby="passkey-note form-error"
          />
        </label>
        <p id="form-error" className="field-error" role="alert">
          {error && <Furigana text={error} />}
        </p>
        <button type="submit" className="btn btn-main">
          <Furigana text={submitLabel} />
        </button>
        {children}
      </form>
    </GradeContext>
  );
}

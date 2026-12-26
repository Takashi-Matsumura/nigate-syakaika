import { type FormEvent, type ReactNode, useState } from "react";
import { TOTAL } from "../data/prefectures";
import { type LocalPlayer, loadLocalProgress } from "../lib/local";
import { AVATARS, GRADES, MAX_NAME_LENGTH, PASSKEY_PATTERN, type Player } from "../lib/players";
import type { Failure } from "../lib/store";
import { Avatar } from "./avatar";
import { Furigana, GradeContext } from "./furigana";
import { Footer } from "./quiz";

export type NewPlayer = {
  name: string;
  avatar: number;
  grade: number;
  passkey: string;
  /** ブラウザの中の記録から引きつぐとき */
  local?: LocalPlayer;
};

type Props = {
  players: Player[];
  locals: LocalPlayer[];
  /** うまくいけば null */
  onCreate: (player: NewPlayer) => Promise<Failure | null>;
  onLogin: (player: Player, passkey: string, grade?: number) => Promise<Failure | null>;
  onDelete: (player: Player, passkey: string) => Promise<Failure | null>;
  onDeleteLocal: (player: LocalPlayer) => void;
  onRefresh: () => Promise<void>;
};

/** アイコンを押したときにすること */
type Mode = "play" | "grade" | "delete";

type Step =
  | { kind: "choose" }
  /** ニックネームと学年。登録ずみの人には、学年だけを聞く */
  | { kind: "profile"; avatar: number; player?: Player; local?: LocalPlayer }
  | { kind: "setPasskey"; name: string; avatar: number; grade: number; local?: LocalPlayer }
  | { kind: "login"; player: Player; grade?: number }
  | { kind: "delete"; player: Player }
  | { kind: "deleteLocal"; local: LocalPlayer };

const HEADINGS: Record<Mode, string> = {
  play: "だれが{遊|あそ}ぶ？",
  grade: "だれの{学年|がくねん}を{変|か}える？",
  delete: "だれの{記録|きろく}を{消|け}す？",
};

function failureText(failure: Failure) {
  switch (failure.reason) {
    case "wrong":
      return "パスキーがちがうよ。わすれたら、おうちの{人|ひと}に{言|い}ってね";
    case "locked":
      return `たくさんまちがえたので、あと${failure.minutes}{分|ふん}{待|ま}ってね`;
    case "nameTaken":
      return "{同|おな}じニックネームの{人|ひと}がいるよ";
    case "avatarTaken":
      return "このアイコンは、もう{使|つか}われているよ";
    case "gone":
      return "この{記録|きろく}は、もう{消|け}されているよ";
    case "invalid":
      return "{入力|にゅうりょく}をもう{一度|いちど}たしかめてね";
  }
}

export function TitleScreen(props: Props) {
  const { players, locals, onCreate, onLogin, onDelete, onDeleteLocal, onRefresh } = props;
  const [mode, setMode] = useState<Mode>("play");
  const [step, setStep] = useState<Step>({ kind: "choose" });

  const back = () => {
    setStep({ kind: "choose" });
    setMode("play");
    // ほかの画面での登録や削除も見えるようにする
    onRefresh().catch(() => {});
  };

  const choose = (avatar: number, player?: Player, local?: LocalPlayer) => {
    if (local) {
      if (mode === "delete") setStep({ kind: "deleteLocal", local });
      else if (mode === "play" && local.grade) {
        setStep({ kind: "setPasskey", name: local.name, avatar, grade: local.grade, local });
      } else setStep({ kind: "profile", avatar, local });
    } else if (!player) setStep({ kind: "profile", avatar });
    else if (mode === "grade") setStep({ kind: "profile", avatar, player });
    // パスキーがリセットされた直後は、消す前に決め直してもらう
    else if (mode === "delete" && player.hasPasskey) setStep({ kind: "delete", player });
    else setStep({ kind: "login", player });
  };

  return (
    <main className="title-screen" data-compact={step.kind !== "choose"}>
      <header>
        <h1>
          <span>ニガテ</span>
          <span>じゃない</span>
        </h1>
        <p>
          <Furigana text="{社会科|しゃかいか}の{巻|まき}　{都道府県|とどうふけん}シルエット" />
        </p>
      </header>

      {step.kind === "choose" && (
        <section className="title-body">
          <h2>
            <Furigana text={HEADINGS[mode]} />
          </h2>
          <ul className="slots">
            {AVATARS.map((avatar, i) => {
              const player = players.find((p) => p.avatar === avatar);
              const local = player ? undefined : locals.find((p) => p.avatar === avatar);
              const known = player ?? local;
              const count = player?.collected ?? (local && loadLocalProgress(local.id).collected.length);
              return (
                <li key={avatar}>
                  <button
                    type="button"
                    className="slot"
                    disabled={mode !== "play" && !known}
                    onClick={() => choose(avatar, player, local)}
                    aria-label={known ? undefined : `アイコン${i + 1}、初めての人`}
                  >
                    <Avatar id={avatar} shadow={!known} follow />
                    <strong>{known ? known.name : <Furigana text="{初|はじ}めて" />}</strong>
                    <small>
                      {!known ? (
                        <Furigana text="{選|えら}んでね" />
                      ) : mode === "grade" && known.grade ? (
                        <Furigana text={`${known.grade}{年生|ねんせい}`} />
                      ) : (
                        `${count} / ${TOTAL}`
                      )}
                    </small>
                  </button>
                </li>
              );
            })}
          </ul>
          {mode !== "play" ? (
            <button type="button" className="btn btn-quiet" onClick={() => setMode("play")}>
              もどる
            </button>
          ) : (
            players.length + locals.length > 0 && (
              <div className="title-tools">
                <button type="button" className="btn btn-quiet" onClick={() => setMode("grade")}>
                  <Furigana text="{学年|がくねん}を{変|か}える" />
                </button>
                <button type="button" className="btn btn-quiet" onClick={() => setMode("delete")}>
                  <Furigana text="{記録|きろく}を{消|け}す" />
                </button>
              </div>
            )
          )}
        </section>
      )}

      {step.kind === "profile" && (
        <ProfileForm
          avatar={step.avatar}
          known={step.player ?? step.local}
          takenNames={[...players, ...locals].map((p) => p.name)}
          onSubmit={(name, grade) => {
            const { avatar, player, local } = step;
            if (player) setStep({ kind: "login", player, grade });
            else setStep({ kind: "setPasskey", name, avatar, grade, local });
          }}
          onCancel={back}
        />
      )}

      {step.kind === "setPasskey" && (
        <PasskeyForm
          avatar={step.avatar}
          grade={step.grade}
          title={step.name}
          label="パスキーを{決|き}めよう！"
          note="4けたの{数字|すうじ}だよ。わすれないように、おうちの{人|ひと}にも{伝|つた}えてね。"
          submitLabel="{始|はじ}める"
          visible
          onSubmit={(passkey) => {
            const { name, avatar, grade, local } = step;
            return onCreate({ name, avatar, grade, passkey, local });
          }}
          onCancel={back}
        />
      )}

      {step.kind === "login" && (
        <PasskeyForm
          avatar={step.player.avatar}
          grade={step.grade ?? step.player.grade}
          title={step.player.name}
          label={step.player.hasPasskey ? "パスキーを{入|い}れてね" : "{新|あたら}しいパスキーを{決|き}めよう！"}
          note="4けたの{数字|すうじ}だよ。"
          submitLabel="{始|はじ}める"
          visible={!step.player.hasPasskey}
          onSubmit={(passkey) => onLogin(step.player, passkey, step.grade)}
          onCancel={back}
        />
      )}

      {step.kind === "delete" && (
        <PasskeyForm
          avatar={step.player.avatar}
          grade={step.player.grade}
          title={
            <>
              {step.player.name}
              <Furigana text="の{記録|きろく}を{消|け}す？" />
            </>
          }
          label="パスキーを{入|い}れてね"
          note="ぬった{地図|ちず}も{消|き}えて、もうもどせないよ。"
          submitLabel="{消|け}す"
          cancelLabel="やめておく"
          onSubmit={async (passkey) => {
            const failure = await onDelete(step.player, passkey);
            if (!failure) back();
            return failure;
          }}
          onCancel={back}
        />
      )}

      {step.kind === "deleteLocal" && (
        <section className="title-body">
          <Avatar id={step.local.avatar} shadow follow />
          <h2>
            {step.local.name}
            <Furigana text="の{記録|きろく}を{消|け}す？" />
          </h2>
          <p>
            <Furigana text="ぬった{地図|ちず}も{消|き}えて、もうもどせないよ。" />
          </p>
          <button type="button" className="btn btn-main" onClick={back}>
            やめておく
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => {
              onDeleteLocal(step.local);
              back();
            }}
          >
            <Furigana text="{消|け}す" />
          </button>
        </section>
      )}

      {step.kind === "choose" && <Footer />}
    </main>
  );
}

type ProfileFormProps = {
  avatar: number;
  known?: { name: string; grade?: number };
  takenNames: string[];
  onSubmit: (name: string, grade: number) => void;
  onCancel: () => void;
};

/** ニックネームと学年の登録。登録ずみの人には、学年だけを聞く */
function ProfileForm({ avatar, known, takenNames, onSubmit, onCancel }: ProfileFormProps) {
  const [name, setName] = useState(known?.name ?? "");
  const [grade, setGrade] = useState(known?.grade ?? 0);
  const [error, setError] = useState<{ field: "name" | "grade"; text: string } | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!known) {
      const text = !trimmed
        ? "ニックネームを{入|い}れてね"
        : [...trimmed].length > MAX_NAME_LENGTH
          ? `${MAX_NAME_LENGTH}{文字|もじ}までにしてね`
          : takenNames.includes(trimmed)
            ? "{同|おな}じニックネームの{人|ひと}がいるよ"
            : null;
      if (text) return setError({ field: "name", text });
    }
    if (!grade) return setError({ field: "grade", text: "{学年|がくねん}を{選|えら}んでね" });
    onSubmit(trimmed, grade);
  };

  return (
    // 学年を選ぶと、この画面のふりがなもすぐに変わる
    <GradeContext value={grade}>
      <form className="title-body" onSubmit={submit}>
        <Avatar id={avatar} follow />
        {known ? (
          <h2>{known.name}</h2>
        ) : (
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
        )}
        <fieldset className="grades" aria-describedby="form-error">
          <legend>
            <Furigana text="{今|いま}、{何年生|なんねんせい}？" />
          </legend>
          {GRADES.map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="grade"
                className="sr-only"
                checked={grade === value}
                onChange={() => {
                  setGrade(value);
                  setError(null);
                }}
                aria-label={`${value}年生`}
              />
              {value}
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
          {known ? "もどる" : <Furigana text="アイコンを{選|えら}び{直|なお}す" />}
        </button>
      </form>
    </GradeContext>
  );
}

type PasskeyFormProps = {
  avatar: number;
  grade: number;
  title: ReactNode;
  label: string;
  note: string;
  submitLabel: string;
  cancelLabel?: string;
  /** 決めるときは、打ちまちがいに気づけるよう数字を見せる */
  visible?: boolean;
  onSubmit: (passkey: string) => Promise<Failure | null>;
  onCancel: () => void;
};

/** 全角で打った数字も使えるようにする */
const toDigits = (text: string) => text.normalize("NFKC").replace(/[^0-9]/g, "").slice(0, 4);

function PasskeyForm(props: PasskeyFormProps) {
  const { avatar, grade, title, label, note, submitLabel, cancelLabel, visible, onSubmit, onCancel } =
    props;
  const [passkey, setPasskey] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const digits = toDigits(passkey);
    if (!PASSKEY_PATTERN.test(digits)) return setError("4けたの{数字|すうじ}を{入|い}れてね");
    setBusy(true);
    try {
      const failure = await onSubmit(digits);
      if (!failure) return;
      setError(failureText(failure));
      if (!visible) setPasskey("");
    } catch {
      setError("つながらなかったよ。もう{一度|いちど}ためしてね");
    } finally {
      setBusy(false);
    }
  };

  return (
    <GradeContext value={grade}>
      <form className="title-body" onSubmit={submit}>
        <Avatar id={avatar} follow />
        <h2>{title}</h2>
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
        <p id="passkey-note">
          <Furigana text={note} />
        </p>
        <p id="form-error" className="field-error" role="alert">
          {error && <Furigana text={error} />}
        </p>
        <button type="submit" className="btn btn-main" disabled={busy}>
          <Furigana text={submitLabel} />
        </button>
        <button type="button" className="btn btn-quiet" onClick={onCancel} disabled={busy}>
          {cancelLabel ?? "もどる"}
        </button>
      </form>
    </GradeContext>
  );
}

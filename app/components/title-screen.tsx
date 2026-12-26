import { type FormEvent, useState } from "react";
import { TOTAL } from "../data/prefectures";
import { AVATARS, GRADES, MAX_NAME_LENGTH, type Player } from "../lib/players";
import { loadProgress } from "../lib/progress";
import { Avatar } from "./avatar";
import { Furigana, GradeContext } from "./furigana";
import { MapCredit } from "./quiz";

type Props = {
  players: Player[];
  onPlay: (player: Player) => void;
  onCreate: (name: string, avatar: number, grade: number) => void;
  onSetGrade: (player: Player, grade: number) => void;
  onDelete: (player: Player) => void;
};

/** アイコンを押したときにすること */
type Mode = "play" | "grade" | "delete";

const HEADINGS: Record<Mode, string> = {
  play: "だれが{遊|あそ}ぶ？",
  grade: "だれの{学年|がくねん}を{変|か}える？",
  delete: "だれの{記録|きろく}を{消|け}す？",
};

export function TitleScreen({ players, onPlay, onCreate, onSetGrade, onDelete }: Props) {
  const [mode, setMode] = useState<Mode>("play");
  /** 登録中のアイコン。player があれば、学年だけを聞く */
  const [form, setForm] = useState<{ avatar: number; player?: Player } | null>(null);
  const [deleting, setDeleting] = useState<Player | null>(null);

  const choose = (avatar: number, player: Player | undefined) => {
    if (mode === "delete") {
      if (player) setDeleting(player);
    } else if (mode === "play" && player?.grade) {
      onPlay(player);
    } else {
      setForm({ avatar, player });
    }
  };

  const confirmDelete = () => {
    if (!deleting) return;
    onDelete(deleting);
    setDeleting(null);
    setMode("play");
  };

  const compact = form !== null || deleting !== null;

  return (
    <main className="title-screen" data-compact={compact}>
      <header>
        <h1>
          <span>ニガテ</span>
          <span>じゃない</span>
        </h1>
        <p>
          <Furigana text="{社会科|しゃかいか}の{巻|まき}　{都道府県|とどうふけん}シルエット" />
        </p>
      </header>

      {deleting ? (
        <section className="title-body" key="deleting">
          <Avatar id={deleting.avatar} shadow follow />
          <h2>
            {deleting.name}
            <Furigana text="の{記録|きろく}を{消|け}す？" />
          </h2>
          <p>
            <Furigana text="ぬった{地図|ちず}も{消|き}えて、もうもどせないよ。" />
          </p>
          <button type="button" className="btn btn-main" onClick={() => setDeleting(null)}>
            やめておく
          </button>
          <button type="button" className="btn btn-quiet" onClick={confirmDelete}>
            <Furigana text="{消|け}す" />
          </button>
        </section>
      ) : form ? (
        <ProfileForm
          key="form"
          avatar={form.avatar}
          player={form.player}
          takenNames={players.map((p) => p.name)}
          onSubmit={(name, grade) =>
            form.player ? onSetGrade(form.player, grade) : onCreate(name, form.avatar, grade)
          }
          onCancel={() => {
            setForm(null);
            setMode("play");
          }}
        />
      ) : (
        <section className="title-body" key="choosing">
          <h2>
            <Furigana text={HEADINGS[mode]} />
          </h2>
          <ul className="slots">
            {AVATARS.map((avatar, i) => {
              const player = players.find((p) => p.avatar === avatar);
              return (
                <li key={avatar}>
                  <button
                    type="button"
                    className="slot"
                    disabled={mode !== "play" && !player}
                    onClick={() => choose(avatar, player)}
                    aria-label={player ? undefined : `アイコン${i + 1}、初めての人`}
                  >
                    <Avatar id={avatar} shadow={!player} follow />
                    <strong>{player ? player.name : <Furigana text="{初|はじ}めて" />}</strong>
                    <small>
                      {!player ? (
                        <Furigana text="{選|えら}んでね" />
                      ) : mode === "grade" && player.grade ? (
                        <Furigana text={`${player.grade}{年生|ねんせい}`} />
                      ) : (
                        `${loadProgress(player.id).collected.length} / ${TOTAL}`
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
            players.length > 0 && (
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

      {!compact && <MapCredit />}
    </main>
  );
}

type ProfileFormProps = {
  avatar: number;
  player?: Player;
  takenNames: string[];
  onSubmit: (name: string, grade: number) => void;
  onCancel: () => void;
};

/** ニックネームと学年の登録。登録ずみの人には、学年だけを聞く */
function ProfileForm({ avatar, player, takenNames, onSubmit, onCancel }: ProfileFormProps) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(player?.grade ?? 0);
  const [error, setError] = useState<{ field: "name" | "grade"; text: string } | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!player) {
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
        {player ? (
          <h2>{player.name}</h2>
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
              enterKeyHint="go"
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
          <Furigana text="{始|はじ}める" />
        </button>
        <button type="button" className="btn btn-quiet" onClick={onCancel}>
          {player ? "もどる" : <Furigana text="アイコンを{選|えら}び{直|なお}す" />}
        </button>
      </form>
    </GradeContext>
  );
}

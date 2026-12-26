import { type FormEvent, useState } from "react";
import { TOTAL } from "../data/prefectures";
import { AVATARS, MAX_NAME_LENGTH, type Player } from "../lib/players";
import { loadProgress } from "../lib/progress";
import { Avatar } from "./avatar";
import { Furigana } from "./furigana";
import { MapCredit } from "./quiz";

type Props = {
  players: Player[];
  onPlay: (player: Player) => void;
  onCreate: (name: string, avatar: number) => void;
  onDelete: (player: Player) => void;
};

export function TitleScreen({ players, onPlay, onCreate, onDelete }: Props) {
  /** ニックネームを登録中のアイコン */
  const [joining, setJoining] = useState<number | null>(null);
  const [managing, setManaging] = useState(false);
  const [deleting, setDeleting] = useState<Player | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const choose = (avatar: number, player: Player | undefined) => {
    if (managing) {
      if (player) setDeleting(player);
    } else if (player) {
      onPlay(player);
    } else {
      setName("");
      setError("");
      setJoining(avatar);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (joining === null) return;
    const trimmed = name.trim();
    if (!trimmed) setError("ニックネームを入れてね");
    else if ([...trimmed].length > MAX_NAME_LENGTH) setError(`${MAX_NAME_LENGTH}文字までにしてね`);
    else if (players.some((p) => p.name === trimmed)) setError("同じニックネームの人がいるよ");
    else onCreate(trimmed, joining);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    onDelete(deleting);
    setDeleting(null);
    setManaging(false);
  };

  const compact = joining !== null || deleting !== null;

  return (
    <main className="title-screen" data-compact={compact}>
      <header>
        <h1>
          <span>ニガテ</span>
          <span>じゃない</span>
        </h1>
        <p>
          <Furigana text="社会科の{巻|まき}　都道府県シルエット" />
        </p>
      </header>

      {deleting ? (
        <section className="title-body" key="deleting">
          <Avatar id={deleting.avatar} shadow follow />
          <h2>{deleting.name}の記録を消す？</h2>
          <p>ぬった地図も消えて、もうもどせないよ。</p>
          <button type="button" className="btn btn-main" onClick={() => setDeleting(null)}>
            やめておく
          </button>
          <button type="button" className="btn btn-quiet" onClick={confirmDelete}>
            消す
          </button>
        </section>
      ) : joining !== null ? (
        <form className="title-body" key="joining" onSubmit={submit}>
          <Avatar id={joining} follow />
          <label className="field">
            ニックネームを教えて！
            <input
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              autoFocus
              autoComplete="off"
              enterKeyHint="go"
              aria-invalid={error !== ""}
              aria-describedby="name-error"
            />
          </label>
          <p id="name-error" className="field-error" role="alert">
            {error}
          </p>
          <button type="submit" className="btn btn-main">
            始める
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => setJoining(null)}>
            アイコンを選び直す
          </button>
        </form>
      ) : (
        <section className="title-body" key="choosing">
          <h2>{managing ? "だれの記録を消す？" : "だれが遊ぶ？"}</h2>
          <ul className="slots">
            {AVATARS.map((avatar, i) => {
              const player = players.find((p) => p.avatar === avatar);
              return (
                <li key={avatar}>
                  <button
                    type="button"
                    className="slot"
                    disabled={managing && !player}
                    onClick={() => choose(avatar, player)}
                    aria-label={player ? undefined : `アイコン${i + 1}、初めての人`}
                  >
                    <Avatar id={avatar} shadow={!player} follow />
                    <strong>{player ? player.name : "初めて"}</strong>
                    <small>{player ? `${loadProgress(player.id).collected.length} / ${TOTAL}` : "選んでね"}</small>
                  </button>
                </li>
              );
            })}
          </ul>
          {players.length > 0 && (
            <button type="button" className="btn btn-quiet" onClick={() => setManaging(!managing)}>
              {managing ? "もどる" : "記録を消す"}
            </button>
          )}
        </section>
      )}

      {!compact && <MapCredit />}
    </main>
  );
}

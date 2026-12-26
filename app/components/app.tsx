"use client";

import { useState, useSyncExternalStore } from "react";
import { type Player, loadPlayers, savePlayers } from "../lib/players";
import { adoptLegacyProgress, deleteProgress } from "../lib/progress";
import { Quiz } from "./quiz";
import { TitleScreen } from "./title-screen";

const noSubscribe = () => () => {};

/** 記録はブラウザの中にあり、出題もランダムなので、ブラウザでだけ描画する */
export function App() {
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  return inBrowser ? <Main /> : <main className="game" aria-busy="true" />;
}

function Main() {
  const [players, setPlayers] = useState(loadPlayers);
  const [current, setCurrent] = useState<Player | null>(null);

  const update = (next: Player[]) => {
    setPlayers(next);
    savePlayers(next);
  };

  const create = (name: string, avatar: number) => {
    const player: Player = { id: Date.now().toString(36), name, avatar };
    if (players.length === 0) adoptLegacyProgress(player.id);
    update([...players, player]);
    setCurrent(player);
  };

  const remove = (player: Player) => {
    deleteProgress(player.id);
    update(players.filter((p) => p.id !== player.id));
  };

  return current ? (
    <Quiz key={current.id} player={current} onExit={() => setCurrent(null)} />
  ) : (
    <TitleScreen players={players} onPlay={setCurrent} onCreate={create} onDelete={remove} />
  );
}

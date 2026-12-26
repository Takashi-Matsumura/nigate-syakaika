import { Suspense } from "react";
import { connection } from "next/server";
import { App } from "./components/app";
import { store } from "./lib/db";

export default function Home() {
  return (
    <Suspense fallback={<main className="game" aria-busy="true" />}>
      <Players />
    </Suspense>
  );
}

async function Players() {
  // SQLite の読み出しは同期なので、これが無いとビルド時の結果で固まってしまう
  await connection();
  return <App initialPlayers={store().players()} />;
}

import { join } from "node:path";
import { openStore } from "./store.ts";

// 開発中にコードを読み直しても、接続を増やさない
const shared = globalThis as unknown as { nigateStore?: ReturnType<typeof openStore> };

export function store() {
  return (shared.nigateStore ??= openStore(
    process.env.NIGATE_DB ?? join(/* turbopackIgnore: true */ process.cwd(), "data", "nigate.db"),
  ));
}

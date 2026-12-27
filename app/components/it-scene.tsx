import { INSIDE_SCENES } from "./it-scenes/inside";
import { NET_SCENES } from "./it-scenes/net";
import { PROGRAM_SCENES } from "./it-scenes/program";
import { SAFETY_SCENES } from "./it-scenes/safety";

const SCENES = { ...INSIDE_SCENES, ...NET_SCENES, ...SAFETY_SCENES, ...PROGRAM_SCENES };

/** move が true のあいだは動き、false なら動き終わったところを見せる */
export function ItScene({ id, real, move }: { id: number; real: boolean; move: boolean }) {
  return (
    <g className="picture it-scene" data-move={move}>
      {SCENES[id][real ? "real" : "like"]}
    </g>
  );
}

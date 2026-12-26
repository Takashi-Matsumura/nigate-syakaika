import { useEffect, useRef } from "react";
import { PREFECTURES } from "../data/prefectures";
import { shapeOf } from "./japan-stage";

/** 目の位置(シルエットを囲む正方形に対する割合)。書いていない県は、いちばん大きな島のまん中 */
const EYES: Record<number, { x: number; y: number; gap: number }> = {
  47: { x: 0.715, y: 0.36, gap: 0.08 },
};

/** この距離(px)より遠ければ、目はいっぱいまで寄る */
const FULL_LOOK_DISTANCE = 140;

/** 黒目をマウスや指のほうへ動かす。毎回の再描画を避けるため、DOM を直接書きかえる */
function useGaze(enabled: boolean, reach: number) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const look = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.querySelectorAll<SVGGElement>(".eye-pair-item").forEach((item) => {
          const [eye, pupil] = item.children as unknown as SVGCircleElement[];
          const rect = eye.getBoundingClientRect();
          const dx = clientX - (rect.left + rect.width / 2);
          const dy = clientY - (rect.top + rect.height / 2);
          const distance = Math.hypot(dx, dy) || 1;
          const move = Math.min(1, distance / FULL_LOOK_DISTANCE) * reach;
          pupil.style.transform = `translate(${(dx / distance) * move}px, ${(dy / distance) * move}px)`;
        });
      });
    };

    window.addEventListener("pointermove", look);
    window.addEventListener("pointerdown", look);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, [enabled, reach]);

  return ref;
}

type Props = {
  id: number;
  /** 正体がまだわからない「ニガテ」のすがた */
  shadow?: boolean;
  /** 目でマウスや指を追いかける */
  follow?: boolean;
};

/** 都道府県のシルエットに目をつけたキャラクター */
export function Avatar({ id, shadow = false, follow = false }: Props) {
  const { silhouette, box, center } = shapeOf(id);
  const [x1, y1, x2, y2] = box;
  const size = Math.max(x2 - x1, y2 - y1);
  const left = (x1 + x2 - size) / 2;
  const top = (y1 + y2 - size) / 2;
  const eyes = EYES[id];
  const [cx, cy] = eyes ? [left + eyes.x * size, top + eyes.y * size] : center;
  const gap = (eyes?.gap ?? 0.1) * size;
  const eyesRef = useGaze(follow, gap * 0.34);
  const region = PREFECTURES.find((p) => p.id === id)!.region;

  return (
    <svg
      className="avatar"
      data-shadow={shadow}
      viewBox={`${left} ${top} ${size} ${size}`}
      aria-hidden="true"
    >
      <path d={silhouette} style={{ fill: shadow ? undefined : `var(--region-${region})` }} />
      <g className="eyes" ref={eyesRef}>
        {[-1, 1].map((side) => (
          <g key={side} className="eye-pair-item">
            <circle className="eye" cx={cx + side * gap} cy={cy} r={gap * 0.75} />
            <circle className="pupil" cx={cx + side * gap} cy={cy} r={gap * 0.38} />
          </g>
        ))}
      </g>
    </svg>
  );
}

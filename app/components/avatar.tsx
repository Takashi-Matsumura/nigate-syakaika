import { type ReactNode, useEffect, useRef } from "react";
import type { CharacterId } from "../data/characters";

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

type Look = {
  /** 2つの目のまん中と、そこから左右への間隔 */
  eyes: { x: number; y: number; gap: number };
  /** 100×100 の中にかいた体 */
  body: ReactNode;
};

const LOOKS: Record<CharacterId, Look> = {
  pencil: {
    eyes: { x: 50, y: 54, gap: 9 },
    body: (
      <>
        <path className="limb" d="M42 84v11M58 84v11M31 62l-11 7M69 62l11-9" />
        <path fill="var(--chara-green)" d="M31 34h38v46a6 6 0 0 1-6 6H37a6 6 0 0 1-6-6z" />
        <path fill="var(--coral)" d="M31 75h38v5a6 6 0 0 1-6 6H37a6 6 0 0 1-6-6z" />
        <path fill="var(--chara-wood)" d="M31 34 50 4l19 30q-6.3 5-12.7 0-6.3 5-12.6 0-6.4 5-12.7 0z" />
        <path fill="var(--ink)" d="M44.5 12.7 50 4l5.5 8.700z" />
      </>
    ),
  },
  eraser: {
    eyes: { x: 50, y: 61, gap: 12 },
    body: (
      <>
        <path className="limb" d="M36 84v11M64 84v11M15 62 5 54M85 62l10-8" />
        <path fill="var(--paper)" d="M15 44V34q0-12 12-13l44-5q14-1 14 13v15z" />
        <path fill="var(--chara-blue)" d="M15 40h70v40a6 6 0 0 1-6 6H21a6 6 0 0 1-6-6z" />
      </>
    ),
  },
  book: {
    eyes: { x: 50, y: 50, gap: 18 },
    body: (
      <>
        <path className="limb" d="M38 80v15M62 80v15" />
        <path fill="var(--chara-purple)" d="M50 32Q30 18 5 24v56q25-5 45 7 20-12 45-7V24q-25-6-45 8z" />
        <path fill="var(--paper)" d="M50 30Q32 14 12 18v54q21-3 38 9 17-12 38-9V18q-20-4-38 12z" />
        <path className="crease" d="M50 30v51" />
      </>
    ),
  },
  bulb: {
    eyes: { x: 50, y: 45, gap: 11 },
    body: (
      <>
        <path className="limb" d="M50 9V2M25 17l-5-5M75 17l5-5M43 88v8M57 88v8" />
        <path fill="var(--sun)" d="M37 72q0-7-7-13a29 29 0 1 1 40 0q-7 6-7 13z" />
        <path fill="var(--chara-metal)" d="M37 72h26v11a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6z" />
        <path className="crease" d="M37 80h26" />
      </>
    ),
  },
  lens: {
    eyes: { x: 43, y: 43, gap: 11 },
    body: (
      <>
        <path fill="var(--chara-purple)" d="m64 71 8-8 20 20a5.7 5.7 0 0 1-8 8z" />
        <circle fill="var(--chara-orange)" cx="43" cy="43" r="37" />
        <circle fill="var(--tint)" cx="43" cy="43" r="27" />
      </>
    ),
  },
};

type Props = {
  id: CharacterId;
  /** 影だけのすがた */
  shadow?: boolean;
  /** 目でマウスや指を追いかける */
  follow?: boolean;
};

/** アカウントのキャラクター */
export function Avatar({ id, shadow = false, follow = false }: Props) {
  const { eyes, body } = LOOKS[id];
  const eyesRef = useGaze(follow, 3);

  return (
    <svg className="avatar" data-shadow={shadow} viewBox="0 0 100 100" aria-hidden="true">
      <g className="avatar-body">{body}</g>
      <g className="eyes" ref={eyesRef}>
        {[-1, 1].map((side) => (
          <g key={side} className="eye-pair-item">
            <circle className="eye" cx={eyes.x + side * eyes.gap} cy={eyes.y} r={7.5} />
            <circle className="pupil" cx={eyes.x + side * eyes.gap} cy={eyes.y} r={4} />
          </g>
        ))}
      </g>
    </svg>
  );
}

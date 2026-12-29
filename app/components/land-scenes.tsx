import type { ReactNode } from "react";
import { Bubble, Hide, House, Move, Person, Show, Text } from "./it-scenes/parts";

/** 200×160 の絵のうしろの空。カードのはしまでぬる */
const Sky = () => <path fill="var(--sea-line)" stroke="none" d="M-8-8h216v172H-8z" />;

const Pine = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" stroke="var(--relief-3)" strokeWidth="6" d="M0 0v-16" />
    <path fill="var(--kind-field)" strokeWidth="3" d="M-15-12 0-32l15 20zM-12-26 0-46l12 20z" />
  </g>
);

/** らっきょうの花 */
const Flower = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path fill="none" stroke="var(--kind-plain)" strokeWidth="3" d="M0 0v-9m-5 9q0-5-3-7m8 7q0-5 3-7" />
    <circle fill="var(--chara-purple)" cy="-12" r="5" strokeWidth="2" />
  </g>
);

const Rice = ({ x, y }: { x: number; y: number }) => (
  <path fill="none" stroke="var(--kind-plain)" strokeWidth="3" d={`M${x} ${y}v-9m-4 9-3-7m11 7 3-7`} />
);

/** かれた作物や草 */
const Dry = ({ x, y }: { x: number; y: number }) => (
  <path fill="none" stroke="var(--relief-3)" strokeWidth="3" d={`M${x} ${y}q0-14 9-13m-9 6q-7-6-10 0`} />
);

const StoneWall = () => (
  <>
    <path fill="var(--chara-metal)" d="M26 172 40 76h16l12 96z" />
    <path fill="none" strokeWidth="3" d="M37 96h22M34 116h28M31 136h33M48 96v20M42 116v20M54 136v24" />
  </>
);

const Boat = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill="none" d="M0 0v-40" />
    <path fill="var(--paper)" d="M4-38 28-10H4z" />
    <path fill="var(--relief-3)" d="M-28-4h60q-6 18-16 18h-28q-12 0-16-18z" />
  </g>
);

/** 谷をはさんだ2つの台地。左にだけ水がある */
const Valley = () => (
  <>
    <path fill="var(--chara-green)" d="M-12 72h64l10 100h-74z" />
    <path fill="var(--relief-1)" d="M144 70h68v102h-78z" />
    <path fill="none" stroke="var(--kind-river)" strokeWidth="9" d="M-12 72h44" />
    <path fill="var(--kind-river)" d="M60 158h76v14H60z" />
  </>
);

/** 左の高い所に湖、まん中に山、右に低い土地 */
const LakeAndMountain = ({ dry }: { dry?: boolean }) => (
  <>
    <path fill={dry ? "var(--relief-1)" : "var(--chara-green)"} d="M110 134h102v38H110z" />
    <path fill="var(--chara-blue)" d="M-12 84q7-6 14 0t14 0 14 0 14 0v60h-56z" />
    <path fill="var(--relief-2)" d="M-12 128q24 0 38-34L74 22l64 112v38H-12z" />
  </>
);

/** 山をぬけて、右へ流れる水 */
const Tunnel = () => (
  <Show at={0.8}>
    <path fill="none" strokeWidth="17" d="M34 98l100 36h78" />
    <path fill="none" stroke="var(--kind-river)" strokeWidth="9" d="M28 96l106 38h78" />
  </Show>
);

/** 左上の山から川が低い所へ流れ、右に高い台地がある */
const Plateau = () => (
  <>
    <path fill="var(--relief-1)" d="M-12 36h34q22 48 74 48h116v88H-12z" />
    <path fill="none" strokeWidth="22" d="M6 38q-4 56 26 84t70 56" />
    <path fill="none" stroke="var(--kind-river)" strokeWidth="14" d="M6 34q-4 60 26 88t70 56" />
  </>
);

/** まん中の湖をはさんで、左に田んぼのある村、右に山と荒れ地 */
const TwoSides = () => (
  <>
    <path fill="var(--relief-1)" d="M130 132h82v40h-82z" />
    <path fill="var(--chara-blue)" d="M44 90q7-6 14 0t14 0 14 0 14 0 14 0v50H44z" />
    <path fill="var(--chara-green)" d="M-12 112h54q8 24 30 24h40v36H-12z" />
    <path fill="var(--relief-2)" d="M78 172q14-60 28-86l18-44 40 90v40z" />
    <g transform="translate(-4 78) scale(.62)">
      <House x={0} y={0} />
    </g>
    <Rice x={6} y={134} />
    <Rice x={24} y={138} />
    <Rice x={42} y={150} />
  </>
);

/** むかし(before)と、いま(after)の絵。動きのつけ方は it-scenes/parts.tsx と同じ */
export const LAND_SCENES: Record<number, { before: ReactNode; after: ReactNode }> = {
  // 鳥取の砂丘の近く。左が海で、風は左からふく
  5001: {
    before: (
      <>
        <Sky />
        <path fill="var(--chara-blue)" d="M-12 88h70v80h-70z" />
        <House x={142} y={50} color="var(--paper)" />
        <path fill="var(--relief-0)" d="M-12 128q36 0 58-28t48 0 40-2q22-22 40-16t48 8v80H-12z" />
        <path fill="none" stroke="var(--relief-2)" strokeWidth="3" d="M34 126q14-8 28 0m82 22q14-8 28 0M20 148q12-7 24 0" />
        <Person x={116} y={82} color="var(--coral)" />
        <path fill="none" stroke="var(--relief-3)" strokeWidth="3" d="M66 142q0-14 9-13m-9 6q-7-6-10 0M88 146q0-14 9-13m-9 6q-7-6-10 0" />
        {[
          [14, 26, 0],
          [58, 48, 0.5],
          [96, 20, 0.9],
        ].map(([x, y, at]) => (
          <Move key={x} from="-120 0" at={at}>
            <path fill="none" stroke="var(--ink-soft)" strokeWidth="3" d={`M${x} ${y}h40q10 0 10-7t-8-6`} />
            <path fill="none" stroke="var(--relief-3)" strokeWidth="5" d={`M${x + 6} ${y + 10}h.1m14 4h.1m12-5h.1m14 5h.1`} />
          </Move>
        ))}
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--chara-blue)" d="M-12 88h50v80h-50z" />
        <House x={150} y={32} color="var(--paper)" />
        <path fill="var(--relief-0)" d="M-12 128q30-6 44-26t40-16h146v80H-12z" />
        <Show at={0.2}>
          <Pine x={34} y={106} />
          <Pine x={56} y={96} />
          <Pine x={22} y={128} />
          <Pine x={46} y={122} />
        </Show>
        <Show at={1.6}>
          <path fill="none" stroke="var(--ink-soft)" strokeWidth="5" d="M124 116V88" />
          <path fill="none" stroke="var(--kind-river)" strokeWidth="3" strokeDasharray="1 7" d="M124 84q-14-20-36 10M124 84q14-20 36 10M124 84q-8-10-18 14M124 84q8-10 18 14" />
        </Show>
        <Show at={2.6}>
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((i) => <Flower key={`${row}-${i}`} x={82 + i * 25 - row * 5} y={120 + row * 17} />),
          )}
        </Show>
      </>
    ),
  },
  // 有明海。左が海で、右が陸
  5002: {
    before: (
      <>
        <Sky />
        <path fill="var(--relief-3)" d="M-12 104h160v64H-12z" />
        <path fill="none" stroke="var(--relief-1)" strokeWidth="3" d="M66 122q9-6 18 0m8 14q9-6 18 0m-44 14q9-6 18 0" />
        {/* 潮が引いて、どろの地面が出てくる */}
        <Move from="76 0">
          <path fill="var(--chara-blue)" d="M-100 98q7-7 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0v70h-140z" />
        </Move>
        <path fill="var(--chara-green)" d="M118 172v-64q4-10 14-10h84v74z" />
        <House x={156} y={44} color="var(--paper)" />
        <Person x={142} y={78} color="var(--coral)" />
        <Rice x={166} y={146} />
        <Rice x={186} y={146} />
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--chara-blue)" d="M-12 88q7-7 14 0t14 0 14 0 14 0v80h-56z" />
        <path fill="var(--chara-green)" d="M52 108h164v64H52z" />
        <House x={154} y={54} color="var(--paper)" />
        <Show at={1.6}>
          <path fill="var(--sea-line)" strokeWidth="3" d="M66 118h56v14H66zM132 118h64v14h-64zM66 140h56v14H66zM132 140h64v14h-64z" />
        </Show>
        <Show at={2.6}>
          {[130, 152].map((y) => [78, 94, 110, 144, 160, 176].map((x) => <Rice key={`${x}-${y}`} x={x} y={y} />))}
        </Show>
        <Show at={0.2}>
          <path fill="var(--chara-metal)" d="M26 168 40 72h16l12 96z" />
          <path fill="none" strokeWidth="3" d="M37 92h22M34 112h28M31 132h33M48 92v20M42 112v20M54 132v24" />
        </Show>
      </>
    ),
  },
  // 牧之原。高くて平らな台地
  5003: {
    before: (
      <>
        <Sky />
        <path fill="var(--relief-2)" d="M-12 92h224v80H-12z" />
        <Dry x={24} y={118} />
        <Dry x={60} y={142} />
        <Dry x={148} y={114} />
        <Dry x={180} y={140} />
        <path fill="var(--chara-metal)" strokeWidth="3" d="M30 148q2-12 12-12t12 12zM132 146q2-10 10-10t10 10zM60 112q2-8 8-8t8 8z" />
        <Person x={102} y={68} color="var(--chara-blue)" />
        <path fill="none" stroke="var(--relief-3)" d="M128 124V66" />
        <path fill="var(--chara-metal)" strokeWidth="3" d="M124 60h24v9h-24z" />
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--relief-1)" d="M-12 84h224v88H-12z" />
        <House x={148} y={30} />
        {[106, 128, 150].map((y, row) => (
          <Show key={y} at={0.2 + row * 0.9}>
            {[-6, 48, 102, 156].map((x) => (
              <path key={x} fill="var(--kind-plain)" strokeWidth="3" d={`M${x} ${y}q0-15 13-15h24q13 0 13 15z`} />
            ))}
          </Show>
        ))}
      </>
    ),
  },
  // 吉田新田。左が海。今は町の中心なので、田んぼのあとに町を出す
  5004: {
    before: (
      <>
        <Sky />
        <path fill="none" stroke="var(--kind-river)" strokeWidth="3" d="M20 6l-6 16M56 14l-6 16M92 4l-6 16M128 16l-6 16M164 6l-6 16M194 20l-6 16M36 40l-6 16M108 40l-6 16" />
        <path fill="var(--relief-1)" d="M-12 128h224v44H-12z" />
        <path fill="var(--chara-blue)" d="M-12 96q7-7 14 0t14 0 14 0 14 0v76h-56z" />
        <Move from="-60 0" at={0.6}>
          <path fill="var(--chara-blue)" d="M40 124q8-8 16 0t16 0 16 0 16 0 16 0v48H40z" />
        </Move>
        <path fill="var(--relief-3)" d="M32 172l8-80h14l-4 26 10 10-6 16 8 28zM84 172q2-16 14-16t16 16z" />
        <Person x={160} y={82} color="var(--coral)" />
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--chara-green)" d="M52 124h164v48H52z" />
        <Hide at={2.6}>
          {[70, 90, 110, 130, 150, 170, 190].map((x) => <Rice key={x} x={x} y={148} />)}
        </Hide>
        <Show at={2.6}>
          <path fill="var(--paper)" d="M72 134V62h32v72zM162 134V74h30v60z" />
          <path fill="var(--chara-orange)" d="M112 134V36h40v98z" />
          <path fill="none" stroke="var(--chara-blue)" strokeWidth="6" d="M82 76h.1m12 0h.1M82 94h.1m12 0h.1M82 112h.1m12 0h.1M124 52h.1m16 0h.1M124 72h.1m16 0h.1M124 92h.1m16 0h.1M124 112h.1m16 0h.1M172 90h.1m11 0h.1M172 110h.1m11 0h.1" />
        </Show>
        <path fill="var(--chara-blue)" d="M-12 96q7-7 14 0t14 0 14 0 14 0v76h-56z" />
        <Show at={0.2}>
          <StoneWall />
        </Show>
      </>
    ),
  },
  // 八郎潟。湖を横から切った絵
  5005: {
    before: (
      <>
        <Sky />
        <path fill="var(--chara-green)" d="M-12 84q30-34 64-14t60-10 60 8 52-4v30H-12z" />
        <path fill="var(--chara-blue)" d="M-12 90q9-7 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0v60H-12z" />
        <path fill="var(--relief-3)" d="M-12 138q56-8 112 0t112 0v34H-12z" />
        <Move from="-70 0">
          <Boat x={104} y={86} />
        </Move>
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--relief-3)" d="M-12 134h224v38H-12z" />
        <path fill="var(--chara-blue)" d="M-12 88q6-6 12 0t12 0 12 0v50h-36zM178 88q6-6 12 0t12 0 12 0v50h-36z" />
        <path fill="var(--chara-green)" d="M44 126h114v46H44z" />
        <House x={106} y={72} />
        <Show at={0.2}>
          <path fill="var(--chara-metal)" d="M16 172l10-98h16l12 98zM148 172l12-98h16l10 98z" />
        </Show>
        <Show at={1.4}>
          <path fill="none" strokeWidth="13" d="M66 122V60H12v14" />
          <path fill="none" stroke="var(--sun)" strokeWidth="6" d="M66 122V60H12v14" />
          <path fill="none" stroke="var(--kind-river)" strokeWidth="5" strokeDasharray="1 7" d="M12 80v14" />
        </Show>
        <Show at={2.6}>
          {[68, 84, 100, 116, 132].map((x) => <Rice key={x} x={x} y={150} />)}
        </Show>
      </>
    ),
  },
  // 児島湾。左が海、右が干拓でできた田んぼ
  5006: {
    before: (
      <>
        <Sky />
        <path fill="var(--relief-1)" d="M84 112h128v60H84z" />
        <path fill="var(--chara-blue)" d="M-12 106q8-7 16 0t16 0 16 0 16 0 16 0 16 0v66H-12z" />
        <Person x={154} y={64} color="var(--coral)" />
        <Bubble x={62} y={14} w={108} tail={26} size={14}>しょっぱい！</Bubble>
        <Dry x={106} y={138} />
        <Dry x={132} y={150} />
        <Dry x={158} y={138} />
        <Dry x={184} y={150} />
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--chara-green)" d="M130 112h82v60h-82z" />
        <House x={158} y={58} />
        <path fill="var(--chara-blue)" d="M-12 100q7-7 14 0t14 0 14 0v72h-42z" />
        <Show at={1.4}>
          <path fill="var(--sea)" d="M48 108h84v64H48z" />
          <Text x={91} y={140} size={15}>みずうみ</Text>
        </Show>
        <Text x={10} y={140} size={15}>うみ</Text>
        <Show at={0.2}>
          <path fill="var(--chara-metal)" d="M26 172l6-90h16l8 90z" />
        </Show>
        <Show at={2.6}>
          {[144, 164, 184].map((x) => [136, 154].map((y) => <Rice key={`${x}-${y}`} x={x} y={y} />))}
        </Show>
      </>
    ),
  },
  // 通潤橋。左の水を、谷をこえて右の台地へ
  5007: {
    before: (
      <>
        <Sky />
        <Valley />
        <Person x={166} y={18} color="var(--coral)" />
        <Dry x={190} y={96} />
        <Dry x={164} y={98} />
      </>
    ),
    after: (
      <>
        <Sky />
        <Valley />
        <Show at={0.2}>
          <path fill="var(--chara-metal)" d="M52 82h92v90h-16q0-54-30-54t-30 54H52z" />
          <path fill="none" strokeWidth="3" d="M54 98h88M66 82v16m16-16v16m16-16v16m16-16v16m16-16v16M58 114h16M122 114h18" />
        </Show>
        <Show at={1.4}>
          <path fill="none" stroke="var(--kind-river)" strokeWidth="7" d="M30 72q14 0 24 8h88q6-10 14-10h50" />
        </Show>
        <Show at={2.6}>
          {[158, 176, 194].map((x) => [92, 110].map((y) => <Rice key={`${x}-${y}`} x={x} y={y} />))}
        </Show>
      </>
    ),
  },
  // 箱根用水。左が芦ノ湖、右が低い土地
  5008: {
    before: (
      <>
        <Sky />
        <LakeAndMountain dry />
        <Person x={176} y={82} color="var(--coral)" />
        <Dry x={156} y={156} />
        <Dry x={186} y={156} />
      </>
    ),
    after: (
      <>
        <Sky />
        <LakeAndMountain />
        <Tunnel />
        <Show at={2.6}>
          {[150, 166, 182, 198].map((x) => <Rice key={x} x={x} y={156} />)}
        </Show>
      </>
    ),
  },
  // 那須疏水。昔は、地面を切って中を見せる
  5009: {
    before: (
      <>
        <Sky />
        <path fill="none" stroke="var(--kind-river)" strokeWidth="3" d="M24 8l-5 14M64 14l-5 14M104 6l-5 14M190 10l-5 14M44 40l-5 14M84 42l-5 14" />
        <path fill="var(--relief-1)" d="M-12 82h224v90H-12z" />
        {[
          [14, 106, 9],
          [44, 132, 11],
          [80, 104, 8],
          [104, 140, 10],
          [138, 108, 10],
          [170, 134, 11],
          [194, 104, 8],
          [70, 154, 7],
          [138, 154, 7],
          [8, 146, 8],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} fill="var(--chara-metal)" cx={x} cy={y} r={r} strokeWidth="3" />
        ))}
        {[30, 62, 120, 156].map((x, i) => (
          <Move key={x} from="0 -56" at={i * 0.4}>
            <path fill="var(--kind-river)" strokeWidth="2" d={`M${x} 114q9 12 0 17-9-5 0-17z`} />
          </Move>
        ))}
        <Person x={150} y={30} color="var(--coral)" />
        <Dry x={26} y={80} />
        <Dry x={104} y={80} />
      </>
    ),
    after: (
      <>
        <Sky />
        <path fill="var(--relief-3)" d="M-12 74 26 22l28 34 16-14 34 32z" />
        <path fill="var(--chara-green)" d="M-12 74h224v98H-12z" />
        <House x={150} y={24} />
        <Show at={0.2}>
          <path fill="none" strokeWidth="22" d="M44 78q0 22 44 26t50 24-18 50" />
          <path fill="none" stroke="var(--kind-river)" strokeWidth="14" d="M44 78q0 22 44 26t50 24-18 50" />
        </Show>
        <Show at={2}>
          {[
            [14, 112],
            [34, 122],
            [14, 142],
            [36, 150],
            [60, 134],
            [80, 148],
            [164, 104],
            [186, 112],
            [168, 134],
            [190, 146],
          ].map(([x, y]) => <Rice key={`${x}-${y}`} x={x} y={y} />)}
        </Show>
      </>
    ),
  },
  // 明治用水。左上が川の上流、右が台地
  5010: {
    before: (
      <>
        <Sky />
        <Plateau />
        <Person x={140} y={32} color="var(--coral)" />
        <Dry x={112} y={108} />
        <Dry x={168} y={112} />
        <Dry x={192} y={104} />
      </>
    ),
    after: (
      <>
        <Sky />
        <Plateau />
        <House x={150} y={28} />
        <Show at={0.2}>
          <path fill="none" strokeWidth="16" d="M12 54q34 40 84 42h116" />
          <path fill="none" stroke="var(--kind-river)" strokeWidth="9" d="M10 52q36 42 86 44h116" />
        </Show>
        <Show at={2}>
          {[124, 144, 164, 184].map((x) => [128, 150].map((y) => <Rice key={`${x}-${y}`} x={x} y={y} />))}
        </Show>
      </>
    ),
  },
  // 安積疏水。まん中が猪苗代湖、左が西の村、右が東の荒れ地
  5011: {
    before: (
      <>
        <Sky />
        <TwoSides />
        <Dry x={178} y={152} />
        <Dry x={198} y={156} />
      </>
    ),
    after: (
      <>
        <Sky />
        <TwoSides />
        <Show at={0.2}>
          <path fill="var(--chara-metal)" d="M38 114V66h22v48z" />
          <path fill="var(--coral)" strokeWidth="3" d="M43 84h12v24H43z" />
          <path fill="none" strokeWidth="3" d="M49 84V58m-7 0h14" />
        </Show>
        <Show at={1.4}>
          <path fill="none" strokeWidth="17" d="M100 104l56 26h56" />
          <path fill="none" stroke="var(--kind-river)" strokeWidth="9" d="M96 102l60 28h56" />
        </Show>
        <Show at={2.6}>
          {[172, 186, 200].map((x) => <Rice key={x} x={x} y={158} />)}
        </Show>
      </>
    ),
  },
  // 琵琶湖疏水。左が琵琶湖、右が京都の町
  5012: {
    before: (
      <>
        <Sky />
        <LakeAndMountain dry />
        <g transform="translate(134 88) scale(.82)">
          <House x={44} y={0} color="var(--chara-metal)" />
        </g>
        <Person x={150} y={86} color="var(--ink-soft)" />
        <Bubble x={118} y={22} w={80} tail={-8} size={14}>しーん…</Bubble>
      </>
    ),
    after: (
      <>
        <Sky />
        <LakeAndMountain />
        <g transform="translate(134 82) scale(.8)">
          <House x={-4} y={0} />
          <House x={44} y={0} color="var(--chara-orange)" />
        </g>
        <Tunnel />
        <Show at={1.8}>
          <Boat x={172} y={134} scale={0.7} />
        </Show>
        <Show at={2.8}>
          <path fill="var(--sun)" strokeWidth="3" d="M142 104h13v13h-13zM182 104h13v13h-13z" />
          <path fill="var(--sun)" strokeWidth="3" d="M174 30l-16 24h11l-5 20 19-27h-12z" />
        </Show>
      </>
    ),
  },
};

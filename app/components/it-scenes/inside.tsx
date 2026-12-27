import { Laptop, Move, Person, Phone, Show, Text, type Scenes } from "./parts";

const Books = ({ at }: { at: [number, string, number][] }) =>
  at.map(([x, color, delay]) => (
    <Move key={x} from={`${26 - x} -66`} via={`${70 - x} -84`} at={delay}>
      <rect fill={color} x={x} y="80" width="26" height="22" rx="3" />
      <path fill="none" strokeWidth="3" d={`M${x + 7} 88h12`} />
    </Move>
  ));

/** タイルでかくハート */
const HEART = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];

export const INSIDE_SCENES: Scenes = {
  // メモリ
  3001: {
    like: (
      <>
        <rect fill="var(--relief-1)" x="8" y="8" width="62" height="136" rx="4" />
        <path fill="none" d="M8 40h62M8 74h62M8 108h62" />
        <path fill="var(--chara-blue)" d="M16 82h10v26H16zM30 86h10v22H30zM46 82h10v26H46z" />
        <path fill="var(--chara-green)" d="M18 116h10v28H18zM36 118h10v26H36z" />
        <path fill="var(--relief-2)" d="M84 102h110v12H84z" />
        <path fill="none" strokeWidth="6" d="M94 116v28M184 116v28" />
        <Books at={[[90, "var(--coral)", 0], [124, "var(--sun)", 0.6], [158, "var(--chara-purple)", 1.2]]} />
      </>
    ),
    real: (
      <>
        <Laptop>
          <rect fill="var(--chara-orange)" x="46" y="26" width="46" height="34" rx="4" />
          <rect fill="var(--chara-blue)" x="108" y="26" width="46" height="34" rx="4" />
          <rect fill="var(--chara-purple)" x="46" y="70" width="46" height="34" rx="4" />
        </Laptop>
        <Move from="0 50">
          <path fill="var(--chara-green)" d="M84 72h104v34H84z" />
          <path fill="var(--ink)" d="M94 80h14v14H94zM118 80h14v14h-14zM142 80h14v14h-14zM166 80h14v14h-14z" />
          <path fill="none" stroke="var(--sun)" strokeWidth="5" strokeDasharray="1 9" d="M92 101h90" />
        </Move>
      </>
    ),
  },
  // センサー
  3002: {
    like: (
      <>
        <rect fill="var(--relief-0)" x="92" y="24" width="100" height="120" />
        <rect fill="var(--ink)" x="106" y="42" width="72" height="102" />
        <Move from="26 0" at={1.1}>
          <rect fill="var(--sea-line)" x="96" y="42" width="18" height="102" />
        </Move>
        <Move from="-26 0" at={1.1}>
          <rect fill="var(--sea-line)" x="170" y="42" width="18" height="102" />
        </Move>
        <rect fill="var(--coral)" x="126" y="12" width="32" height="18" rx="6" />
        <Show at={0.9}>
          <path fill="none" stroke="var(--coral)" d="M116 38q-8 4-12 12M104 32q-14 6-20 22M92 26q-20 8-28 32" />
        </Show>
        <Move from="-22 0">
          <Person x={44} y={92} color="var(--chara-blue)" />
        </Move>
      </>
    ),
    real: (
      <>
        <g className="it-turn">
          <rect fill="var(--ink)" x="34" y="40" width="132" height="76" rx="11" />
        </g>
        <Show at={1}>
          <rect fill="var(--sea-line)" x="46" y="48" width="108" height="60" rx="3" />
          <circle fill="var(--sun)" cx="132" cy="64" r="8" />
          <path fill="var(--chara-green)" d="m46 106 32-36 22 24 14-12 38 24z" />
        </Show>
        <path fill="none" stroke="var(--coral)" d="M22 62q8-32 42-38M54 14l12 9-9 12" />
      </>
    ),
  },
  // CPU
  3003: {
    like: (
      <>
        <Person x={100} y={50} color="var(--coral)" />
        <path fill="none" stroke="var(--coral)" d="M72 40l-10-8M100 30V18M128 40l10-8" />
        <path fill="var(--relief-2)" d="M4 102h192v14H4z" />
        <path fill="none" strokeWidth="6" d="M18 118v28M182 118v28" />
        {["1+2", "4+3", "5+1"].map((sum, i) => (
          <Move key={sum} from={`${-134 - i * 4} 0`} via={`${-60 - i * 2} -10`} at={i * 0.7}>
            <rect fill="var(--paper)" x={138 - i * 2} y={76 - i * 28} width="52" height="24" rx="4" />
            <Text x={156 - i * 2} y={94 - i * 28}>
              {sum}
            </Text>
          </Move>
        ))}
        {[0, 1, 2].map((i) => (
          <Show key={i} at={1.3 + i * 0.7}>
            <path fill="none" stroke="var(--coral)" d={`m${173 - i * 2} ${88 - i * 28} 4 4 8-9`} />
          </Show>
        ))}
      </>
    ),
    real: (
      <>
        <path fill="none" d="M70 26v108M90 26v108M110 26v108M130 26v108M46 50h108M46 70h108M46 90h108M46 110h108" />
        <rect fill="var(--ink)" x="58" y="38" width="84" height="84" rx="6" />
        <rect fill="var(--chara-metal)" x="74" y="54" width="52" height="52" rx="4" />
        <Text x={100} y={87} size={20}>
          CPU
        </Text>
        {[0, 1, 2].map((i) => (
          <Move key={i} from="-150 0" at={i * 0.5}>
            <circle fill="var(--sun)" cx="176" cy={56 + i * 24} r="8" />
          </Move>
        ))}
      </>
    ),
  },
  // ストレージ
  3004: {
    like: (
      <>
        <path fill="var(--relief-1)" d="M8 52 84 12l76 40v94H8z" />
        <path fill="var(--paper)" d="M24 62h120v84H24z" />
        <path fill="none" d="M24 104h120" />
        {[0, 1, 2, 3].map((i) => (
          <Move key={i} from={`${150 - (i % 2) * 54} ${i < 2 ? 42 : 0}`} at={i * 0.45}>
            <rect
              fill={["var(--coral)", "var(--chara-blue)", "var(--sun)", "var(--chara-green)"][i]}
              x={36 + (i % 2) * 54}
              y={i < 2 ? 72 : 114}
              width="42"
              height="30"
              rx="3"
            />
            <path fill="none" strokeWidth="3" d={`M${50 + (i % 2) * 54} ${i < 2 ? 82 : 124}h14`} />
          </Move>
        ))}
        <Show at={2.4}>
          <path fill="var(--sun)" d="M184 12a18 18 0 1 0 8 30 20 20 0 0 1-8-30z" />
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--ink)" x="54" y="4" width="92" height="148" rx="14" />
        <rect fill="var(--paper)" x="62" y="16" width="76" height="122" rx="3" stroke="none" />
        {[0, 1, 2, 3].map((i) => (
          <Show key={i} at={i * 0.4}>
            <rect fill="var(--sea-line)" x={68 + (i % 2) * 34} y={i < 2 ? 24 : 58} width="30" height="28" strokeWidth="3" />
            <path fill="var(--chara-green)" strokeWidth="3" d={`m${68 + (i % 2) * 34} ${i < 2 ? 52 : 86} 11-14 8 8 4-4 7 10z`} />
          </Show>
        ))}
        <rect fill="var(--sea-line)" x="70" y="104" width="60" height="18" rx="5" />
        {[0, 1, 2].map((i) => (
          <Show key={i} at={0.4 + i * 0.5}>
            <path fill="var(--coral)" stroke="none" d={`M${73 + i * 14} 107h13v12h-13z`} />
          </Show>
        ))}
      </>
    ),
  },
  // アプリ
  3005: {
    like: (
      <>
        <Move from="0 46">
          <path fill="var(--sun)" d="M40 96V34l10-18 10 18v62z" />
          <path fill="none" strokeWidth="3" d="M40 34h20" />
        </Move>
        <Move from="0 46" at={0.6}>
          <path fill="var(--relief-2)" d="M94 96V46h12v50z" />
          <path fill="var(--chara-metal)" d="M76 22h48v24H76z" />
        </Move>
        <Move from="0 46" at={1.2}>
          <path fill="var(--paper)" d="M140 96V14h20v82z" />
          <path fill="none" strokeWidth="3" d="M140 28h8M140 42h12M140 56h8M140 70h12" />
        </Move>
        <path fill="var(--coral)" d="M14 82h172v62H14z" />
        <path fill="var(--sun)" d="M88 76h24v22H88z" />
      </>
    ),
    real: (
      <>
        <rect fill="var(--ink)" x="54" y="4" width="92" height="148" rx="14" />
        <rect fill="var(--sea-line)" x="62" y="16" width="76" height="122" rx="3" stroke="none" />
        {["var(--sun)", "var(--coral)", "var(--chara-green)", "var(--chara-purple)", "var(--chara-orange)", "var(--paper)"].map((color, i) => (
          <Show key={color} at={i * 0.25}>
            <rect fill={color} x={69 + (i % 2) * 34} y={24 + Math.floor(i / 2) * 38} width="28" height="28" rx="7" />
            <path
              fill="none"
              strokeWidth="3"
              transform={`translate(${83 + (i % 2) * 34} ${38 + Math.floor(i / 2) * 38})`}
              d={["M-6 5V-5l10-2V4", "m-3-6 9 6-9 6z", "M-7-4H7V6H-7zM0-1v3", "M-6-5H6V3H0l-4 4V3h-2z", "M-6 6 5-6M-6 6l1-5", "M0-7v7l5 3"][i]}
            />
          </Show>
        ))}
      </>
    ),
  },
  // ピクセル
  3006: {
    like: (
      <>
        {HEART.map((row, y) => (
          <Show key={y} at={y * 0.35}>
            {[...row].map((cell, x) => (
              <rect
                key={x}
                fill={cell === "#" ? "var(--coral)" : "var(--relief-0)"}
                x={30 + x * 20}
                y={8 + y * 20}
                width="20"
                height="20"
                strokeWidth="3"
              />
            ))}
          </Show>
        ))}
      </>
    ),
    real: (
      <>
        <Phone x={14} y={28}>
          <path fill="var(--coral)" d="M30 68Q10 52 12 40q8-12 18 0 10-12 18 0 2 12-18 28z" />
        </Phone>
        <Move from="-70 0">
          <path fill="none" strokeWidth="11" d="m160 112 22 26" />
          <circle fill="var(--paper)" cx="134" cy="76" r="46" />
          <path fill="var(--coral)" strokeWidth="3" d="M98 72h18v18H98zM116 72h18v18h-18zM134 72h18v18h-18zM116 90h18v18h-18zM134 90h18v18h-18zM116 54h18v18h-18z" />
          <path fill="var(--relief-0)" strokeWidth="3" d="M134 54h18v18h-18zM152 72h18v18h-18z" />
        </Move>
      </>
    ),
  },
  // OS
  3007: {
    like: (
      <>
        <path fill="var(--chara-metal)" d="M20 112h160v34H20z" />
        <Text x={100} y={136}>
          きかい
        </Text>
        <Move from="0 -100">
          <path fill="var(--coral)" d="M20 72h160v38H20z" />
          <Text x={100} y={98} size={22}>
            ？
          </Text>
        </Move>
        {["var(--sun)", "var(--chara-green)", "var(--chara-blue)"].map((color, i) => (
          <Move key={color} from="0 -80" at={0.9 + i * 0.4}>
            <rect fill={color} x={28 + i * 50} y="28" width="44" height="42" rx="8" />
            <Text x={50 + i * 50} y={54} size={12}>
              アプリ
            </Text>
          </Move>
        ))}
      </>
    ),
    real: (
      <>
        <Laptop>
          <circle fill="none" cx="100" cy="58" r="20" strokeWidth="8" />
          <path fill="none" strokeWidth="8" d="M100 38v-8M100 86v-8M80 58h-8M128 58h-8m-6-14 6-6M80 78l6-6m0-28-6-6m40 40-6-6" />
          <Show at={0.7}>
            <path fill="var(--sun)" d="M44 92h20v14H44z" />
          </Show>
          <Show at={1.1}>
            <path fill="var(--chara-green)" d="M90 92h20v14H90z" />
          </Show>
          <Show at={1.5}>
            <path fill="var(--chara-blue)" d="M136 92h20v14h-20z" />
          </Show>
        </Laptop>
      </>
    ),
  },
  // 二進数
  3008: {
    like: (
      <>
        {[0, 1, 0, 1].map((on, i) => (
          <g key={i} transform={`translate(${30 + i * 46} 0)`}>
            <circle fill="var(--chara-metal)" cy="40" r="18" />
            {on > 0 && (
              <Show at={0.3 + i * 0.3}>
                <circle fill="var(--sun)" cy="40" r="18" />
                <path fill="none" stroke="var(--sun-edge)" d="M0 14V6M-20 20l-4-5M20 20l4-5" />
              </Show>
            )}
            <path fill="var(--paper)" d="M-8 56H8v12H-8z" />
            <Text x={0} y={100} size={28}>
              {String(on)}
            </Text>
          </g>
        ))}
        <Show at={2}>
          <path fill="none" strokeWidth="3" d="M14 110h170" />
          <Text x={100} y={144} size={28}>
            ＝5
          </Text>
        </Show>
      </>
    ),
    real: (
      <>
        <Laptop>
          {["01001", "10110", "00101"].map((digits, i) => (
            <Show key={digits} at={i * 0.6}>
              <Text x={100} y={44 + i * 28} size={26}>
                {digits}
              </Text>
            </Show>
          ))}
        </Laptop>
      </>
    ),
  },
};

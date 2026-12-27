import { Bricks, Bubble, Check, Cross, Germ, Hide, House, Laptop, Lock, Move, Person, Phone, Show, Text, Villain, type Scenes } from "./parts";

export const SAFETY_SCENES: Scenes = {
  // 二段階認証
  3021: {
    like: (
      <>
        <rect fill="var(--relief-2)" x="104" y="10" width="84" height="134" rx="4" />
        <circle fill="var(--sun)" cx="122" cy="80" r="6" />
        <Move from="-46 0">
          <circle fill="var(--sun)" cx="22" cy="46" r="14" />
          <path fill="none" stroke="var(--ink)" strokeWidth="7" d="M38 46h44M70 46v12M80 46v10" />
        </Move>
        <Show at={1}>
          <Check x={158} y={46} />
        </Show>
        <Show at={1.5}>
          <rect fill="var(--paper)" x="8" y="94" width="80" height="34" rx="8" />
          <Text x={48} y={118} size={20}>3 9 5</Text>
        </Show>
        <Show at={2.4}>
          <Check x={158} y={112} />
        </Show>
      </>
    ),
    real: (
      <>
        <Laptop>
          <rect fill="var(--sea-line)" x="46" y="26" width="76" height="28" rx="6" />
          <path fill="none" strokeWidth="8" d="M60 40h.1M76 40h.1M92 40h.1M108 40h.1" />
          <Check x={144} y={40} />
          <rect fill="var(--sea-line)" x="46" y="70" width="76" height="28" rx="6" />
        </Laptop>
        <Show at={1.4}>
          <Text x={84} y={91} size={18}>3 9 5</Text>
        </Show>
        <Show at={2}>
          <Check x={144} y={84} />
        </Show>
        <Move from="50 0">
          <rect fill="var(--ink)" x="146" y="102" width="44" height="50" rx="7" />
          <rect fill="var(--sun)" x="151" y="110" width="34" height="32" rx="3" stroke="none" />
          <Text x={168} y={132}>395</Text>
        </Move>
      </>
    ),
  },
  // 暗号
  3022: {
    like: (
      <>
        <path fill="var(--paper)" d="M14 10h100v46H14z" />
        <Text x={42} y={43} size={30}>い</Text>
        <Text x={86} y={43} size={30}>ぬ</Text>
        <path fill="var(--sun)" d="M14 98h100v46H14z" />
        <Show at={0.6}>
          <path fill="none" stroke="var(--coral)" d="M42 64v24m-7-8 7 8 7-8" />
        </Show>
        <Show at={1}>
          <Text x={42} y={131} size={30}>う</Text>
        </Show>
        <Show at={1.2}>
          <path fill="none" stroke="var(--coral)" d="M86 64v24m-7-8 7 8 7-8" />
        </Show>
        <Show at={1.6}>
          <Text x={86} y={131} size={30}>ね</Text>
        </Show>
        <Move from="26 0" at={1.8}>
          <Person x={160} y={92} color="var(--chara-purple)" />
        </Move>
        <Show at={2.6}>
          <Text x={160} y={76} size={34}>？</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <Phone x={6} y={28}>
          <path fill="none" strokeWidth="7" d="M16 50h.1M26 50h.1M36 50h.1M46 50h.1" />
        </Phone>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M74 80h56" />
        <rect fill="var(--chara-metal)" x="140" y="34" width="52" height="92" rx="6" />
        <path fill="none" d="M150 54h32M150 74h32M150 94h32" />
        <Move from="-22 0">
          <path fill="none" strokeWidth="6" d="M92 72V60q0-12 11-12t11 12v12" />
          <rect fill="var(--sun)" x="84" y="70" width="38" height="32" rx="6" />
          <path fill="none" strokeWidth="6" d="M103 83v6" />
        </Move>
      </>
    ),
  },
  // パスワード
  3023: {
    like: (
      <>
        <path fill="var(--chara-green)" d="M92 72 146 14l50 58z" />
        <path fill="var(--relief-2)" d="M104 72h82v74h-82z" />
        <path fill="var(--ink)" d="M126 92h38v54h-38z" />
        <Hide at={2}>
          <path fill="var(--relief-3)" d="M126 92h38v54h-38z" />
        </Hide>
        <Person x={48} y={92} color="var(--chara-blue)" />
        <Hide at={1}>
          <Bubble x={8} y={8} w={86} tail={26} size={14}>
            だれだ？
          </Bubble>
        </Hide>
        <Show at={1}>
          <Bubble x={8} y={40} w={82} tail={-6} size={14}>
            ひらけゴマ
          </Bubble>
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <circle fill="var(--chara-blue)" cx="100" cy="40" r="13" />
        <rect fill="var(--sea-line)" x="50" y="64" width="100" height="30" rx="7" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Show key={i} at={0.2 + i * 0.3}>
            <path fill="none" strokeWidth="9" d={`M${66 + i * 14} 79h.1`} />
          </Show>
        ))}
        <Show at={2}>
          <Check x={150} y={94} />
        </Show>
      </Laptop>
    ),
  },
  // フィッシング
  3024: {
    like: (
      <>
        <path fill="var(--sea-line)" d="M4 74q12-9 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0v72H4z" />
        <Person x={34} y={22} color="var(--chara-purple)" />
        <path fill="none" strokeWidth="6" d="M46 48 118 8" />
        <Move from="0 -60">
          <path fill="none" strokeWidth="3" d="M118 8v88" />
          <rect fill="var(--coral)" x="104" y="92" width="28" height="24" rx="3" />
          <path fill="none" stroke="var(--sun)" d="M118 94v20" />
          <path fill="none" d="M118 118v8q0 8-9 8t-8-8" />
        </Move>
        <Move from="-70 10" at={1.2}>
          <path fill="var(--chara-orange)" d="M94 110q-16-20-40-4L36 94v32l18-12q24 16 40-4z" />
          <path fill="none" strokeWidth="6" d="M78 106h.1" />
        </Move>
      </>
    ),
    real: (
      <>
        <Phone x={22} y={28}>
          <path fill="none" strokeWidth="3" d="M12 72h36M12 82h22" />
        </Phone>
        <Move from="0 -40">
          <path fill="none" strokeWidth="3" d="M120 2v44" />
          <rect fill="var(--paper)" x="42" y="46" width="152" height="48" rx="8" />
          <Text x={118} y={66} size={11}>
            おにもつが とどいています
          </Text>
          <Text x={118} y={85} size={14}>
            ▶ ここをおす
          </Text>
        </Move>
        <Show at={1.4}>
          <path fill="var(--sun)" d="m152 102 26 44h-52z" />
          <Text x={152} y={141} size={26}>
            !
          </Text>
        </Show>
      </>
    ),
  },
  // ウイルス
  3025: {
    like: (
      <>
        <Person x={32} y={84} color="var(--chara-blue)" />
        <Person x={100} y={84} color="var(--chara-green)" />
        <Person x={168} y={84} color="var(--chara-orange)" />
        <Germ x={32} y={44} />
        <Move from="-68 0" via="-34 -20" at={0.5}>
          <Germ x={100} y={44} />
        </Move>
        <Move from="-68 0" via="-34 -20" at={1.7}>
          <Germ x={168} y={44} />
        </Move>
        <Show at={1.4}>
          <path fill="none" stroke="var(--coral)" d="M92 101q8-6 16 0" />
        </Show>
        <Show at={2.6}>
          <path fill="none" stroke="var(--coral)" d="M160 101q8-6 16 0" />
        </Show>
        <path fill="none" stroke="var(--coral)" d="M24 101q8-6 16 0" />
      </>
    ),
    real: (
      <>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${i * 102} 38) scale(.48)`}>
            <Laptop>{null}</Laptop>
          </g>
        ))}
        <Germ x={48} y={68} />
        <Move from="-102 0" via="-51 -40" at={0.5}>
          <Germ x={150} y={68} />
        </Move>
        <Show at={1.6}>
          <path fill="none" stroke="var(--coral)" strokeWidth="5" d="M150 34V20M174 40l9-10M126 40l-9-10" />
        </Show>
      </>
    ),
  },
  // 個人情報
  3026: {
    like: (
      <>
        <Person x={100} y={90} color="var(--chara-blue)" />
        <Hide at={2}>
          <circle fill="var(--ink)" cx="100" cy="98" r="15" />
          <path fill="var(--ink)" d="M84 143v-15q0-16 16-16t16 16v15z" />
        </Hide>
        {["なまえ", "じゅうしょ", "がっこう"].map((label, i) => (
          <Move key={label} from={["-10 -60", "0 -90", "10 -60"][i]} at={i * 0.6}>
            <rect
              fill={["var(--sun)", "var(--coral)", "var(--chara-green)"][i]}
              x={[4, 62, 136][i]}
              y={[42, 12, 42][i]}
              width={[60, 76, 62][i]}
              height="30"
              rx="6"
            />
            <Text x={[34, 100, 167][i]} y={[62, 32, 62][i]} size={13}>
              {label}
            </Text>
          </Move>
        ))}
        <Show at={2}>
          <path fill="none" stroke="var(--coral)" d="M50 80l22 16M100 50v22M150 80l-22 16" />
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--ink)" x="8" y="16" width="184" height="126" rx="14" />
        <rect fill="var(--sea-line)" x="20" y="26" width="160" height="106" rx="3" />
        <House x={114} y={36} color="var(--relief-1)" />
        <path fill="none" d="M20 92h160" />
        <Person x={66} y={76} color="var(--chara-blue)" />
        <rect fill="var(--paper)" x="56" y="108" width="20" height="12" rx="2" strokeWidth="3" />
        <Show at={0.7}>
          <circle fill="none" stroke="var(--coral)" strokeWidth="6" cx="66" cy="114" r="17" />
        </Show>
        <Show at={1.4}>
          <circle fill="none" stroke="var(--coral)" strokeWidth="6" cx="136" cy="64" r="34" />
        </Show>
      </>
    ),
  },
  // ランサムウェア
  3027: {
    like: (
      <>
        <path fill="var(--relief-2)" d="M10 96q0-32 32-32h32q32 0 32 32v48H10z" />
        <path fill="none" d="M10 98h96" />
        <Move from="100 -30">
          <Lock x={58} y={94} />
        </Move>
        <Villain x={156} y={92} />
        <Show at={1.3}>
          <Bubble x={66} y={14} w={126} tail={20} size={14}>
            かえしてほしい？
          </Bubble>
        </Show>
        <Show at={2.1}>
          <circle fill="var(--sun)" cx="126" cy="126" r="15" />
          <Text x={126} y={132}>
            ￥
          </Text>
        </Show>
      </>
    ),
    real: (
      <Laptop>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path fill="var(--chara-blue)" d={`M${42 + i * 41} 34h12l5 6h17v32H${42 + i * 41}z`} />
            <Show at={i * 0.4}>
              <g transform={`translate(${59 + i * 41} 54) scale(.6)`}>
                <Lock x={0} y={0} />
              </g>
            </Show>
          </g>
        ))}
        <Show at={1.6}>
          <rect fill="var(--coral)" x="46" y="82" width="108" height="24" rx="4" />
          <Text x={100} y={99} size={13}>
            おかねをはらえ
          </Text>
        </Show>
      </Laptop>
    ),
  },
  // ファイアウォール
  3028: {
    like: (
      <>
        <Bricks x={92} y={2} rows={3} />
        <path fill="none" strokeWidth="6" d="M94 52v92" strokeDasharray="1 12" />
        <House x={152} y={90} color="var(--sun)" />
        <Person x={68} y={26} color="var(--coral)" />
        <Text x={62} y={18} size={11}>
          もんばん
        </Text>
        <Move from="-110 0" via="-60 0">
          <Person x={132} y={92} color="var(--chara-green)" />
        </Move>
        <Move from="-30 0" at={1.4}>
          <Villain x={42} y={92} />
        </Move>
        <Show at={2.2}>
          <Cross x={74} y={114} />
        </Show>
      </>
    ),
    real: (
      <>
        <Bricks x={76} y={8} rows={8} />
        <g transform="translate(108 42) scale(.46)">
          <Laptop>{null}</Laptop>
        </g>
        <Move from="-134 0" via="-70 0">
          <circle fill="var(--chara-green)" cx="152" cy="68" r="9" />
        </Move>
        <Move from="-30 0" at={0.9}>
          <Germ x={44} y={38} />
        </Move>
        <Move from="-30 0" at={1.5}>
          <Germ x={44} y={112} />
        </Move>
        <Show at={1.7}>
          <Cross x={70} y={38} />
        </Show>
        <Show at={2.3}>
          <Cross x={70} y={112} />
        </Show>
      </>
    ),
  },
};

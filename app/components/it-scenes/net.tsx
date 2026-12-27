import { Browser, Bubble, Hide, House, Laptop, Letter, Move, Person, Phone, Piece, Server, Show, Text, type Scenes } from "./parts";

/** 山と太陽の写真 */
const Picture = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect fill="var(--paper)" width="32" height="26" strokeWidth="3" />
    <path fill="var(--chara-green)" strokeWidth="3" d="m0 26 11-14 8 8 4-4 9 10z" />
    <circle fill="var(--sun)" cx="24" cy="8" r="3" strokeWidth="2" />
  </g>
);

export const NET_SCENES: Scenes = {
  // パケット
  3011: {
    like: (
      <>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M40 62Q100-20 160 62M40 90h120M40 104q60 72 120 0" />
        <path fill="var(--paper)" d="M4 68 32 42l28 26v48H4zM140 68l28-26 28 26v48h-56z" />
        {[0, 1, 2, 3].map((i) => (
          <Move key={i} from="-136 0" via={["-68 -62", "-68 -34", "-68 38", "-68 4"][i]} at={[0, 0.9, 0.5, 1.4][i]}>
            <g transform="translate(144 66)">
              <Piece index={i} />
            </g>
          </Move>
        ))}
      </>
    ),
    real: (
      <>
        <Phone x={6} y={28}>
          <g transform="translate(6 26)">{[0, 1, 2, 3].map((i) => <Piece key={i} index={i} />)}</g>
        </Phone>
        <Phone x={134} y={28}>
          {[0, 1, 2, 3].map((i) => (
            <Move key={i} from="-128 0" via={["-64 -34", "-64 26", "-64 40", "-64 -10"][i]} at={[0.4, 0, 1.2, 0.8][i]}>
              <g transform="translate(6 26)">
                <Piece index={i} />
              </g>
            </Move>
          ))}
        </Phone>
      </>
    ),
  },
  // クッキー
  3012: {
    like: (
      <>
        <path fill="var(--coral)" d="M112 12h80v20h-80z" />
        <path fill="var(--paper)" stroke="none" d="M128 14h16v16h-16zM160 14h16v16h-16z" />
        <Person x={152} y={56} color="var(--chara-green)" />
        <path fill="var(--relief-2)" d="M108 106h88v38h-88z" />
        <Person x={46} y={92} color="var(--chara-blue)" />
        <Move from="54 -14">
          <rect fill="var(--sun)" x="60" y="104" width="28" height="28" rx="6" />
          <Text x={74} y={125} size={20}>7</Text>
        </Move>
        <Show at={1.8}>
          <path fill="var(--paper)" d="M10 12h92q6 0 6 6v18l16 12-20-4H10q-6 0-6-6V18q0-6 6-6z" />
          <Text x={56} y={34}>またきたね！</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--paper)" x="10" y="10" width="180" height="132" rx="8" />
        <path fill="var(--chara-blue)" d="M10 32V18q0-8 8-8h164q8 0 8 8v14z" />
        <Text x={64} y={58}>おかえり！</Text>
        <path fill="none" strokeWidth="5" d="M26 78h10l12 34h34l10-24H41" />
        <path fill="none" strokeWidth="9" d="M54 126h.1M76 126h.1" />
        <Show at={0.8}>
          <circle fill="var(--coral)" cx="94" cy="80" r="12" />
          <Text x={94} y={86}>2</Text>
        </Show>
        <Move from="0 -40">
          <rect fill="var(--sun)" x="126" y="74" width="46" height="46" rx="8" />
          <Text x={149} y={106} size={26}>7</Text>
        </Move>
      </>
    ),
  },
  // サーバー
  3013: {
    like: (
      <>
        <Person x={34} y={92} color="var(--chara-blue)" />
        <Show at={0.2}>
          <Bubble x={4} y={36} w={92} tail={-10} size={12}>
            カレーください
          </Bubble>
        </Show>
        <path fill="var(--paper)" d="M138 46V32q-10-14 6-18 12-12 24 0 16 4 6 18v14z" />
        <Person x={156} y={50} color="var(--paper)" />
        <path fill="var(--relief-2)" d="M112 102h84v42h-84z" />
        <Move from="66 -30" at={1.4}>
          <path fill="var(--relief-3)" d="M60 116q14-22 28 0z" />
          <path fill="var(--paper)" d="M52 116h44q-4 14-14 14H66q-10 0-14-14z" />
        </Move>
      </>
    ),
    real: (
      <>
        <Server x={144} y={38} />
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M74 80h64" />
        <Phone x={8} y={28}>
          <Hide at={1.4}>
            <Text x={30} y={60} size={28}>
              ？
            </Text>
          </Hide>
        </Phone>
        <Move from="110 0" at={1.2}>
          <rect fill="var(--sun)" x="18" y="46" width="40" height="52" rx="4" />
          <path fill="none" strokeWidth="3" d="M26 60h24M26 72h24M26 84h14" />
        </Move>
      </>
    ),
  },
  // クラウド
  3014: {
    like: (
      <>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M42 90 84 60M158 90l-42-30" />
        <path fill="var(--relief-1)" d="m62 28 38-20 38 20v40H62z" />
        <House x={4} y={92} color="var(--chara-blue)" />
        <House x={152} y={92} color="var(--chara-green)" />
        <Text x={26} y={138} size={12}>
          いえ
        </Text>
        <Text x={174} y={138} size={10}>
          がっこう
        </Text>
        <Move from="-76 78">
          <rect fill="var(--sun)" x="88" y="38" width="24" height="24" rx="3" />
        </Move>
        <Move from="-26 -62" at={1.5}>
          <rect fill="var(--sun)" x="124" y="100" width="24" height="24" rx="3" />
        </Move>
      </>
    ),
    real: (
      <>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M50 84 74 62M150 92l-24-30" />
        <path fill="var(--sea-line)" d="M60 66q-20 0-18-18 2-14 18-14Q66 8 94 8q24 0 32 20 28-4 30 18 0 20-20 20z" />
        <g transform="translate(14 78) scale(.7)">
          <Phone x={0} y={0} />
        </g>
        <g transform="translate(96 88) scale(.5)">
          <Laptop>{null}</Laptop>
        </g>
        <Move from="-64 84">
          <Picture x={84} y={26} />
        </Move>
        <Move from="-48 -82" at={1.5}>
          <Picture x={130} y={108} />
        </Move>
      </>
    ),
  },
  // URL
  3015: {
    like: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${8 + i * 66} 78)`}>
            <House x={4} y={0} color={["var(--chara-green)", "var(--chara-orange)", "var(--chara-blue)"][i]} />
            <rect fill="var(--paper)" x="4" y="28" width="44" height="18" strokeWidth="3" />
            <Text x={26} y={42} size={13}>
              {`1-${i + 1}`}
            </Text>
          </g>
        ))}
        <path fill="none" strokeWidth="6" d="M4 140h192" />
        <Move from="-140 -14" via="-60 -34">
          <Letter x={146} y={44} />
          <Text x={165} y={36} size={17}>
            1-3
          </Text>
        </Move>
      </>
    ),
    real: (
      <Browser>
        <Move from="0 40">
          <rect fill="var(--sun)" x="20" y="15" width="160" height="26" rx="8" />
          <Text x={100} y={34}>
            https://…
          </Text>
        </Move>
        <Show at={1}>
          <path fill="var(--sea-line)" d="M26 56h64v44H26z" />
          <path fill="none" d="M104 62h68M104 78h68M104 94h40M26 118h146" />
        </Show>
      </Browser>
    ),
  },
  // Wi-Fi
  3016: {
    like: (
      <>
        <Person x={28} y={74} color="var(--coral)" />
        <path fill="var(--sun)" d="M44 82v14l28 12V70z" />
        {[0, 1, 2].map((i) => (
          <Show key={i} at={0.3 + i * 0.4}>
            <path fill="none" stroke="var(--coral)" d={`M${84 + i * 16} ${74 - i * 12}q${10 + i * 5} ${15 + i * 12} 0 ${30 + i * 24}`} />
          </Show>
        ))}
        <Person x={160} y={26} color="var(--chara-blue)" />
        <Person x={160} y={92} color="var(--chara-green)" />
        <Show at={1.6}>
          <path fill="none" stroke="var(--coral)" d="M184 26l8-8M186 36h10M184 92l8-8M186 102h10" />
        </Show>
      </>
    ),
    real: (
      <>
        <path fill="none" strokeWidth="6" d="M22 94V58M66 94V58" />
        <rect fill="var(--paper)" x="6" y="94" width="76" height="34" rx="8" />
        <path fill="none" stroke="var(--chara-green)" strokeWidth="7" d="M22 111h.1M38 111h.1" />
        {[0, 1, 2].map((i) => (
          <Show key={i} at={0.3 + i * 0.4}>
            <path fill="none" stroke="var(--coral)" d={`M${36 - i * 12} ${46 - i * 13}q${8 + i * 12}-${10 + i * 4} ${16 + i * 24} 0`} />
          </Show>
        ))}
        <Phone x={130} y={28}>
          <Show at={1.6}>
            <path fill="var(--coral)" d="M22 34v28l22-14z" />
          </Show>
        </Phone>
      </>
    ),
  },
  // ルーター
  3017: {
    like: (
      <>
        <path fill="none" stroke="var(--relief-1)" strokeWidth="16" d="M8 84h84M92 84l58-46M92 84h58M92 84l58 46" />
        <House x={152} y={2} color="var(--chara-green)" />
        <House x={152} y={56} color="var(--chara-orange)" />
        <House x={152} y={106} color="var(--chara-blue)" />
        <Person x={92} y={62} color="var(--coral)" />
        <Move from="-124 48" via="-66 38">
          <Letter x={122} y={22} />
        </Move>
        <Move from="-124 -48" via="-66 -34" at={1.3}>
          <Letter x={122} y={118} />
        </Move>
      </>
    ),
    real: (
      <>
        <path fill="none" stroke="var(--coast)" d="M44 84h36M120 84l26-40M120 84l26 36" />
        <circle fill="var(--sea-line)" cx="26" cy="84" r="20" />
        <path fill="none" strokeWidth="3" d="M6 84h40M26 64q-16 20 0 40M26 64q16 20 0 40" />
        <path fill="none" strokeWidth="5" d="M84 70V46M116 70V46" />
        <rect fill="var(--paper)" x="70" y="68" width="60" height="32" rx="7" />
        <g transform="translate(152 4) scale(.62)">
          <Phone x={0} y={0} />
        </g>
        <g transform="translate(130 92) scale(.36)">
          <Laptop>{null}</Laptop>
        </g>
        <Move from="-140 44" via="-70 40">
          <circle fill="var(--sun)" cx="170" cy="36" r="8" />
        </Move>
        <Move from="-140 -32" via="-66 -28" at={1.2}>
          <circle fill="var(--coral)" cx="166" cy="112" r="8" />
        </Move>
      </>
    ),
  },
  // キャッシュ
  3018: {
    like: (
      <>
        <path fill="var(--relief-1)" d="m128 34 32-22 32 22v34h-64z" />
        <Text x={160} y={58} size={11}>
          としょかん
        </Text>
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M124 60Q90 56 66 92" />
        <Text x={74} y={34} size={14}>
          1かいめ とおい
        </Text>
        <Person x={34} y={92} color="var(--chara-blue)" />
        <path fill="var(--relief-2)" d="M84 122h60v12H84z" />
        <path fill="none" strokeWidth="5" d="M94 134v12M134 134v12" />
        <Move from="36 -62" via="-20 -54" at={0.3}>
          <rect fill="var(--coral)" x="98" y="98" width="30" height="24" rx="3" />
          <path fill="none" strokeWidth="3" d="M106 107h14" />
        </Move>
        <Show at={2}>
          <Text x={156} y={94} size={14}>
            2かいめ
          </Text>
          <Text x={168} y={112} size={14}>
            ちかい！
          </Text>
        </Show>
      </>
    ),
    real: (
      <>
        <Server x={146} y={6} />
        <path fill="none" stroke="var(--coast)" strokeDasharray="1 9" d="M140 48H80" />
        <Phone x={10} y={28}>
          <Picture x={14} y={24} />
          <path fill="none" strokeWidth="3" d="M14 60h32M14 72h20" />
        </Phone>
        <Move from="62 -76">
          <rect fill="var(--sun)" x="82" y="102" width="44" height="42" rx="6" />
          <Picture x={88} y={110} />
        </Move>
        <Show at={1.6}>
          <path fill="none" stroke="var(--coral)" strokeWidth="5" d="M112 92Q100 74 78 84m10-10-10 10 14 5" />
          <Text x={162} y={130}>
            はやい！
          </Text>
        </Show>
      </>
    ),
  },
};

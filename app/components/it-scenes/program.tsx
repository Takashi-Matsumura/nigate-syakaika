import { Bricks, Bubble, Cat, Check, Cross, Dog, Hide, Laptop, Move, Person, Robot, Show, Text, type Scenes } from "./parts";

/** 数字を書いたカード */
const Number = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <>
    <rect fill="var(--sun)" x={x} y={y} width="44" height="52" rx="5" />
    <Text x={x + 22} y={y + 28} size={24}>
      {children}
    </Text>
  </>
);

export const PROGRAM_SCENES: Scenes = {
  // 機械学習
  3031: {
    like: (
      <>
        {[0, 1, 2].map((i) => (
          <Show key={i} at={i * 0.5}>
            <g transform={`translate(${8 + i * 34} ${8 + i * 6})`}>
              <rect fill={["var(--sea-line)", "var(--sun)", "var(--chara-green)"][i]} width="44" height="44" rx="4" />
              <Dog x={7} y={7} scale={0.3} />
            </g>
          </Show>
        ))}
        <Robot x={150} y={122} />
        <Show at={1.9}>
          <Dog x={16} y={82} scale={0.62} />
        </Show>
        <Show at={2.6}>
          <path fill="var(--paper)" d="M134 26h54q6 0 6 6v26q0 6-6 6h-22l-10 14-4-14h-18q-6 0-6-6V32q0-6 6-6z" />
          <Text x={161} y={52} size={18}>いぬ！</Text>
        </Show>
      </>
    ),
    real: (
      <>
        <rect fill="var(--ink)" x="14" y="16" width="172" height="124" rx="14" />
        <rect fill="var(--sea-line)" x="28" y="26" width="144" height="104" rx="4" />
        <Dog x={60} y={42} scale={0.8} />
        <Show at={0.8}>
          <path fill="none" stroke="var(--coral)" strokeWidth="6" d="M52 58V38h20M128 38h20v20M148 104v20h-20M72 124H52v-20" />
        </Show>
        <Show at={1.4}>
          <rect fill="var(--sun)" x="114" y="30" width="54" height="26" rx="6" />
          <Text x={141} y={49}>いぬ</Text>
        </Show>
      </>
    ),
  },
  // バグ
  3032: {
    like: (
      <>
        <rect fill="var(--paper)" x="6" y="6" width="188" height="38" rx="8" />
        <path fill="none" d="M20 25h24m-8-7 8 7-8 7M64 25h24m-8-7 8 7-8 7" />
        <rect fill="var(--sun)" stroke="var(--coral)" x="104" y="10" width="38" height="30" rx="6" />
        <path fill="none" stroke="var(--coral)" d="M111 25h24m-8-7 8 7-8 7M168 36V14m-7 8 7-8 7 8" />
        <path fill="none" stroke="var(--ink)" d="M168 36V14m-7 8 7-8 7 8" />
        <path fill="var(--relief-3)" d="M158 90h34v54h-34z" />
        <path fill="none" strokeWidth="3" d="M158 108h34M158 126h34M175 90v18M168 108v18M182 126v18" />
        <path fill="none" d="M104 88V56" />
        <path fill="var(--chara-green)" d="M104 56h24l-7 8 7 8h-24z" />
        <Move from="-104 0">
          <Robot x={132} y={130} />
        </Move>
        <Show at={1.5}>
          <path fill="none" stroke="var(--coral)" strokeWidth="5" d="m146 92-8-12M154 86V74" />
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <path fill="none" stroke="var(--coast)" strokeWidth="7" d="M48 32h56M60 50h44M60 68h26M60 86h60M48 102h30" />
        <Move from="34 -30">
          <path fill="none" strokeWidth="3" d="m100 60-10-7M98 69H86m14 9-10 7m38-25 10-7m-8 16h12m-14 9 10 7M109 54l-5-8m15 8 5-8" />
          <ellipse fill="var(--coral)" cx="114" cy="69" rx="15" ry="17" />
          <path fill="none" strokeWidth="3" d="M114 53v32" />
        </Move>
      </Laptop>
    ),
  },
  // アルゴリズム
  3033: {
    like: (
      <>
        <rect fill="var(--paper)" x="8" y="8" width="104" height="136" rx="6" />
        {["1 きる", "2 にる", "3 もる"].map((step, i) => (
          <Show key={step} at={0.2 + i * 0.7}>
            <Text x={60} y={44 + i * 38} size={22}>
              {step}
            </Text>
          </Show>
        ))}
        <Show at={2.4}>
          <path fill="none" stroke="var(--coral)" strokeWidth="3" d="M142 62q-6-8 0-16M158 62q-6-8 0-16M174 62q-6-8 0-16" />
          <path fill="var(--relief-0)" d="M132 92q8-22 28-14v14z" />
          <path fill="var(--relief-3)" d="M156 92q4-20 32 0z" />
          <path fill="var(--sea-line)" d="M122 92h74q-4 24-22 24h-30q-18 0-22-24z" />
        </Show>
      </>
    ),
    real: (
      <Laptop>
        {[
          { height: 24, from: "68 0", via: "34 -14", at: 0.4, color: "var(--sun)" },
          { height: 46, from: "-34 0", via: "-17 -8", at: 0.4, color: "var(--chara-green)" },
          { height: 68, from: "-34 0", via: "-17 -8", at: 0.4, color: "var(--coral)" },
        ].map(({ height, color, ...move }, i) => (
          <Move key={height} {...move}>
            <path fill={color} d={`M${54 + i * 34} 102v-${height}h24v${height}z`} />
          </Move>
        ))}
      </Laptop>
    ),
  },
  // ループ
  3034: {
    like: (
      <>
        <path fill="none" stroke="var(--relief-1)" strokeWidth="20" d="M100 32c106 0 106 104 0 104S-6 32 100 32z" />
        <path fill="none" stroke="var(--coral)" d="m92 22 14 10-14 10M108 126l-14 10 14 10" />
        <g className="it-lap">
          <Robot x={100} y={42} />
        </g>
        <Hide at={1.2}>
          <Text x={100} y={92} size={18}>
            1しゅう
          </Text>
        </Hide>
        <Show at={2.4}>
          <Text x={100} y={92} size={18}>
            3しゅう
          </Text>
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <path fill="var(--sun)" d="M50 24h100v24H70v32h80v20H50z" />
        <Text x={104} y={42} size={11}>
          3かい くりかえす
        </Text>
        <rect fill="var(--sea-line)" x="74" y="52" width="62" height="24" rx="4" />
        <path fill="none" d="M90 64h28m-8-7 8 7-8 7" />
        <Show at={0.8}>
          <path fill="none" stroke="var(--coral)" strokeWidth="6" d="M156 88q14-24 0-46m-3 13 3-13 12 7" />
        </Show>
      </Laptop>
    ),
  },
  // デバッグ
  3035: {
    like: (
      <>
        <rect fill="var(--paper)" x="10" y="30" width="180" height="70" rx="6" />
        <Text x={46} y={80} size={40}>
          さ
        </Text>
        <Text x={98} y={80} size={40}>
          と
        </Text>
        <Hide at={1.4}>
          <Text x={150} y={80} size={40}>
            お
          </Text>
        </Hide>
        <Show at={1.8}>
          <Text x={150} y={80} size={40}>
            う
          </Text>
        </Show>
        <Move from="-120 0" via="-50 -6">
          <circle fill="none" stroke="var(--coral)" strokeWidth="7" cx="150" cy="66" r="32" />
          <path fill="none" stroke="var(--coral)" strokeWidth="10" d="m172 92 18 28" />
        </Move>
        <Show at={2.4}>
          <Check x={30} y={122} />
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <path fill="none" stroke="var(--coast)" strokeWidth="7" d="M48 32h56M60 50h44M60 86h60M48 102h30" />
        <Hide at={1.2}>
          <path fill="none" stroke="var(--coral)" strokeWidth="7" d="M60 68h34" />
          <circle fill="var(--coral)" cx="118" cy="68" r="10" />
          <path fill="none" strokeWidth="3" d="M118 58v20M104 60l6 3M104 76l6-3M132 60l-6 3M132 76l-6-3" />
        </Hide>
        <Show at={1.6}>
          <path fill="none" stroke="var(--chara-green)" strokeWidth="7" d="M60 68h44" />
          <Check x={128} y={68} />
        </Show>
      </Laptop>
    ),
  },
  // 生成AI
  3036: {
    like: (
      <>
        <Person x={32} y={92} color="var(--chara-blue)" />
        <Show at={0.2}>
          <Bubble x={4} y={26} w={76} tail={-6} size={14}>
            ねこかいて
          </Bubble>
        </Show>
        <path fill="none" strokeWidth="6" d="m104 146 14-44M184 146l-14-44" />
        <rect fill="var(--paper)" x="96" y="14" width="96" height="92" rx="4" />
        <Show at={1.4}>
          <Cat x={110} y={26} scale={0.68} />
        </Show>
        <Move from="-10 -50" via="30 -20" at={1}>
          <path fill="var(--sun)" d="m84 134-4-14 34-34 10 10-34 34z" />
        </Move>
      </>
    ),
    real: (
      <Laptop>
        <rect fill="var(--sun)" x="70" y="22" width="88" height="24" rx="8" />
        <Text x={114} y={39} size={11}>
          うちゅうの ねこ
        </Text>
        <Show at={1}>
          <rect fill="var(--ink)" x="44" y="52" width="84" height="56" rx="4" />
          <path fill="none" stroke="var(--sun)" d="M56 64h.1M116 62h.1M60 94h.1M114 92h.1M76 60h.1" />
        </Show>
        <Show at={1.6}>
          <Cat x={66} y={60} scale={0.42} />
        </Show>
      </Laptop>
    ),
  },
  // 変数
  3037: {
    like: (
      <>
        <Hide at={1.4}>
          <Number x={78} y={34}>
            10
          </Number>
        </Hide>
        <Move from="70 -20" at={1.6}>
          <Number x={78} y={34}>
            20
          </Number>
        </Move>
        <path fill="var(--relief-2)" d="M40 72h120v72H40z" />
        <path fill="var(--relief-1)" d="m40 72-22 18M160 72l22 18" />
        <rect fill="var(--paper)" x="56" y="92" width="88" height="30" rx="4" />
        <Text x={100} y={114} size={18}>
          てんすう
        </Text>
      </>
    ),
    real: (
      <>
        <rect fill="var(--chara-blue)" x="6" y="20" width="188" height="118" rx="26" />
        <rect fill="var(--paper)" x="46" y="30" width="108" height="98" rx="4" />
        <path fill="none" strokeWidth="6" d="M26 68v20M16 78h20" />
        <path fill="none" stroke="var(--coral)" strokeWidth="11" d="M174 68h.1M174 90h.1" />
        <Text x={88} y={54} size={14}>
          てんすう
        </Text>
        <Hide at={1.2}>
          <Text x={134} y={54} size={18}>
            10
          </Text>
        </Hide>
        <Show at={1.5}>
          <Text x={134} y={54} size={18}>
            20
          </Text>
        </Show>
        <path fill="none" d="M46 118h108" />
        <Move from="-44 0" via="-22 -22">
          <g transform="translate(106 108) scale(.62)">
            <Robot x={0} y={0} />
          </g>
        </Move>
        <Hide at={1.2}>
          <circle fill="var(--sun)" cx="128" cy="98" r="9" />
        </Hide>
      </>
    ),
  },
  // ハルシネーション
  3038: {
    like: (
      <>
        <Person x={30} y={92} color="var(--chara-blue)" />
        <Text x={30} y={76} size={26}>
          ？
        </Text>
        <Person x={104} y={92} color="var(--coral)" />
        <Show at={0.7}>
          <Bubble x={54} y={32} w={100} tail={0} size={12}>
            ぜったいこっち
          </Bubble>
          <path fill="none" stroke="var(--coral)" strokeWidth="6" d="M126 116h32m-9-9 9 9-9 9" />
        </Show>
        <Bricks x={166} y={80} rows={4} />
        <Show at={2}>
          <Cross x={180} y={56} />
        </Show>
      </>
    ),
    real: (
      <Laptop>
        <rect fill="var(--sun)" x="62" y="20" width="96" height="24" rx="8" />
        <Text x={110} y={37} size={11}>
          日本一高い山は？
        </Text>
        <Show at={0.9}>
          <rect fill="var(--sea-line)" x="42" y="52" width="110" height="50" rx="8" />
          <Text x={97} y={73} size={13}>
            はい！
          </Text>
          <Text x={97} y={92} size={13}>
            たかお山です
          </Text>
        </Show>
        <Show at={2}>
          <Cross x={156} y={100} />
        </Show>
      </Laptop>
    ),
  },
};

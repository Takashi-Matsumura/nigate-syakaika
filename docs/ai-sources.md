# 「AIになってみよう」の出典

`app/data/ai.ts` の出典です。このアプリは、本物のAIにはつなぎません。絵の中の棒の長さは、続きやすさの順を示すたとえで、本物のAIではかった数ではありません。

## 確認した日

| 日 | 内容 |
|---|---|
| 2026-12-30 | 下の表の内容を確かめた。「本文」は資料の本文を読んで、「検索」はウェブ検索の結果に出た内容で確かめたもの |

| 問題 | 確かめたこと | 出典 | 確かめ方 |
|---|---|---|---|
| 例のかたより | 顔写真から性別を判定するAIで、肌の色が濃い女性の誤りが最大34.7%、肌の色が薄い男性は最大0.8%だった | [Gender Shades](https://www.media.mit.edu/projects/gender-shades/overview)（MITメディアラボ） | 検索 |
| 思わぬ目印 | おおかみの写真がどれも雪の中だったため、雪を手がかりに、ハスキー犬をおおかみと判定したAIの実験 | [Why Should I Trust You?](https://arxiv.org/abs/1602.04938v2)（Ribeiro ほか、2016年） | 検索 |
| 続きそうな言葉 | 大規模言語モデルは、大量の文章で訓練され、文脈をもとに次の言葉を予測する。もっともらしい誤りを出すことがある | [大規模言語モデル](https://www.oracle.com/jp/artificial-intelligence/large-language-model/)（Oracle）、[LLMとは](https://www.softbank.jp/business/content/blog/202407/what-is-llm)（ソフトバンク） | 検索 |
| 言葉と確率 | 温度を下げると予測しやすい答えに、上げると多様な答えになる | [コンテンツ生成パラメータ](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters?hl=ja)（Google Cloud） | 検索 |
| まぎれこんだ命令 | 外部の文章にまぜた命令でAIをあやつる手口があり、完全に防ぐ方法はまだない | [LLM01:2025 プロンプトインジェクション](https://coky-t.gitbook.io/owasp-top-10-for-large-language-model-applications/owasp-top-10-moderuapurikshon-20-2025/llm01_promptinjection)（OWASP、有志の日本語訳） | 検索 |
| 自分の言葉、調べる手がかり | AIの出力は参考の一つで、最後は人が判断する。小学生には、入力のしかたで結果が変わることや、誤りが含まれる場合があることなどの基本を学ばせる | [生成AIの利活用に関するガイドライン Ver.2.0](https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf)、[Ver.2.1 改定素案](https://www.mext.go.jp/content/20261223-mxt_shuukyo01-000054295_005.pdf)（文部科学省） | 本文 |
| AIの「かなしい」 | AIに人格や感情があるかのようにとらえ、頼りすぎるおそれがある | 上の Ver.2.1 改定素案（検討中の案で、決定した版ではない） | 本文 |
| にている絵 | 元の作品との「類似性」と「依拠性」の両方が認められると著作権侵害になる。作風や画風が似ているだけなら侵害とはならない | [AIと著作権に関する考え方について](https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf)（文化審議会の小委員会、令和6年3月15日。法的な拘束力はない） | 本文 |

「例のまちがい」「知らないもの」「毎回ちがう答え」「ありそうな答え」「くわしくたのむ」「だれに伝える？」「何度も直す」の説明は、一般的な知識をもとに書いた。

## 書き方の注意

- 答えは1つの例。本物のAIがいつも同じように答えるとは書かない
- AIをこわがらせたり、ほめすぎたりしない。得意なことと苦手なことの両方を書く
- AIの気持ちについては、「人と同じとは言えない」までにとどめ、言い切らない
- 食べられる草花かどうかなど、体の安全に関わることはAIの答えで決めない、と伝える

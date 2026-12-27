# 英語の教材の出典

## 英単語の聞き取り

`app/data/words.ts`（単語、意味、ヒント、豆知識）と `app/components/word-picture.tsx`（絵）についての記録です。

- 単語は、特定の教科書や単語集からの転載ではありません。身近な言葉と、中学1年生のころに習うことの多い言葉から、このアプリのために選びました
- 絵は、このアプリのためにかいたものです
- 意味、つづり、文法、使い方の説明は、一般的な知識をもとに生成 AI（Claude）を使って書きました。**一つ一つを辞書と照合してはいません**
- 語源などのうち、次のものは、2026-12-27 にウェブ検索の結果に出た内容で確かめました

| 単語 | 確かめたこと | 検索の結果に出た資料 |
|---|---|---|
| eggplant | たまごに似た白いなすが、名前のもと | [Wikipedia: Eggplant](https://en.wikipedia.org/wiki/Eggplant) |
| umbrella | ラテン語の umbra（かげ）がもと | [Merriam-Webster](https://www.merriam-webster.com/dictionary/umbrella) |
| breakfast | break（やぶる）と fast（断食）を合わせた言葉 | [Merriam-Webster](https://www.merriam-webster.com/dictionary/breakfast) |
| lettuce | ラテン語の lac（乳）がもと | [ミネソタ大学ダルース校](https://www.d.umn.edu/cla/faculty/troufs/anthfood/aflettuce.html) |
| peanut | 植物としては、豆のなかま | [Wikipedia: Peanut](https://en.wikipedia.org/wiki/Peanut) |
| green pepper | 「ピーマン」は、フランス語の piment がもとという説が有力 | [マイナビニュース](https://news.mynavi.jp/article/20210422-1832879/) |

## フラッシュ英単語

`app/data/flash.ts` の153の単語と熟語についての記録です。

- **単語（93語）**：次の語彙表で A1 レベルとされている語から、中学1年生向けに選びました。語彙表をそのまま載せたものではありません
- **聞き取りの「中学の単語」（30語）**：先に選んであったものです。同じ語彙表で確かめると、sometimes、understand、popular の3語は A1 レベルには入っていません
- **熟語（30）**：この語彙表によるものではなく、中学で習うことの多いものを、このアプリのために選びました
- 意味と、「聞き取り」「言ってみよう」で使う例文・訳は、一般的な知識をもとに生成 AI（Claude）を使って書きました。一つ一つを辞書と照合してはいません

引用：

> 『CEFR-J Wordlist Version 1.5』東京外国語大学投野由紀夫研究室.（URL: https://github.com/openlanguageprofiles/olp-en-cefrj より2026年12月ダウンロード）
>
> The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies. Retrieved from https://github.com/openlanguageprofiles/olp-en-cefrj on 27/12/2026.

利用条件は、2026-12-27 に [CEFR-J の公式ページ](https://www.cefr-j.org/download.html)で確かめました。適切に引用すれば研究教育・商用とも無償で使え、改変して別の語彙表を作ることもできます。公式ページの最新版は Version 1.6 です。

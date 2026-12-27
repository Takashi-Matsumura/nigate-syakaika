# 「気候グラフ」の出典

`app/data/climate.ts`（気温、降水量、ヒント、豆知識）の出典です。

## 確認した日

| 日 | 内容 |
|---|---|
| 2026-12-27 | 29地点の月ごとの平年値を、気象庁の各地点のページを開いて読み取った。12か月の合計と平均が、同じページの「年」の値と合うことも確かめた |
| 2026-12-27 | 6つの気候の特ちょうと理由を、ウェブ検索の結果に出た内容で確かめた |

## 気温と降水量

気象庁「過去の気象データ検索」の平年値（統計期間 1991～2020年）の、「気温 平均」と「降水量 合計」です。平年値は10年ごとに新しくなります。

| 町 | 出典（気象庁の地点名） |
|---|---|
| 札幌市 | [札幌](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412) |
| 旭川市 | [旭川](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=12&block_no=47407) |
| 網走市 | [網走](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=17&block_no=47409) |
| 釧路市 | [釧路](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=19&block_no=47418) |
| 函館市 | [函館](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=23&block_no=47430) |
| 上越市 | [高田](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=54&block_no=47612) |
| 富山市 | [富山](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=55&block_no=47607) |
| 金沢市 | [金沢](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=56&block_no=47605) |
| 福井市 | [福井](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=57&block_no=47616) |
| 鳥取市 | [鳥取](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=69&block_no=47746) |
| 東京 | [東京](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662) |
| 静岡市 | [静岡](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=50&block_no=47656) |
| 浜松市 | [浜松](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=50&block_no=47654) |
| 名古屋市 | [名古屋](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=51&block_no=47636) |
| 高知市 | [高知](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=74&block_no=47893) |
| 宮崎市 | [宮崎](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=87&block_no=47830) |
| 松本市 | [松本](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=48&block_no=47618) |
| 長野市 | [長野](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=48&block_no=47610) |
| 諏訪市 | [諏訪](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=48&block_no=47620) |
| 甲府市 | [甲府](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47638) |
| 岡山市 | [岡山](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=66&block_no=47768) |
| 福山市 | [福山](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=67&block_no=47767) |
| 神戸市 | [神戸](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=63&block_no=47770) |
| 高松市 | [高松](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=72&block_no=47891) |
| 松山市 | [松山](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=73&block_no=47887) |
| 那覇市 | [那覇](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=91&block_no=47936) |
| 奄美市 | [名瀬](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=88&block_no=47909) |
| 宮古島市 | [宮古島](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=91&block_no=47927) |
| 石垣市 | [石垣島](https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=91&block_no=47918) |

## 気候の分け方

小学校の社会科でよく使われる6つの分け方です。境目がはっきり決まっているわけではありません。グラフを見て区別できるよう、特ちょうのはっきりした町を選びました。`tests/lessons.test.ts` で、どの町の数字もヒントの説明と合うことを確かめています。

| 内容 | 出典 |
|---|---|
| 冬の日本海側は雪、太平洋側は晴れ。北海道は梅雨のえいきょうが小さい。南西諸島は年間の気温の差が小さい | [日本の天候の概説（気象庁）](https://www.jma.go.jp/jma/kishou/know/kisetsu_riyou/tenkou/gaisetu.html)、[日本の気候（気象庁）](https://www.jma.go.jp/jma/kishou/know/kisetsu_riyou/tenkou/Average_Climate_Japan.html) |
| 北海道の太平洋側は、夏に海のきりにおおわれる日が多い | [北海道地方の天候の特徴（気象庁）](https://www.data.jma.go.jp/cpd/j_climate/hokkaido/main.html) |
| 海から遠い内陸は気温の差が大きく、長野は雨が少ない | [長野県の気候（長野地方気象台）](https://www.jma-net.go.jp/nagano/shosai/kikou/kikou.html?pname=contents_or_ft_ksh_ijyu2205_txtli1) |
| 瀬戸内は、中国山地と四国山地がしめった風をさえぎる | [太平洋側の多雨と瀬戸内側の少雨（高松地方気象台）](https://www.jma-net.go.jp/takamatsu/11/sub2.html) |
| 兵庫県は、北と南で気候がちがう | [兵庫県の気候特性（神戸地方気象台）](https://www.data.jma.go.jp/kobe-c/climate/kiko/kiko.html) |

## 豆知識

ほとんどは、上の平年値から計算したものです。「ここに出てくる町の中で」は、この教材の29の町の中でくらべています。札幌の雪は、12月から2月の「降雪の深さの合計」をたしたものです（113 + 137 + 116 = 366cm）。

次は、一般的な知識をもとに書いた説明で、資料と照合していません。

- 東京で秋に雨が多いのは、台風や秋の長雨のため
- 香川県に、ため池がたくさん作られてきたこと

## 町の場所

「私の地図」の点は、それぞれの町のおよその位置です。

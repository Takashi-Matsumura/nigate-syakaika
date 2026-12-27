# 海・島・半島の出典

`app/data/seas.ts` の豆知識とヒントを確かめた資料です。最後に確認した日は 2026-12-27 です。見直したら、下の表に行を足してください。

本文ではなく、ウェブ検索の結果に出た内容で確かめています。次に見直すときは、リンク先をブラウザで開いて確かめてください。

| 確認した日 | 見たもの |
| --- | --- |
| 2026-12-27 | 47問の豆知識と、おもなヒント |

## 地図について

- 陸の形は「地球地図日本」（国土地理院）を加工したものです。元のデータに沖ノ鳥島がないので、国土地理院の[日本の東西南北端点の経度緯度](https://www.gsi.go.jp/KOKUJYOHO/center.htm)の位置に印だけを置いています。
- 海・湾・海峡の範囲と、半島のつけ根の線は、`scripts/build-seas.mjs` で決めた**およその範囲**で、公的に決められた境界ではありません。画面にもそう書いています。
- 元のデータは日本だけなので、まわりの国の陸地はかいていません。海の問題では、画面にそう書いています。

## 領土について

小学校学習指導要領（社会・5年）は、竹島や北方領土、尖閣諸島が「我が国の固有の領土」であることに触れるとしています。説明は、政府の資料（[学習指導要領解説の記載例](https://www.cas.go.jp/jp/ryodo/torikumi/mext_02.html)、[日本の領土Q&A](https://www.mofa.go.jp/mofaj/territory/page1w_000013.html)）に沿って短くしました。ロシア・韓国・中国は、これとちがう立場をとっています。

## 海

| 名前 | 確かめたこと | 資料 |
| --- | --- | --- |
| 太平洋 | 日本海溝の一番深い所（8,020m）。「世界で一番広い」は一般的な知識で、公的資料では未確認 | [資料](https://www1.kaiho.mlit.go.jp/KAN8/sv/teach/murmur.html) |
| 日本海 | 冬の季節風と雪 | [資料](https://www.data.jma.go.jp/cpd/j_climate/tohoku/winter.html) |
| オホーツク海 | 流氷とプランクトン | [資料1](https://www.pref.hokkaido.lg.jp/ss/tkk/databook/160001.html)、[資料2](https://shiretokodata-center.env.go.jp/data/research/report/h28/H28_isan_fukyu.pdf) |
| 東シナ海 | 平均の深さ（太平洋4,200m程度、東シナ海300m程度） | [資料](https://www.env.go.jp/nature/biodic/kaiyo-hozen/guideline/02.html) |
| 瀬戸内海 | 島の数（727。約700、約1,000とする資料もある）、平均の深さ（38.0m） | [資料](https://www.env.go.jp/water/heisa/heisa_net/setouchiNet/seto/g2/g2cat01/index.html) |

## 島

| 名前 | 確かめたこと | 資料 |
| --- | --- | --- |
| 本州 | 大間崎と潮岬。面積の順は、北海道・九州・四国も同じ資料 | [大間崎](https://www.pref.aomori.lg.jp/soshiki/kankyo/shizen/kouen_shimokita.html)、[潮岬](https://www.pref.wakayama.lg.jp/prefg/020300/kids/wakadata/chisei.html)、[面積](https://www.gsi.go.jp/KOKUJYOHO/MENCHO/backnumber/GSI-menseki20260701.pdf) |
| 北海道 | 名前の由来 | [資料](https://www.pref.hokkaido.lg.jp/sm/mnj/d/faq/faq02.html) |
| 九州 | 名前の由来 | [資料](https://crd.ndl.go.jp/reference/entry/index.php?page=ref_view&id=1000177630) |
| 四国 | 四国遍路（およそ1,400km） | [資料](https://www.pref.ehime.jp/site/shikokuhenro/) |
| 択捉島 | 北のはし、北方領土 | [端](https://www.gsi.go.jp/KOKUJYOHO/center.htm)、[領土](https://www.cas.go.jp/jp/ryodo/torikumi/mext_02.html) |
| 国後島 | 野付半島から16.0km、見えること | [資料1](https://www.pref.hokkaido.lg.jp/fs/1/1/7/5/0/8/2/2/_/R7Leaflet.pdf)、[資料2](https://www.hoppou.go.jp/assets/docs/downloads/pamphlet/05_betukai-tenboutou2022.pdf) |
| 竹島 | 隠岐諸島の北西約158km、領土 | [位置](https://www.mofa.go.jp/mofaj/a_o/na/takeshima/page1w_000021.html)、[領土](https://www.cas.go.jp/jp/ryodo/torikumi/mext_02.html) |
| 尖閣諸島 | 島の名前、領土 | [資料](https://www.mofa.go.jp/mofaj/area/senkaku/index.html) |
| 佐渡島 | トキの放鳥（2023年末で推定532羽） | [資料1](https://www.env.go.jp/nature/kisho/hogozoushoku/toki.html)、[資料2](https://www.env.go.jp/content/000315643.pdf) |
| 淡路島 | 国生み神話、たまねぎ | [資料](https://japan-heritage.bunka.go.jp/ja/stories/story030/) |
| 小豆島 | 1908年のオリーブの試験栽培 | [資料](https://www.pref.kagawa.lg.jp/noshishozu/noshi_olive/kagawa.html) |
| 対馬 | 韓国まで約50km、ツシマヤマネコ | [資料1](https://kyushu.env.go.jp/to_2009/data/0108a_2.pdf)、[資料2](https://www.pref.nagasaki.jp/bunrui/kurashi-kankyo/shizenkankyo/doshokubutsu/rarespecies/tsushimayamaneko/) |
| 種子島 | 鉄砲の伝来、ロケット | [資料1](http://www.pref.kagoshima.jp/aa02/pr/gaiyou/itiban/hatu/teppo.html)、[資料2](https://www.mlit.go.jp/kokudoseisaku/chirit/kokudoseisaku_chirit_tk_000031.html) |
| 屋久島 | 1993年の世界自然遺産、屋久杉 | [資料1](https://www.env.go.jp/park/yakushima/ywhcc/common/data/wh/kanrikaitei.pdf)、[資料2](https://www.pref.kagoshima.jp/bc05/hakubutsukan/tennen/kuni_tokubetu/05yakusugi.html) |
| 奄美大島 | アマミノクロウサギ | [資料](https://kyushu.env.go.jp/okinawa/amami-okinawa/description/index.html) |
| 沖縄島 | ヤンバルクイナ | [資料](https://www.env.go.jp/nature/kisho/hogozoushoku/yambarukuina.html) |
| 小笠原諸島 | 船で24時間、大陸とつながったことがない | [資料1](https://www.sangyo-rodo1.metro.tokyo.lg.jp/tourism/accessible/islands/ogasawara.html)、[資料2](https://www.env.go.jp/nature/isan/worldheritage/ogasawara/uiversal/index.html) |
| 与那国島 | 西のはし、台湾まで約111km | [端](https://www.gsi.go.jp/KOKUJYOHO/center.htm)、[台湾](https://www.town.yonaguni.okinawa.jp/) |
| 南鳥島 | 東のはし、島の形、くらす人 | [端](https://www.gsi.go.jp/KOKUJYOHO/center.htm)、[資料](https://www.vill.ogasawara.tokyo.jp/minamitori_index/) |
| 沖ノ鳥島 | 南のはし、2つの小島と護岸 | [端](https://www.gsi.go.jp/KOKUJYOHO/center.htm)、[資料](https://www.ktr.mlit.go.jp/keihin/keihin_index130.html) |

## 半島

| 名前 | 確かめたこと | 資料 |
| --- | --- | --- |
| 知床半島 | 名前の意味、ヒグマ | [資料](https://shiretokodata-center.env.go.jp/data/meeting/kagaku_iinkai/r07/shiretoko_R0701_shiryo3-1.pdf) |
| 渡島半島 | 五稜郭の形 | [資料](https://www.city.hakodate.hokkaido.jp/docs/2014011601161/) |
| 下北半島 | サルの北限 | [資料](https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-bunka/kinen_tennen_1_04.html) |
| 津軽半島 | 階段国道（362段） | [資料](https://www.mlit.go.jp/page/kanbo01_hy_008975.html) |
| 男鹿半島 | もとは島だったこと | [資料](https://www.mlit.go.jp/kokudoseisaku/chisei/kokudoseisaku_chisei_tk_000116.html) |
| 房総半島 | 冬の菜の花と花つみ | [資料](https://www.pref.chiba.lg.jp/kc-awa/event-hana-kouyou.html) |
| 伊豆半島 | 南の海の火山島だったこと | [資料](https://www.env.go.jp/nature/nationalparks/list/fuji-hakone-izu/feature/) |
| 能登半島 | 白米千枚田（1,004枚。2024年の地震で大きな被害） | [資料1](https://www.nou-navi.maff.go.jp/tanadanikoi/cards/%E7%99%BD%E7%B1%B3%E5%8D%83%E6%9E%9A%E7%94%B0/)、[資料2](https://www.pref.ishikawa.lg.jp/kikaku/documents/hukkyuuhukkouhonbukaigishiryo2-1_3rd.pdf) |
| 紀伊半島 | 日本最大、潮岬、さんご | [資料](https://www.env.go.jp/nature/biodic/coralreefs/reference/mokuji/060203j.pdf) |
| 薩摩半島 | 指宿の砂むし | [資料](https://www.env.go.jp/nature/nationalparks/list/kirishima-kinkowan/feature/story/) |
| 大隅半島 | 人工衛星「おおすみ」 | [資料](https://spaceinfo.jaxa.jp/ja/japan_first_satellite.html) |

## 湾・海峡

| 名前 | 確かめたこと | 資料 |
| --- | --- | --- |
| 陸奥湾 | ほたての養殖 | [資料](https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/hotatesenryaku.pdf) |
| 東京湾 | アクアライン（15.1km、トンネル約9.5km） | [資料1](https://www.pref.chiba.lg.jp/doukei/aqualine/aqualinegaiyou/)、[資料2](https://www.city.kawasaki.jp/530/page/0000192493.html) |
| 駿河湾 | 深さ2,500m、さくらえび | [資料1](https://www.pref.shizuoka.jp/machizukuri/kowan/1040846/1025741.html)、[資料2](http://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/040/481/vision.pdf) |
| 伊勢湾 | 名古屋港の貨物の量、木曽三川 | [資料1](https://www.port-of-nagoya.jp/shokai/kohoshiryo/kids/1001074.html)、[資料2](https://www.cbr.mlit.go.jp/toyohashi/kaigi/yahagigawa/ryuiki-kondan/img/ryuikikenjirei5.pdf) |
| 若狭湾 | リアス海岸、さば街道 | [資料1](https://www.pref.fukui.lg.jp/doc/shizen/kouen/wakasa.html)、[資料2](https://japan-heritage.bunka.go.jp/ja/datas/files/2024/07/26/bb2626c33ae30d2f7db5a0ffc1154feeba4677ff.pdf) |
| 富山湾 | 深さ約1,000m、天然のいけす、しんきろう | [資料1](https://www.pref.toyama.jp/sushitoyama/contents/20240514.html)、[資料2](https://www.city.uozu.toyama.jp/guide/svGuideDtl.aspx?servno=2253) |
| 鹿児島湾 | 約2万9千年前の噴火のくぼ地、桜島 | [資料1](https://www.qsr.mlit.go.jp/osumi/contents/jigyo/sand/history.html)、[資料2](http://www.pref.kagoshima.jp/ab23/pr/gaiyou/rekishi/kindai/sakurazima.html) |
| 津軽海峡 | 青函トンネル（53.85km、海面下240m） | [資料1](https://www.jrhokkaido.co.jp/network/seikan/01.html)、[資料2](https://www.jrhokkaido.co.jp/network/seikan/05.html) |
| 関門海峡 | 一番せまい所（約650m）、人道トンネル | [資料1](https://www.pa.qsr.mlit.go.jp/kanmon/about/index_kaikyou.html)、[資料2](https://www.mlit.go.jp/tagengo-db/en/R5-00684.html) |
| 明石海峡 | 明石海峡大橋（3,911m、塔は約300m） | [資料](https://www.jb-honshi.co.jp/corp_index/technology/introduction/introduction_akashi.html) |
| 鳴門海峡 | 潮の流れの速さ | [資料1](https://www.kaiho.mlit.go.jp/info/books/report2014/html/honpen/6_08_clm12.html)、[資料2](https://www1.kaiho.mlit.go.jp/KAN8/sv/teach/kaisyo/stream3.html) |

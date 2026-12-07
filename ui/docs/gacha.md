# ガチャ一覧とキャラ詳細の排出ガチャ

ホームの「ガチャ一覧」は名前・ガチャID・シリーズIDと種類で絞り込む。セットを開くと収録バナー、排出レアリティ、枠番号、候補ID、キャラやアイテムの名前と画像を確認できる。キャラの詳細表示からも同じセットへ移動できる。表示内容の参考は [bc-event ガチャ一覧](https://bc-event.pages.dev/gacha/) と [JDB ガチャ一覧](https://jarjarblink.github.io/JDB/gatya_search.html?cc=ja) 。

`/api/gacha` は現在の公式DBに記録された原本から `kbcs_data::gacha::catalog` が生成する。`GatyaDataSet{N,R,E}{1,2,3}.csv` の行をセットID、列を候補順とする。第1種別はキャラ、第3種別はアイテム。第2種別は候補IDで表示する。キャラの排出レアリティは `unitbuy.csv` の17列、アイテムは `Gatyaitembuy.csv` の先頭列、イベント固有の上書きは `EventGatya_Setting.csv` に従う。候補が重複する場合も枠番号を保持する。`GatyaData_Option_Set*.tsv` からシリーズIDと画像指定を読む。名称の補助辞書 `gacha-names.json` は参照リポジトリ `KBC-rakv0-event` の `0956b9afd96df89a3f50561e7c9c4462c1f3e91b` にある `data/gatya{,_n,_e}_{name,series_name}.csv` からIDと名称を採用した。セット別の名称が未収録の場合はシリーズ名かガチャIDを使う。

`latestGachas` は種類とシリーズIDの組ごとに、候補が収録された最大のセットIDを選ぶ。選択結果は収録順の最新版を表す。過去表示をオンにすると履歴を含む。`unitGachas` はレア・激レアについて、該当キャラと同じ排出レアリティのキャラが5種類以下のセットを表示する。過去表示でも条件は同じ。バナーが未収録なら、同じシリーズの画像を使える箇所では「シリーズ画像」と明記する。参照できる画像がない場合は名称を表示する。

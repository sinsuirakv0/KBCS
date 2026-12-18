# 独立期待値で照合するネイティブテスト

GUIやRustブリッジを全てビルドすることなく、データとC ABIを切り分けて検査する小さい実行体。既存のCargoテスト、Pythonによる本家の命令実行・捕捉、全フレームのリプレイを置き換えない。

## 実行

リポジトリのルートから実行する。LinuxではC++20コンパイラー、ar、Rust 2024対応のrustcのみ。crate取得、Node/Python、Android SDK、APK/ELF、生成されたC++、ネットワークは不要。

~~~sh
sh scripts/tests/native-suite/build.sh .local/native-suite
.local/native-suite/kbcs-native-tests scripts/tests/native-suite/v1.tsv
.local/native-suite/kbcs-native-tests scripts/tests/native-suite/v1.tsv --group hit
~~~

ビルドでは現行の `core.cpp` と `random.cpp` をリンクする。一時ファイルは終了時に片付け、出力先に実行体だけを残す。固定入力を変更・追加するだけなら、同じ実行体を再利用できる。C ABIの実装・公開型・ランナー本体を変更した場合は再コンパイルする。

WindowsではMSVCとRustの同じターゲットを使う想定。以下は開発者コマンドプロンプト向け手順（Windowsでの実行は未検証）。既存のユーザーデータを置かない専用の出力先を指定する。

~~~bat
mkdir .local\native-suite
cl /nologo /std:c++20 /O2 /c /EHsc /I native\kbcs-core\include /Fo.local\native-suite\core.obj native\kbcs-core\src\core.cpp
cl /nologo /std:c++20 /O2 /c /EHsc /I native\kbcs-core\include /Fo.local\native-suite\random.obj native\kbcs-core\src\random.cpp
lib /nologo /OUT:.local\native-suite\kbcs_native_test_core.lib .local\native-suite\core.obj .local\native-suite\random.obj
rustc --edition 2024 -D warnings -O -C strip=symbols scripts\tests\native-suite\runner.rs -L native=.local\native-suite -l static=kbcs_native_test_core -o .local\native-suite\kbcs-native-tests.exe
.local\native-suite\kbcs-native-tests.exe scripts\tests\native-suite\v1.tsv
~~~

結果：`0` は選択した全条件が一致、`1` は値の不一致、`2` は引数・ファイル・ABI・データ形式の不備。不一致は `系統/ケースID`、出典種別、項目または段、期待値・実結果を表示する。`--repeat N` はローカル計測用で、通常は省略する。

テスト専用のファイルは戦闘リプレイの互換IDの対象外に置く。テストを追加・移動しただけでは、保存した戦闘の再生可否は変わらない。

## fixture v1

BOMなしUTF-8のTSV。一行目は `kbcs-native-tests<TAB>1`、二行目は `core<TAB>5<TAB>1507021`。後者は照合するKenkou Battle Cats Simulator ABI/ルールセットで、にゃんこのアセットバージョンや個々の照合先ネイティブ版を名乗る値ではない。三行目以降の空行と `#` 行は説明として読み飛ばす。最大8MiB、1行4096バイト、65,000ケース、1実行5,000万評価。

全行の先頭3列は `系統 / ID / 出典`。IDは96文字までの英数字・`.`・`_`・`-`、同じ系統内で重複させない。選択しなかった系統もファイルの妥当性は検査する。

|系統|先頭3列に続く列|
|---|---|
|`rng`|seed、上限、期待する戻りコード、次seed、戻り値。seedは符号なし32bit。無効入力時の出力保持を試す行は戻り値 `-2147483648`。|
|`stat`|base、growth、treasure、combo、talent、extra、期待する戻りコード、各段6値をカンマ区切り。エラーでは段を `-` とし、出力が書き換わらないことも確認。|
|`hit`|`unit` または `enemy`、`attack=13,critical=1` 等の入力名と値、期待する戻りコード、ダメージ、任意の段照合 `0=13,1=26`（段番号0–20）または `-`。未指定入力は0（`weaken` のみ100）、`attack` は必須。エラーではダメージ・段ともに `-`、出力未変更を確認。|

固定値は [v1-oracles.json](../scripts/tests/native-suite/v1-oracles.json) にケースごとの由来・制御条件を記録する。

- `reference`：版・ABIを固定した原本の捕捉値。補助関数に固定値を入れた試験も含み、普通の戦闘で同じ入力が揃うことまで保証しない。
- `spec`：独立した整数計算、または別版の原本の確認箇所に基づく期待値。
- `synthetic`：不正入力、桁あふれ、境界などのKenkou Battle Cats Simulator公開APIの契約。実ゲームで起きる例とは限らない。

Kenkou Battle Cats Simulator自身の返り値で期待値を自動更新しない。値の追加・訂正では比較対象の版と独立した根拠を明記する。単発のダメージAPIの一致だけで、被弾・盾・烈波・同フレーム順・Webの表示まで正しいとは言えない。所有戦闘を必要とする項目は引き続き専用の戦闘テストで扱う。

# 統合リリースの原本（2026-10-29）

`releases::latest_data`はKBC-rakv0-assetsの公開済み`integrated-<region>-*`を公開日時で選び、manifest.json自身と、manifestに載る全ZIPのsize/SHA-256をGitHubのasset metadataと照合する。最初の対象は`integrated-jp-1507040-3-1`、ゲーム15.7.4、原本commit `40bc155ebbc2b096a4a2123028e08cdb075b5383`。

このリリースはData/Download/Image/ImageData/Map/Number/Unit/assets/music/resの10 ZIP。各ZIPには同名のトップフォルダが含まれる。従来のjp/Local/<datasetId>/、jp/server、生成済みcharacters.jsonを要求しない。

`install_data`→`download`→`extract`の順。downloadはストリーム受信し、サイズとSHAを満たしてからキャッシュを確定する。extractはパス逸脱・Windowsの予約名・symlink・重複・展開量超過を拒否し、各ファイルのSHAを計算する。展開件数/総サイズをmanifestと比較し、全ZIP成功後に採用元一覧とリリース情報をrelease.jsonへ保存してフォルダを公開する。展開済みZIPは削除して二重保存を避ける。原本は`<data-dir>/assets/releases/<tag>/`、途中は同じ親の`.pending-<tag>/`。既存の公開フォルダを上書きしない。

`Source::open`はrelease.jsonのあるフォルダをGitなしで開く。`integrated_dataset`はres/Unit_Explanation*_ja.csvから名前/説明を取り、Data/unit*.csvに実在する行数までを形態とする。例: ID736は説明3行・能力2行であり、第3形態を作らない。説明の元ファイルは全行保存する。以前のWeb補完別称/海外版補完は新ZIPの原本に含まれず、旧生成物から黙って混ぜない。

## リリース一覧の待機

一覧は「releases::github::list → Window::query」で直列化する。残数0は成功応答でも次回の照会を待機。HTTP 403は残数0かGitHubの制限メッセージがある場合だけ利用制限とみなし、通常の拒否と区別する。HTTP 429も利用制限として扱う。判定用のエラー本文は最大8KiBで、本文や接続元IPを表示しない。APIの待機時間は固定のGitHub APIへ直接照会した応答から取り、配布ファイルの転送先には適用しない。

待機指定は Retry-After（秒数またはHTTP日時）と、残数0の場合の x-ratelimit-reset（Unix秒）の長い方。可能なら応答のDateを基準にし、待機には単調時計を使う。指定が不明な制限では1分から繰り返しごとに倍増し15分を上限とする。異常に長い指定は24時間までとする。通常の403でも有効なRetry-Afterがあれば待機する。manifest・ZIPは別の取得段階としてエラーを表示し、429や待機指定がある応答は1秒・2秒後に自動再送しない。配布URL、manifest、ZIPと展開時の検証は省略しない。

## 差分更新

`latest_data` は公開マニフェストの `delta.base` と `delta.archives` を読む。ZIPの名前、配布URL、サイズ、SHA-256は完全ZIPと同じ検証を通す。`install_data` は保存済み原本のタグ・revision・ヘッダーが基準版と一致するときに差分を選ぶ。各フォルダの完全ZIPのSHA-256が一致する場合は、同じ内容を再利用し、空の差分ZIPの取得も省く。

`Base::reconstruct` は差分ZIPをステージング領域に展開した後、差し替え・削除の対象外のファイルをハードリンクで再利用する。リンクできない場合はコピーし、どちらも最大8並列でSHA-256を照合する。更新・修復時は新しい原本を別フォルダへ書き、共有した原本ファイルを直接書き換えない。合成結果の件数・総バイト数を新版マニフェストと照合し、通常の取り込み処理が新しいDBを生成・公開する。基準版がなければ完全ZIPを使う。基準原本の欠損や差分の不足がある場合はそのフォルダだけ完全ZIPへ切り替える。差分ZIPの通信や検証に失敗した場合は再試行できるエラーにする。修復メニューは完全ZIPによる再取得を維持する。

JP 16.0.0から16.0.3（`integrated-jp-1600030-7-1`）の配布マニフェストでは、10フォルダすべてで完全ZIPのSHA-256が一致し、差分の追加・変更・削除は0件。基準版の原本を保持している場合はZIPを転送せず、16.0.3の版情報でDBを生成する。

## 保存と接続

取り込みの公式schema8/importer13は維持する。原本commit/buildId/manifestの識別が異なるため新snapshotを作成し、成功時だけcurrent.jsonを切り替える。metadataにrelease_tag/release_publishedを追加する。編成・持ち物・設定は従来のuser領域を維持する。名前の出典は実際の説明CSV。従来Git原本のSource::dataset経路も残す。

画像は`source::asset`がDBの採用元SHAと展開済み原本を検証して読む。`stage_media::audio`は同じDBのassets/sndNNN→music/sndNNNを優先し、ない曲だけ旧固定索引へ戻す。CAFの既存PCM→WAV変換を共用する。`music_catalog`も原本の音源索引を合成し、ステージ情報の「未収録」判定を更新する。

`releases::lock`はstd::fs::File::try_lockによるOS排他。取得に成功したときだけ返す`FileLock`が、スコープ終了時に[明示解除](https://doc.rust-lang.org/std/fs/struct.File.html#method.unlock)してからファイルを閉じる。closeだけに頼ると、並行起動した子プロセスなどが複製した記述子の寿命まで排他が残り、次の更新が一時的に拒否され得る。download.lock/update.lock/apply.lockは削除しない。保持中の他プロセスは待機・再試行せず従来どおり拒否し、中間フォルダの削除は排他取得後だけ行う。

2026-12-14: [Intel Macの失敗](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/49130145583/job/151138058983)を受け、Linux・Rust 1.98.1・releaseの`kbcs-data --test import`全8件を反復。修正前は通常並列100回中20回、直列25回中0回失敗。完成DBの再利用と破損再構築の入口で排他に失敗し得ることを確認した。進捗試験は同サイズの破損に対して対象ファイルのSHA不一致も検査する。複製した記述子を残すUnix回帰試験を追加し、修正後は並列200回・直列25回とも失敗なし。元のMac実行で記述子を保持したプロセスは未特定。

新しいデータの採用は、15.7.2の保存済みARM64と15.7.4の全戦闘分岐が一致することの証明ではない。ネイティブ関数の参照版を自動で15.7.4へ変更しない。

## 版固定参照の接続

本能玉枠は採用済みData/equipmentslot.csvを読む。DBに原本bytesがない場合もasset_referenceとsource::assetの検証済み原本へ戻れるため、旧snapshotの再構築を要求しない。viewのorbSlots、編成Storeの保存、戦闘Documentの検査が同じ表を使う。公式DBがある場合の検証と実効値は[編成](formations.md)を参照。

compatibility::calculation_versionはsettings-catalogの全27採用元SHAを公式索引と比較し、一致する場合だけ参照版15.7.2を返す。キャラ/ステージカタログはgameVersionとcalculationVersionを分離する。キャラ詳細・XP・城体力は後者で既存定義の適用可否を判断する。戦闘開始は現在buildId、（指定時の）snapshot.versionとDBを照合し、別途全戦闘入力・効果時計SHAを照合する。

戦闘UIも版番号だけで拒否せず、異なるbuildId/版では既存の画像・imgcut・音設定の全採用元SHA照合を行う。15.7.4では設定27件、戦闘入力4件、全効果時計、UI27件が同一だった。新しいゲームの全ARM64ロジックの一致を示す値ではない。旧編成は記録を一括変更せず、現在DBに対して検査して出撃snapshotへ解決する。編集保存時だけgameVersionを現在DBへ更新する。


0.1.36: app_asset_nameがWindows x64/Mac arm64/Mac x64の配布名を選ぶ。latest_appは当該環境用のZIPを持つkbcs-v版だけを比較する。extractはUnixの実行ビットを保持し、Macの更新用実行ファイルを再起動できるようにする。データZIPと同じストリーム検証・パス拒否を共用し、symlink/setuid等は採用しない。3環境の命名・起動検査はアプリ領域のbuild.mdを参照。

## 2026-10-29: 取り込み時の重複処理

取り込みは原本ZIPの展開とは別に、CSVの正規化、出典の保持、モーション/ステージ/報酬等のSQLite索引構築、整合性検査、完成snapshotの公開を行う。

統合リリースのモーション画像は展開先に存在するため、motions/effectsで画像BLOBを再保存しない。asset_referenceのパス/サイズ/SHAを用い、source::assetが実際の要求時に読み取り・照合する。Database::sourceもDBのdata-dirから同じ本文へ戻れる。legacy Git経路は従来のBLOB保存を継続。PNG descriptorと存在検査は索引だけでも動作する。旧DBのBLOBもそのまま利用でき、schema8/importer13の解釈は変えず、容量削減だけのための強制再取り込みは行わない。

read_assetは同じトランザクションですでに検証・保持した原本を再利用し、再取得・再ハッシュを避ける。新規DB構築中のSQLiteページキャッシュは32MiB。正式なassets/releases配下の管理済みデータでは、manifestから先に完成DBの識別を求め、同一DBがあれば全キャラ説明/能力CSVの再走査を省く。外部の開発用原本は従来通り内容を検証し、変更をキャッシュで隠さない。

motions::resourcesはmanifestと同じbody/soul/animationのパスを、ファイル本文なしで返す。戦闘開始前の画像取得とRust Sessionはこちらを使う。資料閲覧用manifestは全文を維持。Sessionは各モデルのcut/model本文を一度読み、各clipのC++パースへ共用する。戦闘計算やモーション時計は変更しない。

統合ZIP由来のテキスト原本は、最大8並列で準備し、SHAを確認した内容を取り込み中だけ共有する。CSV/JSON/モーション定義に限定した128MiB上限のメモリキャッシュで、名前の読取・正規化・モーションの各工程による再オープン/再ハッシュを避ける。容量に入るものだけを先読みし、画像は対象外。Git作業ツリーの毎回検証、通常のasset要求時のSHA照合、次回取り込みでの再検証は維持する。DBへの書込み・解釈の順序は変えない。

隔離済み15.7.4原本の全件変換で112.549秒、完成DB再利用で0.549秒。DBは480,440,320→226,963,456bytes。unit/form/enemy/stage/asset_reference/talent/talent_levelの件数は旧DBと一致。通常キャラの未使用形態を隠したcatalogは882キャラ/2177形態（精霊を含む）。同一入力の30/60/90Fで旧版とstate/runtime/layout/sceneが一致し、RNGも一致。0tickの通常/即生産では味方数0/1/2、frameとui_frameは0のまま。APIの本文付き/パスのみのmanifestは同じbody/soul等を返し、例ID94の応答は9184→1328bytes。これらは単一環境の参考値で、ZIP取得/展開時間や実画面の検証を含まない。記録は.local/fix-verification.jsonと.local/fix-api-verification.json。

## 2026-10-29: 大容量ZIPの受信期限と通信再試行

Apple Silicon版の初回取得で報告された `timeout: receive body` を調査。固定依存ureq 3.4.2のconfig.rs/timings.rsでは、timeout_recv_bodyは各readの無通信時間ではなく、応答ヘッダー受信から本文全体を読み終えるまでの期限。従来は全体1800秒とは別に本文120秒を設定していたため、継続受信していても2分で中断した。現行Number ZIPは約224.8MiBであり、回線速度によりこの期限へ到達する。Windows/Macの共通Rust処理で、ARM64固有の原因とは確認していない。

agentは接続20秒・応答ヘッダー60秒を設定し、本文だけの短い期限を外す。JSON/manifestは全体30秒、downloadはZIPごと・試行ごとに全体1800秒。無期限待機にはしない。download_with_agentを共用し、タイムアウト・接続切断/途中EOF・一時的な接続失敗・待機指定のないHTTP 408/5xxだけを最大3試行（待機1秒→2秒）で再取得する。通信のreadエラーだけをureq::Errorへ戻し、ローカル書込み/容量/SHA検証失敗を通信障害として繰り返さない。対象名と試行回数を進捗・最終エラーへ含める。本体ZIPも同じ関数を利用する。

受信失敗のpartは破棄し、そのZIPの先頭から再取得する。HTTP Rangeによる中断位置再開は未実装。検証済みキャッシュの再利用と、成功時だけrenameする契約を維持する。install_data全体が失敗した場合のpending削除・既存DB維持も変更しない。最終失敗後は既存のホーム「データ管理」から再試行でき、lockファイルの手動削除は不要。

ローカルHTTP試験で旧本文期限を短縮して再現し、遅延受信の成功、途中切断からの再取得、3回失敗での打切り/part削除を確認した。SHA不一致は再試行せず、既存のサイズ/SHA検証と完成キャッシュ再利用の試験も通過。kbcs-dataのreleaseテスト11件とworkspace/all-targetsのrelease clippy（-D warnings）が通過。Mac実機の通信試験は含まない。

## 2026-10-29: Intel Mac CIの通信試験

Actions run 40862502160のmacos-x64は、コンパイル後のdownload_allows_slow_body_and_retries_interrupted_transferで失敗した。旧本文期限によるRecvBodyエラーは正しく発生していたが、期限前にpartialへ必ず1byte以上返ると仮定した追加assertが失敗。中間受信量はOSのバッファリングや実行タイミングに依存し、空であることはタイムアウトの誤りを意味しない。その量のassertを削除し、RecvBodyそのものの判定を残す。後段の低速取得の全bytes/SHA一致、切断後の1回再取得、3試行での打切り/part削除、破損時は再試行しない検査を維持する。アプリの取得処理・期限・リトライ条件とworkflowは変更しない。


## OS別公開版の選択（2026-10-30）

本体の取得入口はlatest_app → latest_app_for → app_asset。latest_app_forは受け取った公開版一覧をOS/CPUで絞り、sizeが正でdigestが有効な対応ZIPのあるSemVer最大を返す。Windowsだけ新版が公開されてもMacの更新を壊さず、Mac ZIPの追加は次回の更新確認で認識する。ドラフト・別CPU・SHA欠落を除外する回帰試験を追加した。配布物の追加/不変性と公開順は[scriptsの設計](../../../scripts/docs/release.md)に記録。

保存先のstorage::spaceはDarwin statvfsのu32ブロック数をu64へ広げてから、u64のブロックサイズと飽和乗算する。Apple Silicon/Intel両ターゲットで型チェックを確認する。ダウンロードの容量判定の単位とWindowsの取得経路は変更しない。

## 配布世代と中断からの復旧（2026-12-15）

- 管理更新は `update.lock` を得てから `download.lock` を取り、原本の取得・配置・DB の公開を一続きの更新として扱う。現在の DB から読めた版番号を下回る候補、同一タグの異なる revision、古い公開日時（別タグなら同時刻も含む）を取得前に拒否する。明示した手動原本への切替は従来通り。取り込み開始時と公開直前の当該地域の参照が異なるときは切り替えない。他地域は公開直前の値を保つ。既に同じ DB なら `current.json` は書き直さない。
- 配置先がないときだけ、`.pending-<tag>` と `.replaced-<tag>-<数字>` を順に検査する。公開情報とマニフェスト、パスとリンク、全ファイルのサイズ・SHA-256、ZIP ごとの件数・総サイズを照合できたフォルダだけを戻す。不適合なら通常の取得に戻る。修復指定では復旧後も完全 ZIP を使う。通常の再利用確認ではタグ・公開日時・ヘッダー・ZIP 定義・件数も比較し、従来のサイズと存在確認を行う。全件の任意検査は `data-check`。
- 取り込みはロックの 1 行目に PID、2 行目に一意の時刻値を記録する。次回はこの数値と一致する一時 DB・ジャーナル・参照の一時ファイルだけを片付ける。現用 DB と無関係な名前のファイルには触れない。以前の PID だけの記録、記録の破損、削除できないファイルは無理に消さない。
- `Source::open_for_import` は revision とファイル一覧を同じ解析結果から取る。SQLite の参照追加は 1 本の準備済み文を使い回し、差分復元の SHA-256 検査はワーカー単位で読込バッファを再利用する。DB スキーマ、変換器の版、ZIP と再利用ファイルの照合規則は変更しない。

### ローカル測定

Linux / Rust 1.98.0（release）、変更前 `85974358` と変更後を同じパスで交互に起動。統合原本テスト用の 1 キャラ・3 形態に 1 ピクセル PNG の別パスを 32,768 個加えた合成資料で、`kbcs import --assets <管理原本> --data-dir <試験用保存先> --region jp` のプロセス起動から終了までを計測した。最初の往復は除外し、OS のページキャッシュは消していない。

| 経路 | 各版の回数 | 旧中央値 | 新中央値 |
| --- | ---: | ---: | ---: |
| DB なしから取り込み | 7 | 326.723 ms | 208.528 ms |
| 同じ DB を再利用 | 14 | 74.590 ms | 40.153 ms |

SQL 変換結果は DB ファイル単位で一致し、`verify`、`list` と `data-check`（32,835 件、失敗 0）に成功。別プロセスによる共有ロック時の更新拒否と、一時 DB 作成中のプロセス強制終了後に旧 DB が読めること、再実行で新 DB へ移り対象の一時ファイルが残らないことも確認した。

別の合成例では、10 フォルダ・8,204 ファイルのうち 1 件追加、1 件変更、1 件削除し、検証済みキャッシュから 236 バイトの差分 ZIP を使用。`install_data` の実測は各 7 回の中央値 269.840 → 236.330 ms、完成した目録はバイト一致した。ただし各回は約 186～675 ms と散らばりが大きく、差分展開時間の短縮幅は断定できない。いずれも取得元の処理時間、通信時間、実データ全体、Windows / macOS での速度を表すものではない。

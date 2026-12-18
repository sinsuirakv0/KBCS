# GitHub Actions自動解析 v1

## 対象と現在の状態

最初の対象はJP15.7.2 / versionCode 1507021 / arm64-v8a / libnative-lib.so。入力の版・APK/アーカイブ/SO SHA-256は `research/inputs/jp-1507021.json` に固定する。2026-10-20に確認した原本の再生成であり、最新版の版番号を推測しない。上流の取得workflowは起動・変更しない。

Python 3.13、Ghidra 12.1.2、Temurin JDK 21.0.11+10、apktool 2.12.1を使用する。Ghidra/apktoolの公式配布URLとSHA-256は `research/ghidra/runtime.json`。解析・抽出・資料生成はPython/Javaで実行し、AI APIは使わない。関数の由来と構造差は [追跡v2](../matcher/docs/tracking-v2.md) で作成する。

2026-11-06に15.7.2の[GitHub Actions実行](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/42078163411)が正常終了した。対象はarm64-v8aの `libnative-lib.so`、解析IDは `5ed057380ac853a2`。取得・解析・検証・公開は92分06秒。検出25,525件のうち内部25,233件の疑似コードを保存し、失敗0件、外部292件。代替設定で抽出した3件は確度low。[チェックポイントのRelease](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/releases/tag/native-analysis-15.7.2-arm64-v8a-5ed057380ac853a2)

JP15.7.4 / versionCode 1507040の[GitHub Actions実行](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/42211867789)も2026-11-06に正常終了した。解析IDは `6cf79e30b2bdfc73`。取得・解析・検証・公開は73分06秒。検出25,525件、内部疑似コード25,233件、失敗0件、外部292件、確度lowは2件。[チェックポイントのRelease](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/releases/tag/native-analysis-15.7.4-arm64-v8a-6cf79e30b2bdfc73)

15.7.4は上流の版別検証記録に載るPrivate Releaseの `source.tar` を使い、`research/inputs/jp-1507040.json` で原本とライブラリを固定する。base APKにはSOがなく、`config.arm64_v8a` のSplitに対象が入っている。[版情報](https://github.com/sinsuirakv0/KBC-rakv0-assets/blob/main/metadata/jp/current.json)・[版別検証記録](https://github.com/sinsuirakv0/KBC-rakv0-assets/blob/main/metadata/jp/versions/1507040.proof.json)

## 無料運用の境界

- Publicのsinsuirakv0/Kenkou-Battle-Cats-Simulator、main、標準 `ubuntu-24.04` に限定。ジョブのifと実行スクリプトの両方でPublicを確認する。forkやPrivateでの実行は停止する。
- runnerラベルを入力から指定できない。大型runner・自動的な有料環境への切替・AI API・有料ストレージ・Git LFSを使用しない。
- Actionsのupload-artifact、actions/cache、Packages、カスタムイメージを使用しない。途中成果は通常のGitHub Releaseへ保存する。アプリ配布のlatestは切り替えず、`native-analysis-*` のprereleaseにする。
- 条件を満たさない、空きRAM/ディスクが足りない、GitHub制限に達した場合は停止する。課金による継続は行わない。

現行の[公式料金条件](https://docs.github.com/en/billing/concepts/product-billing/github-actions)ではPublicの標準runnerは無料で、大型runnerはPublicでも課金対象。Artifacts/キャッシュ等には別の保存条件があるため本workflowでは利用しない。[通常Releaseの公式条件](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)は1ファイル2GiB未満・1Release最大1000アセットであり、総サイズと帯域の上限はない。
将来のGitHub料金改定や、この解析以外の既存workflow・他repoの課金までをコードから保証する意味ではない。アカウント側でも有料利用停止の予算設定を確認する。既存アプリCIのArtifacts等をこの変更で削除・変更しない。

## Secretと公開内容

Kenkou Battle Cats SimulatorのActions Secret `BATTLECATS_APK_READ_TOKEN` は設定済み。Private `sinsuirakv0/battlecats-apk` のみ、ContentsとMetadataのreadに限定した無期限の専用トークンを使う。取得元workflowの実行権限は不要。トークン自体をチャット・設定ファイル・ログへ書かない。Kenkou Battle Cats Simulatorへの保存は自動提供のGITHUB_TOKENを使う。

旧台帳（schemaVersion 1）は統合APKのアーカイブdigest・APK SHA-256・manifestのpackage/版・SO SHA-256を検証する。新台帳（schemaVersion 2）はアーカイブとbase/ABI Splitをそれぞれハッシュ照合し、baseのpackage/版とABI Splitのpackage/versionCode/split名を確認する。ABI Splitから取り出したSOはELF種別とSHA-256を確認する。署名は上流の検証記録に基づき、各原本のハッシュを照合する。

Publicへ保存する対象は、疑似コード、逆アセンブル、索引、CFG・raw P-code、SQLiteの関数・参照・追跡情報、計測・状態・テキストログ。APK、SO、Ghidraプロジェクト、認証情報は実行機内で扱う。

## 実行入力

workflowは `.github/workflows/native-analysis.yml`。

| 入力 | 既定値 | 意味 |
| --- | --- | --- |
| source_manifest | 空 | assetsの検証済み最新版。旧版を指定する場合は `research/inputs` 内の固定台帳 |
| assets_commit | 空 | assetsの公開通知に含まれるコミットSHA。新しいJPデータセットに置き換わった通知は処理を終える |
| expected_version | 空 | Playの検知通知に含まれる版。到着を1回確認し、未着は `deferred`、到着済みも事前照合のみ。ツールを準備しない |
| checkpoint | 空 | 処理済みの `native-analysis-*` Releaseタグ。指定時は保存済み解析から開始 |
| stage | all | `analyze` は解析、`references` は関数資料の再生成、`backfill` は不足構造の補完、`match` は構造の確認と追跡公開 |
| check_only | false | 台帳と公開状態だけを確認。解析、Release書込、Git公開を行わない |
| revision_label | ci-v1 | 同じ値で再開、変更すると別リビジョンを作成 |
| publish_reference | true | 従来および手動の公開指定。V2の自動再開ではこの入力に関係なくmainへ公開しない |

Playの更新検知でassetsに `native-prepare-jp-<versionName>` タグを送り、`notify-native-analysis.yml` がKenkou Battle Cats Simulatorを起動する。assets mainのdatasetId変化も既存の `workflow_dispatch` にコミットSHAを送る。従来経路は初期設定で変更しない。旧来の早期起動はAPK取得と並行してツールを準備し、対象版を最大15分確認する。既存送信側の設定・資格情報は変えない。

### 通知の取りこぼしから復旧するV2（既定無効）

受信側の新規設定 `KBCS_NATIVE_HANDOFF_V2_MODE` のみがこの候補を有効にする。以前の提案名・送信側の既存設定だけでは起動しない。

|設定|新しい処理|既存処理|
|---|---|---|
|未設定 / `off`|自動到着・日次のjobはrunnerを使用しない|早期の15分待機、正式通知、手動公開を変更しない|
|`verify`|正式通知と日次を読み取り専用で確認|従来の正式稼働は維持し、比較用に並行確認する|
|`checkpoint`|正式通知で一度だけ確認し、未着なら `deferred`。到着通知・日次は既存解析段へ引き継ぐ|旧自動処理から切替。V2は解析checkpointを既存 `native-analysis-*` prereleaseに保存するが、資料公開・比較・構造補完は手動|

正式通知の照合・切替には `KBCS_NATIVE_HANDOFF_V2_ASSETS_ACTOR_ID` を登録する。JP16.1.0の公開Actionsでは [assets検知](https://github.com/sinsuirakv0/KBC-rakv0-assets/actions/runs/49204337515) → [Kenkou Battle Cats Simulator早期受信](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/49204349941)、[assets公開通知](https://github.com/sinsuirakv0/KBC-rakv0-assets/actions/runs/49206153742) → [Kenkou Battle Cats Simulator公開受信](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/49206169876) の両方が数値ID `239111721` の既存発行者。設定前に現行送信資格情報の発行者と一致するか照合する。空欄の `checkpoint` は旧経路から切り替えない。先に `verify` で実通知を読み取り確認する。切替後、旧 `repository_dispatch: native-analysis-request` からV2の解析・公開はできない。

V2は固定受信main・正規assets main・現行JP版・生成manifestのSHA-256・版別APK証跡（署名・archive/base/ARM64 split SHA）を照合する。任意のURLやイベントの公開指図は使わない。通常通知は公開ZIPを待たない。日次（05:17 UTC）は、通知が不達でも同じAPK原本に再接続する。現行版の公開Integrated ZIPも存在すれば、公式Actions発行者、タグ参照・commit・buildId・manifestと在庫digestを独立照合する。ZIPが未着・旧版でも、ネイティブ用の正規APK証跡が揃っていれば復旧できる。現行ZIPの実バイトや証跡が矛盾している場合は停止する。ZIP本体は取得しない。

同じ版・原本SHAの試行は取得後72時間以内で最大2回。成功済みcheckpointや既公開資料は再解析しない。直列キューでActions履歴を照合し、既存履歴の取得不能・上限超過・未確定のときは自動再試行しない。解析前に入力を再照合し、再実行による上限の迂回も禁止する。切替後に通知が届かなかった場合、旧15分待機より再開が遅くなることはあるが、日次または手動で同一原本を取り直せる。通知・日次とも失敗した場合は従来の手動 `workflow_dispatch` の `check_only=true` または到着入力を空にした通常実行へ戻す。

本番の短時間停止は `off` でV2の新規jobを止めて旧経路に戻す。開始済みの実行を止める必要があればActions画面でも停止する。最終公開は固定checkpointを指定する手動操作。候補の反映だけでは切替・通知送信・Release作成は行わない。

参考：[GitHub Actionsのスケジュール](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) · [Actions実行履歴API](https://docs.github.com/en/rest/actions/workflow-runs#list-workflow-runs-for-a-workflow) · [ジョブ履歴API](https://docs.github.com/en/rest/actions/workflow-jobs#list-jobs-for-a-workflow-run)

新規版では保全済みのPrivate Releaseを取得し、アーカイブ、署名検証記録、base/ABI SplitのSHA-256、実APKのmanifestを照合する。検証済みABI Splitから抽出したSOのSHA-256を解析計画に固定する。同じ版でも原本アーカイブが変われば新規入力として扱う。v1の結果しか存在しない場合や、直前2版の構成・リビジョンが変わった場合は、公開済みcheckpointから追跡を実行する。

通知と手動起動は同じ直列キューを使う。[GitHub Actionsの同時実行とキュー](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) · [全版の移行手順](../indexer/docs/native-reference.md#全公開版の移行と復旧)

2026-12-13の確認では、16.0.4の再取得時にassetsの準備タグからKenkou Battle Cats Simulatorが自動起動した。続く修正版の `stage=analyze` では、絞り込んだチェックアウトが4秒、固定ツールの導入が12秒。52件のテストを実行し、任意のGhidraフィクスチャ1件を除いて成功した。実際の公開台帳を確認し、状態は `references_pending` だった。保存済みcheckpointを使える入力で、新規版のデコンパイルはこの確認の対象外。[通知](https://github.com/sinsuirakv0/KBC-rakv0-assets/actions/runs/48992556619) · [準備の再確認](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/48992711187)

同じ入力でも、ツール・スクリプト・JDK・メモリ設定・ラベルが変わると別の解析IDになる。台帳の誤りや未知の版を名前から補完して実行しない。

15.7.4を指定して再解析するときは `source_manifest=research/inputs/jp-1507040.json` を使う。公開済みの15.7.2は別リビジョンで保持する。ローカルで原本の検証とSO抽出だけをする場合は `python -m indexer.apk --manifest research/inputs/jp-1507040.json --apktool <apktool.jar> --java <java>` を使う（`PYTHONPATH=research`）。

初回の追跡対象は15.7.2・15.7.3・15.7.4。15.7.3の取得元は `research/inputs/jp-1507030.json` に固定した。

## 処理と再開

1. Public条件と台帳を確認する。解析する場合だけSecretを利用し、テストとセットアップへ進む。
2. 配布物のハッシュを確認する。Ghidraは一時領域に展開し、起動に必要なJARを確認してから配置する。
3. 計画から16桁の解析IDを作る。同じIDの最新3組までを新しい順に確認する。Releaseのdigest・アーカイブと各ファイルのSHA-256・展開先を照合し、検証が完了した一式を作業領域へ移す。保存済みの組がすべて不正なら停止する。
4. 未完了ならPrivate Releaseから対象APKを取得・検証する。Ghidraの独立プロジェクトで自動解析と全件索引を作り、同じプロジェクトを読み取り専用で開いて構造・raw P-codeのsidecarを保存する。
5. 1000関数以下を1バッチとして逐次デコンパイルする。プロセス中断時も、書き終えた関数があれば同期・保存して残りへ進む。進捗0の場合は時間に余裕があれば1回だけ再起動する。保存時はGitHub側のsize/digestも照合する。
6. 標準→conservative→minimalの有限3設定で未保存分を処理する。過去に同じ設定で処理した失敗関数を自動反復しない。
7. `analyze` は未処理0を確認して最終checkpointを保存し、Releaseタグを後続へ渡す。失敗関数は理由と逆アセンブルを残し、成功件数へ加算しない。
8. `references` は `publish_reference=false` の単独実行で関数資料の生成を試す。公開時は追跡ジョブで資料と比較を同じ作業領域に揃える。
9. `structures` は対象と同じABIの直前2公開版と直後1公開版を含めてsidecarの在庫を確認する。不足している版だけ隔離Ghidraプロジェクトで構造を抽出し、元の解析Releaseへ保存する。ReleaseのSHA-256、SO、解析ID、索引、抽出器を照合する。
10. `match` は検証済みsidecarから連続比較と直接検証を集約する。完成SQLiteを解析Releaseに保存してsizeとSHA-256を照合し、Markdown生成の中断後も再利用する。全リンクの検査後、`active.json` が選ぶ現行区間と版目次を残し、古い閲覧ページの削除を同じコミットに含める。解析Releaseとチェックポイントは再公開に使う。比較元がなければ `no_baseline`、追跡公開後は `complete` を版のmanifestに記録する。

15.7.2・15.7.3・15.7.4から初回移行する場合は、`checkpoint=native-analysis-15.7.4-arm64-v8a-6cf79e30b2bdfc73` と `publish_reference=true` を指定し、`stage=backfill` の後で `stage=match` を実行する。両段階に同じcheckpointを指定する。通常の更新では在庫確認と不足分の補完を同じパイプライン内で行う。資料生成のプレビューだけなら `stage=references` と `publish_reference=false` を使う。再実行では検証済みsidecarと、同じ入力・エンジン・手動判断で完成したSQLiteを再利用する。SQLite完成前に照合が中断した場合は、sidecarから照合をやり直す。

checkpointにはGhidraプロジェクトを含めない。そのため未完了の再開時は元APKからプロジェクトを再解析する。以前と新しい索引を、実行パスや所要時間を除いた構造ハッシュで照合し、一致した場合だけ保存済み疑似コードを再利用する。不一致時は停止し、別ラベルで新規生成する。完了checkpointからの再開では、同じ解析IDの資料生成・反映から再試行できる。Actionsの結果と `ci-status.json` の `complete` で、関数処理と資料公開の状態を区別する。

ジョブ上限は解析235分、資料作成30分、追跡・公開300分、初回を含む構造補完135分。全sidecarが揃う通常更新では、構造の在庫確認・不足補完を資料作成の前に実施し、各ジョブの上限内で完了するようにする。初回移行やジョブ待機の時間は別途発生する。解析プロセスは60分、1関数は900秒。開始から210分を超えると次のバッチを控え、未完了の場合は再開を促す。中断時は最後に検証済みのcheckpointとsidecarを再利用する。[GitHub管理runnerの上限](https://docs.github.com/en/actions/reference/limits)

一時的な通信エラーは取得・公開とも最大3回の試行に抑える。認証エラーや原本ハッシュの不一致では停止する。アップロード応答が失われた場合はRelease側のsize/digestを照合し、完了済みならそのまま進む。片方しか届かなかった場合は別名で再送し、既存アセットを上書きしない。

JVMヒープ1GiB、native RSS上限は `min(8GiB, 実行機RAM−3GiB)`。実行機RAMが6GiB未満なら停止する。Linuxは2秒ごとに自分のJVM直下のdecompileだけを監視し、上限超過または空きRAMが768MiB未満ならその子だけを停止する。RSSはWindowsのPrivate Bytesと異なる指標で、観測間隔に伴う一時的な超過もある。初回実測を基に設定を調整する。

## 成果物と従来資料の保全

実行機内: `research/.local/cache/<版>/<ABI>/<SO SHA>-ci-<解析ID>/`。
Gitで閲覧する資料: `research/reference/<版>/<ABI>/<SO SHA>/`。1関数につきMarkdown 1ファイル。解析IDは `manifest.json` に記録する。
Release: `native-analysis-<版>-<ABI>-<解析ID>`。checkpointアーカイブと全ファイルのSHA-256一覧をバッチ単位で追記する。以前のcheckpointを上書き・削除しない。

同じ版・ABIの公開ツリーには今回のSO SHAの資料一式を置く。同一checkpointから資料を再生成する場合は追跡資料への導線を引き継ぐ。過去の追跡ウィンドウから関数資料へのリンクは公開時のGitコミットに固定する。過去のGitコミット、解析Releaseのcheckpoint、ローカルのGhidraプロジェクトを保全する。

関数ページには、擬似コードに加えて命令バイト付きの逆アセンブリ、分岐、参照先を収録する。構造アーカイブのSHA-256を `manifest.json` の `source_structure_sha256` に記録し、完全な命令範囲を確認できた関数数も残す。比較結果は `research/comparisons/` に置き、関数ページに区間別のリンクを張る。

旧版の関数ページを再生成する場合は、完成済みのReleaseタグを指定して `stage=all` を実行できる。個別に行う場合は同じタグで `backfill` → `references` の順で実行し、`publish_reference=true` で比較まで揃える。従来の構造アセットには命令の表示文字列とバイト列がないため、現行のエクスポータで構造を補完する。擬似コードは完成checkpointから復元する。

資料だけのmain更新でアプリの版が上がらないよう、アプリbuildのpush/pull_requestに `research/reference/**` のpaths-ignoreを追加する。手動のアプリビルドや、解析ツール自体の変更時の従来ビルドは維持する。

## 関数の関係と検証

- `ci.setup`：ハッシュ固定の公式配布物だけを準備する。
- `arrival.plan/confirm`：受信元、公開証跡、同一APKの実行履歴を確認し、解析段に渡す。
- `upstream.probe/source_input/matching_publication`：assetsの同一コミットの検証記録から入力を作り、公開済みのAPK原本を照合して重複解析を省く。
- `ci.load_input/plan`：台帳の境界検証、無料条件、解析ID・メモリ設定の作成。
- `ci.analyze`：取得→索引→バッチ→完成checkpointを調整する。`run.headless`と既存ExportCacheを共用する。
- `ci.allowed/restore/checkpoint`：配布可能なファイルを限定し、パス・サイズ・各ハッシュ・GitHubのdigestを検証する。
- `network.retry/download_asset`：一時的なエラーの判定と、APK・解析配布物の取得の再試行を共用する。
- `ci.decompile_batch`：途中で止まった処理のジャーナルを同期し、再開する関数を選ぶ。
- `ci.index_digest/select_functions`：再解析時の一致確認と、処理済み試行の再実行防止。
- `memory.linux_memory`：Linuxの所有子プロセスだけをRSS/空きRAMで保護する。
- `ci_delivery.restore_completed/publish_materials/publish_comparison`：完成checkpointの版・ABI・解析ID・SOを確認し、資料と比較を独立して公開する。
- `ci_structure.structure_checkpoint`：Ghidra構造エクスポートを解析Releaseの個別アセットに保存する。
- `ci_tracking.publish_tracking`：復元、追跡DBの再利用、Markdown生成、旧資料の移行を管理する。
- `reference.export_cache`：完成済みキャッシュから版・ABI・SO SHA配下へ1関数1ファイルで書き出す。
- `reference.replace_reference`：新しい一式を準備してから対象を切り替え、入口を更新する。

最初のジョブはsetup-javaの版解決で停止した。配布元の正確な `21.0.11+10.0.LTS` 表記へ直し、上記の実ジョブで起動から公開まで確認した。復旧処理はローカルテストで、壊れた保存からの切替、通信失敗後のアセット照合、ジャーナルの部分保存、進捗0での停止を検証する。公開形式の変更は両版の完了チェックポイントからの再生成で検証する。

2026-11-07の接続検証では、公開assetsの15.7.4からPrivate Releaseのdigestを照合し、実APKから既知のARM64 SOを抽出した。公開済み版のスキップと15.7.2の完成checkpointの復元を確認した。比較資料の生成とSQLiteの送信後照合は、両索引のSHA-256に一致する保存済みの照合結果を使い、送信先をローカルで模擬して確認した。構文検査と20件のテストを実行した。

3段階への分離後は、両版の実checkpointと保存済み照合結果を使って、資料公開、照合失敗時の `pending` 維持、照合だけの再実行、SQLite配布と `complete` 更新をローカルで確認した。GitHubへの送信は模擬した。

v2の検査範囲、結果の読み方、独立したARM64 ELFの試験は [追跡v2](../matcher/docs/tracking-v2.md) を参照。

## 命令資料と連続区間リンクの再生成

新しい関数資料の入力契約、16.0.1〜16.0.3の移行タグ、ローカルプレビューとActions各段階の依存関係は[生成手順](../indexer/docs/native-reference.md)を参照。`references` 単独実行でも対象構造の不足を先に補完する。資料形式が古い場合は `references_pending` として完成チェックポイントから再開する。

# 自動採番・OS別公開（2026-10-30）

## 呼出しと責務

[Build Windows and macOS](../../.github/workflows/build.yml)の既定は**ビルドのみ**。手動実行の対象がmainやタグでも、`publish`を明示しなければ採番・タグ作成・公開は行わない。実行名とジョブ概要にモードが出る。旧手順で公開していた外部CLI/APIからは`publish: true`を追加する。版だけの指定は誤解を避けるためエラーにする。

| 用途 | GitHub Actions / CLI |
| --- | --- |
| 検証のみ | `gh workflow run build.yml --ref main`。キャッシュを使わない切り分けは `-f use_cache=false` を追加 |
| 新版を公開 | 公式mainで `gh workflow run build.yml --ref main -f publish=true`。明示版はさらに `-f version=X.Y.Z` |
| 未完成OSの再開 | 元のrunで失敗ジョブのみ再実行。既存タグなら `gh workflow run build.yml --ref kbcs-vX.Y.Z -f publish=true`。version入力は空欄 |
| 専用ブランチを検証 | 公式の `ci/build-<名前>`（末尾にスラッシュなし）へpush。main・タグへのpush、PR、forkのpushではビルドしない |

手動での検証は他ブランチ・forkでも可能。検証同士は同じrefの古いrunだけを中断し、公開runは別グループにして実行中に中断しない。公開時はUI・Python・Linuxの共通release Clippyを読み取り専用で先に通す。採番したコミットでスマホ用WASMを一度ビルドし、Nodeで起動・4つの公開関数を検査する。各OSはコンパイラの導入前にJSとWASMの両方およびビルド時に記録したSHA-256を照合する。スマホ用の共通成果物はやり直しに備え14日保管する。

`build`はmatrixから`build-platform.yml`を呼ぶ。Windows、Apple Silicon、Intelごとにbuild → publishが独立し、他OSの成功・終了を待たない。fail-fast=falseで一つの失敗から他OSを中断しない。各buildはread権限、公開jobだけがwrite権限を使う。呼出し元は再利用workflowへwriteを渡す。

採番はprepare-release.pyのselect_version。X.Y.Zの数値順でkbcs-vタグだけを比較する。入力なしでCargoが最新タグと同じ版ならpatch+1、未公開の予約版なら維持。明示版はCargo以上・既存タグより新しい版だけを許可する。workspace memberのCargo.lockだけを書き換える。READMEとリリース説明はBOMなしUTF-8で保存する。説明の自動生成は存在しない場合のみで、全OS成功という未確認の記述や、まだ存在しない配布物へのリンクを作らない。

prepareは履歴1件の必要ファイルだけを取り込み、`git ls-remote`でremote mainと配布タグ（注釈付きも含む）を調べる。通常は履歴や他のタグを取得せず、botコミットをfast-forwardでpushする。mainが進んだときだけ親1件まで取得し、同じ開始SHAを親に持つKBCS-Release-Sourceトレーラー付きコミットを再利用する。それ以上進んだ場合は古い実行を止める。元イベントのGITHUB_SHAと採番コミットは異なるため、package.pyのgit HEADと公開jobのKBCS_RELEASE_COMMITを一致させる。タグ指定では採番せずCargoとの一致を確認する。

採番時のpushとタグ作成を含め、手動起動した同じrunで配布まで進める。

## ビルド時間と失敗対策

Rust 1.98.1、LLVM-MinGW 20260922、macOS 14.0 deployment targetを維持する。全ターゲットのrelease Clippy → workspaceのreleaseテスト → releaseビルド → 単独起動検査の順に実行する。Clippyで警告を先に検出し、テスト用のリンクを後に回す。C++のcc parallel機能はCargoのjobserverに従い、同じ最適化・浮動小数点・整数フラグのまま翻訳単位を並列にコンパイルする。配布物のthin LTOを省略して速くする変更はしていない。[ccの仕様](https://docs.rs/cc/latest/cc/#parallel)。

ネイティブの依存キャッシュはOS/CPU・Rust・LLVM導入設定・ワークスペース定義・依存のlock・Cargo設定別。配布版だけの変更、ソースSHAやrun_attemptでは作り直さない。成功した新規ビルドで配布ZIPを保存してから、作業中の3クレートを`cargo clean -p`で除いた依存だけを保存する。完全一致ならアップロードしない。過去のテスト実行ファイル・timingsを蓄積せず、異なる依存のキャッシュへ戻らない。取得できない場合は部分的なtargetを使用せず通常ビルドする。キャッシュ・補助的な計測HTMLの転送は任意だが、Clippy・テスト・本体・配布物アップロードの失敗は許容しない。Cargo --timingsのHTMLは7日、インストーラは14日保管する。

### Clippyの修正パッチ

OS別Clippyが失敗した場合に限り、`git status --porcelain` が空であることを確認し、同じtargetとlockfileで `cargo clippy --fix --allow-dirty` を実行する。差分があり厳格なClippyとテストを通過したパッチだけを `clippy-fix-<platform>-<attempt>` に7日間保存する。元の検査結果は失敗のまま残る。Actionsの実行概要に表示される基準SHAの作業ツリーで、展開した `kbcs-clippy.patch` を `git apply --check` で確認してから `git apply` で取り込む。取り込み後は通常の3環境CIで確認する。

### 所要時間の比較

2026-12-14: [#60](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/49101823674)で採番のcheckoutが93秒、直列の公開用checkoutが各272〜285秒、Intelのキャッシュ復元は約2,080 MB。共通検査・各OSとも必要なソースだけを取得し、採番は各Cargo.toml・lock・README・説明・採番スクリプト、公開はCargo.toml・説明・公開スクリプトだけに限定した。元の[比較実行](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/44514066952)でも研究用の資料の除外でIntel Macのcheckoutが112秒から10秒になった。

同じLinux環境（Rust 1.98.1、3並列、x86_64、依存の取得済みキャッシュあり）でClippy・全116テスト・ビルドを1回ずつ測定。空のtargetで74.4秒・163.9秒・58.8秒、作業中の3クレートを除いた依存再利用で22.4秒・144.5秒・50.9秒。Actionsの転送・WASM・Mac/Windowsの梱包は含まず、実CIの短縮幅を示す値ではない。

2026-11-16から11-18の成功6回では、Intel Macのreleaseテスト工程が約3分40秒〜6分40秒。実行ログ上のテスト実行は約10秒で、大半がテストバイナリのコンパイルとリンクだった。[実験前のログ](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/44310737153/job/134824322876)

同じソース・Intel機種で、テスト専用プロファイルが `release` を継承し `lto = "off"` とした場合を比較した。計測にはClippy・全テスト・配布用releaseバイナリのビルドを含む。取得と配布前起動検査は区間外とした。初回は通常449秒、テスト専用763秒。依存だけを再利用した計測では通常239秒、テスト専用314秒だった。テスト専用では依存成果物を配布ビルドと共有できず、計測後のtarget容量も637 MBから約1 GBに増えた。通常CIでは同じreleaseプロファイルを使う。[比較ログ](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/44514066952)

## 部分公開と再実行

publish-release.pyは公式リポジトリの明示的な手動公開・対象refを再検査し、一環境のZIP・JSON・checksumの三点を確認する。版・commit・CPU target・archive名・SHA-256をpackage_filesで照合する。既存タグは注釈付きもcommitまで辿り、異なるソースなら移動させず停止する。確認時の403・通信失敗は「未作成」と見なさず、指定した既存タグがなければ再作成しない。

公開jobは共通のconcurrency groupで短い公開処理だけを直列化する。`queue: max`で三環境の待機jobを保持し、既定の「待機一件を後着jobで置換」による公開取り消しを防ぐ。[GitHub公式のqueue仕様](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)。actionlint 1.7.12はこのキーが未対応のため、そのキーに対する診断だけを除外して検証する。残りの構文・式・再利用workflowの入力は同ツールで確認する。

最初の成功OSがドラフトを作る。JSON・checksumを先にアップロードしてGitHub側のsize/digestも検査し、最後にZIPを置く。三点のsize/digestが一致してから公開開発版へ切り替える。以降のOSは同じタグ/ソースの公開版へ追加する。ZIPが完成している環境の既存三点は上書きしない。同じ成果物の再実行はアップロードを省く。

まだZIPがない環境の途中の付属情報だけは再送可能。中断されたstate=starterの同環境ZIPは削除して再試行する。公開済み版への新ZIPの検査失敗時は、その未検証ZIPだけを除き、先に成功した環境を保持する。ドラフトの失敗は非公開を維持し再実行で回復する。公開後のソース修正は別の版でビルドし、既存タグを付け替えない。

アプリのlatest_app_forは自分のOS/CPUに対応する、正のsizeと有効なSHA-256を持つZIPがある公開版だけを数値版で比較する。Windowsのみ0.1.38が成功すればWindowsへ案内し、Macは0.1.37を選ぶ。後からMacのZIPが追加されると、次の起動時/手動の更新確認で同じ0.1.38を案内する。新しい配布フォーマットの導入はなく、旧アプリも元からOS別ZIPで選択する。

## 原因と検証範囲

0.1.50の[Apple Siliconジョブ](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/44301918627/job/134793954449)では、コンパイルと署名検証の後、非表示のWKWebViewが起動検査の結果を返さず40秒で終了した。配布前の検査ではWKWebViewのバックグラウンド制限を無効にし、各確認項目が完了するたびにCIログへ出す。結果なしのタイムアウトは新規プロファイルで一度だけ再試行する。検査項目が失敗を返した場合や、再試行でも結果がない場合は公開を止める。

[run 41013298009](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/actions/runs/41013298009)はWindows成功・Mac両CPU失敗。Darwin libc 0.2.191のstatvfsはfsblkcnt_tがu32、f_frsizeがu64であり、storage::spaceのsaturating_mulが型不一致だった。ブロック数をu64へ広げてから乗算する。フレーム計算・ゲーム仕様の変更ではない。

最小回帰試験はローカルbare Gitで採番/同じrun再利用/古いmainの拒否、GitHub模擬応答で一環境だけの公開・後続OS追加・同一成果物再実行・別ソース/CPU/不足物拒否・配布済み成果物の不変性・付属情報破損・中断・失敗時の他OS保持を確認する。外部GitHubへ書き込んで試験しない。Rustは部分公開時のOS別選択・Mac ZIP追加・ドラフト/不正SHA除外を確認する。

ローカルWindowsではstorage.rsとappのruntime.rsそのものを隔離crateへ参照し、Apple Silicon/Intelの実ターゲットと同じlibc/mach2を使ってclippyの型チェックを通した。Macアプリ全体のリンク・WKWebView起動はMac runner上のテスト/単独起動検査で確認する。WindowsでMacの実機動作を確認したとは扱わない。

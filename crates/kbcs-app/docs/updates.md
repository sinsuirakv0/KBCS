# データ・本体の更新（2026-10-29）

GUI/preview起動→Service::start_updates→updates::Manager::start_polling。起動時はデータと本体を確認し、以降は15分間隔で本体の配布情報を取得する。定期確認はホストのワーカーで行う。CLIのService::newだけではネットワーク処理を始めない。公式DBが開けない初回はデータの自動取得を始める。既存DBはversion_codeとrelease_tag/release_publishedを比較する。設定の再確認でも同じ状態を使う。

同じIPからの[GitHub匿名APIの上限](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)は原則60回/時。従来の本体定期照会だけで最大約55回/時だったため、約4回/時へ減らした。起動・手動確認は従来どおり統合データと本体を確認する。[リリース一覧の待機](../../kbcs-data/docs/releases.md#リリース一覧の待機)中は定期照会を見送る。手動確認やダウンロード経由でもAPIへの再送を止める。待機状態は同一プロセス内で共有し、他アプリや別プロセス、再起動後には持ち越さない。

手動取込のDBがある場合、原本フォルダが見つからなくても初回の自動取得を開始しない。整合性検査の `managedRelease` で修復手順を案内し、設定の再生成操作は `GET /api/status` の `rebuildSource` を用いる。取得元を確定できない時は標準取得先へ切り替えず、エラーを表示する。

UIはページへ移動したときに最新の更新状態を読み込む。戦闘準備から出撃した時点で通知を閉じ、戦闘が終わって準備へ戻ったときに再確認する。定期確認で新しい本体が見つかっても、開いているページには通知を追加しない。応答済みの版は同じプロセス内で通知を繰り返さない。本体と初回のデータ更新候補が揃った場合は本体を先に案内する。「いいえ」以降は設定のデータ管理から本体を取得できる。

API: GET /api/updates（確認/進捗/導入済み版）、POST /check、/startup、/download {kind:data|repair|app}、/apply。先頭はすべて/api/updates。旧/api/importの標準GitHub URLも統合リリースへ接続し、明示したローカルGit原本の手動取り込みを維持する。GETの「githubRetryAt」はAPI再確認可能時刻（Unix秒）またはnull。確認失敗では「dataError」「appError」と前回の確認結果を別々に保持する。処理はバックグラウンド。DB snapshotを切り替え、snapshot名を含む既存キャッシュキーを利用する。

更新中の `progress` は[工程別の実測値](update-progress.md)であり、全体の進行率ではない。案内ダイアログは[起動画面](../../../ui/docs/startup.md)が閉じてから開く。起動時の確認と並行し、利用者が更新確認を押しただけでは起動ロゴを再生しない。

通常の原本更新で表示する容量（`data.size`）は、更新確認ワーカーの `data_download_estimate` が各ZIPの圧縮後の容量を集計する。差分の基準版が利用できるときは、適用処理と共通の `Base::folder_plan` で変更分のZIP・再利用・完全ZIPを選ぶ。同じ版が取得済みなら容量は0になる。差分展開時に基準ファイルの不一致が判明したフォルダは完全ZIPへ切り替わる。

本体の展開と検証が完了すると、Managerが`app.restartPending`を立てる。`updates.js`が現在のページで「今すぐ再起動して更新しますか？」と尋ねる。起動時の通知が消化済みでも、ダウンロード中のページ遷移や設定からの取得に対応する。「後で」は`POST /api/updates/dismiss-restart`で確認を閉じ、展開済みの本体は設定から適用できる。ブラウザプレビューでは再起動の確認を出さない。

本体はKenkou Battle Cats Simulatorリポジトリの`kbcs-v<SemVer>`だけを比較し、公開済み開発版を含む。`native-v15.7.2`等をアプリ最新版として扱わない。対象はOS/CPUに応じた`KBCS-<version>-windows-x64.zip`・`-macos-arm64.zip`・`-macos-x64.zip`。当該CPU向けZIPのある公開版を比較する。Source ZIPを実行ファイルとして使わない。GitHubのsize/SHA-256と、展開したkbcs.exeのPEヘッダーを確認する。

ダウンロードは`<data-dir>/updates/<tag>/`へ展開し、適用用ファイル一覧と各SHAを保存する。「再起動して更新」はGUI内だけで利用可能。Manager::apply→展開済み新kbcs.exeのapply-update CLI→親PID終了待機→ファイルSHA再検証→旧exe/DLLの退避→置換→元の起動先を再起動、の順。IPCは更新応答後の終了通知のみ。ブラウザpreviewではダウンロードまでとする。

置換失敗時は変更済み全ファイルを戻して元アプリを起動する。書込権限/他プロセスによる実行ファイル占有等はupdates/apply-error.txtへ記録し、次回ホームで表示する。所持品/編成を更新ZIPに含めず、元data-dir/regionを再起動へ引き継ぐ。GitHubへのpushやrelease作成はこの仕組みでは行わない。

最小試験はZIPのパス/量/SHA/OSロック、Gitなし統合取り込みと失敗時の旧DB維持、本体の複数ファイル置換の成功/途中失敗時の全復旧、JSの通知拒否/受諾/ホームからの取得/再起動要求。実行中のユーザー環境へ本体置換を行って試験しない。

apply-updateのCLI名とApplyPlanのsource/target/root/region/parentは、旧アプリが新アプリを起動するための互換契約。今後の本体更新でもこの入口を維持する。


## macOS（0.1.36）

Managerはupdates_macos::prepare/applyを使う。同じ配布アセット命名をCIのpackage.pyと共用する。ZIPのSHA/size・パス・展開量を検証し、Mach-OのCPU種別とcodesign --verify --deep --strictを確認する。抽出時にUnix実行権限を保存し、特殊権限は除去する。検証索引はKBCS.appの外に置き、署名を壊さない。

適用CLIは新しく展開したKBCS.appの実行ファイルから起動する。kill(pid,0)で元プロセスの終了を待ち、SHA再検証→インストール先と同じ親に一時.appを作成→署名再検証→旧版を退避→renameで交換する。交換失敗時は旧版を戻す。成功後に/usr/bin/open -n ... --argsで同じdata-dir/regionを引き継ぎ起動する。元アプリが読み取り専用の場所にある場合は更新を失敗させ、~/Applicationsへ移動する案内を保存する。親のアプリを強制終了しない。実行中本体やユーザーDBを書き換えて試す検証は行わない。

配布Mac版は既定で開発用ad-hoc署名。Developer ID署名/Apple公証とは区別する。build.mdに配布と初回OS確認の関係を記録する。


## OS別の部分公開（2026-10-30）

CIは各OSのbuildとpublishを独立実行する。先に成功した環境のZIPを公開し、後から成功した環境を同じソース/タグへ追加できる。公開処理はJSON/チェックサムのGitHub側検証を先に済ませ、ZIPを最後に置く。対応ZIPのないOSへ他CPUの版を案内しない。

releases::latest_app → latest_app_forは、ドラフト・本体以外のタグ・対象OS/CPUのZIPなし・size=0・不正/欠落SHAを除外してSemVer最大を選ぶ。Windowsのみ新版が成功した場合はWindowsへ新版、Macへ最後に成功した版を返す。Macの追加公開は次の起動/手動checkで検出する。実際のダウンロード時のsize/SHA/CPU/署名検査は従来通りで、更新ファイル形式とapply-update CLIを変えない。旧アプリにもOS/CPU別ZIPの選択は既にあるため、この公開方式を使うための先行更新を必須にしない。

ホームとデータ管理は同じ`downloadUpdate`から取得を始め、`app.restartPending`で再起動を案内する。`refresh`はページ復帰や手動確認で取得が重なっても最新の要求だけを採用し、取得中の監視を続ける。通知の辞退は本体の案内を消化する。取得が失敗した場合は次のページ遷移で同じ版を再案内できる。

## 更新候補と利用中の DB（2026-12-15）

データ配布情報の確認が終わるまで、古い候補を使うデータ更新・修復の開始を断る。実行中のジョブと新たな配布確認も重ねない。初回データ取得は、データの確認終了後に本体の確認と並行できる。定期確認や更新通知の頻度は変えない。

GUI のデータ更新・修復は `import_release_with_progress` で、CLI の標準更新と同じ排他・世代判定を受ける。デスクトップとスマホの戦闘はセッション準備から破棄まで、キャラ作成の導入済み素材は各読込中に `pin_snapshot` を保持する。同時読込は可能だが、更新との競合は待機や自動再試行ではなくエラーにする。キャラ作成画面を開いている間ずっと排他するものではない。読込要求の間に版が変われば、従来の地域・版・build ID・revision 照合で取り違えを拒否する。作成済みの素材・下書きは書き換えない。

# 起動画面・設定・キー操作（2026-10-30）

ホームの設定→pages/settings。左パネルで見た目・データ管理・戦闘・キーボード・システム情報を選び、中央へ各設定、右へ版/処理状況を置く。上部の配色を集約し、既存の配色/倍率/線の濃さの保存形式を維持する。

## 戦闘

「高速モーションエンジンを使う」は初期状態でオン。オフにすると次の戦闘から本家再現版になる。設定画面と戦闘は `battle-settings.js` を共用し、`localStorage` の `kbcs:battle-settings` に戦闘用の設定をまとめる。保存済みの値は同じアプリ環境で再起動後も読み込む。戦闘の設定を追加するときは、このタブと保存オブジェクトに項目を足す。

WindowsのChromeで、JP 16.0.4のプレビューを使い、初期値、Spaceでの切り替え、再読み込み後の保存値、アクセシビリティツリーの名前と説明を確認した。320・1440 CSS pxの濃紺、1920 pxのライト、1024 px・150%のダークで設定表とチェックボックスが横に収まった。左右パネルの開閉がない設定ページで確認した。WebView2、WKWebView、実機の読み上げは未確認。

## ブランドと初回取得

提供された1920×1200の2画像をimages/brand/loading-center.pngとloading-top.pngへ保存した。背景は原画のRGB(11,28,63)。中央の画像を原画の244px（高さの20.333333%）上へ動かし、移動後は上寄せ画像へ切り替える。画面比率で不足する部分は同色のCSS背景。updatesの原本取得・展開・変換メッセージを表示し、成功後に閉じる。失敗時はデータ管理への導線を残す。戦闘開始時の本家暗転と分離する。

正方形の提供画像はapp-icon.png。scripts/prepare-brand.ps1が図柄を再作成せず、ICO・tao用RGBA・ICNSへ書式/サイズ変換する。Windowsはbuild.rsのllvm-rcでexeへ埋込み、Macはpackage.pyがResourcesとInfo.plistへ設定してから署名する。

## キー操作

初期配置は上段D/F/G/H/J、下段C/V/B/N/M、財布X、砲Comma、1段の切替Space、オプションEscape、速度I、スニャイパーO、ニャンピュータP。1段では下段の5キーが表示中の5枠を操作し、Spaceで前半/後半を切り替える。2段のSpaceは操作しない。戦闘中に切替可能な3アイテムだけを項目へ出す。

keyboard.jsの操作一覧/正規化を設定・戦闘・試験で共用する。event.codeをlocalStorageのkbcs:battle-keysへ保存し、重複を保存前に検出する。自動リピート・IME・入力欄・Ctrl/Alt/Meta併用を戦闘操作へ通さない。

PC拡張のcontrol=1000+本家のボタン対象番号をC++へ送り、既存release/SE/待機/経済/制限判定へ流す。JS/Rustで直接出撃を確定せず、5表示tickを省略しない。停止0tickの即生産は既存チートの条件だけ。元のARM照合用control=0..10は変更しない。キーボード自体を本家仕様として扱わない。

2026-11-01: キーのFIFO保存を廃止。battle-screen.jsは押下時に軽量な `/api/battle-session/input` へ0tickを送り、描画RPCのbusyで保留しない。Serviceは既存SessionのMutexで同じC++へ直列化する。通常の5表示tickの押下演出、即生産チート、入力拒否条件を共用し、拒否されたキーを後で再生しない。時計とシーン計算を進めない。根拠と試験範囲は[native監査](../../native/kbcs-core/docs/battle-traits-20261101.md)。

## データ管理と診断

settings.js→Service→kbcs-data::maintenance。公式DB・原本・キャッシュ・user領域を一覧/閲覧する。表示は150件ずつ、本文は256KiBまで。SQLiteは読取専用のスキーマ表示。使用中のDB/原本とuser領域を削除せず、他の削除も確認画面・サーバー側の保存先検証/更新ロック/戦闘中拒否を通す。

検査はworkerでDB構造・素材索引・実ファイルのサイズ/SHAを調べ、欠損パスを返す。DB再生成は保存原本を使い、強い修復は全ZIPを再取得する。成功した新DBだけをcurrentへ切り替える。

システム情報はMonitor/worker/cache、アプリ/ABI/ルール版、DB/原本の版・件数、OS/CPU/メモリ、ブラウザ/GPUを表示・JSON出力する。ホストメモリとJSヒープを区別し、WebView全体やGPU専用メモリを計測済みとはしない。GPU情報は1回取得し、監視ごとにcontextを作らない。

## 2026-10-30: 初回描画の遮蔽

Serviceは全HTMLのhead先頭へ通常scriptのstartup-boot.jsを挿入する。sessionStorageの初回判定だけを同期で読み、本文を隠し、青背景と中央ロゴを描く。moduleの依存取得が終わったらstartup.jsが不透明な画面を設置して遮蔽属性を外す。最初のフレームでホームを描いてからフェードを始めない。ホームの設定はnative-home-links内へ配置し、他の機能と同じボタン部品を使う。

## 2026-11-01: PC操作の追加

カメラの左右/拡大/縮小/初期化を個別キー設定へ追加（既定は矢印/Home）。既存のパン・倍率制限を共用し、戦闘のFや乱数を進めない。チートbit16はにゃんこ砲の充填だけを0にし、発射中の演出を打ち切らない。出撃準備のお小遣い制はマップ別の円単位設定を保存し、既存100分の1円へ変換してC++へ渡す。

Desktop起動だけ、最初の成功時にuser/desktop-shortcut.jsonを保存する。WindowsはWScript.Shellの.lnk、macOSはデスクトップのKBCS.appリンク。設定→システム情報から再作成できる。既存の別項目を削除しない。MacのAppTranslocation下や失敗時は起動・ダウンロードを止めず、次の起動/手動で再試行する。実機Macのショートカットと画面確認は未実施。

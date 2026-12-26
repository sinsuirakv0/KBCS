# KBCS

KBCS（Kenkou Battle Cats Simulator）は、『にゃんこ大戦争』日本版の戦闘シミュレーターです。Windows と macOS に対応しています。

## ダウンロード

**[KBCS 配布版一覧](https://github.com/sinsuirakv0/KBCS/releases)**

各リリースの Assets から、使用する端末に合う ZIP を選んでください。

| 使用する端末 | ZIP |
| --- | --- |
| Windows 64ビット | KBCS-バージョン-windows-x64.zip |
| Mac・Mシリーズ | KBCS-バージョン-macos-arm64.zip |
| Mac・Intel | KBCS-バージョン-macos-x64.zip |

同名の .sha256 で ZIP の SHA-256 を確認できます。新しい配布版は、3機種のビルドと検証を終えてから公開します。まだ端末に合う ZIP がない以前のリリースは、配布版一覧から適切な版を選んでください。

## 主な機能

- 戦闘シミュレーション、編成・戦闘の保存、一時停止、速度変更、コマ送り。
- キャラ・敵キャラ・ステージなどのデータ閲覧、絞り込み、比較。
- モーションビューア、キャラ・ステージの自作ツール。
- 対応するガマトト・神社・オトートのシミュレーション、各種一覧。

開発中の機能があります。ゲーム本編との挙動に差異が残る場合があります。

## インストール手順

### Windows

1. Windows x64 用 ZIP を展開します。
2. kbcs.exe と同梱 DLL を同じフォルダーに置きます。
3. [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/ja-jp/microsoft-edge/webview2/) が未導入なら公式配布ページからインストールします。
4. kbcs.exe を起動します。

### macOS

1. Apple メニューの「このMacについて」でチップの種類を確認し、対応する ZIP を取得します。
2. 展開した KBCS.app をアプリケーション用フォルダーへ移動します。
3. KBCS.app を起動します。開発用署名のアプリについては、必要に応じて配布元を確認したうえで [Apple の案内](https://support.apple.com/ja-jp/102445) を参照してください。

動作環境の目安は Windows 11 x64、または macOS 14 以降、WebGL 2.0 対応の端末です。データ取得・更新にはインターネット接続と十分なストレージの空き容量が必要です。

## 更新について

配布元はこのリポジトリ（KBCS）です。アプリ内の更新機能は設定のデータ管理から利用できます。

旧版から手動で更新するときは、KBCS を終了し、本体と設定・データのバックアップを取ったうえで本体を置き換えてください。既存のデータ保存フォルダーは削除しないでください。

## 開発と権利について

開発・メンテナンス: [健康おじ（@sinsuirakv0）](https://github.com/sinsuirakv0)。コード生成には生成AIを使用しています。

このリポジトリは配布およびビルド・解析ワークフローの運用用です。アプリ本体のソースコードや非公開の解析資料は配布対象に含めません。

KBCS の作者が権利を持つコードやビルドを再配布する場合は、事前に作者の許可を得てください。改変版の再配布も対象です。第三者が権利を持つ画像、音声、データ、ライブラリ等には各権利者の利用条件が適用されます。KBCS は非公式のシミュレーターです。

第三者ライセンス文書: [html2canvas](licenses/html2canvas.LICENSE)、[Noto Fonts](licenses/noto-fonts-NOTICE.txt)、[Roboto](licenses/roboto-fonts-NOTICE.txt)。

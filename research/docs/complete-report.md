# 全関数キャッシュ実測・保存報告

2026-10-20。初回100関数の試験後、ユーザー指定により時間上限を解除して全内部関数を処理した結果です。[初回試験](initial-report.md)の後続資料です。

## 対象と取得根拠

- 確定版情報: `sinsuirakv0/KBC-rakv0-assets` の `jp/version.json`。取得処理は毎回この情報を読み、版を固定しません。
- APK: Private `sinsuirakv0/battlecats-apk`、Release `battlecats-jp-history`、`battlecats-jp-150702.tar.gz`。
- 実際の初期対象: 15.7.2 / versionCode 1507021 / jp.co.ponos.battlecats。
- 統合APK SHA-256: `7ba6f7d45fa60566936f90b46b7cc789c8f806661b4869f0213101a442a97a04`。
- ライブラリ: `libnative-lib.so`、arm64-v8a、AARCH64:LE:64:v8A、11,653,952 bytes。
- SO SHA-256: `6122e24879d58db6b0beceb43e2a6ee62d008a586fc03b7cb7726214bc86f3ea`。

アーカイブのサイズ・SHA-256・tar読取、APK manifest三値、確定済み統合APKハッシュを照合済みです。対象SOは統合APKと元ARM64 Splitの両方に存在し、SHA-256が一致します。統合APKのネイティブライブラリ9個からゲーム本体JNIを含む上記SOを選びました。広告・クラッシュ収集など他8ライブラリは今回の全件デコンパイル対象に含めません。
既存15.7.1 ARM32プロジェクトは参照用GZFを確保し、移動・上書き・最新版への切替をしていません。Ghidra 12.1.2、JDK 21、GhidraMCP 5.15.0-headless（調査時228ツール）を調査し、抽出は専用headlessコピーで行いました。終了時には既存MCPへの接続は停止していましたが、保存資料の検索には影響しません。

## 実測

| 項目 | 結果 |
| --- | --- |
| 全関数 | 25,526（内部25,234・外部292） |
| 疑似コード保存 | 25,232 / 25,234、99.992% |
| 失敗・未処理 | 失敗2、未処理0 |
| 追加設定で復旧 | 3関数、confidence=low |
| 参照・関連文字列 | 788,895参照、文字列を伴う参照17,055 |
| 全件索引抽出 | 11.089秒 |
| 自動解析プロセス | 678.644秒（JVM起動・索引抽出を含む） |
| 成功関数の平均デコンパイル | 0.1552秒、成功した最新試行の平均 |
| 全試行の関数処理時間合計 | 5,549.766秒、失敗・復旧試行を含む |
| ワークフロー経過 | 362.3分、中断・待機・再開を含むため連続実行時間ではない |
| キャッシュ再利用 | 平均0.703ms、100回・同一Python内のSQLite検索＋930文字ファイル読込、OSキャッシュあり、起動時間除外 |
| 疑似コード | 25,232ファイル、60,149,249 bytes |
| SQLite | 132,055,040 bytes |
| 完全版ローカル容量 | 1,602,460,395 bytes、作業プロジェクト・バックアップを含む |
| JVM最大Working Set | 解析 739.4 MiB、デコンパイル 429.7 MiB |
| ネイティブ最大観測Private Bytes | 1649.1 MiB、JVMと別計測 |

JVMヒープ512MiB・1処理・低優先度。ネイティブのメモリ保護は1536MiBで、2秒間隔の観測により一時的な超過があります。JVM値とネイティブ値は異なる指標・時点なので、単純合算したPC全体のピークではありません。初回100件の平均0.0889秒からは予測できなかった長時間関数があり、復旧では505秒・401秒かかった関数もありました。

## 限界と検証

`00818144`（_INIT_151、15,612 bytes）、`009121c4`（28,760 bytes）は標準・追加設定ともメモリ保護によりデコンパイラが終了し、疑似コードを取得できませんでした。`assembly/` に命令一覧、SQLiteとreference-summary.jsonに失敗理由を保存しています。外部292関数は実装が対象SOに含まれません。

不要な構文木の転送を無効化し、標準設定で巨大応答エラーの1関数を復旧しました。conservative設定で推論・分割を抑え、3関数を復旧しました。minimal設定では残り2関数は復旧できませんでした。normalize/paramidは実験しましたがCを返さないActionなので継続処理から除外しました。復旧試行はチェックポイントで保持し、同じ失敗を自動反復しません。

自動解析完了フラグ=true、タイムアウト=false。Ghidraの例外処理解析などには警告があり、意味・型・制御構造の正しさは未検証です。通常結果はunreviewed、追加設定結果はlowとして区別します。元ソースの完全復元を保証する資料ではありません。
SQLite integrity_check=ok、内部未処理0、疑似コード件数とDB一致、全Cファイル非空、プロジェクトZIPのCRCとバックアップSHA-256一致を確認しました。索引取込の原子性と再開処理の最小テスト2件が通過しています。

## 使用方法・ファイル

[全ツール一覧とコマンド](../README.md)、[構成と関数の関係](architecture.md)、[Private GitHubへの保存・復元](github-storage.md)を参照してください。

```powershell
python research/cli/cache.py stats
python research/cli/cache.py find appUpdateDraw
python research/cli/cache.py code 004184bc
python research/cli/cache.py callers 004184bc
python research/cli/cache.py failures
python research/cli/cache.py assembly 00818144
```

完全版のcatalog.tsv・関数別code/・cache.sqlite・外部関数一覧・逆アセンブル・実行記録・backup-project.zipを保存しています。大きな疑似コードをCodexへ一括で返さず、ローカルCLIは既定10件・コード4,000文字で上限を設けます。

## 推奨方式と更新

15.7.2は今回の全件保存を参考資料として再利用します。日常の参照はGhidraを起動せず、SQLite＋関数別ファイルを使います。更新時は版/ABI/SHA別の独立領域に全件索引を作り、必要関数・変更候補を先行してキャッシュする方式がPC負荷と利用枠を抑えます。全件保存が必要な版では今回と同じ逐次・再開可能な処理を使います。
将来はbodyバイトハッシュ、正規化命令ハッシュ、文字列・呼出関係のアンカー、手動確認済み対応表を追加します。旧DBを保持し、アドレス一致だけで新旧を対応付けません。将来の戦闘エンジン等はGhidraをランタイム依存にせず、確認済み知見を独立成果物として利用します。

ユーザー指定でPrivate Kenkou Battle Cats Simulatorにソースと資料を保存し、大容量資料はReleaseにまとめます。APK・SOの単体ファイル、認証情報、一時展開物は除外します。既存のAPK取得元リポジトリとworkflowは変更していません。

[保存済みPrivate Release](https://github.com/sinsuirakv0/Kenkou-Battle-Cats-Simulator/releases/tag/native-v15.7.2)：全25,398ファイル、アーカイブ436,265,209 bytes。全ファイルハッシュ・gzip CRC・GitHub上の3アセットのサイズとSHA-256を照合済みです。

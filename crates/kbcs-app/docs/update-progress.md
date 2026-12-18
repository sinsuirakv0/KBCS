# 更新中の実測値

`GET /api/updates` の `progress` は、[更新処理](updates.md)のうち**現在進めている対象だけ**の実測値。`job` は従来どおり `data` / `repair` / `app`。`message` は既存の文言・通知間隔を保つ。ユーザーが別途行う手動取り込みや整合性検査の `/api/status` には追加しない。

```json
{"phase":"download","completed":16384,"total":65536,"unit":"bytes","name":"Data.zip"}
```

| phase | unit | completed / total | name |
|---|---|---|---|
| download | bytes | その試行で受信・書込み済みのバイト数 / 対象 ZIP の配布サイズ | ZIP名 |
| extract | files | 読み出し・書込み・記録済みのファイル数 / ZIP の中央索引でディレクトリを除いた件数 | フォルダ名、または Kenkou Battle Cats Simulator |
| source | files | 内容確認に成功した原本数 / 今回の先読み対象として選んだ件数 | 省略 |
| unit | units | 全形態の登録を終えたキャラ数 / 今回の取り込み対象キャラ数 | 省略 |

- 数値がある場合は `0 <= completed <= total`、`1 <= total < 2^53` の整数。対象や段階が変われば0から始まる。全体の残り時間・成功・全工程の割合ではない。`data.size` は取得前の見積り、`ZIP 2/9` は順番、`128` などの展開上限は安全制限。いずれも進捗の分母にしない。
- 総量不明、確認・検証、取得済みファイルの再利用、再試行待ち、失敗、工程終了では `null`。以前の `message` が残っていても、そこから数値を作り直さない。短い工程はポーリングの間に終わることがあり、100% の観測は完了条件ではない。完了・失敗は従来どおり `busy` と `error` で確認する。
- `kbcs-data::releases::Reporter` はメッセージと数値をまとめて通知する。`updates::Manager` は同じロックで両者を保存する。メッセージなしなら文言はそのまま、数値なしなら直前の数値を解除する。`Meter` を1試行・1工程だけ保持し、早期終了を含めて解放時に必ず数値を消す。既存の `Fn(String)` 利用者へはメッセージだけを渡す。
- 受信は初回・最終チャンクと従来の約250ms間隔、展開は先頭100件までと100件ごと、原本は先頭・20件ごと、キャラは1体ごとに計測し、末尾も通知する。原本の先読みは最大8並列のまま。確認後の採番と通知だけを直列にする。ZIP のサイズ・SHA 検証、再試行条件、差分から完全版への切替、スナップショット公開手順は[統合リリース](../../kbcs-data/docs/releases.md)と同じ。

## 追試

```sh
cargo test --offline --locked -p kbcs-data -p kbcs-app -- --test-threads=2
cargo clippy --offline --locked -p kbcs-data -p kbcs-app --all-targets -- -D warnings
```

ローカルの HTTP フィクスチャで途中切断、同じ ZIP の再取得、3回失敗と終了時の解除を確認。ディレクトリ入り ZIP では本体の上限と実件数を分離し、`Manager::status` の JSON と既存メッセージを照合する。テスト用統合原本には205ファイルを追加し、工程ごとの単調増加、DB再利用時の未計測、破損時の解除を確認する。これらのテストは実際の配布先や実機のアプリ置換を使わない。

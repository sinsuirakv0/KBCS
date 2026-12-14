# ネイティブ関数のバージョン間追跡

[追跡SQLite](https://github.com/sinsuirakv0/KBCS/releases/download/native-analysis-16.1.0-arm64-v8a-d54b323c1fe3ccbb/native-tracking-7d6720e8c72c824877fc6255.sqlite.gz) · [集計と出典](summary.json)

SQLite SHA-256 `bd1b568b4826045bc316003fda9a588a02809e9ba9b0354dd914bfbe8a5f2e5b`

関係は根拠付きの推定です。変更候補は検査範囲と合わせて読みます。
構造とP-codeの一致だけで実行時の挙動は確定しません。

## 連続版の比較

- [v16.0.3 → v16.0.4](0-1/README.md)
- [v16.0.4 → v16.1.0](1-2/README.md)

## 3版経路の検証

直接経路は検証に用います。一致した経路も共通の解析器に依存します。

~~~json
{
  "conflict": 2,
  "consistent": 19782,
  "gap_candidate": 49,
  "partial": 4029,
  "temporary_change_candidate": 4
}
~~~


[矛盾・再登場・一時変化候補](cycles/README.md)

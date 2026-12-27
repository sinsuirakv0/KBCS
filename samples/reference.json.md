# reference.json

<p><sub>KBCS / DOCUMENT PREVIEW · ID 003 · JSON · SAMPLE</sub></p>

[← 文書一覧](../README.md#kbcs)　·　[フィールド一覧](../README.md#kbcs)

---

## Schema reference

文書を整理する際に使用するメタデータ構造の例です。

```json
{
  "schema_version": "1.0",
  "collection": "workspace",
  "record": {
    "id": 0,
    "title": "Project kickoff",
    "filename": "meeting-notes.md",
    "type": "markdown",
    "keywords": ["kickoff", "decisions", "tasks"],
    "status": "draft"
  }
}
```

## Field definitions / 項目定義

| KEY | DESCRIPTION |
| :--- | :--- |
| id | 文書の識別番号 |
| title | 文書のタイトル |
| filename | 文書の表示名 |
| type | 文書の形式 |
| keywords | 分類用の語 |
| status | 文書の状態 |

---

<p align="right"><a href="../README.md#kbcs">関連文書へ ↗</a></p>
<p><sub>Illustrative document · Synthetic JSON example</sub></p>

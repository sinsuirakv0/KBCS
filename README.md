# KBCS

<p align="center">
  <a href="#kbcs"><img src="readme-assets/kbcs-hero.svg" alt="KBCS — Keyword-Based Content Search。ローカル全文検索UIのプレビュー。" width="100%"></a>
</p>

<p align="center">
  <strong>Keyword-Based Content Search</strong><br>
  探す時間を、読む時間に。
</p>

<p align="center">
  <a href="#kbcs">概要</a>　·　<a href="#kbcs">機能</a>　·　<a href="#kbcs">検索ガイド</a>　·　<a href="#kbcs">索引構造</a>　·　<a href="#kbcs">リファレンス</a>
</p>

<p align="center"><sub>LOCAL-FIRST　/　INDEX-BASED　/　STATIC CONCEPT</sub></p>

---

## 01　Overview / 概要

KBCS は、文書を一つの索引にまとめ、探したい内容に素早くアクセスするローカル全文検索ユーティリティのコンセプトです。キーワードから文書を見つけ、該当する内容をプレビューし、そのまま読み進める。検索と閲覧の間に余計な操作を挟まない設計を目指しています。

<sub>本ページは静的なUIコンセプトです。文書一覧は架空のサンプルで、検索処理・ファイル操作は実行されません。</sub>

## 02　Features / 機能

| 機能 | 設計コンセプト |
| :--- | :--- |
| **[Keyword Search](#kbcs)** | キーワードから関連する文書を抽出。 |
| **[Field Filters](#kbcs)** | 拡張子や文書種別で検索対象を絞り込み。 |
| **[Context Preview](#kbcs)** | タイトル・概要・パスを一覧表示。 |
| **[Index Overview](#kbcs)** | 検索対象と索引の構造を把握。 |
| **[Quick Navigation](#kbcs)** | 検索結果から文書を確認。 |
| **[Offline Design](#kbcs)** | ローカルで完結する設計。 |

## 03　Search Guide / 検索ガイド

### Quick start

1. 任意のクエリを選択。
2. 候補のタイトルと概要を確認。
3. [詳細を表示 ↗](samples/meeting-notes.md)

### Query examples

| クエリ例 | 検索結果（例） |
| :--- | :--- |
| `kickoff` | [meeting-notes.md](samples/meeting-notes.md) |
| `"release plan"` | [project-plan.txt](samples/project-plan.txt.md) |
| `type:csv metrics` | [report.csv](samples/report.csv.md) |
| `schema` | [reference.json](samples/reference.json.md) |
| `agenda` | [workspace-notes.md](samples/workspace-notes.md) |

## 04　Architecture / 索引構造

<p align="center">
  <a href="#kbcs"><img src="readme-assets/kbcs-index.svg" alt="索引の概念図。架空の文書5件から語を抽出し、クエリに応じて候補を選別する。" width="100%"></a>
</p>

検索対象を事前に索引化する設計です。索引は語と文書IDの対応を持ち、クエリに一致する候補を絞り込みます。順位付けでは、一致数や一致位置を評価する方式が考えられます。

| 処理 | 概念上の動作 |
| :--- | :--- |
| ① Normalize | 空白や英字の大小を正規化。 |
| ② Retrieve | 語から文書IDを逆引き。 |
| ③ Rank | 一致度を基に候補を整列。 |
| ④ Preview | 文書の概要・パスを表示。 |

```text
INDEX  /  5 sample documents

kickoff       → [0]
release plan  → [1]
metrics       → [2]
schema        → [3]
agenda        → [4]

QUERY    = "kickoff"
RESULT   = [0]
DOCUMENT = meeting-notes.md
```

<p align="right"><a href="#kbcs">索引の仕様を見る ↗</a></p>

## 05　Comparison / 検索方式の比較

| 比較項目 | フォルダ探索の例 | KBCS |
| :--- | :--- | :--- |
| 探し方 | フォルダを辿る | キーワード |
| 絞り込み | ディレクトリ | 文書種別 |
| 内容の確認 | 文書を開く | 概要を確認 |
| 整理 | パスを参照 | 索引を参照 |

<sub>設計例の比較であり、検索速度・精度の実測ではありません。</sub>

## 06　Reference / 文書一覧

| DOCUMENT | TYPE |
| :--- | :--- |
| [meeting-notes.md](samples/meeting-notes.md) | Markdown |
| [project-plan.txt](samples/project-plan.txt.md) | Text |
| [report.csv](samples/report.csv.md) | CSV |
| [reference.json](samples/reference.json.md) | JSON |
| [workspace-notes.md](samples/workspace-notes.md) | Markdown |

<p align="center">
  <strong>RESULT 01</strong><br>
  <a href="samples/meeting-notes.md">meeting-notes.md ↗</a>
</p>

---

<p align="center">
  <a href="#kbcs">再検索</a>　·　<a href="#kbcs">ドキュメント</a>　·　<a href="#kbcs">トップへ戻る ↑</a>
</p>

<p align="center"><sub>KBCS　/　Keyword-Based Content Search<br>Illustrative UI concept · Sample data</sub></p>

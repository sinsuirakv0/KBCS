# 008ecffc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008ea820`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea820.md) · 移動量 `+0x27dc`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0014.md#compare-4e35f975d14b106b4594359678903727)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ecffc",
  "name": "_ZdlPv",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a5eef81019f5aea6e34d4284a823bbe237b5bf35ff37f8cf12c078b81bb4c8b2",
  "source_text_sha256": "a5eef81019f5aea6e34d4284a823bbe237b5bf35ff37f8cf12c078b81bb4c8b2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ecffc",
        "008ecfff"
      ]
    ],
    "bytes_sha256": "8bceb7787e4893e3a649cee56894f9d22c60374194e8a84ee0291b9c75d09909",
    "instruction_count": 1,
    "instruction_bytes": 4,
    "body_bytes": 4,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008e6ef0](../008e6/008e6ef0.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 156 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _ZdlPv(void *__ptr)

{
  (*(code *)PTR__ZdlPv_00ca0f68)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ecffc"></a> `008ecffc` | `c1 be 0d 14` | b 0x00c5cb00 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`008ecffc`](#insn-008ecffc) 範囲 `[['008ecffc', '008ecfff']]`
  - `UNCONDITIONAL_JUMP` [`008ecffc`](#insn-008ecffc) → [`00c5cb00`](../00c5c/00c5cb00.md)

## 命令位置別の参照

- [`008ecffc`](#insn-008ecffc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ecffc`](#insn-008ecffc)

~~~json
{
  "source": "008ecffc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

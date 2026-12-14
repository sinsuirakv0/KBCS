# 005ceccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005ccaa0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccaa0.md) · 移動量 `+0x222c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0024.md#compare-064485b9987271a68f86e153b15ba5d1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005ceccc",
  "name": "FUN_005ceccc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eb4aec5d8505525a291143a7b59bf84a6bb24ed0e46eef4bd6450ee2b43713d8",
  "source_text_sha256": "eb4aec5d8505525a291143a7b59bf84a6bb24ed0e46eef4bd6450ee2b43713d8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005ceccc",
        "005cecd3"
      ]
    ],
    "bytes_sha256": "233cec9981a956e7a0c22f88d1bbc4557ab36a2b4a0013775751f8d150a88136",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00968510](../00968/00968510.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 175 bytes

~~~c

undefined4 FUN_005ceccc(long param_1)

{
                    /* catch() { ... } // from try @ 005cec5c with catch @ 005cecd0 */
  return *(undefined4 *)(param_1 + 0x334);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005ceccc"></a> `005ceccc` | `00 34 43 b9` | ldr w0,[x0, #0x334] | `FALL_THROUGH`
<a id="insn-005cecd0"></a> `005cecd0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005ceccc`](#insn-005ceccc) 範囲 `[['005ceccc', '005ceccf']]`
  - `FALL_THROUGH` [`005ceccc`](#insn-005ceccc) → [`005cecd0`](#insn-005cecd0)
- ブロック [`005cecd0`](#insn-005cecd0) 範囲 `[['005cecd0', '005cecd3']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


# 006deddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `006dccf8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dccf8.md) · 移動量 `+0x20e4`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/no_difference_in_scope-0004.md#compare-ff5d9ba30374d00473fc2131a402c541)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006deddc",
  "name": "FUN_006deddc",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "269acf3d2d1b3e83a8db5525eb15297cb0a932bdf7116e6c90e6e78c5ae4ad49",
  "source_text_sha256": "269acf3d2d1b3e83a8db5525eb15297cb0a932bdf7116e6c90e6e78c5ae4ad49",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006deddc",
        "006dedfb"
      ]
    ],
    "bytes_sha256": "38c5ca779a9110814aa02b5a5d98d41df3440559a95920b30d9a56fccbe72fad",
    "instruction_count": 8,
    "instruction_bytes": 32,
    "body_bytes": 32,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0063d0fc](../0063d/0063d0fc.md)
- [0063d7fc](../0063d/0063d7fc.md)
- [00651104](../00651/00651104.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 76 bytes

~~~c

int FUN_006deddc(long param_1)

{
  return *(int *)(param_1 + 4) / 100;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006deddc"></a> `006deddc` | `e8 a3 90 52` | mov w8,#0x851f | `FALL_THROUGH`
<a id="insn-006dede0"></a> `006dede0` | `09 04 80 b9` | ldrsw x9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-006dede4"></a> `006dede4` | `68 3d aa 72` | movk w8,#0x51eb, LSL #16 | `FALL_THROUGH`
<a id="insn-006dede8"></a> `006dede8` | `28 7d 28 9b` | smull x8,w9,w8 | `FALL_THROUGH`
<a id="insn-006dedec"></a> `006dedec` | `09 fd 7f d3` | lsr x9,x8,#0x3f | `FALL_THROUGH`
<a id="insn-006dedf0"></a> `006dedf0` | `08 fd 65 93` | asr x8,x8,#0x25 | `FALL_THROUGH`
<a id="insn-006dedf4"></a> `006dedf4` | `00 01 09 0b` | add w0,w8,w9 | `FALL_THROUGH`
<a id="insn-006dedf8"></a> `006dedf8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006deddc`](#insn-006deddc) 範囲 `[['006deddc', '006dedfb']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


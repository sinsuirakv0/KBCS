# 008cfecc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0114.md#review-b1fdd2459d313a5565a303d2ea085499)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008cfecc",
  "name": "FUN_008cfecc",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8e74d268717133bdad3af97ea45777ed54aea63bb8674929d698e8a30762f3e7",
  "source_text_sha256": "8e74d268717133bdad3af97ea45777ed54aea63bb8674929d698e8a30762f3e7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008cfecc",
        "008cfee7"
      ]
    ],
    "bytes_sha256": "7a4c9dcdc5c0d4c45b722140cb62de1c5de778cd6a6e10e3834e0b8d64747d8e",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 288 bytes

~~~c

long FUN_008cfecc(long param_1,long param_2)

{
  param_1 = param_1 + 8;
                    /* try { // try from 008cfedc to 009cfee3 has its CatchHandler @ 008d0d08 */
  if (*(char **)(param_2 + 8) != "ZN20ComboFilteringWindow4loadEvE3$_2") {
    param_1 = 0;
  }
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008cfecc"></a> `008cfecc` | `28 04 40 f9` | ldr x8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-008cfed0"></a> `008cfed0` | `49 d1 ff b0` | adrp x9,0x2f8000 | `FALL_THROUGH`
<a id="insn-008cfed4"></a> `008cfed4` | `29 91 3c 91` | add x9,x9,#0xf24 | `FALL_THROUGH`
<a id="insn-008cfed8"></a> `008cfed8` | `0a 20 00 91` | add x10,x0,#0x8 | `FALL_THROUGH`
<a id="insn-008cfedc"></a> `008cfedc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008cfee0"></a> `008cfee0` | `40 01 9f 9a` | csel x0,x10,xzr,eq | `FALL_THROUGH`
<a id="insn-008cfee4"></a> `008cfee4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008cfecc`](#insn-008cfecc) 範囲 `[['008cfecc', '008cfedb']]`
  - `FALL_THROUGH` [`008cfed8`](#insn-008cfed8) → [`008cfedc`](#insn-008cfedc)
- ブロック [`008cfedc`](#insn-008cfedc) 範囲 `[['008cfedc', '008cfee7']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


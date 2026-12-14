# 009afbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `009aca98`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca98.md) · 移動量 `+0x3144`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0052.md#compare-ab2c9067c668f80b36a65715bb492520)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009afbdc",
  "name": "FUN_009afbdc",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c7b727e796fceef693924530dd05937e195eeac11a5ed0039a51c0f688c5c98e",
  "source_text_sha256": "c7b727e796fceef693924530dd05937e195eeac11a5ed0039a51c0f688c5c98e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009afbdc",
        "009afbeb"
      ]
    ],
    "bytes_sha256": "bbc9495895b5e5268ce8ae454ed2cf610b554c82c42cc36e4aa27a9b8c26fe2c",
    "instruction_count": 4,
    "instruction_bytes": 16,
    "body_bytes": 16,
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

## 疑似コード / UTF-8 204 bytes

~~~c

void FUN_009afbdc(undefined8 param_1,undefined8 *param_2)

{
                    /* try { // try from 009afbdc to 00aafea3 has its CatchHandler @ 009af844 */
  *param_2 = &PTR_FUN_00c8da00;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009afbdc"></a> `009afbdc` | `e8 16 00 d0` | adrp x8,0xc8d000 | `FALL_THROUGH`
<a id="insn-009afbe0"></a> `009afbe0` | `08 01 28 91` | add x8,x8,#0xa00 | `FALL_THROUGH`
<a id="insn-009afbe4"></a> `009afbe4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-009afbe8"></a> `009afbe8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009afbdc`](#insn-009afbdc) 範囲 `[['009afbdc', '009afbeb']]`

## 命令位置別の参照

- [`009afbe4`](#insn-009afbe4) → `00c8da00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009afbe4`](#insn-009afbe4)

~~~json
{
  "source": "009afbe4",
  "target": "00c8da00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8da00",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~

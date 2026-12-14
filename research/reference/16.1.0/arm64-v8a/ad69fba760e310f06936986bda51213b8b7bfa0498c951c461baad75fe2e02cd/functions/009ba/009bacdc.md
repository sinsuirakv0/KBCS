# 009bacdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `009b7b94`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7b94.md) · 移動量 `+0x3148`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0052.md#compare-c49aed0f2615964874730351d523f663)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009bacdc",
  "name": "FUN_009bacdc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e6a435c84e4154c0e5e1e50dfb95fb2e641cbd363d43c691d24fc206d742cfa6",
  "source_text_sha256": "e6a435c84e4154c0e5e1e50dfb95fb2e641cbd363d43c691d24fc206d742cfa6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009bacdc",
        "009bacef"
      ]
    ],
    "bytes_sha256": "9e06b0535be7cf1f8d08710e9545f92b6f1583dafd569e44caed65b487d85d63",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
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

## 疑似コード / UTF-8 186 bytes

~~~c

void FUN_009bacdc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  uVar1 = *(undefined8 *)(param_1 + 8);
  *param_2 = &PTR_FUN_00c8dfe0;
  param_2[1] = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009bacdc"></a> `009bacdc` | `08 04 40 f9` | ldr x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-009bace0"></a> `009bace0` | `89 16 00 f0` | adrp x9,0xc8d000 | `FALL_THROUGH`
<a id="insn-009bace4"></a> `009bace4` | `29 81 3f 91` | add x9,x9,#0xfe0 | `FALL_THROUGH`
<a id="insn-009bace8"></a> `009bace8` | `29 20 00 a9` | stp x9,x8,[x1] | `FALL_THROUGH`
<a id="insn-009bacec"></a> `009bacec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009bacdc`](#insn-009bacdc) 範囲 `[['009bacdc', '009bacef']]`

## 命令位置別の参照

- [`009bace8`](#insn-009bace8) → `00c8dfe0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009bace8`](#insn-009bace8)

~~~json
{
  "source": "009bace8",
  "target": "00c8dfe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8dfe0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~

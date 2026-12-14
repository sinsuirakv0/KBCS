# 00bdbab8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd817c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-f1c6c18e37afcdc9c9607a476efb4d76)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbab8",
  "name": "_ZN8firebase4auth26phone_auth_options_builder11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a451b18b815098e09b59a1102f56e807b00a8a4e2d3813fa81d5ef2dcced8dfe",
  "source_text_sha256": "a451b18b815098e09b59a1102f56e807b00a8a4e2d3813fa81d5ef2dcced8dfe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbab8",
        "00bdbaf3"
      ]
    ],
    "bytes_sha256": "312e6acf57b8a9ac4579cab1afaca7e21f43171c42628f950ff452aa05cf88a6",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fc50](../00c5f/00c5fc50.md)

## 関連文字列（未確認候補）

~~~text
"method < kMethodCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 227 bytes

~~~c

undefined8 _ZN8firebase4auth26phone_auth_options_builder11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (7 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01156d38)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbab8"></a> `00bdbab8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbabc"></a> `00bdbabc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbac0"></a> `00bdbac0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbac4"></a> `00bdbac4` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdbac8"></a> `00bdbac8` | `1f 20 00 71` | cmp w0,#0x8 | `FALL_THROUGH`
<a id="insn-00bdbacc"></a> `00bdbacc` | `8b 00 00 54` | b.lt 0x00bdbadc | `CONDITIONAL_JUMP`
<a id="insn-00bdbad0"></a> `00bdbad0` | `60 b6 ff d0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bdbad4"></a> `00bdbad4` | `00 dc 00 91` | add x0,x0,#0x37 | `FALL_THROUGH`
<a id="insn-00bdbad8"></a> `00bdbad8` | `5e 10 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbadc"></a> `00bdbadc` | `c8 2b 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbae0"></a> `00bdbae0` | `08 e1 34 91` | add x8,x8,#0xd38 | `FALL_THROUGH`
<a id="insn-00bdbae4"></a> `00bdbae4` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdbae8"></a> `00bdbae8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbaec"></a> `00bdbaec` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbaf0"></a> `00bdbaf0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbab8`](#insn-00bdbab8) 範囲 `[['00bdbab8', '00bdbacf']]`
  - `CONDITIONAL_JUMP` [`00bdbacc`](#insn-00bdbacc) → [`00bdbadc`](#insn-00bdbadc)
  - `FALL_THROUGH` [`00bdbacc`](#insn-00bdbacc) → [`00bdbad0`](#insn-00bdbad0)
- ブロック [`00bdbad0`](#insn-00bdbad0) 範囲 `[['00bdbad0', '00bdbadb']]`
  - `FALL_THROUGH` [`00bdbad8`](#insn-00bdbad8) → [`00bdbadc`](#insn-00bdbadc)
- ブロック [`00bdbadc`](#insn-00bdbadc) 範囲 `[['00bdbadc', '00bdbaf3']]`

## 命令位置別の参照

- [`00bdbab8`](#insn-00bdbab8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbabc`](#insn-00bdbabc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbacc`](#insn-00bdbacc) → [`00bdbadc`](#insn-00bdbadc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbad4`](#insn-00bdbad4) → `002a9037`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbad8`](#insn-00bdbad8) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdbae4`](#insn-00bdbae4) → `01156d38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbae8`](#insn-00bdbae8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbab8`](#insn-00bdbab8)

~~~json
{
  "source": "00bdbab8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbabc`](#insn-00bdbabc)

~~~json
{
  "source": "00bdbabc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbacc`](#insn-00bdbacc)

~~~json
{
  "source": "00bdbacc",
  "target": "00bdbadc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbad4`](#insn-00bdbad4)

~~~json
{
  "source": "00bdbad4",
  "target": "002a9037",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a9037",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "6d6574686f64203c206b4d6574686f64436f756e7400",
  "capture_start": "002a9037",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdbad8`](#insn-00bdbad8)

~~~json
{
  "source": "00bdbad8",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbae4`](#insn-00bdbae4)

~~~json
{
  "source": "00bdbae4",
  "target": "01156d38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbae8`](#insn-00bdbae8)

~~~json
{
  "source": "00bdbae8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

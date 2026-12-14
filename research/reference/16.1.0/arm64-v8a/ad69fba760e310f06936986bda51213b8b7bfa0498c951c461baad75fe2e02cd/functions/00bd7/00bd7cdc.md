# 00bd7cdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd43a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-64333bd8a4daf9405d4c67750e58cc4c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7cdc",
  "name": "_ZN8firebase4auth26firebase_network_exception11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dcc8b334aeb041cbb81fd2a684aaade564d0661a214dc8d872addd084a56aa66",
  "source_text_sha256": "dcc8b334aeb041cbb81fd2a684aaade564d0661a214dc8d872addd084a56aa66",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7cdc",
        "00bd7d17"
      ]
    ],
    "bytes_sha256": "60b319e55090f7cb9b077467896270ff16c6af64f87b0a3e8dd4fdffe7fca418",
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

## 疑似コード / UTF-8 254 bytes

~~~c

undefined8 _ZN8firebase4auth26firebase_network_exception11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return *(undefined8 *)(&DAT_01156ba8 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7cdc"></a> `00bd7cdc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd7ce0"></a> `00bd7ce0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7ce4"></a> `00bd7ce4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd7ce8"></a> `00bd7ce8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd7cec"></a> `00bd7cec` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd7cf0"></a> `00bd7cf0` | `8b 00 00 54` | b.lt 0x00bd7d00 | `CONDITIONAL_JUMP`
<a id="insn-00bd7cf4"></a> `00bd7cf4` | `80 b6 ff d0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bd7cf8"></a> `00bd7cf8` | `00 dc 00 91` | add x0,x0,#0x37 | `FALL_THROUGH`
<a id="insn-00bd7cfc"></a> `00bd7cfc` | `d5 1f 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bd7d00"></a> `00bd7d00` | `e8 2b 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7d04"></a> `00bd7d04` | `08 a1 2e 91` | add x8,x8,#0xba8 | `FALL_THROUGH`
<a id="insn-00bd7d08"></a> `00bd7d08` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd7d0c"></a> `00bd7d0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7d10"></a> `00bd7d10` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd7d14"></a> `00bd7d14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7cdc`](#insn-00bd7cdc) 範囲 `[['00bd7cdc', '00bd7cf3']]`
  - `CONDITIONAL_JUMP` [`00bd7cf0`](#insn-00bd7cf0) → [`00bd7d00`](#insn-00bd7d00)
  - `FALL_THROUGH` [`00bd7cf0`](#insn-00bd7cf0) → [`00bd7cf4`](#insn-00bd7cf4)
- ブロック [`00bd7cf4`](#insn-00bd7cf4) 範囲 `[['00bd7cf4', '00bd7cff']]`
  - `FALL_THROUGH` [`00bd7cfc`](#insn-00bd7cfc) → [`00bd7d00`](#insn-00bd7d00)
- ブロック [`00bd7d00`](#insn-00bd7d00) 範囲 `[['00bd7d00', '00bd7d17']]`

## 命令位置別の参照

- [`00bd7cdc`](#insn-00bd7cdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7ce0`](#insn-00bd7ce0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7cf0`](#insn-00bd7cf0) → [`00bd7d00`](#insn-00bd7d00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7cf8`](#insn-00bd7cf8) → `002a9037`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd7cfc`](#insn-00bd7cfc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bd7d08`](#insn-00bd7d08) → `01156ba8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7d0c`](#insn-00bd7d0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7cdc`](#insn-00bd7cdc)

~~~json
{
  "source": "00bd7cdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7ce0`](#insn-00bd7ce0)

~~~json
{
  "source": "00bd7ce0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7cf0`](#insn-00bd7cf0)

~~~json
{
  "source": "00bd7cf0",
  "target": "00bd7d00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7cf8`](#insn-00bd7cf8)

~~~json
{
  "source": "00bd7cf8",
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
- 参照命令 [`00bd7cfc`](#insn-00bd7cfc)

~~~json
{
  "source": "00bd7cfc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd7d08`](#insn-00bd7d08)

~~~json
{
  "source": "00bd7d08",
  "target": "01156ba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7d0c`](#insn-00bd7d0c)

~~~json
{
  "source": "00bd7d0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

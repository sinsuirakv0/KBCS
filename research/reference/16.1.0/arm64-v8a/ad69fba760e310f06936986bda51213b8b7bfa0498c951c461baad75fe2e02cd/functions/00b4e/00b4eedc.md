# 00b4eedc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4b5a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-6887e32e331c76930af819eb2ddda4d6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4eedc",
  "name": "_ZN8firebase4util12double_class11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e6ba97126c57a72b4bb243280283c4deb37d2279847207b22a06b30f3f084058",
  "source_text_sha256": "e6ba97126c57a72b4bb243280283c4deb37d2279847207b22a06b30f3f084058",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4eedc",
        "00b4ef17"
      ]
    ],
    "bytes_sha256": "5f63c60e38e09047b82baab3869e95a5fa954f5a0404bd30d3764d453fea4d5f",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5fee0](../00c5f/00c5fee0.md)

## 呼び出し先

- [00c5fc50](../00c5f/00c5fc50.md)

## 関連文字列（未確認候補）

~~~text
"method < kMethodCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 213 bytes

~~~c

undefined8 _ZN8firebase4util12double_class11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (1 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01155c00)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4eedc"></a> `00b4eedc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4eee0"></a> `00b4eee0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4eee4"></a> `00b4eee4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4eee8"></a> `00b4eee8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00b4eeec"></a> `00b4eeec` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00b4eef0"></a> `00b4eef0` | `8b 00 00 54` | b.lt 0x00b4ef00 | `CONDITIONAL_JUMP`
<a id="insn-00b4eef4"></a> `00b4eef4` | `c0 ba ff f0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00b4eef8"></a> `00b4eef8` | `00 dc 00 91` | add x0,x0,#0x37 | `FALL_THROUGH`
<a id="insn-00b4eefc"></a> `00b4eefc` | `55 43 04 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00b4ef00"></a> `00b4ef00` | `28 30 00 f0` | adrp x8,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ef04"></a> `00b4ef04` | `08 01 30 91` | add x8,x8,#0xc00 | `FALL_THROUGH`
<a id="insn-00b4ef08"></a> `00b4ef08` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b4ef0c"></a> `00b4ef0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ef10"></a> `00b4ef10` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4ef14"></a> `00b4ef14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4eedc`](#insn-00b4eedc) 範囲 `[['00b4eedc', '00b4eef3']]`
  - `CONDITIONAL_JUMP` [`00b4eef0`](#insn-00b4eef0) → [`00b4ef00`](#insn-00b4ef00)
  - `FALL_THROUGH` [`00b4eef0`](#insn-00b4eef0) → [`00b4eef4`](#insn-00b4eef4)
- ブロック [`00b4eef4`](#insn-00b4eef4) 範囲 `[['00b4eef4', '00b4eeff']]`
  - `FALL_THROUGH` [`00b4eefc`](#insn-00b4eefc) → [`00b4ef00`](#insn-00b4ef00)
- ブロック [`00b4ef00`](#insn-00b4ef00) 範囲 `[['00b4ef00', '00b4ef17']]`

## 命令位置別の参照

- [`00b4eedc`](#insn-00b4eedc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eee0`](#insn-00b4eee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eef0`](#insn-00b4eef0) → [`00b4ef00`](#insn-00b4ef00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4eef8`](#insn-00b4eef8) → `002a9037`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4eefc`](#insn-00b4eefc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00b4ef08`](#insn-00b4ef08) → `01155c00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ef0c`](#insn-00b4ef0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4eedc`](#insn-00b4eedc)

~~~json
{
  "source": "00b4eedc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eee0`](#insn-00b4eee0)

~~~json
{
  "source": "00b4eee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eef0`](#insn-00b4eef0)

~~~json
{
  "source": "00b4eef0",
  "target": "00b4ef00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4eef8`](#insn-00b4eef8)

~~~json
{
  "source": "00b4eef8",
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
- 参照命令 [`00b4eefc`](#insn-00b4eefc)

~~~json
{
  "source": "00b4eefc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4ef08`](#insn-00b4ef08)

~~~json
{
  "source": "00b4ef08",
  "target": "01155c00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155c00",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ef0c`](#insn-00b4ef0c)

~~~json
{
  "source": "00b4ef0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

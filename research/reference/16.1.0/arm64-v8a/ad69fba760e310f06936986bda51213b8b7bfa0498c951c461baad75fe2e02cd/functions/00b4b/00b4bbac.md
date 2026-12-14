# 00b4bbac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b48270`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48270.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0063.md#compare-97cd36180e895c5e974e2727de1b9af7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4bbac",
  "name": "_ZN8firebase4util16dex_class_loader11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "abd995c6f78f4a4c2551a86f686bfb9a957fc341ec8edcf146dd868866253f29",
  "source_text_sha256": "abd995c6f78f4a4c2551a86f686bfb9a957fc341ec8edcf146dd868866253f29",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4bbac",
        "00b4bbe7"
      ]
    ],
    "bytes_sha256": "212a07fddc6748c5c860f74d9344173c1d16120892f70e9c36cec2b75c8971be",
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

## 疑似コード / UTF-8 217 bytes

~~~c

undefined8 _ZN8firebase4util16dex_class_loader11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (1 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return (&DAT_01155940)[param_1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4bbac"></a> `00b4bbac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4bbb0"></a> `00b4bbb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bbb4"></a> `00b4bbb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4bbb8"></a> `00b4bbb8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00b4bbbc"></a> `00b4bbbc` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00b4bbc0"></a> `00b4bbc0` | `8b 00 00 54` | b.lt 0x00b4bbd0 | `CONDITIONAL_JUMP`
<a id="insn-00b4bbc4"></a> `00b4bbc4` | `e0 ba ff d0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00b4bbc8"></a> `00b4bbc8` | `00 dc 00 91` | add x0,x0,#0x37 | `FALL_THROUGH`
<a id="insn-00b4bbcc"></a> `00b4bbcc` | `21 50 04 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00b4bbd0"></a> `00b4bbd0` | `48 30 00 d0` | adrp x8,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4bbd4"></a> `00b4bbd4` | `08 01 25 91` | add x8,x8,#0x940 | `FALL_THROUGH`
<a id="insn-00b4bbd8"></a> `00b4bbd8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b4bbdc"></a> `00b4bbdc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4bbe0"></a> `00b4bbe0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4bbe4"></a> `00b4bbe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4bbac`](#insn-00b4bbac) 範囲 `[['00b4bbac', '00b4bbc3']]`
  - `CONDITIONAL_JUMP` [`00b4bbc0`](#insn-00b4bbc0) → [`00b4bbd0`](#insn-00b4bbd0)
  - `FALL_THROUGH` [`00b4bbc0`](#insn-00b4bbc0) → [`00b4bbc4`](#insn-00b4bbc4)
- ブロック [`00b4bbc4`](#insn-00b4bbc4) 範囲 `[['00b4bbc4', '00b4bbcf']]`
  - `FALL_THROUGH` [`00b4bbcc`](#insn-00b4bbcc) → [`00b4bbd0`](#insn-00b4bbd0)
- ブロック [`00b4bbd0`](#insn-00b4bbd0) 範囲 `[['00b4bbd0', '00b4bbe7']]`

## 命令位置別の参照

- [`00b4bbac`](#insn-00b4bbac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bbb0`](#insn-00b4bbb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bbc0`](#insn-00b4bbc0) → [`00b4bbd0`](#insn-00b4bbd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4bbc8`](#insn-00b4bbc8) → `002a9037`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4bbcc`](#insn-00b4bbcc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00b4bbd8`](#insn-00b4bbd8) → `01155940`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4bbdc`](#insn-00b4bbdc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4bbac`](#insn-00b4bbac)

~~~json
{
  "source": "00b4bbac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bbb0`](#insn-00b4bbb0)

~~~json
{
  "source": "00b4bbb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bbc0`](#insn-00b4bbc0)

~~~json
{
  "source": "00b4bbc0",
  "target": "00b4bbd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4bbc8`](#insn-00b4bbc8)

~~~json
{
  "source": "00b4bbc8",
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
- 参照命令 [`00b4bbcc`](#insn-00b4bbcc)

~~~json
{
  "source": "00b4bbcc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4bbd8`](#insn-00b4bbd8)

~~~json
{
  "source": "00b4bbd8",
  "target": "01155940",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155940",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4bbdc`](#insn-00b4bbdc)

~~~json
{
  "source": "00b4bbdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

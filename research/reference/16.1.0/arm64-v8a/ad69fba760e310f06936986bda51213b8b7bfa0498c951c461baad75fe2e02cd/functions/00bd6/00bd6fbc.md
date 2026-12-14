# 00bd6fbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd3680`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-6cc8ac14c002dfbf20ca5434a8cf6349)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6fbc",
  "name": "_ZN8firebase4auth31recent_login_required_exception11GetMethodIdENS1_6MethodE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4ec623854c3c2f24dd3d5bfd59131d09087ff45dc5245234df9c0bfb3f88535c",
  "source_text_sha256": "4ec623854c3c2f24dd3d5bfd59131d09087ff45dc5245234df9c0bfb3f88535c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6fbc",
        "00bd6ff7"
      ]
    ],
    "bytes_sha256": "73fbda7e0b28432721b9cc6b24760287f1b6c7fa8ae8ae78da7c41fb1d278df4",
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

## 疑似コード / UTF-8 259 bytes

~~~c

undefined8
_ZN8firebase4auth31recent_login_required_exception11GetMethodIdENS1_6MethodE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("method < kMethodCount");
  }
  return *(undefined8 *)(&DAT_01156b28 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6fbc"></a> `00bd6fbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd6fc0"></a> `00bd6fc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6fc4"></a> `00bd6fc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd6fc8"></a> `00bd6fc8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd6fcc"></a> `00bd6fcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd6fd0"></a> `00bd6fd0` | `8b 00 00 54` | b.lt 0x00bd6fe0 | `CONDITIONAL_JUMP`
<a id="insn-00bd6fd4"></a> `00bd6fd4` | `80 b6 ff f0` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bd6fd8"></a> `00bd6fd8` | `00 dc 00 91` | add x0,x0,#0x37 | `FALL_THROUGH`
<a id="insn-00bd6fdc"></a> `00bd6fdc` | `1d 23 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6fe0"></a> `00bd6fe0` | `08 2c 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd6fe4"></a> `00bd6fe4` | `08 a1 2c 91` | add x8,x8,#0xb28 | `FALL_THROUGH`
<a id="insn-00bd6fe8"></a> `00bd6fe8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd6fec"></a> `00bd6fec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6ff0"></a> `00bd6ff0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd6ff4"></a> `00bd6ff4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6fbc`](#insn-00bd6fbc) 範囲 `[['00bd6fbc', '00bd6fd3']]`
  - `CONDITIONAL_JUMP` [`00bd6fd0`](#insn-00bd6fd0) → [`00bd6fe0`](#insn-00bd6fe0)
  - `FALL_THROUGH` [`00bd6fd0`](#insn-00bd6fd0) → [`00bd6fd4`](#insn-00bd6fd4)
- ブロック [`00bd6fd4`](#insn-00bd6fd4) 範囲 `[['00bd6fd4', '00bd6fdf']]`
  - `FALL_THROUGH` [`00bd6fdc`](#insn-00bd6fdc) → [`00bd6fe0`](#insn-00bd6fe0)
- ブロック [`00bd6fe0`](#insn-00bd6fe0) 範囲 `[['00bd6fe0', '00bd6ff7']]`

## 命令位置別の参照

- [`00bd6fbc`](#insn-00bd6fbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6fc0`](#insn-00bd6fc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6fd0`](#insn-00bd6fd0) → [`00bd6fe0`](#insn-00bd6fe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6fd8`](#insn-00bd6fd8) → `002a9037`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd6fdc`](#insn-00bd6fdc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bd6fe8`](#insn-00bd6fe8) → `01156b28`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6fec`](#insn-00bd6fec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6fbc`](#insn-00bd6fbc)

~~~json
{
  "source": "00bd6fbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6fc0`](#insn-00bd6fc0)

~~~json
{
  "source": "00bd6fc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6fd0`](#insn-00bd6fd0)

~~~json
{
  "source": "00bd6fd0",
  "target": "00bd6fe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6fd8`](#insn-00bd6fd8)

~~~json
{
  "source": "00bd6fd8",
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
- 参照命令 [`00bd6fdc`](#insn-00bd6fdc)

~~~json
{
  "source": "00bd6fdc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6fe8`](#insn-00bd6fe8)

~~~json
{
  "source": "00bd6fe8",
  "target": "01156b28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6fec`](#insn-00bd6fec)

~~~json
{
  "source": "00bd6fec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

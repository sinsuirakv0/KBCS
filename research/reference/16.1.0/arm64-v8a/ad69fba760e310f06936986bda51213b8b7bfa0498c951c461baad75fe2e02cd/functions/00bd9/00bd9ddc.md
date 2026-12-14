# 00bd9ddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd64a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-3aa415a550a425612e0283561803be72)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd9ddc",
  "name": "_ZN8firebase4auth10credential10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bd0a8d55dfbef896dba6fc422cb21cc5e7df3d97f5debce7a3f6df5e2c1c4be6",
  "source_text_sha256": "bd0a8d55dfbef896dba6fc422cb21cc5e7df3d97f5debce7a3f6df5e2c1c4be6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd9ddc",
        "00bd9e17"
      ]
    ],
    "bytes_sha256": "4d76bf33e3e4219f27e2193f8f8ded1df54d49b0967c5abdc5430b4f18769120",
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
"field < kFieldCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 428 bytes

~~~c

undefined8 _ZN8firebase4auth10credential10GetFieldIdENS1_5FieldE(uint param_1)

{
                    /* try { // try from 00bd9ddc to 00cd9e07 has its CatchHandler @ 00bdada4 */
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
                    /* try { // try from 00bd9e08 to 00cd9ed7 has its CatchHandler @ 00bd4fa0 */
  return *(undefined8 *)(&DAT_01156c10 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd9ddc"></a> `00bd9ddc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd9de0"></a> `00bd9de0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd9de4"></a> `00bd9de4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd9de8"></a> `00bd9de8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bd9dec"></a> `00bd9dec` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bd9df0"></a> `00bd9df0` | `8b 00 00 54` | b.lt 0x00bd9e00 | `CONDITIONAL_JUMP`
<a id="insn-00bd9df4"></a> `00bd9df4` | `80 b6 ff b0` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bd9df8"></a> `00bd9df8` | `00 b8 07 91` | add x0,x0,#0x1ee | `FALL_THROUGH`
<a id="insn-00bd9dfc"></a> `00bd9dfc` | `95 17 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bd9e00"></a> `00bd9e00` | `e8 2b 00 b0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd9e04"></a> `00bd9e04` | `08 41 30 91` | add x8,x8,#0xc10 | `FALL_THROUGH`
<a id="insn-00bd9e08"></a> `00bd9e08` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bd9e0c"></a> `00bd9e0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd9e10"></a> `00bd9e10` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd9e14"></a> `00bd9e14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd9ddc`](#insn-00bd9ddc) 範囲 `[['00bd9ddc', '00bd9df3']]`
  - `CONDITIONAL_JUMP` [`00bd9df0`](#insn-00bd9df0) → [`00bd9e00`](#insn-00bd9e00)
  - `FALL_THROUGH` [`00bd9df0`](#insn-00bd9df0) → [`00bd9df4`](#insn-00bd9df4)
- ブロック [`00bd9df4`](#insn-00bd9df4) 範囲 `[['00bd9df4', '00bd9dff']]`
  - `FALL_THROUGH` [`00bd9dfc`](#insn-00bd9dfc) → [`00bd9e00`](#insn-00bd9e00)
- ブロック [`00bd9e00`](#insn-00bd9e00) 範囲 `[['00bd9e00', '00bd9e07']]`
  - `FALL_THROUGH` [`00bd9e04`](#insn-00bd9e04) → [`00bd9e08`](#insn-00bd9e08)
- ブロック [`00bd9e08`](#insn-00bd9e08) 範囲 `[['00bd9e08', '00bd9e17']]`

## 命令位置別の参照

- [`00bd9ddc`](#insn-00bd9ddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9de0`](#insn-00bd9de0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9df0`](#insn-00bd9df0) → [`00bd9e00`](#insn-00bd9e00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9df8`](#insn-00bd9df8) → `002aa1ee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd9dfc`](#insn-00bd9dfc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bd9e08`](#insn-00bd9e08) → `01156c10`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9e0c`](#insn-00bd9e0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd9ddc`](#insn-00bd9ddc)

~~~json
{
  "source": "00bd9ddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9de0`](#insn-00bd9de0)

~~~json
{
  "source": "00bd9de0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9df0`](#insn-00bd9df0)

~~~json
{
  "source": "00bd9df0",
  "target": "00bd9e00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9df8`](#insn-00bd9df8)

~~~json
{
  "source": "00bd9df8",
  "target": "002aa1ee",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa1ee",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6669656c64203c206b4669656c64436f756e7400",
  "capture_start": "002aa1ee",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bd9dfc`](#insn-00bd9dfc)

~~~json
{
  "source": "00bd9dfc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd9e08`](#insn-00bd9e08)

~~~json
{
  "source": "00bd9e08",
  "target": "01156c10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9e0c`](#insn-00bd9e0c)

~~~json
{
  "source": "00bd9e0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

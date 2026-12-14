# 00bdbeac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-a932940be9efddd74e6c0027579039b0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbeac",
  "name": "_ZN8firebase4auth17phoneauthprovider10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "da657443da708f800d5a53d37481bf9fc85cee0a3de70a09f2756831fa3225e4",
  "source_text_sha256": "da657443da708f800d5a53d37481bf9fc85cee0a3de70a09f2756831fa3225e4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbeac",
        "00bdbee7"
      ]
    ],
    "bytes_sha256": "7403f283ee7dbbe1aca48d32f61bacb74cb010ee091da17366a03d90f134b476",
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

## 疑似コード / UTF-8 338 bytes

~~~c

undefined8 _ZN8firebase4auth17phoneauthprovider10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
                    /* try { // try from 00bdbed4 to 00cdbf87 has its CatchHandler @ 00be3670 */
  return *(undefined8 *)(&DAT_01156da8 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbeac"></a> `00bdbeac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbeb0"></a> `00bdbeb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbeb4"></a> `00bdbeb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbeb8"></a> `00bdbeb8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdbebc"></a> `00bdbebc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbec0"></a> `00bdbec0` | `8b 00 00 54` | b.lt 0x00bdbed0 | `CONDITIONAL_JUMP`
<a id="insn-00bdbec4"></a> `00bdbec4` | `60 b6 ff f0` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdbec8"></a> `00bdbec8` | `00 b8 07 91` | add x0,x0,#0x1ee | `FALL_THROUGH`
<a id="insn-00bdbecc"></a> `00bdbecc` | `61 0f 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbed0"></a> `00bdbed0` | `c8 2b 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbed4"></a> `00bdbed4` | `08 a1 36 91` | add x8,x8,#0xda8 | `FALL_THROUGH`
<a id="insn-00bdbed8"></a> `00bdbed8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdbedc"></a> `00bdbedc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbee0"></a> `00bdbee0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbee4"></a> `00bdbee4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbeac`](#insn-00bdbeac) 範囲 `[['00bdbeac', '00bdbec3']]`
  - `CONDITIONAL_JUMP` [`00bdbec0`](#insn-00bdbec0) → [`00bdbed0`](#insn-00bdbed0)
  - `FALL_THROUGH` [`00bdbec0`](#insn-00bdbec0) → [`00bdbec4`](#insn-00bdbec4)
- ブロック [`00bdbec4`](#insn-00bdbec4) 範囲 `[['00bdbec4', '00bdbecf']]`
  - `FALL_THROUGH` [`00bdbecc`](#insn-00bdbecc) → [`00bdbed0`](#insn-00bdbed0)
- ブロック [`00bdbed0`](#insn-00bdbed0) 範囲 `[['00bdbed0', '00bdbed3']]`
  - `FALL_THROUGH` [`00bdbed0`](#insn-00bdbed0) → [`00bdbed4`](#insn-00bdbed4)
- ブロック [`00bdbed4`](#insn-00bdbed4) 範囲 `[['00bdbed4', '00bdbee7']]`

## 命令位置別の参照

- [`00bdbeac`](#insn-00bdbeac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbeb0`](#insn-00bdbeb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbec0`](#insn-00bdbec0) → [`00bdbed0`](#insn-00bdbed0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbec8`](#insn-00bdbec8) → `002aa1ee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbecc`](#insn-00bdbecc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdbed8`](#insn-00bdbed8) → `01156da8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbedc`](#insn-00bdbedc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbeac`](#insn-00bdbeac)

~~~json
{
  "source": "00bdbeac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbeb0`](#insn-00bdbeb0)

~~~json
{
  "source": "00bdbeb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbec0`](#insn-00bdbec0)

~~~json
{
  "source": "00bdbec0",
  "target": "00bdbed0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbec8`](#insn-00bdbec8)

~~~json
{
  "source": "00bdbec8",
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
- 参照命令 [`00bdbecc`](#insn-00bdbecc)

~~~json
{
  "source": "00bdbecc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbed8`](#insn-00bdbed8)

~~~json
{
  "source": "00bdbed8",
  "target": "01156da8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbedc`](#insn-00bdbedc)

~~~json
{
  "source": "00bdbedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

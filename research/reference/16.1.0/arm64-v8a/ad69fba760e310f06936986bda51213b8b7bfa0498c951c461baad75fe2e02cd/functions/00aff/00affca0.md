# 00affca0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-0e0e027c885dd0d6639845598c94c836)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affca0",
  "name": "FUN_00affca0",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8909983001c9d2d4420ef845888826b3cede64224dc40f6baa262ca5de3bff8c",
  "source_text_sha256": "8909983001c9d2d4420ef845888826b3cede64224dc40f6baa262ca5de3bff8c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affca0",
        "00affce7"
      ]
    ],
    "bytes_sha256": "a6b5093f2c87940b37ffbf2f4687d63968e8191b8c367b0ee5947549a5c9a890",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00710fe8](../00710/00710fe8.md)
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 280 bytes

~~~c

bool FUN_00affca0(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00affcdc to 00bffce3 has its CatchHandler @ 00b00df8 */
  return *(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c28c) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affca0"></a> `00affca0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00affca4"></a> `00affca4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affca8"></a> `00affca8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affcac"></a> `00affcac` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00affcb0"></a> `00affcb0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00affcb4"></a> `00affcb4` | `40 54 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affcb8"></a> `00affcb8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affcbc"></a> `00affcbc` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00affcc0"></a> `00affcc0` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00affcc4"></a> `00affcc4` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00affcc8"></a> `00affcc8` | `89 51 98 52` | mov w9,#0xc28c | `FALL_THROUGH`
<a id="insn-00affccc"></a> `00affccc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affcd0"></a> `00affcd0` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affcd4"></a> `00affcd4` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00affcd8"></a> `00affcd8` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00affcdc"></a> `00affcdc` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affce0"></a> `00affce0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00affce4"></a> `00affce4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affca0`](#insn-00affca0) 範囲 `[['00affca0', '00affcdb']]`
  - `FALL_THROUGH` [`00affcd8`](#insn-00affcd8) → [`00affcdc`](#insn-00affcdc)
- ブロック [`00affcdc`](#insn-00affcdc) 範囲 `[['00affcdc', '00affce7']]`

## 命令位置別の参照

- [`00affca0`](#insn-00affca0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affca4`](#insn-00affca4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affcb4`](#insn-00affcb4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affcdc`](#insn-00affcdc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affce0`](#insn-00affce0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affca0`](#insn-00affca0)

~~~json
{
  "source": "00affca0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affca4`](#insn-00affca4)

~~~json
{
  "source": "00affca4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affcb4`](#insn-00affcb4)

~~~json
{
  "source": "00affcb4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affcdc`](#insn-00affcdc)

~~~json
{
  "source": "00affcdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affce0`](#insn-00affce0)

~~~json
{
  "source": "00affce0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

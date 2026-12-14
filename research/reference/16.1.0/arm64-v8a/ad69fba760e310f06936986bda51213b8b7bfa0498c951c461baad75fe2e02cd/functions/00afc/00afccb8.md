# 00afccb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-ea416468b87eda151d4e8692c3d020bb)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afccb8",
  "name": "FUN_00afccb8",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e51d952323285317d9d409849ad0d0802385feed75d0c9843a1bba9f78d653d8",
  "source_text_sha256": "e51d952323285317d9d409849ad0d0802385feed75d0c9843a1bba9f78d653d8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afccb8",
        "00afcd03"
      ]
    ],
    "bytes_sha256": "b71c0e08d9322ddcdfbfbd7b9c8d4ead171e190f5ed0a4015bbf6a542d49cf26",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 411 bytes

~~~c

void FUN_00afccb8(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c364) = param_3;
                    /* try { // try from 00afccf8 to 00bfccff has its CatchHandler @ 00afd054 */
                    /* try { // try from 00afcd00 to 00bfcd33 has its CatchHandler @ 00afca8c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afccb8"></a> `00afccb8` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afccbc"></a> `00afccbc` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afccc0"></a> `00afccc0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afccc4"></a> `00afccc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afccc8"></a> `00afccc8` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afcccc"></a> `00afcccc` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afccd0"></a> `00afccd0` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afccd4"></a> `00afccd4` | `38 60 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afccd8"></a> `00afccd8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afccdc"></a> `00afccdc` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afcce0"></a> `00afcce0` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcce4"></a> `00afcce4` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afcce8"></a> `00afcce8` | `89 6c 98 52` | mov w9,#0xc364 | `FALL_THROUGH`
<a id="insn-00afccec"></a> `00afccec` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afccf0"></a> `00afccf0` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afccf4"></a> `00afccf4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afccf8"></a> `00afccf8` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afccfc"></a> `00afccfc` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afcd00"></a> `00afcd00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afccb8`](#insn-00afccb8) 範囲 `[['00afccb8', '00afccf7']]`
  - `FALL_THROUGH` [`00afccf4`](#insn-00afccf4) → [`00afccf8`](#insn-00afccf8)
- ブロック [`00afccf8`](#insn-00afccf8) 範囲 `[['00afccf8', '00afccff']]`
  - `FALL_THROUGH` [`00afccfc`](#insn-00afccfc) → [`00afcd00`](#insn-00afcd00)
- ブロック [`00afcd00`](#insn-00afcd00) 範囲 `[['00afcd00', '00afcd03']]`

## 命令位置別の参照

- [`00afccb8`](#insn-00afccb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afccbc`](#insn-00afccbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afccc0`](#insn-00afccc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afccd4`](#insn-00afccd4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afccf4`](#insn-00afccf4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afccf8`](#insn-00afccf8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afccfc`](#insn-00afccfc) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afccb8`](#insn-00afccb8)

~~~json
{
  "source": "00afccb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afccbc`](#insn-00afccbc)

~~~json
{
  "source": "00afccbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afccc0`](#insn-00afccc0)

~~~json
{
  "source": "00afccc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afccd4`](#insn-00afccd4)

~~~json
{
  "source": "00afccd4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afccf4`](#insn-00afccf4)

~~~json
{
  "source": "00afccf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afccf8`](#insn-00afccf8)

~~~json
{
  "source": "00afccf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afccfc`](#insn-00afccfc)

~~~json
{
  "source": "00afccfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

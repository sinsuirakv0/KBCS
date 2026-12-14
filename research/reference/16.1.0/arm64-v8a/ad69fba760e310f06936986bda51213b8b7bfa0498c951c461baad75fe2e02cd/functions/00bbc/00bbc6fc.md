# 00bbc6fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb8dc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-44553b1ab55a414daa761a582be0ce18)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbc6fc",
  "name": "_ZN8firebase9messaging7MessageC2ERKS1_",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "df693cfe6c0c48ba12337ce9c8dda992fd2ccf30c98932b02c82c493d8dfb63e",
  "source_text_sha256": "df693cfe6c0c48ba12337ce9c8dda992fd2ccf30c98932b02c82c493d8dfb63e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbc6fc",
        "00bbc783"
      ]
    ],
    "bytes_sha256": "aa03a4fd4bd7749cc74e41ffe19da5d843ca7319a3b29cf0dfef9cb3540891dd",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62030](../00c62/00c62030.md)

## 呼び出し先

- [00c62050](../00c62/00c62050.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1140 bytes

~~~c

void _ZN8firebase9messaging7MessageC2ERKS1_(undefined8 *param_1)

{
  param_1[10] = 0;
  param_1[9] = param_1 + 10;
  param_1[0xb] = 0;
  param_1[1] = 0;
  *param_1 = 0;
  param_1[3] = 0;
  param_1[2] = 0;
  param_1[5] = 0;
  param_1[4] = 0;
  param_1[7] = 0;
  param_1[6] = 0;
  param_1[8] = 0;
  param_1[0xd] = 0;
  param_1[0xc] = 0;
  param_1[0x1a] = 0;
  param_1[0x19] = 0;
  param_1[0xf] = 0;
  param_1[0xe] = 0;
  param_1[0x11] = 0;
  param_1[0x10] = 0;
  param_1[0x13] = 0;
  param_1[0x12] = 0;
  param_1[0x15] = 0;
  param_1[0x14] = 0;
  param_1[0x17] = 0;
  param_1[0x16] = 0;
  param_1[0x1c] = 0;
  param_1[0x1b] = 0;
  param_1[0x1e] = 0;
  param_1[0x1d] = 0;
  param_1[0x1f] = 0;
                    /* try { // try from 00bbc764 to 00cbc8e3 has its CatchHandler @ 00bbc764
                       catch() { ... } // from try @ 00bbc764 with catch @ 00bbc764
                       catch() { ... } // from try @ 00bbc8f8 with catch @ 00bbc764 */
  param_1[0x24] = 0;
  param_1[0x23] = 0;
  param_1[0x26] = 0;
  param_1[0x25] = 0;
  param_1[0x22] = 0;
  param_1[0x21] = 0;
  _ZN8firebase9messaging7MessageaSERKS1_();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbc6fc"></a> `00bbc6fc` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bbc700"></a> `00bbc700` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc704"></a> `00bbc704` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbc708"></a> `00bbc708` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbc70c"></a> `00bbc70c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbc710"></a> `00bbc710` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bbc714"></a> `00bbc714` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbc718"></a> `00bbc718` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bbc71c"></a> `00bbc71c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bbc720"></a> `00bbc720` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bbc724"></a> `00bbc724` | `1f 0d 05 f8` | str xzr,[x8, #0x50]! | `FALL_THROUGH`
<a id="insn-00bbc728"></a> `00bbc728` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbc72c"></a> `00bbc72c` | `88 8e 04 f8` | str x8,[x20, #0x48]! | `FALL_THROUGH`
<a id="insn-00bbc730"></a> `00bbc730` | `18 20 04 91` | add x24,x0,#0x108 | `FALL_THROUGH`
<a id="insn-00bbc734"></a> `00bbc734` | `1f 2c 00 f9` | str xzr,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00bbc738"></a> `00bbc738` | `00 00 00 ad` | stp q0,q0,[x0] | `FALL_THROUGH`
<a id="insn-00bbc73c"></a> `00bbc73c` | `00 00 01 ad` | stp q0,q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bbc740"></a> `00bbc740` | `1f 20 00 f9` | str xzr,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00bbc744"></a> `00bbc744` | `c0 0e 86 3c` | str q0,[x22, #0x60]! | `FALL_THROUGH`
<a id="insn-00bbc748"></a> `00bbc748` | `e0 8e 8c 3c` | str q0,[x23, #0xc8]! | `FALL_THROUGH`
<a id="insn-00bbc74c"></a> `00bbc74c` | `00 80 03 ad` | stp q0,q0,[x0, #0x70] | `FALL_THROUGH`
<a id="insn-00bbc750"></a> `00bbc750` | `00 80 04 ad` | stp q0,q0,[x0, #0x90] | `FALL_THROUGH`
<a id="insn-00bbc754"></a> `00bbc754` | `00 2c 80 3d` | str q0,[x0, #0xb0] | `FALL_THROUGH`
<a id="insn-00bbc758"></a> `00bbc758` | `00 80 8d 3c` | stur q0,[x0, #0xd8] | `FALL_THROUGH`
<a id="insn-00bbc75c"></a> `00bbc75c` | `00 80 8e 3c` | stur q0,[x0, #0xe8] | `FALL_THROUGH`
<a id="insn-00bbc760"></a> `00bbc760` | `1f 7c 00 f9` | str xzr,[x0, #0xf8] | `FALL_THROUGH`
<a id="insn-00bbc764"></a> `00bbc764` | `00 83 00 ad` | stp q0,q0,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc768"></a> `00bbc768` | `00 03 80 3d` | str q0,[x24] | `FALL_THROUGH`
<a id="insn-00bbc76c"></a> `00bbc76c` | `39 96 02 94` | bl 0x00c62050 | `UNCONDITIONAL_CALL`
<a id="insn-00bbc770"></a> `00bbc770` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbc774"></a> `00bbc774` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbc778"></a> `00bbc778` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc77c"></a> `00bbc77c` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bbc780"></a> `00bbc780` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbc6fc`](#insn-00bbc6fc) 範囲 `[['00bbc6fc', '00bbc763']]`
  - `FALL_THROUGH` [`00bbc760`](#insn-00bbc760) → [`00bbc764`](#insn-00bbc764)
- ブロック [`00bbc764`](#insn-00bbc764) 範囲 `[['00bbc764', '00bbc783']]`

## 命令位置別の参照

- [`00bbc6fc`](#insn-00bbc6fc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc700`](#insn-00bbc700) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc704`](#insn-00bbc704) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc708`](#insn-00bbc708) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc76c`](#insn-00bbc76c) → [`00c62050`](../00c62/00c62050.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62050` · 推定シンボル `None` · 推定型 `None`
- [`00bbc770`](#insn-00bbc770) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc774`](#insn-00bbc774) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc778`](#insn-00bbc778) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbc6fc`](#insn-00bbc6fc)

~~~json
{
  "source": "00bbc6fc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc700`](#insn-00bbc700)

~~~json
{
  "source": "00bbc700",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc704`](#insn-00bbc704)

~~~json
{
  "source": "00bbc704",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc708`](#insn-00bbc708)

~~~json
{
  "source": "00bbc708",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc76c`](#insn-00bbc76c)

~~~json
{
  "source": "00bbc76c",
  "target": "00c62050",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbc770`](#insn-00bbc770)

~~~json
{
  "source": "00bbc770",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc774`](#insn-00bbc774)

~~~json
{
  "source": "00bbc774",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc778`](#insn-00bbc778)

~~~json
{
  "source": "00bbc778",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

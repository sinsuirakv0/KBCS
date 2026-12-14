# 00affaf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-1a206974e84d4c62aefe0e7ab0bea6d9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affaf4",
  "name": "FUN_00affaf4",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "791640326cf2849a2c726d40896bbde7fb14bbbf0692110b0dd9ea32072714ad",
  "source_text_sha256": "791640326cf2849a2c726d40896bbde7fb14bbbf0692110b0dd9ea32072714ad",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affaf4",
        "00affb33"
      ]
    ],
    "bytes_sha256": "9749cf48758cc03568282841888b748551816deb189e4288d4cea1b157a83cc3",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f60d8](../005f6/005f60d8.md)
- [005fdfa4](../005fd/005fdfa4.md)
- [00710fe8](../00710/00710fe8.md)
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

undefined4 FUN_00affaf4(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00affb10 to 00bffb1b has its CatchHandler @ 00b00fc0 */
                    /* try { // try from 00affb1c to 00bffb2f has its CatchHandler @ 00b00fa0 */
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c254);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affaf4"></a> `00affaf4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00affaf8"></a> `00affaf8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affafc"></a> `00affafc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affb00"></a> `00affb00` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00affb04"></a> `00affb04` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00affb08"></a> `00affb08` | `ab 54 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affb0c"></a> `00affb0c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affb10"></a> `00affb10` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00affb14"></a> `00affb14` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00affb18"></a> `00affb18` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00affb1c"></a> `00affb1c` | `89 4a 98 52` | mov w9,#0xc254 | `FALL_THROUGH`
<a id="insn-00affb20"></a> `00affb20` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affb24"></a> `00affb24` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affb28"></a> `00affb28` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affb2c"></a> `00affb2c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00affb30"></a> `00affb30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affaf4`](#insn-00affaf4) 範囲 `[['00affaf4', '00affb0f']]`
  - `FALL_THROUGH` [`00affb0c`](#insn-00affb0c) → [`00affb10`](#insn-00affb10)
- ブロック [`00affb10`](#insn-00affb10) 範囲 `[['00affb10', '00affb1b']]`
  - `FALL_THROUGH` [`00affb18`](#insn-00affb18) → [`00affb1c`](#insn-00affb1c)
- ブロック [`00affb1c`](#insn-00affb1c) 範囲 `[['00affb1c', '00affb33']]`

## 命令位置別の参照

- [`00affaf4`](#insn-00affaf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affaf8`](#insn-00affaf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affb08`](#insn-00affb08) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affb28`](#insn-00affb28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affb2c`](#insn-00affb2c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affaf4`](#insn-00affaf4)

~~~json
{
  "source": "00affaf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affaf8`](#insn-00affaf8)

~~~json
{
  "source": "00affaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affb08`](#insn-00affb08)

~~~json
{
  "source": "00affb08",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affb28`](#insn-00affb28)

~~~json
{
  "source": "00affb28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affb2c`](#insn-00affb2c)

~~~json
{
  "source": "00affb2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afcfd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-1654ee0baa2d82c2389d897a20617f32)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afcfd0",
  "name": "FUN_00afcfd0",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f269816a2d1a6503af3b26d1e2a61a348ea05ce2c18f7d568147ca0ea08e7568",
  "source_text_sha256": "f269816a2d1a6503af3b26d1e2a61a348ea05ce2c18f7d568147ca0ea08e7568",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afcfd0",
        "00afd00f"
      ]
    ],
    "bytes_sha256": "5b3581d1e4d9f82a40d40dea2085dace2393c1a5ae9a2f3656a6a75d4e9ad57f",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00715954](../00715/00715954.md)
- [00716830](../00716/00716830.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 482 bytes

~~~c

undefined4 FUN_00afcfd0(int param_1,int param_2)

{
  long lVar1;
  
                    /* try { // try from 00afcfd4 to 00bfcfdb has its CatchHandler @ 00afd01c */
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afcff0 to 00bfcff7 has its CatchHandler @ 00afd054 */
                    /* try { // try from 00afd00c to 00bfd017 has its CatchHandler @ 00afd03c */
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c348);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afcfd0"></a> `00afcfd0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afcfd4"></a> `00afcfd4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcfd8"></a> `00afcfd8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afcfdc"></a> `00afcfdc` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afcfe0"></a> `00afcfe0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afcfe4"></a> `00afcfe4` | `74 5f f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afcfe8"></a> `00afcfe8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afcfec"></a> `00afcfec` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afcff0"></a> `00afcff0` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcff4"></a> `00afcff4` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afcff8"></a> `00afcff8` | `09 69 98 52` | mov w9,#0xc348 | `FALL_THROUGH`
<a id="insn-00afcffc"></a> `00afcffc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afd000"></a> `00afd000` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afd004"></a> `00afd004` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afd008"></a> `00afd008` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afd00c"></a> `00afd00c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afcfd0`](#insn-00afcfd0) 範囲 `[['00afcfd0', '00afcfd3']]`
  - `FALL_THROUGH` [`00afcfd0`](#insn-00afcfd0) → [`00afcfd4`](#insn-00afcfd4)
- ブロック [`00afcfd4`](#insn-00afcfd4) 範囲 `[['00afcfd4', '00afcfef']]`
  - `FALL_THROUGH` [`00afcfec`](#insn-00afcfec) → [`00afcff0`](#insn-00afcff0)
- ブロック [`00afcff0`](#insn-00afcff0) 範囲 `[['00afcff0', '00afd00b']]`
  - `FALL_THROUGH` [`00afd008`](#insn-00afd008) → [`00afd00c`](#insn-00afd00c)
- ブロック [`00afd00c`](#insn-00afd00c) 範囲 `[['00afd00c', '00afd00f']]`

## 命令位置別の参照

- [`00afcfd0`](#insn-00afcfd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcfd4`](#insn-00afcfd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcfe4`](#insn-00afcfe4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afd004`](#insn-00afd004) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd008`](#insn-00afd008) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afcfd0`](#insn-00afcfd0)

~~~json
{
  "source": "00afcfd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcfd4`](#insn-00afcfd4)

~~~json
{
  "source": "00afcfd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcfe4`](#insn-00afcfe4)

~~~json
{
  "source": "00afcfe4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afd004`](#insn-00afd004)

~~~json
{
  "source": "00afd004",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd008`](#insn-00afd008)

~~~json
{
  "source": "00afd008",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

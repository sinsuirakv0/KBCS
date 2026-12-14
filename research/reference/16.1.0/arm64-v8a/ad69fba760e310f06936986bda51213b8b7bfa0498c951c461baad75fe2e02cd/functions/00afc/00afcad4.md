# 00afcad4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-9f442740b825c523bfad431313bb1bd5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afcad4",
  "name": "FUN_00afcad4",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9348df9ed07ad46c621b0fb240cecd4c3ae74e8e8070a2720ebc2d99f7d88839",
  "source_text_sha256": "9348df9ed07ad46c621b0fb240cecd4c3ae74e8e8070a2720ebc2d99f7d88839",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afcad4",
        "00afcb13"
      ]
    ],
    "bytes_sha256": "6307e5e2056af30f4ff95f9dcb51f3abdefc36107b5a86d7456b200e4a24d342",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00717554](../00717/00717554.md)
- [00717ac8](../00717/00717ac8.md)
- [00719344](../00719/00719344.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

undefined4 FUN_00afcad4(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afcaf0 to 00bfcaf3 has its CatchHandler @ 00afd084 */
                    /* try { // try from 00afcaf4 to 00bfcb5f has its CatchHandler @ 00afca8c */
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c2b0);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afcad4"></a> `00afcad4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afcad8"></a> `00afcad8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcadc"></a> `00afcadc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afcae0"></a> `00afcae0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afcae4"></a> `00afcae4` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afcae8"></a> `00afcae8` | `b3 60 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afcaec"></a> `00afcaec` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afcaf0"></a> `00afcaf0` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afcaf4"></a> `00afcaf4` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcaf8"></a> `00afcaf8` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afcafc"></a> `00afcafc` | `09 56 98 52` | mov w9,#0xc2b0 | `FALL_THROUGH`
<a id="insn-00afcb00"></a> `00afcb00` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afcb04"></a> `00afcb04` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcb08"></a> `00afcb08` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcb0c"></a> `00afcb0c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afcb10"></a> `00afcb10` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afcad4`](#insn-00afcad4) 範囲 `[['00afcad4', '00afcaef']]`
  - `FALL_THROUGH` [`00afcaec`](#insn-00afcaec) → [`00afcaf0`](#insn-00afcaf0)
- ブロック [`00afcaf0`](#insn-00afcaf0) 範囲 `[['00afcaf0', '00afcaf3']]`
  - `FALL_THROUGH` [`00afcaf0`](#insn-00afcaf0) → [`00afcaf4`](#insn-00afcaf4)
- ブロック [`00afcaf4`](#insn-00afcaf4) 範囲 `[['00afcaf4', '00afcb13']]`

## 命令位置別の参照

- [`00afcad4`](#insn-00afcad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcad8`](#insn-00afcad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcae8`](#insn-00afcae8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afcb08`](#insn-00afcb08) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcb0c`](#insn-00afcb0c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afcad4`](#insn-00afcad4)

~~~json
{
  "source": "00afcad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcad8`](#insn-00afcad8)

~~~json
{
  "source": "00afcad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcae8`](#insn-00afcae8)

~~~json
{
  "source": "00afcae8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afcb08`](#insn-00afcb08)

~~~json
{
  "source": "00afcb08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcb0c`](#insn-00afcb0c)

~~~json
{
  "source": "00afcb0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

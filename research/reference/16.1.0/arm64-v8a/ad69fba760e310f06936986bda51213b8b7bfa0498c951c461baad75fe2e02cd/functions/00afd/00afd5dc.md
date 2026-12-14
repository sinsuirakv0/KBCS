# 00afd5dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-b756e3ac1d6bdbbb21b2521e2fda2e94)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afd5dc",
  "name": "FUN_00afd5dc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6131672ef0560eac375886b56fe4e0c4408af5211755969cf6ca68161d18049a",
  "source_text_sha256": "6131672ef0560eac375886b56fe4e0c4408af5211755969cf6ca68161d18049a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afd5dc",
        "00afd627"
      ]
    ],
    "bytes_sha256": "e1cfabfff0691fec0d5b7e1194a4a1819d247aaadc6b08c4ce1602b9db98c7ca",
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

## 疑似コード / UTF-8 689 bytes

~~~c

void FUN_00afd5dc(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
                    /* try { // try from 00afd5dc to 00bfd5e3 has its CatchHandler @ 00afd690 */
                    /* try { // try from 00afd5f8 to 00bfd5ff has its CatchHandler @ 00afd670 */
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afd614 to 00bfd61f has its CatchHandler @ 00afd658 */
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c0d4) = param_3;
                    /* catch() { ... } // from try @ 00afd2a8 with catch @ 00afd620
                       try { // try from 00afd620 to 00bfd737 has its CatchHandler @ 00afd11c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afd5dc"></a> `00afd5dc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afd5e0"></a> `00afd5e0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afd5e4"></a> `00afd5e4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afd5e8"></a> `00afd5e8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afd5ec"></a> `00afd5ec` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afd5f0"></a> `00afd5f0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afd5f4"></a> `00afd5f4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afd5f8"></a> `00afd5f8` | `ef 5d f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afd5fc"></a> `00afd5fc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afd600"></a> `00afd600` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afd604"></a> `00afd604` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afd608"></a> `00afd608` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afd60c"></a> `00afd60c` | `89 1a 98 52` | mov w9,#0xc0d4 | `FALL_THROUGH`
<a id="insn-00afd610"></a> `00afd610` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afd614"></a> `00afd614` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afd618"></a> `00afd618` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afd61c"></a> `00afd61c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afd620"></a> `00afd620` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afd624"></a> `00afd624` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afd5dc`](#insn-00afd5dc) 範囲 `[['00afd5dc', '00afd5f7']]`
  - `FALL_THROUGH` [`00afd5f4`](#insn-00afd5f4) → [`00afd5f8`](#insn-00afd5f8)
- ブロック [`00afd5f8`](#insn-00afd5f8) 範囲 `[['00afd5f8', '00afd613']]`
  - `FALL_THROUGH` [`00afd610`](#insn-00afd610) → [`00afd614`](#insn-00afd614)
- ブロック [`00afd614`](#insn-00afd614) 範囲 `[['00afd614', '00afd61f']]`
  - `FALL_THROUGH` [`00afd61c`](#insn-00afd61c) → [`00afd620`](#insn-00afd620)
- ブロック [`00afd620`](#insn-00afd620) 範囲 `[['00afd620', '00afd627']]`

## 命令位置別の参照

- [`00afd5dc`](#insn-00afd5dc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd5e0`](#insn-00afd5e0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd5e4`](#insn-00afd5e4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd5f8`](#insn-00afd5f8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afd618`](#insn-00afd618) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd61c`](#insn-00afd61c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afd620`](#insn-00afd620) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afd5dc`](#insn-00afd5dc)

~~~json
{
  "source": "00afd5dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd5e0`](#insn-00afd5e0)

~~~json
{
  "source": "00afd5e0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd5e4`](#insn-00afd5e4)

~~~json
{
  "source": "00afd5e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd5f8`](#insn-00afd5f8)

~~~json
{
  "source": "00afd5f8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afd618`](#insn-00afd618)

~~~json
{
  "source": "00afd618",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd61c`](#insn-00afd61c)

~~~json
{
  "source": "00afd61c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afd620`](#insn-00afd620)

~~~json
{
  "source": "00afd620",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

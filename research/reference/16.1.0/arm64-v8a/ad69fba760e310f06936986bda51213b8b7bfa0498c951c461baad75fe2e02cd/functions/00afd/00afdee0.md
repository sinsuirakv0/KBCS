# 00afdee0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-36329f17a0b4381f7eccffd3c116fa89)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afdee0",
  "name": "FUN_00afdee0",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1999b631227c737dd13160241160af5fcc6be429cd5473624551b82b27a60209",
  "source_text_sha256": "1999b631227c737dd13160241160af5fcc6be429cd5473624551b82b27a60209",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afdee0",
        "00afdf27"
      ]
    ],
    "bytes_sha256": "0488c44a73707f4cca48182cf4041ee221744452d9235935ab935b411ace6861",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0071632c](../00716/0071632c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 474 bytes

~~~c

bool FUN_00afdee0(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afdefc to 00bfdf03 has its CatchHandler @ 00afe0ec */
                    /* try { // try from 00afdf08 to 00bfdf1f has its CatchHandler @ 00afe11c */
                    /* try { // try from 00afdf20 to 00bfdf2b has its CatchHandler @ 00afe0e4 */
  return *(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c398) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afdee0"></a> `00afdee0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afdee4"></a> `00afdee4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdee8"></a> `00afdee8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdeec"></a> `00afdeec` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afdef0"></a> `00afdef0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afdef4"></a> `00afdef4` | `b0 5b f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afdef8"></a> `00afdef8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afdefc"></a> `00afdefc` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afdf00"></a> `00afdf00` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afdf04"></a> `00afdf04` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afdf08"></a> `00afdf08` | `09 73 98 52` | mov w9,#0xc398 | `FALL_THROUGH`
<a id="insn-00afdf0c"></a> `00afdf0c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afdf10"></a> `00afdf10` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afdf14"></a> `00afdf14` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afdf18"></a> `00afdf18` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afdf1c"></a> `00afdf1c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdf20"></a> `00afdf20` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afdf24"></a> `00afdf24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afdee0`](#insn-00afdee0) 範囲 `[['00afdee0', '00afdefb']]`
  - `FALL_THROUGH` [`00afdef8`](#insn-00afdef8) → [`00afdefc`](#insn-00afdefc)
- ブロック [`00afdefc`](#insn-00afdefc) 範囲 `[['00afdefc', '00afdf07']]`
  - `FALL_THROUGH` [`00afdf04`](#insn-00afdf04) → [`00afdf08`](#insn-00afdf08)
- ブロック [`00afdf08`](#insn-00afdf08) 範囲 `[['00afdf08', '00afdf1f']]`
  - `FALL_THROUGH` [`00afdf1c`](#insn-00afdf1c) → [`00afdf20`](#insn-00afdf20)
- ブロック [`00afdf20`](#insn-00afdf20) 範囲 `[['00afdf20', '00afdf27']]`

## 命令位置別の参照

- [`00afdee0`](#insn-00afdee0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdee4`](#insn-00afdee4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdef4`](#insn-00afdef4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afdf1c`](#insn-00afdf1c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdf20`](#insn-00afdf20) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afdee0`](#insn-00afdee0)

~~~json
{
  "source": "00afdee0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdee4`](#insn-00afdee4)

~~~json
{
  "source": "00afdee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdef4`](#insn-00afdef4)

~~~json
{
  "source": "00afdef4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afdf1c`](#insn-00afdf1c)

~~~json
{
  "source": "00afdf1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdf20`](#insn-00afdf20)

~~~json
{
  "source": "00afdf20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

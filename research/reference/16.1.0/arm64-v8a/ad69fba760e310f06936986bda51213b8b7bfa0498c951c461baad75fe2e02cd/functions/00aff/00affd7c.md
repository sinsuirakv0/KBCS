# 00affd7c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-966df00e5318efbbcbc552c5b170d8fd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affd7c",
  "name": "FUN_00affd7c",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5b899e44d62fa447446d1d9b2dcc8644706824311b57e1a5548ff8f55e1574ad",
  "source_text_sha256": "5b899e44d62fa447446d1d9b2dcc8644706824311b57e1a5548ff8f55e1574ad",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affd7c",
        "00affdc7"
      ]
    ],
    "bytes_sha256": "fbf537935bb220bc7cad1c4d8a8613951e7983282491a63dbe75baddc2a887e2",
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

## 疑似コード / UTF-8 306 bytes

~~~c

void FUN_00affd7c(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* try { // try from 00affd94 to 00bffe5b has its CatchHandler @ 00aff8cc */
  lVar1 = FUN_00854db4();
  *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c34c) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affd7c"></a> `00affd7c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00affd80"></a> `00affd80` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affd84"></a> `00affd84` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affd88"></a> `00affd88` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affd8c"></a> `00affd8c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00affd90"></a> `00affd90` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00affd94"></a> `00affd94` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00affd98"></a> `00affd98` | `07 54 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affd9c"></a> `00affd9c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affda0"></a> `00affda0` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00affda4"></a> `00affda4` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00affda8"></a> `00affda8` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00affdac"></a> `00affdac` | `89 69 98 52` | mov w9,#0xc34c | `FALL_THROUGH`
<a id="insn-00affdb0"></a> `00affdb0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affdb4"></a> `00affdb4` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affdb8"></a> `00affdb8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affdbc"></a> `00affdbc` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affdc0"></a> `00affdc0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00affdc4"></a> `00affdc4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affd7c`](#insn-00affd7c) 範囲 `[['00affd7c', '00affd93']]`
  - `FALL_THROUGH` [`00affd90`](#insn-00affd90) → [`00affd94`](#insn-00affd94)
- ブロック [`00affd94`](#insn-00affd94) 範囲 `[['00affd94', '00affdc7']]`

## 命令位置別の参照

- [`00affd7c`](#insn-00affd7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affd80`](#insn-00affd80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affd84`](#insn-00affd84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affd98`](#insn-00affd98) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affdb8`](#insn-00affdb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affdbc`](#insn-00affdbc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affdc0`](#insn-00affdc0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affd7c`](#insn-00affd7c)

~~~json
{
  "source": "00affd7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affd80`](#insn-00affd80)

~~~json
{
  "source": "00affd80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affd84`](#insn-00affd84)

~~~json
{
  "source": "00affd84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affd98`](#insn-00affd98)

~~~json
{
  "source": "00affd98",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affdb8`](#insn-00affdb8)

~~~json
{
  "source": "00affdb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affdbc`](#insn-00affdbc)

~~~json
{
  "source": "00affdbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affdc0`](#insn-00affdc0)

~~~json
{
  "source": "00affdc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

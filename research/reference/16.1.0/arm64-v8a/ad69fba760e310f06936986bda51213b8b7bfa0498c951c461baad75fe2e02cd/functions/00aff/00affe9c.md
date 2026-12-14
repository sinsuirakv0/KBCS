# 00affe9c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-4652606ae0e6b114d02d10eb86952296)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affe9c",
  "name": "FUN_00affe9c",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "30435ff6c9842dbc5df0bbc437270c76039387a816f7ecab959d149b2f5ffc92",
  "source_text_sha256": "30435ff6c9842dbc5df0bbc437270c76039387a816f7ecab959d149b2f5ffc92",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affe9c",
        "00afff07"
      ]
    ],
    "bytes_sha256": "f19a7d7eb0141f5312b72b31a022d27797a7cbe6401b4b45effda5a3c2d520fc",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00702fd4](../00702/00702fd4.md)
- [00717ac8](../00717/00717ac8.md)
- [00719344](../00719/00719344.md)
- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 590 bytes

~~~c

void FUN_00affe9c(int param_1,uint param_2,int param_3)

{
  long lVar1;
  ulong uVar2;
  
                    /* try { // try from 00affea8 to 00bffeb3 has its CatchHandler @ 00b00ee8 */
                    /* try { // try from 00affeb4 to 00c0002b has its CatchHandler @ 00aff8cc */
  lVar1 = FUN_00854db4();
  uVar2 = -(ulong)(param_2 >> 0x1f) & 0xfffffc0000000000 | (ulong)param_2 << 10;
  *(int *)(lVar1 + (long)param_1 * 0xcc00 + uVar2 + 0x8c00c) = param_3;
  lVar1 = FUN_00854db4();
  *(uint *)(lVar1 + (long)param_1 * 0xcc00 + uVar2 + 0x8c248) = (uint)(param_3 != 0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affe9c"></a> `00affe9c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00affea0"></a> `00affea0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affea4"></a> `00affea4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affea8"></a> `00affea8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affeac"></a> `00affeac` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00affeb0"></a> `00affeb0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00affeb4"></a> `00affeb4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00affeb8"></a> `00affeb8` | `bf 53 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affebc"></a> `00affebc` | `16 80 99 52` | mov w22,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affec0"></a> `00affec0` | `94 7e 76 93` | sbfiz x20,x20,#0xa,#0x20 | `FALL_THROUGH`
<a id="insn-00affec4"></a> `00affec4` | `89 01 98 52` | mov w9,#0xc00c | `FALL_THROUGH`
<a id="insn-00affec8"></a> `00affec8` | `a8 02 36 9b` | smaddl x8,w21,w22,x0 | `FALL_THROUGH`
<a id="insn-00affecc"></a> `00affecc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affed0"></a> `00affed0` | `7f 02 00 71` | cmp w19,#0x0 | `FALL_THROUGH`
<a id="insn-00affed4"></a> `00affed4` | `08 01 14 8b` | add x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00affed8"></a> `00affed8` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affedc"></a> `00affedc` | `f3 07 9f 1a` | cset w19,ne | `FALL_THROUGH`
<a id="insn-00affee0"></a> `00affee0` | `b5 53 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affee4"></a> `00affee4` | `a8 02 36 9b` | smaddl x8,w21,w22,x0 | `FALL_THROUGH`
<a id="insn-00affee8"></a> `00affee8` | `09 49 98 52` | mov w9,#0xc248 | `FALL_THROUGH`
<a id="insn-00affeec"></a> `00affeec` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affef0"></a> `00affef0` | `08 01 14 8b` | add x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00affef4"></a> `00affef4` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affef8"></a> `00affef8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affefc"></a> `00affefc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afff00"></a> `00afff00` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afff04"></a> `00afff04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affe9c`](#insn-00affe9c) 範囲 `[['00affe9c', '00affea7']]`
  - `FALL_THROUGH` [`00affea4`](#insn-00affea4) → [`00affea8`](#insn-00affea8)
- ブロック [`00affea8`](#insn-00affea8) 範囲 `[['00affea8', '00affeb3']]`
  - `FALL_THROUGH` [`00affeb0`](#insn-00affeb0) → [`00affeb4`](#insn-00affeb4)
- ブロック [`00affeb4`](#insn-00affeb4) 範囲 `[['00affeb4', '00afff07']]`

## 命令位置別の参照

- [`00affe9c`](#insn-00affe9c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affea0`](#insn-00affea0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affea4`](#insn-00affea4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affeb8`](#insn-00affeb8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affee0`](#insn-00affee0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affef8`](#insn-00affef8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affefc`](#insn-00affefc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afff00`](#insn-00afff00) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affe9c`](#insn-00affe9c)

~~~json
{
  "source": "00affe9c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affea0`](#insn-00affea0)

~~~json
{
  "source": "00affea0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affea4`](#insn-00affea4)

~~~json
{
  "source": "00affea4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affeb8`](#insn-00affeb8)

~~~json
{
  "source": "00affeb8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affee0`](#insn-00affee0)

~~~json
{
  "source": "00affee0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affef8`](#insn-00affef8)

~~~json
{
  "source": "00affef8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affefc`](#insn-00affefc)

~~~json
{
  "source": "00affefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afff00`](#insn-00afff00)

~~~json
{
  "source": "00afff00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

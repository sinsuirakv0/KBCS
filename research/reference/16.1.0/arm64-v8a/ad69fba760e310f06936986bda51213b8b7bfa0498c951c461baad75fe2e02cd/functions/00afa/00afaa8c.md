# 00afaa8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-2e3e0735362a6d6f3788d702f6e58d76)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaa8c",
  "name": "FUN_00afaa8c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "809f89cfcb81647caf4dd1f42c4ab14e36aa04f7f108079062a7be283550b886",
  "source_text_sha256": "809f89cfcb81647caf4dd1f42c4ab14e36aa04f7f108079062a7be283550b886",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaa8c",
        "00afaafb"
      ]
    ],
    "bytes_sha256": "51016f71c7e9633eefd812c4959c5534eadbb7d732a5f69f71a3e7ca52341423",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00710fe8](../00710/00710fe8.md)
- [00712668](../00712/00712668.md)
- [00713fec](../00713/00713fec.md)
- [00719344](../00719/00719344.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 482 bytes

~~~c

bool FUN_00afaa8c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
                    /* try { // try from 00afaa90 to 00bfaafb has its CatchHandler @ 00afacd4 */
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c064) != 0;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afaa8c"></a> `00afaa8c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afaa90"></a> `00afaa90` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaa94"></a> `00afaa94` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afaa98"></a> `00afaa98` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afaa9c"></a> `00afaa9c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afaaa0"></a> `00afaaa0` | `c5 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaaa4"></a> `00afaaa4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afaaa8"></a> `00afaaa8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afaaac"></a> `00afaaac` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaab0"></a> `00afaab0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afaab4"></a> `00afaab4` | `e1 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afaab8"></a> `00afaab8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afaaec | `CONDITIONAL_JUMP`
<a id="insn-00afaabc"></a> `00afaabc` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afaac0"></a> `00afaac0` | `bd 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaac4"></a> `00afaac4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afaac8"></a> `00afaac8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afaacc"></a> `00afaacc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaad0"></a> `00afaad0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afaad4"></a> `00afaad4` | `89 0c 98 52` | mov w9,#0xc064 | `FALL_THROUGH`
<a id="insn-00afaad8"></a> `00afaad8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afaadc"></a> `00afaadc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afaae0"></a> `00afaae0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afaae4"></a> `00afaae4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afaae8"></a> `00afaae8` | `02 00 00 14` | b 0x00afaaf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00afaaec"></a> `00afaaec` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afaaf0"></a> `00afaaf0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaaf4"></a> `00afaaf4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afaaf8"></a> `00afaaf8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaa8c`](#insn-00afaa8c) 範囲 `[['00afaa8c', '00afaa8f']]`
  - `FALL_THROUGH` [`00afaa8c`](#insn-00afaa8c) → [`00afaa90`](#insn-00afaa90)
- ブロック [`00afaa90`](#insn-00afaa90) 範囲 `[['00afaa90', '00afaabb']]`
  - `CONDITIONAL_JUMP` [`00afaab8`](#insn-00afaab8) → [`00afaaec`](#insn-00afaaec)
  - `FALL_THROUGH` [`00afaab8`](#insn-00afaab8) → [`00afaabc`](#insn-00afaabc)
- ブロック [`00afaabc`](#insn-00afaabc) 範囲 `[['00afaabc', '00afaaeb']]`
  - `UNCONDITIONAL_JUMP` [`00afaae8`](#insn-00afaae8) → [`00afaaf0`](#insn-00afaaf0)
- ブロック [`00afaaec`](#insn-00afaaec) 範囲 `[['00afaaec', '00afaaef']]`
  - `FALL_THROUGH` [`00afaaec`](#insn-00afaaec) → [`00afaaf0`](#insn-00afaaf0)
- ブロック [`00afaaf0`](#insn-00afaaf0) 範囲 `[['00afaaf0', '00afaafb']]`

## 命令位置別の参照

- [`00afaa8c`](#insn-00afaa8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaa90`](#insn-00afaa90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaaa0`](#insn-00afaaa0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaab4`](#insn-00afaab4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afaab8`](#insn-00afaab8) → [`00afaaec`](#insn-00afaaec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaac0`](#insn-00afaac0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaae8`](#insn-00afaae8) → [`00afaaf0`](#insn-00afaaf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaaf0`](#insn-00afaaf0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaaf4`](#insn-00afaaf4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaa8c`](#insn-00afaa8c)

~~~json
{
  "source": "00afaa8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaa90`](#insn-00afaa90)

~~~json
{
  "source": "00afaa90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaaa0`](#insn-00afaaa0)

~~~json
{
  "source": "00afaaa0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaab4`](#insn-00afaab4)

~~~json
{
  "source": "00afaab4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaab8`](#insn-00afaab8)

~~~json
{
  "source": "00afaab8",
  "target": "00afaaec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaac0`](#insn-00afaac0)

~~~json
{
  "source": "00afaac0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaae8`](#insn-00afaae8)

~~~json
{
  "source": "00afaae8",
  "target": "00afaaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaaf0`](#insn-00afaaf0)

~~~json
{
  "source": "00afaaf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaaf4`](#insn-00afaaf4)

~~~json
{
  "source": "00afaaf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

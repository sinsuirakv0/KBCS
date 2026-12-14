# 00afaccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-5d5808f110ebcfd38faa6f5e40583171)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaccc",
  "name": "FUN_00afaccc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "41d65836d4b0ec324a4ebb77d373d36cdf3d182e6062377e4edce1babc504861",
  "source_text_sha256": "41d65836d4b0ec324a4ebb77d373d36cdf3d182e6062377e4edce1babc504861",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaccc",
        "00afad3b"
      ]
    ],
    "bytes_sha256": "427a14c221539396ca2d64102552a8500a6509ad761922e51eaeebf0f6560b87",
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
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 900 bytes

~~~c

bool FUN_00afaccc(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
                    /* catch() { ... } // from try @ 00afab08 with catch @ 00afaccc
                       catch() { ... } // from try @ 00afac6c with catch @ 00afaccc */
                    /* catch() { ... } // from try @ 00afa974 with catch @ 00afacd0 */
                    /* catch() { ... } // from try @ 00afaa90 with catch @ 00afacd4 */
                    /* catch() { ... } // from try @ 00afa98c with catch @ 00afacd8
                       catch() { ... } // from try @ 00afabcc with catch @ 00afacd8 */
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c070) != 0;
  }
  else {
    bVar1 = true;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afaccc"></a> `00afaccc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afacd0"></a> `00afacd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afacd4"></a> `00afacd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afacd8"></a> `00afacd8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afacdc"></a> `00afacdc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00aface0"></a> `00aface0` | `35 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aface4"></a> `00aface4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00aface8"></a> `00aface8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afacec"></a> `00afacec` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afacf0"></a> `00afacf0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afacf4"></a> `00afacf4` | `51 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afacf8"></a> `00afacf8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afad2c | `CONDITIONAL_JUMP`
<a id="insn-00afacfc"></a> `00afacfc` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afad00"></a> `00afad00` | `2d 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afad04"></a> `00afad04` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afad08"></a> `00afad08` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afad0c"></a> `00afad0c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afad10"></a> `00afad10` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afad14"></a> `00afad14` | `09 0e 98 52` | mov w9,#0xc070 | `FALL_THROUGH`
<a id="insn-00afad18"></a> `00afad18` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afad1c"></a> `00afad1c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afad20"></a> `00afad20` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afad24"></a> `00afad24` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afad28"></a> `00afad28` | `02 00 00 14` | b 0x00afad30 | `UNCONDITIONAL_JUMP`
<a id="insn-00afad2c"></a> `00afad2c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00afad30"></a> `00afad30` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afad34"></a> `00afad34` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afad38"></a> `00afad38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaccc`](#insn-00afaccc) 範囲 `[['00afaccc', '00afaccf']]`
  - `FALL_THROUGH` [`00afaccc`](#insn-00afaccc) → [`00afacd0`](#insn-00afacd0)
- ブロック [`00afacd0`](#insn-00afacd0) 範囲 `[['00afacd0', '00afacd3']]`
  - `FALL_THROUGH` [`00afacd0`](#insn-00afacd0) → [`00afacd4`](#insn-00afacd4)
- ブロック [`00afacd4`](#insn-00afacd4) 範囲 `[['00afacd4', '00afacd7']]`
  - `FALL_THROUGH` [`00afacd4`](#insn-00afacd4) → [`00afacd8`](#insn-00afacd8)
- ブロック [`00afacd8`](#insn-00afacd8) 範囲 `[['00afacd8', '00afacfb']]`
  - `CONDITIONAL_JUMP` [`00afacf8`](#insn-00afacf8) → [`00afad2c`](#insn-00afad2c)
  - `FALL_THROUGH` [`00afacf8`](#insn-00afacf8) → [`00afacfc`](#insn-00afacfc)
- ブロック [`00afacfc`](#insn-00afacfc) 範囲 `[['00afacfc', '00afad2b']]`
  - `UNCONDITIONAL_JUMP` [`00afad28`](#insn-00afad28) → [`00afad30`](#insn-00afad30)
- ブロック [`00afad2c`](#insn-00afad2c) 範囲 `[['00afad2c', '00afad2f']]`
  - `FALL_THROUGH` [`00afad2c`](#insn-00afad2c) → [`00afad30`](#insn-00afad30)
- ブロック [`00afad30`](#insn-00afad30) 範囲 `[['00afad30', '00afad3b']]`

## 命令位置別の参照

- [`00afaccc`](#insn-00afaccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afacd0`](#insn-00afacd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aface0`](#insn-00aface0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afacf4`](#insn-00afacf4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afacf8`](#insn-00afacf8) → [`00afad2c`](#insn-00afad2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afad00`](#insn-00afad00) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afad28`](#insn-00afad28) → [`00afad30`](#insn-00afad30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afad30`](#insn-00afad30) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afad34`](#insn-00afad34) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaccc`](#insn-00afaccc)

~~~json
{
  "source": "00afaccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afacd0`](#insn-00afacd0)

~~~json
{
  "source": "00afacd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aface0`](#insn-00aface0)

~~~json
{
  "source": "00aface0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afacf4`](#insn-00afacf4)

~~~json
{
  "source": "00afacf4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afacf8`](#insn-00afacf8)

~~~json
{
  "source": "00afacf8",
  "target": "00afad2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afad00`](#insn-00afad00)

~~~json
{
  "source": "00afad00",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afad28`](#insn-00afad28)

~~~json
{
  "source": "00afad28",
  "target": "00afad30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afad30`](#insn-00afad30)

~~~json
{
  "source": "00afad30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afad34`](#insn-00afad34)

~~~json
{
  "source": "00afad34",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

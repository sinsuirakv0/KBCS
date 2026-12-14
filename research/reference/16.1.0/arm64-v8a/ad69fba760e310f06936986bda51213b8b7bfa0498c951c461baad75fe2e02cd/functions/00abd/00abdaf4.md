# 00abdaf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-e7af07f9a482d1a977417580ba957f55)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abdaf4",
  "name": "FUN_00abdaf4",
  "size": 232,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5ffed34843737cd30913aef18f20fb87c8595f845e5a9e0c52c19df2c63739d4",
  "source_text_sha256": "5ffed34843737cd30913aef18f20fb87c8595f845e5a9e0c52c19df2c63739d4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abdaf4",
        "00abdbdb"
      ]
    ],
    "bytes_sha256": "1fa9fad3074f4f01b2e4847ab1080b0ca39e53afdc5a8aaffe3f8cc3bfec2cbb",
    "instruction_count": 58,
    "instruction_bytes": 232,
    "body_bytes": 232,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b02e1c](../00b02/00b02e1c.md)
- [00b0403c](../00b04/00b0403c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1160 bytes

~~~c

int FUN_00abdaf4(long param_1,int param_2)

{
  long lVar1;
  long lVar2;
  ulong uVar3;
  int iVar4;
  ulong uVar5;
  long *plVar6;
  long lVar7;
  ulong uVar8;
  
  uVar5 = 0;
  iVar4 = 0;
                    /* try { // try from 00abdb28 to 00bbdb93 has its CatchHandler @ 00abda30 */
  do {
    plVar6 = (long *)(param_1 + uVar5 * 0x18);
    lVar2 = *plVar6;
    if (plVar6[1] != lVar2) {
      lVar7 = 0;
      uVar8 = 0;
      do {
        if (*(int *)(lVar2 + lVar7 + 0x24) == param_2) {
          if (*(char *)(lVar2 + lVar7 + 0x2c) != '\0') {
            lVar1 = FUN_00854db4();
            lVar2 = *plVar6;
            if (uVar5 != *(uint *)((long)&QWORD_0035de84 + lVar1)) goto LAB_00abdb6c;
          }
                    /* catch() { ... } // from try @ 00abda7c with catch @ 00abdb60 */
          iVar4 = *(int *)(lVar2 + lVar7 + 0x28) + iVar4;
        }
LAB_00abdb6c:
        uVar8 = uVar8 + 1;
        lVar7 = lVar7 + 0x30;
        uVar3 = (plVar6[1] - lVar2 >> 4) * -0x5555555555555555;
      } while (uVar8 <= uVar3 && uVar3 - uVar8 != 0);
    }
    uVar5 = uVar5 + 1;
    if (uVar5 == 10) {
      return iVar4;
    }
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abdaf4"></a> `00abdaf4` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00abdaf8"></a> `00abdaf8` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdafc"></a> `00abdafc` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdb00"></a> `00abdb00` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdb04"></a> `00abdb04` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abdb08"></a> `00abdb08` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abdb0c"></a> `00abdb0c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abdb10"></a> `00abdb10` | `98 d0 9b 52` | mov w24,#0xde84 | `FALL_THROUGH`
<a id="insn-00abdb14"></a> `00abdb14` | `f9 f3 01 b2` | orr x25,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdb18"></a> `00abdb18` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00abdb1c"></a> `00abdb1c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00abdb20"></a> `00abdb20` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00abdb24"></a> `00abdb24` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00abdb28"></a> `00abdb28` | `17 03 80 52` | mov w23,#0x18 | `FALL_THROUGH`
<a id="insn-00abdb2c"></a> `00abdb2c` | `b8 06 a0 72` | movk w24,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00abdb30"></a> `00abdb30` | `79 55 95 f2` | movk x25,#0xaaab | `FALL_THROUGH`
<a id="insn-00abdb34"></a> `00abdb34` | `04 00 00 14` | b 0x00abdb44 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdb38"></a> `00abdb38` | `d6 06 00 91` | add x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00abdb3c"></a> `00abdb3c` | `df 2a 00 f1` | cmp x22,#0xa | `FALL_THROUGH`
<a id="insn-00abdb40"></a> `00abdb40` | `e0 03 00 54` | b.eq 0x00abdbbc | `CONDITIONAL_JUMP`
<a id="insn-00abdb44"></a> `00abdb44` | `da 52 17 9b` | madd x26,x22,x23,x20 | `FALL_THROUGH`
<a id="insn-00abdb48"></a> `00abdb48` | `48 27 40 a9` | ldp x8,x9,[x26] | `FALL_THROUGH`
<a id="insn-00abdb4c"></a> `00abdb4c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abdb50"></a> `00abdb50` | `40 ff ff 54` | b.eq 0x00abdb38 | `CONDITIONAL_JUMP`
<a id="insn-00abdb54"></a> `00abdb54` | `fb 03 1f aa` | mov x27,xzr | `FALL_THROUGH`
<a id="insn-00abdb58"></a> `00abdb58` | `fc 03 1f aa` | mov x28,xzr | `FALL_THROUGH`
<a id="insn-00abdb5c"></a> `00abdb5c` | `0c 00 00 14` | b 0x00abdb8c | `UNCONDITIONAL_JUMP`
<a id="insn-00abdb60"></a> `00abdb60` | `09 01 1b 8b` | add x9,x8,x27 | `FALL_THROUGH`
<a id="insn-00abdb64"></a> `00abdb64` | `29 29 40 b9` | ldr w9,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abdb68"></a> `00abdb68` | `35 01 15 0b` | add w21,w9,w21 | `FALL_THROUGH`
<a id="insn-00abdb6c"></a> `00abdb6c` | `49 07 40 f9` | ldr x9,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00abdb70"></a> `00abdb70` | `9c 07 00 91` | add x28,x28,#0x1 | `FALL_THROUGH`
<a id="insn-00abdb74"></a> `00abdb74` | `7b c3 00 91` | add x27,x27,#0x30 | `FALL_THROUGH`
<a id="insn-00abdb78"></a> `00abdb78` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00abdb7c"></a> `00abdb7c` | `29 fd 44 93` | asr x9,x9,#0x4 | `FALL_THROUGH`
<a id="insn-00abdb80"></a> `00abdb80` | `29 7d 19 9b` | mul x9,x9,x25 | `FALL_THROUGH`
<a id="insn-00abdb84"></a> `00abdb84` | `3f 01 1c eb` | cmp x9,x28 | `FALL_THROUGH`
<a id="insn-00abdb88"></a> `00abdb88` | `89 fd ff 54` | b.ls 0x00abdb38 | `CONDITIONAL_JUMP`
<a id="insn-00abdb8c"></a> `00abdb8c` | `09 01 1b 8b` | add x9,x8,x27 | `FALL_THROUGH`
<a id="insn-00abdb90"></a> `00abdb90` | `2a 25 40 b9` | ldr w10,[x9, #0x24] | `FALL_THROUGH`
<a id="insn-00abdb94"></a> `00abdb94` | `5f 01 13 6b` | cmp w10,w19 | `FALL_THROUGH`
<a id="insn-00abdb98"></a> `00abdb98` | `a1 fe ff 54` | b.ne 0x00abdb6c | `CONDITIONAL_JUMP`
<a id="insn-00abdb9c"></a> `00abdb9c` | `29 b1 40 39` | ldrb w9,[x9, #0x2c] | `FALL_THROUGH`
<a id="insn-00abdba0"></a> `00abdba0` | `09 fe ff 34` | cbz w9,0x00abdb60 | `CONDITIONAL_JUMP`
<a id="insn-00abdba4"></a> `00abdba4` | `84 5c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abdba8"></a> `00abdba8` | `09 68 78 b8` | ldr w9,[x0, x24, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abdbac"></a> `00abdbac` | `48 03 40 f9` | ldr x8,[x26] | `FALL_THROUGH`
<a id="insn-00abdbb0"></a> `00abdbb0` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00abdbb4"></a> `00abdbb4` | `60 fd ff 54` | b.eq 0x00abdb60 | `CONDITIONAL_JUMP`
<a id="insn-00abdbb8"></a> `00abdbb8` | `ed ff ff 17` | b 0x00abdb6c | `UNCONDITIONAL_JUMP`
<a id="insn-00abdbbc"></a> `00abdbbc` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00abdbc0"></a> `00abdbc0` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abdbc4"></a> `00abdbc4` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abdbc8"></a> `00abdbc8` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdbcc"></a> `00abdbcc` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdbd0"></a> `00abdbd0` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdbd4"></a> `00abdbd4` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00abdbd8"></a> `00abdbd8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abdaf4`](#insn-00abdaf4) 範囲 `[['00abdaf4', '00abdb27']]`
  - `FALL_THROUGH` [`00abdb24`](#insn-00abdb24) → [`00abdb28`](#insn-00abdb28)
- ブロック [`00abdb28`](#insn-00abdb28) 範囲 `[['00abdb28', '00abdb37']]`
  - `UNCONDITIONAL_JUMP` [`00abdb34`](#insn-00abdb34) → [`00abdb44`](#insn-00abdb44)
- ブロック [`00abdb38`](#insn-00abdb38) 範囲 `[['00abdb38', '00abdb43']]`
  - `CONDITIONAL_JUMP` [`00abdb40`](#insn-00abdb40) → [`00abdbbc`](#insn-00abdbbc)
  - `FALL_THROUGH` [`00abdb40`](#insn-00abdb40) → [`00abdb44`](#insn-00abdb44)
- ブロック [`00abdb44`](#insn-00abdb44) 範囲 `[['00abdb44', '00abdb53']]`
  - `CONDITIONAL_JUMP` [`00abdb50`](#insn-00abdb50) → [`00abdb38`](#insn-00abdb38)
  - `FALL_THROUGH` [`00abdb50`](#insn-00abdb50) → [`00abdb54`](#insn-00abdb54)
- ブロック [`00abdb54`](#insn-00abdb54) 範囲 `[['00abdb54', '00abdb5f']]`
  - `UNCONDITIONAL_JUMP` [`00abdb5c`](#insn-00abdb5c) → [`00abdb8c`](#insn-00abdb8c)
- ブロック [`00abdb60`](#insn-00abdb60) 範囲 `[['00abdb60', '00abdb6b']]`
  - `FALL_THROUGH` [`00abdb68`](#insn-00abdb68) → [`00abdb6c`](#insn-00abdb6c)
- ブロック [`00abdb6c`](#insn-00abdb6c) 範囲 `[['00abdb6c', '00abdb8b']]`
  - `CONDITIONAL_JUMP` [`00abdb88`](#insn-00abdb88) → [`00abdb38`](#insn-00abdb38)
  - `FALL_THROUGH` [`00abdb88`](#insn-00abdb88) → [`00abdb8c`](#insn-00abdb8c)
- ブロック [`00abdb8c`](#insn-00abdb8c) 範囲 `[['00abdb8c', '00abdb9b']]`
  - `CONDITIONAL_JUMP` [`00abdb98`](#insn-00abdb98) → [`00abdb6c`](#insn-00abdb6c)
  - `FALL_THROUGH` [`00abdb98`](#insn-00abdb98) → [`00abdb9c`](#insn-00abdb9c)
- ブロック [`00abdb9c`](#insn-00abdb9c) 範囲 `[['00abdb9c', '00abdba3']]`
  - `CONDITIONAL_JUMP` [`00abdba0`](#insn-00abdba0) → [`00abdb60`](#insn-00abdb60)
  - `FALL_THROUGH` [`00abdba0`](#insn-00abdba0) → [`00abdba4`](#insn-00abdba4)
- ブロック [`00abdba4`](#insn-00abdba4) 範囲 `[['00abdba4', '00abdbb7']]`
  - `CONDITIONAL_JUMP` [`00abdbb4`](#insn-00abdbb4) → [`00abdb60`](#insn-00abdb60)
  - `FALL_THROUGH` [`00abdbb4`](#insn-00abdbb4) → [`00abdbb8`](#insn-00abdbb8)
- ブロック [`00abdbb8`](#insn-00abdbb8) 範囲 `[['00abdbb8', '00abdbbb']]`
  - `UNCONDITIONAL_JUMP` [`00abdbb8`](#insn-00abdbb8) → [`00abdb6c`](#insn-00abdb6c)
- ブロック [`00abdbbc`](#insn-00abdbbc) 範囲 `[['00abdbbc', '00abdbdb']]`

## 命令位置別の参照

- [`00abdaf4`](#insn-00abdaf4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdaf8`](#insn-00abdaf8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdafc`](#insn-00abdafc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb00`](#insn-00abdb00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb04`](#insn-00abdb04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb08`](#insn-00abdb08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb34`](#insn-00abdb34) → [`00abdb44`](#insn-00abdb44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb40`](#insn-00abdb40) → [`00abdbbc`](#insn-00abdbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb50`](#insn-00abdb50) → [`00abdb38`](#insn-00abdb38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb5c`](#insn-00abdb5c) → [`00abdb8c`](#insn-00abdb8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb88`](#insn-00abdb88) → [`00abdb38`](#insn-00abdb38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdb98`](#insn-00abdb98) → [`00abdb6c`](#insn-00abdb6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdba0`](#insn-00abdba0) → [`00abdb60`](#insn-00abdb60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdba4`](#insn-00abdba4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abdba8`](#insn-00abdba8) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00abdbb4`](#insn-00abdbb4) → [`00abdb60`](#insn-00abdb60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbb8`](#insn-00abdbb8) → [`00abdb6c`](#insn-00abdb6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbc0`](#insn-00abdbc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbc4`](#insn-00abdbc4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbc8`](#insn-00abdbc8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbcc`](#insn-00abdbcc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbd0`](#insn-00abdbd0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbd4`](#insn-00abdbd4) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abdaf4`](#insn-00abdaf4)

~~~json
{
  "source": "00abdaf4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdaf8`](#insn-00abdaf8)

~~~json
{
  "source": "00abdaf8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdafc`](#insn-00abdafc)

~~~json
{
  "source": "00abdafc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb00`](#insn-00abdb00)

~~~json
{
  "source": "00abdb00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb04`](#insn-00abdb04)

~~~json
{
  "source": "00abdb04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb08`](#insn-00abdb08)

~~~json
{
  "source": "00abdb08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb34`](#insn-00abdb34)

~~~json
{
  "source": "00abdb34",
  "target": "00abdb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb40`](#insn-00abdb40)

~~~json
{
  "source": "00abdb40",
  "target": "00abdbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb50`](#insn-00abdb50)

~~~json
{
  "source": "00abdb50",
  "target": "00abdb38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb5c`](#insn-00abdb5c)

~~~json
{
  "source": "00abdb5c",
  "target": "00abdb8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb88`](#insn-00abdb88)

~~~json
{
  "source": "00abdb88",
  "target": "00abdb38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdb98`](#insn-00abdb98)

~~~json
{
  "source": "00abdb98",
  "target": "00abdb6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdba0`](#insn-00abdba0)

~~~json
{
  "source": "00abdba0",
  "target": "00abdb60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdba4`](#insn-00abdba4)

~~~json
{
  "source": "00abdba4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdba8`](#insn-00abdba8)

~~~json
{
  "source": "00abdba8",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abdbb4`](#insn-00abdbb4)

~~~json
{
  "source": "00abdbb4",
  "target": "00abdb60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbb8`](#insn-00abdbb8)

~~~json
{
  "source": "00abdbb8",
  "target": "00abdb6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbc0`](#insn-00abdbc0)

~~~json
{
  "source": "00abdbc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbc4`](#insn-00abdbc4)

~~~json
{
  "source": "00abdbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbc8`](#insn-00abdbc8)

~~~json
{
  "source": "00abdbc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbcc`](#insn-00abdbcc)

~~~json
{
  "source": "00abdbcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbd0`](#insn-00abdbd0)

~~~json
{
  "source": "00abdbd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbd4`](#insn-00abdbd4)

~~~json
{
  "source": "00abdbd4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00badac0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00baa184`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-0c4b156b9c1e23e394db94fa40bcd0b5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00badac0",
  "name": "_ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9e267ac70b611d8a2106a81ea8ccb6d72f06626e6c13e875d5658eda1d3128dc",
  "source_text_sha256": "9e267ac70b611d8a2106a81ea8ccb6d72f06626e6c13e875d5658eda1d3128dc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00badac0",
        "00badbd3"
      ]
    ],
    "bytes_sha256": "4bacd4c4d7507b58bfbb44e7c8c4f1ac9d7050ae14980bbe9d77dabc2b58a533",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61700](../00c61/00c61700.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2310 bytes

~~~c

long * _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
                 (long param_1,byte *param_2)

{
  ulong uVar1;
  size_t sVar2;
  ulong uVar3;
  byte *__s2;
  byte bVar4;
  uint uVar5;
  int iVar6;
  void *pvVar7;
  long *plVar8;
  long *plVar9;
  long *plVar10;
  
  plVar8 = (long *)(param_1 + 8);
  plVar10 = (long *)*plVar8;
  if (plVar10 != (long *)0x0) {
    uVar3 = *(ulong *)(param_2 + 8);
    __s2 = *(byte **)(param_2 + 0x10);
    plVar9 = plVar8;
    if ((*param_2 & 1) == 0) {
      __s2 = param_2 + 1;
      uVar3 = (ulong)(*param_2 >> 1);
    }
    do {
      bVar4 = *(byte *)(plVar10 + 4);
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00badb00:
        uVar5 = (uint)(uVar3 < uVar1);
        if (uVar1 < uVar3) {
          uVar5 = 0xffffffff;
        }
      }
      else {
        pvVar7 = (void *)plVar10[6];
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar10 + 0x21);
        }
        uVar5 = memcmp(pvVar7,__s2,sVar2);
        if (uVar5 == 0) goto LAB_00badb00;
      }
      if ((int)uVar5 >= 0) {
        plVar9 = plVar10;
      }
      plVar10 = (long *)plVar10[(int)uVar5 < 0];
    } while (plVar10 != (long *)0x0);
    if (plVar9 != plVar8) {
      bVar4 = *(byte *)(plVar9 + 4);
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar9[5];
      }
      sVar2 = uVar1;
      if (uVar3 <= uVar1) {
        sVar2 = uVar3;
      }
      if (sVar2 != 0) {
        pvVar7 = (void *)plVar9[6];
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar9 + 0x21);
        }
        iVar6 = memcmp(__s2,pvVar7,sVar2);
        if (iVar6 != 0) {
          if (iVar6 < 0) {
            return plVar8;
          }
          return plVar9;
        }
      }
      if (uVar1 <= uVar3) {
        return plVar9;
      }
    }
  }
                    /* try { // try from 00badbc8 to 00cadbcf has its CatchHandler @ 00bb0768 */
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00badac0"></a> `00badac0` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00badac4"></a> `00badac4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00badac8"></a> `00badac8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00badacc"></a> `00badacc` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00badad0"></a> `00badad0` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00badad4"></a> `00badad4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00badad8"></a> `00badad8` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00badadc"></a> `00badadc` | `f7 06 00 b4` | cbz x23,0x00badbb8 | `CONDITIONAL_JUMP`
<a id="insn-00badae0"></a> `00badae0` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00badae4"></a> `00badae4` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00badae8"></a> `00badae8` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00badaec"></a> `00badaec` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00badaf0"></a> `00badaf0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00badaf4"></a> `00badaf4` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00badaf8"></a> `00badaf8` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00badafc"></a> `00badafc` | `0a 00 00 14` | b 0x00badb24 | `UNCONDITIONAL_JUMP`
<a id="insn-00badb00"></a> `00badb00` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00badb04"></a> `00badb04` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00badb08"></a> `00badb08` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00badb0c"></a> `00badb0c` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00badb10"></a> `00badb10` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00badb14"></a> `00badb14` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00badb18"></a> `00badb18` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00badb1c"></a> `00badb1c` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00badb20"></a> `00badb20` | `37 02 00 b4` | cbz x23,0x00badb64 | `CONDITIONAL_JUMP`
<a id="insn-00badb24"></a> `00badb24` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00badb28"></a> `00badb28` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00badb2c"></a> `00badb2c` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00badb30"></a> `00badb30` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb34"></a> `00badb34` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb38"></a> `00badb38` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00badb3c"></a> `00badb3c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00badb40"></a> `00badb40` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00badb44"></a> `00badb44` | `e2 fd ff b4` | cbz x2,0x00badb00 | `CONDITIONAL_JUMP`
<a id="insn-00badb48"></a> `00badb48` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00badb4c"></a> `00badb4c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb50"></a> `00badb50` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00badb54"></a> `00badb54` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00badb58"></a> `00badb58` | `52 bc 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00badb5c"></a> `00badb5c` | `a0 fd ff 35` | cbnz w0,0x00badb10 | `CONDITIONAL_JUMP`
<a id="insn-00badb60"></a> `00badb60` | `e8 ff ff 17` | b 0x00badb00 | `UNCONDITIONAL_JUMP`
<a id="insn-00badb64"></a> `00badb64` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00badb68"></a> `00badb68` | `80 02 00 54` | b.eq 0x00badbb8 | `CONDITIONAL_JUMP`
<a id="insn-00badb6c"></a> `00badb6c` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00badb70"></a> `00badb70` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00badb74"></a> `00badb74` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00badb78"></a> `00badb78` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb7c"></a> `00badb7c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb80"></a> `00badb80` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00badb84"></a> `00badb84` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00badb88"></a> `00badb88` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00badb8c"></a> `00badb8c` | `22 01 00 b4` | cbz x2,0x00badbb0 | `CONDITIONAL_JUMP`
<a id="insn-00badb90"></a> `00badb90` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00badb94"></a> `00badb94` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badb98"></a> `00badb98` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00badb9c"></a> `00badb9c` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00badba0"></a> `00badba0` | `40 bc 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00badba4"></a> `00badba4` | `60 00 00 34` | cbz w0,0x00badbb0 | `CONDITIONAL_JUMP`
<a id="insn-00badba8"></a> `00badba8` | `80 00 f8 37` | tbnz w0,#0x1f,0x00badbb8 | `CONDITIONAL_JUMP`
<a id="insn-00badbac"></a> `00badbac` | `04 00 00 14` | b 0x00badbbc | `UNCONDITIONAL_JUMP`
<a id="insn-00badbb0"></a> `00badbb0` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00badbb4"></a> `00badbb4` | `42 00 00 54` | b.cs 0x00badbbc | `CONDITIONAL_JUMP`
<a id="insn-00badbb8"></a> `00badbb8` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00badbbc"></a> `00badbbc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00badbc0"></a> `00badbc0` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00badbc4"></a> `00badbc4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00badbc8"></a> `00badbc8` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00badbcc"></a> `00badbcc` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00badbd0"></a> `00badbd0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00badac0`](#insn-00badac0) 範囲 `[['00badac0', '00badadf']]`
  - `CONDITIONAL_JUMP` [`00badadc`](#insn-00badadc) → [`00badbb8`](#insn-00badbb8)
  - `FALL_THROUGH` [`00badadc`](#insn-00badadc) → [`00badae0`](#insn-00badae0)
- ブロック [`00badae0`](#insn-00badae0) 範囲 `[['00badae0', '00badaff']]`
  - `UNCONDITIONAL_JUMP` [`00badafc`](#insn-00badafc) → [`00badb24`](#insn-00badb24)
- ブロック [`00badb00`](#insn-00badb00) 範囲 `[['00badb00', '00badb0f']]`
  - `FALL_THROUGH` [`00badb0c`](#insn-00badb0c) → [`00badb10`](#insn-00badb10)
- ブロック [`00badb10`](#insn-00badb10) 範囲 `[['00badb10', '00badb23']]`
  - `CONDITIONAL_JUMP` [`00badb20`](#insn-00badb20) → [`00badb64`](#insn-00badb64)
  - `FALL_THROUGH` [`00badb20`](#insn-00badb20) → [`00badb24`](#insn-00badb24)
- ブロック [`00badb24`](#insn-00badb24) 範囲 `[['00badb24', '00badb47']]`
  - `CONDITIONAL_JUMP` [`00badb44`](#insn-00badb44) → [`00badb00`](#insn-00badb00)
  - `FALL_THROUGH` [`00badb44`](#insn-00badb44) → [`00badb48`](#insn-00badb48)
- ブロック [`00badb48`](#insn-00badb48) 範囲 `[['00badb48', '00badb5f']]`
  - `CONDITIONAL_JUMP` [`00badb5c`](#insn-00badb5c) → [`00badb10`](#insn-00badb10)
  - `FALL_THROUGH` [`00badb5c`](#insn-00badb5c) → [`00badb60`](#insn-00badb60)
- ブロック [`00badb60`](#insn-00badb60) 範囲 `[['00badb60', '00badb63']]`
  - `UNCONDITIONAL_JUMP` [`00badb60`](#insn-00badb60) → [`00badb00`](#insn-00badb00)
- ブロック [`00badb64`](#insn-00badb64) 範囲 `[['00badb64', '00badb6b']]`
  - `CONDITIONAL_JUMP` [`00badb68`](#insn-00badb68) → [`00badbb8`](#insn-00badbb8)
  - `FALL_THROUGH` [`00badb68`](#insn-00badb68) → [`00badb6c`](#insn-00badb6c)
- ブロック [`00badb6c`](#insn-00badb6c) 範囲 `[['00badb6c', '00badb8f']]`
  - `CONDITIONAL_JUMP` [`00badb8c`](#insn-00badb8c) → [`00badbb0`](#insn-00badbb0)
  - `FALL_THROUGH` [`00badb8c`](#insn-00badb8c) → [`00badb90`](#insn-00badb90)
- ブロック [`00badb90`](#insn-00badb90) 範囲 `[['00badb90', '00badba7']]`
  - `CONDITIONAL_JUMP` [`00badba4`](#insn-00badba4) → [`00badbb0`](#insn-00badbb0)
  - `FALL_THROUGH` [`00badba4`](#insn-00badba4) → [`00badba8`](#insn-00badba8)
- ブロック [`00badba8`](#insn-00badba8) 範囲 `[['00badba8', '00badbab']]`
  - `CONDITIONAL_JUMP` [`00badba8`](#insn-00badba8) → [`00badbb8`](#insn-00badbb8)
  - `FALL_THROUGH` [`00badba8`](#insn-00badba8) → [`00badbac`](#insn-00badbac)
- ブロック [`00badbac`](#insn-00badbac) 範囲 `[['00badbac', '00badbaf']]`
  - `UNCONDITIONAL_JUMP` [`00badbac`](#insn-00badbac) → [`00badbbc`](#insn-00badbbc)
- ブロック [`00badbb0`](#insn-00badbb0) 範囲 `[['00badbb0', '00badbb7']]`
  - `CONDITIONAL_JUMP` [`00badbb4`](#insn-00badbb4) → [`00badbbc`](#insn-00badbbc)
  - `FALL_THROUGH` [`00badbb4`](#insn-00badbb4) → [`00badbb8`](#insn-00badbb8)
- ブロック [`00badbb8`](#insn-00badbb8) 範囲 `[['00badbb8', '00badbbb']]`
  - `FALL_THROUGH` [`00badbb8`](#insn-00badbb8) → [`00badbbc`](#insn-00badbbc)
- ブロック [`00badbbc`](#insn-00badbbc) 範囲 `[['00badbbc', '00badbc7']]`
  - `FALL_THROUGH` [`00badbc4`](#insn-00badbc4) → [`00badbc8`](#insn-00badbc8)
- ブロック [`00badbc8`](#insn-00badbc8) 範囲 `[['00badbc8', '00badbd3']]`

## 命令位置別の参照

- [`00badac0`](#insn-00badac0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badac4`](#insn-00badac4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badac8`](#insn-00badac8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badacc`](#insn-00badacc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badadc`](#insn-00badadc) → [`00badbb8`](#insn-00badbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badafc`](#insn-00badafc) → [`00badb24`](#insn-00badb24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb20`](#insn-00badb20) → [`00badb64`](#insn-00badb64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb44`](#insn-00badb44) → [`00badb00`](#insn-00badb00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb58`](#insn-00badb58) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00badb5c`](#insn-00badb5c) → [`00badb10`](#insn-00badb10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb60`](#insn-00badb60) → [`00badb00`](#insn-00badb00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb68`](#insn-00badb68) → [`00badbb8`](#insn-00badbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badb8c`](#insn-00badb8c) → [`00badbb0`](#insn-00badbb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badba0`](#insn-00badba0) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00badba4`](#insn-00badba4) → [`00badbb0`](#insn-00badbb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badba8`](#insn-00badba8) → [`00badbb8`](#insn-00badbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbac`](#insn-00badbac) → [`00badbbc`](#insn-00badbbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbb4`](#insn-00badbb4) → [`00badbbc`](#insn-00badbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbc0`](#insn-00badbc0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbc4`](#insn-00badbc4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbc8`](#insn-00badbc8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00badac0`](#insn-00badac0)

~~~json
{
  "source": "00badac0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badac4`](#insn-00badac4)

~~~json
{
  "source": "00badac4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badac8`](#insn-00badac8)

~~~json
{
  "source": "00badac8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badacc`](#insn-00badacc)

~~~json
{
  "source": "00badacc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badadc`](#insn-00badadc)

~~~json
{
  "source": "00badadc",
  "target": "00badbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badafc`](#insn-00badafc)

~~~json
{
  "source": "00badafc",
  "target": "00badb24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb20`](#insn-00badb20)

~~~json
{
  "source": "00badb20",
  "target": "00badb64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb44`](#insn-00badb44)

~~~json
{
  "source": "00badb44",
  "target": "00badb00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb58`](#insn-00badb58)

~~~json
{
  "source": "00badb58",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00badb5c`](#insn-00badb5c)

~~~json
{
  "source": "00badb5c",
  "target": "00badb10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb60`](#insn-00badb60)

~~~json
{
  "source": "00badb60",
  "target": "00badb00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb68`](#insn-00badb68)

~~~json
{
  "source": "00badb68",
  "target": "00badbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badb8c`](#insn-00badb8c)

~~~json
{
  "source": "00badb8c",
  "target": "00badbb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badba0`](#insn-00badba0)

~~~json
{
  "source": "00badba0",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00badba4`](#insn-00badba4)

~~~json
{
  "source": "00badba4",
  "target": "00badbb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badba8`](#insn-00badba8)

~~~json
{
  "source": "00badba8",
  "target": "00badbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbac`](#insn-00badbac)

~~~json
{
  "source": "00badbac",
  "target": "00badbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbb4`](#insn-00badbb4)

~~~json
{
  "source": "00badbb4",
  "target": "00badbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbc0`](#insn-00badbc0)

~~~json
{
  "source": "00badbc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbc4`](#insn-00badbc4)

~~~json
{
  "source": "00badbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbc8`](#insn-00badbc8)

~~~json
{
  "source": "00badbc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

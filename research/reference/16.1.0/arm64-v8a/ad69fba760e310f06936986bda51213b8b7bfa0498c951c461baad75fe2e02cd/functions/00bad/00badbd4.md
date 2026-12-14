# 00badbd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00baa298`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-488654b12695df70528194176faeaba6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00badbd4",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7c68a983ed086e32dfeb03c5c14f39547cd6192c423e093e2f0cdf332d2f956a",
  "source_text_sha256": "7c68a983ed086e32dfeb03c5c14f39547cd6192c423e093e2f0cdf332d2f956a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00badbd4",
        "00badce7"
      ]
    ],
    "bytes_sha256": "178e37cdd096677ccbc9f65bed8a95c906648052c72f77bd7d20eade6ad23fe7",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61ba0](../00c61/00c61ba0.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3078 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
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
                    /* try { // try from 00badc54 to 00cadc5b has its CatchHandler @ 00bb0708 */
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00badc14:
                    /* try { // try from 00badc18 to 00cadc23 has its CatchHandler @ 00bb0744 */
        uVar5 = (uint)(uVar3 < uVar1);
        if (uVar1 < uVar3) {
          uVar5 = 0xffffffff;
        }
      }
      else {
        pvVar7 = (void *)plVar10[6];
                    /* try { // try from 00badc68 to 00cadc87 has its CatchHandler @ 00bb0784 */
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar10 + 0x21);
        }
        uVar5 = memcmp(pvVar7,__s2,sVar2);
        if (uVar5 == 0) goto LAB_00badc14;
      }
                    /* try { // try from 00badc24 to 00cadc33 has its CatchHandler @ 00bb0710 */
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
                    /* try { // try from 00badca4 to 00cadcab has its CatchHandler @ 00bb081c */
        pvVar7 = (void *)plVar9[6];
                    /* try { // try from 00badcb0 to 00cadcbb has its CatchHandler @ 00bb0810 */
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar9 + 0x21);
        }
        iVar6 = memcmp(__s2,pvVar7,sVar2);
        if (iVar6 != 0) {
                    /* try { // try from 00badcbc to 00cadccb has its CatchHandler @ 00bb0814 */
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
                    /* try { // try from 00badccc to 00cadcdf has its CatchHandler @ 00bb0818 */
                    /* try { // try from 00badce0 to 00cadcef has its CatchHandler @ 00bb0808 */
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00badbd4"></a> `00badbd4` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00badbd8"></a> `00badbd8` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00badbdc"></a> `00badbdc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00badbe0"></a> `00badbe0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00badbe4"></a> `00badbe4` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00badbe8"></a> `00badbe8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00badbec"></a> `00badbec` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00badbf0"></a> `00badbf0` | `f7 06 00 b4` | cbz x23,0x00badccc | `CONDITIONAL_JUMP`
<a id="insn-00badbf4"></a> `00badbf4` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00badbf8"></a> `00badbf8` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00badbfc"></a> `00badbfc` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00badc00"></a> `00badc00` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00badc04"></a> `00badc04` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00badc08"></a> `00badc08` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00badc0c"></a> `00badc0c` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00badc10"></a> `00badc10` | `0a 00 00 14` | b 0x00badc38 | `UNCONDITIONAL_JUMP`
<a id="insn-00badc14"></a> `00badc14` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00badc18"></a> `00badc18` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00badc1c"></a> `00badc1c` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00badc20"></a> `00badc20` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00badc24"></a> `00badc24` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00badc28"></a> `00badc28` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00badc2c"></a> `00badc2c` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00badc30"></a> `00badc30` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00badc34"></a> `00badc34` | `37 02 00 b4` | cbz x23,0x00badc78 | `CONDITIONAL_JUMP`
<a id="insn-00badc38"></a> `00badc38` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00badc3c"></a> `00badc3c` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00badc40"></a> `00badc40` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00badc44"></a> `00badc44` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00badc48"></a> `00badc48` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badc4c"></a> `00badc4c` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00badc50"></a> `00badc50` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00badc54"></a> `00badc54` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00badc58"></a> `00badc58` | `e2 fd ff b4` | cbz x2,0x00badc14 | `CONDITIONAL_JUMP`
<a id="insn-00badc5c"></a> `00badc5c` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00badc60"></a> `00badc60` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badc64"></a> `00badc64` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00badc68"></a> `00badc68` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00badc6c"></a> `00badc6c` | `0d bc 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00badc70"></a> `00badc70` | `a0 fd ff 35` | cbnz w0,0x00badc24 | `CONDITIONAL_JUMP`
<a id="insn-00badc74"></a> `00badc74` | `e8 ff ff 17` | b 0x00badc14 | `UNCONDITIONAL_JUMP`
<a id="insn-00badc78"></a> `00badc78` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00badc7c"></a> `00badc7c` | `80 02 00 54` | b.eq 0x00badccc | `CONDITIONAL_JUMP`
<a id="insn-00badc80"></a> `00badc80` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00badc84"></a> `00badc84` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00badc88"></a> `00badc88` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00badc8c"></a> `00badc8c` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00badc90"></a> `00badc90` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badc94"></a> `00badc94` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00badc98"></a> `00badc98` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00badc9c"></a> `00badc9c` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00badca0"></a> `00badca0` | `22 01 00 b4` | cbz x2,0x00badcc4 | `CONDITIONAL_JUMP`
<a id="insn-00badca4"></a> `00badca4` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00badca8"></a> `00badca8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00badcac"></a> `00badcac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00badcb0"></a> `00badcb0` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00badcb4"></a> `00badcb4` | `fb bb 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00badcb8"></a> `00badcb8` | `60 00 00 34` | cbz w0,0x00badcc4 | `CONDITIONAL_JUMP`
<a id="insn-00badcbc"></a> `00badcbc` | `80 00 f8 37` | tbnz w0,#0x1f,0x00badccc | `CONDITIONAL_JUMP`
<a id="insn-00badcc0"></a> `00badcc0` | `04 00 00 14` | b 0x00badcd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00badcc4"></a> `00badcc4` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00badcc8"></a> `00badcc8` | `42 00 00 54` | b.cs 0x00badcd0 | `CONDITIONAL_JUMP`
<a id="insn-00badccc"></a> `00badccc` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00badcd0"></a> `00badcd0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00badcd4"></a> `00badcd4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00badcd8"></a> `00badcd8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00badcdc"></a> `00badcdc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00badce0"></a> `00badce0` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00badce4"></a> `00badce4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00badbd4`](#insn-00badbd4) 範囲 `[['00badbd4', '00badbf3']]`
  - `CONDITIONAL_JUMP` [`00badbf0`](#insn-00badbf0) → [`00badccc`](#insn-00badccc)
  - `FALL_THROUGH` [`00badbf0`](#insn-00badbf0) → [`00badbf4`](#insn-00badbf4)
- ブロック [`00badbf4`](#insn-00badbf4) 範囲 `[['00badbf4', '00badc13']]`
  - `UNCONDITIONAL_JUMP` [`00badc10`](#insn-00badc10) → [`00badc38`](#insn-00badc38)
- ブロック [`00badc14`](#insn-00badc14) 範囲 `[['00badc14', '00badc17']]`
  - `FALL_THROUGH` [`00badc14`](#insn-00badc14) → [`00badc18`](#insn-00badc18)
- ブロック [`00badc18`](#insn-00badc18) 範囲 `[['00badc18', '00badc23']]`
  - `FALL_THROUGH` [`00badc20`](#insn-00badc20) → [`00badc24`](#insn-00badc24)
- ブロック [`00badc24`](#insn-00badc24) 範囲 `[['00badc24', '00badc37']]`
  - `CONDITIONAL_JUMP` [`00badc34`](#insn-00badc34) → [`00badc78`](#insn-00badc78)
  - `FALL_THROUGH` [`00badc34`](#insn-00badc34) → [`00badc38`](#insn-00badc38)
- ブロック [`00badc38`](#insn-00badc38) 範囲 `[['00badc38', '00badc53']]`
  - `FALL_THROUGH` [`00badc50`](#insn-00badc50) → [`00badc54`](#insn-00badc54)
- ブロック [`00badc54`](#insn-00badc54) 範囲 `[['00badc54', '00badc5b']]`
  - `CONDITIONAL_JUMP` [`00badc58`](#insn-00badc58) → [`00badc14`](#insn-00badc14)
  - `FALL_THROUGH` [`00badc58`](#insn-00badc58) → [`00badc5c`](#insn-00badc5c)
- ブロック [`00badc5c`](#insn-00badc5c) 範囲 `[['00badc5c', '00badc67']]`
  - `FALL_THROUGH` [`00badc64`](#insn-00badc64) → [`00badc68`](#insn-00badc68)
- ブロック [`00badc68`](#insn-00badc68) 範囲 `[['00badc68', '00badc73']]`
  - `CONDITIONAL_JUMP` [`00badc70`](#insn-00badc70) → [`00badc24`](#insn-00badc24)
  - `FALL_THROUGH` [`00badc70`](#insn-00badc70) → [`00badc74`](#insn-00badc74)
- ブロック [`00badc74`](#insn-00badc74) 範囲 `[['00badc74', '00badc77']]`
  - `UNCONDITIONAL_JUMP` [`00badc74`](#insn-00badc74) → [`00badc14`](#insn-00badc14)
- ブロック [`00badc78`](#insn-00badc78) 範囲 `[['00badc78', '00badc7f']]`
  - `CONDITIONAL_JUMP` [`00badc7c`](#insn-00badc7c) → [`00badccc`](#insn-00badccc)
  - `FALL_THROUGH` [`00badc7c`](#insn-00badc7c) → [`00badc80`](#insn-00badc80)
- ブロック [`00badc80`](#insn-00badc80) 範囲 `[['00badc80', '00badca3']]`
  - `CONDITIONAL_JUMP` [`00badca0`](#insn-00badca0) → [`00badcc4`](#insn-00badcc4)
  - `FALL_THROUGH` [`00badca0`](#insn-00badca0) → [`00badca4`](#insn-00badca4)
- ブロック [`00badca4`](#insn-00badca4) 範囲 `[['00badca4', '00badcaf']]`
  - `FALL_THROUGH` [`00badcac`](#insn-00badcac) → [`00badcb0`](#insn-00badcb0)
- ブロック [`00badcb0`](#insn-00badcb0) 範囲 `[['00badcb0', '00badcbb']]`
  - `CONDITIONAL_JUMP` [`00badcb8`](#insn-00badcb8) → [`00badcc4`](#insn-00badcc4)
  - `FALL_THROUGH` [`00badcb8`](#insn-00badcb8) → [`00badcbc`](#insn-00badcbc)
- ブロック [`00badcbc`](#insn-00badcbc) 範囲 `[['00badcbc', '00badcbf']]`
  - `CONDITIONAL_JUMP` [`00badcbc`](#insn-00badcbc) → [`00badccc`](#insn-00badccc)
  - `FALL_THROUGH` [`00badcbc`](#insn-00badcbc) → [`00badcc0`](#insn-00badcc0)
- ブロック [`00badcc0`](#insn-00badcc0) 範囲 `[['00badcc0', '00badcc3']]`
  - `UNCONDITIONAL_JUMP` [`00badcc0`](#insn-00badcc0) → [`00badcd0`](#insn-00badcd0)
- ブロック [`00badcc4`](#insn-00badcc4) 範囲 `[['00badcc4', '00badccb']]`
  - `CONDITIONAL_JUMP` [`00badcc8`](#insn-00badcc8) → [`00badcd0`](#insn-00badcd0)
  - `FALL_THROUGH` [`00badcc8`](#insn-00badcc8) → [`00badccc`](#insn-00badccc)
- ブロック [`00badccc`](#insn-00badccc) 範囲 `[['00badccc', '00badccf']]`
  - `FALL_THROUGH` [`00badccc`](#insn-00badccc) → [`00badcd0`](#insn-00badcd0)
- ブロック [`00badcd0`](#insn-00badcd0) 範囲 `[['00badcd0', '00badcdf']]`
  - `FALL_THROUGH` [`00badcdc`](#insn-00badcdc) → [`00badce0`](#insn-00badce0)
- ブロック [`00badce0`](#insn-00badce0) 範囲 `[['00badce0', '00badce7']]`

## 命令位置別の参照

- [`00badbd4`](#insn-00badbd4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbd8`](#insn-00badbd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbdc`](#insn-00badbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbe0`](#insn-00badbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badbf0`](#insn-00badbf0) → [`00badccc`](#insn-00badccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc10`](#insn-00badc10) → [`00badc38`](#insn-00badc38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc34`](#insn-00badc34) → [`00badc78`](#insn-00badc78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc58`](#insn-00badc58) → [`00badc14`](#insn-00badc14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc6c`](#insn-00badc6c) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00badc70`](#insn-00badc70) → [`00badc24`](#insn-00badc24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc74`](#insn-00badc74) → [`00badc14`](#insn-00badc14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badc7c`](#insn-00badc7c) → [`00badccc`](#insn-00badccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badca0`](#insn-00badca0) → [`00badcc4`](#insn-00badcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcb4`](#insn-00badcb4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00badcb8`](#insn-00badcb8) → [`00badcc4`](#insn-00badcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcbc`](#insn-00badcbc) → [`00badccc`](#insn-00badccc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcc0`](#insn-00badcc0) → [`00badcd0`](#insn-00badcd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcc8`](#insn-00badcc8) → [`00badcd0`](#insn-00badcd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcd4`](#insn-00badcd4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcd8`](#insn-00badcd8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcdc`](#insn-00badcdc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00badbd4`](#insn-00badbd4)

~~~json
{
  "source": "00badbd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbd8`](#insn-00badbd8)

~~~json
{
  "source": "00badbd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbdc`](#insn-00badbdc)

~~~json
{
  "source": "00badbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbe0`](#insn-00badbe0)

~~~json
{
  "source": "00badbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badbf0`](#insn-00badbf0)

~~~json
{
  "source": "00badbf0",
  "target": "00badccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc10`](#insn-00badc10)

~~~json
{
  "source": "00badc10",
  "target": "00badc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc34`](#insn-00badc34)

~~~json
{
  "source": "00badc34",
  "target": "00badc78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc58`](#insn-00badc58)

~~~json
{
  "source": "00badc58",
  "target": "00badc14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc6c`](#insn-00badc6c)

~~~json
{
  "source": "00badc6c",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00badc70`](#insn-00badc70)

~~~json
{
  "source": "00badc70",
  "target": "00badc24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc74`](#insn-00badc74)

~~~json
{
  "source": "00badc74",
  "target": "00badc14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badc7c`](#insn-00badc7c)

~~~json
{
  "source": "00badc7c",
  "target": "00badccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badca0`](#insn-00badca0)

~~~json
{
  "source": "00badca0",
  "target": "00badcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcb4`](#insn-00badcb4)

~~~json
{
  "source": "00badcb4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00badcb8`](#insn-00badcb8)

~~~json
{
  "source": "00badcb8",
  "target": "00badcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcbc`](#insn-00badcbc)

~~~json
{
  "source": "00badcbc",
  "target": "00badccc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcc0`](#insn-00badcc0)

~~~json
{
  "source": "00badcc0",
  "target": "00badcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcc8`](#insn-00badcc8)

~~~json
{
  "source": "00badcc8",
  "target": "00badcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcd4`](#insn-00badcd4)

~~~json
{
  "source": "00badcd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcd8`](#insn-00badcd8)

~~~json
{
  "source": "00badcd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcdc`](#insn-00badcdc)

~~~json
{
  "source": "00badcdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

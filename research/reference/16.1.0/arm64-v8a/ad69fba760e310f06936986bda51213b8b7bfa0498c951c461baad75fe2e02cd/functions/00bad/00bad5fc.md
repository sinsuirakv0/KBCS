# 00bad5fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba9cc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-4ccdbc5509864940028953211bb1c250)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bad5fc",
  "name": "_ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a345a9e03f527bc5ac549cb7a4030fadce2734eb8c31c9a116c621dd0f3d4d21",
  "source_text_sha256": "a345a9e03f527bc5ac549cb7a4030fadce2734eb8c31c9a116c621dd0f3d4d21",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bad5fc",
        "00bad70f"
      ]
    ],
    "bytes_sha256": "d90dd987ca60df6e0d399ab80de90610e0f1baca2681e59bd869b17e203bb427",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c616c0](../00c61/00c616c0.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2985 bytes

~~~c

long * _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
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
                    /* try { // try from 00bad620 to 00cad62b has its CatchHandler @ 00bad75c */
    uVar3 = *(ulong *)(param_2 + 8);
    __s2 = *(byte **)(param_2 + 0x10);
    plVar9 = plVar8;
    if ((*param_2 & 1) == 0) {
      __s2 = param_2 + 1;
      uVar3 = (ulong)(*param_2 >> 1);
    }
    do {
      bVar4 = *(byte *)(plVar10 + 4);
                    /* try { // try from 00bad668 to 00cad673 has its CatchHandler @ 00bad72c */
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00bad63c:
                    /* try { // try from 00bad644 to 00cad64f has its CatchHandler @ 00bad744 */
        uVar5 = (uint)(uVar3 < uVar1);
        if (uVar1 < uVar3) {
          uVar5 = 0xffffffff;
        }
      }
      else {
        pvVar7 = (void *)plVar10[6];
                    /* try { // try from 00bad688 to 00cad693 has its CatchHandler @ 00bad728 */
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar10 + 0x21);
        }
                    /* try { // try from 00bad694 to 00cad69f has its CatchHandler @ 00bad724 */
        uVar5 = memcmp(pvVar7,__s2,sVar2);
        if (uVar5 == 0) goto LAB_00bad63c;
      }
      if ((int)uVar5 >= 0) {
        plVar9 = plVar10;
      }
      plVar10 = (long *)plVar10[(int)uVar5 < 0];
    } while (plVar10 != (long *)0x0);
                    /* try { // try from 00bad6a0 to 00cad6cf has its CatchHandler @ 00bad768 */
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
                    /* try { // try from 00bad6d0 to 00cad6eb has its CatchHandler @ 00bad764 */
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
                    /* try { // try from 00bad6ec to 00cad7ab has its CatchHandler @ 00bad5b4 */
      if (uVar1 <= uVar3) {
        return plVar9;
      }
    }
  }
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bad5fc"></a> `00bad5fc` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bad600"></a> `00bad600` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bad604"></a> `00bad604` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bad608"></a> `00bad608` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bad60c"></a> `00bad60c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bad610"></a> `00bad610` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bad614"></a> `00bad614` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00bad618"></a> `00bad618` | `f7 06 00 b4` | cbz x23,0x00bad6f4 | `CONDITIONAL_JUMP`
<a id="insn-00bad61c"></a> `00bad61c` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00bad620"></a> `00bad620` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bad624"></a> `00bad624` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bad628"></a> `00bad628` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bad62c"></a> `00bad62c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bad630"></a> `00bad630` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bad634"></a> `00bad634` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00bad638"></a> `00bad638` | `0a 00 00 14` | b 0x00bad660 | `UNCONDITIONAL_JUMP`
<a id="insn-00bad63c"></a> `00bad63c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bad640"></a> `00bad640` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bad644"></a> `00bad644` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00bad648"></a> `00bad648` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00bad64c"></a> `00bad64c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bad650"></a> `00bad650` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00bad654"></a> `00bad654` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00bad658"></a> `00bad658` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bad65c"></a> `00bad65c` | `37 02 00 b4` | cbz x23,0x00bad6a0 | `CONDITIONAL_JUMP`
<a id="insn-00bad660"></a> `00bad660` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00bad664"></a> `00bad664` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bad668"></a> `00bad668` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bad66c"></a> `00bad66c` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad670"></a> `00bad670` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad674"></a> `00bad674` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bad678"></a> `00bad678` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bad67c"></a> `00bad67c` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00bad680"></a> `00bad680` | `e2 fd ff b4` | cbz x2,0x00bad63c | `CONDITIONAL_JUMP`
<a id="insn-00bad684"></a> `00bad684` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bad688"></a> `00bad688` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad68c"></a> `00bad68c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bad690"></a> `00bad690` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bad694"></a> `00bad694` | `83 bd 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad698"></a> `00bad698` | `a0 fd ff 35` | cbnz w0,0x00bad64c | `CONDITIONAL_JUMP`
<a id="insn-00bad69c"></a> `00bad69c` | `e8 ff ff 17` | b 0x00bad63c | `UNCONDITIONAL_JUMP`
<a id="insn-00bad6a0"></a> `00bad6a0` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bad6a4"></a> `00bad6a4` | `80 02 00 54` | b.eq 0x00bad6f4 | `CONDITIONAL_JUMP`
<a id="insn-00bad6a8"></a> `00bad6a8` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00bad6ac"></a> `00bad6ac` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00bad6b0"></a> `00bad6b0` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00bad6b4"></a> `00bad6b4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad6b8"></a> `00bad6b8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad6bc"></a> `00bad6bc` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bad6c0"></a> `00bad6c0` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00bad6c4"></a> `00bad6c4` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00bad6c8"></a> `00bad6c8` | `22 01 00 b4` | cbz x2,0x00bad6ec | `CONDITIONAL_JUMP`
<a id="insn-00bad6cc"></a> `00bad6cc` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bad6d0"></a> `00bad6d0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bad6d4"></a> `00bad6d4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bad6d8"></a> `00bad6d8` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00bad6dc"></a> `00bad6dc` | `71 bd 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bad6e0"></a> `00bad6e0` | `60 00 00 34` | cbz w0,0x00bad6ec | `CONDITIONAL_JUMP`
<a id="insn-00bad6e4"></a> `00bad6e4` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bad6f4 | `CONDITIONAL_JUMP`
<a id="insn-00bad6e8"></a> `00bad6e8` | `04 00 00 14` | b 0x00bad6f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bad6ec"></a> `00bad6ec` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00bad6f0"></a> `00bad6f0` | `42 00 00 54` | b.cs 0x00bad6f8 | `CONDITIONAL_JUMP`
<a id="insn-00bad6f4"></a> `00bad6f4` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bad6f8"></a> `00bad6f8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bad6fc"></a> `00bad6fc` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bad700"></a> `00bad700` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bad704"></a> `00bad704` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bad708"></a> `00bad708` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bad70c"></a> `00bad70c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bad5fc`](#insn-00bad5fc) 範囲 `[['00bad5fc', '00bad61b']]`
  - `CONDITIONAL_JUMP` [`00bad618`](#insn-00bad618) → [`00bad6f4`](#insn-00bad6f4)
  - `FALL_THROUGH` [`00bad618`](#insn-00bad618) → [`00bad61c`](#insn-00bad61c)
- ブロック [`00bad61c`](#insn-00bad61c) 範囲 `[['00bad61c', '00bad61f']]`
  - `FALL_THROUGH` [`00bad61c`](#insn-00bad61c) → [`00bad620`](#insn-00bad620)
- ブロック [`00bad620`](#insn-00bad620) 範囲 `[['00bad620', '00bad63b']]`
  - `UNCONDITIONAL_JUMP` [`00bad638`](#insn-00bad638) → [`00bad660`](#insn-00bad660)
- ブロック [`00bad63c`](#insn-00bad63c) 範囲 `[['00bad63c', '00bad643']]`
  - `FALL_THROUGH` [`00bad640`](#insn-00bad640) → [`00bad644`](#insn-00bad644)
- ブロック [`00bad644`](#insn-00bad644) 範囲 `[['00bad644', '00bad64b']]`
  - `FALL_THROUGH` [`00bad648`](#insn-00bad648) → [`00bad64c`](#insn-00bad64c)
- ブロック [`00bad64c`](#insn-00bad64c) 範囲 `[['00bad64c', '00bad65f']]`
  - `CONDITIONAL_JUMP` [`00bad65c`](#insn-00bad65c) → [`00bad6a0`](#insn-00bad6a0)
  - `FALL_THROUGH` [`00bad65c`](#insn-00bad65c) → [`00bad660`](#insn-00bad660)
- ブロック [`00bad660`](#insn-00bad660) 範囲 `[['00bad660', '00bad667']]`
  - `FALL_THROUGH` [`00bad664`](#insn-00bad664) → [`00bad668`](#insn-00bad668)
- ブロック [`00bad668`](#insn-00bad668) 範囲 `[['00bad668', '00bad683']]`
  - `CONDITIONAL_JUMP` [`00bad680`](#insn-00bad680) → [`00bad63c`](#insn-00bad63c)
  - `FALL_THROUGH` [`00bad680`](#insn-00bad680) → [`00bad684`](#insn-00bad684)
- ブロック [`00bad684`](#insn-00bad684) 範囲 `[['00bad684', '00bad687']]`
  - `FALL_THROUGH` [`00bad684`](#insn-00bad684) → [`00bad688`](#insn-00bad688)
- ブロック [`00bad688`](#insn-00bad688) 範囲 `[['00bad688', '00bad693']]`
  - `FALL_THROUGH` [`00bad690`](#insn-00bad690) → [`00bad694`](#insn-00bad694)
- ブロック [`00bad694`](#insn-00bad694) 範囲 `[['00bad694', '00bad69b']]`
  - `CONDITIONAL_JUMP` [`00bad698`](#insn-00bad698) → [`00bad64c`](#insn-00bad64c)
  - `FALL_THROUGH` [`00bad698`](#insn-00bad698) → [`00bad69c`](#insn-00bad69c)
- ブロック [`00bad69c`](#insn-00bad69c) 範囲 `[['00bad69c', '00bad69f']]`
  - `UNCONDITIONAL_JUMP` [`00bad69c`](#insn-00bad69c) → [`00bad63c`](#insn-00bad63c)
- ブロック [`00bad6a0`](#insn-00bad6a0) 範囲 `[['00bad6a0', '00bad6a7']]`
  - `CONDITIONAL_JUMP` [`00bad6a4`](#insn-00bad6a4) → [`00bad6f4`](#insn-00bad6f4)
  - `FALL_THROUGH` [`00bad6a4`](#insn-00bad6a4) → [`00bad6a8`](#insn-00bad6a8)
- ブロック [`00bad6a8`](#insn-00bad6a8) 範囲 `[['00bad6a8', '00bad6cb']]`
  - `CONDITIONAL_JUMP` [`00bad6c8`](#insn-00bad6c8) → [`00bad6ec`](#insn-00bad6ec)
  - `FALL_THROUGH` [`00bad6c8`](#insn-00bad6c8) → [`00bad6cc`](#insn-00bad6cc)
- ブロック [`00bad6cc`](#insn-00bad6cc) 範囲 `[['00bad6cc', '00bad6cf']]`
  - `FALL_THROUGH` [`00bad6cc`](#insn-00bad6cc) → [`00bad6d0`](#insn-00bad6d0)
- ブロック [`00bad6d0`](#insn-00bad6d0) 範囲 `[['00bad6d0', '00bad6e3']]`
  - `CONDITIONAL_JUMP` [`00bad6e0`](#insn-00bad6e0) → [`00bad6ec`](#insn-00bad6ec)
  - `FALL_THROUGH` [`00bad6e0`](#insn-00bad6e0) → [`00bad6e4`](#insn-00bad6e4)
- ブロック [`00bad6e4`](#insn-00bad6e4) 範囲 `[['00bad6e4', '00bad6e7']]`
  - `CONDITIONAL_JUMP` [`00bad6e4`](#insn-00bad6e4) → [`00bad6f4`](#insn-00bad6f4)
  - `FALL_THROUGH` [`00bad6e4`](#insn-00bad6e4) → [`00bad6e8`](#insn-00bad6e8)
- ブロック [`00bad6e8`](#insn-00bad6e8) 範囲 `[['00bad6e8', '00bad6eb']]`
  - `UNCONDITIONAL_JUMP` [`00bad6e8`](#insn-00bad6e8) → [`00bad6f8`](#insn-00bad6f8)
- ブロック [`00bad6ec`](#insn-00bad6ec) 範囲 `[['00bad6ec', '00bad6f3']]`
  - `CONDITIONAL_JUMP` [`00bad6f0`](#insn-00bad6f0) → [`00bad6f8`](#insn-00bad6f8)
  - `FALL_THROUGH` [`00bad6f0`](#insn-00bad6f0) → [`00bad6f4`](#insn-00bad6f4)
- ブロック [`00bad6f4`](#insn-00bad6f4) 範囲 `[['00bad6f4', '00bad6f7']]`
  - `FALL_THROUGH` [`00bad6f4`](#insn-00bad6f4) → [`00bad6f8`](#insn-00bad6f8)
- ブロック [`00bad6f8`](#insn-00bad6f8) 範囲 `[['00bad6f8', '00bad70f']]`

## 命令位置別の参照

- [`00bad5fc`](#insn-00bad5fc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad600`](#insn-00bad600) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad604`](#insn-00bad604) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad608`](#insn-00bad608) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad618`](#insn-00bad618) → [`00bad6f4`](#insn-00bad6f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad638`](#insn-00bad638) → [`00bad660`](#insn-00bad660) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad65c`](#insn-00bad65c) → [`00bad6a0`](#insn-00bad6a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad680`](#insn-00bad680) → [`00bad63c`](#insn-00bad63c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad694`](#insn-00bad694) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bad698`](#insn-00bad698) → [`00bad64c`](#insn-00bad64c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad69c`](#insn-00bad69c) → [`00bad63c`](#insn-00bad63c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6a4`](#insn-00bad6a4) → [`00bad6f4`](#insn-00bad6f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6c8`](#insn-00bad6c8) → [`00bad6ec`](#insn-00bad6ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6dc`](#insn-00bad6dc) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bad6e0`](#insn-00bad6e0) → [`00bad6ec`](#insn-00bad6ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6e4`](#insn-00bad6e4) → [`00bad6f4`](#insn-00bad6f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6e8`](#insn-00bad6e8) → [`00bad6f8`](#insn-00bad6f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6f0`](#insn-00bad6f0) → [`00bad6f8`](#insn-00bad6f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad6fc`](#insn-00bad6fc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad700`](#insn-00bad700) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bad704`](#insn-00bad704) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bad5fc`](#insn-00bad5fc)

~~~json
{
  "source": "00bad5fc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad600`](#insn-00bad600)

~~~json
{
  "source": "00bad600",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad604`](#insn-00bad604)

~~~json
{
  "source": "00bad604",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad608`](#insn-00bad608)

~~~json
{
  "source": "00bad608",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad618`](#insn-00bad618)

~~~json
{
  "source": "00bad618",
  "target": "00bad6f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad638`](#insn-00bad638)

~~~json
{
  "source": "00bad638",
  "target": "00bad660",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad65c`](#insn-00bad65c)

~~~json
{
  "source": "00bad65c",
  "target": "00bad6a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad680`](#insn-00bad680)

~~~json
{
  "source": "00bad680",
  "target": "00bad63c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad694`](#insn-00bad694)

~~~json
{
  "source": "00bad694",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad698`](#insn-00bad698)

~~~json
{
  "source": "00bad698",
  "target": "00bad64c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad69c`](#insn-00bad69c)

~~~json
{
  "source": "00bad69c",
  "target": "00bad63c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6a4`](#insn-00bad6a4)

~~~json
{
  "source": "00bad6a4",
  "target": "00bad6f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6c8`](#insn-00bad6c8)

~~~json
{
  "source": "00bad6c8",
  "target": "00bad6ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6dc`](#insn-00bad6dc)

~~~json
{
  "source": "00bad6dc",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bad6e0`](#insn-00bad6e0)

~~~json
{
  "source": "00bad6e0",
  "target": "00bad6ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6e4`](#insn-00bad6e4)

~~~json
{
  "source": "00bad6e4",
  "target": "00bad6f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6e8`](#insn-00bad6e8)

~~~json
{
  "source": "00bad6e8",
  "target": "00bad6f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6f0`](#insn-00bad6f0)

~~~json
{
  "source": "00bad6f0",
  "target": "00bad6f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad6fc`](#insn-00bad6fc)

~~~json
{
  "source": "00bad6fc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad700`](#insn-00bad700)

~~~json
{
  "source": "00bad700",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bad704`](#insn-00bad704)

~~~json
{
  "source": "00bad704",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

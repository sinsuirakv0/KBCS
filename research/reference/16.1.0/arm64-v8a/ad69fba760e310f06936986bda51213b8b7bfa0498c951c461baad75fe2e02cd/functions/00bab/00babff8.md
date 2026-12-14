# 00babff8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba86bc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba86bc.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-121f261474ea12ef696e0bc14b0c61c2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00babff8",
  "name": "_ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl",
  "size": 1228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a68769f9892195dc9c60ae6b95dcff3cfce799409c82662025a4524b24bddfae",
  "source_text_sha256": "a68769f9892195dc9c60ae6b95dcff3cfce799409c82662025a4524b24bddfae",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00babff8",
        "00bac4c3"
      ]
    ],
    "bytes_sha256": "41facae38ed789896624fec95849fc85815c7725ab7a206f989398af1569c92a",
    "instruction_count": 307,
    "instruction_bytes": 1228,
    "body_bytes": 1228,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61740](../00c61/00c61740.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)
- [00c61740](../00c61/00c61740.md)
- [00c617d0](../00c61/00c617d0.md)
- [00c61870](../00c61/00c61870.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 9745 bytes

~~~c

void _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
               (uint *param_1,uint *param_2,long *param_3,ulong param_4,uint *param_5,long param_6)

{
  long lVar1;
  uint *puVar2;
  uint *puVar3;
  uint *puVar4;
  uint *puVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  uint uVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  uint uVar12;
  bool bVar13;
  int iVar14;
  int *piVar15;
  ulong uVar16;
  uint *puVar17;
  uint *puVar18;
  int *piVar19;
  ulong uVar20;
  long lVar21;
  ulong uVar22;
  long lVar23;
  long lVar24;
  undefined8 uVar25;
  undefined8 uVar26;
  undefined8 uVar27;
  
  if (1 < param_4) {
    if (param_4 == 2) {
      uVar10 = param_2[-1];
      uVar8 = *param_1;
      lVar21 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
      piVar19 = (int *)(lVar21 - (ulong)uVar10);
      piVar15 = (int *)(lVar21 - (ulong)uVar8);
      puVar18 = (uint *)((long)piVar19 + (ulong)*(ushort *)((long)piVar19 + (4 - (long)*piVar19)));
      puVar17 = (uint *)((long)piVar15 + (ulong)*(ushort *)((long)piVar15 + (4 - (long)*piVar15)));
      puVar18 = (uint *)((long)puVar18 + (ulong)*puVar18);
      puVar17 = (uint *)((long)puVar17 + (ulong)*puVar17);
      uVar11 = *puVar18;
      uVar12 = *puVar17;
      uVar9 = uVar12;
      if (uVar11 <= uVar12) {
        uVar9 = uVar11;
      }
      iVar14 = memcmp(puVar18 + 1,puVar17 + 1,(ulong)uVar9);
      bVar13 = uVar11 < uVar12;
      if (iVar14 != 0) {
        bVar13 = iVar14 < 0;
      }
      if (bVar13) {
        *param_1 = uVar10;
        param_2[-1] = uVar8;
      }
    }
    else if ((long)param_4 < 0x81) {
      if ((param_1 != param_2) && (puVar18 = param_1 + 1, puVar18 != param_2)) {
                    /* try { // try from 00bac0e0 to 00cac17f has its CatchHandler @ 00bac810 */
        lVar21 = 0;
        do {
          uVar9 = *puVar18;
          puVar17 = param_1;
          if (puVar18 != param_1) {
            lVar1 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
            piVar15 = (int *)(lVar1 - (ulong)uVar9);
            lVar23 = lVar21;
            do {
              uVar12 = *(uint *)((long)param_1 + lVar23);
              piVar19 = (int *)(lVar1 - (ulong)uVar12);
              puVar2 = (uint *)((long)piVar15 +
                               (ulong)*(ushort *)((long)piVar15 + (4 - (long)*piVar15)));
              puVar3 = (uint *)((long)piVar19 +
                               (ulong)*(ushort *)((long)piVar19 + (4 - (long)*piVar19)));
              puVar2 = (uint *)((long)puVar2 + (ulong)*puVar2);
              uVar10 = *puVar2;
              puVar3 = (uint *)((long)puVar3 + (ulong)*puVar3);
              uVar11 = *puVar3;
              uVar8 = uVar11;
              if (uVar10 <= uVar11) {
                uVar8 = uVar10;
              }
              iVar14 = memcmp(puVar2 + 1,puVar3 + 1,(ulong)uVar8);
              bVar13 = uVar10 < uVar11;
              if (iVar14 != 0) {
                bVar13 = iVar14 < 0;
              }
              if (!bVar13) {
                puVar17 = (uint *)((long)param_1 + lVar23 + 4);
                break;
              }
              lVar24 = lVar23 + -4;
              *(uint *)((long)param_1 + lVar23 + 4) = uVar12;
              lVar23 = lVar24;
            } while (lVar24 != -4);
          }
          puVar18 = puVar18 + 1;
          lVar21 = lVar21 + 4;
          *puVar17 = uVar9;
        } while (puVar18 != param_2);
      }
    }
    else {
      uVar22 = param_4 >> 1;
      puVar18 = param_1 + uVar22;
      if (param_6 < (long)param_4) {
        _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                  (param_1,puVar18,param_3,uVar22,param_5,param_6);
        _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                  (puVar18,param_2,param_3,param_4 - uVar22,param_5,param_6);
                    /* try { // try from 00bac220 to 00cac22b has its CatchHandler @ 00bac8e4 */
        _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeEl
                  (param_1,puVar18,param_2,param_3,uVar22,param_4 - uVar22,param_5,param_6);
        return;
      }
      _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE
                (param_1,puVar18,param_3,uVar22,param_5);
      puVar2 = param_5 + uVar22;
      _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE
                (puVar18,param_2,param_3,param_4 - uVar22,puVar2);
      puVar3 = param_5 + param_4;
      puVar17 = puVar2;
      puVar18 = param_5;
      do {
        if (puVar17 == puVar3) {
          if (puVar18 == puVar2) {
            return;
          }
          uVar16 = (long)param_5 + (uVar22 * 4 - (long)puVar18) + -4;
          uVar22 = (uVar16 >> 2) + 1;
          if ((7 < uVar22) &&
             ((uVar16 = uVar16 & 0xfffffffffffffffc, (uint *)((long)puVar18 + uVar16 + 4) <= param_1
              || ((uint *)((long)param_1 + uVar16 + 4) <= puVar18)))) {
                    /* try { // try from 00bac450 to 00cac457 has its CatchHandler @ 00bac8e0 */
            uVar20 = uVar22 & 0x7ffffffffffffff8;
                    /* try { // try from 00bac458 to 00cac4cb has its CatchHandler @ 00babf0c */
            lVar21 = 0;
            uVar16 = uVar20;
            do {
              puVar6 = (undefined8 *)((long)puVar18 + lVar21);
              uVar25 = *puVar6;
              uVar27 = puVar6[3];
              uVar26 = puVar6[2];
              puVar7 = (undefined8 *)((long)param_1 + lVar21);
              uVar16 = uVar16 - 8;
              lVar21 = lVar21 + 0x20;
              puVar7[1] = puVar6[1];
              *puVar7 = uVar25;
              puVar7[3] = uVar27;
              puVar7[2] = uVar26;
            } while (uVar16 != 0);
            puVar18 = puVar18 + uVar20;
            param_1 = param_1 + (uVar22 & 0x3ffffffffffffff8);
            if (uVar22 == uVar20) {
              return;
            }
          }
          do {
            puVar17 = puVar18 + 1;
            *param_1 = *puVar18;
            puVar18 = puVar17;
            param_1 = param_1 + 1;
          } while (puVar2 != puVar17);
          return;
        }
        uVar8 = *puVar17;
        uVar10 = *puVar18;
        lVar21 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
        piVar19 = (int *)(lVar21 - (ulong)uVar8);
        piVar15 = (int *)(lVar21 - (ulong)uVar10);
        puVar4 = (uint *)((long)piVar19 + (ulong)*(ushort *)((long)piVar19 + (4 - (long)*piVar19)));
        puVar5 = (uint *)((long)piVar15 + (ulong)*(ushort *)((long)piVar15 + (4 - (long)*piVar15)));
        puVar4 = (uint *)((long)puVar4 + (ulong)*puVar4);
        puVar5 = (uint *)((long)puVar5 + (ulong)*puVar5);
        uVar11 = *puVar4;
        uVar12 = *puVar5;
        uVar9 = uVar12;
        if (uVar11 <= uVar12) {
          uVar9 = uVar11;
        }
        iVar14 = memcmp(puVar4 + 1,puVar5 + 1,(ulong)uVar9);
        bVar13 = uVar11 < uVar12;
                    /* try { // try from 00bac328 to 00cac333 has its CatchHandler @ 00bac8e0 */
        if (iVar14 != 0) {
          bVar13 = iVar14 < 0;
        }
        if (bVar13) {
          *param_1 = uVar8;
          puVar17 = puVar17 + 1;
        }
        else {
          puVar18 = puVar18 + 1;
          *param_1 = uVar10;
        }
        param_1 = param_1 + 1;
      } while (puVar18 != puVar2);
      if (puVar17 == puVar3) {
        return;
      }
      uVar16 = (long)param_5 + (param_4 * 4 - (long)puVar17) + -4;
                    /* try { // try from 00bac394 to 00cac39b has its CatchHandler @ 00bac8e4 */
      uVar22 = (uVar16 >> 2) + 1;
                    /* try { // try from 00bac39c to 00cac40b has its CatchHandler @ 00babf0c */
      if ((7 < uVar22) &&
         ((uVar16 = uVar16 & 0xfffffffffffffffc, (uint *)((long)puVar17 + uVar16 + 4) <= param_1 ||
          ((uint *)((long)param_1 + uVar16 + 4) <= puVar17)))) {
                    /* try { // try from 00bac40c to 00cac41f has its CatchHandler @ 00bac748 */
        uVar20 = uVar22 & 0x7ffffffffffffff8;
        lVar21 = 0;
        uVar16 = uVar20;
        do {
          puVar6 = (undefined8 *)((long)puVar17 + lVar21);
          uVar25 = *puVar6;
          uVar27 = puVar6[3];
          uVar26 = puVar6[2];
          puVar7 = (undefined8 *)((long)param_1 + lVar21);
          uVar16 = uVar16 - 8;
          lVar21 = lVar21 + 0x20;
          puVar7[1] = puVar6[1];
          *puVar7 = uVar25;
          puVar7[3] = uVar27;
          puVar7[2] = uVar26;
        } while (uVar16 != 0);
        puVar17 = puVar17 + uVar20;
        param_1 = param_1 + (uVar22 & 0x3ffffffffffffff8);
        if (uVar22 == uVar20) {
          return;
        }
      }
      do {
        puVar18 = puVar17 + 1;
        *param_1 = *puVar17;
        puVar17 = puVar18;
        param_1 = param_1 + 1;
      } while (puVar3 != puVar18);
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00babff8"></a> `00babff8` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00babffc"></a> `00babffc` | `fc 6f 02 a9` | stp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bac000"></a> `00bac000` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bac004"></a> `00bac004` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bac008"></a> `00bac008` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bac00c"></a> `00bac00c` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bac010"></a> `00bac010` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bac014"></a> `00bac014` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bac018"></a> `00bac018` | `7f 08 00 f1` | cmp x3,#0x2 | `FALL_THROUGH`
<a id="insn-00bac01c"></a> `00bac01c` | `e4 0b 01 a9` | stp x4,x2,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bac020"></a> `00bac020` | `23 24 00 54` | b.cc 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac024"></a> `00bac024` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bac028"></a> `00bac028` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bac02c"></a> `00bac02c` | `a1 04 00 54` | b.ne 0x00bac0c0 | `CONDITIONAL_JUMP`
<a id="insn-00bac030"></a> `00bac030` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bac034"></a> `00bac034` | `b4 c2 5f b8` | ldur w20,[x21, #-0x4] | `FALL_THROUGH`
<a id="insn-00bac038"></a> `00bac038` | `76 02 40 b9` | ldr w22,[x19] | `FALL_THROUGH`
<a id="insn-00bac03c"></a> `00bac03c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bac040"></a> `00bac040` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bac044"></a> `00bac044` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bac048"></a> `00bac048` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00bac04c"></a> `00bac04c` | `09 01 14 cb` | sub x9,x8,x20 | `FALL_THROUGH`
<a id="insn-00bac050"></a> `00bac050` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00bac054"></a> `00bac054` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00bac058"></a> `00bac058` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00bac05c"></a> `00bac05c` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac060"></a> `00bac060` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac064"></a> `00bac064` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00bac068"></a> `00bac068` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00bac06c"></a> `00bac06c` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac070"></a> `00bac070` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac074"></a> `00bac074` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00bac078"></a> `00bac078` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00bac07c"></a> `00bac07c` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac080"></a> `00bac080` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac084"></a> `00bac084` | `17 44 40 b8` | ldr w23,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00bac088"></a> `00bac088` | `38 44 40 b8` | ldr w24,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00bac08c"></a> `00bac08c` | `1f 03 17 6b` | cmp w24,w23 | `FALL_THROUGH`
<a id="insn-00bac090"></a> `00bac090` | `02 33 97 1a` | csel w2,w24,w23,cc | `FALL_THROUGH`
<a id="insn-00bac094"></a> `00bac094` | `03 c3 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bac098"></a> `00bac098` | `ff 02 18 6b` | cmp w23,w24 | `FALL_THROUGH`
<a id="insn-00bac09c"></a> `00bac09c` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bac0a0"></a> `00bac0a0` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bac0a4"></a> `00bac0a4` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00bac0a8"></a> `00bac0a8` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00bac0ac"></a> `00bac0ac` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bac0b0"></a> `00bac0b0` | `a1 1f 00 54` | b.ne 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac0b4"></a> `00bac0b4` | `74 02 00 b9` | str w20,[x19] | `FALL_THROUGH`
<a id="insn-00bac0b8"></a> `00bac0b8` | `b6 c2 1f b8` | stur w22,[x21, #-0x4] | `FALL_THROUGH`
<a id="insn-00bac0bc"></a> `00bac0bc` | `fa 00 00 14` | b 0x00bac4a4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac0c0"></a> `00bac0c0` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-00bac0c4"></a> `00bac0c4` | `7f 00 02 f1` | cmp x3,#0x80 | `FALL_THROUGH`
<a id="insn-00bac0c8"></a> `00bac0c8` | `8c 07 00 54` | b.gt 0x00bac1b8 | `CONDITIONAL_JUMP`
<a id="insn-00bac0cc"></a> `00bac0cc` | `7f 02 15 eb` | cmp x19,x21 | `FALL_THROUGH`
<a id="insn-00bac0d0"></a> `00bac0d0` | `a0 1e 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac0d4"></a> `00bac0d4` | `76 12 00 91` | add x22,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00bac0d8"></a> `00bac0d8` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00bac0dc"></a> `00bac0dc` | `40 1e 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac0e0"></a> `00bac0e0` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00bac0e4"></a> `00bac0e4` | `f5 07 00 f9` | str x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bac0e8"></a> `00bac0e8` | `09 00 00 14` | b 0x00bac10c | `UNCONDITIONAL_JUMP`
<a id="insn-00bac0ec"></a> `00bac0ec` | `68 02 1b 8b` | add x8,x19,x27 | `FALL_THROUGH`
<a id="insn-00bac0f0"></a> `00bac0f0` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bac0f4"></a> `00bac0f4` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bac0f8"></a> `00bac0f8` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00bac0fc"></a> `00bac0fc` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00bac100"></a> `00bac100` | `f7 12 00 91` | add x23,x23,#0x4 | `FALL_THROUGH`
<a id="insn-00bac104"></a> `00bac104` | `18 01 00 b9` | str w24,[x8] | `FALL_THROUGH`
<a id="insn-00bac108"></a> `00bac108` | `e0 1c 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac10c"></a> `00bac10c` | `d8 02 40 b9` | ldr w24,[x22] | `FALL_THROUGH`
<a id="insn-00bac110"></a> `00bac110` | `df 02 13 eb` | cmp x22,x19 | `FALL_THROUGH`
<a id="insn-00bac114"></a> `00bac114` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bac118"></a> `00bac118` | `00 ff ff 54` | b.eq 0x00bac0f8 | `CONDITIONAL_JUMP`
<a id="insn-00bac11c"></a> `00bac11c` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bac120"></a> `00bac120` | `fb 03 17 aa` | mov x27,x23 | `FALL_THROUGH`
<a id="insn-00bac124"></a> `00bac124` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bac128"></a> `00bac128` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bac12c"></a> `00bac12c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bac130"></a> `00bac130` | `39 01 08 8b` | add x25,x9,x8 | `FALL_THROUGH`
<a id="insn-00bac134"></a> `00bac134` | `3a 03 18 cb` | sub x26,x25,x24 | `FALL_THROUGH`
<a id="insn-00bac138"></a> `00bac138` | `7c 6a 7b b8` | ldr w28,[x19, x27, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bac13c"></a> `00bac13c` | `48 03 80 b9` | ldrsw x8,[x26] | `FALL_THROUGH`
<a id="insn-00bac140"></a> `00bac140` | `29 03 1c cb` | sub x9,x25,x28 | `FALL_THROUGH`
<a id="insn-00bac144"></a> `00bac144` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00bac148"></a> `00bac148` | `48 03 08 cb` | sub x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00bac14c"></a> `00bac14c` | `08 09 40 79` | ldrh w8,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00bac150"></a> `00bac150` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac154"></a> `00bac154` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00bac158"></a> `00bac158` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00bac15c"></a> `00bac15c` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00bac160"></a> `00bac160` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac164"></a> `00bac164` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00bac168"></a> `00bac168` | `00 01 0b 8b` | add x0,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac16c"></a> `00bac16c` | `14 44 40 b8` | ldr w20,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00bac170"></a> `00bac170` | `21 01 0a 8b` | add x1,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac174"></a> `00bac174` | `35 44 40 b8` | ldr w21,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00bac178"></a> `00bac178` | `bf 02 14 6b` | cmp w21,w20 | `FALL_THROUGH`
<a id="insn-00bac17c"></a> `00bac17c` | `a2 32 94 1a` | csel w2,w21,w20,cc | `FALL_THROUGH`
<a id="insn-00bac180"></a> `00bac180` | `c8 c2 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bac184"></a> `00bac184` | `9f 02 15 6b` | cmp w20,w21 | `FALL_THROUGH`
<a id="insn-00bac188"></a> `00bac188` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bac18c"></a> `00bac18c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bac190"></a> `00bac190` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00bac194"></a> `00bac194` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00bac198"></a> `00bac198` | `a8 fa 07 36` | tbz w8,#0x0,0x00bac0ec | `CONDITIONAL_JUMP`
<a id="insn-00bac19c"></a> `00bac19c` | `68 02 1b 8b` | add x8,x19,x27 | `FALL_THROUGH`
<a id="insn-00bac1a0"></a> `00bac1a0` | `7b 13 00 d1` | sub x27,x27,#0x4 | `FALL_THROUGH`
<a id="insn-00bac1a4"></a> `00bac1a4` | `7f 13 00 b1` | cmn x27,#0x4 | `FALL_THROUGH`
<a id="insn-00bac1a8"></a> `00bac1a8` | `1c 05 00 b9` | str w28,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00bac1ac"></a> `00bac1ac` | `61 fc ff 54` | b.ne 0x00bac138 | `CONDITIONAL_JUMP`
<a id="insn-00bac1b0"></a> `00bac1b0` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bac1b4"></a> `00bac1b4` | `d0 ff ff 17` | b 0x00bac0f4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac1b8"></a> `00bac1b8` | `19 ff 41 d3` | lsr x25,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00bac1bc"></a> `00bac1bc` | `7a 0a 19 8b` | add x26,x19,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac1c0"></a> `00bac1c0` | `f6 03 05 aa` | mov x22,x5 | `FALL_THROUGH`
<a id="insn-00bac1c4"></a> `00bac1c4` | `1f 03 05 eb` | cmp x24,x5 | `FALL_THROUGH`
<a id="insn-00bac1c8"></a> `00bac1c8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bac1cc"></a> `00bac1cc` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bac1d0"></a> `00bac1d0` | `ed 03 00 54` | b.le 0x00bac24c | `CONDITIONAL_JUMP`
<a id="insn-00bac1d4"></a> `00bac1d4` | `f7 53 41 a9` | ldp x23,x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bac1d8"></a> `00bac1d8` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00bac1dc"></a> `00bac1dc` | `e5 03 16 aa` | mov x5,x22 | `FALL_THROUGH`
<a id="insn-00bac1e0"></a> `00bac1e0` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bac1e4"></a> `00bac1e4` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bac1e8"></a> `00bac1e8` | `56 d5 02 94` | bl 0x00c61740 | `UNCONDITIONAL_CALL`
<a id="insn-00bac1ec"></a> `00bac1ec` | `18 03 19 cb` | sub x24,x24,x25 | `FALL_THROUGH`
<a id="insn-00bac1f0"></a> `00bac1f0` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00bac1f4"></a> `00bac1f4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bac1f8"></a> `00bac1f8` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bac1fc"></a> `00bac1fc` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00bac200"></a> `00bac200` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bac204"></a> `00bac204` | `e5 03 16 aa` | mov x5,x22 | `FALL_THROUGH`
<a id="insn-00bac208"></a> `00bac208` | `4e d5 02 94` | bl 0x00c61740 | `UNCONDITIONAL_CALL`
<a id="insn-00bac20c"></a> `00bac20c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bac210"></a> `00bac210` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bac214"></a> `00bac214` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bac218"></a> `00bac218` | `e3 03 14 aa` | mov x3,x20 | `FALL_THROUGH`
<a id="insn-00bac21c"></a> `00bac21c` | `e4 03 19 aa` | mov x4,x25 | `FALL_THROUGH`
<a id="insn-00bac220"></a> `00bac220` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-00bac224"></a> `00bac224` | `e6 03 17 aa` | mov x6,x23 | `FALL_THROUGH`
<a id="insn-00bac228"></a> `00bac228` | `e7 03 16 aa` | mov x7,x22 | `FALL_THROUGH`
<a id="insn-00bac22c"></a> `00bac22c` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bac230"></a> `00bac230` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bac234"></a> `00bac234` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bac238"></a> `00bac238` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bac23c"></a> `00bac23c` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bac240"></a> `00bac240` | `fc 6f 42 a9` | ldp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bac244"></a> `00bac244` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bac248"></a> `00bac248` | `62 d5 02 14` | b 0x00c617d0 | `CALL_TERMINATOR`
<a id="insn-00bac24c"></a> `00bac24c` | `f7 53 41 a9` | ldp x23,x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bac250"></a> `00bac250` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00bac254"></a> `00bac254` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bac258"></a> `00bac258` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bac25c"></a> `00bac25c` | `85 d5 02 94` | bl 0x00c61870 | `UNCONDITIONAL_CALL`
<a id="insn-00bac260"></a> `00bac260` | `f6 0a 19 8b` | add x22,x23,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac264"></a> `00bac264` | `03 03 19 cb` | sub x3,x24,x25 | `FALL_THROUGH`
<a id="insn-00bac268"></a> `00bac268` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00bac26c"></a> `00bac26c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bac270"></a> `00bac270` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bac274"></a> `00bac274` | `e4 03 16 aa` | mov x4,x22 | `FALL_THROUGH`
<a id="insn-00bac278"></a> `00bac278` | `f9 03 00 f9` | str x25,[sp] | `FALL_THROUGH`
<a id="insn-00bac27c"></a> `00bac27c` | `7d d5 02 94` | bl 0x00c61870 | `UNCONDITIONAL_CALL`
<a id="insn-00bac280"></a> `00bac280` | `f5 0a 18 8b` | add x21,x23,x24, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac284"></a> `00bac284` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00bac288"></a> `00bac288` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00bac28c"></a> `00bac28c` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00bac290"></a> `00bac290` | `21 01 00 54` | b.ne 0x00bac2b4 | `CONDITIONAL_JUMP`
<a id="insn-00bac294"></a> `00bac294` | `2c 00 00 14` | b 0x00bac344 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac298"></a> `00bac298` | `5a 13 00 91` | add x26,x26,#0x4 | `FALL_THROUGH`
<a id="insn-00bac29c"></a> `00bac29c` | `79 02 00 b9` | str w25,[x19] | `FALL_THROUGH`
<a id="insn-00bac2a0"></a> `00bac2a0` | `5f 03 16 eb` | cmp x26,x22 | `FALL_THROUGH`
<a id="insn-00bac2a4"></a> `00bac2a4` | `73 12 00 91` | add x19,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00bac2a8"></a> `00bac2a8` | `80 06 00 54` | b.eq 0x00bac378 | `CONDITIONAL_JUMP`
<a id="insn-00bac2ac"></a> `00bac2ac` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00bac2b0"></a> `00bac2b0` | `a0 04 00 54` | b.eq 0x00bac344 | `CONDITIONAL_JUMP`
<a id="insn-00bac2b4"></a> `00bac2b4` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bac2b8"></a> `00bac2b8` | `7c 03 40 b9` | ldr w28,[x27] | `FALL_THROUGH`
<a id="insn-00bac2bc"></a> `00bac2bc` | `59 03 40 b9` | ldr w25,[x26] | `FALL_THROUGH`
<a id="insn-00bac2c0"></a> `00bac2c0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bac2c4"></a> `00bac2c4` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bac2c8"></a> `00bac2c8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bac2cc"></a> `00bac2cc` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00bac2d0"></a> `00bac2d0` | `09 01 1c cb` | sub x9,x8,x28 | `FALL_THROUGH`
<a id="insn-00bac2d4"></a> `00bac2d4` | `08 01 19 cb` | sub x8,x8,x25 | `FALL_THROUGH`
<a id="insn-00bac2d8"></a> `00bac2d8` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00bac2dc"></a> `00bac2dc` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00bac2e0"></a> `00bac2e0` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac2e4"></a> `00bac2e4` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac2e8"></a> `00bac2e8` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00bac2ec"></a> `00bac2ec` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00bac2f0"></a> `00bac2f0` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac2f4"></a> `00bac2f4` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac2f8"></a> `00bac2f8` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00bac2fc"></a> `00bac2fc` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00bac300"></a> `00bac300` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00bac304"></a> `00bac304` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00bac308"></a> `00bac308` | `14 44 40 b8` | ldr w20,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00bac30c"></a> `00bac30c` | `37 44 40 b8` | ldr w23,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00bac310"></a> `00bac310` | `ff 02 14 6b` | cmp w23,w20 | `FALL_THROUGH`
<a id="insn-00bac314"></a> `00bac314` | `e2 32 94 1a` | csel w2,w23,w20,cc | `FALL_THROUGH`
<a id="insn-00bac318"></a> `00bac318` | `62 c2 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bac31c"></a> `00bac31c` | `9f 02 17 6b` | cmp w20,w23 | `FALL_THROUGH`
<a id="insn-00bac320"></a> `00bac320` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00bac324"></a> `00bac324` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bac328"></a> `00bac328` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00bac32c"></a> `00bac32c` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00bac330"></a> `00bac330` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bac334"></a> `00bac334` | `21 fb ff 54` | b.ne 0x00bac298 | `CONDITIONAL_JUMP`
<a id="insn-00bac338"></a> `00bac338` | `7c 02 00 b9` | str w28,[x19] | `FALL_THROUGH`
<a id="insn-00bac33c"></a> `00bac33c` | `7b 13 00 91` | add x27,x27,#0x4 | `FALL_THROUGH`
<a id="insn-00bac340"></a> `00bac340` | `d8 ff ff 17` | b 0x00bac2a0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac344"></a> `00bac344` | `5f 03 16 eb` | cmp x26,x22 | `FALL_THROUGH`
<a id="insn-00bac348"></a> `00bac348` | `e0 0a 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac34c"></a> `00bac34c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bac350"></a> `00bac350` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bac354"></a> `00bac354` | `08 09 09 8b` | add x8,x8,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac358"></a> `00bac358` | `08 01 1a cb` | sub x8,x8,x26 | `FALL_THROUGH`
<a id="insn-00bac35c"></a> `00bac35c` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bac360"></a> `00bac360` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bac364"></a> `00bac364` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bac368"></a> `00bac368` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bac36c"></a> `00bac36c` | `82 03 00 54` | b.cs 0x00bac3dc | `CONDITIONAL_JUMP`
<a id="insn-00bac370"></a> `00bac370` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00bac374"></a> `00bac374` | `48 00 00 14` | b 0x00bac494 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac378"></a> `00bac378` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00bac37c"></a> `00bac37c` | `40 09 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac380"></a> `00bac380` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bac384"></a> `00bac384` | `08 09 18 8b` | add x8,x8,x24, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac388"></a> `00bac388` | `08 01 1b cb` | sub x8,x8,x27 | `FALL_THROUGH`
<a id="insn-00bac38c"></a> `00bac38c` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bac390"></a> `00bac390` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bac394"></a> `00bac394` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bac398"></a> `00bac398` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00bac39c"></a> `00bac39c` | `49 01 00 54` | b.ls 0x00bac3c4 | `CONDITIONAL_JUMP`
<a id="insn-00bac3a0"></a> `00bac3a0` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00bac3a4"></a> `00bac3a4` | `0a 01 1b 8b` | add x10,x8,x27 | `FALL_THROUGH`
<a id="insn-00bac3a8"></a> `00bac3a8` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00bac3ac"></a> `00bac3ac` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00bac3b0"></a> `00bac3b0` | `c2 02 00 54` | b.cs 0x00bac408 | `CONDITIONAL_JUMP`
<a id="insn-00bac3b4"></a> `00bac3b4` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bac3b8"></a> `00bac3b8` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bac3bc"></a> `00bac3bc` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00bac3c0"></a> `00bac3c0` | `42 02 00 54` | b.cs 0x00bac408 | `CONDITIONAL_JUMP`
<a id="insn-00bac3c4"></a> `00bac3c4` | `e8 03 1b aa` | mov x8,x27 | `FALL_THROUGH`
<a id="insn-00bac3c8"></a> `00bac3c8` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00bac3cc"></a> `00bac3cc` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00bac3d0"></a> `00bac3d0` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00bac3d4"></a> `00bac3d4` | `a1 ff ff 54` | b.ne 0x00bac3c8 | `CONDITIONAL_JUMP`
<a id="insn-00bac3d8"></a> `00bac3d8` | `33 00 00 14` | b 0x00bac4a4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac3dc"></a> `00bac3dc` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00bac3e0"></a> `00bac3e0` | `0a 01 1a 8b` | add x10,x8,x26 | `FALL_THROUGH`
<a id="insn-00bac3e4"></a> `00bac3e4` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00bac3e8"></a> `00bac3e8` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00bac3ec"></a> `00bac3ec` | `22 03 00 54` | b.cs 0x00bac450 | `CONDITIONAL_JUMP`
<a id="insn-00bac3f0"></a> `00bac3f0` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00bac3f4"></a> `00bac3f4` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bac3f8"></a> `00bac3f8` | `5f 03 08 eb` | cmp x26,x8 | `FALL_THROUGH`
<a id="insn-00bac3fc"></a> `00bac3fc` | `a2 02 00 54` | b.cs 0x00bac450 | `CONDITIONAL_JUMP`
<a id="insn-00bac400"></a> `00bac400` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00bac404"></a> `00bac404` | `24 00 00 14` | b 0x00bac494 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac408"></a> `00bac408` | `28 f5 7e d3` | lsl x8,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bac40c"></a> `00bac40c` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bac410"></a> `00bac410` | `08 e9 7b 92` | and x8,x8,#-0x20 | `FALL_THROUGH`
<a id="insn-00bac414"></a> `00bac414` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00bac418"></a> `00bac418` | `6c 02 08 8b` | add x12,x19,x8 | `FALL_THROUGH`
<a id="insn-00bac41c"></a> `00bac41c` | `68 0b 0a 8b` | add x8,x27,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac420"></a> `00bac420` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00bac424"></a> `00bac424` | `6e 03 0b 8b` | add x14,x27,x11 | `FALL_THROUGH`
<a id="insn-00bac428"></a> `00bac428` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bac42c"></a> `00bac42c` | `6e 02 0b 8b` | add x14,x19,x11 | `FALL_THROUGH`
<a id="insn-00bac430"></a> `00bac430` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00bac434"></a> `00bac434` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bac438"></a> `00bac438` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bac43c"></a> `00bac43c` | `41 ff ff 54` | b.ne 0x00bac424 | `CONDITIONAL_JUMP`
<a id="insn-00bac440"></a> `00bac440` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bac444"></a> `00bac444` | `f3 03 0c aa` | mov x19,x12 | `FALL_THROUGH`
<a id="insn-00bac448"></a> `00bac448` | `01 fc ff 54` | b.ne 0x00bac3c8 | `CONDITIONAL_JUMP`
<a id="insn-00bac44c"></a> `00bac44c` | `16 00 00 14` | b 0x00bac4a4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bac450"></a> `00bac450` | `2c f5 7e d3` | lsl x12,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bac454"></a> `00bac454` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bac458"></a> `00bac458` | `8c e9 7b 92` | and x12,x12,#-0x20 | `FALL_THROUGH`
<a id="insn-00bac45c"></a> `00bac45c` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00bac460"></a> `00bac460` | `48 0b 0a 8b` | add x8,x26,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bac464"></a> `00bac464` | `6c 02 0c 8b` | add x12,x19,x12 | `FALL_THROUGH`
<a id="insn-00bac468"></a> `00bac468` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00bac46c"></a> `00bac46c` | `4e 03 0b 8b` | add x14,x26,x11 | `FALL_THROUGH`
<a id="insn-00bac470"></a> `00bac470` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bac474"></a> `00bac474` | `6e 02 0b 8b` | add x14,x19,x11 | `FALL_THROUGH`
<a id="insn-00bac478"></a> `00bac478` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00bac47c"></a> `00bac47c` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bac480"></a> `00bac480` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bac484"></a> `00bac484` | `41 ff ff 54` | b.ne 0x00bac46c | `CONDITIONAL_JUMP`
<a id="insn-00bac488"></a> `00bac488` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bac48c"></a> `00bac48c` | `f3 03 0c aa` | mov x19,x12 | `FALL_THROUGH`
<a id="insn-00bac490"></a> `00bac490` | `a0 00 00 54` | b.eq 0x00bac4a4 | `CONDITIONAL_JUMP`
<a id="insn-00bac494"></a> `00bac494` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00bac498"></a> `00bac498` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bac49c"></a> `00bac49c` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00bac4a0"></a> `00bac4a0` | `a1 ff ff 54` | b.ne 0x00bac494 | `CONDITIONAL_JUMP`
<a id="insn-00bac4a4"></a> `00bac4a4` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bac4a8"></a> `00bac4a8` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bac4ac"></a> `00bac4ac` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bac4b0"></a> `00bac4b0` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bac4b4"></a> `00bac4b4` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bac4b8"></a> `00bac4b8` | `fc 6f 42 a9` | ldp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bac4bc"></a> `00bac4bc` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bac4c0"></a> `00bac4c0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00babff8`](#insn-00babff8) 範囲 `[['00babff8', '00bac023']]`
  - `CONDITIONAL_JUMP` [`00bac020`](#insn-00bac020) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac020`](#insn-00bac020) → [`00bac024`](#insn-00bac024)
- ブロック [`00bac024`](#insn-00bac024) 範囲 `[['00bac024', '00bac02f']]`
  - `CONDITIONAL_JUMP` [`00bac02c`](#insn-00bac02c) → [`00bac0c0`](#insn-00bac0c0)
  - `FALL_THROUGH` [`00bac02c`](#insn-00bac02c) → [`00bac030`](#insn-00bac030)
- ブロック [`00bac030`](#insn-00bac030) 範囲 `[['00bac030', '00bac0b3']]`
  - `CONDITIONAL_JUMP` [`00bac0b0`](#insn-00bac0b0) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac0b0`](#insn-00bac0b0) → [`00bac0b4`](#insn-00bac0b4)
- ブロック [`00bac0b4`](#insn-00bac0b4) 範囲 `[['00bac0b4', '00bac0bf']]`
  - `UNCONDITIONAL_JUMP` [`00bac0bc`](#insn-00bac0bc) → [`00bac4a4`](#insn-00bac4a4)
- ブロック [`00bac0c0`](#insn-00bac0c0) 範囲 `[['00bac0c0', '00bac0cb']]`
  - `CONDITIONAL_JUMP` [`00bac0c8`](#insn-00bac0c8) → [`00bac1b8`](#insn-00bac1b8)
  - `FALL_THROUGH` [`00bac0c8`](#insn-00bac0c8) → [`00bac0cc`](#insn-00bac0cc)
- ブロック [`00bac0cc`](#insn-00bac0cc) 範囲 `[['00bac0cc', '00bac0d3']]`
  - `CONDITIONAL_JUMP` [`00bac0d0`](#insn-00bac0d0) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac0d0`](#insn-00bac0d0) → [`00bac0d4`](#insn-00bac0d4)
- ブロック [`00bac0d4`](#insn-00bac0d4) 範囲 `[['00bac0d4', '00bac0df']]`
  - `CONDITIONAL_JUMP` [`00bac0dc`](#insn-00bac0dc) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac0dc`](#insn-00bac0dc) → [`00bac0e0`](#insn-00bac0e0)
- ブロック [`00bac0e0`](#insn-00bac0e0) 範囲 `[['00bac0e0', '00bac0eb']]`
  - `UNCONDITIONAL_JUMP` [`00bac0e8`](#insn-00bac0e8) → [`00bac10c`](#insn-00bac10c)
- ブロック [`00bac0ec`](#insn-00bac0ec) 範囲 `[['00bac0ec', '00bac0f3']]`
  - `FALL_THROUGH` [`00bac0f0`](#insn-00bac0f0) → [`00bac0f4`](#insn-00bac0f4)
- ブロック [`00bac0f4`](#insn-00bac0f4) 範囲 `[['00bac0f4', '00bac0f7']]`
  - `FALL_THROUGH` [`00bac0f4`](#insn-00bac0f4) → [`00bac0f8`](#insn-00bac0f8)
- ブロック [`00bac0f8`](#insn-00bac0f8) 範囲 `[['00bac0f8', '00bac10b']]`
  - `CONDITIONAL_JUMP` [`00bac108`](#insn-00bac108) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac108`](#insn-00bac108) → [`00bac10c`](#insn-00bac10c)
- ブロック [`00bac10c`](#insn-00bac10c) 範囲 `[['00bac10c', '00bac11b']]`
  - `CONDITIONAL_JUMP` [`00bac118`](#insn-00bac118) → [`00bac0f8`](#insn-00bac0f8)
  - `FALL_THROUGH` [`00bac118`](#insn-00bac118) → [`00bac11c`](#insn-00bac11c)
- ブロック [`00bac11c`](#insn-00bac11c) 範囲 `[['00bac11c', '00bac137']]`
  - `FALL_THROUGH` [`00bac134`](#insn-00bac134) → [`00bac138`](#insn-00bac138)
- ブロック [`00bac138`](#insn-00bac138) 範囲 `[['00bac138', '00bac19b']]`
  - `CONDITIONAL_JUMP` [`00bac198`](#insn-00bac198) → [`00bac0ec`](#insn-00bac0ec)
  - `FALL_THROUGH` [`00bac198`](#insn-00bac198) → [`00bac19c`](#insn-00bac19c)
- ブロック [`00bac19c`](#insn-00bac19c) 範囲 `[['00bac19c', '00bac1af']]`
  - `CONDITIONAL_JUMP` [`00bac1ac`](#insn-00bac1ac) → [`00bac138`](#insn-00bac138)
  - `FALL_THROUGH` [`00bac1ac`](#insn-00bac1ac) → [`00bac1b0`](#insn-00bac1b0)
- ブロック [`00bac1b0`](#insn-00bac1b0) 範囲 `[['00bac1b0', '00bac1b7']]`
  - `UNCONDITIONAL_JUMP` [`00bac1b4`](#insn-00bac1b4) → [`00bac0f4`](#insn-00bac0f4)
- ブロック [`00bac1b8`](#insn-00bac1b8) 範囲 `[['00bac1b8', '00bac1d3']]`
  - `CONDITIONAL_JUMP` [`00bac1d0`](#insn-00bac1d0) → [`00bac24c`](#insn-00bac24c)
  - `FALL_THROUGH` [`00bac1d0`](#insn-00bac1d0) → [`00bac1d4`](#insn-00bac1d4)
- ブロック [`00bac1d4`](#insn-00bac1d4) 範囲 `[['00bac1d4', '00bac21f']]`
  - `FALL_THROUGH` [`00bac21c`](#insn-00bac21c) → [`00bac220`](#insn-00bac220)
- ブロック [`00bac220`](#insn-00bac220) 範囲 `[['00bac220', '00bac24b']]`
- ブロック [`00bac24c`](#insn-00bac24c) 範囲 `[['00bac24c', '00bac293']]`
  - `CONDITIONAL_JUMP` [`00bac290`](#insn-00bac290) → [`00bac2b4`](#insn-00bac2b4)
  - `FALL_THROUGH` [`00bac290`](#insn-00bac290) → [`00bac294`](#insn-00bac294)
- ブロック [`00bac294`](#insn-00bac294) 範囲 `[['00bac294', '00bac297']]`
  - `UNCONDITIONAL_JUMP` [`00bac294`](#insn-00bac294) → [`00bac344`](#insn-00bac344)
- ブロック [`00bac298`](#insn-00bac298) 範囲 `[['00bac298', '00bac29f']]`
  - `FALL_THROUGH` [`00bac29c`](#insn-00bac29c) → [`00bac2a0`](#insn-00bac2a0)
- ブロック [`00bac2a0`](#insn-00bac2a0) 範囲 `[['00bac2a0', '00bac2ab']]`
  - `CONDITIONAL_JUMP` [`00bac2a8`](#insn-00bac2a8) → [`00bac378`](#insn-00bac378)
  - `FALL_THROUGH` [`00bac2a8`](#insn-00bac2a8) → [`00bac2ac`](#insn-00bac2ac)
- ブロック [`00bac2ac`](#insn-00bac2ac) 範囲 `[['00bac2ac', '00bac2b3']]`
  - `CONDITIONAL_JUMP` [`00bac2b0`](#insn-00bac2b0) → [`00bac344`](#insn-00bac344)
  - `FALL_THROUGH` [`00bac2b0`](#insn-00bac2b0) → [`00bac2b4`](#insn-00bac2b4)
- ブロック [`00bac2b4`](#insn-00bac2b4) 範囲 `[['00bac2b4', '00bac327']]`
  - `FALL_THROUGH` [`00bac324`](#insn-00bac324) → [`00bac328`](#insn-00bac328)
- ブロック [`00bac328`](#insn-00bac328) 範囲 `[['00bac328', '00bac337']]`
  - `CONDITIONAL_JUMP` [`00bac334`](#insn-00bac334) → [`00bac298`](#insn-00bac298)
  - `FALL_THROUGH` [`00bac334`](#insn-00bac334) → [`00bac338`](#insn-00bac338)
- ブロック [`00bac338`](#insn-00bac338) 範囲 `[['00bac338', '00bac343']]`
  - `UNCONDITIONAL_JUMP` [`00bac340`](#insn-00bac340) → [`00bac2a0`](#insn-00bac2a0)
- ブロック [`00bac344`](#insn-00bac344) 範囲 `[['00bac344', '00bac34b']]`
  - `CONDITIONAL_JUMP` [`00bac348`](#insn-00bac348) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac348`](#insn-00bac348) → [`00bac34c`](#insn-00bac34c)
- ブロック [`00bac34c`](#insn-00bac34c) 範囲 `[['00bac34c', '00bac36f']]`
  - `CONDITIONAL_JUMP` [`00bac36c`](#insn-00bac36c) → [`00bac3dc`](#insn-00bac3dc)
  - `FALL_THROUGH` [`00bac36c`](#insn-00bac36c) → [`00bac370`](#insn-00bac370)
- ブロック [`00bac370`](#insn-00bac370) 範囲 `[['00bac370', '00bac377']]`
  - `UNCONDITIONAL_JUMP` [`00bac374`](#insn-00bac374) → [`00bac494`](#insn-00bac494)
- ブロック [`00bac378`](#insn-00bac378) 範囲 `[['00bac378', '00bac37f']]`
  - `CONDITIONAL_JUMP` [`00bac37c`](#insn-00bac37c) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac37c`](#insn-00bac37c) → [`00bac380`](#insn-00bac380)
- ブロック [`00bac380`](#insn-00bac380) 範囲 `[['00bac380', '00bac393']]`
  - `FALL_THROUGH` [`00bac390`](#insn-00bac390) → [`00bac394`](#insn-00bac394)
- ブロック [`00bac394`](#insn-00bac394) 範囲 `[['00bac394', '00bac39b']]`
  - `FALL_THROUGH` [`00bac398`](#insn-00bac398) → [`00bac39c`](#insn-00bac39c)
- ブロック [`00bac39c`](#insn-00bac39c) 範囲 `[['00bac39c', '00bac39f']]`
  - `CONDITIONAL_JUMP` [`00bac39c`](#insn-00bac39c) → [`00bac3c4`](#insn-00bac3c4)
  - `FALL_THROUGH` [`00bac39c`](#insn-00bac39c) → [`00bac3a0`](#insn-00bac3a0)
- ブロック [`00bac3a0`](#insn-00bac3a0) 範囲 `[['00bac3a0', '00bac3b3']]`
  - `CONDITIONAL_JUMP` [`00bac3b0`](#insn-00bac3b0) → [`00bac408`](#insn-00bac408)
  - `FALL_THROUGH` [`00bac3b0`](#insn-00bac3b0) → [`00bac3b4`](#insn-00bac3b4)
- ブロック [`00bac3b4`](#insn-00bac3b4) 範囲 `[['00bac3b4', '00bac3c3']]`
  - `CONDITIONAL_JUMP` [`00bac3c0`](#insn-00bac3c0) → [`00bac408`](#insn-00bac408)
  - `FALL_THROUGH` [`00bac3c0`](#insn-00bac3c0) → [`00bac3c4`](#insn-00bac3c4)
- ブロック [`00bac3c4`](#insn-00bac3c4) 範囲 `[['00bac3c4', '00bac3c7']]`
  - `FALL_THROUGH` [`00bac3c4`](#insn-00bac3c4) → [`00bac3c8`](#insn-00bac3c8)
- ブロック [`00bac3c8`](#insn-00bac3c8) 範囲 `[['00bac3c8', '00bac3d7']]`
  - `CONDITIONAL_JUMP` [`00bac3d4`](#insn-00bac3d4) → [`00bac3c8`](#insn-00bac3c8)
  - `FALL_THROUGH` [`00bac3d4`](#insn-00bac3d4) → [`00bac3d8`](#insn-00bac3d8)
- ブロック [`00bac3d8`](#insn-00bac3d8) 範囲 `[['00bac3d8', '00bac3db']]`
  - `UNCONDITIONAL_JUMP` [`00bac3d8`](#insn-00bac3d8) → [`00bac4a4`](#insn-00bac4a4)
- ブロック [`00bac3dc`](#insn-00bac3dc) 範囲 `[['00bac3dc', '00bac3ef']]`
  - `CONDITIONAL_JUMP` [`00bac3ec`](#insn-00bac3ec) → [`00bac450`](#insn-00bac450)
  - `FALL_THROUGH` [`00bac3ec`](#insn-00bac3ec) → [`00bac3f0`](#insn-00bac3f0)
- ブロック [`00bac3f0`](#insn-00bac3f0) 範囲 `[['00bac3f0', '00bac3ff']]`
  - `CONDITIONAL_JUMP` [`00bac3fc`](#insn-00bac3fc) → [`00bac450`](#insn-00bac450)
  - `FALL_THROUGH` [`00bac3fc`](#insn-00bac3fc) → [`00bac400`](#insn-00bac400)
- ブロック [`00bac400`](#insn-00bac400) 範囲 `[['00bac400', '00bac407']]`
  - `UNCONDITIONAL_JUMP` [`00bac404`](#insn-00bac404) → [`00bac494`](#insn-00bac494)
- ブロック [`00bac408`](#insn-00bac408) 範囲 `[['00bac408', '00bac40b']]`
  - `FALL_THROUGH` [`00bac408`](#insn-00bac408) → [`00bac40c`](#insn-00bac40c)
- ブロック [`00bac40c`](#insn-00bac40c) 範囲 `[['00bac40c', '00bac423']]`
  - `FALL_THROUGH` [`00bac420`](#insn-00bac420) → [`00bac424`](#insn-00bac424)
- ブロック [`00bac424`](#insn-00bac424) 範囲 `[['00bac424', '00bac43f']]`
  - `CONDITIONAL_JUMP` [`00bac43c`](#insn-00bac43c) → [`00bac424`](#insn-00bac424)
  - `FALL_THROUGH` [`00bac43c`](#insn-00bac43c) → [`00bac440`](#insn-00bac440)
- ブロック [`00bac440`](#insn-00bac440) 範囲 `[['00bac440', '00bac44b']]`
  - `CONDITIONAL_JUMP` [`00bac448`](#insn-00bac448) → [`00bac3c8`](#insn-00bac3c8)
  - `FALL_THROUGH` [`00bac448`](#insn-00bac448) → [`00bac44c`](#insn-00bac44c)
- ブロック [`00bac44c`](#insn-00bac44c) 範囲 `[['00bac44c', '00bac44f']]`
  - `UNCONDITIONAL_JUMP` [`00bac44c`](#insn-00bac44c) → [`00bac4a4`](#insn-00bac4a4)
- ブロック [`00bac450`](#insn-00bac450) 範囲 `[['00bac450', '00bac457']]`
  - `FALL_THROUGH` [`00bac454`](#insn-00bac454) → [`00bac458`](#insn-00bac458)
- ブロック [`00bac458`](#insn-00bac458) 範囲 `[['00bac458', '00bac46b']]`
  - `FALL_THROUGH` [`00bac468`](#insn-00bac468) → [`00bac46c`](#insn-00bac46c)
- ブロック [`00bac46c`](#insn-00bac46c) 範囲 `[['00bac46c', '00bac487']]`
  - `CONDITIONAL_JUMP` [`00bac484`](#insn-00bac484) → [`00bac46c`](#insn-00bac46c)
  - `FALL_THROUGH` [`00bac484`](#insn-00bac484) → [`00bac488`](#insn-00bac488)
- ブロック [`00bac488`](#insn-00bac488) 範囲 `[['00bac488', '00bac493']]`
  - `CONDITIONAL_JUMP` [`00bac490`](#insn-00bac490) → [`00bac4a4`](#insn-00bac4a4)
  - `FALL_THROUGH` [`00bac490`](#insn-00bac490) → [`00bac494`](#insn-00bac494)
- ブロック [`00bac494`](#insn-00bac494) 範囲 `[['00bac494', '00bac4a3']]`
  - `CONDITIONAL_JUMP` [`00bac4a0`](#insn-00bac4a0) → [`00bac494`](#insn-00bac494)
  - `FALL_THROUGH` [`00bac4a0`](#insn-00bac4a0) → [`00bac4a4`](#insn-00bac4a4)
- ブロック [`00bac4a4`](#insn-00bac4a4) 範囲 `[['00bac4a4', '00bac4c3']]`

## 命令位置別の参照

- [`00babffc`](#insn-00babffc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac000`](#insn-00bac000) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac004`](#insn-00bac004) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac008`](#insn-00bac008) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac00c`](#insn-00bac00c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac010`](#insn-00bac010) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac01c`](#insn-00bac01c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac020`](#insn-00bac020) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac02c`](#insn-00bac02c) → [`00bac0c0`](#insn-00bac0c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac030`](#insn-00bac030) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac094`](#insn-00bac094) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bac0b0`](#insn-00bac0b0) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0bc`](#insn-00bac0bc) → [`00bac4a4`](#insn-00bac4a4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0c8`](#insn-00bac0c8) → [`00bac1b8`](#insn-00bac1b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0d0`](#insn-00bac0d0) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0dc`](#insn-00bac0dc) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0e4`](#insn-00bac0e4) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0e8`](#insn-00bac0e8) → [`00bac10c`](#insn-00bac10c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac0f4`](#insn-00bac0f4) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac108`](#insn-00bac108) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac118`](#insn-00bac118) → [`00bac0f8`](#insn-00bac0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac11c`](#insn-00bac11c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac180`](#insn-00bac180) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bac198`](#insn-00bac198) → [`00bac0ec`](#insn-00bac0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac1ac`](#insn-00bac1ac) → [`00bac138`](#insn-00bac138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac1b4`](#insn-00bac1b4) → [`00bac0f4`](#insn-00bac0f4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac1d0`](#insn-00bac1d0) → [`00bac24c`](#insn-00bac24c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac1d4`](#insn-00bac1d4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac1e8`](#insn-00bac1e8) → [`00c61740`](../00c61/00c61740.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61740` · 推定シンボル `None` · 推定型 `None`
- [`00bac208`](#insn-00bac208) → [`00c61740`](../00c61/00c61740.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61740` · 推定シンボル `None` · 推定型 `None`
- [`00bac22c`](#insn-00bac22c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac230`](#insn-00bac230) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac234`](#insn-00bac234) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac238`](#insn-00bac238) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac23c`](#insn-00bac23c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac240`](#insn-00bac240) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac248`](#insn-00bac248) → [`00c617d0`](../00c61/00c617d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c617d0` · 推定シンボル `None` · 推定型 `None`
- [`00bac24c`](#insn-00bac24c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac25c`](#insn-00bac25c) → [`00c61870`](../00c61/00c61870.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61870` · 推定シンボル `None` · 推定型 `None`
- [`00bac278`](#insn-00bac278) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac27c`](#insn-00bac27c) → [`00c61870`](../00c61/00c61870.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61870` · 推定シンボル `None` · 推定型 `None`
- [`00bac290`](#insn-00bac290) → [`00bac2b4`](#insn-00bac2b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac294`](#insn-00bac294) → [`00bac344`](#insn-00bac344) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac2a8`](#insn-00bac2a8) → [`00bac378`](#insn-00bac378) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac2b0`](#insn-00bac2b0) → [`00bac344`](#insn-00bac344) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac2b4`](#insn-00bac2b4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac318`](#insn-00bac318) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bac334`](#insn-00bac334) → [`00bac298`](#insn-00bac298) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac340`](#insn-00bac340) → [`00bac2a0`](#insn-00bac2a0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac348`](#insn-00bac348) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac34c`](#insn-00bac34c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac350`](#insn-00bac350) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac36c`](#insn-00bac36c) → [`00bac3dc`](#insn-00bac3dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac374`](#insn-00bac374) → [`00bac494`](#insn-00bac494) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac37c`](#insn-00bac37c) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac380`](#insn-00bac380) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac39c`](#insn-00bac39c) → [`00bac3c4`](#insn-00bac3c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3b0`](#insn-00bac3b0) → [`00bac408`](#insn-00bac408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3c0`](#insn-00bac3c0) → [`00bac408`](#insn-00bac408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3d4`](#insn-00bac3d4) → [`00bac3c8`](#insn-00bac3c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3d8`](#insn-00bac3d8) → [`00bac4a4`](#insn-00bac4a4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3ec`](#insn-00bac3ec) → [`00bac450`](#insn-00bac450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac3fc`](#insn-00bac3fc) → [`00bac450`](#insn-00bac450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac404`](#insn-00bac404) → [`00bac494`](#insn-00bac494) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac43c`](#insn-00bac43c) → [`00bac424`](#insn-00bac424) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac448`](#insn-00bac448) → [`00bac3c8`](#insn-00bac3c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac44c`](#insn-00bac44c) → [`00bac4a4`](#insn-00bac4a4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac484`](#insn-00bac484) → [`00bac46c`](#insn-00bac46c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac490`](#insn-00bac490) → [`00bac4a4`](#insn-00bac4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4a0`](#insn-00bac4a0) → [`00bac494`](#insn-00bac494) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4a4`](#insn-00bac4a4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4a8`](#insn-00bac4a8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4ac`](#insn-00bac4ac) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4b0`](#insn-00bac4b0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4b4`](#insn-00bac4b4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bac4b8`](#insn-00bac4b8) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00babffc`](#insn-00babffc)

~~~json
{
  "source": "00babffc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac000`](#insn-00bac000)

~~~json
{
  "source": "00bac000",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac004`](#insn-00bac004)

~~~json
{
  "source": "00bac004",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac008`](#insn-00bac008)

~~~json
{
  "source": "00bac008",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac00c`](#insn-00bac00c)

~~~json
{
  "source": "00bac00c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac010`](#insn-00bac010)

~~~json
{
  "source": "00bac010",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac01c`](#insn-00bac01c)

~~~json
{
  "source": "00bac01c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac020`](#insn-00bac020)

~~~json
{
  "source": "00bac020",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac02c`](#insn-00bac02c)

~~~json
{
  "source": "00bac02c",
  "target": "00bac0c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac030`](#insn-00bac030)

~~~json
{
  "source": "00bac030",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac094`](#insn-00bac094)

~~~json
{
  "source": "00bac094",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac0b0`](#insn-00bac0b0)

~~~json
{
  "source": "00bac0b0",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0bc`](#insn-00bac0bc)

~~~json
{
  "source": "00bac0bc",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0c8`](#insn-00bac0c8)

~~~json
{
  "source": "00bac0c8",
  "target": "00bac1b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0d0`](#insn-00bac0d0)

~~~json
{
  "source": "00bac0d0",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0dc`](#insn-00bac0dc)

~~~json
{
  "source": "00bac0dc",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0e4`](#insn-00bac0e4)

~~~json
{
  "source": "00bac0e4",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0e8`](#insn-00bac0e8)

~~~json
{
  "source": "00bac0e8",
  "target": "00bac10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac0f4`](#insn-00bac0f4)

~~~json
{
  "source": "00bac0f4",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac108`](#insn-00bac108)

~~~json
{
  "source": "00bac108",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac118`](#insn-00bac118)

~~~json
{
  "source": "00bac118",
  "target": "00bac0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac11c`](#insn-00bac11c)

~~~json
{
  "source": "00bac11c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac180`](#insn-00bac180)

~~~json
{
  "source": "00bac180",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac198`](#insn-00bac198)

~~~json
{
  "source": "00bac198",
  "target": "00bac0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac1ac`](#insn-00bac1ac)

~~~json
{
  "source": "00bac1ac",
  "target": "00bac138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac1b4`](#insn-00bac1b4)

~~~json
{
  "source": "00bac1b4",
  "target": "00bac0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac1d0`](#insn-00bac1d0)

~~~json
{
  "source": "00bac1d0",
  "target": "00bac24c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac1d4`](#insn-00bac1d4)

~~~json
{
  "source": "00bac1d4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac1e8`](#insn-00bac1e8)

~~~json
{
  "source": "00bac1e8",
  "target": "00c61740",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac208`](#insn-00bac208)

~~~json
{
  "source": "00bac208",
  "target": "00c61740",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac22c`](#insn-00bac22c)

~~~json
{
  "source": "00bac22c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac230`](#insn-00bac230)

~~~json
{
  "source": "00bac230",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac234`](#insn-00bac234)

~~~json
{
  "source": "00bac234",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac238`](#insn-00bac238)

~~~json
{
  "source": "00bac238",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac23c`](#insn-00bac23c)

~~~json
{
  "source": "00bac23c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac240`](#insn-00bac240)

~~~json
{
  "source": "00bac240",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac248`](#insn-00bac248)

~~~json
{
  "source": "00bac248",
  "target": "00c617d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac24c`](#insn-00bac24c)

~~~json
{
  "source": "00bac24c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac25c`](#insn-00bac25c)

~~~json
{
  "source": "00bac25c",
  "target": "00c61870",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac278`](#insn-00bac278)

~~~json
{
  "source": "00bac278",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac27c`](#insn-00bac27c)

~~~json
{
  "source": "00bac27c",
  "target": "00c61870",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac290`](#insn-00bac290)

~~~json
{
  "source": "00bac290",
  "target": "00bac2b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac294`](#insn-00bac294)

~~~json
{
  "source": "00bac294",
  "target": "00bac344",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac2a8`](#insn-00bac2a8)

~~~json
{
  "source": "00bac2a8",
  "target": "00bac378",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac2b0`](#insn-00bac2b0)

~~~json
{
  "source": "00bac2b0",
  "target": "00bac344",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac2b4`](#insn-00bac2b4)

~~~json
{
  "source": "00bac2b4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac318`](#insn-00bac318)

~~~json
{
  "source": "00bac318",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bac334`](#insn-00bac334)

~~~json
{
  "source": "00bac334",
  "target": "00bac298",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac340`](#insn-00bac340)

~~~json
{
  "source": "00bac340",
  "target": "00bac2a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac348`](#insn-00bac348)

~~~json
{
  "source": "00bac348",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac34c`](#insn-00bac34c)

~~~json
{
  "source": "00bac34c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac350`](#insn-00bac350)

~~~json
{
  "source": "00bac350",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac36c`](#insn-00bac36c)

~~~json
{
  "source": "00bac36c",
  "target": "00bac3dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac374`](#insn-00bac374)

~~~json
{
  "source": "00bac374",
  "target": "00bac494",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac37c`](#insn-00bac37c)

~~~json
{
  "source": "00bac37c",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac380`](#insn-00bac380)

~~~json
{
  "source": "00bac380",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac39c`](#insn-00bac39c)

~~~json
{
  "source": "00bac39c",
  "target": "00bac3c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3b0`](#insn-00bac3b0)

~~~json
{
  "source": "00bac3b0",
  "target": "00bac408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3c0`](#insn-00bac3c0)

~~~json
{
  "source": "00bac3c0",
  "target": "00bac408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3d4`](#insn-00bac3d4)

~~~json
{
  "source": "00bac3d4",
  "target": "00bac3c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3d8`](#insn-00bac3d8)

~~~json
{
  "source": "00bac3d8",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3ec`](#insn-00bac3ec)

~~~json
{
  "source": "00bac3ec",
  "target": "00bac450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac3fc`](#insn-00bac3fc)

~~~json
{
  "source": "00bac3fc",
  "target": "00bac450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac404`](#insn-00bac404)

~~~json
{
  "source": "00bac404",
  "target": "00bac494",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac43c`](#insn-00bac43c)

~~~json
{
  "source": "00bac43c",
  "target": "00bac424",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac448`](#insn-00bac448)

~~~json
{
  "source": "00bac448",
  "target": "00bac3c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac44c`](#insn-00bac44c)

~~~json
{
  "source": "00bac44c",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac484`](#insn-00bac484)

~~~json
{
  "source": "00bac484",
  "target": "00bac46c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac490`](#insn-00bac490)

~~~json
{
  "source": "00bac490",
  "target": "00bac4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4a0`](#insn-00bac4a0)

~~~json
{
  "source": "00bac4a0",
  "target": "00bac494",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4a4`](#insn-00bac4a4)

~~~json
{
  "source": "00bac4a4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4a8`](#insn-00bac4a8)

~~~json
{
  "source": "00bac4a8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4ac`](#insn-00bac4ac)

~~~json
{
  "source": "00bac4ac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4b0`](#insn-00bac4b0)

~~~json
{
  "source": "00bac4b0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4b4`](#insn-00bac4b4)

~~~json
{
  "source": "00bac4b4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bac4b8`](#insn-00bac4b8)

~~~json
{
  "source": "00bac4b8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

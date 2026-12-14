# 00baabc4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba7288`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7288.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-530c87f6b865e046c82649481a455b71)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baabc4",
  "name": "_ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl",
  "size": 1228,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "544513151bda8538cd6bd87e170caf5005659afc1c99e5e9135a2951944e29be",
  "source_text_sha256": "544513151bda8538cd6bd87e170caf5005659afc1c99e5e9135a2951944e29be",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baabc4",
        "00bab08f"
      ]
    ],
    "bytes_sha256": "9c5516d61b17df6dca8a76069343733849cc4aced25706cdc1ede19e58d9e277",
    "instruction_count": 307,
    "instruction_bytes": 1228,
    "body_bytes": 1228,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61780](../00c61/00c61780.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)
- [00c61780](../00c61/00c61780.md)
- [00c61810](../00c61/00c61810.md)
- [00c618b0](../00c61/00c618b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 11784 bytes

~~~c

void _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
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
                    /* try { // try from 00baac2c to 00caac37 has its CatchHandler @ 00baae94 */
                    /* try { // try from 00baac38 to 00caac43 has its CatchHandler @ 00baae14 */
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
                    /* try { // try from 00baad40 to 00caad57 has its CatchHandler @ 00baaea0 */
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
        _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                  (param_1,puVar18,param_3,uVar22,param_5,param_6);
        _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeEl
                  (puVar18,param_2,param_3,param_4 - uVar22,param_5,param_6);
                    /* try { // try from 00baade4 to 00caadeb has its CatchHandler @ 00baaf0c */
                    /* try { // try from 00baae08 to 00caae13 has its CatchHandler @ 00baaf28 */
                    /* catch() { ... } // from try @ 00baac38 with catch @ 00baae14
                       try { // try from 00baae14 to 00caaf8b has its CatchHandler @ 00baa70c */
        _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeEl
                  (param_1,puVar18,param_2,param_3,uVar22,param_4 - uVar22,param_5,param_6);
        return;
      }
      _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE
                (param_1,puVar18,param_3,uVar22,param_5);
                    /* catch() { ... } // from try @ 00baa834 with catch @ 00baae2c */
      puVar2 = param_5 + uVar22;
                    /* catch() { ... } // from try @ 00baa804 with catch @ 00baae38 */
      _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_T_NS_15iterator_traitsISC_E15difference_typeEPNSF_10value_typeE
                (puVar18,param_2,param_3,param_4 - uVar22,puVar2);
      puVar3 = param_5 + param_4;
      puVar17 = puVar2;
      puVar18 = param_5;
      do {
        if (puVar17 == puVar3) {
          if (puVar18 == puVar2) {
            return;
          }
                    /* catch() { ... } // from try @ 00baae08 with catch @ 00baaf28 */
          uVar16 = (long)param_5 + (uVar22 * 4 - (long)puVar18) + -4;
          uVar22 = (uVar16 >> 2) + 1;
          if ((7 < uVar22) &&
             ((uVar16 = uVar16 & 0xfffffffffffffffc, (uint *)((long)puVar18 + uVar16 + 4) <= param_1
              || ((uint *)((long)param_1 + uVar16 + 4) <= puVar18)))) {
            uVar20 = uVar22 & 0x7ffffffffffffff8;
            lVar21 = 0;
                    /* try { // try from 00bab030 to 00cab03b has its CatchHandler @ 00bab258 */
            uVar16 = uVar20;
            do {
              puVar6 = (undefined8 *)((long)puVar18 + lVar21);
              uVar25 = *puVar6;
              uVar27 = puVar6[3];
              uVar26 = puVar6[2];
              puVar7 = (undefined8 *)((long)param_1 + lVar21);
              uVar16 = uVar16 - 8;
              lVar21 = lVar21 + 0x20;
                    /* try { // try from 00bab04c to 00cab057 has its CatchHandler @ 00bab254 */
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
                    /* catch() { ... } // from try @ 00baa7ac with catch @ 00baae90 */
                    /* catch() { ... } // from try @ 00baac2c with catch @ 00baae94 */
                    /* catch() { ... } // from try @ 00baa860 with catch @ 00baae98
                       catch() { ... } // from try @ 00baab2c with catch @ 00baae98 */
        lVar21 = *(long *)(*param_3 + 0x38) + *(long *)(*param_3 + 0x28);
        piVar19 = (int *)(lVar21 - (ulong)uVar8);
                    /* catch() { ... } // from try @ 00baad40 with catch @ 00baaea0 */
        piVar15 = (int *)(lVar21 - (ulong)uVar10);
                    /* catch() { ... } // from try @ 00baaa30 with catch @ 00baaea8 */
                    /* catch() { ... } // from try @ 00baa96c with catch @ 00baaeb0 */
        puVar4 = (uint *)((long)piVar19 + (ulong)*(ushort *)((long)piVar19 + (4 - (long)*piVar19)));
        puVar5 = (uint *)((long)piVar15 + (ulong)*(ushort *)((long)piVar15 + (4 - (long)*piVar15)));
        puVar4 = (uint *)((long)puVar4 + (ulong)*puVar4);
                    /* catch() { ... } // from try @ 00baaa80 with catch @ 00baaed0 */
        puVar5 = (uint *)((long)puVar5 + (ulong)*puVar5);
        uVar11 = *puVar4;
        uVar12 = *puVar5;
        uVar9 = uVar12;
        if (uVar11 <= uVar12) {
          uVar9 = uVar11;
        }
        iVar14 = memcmp(puVar4 + 1,puVar5 + 1,(ulong)uVar9);
                    /* catch() { ... } // from try @ 00baa8a0 with catch @ 00baaeec */
        bVar13 = uVar11 < uVar12;
                    /* catch() { ... } // from try @ 00baa8b0 with catch @ 00baaef4 */
        if (iVar14 != 0) {
          bVar13 = iVar14 < 0;
        }
                    /* catch() { ... } // from try @ 00baa894 with catch @ 00baaefc */
        if (bVar13) {
                    /* catch() { ... } // from try @ 00baa888 with catch @ 00baaf04 */
          *param_1 = uVar8;
          puVar17 = puVar17 + 1;
                    /* catch() { ... } // from try @ 00baabac with catch @ 00baaf0c
                       catch() { ... } // from try @ 00baade4 with catch @ 00baaf0c */
        }
        else {
          puVar18 = puVar18 + 1;
          *param_1 = uVar10;
        }
                    /* catch() { ... } // from try @ 00baa7f8 with catch @ 00baae6c */
        param_1 = param_1 + 1;
      } while (puVar18 != puVar2);
      if (puVar17 == puVar3) {
        return;
      }
      uVar16 = (long)param_5 + (param_4 * 4 - (long)puVar17) + -4;
      uVar22 = (uVar16 >> 2) + 1;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bab200 with catch @ 00baaf8c
                        */
      if ((7 < uVar22) &&
         ((uVar16 = uVar16 & 0xfffffffffffffffc, (uint *)((long)puVar17 + uVar16 + 4) <= param_1 ||
          ((uint *)((long)param_1 + uVar16 + 4) <= puVar17)))) {
        uVar20 = uVar22 & 0x7ffffffffffffff8;
        lVar21 = 0;
        uVar16 = uVar20;
        do {
          puVar6 = (undefined8 *)((long)puVar17 + lVar21);
                    /* try { // try from 00baaff4 to 00caafff has its CatchHandler @ 00bab268 */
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
                    /* try { // try from 00bab008 to 00cab00b has its CatchHandler @ 00bab2a8 */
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
                    /* try { // try from 00bab078 to 00cab083 has its CatchHandler @ 00bab244 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baabc4"></a> `00baabc4` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00baabc8"></a> `00baabc8` | `fc 6f 02 a9` | stp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baabcc"></a> `00baabcc` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baabd0"></a> `00baabd0` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baabd4"></a> `00baabd4` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baabd8"></a> `00baabd8` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00baabdc"></a> `00baabdc` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00baabe0"></a> `00baabe0` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00baabe4"></a> `00baabe4` | `7f 08 00 f1` | cmp x3,#0x2 | `FALL_THROUGH`
<a id="insn-00baabe8"></a> `00baabe8` | `e4 0b 01 a9` | stp x4,x2,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baabec"></a> `00baabec` | `23 24 00 54` | b.cc 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baabf0"></a> `00baabf0` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00baabf4"></a> `00baabf4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baabf8"></a> `00baabf8` | `a1 04 00 54` | b.ne 0x00baac8c | `CONDITIONAL_JUMP`
<a id="insn-00baabfc"></a> `00baabfc` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00baac00"></a> `00baac00` | `b4 c2 5f b8` | ldur w20,[x21, #-0x4] | `FALL_THROUGH`
<a id="insn-00baac04"></a> `00baac04` | `76 02 40 b9` | ldr w22,[x19] | `FALL_THROUGH`
<a id="insn-00baac08"></a> `00baac08` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00baac0c"></a> `00baac0c` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00baac10"></a> `00baac10` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00baac14"></a> `00baac14` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00baac18"></a> `00baac18` | `09 01 14 cb` | sub x9,x8,x20 | `FALL_THROUGH`
<a id="insn-00baac1c"></a> `00baac1c` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00baac20"></a> `00baac20` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00baac24"></a> `00baac24` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00baac28"></a> `00baac28` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00baac2c"></a> `00baac2c` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00baac30"></a> `00baac30` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00baac34"></a> `00baac34` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00baac38"></a> `00baac38` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00baac3c"></a> `00baac3c` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00baac40"></a> `00baac40` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00baac44"></a> `00baac44` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00baac48"></a> `00baac48` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00baac4c"></a> `00baac4c` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00baac50"></a> `00baac50` | `17 44 40 b8` | ldr w23,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00baac54"></a> `00baac54` | `38 44 40 b8` | ldr w24,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00baac58"></a> `00baac58` | `1f 03 17 6b` | cmp w24,w23 | `FALL_THROUGH`
<a id="insn-00baac5c"></a> `00baac5c` | `02 33 97 1a` | csel w2,w24,w23,cc | `FALL_THROUGH`
<a id="insn-00baac60"></a> `00baac60` | `10 c8 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00baac64"></a> `00baac64` | `ff 02 18 6b` | cmp w23,w24 | `FALL_THROUGH`
<a id="insn-00baac68"></a> `00baac68` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00baac6c"></a> `00baac6c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00baac70"></a> `00baac70` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00baac74"></a> `00baac74` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00baac78"></a> `00baac78` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baac7c"></a> `00baac7c` | `a1 1f 00 54` | b.ne 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baac80"></a> `00baac80` | `74 02 00 b9` | str w20,[x19] | `FALL_THROUGH`
<a id="insn-00baac84"></a> `00baac84` | `b6 c2 1f b8` | stur w22,[x21, #-0x4] | `FALL_THROUGH`
<a id="insn-00baac88"></a> `00baac88` | `fa 00 00 14` | b 0x00bab070 | `UNCONDITIONAL_JUMP`
<a id="insn-00baac8c"></a> `00baac8c` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-00baac90"></a> `00baac90` | `7f 00 02 f1` | cmp x3,#0x80 | `FALL_THROUGH`
<a id="insn-00baac94"></a> `00baac94` | `8c 07 00 54` | b.gt 0x00baad84 | `CONDITIONAL_JUMP`
<a id="insn-00baac98"></a> `00baac98` | `7f 02 15 eb` | cmp x19,x21 | `FALL_THROUGH`
<a id="insn-00baac9c"></a> `00baac9c` | `a0 1e 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baaca0"></a> `00baaca0` | `76 12 00 91` | add x22,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00baaca4"></a> `00baaca4` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00baaca8"></a> `00baaca8` | `40 1e 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baacac"></a> `00baacac` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-00baacb0"></a> `00baacb0` | `f5 07 00 f9` | str x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00baacb4"></a> `00baacb4` | `09 00 00 14` | b 0x00baacd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00baacb8"></a> `00baacb8` | `68 02 1b 8b` | add x8,x19,x27 | `FALL_THROUGH`
<a id="insn-00baacbc"></a> `00baacbc` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baacc0"></a> `00baacc0` | `f5 07 40 f9` | ldr x21,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00baacc4"></a> `00baacc4` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00baacc8"></a> `00baacc8` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00baaccc"></a> `00baaccc` | `f7 12 00 91` | add x23,x23,#0x4 | `FALL_THROUGH`
<a id="insn-00baacd0"></a> `00baacd0` | `18 01 00 b9` | str w24,[x8] | `FALL_THROUGH`
<a id="insn-00baacd4"></a> `00baacd4` | `e0 1c 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baacd8"></a> `00baacd8` | `d8 02 40 b9` | ldr w24,[x22] | `FALL_THROUGH`
<a id="insn-00baacdc"></a> `00baacdc` | `df 02 13 eb` | cmp x22,x19 | `FALL_THROUGH`
<a id="insn-00baace0"></a> `00baace0` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00baace4"></a> `00baace4` | `00 ff ff 54` | b.eq 0x00baacc4 | `CONDITIONAL_JUMP`
<a id="insn-00baace8"></a> `00baace8` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00baacec"></a> `00baacec` | `fb 03 17 aa` | mov x27,x23 | `FALL_THROUGH`
<a id="insn-00baacf0"></a> `00baacf0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00baacf4"></a> `00baacf4` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00baacf8"></a> `00baacf8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00baacfc"></a> `00baacfc` | `39 01 08 8b` | add x25,x9,x8 | `FALL_THROUGH`
<a id="insn-00baad00"></a> `00baad00` | `3a 03 18 cb` | sub x26,x25,x24 | `FALL_THROUGH`
<a id="insn-00baad04"></a> `00baad04` | `7c 6a 7b b8` | ldr w28,[x19, x27, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00baad08"></a> `00baad08` | `48 03 80 b9` | ldrsw x8,[x26] | `FALL_THROUGH`
<a id="insn-00baad0c"></a> `00baad0c` | `29 03 1c cb` | sub x9,x25,x28 | `FALL_THROUGH`
<a id="insn-00baad10"></a> `00baad10` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00baad14"></a> `00baad14` | `48 03 08 cb` | sub x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00baad18"></a> `00baad18` | `08 09 40 79` | ldrh w8,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00baad1c"></a> `00baad1c` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00baad20"></a> `00baad20` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00baad24"></a> `00baad24` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00baad28"></a> `00baad28` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00baad2c"></a> `00baad2c` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00baad30"></a> `00baad30` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00baad34"></a> `00baad34` | `00 01 0b 8b` | add x0,x8,x11 | `FALL_THROUGH`
<a id="insn-00baad38"></a> `00baad38` | `14 44 40 b8` | ldr w20,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00baad3c"></a> `00baad3c` | `21 01 0a 8b` | add x1,x9,x10 | `FALL_THROUGH`
<a id="insn-00baad40"></a> `00baad40` | `35 44 40 b8` | ldr w21,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00baad44"></a> `00baad44` | `bf 02 14 6b` | cmp w21,w20 | `FALL_THROUGH`
<a id="insn-00baad48"></a> `00baad48` | `a2 32 94 1a` | csel w2,w21,w20,cc | `FALL_THROUGH`
<a id="insn-00baad4c"></a> `00baad4c` | `d5 c7 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00baad50"></a> `00baad50` | `9f 02 15 6b` | cmp w20,w21 | `FALL_THROUGH`
<a id="insn-00baad54"></a> `00baad54` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00baad58"></a> `00baad58` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00baad5c"></a> `00baad5c` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00baad60"></a> `00baad60` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00baad64"></a> `00baad64` | `a8 fa 07 36` | tbz w8,#0x0,0x00baacb8 | `CONDITIONAL_JUMP`
<a id="insn-00baad68"></a> `00baad68` | `68 02 1b 8b` | add x8,x19,x27 | `FALL_THROUGH`
<a id="insn-00baad6c"></a> `00baad6c` | `7b 13 00 d1` | sub x27,x27,#0x4 | `FALL_THROUGH`
<a id="insn-00baad70"></a> `00baad70` | `7f 13 00 b1` | cmn x27,#0x4 | `FALL_THROUGH`
<a id="insn-00baad74"></a> `00baad74` | `1c 05 00 b9` | str w28,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00baad78"></a> `00baad78` | `61 fc ff 54` | b.ne 0x00baad04 | `CONDITIONAL_JUMP`
<a id="insn-00baad7c"></a> `00baad7c` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00baad80"></a> `00baad80` | `d0 ff ff 17` | b 0x00baacc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00baad84"></a> `00baad84` | `19 ff 41 d3` | lsr x25,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00baad88"></a> `00baad88` | `7a 0a 19 8b` | add x26,x19,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baad8c"></a> `00baad8c` | `f6 03 05 aa` | mov x22,x5 | `FALL_THROUGH`
<a id="insn-00baad90"></a> `00baad90` | `1f 03 05 eb` | cmp x24,x5 | `FALL_THROUGH`
<a id="insn-00baad94"></a> `00baad94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00baad98"></a> `00baad98` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00baad9c"></a> `00baad9c` | `ed 03 00 54` | b.le 0x00baae18 | `CONDITIONAL_JUMP`
<a id="insn-00baada0"></a> `00baada0` | `f7 53 41 a9` | ldp x23,x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baada4"></a> `00baada4` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00baada8"></a> `00baada8` | `e5 03 16 aa` | mov x5,x22 | `FALL_THROUGH`
<a id="insn-00baadac"></a> `00baadac` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00baadb0"></a> `00baadb0` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00baadb4"></a> `00baadb4` | `73 da 02 94` | bl 0x00c61780 | `UNCONDITIONAL_CALL`
<a id="insn-00baadb8"></a> `00baadb8` | `18 03 19 cb` | sub x24,x24,x25 | `FALL_THROUGH`
<a id="insn-00baadbc"></a> `00baadbc` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00baadc0"></a> `00baadc0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baadc4"></a> `00baadc4` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00baadc8"></a> `00baadc8` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00baadcc"></a> `00baadcc` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00baadd0"></a> `00baadd0` | `e5 03 16 aa` | mov x5,x22 | `FALL_THROUGH`
<a id="insn-00baadd4"></a> `00baadd4` | `6b da 02 94` | bl 0x00c61780 | `UNCONDITIONAL_CALL`
<a id="insn-00baadd8"></a> `00baadd8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00baaddc"></a> `00baaddc` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00baade0"></a> `00baade0` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00baade4"></a> `00baade4` | `e3 03 14 aa` | mov x3,x20 | `FALL_THROUGH`
<a id="insn-00baade8"></a> `00baade8` | `e4 03 19 aa` | mov x4,x25 | `FALL_THROUGH`
<a id="insn-00baadec"></a> `00baadec` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-00baadf0"></a> `00baadf0` | `e6 03 17 aa` | mov x6,x23 | `FALL_THROUGH`
<a id="insn-00baadf4"></a> `00baadf4` | `e7 03 16 aa` | mov x7,x22 | `FALL_THROUGH`
<a id="insn-00baadf8"></a> `00baadf8` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00baadfc"></a> `00baadfc` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00baae00"></a> `00baae00` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baae04"></a> `00baae04` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baae08"></a> `00baae08` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baae0c"></a> `00baae0c` | `fc 6f 42 a9` | ldp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baae10"></a> `00baae10` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00baae14"></a> `00baae14` | `7f da 02 14` | b 0x00c61810 | `CALL_TERMINATOR`
<a id="insn-00baae18"></a> `00baae18` | `f7 53 41 a9` | ldp x23,x20,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baae1c"></a> `00baae1c` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00baae20"></a> `00baae20` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00baae24"></a> `00baae24` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00baae28"></a> `00baae28` | `a2 da 02 94` | bl 0x00c618b0 | `UNCONDITIONAL_CALL`
<a id="insn-00baae2c"></a> `00baae2c` | `f6 0a 19 8b` | add x22,x23,x25, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baae30"></a> `00baae30` | `03 03 19 cb` | sub x3,x24,x25 | `FALL_THROUGH`
<a id="insn-00baae34"></a> `00baae34` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00baae38"></a> `00baae38` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baae3c"></a> `00baae3c` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00baae40"></a> `00baae40` | `e4 03 16 aa` | mov x4,x22 | `FALL_THROUGH`
<a id="insn-00baae44"></a> `00baae44` | `f9 03 00 f9` | str x25,[sp] | `FALL_THROUGH`
<a id="insn-00baae48"></a> `00baae48` | `9a da 02 94` | bl 0x00c618b0 | `UNCONDITIONAL_CALL`
<a id="insn-00baae4c"></a> `00baae4c` | `f5 0a 18 8b` | add x21,x23,x24, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baae50"></a> `00baae50` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00baae54"></a> `00baae54` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00baae58"></a> `00baae58` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00baae5c"></a> `00baae5c` | `21 01 00 54` | b.ne 0x00baae80 | `CONDITIONAL_JUMP`
<a id="insn-00baae60"></a> `00baae60` | `2c 00 00 14` | b 0x00baaf10 | `UNCONDITIONAL_JUMP`
<a id="insn-00baae64"></a> `00baae64` | `5a 13 00 91` | add x26,x26,#0x4 | `FALL_THROUGH`
<a id="insn-00baae68"></a> `00baae68` | `79 02 00 b9` | str w25,[x19] | `FALL_THROUGH`
<a id="insn-00baae6c"></a> `00baae6c` | `5f 03 16 eb` | cmp x26,x22 | `FALL_THROUGH`
<a id="insn-00baae70"></a> `00baae70` | `73 12 00 91` | add x19,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00baae74"></a> `00baae74` | `80 06 00 54` | b.eq 0x00baaf44 | `CONDITIONAL_JUMP`
<a id="insn-00baae78"></a> `00baae78` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00baae7c"></a> `00baae7c` | `a0 04 00 54` | b.eq 0x00baaf10 | `CONDITIONAL_JUMP`
<a id="insn-00baae80"></a> `00baae80` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00baae84"></a> `00baae84` | `7c 03 40 b9` | ldr w28,[x27] | `FALL_THROUGH`
<a id="insn-00baae88"></a> `00baae88` | `59 03 40 b9` | ldr w25,[x26] | `FALL_THROUGH`
<a id="insn-00baae8c"></a> `00baae8c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00baae90"></a> `00baae90` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00baae94"></a> `00baae94` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00baae98"></a> `00baae98` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00baae9c"></a> `00baae9c` | `09 01 1c cb` | sub x9,x8,x28 | `FALL_THROUGH`
<a id="insn-00baaea0"></a> `00baaea0` | `08 01 19 cb` | sub x8,x8,x25 | `FALL_THROUGH`
<a id="insn-00baaea4"></a> `00baaea4` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00baaea8"></a> `00baaea8` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00baaeac"></a> `00baaeac` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00baaeb0"></a> `00baaeb0` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00baaeb4"></a> `00baaeb4` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00baaeb8"></a> `00baaeb8` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00baaebc"></a> `00baaebc` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00baaec0"></a> `00baaec0` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00baaec4"></a> `00baaec4` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00baaec8"></a> `00baaec8` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00baaecc"></a> `00baaecc` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00baaed0"></a> `00baaed0` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00baaed4"></a> `00baaed4` | `14 44 40 b8` | ldr w20,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00baaed8"></a> `00baaed8` | `37 44 40 b8` | ldr w23,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00baaedc"></a> `00baaedc` | `ff 02 14 6b` | cmp w23,w20 | `FALL_THROUGH`
<a id="insn-00baaee0"></a> `00baaee0` | `e2 32 94 1a` | csel w2,w23,w20,cc | `FALL_THROUGH`
<a id="insn-00baaee4"></a> `00baaee4` | `6f c7 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00baaee8"></a> `00baaee8` | `9f 02 17 6b` | cmp w20,w23 | `FALL_THROUGH`
<a id="insn-00baaeec"></a> `00baaeec` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00baaef0"></a> `00baaef0` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00baaef4"></a> `00baaef4` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00baaef8"></a> `00baaef8` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00baaefc"></a> `00baaefc` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baaf00"></a> `00baaf00` | `21 fb ff 54` | b.ne 0x00baae64 | `CONDITIONAL_JUMP`
<a id="insn-00baaf04"></a> `00baaf04` | `7c 02 00 b9` | str w28,[x19] | `FALL_THROUGH`
<a id="insn-00baaf08"></a> `00baaf08` | `7b 13 00 91` | add x27,x27,#0x4 | `FALL_THROUGH`
<a id="insn-00baaf0c"></a> `00baaf0c` | `d8 ff ff 17` | b 0x00baae6c | `UNCONDITIONAL_JUMP`
<a id="insn-00baaf10"></a> `00baaf10` | `5f 03 16 eb` | cmp x26,x22 | `FALL_THROUGH`
<a id="insn-00baaf14"></a> `00baaf14` | `e0 0a 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baaf18"></a> `00baaf18` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baaf1c"></a> `00baaf1c` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00baaf20"></a> `00baaf20` | `08 09 09 8b` | add x8,x8,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baaf24"></a> `00baaf24` | `08 01 1a cb` | sub x8,x8,x26 | `FALL_THROUGH`
<a id="insn-00baaf28"></a> `00baaf28` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baaf2c"></a> `00baaf2c` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00baaf30"></a> `00baaf30` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaf34"></a> `00baaf34` | `3f 21 00 f1` | cmp x9,#0x8 | `FALL_THROUGH`
<a id="insn-00baaf38"></a> `00baaf38` | `82 03 00 54` | b.cs 0x00baafa8 | `CONDITIONAL_JUMP`
<a id="insn-00baaf3c"></a> `00baaf3c` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00baaf40"></a> `00baaf40` | `48 00 00 14` | b 0x00bab060 | `UNCONDITIONAL_JUMP`
<a id="insn-00baaf44"></a> `00baaf44` | `7f 03 15 eb` | cmp x27,x21 | `FALL_THROUGH`
<a id="insn-00baaf48"></a> `00baaf48` | `40 09 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00baaf4c"></a> `00baaf4c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baaf50"></a> `00baaf50` | `08 09 18 8b` | add x8,x8,x24, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baaf54"></a> `00baaf54` | `08 01 1b cb` | sub x8,x8,x27 | `FALL_THROUGH`
<a id="insn-00baaf58"></a> `00baaf58` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baaf5c"></a> `00baaf5c` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00baaf60"></a> `00baaf60` | `29 05 00 91` | add x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaf64"></a> `00baaf64` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00baaf68"></a> `00baaf68` | `49 01 00 54` | b.ls 0x00baaf90 | `CONDITIONAL_JUMP`
<a id="insn-00baaf6c"></a> `00baaf6c` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00baaf70"></a> `00baaf70` | `0a 01 1b 8b` | add x10,x8,x27 | `FALL_THROUGH`
<a id="insn-00baaf74"></a> `00baaf74` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00baaf78"></a> `00baaf78` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00baaf7c"></a> `00baaf7c` | `c2 02 00 54` | b.cs 0x00baafd4 | `CONDITIONAL_JUMP`
<a id="insn-00baaf80"></a> `00baaf80` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00baaf84"></a> `00baaf84` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baaf88"></a> `00baaf88` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00baaf8c"></a> `00baaf8c` | `42 02 00 54` | b.cs 0x00baafd4 | `CONDITIONAL_JUMP`
<a id="insn-00baaf90"></a> `00baaf90` | `e8 03 1b aa` | mov x8,x27 | `FALL_THROUGH`
<a id="insn-00baaf94"></a> `00baaf94` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00baaf98"></a> `00baaf98` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00baaf9c"></a> `00baaf9c` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00baafa0"></a> `00baafa0` | `a1 ff ff 54` | b.ne 0x00baaf94 | `CONDITIONAL_JUMP`
<a id="insn-00baafa4"></a> `00baafa4` | `33 00 00 14` | b 0x00bab070 | `UNCONDITIONAL_JUMP`
<a id="insn-00baafa8"></a> `00baafa8` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00baafac"></a> `00baafac` | `0a 01 1a 8b` | add x10,x8,x26 | `FALL_THROUGH`
<a id="insn-00baafb0"></a> `00baafb0` | `4a 11 00 91` | add x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00baafb4"></a> `00baafb4` | `7f 02 0a eb` | cmp x19,x10 | `FALL_THROUGH`
<a id="insn-00baafb8"></a> `00baafb8` | `22 03 00 54` | b.cs 0x00bab01c | `CONDITIONAL_JUMP`
<a id="insn-00baafbc"></a> `00baafbc` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00baafc0"></a> `00baafc0` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baafc4"></a> `00baafc4` | `5f 03 08 eb` | cmp x26,x8 | `FALL_THROUGH`
<a id="insn-00baafc8"></a> `00baafc8` | `a2 02 00 54` | b.cs 0x00bab01c | `CONDITIONAL_JUMP`
<a id="insn-00baafcc"></a> `00baafcc` | `e8 03 1a aa` | mov x8,x26 | `FALL_THROUGH`
<a id="insn-00baafd0"></a> `00baafd0` | `24 00 00 14` | b 0x00bab060 | `UNCONDITIONAL_JUMP`
<a id="insn-00baafd4"></a> `00baafd4` | `28 f5 7e d3` | lsl x8,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00baafd8"></a> `00baafd8` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00baafdc"></a> `00baafdc` | `08 e9 7b 92` | and x8,x8,#-0x20 | `FALL_THROUGH`
<a id="insn-00baafe0"></a> `00baafe0` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00baafe4"></a> `00baafe4` | `6c 02 08 8b` | add x12,x19,x8 | `FALL_THROUGH`
<a id="insn-00baafe8"></a> `00baafe8` | `68 0b 0a 8b` | add x8,x27,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baafec"></a> `00baafec` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00baaff0"></a> `00baaff0` | `6e 03 0b 8b` | add x14,x27,x11 | `FALL_THROUGH`
<a id="insn-00baaff4"></a> `00baaff4` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00baaff8"></a> `00baaff8` | `6e 02 0b 8b` | add x14,x19,x11 | `FALL_THROUGH`
<a id="insn-00baaffc"></a> `00baaffc` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00bab000"></a> `00bab000` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bab004"></a> `00bab004` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bab008"></a> `00bab008` | `41 ff ff 54` | b.ne 0x00baaff0 | `CONDITIONAL_JUMP`
<a id="insn-00bab00c"></a> `00bab00c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bab010"></a> `00bab010` | `f3 03 0c aa` | mov x19,x12 | `FALL_THROUGH`
<a id="insn-00bab014"></a> `00bab014` | `01 fc ff 54` | b.ne 0x00baaf94 | `CONDITIONAL_JUMP`
<a id="insn-00bab018"></a> `00bab018` | `16 00 00 14` | b 0x00bab070 | `UNCONDITIONAL_JUMP`
<a id="insn-00bab01c"></a> `00bab01c` | `2c f5 7e d3` | lsl x12,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bab020"></a> `00bab020` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bab024"></a> `00bab024` | `8c e9 7b 92` | and x12,x12,#-0x20 | `FALL_THROUGH`
<a id="insn-00bab028"></a> `00bab028` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00bab02c"></a> `00bab02c` | `48 0b 0a 8b` | add x8,x26,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bab030"></a> `00bab030` | `6c 02 0c 8b` | add x12,x19,x12 | `FALL_THROUGH`
<a id="insn-00bab034"></a> `00bab034` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00bab038"></a> `00bab038` | `4e 03 0b 8b` | add x14,x26,x11 | `FALL_THROUGH`
<a id="insn-00bab03c"></a> `00bab03c` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bab040"></a> `00bab040` | `6e 02 0b 8b` | add x14,x19,x11 | `FALL_THROUGH`
<a id="insn-00bab044"></a> `00bab044` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00bab048"></a> `00bab048` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00bab04c"></a> `00bab04c` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00bab050"></a> `00bab050` | `41 ff ff 54` | b.ne 0x00bab038 | `CONDITIONAL_JUMP`
<a id="insn-00bab054"></a> `00bab054` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bab058"></a> `00bab058` | `f3 03 0c aa` | mov x19,x12 | `FALL_THROUGH`
<a id="insn-00bab05c"></a> `00bab05c` | `a0 00 00 54` | b.eq 0x00bab070 | `CONDITIONAL_JUMP`
<a id="insn-00bab060"></a> `00bab060` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00bab064"></a> `00bab064` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bab068"></a> `00bab068` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-00bab06c"></a> `00bab06c` | `a1 ff ff 54` | b.ne 0x00bab060 | `CONDITIONAL_JUMP`
<a id="insn-00bab070"></a> `00bab070` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bab074"></a> `00bab074` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bab078"></a> `00bab078` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bab07c"></a> `00bab07c` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bab080"></a> `00bab080` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bab084"></a> `00bab084` | `fc 6f 42 a9` | ldp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bab088"></a> `00bab088` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bab08c"></a> `00bab08c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baabc4`](#insn-00baabc4) 範囲 `[['00baabc4', '00baabef']]`
  - `CONDITIONAL_JUMP` [`00baabec`](#insn-00baabec) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baabec`](#insn-00baabec) → [`00baabf0`](#insn-00baabf0)
- ブロック [`00baabf0`](#insn-00baabf0) 範囲 `[['00baabf0', '00baabfb']]`
  - `CONDITIONAL_JUMP` [`00baabf8`](#insn-00baabf8) → [`00baac8c`](#insn-00baac8c)
  - `FALL_THROUGH` [`00baabf8`](#insn-00baabf8) → [`00baabfc`](#insn-00baabfc)
- ブロック [`00baabfc`](#insn-00baabfc) 範囲 `[['00baabfc', '00baac2b']]`
  - `FALL_THROUGH` [`00baac28`](#insn-00baac28) → [`00baac2c`](#insn-00baac2c)
- ブロック [`00baac2c`](#insn-00baac2c) 範囲 `[['00baac2c', '00baac37']]`
  - `FALL_THROUGH` [`00baac34`](#insn-00baac34) → [`00baac38`](#insn-00baac38)
- ブロック [`00baac38`](#insn-00baac38) 範囲 `[['00baac38', '00baac7f']]`
  - `CONDITIONAL_JUMP` [`00baac7c`](#insn-00baac7c) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baac7c`](#insn-00baac7c) → [`00baac80`](#insn-00baac80)
- ブロック [`00baac80`](#insn-00baac80) 範囲 `[['00baac80', '00baac8b']]`
  - `UNCONDITIONAL_JUMP` [`00baac88`](#insn-00baac88) → [`00bab070`](#insn-00bab070)
- ブロック [`00baac8c`](#insn-00baac8c) 範囲 `[['00baac8c', '00baac97']]`
  - `CONDITIONAL_JUMP` [`00baac94`](#insn-00baac94) → [`00baad84`](#insn-00baad84)
  - `FALL_THROUGH` [`00baac94`](#insn-00baac94) → [`00baac98`](#insn-00baac98)
- ブロック [`00baac98`](#insn-00baac98) 範囲 `[['00baac98', '00baac9f']]`
  - `CONDITIONAL_JUMP` [`00baac9c`](#insn-00baac9c) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baac9c`](#insn-00baac9c) → [`00baaca0`](#insn-00baaca0)
- ブロック [`00baaca0`](#insn-00baaca0) 範囲 `[['00baaca0', '00baacab']]`
  - `CONDITIONAL_JUMP` [`00baaca8`](#insn-00baaca8) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baaca8`](#insn-00baaca8) → [`00baacac`](#insn-00baacac)
- ブロック [`00baacac`](#insn-00baacac) 範囲 `[['00baacac', '00baacb7']]`
  - `UNCONDITIONAL_JUMP` [`00baacb4`](#insn-00baacb4) → [`00baacd8`](#insn-00baacd8)
- ブロック [`00baacb8`](#insn-00baacb8) 範囲 `[['00baacb8', '00baacbf']]`
  - `FALL_THROUGH` [`00baacbc`](#insn-00baacbc) → [`00baacc0`](#insn-00baacc0)
- ブロック [`00baacc0`](#insn-00baacc0) 範囲 `[['00baacc0', '00baacc3']]`
  - `FALL_THROUGH` [`00baacc0`](#insn-00baacc0) → [`00baacc4`](#insn-00baacc4)
- ブロック [`00baacc4`](#insn-00baacc4) 範囲 `[['00baacc4', '00baacd7']]`
  - `CONDITIONAL_JUMP` [`00baacd4`](#insn-00baacd4) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baacd4`](#insn-00baacd4) → [`00baacd8`](#insn-00baacd8)
- ブロック [`00baacd8`](#insn-00baacd8) 範囲 `[['00baacd8', '00baace7']]`
  - `CONDITIONAL_JUMP` [`00baace4`](#insn-00baace4) → [`00baacc4`](#insn-00baacc4)
  - `FALL_THROUGH` [`00baace4`](#insn-00baace4) → [`00baace8`](#insn-00baace8)
- ブロック [`00baace8`](#insn-00baace8) 範囲 `[['00baace8', '00baad03']]`
  - `FALL_THROUGH` [`00baad00`](#insn-00baad00) → [`00baad04`](#insn-00baad04)
- ブロック [`00baad04`](#insn-00baad04) 範囲 `[['00baad04', '00baad3f']]`
  - `FALL_THROUGH` [`00baad3c`](#insn-00baad3c) → [`00baad40`](#insn-00baad40)
- ブロック [`00baad40`](#insn-00baad40) 範囲 `[['00baad40', '00baad67']]`
  - `CONDITIONAL_JUMP` [`00baad64`](#insn-00baad64) → [`00baacb8`](#insn-00baacb8)
  - `FALL_THROUGH` [`00baad64`](#insn-00baad64) → [`00baad68`](#insn-00baad68)
- ブロック [`00baad68`](#insn-00baad68) 範囲 `[['00baad68', '00baad7b']]`
  - `CONDITIONAL_JUMP` [`00baad78`](#insn-00baad78) → [`00baad04`](#insn-00baad04)
  - `FALL_THROUGH` [`00baad78`](#insn-00baad78) → [`00baad7c`](#insn-00baad7c)
- ブロック [`00baad7c`](#insn-00baad7c) 範囲 `[['00baad7c', '00baad83']]`
  - `UNCONDITIONAL_JUMP` [`00baad80`](#insn-00baad80) → [`00baacc0`](#insn-00baacc0)
- ブロック [`00baad84`](#insn-00baad84) 範囲 `[['00baad84', '00baad9f']]`
  - `CONDITIONAL_JUMP` [`00baad9c`](#insn-00baad9c) → [`00baae18`](#insn-00baae18)
  - `FALL_THROUGH` [`00baad9c`](#insn-00baad9c) → [`00baada0`](#insn-00baada0)
- ブロック [`00baada0`](#insn-00baada0) 範囲 `[['00baada0', '00baade3']]`
  - `FALL_THROUGH` [`00baade0`](#insn-00baade0) → [`00baade4`](#insn-00baade4)
- ブロック [`00baade4`](#insn-00baade4) 範囲 `[['00baade4', '00baae07']]`
  - `FALL_THROUGH` [`00baae04`](#insn-00baae04) → [`00baae08`](#insn-00baae08)
- ブロック [`00baae08`](#insn-00baae08) 範囲 `[['00baae08', '00baae13']]`
  - `FALL_THROUGH` [`00baae10`](#insn-00baae10) → [`00baae14`](#insn-00baae14)
- ブロック [`00baae14`](#insn-00baae14) 範囲 `[['00baae14', '00baae17']]`
- ブロック [`00baae18`](#insn-00baae18) 範囲 `[['00baae18', '00baae2b']]`
  - `FALL_THROUGH` [`00baae28`](#insn-00baae28) → [`00baae2c`](#insn-00baae2c)
- ブロック [`00baae2c`](#insn-00baae2c) 範囲 `[['00baae2c', '00baae37']]`
  - `FALL_THROUGH` [`00baae34`](#insn-00baae34) → [`00baae38`](#insn-00baae38)
- ブロック [`00baae38`](#insn-00baae38) 範囲 `[['00baae38', '00baae5f']]`
  - `CONDITIONAL_JUMP` [`00baae5c`](#insn-00baae5c) → [`00baae80`](#insn-00baae80)
  - `FALL_THROUGH` [`00baae5c`](#insn-00baae5c) → [`00baae60`](#insn-00baae60)
- ブロック [`00baae60`](#insn-00baae60) 範囲 `[['00baae60', '00baae63']]`
  - `UNCONDITIONAL_JUMP` [`00baae60`](#insn-00baae60) → [`00baaf10`](#insn-00baaf10)
- ブロック [`00baae64`](#insn-00baae64) 範囲 `[['00baae64', '00baae6b']]`
  - `FALL_THROUGH` [`00baae68`](#insn-00baae68) → [`00baae6c`](#insn-00baae6c)
- ブロック [`00baae6c`](#insn-00baae6c) 範囲 `[['00baae6c', '00baae77']]`
  - `CONDITIONAL_JUMP` [`00baae74`](#insn-00baae74) → [`00baaf44`](#insn-00baaf44)
  - `FALL_THROUGH` [`00baae74`](#insn-00baae74) → [`00baae78`](#insn-00baae78)
- ブロック [`00baae78`](#insn-00baae78) 範囲 `[['00baae78', '00baae7f']]`
  - `CONDITIONAL_JUMP` [`00baae7c`](#insn-00baae7c) → [`00baaf10`](#insn-00baaf10)
  - `FALL_THROUGH` [`00baae7c`](#insn-00baae7c) → [`00baae80`](#insn-00baae80)
- ブロック [`00baae80`](#insn-00baae80) 範囲 `[['00baae80', '00baae8f']]`
  - `FALL_THROUGH` [`00baae8c`](#insn-00baae8c) → [`00baae90`](#insn-00baae90)
- ブロック [`00baae90`](#insn-00baae90) 範囲 `[['00baae90', '00baae93']]`
  - `FALL_THROUGH` [`00baae90`](#insn-00baae90) → [`00baae94`](#insn-00baae94)
- ブロック [`00baae94`](#insn-00baae94) 範囲 `[['00baae94', '00baae97']]`
  - `FALL_THROUGH` [`00baae94`](#insn-00baae94) → [`00baae98`](#insn-00baae98)
- ブロック [`00baae98`](#insn-00baae98) 範囲 `[['00baae98', '00baae9f']]`
  - `FALL_THROUGH` [`00baae9c`](#insn-00baae9c) → [`00baaea0`](#insn-00baaea0)
- ブロック [`00baaea0`](#insn-00baaea0) 範囲 `[['00baaea0', '00baaea7']]`
  - `FALL_THROUGH` [`00baaea4`](#insn-00baaea4) → [`00baaea8`](#insn-00baaea8)
- ブロック [`00baaea8`](#insn-00baaea8) 範囲 `[['00baaea8', '00baaeaf']]`
  - `FALL_THROUGH` [`00baaeac`](#insn-00baaeac) → [`00baaeb0`](#insn-00baaeb0)
- ブロック [`00baaeb0`](#insn-00baaeb0) 範囲 `[['00baaeb0', '00baaecf']]`
  - `FALL_THROUGH` [`00baaecc`](#insn-00baaecc) → [`00baaed0`](#insn-00baaed0)
- ブロック [`00baaed0`](#insn-00baaed0) 範囲 `[['00baaed0', '00baaeeb']]`
  - `FALL_THROUGH` [`00baaee8`](#insn-00baaee8) → [`00baaeec`](#insn-00baaeec)
- ブロック [`00baaeec`](#insn-00baaeec) 範囲 `[['00baaeec', '00baaef3']]`
  - `FALL_THROUGH` [`00baaef0`](#insn-00baaef0) → [`00baaef4`](#insn-00baaef4)
- ブロック [`00baaef4`](#insn-00baaef4) 範囲 `[['00baaef4', '00baaefb']]`
  - `FALL_THROUGH` [`00baaef8`](#insn-00baaef8) → [`00baaefc`](#insn-00baaefc)
- ブロック [`00baaefc`](#insn-00baaefc) 範囲 `[['00baaefc', '00baaf03']]`
  - `CONDITIONAL_JUMP` [`00baaf00`](#insn-00baaf00) → [`00baae64`](#insn-00baae64)
  - `FALL_THROUGH` [`00baaf00`](#insn-00baaf00) → [`00baaf04`](#insn-00baaf04)
- ブロック [`00baaf04`](#insn-00baaf04) 範囲 `[['00baaf04', '00baaf0b']]`
  - `FALL_THROUGH` [`00baaf08`](#insn-00baaf08) → [`00baaf0c`](#insn-00baaf0c)
- ブロック [`00baaf0c`](#insn-00baaf0c) 範囲 `[['00baaf0c', '00baaf0f']]`
  - `UNCONDITIONAL_JUMP` [`00baaf0c`](#insn-00baaf0c) → [`00baae6c`](#insn-00baae6c)
- ブロック [`00baaf10`](#insn-00baaf10) 範囲 `[['00baaf10', '00baaf17']]`
  - `CONDITIONAL_JUMP` [`00baaf14`](#insn-00baaf14) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baaf14`](#insn-00baaf14) → [`00baaf18`](#insn-00baaf18)
- ブロック [`00baaf18`](#insn-00baaf18) 範囲 `[['00baaf18', '00baaf27']]`
  - `FALL_THROUGH` [`00baaf24`](#insn-00baaf24) → [`00baaf28`](#insn-00baaf28)
- ブロック [`00baaf28`](#insn-00baaf28) 範囲 `[['00baaf28', '00baaf3b']]`
  - `CONDITIONAL_JUMP` [`00baaf38`](#insn-00baaf38) → [`00baafa8`](#insn-00baafa8)
  - `FALL_THROUGH` [`00baaf38`](#insn-00baaf38) → [`00baaf3c`](#insn-00baaf3c)
- ブロック [`00baaf3c`](#insn-00baaf3c) 範囲 `[['00baaf3c', '00baaf43']]`
  - `UNCONDITIONAL_JUMP` [`00baaf40`](#insn-00baaf40) → [`00bab060`](#insn-00bab060)
- ブロック [`00baaf44`](#insn-00baaf44) 範囲 `[['00baaf44', '00baaf4b']]`
  - `CONDITIONAL_JUMP` [`00baaf48`](#insn-00baaf48) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00baaf48`](#insn-00baaf48) → [`00baaf4c`](#insn-00baaf4c)
- ブロック [`00baaf4c`](#insn-00baaf4c) 範囲 `[['00baaf4c', '00baaf6b']]`
  - `CONDITIONAL_JUMP` [`00baaf68`](#insn-00baaf68) → [`00baaf90`](#insn-00baaf90)
  - `FALL_THROUGH` [`00baaf68`](#insn-00baaf68) → [`00baaf6c`](#insn-00baaf6c)
- ブロック [`00baaf6c`](#insn-00baaf6c) 範囲 `[['00baaf6c', '00baaf7f']]`
  - `CONDITIONAL_JUMP` [`00baaf7c`](#insn-00baaf7c) → [`00baafd4`](#insn-00baafd4)
  - `FALL_THROUGH` [`00baaf7c`](#insn-00baaf7c) → [`00baaf80`](#insn-00baaf80)
- ブロック [`00baaf80`](#insn-00baaf80) 範囲 `[['00baaf80', '00baaf8b']]`
  - `FALL_THROUGH` [`00baaf88`](#insn-00baaf88) → [`00baaf8c`](#insn-00baaf8c)
- ブロック [`00baaf8c`](#insn-00baaf8c) 範囲 `[['00baaf8c', '00baaf8f']]`
  - `CONDITIONAL_JUMP` [`00baaf8c`](#insn-00baaf8c) → [`00baafd4`](#insn-00baafd4)
  - `FALL_THROUGH` [`00baaf8c`](#insn-00baaf8c) → [`00baaf90`](#insn-00baaf90)
- ブロック [`00baaf90`](#insn-00baaf90) 範囲 `[['00baaf90', '00baaf93']]`
  - `FALL_THROUGH` [`00baaf90`](#insn-00baaf90) → [`00baaf94`](#insn-00baaf94)
- ブロック [`00baaf94`](#insn-00baaf94) 範囲 `[['00baaf94', '00baafa3']]`
  - `CONDITIONAL_JUMP` [`00baafa0`](#insn-00baafa0) → [`00baaf94`](#insn-00baaf94)
  - `FALL_THROUGH` [`00baafa0`](#insn-00baafa0) → [`00baafa4`](#insn-00baafa4)
- ブロック [`00baafa4`](#insn-00baafa4) 範囲 `[['00baafa4', '00baafa7']]`
  - `UNCONDITIONAL_JUMP` [`00baafa4`](#insn-00baafa4) → [`00bab070`](#insn-00bab070)
- ブロック [`00baafa8`](#insn-00baafa8) 範囲 `[['00baafa8', '00baafbb']]`
  - `CONDITIONAL_JUMP` [`00baafb8`](#insn-00baafb8) → [`00bab01c`](#insn-00bab01c)
  - `FALL_THROUGH` [`00baafb8`](#insn-00baafb8) → [`00baafbc`](#insn-00baafbc)
- ブロック [`00baafbc`](#insn-00baafbc) 範囲 `[['00baafbc', '00baafcb']]`
  - `CONDITIONAL_JUMP` [`00baafc8`](#insn-00baafc8) → [`00bab01c`](#insn-00bab01c)
  - `FALL_THROUGH` [`00baafc8`](#insn-00baafc8) → [`00baafcc`](#insn-00baafcc)
- ブロック [`00baafcc`](#insn-00baafcc) 範囲 `[['00baafcc', '00baafcf']]`
  - `FALL_THROUGH` [`00baafcc`](#insn-00baafcc) → [`00baafd0`](#insn-00baafd0)
- ブロック [`00baafd0`](#insn-00baafd0) 範囲 `[['00baafd0', '00baafd3']]`
  - `UNCONDITIONAL_JUMP` [`00baafd0`](#insn-00baafd0) → [`00bab060`](#insn-00bab060)
- ブロック [`00baafd4`](#insn-00baafd4) 範囲 `[['00baafd4', '00baafef']]`
  - `FALL_THROUGH` [`00baafec`](#insn-00baafec) → [`00baaff0`](#insn-00baaff0)
- ブロック [`00baaff0`](#insn-00baaff0) 範囲 `[['00baaff0', '00baaff3']]`
  - `FALL_THROUGH` [`00baaff0`](#insn-00baaff0) → [`00baaff4`](#insn-00baaff4)
- ブロック [`00baaff4`](#insn-00baaff4) 範囲 `[['00baaff4', '00bab007']]`
  - `FALL_THROUGH` [`00bab004`](#insn-00bab004) → [`00bab008`](#insn-00bab008)
- ブロック [`00bab008`](#insn-00bab008) 範囲 `[['00bab008', '00bab00b']]`
  - `CONDITIONAL_JUMP` [`00bab008`](#insn-00bab008) → [`00baaff0`](#insn-00baaff0)
  - `FALL_THROUGH` [`00bab008`](#insn-00bab008) → [`00bab00c`](#insn-00bab00c)
- ブロック [`00bab00c`](#insn-00bab00c) 範囲 `[['00bab00c', '00bab017']]`
  - `CONDITIONAL_JUMP` [`00bab014`](#insn-00bab014) → [`00baaf94`](#insn-00baaf94)
  - `FALL_THROUGH` [`00bab014`](#insn-00bab014) → [`00bab018`](#insn-00bab018)
- ブロック [`00bab018`](#insn-00bab018) 範囲 `[['00bab018', '00bab01b']]`
  - `UNCONDITIONAL_JUMP` [`00bab018`](#insn-00bab018) → [`00bab070`](#insn-00bab070)
- ブロック [`00bab01c`](#insn-00bab01c) 範囲 `[['00bab01c', '00bab02f']]`
  - `FALL_THROUGH` [`00bab02c`](#insn-00bab02c) → [`00bab030`](#insn-00bab030)
- ブロック [`00bab030`](#insn-00bab030) 範囲 `[['00bab030', '00bab037']]`
  - `FALL_THROUGH` [`00bab034`](#insn-00bab034) → [`00bab038`](#insn-00bab038)
- ブロック [`00bab038`](#insn-00bab038) 範囲 `[['00bab038', '00bab04b']]`
  - `FALL_THROUGH` [`00bab048`](#insn-00bab048) → [`00bab04c`](#insn-00bab04c)
- ブロック [`00bab04c`](#insn-00bab04c) 範囲 `[['00bab04c', '00bab053']]`
  - `CONDITIONAL_JUMP` [`00bab050`](#insn-00bab050) → [`00bab038`](#insn-00bab038)
  - `FALL_THROUGH` [`00bab050`](#insn-00bab050) → [`00bab054`](#insn-00bab054)
- ブロック [`00bab054`](#insn-00bab054) 範囲 `[['00bab054', '00bab05f']]`
  - `CONDITIONAL_JUMP` [`00bab05c`](#insn-00bab05c) → [`00bab070`](#insn-00bab070)
  - `FALL_THROUGH` [`00bab05c`](#insn-00bab05c) → [`00bab060`](#insn-00bab060)
- ブロック [`00bab060`](#insn-00bab060) 範囲 `[['00bab060', '00bab06f']]`
  - `CONDITIONAL_JUMP` [`00bab06c`](#insn-00bab06c) → [`00bab060`](#insn-00bab060)
  - `FALL_THROUGH` [`00bab06c`](#insn-00bab06c) → [`00bab070`](#insn-00bab070)
- ブロック [`00bab070`](#insn-00bab070) 範囲 `[['00bab070', '00bab077']]`
  - `FALL_THROUGH` [`00bab074`](#insn-00bab074) → [`00bab078`](#insn-00bab078)
- ブロック [`00bab078`](#insn-00bab078) 範囲 `[['00bab078', '00bab08f']]`

## 命令位置別の参照

- [`00baabc8`](#insn-00baabc8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabcc`](#insn-00baabcc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabd0`](#insn-00baabd0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabd4`](#insn-00baabd4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabd8`](#insn-00baabd8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabdc`](#insn-00baabdc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabe8`](#insn-00baabe8) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabec`](#insn-00baabec) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabf8`](#insn-00baabf8) → [`00baac8c`](#insn-00baac8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabfc`](#insn-00baabfc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac60`](#insn-00baac60) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00baac7c`](#insn-00baac7c) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac88`](#insn-00baac88) → [`00bab070`](#insn-00bab070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac94`](#insn-00baac94) → [`00baad84`](#insn-00baad84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baac9c`](#insn-00baac9c) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaca8`](#insn-00baaca8) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baacb0`](#insn-00baacb0) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baacb4`](#insn-00baacb4) → [`00baacd8`](#insn-00baacd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baacc0`](#insn-00baacc0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baacd4`](#insn-00baacd4) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baace4`](#insn-00baace4) → [`00baacc4`](#insn-00baacc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baace8`](#insn-00baace8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baad4c`](#insn-00baad4c) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00baad64`](#insn-00baad64) → [`00baacb8`](#insn-00baacb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baad78`](#insn-00baad78) → [`00baad04`](#insn-00baad04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baad80`](#insn-00baad80) → [`00baacc0`](#insn-00baacc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baad9c`](#insn-00baad9c) → [`00baae18`](#insn-00baae18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baada0`](#insn-00baada0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baadb4`](#insn-00baadb4) → [`00c61780`](../00c61/00c61780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61780` · 推定シンボル `None` · 推定型 `None`
- [`00baadd4`](#insn-00baadd4) → [`00c61780`](../00c61/00c61780.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61780` · 推定シンボル `None` · 推定型 `None`
- [`00baadf8`](#insn-00baadf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baadfc`](#insn-00baadfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae00`](#insn-00baae00) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae04`](#insn-00baae04) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae08`](#insn-00baae08) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae0c`](#insn-00baae0c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae14`](#insn-00baae14) → [`00c61810`](../00c61/00c61810.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61810` · 推定シンボル `None` · 推定型 `None`
- [`00baae18`](#insn-00baae18) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae28`](#insn-00baae28) → [`00c618b0`](../00c61/00c618b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c618b0` · 推定シンボル `None` · 推定型 `None`
- [`00baae44`](#insn-00baae44) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae48`](#insn-00baae48) → [`00c618b0`](../00c61/00c618b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c618b0` · 推定シンボル `None` · 推定型 `None`
- [`00baae5c`](#insn-00baae5c) → [`00baae80`](#insn-00baae80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae60`](#insn-00baae60) → [`00baaf10`](#insn-00baaf10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae74`](#insn-00baae74) → [`00baaf44`](#insn-00baaf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae7c`](#insn-00baae7c) → [`00baaf10`](#insn-00baaf10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baae80`](#insn-00baae80) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaee4`](#insn-00baaee4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00baaf00`](#insn-00baaf00) → [`00baae64`](#insn-00baae64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf0c`](#insn-00baaf0c) → [`00baae6c`](#insn-00baae6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf14`](#insn-00baaf14) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf18`](#insn-00baaf18) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf1c`](#insn-00baaf1c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf38`](#insn-00baaf38) → [`00baafa8`](#insn-00baafa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf40`](#insn-00baaf40) → [`00bab060`](#insn-00bab060) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf48`](#insn-00baaf48) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf4c`](#insn-00baaf4c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf68`](#insn-00baaf68) → [`00baaf90`](#insn-00baaf90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf7c`](#insn-00baaf7c) → [`00baafd4`](#insn-00baafd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaf8c`](#insn-00baaf8c) → [`00baafd4`](#insn-00baafd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafa0`](#insn-00baafa0) → [`00baaf94`](#insn-00baaf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafa4`](#insn-00baafa4) → [`00bab070`](#insn-00bab070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafb8`](#insn-00baafb8) → [`00bab01c`](#insn-00bab01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafc8`](#insn-00baafc8) → [`00bab01c`](#insn-00bab01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baafd0`](#insn-00baafd0) → [`00bab060`](#insn-00bab060) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab008`](#insn-00bab008) → [`00baaff0`](#insn-00baaff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab014`](#insn-00bab014) → [`00baaf94`](#insn-00baaf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab018`](#insn-00bab018) → [`00bab070`](#insn-00bab070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab050`](#insn-00bab050) → [`00bab038`](#insn-00bab038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab05c`](#insn-00bab05c) → [`00bab070`](#insn-00bab070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab06c`](#insn-00bab06c) → [`00bab060`](#insn-00bab060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab070`](#insn-00bab070) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab074`](#insn-00bab074) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab078`](#insn-00bab078) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab07c`](#insn-00bab07c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab080`](#insn-00bab080) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bab084`](#insn-00bab084) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baabc8`](#insn-00baabc8)

~~~json
{
  "source": "00baabc8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabcc`](#insn-00baabcc)

~~~json
{
  "source": "00baabcc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabd0`](#insn-00baabd0)

~~~json
{
  "source": "00baabd0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabd4`](#insn-00baabd4)

~~~json
{
  "source": "00baabd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabd8`](#insn-00baabd8)

~~~json
{
  "source": "00baabd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabdc`](#insn-00baabdc)

~~~json
{
  "source": "00baabdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabe8`](#insn-00baabe8)

~~~json
{
  "source": "00baabe8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabec`](#insn-00baabec)

~~~json
{
  "source": "00baabec",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabf8`](#insn-00baabf8)

~~~json
{
  "source": "00baabf8",
  "target": "00baac8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabfc`](#insn-00baabfc)

~~~json
{
  "source": "00baabfc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac60`](#insn-00baac60)

~~~json
{
  "source": "00baac60",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baac7c`](#insn-00baac7c)

~~~json
{
  "source": "00baac7c",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac88`](#insn-00baac88)

~~~json
{
  "source": "00baac88",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac94`](#insn-00baac94)

~~~json
{
  "source": "00baac94",
  "target": "00baad84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baac9c`](#insn-00baac9c)

~~~json
{
  "source": "00baac9c",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaca8`](#insn-00baaca8)

~~~json
{
  "source": "00baaca8",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baacb0`](#insn-00baacb0)

~~~json
{
  "source": "00baacb0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baacb4`](#insn-00baacb4)

~~~json
{
  "source": "00baacb4",
  "target": "00baacd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baacc0`](#insn-00baacc0)

~~~json
{
  "source": "00baacc0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baacd4`](#insn-00baacd4)

~~~json
{
  "source": "00baacd4",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baace4`](#insn-00baace4)

~~~json
{
  "source": "00baace4",
  "target": "00baacc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baace8`](#insn-00baace8)

~~~json
{
  "source": "00baace8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baad4c`](#insn-00baad4c)

~~~json
{
  "source": "00baad4c",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baad64`](#insn-00baad64)

~~~json
{
  "source": "00baad64",
  "target": "00baacb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baad78`](#insn-00baad78)

~~~json
{
  "source": "00baad78",
  "target": "00baad04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baad80`](#insn-00baad80)

~~~json
{
  "source": "00baad80",
  "target": "00baacc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baad9c`](#insn-00baad9c)

~~~json
{
  "source": "00baad9c",
  "target": "00baae18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baada0`](#insn-00baada0)

~~~json
{
  "source": "00baada0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baadb4`](#insn-00baadb4)

~~~json
{
  "source": "00baadb4",
  "target": "00c61780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baadd4`](#insn-00baadd4)

~~~json
{
  "source": "00baadd4",
  "target": "00c61780",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baadf8`](#insn-00baadf8)

~~~json
{
  "source": "00baadf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baadfc`](#insn-00baadfc)

~~~json
{
  "source": "00baadfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae00`](#insn-00baae00)

~~~json
{
  "source": "00baae00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae04`](#insn-00baae04)

~~~json
{
  "source": "00baae04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae08`](#insn-00baae08)

~~~json
{
  "source": "00baae08",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae0c`](#insn-00baae0c)

~~~json
{
  "source": "00baae0c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae14`](#insn-00baae14)

~~~json
{
  "source": "00baae14",
  "target": "00c61810",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baae18`](#insn-00baae18)

~~~json
{
  "source": "00baae18",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae28`](#insn-00baae28)

~~~json
{
  "source": "00baae28",
  "target": "00c618b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baae44`](#insn-00baae44)

~~~json
{
  "source": "00baae44",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae48`](#insn-00baae48)

~~~json
{
  "source": "00baae48",
  "target": "00c618b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baae5c`](#insn-00baae5c)

~~~json
{
  "source": "00baae5c",
  "target": "00baae80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae60`](#insn-00baae60)

~~~json
{
  "source": "00baae60",
  "target": "00baaf10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae74`](#insn-00baae74)

~~~json
{
  "source": "00baae74",
  "target": "00baaf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae7c`](#insn-00baae7c)

~~~json
{
  "source": "00baae7c",
  "target": "00baaf10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baae80`](#insn-00baae80)

~~~json
{
  "source": "00baae80",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaee4`](#insn-00baaee4)

~~~json
{
  "source": "00baaee4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baaf00`](#insn-00baaf00)

~~~json
{
  "source": "00baaf00",
  "target": "00baae64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf0c`](#insn-00baaf0c)

~~~json
{
  "source": "00baaf0c",
  "target": "00baae6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf14`](#insn-00baaf14)

~~~json
{
  "source": "00baaf14",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf18`](#insn-00baaf18)

~~~json
{
  "source": "00baaf18",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf1c`](#insn-00baaf1c)

~~~json
{
  "source": "00baaf1c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf38`](#insn-00baaf38)

~~~json
{
  "source": "00baaf38",
  "target": "00baafa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf40`](#insn-00baaf40)

~~~json
{
  "source": "00baaf40",
  "target": "00bab060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf48`](#insn-00baaf48)

~~~json
{
  "source": "00baaf48",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf4c`](#insn-00baaf4c)

~~~json
{
  "source": "00baaf4c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf68`](#insn-00baaf68)

~~~json
{
  "source": "00baaf68",
  "target": "00baaf90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf7c`](#insn-00baaf7c)

~~~json
{
  "source": "00baaf7c",
  "target": "00baafd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaf8c`](#insn-00baaf8c)

~~~json
{
  "source": "00baaf8c",
  "target": "00baafd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafa0`](#insn-00baafa0)

~~~json
{
  "source": "00baafa0",
  "target": "00baaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafa4`](#insn-00baafa4)

~~~json
{
  "source": "00baafa4",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafb8`](#insn-00baafb8)

~~~json
{
  "source": "00baafb8",
  "target": "00bab01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafc8`](#insn-00baafc8)

~~~json
{
  "source": "00baafc8",
  "target": "00bab01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baafd0`](#insn-00baafd0)

~~~json
{
  "source": "00baafd0",
  "target": "00bab060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab008`](#insn-00bab008)

~~~json
{
  "source": "00bab008",
  "target": "00baaff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab014`](#insn-00bab014)

~~~json
{
  "source": "00bab014",
  "target": "00baaf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab018`](#insn-00bab018)

~~~json
{
  "source": "00bab018",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab050`](#insn-00bab050)

~~~json
{
  "source": "00bab050",
  "target": "00bab038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab05c`](#insn-00bab05c)

~~~json
{
  "source": "00bab05c",
  "target": "00bab070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab06c`](#insn-00bab06c)

~~~json
{
  "source": "00bab06c",
  "target": "00bab060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab070`](#insn-00bab070)

~~~json
{
  "source": "00bab070",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab074`](#insn-00bab074)

~~~json
{
  "source": "00bab074",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab078`](#insn-00bab078)

~~~json
{
  "source": "00bab078",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab07c`](#insn-00bab07c)

~~~json
{
  "source": "00bab07c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab080`](#insn-00bab080)

~~~json
{
  "source": "00bab080",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bab084`](#insn-00bab084)

~~~json
{
  "source": "00bab084",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

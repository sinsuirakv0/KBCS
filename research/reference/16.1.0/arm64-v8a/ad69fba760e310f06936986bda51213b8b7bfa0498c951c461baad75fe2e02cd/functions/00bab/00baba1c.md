# 00baba1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba80e0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba80e0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-bb5d3fc0f2f4734a119df252b6cb6e78)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baba1c",
  "name": "_ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeE",
  "size": 732,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b38afeacc5458831652b4b01228fb7950581a239c83755323ab8b0c99754e4c5",
  "source_text_sha256": "b38afeacc5458831652b4b01228fb7950581a239c83755323ab8b0c99754e4c5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baba1c",
        "00babcf7"
      ]
    ],
    "bytes_sha256": "ce80c8c57e090689d777925d0ab419e36fe1a4aa512d2350761c911aaa6d717b",
    "instruction_count": 183,
    "instruction_bytes": 732,
    "body_bytes": 732,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c619d0](../00c61/00c619d0.md)

## 呼び出し先

- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cca0](../00c5c/00c5cca0.md)
- [00c61910](../00c61/00c61910.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6657 bytes

~~~c

void _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0_SC_SC_T_NS_15iterator_traitsISC_E15difference_typeESG_PNSF_10value_typeE
               (uint *param_1,uint *param_2,uint *param_3,long *param_4,long param_5,long param_6,
               uint *param_7)

{
  ulong uVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  long lVar7;
  bool bVar8;
  int iVar9;
  uint *puVar10;
  uint *puVar11;
  uint *puVar12;
  int *piVar13;
  uint *puVar14;
  long lVar15;
  int *piVar16;
  ulong uVar17;
  ulong uVar18;
  undefined8 uVar19;
  undefined8 uVar20;
  undefined8 uVar21;
  long local_70;
  long local_68;
  
                    /* try { // try from 00baba2c to 00caba37 has its CatchHandler @ 00babe48 */
                    /* try { // try from 00baba38 to 00caba47 has its CatchHandler @ 00babe14 */
  lVar7 = tpidr_el0;
  local_68 = *(long *)(lVar7 + 0x28);
  if (param_5 <= param_6) {
    puVar11 = param_7;
    if (param_1 != param_2) {
                    /* try { // try from 00babbec to 00cabbf3 has its CatchHandler @ 00babe74 */
      uVar17 = (long)param_2 + (-4 - (long)param_1);
      uVar1 = (uVar17 >> 2) + 1;
      puVar10 = param_7;
      puVar14 = param_1;
      if ((7 < uVar1) &&
         ((lVar15 = (uVar17 & 0xfffffffffffffffc) + 4, (uint *)((long)param_1 + lVar15) <= param_7
          || ((uint *)((long)param_7 + lVar15) <= param_1)))) {
        uVar18 = uVar1 & 0x7ffffffffffffff8;
        puVar10 = param_7 + 4;
        puVar11 = param_7 + uVar18;
                    /* try { // try from 00babc44 to 00cabc4b has its CatchHandler @ 00babe7c */
        puVar14 = param_1 + 4;
        uVar17 = uVar18;
        do {
          puVar12 = puVar14 + -2;
                    /* try { // try from 00babc4c to 00cabc67 has its CatchHandler @ 00babea8 */
          uVar19 = *(undefined8 *)(puVar14 + -4);
          uVar21 = *(undefined8 *)(puVar14 + 2);
          uVar20 = *(undefined8 *)puVar14;
          uVar17 = uVar17 - 8;
          puVar14 = puVar14 + 8;
          *(undefined8 *)(puVar10 + -2) = *(undefined8 *)puVar12;
          *(undefined8 *)(puVar10 + -4) = uVar19;
          *(undefined8 *)(puVar10 + 2) = uVar21;
          *(undefined8 *)puVar10 = uVar20;
          puVar10 = puVar10 + 8;
        } while (uVar17 != 0);
        puVar10 = puVar11;
        puVar14 = param_1 + uVar18;
        if (uVar1 == uVar18) goto LAB_00babc7c;
      }
      do {
        puVar12 = puVar14 + 1;
        puVar11 = puVar10 + 1;
        *puVar10 = *puVar14;
        puVar10 = puVar11;
        puVar14 = puVar12;
      } while (param_2 != puVar12);
    }
LAB_00babc7c:
    local_70 = *param_4;
    _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_
              (param_7,puVar11,param_2,param_3,param_1,&local_70);
    goto LAB_00babc9c;
  }
                    /* try { // try from 00baba68 to 00caba6f has its CatchHandler @ 00babe0c */
  if (param_2 == param_3) goto LAB_00babc9c;
  uVar17 = (long)param_3 + (-4 - (long)param_2);
  uVar1 = (uVar17 >> 2) + 1;
                    /* try { // try from 00baba8c to 00caba9f has its CatchHandler @ 00babe74 */
  puVar11 = param_2;
  puVar10 = param_7;
                    /* try { // try from 00babaa8 to 00cabaaf has its CatchHandler @ 00babea0 */
                    /* try { // try from 00babab4 to 00cababf has its CatchHandler @ 00babe98 */
  if ((uVar1 < 8) ||
     ((lVar15 = (uVar17 & 0xfffffffffffffffc) + 4, param_7 < (uint *)((long)param_2 + lVar15) &&
      (param_2 < (uint *)((long)param_7 + lVar15))))) {
LAB_00babaf4:
    do {
      puVar12 = puVar11 + 1;
                    /* try { // try from 00babaf8 to 00cabaff has its CatchHandler @ 00babe84 */
      puVar14 = puVar10 + 1;
      *puVar10 = *puVar11;
      puVar11 = puVar12;
      puVar10 = puVar14;
    } while (param_3 != puVar12);
  }
  else {
    uVar18 = uVar1 & 0x7ffffffffffffff8;
                    /* try { // try from 00babac0 to 00cabad3 has its CatchHandler @ 00babe90 */
    puVar11 = param_7 + 4;
    puVar10 = param_2 + 4;
    uVar17 = uVar18;
    do {
      puVar14 = puVar10 + -2;
      uVar19 = *(undefined8 *)(puVar10 + -4);
      uVar21 = *(undefined8 *)(puVar10 + 2);
      uVar20 = *(undefined8 *)puVar10;
      uVar17 = uVar17 - 8;
      puVar10 = puVar10 + 8;
      *(undefined8 *)(puVar11 + -2) = *(undefined8 *)puVar14;
      *(undefined8 *)(puVar11 + -4) = uVar19;
      *(undefined8 *)(puVar11 + 2) = uVar21;
      *(undefined8 *)puVar11 = uVar20;
      puVar11 = puVar11 + 8;
    } while (uVar17 != 0);
    puVar11 = param_2 + uVar18;
    puVar10 = param_7 + uVar18;
    puVar14 = param_7 + uVar18;
    if (uVar1 != uVar18) goto LAB_00babaf4;
  }
  while (puVar14 != param_7) {
    param_3 = param_3 + -1;
    if (param_2 == param_1) {
                    /* try { // try from 00babcd0 to 00cabcdb has its CatchHandler @ 00babe6c */
      lVar15 = 0;
      do {
                    /* try { // try from 00babcdc to 00cabce7 has its CatchHandler @ 00babdf8 */
        *(undefined4 *)((long)param_3 + lVar15) = *(undefined4 *)((long)puVar14 + lVar15 + -4);
        lVar15 = lVar15 + -4;
                    /* try { // try from 00babce8 to 00cabf0b has its CatchHandler @ 00bab9b8 */
      } while ((long)param_7 - (long)puVar14 != lVar15);
      break;
    }
    uVar3 = param_2[-1];
                    /* try { // try from 00babb48 to 00cabb53 has its CatchHandler @ 00babe8c */
    uVar4 = puVar14[-1];
    lVar15 = *(long *)(*param_4 + 0x38) + *(long *)(*param_4 + 0x28);
    piVar16 = (int *)(lVar15 - (ulong)uVar4);
    piVar13 = (int *)(lVar15 - (ulong)uVar3);
    puVar11 = (uint *)((long)piVar16 + (ulong)*(ushort *)((long)piVar16 + (4 - (long)*piVar16)));
    puVar10 = (uint *)((long)piVar13 + (ulong)*(ushort *)((long)piVar13 + (4 - (long)*piVar13)));
    puVar11 = (uint *)((long)puVar11 + (ulong)*puVar11);
    puVar10 = (uint *)((long)puVar10 + (ulong)*puVar10);
    uVar5 = *puVar11;
    uVar6 = *puVar10;
    uVar2 = uVar6;
    if (uVar5 <= uVar6) {
      uVar2 = uVar5;
    }
    iVar9 = memcmp(puVar11 + 1,puVar10 + 1,(ulong)uVar2);
    bVar8 = uVar5 < uVar6;
    if (iVar9 != 0) {
      bVar8 = iVar9 < 0;
    }
    if (bVar8) {
      *param_3 = uVar3;
      param_2 = param_2 + -1;
    }
    else {
      *param_3 = uVar4;
      puVar14 = puVar14 + -1;
    }
  }
LAB_00babc9c:
  if (*(long *)(lVar7 + 0x28) != local_68) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baba1c"></a> `00baba1c` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00baba20"></a> `00baba20` | `fc 6f 03 a9` | stp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baba24"></a> `00baba24` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baba28"></a> `00baba28` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baba2c"></a> `00baba2c` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00baba30"></a> `00baba30` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00baba34"></a> `00baba34` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00baba38"></a> `00baba38` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00baba3c"></a> `00baba3c` | `e3 0b 00 f9` | str x3,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baba40"></a> `00baba40` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00baba44"></a> `00baba44` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00baba48"></a> `00baba48` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00baba4c"></a> `00baba4c` | `fa 03 06 aa` | mov x26,x6 | `FALL_THROUGH`
<a id="insn-00baba50"></a> `00baba50` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00baba54"></a> `00baba54` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00baba58"></a> `00baba58` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baba5c"></a> `00baba5c` | `9f 00 05 eb` | cmp x4,x5 | `FALL_THROUGH`
<a id="insn-00baba60"></a> `00baba60` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00baba64"></a> `00baba64` | `cd 0b 00 54` | b.le 0x00babbdc | `CONDITIONAL_JUMP`
<a id="insn-00baba68"></a> `00baba68` | `bf 02 03 eb` | cmp x21,x3 | `FALL_THROUGH`
<a id="insn-00baba6c"></a> `00baba6c` | `80 11 00 54` | b.eq 0x00babc9c | `CONDITIONAL_JUMP`
<a id="insn-00baba70"></a> `00baba70` | `68 00 15 cb` | sub x8,x3,x21 | `FALL_THROUGH`
<a id="insn-00baba74"></a> `00baba74` | `0a 11 00 d1` | sub x10,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baba78"></a> `00baba78` | `48 fd 42 d3` | lsr x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00baba7c"></a> `00baba7c` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baba80"></a> `00baba80` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00baba84"></a> `00baba84` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00baba88"></a> `00baba88` | `f8 03 1a aa` | mov x24,x26 | `FALL_THROUGH`
<a id="insn-00baba8c"></a> `00baba8c` | `49 03 00 54` | b.ls 0x00babaf4 | `CONDITIONAL_JUMP`
<a id="insn-00baba90"></a> `00baba90` | `48 f5 7e 92` | and x8,x10,#-0x4 | `FALL_THROUGH`
<a id="insn-00baba94"></a> `00baba94` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baba98"></a> `00baba98` | `aa 02 08 8b` | add x10,x21,x8 | `FALL_THROUGH`
<a id="insn-00baba9c"></a> `00baba9c` | `5f 01 1a eb` | cmp x10,x26 | `FALL_THROUGH`
<a id="insn-00babaa0"></a> `00babaa0` | `c9 00 00 54` | b.ls 0x00babab8 | `CONDITIONAL_JUMP`
<a id="insn-00babaa4"></a> `00babaa4` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00babaa8"></a> `00babaa8` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00babaac"></a> `00babaac` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00babab0"></a> `00babab0` | `f8 03 1a aa` | mov x24,x26 | `FALL_THROUGH`
<a id="insn-00babab4"></a> `00babab4` | `08 02 00 54` | b.hi 0x00babaf4 | `CONDITIONAL_JUMP`
<a id="insn-00babab8"></a> `00babab8` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bababc"></a> `00bababc` | `4c f5 7e d3` | lsl x12,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00babac0"></a> `00babac0` | `4b 43 00 91` | add x11,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00babac4"></a> `00babac4` | `a8 02 0c 8b` | add x8,x21,x12 | `FALL_THROUGH`
<a id="insn-00babac8"></a> `00babac8` | `58 03 0c 8b` | add x24,x26,x12 | `FALL_THROUGH`
<a id="insn-00babacc"></a> `00babacc` | `ac 42 00 91` | add x12,x21,#0x10 | `FALL_THROUGH`
<a id="insn-00babad0"></a> `00babad0` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00babad4"></a> `00babad4` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00babad8"></a> `00babad8` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00babadc"></a> `00babadc` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00babae0"></a> `00babae0` | `60 85 3f ad` | stp q0,q1,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00babae4"></a> `00babae4` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00babae8"></a> `00babae8` | `61 ff ff 54` | b.ne 0x00babad4 | `CONDITIONAL_JUMP`
<a id="insn-00babaec"></a> `00babaec` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00babaf0"></a> `00babaf0` | `a0 00 00 54` | b.eq 0x00babb04 | `CONDITIONAL_JUMP`
<a id="insn-00babaf4"></a> `00babaf4` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00babaf8"></a> `00babaf8` | `7f 00 08 eb` | cmp x3,x8 | `FALL_THROUGH`
<a id="insn-00babafc"></a> `00babafc` | `09 47 00 b8` | str w9,[x24], #0x4 | `FALL_THROUGH`
<a id="insn-00babb00"></a> `00babb00` | `a1 ff ff 54` | b.ne 0x00babaf4 | `CONDITIONAL_JUMP`
<a id="insn-00babb04"></a> `00babb04` | `1f 03 1a eb` | cmp x24,x26 | `FALL_THROUGH`
<a id="insn-00babb08"></a> `00babb08` | `a0 0c 00 54` | b.eq 0x00babc9c | `CONDITIONAL_JUMP`
<a id="insn-00babb0c"></a> `00babb0c` | `79 10 00 d1` | sub x25,x3,#0x4 | `FALL_THROUGH`
<a id="insn-00babb10"></a> `00babb10` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00babb14"></a> `00babb14` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00babb18"></a> `00babb18` | `21 01 00 54` | b.ne 0x00babb3c | `CONDITIONAL_JUMP`
<a id="insn-00babb1c"></a> `00babb1c` | `6d 00 00 14` | b 0x00babcd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00babb20"></a> `00babb20` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00babb24"></a> `00babb24` | `37 03 00 b9` | str w23,[x25] | `FALL_THROUGH`
<a id="insn-00babb28"></a> `00babb28` | `1f 01 1a eb` | cmp x8,x26 | `FALL_THROUGH`
<a id="insn-00babb2c"></a> `00babb2c` | `39 13 00 d1` | sub x25,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00babb30"></a> `00babb30` | `60 0b 00 54` | b.eq 0x00babc9c | `CONDITIONAL_JUMP`
<a id="insn-00babb34"></a> `00babb34` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00babb38"></a> `00babb38` | `c0 0c 00 54` | b.eq 0x00babcd0 | `CONDITIONAL_JUMP`
<a id="insn-00babb3c"></a> `00babb3c` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00babb40"></a> `00babb40` | `fb 03 15 aa` | mov x27,x21 | `FALL_THROUGH`
<a id="insn-00babb44"></a> `00babb44` | `7c cf 5f b8` | ldr w28,[x27, #-0x4]! | `FALL_THROUGH`
<a id="insn-00babb48"></a> `00babb48` | `17 cf 5f b8` | ldr w23,[x24, #-0x4]! | `FALL_THROUGH`
<a id="insn-00babb4c"></a> `00babb4c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00babb50"></a> `00babb50` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00babb54"></a> `00babb54` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00babb58"></a> `00babb58` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00babb5c"></a> `00babb5c` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00babb60"></a> `00babb60` | `09 01 17 cb` | sub x9,x8,x23 | `FALL_THROUGH`
<a id="insn-00babb64"></a> `00babb64` | `08 01 1c cb` | sub x8,x8,x28 | `FALL_THROUGH`
<a id="insn-00babb68"></a> `00babb68` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00babb6c"></a> `00babb6c` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00babb70"></a> `00babb70` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00babb74"></a> `00babb74` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00babb78"></a> `00babb78` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00babb7c"></a> `00babb7c` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00babb80"></a> `00babb80` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00babb84"></a> `00babb84` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00babb88"></a> `00babb88` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00babb8c"></a> `00babb8c` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00babb90"></a> `00babb90` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00babb94"></a> `00babb94` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00babb98"></a> `00babb98` | `16 44 40 b8` | ldr w22,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00babb9c"></a> `00babb9c` | `34 44 40 b8` | ldr w20,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00babba0"></a> `00babba0` | `9f 02 16 6b` | cmp w20,w22 | `FALL_THROUGH`
<a id="insn-00babba4"></a> `00babba4` | `82 32 96 1a` | csel w2,w20,w22,cc | `FALL_THROUGH`
<a id="insn-00babba8"></a> `00babba8` | `3e c4 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00babbac"></a> `00babbac` | `df 02 14 6b` | cmp w22,w20 | `FALL_THROUGH`
<a id="insn-00babbb0"></a> `00babbb0` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00babbb4"></a> `00babbb4` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00babbb8"></a> `00babbb8` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00babbbc"></a> `00babbbc` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00babbc0"></a> `00babbc0` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00babbc4"></a> `00babbc4` | `e1 fa ff 54` | b.ne 0x00babb20 | `CONDITIONAL_JUMP`
<a id="insn-00babbc8"></a> `00babbc8` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00babbcc"></a> `00babbcc` | `3c 03 00 b9` | str w28,[x25] | `FALL_THROUGH`
<a id="insn-00babbd0"></a> `00babbd0` | `f5 03 1b aa` | mov x21,x27 | `FALL_THROUGH`
<a id="insn-00babbd4"></a> `00babbd4` | `f8 03 08 aa` | mov x24,x8 | `FALL_THROUGH`
<a id="insn-00babbd8"></a> `00babbd8` | `d4 ff ff 17` | b 0x00babb28 | `UNCONDITIONAL_JUMP`
<a id="insn-00babbdc"></a> `00babbdc` | `7f 02 15 eb` | cmp x19,x21 | `FALL_THROUGH`
<a id="insn-00babbe0"></a> `00babbe0` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00babbe4"></a> `00babbe4` | `c0 04 00 54` | b.eq 0x00babc7c | `CONDITIONAL_JUMP`
<a id="insn-00babbe8"></a> `00babbe8` | `a8 02 13 cb` | sub x8,x21,x19 | `FALL_THROUGH`
<a id="insn-00babbec"></a> `00babbec` | `0a 11 00 d1` | sub x10,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00babbf0"></a> `00babbf0` | `48 fd 42 d3` | lsr x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00babbf4"></a> `00babbf4` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00babbf8"></a> `00babbf8` | `3f 1d 00 f1` | cmp x9,#0x7 | `FALL_THROUGH`
<a id="insn-00babbfc"></a> `00babbfc` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00babc00"></a> `00babc00` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00babc04"></a> `00babc04` | `49 03 00 54` | b.ls 0x00babc6c | `CONDITIONAL_JUMP`
<a id="insn-00babc08"></a> `00babc08` | `48 f5 7e 92` | and x8,x10,#-0x4 | `FALL_THROUGH`
<a id="insn-00babc0c"></a> `00babc0c` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00babc10"></a> `00babc10` | `6a 02 08 8b` | add x10,x19,x8 | `FALL_THROUGH`
<a id="insn-00babc14"></a> `00babc14` | `5f 01 1a eb` | cmp x10,x26 | `FALL_THROUGH`
<a id="insn-00babc18"></a> `00babc18` | `c9 00 00 54` | b.ls 0x00babc30 | `CONDITIONAL_JUMP`
<a id="insn-00babc1c"></a> `00babc1c` | `48 03 08 8b` | add x8,x26,x8 | `FALL_THROUGH`
<a id="insn-00babc20"></a> `00babc20` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-00babc24"></a> `00babc24` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00babc28"></a> `00babc28` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00babc2c"></a> `00babc2c` | `08 02 00 54` | b.hi 0x00babc6c | `CONDITIONAL_JUMP`
<a id="insn-00babc30"></a> `00babc30` | `2a ed 7d 92` | and x10,x9,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00babc34"></a> `00babc34` | `4c f5 7e d3` | lsl x12,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00babc38"></a> `00babc38` | `4b 43 00 91` | add x11,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00babc3c"></a> `00babc3c` | `68 02 0c 8b` | add x8,x19,x12 | `FALL_THROUGH`
<a id="insn-00babc40"></a> `00babc40` | `41 03 0c 8b` | add x1,x26,x12 | `FALL_THROUGH`
<a id="insn-00babc44"></a> `00babc44` | `6c 42 00 91` | add x12,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00babc48"></a> `00babc48` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00babc4c"></a> `00babc4c` | `80 85 7f ad` | ldp q0,q1,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00babc50"></a> `00babc50` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00babc54"></a> `00babc54` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00babc58"></a> `00babc58` | `60 85 3f ad` | stp q0,q1,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-00babc5c"></a> `00babc5c` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-00babc60"></a> `00babc60` | `61 ff ff 54` | b.ne 0x00babc4c | `CONDITIONAL_JUMP`
<a id="insn-00babc64"></a> `00babc64` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00babc68"></a> `00babc68` | `a0 00 00 54` | b.eq 0x00babc7c | `CONDITIONAL_JUMP`
<a id="insn-00babc6c"></a> `00babc6c` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00babc70"></a> `00babc70` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00babc74"></a> `00babc74` | `29 44 00 b8` | str w9,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00babc78"></a> `00babc78` | `a1 ff ff 54` | b.ne 0x00babc6c | `CONDITIONAL_JUMP`
<a id="insn-00babc7c"></a> `00babc7c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00babc80"></a> `00babc80` | `e5 83 00 91` | add x5,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00babc84"></a> `00babc84` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-00babc88"></a> `00babc88` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00babc8c"></a> `00babc8c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00babc90"></a> `00babc90` | `e4 03 13 aa` | mov x4,x19 | `FALL_THROUGH`
<a id="insn-00babc94"></a> `00babc94` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00babc98"></a> `00babc98` | `1e d7 02 94` | bl 0x00c61910 | `UNCONDITIONAL_CALL`
<a id="insn-00babc9c"></a> `00babc9c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00babca0"></a> `00babca0` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00babca4"></a> `00babca4` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00babca8"></a> `00babca8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00babcac"></a> `00babcac` | `41 02 00 54` | b.ne 0x00babcf4 | `CONDITIONAL_JUMP`
<a id="insn-00babcb0"></a> `00babcb0` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00babcb4"></a> `00babcb4` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00babcb8"></a> `00babcb8` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00babcbc"></a> `00babcbc` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00babcc0"></a> `00babcc0` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00babcc4"></a> `00babcc4` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00babcc8"></a> `00babcc8` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00babccc"></a> `00babccc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00babcd0"></a> `00babcd0` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00babcd4"></a> `00babcd4` | `49 03 18 cb` | sub x9,x26,x24 | `FALL_THROUGH`
<a id="insn-00babcd8"></a> `00babcd8` | `0a 13 00 d1` | sub x10,x24,#0x4 | `FALL_THROUGH`
<a id="insn-00babcdc"></a> `00babcdc` | `4b 69 68 b8` | ldr w11,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00babce0"></a> `00babce0` | `2b 6b 28 b8` | str w11,[x25, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00babce4"></a> `00babce4` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00babce8"></a> `00babce8` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00babcec"></a> `00babcec` | `81 ff ff 54` | b.ne 0x00babcdc | `CONDITIONAL_JUMP`
<a id="insn-00babcf0"></a> `00babcf0` | `eb ff ff 17` | b 0x00babc9c | `UNCONDITIONAL_JUMP`
<a id="insn-00babcf4"></a> `00babcf4` | `8f c3 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baba1c`](#insn-00baba1c) 範囲 `[['00baba1c', '00baba2b']]`
  - `FALL_THROUGH` [`00baba28`](#insn-00baba28) → [`00baba2c`](#insn-00baba2c)
- ブロック [`00baba2c`](#insn-00baba2c) 範囲 `[['00baba2c', '00baba37']]`
  - `FALL_THROUGH` [`00baba34`](#insn-00baba34) → [`00baba38`](#insn-00baba38)
- ブロック [`00baba38`](#insn-00baba38) 範囲 `[['00baba38', '00baba67']]`
  - `CONDITIONAL_JUMP` [`00baba64`](#insn-00baba64) → [`00babbdc`](#insn-00babbdc)
  - `FALL_THROUGH` [`00baba64`](#insn-00baba64) → [`00baba68`](#insn-00baba68)
- ブロック [`00baba68`](#insn-00baba68) 範囲 `[['00baba68', '00baba6f']]`
  - `CONDITIONAL_JUMP` [`00baba6c`](#insn-00baba6c) → [`00babc9c`](#insn-00babc9c)
  - `FALL_THROUGH` [`00baba6c`](#insn-00baba6c) → [`00baba70`](#insn-00baba70)
- ブロック [`00baba70`](#insn-00baba70) 範囲 `[['00baba70', '00baba8b']]`
  - `FALL_THROUGH` [`00baba88`](#insn-00baba88) → [`00baba8c`](#insn-00baba8c)
- ブロック [`00baba8c`](#insn-00baba8c) 範囲 `[['00baba8c', '00baba8f']]`
  - `CONDITIONAL_JUMP` [`00baba8c`](#insn-00baba8c) → [`00babaf4`](#insn-00babaf4)
  - `FALL_THROUGH` [`00baba8c`](#insn-00baba8c) → [`00baba90`](#insn-00baba90)
- ブロック [`00baba90`](#insn-00baba90) 範囲 `[['00baba90', '00babaa3']]`
  - `CONDITIONAL_JUMP` [`00babaa0`](#insn-00babaa0) → [`00babab8`](#insn-00babab8)
  - `FALL_THROUGH` [`00babaa0`](#insn-00babaa0) → [`00babaa4`](#insn-00babaa4)
- ブロック [`00babaa4`](#insn-00babaa4) 範囲 `[['00babaa4', '00babaa7']]`
  - `FALL_THROUGH` [`00babaa4`](#insn-00babaa4) → [`00babaa8`](#insn-00babaa8)
- ブロック [`00babaa8`](#insn-00babaa8) 範囲 `[['00babaa8', '00babab3']]`
  - `FALL_THROUGH` [`00babab0`](#insn-00babab0) → [`00babab4`](#insn-00babab4)
- ブロック [`00babab4`](#insn-00babab4) 範囲 `[['00babab4', '00babab7']]`
  - `CONDITIONAL_JUMP` [`00babab4`](#insn-00babab4) → [`00babaf4`](#insn-00babaf4)
  - `FALL_THROUGH` [`00babab4`](#insn-00babab4) → [`00babab8`](#insn-00babab8)
- ブロック [`00babab8`](#insn-00babab8) 範囲 `[['00babab8', '00bababf']]`
  - `FALL_THROUGH` [`00bababc`](#insn-00bababc) → [`00babac0`](#insn-00babac0)
- ブロック [`00babac0`](#insn-00babac0) 範囲 `[['00babac0', '00babad3']]`
  - `FALL_THROUGH` [`00babad0`](#insn-00babad0) → [`00babad4`](#insn-00babad4)
- ブロック [`00babad4`](#insn-00babad4) 範囲 `[['00babad4', '00babaeb']]`
  - `CONDITIONAL_JUMP` [`00babae8`](#insn-00babae8) → [`00babad4`](#insn-00babad4)
  - `FALL_THROUGH` [`00babae8`](#insn-00babae8) → [`00babaec`](#insn-00babaec)
- ブロック [`00babaec`](#insn-00babaec) 範囲 `[['00babaec', '00babaf3']]`
  - `CONDITIONAL_JUMP` [`00babaf0`](#insn-00babaf0) → [`00babb04`](#insn-00babb04)
  - `FALL_THROUGH` [`00babaf0`](#insn-00babaf0) → [`00babaf4`](#insn-00babaf4)
- ブロック [`00babaf4`](#insn-00babaf4) 範囲 `[['00babaf4', '00babaf7']]`
  - `FALL_THROUGH` [`00babaf4`](#insn-00babaf4) → [`00babaf8`](#insn-00babaf8)
- ブロック [`00babaf8`](#insn-00babaf8) 範囲 `[['00babaf8', '00babb03']]`
  - `CONDITIONAL_JUMP` [`00babb00`](#insn-00babb00) → [`00babaf4`](#insn-00babaf4)
  - `FALL_THROUGH` [`00babb00`](#insn-00babb00) → [`00babb04`](#insn-00babb04)
- ブロック [`00babb04`](#insn-00babb04) 範囲 `[['00babb04', '00babb0b']]`
  - `CONDITIONAL_JUMP` [`00babb08`](#insn-00babb08) → [`00babc9c`](#insn-00babc9c)
  - `FALL_THROUGH` [`00babb08`](#insn-00babb08) → [`00babb0c`](#insn-00babb0c)
- ブロック [`00babb0c`](#insn-00babb0c) 範囲 `[['00babb0c', '00babb1b']]`
  - `CONDITIONAL_JUMP` [`00babb18`](#insn-00babb18) → [`00babb3c`](#insn-00babb3c)
  - `FALL_THROUGH` [`00babb18`](#insn-00babb18) → [`00babb1c`](#insn-00babb1c)
- ブロック [`00babb1c`](#insn-00babb1c) 範囲 `[['00babb1c', '00babb1f']]`
  - `UNCONDITIONAL_JUMP` [`00babb1c`](#insn-00babb1c) → [`00babcd0`](#insn-00babcd0)
- ブロック [`00babb20`](#insn-00babb20) 範囲 `[['00babb20', '00babb27']]`
  - `FALL_THROUGH` [`00babb24`](#insn-00babb24) → [`00babb28`](#insn-00babb28)
- ブロック [`00babb28`](#insn-00babb28) 範囲 `[['00babb28', '00babb33']]`
  - `CONDITIONAL_JUMP` [`00babb30`](#insn-00babb30) → [`00babc9c`](#insn-00babc9c)
  - `FALL_THROUGH` [`00babb30`](#insn-00babb30) → [`00babb34`](#insn-00babb34)
- ブロック [`00babb34`](#insn-00babb34) 範囲 `[['00babb34', '00babb3b']]`
  - `CONDITIONAL_JUMP` [`00babb38`](#insn-00babb38) → [`00babcd0`](#insn-00babcd0)
  - `FALL_THROUGH` [`00babb38`](#insn-00babb38) → [`00babb3c`](#insn-00babb3c)
- ブロック [`00babb3c`](#insn-00babb3c) 範囲 `[['00babb3c', '00babb47']]`
  - `FALL_THROUGH` [`00babb44`](#insn-00babb44) → [`00babb48`](#insn-00babb48)
- ブロック [`00babb48`](#insn-00babb48) 範囲 `[['00babb48', '00babbc7']]`
  - `CONDITIONAL_JUMP` [`00babbc4`](#insn-00babbc4) → [`00babb20`](#insn-00babb20)
  - `FALL_THROUGH` [`00babbc4`](#insn-00babbc4) → [`00babbc8`](#insn-00babbc8)
- ブロック [`00babbc8`](#insn-00babbc8) 範囲 `[['00babbc8', '00babbdb']]`
  - `UNCONDITIONAL_JUMP` [`00babbd8`](#insn-00babbd8) → [`00babb28`](#insn-00babb28)
- ブロック [`00babbdc`](#insn-00babbdc) 範囲 `[['00babbdc', '00babbe7']]`
  - `CONDITIONAL_JUMP` [`00babbe4`](#insn-00babbe4) → [`00babc7c`](#insn-00babc7c)
  - `FALL_THROUGH` [`00babbe4`](#insn-00babbe4) → [`00babbe8`](#insn-00babbe8)
- ブロック [`00babbe8`](#insn-00babbe8) 範囲 `[['00babbe8', '00babbeb']]`
  - `FALL_THROUGH` [`00babbe8`](#insn-00babbe8) → [`00babbec`](#insn-00babbec)
- ブロック [`00babbec`](#insn-00babbec) 範囲 `[['00babbec', '00babc07']]`
  - `CONDITIONAL_JUMP` [`00babc04`](#insn-00babc04) → [`00babc6c`](#insn-00babc6c)
  - `FALL_THROUGH` [`00babc04`](#insn-00babc04) → [`00babc08`](#insn-00babc08)
- ブロック [`00babc08`](#insn-00babc08) 範囲 `[['00babc08', '00babc1b']]`
  - `CONDITIONAL_JUMP` [`00babc18`](#insn-00babc18) → [`00babc30`](#insn-00babc30)
  - `FALL_THROUGH` [`00babc18`](#insn-00babc18) → [`00babc1c`](#insn-00babc1c)
- ブロック [`00babc1c`](#insn-00babc1c) 範囲 `[['00babc1c', '00babc2f']]`
  - `CONDITIONAL_JUMP` [`00babc2c`](#insn-00babc2c) → [`00babc6c`](#insn-00babc6c)
  - `FALL_THROUGH` [`00babc2c`](#insn-00babc2c) → [`00babc30`](#insn-00babc30)
- ブロック [`00babc30`](#insn-00babc30) 範囲 `[['00babc30', '00babc43']]`
  - `FALL_THROUGH` [`00babc40`](#insn-00babc40) → [`00babc44`](#insn-00babc44)
- ブロック [`00babc44`](#insn-00babc44) 範囲 `[['00babc44', '00babc4b']]`
  - `FALL_THROUGH` [`00babc48`](#insn-00babc48) → [`00babc4c`](#insn-00babc4c)
- ブロック [`00babc4c`](#insn-00babc4c) 範囲 `[['00babc4c', '00babc63']]`
  - `CONDITIONAL_JUMP` [`00babc60`](#insn-00babc60) → [`00babc4c`](#insn-00babc4c)
  - `FALL_THROUGH` [`00babc60`](#insn-00babc60) → [`00babc64`](#insn-00babc64)
- ブロック [`00babc64`](#insn-00babc64) 範囲 `[['00babc64', '00babc6b']]`
  - `CONDITIONAL_JUMP` [`00babc68`](#insn-00babc68) → [`00babc7c`](#insn-00babc7c)
  - `FALL_THROUGH` [`00babc68`](#insn-00babc68) → [`00babc6c`](#insn-00babc6c)
- ブロック [`00babc6c`](#insn-00babc6c) 範囲 `[['00babc6c', '00babc7b']]`
  - `CONDITIONAL_JUMP` [`00babc78`](#insn-00babc78) → [`00babc6c`](#insn-00babc6c)
  - `FALL_THROUGH` [`00babc78`](#insn-00babc78) → [`00babc7c`](#insn-00babc7c)
- ブロック [`00babc7c`](#insn-00babc7c) 範囲 `[['00babc7c', '00babc9b']]`
  - `FALL_THROUGH` [`00babc98`](#insn-00babc98) → [`00babc9c`](#insn-00babc9c)
- ブロック [`00babc9c`](#insn-00babc9c) 範囲 `[['00babc9c', '00babcaf']]`
  - `CONDITIONAL_JUMP` [`00babcac`](#insn-00babcac) → [`00babcf4`](#insn-00babcf4)
  - `FALL_THROUGH` [`00babcac`](#insn-00babcac) → [`00babcb0`](#insn-00babcb0)
- ブロック [`00babcb0`](#insn-00babcb0) 範囲 `[['00babcb0', '00babccf']]`
- ブロック [`00babcd0`](#insn-00babcd0) 範囲 `[['00babcd0', '00babcdb']]`
  - `FALL_THROUGH` [`00babcd8`](#insn-00babcd8) → [`00babcdc`](#insn-00babcdc)
- ブロック [`00babcdc`](#insn-00babcdc) 範囲 `[['00babcdc', '00babce7']]`
  - `FALL_THROUGH` [`00babce4`](#insn-00babce4) → [`00babce8`](#insn-00babce8)
- ブロック [`00babce8`](#insn-00babce8) 範囲 `[['00babce8', '00babcef']]`
  - `CONDITIONAL_JUMP` [`00babcec`](#insn-00babcec) → [`00babcdc`](#insn-00babcdc)
  - `FALL_THROUGH` [`00babcec`](#insn-00babcec) → [`00babcf0`](#insn-00babcf0)
- ブロック [`00babcf0`](#insn-00babcf0) 範囲 `[['00babcf0', '00babcf3']]`
  - `UNCONDITIONAL_JUMP` [`00babcf0`](#insn-00babcf0) → [`00babc9c`](#insn-00babc9c)
- ブロック [`00babcf4`](#insn-00babcf4) 範囲 `[['00babcf4', '00babcf7']]`

## 命令位置別の参照

- [`00baba20`](#insn-00baba20) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba24`](#insn-00baba24) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba28`](#insn-00baba28) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba2c`](#insn-00baba2c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba30`](#insn-00baba30) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba34`](#insn-00baba34) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba3c`](#insn-00baba3c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba44`](#insn-00baba44) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba60`](#insn-00baba60) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba64`](#insn-00baba64) → [`00babbdc`](#insn-00babbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba6c`](#insn-00baba6c) → [`00babc9c`](#insn-00babc9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baba8c`](#insn-00baba8c) → [`00babaf4`](#insn-00babaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babaa0`](#insn-00babaa0) → [`00babab8`](#insn-00babab8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babab4`](#insn-00babab4) → [`00babaf4`](#insn-00babaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babae8`](#insn-00babae8) → [`00babad4`](#insn-00babad4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babaf0`](#insn-00babaf0) → [`00babb04`](#insn-00babb04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb00`](#insn-00babb00) → [`00babaf4`](#insn-00babaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb08`](#insn-00babb08) → [`00babc9c`](#insn-00babc9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb18`](#insn-00babb18) → [`00babb3c`](#insn-00babb3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb1c`](#insn-00babb1c) → [`00babcd0`](#insn-00babcd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb30`](#insn-00babb30) → [`00babc9c`](#insn-00babc9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb38`](#insn-00babb38) → [`00babcd0`](#insn-00babcd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb3c`](#insn-00babb3c) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babb4c`](#insn-00babb4c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babba8`](#insn-00babba8) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00babbc4`](#insn-00babbc4) → [`00babb20`](#insn-00babb20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babbc8`](#insn-00babbc8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babbd8`](#insn-00babbd8) → [`00babb28`](#insn-00babb28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babbe4`](#insn-00babbe4) → [`00babc7c`](#insn-00babc7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc04`](#insn-00babc04) → [`00babc6c`](#insn-00babc6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc18`](#insn-00babc18) → [`00babc30`](#insn-00babc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc2c`](#insn-00babc2c) → [`00babc6c`](#insn-00babc6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc60`](#insn-00babc60) → [`00babc4c`](#insn-00babc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc68`](#insn-00babc68) → [`00babc7c`](#insn-00babc7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc78`](#insn-00babc78) → [`00babc6c`](#insn-00babc6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc7c`](#insn-00babc7c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc94`](#insn-00babc94) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babc98`](#insn-00babc98) → [`00c61910`](../00c61/00c61910.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61910` · 推定シンボル `None` · 推定型 `None`
- [`00babc9c`](#insn-00babc9c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babca4`](#insn-00babca4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcac`](#insn-00babcac) → [`00babcf4`](#insn-00babcf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcb0`](#insn-00babcb0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcb4`](#insn-00babcb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcb8`](#insn-00babcb8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcbc`](#insn-00babcbc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcc0`](#insn-00babcc0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcc4`](#insn-00babcc4) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcec`](#insn-00babcec) → [`00babcdc`](#insn-00babcdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcf0`](#insn-00babcf0) → [`00babc9c`](#insn-00babc9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcf4`](#insn-00babcf4) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baba20`](#insn-00baba20)

~~~json
{
  "source": "00baba20",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba24`](#insn-00baba24)

~~~json
{
  "source": "00baba24",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba28`](#insn-00baba28)

~~~json
{
  "source": "00baba28",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba2c`](#insn-00baba2c)

~~~json
{
  "source": "00baba2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba30`](#insn-00baba30)

~~~json
{
  "source": "00baba30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba34`](#insn-00baba34)

~~~json
{
  "source": "00baba34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba3c`](#insn-00baba3c)

~~~json
{
  "source": "00baba3c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba44`](#insn-00baba44)

~~~json
{
  "source": "00baba44",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba60`](#insn-00baba60)

~~~json
{
  "source": "00baba60",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba64`](#insn-00baba64)

~~~json
{
  "source": "00baba64",
  "target": "00babbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba6c`](#insn-00baba6c)

~~~json
{
  "source": "00baba6c",
  "target": "00babc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baba8c`](#insn-00baba8c)

~~~json
{
  "source": "00baba8c",
  "target": "00babaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babaa0`](#insn-00babaa0)

~~~json
{
  "source": "00babaa0",
  "target": "00babab8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babab4`](#insn-00babab4)

~~~json
{
  "source": "00babab4",
  "target": "00babaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babae8`](#insn-00babae8)

~~~json
{
  "source": "00babae8",
  "target": "00babad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babaf0`](#insn-00babaf0)

~~~json
{
  "source": "00babaf0",
  "target": "00babb04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb00`](#insn-00babb00)

~~~json
{
  "source": "00babb00",
  "target": "00babaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb08`](#insn-00babb08)

~~~json
{
  "source": "00babb08",
  "target": "00babc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb18`](#insn-00babb18)

~~~json
{
  "source": "00babb18",
  "target": "00babb3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb1c`](#insn-00babb1c)

~~~json
{
  "source": "00babb1c",
  "target": "00babcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb30`](#insn-00babb30)

~~~json
{
  "source": "00babb30",
  "target": "00babc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb38`](#insn-00babb38)

~~~json
{
  "source": "00babb38",
  "target": "00babcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb3c`](#insn-00babb3c)

~~~json
{
  "source": "00babb3c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babb4c`](#insn-00babb4c)

~~~json
{
  "source": "00babb4c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babba8`](#insn-00babba8)

~~~json
{
  "source": "00babba8",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00babbc4`](#insn-00babbc4)

~~~json
{
  "source": "00babbc4",
  "target": "00babb20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babbc8`](#insn-00babbc8)

~~~json
{
  "source": "00babbc8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babbd8`](#insn-00babbd8)

~~~json
{
  "source": "00babbd8",
  "target": "00babb28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babbe4`](#insn-00babbe4)

~~~json
{
  "source": "00babbe4",
  "target": "00babc7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc04`](#insn-00babc04)

~~~json
{
  "source": "00babc04",
  "target": "00babc6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc18`](#insn-00babc18)

~~~json
{
  "source": "00babc18",
  "target": "00babc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc2c`](#insn-00babc2c)

~~~json
{
  "source": "00babc2c",
  "target": "00babc6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc60`](#insn-00babc60)

~~~json
{
  "source": "00babc60",
  "target": "00babc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc68`](#insn-00babc68)

~~~json
{
  "source": "00babc68",
  "target": "00babc7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc78`](#insn-00babc78)

~~~json
{
  "source": "00babc78",
  "target": "00babc6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc7c`](#insn-00babc7c)

~~~json
{
  "source": "00babc7c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc94`](#insn-00babc94)

~~~json
{
  "source": "00babc94",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babc98`](#insn-00babc98)

~~~json
{
  "source": "00babc98",
  "target": "00c61910",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00babc9c`](#insn-00babc9c)

~~~json
{
  "source": "00babc9c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babca4`](#insn-00babca4)

~~~json
{
  "source": "00babca4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcac`](#insn-00babcac)

~~~json
{
  "source": "00babcac",
  "target": "00babcf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcb0`](#insn-00babcb0)

~~~json
{
  "source": "00babcb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcb4`](#insn-00babcb4)

~~~json
{
  "source": "00babcb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcb8`](#insn-00babcb8)

~~~json
{
  "source": "00babcb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcbc`](#insn-00babcbc)

~~~json
{
  "source": "00babcbc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcc0`](#insn-00babcc0)

~~~json
{
  "source": "00babcc0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcc4`](#insn-00babcc4)

~~~json
{
  "source": "00babcc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcec`](#insn-00babcec)

~~~json
{
  "source": "00babcec",
  "target": "00babcdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcf0`](#insn-00babcf0)

~~~json
{
  "source": "00babcf0",
  "target": "00babc9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcf4`](#insn-00babcf4)

~~~json
{
  "source": "00babcf4",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00ba8ffc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba56c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-0bbae641d8778091a5c7f820eb4c6d37)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ba8ffc",
  "name": "_ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_PNS_15iterator_traitsISC_E10value_typeET_",
  "size": 440,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5696a0ec66ec77a9904cadddd90f67963da56c2620cd8924d4faaed9d42eaec4",
  "source_text_sha256": "5696a0ec66ec77a9904cadddd90f67963da56c2620cd8924d4faaed9d42eaec4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ba8ffc",
        "00ba91b3"
      ]
    ],
    "bytes_sha256": "abfe64d71d67be5ea3560294854354b89bbb7bdc2f01be209217bfef8535d123",
    "instruction_count": 110,
    "instruction_bytes": 440,
    "body_bytes": 440,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61960](../00c61/00c61960.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4043 bytes

~~~c

void _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_SC_PNS_15iterator_traitsISC_E10value_typeET_
               (uint *param_1,uint *param_2,uint *param_3,long *param_4)

{
  uint *puVar1;
  long lVar2;
  uint *puVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  bool bVar8;
  int iVar9;
  int *piVar10;
  int *piVar11;
  uint *puVar12;
  long lVar13;
  uint uVar14;
  long lVar15;
  uint *puVar16;
  uint *puVar17;
  
                    /* try { // try from 00ba9000 to 00ca904b has its CatchHandler @ 00ba9eb0 */
  if (param_1 != param_2) {
    puVar12 = param_1 + 1;
    uVar14 = *param_1;
    *param_3 = uVar14;
    if (puVar12 != param_2) {
      lVar13 = 0;
                    /* try { // try from 00ba904c to 00ca906b has its CatchHandler @ 00ba9cdc */
      lVar2 = *(long *)(*param_4 + 0x38) + *(long *)(*param_4 + 0x28);
      puVar16 = param_3;
      do {
        uVar4 = *puVar12;
        piVar10 = (int *)(lVar2 - (ulong)uVar14);
        puVar1 = puVar16 + 1;
                    /* try { // try from 00ba906c to 00ca909f has its CatchHandler @ 00ba9f24 */
        piVar11 = (int *)(lVar2 - (ulong)uVar4);
        puVar17 = (uint *)((long)piVar10 + (ulong)*(ushort *)((long)piVar10 + (4 - (long)*piVar10)))
        ;
        puVar3 = (uint *)((long)piVar11 + (ulong)*(ushort *)((long)piVar11 + (4 - (long)*piVar11)));
        puVar17 = (uint *)((long)puVar17 + (ulong)*puVar17);
        puVar3 = (uint *)((long)puVar3 + (ulong)*puVar3);
        uVar6 = *puVar3;
        uVar7 = *puVar17;
                    /* try { // try from 00ba90a4 to 00ca90bf has its CatchHandler @ 00ba9bec */
        uVar5 = uVar7;
        if (uVar6 <= uVar7) {
          uVar5 = uVar6;
        }
        iVar9 = memcmp(puVar3 + 1,puVar17 + 1,(ulong)uVar5);
        bVar8 = uVar6 < uVar7;
                    /* try { // try from 00ba90c0 to 00ca90d3 has its CatchHandler @ 00ba9b94 */
        if (iVar9 != 0) {
          bVar8 = iVar9 < 0;
        }
        if (bVar8) {
          puVar16[1] = uVar14;
          lVar15 = lVar13;
          puVar17 = param_3;
                    /* try { // try from 00ba90d4 to 00ca90ef has its CatchHandler @ 00ba9e34 */
          if (puVar16 != param_3) {
            do {
              uVar5 = ((uint *)((long)param_3 + lVar15))[-1];
              piVar10 = (int *)(lVar2 - (ulong)*puVar12);
                    /* try { // try from 00ba90f0 to 00ca910b has its CatchHandler @ 00ba9cd8 */
              piVar11 = (int *)(lVar2 - (ulong)uVar5);
                    /* try { // try from 00ba910c to 00ca920f has its CatchHandler @ 00ba8450 */
              puVar16 = (uint *)((long)piVar10 +
                                (ulong)*(ushort *)((long)piVar10 + (4 - (long)*piVar10)));
              puVar17 = (uint *)((long)piVar11 +
                                (ulong)*(ushort *)((long)piVar11 + (4 - (long)*piVar11)));
              puVar16 = (uint *)((long)puVar16 + (ulong)*puVar16);
              puVar17 = (uint *)((long)puVar17 + (ulong)*puVar17);
              uVar4 = *puVar16;
              uVar6 = *puVar17;
              uVar14 = uVar6;
              if (uVar4 <= uVar6) {
                uVar14 = uVar4;
              }
              iVar9 = memcmp(puVar16 + 1,puVar17 + 1,(ulong)uVar14);
              bVar8 = uVar4 < uVar6;
              if (iVar9 != 0) {
                bVar8 = iVar9 < 0;
              }
              puVar17 = (uint *)((long)param_3 + lVar15);
              if (!bVar8) break;
              *(uint *)((long)param_3 + lVar15) = uVar5;
              lVar15 = lVar15 + -4;
              puVar17 = param_3;
            } while (lVar15 != 0);
          }
          *puVar17 = *puVar12;
        }
        else {
          *puVar1 = uVar4;
        }
        puVar12 = puVar12 + 1;
        if (puVar12 == param_2) {
          return;
        }
        uVar14 = *puVar1;
        lVar13 = lVar13 + 4;
        puVar16 = puVar1;
      } while( true );
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ba8ffc"></a> `00ba8ffc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ba9000"></a> `00ba9000` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba9004"></a> `00ba9004` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba9008"></a> `00ba9008` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba900c"></a> `00ba900c` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba9010"></a> `00ba9010` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba9014"></a> `00ba9014` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba9018"></a> `00ba9018` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00ba901c"></a> `00ba901c` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00ba9020"></a> `00ba9020` | `e1 07 00 f9` | str x1,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba9024"></a> `00ba9024` | `80 0b 00 54` | b.eq 0x00ba9194 | `CONDITIONAL_JUMP`
<a id="insn-00ba9028"></a> `00ba9028` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ba902c"></a> `00ba902c` | `99 46 40 b8` | ldr w25,[x20], #0x4 | `FALL_THROUGH`
<a id="insn-00ba9030"></a> `00ba9030` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba9034"></a> `00ba9034` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00ba9038"></a> `00ba9038` | `59 00 00 b9` | str w25,[x2] | `FALL_THROUGH`
<a id="insn-00ba903c"></a> `00ba903c` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00ba9040"></a> `00ba9040` | `a0 0a 00 54` | b.eq 0x00ba9194 | `CONDITIONAL_JUMP`
<a id="insn-00ba9044"></a> `00ba9044` | `68 00 40 f9` | ldr x8,[x3] | `FALL_THROUGH`
<a id="insn-00ba9048"></a> `00ba9048` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00ba904c"></a> `00ba904c` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00ba9050"></a> `00ba9050` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00ba9054"></a> `00ba9054` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ba9058"></a> `00ba9058` | `37 01 08 8b` | add x23,x9,x8 | `FALL_THROUGH`
<a id="insn-00ba905c"></a> `00ba905c` | `9b 02 40 b9` | ldr w27,[x20] | `FALL_THROUGH`
<a id="insn-00ba9060"></a> `00ba9060` | `e8 42 39 cb` | sub x8,x23,w25, UXTW  | `FALL_THROUGH`
<a id="insn-00ba9064"></a> `00ba9064` | `09 01 80 b9` | ldrsw x9,[x8] | `FALL_THROUGH`
<a id="insn-00ba9068"></a> `00ba9068` | `58 13 00 91` | add x24,x26,#0x4 | `FALL_THROUGH`
<a id="insn-00ba906c"></a> `00ba906c` | `ea 02 1b cb` | sub x10,x23,x27 | `FALL_THROUGH`
<a id="insn-00ba9070"></a> `00ba9070` | `4b 01 80 b9` | ldrsw x11,[x10] | `FALL_THROUGH`
<a id="insn-00ba9074"></a> `00ba9074` | `09 01 09 cb` | sub x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9078"></a> `00ba9078` | `29 09 40 79` | ldrh w9,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-00ba907c"></a> `00ba907c` | `4b 01 0b cb` | sub x11,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba9080"></a> `00ba9080` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00ba9084"></a> `00ba9084` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9088"></a> `00ba9088` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba908c"></a> `00ba908c` | `4a 01 0b 8b` | add x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba9090"></a> `00ba9090` | `4b 01 40 b9` | ldr w11,[x10] | `FALL_THROUGH`
<a id="insn-00ba9094"></a> `00ba9094` | `01 01 09 8b` | add x1,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9098"></a> `00ba9098` | `40 01 0b 8b` | add x0,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba909c"></a> `00ba909c` | `1c 44 40 b8` | ldr w28,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00ba90a0"></a> `00ba90a0` | `33 44 40 b8` | ldr w19,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba90a4"></a> `00ba90a4` | `7f 02 1c 6b` | cmp w19,w28 | `FALL_THROUGH`
<a id="insn-00ba90a8"></a> `00ba90a8` | `62 32 9c 1a` | csel w2,w19,w28,cc | `FALL_THROUGH`
<a id="insn-00ba90ac"></a> `00ba90ac` | `fd ce 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba90b0"></a> `00ba90b0` | `9f 03 13 6b` | cmp w28,w19 | `FALL_THROUGH`
<a id="insn-00ba90b4"></a> `00ba90b4` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00ba90b8"></a> `00ba90b8` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00ba90bc"></a> `00ba90bc` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00ba90c0"></a> `00ba90c0` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00ba90c4"></a> `00ba90c4` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba90c8"></a> `00ba90c8` | `41 05 00 54` | b.ne 0x00ba9170 | `CONDITIONAL_JUMP`
<a id="insn-00ba90cc"></a> `00ba90cc` | `5f 03 15 eb` | cmp x26,x21 | `FALL_THROUGH`
<a id="insn-00ba90d0"></a> `00ba90d0` | `59 07 00 b9` | str w25,[x26, #0x4] | `FALL_THROUGH`
<a id="insn-00ba90d4"></a> `00ba90d4` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00ba90d8"></a> `00ba90d8` | `60 04 00 54` | b.eq 0x00ba9164 | `CONDITIONAL_JUMP`
<a id="insn-00ba90dc"></a> `00ba90dc` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-00ba90e0"></a> `00ba90e0` | `ba 02 19 8b` | add x26,x21,x25 | `FALL_THROUGH`
<a id="insn-00ba90e4"></a> `00ba90e4` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00ba90e8"></a> `00ba90e8` | `5b c3 5f b8` | ldur w27,[x26, #-0x4] | `FALL_THROUGH`
<a id="insn-00ba90ec"></a> `00ba90ec` | `e8 02 08 cb` | sub x8,x23,x8 | `FALL_THROUGH`
<a id="insn-00ba90f0"></a> `00ba90f0` | `ea 02 1b cb` | sub x10,x23,x27 | `FALL_THROUGH`
<a id="insn-00ba90f4"></a> `00ba90f4` | `09 01 80 b9` | ldrsw x9,[x8] | `FALL_THROUGH`
<a id="insn-00ba90f8"></a> `00ba90f8` | `4b 01 80 b9` | ldrsw x11,[x10] | `FALL_THROUGH`
<a id="insn-00ba90fc"></a> `00ba90fc` | `09 01 09 cb` | sub x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9100"></a> `00ba9100` | `4b 01 0b cb` | sub x11,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba9104"></a> `00ba9104` | `29 09 40 79` | ldrh w9,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-00ba9108"></a> `00ba9108` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00ba910c"></a> `00ba910c` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9110"></a> `00ba9110` | `4a 01 0b 8b` | add x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba9114"></a> `00ba9114` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ba9118"></a> `00ba9118` | `4b 01 40 b9` | ldr w11,[x10] | `FALL_THROUGH`
<a id="insn-00ba911c"></a> `00ba911c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba9120"></a> `00ba9120` | `41 01 0b 8b` | add x1,x10,x11 | `FALL_THROUGH`
<a id="insn-00ba9124"></a> `00ba9124` | `13 44 40 b8` | ldr w19,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00ba9128"></a> `00ba9128` | `3c 44 40 b8` | ldr w28,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00ba912c"></a> `00ba912c` | `9f 03 13 6b` | cmp w28,w19 | `FALL_THROUGH`
<a id="insn-00ba9130"></a> `00ba9130` | `82 33 93 1a` | csel w2,w28,w19,cc | `FALL_THROUGH`
<a id="insn-00ba9134"></a> `00ba9134` | `db ce 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba9138"></a> `00ba9138` | `7f 02 1c 6b` | cmp w19,w28 | `FALL_THROUGH`
<a id="insn-00ba913c"></a> `00ba913c` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00ba9140"></a> `00ba9140` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00ba9144"></a> `00ba9144` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00ba9148"></a> `00ba9148` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00ba914c"></a> `00ba914c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba9150"></a> `00ba9150` | `a1 00 00 54` | b.ne 0x00ba9164 | `CONDITIONAL_JUMP`
<a id="insn-00ba9154"></a> `00ba9154` | `bb 6a 39 b8` | str w27,[x21, x25, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00ba9158"></a> `00ba9158` | `39 13 00 f1` | subs x25,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00ba915c"></a> `00ba915c` | `21 fc ff 54` | b.ne 0x00ba90e0 | `CONDITIONAL_JUMP`
<a id="insn-00ba9160"></a> `00ba9160` | `fa 03 15 aa` | mov x26,x21 | `FALL_THROUGH`
<a id="insn-00ba9164"></a> `00ba9164` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00ba9168"></a> `00ba9168` | `48 03 00 b9` | str w8,[x26] | `FALL_THROUGH`
<a id="insn-00ba916c"></a> `00ba916c` | `02 00 00 14` | b 0x00ba9174 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba9170"></a> `00ba9170` | `1b 03 00 b9` | str w27,[x24] | `FALL_THROUGH`
<a id="insn-00ba9174"></a> `00ba9174` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ba9178"></a> `00ba9178` | `94 12 00 91` | add x20,x20,#0x4 | `FALL_THROUGH`
<a id="insn-00ba917c"></a> `00ba917c` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00ba9180"></a> `00ba9180` | `a0 00 00 54` | b.eq 0x00ba9194 | `CONDITIONAL_JUMP`
<a id="insn-00ba9184"></a> `00ba9184` | `19 03 40 b9` | ldr w25,[x24] | `FALL_THROUGH`
<a id="insn-00ba9188"></a> `00ba9188` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00ba918c"></a> `00ba918c` | `fa 03 18 aa` | mov x26,x24 | `FALL_THROUGH`
<a id="insn-00ba9190"></a> `00ba9190` | `b3 ff ff 17` | b 0x00ba905c | `UNCONDITIONAL_JUMP`
<a id="insn-00ba9194"></a> `00ba9194` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ba9198"></a> `00ba9198` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ba919c"></a> `00ba919c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba91a0"></a> `00ba91a0` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba91a4"></a> `00ba91a4` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba91a8"></a> `00ba91a8` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba91ac"></a> `00ba91ac` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00ba91b0"></a> `00ba91b0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ba8ffc`](#insn-00ba8ffc) 範囲 `[['00ba8ffc', '00ba8fff']]`
  - `FALL_THROUGH` [`00ba8ffc`](#insn-00ba8ffc) → [`00ba9000`](#insn-00ba9000)
- ブロック [`00ba9000`](#insn-00ba9000) 範囲 `[['00ba9000', '00ba9027']]`
  - `CONDITIONAL_JUMP` [`00ba9024`](#insn-00ba9024) → [`00ba9194`](#insn-00ba9194)
  - `FALL_THROUGH` [`00ba9024`](#insn-00ba9024) → [`00ba9028`](#insn-00ba9028)
- ブロック [`00ba9028`](#insn-00ba9028) 範囲 `[['00ba9028', '00ba9043']]`
  - `CONDITIONAL_JUMP` [`00ba9040`](#insn-00ba9040) → [`00ba9194`](#insn-00ba9194)
  - `FALL_THROUGH` [`00ba9040`](#insn-00ba9040) → [`00ba9044`](#insn-00ba9044)
- ブロック [`00ba9044`](#insn-00ba9044) 範囲 `[['00ba9044', '00ba904b']]`
  - `FALL_THROUGH` [`00ba9048`](#insn-00ba9048) → [`00ba904c`](#insn-00ba904c)
- ブロック [`00ba904c`](#insn-00ba904c) 範囲 `[['00ba904c', '00ba905b']]`
  - `FALL_THROUGH` [`00ba9058`](#insn-00ba9058) → [`00ba905c`](#insn-00ba905c)
- ブロック [`00ba905c`](#insn-00ba905c) 範囲 `[['00ba905c', '00ba906b']]`
  - `FALL_THROUGH` [`00ba9068`](#insn-00ba9068) → [`00ba906c`](#insn-00ba906c)
- ブロック [`00ba906c`](#insn-00ba906c) 範囲 `[['00ba906c', '00ba90a3']]`
  - `FALL_THROUGH` [`00ba90a0`](#insn-00ba90a0) → [`00ba90a4`](#insn-00ba90a4)
- ブロック [`00ba90a4`](#insn-00ba90a4) 範囲 `[['00ba90a4', '00ba90bf']]`
  - `FALL_THROUGH` [`00ba90bc`](#insn-00ba90bc) → [`00ba90c0`](#insn-00ba90c0)
- ブロック [`00ba90c0`](#insn-00ba90c0) 範囲 `[['00ba90c0', '00ba90cb']]`
  - `CONDITIONAL_JUMP` [`00ba90c8`](#insn-00ba90c8) → [`00ba9170`](#insn-00ba9170)
  - `FALL_THROUGH` [`00ba90c8`](#insn-00ba90c8) → [`00ba90cc`](#insn-00ba90cc)
- ブロック [`00ba90cc`](#insn-00ba90cc) 範囲 `[['00ba90cc', '00ba90d3']]`
  - `FALL_THROUGH` [`00ba90d0`](#insn-00ba90d0) → [`00ba90d4`](#insn-00ba90d4)
- ブロック [`00ba90d4`](#insn-00ba90d4) 範囲 `[['00ba90d4', '00ba90db']]`
  - `CONDITIONAL_JUMP` [`00ba90d8`](#insn-00ba90d8) → [`00ba9164`](#insn-00ba9164)
  - `FALL_THROUGH` [`00ba90d8`](#insn-00ba90d8) → [`00ba90dc`](#insn-00ba90dc)
- ブロック [`00ba90dc`](#insn-00ba90dc) 範囲 `[['00ba90dc', '00ba90df']]`
  - `FALL_THROUGH` [`00ba90dc`](#insn-00ba90dc) → [`00ba90e0`](#insn-00ba90e0)
- ブロック [`00ba90e0`](#insn-00ba90e0) 範囲 `[['00ba90e0', '00ba90ef']]`
  - `FALL_THROUGH` [`00ba90ec`](#insn-00ba90ec) → [`00ba90f0`](#insn-00ba90f0)
- ブロック [`00ba90f0`](#insn-00ba90f0) 範囲 `[['00ba90f0', '00ba910b']]`
  - `FALL_THROUGH` [`00ba9108`](#insn-00ba9108) → [`00ba910c`](#insn-00ba910c)
- ブロック [`00ba910c`](#insn-00ba910c) 範囲 `[['00ba910c', '00ba9153']]`
  - `CONDITIONAL_JUMP` [`00ba9150`](#insn-00ba9150) → [`00ba9164`](#insn-00ba9164)
  - `FALL_THROUGH` [`00ba9150`](#insn-00ba9150) → [`00ba9154`](#insn-00ba9154)
- ブロック [`00ba9154`](#insn-00ba9154) 範囲 `[['00ba9154', '00ba915f']]`
  - `CONDITIONAL_JUMP` [`00ba915c`](#insn-00ba915c) → [`00ba90e0`](#insn-00ba90e0)
  - `FALL_THROUGH` [`00ba915c`](#insn-00ba915c) → [`00ba9160`](#insn-00ba9160)
- ブロック [`00ba9160`](#insn-00ba9160) 範囲 `[['00ba9160', '00ba9163']]`
  - `FALL_THROUGH` [`00ba9160`](#insn-00ba9160) → [`00ba9164`](#insn-00ba9164)
- ブロック [`00ba9164`](#insn-00ba9164) 範囲 `[['00ba9164', '00ba916f']]`
  - `UNCONDITIONAL_JUMP` [`00ba916c`](#insn-00ba916c) → [`00ba9174`](#insn-00ba9174)
- ブロック [`00ba9170`](#insn-00ba9170) 範囲 `[['00ba9170', '00ba9173']]`
  - `FALL_THROUGH` [`00ba9170`](#insn-00ba9170) → [`00ba9174`](#insn-00ba9174)
- ブロック [`00ba9174`](#insn-00ba9174) 範囲 `[['00ba9174', '00ba9183']]`
  - `CONDITIONAL_JUMP` [`00ba9180`](#insn-00ba9180) → [`00ba9194`](#insn-00ba9194)
  - `FALL_THROUGH` [`00ba9180`](#insn-00ba9180) → [`00ba9184`](#insn-00ba9184)
- ブロック [`00ba9184`](#insn-00ba9184) 範囲 `[['00ba9184', '00ba9193']]`
  - `UNCONDITIONAL_JUMP` [`00ba9190`](#insn-00ba9190) → [`00ba905c`](#insn-00ba905c)
- ブロック [`00ba9194`](#insn-00ba9194) 範囲 `[['00ba9194', '00ba91b3']]`

## 命令位置別の参照

- [`00ba9000`](#insn-00ba9000) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9004`](#insn-00ba9004) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9008`](#insn-00ba9008) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba900c`](#insn-00ba900c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9010`](#insn-00ba9010) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9014`](#insn-00ba9014) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9020`](#insn-00ba9020) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9024`](#insn-00ba9024) → [`00ba9194`](#insn-00ba9194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9030`](#insn-00ba9030) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9040`](#insn-00ba9040) → [`00ba9194`](#insn-00ba9194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba90ac`](#insn-00ba90ac) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00ba90c8`](#insn-00ba90c8) → [`00ba9170`](#insn-00ba9170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba90d8`](#insn-00ba90d8) → [`00ba9164`](#insn-00ba9164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9134`](#insn-00ba9134) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00ba9150`](#insn-00ba9150) → [`00ba9164`](#insn-00ba9164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba915c`](#insn-00ba915c) → [`00ba90e0`](#insn-00ba90e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba916c`](#insn-00ba916c) → [`00ba9174`](#insn-00ba9174) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9174`](#insn-00ba9174) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9180`](#insn-00ba9180) → [`00ba9194`](#insn-00ba9194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9190`](#insn-00ba9190) → [`00ba905c`](#insn-00ba905c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9194`](#insn-00ba9194) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba9198`](#insn-00ba9198) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba919c`](#insn-00ba919c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba91a0`](#insn-00ba91a0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba91a4`](#insn-00ba91a4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba91a8`](#insn-00ba91a8) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ba9000`](#insn-00ba9000)

~~~json
{
  "source": "00ba9000",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9004`](#insn-00ba9004)

~~~json
{
  "source": "00ba9004",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9008`](#insn-00ba9008)

~~~json
{
  "source": "00ba9008",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba900c`](#insn-00ba900c)

~~~json
{
  "source": "00ba900c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9010`](#insn-00ba9010)

~~~json
{
  "source": "00ba9010",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9014`](#insn-00ba9014)

~~~json
{
  "source": "00ba9014",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9020`](#insn-00ba9020)

~~~json
{
  "source": "00ba9020",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9024`](#insn-00ba9024)

~~~json
{
  "source": "00ba9024",
  "target": "00ba9194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9030`](#insn-00ba9030)

~~~json
{
  "source": "00ba9030",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9040`](#insn-00ba9040)

~~~json
{
  "source": "00ba9040",
  "target": "00ba9194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba90ac`](#insn-00ba90ac)

~~~json
{
  "source": "00ba90ac",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba90c8`](#insn-00ba90c8)

~~~json
{
  "source": "00ba90c8",
  "target": "00ba9170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba90d8`](#insn-00ba90d8)

~~~json
{
  "source": "00ba90d8",
  "target": "00ba9164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9134`](#insn-00ba9134)

~~~json
{
  "source": "00ba9134",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba9150`](#insn-00ba9150)

~~~json
{
  "source": "00ba9150",
  "target": "00ba9164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba915c`](#insn-00ba915c)

~~~json
{
  "source": "00ba915c",
  "target": "00ba90e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba916c`](#insn-00ba916c)

~~~json
{
  "source": "00ba916c",
  "target": "00ba9174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9174`](#insn-00ba9174)

~~~json
{
  "source": "00ba9174",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9180`](#insn-00ba9180)

~~~json
{
  "source": "00ba9180",
  "target": "00ba9194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9190`](#insn-00ba9190)

~~~json
{
  "source": "00ba9190",
  "target": "00ba905c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9194`](#insn-00ba9194)

~~~json
{
  "source": "00ba9194",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba9198`](#insn-00ba9198)

~~~json
{
  "source": "00ba9198",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba919c`](#insn-00ba919c)

~~~json
{
  "source": "00ba919c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba91a0`](#insn-00ba91a0)

~~~json
{
  "source": "00ba91a0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba91a4`](#insn-00ba91a4)

~~~json
{
  "source": "00ba91a4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba91a8`](#insn-00ba91a8)

~~~json
{
  "source": "00ba91a8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

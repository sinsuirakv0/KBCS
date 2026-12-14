# 00c2bfec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c286b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c286b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-bd5299791c5f30e5ec16f0cb1f1eedba)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2bfec",
  "name": "_ZNKSt6__ndk112ctype_bynameIcE10do_toupperEPcPKc",
  "size": 428,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "92252dd31c7ab94b1ebcc8e3a9d9d33d752446ae7604bc1f87935d2144484d42",
  "source_text_sha256": "92252dd31c7ab94b1ebcc8e3a9d9d33d752446ae7604bc1f87935d2144484d42",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2bfec",
        "00c2c197"
      ]
    ],
    "bytes_sha256": "42a833dc9c8e22af9375d836b876d5b0823e8883f3352f7a75afdd7a53af7e5d",
    "instruction_count": 107,
    "instruction_bytes": 428,
    "body_bytes": 428,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7663 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

byte * _ZNKSt6__ndk112ctype_bynameIcE10do_toupperEPcPKc
                 (undefined8 param_1,byte *param_2,byte *param_3)

{
  byte bVar1;
  byte bVar2;
  undefined1 auVar3 [16];
  undefined1 auVar4 [16];
  undefined1 auVar5 [16];
  undefined4 uVar6;
  undefined1 auVar7 [16];
  ulong uVar8;
  byte *pbVar9;
  ulong *puVar10;
  ulong uVar11;
  long lVar12;
  undefined1 (*pauVar13) [16];
  ulong uVar14;
  undefined1 auVar15 [16];
  undefined1 auVar16 [16];
  undefined1 auVar17 [16];
  undefined1 auVar18 [16];
  undefined1 auVar19 [16];
  undefined1 auVar20 [16];
  undefined1 auVar21 [16];
  undefined1 auVar22 [16];
  undefined1 auVar23 [16];
  undefined1 auVar24 [16];
  undefined1 auVar25 [16];
  undefined1 auVar26 [16];
  undefined1 auVar27 [16];
  
  auVar7 = _DAT_002c3a40;
  auVar3 = _DAT_002c3580;
  uVar6 = _UNK_002c2e6c;
  if (param_2 == param_3) {
    return param_2;
  }
  uVar8 = (long)param_3 - (long)param_2;
  if (7 < uVar8) {
                    /* try { // try from 00c2c010 to 00d2c023 has its CatchHandler @ 00c2d5e4 */
    if (uVar8 < 0x20) {
      uVar11 = 0;
    }
    else {
      auVar17._8_4_ = _UNK_002c2e68;
      auVar17._0_8_ = _DAT_002c2e60;
      auVar15._8_4_ = _UNK_002c2e68;
      auVar15._0_8_ = _DAT_002c2e60;
                    /* try { // try from 00c2c02c to 00d2c077 has its CatchHandler @ 00c2d6c0 */
      uVar11 = uVar8 & 0xffffffffffffffe0;
      auVar5._8_4_ = _UNK_002c3e98;
      auVar5._0_8_ = _DAT_002c3e90;
      auVar5._12_4_ = _UNK_002c3e9c;
      auVar4._8_4_ = _UNK_002c3e98;
      auVar4._0_8_ = _DAT_002c3e90;
      auVar4._12_4_ = _UNK_002c3e9c;
      pauVar13 = (undefined1 (*) [16])(param_2 + 0x10);
      uVar14 = uVar11;
      do {
        auVar16 = pauVar13[-1];
        auVar18 = *pauVar13;
        uVar14 = uVar14 - 0x20;
        auVar15._12_4_ = uVar6;
        auVar19 = a64_TBL(ZEXT816(0),auVar16,auVar15);
        auVar21 = a64_TBL(ZEXT816(0),auVar16,auVar7);
        auVar22 = a64_TBL(ZEXT816(0),auVar16,auVar4);
        auVar23 = a64_TBL(ZEXT816(0),auVar16,auVar3);
        auVar17._12_4_ = uVar6;
        auVar24 = a64_TBL(ZEXT816(0),auVar18,auVar17);
        auVar25 = a64_TBL(ZEXT816(0),auVar18,auVar7);
                    /* try { // try from 00c2c078 to 00d2c083 has its CatchHandler @ 00c2d3a4 */
        auVar26 = a64_TBL(ZEXT816(0),auVar18,auVar5);
        auVar27 = a64_TBL(ZEXT816(0),auVar18,auVar3);
        auVar20[1] = -(auVar23._4_4_ - 0x61U < 0x1a);
        auVar20[0] = -(auVar23._0_4_ - 0x61U < 0x1a);
        auVar20[2] = -(auVar23._8_4_ - 0x61U < 0x1a);
        auVar20[3] = -(auVar23._12_4_ - 0x61U < 0x1a);
        auVar20[4] = -(auVar22._0_4_ - 0x61U < 0x1a);
        auVar20[5] = -(auVar22._4_4_ - 0x61U < 0x1a);
        auVar20[6] = -(auVar22._8_4_ - 0x61U < 0x1a);
        auVar20[7] = -(auVar22._12_4_ - 0x61U < 0x1a);
        auVar20[8] = -(auVar21._0_4_ - 0x61U < 0x1a);
        auVar20[9] = -(auVar21._4_4_ - 0x61U < 0x1a);
        auVar20[10] = -(auVar21._8_4_ - 0x61U < 0x1a);
        auVar20[0xb] = -(auVar21._12_4_ - 0x61U < 0x1a);
        auVar20[0xc] = -(auVar19._0_4_ - 0x61U < 0x1a);
        auVar20[0xd] = -(auVar19._4_4_ - 0x61U < 0x1a);
        auVar20[0xe] = -(auVar19._8_4_ - 0x61U < 0x1a);
        auVar20[0xf] = -(auVar19._12_4_ - 0x61U < 0x1a);
        auVar19._0_8_ = auVar16._0_8_ ^ 0x2020202020202020;
        auVar19[8] = auVar16[8] ^ 0x20;
        auVar19[9] = auVar16[9] ^ 0x20;
        auVar19[10] = auVar16[10] ^ 0x20;
        auVar19[0xb] = auVar16[0xb] ^ 0x20;
        auVar19[0xc] = auVar16[0xc] ^ 0x20;
        auVar19[0xd] = auVar16[0xd] ^ 0x20;
        auVar19[0xe] = auVar16[0xe] ^ 0x20;
        auVar19[0xf] = auVar16[0xf] ^ 0x20;
        auVar21[1] = -(auVar27._4_4_ - 0x61U < 0x1a);
        auVar21[0] = -(auVar27._0_4_ - 0x61U < 0x1a);
        auVar21[2] = -(auVar27._8_4_ - 0x61U < 0x1a);
        auVar21[3] = -(auVar27._12_4_ - 0x61U < 0x1a);
        auVar21[4] = -(auVar26._0_4_ - 0x61U < 0x1a);
        auVar21[5] = -(auVar26._4_4_ - 0x61U < 0x1a);
        auVar21[6] = -(auVar26._8_4_ - 0x61U < 0x1a);
        auVar21[7] = -(auVar26._12_4_ - 0x61U < 0x1a);
        auVar21[8] = -(auVar25._0_4_ - 0x61U < 0x1a);
        auVar21[9] = -(auVar25._4_4_ - 0x61U < 0x1a);
        auVar21[10] = -(auVar25._8_4_ - 0x61U < 0x1a);
        auVar21[0xb] = -(auVar25._12_4_ - 0x61U < 0x1a);
        auVar21[0xc] = -(auVar24._0_4_ - 0x61U < 0x1a);
        auVar21[0xd] = -(auVar24._4_4_ - 0x61U < 0x1a);
        auVar21[0xe] = -(auVar24._8_4_ - 0x61U < 0x1a);
        auVar21[0xf] = -(auVar24._12_4_ - 0x61U < 0x1a);
        auVar22._0_8_ = auVar18._0_8_ ^ 0x2020202020202020;
                    /* try { // try from 00c2c0dc to 00d2c0f3 has its CatchHandler @ 00c2d330 */
        auVar22[8] = auVar18[8] ^ 0x20;
        auVar22[9] = auVar18[9] ^ 0x20;
        auVar22[10] = auVar18[10] ^ 0x20;
        auVar22[0xb] = auVar18[0xb] ^ 0x20;
        auVar22[0xc] = auVar18[0xc] ^ 0x20;
        auVar22[0xd] = auVar18[0xd] ^ 0x20;
        auVar22[0xe] = auVar18[0xe] ^ 0x20;
        auVar22[0xf] = auVar18[0xf] ^ 0x20;
        auVar16 = auVar16 ^ (auVar16 ^ auVar19) & auVar20;
        auVar18 = auVar18 ^ (auVar18 ^ auVar22) & auVar21;
        *(long *)(pauVar13[-1] + 8) = auVar16._8_8_;
        *(long *)pauVar13[-1] = auVar16._0_8_;
        *(long *)(*pauVar13 + 8) = auVar18._8_8_;
        *(long *)*pauVar13 = auVar18._0_8_;
        pauVar13 = pauVar13 + 2;
      } while (uVar14 != 0);
      if (uVar8 == uVar11) {
        return param_3;
      }
      if ((uVar8 & 0x18) == 0) {
        param_2 = param_2 + uVar11;
        goto LAB_00c2c170;
      }
    }
    uVar6 = _UNK_002c3e9c;
    auVar7 = _DAT_002c3580;
    uVar14 = uVar8 & 0xfffffffffffffff8;
    auVar3._8_4_ = _UNK_002c3e98;
    auVar3._0_8_ = _DAT_002c3e90;
                    /* try { // try from 00c2c114 to 00d2c11b has its CatchHandler @ 00c2d848 */
    lVar12 = uVar11 - uVar14;
    puVar10 = (ulong *)(param_2 + uVar11);
    do {
                    /* try { // try from 00c2c128 to 00d2c19b has its CatchHandler @ 00c2d7b0 */
      uVar11 = *puVar10;
      lVar12 = lVar12 + 8;
      auVar3._12_4_ = uVar6;
      auVar16._8_8_ = 0;
      auVar16._0_8_ = uVar11;
      auVar15 = a64_TBL(ZEXT816(0),auVar16,auVar3);
      auVar18._8_8_ = 0;
      auVar18._0_8_ = uVar11;
      auVar17 = a64_TBL(ZEXT816(0),auVar18,auVar7);
      *puVar10 = uVar11 ^ (uVar11 ^ uVar11 ^ 0x2020202020202020) &
                          CONCAT17(-(auVar15._12_4_ - 0x61U < 0x1a),
                                   CONCAT16(-(auVar15._8_4_ - 0x61U < 0x1a),
                                            CONCAT15(-(auVar15._4_4_ - 0x61U < 0x1a),
                                                     CONCAT14(-(auVar15._0_4_ - 0x61U < 0x1a),
                                                              CONCAT13(-(auVar17._12_4_ - 0x61U <
                                                                        0x1a),CONCAT12(-(auVar17.
                                                  _8_4_ - 0x61U < 0x1a),
                                                  CONCAT11(-(auVar17._4_4_ - 0x61U < 0x1a),
                                                           -(auVar17._0_4_ - 0x61U < 0x1a))))))));
      puVar10 = puVar10 + 1;
    } while (lVar12 != 0);
    param_2 = param_2 + uVar14;
    if (uVar8 == uVar14) {
      return param_3;
    }
  }
LAB_00c2c170:
  do {
    bVar2 = *param_2;
    bVar1 = bVar2 ^ 0x20;
    if (0x19 < bVar2 - 0x61) {
      bVar1 = bVar2;
    }
    pbVar9 = param_2 + 1;
    *param_2 = bVar1;
    param_2 = pbVar9;
  } while (pbVar9 != param_3);
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2bfec"></a> `00c2bfec` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c2bff0"></a> `00c2bff0` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00c2bff4"></a> `00c2bff4` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00c2bff8"></a> `00c2bff8` | `e0 0c 00 54` | b.eq 0x00c2c194 | `CONDITIONAL_JUMP`
<a id="insn-00c2bffc"></a> `00c2bffc` | `48 00 00 cb` | sub x8,x2,x0 | `FALL_THROUGH`
<a id="insn-00c2c000"></a> `00c2c000` | `1f 21 00 f1` | cmp x8,#0x8 | `FALL_THROUGH`
<a id="insn-00c2c004"></a> `00c2c004` | `62 00 00 54` | b.cs 0x00c2c010 | `CONDITIONAL_JUMP`
<a id="insn-00c2c008"></a> `00c2c008` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00c2c00c"></a> `00c2c00c` | `59 00 00 14` | b 0x00c2c170 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2c010"></a> `00c2c010` | `1f 81 00 f1` | cmp x8,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c014"></a> `00c2c014` | `a9 b4 ff f0` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00c2c018"></a> `00c2c018` | `aa b4 ff f0` | adrp x10,0x2c3000 | `FALL_THROUGH`
<a id="insn-00c2c01c"></a> `00c2c01c` | `62 00 00 54` | b.cs 0x00c2c028 | `CONDITIONAL_JUMP`
<a id="insn-00c2c020"></a> `00c2c020` | `eb 03 1f aa` | mov x11,xzr | `FALL_THROUGH`
<a id="insn-00c2c024"></a> `00c2c024` | `38 00 00 14` | b 0x00c2c104 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2c028"></a> `00c2c028` | `ac b4 ff d0` | adrp x12,0x2c2000 | `FALL_THROUGH`
<a id="insn-00c2c02c"></a> `00c2c02c` | `40 07 00 4f` | movi v0.4S,#0x1a | `FALL_THROUGH`
<a id="insn-00c2c030"></a> `00c2c030` | `01 e4 01 4f` | movi v1.16B,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c034"></a> `00c2c034` | `82 99 c3 3d` | ldr q2,[x12, #0xe60] | `FALL_THROUGH`
<a id="insn-00c2c038"></a> `00c2c038` | `ac b4 ff f0` | adrp x12,0x2c3000 | `FALL_THROUGH`
<a id="insn-00c2c03c"></a> `00c2c03c` | `03 04 03 6f` | mvni v3.4S,#0x60 | `FALL_THROUGH`
<a id="insn-00c2c040"></a> `00c2c040` | `0b e9 7b 92` | and x11,x8,#-0x20 | `FALL_THROUGH`
<a id="insn-00c2c044"></a> `00c2c044` | `84 91 c2 3d` | ldr q4,[x12, #0xa40] | `FALL_THROUGH`
<a id="insn-00c2c048"></a> `00c2c048` | `25 a5 c3 3d` | ldr q5,[x9, #0xe90] | `FALL_THROUGH`
<a id="insn-00c2c04c"></a> `00c2c04c` | `46 61 c1 3d` | ldr q6,[x10, #0x580] | `FALL_THROUGH`
<a id="insn-00c2c050"></a> `00c2c050` | `0c 40 00 91` | add x12,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00c2c054"></a> `00c2c054` | `ed 03 0b aa` | mov x13,x11 | `FALL_THROUGH`
<a id="insn-00c2c058"></a> `00c2c058` | `87 c1 7f ad` | ldp q7,q16,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00c2c05c"></a> `00c2c05c` | `ad 81 00 f1` | subs x13,x13,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c060"></a> `00c2c060` | `f1 00 02 4e` | tbl v17.16B,{v7.16B},v2.16B | `FALL_THROUGH`
<a id="insn-00c2c064"></a> `00c2c064` | `f2 00 04 4e` | tbl v18.16B,{v7.16B},v4.16B | `FALL_THROUGH`
<a id="insn-00c2c068"></a> `00c2c068` | `f3 00 05 4e` | tbl v19.16B,{v7.16B},v5.16B | `FALL_THROUGH`
<a id="insn-00c2c06c"></a> `00c2c06c` | `f4 00 06 4e` | tbl v20.16B,{v7.16B},v6.16B | `FALL_THROUGH`
<a id="insn-00c2c070"></a> `00c2c070` | `15 02 02 4e` | tbl v21.16B,{v16.16B},v2.16B | `FALL_THROUGH`
<a id="insn-00c2c074"></a> `00c2c074` | `16 02 04 4e` | tbl v22.16B,{v16.16B},v4.16B | `FALL_THROUGH`
<a id="insn-00c2c078"></a> `00c2c078` | `17 02 05 4e` | tbl v23.16B,{v16.16B},v5.16B | `FALL_THROUGH`
<a id="insn-00c2c07c"></a> `00c2c07c` | `18 02 06 4e` | tbl v24.16B,{v16.16B},v6.16B | `FALL_THROUGH`
<a id="insn-00c2c080"></a> `00c2c080` | `52 86 a3 4e` | add v18.4S,v18.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c084"></a> `00c2c084` | `31 86 a3 4e` | add v17.4S,v17.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c088"></a> `00c2c088` | `73 86 a3 4e` | add v19.4S,v19.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c08c"></a> `00c2c08c` | `94 86 a3 4e` | add v20.4S,v20.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c090"></a> `00c2c090` | `b5 86 a3 4e` | add v21.4S,v21.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c094"></a> `00c2c094` | `d6 86 a3 4e` | add v22.4S,v22.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c098"></a> `00c2c098` | `18 87 a3 4e` | add v24.4S,v24.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c09c"></a> `00c2c09c` | `f7 86 a3 4e` | add v23.4S,v23.4S,v3.4S | `FALL_THROUGH`
<a id="insn-00c2c0a0"></a> `00c2c0a0` | `11 34 b1 6e` | cmhi v17.4S,v0.4S,v17.4S | `FALL_THROUGH`
<a id="insn-00c2c0a4"></a> `00c2c0a4` | `12 34 b2 6e` | cmhi v18.4S,v0.4S,v18.4S | `FALL_THROUGH`
<a id="insn-00c2c0a8"></a> `00c2c0a8` | `13 34 b3 6e` | cmhi v19.4S,v0.4S,v19.4S | `FALL_THROUGH`
<a id="insn-00c2c0ac"></a> `00c2c0ac` | `14 34 b4 6e` | cmhi v20.4S,v0.4S,v20.4S | `FALL_THROUGH`
<a id="insn-00c2c0b0"></a> `00c2c0b0` | `15 34 b5 6e` | cmhi v21.4S,v0.4S,v21.4S | `FALL_THROUGH`
<a id="insn-00c2c0b4"></a> `00c2c0b4` | `16 34 b6 6e` | cmhi v22.4S,v0.4S,v22.4S | `FALL_THROUGH`
<a id="insn-00c2c0b8"></a> `00c2c0b8` | `17 34 b7 6e` | cmhi v23.4S,v0.4S,v23.4S | `FALL_THROUGH`
<a id="insn-00c2c0bc"></a> `00c2c0bc` | `18 34 b8 6e` | cmhi v24.4S,v0.4S,v24.4S | `FALL_THROUGH`
<a id="insn-00c2c0c0"></a> `00c2c0c0` | `51 1a 51 4e` | uzp1 v17.8H,v18.8H,v17.8H | `FALL_THROUGH`
<a id="insn-00c2c0c4"></a> `00c2c0c4` | `92 1a 53 4e` | uzp1 v18.8H,v20.8H,v19.8H | `FALL_THROUGH`
<a id="insn-00c2c0c8"></a> `00c2c0c8` | `d3 1a 55 4e` | uzp1 v19.8H,v22.8H,v21.8H | `FALL_THROUGH`
<a id="insn-00c2c0cc"></a> `00c2c0cc` | `14 1b 57 4e` | uzp1 v20.8H,v24.8H,v23.8H | `FALL_THROUGH`
<a id="insn-00c2c0d0"></a> `00c2c0d0` | `51 1a 11 4e` | uzp1 v17.16B,v18.16B,v17.16B | `FALL_THROUGH`
<a id="insn-00c2c0d4"></a> `00c2c0d4` | `f2 1c 21 6e` | eor v18.16B,v7.16B,v1.16B | `FALL_THROUGH`
<a id="insn-00c2c0d8"></a> `00c2c0d8` | `93 1a 13 4e` | uzp1 v19.16B,v20.16B,v19.16B | `FALL_THROUGH`
<a id="insn-00c2c0dc"></a> `00c2c0dc` | `14 1e 21 6e` | eor v20.16B,v16.16B,v1.16B | `FALL_THROUGH`
<a id="insn-00c2c0e0"></a> `00c2c0e0` | `47 1e b1 6e` | bit v7.16B,v18.16B,v17.16B | `FALL_THROUGH`
<a id="insn-00c2c0e4"></a> `00c2c0e4` | `90 1e b3 6e` | bit v16.16B,v20.16B,v19.16B | `FALL_THROUGH`
<a id="insn-00c2c0e8"></a> `00c2c0e8` | `87 c1 3f ad` | stp q7,q16,[x12, #-0x10] | `FALL_THROUGH`
<a id="insn-00c2c0ec"></a> `00c2c0ec` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c0f0"></a> `00c2c0f0` | `41 fb ff 54` | b.ne 0x00c2c058 | `CONDITIONAL_JUMP`
<a id="insn-00c2c0f4"></a> `00c2c0f4` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00c2c0f8"></a> `00c2c0f8` | `c0 04 00 54` | b.eq 0x00c2c190 | `CONDITIONAL_JUMP`
<a id="insn-00c2c0fc"></a> `00c2c0fc` | `1f 05 7d f2` | tst x8,#0x18 | `FALL_THROUGH`
<a id="insn-00c2c100"></a> `00c2c100` | `60 03 00 54` | b.eq 0x00c2c16c | `CONDITIONAL_JUMP`
<a id="insn-00c2c104"></a> `00c2c104` | `40 07 00 4f` | movi v0.4S,#0x1a | `FALL_THROUGH`
<a id="insn-00c2c108"></a> `00c2c108` | `01 e4 01 0f` | movi v1.8B,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c10c"></a> `00c2c10c` | `0c f1 7d 92` | and x12,x8,#-0x8 | `FALL_THROUGH`
<a id="insn-00c2c110"></a> `00c2c110` | `02 04 03 6f` | mvni v2.4S,#0x60 | `FALL_THROUGH`
<a id="insn-00c2c114"></a> `00c2c114` | `23 a5 c3 3d` | ldr q3,[x9, #0xe90] | `FALL_THROUGH`
<a id="insn-00c2c118"></a> `00c2c118` | `44 61 c1 3d` | ldr q4,[x10, #0x580] | `FALL_THROUGH`
<a id="insn-00c2c11c"></a> `00c2c11c` | `09 00 0c 8b` | add x9,x0,x12 | `FALL_THROUGH`
<a id="insn-00c2c120"></a> `00c2c120` | `0a 00 0b 8b` | add x10,x0,x11 | `FALL_THROUGH`
<a id="insn-00c2c124"></a> `00c2c124` | `6b 01 0c cb` | sub x11,x11,x12 | `FALL_THROUGH`
<a id="insn-00c2c128"></a> `00c2c128` | `45 01 40 fd` | ldr d5,[x10] | `FALL_THROUGH`
<a id="insn-00c2c12c"></a> `00c2c12c` | `6b 21 00 b1` | adds x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00c2c130"></a> `00c2c130` | `a6 00 03 4e` | tbl v6.16B,{v5.16B},v3.16B | `FALL_THROUGH`
<a id="insn-00c2c134"></a> `00c2c134` | `a7 00 04 4e` | tbl v7.16B,{v5.16B},v4.16B | `FALL_THROUGH`
<a id="insn-00c2c138"></a> `00c2c138` | `e7 84 a2 4e` | add v7.4S,v7.4S,v2.4S | `FALL_THROUGH`
<a id="insn-00c2c13c"></a> `00c2c13c` | `c6 84 a2 4e` | add v6.4S,v6.4S,v2.4S | `FALL_THROUGH`
<a id="insn-00c2c140"></a> `00c2c140` | `06 34 a6 6e` | cmhi v6.4S,v0.4S,v6.4S | `FALL_THROUGH`
<a id="insn-00c2c144"></a> `00c2c144` | `07 34 a7 6e` | cmhi v7.4S,v0.4S,v7.4S | `FALL_THROUGH`
<a id="insn-00c2c148"></a> `00c2c148` | `e6 18 46 4e` | uzp1 v6.8H,v7.8H,v6.8H | `FALL_THROUGH`
<a id="insn-00c2c14c"></a> `00c2c14c` | `a7 1c 21 2e` | eor v7.8B,v5.8B,v1.8B | `FALL_THROUGH`
<a id="insn-00c2c150"></a> `00c2c150` | `c6 28 21 0e` | xtn v6.8B,v6.8H | `FALL_THROUGH`
<a id="insn-00c2c154"></a> `00c2c154` | `e5 1c a6 2e` | bit v5.8B,v7.8B,v6.8B | `FALL_THROUGH`
<a id="insn-00c2c158"></a> `00c2c158` | `45 85 00 fc` | str d5,[x10], #0x8 | `FALL_THROUGH`
<a id="insn-00c2c15c"></a> `00c2c15c` | `61 fe ff 54` | b.ne 0x00c2c128 | `CONDITIONAL_JUMP`
<a id="insn-00c2c160"></a> `00c2c160` | `1f 01 0c eb` | cmp x8,x12 | `FALL_THROUGH`
<a id="insn-00c2c164"></a> `00c2c164` | `61 00 00 54` | b.ne 0x00c2c170 | `CONDITIONAL_JUMP`
<a id="insn-00c2c168"></a> `00c2c168` | `0a 00 00 14` | b 0x00c2c190 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2c16c"></a> `00c2c16c` | `09 00 0b 8b` | add x9,x0,x11 | `FALL_THROUGH`
<a id="insn-00c2c170"></a> `00c2c170` | `28 01 40 39` | ldrb w8,[x9] | `FALL_THROUGH`
<a id="insn-00c2c174"></a> `00c2c174` | `0a 85 01 51` | sub w10,w8,#0x61 | `FALL_THROUGH`
<a id="insn-00c2c178"></a> `00c2c178` | `0b 01 1b 52` | eor w11,w8,#0x20 | `FALL_THROUGH`
<a id="insn-00c2c17c"></a> `00c2c17c` | `5f 69 00 71` | cmp w10,#0x1a | `FALL_THROUGH`
<a id="insn-00c2c180"></a> `00c2c180` | `68 31 88 1a` | csel w8,w11,w8,cc | `FALL_THROUGH`
<a id="insn-00c2c184"></a> `00c2c184` | `28 15 00 38` | strb w8,[x9], #0x1 | `FALL_THROUGH`
<a id="insn-00c2c188"></a> `00c2c188` | `3f 01 02 eb` | cmp x9,x2 | `FALL_THROUGH`
<a id="insn-00c2c18c"></a> `00c2c18c` | `21 ff ff 54` | b.ne 0x00c2c170 | `CONDITIONAL_JUMP`
<a id="insn-00c2c190"></a> `00c2c190` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00c2c194"></a> `00c2c194` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2bfec`](#insn-00c2bfec) 範囲 `[['00c2bfec', '00c2bffb']]`
  - `CONDITIONAL_JUMP` [`00c2bff8`](#insn-00c2bff8) → [`00c2c194`](#insn-00c2c194)
  - `FALL_THROUGH` [`00c2bff8`](#insn-00c2bff8) → [`00c2bffc`](#insn-00c2bffc)
- ブロック [`00c2bffc`](#insn-00c2bffc) 範囲 `[['00c2bffc', '00c2c007']]`
  - `CONDITIONAL_JUMP` [`00c2c004`](#insn-00c2c004) → [`00c2c010`](#insn-00c2c010)
  - `FALL_THROUGH` [`00c2c004`](#insn-00c2c004) → [`00c2c008`](#insn-00c2c008)
- ブロック [`00c2c008`](#insn-00c2c008) 範囲 `[['00c2c008', '00c2c00f']]`
  - `UNCONDITIONAL_JUMP` [`00c2c00c`](#insn-00c2c00c) → [`00c2c170`](#insn-00c2c170)
- ブロック [`00c2c010`](#insn-00c2c010) 範囲 `[['00c2c010', '00c2c01f']]`
  - `CONDITIONAL_JUMP` [`00c2c01c`](#insn-00c2c01c) → [`00c2c028`](#insn-00c2c028)
  - `FALL_THROUGH` [`00c2c01c`](#insn-00c2c01c) → [`00c2c020`](#insn-00c2c020)
- ブロック [`00c2c020`](#insn-00c2c020) 範囲 `[['00c2c020', '00c2c027']]`
  - `UNCONDITIONAL_JUMP` [`00c2c024`](#insn-00c2c024) → [`00c2c104`](#insn-00c2c104)
- ブロック [`00c2c028`](#insn-00c2c028) 範囲 `[['00c2c028', '00c2c02b']]`
  - `FALL_THROUGH` [`00c2c028`](#insn-00c2c028) → [`00c2c02c`](#insn-00c2c02c)
- ブロック [`00c2c02c`](#insn-00c2c02c) 範囲 `[['00c2c02c', '00c2c057']]`
  - `FALL_THROUGH` [`00c2c054`](#insn-00c2c054) → [`00c2c058`](#insn-00c2c058)
- ブロック [`00c2c058`](#insn-00c2c058) 範囲 `[['00c2c058', '00c2c077']]`
  - `FALL_THROUGH` [`00c2c074`](#insn-00c2c074) → [`00c2c078`](#insn-00c2c078)
- ブロック [`00c2c078`](#insn-00c2c078) 範囲 `[['00c2c078', '00c2c0db']]`
  - `FALL_THROUGH` [`00c2c0d8`](#insn-00c2c0d8) → [`00c2c0dc`](#insn-00c2c0dc)
- ブロック [`00c2c0dc`](#insn-00c2c0dc) 範囲 `[['00c2c0dc', '00c2c0f3']]`
  - `CONDITIONAL_JUMP` [`00c2c0f0`](#insn-00c2c0f0) → [`00c2c058`](#insn-00c2c058)
  - `FALL_THROUGH` [`00c2c0f0`](#insn-00c2c0f0) → [`00c2c0f4`](#insn-00c2c0f4)
- ブロック [`00c2c0f4`](#insn-00c2c0f4) 範囲 `[['00c2c0f4', '00c2c0fb']]`
  - `CONDITIONAL_JUMP` [`00c2c0f8`](#insn-00c2c0f8) → [`00c2c190`](#insn-00c2c190)
  - `FALL_THROUGH` [`00c2c0f8`](#insn-00c2c0f8) → [`00c2c0fc`](#insn-00c2c0fc)
- ブロック [`00c2c0fc`](#insn-00c2c0fc) 範囲 `[['00c2c0fc', '00c2c103']]`
  - `CONDITIONAL_JUMP` [`00c2c100`](#insn-00c2c100) → [`00c2c16c`](#insn-00c2c16c)
  - `FALL_THROUGH` [`00c2c100`](#insn-00c2c100) → [`00c2c104`](#insn-00c2c104)
- ブロック [`00c2c104`](#insn-00c2c104) 範囲 `[['00c2c104', '00c2c113']]`
  - `FALL_THROUGH` [`00c2c110`](#insn-00c2c110) → [`00c2c114`](#insn-00c2c114)
- ブロック [`00c2c114`](#insn-00c2c114) 範囲 `[['00c2c114', '00c2c127']]`
  - `FALL_THROUGH` [`00c2c124`](#insn-00c2c124) → [`00c2c128`](#insn-00c2c128)
- ブロック [`00c2c128`](#insn-00c2c128) 範囲 `[['00c2c128', '00c2c15f']]`
  - `CONDITIONAL_JUMP` [`00c2c15c`](#insn-00c2c15c) → [`00c2c128`](#insn-00c2c128)
  - `FALL_THROUGH` [`00c2c15c`](#insn-00c2c15c) → [`00c2c160`](#insn-00c2c160)
- ブロック [`00c2c160`](#insn-00c2c160) 範囲 `[['00c2c160', '00c2c167']]`
  - `CONDITIONAL_JUMP` [`00c2c164`](#insn-00c2c164) → [`00c2c170`](#insn-00c2c170)
  - `FALL_THROUGH` [`00c2c164`](#insn-00c2c164) → [`00c2c168`](#insn-00c2c168)
- ブロック [`00c2c168`](#insn-00c2c168) 範囲 `[['00c2c168', '00c2c16b']]`
  - `UNCONDITIONAL_JUMP` [`00c2c168`](#insn-00c2c168) → [`00c2c190`](#insn-00c2c190)
- ブロック [`00c2c16c`](#insn-00c2c16c) 範囲 `[['00c2c16c', '00c2c16f']]`
  - `FALL_THROUGH` [`00c2c16c`](#insn-00c2c16c) → [`00c2c170`](#insn-00c2c170)
- ブロック [`00c2c170`](#insn-00c2c170) 範囲 `[['00c2c170', '00c2c18f']]`
  - `CONDITIONAL_JUMP` [`00c2c18c`](#insn-00c2c18c) → [`00c2c170`](#insn-00c2c170)
  - `FALL_THROUGH` [`00c2c18c`](#insn-00c2c18c) → [`00c2c190`](#insn-00c2c190)
- ブロック [`00c2c190`](#insn-00c2c190) 範囲 `[['00c2c190', '00c2c193']]`
  - `FALL_THROUGH` [`00c2c190`](#insn-00c2c190) → [`00c2c194`](#insn-00c2c194)
- ブロック [`00c2c194`](#insn-00c2c194) 範囲 `[['00c2c194', '00c2c197']]`

## 命令位置別の参照

- [`00c2bff8`](#insn-00c2bff8) → [`00c2c194`](#insn-00c2c194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c004`](#insn-00c2c004) → [`00c2c010`](#insn-00c2c010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c00c`](#insn-00c2c00c) → [`00c2c170`](#insn-00c2c170) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c01c`](#insn-00c2c01c) → [`00c2c028`](#insn-00c2c028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c024`](#insn-00c2c024) → [`00c2c104`](#insn-00c2c104) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c034`](#insn-00c2c034) → `002c2e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c044`](#insn-00c2c044) → `002c3a40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c048`](#insn-00c2c048) → `002c3e90`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c04c`](#insn-00c2c04c) → `002c3580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c0f0`](#insn-00c2c0f0) → [`00c2c058`](#insn-00c2c058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c0f8`](#insn-00c2c0f8) → [`00c2c190`](#insn-00c2c190) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c100`](#insn-00c2c100) → [`00c2c16c`](#insn-00c2c16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c114`](#insn-00c2c114) → `002c3e90`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c118`](#insn-00c2c118) → `002c3580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c15c`](#insn-00c2c15c) → [`00c2c128`](#insn-00c2c128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c164`](#insn-00c2c164) → [`00c2c170`](#insn-00c2c170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c168`](#insn-00c2c168) → [`00c2c190`](#insn-00c2c190) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2c18c`](#insn-00c2c18c) → [`00c2c170`](#insn-00c2c170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2bff8`](#insn-00c2bff8)

~~~json
{
  "source": "00c2bff8",
  "target": "00c2c194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c004`](#insn-00c2c004)

~~~json
{
  "source": "00c2c004",
  "target": "00c2c010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c00c`](#insn-00c2c00c)

~~~json
{
  "source": "00c2c00c",
  "target": "00c2c170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c01c`](#insn-00c2c01c)

~~~json
{
  "source": "00c2c01c",
  "target": "00c2c028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c024`](#insn-00c2c024)

~~~json
{
  "source": "00c2c024",
  "target": "00c2c104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c034`](#insn-00c2c034)

~~~json
{
  "source": "00c2c034",
  "target": "002c2e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c044`](#insn-00c2c044)

~~~json
{
  "source": "00c2c044",
  "target": "002c3a40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c048`](#insn-00c2c048)

~~~json
{
  "source": "00c2c048",
  "target": "002c3e90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c04c`](#insn-00c2c04c)

~~~json
{
  "source": "00c2c04c",
  "target": "002c3580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c0f0`](#insn-00c2c0f0)

~~~json
{
  "source": "00c2c0f0",
  "target": "00c2c058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c0f8`](#insn-00c2c0f8)

~~~json
{
  "source": "00c2c0f8",
  "target": "00c2c190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c100`](#insn-00c2c100)

~~~json
{
  "source": "00c2c100",
  "target": "00c2c16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c114`](#insn-00c2c114)

~~~json
{
  "source": "00c2c114",
  "target": "002c3e90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c118`](#insn-00c2c118)

~~~json
{
  "source": "00c2c118",
  "target": "002c3580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c15c`](#insn-00c2c15c)

~~~json
{
  "source": "00c2c15c",
  "target": "00c2c128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c164`](#insn-00c2c164)

~~~json
{
  "source": "00c2c164",
  "target": "00c2c170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c168`](#insn-00c2c168)

~~~json
{
  "source": "00c2c168",
  "target": "00c2c190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2c18c`](#insn-00c2c18c)

~~~json
{
  "source": "00c2c18c",
  "target": "00c2c170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

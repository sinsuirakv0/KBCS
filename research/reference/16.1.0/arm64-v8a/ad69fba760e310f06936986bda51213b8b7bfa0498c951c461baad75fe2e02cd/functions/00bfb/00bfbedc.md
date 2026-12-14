# 00bfbedc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf85a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf85a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-2b782b72a027ea877792369a1141d9b0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfbedc",
  "name": "_ZNSt6__ndk110to_wstringEj",
  "size": 372,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "12962216cf10aadf1174bb0daeebda5acbc5b71aeaf68cdee632b1ee6f160a2c",
  "source_text_sha256": "12962216cf10aadf1174bb0daeebda5acbc5b71aeaf68cdee632b1ee6f160a2c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfbedc",
        "00bfc04f"
      ]
    ],
    "bytes_sha256": "1fe9e591bcca8fc560dbaab04df8c87ba17b61540b5d34a3abe12066e7eca59f",
    "instruction_count": 93,
    "instruction_bytes": 372,
    "body_bytes": 372,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00443460](../00443/00443460.md)
- [006d9b98](../006d9/006d9b98.md)
- [00bfcea8](../00bfc/00bfcea8.md)
- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3452 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void _ZNSt6__ndk110to_wstringEj(ulong *param_1,undefined4 param_2)

{
  undefined1 auVar1 [16];
  undefined1 auVar2 [16];
  undefined1 auVar3 [16];
  undefined1 auVar4 [16];
  byte *pbVar5;
  byte *pbVar6;
  uint *puVar8;
  ulong uVar9;
  undefined1 (*pauVar10) [16];
  ulong uVar11;
  uint *puVar12;
  ulong uVar13;
  undefined1 auVar14 [16];
  undefined1 auVar15 [16];
  undefined1 auVar16 [16];
  undefined1 auVar17 [16];
  undefined1 auVar18 [16];
  undefined1 auVar19 [16];
  byte local_3b [11];
  byte *pbVar7;
  
  pbVar5 = (byte *)FUN_00bfcea8(local_3b,param_2);
  uVar13 = (long)pbVar5 - (long)local_3b;
  if (0x3ffffffffffffff7 < uVar13) {
    FUN_006d9b98(param_1);
LAB_00bfc04c:
                    /* WARNING: Subroutine does not return */
    FUN_00443460();
  }
  if (uVar13 < 5) {
    puVar12 = (uint *)((long)param_1 + 4);
    *(char *)param_1 = (char)((int)uVar13 << 1);
  }
  else {
    uVar11 = (uVar13 & 0x3ffffffffffffffe) + 2;
    if ((uVar13 | 1) != 5) {
      uVar11 = uVar13 | 1;
    }
    if (0x3ffffffffffffffe < uVar11) goto LAB_00bfc04c;
    puVar12 = (uint *)_Znwm((uVar11 + 1) * 4);
    param_1[1] = uVar13;
    param_1[2] = (ulong)puVar12;
    *param_1 = uVar11 + 1 | 1;
  }
  auVar4 = _DAT_002c3e90;
  auVar3 = _DAT_002c3a40;
  auVar2 = _DAT_002c3580;
  auVar1 = _DAT_002c2e60;
  pbVar7 = local_3b;
  if (pbVar7 != pbVar5) {
    uVar13 = (long)pbVar5 - (long)pbVar7;
    if (0x1f < uVar13) {
      uVar9 = uVar13 & 0xffffffffffffffe0;
      puVar8 = puVar12 + uVar9;
      pbVar7 = local_3b + uVar9;
      pauVar10 = (undefined1 (*) [16])&stack0xffffffffffffffd5;
      puVar12 = puVar12 + 0x10;
      uVar11 = uVar9;
      do {
        auVar14 = pauVar10[-1];
        auVar15 = *pauVar10;
        uVar11 = uVar11 - 0x20;
        pauVar10 = pauVar10 + 2;
        auVar16 = a64_TBL(ZEXT816(0),auVar14,auVar1);
        auVar17 = a64_TBL(ZEXT816(0),auVar14,auVar3);
        auVar18 = a64_TBL(ZEXT816(0),auVar14,auVar4);
        auVar14 = a64_TBL(ZEXT816(0),auVar14,auVar2);
        auVar19 = a64_TBL(ZEXT816(0),auVar15,auVar1);
        *(long *)(puVar12 + -6) = auVar17._8_8_;
        *(long *)(puVar12 + -8) = auVar17._0_8_;
        *(long *)(puVar12 + -2) = auVar16._8_8_;
        *(long *)(puVar12 + -4) = auVar16._0_8_;
        auVar16 = a64_TBL(ZEXT816(0),auVar15,auVar3);
        auVar17 = a64_TBL(ZEXT816(0),auVar15,auVar4);
        auVar15 = a64_TBL(ZEXT816(0),auVar15,auVar2);
        *(long *)(puVar12 + -0xe) = auVar14._8_8_;
        *(long *)(puVar12 + -0x10) = auVar14._0_8_;
        *(long *)(puVar12 + -10) = auVar18._8_8_;
        *(long *)(puVar12 + -0xc) = auVar18._0_8_;
        *(long *)(puVar12 + 10) = auVar16._8_8_;
        *(long *)(puVar12 + 8) = auVar16._0_8_;
        *(long *)(puVar12 + 0xe) = auVar19._8_8_;
        *(long *)(puVar12 + 0xc) = auVar19._0_8_;
        *(long *)(puVar12 + 2) = auVar15._8_8_;
        *(long *)puVar12 = auVar15._0_8_;
        *(long *)(puVar12 + 6) = auVar17._8_8_;
        *(long *)(puVar12 + 4) = auVar17._0_8_;
        puVar12 = puVar12 + 0x20;
      } while (uVar11 != 0);
      puVar12 = puVar8;
      if (uVar13 == uVar9) goto LAB_00bfc028;
    }
    do {
      pbVar6 = pbVar7 + 1;
      puVar8 = puVar12 + 1;
      *puVar12 = (uint)*pbVar7;
      pbVar7 = pbVar6;
      puVar12 = puVar8;
    } while (pbVar6 != pbVar5);
  }
LAB_00bfc028:
  *puVar12 = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfbedc"></a> `00bfbedc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfbee0"></a> `00bfbee0` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfbee4"></a> `00bfbee4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfbee8"></a> `00bfbee8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfbeec"></a> `00bfbeec` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfbef0"></a> `00bfbef0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfbef4"></a> `00bfbef4` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00bfbef8"></a> `00bfbef8` | `e0 17 00 91` | add x0,sp,#0x5 | `FALL_THROUGH`
<a id="insn-00bfbefc"></a> `00bfbefc` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bfbf00"></a> `00bfbf00` | `f5 17 00 91` | add x21,sp,#0x5 | `FALL_THROUGH`
<a id="insn-00bfbf04"></a> `00bfbf04` | `e9 03 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbf08"></a> `00bfbf08` | `e8 eb 7d b2` | orr x8,xzr,#0x3ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00bfbf0c"></a> `00bfbf0c` | `15 00 15 cb` | sub x21,x0,x21 | `FALL_THROUGH`
<a id="insn-00bfbf10"></a> `00bfbf10` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00bfbf14"></a> `00bfbf14` | `82 09 00 54` | b.cs 0x00bfc044 | `CONDITIONAL_JUMP`
<a id="insn-00bfbf18"></a> `00bfbf18` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfbf1c"></a> `00bfbf1c` | `bf 12 00 f1` | cmp x21,#0x4 | `FALL_THROUGH`
<a id="insn-00bfbf20"></a> `00bfbf20` | `88 00 00 54` | b.hi 0x00bfbf30 | `CONDITIONAL_JUMP`
<a id="insn-00bfbf24"></a> `00bfbf24` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbf28"></a> `00bfbf28` | `88 46 00 38` | strb w8,[x20], #0x4 | `FALL_THROUGH`
<a id="insn-00bfbf2c"></a> `00bfbf2c` | `10 00 00 14` | b 0x00bfbf6c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbf30"></a> `00bfbf30` | `a8 f2 7f 92` | and x8,x21,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00bfbf34"></a> `00bfbf34` | `a9 02 40 b2` | orr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbf38"></a> `00bfbf38` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bfbf3c"></a> `00bfbf3c` | `3f 15 00 f1` | cmp x9,#0x5 | `FALL_THROUGH`
<a id="insn-00bfbf40"></a> `00bfbf40` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bfbf44"></a> `00bfbf44` | `09 00 f8 92` | mov x9,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bfbf48"></a> `00bfbf48` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfbf4c"></a> `00bfbf4c` | `02 08 00 54` | b.cs 0x00bfc04c | `CONDITIONAL_JUMP`
<a id="insn-00bfbf50"></a> `00bfbf50` | `16 05 00 91` | add x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbf54"></a> `00bfbf54` | `c0 f6 7e d3` | lsl x0,x22,#0x2 | `FALL_THROUGH`
<a id="insn-00bfbf58"></a> `00bfbf58` | `e2 82 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfbf5c"></a> `00bfbf5c` | `c8 02 40 b2` | orr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfbf60"></a> `00bfbf60` | `95 82 00 a9` | stp x21,x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bfbf64"></a> `00bfbf64` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfbf68"></a> `00bfbf68` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfbf6c"></a> `00bfbf6c` | `e8 17 00 91` | add x8,sp,#0x5 | `FALL_THROUGH`
<a id="insn-00bfbf70"></a> `00bfbf70` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-00bfbf74"></a> `00bfbf74` | `c0 00 00 54` | b.eq 0x00bfbf8c | `CONDITIONAL_JUMP`
<a id="insn-00bfbf78"></a> `00bfbf78` | `6a 02 08 cb` | sub x10,x19,x8 | `FALL_THROUGH`
<a id="insn-00bfbf7c"></a> `00bfbf7c` | `5f 81 00 f1` | cmp x10,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbf80"></a> `00bfbf80` | `a2 00 00 54` | b.cs 0x00bfbf94 | `CONDITIONAL_JUMP`
<a id="insn-00bfbf84"></a> `00bfbf84` | `e9 03 14 aa` | mov x9,x20 | `FALL_THROUGH`
<a id="insn-00bfbf88"></a> `00bfbf88` | `24 00 00 14` | b 0x00bfc018 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbf8c"></a> `00bfbf8c` | `e9 03 14 aa` | mov x9,x20 | `FALL_THROUGH`
<a id="insn-00bfbf90"></a> `00bfbf90` | `26 00 00 14` | b 0x00bfc028 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfbf94"></a> `00bfbf94` | `49 b6 ff 90` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bfbf98"></a> `00bfbf98` | `4c b6 ff 90` | adrp x12,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bfbf9c"></a> `00bfbf9c` | `4b e9 7b 92` | and x11,x10,#-0x20 | `FALL_THROUGH`
<a id="insn-00bfbfa0"></a> `00bfbfa0` | `20 61 c1 3d` | ldr q0,[x9, #0x580] | `FALL_THROUGH`
<a id="insn-00bfbfa4"></a> `00bfbfa4` | `81 a5 c3 3d` | ldr q1,[x12, #0xe90] | `FALL_THROUGH`
<a id="insn-00bfbfa8"></a> `00bfbfa8` | `49 b6 ff 90` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bfbfac"></a> `00bfbfac` | `2c b6 ff f0` | adrp x12,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bfbfb0"></a> `00bfbfb0` | `ed 17 00 91` | add x13,sp,#0x5 | `FALL_THROUGH`
<a id="insn-00bfbfb4"></a> `00bfbfb4` | `22 91 c2 3d` | ldr q2,[x9, #0xa40] | `FALL_THROUGH`
<a id="insn-00bfbfb8"></a> `00bfbfb8` | `89 0a 0b 8b` | add x9,x20,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bfbfbc"></a> `00bfbfbc` | `83 99 c3 3d` | ldr q3,[x12, #0xe60] | `FALL_THROUGH`
<a id="insn-00bfbfc0"></a> `00bfbfc0` | `a8 01 0b 8b` | add x8,x13,x11 | `FALL_THROUGH`
<a id="insn-00bfbfc4"></a> `00bfbfc4` | `8c 02 01 91` | add x12,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00bfbfc8"></a> `00bfbfc8` | `ad 41 00 91` | add x13,x13,#0x10 | `FALL_THROUGH`
<a id="insn-00bfbfcc"></a> `00bfbfcc` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00bfbfd0"></a> `00bfbfd0` | `a4 95 7f ad` | ldp q4,q5,[x13, #-0x10] | `FALL_THROUGH`
<a id="insn-00bfbfd4"></a> `00bfbfd4` | `ce 81 00 f1` | subs x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbfd8"></a> `00bfbfd8` | `ad 81 00 91` | add x13,x13,#0x20 | `FALL_THROUGH`
<a id="insn-00bfbfdc"></a> `00bfbfdc` | `86 00 03 4e` | tbl v6.16B,{v4.16B},v3.16B | `FALL_THROUGH`
<a id="insn-00bfbfe0"></a> `00bfbfe0` | `87 00 02 4e` | tbl v7.16B,{v4.16B},v2.16B | `FALL_THROUGH`
<a id="insn-00bfbfe4"></a> `00bfbfe4` | `90 00 01 4e` | tbl v16.16B,{v4.16B},v1.16B | `FALL_THROUGH`
<a id="insn-00bfbfe8"></a> `00bfbfe8` | `84 00 00 4e` | tbl v4.16B,{v4.16B},v0.16B | `FALL_THROUGH`
<a id="insn-00bfbfec"></a> `00bfbfec` | `b1 00 03 4e` | tbl v17.16B,{v5.16B},v3.16B | `FALL_THROUGH`
<a id="insn-00bfbff0"></a> `00bfbff0` | `87 19 3f ad` | stp q7,q6,[x12, #-0x20] | `FALL_THROUGH`
<a id="insn-00bfbff4"></a> `00bfbff4` | `a6 00 02 4e` | tbl v6.16B,{v5.16B},v2.16B | `FALL_THROUGH`
<a id="insn-00bfbff8"></a> `00bfbff8` | `a7 00 01 4e` | tbl v7.16B,{v5.16B},v1.16B | `FALL_THROUGH`
<a id="insn-00bfbffc"></a> `00bfbffc` | `a5 00 00 4e` | tbl v5.16B,{v5.16B},v0.16B | `FALL_THROUGH`
<a id="insn-00bfc000"></a> `00bfc000` | `84 41 3e ad` | stp q4,q16,[x12, #-0x40] | `FALL_THROUGH`
<a id="insn-00bfc004"></a> `00bfc004` | `86 45 01 ad` | stp q6,q17,[x12, #0x20] | `FALL_THROUGH`
<a id="insn-00bfc008"></a> `00bfc008` | `85 1d 84 ac` | stp q5,q7,[x12], #0x80 | `FALL_THROUGH`
<a id="insn-00bfc00c"></a> `00bfc00c` | `21 fe ff 54` | b.ne 0x00bfbfd0 | `CONDITIONAL_JUMP`
<a id="insn-00bfc010"></a> `00bfc010` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bfc014"></a> `00bfc014` | `a0 00 00 54` | b.eq 0x00bfc028 | `CONDITIONAL_JUMP`
<a id="insn-00bfc018"></a> `00bfc018` | `0a 15 40 38` | ldrb w10,[x8], #0x1 | `FALL_THROUGH`
<a id="insn-00bfc01c"></a> `00bfc01c` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-00bfc020"></a> `00bfc020` | `2a 45 00 b8` | str w10,[x9], #0x4 | `FALL_THROUGH`
<a id="insn-00bfc024"></a> `00bfc024` | `a1 ff ff 54` | b.ne 0x00bfc018 | `CONDITIONAL_JUMP`
<a id="insn-00bfc028"></a> `00bfc028` | `3f 01 00 b9` | str wzr,[x9] | `FALL_THROUGH`
<a id="insn-00bfc02c"></a> `00bfc02c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfc030"></a> `00bfc030` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfc034"></a> `00bfc034` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc038"></a> `00bfc038` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfc03c"></a> `00bfc03c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfc040"></a> `00bfc040` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfc044"></a> `00bfc044` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfc048"></a> `00bfc048` | `d4 76 eb 97` | bl 0x006d9b98 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc04c"></a> `00bfc04c` | `05 1d e1 97` | bl 0x00443460 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfbedc`](#insn-00bfbedc) 範囲 `[['00bfbedc', '00bfbf17']]`
  - `CONDITIONAL_JUMP` [`00bfbf14`](#insn-00bfbf14) → [`00bfc044`](#insn-00bfc044)
  - `FALL_THROUGH` [`00bfbf14`](#insn-00bfbf14) → [`00bfbf18`](#insn-00bfbf18)
- ブロック [`00bfbf18`](#insn-00bfbf18) 範囲 `[['00bfbf18', '00bfbf23']]`
  - `CONDITIONAL_JUMP` [`00bfbf20`](#insn-00bfbf20) → [`00bfbf30`](#insn-00bfbf30)
  - `FALL_THROUGH` [`00bfbf20`](#insn-00bfbf20) → [`00bfbf24`](#insn-00bfbf24)
- ブロック [`00bfbf24`](#insn-00bfbf24) 範囲 `[['00bfbf24', '00bfbf2f']]`
  - `UNCONDITIONAL_JUMP` [`00bfbf2c`](#insn-00bfbf2c) → [`00bfbf6c`](#insn-00bfbf6c)
- ブロック [`00bfbf30`](#insn-00bfbf30) 範囲 `[['00bfbf30', '00bfbf4f']]`
  - `CONDITIONAL_JUMP` [`00bfbf4c`](#insn-00bfbf4c) → [`00bfc04c`](#insn-00bfc04c)
  - `FALL_THROUGH` [`00bfbf4c`](#insn-00bfbf4c) → [`00bfbf50`](#insn-00bfbf50)
- ブロック [`00bfbf50`](#insn-00bfbf50) 範囲 `[['00bfbf50', '00bfbf6b']]`
  - `FALL_THROUGH` [`00bfbf68`](#insn-00bfbf68) → [`00bfbf6c`](#insn-00bfbf6c)
- ブロック [`00bfbf6c`](#insn-00bfbf6c) 範囲 `[['00bfbf6c', '00bfbf77']]`
  - `CONDITIONAL_JUMP` [`00bfbf74`](#insn-00bfbf74) → [`00bfbf8c`](#insn-00bfbf8c)
  - `FALL_THROUGH` [`00bfbf74`](#insn-00bfbf74) → [`00bfbf78`](#insn-00bfbf78)
- ブロック [`00bfbf78`](#insn-00bfbf78) 範囲 `[['00bfbf78', '00bfbf83']]`
  - `CONDITIONAL_JUMP` [`00bfbf80`](#insn-00bfbf80) → [`00bfbf94`](#insn-00bfbf94)
  - `FALL_THROUGH` [`00bfbf80`](#insn-00bfbf80) → [`00bfbf84`](#insn-00bfbf84)
- ブロック [`00bfbf84`](#insn-00bfbf84) 範囲 `[['00bfbf84', '00bfbf8b']]`
  - `UNCONDITIONAL_JUMP` [`00bfbf88`](#insn-00bfbf88) → [`00bfc018`](#insn-00bfc018)
- ブロック [`00bfbf8c`](#insn-00bfbf8c) 範囲 `[['00bfbf8c', '00bfbf93']]`
  - `UNCONDITIONAL_JUMP` [`00bfbf90`](#insn-00bfbf90) → [`00bfc028`](#insn-00bfc028)
- ブロック [`00bfbf94`](#insn-00bfbf94) 範囲 `[['00bfbf94', '00bfbfcf']]`
  - `FALL_THROUGH` [`00bfbfcc`](#insn-00bfbfcc) → [`00bfbfd0`](#insn-00bfbfd0)
- ブロック [`00bfbfd0`](#insn-00bfbfd0) 範囲 `[['00bfbfd0', '00bfc00f']]`
  - `CONDITIONAL_JUMP` [`00bfc00c`](#insn-00bfc00c) → [`00bfbfd0`](#insn-00bfbfd0)
  - `FALL_THROUGH` [`00bfc00c`](#insn-00bfc00c) → [`00bfc010`](#insn-00bfc010)
- ブロック [`00bfc010`](#insn-00bfc010) 範囲 `[['00bfc010', '00bfc017']]`
  - `CONDITIONAL_JUMP` [`00bfc014`](#insn-00bfc014) → [`00bfc028`](#insn-00bfc028)
  - `FALL_THROUGH` [`00bfc014`](#insn-00bfc014) → [`00bfc018`](#insn-00bfc018)
- ブロック [`00bfc018`](#insn-00bfc018) 範囲 `[['00bfc018', '00bfc027']]`
  - `CONDITIONAL_JUMP` [`00bfc024`](#insn-00bfc024) → [`00bfc018`](#insn-00bfc018)
  - `FALL_THROUGH` [`00bfc024`](#insn-00bfc024) → [`00bfc028`](#insn-00bfc028)
- ブロック [`00bfc028`](#insn-00bfc028) 範囲 `[['00bfc028', '00bfc043']]`
- ブロック [`00bfc044`](#insn-00bfc044) 範囲 `[['00bfc044', '00bfc04b']]`
  - `FALL_THROUGH` [`00bfc048`](#insn-00bfc048) → [`00bfc04c`](#insn-00bfc04c)
- ブロック [`00bfc04c`](#insn-00bfc04c) 範囲 `[['00bfc04c', '00bfc04f']]`

## 命令位置別の参照

- [`00bfbee4`](#insn-00bfbee4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbee8`](#insn-00bfbee8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbeec`](#insn-00bfbeec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf04`](#insn-00bfbf04) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf14`](#insn-00bfbf14) → [`00bfc044`](#insn-00bfc044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf20`](#insn-00bfbf20) → [`00bfbf30`](#insn-00bfbf30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf2c`](#insn-00bfbf2c) → [`00bfbf6c`](#insn-00bfbf6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf4c`](#insn-00bfbf4c) → [`00bfc04c`](#insn-00bfc04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf58`](#insn-00bfbf58) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf74`](#insn-00bfbf74) → [`00bfbf8c`](#insn-00bfbf8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf80`](#insn-00bfbf80) → [`00bfbf94`](#insn-00bfbf94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf88`](#insn-00bfbf88) → [`00bfc018`](#insn-00bfc018) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbf90`](#insn-00bfbf90) → [`00bfc028`](#insn-00bfc028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfa0`](#insn-00bfbfa0) → `002c3580`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfa4`](#insn-00bfbfa4) → `002c3e90`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfb4`](#insn-00bfbfb4) → `002c3a40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfbc`](#insn-00bfbfbc) → `002c2e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfbfd0`](#insn-00bfbfd0) → `Stack[-0x3b]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc00c`](#insn-00bfc00c) → [`00bfbfd0`](#insn-00bfbfd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc014`](#insn-00bfc014) → [`00bfc028`](#insn-00bfc028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc024`](#insn-00bfc024) → [`00bfc018`](#insn-00bfc018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc02c`](#insn-00bfc02c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc030`](#insn-00bfc030) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc034`](#insn-00bfc034) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc048`](#insn-00bfc048) → [`006d9b98`](../006d9/006d9b98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006d9b98` · 推定シンボル `None` · 推定型 `None`
- [`00bfc04c`](#insn-00bfc04c) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfbee4`](#insn-00bfbee4)

~~~json
{
  "source": "00bfbee4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbee8`](#insn-00bfbee8)

~~~json
{
  "source": "00bfbee8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbeec`](#insn-00bfbeec)

~~~json
{
  "source": "00bfbeec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf04`](#insn-00bfbf04)

~~~json
{
  "source": "00bfbf04",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbf14`](#insn-00bfbf14)

~~~json
{
  "source": "00bfbf14",
  "target": "00bfc044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf20`](#insn-00bfbf20)

~~~json
{
  "source": "00bfbf20",
  "target": "00bfbf30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf2c`](#insn-00bfbf2c)

~~~json
{
  "source": "00bfbf2c",
  "target": "00bfbf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf4c`](#insn-00bfbf4c)

~~~json
{
  "source": "00bfbf4c",
  "target": "00bfc04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf58`](#insn-00bfbf58)

~~~json
{
  "source": "00bfbf58",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfbf74`](#insn-00bfbf74)

~~~json
{
  "source": "00bfbf74",
  "target": "00bfbf8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf80`](#insn-00bfbf80)

~~~json
{
  "source": "00bfbf80",
  "target": "00bfbf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf88`](#insn-00bfbf88)

~~~json
{
  "source": "00bfbf88",
  "target": "00bfc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbf90`](#insn-00bfbf90)

~~~json
{
  "source": "00bfbf90",
  "target": "00bfc028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfa0`](#insn-00bfbfa0)

~~~json
{
  "source": "00bfbfa0",
  "target": "002c3580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfa4`](#insn-00bfbfa4)

~~~json
{
  "source": "00bfbfa4",
  "target": "002c3e90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfb4`](#insn-00bfbfb4)

~~~json
{
  "source": "00bfbfb4",
  "target": "002c3a40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfbc`](#insn-00bfbfbc)

~~~json
{
  "source": "00bfbfbc",
  "target": "002c2e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfbfd0`](#insn-00bfbfd0)

~~~json
{
  "source": "00bfbfd0",
  "target": "Stack[-0x3b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc00c`](#insn-00bfc00c)

~~~json
{
  "source": "00bfc00c",
  "target": "00bfbfd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc014`](#insn-00bfc014)

~~~json
{
  "source": "00bfc014",
  "target": "00bfc028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc024`](#insn-00bfc024)

~~~json
{
  "source": "00bfc024",
  "target": "00bfc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc02c`](#insn-00bfc02c)

~~~json
{
  "source": "00bfc02c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc030`](#insn-00bfc030)

~~~json
{
  "source": "00bfc030",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc034`](#insn-00bfc034)

~~~json
{
  "source": "00bfc034",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc048`](#insn-00bfc048)

~~~json
{
  "source": "00bfc048",
  "target": "006d9b98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc04c`](#insn-00bfc04c)

~~~json
{
  "source": "00bfc04c",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~

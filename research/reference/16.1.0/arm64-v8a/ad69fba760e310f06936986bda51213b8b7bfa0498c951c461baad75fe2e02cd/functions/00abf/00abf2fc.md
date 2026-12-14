# 00abf2fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-9003b121972dcb4b326f1490ea9e4171)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abf2fc",
  "name": "FUN_00abf2fc",
  "size": 676,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cc19f300b18a700d049080edb9c485ba9987c99f99067e8a99b5522af946a2c6",
  "source_text_sha256": "cc19f300b18a700d049080edb9c485ba9987c99f99067e8a99b5522af946a2c6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abf2fc",
        "00abf59f"
      ]
    ],
    "bytes_sha256": "689c44a2990a4e3dffaa3171b7366269db299e78fbab724bd4f48e75dbf20a41",
    "instruction_count": 169,
    "instruction_bytes": 676,
    "body_bytes": 676,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00600cc4](../00600/00600cc4.md)
- [00ab77c8](../00ab7/00ab77c8.md)
- [00abad64](../00aba/00abad64.md)

## 呼び出し先

- [0043e144](../0043e/0043e144.md)
- [00854db4](../00854/00854db4.md)
- [00abd7dc](../00abd/00abd7dc.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6170 bytes

~~~c

bool FUN_00abf2fc(int param_1,undefined4 param_2)

{
  long lVar1;
  long lVar2;
  byte *pbVar3;
  byte *pbVar4;
  byte *pbVar5;
  bool bVar6;
  byte *pbVar7;
  byte *pbVar8;
  long lVar9;
  int iVar10;
  int local_98 [2];
  void *local_90;
  void *local_88;
  long local_68;
  
                    /* try { // try from 00abf300 to 00bbf463 has its CatchHandler @ 00abf1b0 */
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  if (param_1 == 3) {
    bVar6 = false;
  }
  else {
    lVar9 = 0;
    do {
      lVar2 = FUN_00854db4();
      FUN_00abd7dc(local_98,"Internal error: Attempt to read password for unencrypted key" +
                            lVar2 + 3,param_1,param_2);
      lVar2 = (long)local_98[0];
      bVar6 = lVar2 <= lVar9;
      if (local_90 != (void *)0x0) {
        local_88 = local_90;
        _ZdlPv(local_90);
      }
      if (lVar2 <= lVar9) {
        bVar6 = true;
        break;
      }
      lVar2 = FUN_00854db4();
      FUN_00abd7dc(local_98,"Internal error: Attempt to read password for unencrypted key" +
                            lVar2 + 3,param_1,param_2);
      iVar10 = *(int *)((long)local_90 + lVar9 * 4);
      local_88 = local_90;
      _ZdlPv(local_90);
      if (iVar10 < 0x2e) {
        lVar2 = FUN_00854db4();
        FUN_00abd7dc(local_98,"Internal error: Attempt to read password for unencrypted key" +
                              lVar2 + 3,param_1,param_2);
        iVar10 = 0x2d - *(int *)((long)local_90 + lVar9 * 4);
      }
      else {
        lVar2 = FUN_00854db4();
        FUN_00abd7dc(local_98,"Internal error: Attempt to read password for unencrypted key" +
                              lVar2 + 3,param_1,param_2);
        iVar10 = *(int *)((long)local_90 + lVar9 * 4);
      }
      local_88 = local_90;
      _ZdlPv(local_90);
      lVar2 = FUN_00854db4();
      pbVar5 = *(byte **)(BYTE_ARRAY_003625f9 + lVar2 + 0x1f);
      if (*(byte **)(BYTE_ARRAY_003625f9 + lVar2 + 0x1f) == (byte *)0x0) {
        pbVar7 = BYTE_ARRAY_003625f9 + lVar2 + 0x1f;
        pbVar8 = BYTE_ARRAY_003625f9 + lVar2 + 0x1f;
      }
      else {
        do {
                    /* try { // try from 00abf464 to 00bbf473 has its CatchHandler @ 00ac0f08 */
          while (pbVar3 = pbVar5, pbVar7 = pbVar3, param_1 < *(int *)(pbVar3 + 0x20)) {
            pbVar5 = *(byte **)pbVar3;
            pbVar8 = pbVar3;
            if (*(byte **)pbVar3 == (byte *)0x0) goto LAB_00abf480;
          }
          if (param_1 <= *(int *)(pbVar3 + 0x20)) goto LAB_00abf4dc;
          pbVar5 = *(byte **)(pbVar3 + 8);
        } while (*(byte **)(pbVar3 + 8) != (byte *)0x0);
        pbVar8 = pbVar3 + 8;
      }
LAB_00abf480:
      pbVar3 = (byte *)_Znwm(0x40);
                    /* try { // try from 00abf490 to 00bbf49b has its CatchHandler @ 00ac0f04 */
      *(int *)(pbVar3 + 0x20) = param_1;
      pbVar3[0x38] = 0;
      pbVar3[0x39] = 0;
      pbVar3[0x3a] = 0;
      pbVar3[0x3b] = 0;
      pbVar3[0x3c] = 0;
      pbVar3[0x3d] = 0;
      pbVar3[0x3e] = 0;
      pbVar3[0x3f] = 0;
      pbVar5 = pbVar3 + 0x30;
                    /* try { // try from 00abf49c to 00bbf4af has its CatchHandler @ 00ac0ef0 */
      pbVar5[0] = 0;
      pbVar5[1] = 0;
      pbVar5[2] = 0;
      pbVar5[3] = 0;
      pbVar5[4] = 0;
      pbVar5[5] = 0;
      pbVar5[6] = 0;
      pbVar5[7] = 0;
      *(byte **)(pbVar3 + 0x28) = pbVar5;
      pbVar3[0] = 0;
      pbVar3[1] = 0;
      pbVar3[2] = 0;
      pbVar3[3] = 0;
      pbVar3[4] = 0;
      pbVar3[5] = 0;
      pbVar3[6] = 0;
      pbVar3[7] = 0;
      pbVar3[8] = 0;
      pbVar3[9] = 0;
      pbVar3[10] = 0;
      pbVar3[0xb] = 0;
      pbVar3[0xc] = 0;
      pbVar3[0xd] = 0;
      pbVar3[0xe] = 0;
      pbVar3[0xf] = 0;
      *(byte **)(pbVar3 + 0x10) = pbVar7;
      *(byte **)pbVar8 = pbVar3;
      pbVar5 = pbVar3;
      if (**(long **)(BYTE_ARRAY_003625f9 + lVar2 + 0x17) != 0) {
        *(long *)(BYTE_ARRAY_003625f9 + lVar2 + 0x17) =
             **(long **)(BYTE_ARRAY_003625f9 + lVar2 + 0x17);
        pbVar5 = *(byte **)pbVar8;
      }
      FUN_0043e144(*(undefined8 *)(BYTE_ARRAY_003625f9 + lVar2 + 0x1f),pbVar5);
      *(long *)((long)&fde_00362620 + lVar2) = *(long *)((long)&fde_00362620 + lVar2) + 1;
LAB_00abf4dc:
      pbVar8 = pbVar3 + 0x30;
      pbVar5 = *(byte **)pbVar8;
      pbVar7 = pbVar8;
      if (*(byte **)pbVar8 != (byte *)0x0) {
        do {
                    /* try { // try from 00abf504 to 00bbf51f has its CatchHandler @ 00ac0e44 */
          while (pbVar4 = pbVar5, pbVar8 = pbVar4, iVar10 < *(int *)(pbVar4 + 0x1c)) {
                    /* try { // try from 00abf4f4 to 00bbf503 has its CatchHandler @ 00ac0e90 */
            pbVar5 = *(byte **)pbVar4;
            pbVar7 = pbVar4;
            if (*(byte **)pbVar4 == (byte *)0x0) goto LAB_00abf520;
          }
          if (iVar10 <= *(int *)(pbVar4 + 0x1c)) goto LAB_00abf368;
          pbVar5 = *(byte **)(pbVar4 + 8);
        } while (*(byte **)(pbVar4 + 8) != (byte *)0x0);
        pbVar7 = pbVar4 + 8;
      }
LAB_00abf520:
                    /* try { // try from 00abf520 to 00bbf5eb has its CatchHandler @ 00abf1b0 */
      pbVar4 = (byte *)_Znwm(0x28);
      *(int *)(pbVar4 + 0x1c) = iVar10;
      pbVar4[0x20] = 0;
      pbVar4[0] = 0;
      pbVar4[1] = 0;
      pbVar4[2] = 0;
      pbVar4[3] = 0;
      pbVar4[4] = 0;
      pbVar4[5] = 0;
      pbVar4[6] = 0;
      pbVar4[7] = 0;
      pbVar4[8] = 0;
      pbVar4[9] = 0;
      pbVar4[10] = 0;
      pbVar4[0xb] = 0;
      pbVar4[0xc] = 0;
      pbVar4[0xd] = 0;
      pbVar4[0xe] = 0;
      pbVar4[0xf] = 0;
      *(byte **)(pbVar4 + 0x10) = pbVar8;
      *(byte **)pbVar7 = pbVar4;
      pbVar5 = pbVar4;
      if (**(long **)(pbVar3 + 0x28) != 0) {
        *(long *)(pbVar3 + 0x28) = **(long **)(pbVar3 + 0x28);
        pbVar5 = *(byte **)pbVar7;
      }
      FUN_0043e144(*(undefined8 *)(pbVar3 + 0x30),pbVar5);
      *(long *)(pbVar3 + 0x38) = *(long *)(pbVar3 + 0x38) + 1;
LAB_00abf368:
      lVar9 = lVar9 + 1;
    } while ((pbVar4[0x20] & 1) != 0);
  }
  if (*(long *)(lVar1 + 0x28) != local_68) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return bVar6;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abf2fc"></a> `00abf2fc` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00abf300"></a> `00abf300` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf304"></a> `00abf304` | `fc 6f 05 a9` | stp x28,x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf308"></a> `00abf308` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abf30c"></a> `00abf30c` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abf310"></a> `00abf310` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abf314"></a> `00abf314` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abf318"></a> `00abf318` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00abf31c"></a> `00abf31c` | `49 d0 3b d5` | mrs x9,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abf320"></a> `00abf320` | `28 15 40 f9` | ldr x8,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abf324"></a> `00abf324` | `1f 0c 00 71` | cmp w0,#0x3 | `FALL_THROUGH`
<a id="insn-00abf328"></a> `00abf328` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abf32c"></a> `00abf32c` | `61 00 00 54` | b.ne 0x00abf338 | `CONDITIONAL_JUMP`
<a id="insn-00abf330"></a> `00abf330` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00abf334"></a> `00abf334` | `8d 00 00 14` | b 0x00abf568 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf338"></a> `00abf338` | `1a 84 81 52` | mov w26,#0xc20 | `FALL_THROUGH`
<a id="insn-00abf33c"></a> `00abf33c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00abf340"></a> `00abf340` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00abf344"></a> `00abf344` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00abf348"></a> `00abf348` | `9a 05 a0 72` | movk w26,#0x2c, LSL #16 | `FALL_THROUGH`
<a id="insn-00abf34c"></a> `00abf34c` | `e9 03 00 f9` | str x9,[sp] | `FALL_THROUGH`
<a id="insn-00abf350"></a> `00abf350` | `09 00 00 14` | b 0x00abf374 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf354"></a> `00abf354` | `c0 1a 40 f9` | ldr x0,[x22, #0x30] | `FALL_THROUGH`
<a id="insn-00abf358"></a> `00abf358` | `7b fb e5 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-00abf35c"></a> `00abf35c` | `c8 1e 40 f9` | ldr x8,[x22, #0x38] | `FALL_THROUGH`
<a id="insn-00abf360"></a> `00abf360` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abf364"></a> `00abf364` | `c8 1e 00 f9` | str x8,[x22, #0x38] | `FALL_THROUGH`
<a id="insn-00abf368"></a> `00abf368` | `e8 82 40 39` | ldrb w8,[x23, #0x20] | `FALL_THROUGH`
<a id="insn-00abf36c"></a> `00abf36c` | `39 07 00 91` | add x25,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00abf370"></a> `00abf370` | `a8 0f 00 36` | tbz w8,#0x0,0x00abf564 | `CONDITIONAL_JUMP`
<a id="insn-00abf374"></a> `00abf374` | `90 56 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf378"></a> `00abf378` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abf37c"></a> `00abf37c` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abf380"></a> `00abf380` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abf384"></a> `00abf384` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abf388"></a> `00abf388` | `15 f9 ff 97` | bl 0x00abd7dc | `UNCONDITIONAL_CALL`
<a id="insn-00abf38c"></a> `00abf38c` | `f6 0b 80 b9` | ldrsw x22,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abf390"></a> `00abf390` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf394"></a> `00abf394` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abf398"></a> `00abf398` | `f5 b7 9f 1a` | cset w21,ge | `FALL_THROUGH`
<a id="insn-00abf39c"></a> `00abf39c` | `60 00 00 b4` | cbz x0,0x00abf3a8 | `CONDITIONAL_JUMP`
<a id="insn-00abf3a0"></a> `00abf3a0` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abf3a4"></a> `00abf3a4` | `d7 75 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf3a8"></a> `00abf3a8` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abf3ac"></a> `00abf3ac` | `aa 0d 00 54` | b.ge 0x00abf560 | `CONDITIONAL_JUMP`
<a id="insn-00abf3b0"></a> `00abf3b0` | `81 56 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf3b4"></a> `00abf3b4` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abf3b8"></a> `00abf3b8` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abf3bc"></a> `00abf3bc` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abf3c0"></a> `00abf3c0` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abf3c4"></a> `00abf3c4` | `06 f9 ff 97` | bl 0x00abd7dc | `UNCONDITIONAL_CALL`
<a id="insn-00abf3c8"></a> `00abf3c8` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf3cc"></a> `00abf3cc` | `16 78 79 b8` | ldr w22,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abf3d0"></a> `00abf3d0` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abf3d4"></a> `00abf3d4` | `cb 75 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf3d8"></a> `00abf3d8` | `df b6 00 71` | cmp w22,#0x2d | `FALL_THROUGH`
<a id="insn-00abf3dc"></a> `00abf3dc` | `ac 01 00 54` | b.gt 0x00abf410 | `CONDITIONAL_JUMP`
<a id="insn-00abf3e0"></a> `00abf3e0` | `75 56 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf3e4"></a> `00abf3e4` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abf3e8"></a> `00abf3e8` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abf3ec"></a> `00abf3ec` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abf3f0"></a> `00abf3f0` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abf3f4"></a> `00abf3f4` | `fa f8 ff 97` | bl 0x00abd7dc | `UNCONDITIONAL_CALL`
<a id="insn-00abf3f8"></a> `00abf3f8` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf3fc"></a> `00abf3fc` | `a9 05 80 52` | mov w9,#0x2d | `FALL_THROUGH`
<a id="insn-00abf400"></a> `00abf400` | `08 78 79 b8` | ldr w8,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abf404"></a> `00abf404` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abf408"></a> `00abf408` | `3c 01 08 4b` | sub w28,w9,w8 | `FALL_THROUGH`
<a id="insn-00abf40c"></a> `00abf40c` | `0a 00 00 14` | b 0x00abf434 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf410"></a> `00abf410` | `69 56 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf414"></a> `00abf414` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abf418"></a> `00abf418` | `00 00 1a 8b` | add x0,x0,x26 | `FALL_THROUGH`
<a id="insn-00abf41c"></a> `00abf41c` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00abf420"></a> `00abf420` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00abf424"></a> `00abf424` | `ee f8 ff 97` | bl 0x00abd7dc | `UNCONDITIONAL_CALL`
<a id="insn-00abf428"></a> `00abf428` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf42c"></a> `00abf42c` | `1c 78 79 b8` | ldr w28,[x0, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abf430"></a> `00abf430` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abf434"></a> `00abf434` | `b3 75 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf438"></a> `00abf438` | `5f 56 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abf43c"></a> `00abf43c` | `17 88 4d 91` | add x23,x0,#0x362, LSL #12 | `FALL_THROUGH`
<a id="insn-00abf440"></a> `00abf440` | `e8 0e 43 f9` | ldr x8,[x23, #0x618] | `FALL_THROUGH`
<a id="insn-00abf444"></a> `00abf444` | `e8 00 00 b5` | cbnz x8,0x00abf460 | `CONDITIONAL_JUMP`
<a id="insn-00abf448"></a> `00abf448` | `fb 62 18 91` | add x27,x23,#0x618 | `FALL_THROUGH`
<a id="insn-00abf44c"></a> `00abf44c` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-00abf450"></a> `00abf450` | `0c 00 00 14` | b 0x00abf480 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf454"></a> `00abf454` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00abf458"></a> `00abf458` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00abf45c"></a> `00abf45c` | `28 01 00 b4` | cbz x8,0x00abf480 | `CONDITIONAL_JUMP`
<a id="insn-00abf460"></a> `00abf460` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00abf464"></a> `00abf464` | `08 21 40 b9` | ldr w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00abf468"></a> `00abf468` | `1f 01 14 6b` | cmp w8,w20 | `FALL_THROUGH`
<a id="insn-00abf46c"></a> `00abf46c` | `4c ff ff 54` | b.gt 0x00abf454 | `CONDITIONAL_JUMP`
<a id="insn-00abf470"></a> `00abf470` | `6a 03 00 54` | b.ge 0x00abf4dc | `CONDITIONAL_JUMP`
<a id="insn-00abf474"></a> `00abf474` | `c8 06 40 f9` | ldr x8,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00abf478"></a> `00abf478` | `48 ff ff b5` | cbnz x8,0x00abf460 | `CONDITIONAL_JUMP`
<a id="insn-00abf47c"></a> `00abf47c` | `db 22 00 91` | add x27,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00abf480"></a> `00abf480` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-00abf484"></a> `00abf484` | `f8 03 16 aa` | mov x24,x22 | `FALL_THROUGH`
<a id="insn-00abf488"></a> `00abf488` | `96 75 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf48c"></a> `00abf48c` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00abf490"></a> `00abf490` | `14 20 00 b9` | str w20,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00abf494"></a> `00abf494` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00abf498"></a> `00abf498` | `1f 1c 00 f9` | str xzr,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00abf49c"></a> `00abf49c` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00abf4a0"></a> `00abf4a0` | `1f 0d 03 f8` | str xzr,[x8, #0x30]! | `FALL_THROUGH`
<a id="insn-00abf4a4"></a> `00abf4a4` | `08 14 00 f9` | str x8,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00abf4a8"></a> `00abf4a8` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00abf4ac"></a> `00abf4ac` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abf4b0"></a> `00abf4b0` | `60 03 00 f9` | str x0,[x27] | `FALL_THROUGH`
<a id="insn-00abf4b4"></a> `00abf4b4` | `e8 0a 43 f9` | ldr x8,[x23, #0x610] | `FALL_THROUGH`
<a id="insn-00abf4b8"></a> `00abf4b8` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00abf4bc"></a> `00abf4bc` | `68 00 00 b4` | cbz x8,0x00abf4c8 | `CONDITIONAL_JUMP`
<a id="insn-00abf4c0"></a> `00abf4c0` | `e8 0a 03 f9` | str x8,[x23, #0x610] | `FALL_THROUGH`
<a id="insn-00abf4c4"></a> `00abf4c4` | `61 03 40 f9` | ldr x1,[x27] | `FALL_THROUGH`
<a id="insn-00abf4c8"></a> `00abf4c8` | `e0 0e 43 f9` | ldr x0,[x23, #0x618] | `FALL_THROUGH`
<a id="insn-00abf4cc"></a> `00abf4cc` | `1e fb e5 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-00abf4d0"></a> `00abf4d0` | `e8 12 43 f9` | ldr x8,[x23, #0x620] | `FALL_THROUGH`
<a id="insn-00abf4d4"></a> `00abf4d4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abf4d8"></a> `00abf4d8` | `e8 12 03 f9` | str x8,[x23, #0x620] | `FALL_THROUGH`
<a id="insn-00abf4dc"></a> `00abf4dc` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00abf4e0"></a> `00abf4e0` | `68 0f 43 f8` | ldr x8,[x27, #0x30]! | `FALL_THROUGH`
<a id="insn-00abf4e4"></a> `00abf4e4` | `c8 00 00 b5` | cbnz x8,0x00abf4fc | `CONDITIONAL_JUMP`
<a id="insn-00abf4e8"></a> `00abf4e8` | `f7 03 1b aa` | mov x23,x27 | `FALL_THROUGH`
<a id="insn-00abf4ec"></a> `00abf4ec` | `0d 00 00 14` | b 0x00abf520 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf4f0"></a> `00abf4f0` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00abf4f4"></a> `00abf4f4` | `fb 03 17 aa` | mov x27,x23 | `FALL_THROUGH`
<a id="insn-00abf4f8"></a> `00abf4f8` | `48 01 00 b4` | cbz x8,0x00abf520 | `CONDITIONAL_JUMP`
<a id="insn-00abf4fc"></a> `00abf4fc` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00abf500"></a> `00abf500` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00abf504"></a> `00abf504` | `9f 03 08 6b` | cmp w28,w8 | `FALL_THROUGH`
<a id="insn-00abf508"></a> `00abf508` | `4b ff ff 54` | b.lt 0x00abf4f0 | `CONDITIONAL_JUMP`
<a id="insn-00abf50c"></a> `00abf50c` | `1f 01 1c 6b` | cmp w8,w28 | `FALL_THROUGH`
<a id="insn-00abf510"></a> `00abf510` | `ca f2 ff 54` | b.ge 0x00abf368 | `CONDITIONAL_JUMP`
<a id="insn-00abf514"></a> `00abf514` | `e8 06 40 f9` | ldr x8,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00abf518"></a> `00abf518` | `28 ff ff b5` | cbnz x8,0x00abf4fc | `CONDITIONAL_JUMP`
<a id="insn-00abf51c"></a> `00abf51c` | `fb 22 00 91` | add x27,x23,#0x8 | `FALL_THROUGH`
<a id="insn-00abf520"></a> `00abf520` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00abf524"></a> `00abf524` | `f8 03 17 aa` | mov x24,x23 | `FALL_THROUGH`
<a id="insn-00abf528"></a> `00abf528` | `6e 75 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abf52c"></a> `00abf52c` | `1c 1c 00 b9` | str w28,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00abf530"></a> `00abf530` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00abf534"></a> `00abf534` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00abf538"></a> `00abf538` | `1f 80 00 39` | strb wzr,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00abf53c"></a> `00abf53c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00abf540"></a> `00abf540` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00abf544"></a> `00abf544` | `60 03 00 f9` | str x0,[x27] | `FALL_THROUGH`
<a id="insn-00abf548"></a> `00abf548` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00abf54c"></a> `00abf54c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00abf550"></a> `00abf550` | `28 f0 ff b4` | cbz x8,0x00abf354 | `CONDITIONAL_JUMP`
<a id="insn-00abf554"></a> `00abf554` | `c8 16 00 f9` | str x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00abf558"></a> `00abf558` | `61 03 40 f9` | ldr x1,[x27] | `FALL_THROUGH`
<a id="insn-00abf55c"></a> `00abf55c` | `7e ff ff 17` | b 0x00abf354 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf560"></a> `00abf560` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00abf564"></a> `00abf564` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00abf568"></a> `00abf568` | `28 15 40 f9` | ldr x8,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00abf56c"></a> `00abf56c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abf570"></a> `00abf570` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf574"></a> `00abf574` | `41 01 00 54` | b.ne 0x00abf59c | `CONDITIONAL_JUMP`
<a id="insn-00abf578"></a> `00abf578` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00abf57c"></a> `00abf57c` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abf580"></a> `00abf580` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abf584"></a> `00abf584` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abf588"></a> `00abf588` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abf58c"></a> `00abf58c` | `fc 6f 45 a9` | ldp x28,x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf590"></a> `00abf590` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf594"></a> `00abf594` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00abf598"></a> `00abf598` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abf59c"></a> `00abf59c` | `65 75 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abf2fc`](#insn-00abf2fc) 範囲 `[['00abf2fc', '00abf2ff']]`
  - `FALL_THROUGH` [`00abf2fc`](#insn-00abf2fc) → [`00abf300`](#insn-00abf300)
- ブロック [`00abf300`](#insn-00abf300) 範囲 `[['00abf300', '00abf32f']]`
  - `CONDITIONAL_JUMP` [`00abf32c`](#insn-00abf32c) → [`00abf338`](#insn-00abf338)
  - `FALL_THROUGH` [`00abf32c`](#insn-00abf32c) → [`00abf330`](#insn-00abf330)
- ブロック [`00abf330`](#insn-00abf330) 範囲 `[['00abf330', '00abf337']]`
  - `UNCONDITIONAL_JUMP` [`00abf334`](#insn-00abf334) → [`00abf568`](#insn-00abf568)
- ブロック [`00abf338`](#insn-00abf338) 範囲 `[['00abf338', '00abf353']]`
  - `UNCONDITIONAL_JUMP` [`00abf350`](#insn-00abf350) → [`00abf374`](#insn-00abf374)
- ブロック [`00abf354`](#insn-00abf354) 範囲 `[['00abf354', '00abf367']]`
  - `FALL_THROUGH` [`00abf364`](#insn-00abf364) → [`00abf368`](#insn-00abf368)
- ブロック [`00abf368`](#insn-00abf368) 範囲 `[['00abf368', '00abf373']]`
  - `CONDITIONAL_JUMP` [`00abf370`](#insn-00abf370) → [`00abf564`](#insn-00abf564)
  - `FALL_THROUGH` [`00abf370`](#insn-00abf370) → [`00abf374`](#insn-00abf374)
- ブロック [`00abf374`](#insn-00abf374) 範囲 `[['00abf374', '00abf39f']]`
  - `CONDITIONAL_JUMP` [`00abf39c`](#insn-00abf39c) → [`00abf3a8`](#insn-00abf3a8)
  - `FALL_THROUGH` [`00abf39c`](#insn-00abf39c) → [`00abf3a0`](#insn-00abf3a0)
- ブロック [`00abf3a0`](#insn-00abf3a0) 範囲 `[['00abf3a0', '00abf3a7']]`
  - `FALL_THROUGH` [`00abf3a4`](#insn-00abf3a4) → [`00abf3a8`](#insn-00abf3a8)
- ブロック [`00abf3a8`](#insn-00abf3a8) 範囲 `[['00abf3a8', '00abf3af']]`
  - `CONDITIONAL_JUMP` [`00abf3ac`](#insn-00abf3ac) → [`00abf560`](#insn-00abf560)
  - `FALL_THROUGH` [`00abf3ac`](#insn-00abf3ac) → [`00abf3b0`](#insn-00abf3b0)
- ブロック [`00abf3b0`](#insn-00abf3b0) 範囲 `[['00abf3b0', '00abf3df']]`
  - `CONDITIONAL_JUMP` [`00abf3dc`](#insn-00abf3dc) → [`00abf410`](#insn-00abf410)
  - `FALL_THROUGH` [`00abf3dc`](#insn-00abf3dc) → [`00abf3e0`](#insn-00abf3e0)
- ブロック [`00abf3e0`](#insn-00abf3e0) 範囲 `[['00abf3e0', '00abf40f']]`
  - `UNCONDITIONAL_JUMP` [`00abf40c`](#insn-00abf40c) → [`00abf434`](#insn-00abf434)
- ブロック [`00abf410`](#insn-00abf410) 範囲 `[['00abf410', '00abf433']]`
  - `FALL_THROUGH` [`00abf430`](#insn-00abf430) → [`00abf434`](#insn-00abf434)
- ブロック [`00abf434`](#insn-00abf434) 範囲 `[['00abf434', '00abf447']]`
  - `CONDITIONAL_JUMP` [`00abf444`](#insn-00abf444) → [`00abf460`](#insn-00abf460)
  - `FALL_THROUGH` [`00abf444`](#insn-00abf444) → [`00abf448`](#insn-00abf448)
- ブロック [`00abf448`](#insn-00abf448) 範囲 `[['00abf448', '00abf453']]`
  - `UNCONDITIONAL_JUMP` [`00abf450`](#insn-00abf450) → [`00abf480`](#insn-00abf480)
- ブロック [`00abf454`](#insn-00abf454) 範囲 `[['00abf454', '00abf45f']]`
  - `CONDITIONAL_JUMP` [`00abf45c`](#insn-00abf45c) → [`00abf480`](#insn-00abf480)
  - `FALL_THROUGH` [`00abf45c`](#insn-00abf45c) → [`00abf460`](#insn-00abf460)
- ブロック [`00abf460`](#insn-00abf460) 範囲 `[['00abf460', '00abf463']]`
  - `FALL_THROUGH` [`00abf460`](#insn-00abf460) → [`00abf464`](#insn-00abf464)
- ブロック [`00abf464`](#insn-00abf464) 範囲 `[['00abf464', '00abf46f']]`
  - `CONDITIONAL_JUMP` [`00abf46c`](#insn-00abf46c) → [`00abf454`](#insn-00abf454)
  - `FALL_THROUGH` [`00abf46c`](#insn-00abf46c) → [`00abf470`](#insn-00abf470)
- ブロック [`00abf470`](#insn-00abf470) 範囲 `[['00abf470', '00abf473']]`
  - `CONDITIONAL_JUMP` [`00abf470`](#insn-00abf470) → [`00abf4dc`](#insn-00abf4dc)
  - `FALL_THROUGH` [`00abf470`](#insn-00abf470) → [`00abf474`](#insn-00abf474)
- ブロック [`00abf474`](#insn-00abf474) 範囲 `[['00abf474', '00abf47b']]`
  - `CONDITIONAL_JUMP` [`00abf478`](#insn-00abf478) → [`00abf460`](#insn-00abf460)
  - `FALL_THROUGH` [`00abf478`](#insn-00abf478) → [`00abf47c`](#insn-00abf47c)
- ブロック [`00abf47c`](#insn-00abf47c) 範囲 `[['00abf47c', '00abf47f']]`
  - `FALL_THROUGH` [`00abf47c`](#insn-00abf47c) → [`00abf480`](#insn-00abf480)
- ブロック [`00abf480`](#insn-00abf480) 範囲 `[['00abf480', '00abf48f']]`
  - `FALL_THROUGH` [`00abf48c`](#insn-00abf48c) → [`00abf490`](#insn-00abf490)
- ブロック [`00abf490`](#insn-00abf490) 範囲 `[['00abf490', '00abf49b']]`
  - `FALL_THROUGH` [`00abf498`](#insn-00abf498) → [`00abf49c`](#insn-00abf49c)
- ブロック [`00abf49c`](#insn-00abf49c) 範囲 `[['00abf49c', '00abf4bf']]`
  - `CONDITIONAL_JUMP` [`00abf4bc`](#insn-00abf4bc) → [`00abf4c8`](#insn-00abf4c8)
  - `FALL_THROUGH` [`00abf4bc`](#insn-00abf4bc) → [`00abf4c0`](#insn-00abf4c0)
- ブロック [`00abf4c0`](#insn-00abf4c0) 範囲 `[['00abf4c0', '00abf4c7']]`
  - `FALL_THROUGH` [`00abf4c4`](#insn-00abf4c4) → [`00abf4c8`](#insn-00abf4c8)
- ブロック [`00abf4c8`](#insn-00abf4c8) 範囲 `[['00abf4c8', '00abf4db']]`
  - `FALL_THROUGH` [`00abf4d8`](#insn-00abf4d8) → [`00abf4dc`](#insn-00abf4dc)
- ブロック [`00abf4dc`](#insn-00abf4dc) 範囲 `[['00abf4dc', '00abf4e7']]`
  - `CONDITIONAL_JUMP` [`00abf4e4`](#insn-00abf4e4) → [`00abf4fc`](#insn-00abf4fc)
  - `FALL_THROUGH` [`00abf4e4`](#insn-00abf4e4) → [`00abf4e8`](#insn-00abf4e8)
- ブロック [`00abf4e8`](#insn-00abf4e8) 範囲 `[['00abf4e8', '00abf4ef']]`
  - `UNCONDITIONAL_JUMP` [`00abf4ec`](#insn-00abf4ec) → [`00abf520`](#insn-00abf520)
- ブロック [`00abf4f0`](#insn-00abf4f0) 範囲 `[['00abf4f0', '00abf4f3']]`
  - `FALL_THROUGH` [`00abf4f0`](#insn-00abf4f0) → [`00abf4f4`](#insn-00abf4f4)
- ブロック [`00abf4f4`](#insn-00abf4f4) 範囲 `[['00abf4f4', '00abf4fb']]`
  - `CONDITIONAL_JUMP` [`00abf4f8`](#insn-00abf4f8) → [`00abf520`](#insn-00abf520)
  - `FALL_THROUGH` [`00abf4f8`](#insn-00abf4f8) → [`00abf4fc`](#insn-00abf4fc)
- ブロック [`00abf4fc`](#insn-00abf4fc) 範囲 `[['00abf4fc', '00abf503']]`
  - `FALL_THROUGH` [`00abf500`](#insn-00abf500) → [`00abf504`](#insn-00abf504)
- ブロック [`00abf504`](#insn-00abf504) 範囲 `[['00abf504', '00abf50b']]`
  - `CONDITIONAL_JUMP` [`00abf508`](#insn-00abf508) → [`00abf4f0`](#insn-00abf4f0)
  - `FALL_THROUGH` [`00abf508`](#insn-00abf508) → [`00abf50c`](#insn-00abf50c)
- ブロック [`00abf50c`](#insn-00abf50c) 範囲 `[['00abf50c', '00abf513']]`
  - `CONDITIONAL_JUMP` [`00abf510`](#insn-00abf510) → [`00abf368`](#insn-00abf368)
  - `FALL_THROUGH` [`00abf510`](#insn-00abf510) → [`00abf514`](#insn-00abf514)
- ブロック [`00abf514`](#insn-00abf514) 範囲 `[['00abf514', '00abf51b']]`
  - `CONDITIONAL_JUMP` [`00abf518`](#insn-00abf518) → [`00abf4fc`](#insn-00abf4fc)
  - `FALL_THROUGH` [`00abf518`](#insn-00abf518) → [`00abf51c`](#insn-00abf51c)
- ブロック [`00abf51c`](#insn-00abf51c) 範囲 `[['00abf51c', '00abf51f']]`
  - `FALL_THROUGH` [`00abf51c`](#insn-00abf51c) → [`00abf520`](#insn-00abf520)
- ブロック [`00abf520`](#insn-00abf520) 範囲 `[['00abf520', '00abf553']]`
  - `CONDITIONAL_JUMP` [`00abf550`](#insn-00abf550) → [`00abf354`](#insn-00abf354)
  - `FALL_THROUGH` [`00abf550`](#insn-00abf550) → [`00abf554`](#insn-00abf554)
- ブロック [`00abf554`](#insn-00abf554) 範囲 `[['00abf554', '00abf55f']]`
  - `UNCONDITIONAL_JUMP` [`00abf55c`](#insn-00abf55c) → [`00abf354`](#insn-00abf354)
- ブロック [`00abf560`](#insn-00abf560) 範囲 `[['00abf560', '00abf563']]`
  - `FALL_THROUGH` [`00abf560`](#insn-00abf560) → [`00abf564`](#insn-00abf564)
- ブロック [`00abf564`](#insn-00abf564) 範囲 `[['00abf564', '00abf567']]`
  - `FALL_THROUGH` [`00abf564`](#insn-00abf564) → [`00abf568`](#insn-00abf568)
- ブロック [`00abf568`](#insn-00abf568) 範囲 `[['00abf568', '00abf577']]`
  - `CONDITIONAL_JUMP` [`00abf574`](#insn-00abf574) → [`00abf59c`](#insn-00abf59c)
  - `FALL_THROUGH` [`00abf574`](#insn-00abf574) → [`00abf578`](#insn-00abf578)
- ブロック [`00abf578`](#insn-00abf578) 範囲 `[['00abf578', '00abf59b']]`
- ブロック [`00abf59c`](#insn-00abf59c) 範囲 `[['00abf59c', '00abf59f']]`

## 命令位置別の参照

- [`00abf300`](#insn-00abf300) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf304`](#insn-00abf304) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf308`](#insn-00abf308) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf30c`](#insn-00abf30c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf310`](#insn-00abf310) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf314`](#insn-00abf314) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf328`](#insn-00abf328) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf32c`](#insn-00abf32c) → [`00abf338`](#insn-00abf338) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf334`](#insn-00abf334) → [`00abf568`](#insn-00abf568) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf34c`](#insn-00abf34c) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf350`](#insn-00abf350) → [`00abf374`](#insn-00abf374) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf358`](#insn-00abf358) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`00abf370`](#insn-00abf370) → [`00abf564`](#insn-00abf564) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf374`](#insn-00abf374) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abf388`](#insn-00abf388) → [`00abd7dc`](../00abd/00abd7dc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abd7dc` · 推定シンボル `None` · 推定型 `None`
- [`00abf38c`](#insn-00abf38c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf390`](#insn-00abf390) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf39c`](#insn-00abf39c) → [`00abf3a8`](#insn-00abf3a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3a0`](#insn-00abf3a0) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3a4`](#insn-00abf3a4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf3ac`](#insn-00abf3ac) → [`00abf560`](#insn-00abf560) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3b0`](#insn-00abf3b0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abf3c4`](#insn-00abf3c4) → [`00abd7dc`](../00abd/00abd7dc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abd7dc` · 推定シンボル `None` · 推定型 `None`
- [`00abf3c8`](#insn-00abf3c8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3d0`](#insn-00abf3d0) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3d4`](#insn-00abf3d4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf3dc`](#insn-00abf3dc) → [`00abf410`](#insn-00abf410) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf3e0`](#insn-00abf3e0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abf3f4`](#insn-00abf3f4) → [`00abd7dc`](../00abd/00abd7dc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abd7dc` · 推定シンボル `None` · 推定型 `None`
- [`00abf3f8`](#insn-00abf3f8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf404`](#insn-00abf404) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf40c`](#insn-00abf40c) → [`00abf434`](#insn-00abf434) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf410`](#insn-00abf410) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abf424`](#insn-00abf424) → [`00abd7dc`](../00abd/00abd7dc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abd7dc` · 推定シンボル `None` · 推定型 `None`
- [`00abf428`](#insn-00abf428) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf430`](#insn-00abf430) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf434`](#insn-00abf434) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf438`](#insn-00abf438) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abf440`](#insn-00abf440) → `00362618`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf444`](#insn-00abf444) → [`00abf460`](#insn-00abf460) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf450`](#insn-00abf450) → [`00abf480`](#insn-00abf480) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf45c`](#insn-00abf45c) → [`00abf480`](#insn-00abf480) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf46c`](#insn-00abf46c) → [`00abf454`](#insn-00abf454) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf470`](#insn-00abf470) → [`00abf4dc`](#insn-00abf4dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf478`](#insn-00abf478) → [`00abf460`](#insn-00abf460) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf488`](#insn-00abf488) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abf4b0`](#insn-00abf4b0) → `00362618`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf4b4`](#insn-00abf4b4) → `00362610`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf4bc`](#insn-00abf4bc) → [`00abf4c8`](#insn-00abf4c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf4c0`](#insn-00abf4c0) → `00362610`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf4c4`](#insn-00abf4c4) → `00362618`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf4c8`](#insn-00abf4c8) → `00362618`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abf4cc`](#insn-00abf4cc) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`00abf4d0`](#insn-00abf4d0) → `00362620`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_00362620` · 推定型 `dword`
- [`00abf4d8`](#insn-00abf4d8) → `00362620`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_00362620` · 推定型 `dword`
- [`00abf4e4`](#insn-00abf4e4) → [`00abf4fc`](#insn-00abf4fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf4ec`](#insn-00abf4ec) → [`00abf520`](#insn-00abf520) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf4f8`](#insn-00abf4f8) → [`00abf520`](#insn-00abf520) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf508`](#insn-00abf508) → [`00abf4f0`](#insn-00abf4f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf510`](#insn-00abf510) → [`00abf368`](#insn-00abf368) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf518`](#insn-00abf518) → [`00abf4fc`](#insn-00abf4fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf528`](#insn-00abf528) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abf550`](#insn-00abf550) → [`00abf354`](#insn-00abf354) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf55c`](#insn-00abf55c) → [`00abf354`](#insn-00abf354) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf564`](#insn-00abf564) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf56c`](#insn-00abf56c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf574`](#insn-00abf574) → [`00abf59c`](#insn-00abf59c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf57c`](#insn-00abf57c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf580`](#insn-00abf580) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf584`](#insn-00abf584) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf588`](#insn-00abf588) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf58c`](#insn-00abf58c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf590`](#insn-00abf590) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf59c`](#insn-00abf59c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abf300`](#insn-00abf300)

~~~json
{
  "source": "00abf300",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf304`](#insn-00abf304)

~~~json
{
  "source": "00abf304",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf308`](#insn-00abf308)

~~~json
{
  "source": "00abf308",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf30c`](#insn-00abf30c)

~~~json
{
  "source": "00abf30c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf310`](#insn-00abf310)

~~~json
{
  "source": "00abf310",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf314`](#insn-00abf314)

~~~json
{
  "source": "00abf314",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf328`](#insn-00abf328)

~~~json
{
  "source": "00abf328",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf32c`](#insn-00abf32c)

~~~json
{
  "source": "00abf32c",
  "target": "00abf338",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf334`](#insn-00abf334)

~~~json
{
  "source": "00abf334",
  "target": "00abf568",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf34c`](#insn-00abf34c)

~~~json
{
  "source": "00abf34c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf350`](#insn-00abf350)

~~~json
{
  "source": "00abf350",
  "target": "00abf374",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf358`](#insn-00abf358)

~~~json
{
  "source": "00abf358",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf370`](#insn-00abf370)

~~~json
{
  "source": "00abf370",
  "target": "00abf564",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf374`](#insn-00abf374)

~~~json
{
  "source": "00abf374",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf388`](#insn-00abf388)

~~~json
{
  "source": "00abf388",
  "target": "00abd7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf38c`](#insn-00abf38c)

~~~json
{
  "source": "00abf38c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf390`](#insn-00abf390)

~~~json
{
  "source": "00abf390",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf39c`](#insn-00abf39c)

~~~json
{
  "source": "00abf39c",
  "target": "00abf3a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3a0`](#insn-00abf3a0)

~~~json
{
  "source": "00abf3a0",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3a4`](#insn-00abf3a4)

~~~json
{
  "source": "00abf3a4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3ac`](#insn-00abf3ac)

~~~json
{
  "source": "00abf3ac",
  "target": "00abf560",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3b0`](#insn-00abf3b0)

~~~json
{
  "source": "00abf3b0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3c4`](#insn-00abf3c4)

~~~json
{
  "source": "00abf3c4",
  "target": "00abd7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3c8`](#insn-00abf3c8)

~~~json
{
  "source": "00abf3c8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3d0`](#insn-00abf3d0)

~~~json
{
  "source": "00abf3d0",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3d4`](#insn-00abf3d4)

~~~json
{
  "source": "00abf3d4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3dc`](#insn-00abf3dc)

~~~json
{
  "source": "00abf3dc",
  "target": "00abf410",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf3e0`](#insn-00abf3e0)

~~~json
{
  "source": "00abf3e0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3f4`](#insn-00abf3f4)

~~~json
{
  "source": "00abf3f4",
  "target": "00abd7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf3f8`](#insn-00abf3f8)

~~~json
{
  "source": "00abf3f8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf404`](#insn-00abf404)

~~~json
{
  "source": "00abf404",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf40c`](#insn-00abf40c)

~~~json
{
  "source": "00abf40c",
  "target": "00abf434",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf410`](#insn-00abf410)

~~~json
{
  "source": "00abf410",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf424`](#insn-00abf424)

~~~json
{
  "source": "00abf424",
  "target": "00abd7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf428`](#insn-00abf428)

~~~json
{
  "source": "00abf428",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf430`](#insn-00abf430)

~~~json
{
  "source": "00abf430",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf434`](#insn-00abf434)

~~~json
{
  "source": "00abf434",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf438`](#insn-00abf438)

~~~json
{
  "source": "00abf438",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf440`](#insn-00abf440)

~~~json
{
  "source": "00abf440",
  "target": "00362618",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 31,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf444`](#insn-00abf444)

~~~json
{
  "source": "00abf444",
  "target": "00abf460",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf450`](#insn-00abf450)

~~~json
{
  "source": "00abf450",
  "target": "00abf480",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf45c`](#insn-00abf45c)

~~~json
{
  "source": "00abf45c",
  "target": "00abf480",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf46c`](#insn-00abf46c)

~~~json
{
  "source": "00abf46c",
  "target": "00abf454",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf470`](#insn-00abf470)

~~~json
{
  "source": "00abf470",
  "target": "00abf4dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf478`](#insn-00abf478)

~~~json
{
  "source": "00abf478",
  "target": "00abf460",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf488`](#insn-00abf488)

~~~json
{
  "source": "00abf488",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf4b0`](#insn-00abf4b0)

~~~json
{
  "source": "00abf4b0",
  "target": "00362618",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 31,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf4b4`](#insn-00abf4b4)

~~~json
{
  "source": "00abf4b4",
  "target": "00362610",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 23,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf4bc`](#insn-00abf4bc)

~~~json
{
  "source": "00abf4bc",
  "target": "00abf4c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf4c0`](#insn-00abf4c0)

~~~json
{
  "source": "00abf4c0",
  "target": "00362610",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 23,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf4c4`](#insn-00abf4c4)

~~~json
{
  "source": "00abf4c4",
  "target": "00362618",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 31,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf4c8`](#insn-00abf4c8)

~~~json
{
  "source": "00abf4c8",
  "target": "00362618",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003625f9",
  "offset": 31,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b440c1f20480e",
  "capture_start": "003625f9",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abf4cc`](#insn-00abf4cc)

~~~json
{
  "source": "00abf4cc",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf4d0`](#insn-00abf4d0)

~~~json
{
  "source": "00abf4d0",
  "target": "00362620",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00362620",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "34000000",
  "capture_start": "00362620",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abf4d8`](#insn-00abf4d8)

~~~json
{
  "source": "00abf4d8",
  "target": "00362620",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00362620",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "34000000",
  "capture_start": "00362620",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abf4e4`](#insn-00abf4e4)

~~~json
{
  "source": "00abf4e4",
  "target": "00abf4fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf4ec`](#insn-00abf4ec)

~~~json
{
  "source": "00abf4ec",
  "target": "00abf520",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf4f8`](#insn-00abf4f8)

~~~json
{
  "source": "00abf4f8",
  "target": "00abf520",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf508`](#insn-00abf508)

~~~json
{
  "source": "00abf508",
  "target": "00abf4f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf510`](#insn-00abf510)

~~~json
{
  "source": "00abf510",
  "target": "00abf368",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf518`](#insn-00abf518)

~~~json
{
  "source": "00abf518",
  "target": "00abf4fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf528`](#insn-00abf528)

~~~json
{
  "source": "00abf528",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf550`](#insn-00abf550)

~~~json
{
  "source": "00abf550",
  "target": "00abf354",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf55c`](#insn-00abf55c)

~~~json
{
  "source": "00abf55c",
  "target": "00abf354",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf564`](#insn-00abf564)

~~~json
{
  "source": "00abf564",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf56c`](#insn-00abf56c)

~~~json
{
  "source": "00abf56c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf574`](#insn-00abf574)

~~~json
{
  "source": "00abf574",
  "target": "00abf59c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf57c`](#insn-00abf57c)

~~~json
{
  "source": "00abf57c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf580`](#insn-00abf580)

~~~json
{
  "source": "00abf580",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf584`](#insn-00abf584)

~~~json
{
  "source": "00abf584",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf588`](#insn-00abf588)

~~~json
{
  "source": "00abf588",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf58c`](#insn-00abf58c)

~~~json
{
  "source": "00abf58c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf590`](#insn-00abf590)

~~~json
{
  "source": "00abf590",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf59c`](#insn-00abf59c)

~~~json
{
  "source": "00abf59c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

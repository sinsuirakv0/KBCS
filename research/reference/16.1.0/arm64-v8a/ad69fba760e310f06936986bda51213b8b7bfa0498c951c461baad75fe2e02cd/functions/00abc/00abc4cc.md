# 00abc4cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-32d716cdb9b3dd5e87dba759497a76d0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abc4cc",
  "name": "FUN_00abc4cc",
  "size": 540,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d7976a2efbdd643dbdbed8a7814cc4c3fa6187acfa10e0db55342beeda3847be",
  "source_text_sha256": "d7976a2efbdd643dbdbed8a7814cc4c3fa6187acfa10e0db55342beeda3847be",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abc4cc",
        "00abc6e7"
      ]
    ],
    "bytes_sha256": "94ab7a0987709f10cf663f86b6b1077c0871a1e4842c484d487d828e81c333af",
    "instruction_count": 135,
    "instruction_bytes": 540,
    "body_bytes": 540,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0046ef64](../0046e/0046ef64.md)
- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [00803adc](../00803/00803adc.md)
- [00803af4](../00803/00803af4.md)
- [00803da8](../00803/00803da8.md)
- [0080a888](../0080a/0080a888.md)
- [0085ebcc](../0085e/0085ebcc.md)
- [008bccc4](../008bc/008bccc4.md)
- [008bcddc](../008bc/008bcddc.md)
- [009e12a4](../009e1/009e12a4.md)
- [00abd7dc](../00abd/00abd7dc.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3081 bytes

~~~c

void FUN_00abc4cc(long param_1,undefined8 *param_2)

{
  int iVar1;
  long lVar2;
  int iVar3;
  undefined4 uVar4;
  undefined4 uVar5;
  int iVar6;
  ulong uVar7;
  long lVar8;
  undefined8 uVar9;
  undefined1 auStack_78 [8];
  void *local_70;
  void *local_68;
  long local_48;
  
  lVar2 = tpidr_el0;
  local_48 = *(long *)(lVar2 + 0x28);
  uVar9 = *param_2;
                    /* try { // try from 00abc4f4 to 00bbc50f has its CatchHandler @ 00abc520 */
  lVar8 = *(long *)(param_1 + 8);
  iVar3 = FUN_008bcddc(uVar9);
                    /* try { // try from 00abc510 to 00bbc533 has its CatchHandler @ 00abc4ac */
  if ((iVar3 != 0) && (iVar3 = FUN_008bcddc(uVar9), iVar3 != 2)) {
                    /* catch() { ... } // from try @ 00abc4f4 with catch @ 00abc520 */
    iVar3 = FUN_0046ef64(lVar8);
    iVar6 = *(int *)((long)&DWORD_0035e11c + lVar8);
    if (iVar3 < 0) {
      iVar3 = iVar3 + 1;
    }
    iVar1 = iVar6 + 3;
    if (-1 < iVar6) {
      iVar1 = iVar6;
    }
    uVar7 = FUN_009e12a4(lVar8,(iVar6 % 4) * 0x7f + (iVar3 >> 1) + -0xf6,(iVar1 >> 2) * 0x5a + 0x150
                         ,0x70,0x58);
    if ((uVar7 & 1) != 0) {
      BYTE_ARRAY_0035cf15[lVar8 + 0x14] = 1;
      uVar7 = FUN_0085ebcc(lVar8);
      if ((uVar7 & 1) != 0) {
        uVar4 = FUN_00803adc(*(undefined4 *)((long)&QWORD_0035de84 + lVar8));
        if (*(int *)(lVar8 + 0x8dc) == *(int *)((long)&DWORD_0035e11c + lVar8)) {
          iVar3 = *(int *)(lVar8 + 0x8e4);
          *(undefined4 *)(lVar8 + 0x8dc) = 0xffffffff;
          uVar5 = FUN_00803af4();
          uVar4 = FUN_00803da8(uVar4);
          iVar6 = FUN_0080a888(uVar5,uVar4,0,0);
          if (iVar6 < iVar3) {
            uVar9 = FUN_0047d294();
            if (*(long *)(lVar2 + 0x28) == local_48) {
              FUN_0047f374(uVar9,0xf,0);
              return;
            }
          }
          else {
            *(undefined1 *)(lVar8 + 0x921) = 1;
            *(undefined4 *)(BYTE_ARRAY_0035bb71 + lVar8 + 0xf) = *(undefined4 *)(lVar8 + 0x8e4);
            if (*(long *)(lVar2 + 0x28) == local_48) {
              FUN_008bccc4(uVar9);
              return;
            }
          }
          goto LAB_00abc6e4;
        }
        FUN_00abd7dc(auStack_78,
                     "Internal error: Attempt to read password for unencrypted key" + lVar8 + 3,
                     *(undefined4 *)((long)&QWORD_0035de84 + lVar8),
                     *(undefined4 *)((long)&DWORD_0035e118 + lVar8));
        local_68 = local_70;
        *(undefined4 *)(lVar8 + 0x8e4) =
             (&DAT_00ca91dc)
             [*(int *)((long)local_70 + (long)*(int *)((long)&DWORD_0035e11c + lVar8) * 4)];
        _ZdlPv(local_70);
        uVar4 = *(undefined4 *)((long)&DWORD_0035e11c + lVar8);
        *(undefined4 *)(lVar8 + 0x8e0) = 0;
        *(undefined4 *)(lVar8 + 0x8dc) = uVar4;
        uVar9 = FUN_0047d294();
        FUN_0047f374(uVar9,10,0);
      }
    }
  }
  if (*(long *)(lVar2 + 0x28) == local_48) {
    return;
  }
LAB_00abc6e4:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abc4cc"></a> `00abc4cc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00abc4d0"></a> `00abc4d0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abc4d4"></a> `00abc4d4` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abc4d8"></a> `00abc4d8` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abc4dc"></a> `00abc4dc` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abc4e0"></a> `00abc4e0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00abc4e4"></a> `00abc4e4` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abc4e8"></a> `00abc4e8` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00abc4ec"></a> `00abc4ec` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abc4f0"></a> `00abc4f0` | `34 00 40 f9` | ldr x20,[x1] | `FALL_THROUGH`
<a id="insn-00abc4f4"></a> `00abc4f4` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00abc4f8"></a> `00abc4f8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abc4fc"></a> `00abc4fc` | `38 02 f8 97` | bl 0x008bcddc | `UNCONDITIONAL_CALL`
<a id="insn-00abc500"></a> `00abc500` | `c0 0b 00 34` | cbz w0,0x00abc678 | `CONDITIONAL_JUMP`
<a id="insn-00abc504"></a> `00abc504` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abc508"></a> `00abc508` | `35 02 f8 97` | bl 0x008bcddc | `UNCONDITIONAL_CALL`
<a id="insn-00abc50c"></a> `00abc50c` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00abc510"></a> `00abc510` | `40 0b 00 54` | b.eq 0x00abc678 | `CONDITIONAL_JUMP`
<a id="insn-00abc514"></a> `00abc514` | `68 7a 4d 91` | add x8,x19,#0x35e, LSL #12 | `FALL_THROUGH`
<a id="insn-00abc518"></a> `00abc518` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abc51c"></a> `00abc51c` | `15 61 04 91` | add x21,x8,#0x118 | `FALL_THROUGH`
<a id="insn-00abc520"></a> `00abc520` | `91 ca e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00abc524"></a> `00abc524` | `a8 06 40 b9` | ldr w8,[x21, #0x4] | `FALL_THROUGH`
<a id="insn-00abc528"></a> `00abc528` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00abc52c"></a> `00abc52c` | `03 0e 80 52` | mov w3,#0x70 | `FALL_THROUGH`
<a id="insn-00abc530"></a> `00abc530` | `09 a4 80 1a` | cinc w9,w0,lt | `FALL_THROUGH`
<a id="insn-00abc534"></a> `00abc534` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abc538"></a> `00abc538` | `04 0b 80 52` | mov w4,#0x58 | `FALL_THROUGH`
<a id="insn-00abc53c"></a> `00abc53c` | `0a 0d 00 11` | add w10,w8,#0x3 | `FALL_THROUGH`
<a id="insn-00abc540"></a> `00abc540` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00abc544"></a> `00abc544` | `4a b1 88 1a` | csel w10,w10,w8,lt | `FALL_THROUGH`
<a id="insn-00abc548"></a> `00abc548` | `4b 75 1e 12` | and w11,w10,#0xfffffffc | `FALL_THROUGH`
<a id="insn-00abc54c"></a> `00abc54c` | `4a 7d 02 13` | asr w10,w10,#0x2 | `FALL_THROUGH`
<a id="insn-00abc550"></a> `00abc550` | `08 01 0b 4b` | sub w8,w8,w11 | `FALL_THROUGH`
<a id="insn-00abc554"></a> `00abc554` | `0b 61 19 53` | lsl w11,w8,#0x7 | `FALL_THROUGH`
<a id="insn-00abc558"></a> `00abc558` | `68 01 08 4b` | sub w8,w11,w8 | `FALL_THROUGH`
<a id="insn-00abc55c"></a> `00abc55c` | `4b 0b 80 52` | mov w11,#0x5a | `FALL_THROUGH`
<a id="insn-00abc560"></a> `00abc560` | `08 05 89 0b` | add w8,w8,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00abc564"></a> `00abc564` | `09 2a 80 52` | mov w9,#0x150 | `FALL_THROUGH`
<a id="insn-00abc568"></a> `00abc568` | `42 25 0b 1b` | madd w2,w10,w11,w9 | `FALL_THROUGH`
<a id="insn-00abc56c"></a> `00abc56c` | `01 d9 03 51` | sub w1,w8,#0xf6 | `FALL_THROUGH`
<a id="insn-00abc570"></a> `00abc570` | `4d 93 fc 97` | bl 0x009e12a4 | `UNCONDITIONAL_CALL`
<a id="insn-00abc574"></a> `00abc574` | `20 08 00 36` | tbz w0,#0x0,0x00abc678 | `CONDITIONAL_JUMP`
<a id="insn-00abc578"></a> `00abc578` | `68 72 4d 91` | add x8,x19,#0x35c, LSL #12 | `FALL_THROUGH`
<a id="insn-00abc57c"></a> `00abc57c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abc580"></a> `00abc580` | `16 a5 3c 91` | add x22,x8,#0xf29 | `FALL_THROUGH`
<a id="insn-00abc584"></a> `00abc584` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abc588"></a> `00abc588` | `c8 02 00 39` | strb w8,[x22] | `FALL_THROUGH`
<a id="insn-00abc58c"></a> `00abc58c` | `90 89 f6 97` | bl 0x0085ebcc | `UNCONDITIONAL_CALL`
<a id="insn-00abc590"></a> `00abc590` | `40 07 00 36` | tbz w0,#0x0,0x00abc678 | `CONDITIONAL_JUMP`
<a id="insn-00abc594"></a> `00abc594` | `d6 6e 3d 91` | add x22,x22,#0xf5b | `FALL_THROUGH`
<a id="insn-00abc598"></a> `00abc598` | `c0 02 40 b9` | ldr w0,[x22] | `FALL_THROUGH`
<a id="insn-00abc59c"></a> `00abc59c` | `50 1d f5 97` | bl 0x00803adc | `UNCONDITIONAL_CALL`
<a id="insn-00abc5a0"></a> `00abc5a0` | `68 de 48 b9` | ldr w8,[x19, #0x8dc] | `FALL_THROUGH`
<a id="insn-00abc5a4"></a> `00abc5a4` | `a9 06 40 b9` | ldr w9,[x21, #0x4] | `FALL_THROUGH`
<a id="insn-00abc5a8"></a> `00abc5a8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00abc5ac"></a> `00abc5ac` | `a1 03 00 54` | b.ne 0x00abc620 | `CONDITIONAL_JUMP`
<a id="insn-00abc5b0"></a> `00abc5b0` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00abc5b4"></a> `00abc5b4` | `78 e6 48 b9` | ldr w24,[x19, #0x8e4] | `FALL_THROUGH`
<a id="insn-00abc5b8"></a> `00abc5b8` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00abc5bc"></a> `00abc5bc` | `68 de 08 b9` | str w8,[x19, #0x8dc] | `FALL_THROUGH`
<a id="insn-00abc5c0"></a> `00abc5c0` | `4d 1d f5 97` | bl 0x00803af4 | `UNCONDITIONAL_CALL`
<a id="insn-00abc5c4"></a> `00abc5c4` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00abc5c8"></a> `00abc5c8` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00abc5cc"></a> `00abc5cc` | `f7 1d f5 97` | bl 0x00803da8 | `UNCONDITIONAL_CALL`
<a id="insn-00abc5d0"></a> `00abc5d0` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00abc5d4"></a> `00abc5d4` | `e0 03 16 2a` | mov w0,w22 | `FALL_THROUGH`
<a id="insn-00abc5d8"></a> `00abc5d8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abc5dc"></a> `00abc5dc` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abc5e0"></a> `00abc5e0` | `aa 38 f5 97` | bl 0x0080a888 | `UNCONDITIONAL_CALL`
<a id="insn-00abc5e4"></a> `00abc5e4` | `1f 03 00 6b` | cmp w24,w0 | `FALL_THROUGH`
<a id="insn-00abc5e8"></a> `00abc5e8` | `cd 05 00 54` | b.le 0x00abc6a0 | `CONDITIONAL_JUMP`
<a id="insn-00abc5ec"></a> `00abc5ec` | `2a 03 e7 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00abc5f0"></a> `00abc5f0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00abc5f4"></a> `00abc5f4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abc5f8"></a> `00abc5f8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abc5fc"></a> `00abc5fc` | `41 07 00 54` | b.ne 0x00abc6e4 | `CONDITIONAL_JUMP`
<a id="insn-00abc600"></a> `00abc600` | `e1 01 80 52` | mov w1,#0xf | `FALL_THROUGH`
<a id="insn-00abc604"></a> `00abc604` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00abc608"></a> `00abc608` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abc60c"></a> `00abc60c` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abc610"></a> `00abc610` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abc614"></a> `00abc614` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abc618"></a> `00abc618` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00abc61c"></a> `00abc61c` | `56 0b e7 17` | b 0x0047f374 | `CALL_TERMINATOR`
<a id="insn-00abc620"></a> `00abc620` | `c1 02 40 b9` | ldr w1,[x22] | `FALL_THROUGH`
<a id="insn-00abc624"></a> `00abc624` | `a2 02 40 b9` | ldr w2,[x21] | `FALL_THROUGH`
<a id="insn-00abc628"></a> `00abc628` | `69 02 4b 91` | add x9,x19,#0x2c0, LSL #12 | `FALL_THROUGH`
<a id="insn-00abc62c"></a> `00abc62c` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abc630"></a> `00abc630` | `20 81 30 91` | add x0,x9,#0xc20 | `FALL_THROUGH`
<a id="insn-00abc634"></a> `00abc634` | `6a 04 00 94` | bl 0x00abd7dc | `UNCONDITIONAL_CALL`
<a id="insn-00abc638"></a> `00abc638` | `a8 06 80 b9` | ldrsw x8,[x21, #0x4] | `FALL_THROUGH`
<a id="insn-00abc63c"></a> `00abc63c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abc640"></a> `00abc640` | `69 0f 00 b0` | adrp x9,0xca9000 | `FALL_THROUGH`
<a id="insn-00abc644"></a> `00abc644` | `29 71 07 91` | add x9,x9,#0x1dc | `FALL_THROUGH`
<a id="insn-00abc648"></a> `00abc648` | `08 78 a8 b8` | ldrsw x8,[x0, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abc64c"></a> `00abc64c` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abc650"></a> `00abc650` | `28 79 68 b8` | ldr w8,[x9, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00abc654"></a> `00abc654` | `68 e6 08 b9` | str w8,[x19, #0x8e4] | `FALL_THROUGH`
<a id="insn-00abc658"></a> `00abc658` | `2a 81 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abc65c"></a> `00abc65c` | `a8 06 40 b9` | ldr w8,[x21, #0x4] | `FALL_THROUGH`
<a id="insn-00abc660"></a> `00abc660` | `7f e2 08 b9` | str wzr,[x19, #0x8e0] | `FALL_THROUGH`
<a id="insn-00abc664"></a> `00abc664` | `68 de 08 b9` | str w8,[x19, #0x8dc] | `FALL_THROUGH`
<a id="insn-00abc668"></a> `00abc668` | `0b 03 e7 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00abc66c"></a> `00abc66c` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00abc670"></a> `00abc670` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00abc674"></a> `00abc674` | `40 0b e7 97` | bl 0x0047f374 | `UNCONDITIONAL_CALL`
<a id="insn-00abc678"></a> `00abc678` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00abc67c"></a> `00abc67c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abc680"></a> `00abc680` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abc684"></a> `00abc684` | `01 03 00 54` | b.ne 0x00abc6e4 | `CONDITIONAL_JUMP`
<a id="insn-00abc688"></a> `00abc688` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abc68c"></a> `00abc68c` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abc690"></a> `00abc690` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abc694"></a> `00abc694` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abc698"></a> `00abc698` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00abc69c"></a> `00abc69c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abc6a0"></a> `00abc6a0` | `08 70 97 52` | mov w8,#0xbb80 | `FALL_THROUGH`
<a id="insn-00abc6a4"></a> `00abc6a4` | `69 e6 48 b9` | ldr w9,[x19, #0x8e4] | `FALL_THROUGH`
<a id="insn-00abc6a8"></a> `00abc6a8` | `2a 00 80 52` | mov w10,#0x1 | `FALL_THROUGH`
<a id="insn-00abc6ac"></a> `00abc6ac` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00abc6b0"></a> `00abc6b0` | `6a 86 24 39` | strb w10,[x19, #0x921] | `FALL_THROUGH`
<a id="insn-00abc6b4"></a> `00abc6b4` | `69 6a 28 b8` | str w9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abc6b8"></a> `00abc6b8` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00abc6bc"></a> `00abc6bc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abc6c0"></a> `00abc6c0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abc6c4"></a> `00abc6c4` | `01 01 00 54` | b.ne 0x00abc6e4 | `CONDITIONAL_JUMP`
<a id="insn-00abc6c8"></a> `00abc6c8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abc6cc"></a> `00abc6cc` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abc6d0"></a> `00abc6d0` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abc6d4"></a> `00abc6d4` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abc6d8"></a> `00abc6d8` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abc6dc"></a> `00abc6dc` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00abc6e0"></a> `00abc6e0` | `79 01 f8 17` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-00abc6e4"></a> `00abc6e4` | `13 81 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abc4cc`](#insn-00abc4cc) 範囲 `[['00abc4cc', '00abc4f3']]`
  - `FALL_THROUGH` [`00abc4f0`](#insn-00abc4f0) → [`00abc4f4`](#insn-00abc4f4)
- ブロック [`00abc4f4`](#insn-00abc4f4) 範囲 `[['00abc4f4', '00abc503']]`
  - `CONDITIONAL_JUMP` [`00abc500`](#insn-00abc500) → [`00abc678`](#insn-00abc678)
  - `FALL_THROUGH` [`00abc500`](#insn-00abc500) → [`00abc504`](#insn-00abc504)
- ブロック [`00abc504`](#insn-00abc504) 範囲 `[['00abc504', '00abc50f']]`
  - `FALL_THROUGH` [`00abc50c`](#insn-00abc50c) → [`00abc510`](#insn-00abc510)
- ブロック [`00abc510`](#insn-00abc510) 範囲 `[['00abc510', '00abc513']]`
  - `CONDITIONAL_JUMP` [`00abc510`](#insn-00abc510) → [`00abc678`](#insn-00abc678)
  - `FALL_THROUGH` [`00abc510`](#insn-00abc510) → [`00abc514`](#insn-00abc514)
- ブロック [`00abc514`](#insn-00abc514) 範囲 `[['00abc514', '00abc51f']]`
  - `FALL_THROUGH` [`00abc51c`](#insn-00abc51c) → [`00abc520`](#insn-00abc520)
- ブロック [`00abc520`](#insn-00abc520) 範囲 `[['00abc520', '00abc577']]`
  - `CONDITIONAL_JUMP` [`00abc574`](#insn-00abc574) → [`00abc678`](#insn-00abc678)
  - `FALL_THROUGH` [`00abc574`](#insn-00abc574) → [`00abc578`](#insn-00abc578)
- ブロック [`00abc578`](#insn-00abc578) 範囲 `[['00abc578', '00abc593']]`
  - `CONDITIONAL_JUMP` [`00abc590`](#insn-00abc590) → [`00abc678`](#insn-00abc678)
  - `FALL_THROUGH` [`00abc590`](#insn-00abc590) → [`00abc594`](#insn-00abc594)
- ブロック [`00abc594`](#insn-00abc594) 範囲 `[['00abc594', '00abc5af']]`
  - `CONDITIONAL_JUMP` [`00abc5ac`](#insn-00abc5ac) → [`00abc620`](#insn-00abc620)
  - `FALL_THROUGH` [`00abc5ac`](#insn-00abc5ac) → [`00abc5b0`](#insn-00abc5b0)
- ブロック [`00abc5b0`](#insn-00abc5b0) 範囲 `[['00abc5b0', '00abc5eb']]`
  - `CONDITIONAL_JUMP` [`00abc5e8`](#insn-00abc5e8) → [`00abc6a0`](#insn-00abc6a0)
  - `FALL_THROUGH` [`00abc5e8`](#insn-00abc5e8) → [`00abc5ec`](#insn-00abc5ec)
- ブロック [`00abc5ec`](#insn-00abc5ec) 範囲 `[['00abc5ec', '00abc5ff']]`
  - `CONDITIONAL_JUMP` [`00abc5fc`](#insn-00abc5fc) → [`00abc6e4`](#insn-00abc6e4)
  - `FALL_THROUGH` [`00abc5fc`](#insn-00abc5fc) → [`00abc600`](#insn-00abc600)
- ブロック [`00abc600`](#insn-00abc600) 範囲 `[['00abc600', '00abc61f']]`
- ブロック [`00abc620`](#insn-00abc620) 範囲 `[['00abc620', '00abc677']]`
  - `FALL_THROUGH` [`00abc674`](#insn-00abc674) → [`00abc678`](#insn-00abc678)
- ブロック [`00abc678`](#insn-00abc678) 範囲 `[['00abc678', '00abc687']]`
  - `CONDITIONAL_JUMP` [`00abc684`](#insn-00abc684) → [`00abc6e4`](#insn-00abc6e4)
  - `FALL_THROUGH` [`00abc684`](#insn-00abc684) → [`00abc688`](#insn-00abc688)
- ブロック [`00abc688`](#insn-00abc688) 範囲 `[['00abc688', '00abc69f']]`
- ブロック [`00abc6a0`](#insn-00abc6a0) 範囲 `[['00abc6a0', '00abc6c7']]`
  - `CONDITIONAL_JUMP` [`00abc6c4`](#insn-00abc6c4) → [`00abc6e4`](#insn-00abc6e4)
  - `FALL_THROUGH` [`00abc6c4`](#insn-00abc6c4) → [`00abc6c8`](#insn-00abc6c8)
- ブロック [`00abc6c8`](#insn-00abc6c8) 範囲 `[['00abc6c8', '00abc6e3']]`
- ブロック [`00abc6e4`](#insn-00abc6e4) 範囲 `[['00abc6e4', '00abc6e7']]`

## 命令位置別の参照

- [`00abc4d0`](#insn-00abc4d0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc4d4`](#insn-00abc4d4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc4d8`](#insn-00abc4d8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc4dc`](#insn-00abc4dc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc4ec`](#insn-00abc4ec) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc4fc`](#insn-00abc4fc) → [`008bcddc`](../008bc/008bcddc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bcddc` · 推定シンボル `None` · 推定型 `None`
- [`00abc500`](#insn-00abc500) → [`00abc678`](#insn-00abc678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc508`](#insn-00abc508) → [`008bcddc`](../008bc/008bcddc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bcddc` · 推定シンボル `None` · 推定型 `None`
- [`00abc510`](#insn-00abc510) → [`00abc678`](#insn-00abc678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc520`](#insn-00abc520) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00abc524`](#insn-00abc524) → `0035e11c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00abc570`](#insn-00abc570) → [`009e12a4`](../009e1/009e12a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e12a4` · 推定シンボル `None` · 推定型 `None`
- [`00abc574`](#insn-00abc574) → [`00abc678`](#insn-00abc678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc588`](#insn-00abc588) → `0035cf29`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00abc58c`](#insn-00abc58c) → [`0085ebcc`](../0085e/0085ebcc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0085ebcc` · 推定シンボル `None` · 推定型 `None`
- [`00abc590`](#insn-00abc590) → [`00abc678`](#insn-00abc678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc598`](#insn-00abc598) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00abc59c`](#insn-00abc59c) → [`00803adc`](../00803/00803adc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803adc` · 推定シンボル `None` · 推定型 `None`
- [`00abc5a4`](#insn-00abc5a4) → `0035e11c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00abc5ac`](#insn-00abc5ac) → [`00abc620`](#insn-00abc620) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc5c0`](#insn-00abc5c0) → [`00803af4`](../00803/00803af4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803af4` · 推定シンボル `None` · 推定型 `None`
- [`00abc5cc`](#insn-00abc5cc) → [`00803da8`](../00803/00803da8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00803da8` · 推定シンボル `None` · 推定型 `None`
- [`00abc5e0`](#insn-00abc5e0) → [`0080a888`](../0080a/0080a888.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0080a888` · 推定シンボル `None` · 推定型 `None`
- [`00abc5e8`](#insn-00abc5e8) → [`00abc6a0`](#insn-00abc6a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc5ec`](#insn-00abc5ec) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00abc5f4`](#insn-00abc5f4) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc5fc`](#insn-00abc5fc) → [`00abc6e4`](#insn-00abc6e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc608`](#insn-00abc608) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc60c`](#insn-00abc60c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc610`](#insn-00abc610) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc614`](#insn-00abc614) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc61c`](#insn-00abc61c) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`00abc620`](#insn-00abc620) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00abc624`](#insn-00abc624) → `0035e118`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00abc634`](#insn-00abc634) → [`00abd7dc`](../00abd/00abd7dc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abd7dc` · 推定シンボル `None` · 推定型 `None`
- [`00abc638`](#insn-00abc638) → `0035e11c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00abc63c`](#insn-00abc63c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc64c`](#insn-00abc64c) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc650`](#insn-00abc650) → `00ca91dc`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00abc658`](#insn-00abc658) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abc65c`](#insn-00abc65c) → `0035e11c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00abc668`](#insn-00abc668) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00abc674`](#insn-00abc674) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`00abc67c`](#insn-00abc67c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc684`](#insn-00abc684) → [`00abc6e4`](#insn-00abc6e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc688`](#insn-00abc688) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc68c`](#insn-00abc68c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc690`](#insn-00abc690) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc694`](#insn-00abc694) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6b4`](#insn-00abc6b4) → `0035bb80`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00abc6bc`](#insn-00abc6bc) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6c4`](#insn-00abc6c4) → [`00abc6e4`](#insn-00abc6e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6cc`](#insn-00abc6cc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6d0`](#insn-00abc6d0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6d4`](#insn-00abc6d4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6d8`](#insn-00abc6d8) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abc6e0`](#insn-00abc6e0) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`
- [`00abc6e4`](#insn-00abc6e4) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abc4d0`](#insn-00abc4d0)

~~~json
{
  "source": "00abc4d0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc4d4`](#insn-00abc4d4)

~~~json
{
  "source": "00abc4d4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc4d8`](#insn-00abc4d8)

~~~json
{
  "source": "00abc4d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc4dc`](#insn-00abc4dc)

~~~json
{
  "source": "00abc4dc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc4ec`](#insn-00abc4ec)

~~~json
{
  "source": "00abc4ec",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc4fc`](#insn-00abc4fc)

~~~json
{
  "source": "00abc4fc",
  "target": "008bcddc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc500`](#insn-00abc500)

~~~json
{
  "source": "00abc500",
  "target": "00abc678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc508`](#insn-00abc508)

~~~json
{
  "source": "00abc508",
  "target": "008bcddc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc510`](#insn-00abc510)

~~~json
{
  "source": "00abc510",
  "target": "00abc678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc520`](#insn-00abc520)

~~~json
{
  "source": "00abc520",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc524`](#insn-00abc524)

~~~json
{
  "source": "00abc524",
  "target": "0035e11c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e11c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "f08e2100",
  "capture_start": "0035e11c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc570`](#insn-00abc570)

~~~json
{
  "source": "00abc570",
  "target": "009e12a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc574`](#insn-00abc574)

~~~json
{
  "source": "00abc574",
  "target": "00abc678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc588`](#insn-00abc588)

~~~json
{
  "source": "00abc588",
  "target": "0035cf29",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035cf15",
  "offset": 20,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e50500c1d309302940495089e0a9d0c0a02fc0c1f50500e00d3d4d5dedd44",
  "capture_start": "0035cf15",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abc58c`](#insn-00abc58c)

~~~json
{
  "source": "00abc58c",
  "target": "0085ebcc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc590`](#insn-00abc590)

~~~json
{
  "source": "00abc590",
  "target": "00abc678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc598`](#insn-00abc598)

~~~json
{
  "source": "00abc598",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc59c`](#insn-00abc59c)

~~~json
{
  "source": "00abc59c",
  "target": "00803adc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc5a4`](#insn-00abc5a4)

~~~json
{
  "source": "00abc5a4",
  "target": "0035e11c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e11c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "f08e2100",
  "capture_start": "0035e11c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc5ac`](#insn-00abc5ac)

~~~json
{
  "source": "00abc5ac",
  "target": "00abc620",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc5c0`](#insn-00abc5c0)

~~~json
{
  "source": "00abc5c0",
  "target": "00803af4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc5cc`](#insn-00abc5cc)

~~~json
{
  "source": "00abc5cc",
  "target": "00803da8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc5e0`](#insn-00abc5e0)

~~~json
{
  "source": "00abc5e0",
  "target": "0080a888",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc5e8`](#insn-00abc5e8)

~~~json
{
  "source": "00abc5e8",
  "target": "00abc6a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc5ec`](#insn-00abc5ec)

~~~json
{
  "source": "00abc5ec",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc5f4`](#insn-00abc5f4)

~~~json
{
  "source": "00abc5f4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc5fc`](#insn-00abc5fc)

~~~json
{
  "source": "00abc5fc",
  "target": "00abc6e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc608`](#insn-00abc608)

~~~json
{
  "source": "00abc608",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc60c`](#insn-00abc60c)

~~~json
{
  "source": "00abc60c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc610`](#insn-00abc610)

~~~json
{
  "source": "00abc610",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc614`](#insn-00abc614)

~~~json
{
  "source": "00abc614",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc61c`](#insn-00abc61c)

~~~json
{
  "source": "00abc61c",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc620`](#insn-00abc620)

~~~json
{
  "source": "00abc620",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc624`](#insn-00abc624)

~~~json
{
  "source": "00abc624",
  "target": "0035e118",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e118",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "98910100",
  "capture_start": "0035e118",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc634`](#insn-00abc634)

~~~json
{
  "source": "00abc634",
  "target": "00abd7dc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc638`](#insn-00abc638)

~~~json
{
  "source": "00abc638",
  "target": "0035e11c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e11c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "f08e2100",
  "capture_start": "0035e11c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc63c`](#insn-00abc63c)

~~~json
{
  "source": "00abc63c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc64c`](#insn-00abc64c)

~~~json
{
  "source": "00abc64c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc650`](#insn-00abc650)

~~~json
{
  "source": "00abc650",
  "target": "00ca91dc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca91dc",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abc658`](#insn-00abc658)

~~~json
{
  "source": "00abc658",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc65c`](#insn-00abc65c)

~~~json
{
  "source": "00abc65c",
  "target": "0035e11c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e11c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "f08e2100",
  "capture_start": "0035e11c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abc668`](#insn-00abc668)

~~~json
{
  "source": "00abc668",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc674`](#insn-00abc674)

~~~json
{
  "source": "00abc674",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc67c`](#insn-00abc67c)

~~~json
{
  "source": "00abc67c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc684`](#insn-00abc684)

~~~json
{
  "source": "00abc684",
  "target": "00abc6e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc688`](#insn-00abc688)

~~~json
{
  "source": "00abc688",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc68c`](#insn-00abc68c)

~~~json
{
  "source": "00abc68c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc690`](#insn-00abc690)

~~~json
{
  "source": "00abc690",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc694`](#insn-00abc694)

~~~json
{
  "source": "00abc694",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6b4`](#insn-00abc6b4)

~~~json
{
  "source": "00abc6b4",
  "target": "0035bb80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035bb71",
  "offset": 15,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b540c1f20480e",
  "capture_start": "0035bb71",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00abc6bc`](#insn-00abc6bc)

~~~json
{
  "source": "00abc6bc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6c4`](#insn-00abc6c4)

~~~json
{
  "source": "00abc6c4",
  "target": "00abc6e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6cc`](#insn-00abc6cc)

~~~json
{
  "source": "00abc6cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6d0`](#insn-00abc6d0)

~~~json
{
  "source": "00abc6d0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6d4`](#insn-00abc6d4)

~~~json
{
  "source": "00abc6d4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6d8`](#insn-00abc6d8)

~~~json
{
  "source": "00abc6d8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abc6e0`](#insn-00abc6e0)

~~~json
{
  "source": "00abc6e0",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abc6e4`](#insn-00abc6e4)

~~~json
{
  "source": "00abc6e4",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

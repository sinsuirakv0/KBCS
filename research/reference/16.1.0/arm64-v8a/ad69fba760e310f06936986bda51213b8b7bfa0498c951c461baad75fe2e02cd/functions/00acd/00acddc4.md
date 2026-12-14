# 00acddc4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00acaa64`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00acaa64.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-4de8ee1b0e427c6009e5796ec4bdbca4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acddc4",
  "name": "FUN_00acddc4",
  "size": 832,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eb87813f2fe45abde274d45a32098715ef661abc7730b72044e7f6bbed0e54c3",
  "source_text_sha256": "eb87813f2fe45abde274d45a32098715ef661abc7730b72044e7f6bbed0e54c3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acddc4",
        "00ace103"
      ]
    ],
    "bytes_sha256": "54ddc38fe044f3cde4528d58e3b615d51f91883bfbf2c6dfb7ee177d48f8bf1a",
    "instruction_count": 208,
    "instruction_bytes": 832,
    "body_bytes": 832,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [006484d4](../00648/006484d4.md)
- [00683240](../00683/00683240.md)
- [006e9e88](../006e9/006e9e88.md)
- [0074135c](../00741/0074135c.md)
- [008e1550](../008e1/008e1550.md)
- [008f9e20](../008f9/008f9e20.md)
- [0099b4e8](../0099b/0099b4e8.md)
- [009c326c](../009c3/009c326c.md)
- [00aced00](../00ace/00aced00.md)
- [00ae58c8](../00ae5/00ae58c8.md)

## 呼び出し先

- [0045c314](../0045c/0045c314.md)
- [00469e00](../00469/00469e00.md)
- [0046a100](../0046a/0046a100.md)
- [0046b528](../0046b/0046b528.md)
- [0046bbfc](../0046b/0046bbfc.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6956 bytes

~~~c

void FUN_00acddc4(long param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  undefined8 uVar2;
  long *plVar3;
  ulong uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  undefined8 uVar8;
  int iVar9;
  int iVar10;
  float fVar11;
  float fVar12;
  int local_74;
  undefined8 local_70;
  long local_68;
  
                    /* try { // try from 00acddcc to 00bcddf3 has its CatchHandler @ 00acdff0 */
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  uVar2 = FUN_00469e00();
  if (*(int *)(param_1 + 0x200) < 0x18) {
    if (0 < *(int *)(param_1 + 0x200)) {
                    /* try { // try from 00acde18 to 00bcde1f has its CatchHandler @ 00acdfd4 */
      iVar9 = 0;
      do {
        iVar10 = *(int *)(param_1 + 0x204);
                    /* try { // try from 00acdeb0 to 00bcdec3 has its CatchHandler @ 00acdfcc */
        if (iVar9 == **(int **)(param_1 + 0x1f8)) {
          uVar7 = 0xff;
LAB_00acde34:
          uVar6 = 0xff;
          uVar5 = 0xff;
          uVar8 = 0xff;
LAB_00acde38:
          FUN_0046a100(uVar2,uVar5,uVar6,uVar7,uVar8);
        }
        else {
          plVar3 = *(long **)(param_1 + 0x240);
          local_70 = CONCAT44(local_70._4_4_,iVar9);
          if (plVar3 == (long *)0x0) goto LAB_00ace0ec;
                    /* try { // try from 00acdec8 to 00bcdefb has its CatchHandler @ 00acdfdc */
          uVar4 = (**(code **)(*plVar3 + 0x30))(plVar3,&local_70);
          if ((uVar4 & 1) != 0) {
            uVar7 = 0;
            goto LAB_00acde34;
          }
          plVar3 = *(long **)(param_1 + 0x270);
          local_74 = iVar9;
          local_70 = uVar2;
          if (plVar3 == (long *)0x0) goto LAB_00ace0ec;
                    /* try { // try from 00acdefc to 00bcdf67 has its CatchHandler @ 00acd86c */
          uVar4 = (**(code **)(*plVar3 + 0x30))(plVar3,&local_70,&local_74);
          if ((uVar4 & 1) == 0) {
            uVar5 = 0;
            uVar6 = 0;
            uVar7 = 0;
            uVar8 = 200;
            goto LAB_00acde38;
          }
        }
                    /* try { // try from 00acde54 to 00bcde5b has its CatchHandler @ 00acdfc0 */
                    /* try { // try from 00acde60 to 00bcde6f has its CatchHandler @ 00acdfa0 */
                    /* try { // try from 00acde70 to 00bcde7f has its CatchHandler @ 00acdf9c */
        FUN_0046b528(uVar2,param_2,
                     (int)(*(float *)(param_1 + 0x208) + *(float *)(param_1 + 0x210) * -0.5 +
                          (float)((iVar10 + 0xc) * iVar9)),(int)*(float *)(param_1 + 0x20c),0);
        FUN_0046a100(uVar2,0xff,0xff,0xff,0xff);
        iVar9 = iVar9 + 1;
      } while (iVar9 < *(int *)(param_1 + 0x200));
    }
  }
  else {
    FUN_0046a100(uVar2,0,0,0,200);
                    /* try { // try from 00acdf68 to 00bcdf6f has its CatchHandler @ 00ace000 */
                    /* try { // try from 00acdf80 to 00bcdf87 has its CatchHandler @ 00acdfe8 */
                    /* catch() { ... } // from try @ 00acdbd0 with catch @ 00acdf88
                       try { // try from 00acdf88 to 00bce057 has its CatchHandler @ 00acd86c */
    FUN_0046bbfc(0x3f800000,uVar2,param_3,
                 (int)(*(float *)(param_1 + 0x208) + *(float *)(param_1 + 0x210) * -0.5 + -6.0),
                 (int)*(float *)(param_1 + 0x20c),(int)(*(float *)(param_1 + 0x210) + 12.0),0xc,0x1e
                 ,0x1f);
                    /* catch() { ... } // from try @ 00acdb94 with catch @ 00acdf90 */
                    /* catch() { ... } // from try @ 00acdb84 with catch @ 00acdf94 */
                    /* catch() { ... } // from try @ 00acde70 with catch @ 00acdf9c */
                    /* catch() { ... } // from try @ 00acda80 with catch @ 00acdfa0
                       catch() { ... } // from try @ 00acde60 with catch @ 00acdfa0 */
    fVar11 = *(float *)(param_1 + 0x210) / (float)*(int *)(param_1 + 0x200);
                    /* catch() { ... } // from try @ 00acdc04 with catch @ 00acdfa8 */
    if (fVar11 <= 0.0) {
      fVar11 = 0.0;
    }
                    /* catch() { ... } // from try @ 00acda3c with catch @ 00acdfb0 */
                    /* catch() { ... } // from try @ 00acda2c with catch @ 00acdfb4 */
    fVar12 = fVar11 + 12.0 + -12.0;
    iVar9 = (int)(fVar11 + 12.0);
                    /* catch() { ... } // from try @ 00acdb6c with catch @ 00acdfbc */
    if (0 < *(int *)(param_1 + 0x200)) {
                    /* catch() { ... } // from try @ 00acde54 with catch @ 00acdfc0 */
      iVar10 = 0;
                    /* catch() { ... } // from try @ 00acdcd8 with catch @ 00acdfc4 */
      do {
        plVar3 = *(long **)(param_1 + 0x270);
                    /* catch() { ... } // from try @ 00acdec8 with catch @ 00acdfdc */
                    /* catch() { ... } // from try @ 00acdc58 with catch @ 00acdfe0 */
                    /* catch() { ... } // from try @ 00acd9d0 with catch @ 00acdfe4 */
        local_74 = iVar10;
        local_70 = uVar2;
        if (plVar3 == (long *)0x0) goto LAB_00ace0ec;
                    /* catch() { ... } // from try @ 00acdda0 with catch @ 00acdfe8
                       catch() { ... } // from try @ 00acdf80 with catch @ 00acdfe8 */
                    /* catch() { ... } // from try @ 00acddcc with catch @ 00acdff0 */
        uVar4 = (**(code **)(*plVar3 + 0x30))(plVar3,&local_70,&local_74);
        if ((uVar4 & 1) != 0) {
                    /* catch() { ... } // from try @ 00acdcfc with catch @ 00ace000
                       catch() { ... } // from try @ 00acdf68 with catch @ 00ace000 */
                    /* catch() { ... } // from try @ 00acdd44 with catch @ 00ace008 */
          FUN_0046bbfc(0x3f800000,uVar2,param_3,
                       (int)(*(float *)(param_1 + 0x208) + *(float *)(param_1 + 0x210) * -0.5 + -6.0
                            + (float)iVar10 * fVar12),(int)*(float *)(param_1 + 0x20c),iVar9,0xc,
                       0x1e,0x1f);
        }
                    /* catch() { ... } // from try @ 00acdc1c with catch @ 00acdfc8 */
                    /* catch() { ... } // from try @ 00acdeb0 with catch @ 00acdfcc */
        iVar10 = iVar10 + 1;
                    /* catch() { ... } // from try @ 00acde18 with catch @ 00acdfd4 */
      } while (iVar10 < *(int *)(param_1 + 0x200));
    }
    FUN_0046a100(uVar2,0xff,0xff,0xff,0xff);
    FUN_0046bbfc(0x3f800000,uVar2,param_3,
                 (int)(*(float *)(param_1 + 0x208) + *(float *)(param_1 + 0x210) * -0.5 + -6.0 +
                      (float)**(int **)(param_1 + 0x1f8) * fVar12),(int)*(float *)(param_1 + 0x20c),
                 iVar9,0xc,0x1e,0x1f);
  }
  if (*(long *)(lVar1 + 0x28) == local_68) {
    return;
  }
LAB_00ace100:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
LAB_00ace0ec:
  if (*(long *)(lVar1 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
    FUN_0045c314();
  }
  goto LAB_00ace100;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acddc4"></a> `00acddc4` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00acddc8"></a> `00acddc8` | `ea 13 00 fd` | str d10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acddcc"></a> `00acddcc` | `e9 23 03 6d` | stp d9,d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acddd0"></a> `00acddd0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acddd4"></a> `00acddd4` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acddd8"></a> `00acddd8` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acdddc"></a> `00acdddc` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acdde0"></a> `00acdde0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00acdde4"></a> `00acdde4` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acdde8"></a> `00acdde8` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00acddec"></a> `00acddec` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00acddf0"></a> `00acddf0` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00acddf4"></a> `00acddf4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00acddf8"></a> `00acddf8` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00acddfc"></a> `00acddfc` | `01 70 e6 97` | bl 0x00469e00 | `UNCONDITIONAL_CALL`
<a id="insn-00acde00"></a> `00acde00` | `88 02 42 b9` | ldr w8,[x20, #0x200] | `FALL_THROUGH`
<a id="insn-00acde04"></a> `00acde04` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acde08"></a> `00acde08` | `1f 5d 00 71` | cmp w8,#0x17 | `FALL_THROUGH`
<a id="insn-00acde0c"></a> `00acde0c` | `ec 08 00 54` | b.gt 0x00acdf28 | `CONDITIONAL_JUMP`
<a id="insn-00acde10"></a> `00acde10` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acde14"></a> `00acde14` | `4b 15 00 54` | b.lt 0x00ace0bc | `CONDITIONAL_JUMP`
<a id="insn-00acde18"></a> `00acde18` | `08 10 3c 1e` | fmov s8,0xbf000000 | `FALL_THROUGH`
<a id="insn-00acde1c"></a> `00acde1c` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00acde20"></a> `00acde20` | `20 00 00 14` | b 0x00acdea0 | `UNCONDITIONAL_JUMP`
<a id="insn-00acde24"></a> `00acde24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acde28"></a> `00acde28` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acde2c"></a> `00acde2c` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acde30"></a> `00acde30` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acde34"></a> `00acde34` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acde38"></a> `00acde38` | `b2 70 e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00acde3c"></a> `00acde3c` | `80 12 42 bd` | ldr s0,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00acde40"></a> `00acde40` | `08 33 00 11` | add w8,w24,#0xc | `FALL_THROUGH`
<a id="insn-00acde44"></a> `00acde44` | `81 0a 42 bd` | ldr s1,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00acde48"></a> `00acde48` | `08 7d 15 1b` | mul w8,w8,w21 | `FALL_THROUGH`
<a id="insn-00acde4c"></a> `00acde4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acde50"></a> `00acde50` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acde54"></a> `00acde54` | `00 08 28 1e` | fmul s0,s0,s8 | `FALL_THROUGH`
<a id="insn-00acde58"></a> `00acde58` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00acde5c"></a> `00acde5c` | `20 28 20 1e` | fadd s0,s1,s0 | `FALL_THROUGH`
<a id="insn-00acde60"></a> `00acde60` | `01 01 22 1e` | scvtf s1,w8 | `FALL_THROUGH`
<a id="insn-00acde64"></a> `00acde64` | `00 28 21 1e` | fadd s0,s0,s1 | `FALL_THROUGH`
<a id="insn-00acde68"></a> `00acde68` | `81 0e 42 bd` | ldr s1,[x20, #0x20c] | `FALL_THROUGH`
<a id="insn-00acde6c"></a> `00acde6c` | `23 00 38 1e` | fcvtzs w3,s1 | `FALL_THROUGH`
<a id="insn-00acde70"></a> `00acde70` | `02 00 38 1e` | fcvtzs w2,s0 | `FALL_THROUGH`
<a id="insn-00acde74"></a> `00acde74` | `ad 75 e6 97` | bl 0x0046b528 | `UNCONDITIONAL_CALL`
<a id="insn-00acde78"></a> `00acde78` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acde7c"></a> `00acde7c` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acde80"></a> `00acde80` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acde84"></a> `00acde84` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acde88"></a> `00acde88` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acde8c"></a> `00acde8c` | `9d 70 e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00acde90"></a> `00acde90` | `88 02 42 b9` | ldr w8,[x20, #0x200] | `FALL_THROUGH`
<a id="insn-00acde94"></a> `00acde94` | `b5 06 00 11` | add w21,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00acde98"></a> `00acde98` | `bf 02 08 6b` | cmp w21,w8 | `FALL_THROUGH`
<a id="insn-00acde9c"></a> `00acde9c` | `0a 11 00 54` | b.ge 0x00ace0bc | `CONDITIONAL_JUMP`
<a id="insn-00acdea0"></a> `00acdea0` | `88 fe 40 f9` | ldr x8,[x20, #0x1f8] | `FALL_THROUGH`
<a id="insn-00acdea4"></a> `00acdea4` | `98 06 42 b9` | ldr w24,[x20, #0x204] | `FALL_THROUGH`
<a id="insn-00acdea8"></a> `00acdea8` | `08 01 40 b9` | ldr w8,[x8] | `FALL_THROUGH`
<a id="insn-00acdeac"></a> `00acdeac` | `bf 02 08 6b` | cmp w21,w8 | `FALL_THROUGH`
<a id="insn-00acdeb0"></a> `00acdeb0` | `a0 fb ff 54` | b.eq 0x00acde24 | `CONDITIONAL_JUMP`
<a id="insn-00acdeb4"></a> `00acdeb4` | `80 22 41 f9` | ldr x0,[x20, #0x240] | `FALL_THROUGH`
<a id="insn-00acdeb8"></a> `00acdeb8` | `f5 13 00 b9` | str w21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdebc"></a> `00acdebc` | `80 11 00 b4` | cbz x0,0x00ace0ec | `CONDITIONAL_JUMP`
<a id="insn-00acdec0"></a> `00acdec0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acdec4"></a> `00acdec4` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acdec8"></a> `00acdec8` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00acdecc"></a> `00acdecc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acded0"></a> `00acded0` | `c0 00 00 36` | tbz w0,#0x0,0x00acdee8 | `CONDITIONAL_JUMP`
<a id="insn-00acded4"></a> `00acded4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acded8"></a> `00acded8` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acdedc"></a> `00acdedc` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acdee0"></a> `00acdee0` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acdee4"></a> `00acdee4` | `d4 ff ff 17` | b 0x00acde34 | `UNCONDITIONAL_JUMP`
<a id="insn-00acdee8"></a> `00acdee8` | `80 3a 41 f9` | ldr x0,[x20, #0x270] | `FALL_THROUGH`
<a id="insn-00acdeec"></a> `00acdeec` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdef0"></a> `00acdef0` | `f5 0f 00 b9` | str w21,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-00acdef4"></a> `00acdef4` | `c0 0f 00 b4` | cbz x0,0x00ace0ec | `CONDITIONAL_JUMP`
<a id="insn-00acdef8"></a> `00acdef8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acdefc"></a> `00acdefc` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acdf00"></a> `00acdf00` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-00acdf04"></a> `00acdf04` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00acdf08"></a> `00acdf08` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acdf0c"></a> `00acdf0c` | `80 f9 07 37` | tbnz w0,#0x0,0x00acde3c | `CONDITIONAL_JUMP`
<a id="insn-00acdf10"></a> `00acdf10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acdf14"></a> `00acdf14` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdf18"></a> `00acdf18` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acdf1c"></a> `00acdf1c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acdf20"></a> `00acdf20` | `04 19 80 52` | mov w4,#0xc8 | `FALL_THROUGH`
<a id="insn-00acdf24"></a> `00acdf24` | `c5 ff ff 17` | b 0x00acde38 | `UNCONDITIONAL_JUMP`
<a id="insn-00acdf28"></a> `00acdf28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acdf2c"></a> `00acdf2c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdf30"></a> `00acdf30` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acdf34"></a> `00acdf34` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acdf38"></a> `00acdf38` | `04 19 80 52` | mov w4,#0xc8 | `FALL_THROUGH`
<a id="insn-00acdf3c"></a> `00acdf3c` | `71 70 e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00acdf40"></a> `00acdf40` | `08 10 3c 1e` | fmov s8,0xbf000000 | `FALL_THROUGH`
<a id="insn-00acdf44"></a> `00acdf44` | `80 12 42 bd` | ldr s0,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00acdf48"></a> `00acdf48` | `82 0a 42 bd` | ldr s2,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00acdf4c"></a> `00acdf4c` | `09 10 33 1e` | fmov s9,0xc0c00000 | `FALL_THROUGH`
<a id="insn-00acdf50"></a> `00acdf50` | `0a 10 25 1e` | fmov s10,0x41400000 | `FALL_THROUGH`
<a id="insn-00acdf54"></a> `00acdf54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acdf58"></a> `00acdf58` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00acdf5c"></a> `00acdf5c` | `85 01 80 52` | mov w5,#0xc | `FALL_THROUGH`
<a id="insn-00acdf60"></a> `00acdf60` | `c6 03 80 52` | mov w6,#0x1e | `FALL_THROUGH`
<a id="insn-00acdf64"></a> `00acdf64` | `01 08 28 1e` | fmul s1,s0,s8 | `FALL_THROUGH`
<a id="insn-00acdf68"></a> `00acdf68` | `e7 03 80 52` | mov w7,#0x1f | `FALL_THROUGH`
<a id="insn-00acdf6c"></a> `00acdf6c` | `00 28 2a 1e` | fadd s0,s0,s10 | `FALL_THROUGH`
<a id="insn-00acdf70"></a> `00acdf70` | `41 28 21 1e` | fadd s1,s2,s1 | `FALL_THROUGH`
<a id="insn-00acdf74"></a> `00acdf74` | `82 0e 42 bd` | ldr s2,[x20, #0x20c] | `FALL_THROUGH`
<a id="insn-00acdf78"></a> `00acdf78` | `04 00 38 1e` | fcvtzs w4,s0 | `FALL_THROUGH`
<a id="insn-00acdf7c"></a> `00acdf7c` | `00 10 2e 1e` | fmov s0,0x3f800000 | `FALL_THROUGH`
<a id="insn-00acdf80"></a> `00acdf80` | `43 00 38 1e` | fcvtzs w3,s2 | `FALL_THROUGH`
<a id="insn-00acdf84"></a> `00acdf84` | `21 28 29 1e` | fadd s1,s1,s9 | `FALL_THROUGH`
<a id="insn-00acdf88"></a> `00acdf88` | `22 00 38 1e` | fcvtzs w2,s1 | `FALL_THROUGH`
<a id="insn-00acdf8c"></a> `00acdf8c` | `1c 77 e6 97` | bl 0x0046bbfc | `UNCONDITIONAL_CALL`
<a id="insn-00acdf90"></a> `00acdf90` | `88 02 42 b9` | ldr w8,[x20, #0x200] | `FALL_THROUGH`
<a id="insn-00acdf94"></a> `00acdf94` | `81 12 42 bd` | ldr s1,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00acdf98"></a> `00acdf98` | `00 01 22 1e` | scvtf s0,w8 | `FALL_THROUGH`
<a id="insn-00acdf9c"></a> `00acdf9c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00acdfa0"></a> `00acdfa0` | `20 18 20 1e` | fdiv s0,s1,s0 | `FALL_THROUGH`
<a id="insn-00acdfa4"></a> `00acdfa4` | `01 e4 00 2f` | movi d1,#0x0 | `FALL_THROUGH`
<a id="insn-00acdfa8"></a> `00acdfa8` | `00 68 21 1e` | fmaxnm s0,s0,s1 | `FALL_THROUGH`
<a id="insn-00acdfac"></a> `00acdfac` | `01 10 35 1e` | fmov s1,0xc1400000 | `FALL_THROUGH`
<a id="insn-00acdfb0"></a> `00acdfb0` | `00 28 2a 1e` | fadd s0,s0,s10 | `FALL_THROUGH`
<a id="insn-00acdfb4"></a> `00acdfb4` | `0a 28 21 1e` | fadd s10,s0,s1 | `FALL_THROUGH`
<a id="insn-00acdfb8"></a> `00acdfb8` | `16 00 38 1e` | fcvtzs w22,s0 | `FALL_THROUGH`
<a id="insn-00acdfbc"></a> `00acdfbc` | `8d 04 00 54` | b.le 0x00ace04c | `CONDITIONAL_JUMP`
<a id="insn-00acdfc0"></a> `00acdfc0` | `f8 03 1f 2a` | mov w24,wzr | `FALL_THROUGH`
<a id="insn-00acdfc4"></a> `00acdfc4` | `05 00 00 14` | b 0x00acdfd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00acdfc8"></a> `00acdfc8` | `88 02 42 b9` | ldr w8,[x20, #0x200] | `FALL_THROUGH`
<a id="insn-00acdfcc"></a> `00acdfcc` | `18 07 00 11` | add w24,w24,#0x1 | `FALL_THROUGH`
<a id="insn-00acdfd0"></a> `00acdfd0` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-00acdfd4"></a> `00acdfd4` | `ca 03 00 54` | b.ge 0x00ace04c | `CONDITIONAL_JUMP`
<a id="insn-00acdfd8"></a> `00acdfd8` | `80 3a 41 f9` | ldr x0,[x20, #0x270] | `FALL_THROUGH`
<a id="insn-00acdfdc"></a> `00acdfdc` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdfe0"></a> `00acdfe0` | `f8 0f 00 b9` | str w24,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-00acdfe4"></a> `00acdfe4` | `40 08 00 b4` | cbz x0,0x00ace0ec | `CONDITIONAL_JUMP`
<a id="insn-00acdfe8"></a> `00acdfe8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acdfec"></a> `00acdfec` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acdff0"></a> `00acdff0` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-00acdff4"></a> `00acdff4` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00acdff8"></a> `00acdff8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acdffc"></a> `00acdffc` | `60 fe 07 36` | tbz w0,#0x0,0x00acdfc8 | `CONDITIONAL_JUMP`
<a id="insn-00ace000"></a> `00ace000` | `80 12 42 bd` | ldr s0,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00ace004"></a> `00ace004` | `81 0a 42 bd` | ldr s1,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00ace008"></a> `00ace008` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ace00c"></a> `00ace00c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ace010"></a> `00ace010` | `e4 03 16 2a` | mov w4,w22 | `FALL_THROUGH`
<a id="insn-00ace014"></a> `00ace014` | `85 01 80 52` | mov w5,#0xc | `FALL_THROUGH`
<a id="insn-00ace018"></a> `00ace018` | `00 08 28 1e` | fmul s0,s0,s8 | `FALL_THROUGH`
<a id="insn-00ace01c"></a> `00ace01c` | `c6 03 80 52` | mov w6,#0x1e | `FALL_THROUGH`
<a id="insn-00ace020"></a> `00ace020` | `e7 03 80 52` | mov w7,#0x1f | `FALL_THROUGH`
<a id="insn-00ace024"></a> `00ace024` | `20 28 20 1e` | fadd s0,s1,s0 | `FALL_THROUGH`
<a id="insn-00ace028"></a> `00ace028` | `01 03 22 1e` | scvtf s1,w24 | `FALL_THROUGH`
<a id="insn-00ace02c"></a> `00ace02c` | `00 28 29 1e` | fadd s0,s0,s9 | `FALL_THROUGH`
<a id="insn-00ace030"></a> `00ace030` | `40 01 01 1f` | fmadd s0,s10,s1,s0 | `FALL_THROUGH`
<a id="insn-00ace034"></a> `00ace034` | `81 0e 42 bd` | ldr s1,[x20, #0x20c] | `FALL_THROUGH`
<a id="insn-00ace038"></a> `00ace038` | `23 00 38 1e` | fcvtzs w3,s1 | `FALL_THROUGH`
<a id="insn-00ace03c"></a> `00ace03c` | `02 00 38 1e` | fcvtzs w2,s0 | `FALL_THROUGH`
<a id="insn-00ace040"></a> `00ace040` | `00 10 2e 1e` | fmov s0,0x3f800000 | `FALL_THROUGH`
<a id="insn-00ace044"></a> `00ace044` | `ee 76 e6 97` | bl 0x0046bbfc | `UNCONDITIONAL_CALL`
<a id="insn-00ace048"></a> `00ace048` | `e0 ff ff 17` | b 0x00acdfc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00ace04c"></a> `00ace04c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ace050"></a> `00ace050` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00ace054"></a> `00ace054` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00ace058"></a> `00ace058` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00ace05c"></a> `00ace05c` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00ace060"></a> `00ace060` | `28 70 e6 97` | bl 0x0046a100 | `UNCONDITIONAL_CALL`
<a id="insn-00ace064"></a> `00ace064` | `00 10 3c 1e` | fmov s0,0xbf000000 | `FALL_THROUGH`
<a id="insn-00ace068"></a> `00ace068` | `81 12 42 bd` | ldr s1,[x20, #0x210] | `FALL_THROUGH`
<a id="insn-00ace06c"></a> `00ace06c` | `88 fe 40 f9` | ldr x8,[x20, #0x1f8] | `FALL_THROUGH`
<a id="insn-00ace070"></a> `00ace070` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ace074"></a> `00ace074` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ace078"></a> `00ace078` | `e4 03 16 2a` | mov w4,w22 | `FALL_THROUGH`
<a id="insn-00ace07c"></a> `00ace07c` | `02 01 40 bd` | ldr s2,[x8] | `FALL_THROUGH`
<a id="insn-00ace080"></a> `00ace080` | `85 01 80 52` | mov w5,#0xc | `FALL_THROUGH`
<a id="insn-00ace084"></a> `00ace084` | `c6 03 80 52` | mov w6,#0x1e | `FALL_THROUGH`
<a id="insn-00ace088"></a> `00ace088` | `20 08 20 1e` | fmul s0,s1,s0 | `FALL_THROUGH`
<a id="insn-00ace08c"></a> `00ace08c` | `81 0a 42 bd` | ldr s1,[x20, #0x208] | `FALL_THROUGH`
<a id="insn-00ace090"></a> `00ace090` | `e7 03 80 52` | mov w7,#0x1f | `FALL_THROUGH`
<a id="insn-00ace094"></a> `00ace094` | `20 28 20 1e` | fadd s0,s1,s0 | `FALL_THROUGH`
<a id="insn-00ace098"></a> `00ace098` | `01 10 33 1e` | fmov s1,0xc0c00000 | `FALL_THROUGH`
<a id="insn-00ace09c"></a> `00ace09c` | `00 28 21 1e` | fadd s0,s0,s1 | `FALL_THROUGH`
<a id="insn-00ace0a0"></a> `00ace0a0` | `41 d8 21 5e` | scvtf s1,s2 | `FALL_THROUGH`
<a id="insn-00ace0a4"></a> `00ace0a4` | `40 01 01 1f` | fmadd s0,s10,s1,s0 | `FALL_THROUGH`
<a id="insn-00ace0a8"></a> `00ace0a8` | `81 0e 42 bd` | ldr s1,[x20, #0x20c] | `FALL_THROUGH`
<a id="insn-00ace0ac"></a> `00ace0ac` | `23 00 38 1e` | fcvtzs w3,s1 | `FALL_THROUGH`
<a id="insn-00ace0b0"></a> `00ace0b0` | `02 00 38 1e` | fcvtzs w2,s0 | `FALL_THROUGH`
<a id="insn-00ace0b4"></a> `00ace0b4` | `00 10 2e 1e` | fmov s0,0x3f800000 | `FALL_THROUGH`
<a id="insn-00ace0b8"></a> `00ace0b8` | `d1 76 e6 97` | bl 0x0046bbfc | `UNCONDITIONAL_CALL`
<a id="insn-00ace0bc"></a> `00ace0bc` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ace0c0"></a> `00ace0c0` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ace0c4"></a> `00ace0c4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ace0c8"></a> `00ace0c8` | `c1 01 00 54` | b.ne 0x00ace100 | `CONDITIONAL_JUMP`
<a id="insn-00ace0cc"></a> `00ace0cc` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ace0d0"></a> `00ace0d0` | `ea 13 40 fd` | ldr d10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ace0d4"></a> `00ace0d4` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ace0d8"></a> `00ace0d8` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ace0dc"></a> `00ace0dc` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ace0e0"></a> `00ace0e0` | `e9 23 43 6d` | ldp d9,d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ace0e4"></a> `00ace0e4` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00ace0e8"></a> `00ace0e8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ace0ec"></a> `00ace0ec` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00ace0f0"></a> `00ace0f0` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ace0f4"></a> `00ace0f4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ace0f8"></a> `00ace0f8` | `41 00 00 54` | b.ne 0x00ace100 | `CONDITIONAL_JUMP`
<a id="insn-00ace0fc"></a> `00ace0fc` | `86 38 e6 97` | bl 0x0045c314 | `CALL_TERMINATOR`
<a id="insn-00ace100"></a> `00ace100` | `8c 3a 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acddc4`](#insn-00acddc4) 範囲 `[['00acddc4', '00acddcb']]`
  - `FALL_THROUGH` [`00acddc8`](#insn-00acddc8) → [`00acddcc`](#insn-00acddcc)
- ブロック [`00acddcc`](#insn-00acddcc) 範囲 `[['00acddcc', '00acde0f']]`
  - `CONDITIONAL_JUMP` [`00acde0c`](#insn-00acde0c) → [`00acdf28`](#insn-00acdf28)
  - `FALL_THROUGH` [`00acde0c`](#insn-00acde0c) → [`00acde10`](#insn-00acde10)
- ブロック [`00acde10`](#insn-00acde10) 範囲 `[['00acde10', '00acde17']]`
  - `CONDITIONAL_JUMP` [`00acde14`](#insn-00acde14) → [`00ace0bc`](#insn-00ace0bc)
  - `FALL_THROUGH` [`00acde14`](#insn-00acde14) → [`00acde18`](#insn-00acde18)
- ブロック [`00acde18`](#insn-00acde18) 範囲 `[['00acde18', '00acde23']]`
  - `UNCONDITIONAL_JUMP` [`00acde20`](#insn-00acde20) → [`00acdea0`](#insn-00acdea0)
- ブロック [`00acde24`](#insn-00acde24) 範囲 `[['00acde24', '00acde33']]`
  - `FALL_THROUGH` [`00acde30`](#insn-00acde30) → [`00acde34`](#insn-00acde34)
- ブロック [`00acde34`](#insn-00acde34) 範囲 `[['00acde34', '00acde37']]`
  - `FALL_THROUGH` [`00acde34`](#insn-00acde34) → [`00acde38`](#insn-00acde38)
- ブロック [`00acde38`](#insn-00acde38) 範囲 `[['00acde38', '00acde3b']]`
  - `FALL_THROUGH` [`00acde38`](#insn-00acde38) → [`00acde3c`](#insn-00acde3c)
- ブロック [`00acde3c`](#insn-00acde3c) 範囲 `[['00acde3c', '00acde53']]`
  - `FALL_THROUGH` [`00acde50`](#insn-00acde50) → [`00acde54`](#insn-00acde54)
- ブロック [`00acde54`](#insn-00acde54) 範囲 `[['00acde54', '00acde5f']]`
  - `FALL_THROUGH` [`00acde5c`](#insn-00acde5c) → [`00acde60`](#insn-00acde60)
- ブロック [`00acde60`](#insn-00acde60) 範囲 `[['00acde60', '00acde6f']]`
  - `FALL_THROUGH` [`00acde6c`](#insn-00acde6c) → [`00acde70`](#insn-00acde70)
- ブロック [`00acde70`](#insn-00acde70) 範囲 `[['00acde70', '00acde9f']]`
  - `CONDITIONAL_JUMP` [`00acde9c`](#insn-00acde9c) → [`00ace0bc`](#insn-00ace0bc)
  - `FALL_THROUGH` [`00acde9c`](#insn-00acde9c) → [`00acdea0`](#insn-00acdea0)
- ブロック [`00acdea0`](#insn-00acdea0) 範囲 `[['00acdea0', '00acdeaf']]`
  - `FALL_THROUGH` [`00acdeac`](#insn-00acdeac) → [`00acdeb0`](#insn-00acdeb0)
- ブロック [`00acdeb0`](#insn-00acdeb0) 範囲 `[['00acdeb0', '00acdeb3']]`
  - `CONDITIONAL_JUMP` [`00acdeb0`](#insn-00acdeb0) → [`00acde24`](#insn-00acde24)
  - `FALL_THROUGH` [`00acdeb0`](#insn-00acdeb0) → [`00acdeb4`](#insn-00acdeb4)
- ブロック [`00acdeb4`](#insn-00acdeb4) 範囲 `[['00acdeb4', '00acdebf']]`
  - `CONDITIONAL_JUMP` [`00acdebc`](#insn-00acdebc) → [`00ace0ec`](#insn-00ace0ec)
  - `FALL_THROUGH` [`00acdebc`](#insn-00acdebc) → [`00acdec0`](#insn-00acdec0)
- ブロック [`00acdec0`](#insn-00acdec0) 範囲 `[['00acdec0', '00acdec7']]`
  - `FALL_THROUGH` [`00acdec4`](#insn-00acdec4) → [`00acdec8`](#insn-00acdec8)
- ブロック [`00acdec8`](#insn-00acdec8) 範囲 `[['00acdec8', '00acded3']]`
  - `CONDITIONAL_JUMP` [`00acded0`](#insn-00acded0) → [`00acdee8`](#insn-00acdee8)
  - `FALL_THROUGH` [`00acded0`](#insn-00acded0) → [`00acded4`](#insn-00acded4)
- ブロック [`00acded4`](#insn-00acded4) 範囲 `[['00acded4', '00acdee7']]`
  - `UNCONDITIONAL_JUMP` [`00acdee4`](#insn-00acdee4) → [`00acde34`](#insn-00acde34)
- ブロック [`00acdee8`](#insn-00acdee8) 範囲 `[['00acdee8', '00acdef7']]`
  - `CONDITIONAL_JUMP` [`00acdef4`](#insn-00acdef4) → [`00ace0ec`](#insn-00ace0ec)
  - `FALL_THROUGH` [`00acdef4`](#insn-00acdef4) → [`00acdef8`](#insn-00acdef8)
- ブロック [`00acdef8`](#insn-00acdef8) 範囲 `[['00acdef8', '00acdefb']]`
  - `FALL_THROUGH` [`00acdef8`](#insn-00acdef8) → [`00acdefc`](#insn-00acdefc)
- ブロック [`00acdefc`](#insn-00acdefc) 範囲 `[['00acdefc', '00acdf0f']]`
  - `CONDITIONAL_JUMP` [`00acdf0c`](#insn-00acdf0c) → [`00acde3c`](#insn-00acde3c)
  - `FALL_THROUGH` [`00acdf0c`](#insn-00acdf0c) → [`00acdf10`](#insn-00acdf10)
- ブロック [`00acdf10`](#insn-00acdf10) 範囲 `[['00acdf10', '00acdf27']]`
  - `UNCONDITIONAL_JUMP` [`00acdf24`](#insn-00acdf24) → [`00acde38`](#insn-00acde38)
- ブロック [`00acdf28`](#insn-00acdf28) 範囲 `[['00acdf28', '00acdf67']]`
  - `FALL_THROUGH` [`00acdf64`](#insn-00acdf64) → [`00acdf68`](#insn-00acdf68)
- ブロック [`00acdf68`](#insn-00acdf68) 範囲 `[['00acdf68', '00acdf7f']]`
  - `FALL_THROUGH` [`00acdf7c`](#insn-00acdf7c) → [`00acdf80`](#insn-00acdf80)
- ブロック [`00acdf80`](#insn-00acdf80) 範囲 `[['00acdf80', '00acdf87']]`
  - `FALL_THROUGH` [`00acdf84`](#insn-00acdf84) → [`00acdf88`](#insn-00acdf88)
- ブロック [`00acdf88`](#insn-00acdf88) 範囲 `[['00acdf88', '00acdf8f']]`
  - `FALL_THROUGH` [`00acdf8c`](#insn-00acdf8c) → [`00acdf90`](#insn-00acdf90)
- ブロック [`00acdf90`](#insn-00acdf90) 範囲 `[['00acdf90', '00acdf93']]`
  - `FALL_THROUGH` [`00acdf90`](#insn-00acdf90) → [`00acdf94`](#insn-00acdf94)
- ブロック [`00acdf94`](#insn-00acdf94) 範囲 `[['00acdf94', '00acdf9b']]`
  - `FALL_THROUGH` [`00acdf98`](#insn-00acdf98) → [`00acdf9c`](#insn-00acdf9c)
- ブロック [`00acdf9c`](#insn-00acdf9c) 範囲 `[['00acdf9c', '00acdf9f']]`
  - `FALL_THROUGH` [`00acdf9c`](#insn-00acdf9c) → [`00acdfa0`](#insn-00acdfa0)
- ブロック [`00acdfa0`](#insn-00acdfa0) 範囲 `[['00acdfa0', '00acdfa7']]`
  - `FALL_THROUGH` [`00acdfa4`](#insn-00acdfa4) → [`00acdfa8`](#insn-00acdfa8)
- ブロック [`00acdfa8`](#insn-00acdfa8) 範囲 `[['00acdfa8', '00acdfaf']]`
  - `FALL_THROUGH` [`00acdfac`](#insn-00acdfac) → [`00acdfb0`](#insn-00acdfb0)
- ブロック [`00acdfb0`](#insn-00acdfb0) 範囲 `[['00acdfb0', '00acdfb3']]`
  - `FALL_THROUGH` [`00acdfb0`](#insn-00acdfb0) → [`00acdfb4`](#insn-00acdfb4)
- ブロック [`00acdfb4`](#insn-00acdfb4) 範囲 `[['00acdfb4', '00acdfbb']]`
  - `FALL_THROUGH` [`00acdfb8`](#insn-00acdfb8) → [`00acdfbc`](#insn-00acdfbc)
- ブロック [`00acdfbc`](#insn-00acdfbc) 範囲 `[['00acdfbc', '00acdfbf']]`
  - `CONDITIONAL_JUMP` [`00acdfbc`](#insn-00acdfbc) → [`00ace04c`](#insn-00ace04c)
  - `FALL_THROUGH` [`00acdfbc`](#insn-00acdfbc) → [`00acdfc0`](#insn-00acdfc0)
- ブロック [`00acdfc0`](#insn-00acdfc0) 範囲 `[['00acdfc0', '00acdfc3']]`
  - `FALL_THROUGH` [`00acdfc0`](#insn-00acdfc0) → [`00acdfc4`](#insn-00acdfc4)
- ブロック [`00acdfc4`](#insn-00acdfc4) 範囲 `[['00acdfc4', '00acdfc7']]`
  - `UNCONDITIONAL_JUMP` [`00acdfc4`](#insn-00acdfc4) → [`00acdfd8`](#insn-00acdfd8)
- ブロック [`00acdfc8`](#insn-00acdfc8) 範囲 `[['00acdfc8', '00acdfcb']]`
  - `FALL_THROUGH` [`00acdfc8`](#insn-00acdfc8) → [`00acdfcc`](#insn-00acdfcc)
- ブロック [`00acdfcc`](#insn-00acdfcc) 範囲 `[['00acdfcc', '00acdfd3']]`
  - `FALL_THROUGH` [`00acdfd0`](#insn-00acdfd0) → [`00acdfd4`](#insn-00acdfd4)
- ブロック [`00acdfd4`](#insn-00acdfd4) 範囲 `[['00acdfd4', '00acdfd7']]`
  - `CONDITIONAL_JUMP` [`00acdfd4`](#insn-00acdfd4) → [`00ace04c`](#insn-00ace04c)
  - `FALL_THROUGH` [`00acdfd4`](#insn-00acdfd4) → [`00acdfd8`](#insn-00acdfd8)
- ブロック [`00acdfd8`](#insn-00acdfd8) 範囲 `[['00acdfd8', '00acdfdb']]`
  - `FALL_THROUGH` [`00acdfd8`](#insn-00acdfd8) → [`00acdfdc`](#insn-00acdfdc)
- ブロック [`00acdfdc`](#insn-00acdfdc) 範囲 `[['00acdfdc', '00acdfdf']]`
  - `FALL_THROUGH` [`00acdfdc`](#insn-00acdfdc) → [`00acdfe0`](#insn-00acdfe0)
- ブロック [`00acdfe0`](#insn-00acdfe0) 範囲 `[['00acdfe0', '00acdfe3']]`
  - `FALL_THROUGH` [`00acdfe0`](#insn-00acdfe0) → [`00acdfe4`](#insn-00acdfe4)
- ブロック [`00acdfe4`](#insn-00acdfe4) 範囲 `[['00acdfe4', '00acdfe7']]`
  - `CONDITIONAL_JUMP` [`00acdfe4`](#insn-00acdfe4) → [`00ace0ec`](#insn-00ace0ec)
  - `FALL_THROUGH` [`00acdfe4`](#insn-00acdfe4) → [`00acdfe8`](#insn-00acdfe8)
- ブロック [`00acdfe8`](#insn-00acdfe8) 範囲 `[['00acdfe8', '00acdfef']]`
  - `FALL_THROUGH` [`00acdfec`](#insn-00acdfec) → [`00acdff0`](#insn-00acdff0)
- ブロック [`00acdff0`](#insn-00acdff0) 範囲 `[['00acdff0', '00acdfff']]`
  - `CONDITIONAL_JUMP` [`00acdffc`](#insn-00acdffc) → [`00acdfc8`](#insn-00acdfc8)
  - `FALL_THROUGH` [`00acdffc`](#insn-00acdffc) → [`00ace000`](#insn-00ace000)
- ブロック [`00ace000`](#insn-00ace000) 範囲 `[['00ace000', '00ace007']]`
  - `FALL_THROUGH` [`00ace004`](#insn-00ace004) → [`00ace008`](#insn-00ace008)
- ブロック [`00ace008`](#insn-00ace008) 範囲 `[['00ace008', '00ace04b']]`
  - `UNCONDITIONAL_JUMP` [`00ace048`](#insn-00ace048) → [`00acdfc8`](#insn-00acdfc8)
- ブロック [`00ace04c`](#insn-00ace04c) 範囲 `[['00ace04c', '00ace0bb']]`
  - `FALL_THROUGH` [`00ace0b8`](#insn-00ace0b8) → [`00ace0bc`](#insn-00ace0bc)
- ブロック [`00ace0bc`](#insn-00ace0bc) 範囲 `[['00ace0bc', '00ace0cb']]`
  - `CONDITIONAL_JUMP` [`00ace0c8`](#insn-00ace0c8) → [`00ace100`](#insn-00ace100)
  - `FALL_THROUGH` [`00ace0c8`](#insn-00ace0c8) → [`00ace0cc`](#insn-00ace0cc)
- ブロック [`00ace0cc`](#insn-00ace0cc) 範囲 `[['00ace0cc', '00ace0eb']]`
- ブロック [`00ace0ec`](#insn-00ace0ec) 範囲 `[['00ace0ec', '00ace0fb']]`
  - `CONDITIONAL_JUMP` [`00ace0f8`](#insn-00ace0f8) → [`00ace100`](#insn-00ace100)
  - `FALL_THROUGH` [`00ace0f8`](#insn-00ace0f8) → [`00ace0fc`](#insn-00ace0fc)
- ブロック [`00ace0fc`](#insn-00ace0fc) 範囲 `[['00ace0fc', '00ace0ff']]`
- ブロック [`00ace100`](#insn-00ace100) 範囲 `[['00ace100', '00ace103']]`

## 命令位置別の参照

- [`00acddc8`](#insn-00acddc8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddcc`](#insn-00acddcc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddd0`](#insn-00acddd0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddd4`](#insn-00acddd4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddd8`](#insn-00acddd8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdddc`](#insn-00acdddc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddf8`](#insn-00acddf8) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddfc`](#insn-00acddfc) → [`00469e00`](../00469/00469e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469e00` · 推定シンボル `None` · 推定型 `None`
- [`00acde0c`](#insn-00acde0c) → [`00acdf28`](#insn-00acdf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acde14`](#insn-00acde14) → [`00ace0bc`](#insn-00ace0bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acde20`](#insn-00acde20) → [`00acdea0`](#insn-00acdea0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acde38`](#insn-00acde38) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00acde74`](#insn-00acde74) → [`0046b528`](../0046b/0046b528.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046b528` · 推定シンボル `None` · 推定型 `None`
- [`00acde8c`](#insn-00acde8c) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00acde9c`](#insn-00acde9c) → [`00ace0bc`](#insn-00ace0bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdeb0`](#insn-00acdeb0) → [`00acde24`](#insn-00acde24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdeb8`](#insn-00acdeb8) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdebc`](#insn-00acdebc) → [`00ace0ec`](#insn-00ace0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acded0`](#insn-00acded0) → [`00acdee8`](#insn-00acdee8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdee4`](#insn-00acdee4) → [`00acde34`](#insn-00acde34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdeec`](#insn-00acdeec) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdef0`](#insn-00acdef0) → `Stack[-0x74]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdef4`](#insn-00acdef4) → [`00ace0ec`](#insn-00ace0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdf0c`](#insn-00acdf0c) → [`00acde3c`](#insn-00acde3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdf24`](#insn-00acdf24) → [`00acde38`](#insn-00acde38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdf3c`](#insn-00acdf3c) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00acdf8c`](#insn-00acdf8c) → [`0046bbfc`](../0046b/0046bbfc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046bbfc` · 推定シンボル `None` · 推定型 `None`
- [`00acdfbc`](#insn-00acdfbc) → [`00ace04c`](#insn-00ace04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdfc4`](#insn-00acdfc4) → [`00acdfd8`](#insn-00acdfd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdfd4`](#insn-00acdfd4) → [`00ace04c`](#insn-00ace04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdfdc`](#insn-00acdfdc) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdfe0`](#insn-00acdfe0) → `Stack[-0x74]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdfe4`](#insn-00acdfe4) → [`00ace0ec`](#insn-00ace0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdffc`](#insn-00acdffc) → [`00acdfc8`](#insn-00acdfc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace044`](#insn-00ace044) → [`0046bbfc`](../0046b/0046bbfc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046bbfc` · 推定シンボル `None` · 推定型 `None`
- [`00ace048`](#insn-00ace048) → [`00acdfc8`](#insn-00acdfc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace060`](#insn-00ace060) → [`0046a100`](../0046a/0046a100.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a100` · 推定シンボル `None` · 推定型 `None`
- [`00ace0b8`](#insn-00ace0b8) → [`0046bbfc`](../0046b/0046bbfc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046bbfc` · 推定シンボル `None` · 推定型 `None`
- [`00ace0c0`](#insn-00ace0c0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0c8`](#insn-00ace0c8) → [`00ace100`](#insn-00ace100) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0cc`](#insn-00ace0cc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0d0`](#insn-00ace0d0) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0d4`](#insn-00ace0d4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0d8`](#insn-00ace0d8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0dc`](#insn-00ace0dc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0e0`](#insn-00ace0e0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0f0`](#insn-00ace0f0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0f8`](#insn-00ace0f8) → [`00ace100`](#insn-00ace100) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ace0fc`](#insn-00ace0fc) → [`0045c314`](../0045c/0045c314.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045c314` · 推定シンボル `None` · 推定型 `None`
- [`00ace100`](#insn-00ace100) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acddc8`](#insn-00acddc8)

~~~json
{
  "source": "00acddc8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddcc`](#insn-00acddcc)

~~~json
{
  "source": "00acddcc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddd0`](#insn-00acddd0)

~~~json
{
  "source": "00acddd0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddd4`](#insn-00acddd4)

~~~json
{
  "source": "00acddd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddd8`](#insn-00acddd8)

~~~json
{
  "source": "00acddd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdddc`](#insn-00acdddc)

~~~json
{
  "source": "00acdddc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddf8`](#insn-00acddf8)

~~~json
{
  "source": "00acddf8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddfc`](#insn-00acddfc)

~~~json
{
  "source": "00acddfc",
  "target": "00469e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acde0c`](#insn-00acde0c)

~~~json
{
  "source": "00acde0c",
  "target": "00acdf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acde14`](#insn-00acde14)

~~~json
{
  "source": "00acde14",
  "target": "00ace0bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acde20`](#insn-00acde20)

~~~json
{
  "source": "00acde20",
  "target": "00acdea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acde38`](#insn-00acde38)

~~~json
{
  "source": "00acde38",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acde74`](#insn-00acde74)

~~~json
{
  "source": "00acde74",
  "target": "0046b528",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acde8c`](#insn-00acde8c)

~~~json
{
  "source": "00acde8c",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acde9c`](#insn-00acde9c)

~~~json
{
  "source": "00acde9c",
  "target": "00ace0bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdeb0`](#insn-00acdeb0)

~~~json
{
  "source": "00acdeb0",
  "target": "00acde24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdeb8`](#insn-00acdeb8)

~~~json
{
  "source": "00acdeb8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdebc`](#insn-00acdebc)

~~~json
{
  "source": "00acdebc",
  "target": "00ace0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acded0`](#insn-00acded0)

~~~json
{
  "source": "00acded0",
  "target": "00acdee8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdee4`](#insn-00acdee4)

~~~json
{
  "source": "00acdee4",
  "target": "00acde34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdeec`](#insn-00acdeec)

~~~json
{
  "source": "00acdeec",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdef0`](#insn-00acdef0)

~~~json
{
  "source": "00acdef0",
  "target": "Stack[-0x74]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdef4`](#insn-00acdef4)

~~~json
{
  "source": "00acdef4",
  "target": "00ace0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdf0c`](#insn-00acdf0c)

~~~json
{
  "source": "00acdf0c",
  "target": "00acde3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdf24`](#insn-00acdf24)

~~~json
{
  "source": "00acdf24",
  "target": "00acde38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdf3c`](#insn-00acdf3c)

~~~json
{
  "source": "00acdf3c",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdf8c`](#insn-00acdf8c)

~~~json
{
  "source": "00acdf8c",
  "target": "0046bbfc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdfbc`](#insn-00acdfbc)

~~~json
{
  "source": "00acdfbc",
  "target": "00ace04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdfc4`](#insn-00acdfc4)

~~~json
{
  "source": "00acdfc4",
  "target": "00acdfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdfd4`](#insn-00acdfd4)

~~~json
{
  "source": "00acdfd4",
  "target": "00ace04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdfdc`](#insn-00acdfdc)

~~~json
{
  "source": "00acdfdc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdfe0`](#insn-00acdfe0)

~~~json
{
  "source": "00acdfe0",
  "target": "Stack[-0x74]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdfe4`](#insn-00acdfe4)

~~~json
{
  "source": "00acdfe4",
  "target": "00ace0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdffc`](#insn-00acdffc)

~~~json
{
  "source": "00acdffc",
  "target": "00acdfc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace044`](#insn-00ace044)

~~~json
{
  "source": "00ace044",
  "target": "0046bbfc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ace048`](#insn-00ace048)

~~~json
{
  "source": "00ace048",
  "target": "00acdfc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace060`](#insn-00ace060)

~~~json
{
  "source": "00ace060",
  "target": "0046a100",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ace0b8`](#insn-00ace0b8)

~~~json
{
  "source": "00ace0b8",
  "target": "0046bbfc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ace0c0`](#insn-00ace0c0)

~~~json
{
  "source": "00ace0c0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0c8`](#insn-00ace0c8)

~~~json
{
  "source": "00ace0c8",
  "target": "00ace100",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0cc`](#insn-00ace0cc)

~~~json
{
  "source": "00ace0cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0d0`](#insn-00ace0d0)

~~~json
{
  "source": "00ace0d0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0d4`](#insn-00ace0d4)

~~~json
{
  "source": "00ace0d4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0d8`](#insn-00ace0d8)

~~~json
{
  "source": "00ace0d8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0dc`](#insn-00ace0dc)

~~~json
{
  "source": "00ace0dc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0e0`](#insn-00ace0e0)

~~~json
{
  "source": "00ace0e0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0f0`](#insn-00ace0f0)

~~~json
{
  "source": "00ace0f0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0f8`](#insn-00ace0f8)

~~~json
{
  "source": "00ace0f8",
  "target": "00ace100",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ace0fc`](#insn-00ace0fc)

~~~json
{
  "source": "00ace0fc",
  "target": "0045c314",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ace100`](#insn-00ace100)

~~~json
{
  "source": "00ace100",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

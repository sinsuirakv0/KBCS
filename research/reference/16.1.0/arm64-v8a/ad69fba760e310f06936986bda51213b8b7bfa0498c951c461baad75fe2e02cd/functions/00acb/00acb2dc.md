# 00acb2dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-112a963f91b20bddb5de0fc1a5739f6b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acb2dc",
  "name": "FUN_00acb2dc",
  "size": 1392,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4bcfc2d2bfa1aaaa3de6377601458bc2f59144ee7426423e3c8e88b6bb51e802",
  "source_text_sha256": "4bcfc2d2bfa1aaaa3de6377601458bc2f59144ee7426423e3c8e88b6bb51e802",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acb2dc",
        "00acb84b"
      ]
    ],
    "bytes_sha256": "c842ad07fa74fc79a8fe31beada8f6b91841064dd11bd11eaf9c6540c9bcaa4d",
    "instruction_count": 348,
    "instruction_bytes": 1392,
    "body_bytes": 1392,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00ac9b38](../00ac9/00ac9b38.md)

## 呼び出し先

- [0046a0cc](../0046a/0046a0cc.md)
- [0046a4f4](../0046a/0046a4f4.md)
- [0046ada4](../0046a/0046ada4.md)
- [0046c1a4](../0046c/0046c1a4.md)
- [0046ef64](../0046e/0046ef64.md)
- [0046f024](../0046f/0046f024.md)
- [0046ff14](../0046f/0046ff14.md)
- [0048c4ec](../0048c/0048c4ec.md)
- [0077e140](../0077e/0077e140.md)
- [0085d444](../0085d/0085d444.md)
- [009e12a4](../009e1/009e12a4.md)
- [00b32930](../00b32/00b32930.md)
- [00b33108](../00b33/00b33108.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6239 bytes

~~~c

void FUN_00acb2dc(long param_1,undefined8 param_2,long param_3,int *param_4)

{
  uint uVar1;
  int iVar2;
  uint uVar3;
  undefined *puVar4;
  undefined4 uVar5;
  undefined4 uVar6;
  int iVar7;
  int iVar8;
  int iVar9;
  int iVar10;
  ulong uVar11;
  undefined8 uVar12;
  long lVar13;
  float fVar14;
  
  FUN_0046a0cc(param_2,0,0,0,0xcc);
  iVar7 = *(int *)((long)&DWORD_0035def8 + param_1);
  uVar5 = FUN_0046ef64(param_1);
  uVar6 = FUN_0046f024(param_1);
  FUN_0046a4f4(param_2,0,-iVar7,uVar5,uVar6);
  uVar12 = *(undefined8 *)(param_3 + 8);
  iVar7 = FUN_0046ef64(param_1);
  iVar10 = *(int *)(PTR_DAT_00ca0540 + (long)(int)*(uint *)(BYTE_ARRAY_0036148d + param_1 + 0xb) * 4
                   ) * 0x2b2;
  iVar2 = *(int *)(PTR_DAT_00ca0540 + (long)(int)*(uint *)(BYTE_ARRAY_0036148d + param_1 + 0xb) * 4)
          * 0xb3;
  if (iVar7 < 0) {
    iVar7 = iVar7 + 1;
  }
  iVar8 = (int)((ulong)((long)iVar10 * -0x51eb851f) >> 0x20);
  iVar9 = (int)((ulong)((long)iVar2 * -0x51eb851f) >> 0x20);
  FUN_0046c1a4(param_2,uVar12,((iVar8 >> 6) - (iVar8 >> 0x1f)) + (iVar7 >> 1),
               ((iVar9 >> 6) - (iVar9 >> 0x1f)) + 0x122,iVar10 / 100,iVar2 / 100,0);
  if (3 < *(uint *)(BYTE_ARRAY_0036148d + param_1 + 0xb)) {
    if (*(long *)(param_1 + 0xbab0) != 0) {
      *param_4 = 1;
    }
    if (*(long *)(param_1 + 0xbac0) != 0) {
      *param_4 = 0;
    }
    if (*(long *)(param_1 + 0xbad0) != 0) {
                    /* try { // try from 00acb43c to 00bcb4d3 has its CatchHandler @ 00aca514 */
      *param_4 = -1;
    }
    if (*(long *)(param_1 + 0xbae0) != 0) {
      *param_4 = -2;
    }
    FUN_0046a0cc(param_2,0xff,0xff,0,0xff);
    lVar13 = *(long *)(param_1 + 0xbab0);
    if (lVar13 != 0) {
      iVar7 = FUN_0046ef64(param_1);
      if (iVar7 < 0) {
        iVar7 = iVar7 + 1;
      }
      FUN_0046ada4(param_2,lVar13,iVar7 >> 1,*param_4 * 0x12 + 0x101,1);
    }
    *param_4 = *param_4 + 2;
    FUN_0046a0cc(param_2,0xff,0xff,0xff,0xff);
    lVar13 = *(long *)(param_1 + 0xbac0);
    if (lVar13 != 0) {
                    /* try { // try from 00acb4d4 to 00bcb4e3 has its CatchHandler @ 00acbb4c */
      iVar7 = FUN_0046ef64(param_1);
      if (iVar7 < 0) {
        iVar7 = iVar7 + 1;
      }
      FUN_0046ada4(param_2,lVar13,iVar7 >> 1,*param_4 * 0x12 + 0x101,1);
    }
    *param_4 = *param_4 + 2;
    FUN_0046a0cc(param_2,0xff,0xff,0xff,0xff);
    lVar13 = *(long *)(param_1 + 0xbad0);
    if (lVar13 != 0) {
      iVar7 = FUN_0046ef64(param_1);
      if (iVar7 < 0) {
        iVar7 = iVar7 + 1;
      }
      FUN_0046ada4(param_2,lVar13,iVar7 >> 1,*param_4 * 0x12 + 0x101,1);
    }
                    /* try { // try from 00acb578 to 00bcb6db has its CatchHandler @ 00acbb64 */
    *param_4 = *param_4 + 2;
    FUN_0046a0cc(param_2,0xff,0xff,0xff,0xff);
    lVar13 = *(long *)(param_1 + 0xbae0);
    if (lVar13 != 0) {
      iVar7 = FUN_0046ef64(param_1);
      if (iVar7 < 0) {
        iVar7 = iVar7 + 1;
      }
      FUN_0046ada4(param_2,lVar13,iVar7 >> 1,*param_4 * 0x12 + 0x101,1);
    }
    *param_4 = *param_4 + 2;
  }
  if (9 < *(int *)(BYTE_ARRAY_0036148d + param_1 + 0xf)) {
    uVar12 = *(undefined8 *)(param_3 + 0x2d0);
    iVar7 = FUN_0046ef64(param_1);
    fVar14 = (float)FUN_0046ff14((float)(*(int *)(BYTE_ARRAY_0036148d + param_1 + 0x13) * 0x1e));
    FUN_0046c1a4(param_2,uVar12,iVar7 + -0x125,(int)(fVar14 * 10.0 + 470.0),0x60,0x60,0);
    uVar12 = FUN_00b33108(param_3,2);
    puVar4 = PTR_DAT_00ca04f8;
    iVar7 = *(int *)(PTR_DAT_00ca04f8 + (long)*(int *)((long)&fde_003614d4 + param_1) * 4);
    if (iVar7 < 0) {
      iVar7 = iVar7 + 1;
    }
    iVar8 = FUN_0046ef64(param_1);
    iVar2 = *(int *)(puVar4 + (long)*(int *)((long)&fde_003614d4 + param_1) * 4);
    iVar10 = iVar2;
    if (iVar2 < 0) {
      iVar10 = iVar2 + 1;
    }
    FUN_0046c1a4(param_2,uVar12,
                 (int)((double)(0x267 - (iVar7 >> 1)) + (double)(iVar8 + -0x3c0) * 0.5),
                 0x184 - (iVar10 >> 1),iVar2 + 0xa8,iVar2 + 0x48,0);
    uVar12 = FUN_00b32930(param_3,0);
    iVar7 = *(int *)(puVar4 + (long)*(int *)((long)&fde_003614d4 + param_1) * 4);
    if (iVar7 < 0) {
      iVar7 = iVar7 + 1;
    }
    iVar9 = FUN_0046ef64(param_1);
                    /* try { // try from 00acb6dc to 00bcb7a7 has its CatchHandler @ 00aca514 */
    iVar8 = *(int *)(puVar4 + (long)*(int *)((long)&fde_003614d4 + param_1) * 4);
    iVar10 = iVar8 + 0x61;
    iVar2 = iVar8 + 0x37;
    if (iVar8 < 0) {
      iVar8 = iVar8 + 1;
    }
    FUN_0046c1a4(param_2,uVar12,
                 (int)((double)(0x28b - (iVar7 >> 1)) + (double)(iVar9 + -0x3c0) * 0.5),
                 0x18c - (iVar8 >> 1),iVar10,iVar2,0x14);
    uVar11 = FUN_0085d444(param_1);
    if ((((uVar11 & 1) != 0) &&
        (uVar11 = FUN_009e12a4(param_1,*(undefined4 *)(BYTE_ARRAY_0036148d + param_1 + 0x1f),
                               *(undefined4 *)(BYTE_ARRAY_0036148d + param_1 + 0x23),
                               *(undefined4 *)(BYTE_ARRAY_0036148d + param_1 + 0x27),
                               *(undefined4 *)(BYTE_ARRAY_0036148d + param_1 + 0x2b)),
        (uVar11 & 1) != 0)) && ((*(byte *)((long)&DWORD_0035c560 + param_1) & 1) == 0)) {
      uVar12 = FUN_00b33108(param_3,2);
      iVar7 = FUN_0046ef64(param_1);
      uVar3 = -*(uint *)(BYTE_ARRAY_0036148d + param_1 + 0x13);
      uVar1 = *(uint *)(BYTE_ARRAY_0036148d + param_1 + 0x13) & 3;
      if (-1 < (int)uVar3) {
        uVar1 = -(uVar3 & 3);
      }
                    /* try { // try from 00acb7a8 to 00bcb7ab has its CatchHandler @ 00acbb44 */
                    /* try { // try from 00acb7ac to 00bcb83b has its CatchHandler @ 00aca514 */
      FUN_0046c1a4(param_2,uVar12,(int)((double)(iVar7 + -0x3c0) * 0.5 + 614.0),0x183,0xa8,0x48,
                   ((uint)(int)(char)((char)uVar1 + (char)((uVar1 & 0x80) >> 7)) >> 1) + 1 & 0xff);
    }
  }
  if (*(long *)(param_3 + 0xf8) != 0) {
    iVar10 = FUN_0046ef64(param_1);
    lVar13 = FUN_0048c4ec(*(undefined8 *)(param_3 + 0xf8),0xb);
    iVar7 = *(int *)(lVar13 + 8);
    uVar12 = FUN_00b32930(param_3,0);
    FUN_0077e140(param_1,param_2,uVar12,iVar10 - iVar7,1,0);
    return;
  }
                    /* try { // try from 00acb83c to 00bcb843 has its CatchHandler @ 00acbaf4 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acb2dc"></a> `00acb2dc` | `e9 23 ba 6d` | stp d9,d8,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00acb2e0"></a> `00acb2e0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acb2e4"></a> `00acb2e4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acb2e8"></a> `00acb2e8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb2ec"></a> `00acb2ec` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb2f0"></a> `00acb2f0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acb2f4"></a> `00acb2f4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00acb2f8"></a> `00acb2f8` | `f6 03 03 aa` | mov x22,x3 | `FALL_THROUGH`
<a id="insn-00acb2fc"></a> `00acb2fc` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00acb300"></a> `00acb300` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00acb304"></a> `00acb304` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00acb308"></a> `00acb308` | `08 84 4d 91` | add x8,x0,#0x361, LSL #12 | `FALL_THROUGH`
<a id="insn-00acb30c"></a> `00acb30c` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00acb310"></a> `00acb310` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb314"></a> `00acb314` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acb318"></a> `00acb318` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acb31c"></a> `00acb31c` | `84 19 80 52` | mov w4,#0xcc | `FALL_THROUGH`
<a id="insn-00acb320"></a> `00acb320` | `19 61 12 91` | add x25,x8,#0x498 | `FALL_THROUGH`
<a id="insn-00acb324"></a> `00acb324` | `6a 7b e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acb328"></a> `00acb328` | `08 df 9b 52` | mov w8,#0xdef8 | `FALL_THROUGH`
<a id="insn-00acb32c"></a> `00acb32c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb330"></a> `00acb330` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00acb334"></a> `00acb334` | `88 6a 68 b8` | ldr w8,[x20, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acb338"></a> `00acb338` | `f7 03 08 4b` | neg w23,w8 | `FALL_THROUGH`
<a id="insn-00acb33c"></a> `00acb33c` | `0a 8f e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb340"></a> `00acb340` | `f8 03 00 2a` | mov w24,w0 | `FALL_THROUGH`
<a id="insn-00acb344"></a> `00acb344` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb348"></a> `00acb348` | `37 8f e6 97` | bl 0x0046f024 | `UNCONDITIONAL_CALL`
<a id="insn-00acb34c"></a> `00acb34c` | `e4 03 00 2a` | mov w4,w0 | `FALL_THROUGH`
<a id="insn-00acb350"></a> `00acb350` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb354"></a> `00acb354` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb358"></a> `00acb358` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00acb35c"></a> `00acb35c` | `e3 03 18 2a` | mov w3,w24 | `FALL_THROUGH`
<a id="insn-00acb360"></a> `00acb360` | `65 7c e6 97` | bl 0x0046a4f4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb364"></a> `00acb364` | `b7 06 40 f9` | ldr x23,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00acb368"></a> `00acb368` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb36c"></a> `00acb36c` | `fe 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb370"></a> `00acb370` | `a9 0e 00 b0` | adrp x9,0xca0000 | `FALL_THROUGH`
<a id="insn-00acb374"></a> `00acb374` | `28 03 80 b9` | ldrsw x8,[x25] | `FALL_THROUGH`
<a id="insn-00acb378"></a> `00acb378` | `6a 16 80 52` | mov w10,#0xb3 | `FALL_THROUGH`
<a id="insn-00acb37c"></a> `00acb37c` | `29 a1 42 f9` | ldr x9,[x9, #0x540] | `FALL_THROUGH`
<a id="insn-00acb380"></a> `00acb380` | `2b 5c 8f 52` | mov w11,#0x7ae1 | `FALL_THROUGH`
<a id="insn-00acb384"></a> `00acb384` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00acb388"></a> `00acb388` | `8b c2 b5 72` | movk w11,#0xae14, LSL #16 | `FALL_THROUGH`
<a id="insn-00acb38c"></a> `00acb38c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acb390"></a> `00acb390` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00acb394"></a> `00acb394` | `28 79 68 b8` | ldr w8,[x9, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00acb398"></a> `00acb398` | `49 56 80 52` | mov w9,#0x2b2 | `FALL_THROUGH`
<a id="insn-00acb39c"></a> `00acb39c` | `09 7d 09 1b` | mul w9,w8,w9 | `FALL_THROUGH`
<a id="insn-00acb3a0"></a> `00acb3a0` | `08 7d 0a 1b` | mul w8,w8,w10 | `FALL_THROUGH`
<a id="insn-00acb3a4"></a> `00acb3a4` | `ea a3 90 52` | mov w10,#0x851f | `FALL_THROUGH`
<a id="insn-00acb3a8"></a> `00acb3a8` | `6a 3d aa 72` | movk w10,#0x51eb, LSL #16 | `FALL_THROUGH`
<a id="insn-00acb3ac"></a> `00acb3ac` | `2c 7d 2b 9b` | smull x12,w9,w11 | `FALL_THROUGH`
<a id="insn-00acb3b0"></a> `00acb3b0` | `0b 7d 2b 9b` | smull x11,w8,w11 | `FALL_THROUGH`
<a id="insn-00acb3b4"></a> `00acb3b4` | `29 7d 2a 9b` | smull x9,w9,w10 | `FALL_THROUGH`
<a id="insn-00acb3b8"></a> `00acb3b8` | `8d fd 7f d3` | lsr x13,x12,#0x3f | `FALL_THROUGH`
<a id="insn-00acb3bc"></a> `00acb3bc` | `8c fd 66 93` | asr x12,x12,#0x26 | `FALL_THROUGH`
<a id="insn-00acb3c0"></a> `00acb3c0` | `08 7d 2a 9b` | smull x8,w8,w10 | `FALL_THROUGH`
<a id="insn-00acb3c4"></a> `00acb3c4` | `0a a4 80 1a` | cinc w10,w0,lt | `FALL_THROUGH`
<a id="insn-00acb3c8"></a> `00acb3c8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb3cc"></a> `00acb3cc` | `8c 01 0d 0b` | add w12,w12,w13 | `FALL_THROUGH`
<a id="insn-00acb3d0"></a> `00acb3d0` | `6d fd 7f d3` | lsr x13,x11,#0x3f | `FALL_THROUGH`
<a id="insn-00acb3d4"></a> `00acb3d4` | `6b fd 66 93` | asr x11,x11,#0x26 | `FALL_THROUGH`
<a id="insn-00acb3d8"></a> `00acb3d8` | `2e fd 7f d3` | lsr x14,x9,#0x3f | `FALL_THROUGH`
<a id="insn-00acb3dc"></a> `00acb3dc` | `29 fd 65 93` | asr x9,x9,#0x25 | `FALL_THROUGH`
<a id="insn-00acb3e0"></a> `00acb3e0` | `82 05 8a 0b` | add w2,w12,w10, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00acb3e4"></a> `00acb3e4` | `0a fd 7f d3` | lsr x10,x8,#0x3f | `FALL_THROUGH`
<a id="insn-00acb3e8"></a> `00acb3e8` | `08 fd 65 93` | asr x8,x8,#0x25 | `FALL_THROUGH`
<a id="insn-00acb3ec"></a> `00acb3ec` | `6b 01 0d 0b` | add w11,w11,w13 | `FALL_THROUGH`
<a id="insn-00acb3f0"></a> `00acb3f0` | `63 89 04 11` | add w3,w11,#0x122 | `FALL_THROUGH`
<a id="insn-00acb3f4"></a> `00acb3f4` | `24 01 0e 0b` | add w4,w9,w14 | `FALL_THROUGH`
<a id="insn-00acb3f8"></a> `00acb3f8` | `05 01 0a 0b` | add w5,w8,w10 | `FALL_THROUGH`
<a id="insn-00acb3fc"></a> `00acb3fc` | `6a 83 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb400"></a> `00acb400` | `28 03 40 b9` | ldr w8,[x25] | `FALL_THROUGH`
<a id="insn-00acb404"></a> `00acb404` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00acb408"></a> `00acb408` | `e3 0d 00 54` | b.cc 0x00acb5c4 | `CONDITIONAL_JUMP`
<a id="insn-00acb40c"></a> `00acb40c` | `08 56 97 52` | mov w8,#0xbab0 | `FALL_THROUGH`
<a id="insn-00acb410"></a> `00acb410` | `98 02 08 8b` | add x24,x20,x8 | `FALL_THROUGH`
<a id="insn-00acb414"></a> `00acb414` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00acb418"></a> `00acb418` | `68 00 00 b4` | cbz x8,0x00acb424 | `CONDITIONAL_JUMP`
<a id="insn-00acb41c"></a> `00acb41c` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acb420"></a> `00acb420` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb424"></a> `00acb424` | `08 0b 40 f9` | ldr x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00acb428"></a> `00acb428` | `48 00 00 b4` | cbz x8,0x00acb430 | `CONDITIONAL_JUMP`
<a id="insn-00acb42c"></a> `00acb42c` | `df 02 00 b9` | str wzr,[x22] | `FALL_THROUGH`
<a id="insn-00acb430"></a> `00acb430` | `08 13 40 f9` | ldr x8,[x24, #0x20] | `FALL_THROUGH`
<a id="insn-00acb434"></a> `00acb434` | `68 00 00 b4` | cbz x8,0x00acb440 | `CONDITIONAL_JUMP`
<a id="insn-00acb438"></a> `00acb438` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00acb43c"></a> `00acb43c` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb440"></a> `00acb440` | `08 1b 40 f9` | ldr x8,[x24, #0x30] | `FALL_THROUGH`
<a id="insn-00acb444"></a> `00acb444` | `68 00 00 b4` | cbz x8,0x00acb450 | `CONDITIONAL_JUMP`
<a id="insn-00acb448"></a> `00acb448` | `28 00 80 12` | mov w8,#0xfffffffe | `FALL_THROUGH`
<a id="insn-00acb44c"></a> `00acb44c` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb450"></a> `00acb450` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb454"></a> `00acb454` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acb458"></a> `00acb458` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acb45c"></a> `00acb45c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acb460"></a> `00acb460` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acb464"></a> `00acb464` | `1a 7b e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acb468"></a> `00acb468` | `17 03 40 f9` | ldr x23,[x24] | `FALL_THROUGH`
<a id="insn-00acb46c"></a> `00acb46c` | `3a 20 80 52` | mov w26,#0x101 | `FALL_THROUGH`
<a id="insn-00acb470"></a> `00acb470` | `b7 01 00 b4` | cbz x23,0x00acb4a4 | `CONDITIONAL_JUMP`
<a id="insn-00acb474"></a> `00acb474` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb478"></a> `00acb478` | `bb 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb47c"></a> `00acb47c` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb480"></a> `00acb480` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00acb484"></a> `00acb484` | `49 02 80 52` | mov w9,#0x12 | `FALL_THROUGH`
<a id="insn-00acb488"></a> `00acb488` | `0a a4 80 1a` | cinc w10,w0,lt | `FALL_THROUGH`
<a id="insn-00acb48c"></a> `00acb48c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb490"></a> `00acb490` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acb494"></a> `00acb494` | `03 69 09 1b` | madd w3,w8,w9,w26 | `FALL_THROUGH`
<a id="insn-00acb498"></a> `00acb498` | `42 7d 01 13` | asr w2,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00acb49c"></a> `00acb49c` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00acb4a0"></a> `00acb4a0` | `41 7e e6 97` | bl 0x0046ada4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb4a4"></a> `00acb4a4` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb4a8"></a> `00acb4a8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb4ac"></a> `00acb4ac` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acb4b0"></a> `00acb4b0` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acb4b4"></a> `00acb4b4` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acb4b8"></a> `00acb4b8` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acb4bc"></a> `00acb4bc` | `08 09 00 11` | add w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acb4c0"></a> `00acb4c0` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb4c4"></a> `00acb4c4` | `02 7b e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acb4c8"></a> `00acb4c8` | `17 0b 40 f9` | ldr x23,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00acb4cc"></a> `00acb4cc` | `b7 01 00 b4` | cbz x23,0x00acb500 | `CONDITIONAL_JUMP`
<a id="insn-00acb4d0"></a> `00acb4d0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb4d4"></a> `00acb4d4` | `a4 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb4d8"></a> `00acb4d8` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb4dc"></a> `00acb4dc` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00acb4e0"></a> `00acb4e0` | `49 02 80 52` | mov w9,#0x12 | `FALL_THROUGH`
<a id="insn-00acb4e4"></a> `00acb4e4` | `0a a4 80 1a` | cinc w10,w0,lt | `FALL_THROUGH`
<a id="insn-00acb4e8"></a> `00acb4e8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb4ec"></a> `00acb4ec` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acb4f0"></a> `00acb4f0` | `03 69 09 1b` | madd w3,w8,w9,w26 | `FALL_THROUGH`
<a id="insn-00acb4f4"></a> `00acb4f4` | `42 7d 01 13` | asr w2,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00acb4f8"></a> `00acb4f8` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00acb4fc"></a> `00acb4fc` | `2a 7e e6 97` | bl 0x0046ada4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb500"></a> `00acb500` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb504"></a> `00acb504` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb508"></a> `00acb508` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acb50c"></a> `00acb50c` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acb510"></a> `00acb510` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acb514"></a> `00acb514` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acb518"></a> `00acb518` | `08 09 00 11` | add w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acb51c"></a> `00acb51c` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb520"></a> `00acb520` | `eb 7a e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acb524"></a> `00acb524` | `17 13 40 f9` | ldr x23,[x24, #0x20] | `FALL_THROUGH`
<a id="insn-00acb528"></a> `00acb528` | `b7 01 00 b4` | cbz x23,0x00acb55c | `CONDITIONAL_JUMP`
<a id="insn-00acb52c"></a> `00acb52c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb530"></a> `00acb530` | `8d 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb534"></a> `00acb534` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb538"></a> `00acb538` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00acb53c"></a> `00acb53c` | `49 02 80 52` | mov w9,#0x12 | `FALL_THROUGH`
<a id="insn-00acb540"></a> `00acb540` | `0a a4 80 1a` | cinc w10,w0,lt | `FALL_THROUGH`
<a id="insn-00acb544"></a> `00acb544` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb548"></a> `00acb548` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acb54c"></a> `00acb54c` | `03 69 09 1b` | madd w3,w8,w9,w26 | `FALL_THROUGH`
<a id="insn-00acb550"></a> `00acb550` | `42 7d 01 13` | asr w2,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00acb554"></a> `00acb554` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00acb558"></a> `00acb558` | `13 7e e6 97` | bl 0x0046ada4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb55c"></a> `00acb55c` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb560"></a> `00acb560` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb564"></a> `00acb564` | `e1 1f 80 52` | mov w1,#0xff | `FALL_THROUGH`
<a id="insn-00acb568"></a> `00acb568` | `e2 1f 80 52` | mov w2,#0xff | `FALL_THROUGH`
<a id="insn-00acb56c"></a> `00acb56c` | `e3 1f 80 52` | mov w3,#0xff | `FALL_THROUGH`
<a id="insn-00acb570"></a> `00acb570` | `e4 1f 80 52` | mov w4,#0xff | `FALL_THROUGH`
<a id="insn-00acb574"></a> `00acb574` | `08 09 00 11` | add w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acb578"></a> `00acb578` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb57c"></a> `00acb57c` | `d4 7a e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acb580"></a> `00acb580` | `17 1b 40 f9` | ldr x23,[x24, #0x30] | `FALL_THROUGH`
<a id="insn-00acb584"></a> `00acb584` | `b7 01 00 b4` | cbz x23,0x00acb5b8 | `CONDITIONAL_JUMP`
<a id="insn-00acb588"></a> `00acb588` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb58c"></a> `00acb58c` | `76 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb590"></a> `00acb590` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb594"></a> `00acb594` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00acb598"></a> `00acb598` | `49 02 80 52` | mov w9,#0x12 | `FALL_THROUGH`
<a id="insn-00acb59c"></a> `00acb59c` | `0a a4 80 1a` | cinc w10,w0,lt | `FALL_THROUGH`
<a id="insn-00acb5a0"></a> `00acb5a0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb5a4"></a> `00acb5a4` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00acb5a8"></a> `00acb5a8` | `03 69 09 1b` | madd w3,w8,w9,w26 | `FALL_THROUGH`
<a id="insn-00acb5ac"></a> `00acb5ac` | `42 7d 01 13` | asr w2,w10,#0x1 | `FALL_THROUGH`
<a id="insn-00acb5b0"></a> `00acb5b0` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00acb5b4"></a> `00acb5b4` | `fc 7d e6 97` | bl 0x0046ada4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb5b8"></a> `00acb5b8` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb5bc"></a> `00acb5bc` | `08 09 00 11` | add w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acb5c0"></a> `00acb5c0` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00acb5c4"></a> `00acb5c4` | `28 07 40 b9` | ldr w8,[x25, #0x4] | `FALL_THROUGH`
<a id="insn-00acb5c8"></a> `00acb5c8` | `1f 29 00 71` | cmp w8,#0xa | `FALL_THROUGH`
<a id="insn-00acb5cc"></a> `00acb5cc` | `cb 0f 00 54` | b.lt 0x00acb7c4 | `CONDITIONAL_JUMP`
<a id="insn-00acb5d0"></a> `00acb5d0` | `b6 6a 41 f9` | ldr x22,[x21, #0x2d0] | `FALL_THROUGH`
<a id="insn-00acb5d4"></a> `00acb5d4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb5d8"></a> `00acb5d8` | `63 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb5dc"></a> `00acb5dc` | `28 0b 40 b9` | ldr w8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00acb5e0"></a> `00acb5e0` | `17 94 04 51` | sub w23,w0,#0x125 | `FALL_THROUGH`
<a id="insn-00acb5e4"></a> `00acb5e4` | `09 69 1b 53` | lsl w9,w8,#0x5 | `FALL_THROUGH`
<a id="insn-00acb5e8"></a> `00acb5e8` | `28 05 08 4b` | sub w8,w9,w8, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00acb5ec"></a> `00acb5ec` | `00 01 22 1e` | scvtf s0,w8 | `FALL_THROUGH`
<a id="insn-00acb5f0"></a> `00acb5f0` | `49 92 e6 97` | bl 0x0046ff14 | `UNCONDITIONAL_CALL`
<a id="insn-00acb5f4"></a> `00acb5f4` | `68 7d a8 52` | mov w8,#0x43eb0000 | `FALL_THROUGH`
<a id="insn-00acb5f8"></a> `00acb5f8` | `01 90 24 1e` | fmov s1,0x41200000 | `FALL_THROUGH`
<a id="insn-00acb5fc"></a> `00acb5fc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb600"></a> `00acb600` | `02 01 27 1e` | fmov s2,w8 | `FALL_THROUGH`
<a id="insn-00acb604"></a> `00acb604` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acb608"></a> `00acb608` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00acb60c"></a> `00acb60c` | `04 0c 80 52` | mov w4,#0x60 | `FALL_THROUGH`
<a id="insn-00acb610"></a> `00acb610` | `05 0c 80 52` | mov w5,#0x60 | `FALL_THROUGH`
<a id="insn-00acb614"></a> `00acb614` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00acb618"></a> `00acb618` | `00 08 01 1f` | fmadd s0,s0,s1,s2 | `FALL_THROUGH`
<a id="insn-00acb61c"></a> `00acb61c` | `03 00 38 1e` | fcvtzs w3,s0 | `FALL_THROUGH`
<a id="insn-00acb620"></a> `00acb620` | `e1 82 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb624"></a> `00acb624` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb628"></a> `00acb628` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00acb62c"></a> `00acb62c` | `b7 9e 01 94` | bl 0x00b33108 | `UNCONDITIONAL_CALL`
<a id="insn-00acb630"></a> `00acb630` | `b7 0e 00 b0` | adrp x23,0xca0000 | `FALL_THROUGH`
<a id="insn-00acb634"></a> `00acb634` | `28 3f 80 b9` | ldrsw x8,[x25, #0x3c] | `FALL_THROUGH`
<a id="insn-00acb638"></a> `00acb638` | `e9 4c 80 52` | mov w9,#0x267 | `FALL_THROUGH`
<a id="insn-00acb63c"></a> `00acb63c` | `f7 7e 42 f9` | ldr x23,[x23, #0x4f8] | `FALL_THROUGH`
<a id="insn-00acb640"></a> `00acb640` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00acb644"></a> `00acb644` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb648"></a> `00acb648` | `e8 7a 68 b8` | ldr w8,[x23, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00acb64c"></a> `00acb64c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00acb650"></a> `00acb650` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-00acb654"></a> `00acb654` | `28 05 88 4b` | sub w8,w9,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00acb658"></a> `00acb658` | `08 01 62 1e` | scvtf d8,w8 | `FALL_THROUGH`
<a id="insn-00acb65c"></a> `00acb65c` | `42 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb660"></a> `00acb660` | `08 00 0f 51` | sub w8,w0,#0x3c0 | `FALL_THROUGH`
<a id="insn-00acb664"></a> `00acb664` | `09 10 6c 1e` | fmov d9,0x3fe0000000000000 | `FALL_THROUGH`
<a id="insn-00acb668"></a> `00acb668` | `8a 30 80 52` | mov w10,#0x184 | `FALL_THROUGH`
<a id="insn-00acb66c"></a> `00acb66c` | `00 01 62 1e` | scvtf d0,w8 | `FALL_THROUGH`
<a id="insn-00acb670"></a> `00acb670` | `28 3f 80 b9` | ldrsw x8,[x25, #0x3c] | `FALL_THROUGH`
<a id="insn-00acb674"></a> `00acb674` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb678"></a> `00acb678` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acb67c"></a> `00acb67c` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-00acb680"></a> `00acb680` | `e8 7a 68 b8` | ldr w8,[x23, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00acb684"></a> `00acb684` | `00 20 49 1f` | fmadd d0,d0,d9,d8 | `FALL_THROUGH`
<a id="insn-00acb688"></a> `00acb688` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00acb68c"></a> `00acb68c` | `04 a1 02 11` | add w4,w8,#0xa8 | `FALL_THROUGH`
<a id="insn-00acb690"></a> `00acb690` | `09 a5 88 1a` | cinc w9,w8,lt | `FALL_THROUGH`
<a id="insn-00acb694"></a> `00acb694` | `05 21 01 11` | add w5,w8,#0x48 | `FALL_THROUGH`
<a id="insn-00acb698"></a> `00acb698` | `43 05 89 4b` | sub w3,w10,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00acb69c"></a> `00acb69c` | `02 00 78 1e` | fcvtzs w2,d0 | `FALL_THROUGH`
<a id="insn-00acb6a0"></a> `00acb6a0` | `c1 82 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6a4"></a> `00acb6a4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb6a8"></a> `00acb6a8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb6ac"></a> `00acb6ac` | `a1 9c 01 94` | bl 0x00b32930 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6b0"></a> `00acb6b0` | `28 3f 80 b9` | ldrsw x8,[x25, #0x3c] | `FALL_THROUGH`
<a id="insn-00acb6b4"></a> `00acb6b4` | `69 51 80 52` | mov w9,#0x28b | `FALL_THROUGH`
<a id="insn-00acb6b8"></a> `00acb6b8` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00acb6bc"></a> `00acb6bc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb6c0"></a> `00acb6c0` | `e8 7a 68 b8` | ldr w8,[x23, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00acb6c4"></a> `00acb6c4` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00acb6c8"></a> `00acb6c8` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-00acb6cc"></a> `00acb6cc` | `28 05 88 4b` | sub w8,w9,w8, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00acb6d0"></a> `00acb6d0` | `08 01 62 1e` | scvtf d8,w8 | `FALL_THROUGH`
<a id="insn-00acb6d4"></a> `00acb6d4` | `24 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb6d8"></a> `00acb6d8` | `09 00 0f 51` | sub w9,w0,#0x3c0 | `FALL_THROUGH`
<a id="insn-00acb6dc"></a> `00acb6dc` | `28 3f 80 b9` | ldrsw x8,[x25, #0x3c] | `FALL_THROUGH`
<a id="insn-00acb6e0"></a> `00acb6e0` | `8a 31 80 52` | mov w10,#0x18c | `FALL_THROUGH`
<a id="insn-00acb6e4"></a> `00acb6e4` | `20 01 62 1e` | scvtf d0,w9 | `FALL_THROUGH`
<a id="insn-00acb6e8"></a> `00acb6e8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb6ec"></a> `00acb6ec` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acb6f0"></a> `00acb6f0` | `e8 7a 68 b8` | ldr w8,[x23, x8, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00acb6f4"></a> `00acb6f4` | `86 02 80 52` | mov w6,#0x14 | `FALL_THROUGH`
<a id="insn-00acb6f8"></a> `00acb6f8` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00acb6fc"></a> `00acb6fc` | `04 85 01 11` | add w4,w8,#0x61 | `FALL_THROUGH`
<a id="insn-00acb700"></a> `00acb700` | `05 dd 00 11` | add w5,w8,#0x37 | `FALL_THROUGH`
<a id="insn-00acb704"></a> `00acb704` | `00 20 49 1f` | fmadd d0,d0,d9,d8 | `FALL_THROUGH`
<a id="insn-00acb708"></a> `00acb708` | `09 a5 88 1a` | cinc w9,w8,lt | `FALL_THROUGH`
<a id="insn-00acb70c"></a> `00acb70c` | `43 05 89 4b` | sub w3,w10,w9, ASR #0x1 | `FALL_THROUGH`
<a id="insn-00acb710"></a> `00acb710` | `02 00 78 1e` | fcvtzs w2,d0 | `FALL_THROUGH`
<a id="insn-00acb714"></a> `00acb714` | `a4 82 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb718"></a> `00acb718` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb71c"></a> `00acb71c` | `4a 47 f6 97` | bl 0x0085d444 | `UNCONDITIONAL_CALL`
<a id="insn-00acb720"></a> `00acb720` | `20 05 00 36` | tbz w0,#0x0,0x00acb7c4 | `CONDITIONAL_JUMP`
<a id="insn-00acb724"></a> `00acb724` | `21 8b 42 29` | ldp w1,w2,[x25, #0x14] | `FALL_THROUGH`
<a id="insn-00acb728"></a> `00acb728` | `23 93 43 29` | ldp w3,w4,[x25, #0x1c] | `FALL_THROUGH`
<a id="insn-00acb72c"></a> `00acb72c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb730"></a> `00acb730` | `dd 56 fc 97` | bl 0x009e12a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb734"></a> `00acb734` | `80 04 00 36` | tbz w0,#0x0,0x00acb7c4 | `CONDITIONAL_JUMP`
<a id="insn-00acb738"></a> `00acb738` | `08 ac 98 52` | mov w8,#0xc560 | `FALL_THROUGH`
<a id="insn-00acb73c"></a> `00acb73c` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00acb740"></a> `00acb740` | `88 6a 68 38` | ldrb w8,[x20, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00acb744"></a> `00acb744` | `08 04 00 37` | tbnz w8,#0x0,0x00acb7c4 | `CONDITIONAL_JUMP`
<a id="insn-00acb748"></a> `00acb748` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb74c"></a> `00acb74c` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00acb750"></a> `00acb750` | `6e 9e 01 94` | bl 0x00b33108 | `UNCONDITIONAL_CALL`
<a id="insn-00acb754"></a> `00acb754` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00acb758"></a> `00acb758` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb75c"></a> `00acb75c` | `02 8e e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb760"></a> `00acb760` | `28 0b 40 b9` | ldr w8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00acb764"></a> `00acb764` | `09 00 0f 51` | sub w9,w0,#0x3c0 | `FALL_THROUGH`
<a id="insn-00acb768"></a> `00acb768` | `0a 00 c6 d2` | mov x10,#0x300000000000 | `FALL_THROUGH`
<a id="insn-00acb76c"></a> `00acb76c` | `20 01 62 1e` | scvtf d0,w9 | `FALL_THROUGH`
<a id="insn-00acb770"></a> `00acb770` | `6a 10 e8 f2` | movk x10,#0x4083, LSL #48 | `FALL_THROUGH`
<a id="insn-00acb774"></a> `00acb774` | `01 10 6c 1e` | fmov d1,0x3fe0000000000000 | `FALL_THROUGH`
<a id="insn-00acb778"></a> `00acb778` | `e9 03 08 6b` | negs w9,w8 | `FALL_THROUGH`
<a id="insn-00acb77c"></a> `00acb77c` | `08 05 00 12` | and w8,w8,#0x3 | `FALL_THROUGH`
<a id="insn-00acb780"></a> `00acb780` | `42 01 67 9e` | fmov d2,x10 | `FALL_THROUGH`
<a id="insn-00acb784"></a> `00acb784` | `29 05 00 12` | and w9,w9,#0x3 | `FALL_THROUGH`
<a id="insn-00acb788"></a> `00acb788` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acb78c"></a> `00acb78c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00acb790"></a> `00acb790` | `08 45 89 5a` | csneg w8,w8,w9,mi | `FALL_THROUGH`
<a id="insn-00acb794"></a> `00acb794` | `63 30 80 52` | mov w3,#0x183 | `FALL_THROUGH`
<a id="insn-00acb798"></a> `00acb798` | `04 15 80 52` | mov w4,#0xa8 | `FALL_THROUGH`
<a id="insn-00acb79c"></a> `00acb79c` | `09 01 19 12` | and w9,w8,#0x80 | `FALL_THROUGH`
<a id="insn-00acb7a0"></a> `00acb7a0` | `00 08 41 1f` | fmadd d0,d0,d1,d2 | `FALL_THROUGH`
<a id="insn-00acb7a4"></a> `00acb7a4` | `05 09 80 52` | mov w5,#0x48 | `FALL_THROUGH`
<a id="insn-00acb7a8"></a> `00acb7a8` | `08 1d 49 0b` | add w8,w8,w9, LSR #0x7 | `FALL_THROUGH`
<a id="insn-00acb7ac"></a> `00acb7ac` | `08 1d 00 13` | sxtb w8,w8 | `FALL_THROUGH`
<a id="insn-00acb7b0"></a> `00acb7b0` | `02 00 78 1e` | fcvtzs w2,d0 | `FALL_THROUGH`
<a id="insn-00acb7b4"></a> `00acb7b4` | `08 7d 01 53` | lsr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acb7b8"></a> `00acb7b8` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00acb7bc"></a> `00acb7bc` | `06 1d 00 12` | and w6,w8,#0xff | `FALL_THROUGH`
<a id="insn-00acb7c0"></a> `00acb7c0` | `79 82 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00acb7c4"></a> `00acb7c4` | `a8 7e 40 f9` | ldr x8,[x21, #0xf8] | `FALL_THROUGH`
<a id="insn-00acb7c8"></a> `00acb7c8` | `48 03 00 b4` | cbz x8,0x00acb830 | `CONDITIONAL_JUMP`
<a id="insn-00acb7cc"></a> `00acb7cc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb7d0"></a> `00acb7d0` | `e5 8d e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acb7d4"></a> `00acb7d4` | `a8 7e 40 f9` | ldr x8,[x21, #0xf8] | `FALL_THROUGH`
<a id="insn-00acb7d8"></a> `00acb7d8` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00acb7dc"></a> `00acb7dc` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00acb7e0"></a> `00acb7e0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00acb7e4"></a> `00acb7e4` | `42 03 e7 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-00acb7e8"></a> `00acb7e8` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00acb7ec"></a> `00acb7ec` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00acb7f0"></a> `00acb7f0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acb7f4"></a> `00acb7f4` | `d6 02 08 4b` | sub w22,w22,w8 | `FALL_THROUGH`
<a id="insn-00acb7f8"></a> `00acb7f8` | `4e 9c 01 94` | bl 0x00b32930 | `UNCONDITIONAL_CALL`
<a id="insn-00acb7fc"></a> `00acb7fc` | `e2 03 00 aa` | mov x2,x0 | `FALL_THROUGH`
<a id="insn-00acb800"></a> `00acb800` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acb804"></a> `00acb804` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acb808"></a> `00acb808` | `e3 03 16 2a` | mov w3,w22 | `FALL_THROUGH`
<a id="insn-00acb80c"></a> `00acb80c` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00acb810"></a> `00acb810` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00acb814"></a> `00acb814` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acb818"></a> `00acb818` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb81c"></a> `00acb81c` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb820"></a> `00acb820` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acb824"></a> `00acb824` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acb828"></a> `00acb828` | `e9 23 c6 6c` | ldp d9,d8,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00acb82c"></a> `00acb82c` | `45 ca f2 17` | b 0x0077e140 | `CALL_TERMINATOR`
<a id="insn-00acb830"></a> `00acb830` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acb834"></a> `00acb834` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acb838"></a> `00acb838` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acb83c"></a> `00acb83c` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acb840"></a> `00acb840` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acb844"></a> `00acb844` | `e9 23 c6 6c` | ldp d9,d8,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00acb848"></a> `00acb848` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acb2dc`](#insn-00acb2dc) 範囲 `[['00acb2dc', '00acb40b']]`
  - `CONDITIONAL_JUMP` [`00acb408`](#insn-00acb408) → [`00acb5c4`](#insn-00acb5c4)
  - `FALL_THROUGH` [`00acb408`](#insn-00acb408) → [`00acb40c`](#insn-00acb40c)
- ブロック [`00acb40c`](#insn-00acb40c) 範囲 `[['00acb40c', '00acb41b']]`
  - `CONDITIONAL_JUMP` [`00acb418`](#insn-00acb418) → [`00acb424`](#insn-00acb424)
  - `FALL_THROUGH` [`00acb418`](#insn-00acb418) → [`00acb41c`](#insn-00acb41c)
- ブロック [`00acb41c`](#insn-00acb41c) 範囲 `[['00acb41c', '00acb423']]`
  - `FALL_THROUGH` [`00acb420`](#insn-00acb420) → [`00acb424`](#insn-00acb424)
- ブロック [`00acb424`](#insn-00acb424) 範囲 `[['00acb424', '00acb42b']]`
  - `CONDITIONAL_JUMP` [`00acb428`](#insn-00acb428) → [`00acb430`](#insn-00acb430)
  - `FALL_THROUGH` [`00acb428`](#insn-00acb428) → [`00acb42c`](#insn-00acb42c)
- ブロック [`00acb42c`](#insn-00acb42c) 範囲 `[['00acb42c', '00acb42f']]`
  - `FALL_THROUGH` [`00acb42c`](#insn-00acb42c) → [`00acb430`](#insn-00acb430)
- ブロック [`00acb430`](#insn-00acb430) 範囲 `[['00acb430', '00acb437']]`
  - `CONDITIONAL_JUMP` [`00acb434`](#insn-00acb434) → [`00acb440`](#insn-00acb440)
  - `FALL_THROUGH` [`00acb434`](#insn-00acb434) → [`00acb438`](#insn-00acb438)
- ブロック [`00acb438`](#insn-00acb438) 範囲 `[['00acb438', '00acb43b']]`
  - `FALL_THROUGH` [`00acb438`](#insn-00acb438) → [`00acb43c`](#insn-00acb43c)
- ブロック [`00acb43c`](#insn-00acb43c) 範囲 `[['00acb43c', '00acb43f']]`
  - `FALL_THROUGH` [`00acb43c`](#insn-00acb43c) → [`00acb440`](#insn-00acb440)
- ブロック [`00acb440`](#insn-00acb440) 範囲 `[['00acb440', '00acb447']]`
  - `CONDITIONAL_JUMP` [`00acb444`](#insn-00acb444) → [`00acb450`](#insn-00acb450)
  - `FALL_THROUGH` [`00acb444`](#insn-00acb444) → [`00acb448`](#insn-00acb448)
- ブロック [`00acb448`](#insn-00acb448) 範囲 `[['00acb448', '00acb44f']]`
  - `FALL_THROUGH` [`00acb44c`](#insn-00acb44c) → [`00acb450`](#insn-00acb450)
- ブロック [`00acb450`](#insn-00acb450) 範囲 `[['00acb450', '00acb473']]`
  - `CONDITIONAL_JUMP` [`00acb470`](#insn-00acb470) → [`00acb4a4`](#insn-00acb4a4)
  - `FALL_THROUGH` [`00acb470`](#insn-00acb470) → [`00acb474`](#insn-00acb474)
- ブロック [`00acb474`](#insn-00acb474) 範囲 `[['00acb474', '00acb4a3']]`
  - `FALL_THROUGH` [`00acb4a0`](#insn-00acb4a0) → [`00acb4a4`](#insn-00acb4a4)
- ブロック [`00acb4a4`](#insn-00acb4a4) 範囲 `[['00acb4a4', '00acb4cf']]`
  - `CONDITIONAL_JUMP` [`00acb4cc`](#insn-00acb4cc) → [`00acb500`](#insn-00acb500)
  - `FALL_THROUGH` [`00acb4cc`](#insn-00acb4cc) → [`00acb4d0`](#insn-00acb4d0)
- ブロック [`00acb4d0`](#insn-00acb4d0) 範囲 `[['00acb4d0', '00acb4d3']]`
  - `FALL_THROUGH` [`00acb4d0`](#insn-00acb4d0) → [`00acb4d4`](#insn-00acb4d4)
- ブロック [`00acb4d4`](#insn-00acb4d4) 範囲 `[['00acb4d4', '00acb4ff']]`
  - `FALL_THROUGH` [`00acb4fc`](#insn-00acb4fc) → [`00acb500`](#insn-00acb500)
- ブロック [`00acb500`](#insn-00acb500) 範囲 `[['00acb500', '00acb52b']]`
  - `CONDITIONAL_JUMP` [`00acb528`](#insn-00acb528) → [`00acb55c`](#insn-00acb55c)
  - `FALL_THROUGH` [`00acb528`](#insn-00acb528) → [`00acb52c`](#insn-00acb52c)
- ブロック [`00acb52c`](#insn-00acb52c) 範囲 `[['00acb52c', '00acb55b']]`
  - `FALL_THROUGH` [`00acb558`](#insn-00acb558) → [`00acb55c`](#insn-00acb55c)
- ブロック [`00acb55c`](#insn-00acb55c) 範囲 `[['00acb55c', '00acb577']]`
  - `FALL_THROUGH` [`00acb574`](#insn-00acb574) → [`00acb578`](#insn-00acb578)
- ブロック [`00acb578`](#insn-00acb578) 範囲 `[['00acb578', '00acb587']]`
  - `CONDITIONAL_JUMP` [`00acb584`](#insn-00acb584) → [`00acb5b8`](#insn-00acb5b8)
  - `FALL_THROUGH` [`00acb584`](#insn-00acb584) → [`00acb588`](#insn-00acb588)
- ブロック [`00acb588`](#insn-00acb588) 範囲 `[['00acb588', '00acb5b7']]`
  - `FALL_THROUGH` [`00acb5b4`](#insn-00acb5b4) → [`00acb5b8`](#insn-00acb5b8)
- ブロック [`00acb5b8`](#insn-00acb5b8) 範囲 `[['00acb5b8', '00acb5c3']]`
  - `FALL_THROUGH` [`00acb5c0`](#insn-00acb5c0) → [`00acb5c4`](#insn-00acb5c4)
- ブロック [`00acb5c4`](#insn-00acb5c4) 範囲 `[['00acb5c4', '00acb5cf']]`
  - `CONDITIONAL_JUMP` [`00acb5cc`](#insn-00acb5cc) → [`00acb7c4`](#insn-00acb7c4)
  - `FALL_THROUGH` [`00acb5cc`](#insn-00acb5cc) → [`00acb5d0`](#insn-00acb5d0)
- ブロック [`00acb5d0`](#insn-00acb5d0) 範囲 `[['00acb5d0', '00acb6db']]`
  - `FALL_THROUGH` [`00acb6d8`](#insn-00acb6d8) → [`00acb6dc`](#insn-00acb6dc)
- ブロック [`00acb6dc`](#insn-00acb6dc) 範囲 `[['00acb6dc', '00acb723']]`
  - `CONDITIONAL_JUMP` [`00acb720`](#insn-00acb720) → [`00acb7c4`](#insn-00acb7c4)
  - `FALL_THROUGH` [`00acb720`](#insn-00acb720) → [`00acb724`](#insn-00acb724)
- ブロック [`00acb724`](#insn-00acb724) 範囲 `[['00acb724', '00acb737']]`
  - `CONDITIONAL_JUMP` [`00acb734`](#insn-00acb734) → [`00acb7c4`](#insn-00acb7c4)
  - `FALL_THROUGH` [`00acb734`](#insn-00acb734) → [`00acb738`](#insn-00acb738)
- ブロック [`00acb738`](#insn-00acb738) 範囲 `[['00acb738', '00acb747']]`
  - `CONDITIONAL_JUMP` [`00acb744`](#insn-00acb744) → [`00acb7c4`](#insn-00acb7c4)
  - `FALL_THROUGH` [`00acb744`](#insn-00acb744) → [`00acb748`](#insn-00acb748)
- ブロック [`00acb748`](#insn-00acb748) 範囲 `[['00acb748', '00acb7a7']]`
  - `FALL_THROUGH` [`00acb7a4`](#insn-00acb7a4) → [`00acb7a8`](#insn-00acb7a8)
- ブロック [`00acb7a8`](#insn-00acb7a8) 範囲 `[['00acb7a8', '00acb7ab']]`
  - `FALL_THROUGH` [`00acb7a8`](#insn-00acb7a8) → [`00acb7ac`](#insn-00acb7ac)
- ブロック [`00acb7ac`](#insn-00acb7ac) 範囲 `[['00acb7ac', '00acb7c3']]`
  - `FALL_THROUGH` [`00acb7c0`](#insn-00acb7c0) → [`00acb7c4`](#insn-00acb7c4)
- ブロック [`00acb7c4`](#insn-00acb7c4) 範囲 `[['00acb7c4', '00acb7cb']]`
  - `CONDITIONAL_JUMP` [`00acb7c8`](#insn-00acb7c8) → [`00acb830`](#insn-00acb830)
  - `FALL_THROUGH` [`00acb7c8`](#insn-00acb7c8) → [`00acb7cc`](#insn-00acb7cc)
- ブロック [`00acb7cc`](#insn-00acb7cc) 範囲 `[['00acb7cc', '00acb82f']]`
- ブロック [`00acb830`](#insn-00acb830) 範囲 `[['00acb830', '00acb83b']]`
  - `FALL_THROUGH` [`00acb838`](#insn-00acb838) → [`00acb83c`](#insn-00acb83c)
- ブロック [`00acb83c`](#insn-00acb83c) 範囲 `[['00acb83c', '00acb84b']]`

## 命令位置別の参照

- [`00acb2dc`](#insn-00acb2dc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb2e0`](#insn-00acb2e0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb2e4`](#insn-00acb2e4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb2e8`](#insn-00acb2e8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb2ec`](#insn-00acb2ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb2f0`](#insn-00acb2f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb324`](#insn-00acb324) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb334`](#insn-00acb334) → `0035def8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00acb33c`](#insn-00acb33c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb348`](#insn-00acb348) → [`0046f024`](../0046f/0046f024.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046f024` · 推定シンボル `None` · 推定型 `None`
- [`00acb360`](#insn-00acb360) → [`0046a4f4`](../0046a/0046a4f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a4f4` · 推定シンボル `None` · 推定型 `None`
- [`00acb36c`](#insn-00acb36c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb374`](#insn-00acb374) → `00361498`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb37c`](#insn-00acb37c) → `00ca0540`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acb394`](#insn-00acb394) → `00ca9500`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb3fc`](#insn-00acb3fc) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb400`](#insn-00acb400) → `00361498`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb408`](#insn-00acb408) → [`00acb5c4`](#insn-00acb5c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb418`](#insn-00acb418) → [`00acb424`](#insn-00acb424) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb428`](#insn-00acb428) → [`00acb430`](#insn-00acb430) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb434`](#insn-00acb434) → [`00acb440`](#insn-00acb440) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb444`](#insn-00acb444) → [`00acb450`](#insn-00acb450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb464`](#insn-00acb464) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb470`](#insn-00acb470) → [`00acb4a4`](#insn-00acb4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb478`](#insn-00acb478) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb4a0`](#insn-00acb4a0) → [`0046ada4`](../0046a/0046ada4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ada4` · 推定シンボル `None` · 推定型 `None`
- [`00acb4c4`](#insn-00acb4c4) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb4cc`](#insn-00acb4cc) → [`00acb500`](#insn-00acb500) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb4d4`](#insn-00acb4d4) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb4fc`](#insn-00acb4fc) → [`0046ada4`](../0046a/0046ada4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ada4` · 推定シンボル `None` · 推定型 `None`
- [`00acb520`](#insn-00acb520) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb528`](#insn-00acb528) → [`00acb55c`](#insn-00acb55c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb530`](#insn-00acb530) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb558`](#insn-00acb558) → [`0046ada4`](../0046a/0046ada4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ada4` · 推定シンボル `None` · 推定型 `None`
- [`00acb57c`](#insn-00acb57c) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acb584`](#insn-00acb584) → [`00acb5b8`](#insn-00acb5b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb58c`](#insn-00acb58c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb5b4`](#insn-00acb5b4) → [`0046ada4`](../0046a/0046ada4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ada4` · 推定シンボル `None` · 推定型 `None`
- [`00acb5c4`](#insn-00acb5c4) → `0036149c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb5cc`](#insn-00acb5cc) → [`00acb7c4`](#insn-00acb7c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb5d8`](#insn-00acb5d8) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb5dc`](#insn-00acb5dc) → `003614a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb5f0`](#insn-00acb5f0) → [`0046ff14`](../0046f/0046ff14.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ff14` · 推定シンボル `None` · 推定型 `None`
- [`00acb620`](#insn-00acb620) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb62c`](#insn-00acb62c) → [`00b33108`](../00b33/00b33108.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b33108` · 推定シンボル `None` · 推定型 `None`
- [`00acb634`](#insn-00acb634) → `003614d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_003614d4` · 推定型 `dword`
- [`00acb63c`](#insn-00acb63c) → `00ca04f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acb648`](#insn-00acb648) → `00ca94d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb65c`](#insn-00acb65c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb670`](#insn-00acb670) → `003614d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_003614d4` · 推定型 `dword`
- [`00acb680`](#insn-00acb680) → `00ca94d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6a0`](#insn-00acb6a0) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb6ac`](#insn-00acb6ac) → [`00b32930`](../00b32/00b32930.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b32930` · 推定シンボル `None` · 推定型 `None`
- [`00acb6b0`](#insn-00acb6b0) → `003614d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_003614d4` · 推定型 `dword`
- [`00acb6c0`](#insn-00acb6c0) → `00ca94d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb6d4`](#insn-00acb6d4) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb6dc`](#insn-00acb6dc) → `003614d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `fde_003614d4` · 推定型 `dword`
- [`00acb6f0`](#insn-00acb6f0) → `00ca94d4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb714`](#insn-00acb714) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb71c`](#insn-00acb71c) → [`0085d444`](../0085d/0085d444.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0085d444` · 推定シンボル `None` · 推定型 `None`
- [`00acb720`](#insn-00acb720) → [`00acb7c4`](#insn-00acb7c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb724`](#insn-00acb724) → `003614ac`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb724`](#insn-00acb724) → `003614b0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb728`](#insn-00acb728) → `003614b4`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb728`](#insn-00acb728) → `003614b8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb730`](#insn-00acb730) → [`009e12a4`](../009e1/009e12a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e12a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb734`](#insn-00acb734) → [`00acb7c4`](#insn-00acb7c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb740`](#insn-00acb740) → `0035c560`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00acb744`](#insn-00acb744) → [`00acb7c4`](#insn-00acb7c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb750`](#insn-00acb750) → [`00b33108`](../00b33/00b33108.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b33108` · 推定シンボル `None` · 推定型 `None`
- [`00acb75c`](#insn-00acb75c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb760`](#insn-00acb760) → `003614a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[51]`
- [`00acb7c0`](#insn-00acb7c0) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00acb7c8`](#insn-00acb7c8) → [`00acb830`](#insn-00acb830) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb7d0`](#insn-00acb7d0) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acb7e4`](#insn-00acb7e4) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`00acb7f8`](#insn-00acb7f8) → [`00b32930`](../00b32/00b32930.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b32930` · 推定シンボル `None` · 推定型 `None`
- [`00acb814`](#insn-00acb814) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb818`](#insn-00acb818) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb81c`](#insn-00acb81c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb820`](#insn-00acb820) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb824`](#insn-00acb824) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb82c`](#insn-00acb82c) → [`0077e140`](../0077e/0077e140.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0077e140` · 推定シンボル `None` · 推定型 `None`
- [`00acb830`](#insn-00acb830) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb834`](#insn-00acb834) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb838`](#insn-00acb838) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb83c`](#insn-00acb83c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acb840`](#insn-00acb840) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acb2dc`](#insn-00acb2dc)

~~~json
{
  "source": "00acb2dc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb2e0`](#insn-00acb2e0)

~~~json
{
  "source": "00acb2e0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb2e4`](#insn-00acb2e4)

~~~json
{
  "source": "00acb2e4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb2e8`](#insn-00acb2e8)

~~~json
{
  "source": "00acb2e8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb2ec`](#insn-00acb2ec)

~~~json
{
  "source": "00acb2ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb2f0`](#insn-00acb2f0)

~~~json
{
  "source": "00acb2f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb324`](#insn-00acb324)

~~~json
{
  "source": "00acb324",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb334`](#insn-00acb334)

~~~json
{
  "source": "00acb334",
  "target": "0035def8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035def8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "788f0100",
  "capture_start": "0035def8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb33c`](#insn-00acb33c)

~~~json
{
  "source": "00acb33c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb348`](#insn-00acb348)

~~~json
{
  "source": "00acb348",
  "target": "0046f024",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb360`](#insn-00acb360)

~~~json
{
  "source": "00acb360",
  "target": "0046a4f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb36c`](#insn-00acb36c)

~~~json
{
  "source": "00acb36c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb374`](#insn-00acb374)

~~~json
{
  "source": "00acb374",
  "target": "00361498",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 11,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb37c`](#insn-00acb37c)

~~~json
{
  "source": "00acb37c",
  "target": "00ca0540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0540",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb394`](#insn-00acb394)

~~~json
{
  "source": "00acb394",
  "target": "00ca9500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb3fc`](#insn-00acb3fc)

~~~json
{
  "source": "00acb3fc",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb400`](#insn-00acb400)

~~~json
{
  "source": "00acb400",
  "target": "00361498",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 11,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb408`](#insn-00acb408)

~~~json
{
  "source": "00acb408",
  "target": "00acb5c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb418`](#insn-00acb418)

~~~json
{
  "source": "00acb418",
  "target": "00acb424",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb428`](#insn-00acb428)

~~~json
{
  "source": "00acb428",
  "target": "00acb430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb434`](#insn-00acb434)

~~~json
{
  "source": "00acb434",
  "target": "00acb440",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb444`](#insn-00acb444)

~~~json
{
  "source": "00acb444",
  "target": "00acb450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb464`](#insn-00acb464)

~~~json
{
  "source": "00acb464",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb470`](#insn-00acb470)

~~~json
{
  "source": "00acb470",
  "target": "00acb4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb478`](#insn-00acb478)

~~~json
{
  "source": "00acb478",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb4a0`](#insn-00acb4a0)

~~~json
{
  "source": "00acb4a0",
  "target": "0046ada4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb4c4`](#insn-00acb4c4)

~~~json
{
  "source": "00acb4c4",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb4cc`](#insn-00acb4cc)

~~~json
{
  "source": "00acb4cc",
  "target": "00acb500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb4d4`](#insn-00acb4d4)

~~~json
{
  "source": "00acb4d4",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb4fc`](#insn-00acb4fc)

~~~json
{
  "source": "00acb4fc",
  "target": "0046ada4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb520`](#insn-00acb520)

~~~json
{
  "source": "00acb520",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb528`](#insn-00acb528)

~~~json
{
  "source": "00acb528",
  "target": "00acb55c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb530`](#insn-00acb530)

~~~json
{
  "source": "00acb530",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb558`](#insn-00acb558)

~~~json
{
  "source": "00acb558",
  "target": "0046ada4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb57c`](#insn-00acb57c)

~~~json
{
  "source": "00acb57c",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb584`](#insn-00acb584)

~~~json
{
  "source": "00acb584",
  "target": "00acb5b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb58c`](#insn-00acb58c)

~~~json
{
  "source": "00acb58c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb5b4`](#insn-00acb5b4)

~~~json
{
  "source": "00acb5b4",
  "target": "0046ada4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb5c4`](#insn-00acb5c4)

~~~json
{
  "source": "00acb5c4",
  "target": "0036149c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 15,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb5cc`](#insn-00acb5cc)

~~~json
{
  "source": "00acb5cc",
  "target": "00acb7c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb5d8`](#insn-00acb5d8)

~~~json
{
  "source": "00acb5d8",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb5dc`](#insn-00acb5dc)

~~~json
{
  "source": "00acb5dc",
  "target": "003614a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 19,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb5f0`](#insn-00acb5f0)

~~~json
{
  "source": "00acb5f0",
  "target": "0046ff14",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb620`](#insn-00acb620)

~~~json
{
  "source": "00acb620",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb62c`](#insn-00acb62c)

~~~json
{
  "source": "00acb62c",
  "target": "00b33108",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb634`](#insn-00acb634)

~~~json
{
  "source": "00acb634",
  "target": "003614d4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003614d4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "28000000",
  "capture_start": "003614d4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb63c`](#insn-00acb63c)

~~~json
{
  "source": "00acb63c",
  "target": "00ca04f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca04f8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acb648`](#insn-00acb648)

~~~json
{
  "source": "00acb648",
  "target": "00ca94d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb65c`](#insn-00acb65c)

~~~json
{
  "source": "00acb65c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb670`](#insn-00acb670)

~~~json
{
  "source": "00acb670",
  "target": "003614d4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003614d4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "28000000",
  "capture_start": "003614d4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb680`](#insn-00acb680)

~~~json
{
  "source": "00acb680",
  "target": "00ca94d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6a0`](#insn-00acb6a0)

~~~json
{
  "source": "00acb6a0",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6ac`](#insn-00acb6ac)

~~~json
{
  "source": "00acb6ac",
  "target": "00b32930",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6b0`](#insn-00acb6b0)

~~~json
{
  "source": "00acb6b0",
  "target": "003614d4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003614d4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "28000000",
  "capture_start": "003614d4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb6c0`](#insn-00acb6c0)

~~~json
{
  "source": "00acb6c0",
  "target": "00ca94d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb6d4`](#insn-00acb6d4)

~~~json
{
  "source": "00acb6d4",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb6dc`](#insn-00acb6dc)

~~~json
{
  "source": "00acb6dc",
  "target": "003614d4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003614d4",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "28000000",
  "capture_start": "003614d4",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb6f0`](#insn-00acb6f0)

~~~json
{
  "source": "00acb6f0",
  "target": "00ca94d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb714`](#insn-00acb714)

~~~json
{
  "source": "00acb714",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb71c`](#insn-00acb71c)

~~~json
{
  "source": "00acb71c",
  "target": "0085d444",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb720`](#insn-00acb720)

~~~json
{
  "source": "00acb720",
  "target": "00acb7c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb724`](#insn-00acb724)

~~~json
{
  "source": "00acb724",
  "target": "003614ac",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 31,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb724`](#insn-00acb724)

~~~json
{
  "source": "00acb724",
  "target": "003614b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 35,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb728`](#insn-00acb728)

~~~json
{
  "source": "00acb728",
  "target": "003614b4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 39,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb728`](#insn-00acb728)

~~~json
{
  "source": "00acb728",
  "target": "003614b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 43,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb730`](#insn-00acb730)

~~~json
{
  "source": "00acb730",
  "target": "009e12a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb734`](#insn-00acb734)

~~~json
{
  "source": "00acb734",
  "target": "00acb7c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb740`](#insn-00acb740)

~~~json
{
  "source": "00acb740",
  "target": "0035c560",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c560",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "ac6c2000",
  "capture_start": "0035c560",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acb744`](#insn-00acb744)

~~~json
{
  "source": "00acb744",
  "target": "00acb7c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb750`](#insn-00acb750)

~~~json
{
  "source": "00acb750",
  "target": "00b33108",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb75c`](#insn-00acb75c)

~~~json
{
  "source": "00acb75c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb760`](#insn-00acb760)

~~~json
{
  "source": "00acb760",
  "target": "003614a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036148d",
  "offset": 19,
  "size": 51,
  "datatype": "byte[51]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c0a0318010c1f304c0e00d3d4d5",
  "capture_start": "0036148d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00acb7c0`](#insn-00acb7c0)

~~~json
{
  "source": "00acb7c0",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7c8`](#insn-00acb7c8)

~~~json
{
  "source": "00acb7c8",
  "target": "00acb830",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb7d0`](#insn-00acb7d0)

~~~json
{
  "source": "00acb7d0",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7e4`](#insn-00acb7e4)

~~~json
{
  "source": "00acb7e4",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb7f8`](#insn-00acb7f8)

~~~json
{
  "source": "00acb7f8",
  "target": "00b32930",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb814`](#insn-00acb814)

~~~json
{
  "source": "00acb814",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb818`](#insn-00acb818)

~~~json
{
  "source": "00acb818",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb81c`](#insn-00acb81c)

~~~json
{
  "source": "00acb81c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb820`](#insn-00acb820)

~~~json
{
  "source": "00acb820",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb824`](#insn-00acb824)

~~~json
{
  "source": "00acb824",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb82c`](#insn-00acb82c)

~~~json
{
  "source": "00acb82c",
  "target": "0077e140",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acb830`](#insn-00acb830)

~~~json
{
  "source": "00acb830",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb834`](#insn-00acb834)

~~~json
{
  "source": "00acb834",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb838`](#insn-00acb838)

~~~json
{
  "source": "00acb838",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb83c`](#insn-00acb83c)

~~~json
{
  "source": "00acb83c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acb840`](#insn-00acb840)

~~~json
{
  "source": "00acb840",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

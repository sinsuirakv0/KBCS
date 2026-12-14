# 00baf9ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bac070`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac070.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-80150314853aa6cdda4323d3d84c5a2f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baf9ac",
  "name": "_ZNSt6__ndk16vectorINS_4pairIN11flatbuffers5ValueEPNS2_8FieldDefEEENS_9allocatorIS6_EEE21__push_back_slow_pathIS6_EEvOT_",
  "size": 432,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2e936d94af4235b08dd907d0e3be35ec0b9e60c3d2c359703871efa2c9ddc194",
  "source_text_sha256": "2e936d94af4235b08dd907d0e3be35ec0b9e60c3d2c359703871efa2c9ddc194",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baf9ac",
        "00bafb5b"
      ]
    ],
    "bytes_sha256": "7ac553427fe3353506f6dc3dc7c5ed560137ed0399c1af759040ea4193a0ed82",
    "instruction_count": 108,
    "instruction_bytes": 432,
    "body_bytes": 432,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61c90](../00c61/00c61c90.md)

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5fd90](../00c5f/00c5fd90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4549 bytes

~~~c

void _ZNSt6__ndk16vectorINS_4pairIN11flatbuffers5ValueEPNS2_8FieldDefEEENS_9allocatorIS6_EEE21__push_back_slow_pathIS6_EEvOT_
               (long *param_1,undefined8 *param_2)

{
  ulong uVar1;
  undefined8 *puVar2;
  void *pvVar3;
  long lVar4;
  undefined8 *puVar5;
  long lVar6;
  ulong uVar7;
  void *pvVar8;
  long lVar9;
  void *__ptr;
  ulong uVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  undefined8 uVar13;
  
                    /* try { // try from 00baf9b0 to 00caf9bb has its CatchHandler @ 00bb0064 */
                    /* try { // try from 00baf9d0 to 00caf9db has its CatchHandler @ 00bb003c */
  lVar4 = param_1[1] - *param_1 >> 3;
  uVar10 = 0x38e38e38e38e38e;
  uVar1 = lVar4 * -0x71c71c71c71c71c7 + 1;
  if (0x38e38e38e38e38e < uVar1) {
                    /* WARNING: Subroutine does not return */
    abort();
  }
                    /* try { // try from 00baf9fc to 00cafa07 has its CatchHandler @ 00bb002c */
  lVar6 = param_1[2] - *param_1 >> 3;
                    /* try { // try from 00bafa20 to 00cafa2b has its CatchHandler @ 00bb0028 */
  if ((ulong)(lVar6 * -0x71c71c71c71c71c7) < 0x1c71c71c71c71c7) {
    uVar7 = lVar6 * 0x1c71c71c71c71c72;
    uVar10 = uVar1;
    if (uVar1 <= uVar7) {
      uVar10 = uVar7;
    }
    if (uVar10 == 0) {
      lVar6 = 0;
      goto LAB_00bafa44;
    }
  }
  lVar6 = _Znwm(uVar10 * 0x48);
LAB_00bafa44:
  uVar11 = *param_2;
  uVar13 = param_2[3];
  uVar12 = param_2[2];
                    /* try { // try from 00bafa4c to 00cafa57 has its CatchHandler @ 00bb0000 */
  puVar5 = (undefined8 *)(lVar6 + lVar4 * 8);
  puVar5[1] = param_2[1];
  *puVar5 = uVar11;
  puVar5[3] = uVar13;
  puVar5[2] = uVar12;
  uVar12 = param_2[5];
  uVar11 = param_2[4];
  puVar5[6] = param_2[6];
  puVar5[5] = uVar12;
  puVar5[4] = uVar11;
  param_2[5] = 0;
  param_2[6] = 0;
                    /* try { // try from 00bafa70 to 00cafa7b has its CatchHandler @ 00bafffc */
  param_2[4] = 0;
  *(undefined2 *)(puVar5 + 7) = *(undefined2 *)(param_2 + 7);
  puVar5[8] = param_2[8];
  pvVar8 = (void *)*param_1;
  pvVar3 = (void *)param_1[1];
  puVar2 = puVar5 + 9;
  __ptr = pvVar8;
  if (pvVar3 != pvVar8) {
    lVar4 = 0;
    do {
                    /* try { // try from 00bafa9c to 00cafaa7 has its CatchHandler @ 00baffec */
      uVar11 = *(undefined8 *)((long)pvVar3 + lVar4 + -0x38);
      uVar13 = *(undefined8 *)((long)pvVar3 + lVar4 + -0x40);
      uVar12 = *(undefined8 *)((long)pvVar3 + lVar4 + -0x48);
      lVar9 = lVar4 + -0x48;
      *(undefined8 *)((long)puVar5 + lVar4 + -0x30) = *(undefined8 *)((long)pvVar3 + lVar4 + -0x30);
      *(undefined8 *)((long)puVar5 + lVar4 + -0x38) = uVar11;
      *(undefined8 *)((long)puVar5 + lVar4 + -0x40) = uVar13;
      *(undefined8 *)((long)puVar5 + lVar4 + -0x48) = uVar12;
      uVar12 = *(undefined8 *)((long)pvVar3 + lVar4 + -0x20);
      uVar11 = *(undefined8 *)((long)pvVar3 + lVar4 + -0x28);
                    /* try { // try from 00bafac0 to 00cafacb has its CatchHandler @ 00baffc4 */
      *(undefined8 *)((long)puVar5 + lVar4 + -0x18) = *(undefined8 *)((long)pvVar3 + lVar4 + -0x18);
      *(undefined8 *)((long)puVar5 + lVar4 + -0x20) = uVar12;
      *(undefined8 *)((long)puVar5 + lVar4 + -0x28) = uVar11;
      *(undefined8 *)((long)pvVar3 + lVar4 + -0x20) = 0;
      *(undefined8 *)((long)pvVar3 + lVar4 + -0x18) = 0;
      *(undefined8 *)((long)pvVar3 + lVar4 + -0x28) = 0;
      *(undefined2 *)((long)puVar5 + lVar4 + -0x10) = *(undefined2 *)((long)pvVar3 + lVar4 + -0x10);
      *(undefined8 *)((long)puVar5 + lVar4 + -8) = *(undefined8 *)((long)pvVar3 + lVar4 + -8);
      lVar4 = lVar9;
    } while ((long)pvVar8 - (long)pvVar3 != lVar9);
    pvVar8 = (void *)param_1[1];
    puVar5 = (undefined8 *)((long)puVar5 + lVar9);
    __ptr = (void *)*param_1;
                    /* try { // try from 00bafaec to 00cafaf7 has its CatchHandler @ 00baffb4 */
  }
  *param_1 = (long)puVar5;
  param_1[1] = (long)puVar2;
  param_1[2] = lVar6 + uVar10 * 0x48;
  while (pvVar3 = pvVar8, pvVar3 != __ptr) {
    pvVar8 = (void *)((long)pvVar3 + -0x48);
    if ((*(byte *)((long)pvVar3 + -0x28) & 1) != 0) {
                    /* try { // try from 00bafb34 to 00cafba3 has its CatchHandler @ 00bb0658 */
      _ZdlPv(*(void **)((long)pvVar3 + -0x18));
    }
  }
  if (__ptr != (void *)0x0) {
                    /* try { // try from 00bafb08 to 00cafb13 has its CatchHandler @ 00baffb0 */
                    /* try { // try from 00bafb14 to 00cafb33 has its CatchHandler @ 00bb0408 */
    _ZdlPv(__ptr);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baf9ac"></a> `00baf9ac` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00baf9b0"></a> `00baf9b0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baf9b4"></a> `00baf9b4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baf9b8"></a> `00baf9b8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00baf9bc"></a> `00baf9bc` | `09 20 40 a9` | ldp x9,x8,[x0] | `FALL_THROUGH`
<a id="insn-00baf9c0"></a> `00baf9c0` | `2a c7 91 d2` | mov x10,#0x8e39 | `FALL_THROUGH`
<a id="insn-00baf9c4"></a> `00baf9c4` | `6a 1c a7 f2` | movk x10,#0x38e3, LSL #16 | `FALL_THROUGH`
<a id="insn-00baf9c8"></a> `00baf9c8` | `d5 71 9c d2` | mov x21,#0xe38e | `FALL_THROUGH`
<a id="insn-00baf9cc"></a> `00baf9cc` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00baf9d0"></a> `00baf9d0` | `ca 71 dc f2` | movk x10,#0xe38e, LSL #32 | `FALL_THROUGH`
<a id="insn-00baf9d4"></a> `00baf9d4` | `15 c7 b1 f2` | movk x21,#0x8e38, LSL #16 | `FALL_THROUGH`
<a id="insn-00baf9d8"></a> `00baf9d8` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00baf9dc"></a> `00baf9dc` | `0a c7 f1 f2` | movk x10,#0x8e38, LSL #48 | `FALL_THROUGH`
<a id="insn-00baf9e0"></a> `00baf9e0` | `75 1c c7 f2` | movk x21,#0x38e3, LSL #32 | `FALL_THROUGH`
<a id="insn-00baf9e4"></a> `00baf9e4` | `16 7d 0a 9b` | mul x22,x8,x10 | `FALL_THROUGH`
<a id="insn-00baf9e8"></a> `00baf9e8` | `d5 71 e0 f2` | movk x21,#0x38e, LSL #48 | `FALL_THROUGH`
<a id="insn-00baf9ec"></a> `00baf9ec` | `c8 06 00 91` | add x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00baf9f0"></a> `00baf9f0` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00baf9f4"></a> `00baf9f4` | `28 0b 00 54` | b.hi 0x00bafb58 | `CONDITIONAL_JUMP`
<a id="insn-00baf9f8"></a> `00baf9f8` | `0b 08 40 f9` | ldr x11,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00baf9fc"></a> `00baf9fc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bafa00"></a> `00bafa00` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bafa04"></a> `00bafa04` | `69 01 09 cb` | sub x9,x11,x9 | `FALL_THROUGH`
<a id="insn-00bafa08"></a> `00bafa08` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bafa0c"></a> `00bafa0c` | `29 7d 0a 9b` | mul x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00bafa10"></a> `00bafa10` | `ca 38 8e d2` | mov x10,#0x71c6 | `FALL_THROUGH`
<a id="insn-00bafa14"></a> `00bafa14` | `8a e3 b8 f2` | movk x10,#0xc71c, LSL #16 | `FALL_THROUGH`
<a id="insn-00bafa18"></a> `00bafa18` | `2a 8e c3 f2` | movk x10,#0x1c71, LSL #32 | `FALL_THROUGH`
<a id="insn-00bafa1c"></a> `00bafa1c` | `ea 38 e0 f2` | movk x10,#0x1c7, LSL #48 | `FALL_THROUGH`
<a id="insn-00bafa20"></a> `00bafa20` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00bafa24"></a> `00bafa24` | `a8 00 00 54` | b.hi 0x00bafa38 | `CONDITIONAL_JUMP`
<a id="insn-00bafa28"></a> `00bafa28` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bafa2c"></a> `00bafa2c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bafa30"></a> `00bafa30` | `15 31 89 9a` | csel x21,x8,x9,cc | `FALL_THROUGH`
<a id="insn-00bafa34"></a> `00bafa34` | `f5 08 00 b4` | cbz x21,0x00bafb50 | `CONDITIONAL_JUMP`
<a id="insn-00bafa38"></a> `00bafa38` | `a8 0e 15 8b` | add x8,x21,x21, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bafa3c"></a> `00bafa3c` | `00 f1 7d d3` | lsl x0,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bafa40"></a> `00bafa40` | `28 b4 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bafa44"></a> `00bafa44` | `80 06 40 ad` | ldp q0,q1,[x20] | `FALL_THROUGH`
<a id="insn-00bafa48"></a> `00bafa48` | `09 09 80 52` | mov w9,#0x48 | `FALL_THROUGH`
<a id="insn-00bafa4c"></a> `00bafa4c` | `c8 02 09 9b` | madd x8,x22,x9,x0 | `FALL_THROUGH`
<a id="insn-00bafa50"></a> `00bafa50` | `a9 02 09 9b` | madd x9,x21,x9,x0 | `FALL_THROUGH`
<a id="insn-00bafa54"></a> `00bafa54` | `00 05 00 ad` | stp q0,q1,[x8] | `FALL_THROUGH`
<a id="insn-00bafa58"></a> `00bafa58` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bafa5c"></a> `00bafa5c` | `80 0a c0 3d` | ldr q0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00bafa60"></a> `00bafa60` | `0a 19 00 f9` | str x10,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bafa64"></a> `00bafa64` | `00 09 80 3d` | str q0,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00bafa68"></a> `00bafa68` | `8a 72 40 79` | ldrh w10,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bafa6c"></a> `00bafa6c` | `9f fe 02 a9` | stp xzr,xzr,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bafa70"></a> `00bafa70` | `9f 12 00 f9` | str xzr,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00bafa74"></a> `00bafa74` | `0a 71 00 79` | strh w10,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bafa78"></a> `00bafa78` | `8a 22 40 f9` | ldr x10,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bafa7c"></a> `00bafa7c` | `0a 21 00 f9` | str x10,[x8, #0x40] | `FALL_THROUGH`
<a id="insn-00bafa80"></a> `00bafa80` | `6b 36 40 a9` | ldp x11,x13,[x19] | `FALL_THROUGH`
<a id="insn-00bafa84"></a> `00bafa84` | `0a 21 01 91` | add x10,x8,#0x48 | `FALL_THROUGH`
<a id="insn-00bafa88"></a> `00bafa88` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bafa8c"></a> `00bafa8c` | `20 03 00 54` | b.eq 0x00bafaf0 | `CONDITIONAL_JUMP`
<a id="insn-00bafa90"></a> `00bafa90` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-00bafa94"></a> `00bafa94` | `6b 01 0d cb` | sub x11,x11,x13 | `FALL_THROUGH`
<a id="insn-00bafa98"></a> `00bafa98` | `ae 01 0c 8b` | add x14,x13,x12 | `FALL_THROUGH`
<a id="insn-00bafa9c"></a> `00bafa9c` | `c0 81 dc 3c` | ldur q0,[x14, #-0x38] | `FALL_THROUGH`
<a id="insn-00bafaa0"></a> `00bafaa0` | `c1 81 db 3c` | ldur q1,[x14, #-0x48] | `FALL_THROUGH`
<a id="insn-00bafaa4"></a> `00bafaa4` | `0f 01 0c 8b` | add x15,x8,x12 | `FALL_THROUGH`
<a id="insn-00bafaa8"></a> `00bafaa8` | `8c 21 01 d1` | sub x12,x12,#0x48 | `FALL_THROUGH`
<a id="insn-00bafaac"></a> `00bafaac` | `e0 81 9c 3c` | stur q0,[x15, #-0x38] | `FALL_THROUGH`
<a id="insn-00bafab0"></a> `00bafab0` | `e1 81 9b 3c` | stur q1,[x15, #-0x48] | `FALL_THROUGH`
<a id="insn-00bafab4"></a> `00bafab4` | `d0 81 5e f8` | ldur x16,[x14, #-0x18] | `FALL_THROUGH`
<a id="insn-00bafab8"></a> `00bafab8` | `c0 81 dd 3c` | ldur q0,[x14, #-0x28] | `FALL_THROUGH`
<a id="insn-00bafabc"></a> `00bafabc` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bafac0"></a> `00bafac0` | `f0 81 1e f8` | stur x16,[x15, #-0x18] | `FALL_THROUGH`
<a id="insn-00bafac4"></a> `00bafac4` | `e0 81 9d 3c` | stur q0,[x15, #-0x28] | `FALL_THROUGH`
<a id="insn-00bafac8"></a> `00bafac8` | `d0 01 5f 78` | ldurh w16,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-00bafacc"></a> `00bafacc` | `df 7d 3e a9` | stp xzr,xzr,[x14, #-0x20] | `FALL_THROUGH`
<a id="insn-00bafad0"></a> `00bafad0` | `df 81 1d f8` | stur xzr,[x14, #-0x28] | `FALL_THROUGH`
<a id="insn-00bafad4"></a> `00bafad4` | `f0 01 1f 78` | sturh w16,[x15, #-0x10] | `FALL_THROUGH`
<a id="insn-00bafad8"></a> `00bafad8` | `ce 81 5f f8` | ldur x14,[x14, #-0x8] | `FALL_THROUGH`
<a id="insn-00bafadc"></a> `00bafadc` | `ee 81 1f f8` | stur x14,[x15, #-0x8] | `FALL_THROUGH`
<a id="insn-00bafae0"></a> `00bafae0` | `c1 fd ff 54` | b.ne 0x00bafa98 | `CONDITIONAL_JUMP`
<a id="insn-00bafae4"></a> `00bafae4` | `74 2e 40 a9` | ldp x20,x11,[x19] | `FALL_THROUGH`
<a id="insn-00bafae8"></a> `00bafae8` | `08 01 0c 8b` | add x8,x8,x12 | `FALL_THROUGH`
<a id="insn-00bafaec"></a> `00bafaec` | `02 00 00 14` | b 0x00bafaf4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafaf0"></a> `00bafaf0` | `f4 03 0b aa` | mov x20,x11 | `FALL_THROUGH`
<a id="insn-00bafaf4"></a> `00bafaf4` | `7f 01 14 eb` | cmp x11,x20 | `FALL_THROUGH`
<a id="insn-00bafaf8"></a> `00bafaf8` | `68 2a 00 a9` | stp x8,x10,[x19] | `FALL_THROUGH`
<a id="insn-00bafafc"></a> `00bafafc` | `69 0a 00 f9` | str x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bafb00"></a> `00bafb00` | `41 01 00 54` | b.ne 0x00bafb28 | `CONDITIONAL_JUMP`
<a id="insn-00bafb04"></a> `00bafb04` | `f4 01 00 b4` | cbz x20,0x00bafb40 | `CONDITIONAL_JUMP`
<a id="insn-00bafb08"></a> `00bafb08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bafb0c"></a> `00bafb0c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bafb10"></a> `00bafb10` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafb14"></a> `00bafb14` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bafb18"></a> `00bafb18` | `fa b3 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-00bafb1c"></a> `00bafb1c` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bafb20"></a> `00bafb20` | `eb 03 13 aa` | mov x11,x19 | `FALL_THROUGH`
<a id="insn-00bafb24"></a> `00bafb24` | `00 ff ff 54` | b.eq 0x00bafb04 | `CONDITIONAL_JUMP`
<a id="insn-00bafb28"></a> `00bafb28` | `68 81 5d 38` | ldurb w8,[x11, #-0x28] | `FALL_THROUGH`
<a id="insn-00bafb2c"></a> `00bafb2c` | `73 21 01 d1` | sub x19,x11,#0x48 | `FALL_THROUGH`
<a id="insn-00bafb30"></a> `00bafb30` | `68 ff 07 36` | tbz w8,#0x0,0x00bafb1c | `CONDITIONAL_JUMP`
<a id="insn-00bafb34"></a> `00bafb34` | `60 81 5e f8` | ldur x0,[x11, #-0x18] | `FALL_THROUGH`
<a id="insn-00bafb38"></a> `00bafb38` | `f2 b3 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bafb3c"></a> `00bafb3c` | `f8 ff ff 17` | b 0x00bafb1c | `UNCONDITIONAL_JUMP`
<a id="insn-00bafb40"></a> `00bafb40` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bafb44"></a> `00bafb44` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafb48"></a> `00bafb48` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bafb4c"></a> `00bafb4c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bafb50"></a> `00bafb50` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bafb54"></a> `00bafb54` | `bc ff ff 17` | b 0x00bafa44 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafb58"></a> `00bafb58` | `8e c0 02 94` | bl 0x00c5fd90 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00baf9ac`](#insn-00baf9ac) 範囲 `[['00baf9ac', '00baf9af']]`
  - `FALL_THROUGH` [`00baf9ac`](#insn-00baf9ac) → [`00baf9b0`](#insn-00baf9b0)
- ブロック [`00baf9b0`](#insn-00baf9b0) 範囲 `[['00baf9b0', '00baf9cf']]`
  - `FALL_THROUGH` [`00baf9cc`](#insn-00baf9cc) → [`00baf9d0`](#insn-00baf9d0)
- ブロック [`00baf9d0`](#insn-00baf9d0) 範囲 `[['00baf9d0', '00baf9f7']]`
  - `CONDITIONAL_JUMP` [`00baf9f4`](#insn-00baf9f4) → [`00bafb58`](#insn-00bafb58)
  - `FALL_THROUGH` [`00baf9f4`](#insn-00baf9f4) → [`00baf9f8`](#insn-00baf9f8)
- ブロック [`00baf9f8`](#insn-00baf9f8) 範囲 `[['00baf9f8', '00baf9fb']]`
  - `FALL_THROUGH` [`00baf9f8`](#insn-00baf9f8) → [`00baf9fc`](#insn-00baf9fc)
- ブロック [`00baf9fc`](#insn-00baf9fc) 範囲 `[['00baf9fc', '00bafa1f']]`
  - `FALL_THROUGH` [`00bafa1c`](#insn-00bafa1c) → [`00bafa20`](#insn-00bafa20)
- ブロック [`00bafa20`](#insn-00bafa20) 範囲 `[['00bafa20', '00bafa27']]`
  - `CONDITIONAL_JUMP` [`00bafa24`](#insn-00bafa24) → [`00bafa38`](#insn-00bafa38)
  - `FALL_THROUGH` [`00bafa24`](#insn-00bafa24) → [`00bafa28`](#insn-00bafa28)
- ブロック [`00bafa28`](#insn-00bafa28) 範囲 `[['00bafa28', '00bafa37']]`
  - `CONDITIONAL_JUMP` [`00bafa34`](#insn-00bafa34) → [`00bafb50`](#insn-00bafb50)
  - `FALL_THROUGH` [`00bafa34`](#insn-00bafa34) → [`00bafa38`](#insn-00bafa38)
- ブロック [`00bafa38`](#insn-00bafa38) 範囲 `[['00bafa38', '00bafa43']]`
  - `FALL_THROUGH` [`00bafa40`](#insn-00bafa40) → [`00bafa44`](#insn-00bafa44)
- ブロック [`00bafa44`](#insn-00bafa44) 範囲 `[['00bafa44', '00bafa4b']]`
  - `FALL_THROUGH` [`00bafa48`](#insn-00bafa48) → [`00bafa4c`](#insn-00bafa4c)
- ブロック [`00bafa4c`](#insn-00bafa4c) 範囲 `[['00bafa4c', '00bafa6f']]`
  - `FALL_THROUGH` [`00bafa6c`](#insn-00bafa6c) → [`00bafa70`](#insn-00bafa70)
- ブロック [`00bafa70`](#insn-00bafa70) 範囲 `[['00bafa70', '00bafa8f']]`
  - `CONDITIONAL_JUMP` [`00bafa8c`](#insn-00bafa8c) → [`00bafaf0`](#insn-00bafaf0)
  - `FALL_THROUGH` [`00bafa8c`](#insn-00bafa8c) → [`00bafa90`](#insn-00bafa90)
- ブロック [`00bafa90`](#insn-00bafa90) 範囲 `[['00bafa90', '00bafa97']]`
  - `FALL_THROUGH` [`00bafa94`](#insn-00bafa94) → [`00bafa98`](#insn-00bafa98)
- ブロック [`00bafa98`](#insn-00bafa98) 範囲 `[['00bafa98', '00bafa9b']]`
  - `FALL_THROUGH` [`00bafa98`](#insn-00bafa98) → [`00bafa9c`](#insn-00bafa9c)
- ブロック [`00bafa9c`](#insn-00bafa9c) 範囲 `[['00bafa9c', '00bafabf']]`
  - `FALL_THROUGH` [`00bafabc`](#insn-00bafabc) → [`00bafac0`](#insn-00bafac0)
- ブロック [`00bafac0`](#insn-00bafac0) 範囲 `[['00bafac0', '00bafae3']]`
  - `CONDITIONAL_JUMP` [`00bafae0`](#insn-00bafae0) → [`00bafa98`](#insn-00bafa98)
  - `FALL_THROUGH` [`00bafae0`](#insn-00bafae0) → [`00bafae4`](#insn-00bafae4)
- ブロック [`00bafae4`](#insn-00bafae4) 範囲 `[['00bafae4', '00bafaeb']]`
  - `FALL_THROUGH` [`00bafae8`](#insn-00bafae8) → [`00bafaec`](#insn-00bafaec)
- ブロック [`00bafaec`](#insn-00bafaec) 範囲 `[['00bafaec', '00bafaef']]`
  - `UNCONDITIONAL_JUMP` [`00bafaec`](#insn-00bafaec) → [`00bafaf4`](#insn-00bafaf4)
- ブロック [`00bafaf0`](#insn-00bafaf0) 範囲 `[['00bafaf0', '00bafaf3']]`
  - `FALL_THROUGH` [`00bafaf0`](#insn-00bafaf0) → [`00bafaf4`](#insn-00bafaf4)
- ブロック [`00bafaf4`](#insn-00bafaf4) 範囲 `[['00bafaf4', '00bafb03']]`
  - `CONDITIONAL_JUMP` [`00bafb00`](#insn-00bafb00) → [`00bafb28`](#insn-00bafb28)
  - `FALL_THROUGH` [`00bafb00`](#insn-00bafb00) → [`00bafb04`](#insn-00bafb04)
- ブロック [`00bafb04`](#insn-00bafb04) 範囲 `[['00bafb04', '00bafb07']]`
  - `CONDITIONAL_JUMP` [`00bafb04`](#insn-00bafb04) → [`00bafb40`](#insn-00bafb40)
  - `FALL_THROUGH` [`00bafb04`](#insn-00bafb04) → [`00bafb08`](#insn-00bafb08)
- ブロック [`00bafb08`](#insn-00bafb08) 範囲 `[['00bafb08', '00bafb13']]`
  - `FALL_THROUGH` [`00bafb10`](#insn-00bafb10) → [`00bafb14`](#insn-00bafb14)
- ブロック [`00bafb14`](#insn-00bafb14) 範囲 `[['00bafb14', '00bafb1b']]`
- ブロック [`00bafb1c`](#insn-00bafb1c) 範囲 `[['00bafb1c', '00bafb27']]`
  - `CONDITIONAL_JUMP` [`00bafb24`](#insn-00bafb24) → [`00bafb04`](#insn-00bafb04)
  - `FALL_THROUGH` [`00bafb24`](#insn-00bafb24) → [`00bafb28`](#insn-00bafb28)
- ブロック [`00bafb28`](#insn-00bafb28) 範囲 `[['00bafb28', '00bafb33']]`
  - `CONDITIONAL_JUMP` [`00bafb30`](#insn-00bafb30) → [`00bafb1c`](#insn-00bafb1c)
  - `FALL_THROUGH` [`00bafb30`](#insn-00bafb30) → [`00bafb34`](#insn-00bafb34)
- ブロック [`00bafb34`](#insn-00bafb34) 範囲 `[['00bafb34', '00bafb3f']]`
  - `UNCONDITIONAL_JUMP` [`00bafb3c`](#insn-00bafb3c) → [`00bafb1c`](#insn-00bafb1c)
- ブロック [`00bafb40`](#insn-00bafb40) 範囲 `[['00bafb40', '00bafb4f']]`
- ブロック [`00bafb50`](#insn-00bafb50) 範囲 `[['00bafb50', '00bafb57']]`
  - `UNCONDITIONAL_JUMP` [`00bafb54`](#insn-00bafb54) → [`00bafa44`](#insn-00bafa44)
- ブロック [`00bafb58`](#insn-00bafb58) 範囲 `[['00bafb58', '00bafb5b']]`

## 命令位置別の参照

- [`00baf9ac`](#insn-00baf9ac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baf9b0`](#insn-00baf9b0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baf9b4`](#insn-00baf9b4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baf9f4`](#insn-00baf9f4) → [`00bafb58`](#insn-00bafb58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafa24`](#insn-00bafa24) → [`00bafa38`](#insn-00bafa38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafa34`](#insn-00bafa34) → [`00bafb50`](#insn-00bafb50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafa40`](#insn-00bafa40) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bafa8c`](#insn-00bafa8c) → [`00bafaf0`](#insn-00bafaf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafae0`](#insn-00bafae0) → [`00bafa98`](#insn-00bafa98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafaec`](#insn-00bafaec) → [`00bafaf4`](#insn-00bafaf4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb00`](#insn-00bafb00) → [`00bafb28`](#insn-00bafb28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb04`](#insn-00bafb04) → [`00bafb40`](#insn-00bafb40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb0c`](#insn-00bafb0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb10`](#insn-00bafb10) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb18`](#insn-00bafb18) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bafb24`](#insn-00bafb24) → [`00bafb04`](#insn-00bafb04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb30`](#insn-00bafb30) → [`00bafb1c`](#insn-00bafb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb38`](#insn-00bafb38) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bafb3c`](#insn-00bafb3c) → [`00bafb1c`](#insn-00bafb1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb40`](#insn-00bafb40) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb44`](#insn-00bafb44) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb54`](#insn-00bafb54) → [`00bafa44`](#insn-00bafa44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb58`](#insn-00bafb58) → [`00c5fd90`](../00c5f/00c5fd90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd90` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baf9ac`](#insn-00baf9ac)

~~~json
{
  "source": "00baf9ac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baf9b0`](#insn-00baf9b0)

~~~json
{
  "source": "00baf9b0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baf9b4`](#insn-00baf9b4)

~~~json
{
  "source": "00baf9b4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baf9f4`](#insn-00baf9f4)

~~~json
{
  "source": "00baf9f4",
  "target": "00bafb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafa24`](#insn-00bafa24)

~~~json
{
  "source": "00bafa24",
  "target": "00bafa38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafa34`](#insn-00bafa34)

~~~json
{
  "source": "00bafa34",
  "target": "00bafb50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafa40`](#insn-00bafa40)

~~~json
{
  "source": "00bafa40",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafa8c`](#insn-00bafa8c)

~~~json
{
  "source": "00bafa8c",
  "target": "00bafaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafae0`](#insn-00bafae0)

~~~json
{
  "source": "00bafae0",
  "target": "00bafa98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafaec`](#insn-00bafaec)

~~~json
{
  "source": "00bafaec",
  "target": "00bafaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb00`](#insn-00bafb00)

~~~json
{
  "source": "00bafb00",
  "target": "00bafb28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb04`](#insn-00bafb04)

~~~json
{
  "source": "00bafb04",
  "target": "00bafb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb0c`](#insn-00bafb0c)

~~~json
{
  "source": "00bafb0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb10`](#insn-00bafb10)

~~~json
{
  "source": "00bafb10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb18`](#insn-00bafb18)

~~~json
{
  "source": "00bafb18",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafb24`](#insn-00bafb24)

~~~json
{
  "source": "00bafb24",
  "target": "00bafb04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb30`](#insn-00bafb30)

~~~json
{
  "source": "00bafb30",
  "target": "00bafb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb38`](#insn-00bafb38)

~~~json
{
  "source": "00bafb38",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafb3c`](#insn-00bafb3c)

~~~json
{
  "source": "00bafb3c",
  "target": "00bafb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb40`](#insn-00bafb40)

~~~json
{
  "source": "00bafb40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb44`](#insn-00bafb44)

~~~json
{
  "source": "00bafb44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb54`](#insn-00bafb54)

~~~json
{
  "source": "00bafb54",
  "target": "00bafa44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb58`](#insn-00bafb58)

~~~json
{
  "source": "00bafb58",
  "target": "00c5fd90",
  "target_space": "ram",
  "resolution": "function"
}
~~~

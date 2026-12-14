# 00baa9fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba70c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-dac8c36f6d8cc70752e3214c03d04e19)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00baa9fc",
  "name": "FUN_00baa9fc",
  "size": 456,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9473b406c2d44686cd65f1d4bc540ff04bedd27a3c98954633a8d445962356df",
  "source_text_sha256": "9473b406c2d44686cd65f1d4bc540ff04bedd27a3c98954633a8d445962356df",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00baa9fc",
        "00baabc3"
      ]
    ],
    "bytes_sha256": "a53ee1e0177d67f07ad8e79500c405cb583de0a4d3708c4fc3a8c3a3df7c30e8",
    "instruction_count": 114,
    "instruction_bytes": 456,
    "body_bytes": 456,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00baa008](../00baa/00baa008.md)

## 呼び出し先

- [00c5cb90](../00c5c/00c5cb90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4041 bytes

~~~c

undefined4 * FUN_00baa9fc(undefined4 *param_1,undefined4 *param_2,undefined4 *param_3)

{
  ulong uVar1;
  undefined8 *puVar2;
  undefined8 *puVar3;
  undefined4 uVar4;
  size_t sVar5;
  long lVar6;
  ulong uVar7;
  undefined4 *puVar8;
  long lVar9;
  undefined4 *puVar10;
  long lVar11;
  long lVar12;
  ulong uVar13;
  long lVar14;
  undefined4 *puVar15;
  undefined4 *puVar16;
  undefined8 uVar17;
  undefined8 uVar18;
  undefined8 uVar19;
  undefined8 uVar20;
  undefined8 uVar21;
  undefined8 uVar22;
  undefined8 uVar23;
  
  if (param_1 + 1 == param_2) {
    uVar4 = *param_1;
    sVar5 = (long)param_3 - (long)param_2;
    if (sVar5 != 0) {
      memmove(param_1,param_2,sVar5);
    }
    param_1[(long)sVar5 >> 2] = uVar4;
    param_3 = param_1 + ((long)sVar5 >> 2);
  }
  else if (param_2 + 1 == param_3) {
    uVar4 = param_3[-1];
    sVar5 = (long)(param_3 + -1) - (long)param_1;
    if (sVar5 != 0) {
      param_3 = (undefined4 *)((long)param_3 - sVar5);
      memmove(param_3,param_1,sVar5);
    }
    *param_1 = uVar4;
  }
  else {
                    /* try { // try from 00baaa30 to 00caaa37 has its CatchHandler @ 00baaea8 */
    lVar9 = (long)param_2 - (long)param_1 >> 2;
    lVar6 = (long)param_3 - (long)param_2 >> 2;
    lVar14 = lVar9;
    lVar12 = lVar6;
    if (lVar9 == lVar6) {
      param_3 = param_1;
      if (param_1 != param_2) {
        uVar7 = ((long)param_2 - (long)param_1) - 4;
        uVar1 = (uVar7 >> 2) + 1;
        puVar8 = param_2;
        if ((7 < uVar1) &&
           ((lVar14 = (uVar7 & 0xfffffffffffffffc) + 4,
            (undefined4 *)((long)param_2 + lVar14) <= param_1 ||
            ((undefined4 *)((long)param_1 + lVar14) <= param_2)))) {
          uVar13 = uVar1 & 0x7ffffffffffffff8;
          lVar14 = 0;
          uVar7 = uVar13;
          do {
            puVar2 = (undefined8 *)((long)param_1 + lVar14);
            puVar3 = (undefined8 *)((long)param_2 + lVar14);
            uVar17 = *puVar3;
            uVar19 = puVar3[3];
            uVar18 = puVar3[2];
            uVar21 = puVar2[1];
            uVar20 = *puVar2;
            uVar23 = puVar2[3];
            uVar22 = puVar2[2];
            uVar7 = uVar7 - 8;
            lVar14 = lVar14 + 0x20;
                    /* try { // try from 00baabac to 00caabb7 has its CatchHandler @ 00baaf0c */
            puVar2[1] = puVar3[1];
            *puVar2 = uVar17;
            puVar2[3] = uVar19;
            puVar2[2] = uVar18;
            puVar3[1] = uVar21;
            *puVar3 = uVar20;
            puVar3[3] = uVar23;
            puVar3[2] = uVar22;
          } while (uVar7 != 0);
          puVar8 = param_2 + uVar13;
          param_1 = param_1 + uVar13;
          if (uVar1 == uVar13) {
            return param_2;
          }
        }
        do {
          uVar4 = *param_1;
          puVar10 = param_1 + 1;
          *param_1 = *puVar8;
          *puVar8 = uVar4;
          puVar8 = puVar8 + 1;
          param_1 = puVar10;
          param_3 = param_2;
        } while (param_2 != puVar10);
      }
    }
    else {
      do {
        lVar11 = lVar12;
        lVar12 = 0;
        if (lVar11 != 0) {
          lVar12 = lVar14 / lVar11;
        }
        lVar12 = lVar14 - lVar12 * lVar11;
        lVar14 = lVar11;
      } while (lVar12 != 0);
      if (lVar11 != 0) {
        puVar8 = param_1 + lVar11;
        do {
          puVar8 = puVar8 + -1;
          uVar4 = *puVar8;
          puVar15 = puVar8;
          puVar10 = puVar8 + lVar9;
          do {
            puVar16 = puVar10;
                    /* try { // try from 00baab2c to 00caab33 has its CatchHandler @ 00baae98 */
            lVar14 = (long)param_3 - (long)puVar16 >> 2;
            puVar10 = puVar16 + lVar9;
            if (lVar14 <= lVar9) {
              puVar10 = param_1 + (lVar9 - lVar14);
            }
            *puVar15 = *puVar16;
            puVar15 = puVar16;
          } while (puVar10 != puVar8);
          *puVar16 = uVar4;
        } while (puVar8 != param_1);
      }
      param_3 = param_1 + lVar6;
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00baa9fc"></a> `00baa9fc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00baaa00"></a> `00baaa00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baaa04"></a> `00baaa04` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baaa08"></a> `00baaa08` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00baaa0c"></a> `00baaa0c` | `08 10 00 91` | add x8,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00baaa10"></a> `00baaa10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00baaa14"></a> `00baaa14` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00baaa18"></a> `00baaa18` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00baaa1c"></a> `00baaa1c` | `60 04 00 54` | b.eq 0x00baaaa8 | `CONDITIONAL_JUMP`
<a id="insn-00baaa20"></a> `00baaa20` | `28 10 00 91` | add x8,x1,#0x4 | `FALL_THROUGH`
<a id="insn-00baaa24"></a> `00baaa24` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00baaa28"></a> `00baaa28` | `20 05 00 54` | b.eq 0x00baaacc | `CONDITIONAL_JUMP`
<a id="insn-00baaa2c"></a> `00baaa2c` | `2a 00 13 cb` | sub x10,x1,x19 | `FALL_THROUGH`
<a id="insn-00baaa30"></a> `00baaa30` | `88 02 01 cb` | sub x8,x20,x1 | `FALL_THROUGH`
<a id="insn-00baaa34"></a> `00baaa34` | `49 fd 42 93` | asr x9,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00baaa38"></a> `00baaa38` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00baaa3c"></a> `00baaa3c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00baaa40"></a> `00baaa40` | `c1 05 00 54` | b.ne 0x00baaaf8 | `CONDITIONAL_JUMP`
<a id="insn-00baaa44"></a> `00baaa44` | `7f 02 01 eb` | cmp x19,x1 | `FALL_THROUGH`
<a id="insn-00baaa48"></a> `00baaa48` | `00 09 00 54` | b.eq 0x00baab68 | `CONDITIONAL_JUMP`
<a id="insn-00baaa4c"></a> `00baaa4c` | `48 11 00 d1` | sub x8,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00baaa50"></a> `00baaa50` | `09 fd 42 d3` | lsr x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00baaa54"></a> `00baaa54` | `2a 05 00 91` | add x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00baaa58"></a> `00baaa58` | `5f 21 00 f1` | cmp x10,#0x8 | `FALL_THROUGH`
<a id="insn-00baaa5c"></a> `00baaa5c` | `23 01 00 54` | b.cc 0x00baaa80 | `CONDITIONAL_JUMP`
<a id="insn-00baaa60"></a> `00baaa60` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00baaa64"></a> `00baaa64` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00baaa68"></a> `00baaa68` | `29 00 08 8b` | add x9,x1,x8 | `FALL_THROUGH`
<a id="insn-00baaa6c"></a> `00baaa6c` | `3f 01 13 eb` | cmp x9,x19 | `FALL_THROUGH`
<a id="insn-00baaa70"></a> `00baaa70` | `69 08 00 54` | b.ls 0x00baab7c | `CONDITIONAL_JUMP`
<a id="insn-00baaa74"></a> `00baaa74` | `68 02 08 8b` | add x8,x19,x8 | `FALL_THROUGH`
<a id="insn-00baaa78"></a> `00baaa78` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00baaa7c"></a> `00baaa7c` | `09 08 00 54` | b.ls 0x00baab7c | `CONDITIONAL_JUMP`
<a id="insn-00baaa80"></a> `00baaa80` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00baaa84"></a> `00baaa84` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-00baaa88"></a> `00baaa88` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00baaa8c"></a> `00baaa8c` | `2b 01 40 b9` | ldr w11,[x9] | `FALL_THROUGH`
<a id="insn-00baaa90"></a> `00baaa90` | `2a 45 00 b8` | str w10,[x9], #0x4 | `FALL_THROUGH`
<a id="insn-00baaa94"></a> `00baaa94` | `3f 00 09 eb` | cmp x1,x9 | `FALL_THROUGH`
<a id="insn-00baaa98"></a> `00baaa98` | `0b 45 00 b8` | str w11,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00baaa9c"></a> `00baaa9c` | `61 ff ff 54` | b.ne 0x00baaa88 | `CONDITIONAL_JUMP`
<a id="insn-00baaaa0"></a> `00baaaa0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00baaaa4"></a> `00baaaa4` | `31 00 00 14` | b 0x00baab68 | `UNCONDITIONAL_JUMP`
<a id="insn-00baaaa8"></a> `00baaaa8` | `75 02 40 b9` | ldr w21,[x19] | `FALL_THROUGH`
<a id="insn-00baaaac"></a> `00baaaac` | `82 02 01 eb` | subs x2,x20,x1 | `FALL_THROUGH`
<a id="insn-00baaab0"></a> `00baaab0` | `54 fc 42 93` | asr x20,x2,#0x2 | `FALL_THROUGH`
<a id="insn-00baaab4"></a> `00baaab4` | `60 00 00 54` | b.eq 0x00baaac0 | `CONDITIONAL_JUMP`
<a id="insn-00baaab8"></a> `00baaab8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00baaabc"></a> `00baaabc` | `35 c8 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00baaac0"></a> `00baaac0` | `73 0a 14 8b` | add x19,x19,x20, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baaac4"></a> `00baaac4` | `75 02 00 b9` | str w21,[x19] | `FALL_THROUGH`
<a id="insn-00baaac8"></a> `00baaac8` | `28 00 00 14` | b 0x00baab68 | `UNCONDITIONAL_JUMP`
<a id="insn-00baaacc"></a> `00baaacc` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00baaad0"></a> `00baaad0` | `15 cd 5f b8` | ldr w21,[x8, #-0x4]! | `FALL_THROUGH`
<a id="insn-00baaad4"></a> `00baaad4` | `02 01 13 eb` | subs x2,x8,x19 | `FALL_THROUGH`
<a id="insn-00baaad8"></a> `00baaad8` | `a0 00 00 54` | b.eq 0x00baaaec | `CONDITIONAL_JUMP`
<a id="insn-00baaadc"></a> `00baaadc` | `94 02 02 cb` | sub x20,x20,x2 | `FALL_THROUGH`
<a id="insn-00baaae0"></a> `00baaae0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baaae4"></a> `00baaae4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00baaae8"></a> `00baaae8` | `2a c8 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00baaaec"></a> `00baaaec` | `75 02 00 b9` | str w21,[x19] | `FALL_THROUGH`
<a id="insn-00baaaf0"></a> `00baaaf0` | `f3 03 14 aa` | mov x19,x20 | `FALL_THROUGH`
<a id="insn-00baaaf4"></a> `00baaaf4` | `1d 00 00 14` | b 0x00baab68 | `UNCONDITIONAL_JUMP`
<a id="insn-00baaaf8"></a> `00baaaf8` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00baaafc"></a> `00baaafc` | `ea 03 09 aa` | mov x10,x9 | `FALL_THROUGH`
<a id="insn-00baab00"></a> `00baab00` | `ec 03 0a aa` | mov x12,x10 | `FALL_THROUGH`
<a id="insn-00baab04"></a> `00baab04` | `ea 03 0b aa` | mov x10,x11 | `FALL_THROUGH`
<a id="insn-00baab08"></a> `00baab08` | `8b 0d cb 9a` | sdiv x11,x12,x11 | `FALL_THROUGH`
<a id="insn-00baab0c"></a> `00baab0c` | `6b b1 0a 9b` | msub x11,x11,x10,x12 | `FALL_THROUGH`
<a id="insn-00baab10"></a> `00baab10` | `8b ff ff b5` | cbnz x11,0x00baab00 | `CONDITIONAL_JUMP`
<a id="insn-00baab14"></a> `00baab14` | `8a 02 00 b4` | cbz x10,0x00baab64 | `CONDITIONAL_JUMP`
<a id="insn-00baab18"></a> `00baab18` | `6a 0a 0a 8b` | add x10,x19,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baab1c"></a> `00baab1c` | `4b cd 5f b8` | ldr w11,[x10, #-0x4]! | `FALL_THROUGH`
<a id="insn-00baab20"></a> `00baab20` | `4e 09 09 8b` | add x14,x10,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baab24"></a> `00baab24` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00baab28"></a> `00baab28` | `ec 03 0e aa` | mov x12,x14 | `FALL_THROUGH`
<a id="insn-00baab2c"></a> `00baab2c` | `cf 01 40 b9` | ldr w15,[x14] | `FALL_THROUGH`
<a id="insn-00baab30"></a> `00baab30` | `8e 02 0e cb` | sub x14,x20,x14 | `FALL_THROUGH`
<a id="insn-00baab34"></a> `00baab34` | `ce fd 42 93` | asr x14,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00baab38"></a> `00baab38` | `2e 01 0e eb` | subs x14,x9,x14 | `FALL_THROUGH`
<a id="insn-00baab3c"></a> `00baab3c` | `90 09 09 8b` | add x16,x12,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baab40"></a> `00baab40` | `6e 0a 0e 8b` | add x14,x19,x14, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baab44"></a> `00baab44` | `0e b2 8e 9a` | csel x14,x16,x14,lt | `FALL_THROUGH`
<a id="insn-00baab48"></a> `00baab48` | `df 01 0a eb` | cmp x14,x10 | `FALL_THROUGH`
<a id="insn-00baab4c"></a> `00baab4c` | `af 01 00 b9` | str w15,[x13] | `FALL_THROUGH`
<a id="insn-00baab50"></a> `00baab50` | `ed 03 0c aa` | mov x13,x12 | `FALL_THROUGH`
<a id="insn-00baab54"></a> `00baab54` | `a1 fe ff 54` | b.ne 0x00baab28 | `CONDITIONAL_JUMP`
<a id="insn-00baab58"></a> `00baab58` | `5f 01 13 eb` | cmp x10,x19 | `FALL_THROUGH`
<a id="insn-00baab5c"></a> `00baab5c` | `8b 01 00 b9` | str w11,[x12] | `FALL_THROUGH`
<a id="insn-00baab60"></a> `00baab60` | `e1 fd ff 54` | b.ne 0x00baab1c | `CONDITIONAL_JUMP`
<a id="insn-00baab64"></a> `00baab64` | `73 0a 08 8b` | add x19,x19,x8, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00baab68"></a> `00baab68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00baab6c"></a> `00baab6c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baab70"></a> `00baab70` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00baab74"></a> `00baab74` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00baab78"></a> `00baab78` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00baab7c"></a> `00baab7c` | `4b ed 7d 92` | and x11,x10,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00baab80"></a> `00baab80` | `69 f5 7e d3` | lsl x9,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00baab84"></a> `00baab84` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-00baab88"></a> `00baab88` | `28 00 09 8b` | add x8,x1,x9 | `FALL_THROUGH`
<a id="insn-00baab8c"></a> `00baab8c` | `69 02 09 8b` | add x9,x19,x9 | `FALL_THROUGH`
<a id="insn-00baab90"></a> `00baab90` | `ed 03 0b aa` | mov x13,x11 | `FALL_THROUGH`
<a id="insn-00baab94"></a> `00baab94` | `6e 02 0c 8b` | add x14,x19,x12 | `FALL_THROUGH`
<a id="insn-00baab98"></a> `00baab98` | `2f 00 0c 8b` | add x15,x1,x12 | `FALL_THROUGH`
<a id="insn-00baab9c"></a> `00baab9c` | `e0 05 40 ad` | ldp q0,q1,[x15] | `FALL_THROUGH`
<a id="insn-00baaba0"></a> `00baaba0` | `c2 0d 40 ad` | ldp q2,q3,[x14] | `FALL_THROUGH`
<a id="insn-00baaba4"></a> `00baaba4` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-00baaba8"></a> `00baaba8` | `8c 81 00 91` | add x12,x12,#0x20 | `FALL_THROUGH`
<a id="insn-00baabac"></a> `00baabac` | `c0 05 00 ad` | stp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-00baabb0"></a> `00baabb0` | `e2 0d 00 ad` | stp q2,q3,[x15] | `FALL_THROUGH`
<a id="insn-00baabb4"></a> `00baabb4` | `01 ff ff 54` | b.ne 0x00baab94 | `CONDITIONAL_JUMP`
<a id="insn-00baabb8"></a> `00baabb8` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00baabbc"></a> `00baabbc` | `61 f6 ff 54` | b.ne 0x00baaa88 | `CONDITIONAL_JUMP`
<a id="insn-00baabc0"></a> `00baabc0` | `b8 ff ff 17` | b 0x00baaaa0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00baa9fc`](#insn-00baa9fc) 範囲 `[['00baa9fc', '00baaa1f']]`
  - `CONDITIONAL_JUMP` [`00baaa1c`](#insn-00baaa1c) → [`00baaaa8`](#insn-00baaaa8)
  - `FALL_THROUGH` [`00baaa1c`](#insn-00baaa1c) → [`00baaa20`](#insn-00baaa20)
- ブロック [`00baaa20`](#insn-00baaa20) 範囲 `[['00baaa20', '00baaa2b']]`
  - `CONDITIONAL_JUMP` [`00baaa28`](#insn-00baaa28) → [`00baaacc`](#insn-00baaacc)
  - `FALL_THROUGH` [`00baaa28`](#insn-00baaa28) → [`00baaa2c`](#insn-00baaa2c)
- ブロック [`00baaa2c`](#insn-00baaa2c) 範囲 `[['00baaa2c', '00baaa2f']]`
  - `FALL_THROUGH` [`00baaa2c`](#insn-00baaa2c) → [`00baaa30`](#insn-00baaa30)
- ブロック [`00baaa30`](#insn-00baaa30) 範囲 `[['00baaa30', '00baaa43']]`
  - `CONDITIONAL_JUMP` [`00baaa40`](#insn-00baaa40) → [`00baaaf8`](#insn-00baaaf8)
  - `FALL_THROUGH` [`00baaa40`](#insn-00baaa40) → [`00baaa44`](#insn-00baaa44)
- ブロック [`00baaa44`](#insn-00baaa44) 範囲 `[['00baaa44', '00baaa4b']]`
  - `CONDITIONAL_JUMP` [`00baaa48`](#insn-00baaa48) → [`00baab68`](#insn-00baab68)
  - `FALL_THROUGH` [`00baaa48`](#insn-00baaa48) → [`00baaa4c`](#insn-00baaa4c)
- ブロック [`00baaa4c`](#insn-00baaa4c) 範囲 `[['00baaa4c', '00baaa5f']]`
  - `CONDITIONAL_JUMP` [`00baaa5c`](#insn-00baaa5c) → [`00baaa80`](#insn-00baaa80)
  - `FALL_THROUGH` [`00baaa5c`](#insn-00baaa5c) → [`00baaa60`](#insn-00baaa60)
- ブロック [`00baaa60`](#insn-00baaa60) 範囲 `[['00baaa60', '00baaa73']]`
  - `CONDITIONAL_JUMP` [`00baaa70`](#insn-00baaa70) → [`00baab7c`](#insn-00baab7c)
  - `FALL_THROUGH` [`00baaa70`](#insn-00baaa70) → [`00baaa74`](#insn-00baaa74)
- ブロック [`00baaa74`](#insn-00baaa74) 範囲 `[['00baaa74', '00baaa7f']]`
  - `CONDITIONAL_JUMP` [`00baaa7c`](#insn-00baaa7c) → [`00baab7c`](#insn-00baab7c)
  - `FALL_THROUGH` [`00baaa7c`](#insn-00baaa7c) → [`00baaa80`](#insn-00baaa80)
- ブロック [`00baaa80`](#insn-00baaa80) 範囲 `[['00baaa80', '00baaa87']]`
  - `FALL_THROUGH` [`00baaa84`](#insn-00baaa84) → [`00baaa88`](#insn-00baaa88)
- ブロック [`00baaa88`](#insn-00baaa88) 範囲 `[['00baaa88', '00baaa9f']]`
  - `CONDITIONAL_JUMP` [`00baaa9c`](#insn-00baaa9c) → [`00baaa88`](#insn-00baaa88)
  - `FALL_THROUGH` [`00baaa9c`](#insn-00baaa9c) → [`00baaaa0`](#insn-00baaaa0)
- ブロック [`00baaaa0`](#insn-00baaaa0) 範囲 `[['00baaaa0', '00baaaa7']]`
  - `UNCONDITIONAL_JUMP` [`00baaaa4`](#insn-00baaaa4) → [`00baab68`](#insn-00baab68)
- ブロック [`00baaaa8`](#insn-00baaaa8) 範囲 `[['00baaaa8', '00baaab7']]`
  - `CONDITIONAL_JUMP` [`00baaab4`](#insn-00baaab4) → [`00baaac0`](#insn-00baaac0)
  - `FALL_THROUGH` [`00baaab4`](#insn-00baaab4) → [`00baaab8`](#insn-00baaab8)
- ブロック [`00baaab8`](#insn-00baaab8) 範囲 `[['00baaab8', '00baaabf']]`
  - `FALL_THROUGH` [`00baaabc`](#insn-00baaabc) → [`00baaac0`](#insn-00baaac0)
- ブロック [`00baaac0`](#insn-00baaac0) 範囲 `[['00baaac0', '00baaacb']]`
  - `UNCONDITIONAL_JUMP` [`00baaac8`](#insn-00baaac8) → [`00baab68`](#insn-00baab68)
- ブロック [`00baaacc`](#insn-00baaacc) 範囲 `[['00baaacc', '00baaadb']]`
  - `CONDITIONAL_JUMP` [`00baaad8`](#insn-00baaad8) → [`00baaaec`](#insn-00baaaec)
  - `FALL_THROUGH` [`00baaad8`](#insn-00baaad8) → [`00baaadc`](#insn-00baaadc)
- ブロック [`00baaadc`](#insn-00baaadc) 範囲 `[['00baaadc', '00baaaeb']]`
  - `FALL_THROUGH` [`00baaae8`](#insn-00baaae8) → [`00baaaec`](#insn-00baaaec)
- ブロック [`00baaaec`](#insn-00baaaec) 範囲 `[['00baaaec', '00baaaf7']]`
  - `UNCONDITIONAL_JUMP` [`00baaaf4`](#insn-00baaaf4) → [`00baab68`](#insn-00baab68)
- ブロック [`00baaaf8`](#insn-00baaaf8) 範囲 `[['00baaaf8', '00baaaff']]`
  - `FALL_THROUGH` [`00baaafc`](#insn-00baaafc) → [`00baab00`](#insn-00baab00)
- ブロック [`00baab00`](#insn-00baab00) 範囲 `[['00baab00', '00baab13']]`
  - `CONDITIONAL_JUMP` [`00baab10`](#insn-00baab10) → [`00baab00`](#insn-00baab00)
  - `FALL_THROUGH` [`00baab10`](#insn-00baab10) → [`00baab14`](#insn-00baab14)
- ブロック [`00baab14`](#insn-00baab14) 範囲 `[['00baab14', '00baab17']]`
  - `CONDITIONAL_JUMP` [`00baab14`](#insn-00baab14) → [`00baab64`](#insn-00baab64)
  - `FALL_THROUGH` [`00baab14`](#insn-00baab14) → [`00baab18`](#insn-00baab18)
- ブロック [`00baab18`](#insn-00baab18) 範囲 `[['00baab18', '00baab1b']]`
  - `FALL_THROUGH` [`00baab18`](#insn-00baab18) → [`00baab1c`](#insn-00baab1c)
- ブロック [`00baab1c`](#insn-00baab1c) 範囲 `[['00baab1c', '00baab27']]`
  - `FALL_THROUGH` [`00baab24`](#insn-00baab24) → [`00baab28`](#insn-00baab28)
- ブロック [`00baab28`](#insn-00baab28) 範囲 `[['00baab28', '00baab2b']]`
  - `FALL_THROUGH` [`00baab28`](#insn-00baab28) → [`00baab2c`](#insn-00baab2c)
- ブロック [`00baab2c`](#insn-00baab2c) 範囲 `[['00baab2c', '00baab57']]`
  - `CONDITIONAL_JUMP` [`00baab54`](#insn-00baab54) → [`00baab28`](#insn-00baab28)
  - `FALL_THROUGH` [`00baab54`](#insn-00baab54) → [`00baab58`](#insn-00baab58)
- ブロック [`00baab58`](#insn-00baab58) 範囲 `[['00baab58', '00baab63']]`
  - `CONDITIONAL_JUMP` [`00baab60`](#insn-00baab60) → [`00baab1c`](#insn-00baab1c)
  - `FALL_THROUGH` [`00baab60`](#insn-00baab60) → [`00baab64`](#insn-00baab64)
- ブロック [`00baab64`](#insn-00baab64) 範囲 `[['00baab64', '00baab67']]`
  - `FALL_THROUGH` [`00baab64`](#insn-00baab64) → [`00baab68`](#insn-00baab68)
- ブロック [`00baab68`](#insn-00baab68) 範囲 `[['00baab68', '00baab7b']]`
- ブロック [`00baab7c`](#insn-00baab7c) 範囲 `[['00baab7c', '00baab93']]`
  - `FALL_THROUGH` [`00baab90`](#insn-00baab90) → [`00baab94`](#insn-00baab94)
- ブロック [`00baab94`](#insn-00baab94) 範囲 `[['00baab94', '00baabab']]`
  - `FALL_THROUGH` [`00baaba8`](#insn-00baaba8) → [`00baabac`](#insn-00baabac)
- ブロック [`00baabac`](#insn-00baabac) 範囲 `[['00baabac', '00baabb7']]`
  - `CONDITIONAL_JUMP` [`00baabb4`](#insn-00baabb4) → [`00baab94`](#insn-00baab94)
  - `FALL_THROUGH` [`00baabb4`](#insn-00baabb4) → [`00baabb8`](#insn-00baabb8)
- ブロック [`00baabb8`](#insn-00baabb8) 範囲 `[['00baabb8', '00baabbf']]`
  - `CONDITIONAL_JUMP` [`00baabbc`](#insn-00baabbc) → [`00baaa88`](#insn-00baaa88)
  - `FALL_THROUGH` [`00baabbc`](#insn-00baabbc) → [`00baabc0`](#insn-00baabc0)
- ブロック [`00baabc0`](#insn-00baabc0) 範囲 `[['00baabc0', '00baabc3']]`
  - `UNCONDITIONAL_JUMP` [`00baabc0`](#insn-00baabc0) → [`00baaaa0`](#insn-00baaaa0)

## 命令位置別の参照

- [`00baa9fc`](#insn-00baa9fc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa00`](#insn-00baaa00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa04`](#insn-00baaa04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa1c`](#insn-00baaa1c) → [`00baaaa8`](#insn-00baaaa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa28`](#insn-00baaa28) → [`00baaacc`](#insn-00baaacc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa40`](#insn-00baaa40) → [`00baaaf8`](#insn-00baaaf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa48`](#insn-00baaa48) → [`00baab68`](#insn-00baab68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa5c`](#insn-00baaa5c) → [`00baaa80`](#insn-00baaa80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa70`](#insn-00baaa70) → [`00baab7c`](#insn-00baab7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa7c`](#insn-00baaa7c) → [`00baab7c`](#insn-00baab7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaa9c`](#insn-00baaa9c) → [`00baaa88`](#insn-00baaa88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaaa4`](#insn-00baaaa4) → [`00baab68`](#insn-00baab68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaab4`](#insn-00baaab4) → [`00baaac0`](#insn-00baaac0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaabc`](#insn-00baaabc) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00baaac8`](#insn-00baaac8) → [`00baab68`](#insn-00baab68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaad8`](#insn-00baaad8) → [`00baaaec`](#insn-00baaaec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baaae8`](#insn-00baaae8) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00baaaf4`](#insn-00baaaf4) → [`00baab68`](#insn-00baab68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab10`](#insn-00baab10) → [`00baab00`](#insn-00baab00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab14`](#insn-00baab14) → [`00baab64`](#insn-00baab64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab54`](#insn-00baab54) → [`00baab28`](#insn-00baab28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab60`](#insn-00baab60) → [`00baab1c`](#insn-00baab1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab6c`](#insn-00baab6c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baab70`](#insn-00baab70) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabb4`](#insn-00baabb4) → [`00baab94`](#insn-00baab94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabbc`](#insn-00baabbc) → [`00baaa88`](#insn-00baaa88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baabc0`](#insn-00baabc0) → [`00baaaa0`](#insn-00baaaa0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00baa9fc`](#insn-00baa9fc)

~~~json
{
  "source": "00baa9fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa00`](#insn-00baaa00)

~~~json
{
  "source": "00baaa00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa04`](#insn-00baaa04)

~~~json
{
  "source": "00baaa04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa1c`](#insn-00baaa1c)

~~~json
{
  "source": "00baaa1c",
  "target": "00baaaa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa28`](#insn-00baaa28)

~~~json
{
  "source": "00baaa28",
  "target": "00baaacc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa40`](#insn-00baaa40)

~~~json
{
  "source": "00baaa40",
  "target": "00baaaf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa48`](#insn-00baaa48)

~~~json
{
  "source": "00baaa48",
  "target": "00baab68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa5c`](#insn-00baaa5c)

~~~json
{
  "source": "00baaa5c",
  "target": "00baaa80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa70`](#insn-00baaa70)

~~~json
{
  "source": "00baaa70",
  "target": "00baab7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa7c`](#insn-00baaa7c)

~~~json
{
  "source": "00baaa7c",
  "target": "00baab7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaa9c`](#insn-00baaa9c)

~~~json
{
  "source": "00baaa9c",
  "target": "00baaa88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaaa4`](#insn-00baaaa4)

~~~json
{
  "source": "00baaaa4",
  "target": "00baab68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaab4`](#insn-00baaab4)

~~~json
{
  "source": "00baaab4",
  "target": "00baaac0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaabc`](#insn-00baaabc)

~~~json
{
  "source": "00baaabc",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baaac8`](#insn-00baaac8)

~~~json
{
  "source": "00baaac8",
  "target": "00baab68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaad8`](#insn-00baaad8)

~~~json
{
  "source": "00baaad8",
  "target": "00baaaec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baaae8`](#insn-00baaae8)

~~~json
{
  "source": "00baaae8",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baaaf4`](#insn-00baaaf4)

~~~json
{
  "source": "00baaaf4",
  "target": "00baab68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab10`](#insn-00baab10)

~~~json
{
  "source": "00baab10",
  "target": "00baab00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab14`](#insn-00baab14)

~~~json
{
  "source": "00baab14",
  "target": "00baab64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab54`](#insn-00baab54)

~~~json
{
  "source": "00baab54",
  "target": "00baab28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab60`](#insn-00baab60)

~~~json
{
  "source": "00baab60",
  "target": "00baab1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab6c`](#insn-00baab6c)

~~~json
{
  "source": "00baab6c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baab70`](#insn-00baab70)

~~~json
{
  "source": "00baab70",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabb4`](#insn-00baabb4)

~~~json
{
  "source": "00baabb4",
  "target": "00baab94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabbc`](#insn-00baabbc)

~~~json
{
  "source": "00baabbc",
  "target": "00baaa88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baabc0`](#insn-00baabc0)

~~~json
{
  "source": "00baabc0",
  "target": "00baaaa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

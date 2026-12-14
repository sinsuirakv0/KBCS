# 004bccec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004baabc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baabc.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0006.md#compare-ed2fc51afbcddcd78ada75d8e7271c7f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bccec",
  "name": "_ZN5BotanrsERKNS_6BigIntEm",
  "size": 472,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8427ee32e6085f227e4fffe8fac55ffea63ec7b7a6982c806e1458c1efde9791",
  "source_text_sha256": "8427ee32e6085f227e4fffe8fac55ffea63ec7b7a6982c806e1458c1efde9791",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bccec",
        "004bcec3"
      ]
    ],
    "bytes_sha256": "b05d20c80dffc7e3627f1d10d2dfe17b6b9fdae20c83346fe1aaedb6b620a41b",
    "instruction_count": 118,
    "instruction_bytes": 472,
    "body_bytes": 472,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d930](../00c5d/00c5d930.md)

## 呼び出し先

- [00c5d570](../00c5d/00c5d570.md)
- [00c5d790](../00c5d/00c5d790.md)
- [00c5d870](../00c5d/00c5d870.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2923 bytes

~~~c

void _ZN5BotanrsERKNS_6BigIntEm(long *param_1,long *param_2,ulong param_3)

{
  uint uVar1;
  uint uVar2;
  undefined8 *puVar3;
  bool bVar4;
  ulong uVar5;
  long lVar6;
  undefined4 *puVar7;
  ulong uVar8;
  ulong uVar9;
  long lVar10;
  uint uVar11;
  undefined4 *puVar12;
  undefined8 *puVar13;
  long lVar14;
  undefined8 *puVar15;
  ulong uVar16;
  ulong uVar17;
  undefined8 uVar18;
  undefined8 uVar19;
  undefined8 uVar20;
  
  if (param_3 == 0) {
    _ZN5Botan6BigIntC2ERKS0_(param_1,param_2);
    return;
  }
  lVar6 = *param_2;
  lVar14 = param_2[1] - lVar6;
  uVar17 = lVar14 >> 2;
  uVar8 = uVar17;
  if (lVar14 != 0) {
    do {
      if (*(int *)(lVar6 + -4 + uVar8 * 4) != 0) goto LAB_004bcd38;
      uVar8 = uVar8 - 1;
    } while (uVar8 != 0);
LAB_004bce74:
    _ZN5Botan6BigIntC1Em(param_1,0);
    return;
  }
LAB_004bcd38:
  if (uVar8 == 0) goto LAB_004bce74;
  uVar8 = uVar8 - 1;
  if (uVar8 < uVar17) {
    uVar11 = *(uint *)(lVar6 + uVar8 * 4);
  }
  else {
    uVar11 = 0;
  }
  lVar14 = 0x20;
  do {
    if ((uVar11 >> (ulong)((int)lVar14 - 1U & 0x1f) & 1) != 0) break;
    lVar14 = lVar14 + -1;
  } while (lVar14 != 0);
  if (lVar14 + uVar8 * 0x20 <= param_3) goto LAB_004bce74;
  uVar8 = param_3 >> 5;
  if (param_2[1] != lVar6) {
    do {
      if (*(int *)(lVar6 + -4 + uVar17 * 4) != 0) break;
      uVar17 = uVar17 - 1;
    } while (uVar17 != 0);
  }
  _ZN5Botan6BigIntC1ENS0_4SignEm(param_1,(int)param_2[3],uVar17 - uVar8);
  uVar5 = uVar17 - uVar8;
  if (uVar17 < uVar8) {
    return;
  }
  if (uVar5 == 0) {
    return;
  }
  lVar6 = *param_1;
  lVar14 = *param_2;
  param_3 = param_3 & 0x1f;
  if ((uVar5 < 8) || (lVar10 = uVar8 * 4 + lVar14, (ulong)(lVar6 - lVar10) < 0x20)) {
    uVar9 = 0;
  }
  else {
    uVar9 = uVar5 & 0xfffffffffffffff8;
    puVar13 = (undefined8 *)(lVar10 + 0x10);
    puVar15 = (undefined8 *)(lVar6 + 0x10);
    uVar16 = uVar9;
    do {
      puVar3 = puVar13 + -1;
      uVar18 = puVar13[-2];
      uVar20 = puVar13[1];
      uVar19 = *puVar13;
      uVar16 = uVar16 - 8;
      puVar13 = puVar13 + 4;
      puVar15[-1] = *puVar3;
      puVar15[-2] = uVar18;
      puVar15[1] = uVar20;
      *puVar15 = uVar19;
      puVar15 = puVar15 + 4;
    } while (uVar16 != 0);
    if (uVar5 == uVar9) goto LAB_004bce2c;
  }
  lVar10 = (uVar9 + uVar8) - uVar17;
  puVar7 = (undefined4 *)(lVar14 + uVar9 * 4 + uVar8 * 4);
  puVar12 = (undefined4 *)(lVar6 + uVar9 * 4);
  do {
    bVar4 = lVar10 != -1;
    lVar10 = lVar10 + 1;
    *puVar12 = *puVar7;
    puVar7 = puVar7 + 1;
    puVar12 = puVar12 + 1;
  } while (bVar4);
LAB_004bce2c:
  if (param_3 != 0) {
    uVar11 = 0;
    do {
      lVar14 = uVar5 * 4;
      uVar5 = uVar5 - 1;
      uVar1 = *(uint *)(lVar6 + -4 + lVar14);
      uVar2 = uVar1 >> param_3 | uVar11;
      uVar11 = uVar1 << (ulong)(0x20U - (int)param_3 & 0x1f);
      *(uint *)(lVar6 + -4 + lVar14) = uVar2;
    } while (uVar5 != 0);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bccec"></a> `004bccec` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-004bccf0"></a> `004bccf0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bccf4"></a> `004bccf4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bccf8"></a> `004bccf8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bccfc"></a> `004bccfc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004bcd00"></a> `004bcd00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004bcd04"></a> `004bcd04` | `61 02 00 b4` | cbz x1,0x004bcd50 | `CONDITIONAL_JUMP`
<a id="insn-004bcd08"></a> `004bcd08` | `6a 2e 40 a9` | ldp x10,x11,[x19] | `FALL_THROUGH`
<a id="insn-004bcd0c"></a> `004bcd0c` | `69 01 0a eb` | subs x9,x11,x10 | `FALL_THROUGH`
<a id="insn-004bcd10"></a> `004bcd10` | `34 fd 42 93` | asr x20,x9,#0x2 | `FALL_THROUGH`
<a id="insn-004bcd14"></a> `004bcd14` | `49 11 00 d1` | sub x9,x10,#0x4 | `FALL_THROUGH`
<a id="insn-004bcd18"></a> `004bcd18` | `ec 03 14 aa` | mov x12,x20 | `FALL_THROUGH`
<a id="insn-004bcd1c"></a> `004bcd1c` | `e0 00 00 54` | b.eq 0x004bcd38 | `CONDITIONAL_JUMP`
<a id="insn-004bcd20"></a> `004bcd20` | `ec 03 14 aa` | mov x12,x20 | `FALL_THROUGH`
<a id="insn-004bcd24"></a> `004bcd24` | `2d 79 6c b8` | ldr w13,[x9, x12, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bcd28"></a> `004bcd28` | `8d 00 00 35` | cbnz w13,0x004bcd38 | `CONDITIONAL_JUMP`
<a id="insn-004bcd2c"></a> `004bcd2c` | `8c 05 00 f1` | subs x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bcd30"></a> `004bcd30` | `a1 ff ff 54` | b.ne 0x004bcd24 | `CONDITIONAL_JUMP`
<a id="insn-004bcd34"></a> `004bcd34` | `50 00 00 14` | b 0x004bce74 | `UNCONDITIONAL_JUMP`
<a id="insn-004bcd38"></a> `004bcd38` | `ec 09 00 b4` | cbz x12,0x004bce74 | `CONDITIONAL_JUMP`
<a id="insn-004bcd3c"></a> `004bcd3c` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bcd40"></a> `004bcd40` | `9f 02 0c eb` | cmp x20,x12 | `FALL_THROUGH`
<a id="insn-004bcd44"></a> `004bcd44` | `49 01 00 54` | b.ls 0x004bcd6c | `CONDITIONAL_JUMP`
<a id="insn-004bcd48"></a> `004bcd48` | `4d 79 6c b8` | ldr w13,[x10, x12, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bcd4c"></a> `004bcd4c` | `09 00 00 14` | b 0x004bcd70 | `UNCONDITIONAL_JUMP`
<a id="insn-004bcd50"></a> `004bcd50` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bcd54"></a> `004bcd54` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-004bcd58"></a> `004bcd58` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bcd5c"></a> `004bcd5c` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bcd60"></a> `004bcd60` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bcd64"></a> `004bcd64` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bcd68"></a> `004bcd68` | `8a 82 1e 14` | b 0x00c5d790 | `CALL_TERMINATOR`
<a id="insn-004bcd6c"></a> `004bcd6c` | `ed 03 1f 2a` | mov w13,wzr | `FALL_THROUGH`
<a id="insn-004bcd70"></a> `004bcd70` | `8c e9 7b d3` | lsl x12,x12,#0x5 | `FALL_THROUGH`
<a id="insn-004bcd74"></a> `004bcd74` | `0e 04 80 52` | mov w14,#0x20 | `FALL_THROUGH`
<a id="insn-004bcd78"></a> `004bcd78` | `cf 05 00 51` | sub w15,w14,#0x1 | `FALL_THROUGH`
<a id="insn-004bcd7c"></a> `004bcd7c` | `af 25 cf 1a` | lsr w15,w13,w15 | `FALL_THROUGH`
<a id="insn-004bcd80"></a> `004bcd80` | `6f 00 00 37` | tbnz w15,#0x0,0x004bcd8c | `CONDITIONAL_JUMP`
<a id="insn-004bcd84"></a> `004bcd84` | `ce 05 00 f1` | subs x14,x14,#0x1 | `FALL_THROUGH`
<a id="insn-004bcd88"></a> `004bcd88` | `81 ff ff 54` | b.ne 0x004bcd78 | `CONDITIONAL_JUMP`
<a id="insn-004bcd8c"></a> `004bcd8c` | `cc 01 0c 8b` | add x12,x14,x12 | `FALL_THROUGH`
<a id="insn-004bcd90"></a> `004bcd90` | `9f 01 01 eb` | cmp x12,x1 | `FALL_THROUGH`
<a id="insn-004bcd94"></a> `004bcd94` | `09 07 00 54` | b.ls 0x004bce74 | `CONDITIONAL_JUMP`
<a id="insn-004bcd98"></a> `004bcd98` | `35 fc 45 d3` | lsr x21,x1,#0x5 | `FALL_THROUGH`
<a id="insn-004bcd9c"></a> `004bcd9c` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-004bcda0"></a> `004bcda0` | `a0 00 00 54` | b.eq 0x004bcdb4 | `CONDITIONAL_JUMP`
<a id="insn-004bcda4"></a> `004bcda4` | `2a 79 74 b8` | ldr w10,[x9, x20, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bcda8"></a> `004bcda8` | `6a 00 00 35` | cbnz w10,0x004bcdb4 | `CONDITIONAL_JUMP`
<a id="insn-004bcdac"></a> `004bcdac` | `94 06 00 f1` | subs x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-004bcdb0"></a> `004bcdb0` | `a1 ff ff 54` | b.ne 0x004bcda4 | `CONDITIONAL_JUMP`
<a id="insn-004bcdb4"></a> `004bcdb4` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-004bcdb8"></a> `004bcdb8` | `61 1a 40 b9` | ldr w1,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-004bcdbc"></a> `004bcdbc` | `82 02 15 eb` | subs x2,x20,x21 | `FALL_THROUGH`
<a id="insn-004bcdc0"></a> `004bcdc0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bcdc4"></a> `004bcdc4` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-004bcdc8"></a> `004bcdc8` | `aa 82 1e 94` | bl 0x00c5d870 | `UNCONDITIONAL_CALL`
<a id="insn-004bcdcc"></a> `004bcdcc` | `88 02 15 eb` | subs x8,x20,x21 | `FALL_THROUGH`
<a id="insn-004bcdd0"></a> `004bcdd0` | `83 04 00 54` | b.cc 0x004bce60 | `CONDITIONAL_JUMP`
<a id="insn-004bcdd4"></a> `004bcdd4` | `68 04 00 b4` | cbz x8,0x004bce60 | `CONDITIONAL_JUMP`
<a id="insn-004bcdd8"></a> `004bcdd8` | `ea 02 40 f9` | ldr x10,[x23] | `FALL_THROUGH`
<a id="insn-004bcddc"></a> `004bcddc` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-004bcde0"></a> `004bcde0` | `1f 21 00 f1` | cmp x8,#0x8 | `FALL_THROUGH`
<a id="insn-004bcde4"></a> `004bcde4` | `c9 12 40 92` | and x9,x22,#0x1f | `FALL_THROUGH`
<a id="insn-004bcde8"></a> `004bcde8` | `c3 00 00 54` | b.cc 0x004bce00 | `CONDITIONAL_JUMP`
<a id="insn-004bcdec"></a> `004bcdec` | `ac f6 7e d3` | lsl x12,x21,#0x2 | `FALL_THROUGH`
<a id="insn-004bcdf0"></a> `004bcdf0` | `8d 01 0b 8b` | add x13,x12,x11 | `FALL_THROUGH`
<a id="insn-004bcdf4"></a> `004bcdf4` | `4c 01 0d cb` | sub x12,x10,x13 | `FALL_THROUGH`
<a id="insn-004bcdf8"></a> `004bcdf8` | `9f 81 00 f1` | cmp x12,#0x20 | `FALL_THROUGH`
<a id="insn-004bcdfc"></a> `004bcdfc` | `a2 04 00 54` | b.cs 0x004bce90 | `CONDITIONAL_JUMP`
<a id="insn-004bce00"></a> `004bce00` | `ec 03 1f aa` | mov x12,xzr | `FALL_THROUGH`
<a id="insn-004bce04"></a> `004bce04` | `8d f5 7e d3` | lsl x13,x12,#0x2 | `FALL_THROUGH`
<a id="insn-004bce08"></a> `004bce08` | `8c 01 15 8b` | add x12,x12,x21 | `FALL_THROUGH`
<a id="insn-004bce0c"></a> `004bce0c` | `8c 01 14 cb` | sub x12,x12,x20 | `FALL_THROUGH`
<a id="insn-004bce10"></a> `004bce10` | `ae 09 15 8b` | add x14,x13,x21, LSL #0x2 | `FALL_THROUGH`
<a id="insn-004bce14"></a> `004bce14` | `4d 01 0d 8b` | add x13,x10,x13 | `FALL_THROUGH`
<a id="insn-004bce18"></a> `004bce18` | `6b 01 0e 8b` | add x11,x11,x14 | `FALL_THROUGH`
<a id="insn-004bce1c"></a> `004bce1c` | `6e 45 40 b8` | ldr w14,[x11], #0x4 | `FALL_THROUGH`
<a id="insn-004bce20"></a> `004bce20` | `8c 05 00 b1` | adds x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-004bce24"></a> `004bce24` | `ae 45 00 b8` | str w14,[x13], #0x4 | `FALL_THROUGH`
<a id="insn-004bce28"></a> `004bce28` | `a3 ff ff 54` | b.cc 0x004bce1c | `CONDITIONAL_JUMP`
<a id="insn-004bce2c"></a> `004bce2c` | `a9 01 00 b4` | cbz x9,0x004bce60 | `CONDITIONAL_JUMP`
<a id="insn-004bce30"></a> `004bce30` | `0c 04 80 52` | mov w12,#0x20 | `FALL_THROUGH`
<a id="insn-004bce34"></a> `004bce34` | `eb 03 1f 2a` | mov w11,wzr | `FALL_THROUGH`
<a id="insn-004bce38"></a> `004bce38` | `4a 11 00 d1` | sub x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-004bce3c"></a> `004bce3c` | `8c 01 09 4b` | sub w12,w12,w9 | `FALL_THROUGH`
<a id="insn-004bce40"></a> `004bce40` | `0d f5 7e d3` | lsl x13,x8,#0x2 | `FALL_THROUGH`
<a id="insn-004bce44"></a> `004bce44` | `08 05 00 f1` | subs x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004bce48"></a> `004bce48` | `4e 69 6d b8` | ldr w14,[x10, x13, LSL #0x0] | `FALL_THROUGH`
<a id="insn-004bce4c"></a> `004bce4c` | `cf 25 c9 1a` | lsr w15,w14,w9 | `FALL_THROUGH`
<a id="insn-004bce50"></a> `004bce50` | `ef 01 0b 2a` | orr w15,w15,w11 | `FALL_THROUGH`
<a id="insn-004bce54"></a> `004bce54` | `cb 21 cc 1a` | lsl w11,w14,w12 | `FALL_THROUGH`
<a id="insn-004bce58"></a> `004bce58` | `4f 69 2d b8` | str w15,[x10, x13, LSL #0x0] | `FALL_THROUGH`
<a id="insn-004bce5c"></a> `004bce5c` | `21 ff ff 54` | b.ne 0x004bce40 | `CONDITIONAL_JUMP`
<a id="insn-004bce60"></a> `004bce60` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bce64"></a> `004bce64` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bce68"></a> `004bce68` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bce6c"></a> `004bce6c` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bce70"></a> `004bce70` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bce74"></a> `004bce74` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bce78"></a> `004bce78` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-004bce7c"></a> `004bce7c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004bce80"></a> `004bce80` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bce84"></a> `004bce84` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004bce88"></a> `004bce88` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004bce8c"></a> `004bce8c` | `b9 81 1e 14` | b 0x00c5d570 | `CALL_TERMINATOR`
<a id="insn-004bce90"></a> `004bce90` | `0c f1 7d 92` | and x12,x8,#-0x8 | `FALL_THROUGH`
<a id="insn-004bce94"></a> `004bce94` | `ad 41 00 91` | add x13,x13,#0x10 | `FALL_THROUGH`
<a id="insn-004bce98"></a> `004bce98` | `4e 41 00 91` | add x14,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004bce9c"></a> `004bce9c` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-004bcea0"></a> `004bcea0` | `a0 85 7f ad` | ldp q0,q1,[x13, #-0x10] | `FALL_THROUGH`
<a id="insn-004bcea4"></a> `004bcea4` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004bcea8"></a> `004bcea8` | `ad 81 00 91` | add x13,x13,#0x20 | `FALL_THROUGH`
<a id="insn-004bceac"></a> `004bceac` | `c0 85 3f ad` | stp q0,q1,[x14, #-0x10] | `FALL_THROUGH`
<a id="insn-004bceb0"></a> `004bceb0` | `ce 81 00 91` | add x14,x14,#0x20 | `FALL_THROUGH`
<a id="insn-004bceb4"></a> `004bceb4` | `61 ff ff 54` | b.ne 0x004bcea0 | `CONDITIONAL_JUMP`
<a id="insn-004bceb8"></a> `004bceb8` | `1f 01 0c eb` | cmp x8,x12 | `FALL_THROUGH`
<a id="insn-004bcebc"></a> `004bcebc` | `80 fb ff 54` | b.eq 0x004bce2c | `CONDITIONAL_JUMP`
<a id="insn-004bcec0"></a> `004bcec0` | `d1 ff ff 17` | b 0x004bce04 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`004bccec`](#insn-004bccec) 範囲 `[['004bccec', '004bcd07']]`
  - `CONDITIONAL_JUMP` [`004bcd04`](#insn-004bcd04) → [`004bcd50`](#insn-004bcd50)
  - `FALL_THROUGH` [`004bcd04`](#insn-004bcd04) → [`004bcd08`](#insn-004bcd08)
- ブロック [`004bcd08`](#insn-004bcd08) 範囲 `[['004bcd08', '004bcd1f']]`
  - `CONDITIONAL_JUMP` [`004bcd1c`](#insn-004bcd1c) → [`004bcd38`](#insn-004bcd38)
  - `FALL_THROUGH` [`004bcd1c`](#insn-004bcd1c) → [`004bcd20`](#insn-004bcd20)
- ブロック [`004bcd20`](#insn-004bcd20) 範囲 `[['004bcd20', '004bcd23']]`
  - `FALL_THROUGH` [`004bcd20`](#insn-004bcd20) → [`004bcd24`](#insn-004bcd24)
- ブロック [`004bcd24`](#insn-004bcd24) 範囲 `[['004bcd24', '004bcd2b']]`
  - `CONDITIONAL_JUMP` [`004bcd28`](#insn-004bcd28) → [`004bcd38`](#insn-004bcd38)
  - `FALL_THROUGH` [`004bcd28`](#insn-004bcd28) → [`004bcd2c`](#insn-004bcd2c)
- ブロック [`004bcd2c`](#insn-004bcd2c) 範囲 `[['004bcd2c', '004bcd33']]`
  - `CONDITIONAL_JUMP` [`004bcd30`](#insn-004bcd30) → [`004bcd24`](#insn-004bcd24)
  - `FALL_THROUGH` [`004bcd30`](#insn-004bcd30) → [`004bcd34`](#insn-004bcd34)
- ブロック [`004bcd34`](#insn-004bcd34) 範囲 `[['004bcd34', '004bcd37']]`
  - `UNCONDITIONAL_JUMP` [`004bcd34`](#insn-004bcd34) → [`004bce74`](#insn-004bce74)
- ブロック [`004bcd38`](#insn-004bcd38) 範囲 `[['004bcd38', '004bcd3b']]`
  - `CONDITIONAL_JUMP` [`004bcd38`](#insn-004bcd38) → [`004bce74`](#insn-004bce74)
  - `FALL_THROUGH` [`004bcd38`](#insn-004bcd38) → [`004bcd3c`](#insn-004bcd3c)
- ブロック [`004bcd3c`](#insn-004bcd3c) 範囲 `[['004bcd3c', '004bcd47']]`
  - `CONDITIONAL_JUMP` [`004bcd44`](#insn-004bcd44) → [`004bcd6c`](#insn-004bcd6c)
  - `FALL_THROUGH` [`004bcd44`](#insn-004bcd44) → [`004bcd48`](#insn-004bcd48)
- ブロック [`004bcd48`](#insn-004bcd48) 範囲 `[['004bcd48', '004bcd4f']]`
  - `UNCONDITIONAL_JUMP` [`004bcd4c`](#insn-004bcd4c) → [`004bcd70`](#insn-004bcd70)
- ブロック [`004bcd50`](#insn-004bcd50) 範囲 `[['004bcd50', '004bcd6b']]`
- ブロック [`004bcd6c`](#insn-004bcd6c) 範囲 `[['004bcd6c', '004bcd6f']]`
  - `FALL_THROUGH` [`004bcd6c`](#insn-004bcd6c) → [`004bcd70`](#insn-004bcd70)
- ブロック [`004bcd70`](#insn-004bcd70) 範囲 `[['004bcd70', '004bcd77']]`
  - `FALL_THROUGH` [`004bcd74`](#insn-004bcd74) → [`004bcd78`](#insn-004bcd78)
- ブロック [`004bcd78`](#insn-004bcd78) 範囲 `[['004bcd78', '004bcd83']]`
  - `CONDITIONAL_JUMP` [`004bcd80`](#insn-004bcd80) → [`004bcd8c`](#insn-004bcd8c)
  - `FALL_THROUGH` [`004bcd80`](#insn-004bcd80) → [`004bcd84`](#insn-004bcd84)
- ブロック [`004bcd84`](#insn-004bcd84) 範囲 `[['004bcd84', '004bcd8b']]`
  - `CONDITIONAL_JUMP` [`004bcd88`](#insn-004bcd88) → [`004bcd78`](#insn-004bcd78)
  - `FALL_THROUGH` [`004bcd88`](#insn-004bcd88) → [`004bcd8c`](#insn-004bcd8c)
- ブロック [`004bcd8c`](#insn-004bcd8c) 範囲 `[['004bcd8c', '004bcd97']]`
  - `CONDITIONAL_JUMP` [`004bcd94`](#insn-004bcd94) → [`004bce74`](#insn-004bce74)
  - `FALL_THROUGH` [`004bcd94`](#insn-004bcd94) → [`004bcd98`](#insn-004bcd98)
- ブロック [`004bcd98`](#insn-004bcd98) 範囲 `[['004bcd98', '004bcda3']]`
  - `CONDITIONAL_JUMP` [`004bcda0`](#insn-004bcda0) → [`004bcdb4`](#insn-004bcdb4)
  - `FALL_THROUGH` [`004bcda0`](#insn-004bcda0) → [`004bcda4`](#insn-004bcda4)
- ブロック [`004bcda4`](#insn-004bcda4) 範囲 `[['004bcda4', '004bcdab']]`
  - `CONDITIONAL_JUMP` [`004bcda8`](#insn-004bcda8) → [`004bcdb4`](#insn-004bcdb4)
  - `FALL_THROUGH` [`004bcda8`](#insn-004bcda8) → [`004bcdac`](#insn-004bcdac)
- ブロック [`004bcdac`](#insn-004bcdac) 範囲 `[['004bcdac', '004bcdb3']]`
  - `CONDITIONAL_JUMP` [`004bcdb0`](#insn-004bcdb0) → [`004bcda4`](#insn-004bcda4)
  - `FALL_THROUGH` [`004bcdb0`](#insn-004bcdb0) → [`004bcdb4`](#insn-004bcdb4)
- ブロック [`004bcdb4`](#insn-004bcdb4) 範囲 `[['004bcdb4', '004bcdd3']]`
  - `CONDITIONAL_JUMP` [`004bcdd0`](#insn-004bcdd0) → [`004bce60`](#insn-004bce60)
  - `FALL_THROUGH` [`004bcdd0`](#insn-004bcdd0) → [`004bcdd4`](#insn-004bcdd4)
- ブロック [`004bcdd4`](#insn-004bcdd4) 範囲 `[['004bcdd4', '004bcdd7']]`
  - `CONDITIONAL_JUMP` [`004bcdd4`](#insn-004bcdd4) → [`004bce60`](#insn-004bce60)
  - `FALL_THROUGH` [`004bcdd4`](#insn-004bcdd4) → [`004bcdd8`](#insn-004bcdd8)
- ブロック [`004bcdd8`](#insn-004bcdd8) 範囲 `[['004bcdd8', '004bcdeb']]`
  - `CONDITIONAL_JUMP` [`004bcde8`](#insn-004bcde8) → [`004bce00`](#insn-004bce00)
  - `FALL_THROUGH` [`004bcde8`](#insn-004bcde8) → [`004bcdec`](#insn-004bcdec)
- ブロック [`004bcdec`](#insn-004bcdec) 範囲 `[['004bcdec', '004bcdff']]`
  - `CONDITIONAL_JUMP` [`004bcdfc`](#insn-004bcdfc) → [`004bce90`](#insn-004bce90)
  - `FALL_THROUGH` [`004bcdfc`](#insn-004bcdfc) → [`004bce00`](#insn-004bce00)
- ブロック [`004bce00`](#insn-004bce00) 範囲 `[['004bce00', '004bce03']]`
  - `FALL_THROUGH` [`004bce00`](#insn-004bce00) → [`004bce04`](#insn-004bce04)
- ブロック [`004bce04`](#insn-004bce04) 範囲 `[['004bce04', '004bce1b']]`
  - `FALL_THROUGH` [`004bce18`](#insn-004bce18) → [`004bce1c`](#insn-004bce1c)
- ブロック [`004bce1c`](#insn-004bce1c) 範囲 `[['004bce1c', '004bce2b']]`
  - `CONDITIONAL_JUMP` [`004bce28`](#insn-004bce28) → [`004bce1c`](#insn-004bce1c)
  - `FALL_THROUGH` [`004bce28`](#insn-004bce28) → [`004bce2c`](#insn-004bce2c)
- ブロック [`004bce2c`](#insn-004bce2c) 範囲 `[['004bce2c', '004bce2f']]`
  - `CONDITIONAL_JUMP` [`004bce2c`](#insn-004bce2c) → [`004bce60`](#insn-004bce60)
  - `FALL_THROUGH` [`004bce2c`](#insn-004bce2c) → [`004bce30`](#insn-004bce30)
- ブロック [`004bce30`](#insn-004bce30) 範囲 `[['004bce30', '004bce3f']]`
  - `FALL_THROUGH` [`004bce3c`](#insn-004bce3c) → [`004bce40`](#insn-004bce40)
- ブロック [`004bce40`](#insn-004bce40) 範囲 `[['004bce40', '004bce5f']]`
  - `CONDITIONAL_JUMP` [`004bce5c`](#insn-004bce5c) → [`004bce40`](#insn-004bce40)
  - `FALL_THROUGH` [`004bce5c`](#insn-004bce5c) → [`004bce60`](#insn-004bce60)
- ブロック [`004bce60`](#insn-004bce60) 範囲 `[['004bce60', '004bce73']]`
- ブロック [`004bce74`](#insn-004bce74) 範囲 `[['004bce74', '004bce8f']]`
- ブロック [`004bce90`](#insn-004bce90) 範囲 `[['004bce90', '004bce9f']]`
  - `FALL_THROUGH` [`004bce9c`](#insn-004bce9c) → [`004bcea0`](#insn-004bcea0)
- ブロック [`004bcea0`](#insn-004bcea0) 範囲 `[['004bcea0', '004bceb7']]`
  - `CONDITIONAL_JUMP` [`004bceb4`](#insn-004bceb4) → [`004bcea0`](#insn-004bcea0)
  - `FALL_THROUGH` [`004bceb4`](#insn-004bceb4) → [`004bceb8`](#insn-004bceb8)
- ブロック [`004bceb8`](#insn-004bceb8) 範囲 `[['004bceb8', '004bcebf']]`
  - `CONDITIONAL_JUMP` [`004bcebc`](#insn-004bcebc) → [`004bce2c`](#insn-004bce2c)
  - `FALL_THROUGH` [`004bcebc`](#insn-004bcebc) → [`004bcec0`](#insn-004bcec0)
- ブロック [`004bcec0`](#insn-004bcec0) 範囲 `[['004bcec0', '004bcec3']]`
  - `UNCONDITIONAL_JUMP` [`004bcec0`](#insn-004bcec0) → [`004bce04`](#insn-004bce04)

## 命令位置別の参照

- [`004bccec`](#insn-004bccec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bccf0`](#insn-004bccf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bccf4`](#insn-004bccf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bccf8`](#insn-004bccf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd04`](#insn-004bcd04) → [`004bcd50`](#insn-004bcd50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd1c`](#insn-004bcd1c) → [`004bcd38`](#insn-004bcd38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd28`](#insn-004bcd28) → [`004bcd38`](#insn-004bcd38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd30`](#insn-004bcd30) → [`004bcd24`](#insn-004bcd24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd34`](#insn-004bcd34) → [`004bce74`](#insn-004bce74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd38`](#insn-004bcd38) → [`004bce74`](#insn-004bce74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd44`](#insn-004bcd44) → [`004bcd6c`](#insn-004bcd6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd4c`](#insn-004bcd4c) → [`004bcd70`](#insn-004bcd70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd58`](#insn-004bcd58) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd5c`](#insn-004bcd5c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd60`](#insn-004bcd60) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd64`](#insn-004bcd64) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd68`](#insn-004bcd68) → [`00c5d790`](../00c5d/00c5d790.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d790` · 推定シンボル `None` · 推定型 `None`
- [`004bcd80`](#insn-004bcd80) → [`004bcd8c`](#insn-004bcd8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd88`](#insn-004bcd88) → [`004bcd78`](#insn-004bcd78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcd94`](#insn-004bcd94) → [`004bce74`](#insn-004bce74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcda0`](#insn-004bcda0) → [`004bcdb4`](#insn-004bcdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcda8`](#insn-004bcda8) → [`004bcdb4`](#insn-004bcdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcdb0`](#insn-004bcdb0) → [`004bcda4`](#insn-004bcda4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcdc8`](#insn-004bcdc8) → [`00c5d870`](../00c5d/00c5d870.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d870` · 推定シンボル `None` · 推定型 `None`
- [`004bcdd0`](#insn-004bcdd0) → [`004bce60`](#insn-004bce60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcdd4`](#insn-004bcdd4) → [`004bce60`](#insn-004bce60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcde8`](#insn-004bcde8) → [`004bce00`](#insn-004bce00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcdfc`](#insn-004bcdfc) → [`004bce90`](#insn-004bce90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce28`](#insn-004bce28) → [`004bce1c`](#insn-004bce1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce2c`](#insn-004bce2c) → [`004bce60`](#insn-004bce60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce5c`](#insn-004bce5c) → [`004bce40`](#insn-004bce40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce60`](#insn-004bce60) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce64`](#insn-004bce64) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce68`](#insn-004bce68) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce6c`](#insn-004bce6c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce7c`](#insn-004bce7c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce80`](#insn-004bce80) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce84`](#insn-004bce84) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce88`](#insn-004bce88) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bce8c`](#insn-004bce8c) → [`00c5d570`](../00c5d/00c5d570.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d570` · 推定シンボル `None` · 推定型 `None`
- [`004bceb4`](#insn-004bceb4) → [`004bcea0`](#insn-004bcea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcebc`](#insn-004bcebc) → [`004bce2c`](#insn-004bce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bcec0`](#insn-004bcec0) → [`004bce04`](#insn-004bce04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bccec`](#insn-004bccec)

~~~json
{
  "source": "004bccec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bccf0`](#insn-004bccf0)

~~~json
{
  "source": "004bccf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bccf4`](#insn-004bccf4)

~~~json
{
  "source": "004bccf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bccf8`](#insn-004bccf8)

~~~json
{
  "source": "004bccf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd04`](#insn-004bcd04)

~~~json
{
  "source": "004bcd04",
  "target": "004bcd50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd1c`](#insn-004bcd1c)

~~~json
{
  "source": "004bcd1c",
  "target": "004bcd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd28`](#insn-004bcd28)

~~~json
{
  "source": "004bcd28",
  "target": "004bcd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd30`](#insn-004bcd30)

~~~json
{
  "source": "004bcd30",
  "target": "004bcd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd34`](#insn-004bcd34)

~~~json
{
  "source": "004bcd34",
  "target": "004bce74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd38`](#insn-004bcd38)

~~~json
{
  "source": "004bcd38",
  "target": "004bce74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd44`](#insn-004bcd44)

~~~json
{
  "source": "004bcd44",
  "target": "004bcd6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd4c`](#insn-004bcd4c)

~~~json
{
  "source": "004bcd4c",
  "target": "004bcd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd58`](#insn-004bcd58)

~~~json
{
  "source": "004bcd58",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd5c`](#insn-004bcd5c)

~~~json
{
  "source": "004bcd5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd60`](#insn-004bcd60)

~~~json
{
  "source": "004bcd60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd64`](#insn-004bcd64)

~~~json
{
  "source": "004bcd64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd68`](#insn-004bcd68)

~~~json
{
  "source": "004bcd68",
  "target": "00c5d790",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bcd80`](#insn-004bcd80)

~~~json
{
  "source": "004bcd80",
  "target": "004bcd8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd88`](#insn-004bcd88)

~~~json
{
  "source": "004bcd88",
  "target": "004bcd78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcd94`](#insn-004bcd94)

~~~json
{
  "source": "004bcd94",
  "target": "004bce74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcda0`](#insn-004bcda0)

~~~json
{
  "source": "004bcda0",
  "target": "004bcdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcda8`](#insn-004bcda8)

~~~json
{
  "source": "004bcda8",
  "target": "004bcdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcdb0`](#insn-004bcdb0)

~~~json
{
  "source": "004bcdb0",
  "target": "004bcda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcdc8`](#insn-004bcdc8)

~~~json
{
  "source": "004bcdc8",
  "target": "00c5d870",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bcdd0`](#insn-004bcdd0)

~~~json
{
  "source": "004bcdd0",
  "target": "004bce60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcdd4`](#insn-004bcdd4)

~~~json
{
  "source": "004bcdd4",
  "target": "004bce60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcde8`](#insn-004bcde8)

~~~json
{
  "source": "004bcde8",
  "target": "004bce00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcdfc`](#insn-004bcdfc)

~~~json
{
  "source": "004bcdfc",
  "target": "004bce90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce28`](#insn-004bce28)

~~~json
{
  "source": "004bce28",
  "target": "004bce1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce2c`](#insn-004bce2c)

~~~json
{
  "source": "004bce2c",
  "target": "004bce60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce5c`](#insn-004bce5c)

~~~json
{
  "source": "004bce5c",
  "target": "004bce40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce60`](#insn-004bce60)

~~~json
{
  "source": "004bce60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce64`](#insn-004bce64)

~~~json
{
  "source": "004bce64",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce68`](#insn-004bce68)

~~~json
{
  "source": "004bce68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce6c`](#insn-004bce6c)

~~~json
{
  "source": "004bce6c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce7c`](#insn-004bce7c)

~~~json
{
  "source": "004bce7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce80`](#insn-004bce80)

~~~json
{
  "source": "004bce80",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce84`](#insn-004bce84)

~~~json
{
  "source": "004bce84",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce88`](#insn-004bce88)

~~~json
{
  "source": "004bce88",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bce8c`](#insn-004bce8c)

~~~json
{
  "source": "004bce8c",
  "target": "00c5d570",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bceb4`](#insn-004bceb4)

~~~json
{
  "source": "004bceb4",
  "target": "004bcea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcebc`](#insn-004bcebc)

~~~json
{
  "source": "004bcebc",
  "target": "004bce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bcec0`](#insn-004bcec0)

~~~json
{
  "source": "004bcec0",
  "target": "004bce04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

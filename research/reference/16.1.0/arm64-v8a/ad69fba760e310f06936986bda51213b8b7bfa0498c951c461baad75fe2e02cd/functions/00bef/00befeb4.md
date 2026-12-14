# 00befeb4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0140.md#review-1cbbb011084460b7ee7de2419dc834ae)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00befeb4",
  "name": "FUN_00befeb4",
  "size": 704,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bb6cc39d560e352c0a0ce84ee69ac8fe3ff8a2446890869afcc3d8cb90bc05ec",
  "source_text_sha256": "bb6cc39d560e352c0a0ce84ee69ac8fe3ff8a2446890869afcc3d8cb90bc05ec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00befeb4",
        "00bf0173"
      ]
    ],
    "bytes_sha256": "7ea56d5972a051beb45bb1723b0970a106d4c4eda3cd300874443a57388e77b1",
    "instruction_count": 176,
    "instruction_bytes": 704,
    "body_bytes": 704,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be92ac](../00be9/00be92ac.md)

## 呼び出し先

- [00bf0174](../00bf0/00bf0174.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4903 bytes

~~~c

bool FUN_00befeb4(ushort *param_1,ushort *param_2)

{
  ushort uVar1;
  long lVar2;
  ushort uVar3;
  ushort uVar4;
  ulong uVar5;
  int iVar6;
  ushort uVar7;
  ushort *puVar8;
  long lVar9;
  ushort uVar10;
  ushort *puVar11;
  ushort *puVar12;
  long lVar13;
  ushort *puVar14;
  
  uVar5 = (long)param_2 - (long)param_1 >> 1;
  if (2 < (long)uVar5) {
    if (uVar5 == 3) {
      uVar10 = param_1[1];
      uVar4 = *param_1;
      uVar1 = param_2[-1];
      if (uVar4 <= uVar10) {
        if (uVar10 <= uVar1) {
          return true;
        }
                    /* try { // try from 00beffe8 to 00cf0023 has its CatchHandler @ 00beffe8
                       catch() { ... } // from try @ 00beffe8 with catch @ 00beffe8
                       catch() { ... } // from try @ 00bf00d0 with catch @ 00beffe8 */
        param_1[1] = uVar1;
        param_2[-1] = uVar10;
        uVar4 = *param_1;
        if (param_1[1] < uVar4) {
          *param_1 = param_1[1];
          param_1[1] = uVar4;
          return true;
        }
        return true;
      }
      if (uVar1 < uVar10) {
        *param_1 = uVar1;
      }
      else {
        *param_1 = uVar10;
        param_1[1] = uVar4;
        if (uVar4 <= param_2[-1]) {
          return true;
        }
        param_1[1] = param_2[-1];
      }
      goto LAB_00bf0148;
    }
    if (uVar5 != 4) {
      if (uVar5 == 5) {
        FUN_00bf0174(param_1,param_1 + 1,param_1 + 2,param_1 + 3,param_2 + -1);
        return true;
      }
      goto LAB_00beff48;
    }
    uVar4 = *param_1;
    puVar12 = param_1 + 1;
    uVar10 = *puVar12;
    puVar8 = param_1 + 2;
    uVar1 = *puVar8;
    puVar11 = param_1;
    if (uVar10 < uVar4) {
      puVar14 = puVar8;
      uVar3 = uVar4;
      if (uVar10 <= uVar1) {
        *param_1 = uVar10;
        param_1[1] = uVar4;
        uVar10 = uVar1;
        puVar11 = puVar12;
        goto joined_r0x00bf00d4;
      }
    }
    else {
      uVar7 = uVar1;
      if (uVar10 <= uVar1) goto LAB_00bf00ec;
                    /* try { // try from 00bf00c8 to 00cf00cf has its CatchHandler @ 00bf0188 */
      *puVar12 = uVar1;
                    /* try { // try from 00bf00d0 to 00cf01cf has its CatchHandler @ 00beffe8 */
      *puVar8 = uVar10;
      puVar14 = puVar12;
      uVar3 = uVar10;
joined_r0x00bf00d4:
      uVar7 = uVar10;
      if (uVar4 <= uVar1) goto LAB_00bf00ec;
    }
    *puVar11 = uVar1;
    *puVar14 = uVar4;
    uVar7 = uVar3;
LAB_00bf00ec:
    if (uVar7 <= param_2[-1]) {
      return true;
    }
    *puVar8 = param_2[-1];
    param_2[-1] = uVar7;
    uVar4 = *puVar8;
    uVar10 = *puVar12;
    if (uVar4 < uVar10) {
      uVar1 = *param_1;
      param_1[1] = uVar4;
      param_1[2] = uVar10;
      if (uVar4 < uVar1) {
        *param_1 = uVar4;
        param_1[1] = uVar1;
        return true;
      }
      return true;
    }
    return true;
  }
  if (uVar5 < 2) {
    return true;
  }
  if (uVar5 == 2) {
    uVar4 = *param_1;
    if (uVar4 <= param_2[-1]) {
      return true;
    }
    *param_1 = param_2[-1];
LAB_00bf0148:
    param_2[-1] = uVar4;
    return true;
  }
LAB_00beff48:
  uVar4 = *param_1;
  puVar8 = param_1 + 1;
  uVar10 = *puVar8;
  puVar12 = param_1 + 2;
  uVar1 = *puVar12;
  puVar11 = param_1;
  if (uVar10 < uVar4) {
    puVar14 = puVar12;
    if (uVar10 <= uVar1) {
      *param_1 = uVar10;
      param_1[1] = uVar4;
      puVar11 = puVar8;
      goto joined_r0x00bf0028;
    }
  }
  else {
    if (uVar10 <= uVar1) goto LAB_00bf0034;
    *puVar8 = uVar1;
                    /* try { // try from 00bf0024 to 00cf002b has its CatchHandler @ 00bf01a4 */
    *puVar12 = uVar10;
    puVar14 = puVar8;
joined_r0x00bf0028:
    if (uVar4 <= uVar1) goto LAB_00bf0034;
  }
  *puVar11 = uVar1;
  *puVar14 = uVar4;
LAB_00bf0034:
  if (param_1 + 3 != param_2) {
    iVar6 = 0;
    lVar9 = 6;
    puVar11 = param_1 + 3;
    do {
      puVar8 = puVar11;
      uVar4 = *puVar8;
      uVar10 = *puVar12;
      lVar13 = lVar9;
                    /* try { // try from 00bf0084 to 00cf008b has its CatchHandler @ 00bf0188 */
      if (uVar4 < uVar10) {
        do {
          lVar2 = lVar13 + -2;
          *(ushort *)((long)param_1 + lVar13) = uVar10;
          puVar11 = param_1;
          if (lVar2 == 0) goto LAB_00bf0050;
                    /* try { // try from 00bf0098 to 00cf00bb has its CatchHandler @ 00bf01a8 */
          uVar10 = *(ushort *)((long)param_1 + lVar13 + -4);
          lVar13 = lVar2;
        } while (uVar4 < uVar10);
        puVar11 = (ushort *)((long)param_1 + lVar2);
LAB_00bf0050:
        iVar6 = iVar6 + 1;
        *puVar11 = uVar4;
                    /* try { // try from 00bf0058 to 00cf006b has its CatchHandler @ 00bf018c */
        if (iVar6 == 8) {
          return puVar8 + 1 == param_2;
        }
      }
      lVar9 = lVar9 + 2;
      puVar11 = puVar8 + 1;
      puVar12 = puVar8;
    } while (puVar8 + 1 != param_2);
  }
  return true;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00befeb4"></a> `00befeb4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00befeb8"></a> `00befeb8` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00befebc"></a> `00befebc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00befec0"></a> `00befec0` | `28 00 00 cb` | sub x8,x1,x0 | `FALL_THROUGH`
<a id="insn-00befec4"></a> `00befec4` | `08 fd 41 93` | asr x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00befec8"></a> `00befec8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befecc"></a> `00befecc` | `4c 01 00 54` | b.gt 0x00befef4 | `CONDITIONAL_JUMP`
<a id="insn-00befed0"></a> `00befed0` | `23 14 00 54` | b.cc 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00befed4"></a> `00befed4` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befed8"></a> `00befed8` | `81 03 00 54` | b.ne 0x00beff48 | `CONDITIONAL_JUMP`
<a id="insn-00befedc"></a> `00befedc` | `29 e0 5f 78` | ldurh w9,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00befee0"></a> `00befee0` | `08 00 40 79` | ldrh w8,[x0] | `FALL_THROUGH`
<a id="insn-00befee4"></a> `00befee4` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00befee8"></a> `00befee8` | `62 13 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00befeec"></a> `00befeec` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00befef0"></a> `00befef0` | `96 00 00 14` | b 0x00bf0148 | `UNCONDITIONAL_JUMP`
<a id="insn-00befef4"></a> `00befef4` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00befef8"></a> `00befef8` | `60 01 00 54` | b.eq 0x00beff24 | `CONDITIONAL_JUMP`
<a id="insn-00befefc"></a> `00befefc` | `1f 11 00 f1` | cmp x8,#0x4 | `FALL_THROUGH`
<a id="insn-00beff00"></a> `00beff00` | `80 04 00 54` | b.eq 0x00beff90 | `CONDITIONAL_JUMP`
<a id="insn-00beff04"></a> `00beff04` | `1f 15 00 f1` | cmp x8,#0x5 | `FALL_THROUGH`
<a id="insn-00beff08"></a> `00beff08` | `01 02 00 54` | b.ne 0x00beff48 | `CONDITIONAL_JUMP`
<a id="insn-00beff0c"></a> `00beff0c` | `24 08 00 d1` | sub x4,x1,#0x2 | `FALL_THROUGH`
<a id="insn-00beff10"></a> `00beff10` | `01 08 00 91` | add x1,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00beff14"></a> `00beff14` | `02 10 00 91` | add x2,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00beff18"></a> `00beff18` | `03 18 00 91` | add x3,x0,#0x6 | `FALL_THROUGH`
<a id="insn-00beff1c"></a> `00beff1c` | `96 00 00 94` | bl 0x00bf0174 | `UNCONDITIONAL_CALL`
<a id="insn-00beff20"></a> `00beff20` | `8d 00 00 14` | b 0x00bf0154 | `UNCONDITIONAL_JUMP`
<a id="insn-00beff24"></a> `00beff24` | `09 04 40 79` | ldrh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00beff28"></a> `00beff28` | `08 00 40 79` | ldrh w8,[x0] | `FALL_THROUGH`
<a id="insn-00beff2c"></a> `00beff2c` | `2a e0 5f 78` | ldurh w10,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00beff30"></a> `00beff30` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beff34"></a> `00beff34` | `62 05 00 54` | b.cs 0x00beffe0 | `CONDITIONAL_JUMP`
<a id="insn-00beff38"></a> `00beff38` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00beff3c"></a> `00beff3c` | `a2 0f 00 54` | b.cs 0x00bf0130 | `CONDITIONAL_JUMP`
<a id="insn-00beff40"></a> `00beff40` | `0a 00 00 79` | strh w10,[x0] | `FALL_THROUGH`
<a id="insn-00beff44"></a> `00beff44` | `81 00 00 14` | b 0x00bf0148 | `UNCONDITIONAL_JUMP`
<a id="insn-00beff48"></a> `00beff48` | `ea 03 00 aa` | mov x10,x0 | `FALL_THROUGH`
<a id="insn-00beff4c"></a> `00beff4c` | `08 00 40 79` | ldrh w8,[x0] | `FALL_THROUGH`
<a id="insn-00beff50"></a> `00beff50` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00beff54"></a> `00beff54` | `4c 2d 40 78` | ldrh w12,[x10, #0x2]! | `FALL_THROUGH`
<a id="insn-00beff58"></a> `00beff58` | `69 4d 40 78` | ldrh w9,[x11, #0x4]! | `FALL_THROUGH`
<a id="insn-00beff5c"></a> `00beff5c` | `9f 01 08 6b` | cmp w12,w8 | `FALL_THROUGH`
<a id="insn-00beff60"></a> `00beff60` | `62 05 00 54` | b.cs 0x00bf000c | `CONDITIONAL_JUMP`
<a id="insn-00beff64"></a> `00beff64` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00beff68"></a> `00beff68` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beff6c"></a> `00beff6c` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00beff70"></a> `00beff70` | `e3 05 00 54` | b.cc 0x00bf002c | `CONDITIONAL_JUMP`
<a id="insn-00beff74"></a> `00beff74` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00beff78"></a> `00beff78` | `ed 03 0a aa` | mov x13,x10 | `FALL_THROUGH`
<a id="insn-00beff7c"></a> `00beff7c` | `ee 03 0b aa` | mov x14,x11 | `FALL_THROUGH`
<a id="insn-00beff80"></a> `00beff80` | `0c 00 00 79` | strh w12,[x0] | `FALL_THROUGH`
<a id="insn-00beff84"></a> `00beff84` | `08 04 00 79` | strh w8,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00beff88"></a> `00beff88` | `23 05 00 54` | b.cc 0x00bf002c | `CONDITIONAL_JUMP`
<a id="insn-00beff8c"></a> `00beff8c` | `2a 00 00 14` | b 0x00bf0034 | `UNCONDITIONAL_JUMP`
<a id="insn-00beff90"></a> `00beff90` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00beff94"></a> `00beff94` | `0b 00 40 79` | ldrh w11,[x0] | `FALL_THROUGH`
<a id="insn-00beff98"></a> `00beff98` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00beff9c"></a> `00beff9c` | `0a 2d 40 78` | ldrh w10,[x8, #0x2]! | `FALL_THROUGH`
<a id="insn-00beffa0"></a> `00beffa0` | `2c 4d 40 78` | ldrh w12,[x9, #0x4]! | `FALL_THROUGH`
<a id="insn-00beffa4"></a> `00beffa4` | `5f 01 0b 6b` | cmp w10,w11 | `FALL_THROUGH`
<a id="insn-00beffa8"></a> `00beffa8` | `62 08 00 54` | b.cs 0x00bf00b4 | `CONDITIONAL_JUMP`
<a id="insn-00beffac"></a> `00beffac` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00beffb0"></a> `00beffb0` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00beffb4"></a> `00beffb4` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00beffb8"></a> `00beffb8` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00beffbc"></a> `00beffbc` | `e3 08 00 54` | b.cc 0x00bf00d8 | `CONDITIONAL_JUMP`
<a id="insn-00beffc0"></a> `00beffc0` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00beffc4"></a> `00beffc4` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-00beffc8"></a> `00beffc8` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00beffcc"></a> `00beffcc` | `e2 03 0b 2a` | mov w2,w11 | `FALL_THROUGH`
<a id="insn-00beffd0"></a> `00beffd0` | `0a 00 00 79` | strh w10,[x0] | `FALL_THROUGH`
<a id="insn-00beffd4"></a> `00beffd4` | `0b 04 00 79` | strh w11,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00beffd8"></a> `00beffd8` | `03 08 00 54` | b.cc 0x00bf00d8 | `CONDITIONAL_JUMP`
<a id="insn-00beffdc"></a> `00beffdc` | `43 00 00 14` | b 0x00bf00e8 | `UNCONDITIONAL_JUMP`
<a id="insn-00beffe0"></a> `00beffe0` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00beffe4"></a> `00beffe4` | `82 0b 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00beffe8"></a> `00beffe8` | `0a 04 00 79` | strh w10,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00beffec"></a> `00beffec` | `29 e0 1f 78` | sturh w9,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00befff0"></a> `00befff0` | `09 04 40 79` | ldrh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00befff4"></a> `00befff4` | `08 00 40 79` | ldrh w8,[x0] | `FALL_THROUGH`
<a id="insn-00befff8"></a> `00befff8` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00befffc"></a> `00befffc` | `c2 0a 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0000"></a> `00bf0000` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0004"></a> `00bf0004` | `08 04 00 79` | strh w8,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bf0008"></a> `00bf0008` | `53 00 00 14` | b 0x00bf0154 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf000c"></a> `00bf000c` | `3f 01 0c 6b` | cmp w9,w12 | `FALL_THROUGH`
<a id="insn-00bf0010"></a> `00bf0010` | `22 01 00 54` | b.cs 0x00bf0034 | `CONDITIONAL_JUMP`
<a id="insn-00bf0014"></a> `00bf0014` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bf0018"></a> `00bf0018` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00bf001c"></a> `00bf001c` | `ee 03 0a aa` | mov x14,x10 | `FALL_THROUGH`
<a id="insn-00bf0020"></a> `00bf0020` | `49 01 00 79` | strh w9,[x10] | `FALL_THROUGH`
<a id="insn-00bf0024"></a> `00bf0024` | `6c 01 00 79` | strh w12,[x11] | `FALL_THROUGH`
<a id="insn-00bf0028"></a> `00bf0028` | `62 00 00 54` | b.cs 0x00bf0034 | `CONDITIONAL_JUMP`
<a id="insn-00bf002c"></a> `00bf002c` | `a9 01 00 79` | strh w9,[x13] | `FALL_THROUGH`
<a id="insn-00bf0030"></a> `00bf0030` | `c8 01 00 79` | strh w8,[x14] | `FALL_THROUGH`
<a id="insn-00bf0034"></a> `00bf0034` | `08 18 00 91` | add x8,x0,#0x6 | `FALL_THROUGH`
<a id="insn-00bf0038"></a> `00bf0038` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00bf003c"></a> `00bf003c` | `c0 08 00 54` | b.eq 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0040"></a> `00bf0040` | `e9 03 1f 2a` | mov w9,wzr | `FALL_THROUGH`
<a id="insn-00bf0044"></a> `00bf0044` | `ca 00 80 52` | mov w10,#0x6 | `FALL_THROUGH`
<a id="insn-00bf0048"></a> `00bf0048` | `0c 00 00 14` | b 0x00bf0078 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf004c"></a> `00bf004c` | `eb 03 00 aa` | mov x11,x0 | `FALL_THROUGH`
<a id="insn-00bf0050"></a> `00bf0050` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0054"></a> `00bf0054` | `6c 01 00 79` | strh w12,[x11] | `FALL_THROUGH`
<a id="insn-00bf0058"></a> `00bf0058` | `3f 21 00 71` | cmp w9,#0x8 | `FALL_THROUGH`
<a id="insn-00bf005c"></a> `00bf005c` | `40 08 00 54` | b.eq 0x00bf0164 | `CONDITIONAL_JUMP`
<a id="insn-00bf0060"></a> `00bf0060` | `0c 09 00 91` | add x12,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0064"></a> `00bf0064` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-00bf0068"></a> `00bf0068` | `4a 09 00 91` | add x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00bf006c"></a> `00bf006c` | `9f 01 01 eb` | cmp x12,x1 | `FALL_THROUGH`
<a id="insn-00bf0070"></a> `00bf0070` | `e8 03 0c aa` | mov x8,x12 | `FALL_THROUGH`
<a id="insn-00bf0074"></a> `00bf0074` | `00 07 00 54` | b.eq 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0078"></a> `00bf0078` | `0c 01 40 79` | ldrh w12,[x8] | `FALL_THROUGH`
<a id="insn-00bf007c"></a> `00bf007c` | `6b 01 40 79` | ldrh w11,[x11] | `FALL_THROUGH`
<a id="insn-00bf0080"></a> `00bf0080` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bf0084"></a> `00bf0084` | `e2 fe ff 54` | b.cs 0x00bf0060 | `CONDITIONAL_JUMP`
<a id="insn-00bf0088"></a> `00bf0088` | `ee 03 0a aa` | mov x14,x10 | `FALL_THROUGH`
<a id="insn-00bf008c"></a> `00bf008c` | `cd 09 00 f1` | subs x13,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0090"></a> `00bf0090` | `0b 68 2e 78` | strh w11,[x0, x14, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bf0094"></a> `00bf0094` | `c0 fd ff 54` | b.eq 0x00bf004c | `CONDITIONAL_JUMP`
<a id="insn-00bf0098"></a> `00bf0098` | `0b 00 0e 8b` | add x11,x0,x14 | `FALL_THROUGH`
<a id="insn-00bf009c"></a> `00bf009c` | `ee 03 0d aa` | mov x14,x13 | `FALL_THROUGH`
<a id="insn-00bf00a0"></a> `00bf00a0` | `6b c1 5f 78` | ldurh w11,[x11, #-0x4] | `FALL_THROUGH`
<a id="insn-00bf00a4"></a> `00bf00a4` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bf00a8"></a> `00bf00a8` | `23 ff ff 54` | b.cc 0x00bf008c | `CONDITIONAL_JUMP`
<a id="insn-00bf00ac"></a> `00bf00ac` | `0b 00 0d 8b` | add x11,x0,x13 | `FALL_THROUGH`
<a id="insn-00bf00b0"></a> `00bf00b0` | `e8 ff ff 17` | b 0x00bf0050 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf00b4"></a> `00bf00b4` | `9f 01 0a 6b` | cmp w12,w10 | `FALL_THROUGH`
<a id="insn-00bf00b8"></a> `00bf00b8` | `82 01 00 54` | b.cs 0x00bf00e8 | `CONDITIONAL_JUMP`
<a id="insn-00bf00bc"></a> `00bf00bc` | `9f 01 0b 6b` | cmp w12,w11 | `FALL_THROUGH`
<a id="insn-00bf00c0"></a> `00bf00c0` | `ed 03 00 aa` | mov x13,x0 | `FALL_THROUGH`
<a id="insn-00bf00c4"></a> `00bf00c4` | `ee 03 08 aa` | mov x14,x8 | `FALL_THROUGH`
<a id="insn-00bf00c8"></a> `00bf00c8` | `e2 03 0a 2a` | mov w2,w10 | `FALL_THROUGH`
<a id="insn-00bf00cc"></a> `00bf00cc` | `0c 01 00 79` | strh w12,[x8] | `FALL_THROUGH`
<a id="insn-00bf00d0"></a> `00bf00d0` | `2a 01 00 79` | strh w10,[x9] | `FALL_THROUGH`
<a id="insn-00bf00d4"></a> `00bf00d4` | `c2 00 00 54` | b.cs 0x00bf00ec | `CONDITIONAL_JUMP`
<a id="insn-00bf00d8"></a> `00bf00d8` | `ea 03 02 2a` | mov w10,w2 | `FALL_THROUGH`
<a id="insn-00bf00dc"></a> `00bf00dc` | `ac 01 00 79` | strh w12,[x13] | `FALL_THROUGH`
<a id="insn-00bf00e0"></a> `00bf00e0` | `cb 01 00 79` | strh w11,[x14] | `FALL_THROUGH`
<a id="insn-00bf00e4"></a> `00bf00e4` | `02 00 00 14` | b 0x00bf00ec | `UNCONDITIONAL_JUMP`
<a id="insn-00bf00e8"></a> `00bf00e8` | `ea 03 0c 2a` | mov w10,w12 | `FALL_THROUGH`
<a id="insn-00bf00ec"></a> `00bf00ec` | `2b e0 5f 78` | ldurh w11,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00bf00f0"></a> `00bf00f0` | `7f 01 0a 6b` | cmp w11,w10 | `FALL_THROUGH`
<a id="insn-00bf00f4"></a> `00bf00f4` | `02 03 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf00f8"></a> `00bf00f8` | `2b 01 00 79` | strh w11,[x9] | `FALL_THROUGH`
<a id="insn-00bf00fc"></a> `00bf00fc` | `2a e0 1f 78` | sturh w10,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00bf0100"></a> `00bf0100` | `29 01 40 79` | ldrh w9,[x9] | `FALL_THROUGH`
<a id="insn-00bf0104"></a> `00bf0104` | `08 01 40 79` | ldrh w8,[x8] | `FALL_THROUGH`
<a id="insn-00bf0108"></a> `00bf0108` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bf010c"></a> `00bf010c` | `42 02 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0110"></a> `00bf0110` | `0a 00 40 79` | ldrh w10,[x0] | `FALL_THROUGH`
<a id="insn-00bf0114"></a> `00bf0114` | `09 04 00 79` | strh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bf0118"></a> `00bf0118` | `08 08 00 79` | strh w8,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bf011c"></a> `00bf011c` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00bf0120"></a> `00bf0120` | `a2 01 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0124"></a> `00bf0124` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0128"></a> `00bf0128` | `0a 04 00 79` | strh w10,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bf012c"></a> `00bf012c` | `0a 00 00 14` | b 0x00bf0154 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0130"></a> `00bf0130` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0134"></a> `00bf0134` | `08 04 00 79` | strh w8,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bf0138"></a> `00bf0138` | `29 e0 5f 78` | ldurh w9,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00bf013c"></a> `00bf013c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bf0140"></a> `00bf0140` | `a2 00 00 54` | b.cs 0x00bf0154 | `CONDITIONAL_JUMP`
<a id="insn-00bf0144"></a> `00bf0144` | `09 04 00 79` | strh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bf0148"></a> `00bf0148` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bf014c"></a> `00bf014c` | `28 e0 1f 78` | sturh w8,[x1, #-0x2] | `FALL_THROUGH`
<a id="insn-00bf0150"></a> `00bf0150` | `02 00 00 14` | b 0x00bf0158 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0154"></a> `00bf0154` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bf0158"></a> `00bf0158` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bf015c"></a> `00bf015c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf0160"></a> `00bf0160` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf0164"></a> `00bf0164` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf0168"></a> `00bf0168` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00bf016c"></a> `00bf016c` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bf0170"></a> `00bf0170` | `fa ff ff 17` | b 0x00bf0158 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00befeb4`](#insn-00befeb4) 範囲 `[['00befeb4', '00befecf']]`
  - `CONDITIONAL_JUMP` [`00befecc`](#insn-00befecc) → [`00befef4`](#insn-00befef4)
  - `FALL_THROUGH` [`00befecc`](#insn-00befecc) → [`00befed0`](#insn-00befed0)
- ブロック [`00befed0`](#insn-00befed0) 範囲 `[['00befed0', '00befed3']]`
  - `CONDITIONAL_JUMP` [`00befed0`](#insn-00befed0) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00befed0`](#insn-00befed0) → [`00befed4`](#insn-00befed4)
- ブロック [`00befed4`](#insn-00befed4) 範囲 `[['00befed4', '00befedb']]`
  - `CONDITIONAL_JUMP` [`00befed8`](#insn-00befed8) → [`00beff48`](#insn-00beff48)
  - `FALL_THROUGH` [`00befed8`](#insn-00befed8) → [`00befedc`](#insn-00befedc)
- ブロック [`00befedc`](#insn-00befedc) 範囲 `[['00befedc', '00befeeb']]`
  - `CONDITIONAL_JUMP` [`00befee8`](#insn-00befee8) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00befee8`](#insn-00befee8) → [`00befeec`](#insn-00befeec)
- ブロック [`00befeec`](#insn-00befeec) 範囲 `[['00befeec', '00befef3']]`
  - `UNCONDITIONAL_JUMP` [`00befef0`](#insn-00befef0) → [`00bf0148`](#insn-00bf0148)
- ブロック [`00befef4`](#insn-00befef4) 範囲 `[['00befef4', '00befefb']]`
  - `CONDITIONAL_JUMP` [`00befef8`](#insn-00befef8) → [`00beff24`](#insn-00beff24)
  - `FALL_THROUGH` [`00befef8`](#insn-00befef8) → [`00befefc`](#insn-00befefc)
- ブロック [`00befefc`](#insn-00befefc) 範囲 `[['00befefc', '00beff03']]`
  - `CONDITIONAL_JUMP` [`00beff00`](#insn-00beff00) → [`00beff90`](#insn-00beff90)
  - `FALL_THROUGH` [`00beff00`](#insn-00beff00) → [`00beff04`](#insn-00beff04)
- ブロック [`00beff04`](#insn-00beff04) 範囲 `[['00beff04', '00beff0b']]`
  - `CONDITIONAL_JUMP` [`00beff08`](#insn-00beff08) → [`00beff48`](#insn-00beff48)
  - `FALL_THROUGH` [`00beff08`](#insn-00beff08) → [`00beff0c`](#insn-00beff0c)
- ブロック [`00beff0c`](#insn-00beff0c) 範囲 `[['00beff0c', '00beff23']]`
  - `UNCONDITIONAL_JUMP` [`00beff20`](#insn-00beff20) → [`00bf0154`](#insn-00bf0154)
- ブロック [`00beff24`](#insn-00beff24) 範囲 `[['00beff24', '00beff37']]`
  - `CONDITIONAL_JUMP` [`00beff34`](#insn-00beff34) → [`00beffe0`](#insn-00beffe0)
  - `FALL_THROUGH` [`00beff34`](#insn-00beff34) → [`00beff38`](#insn-00beff38)
- ブロック [`00beff38`](#insn-00beff38) 範囲 `[['00beff38', '00beff3f']]`
  - `CONDITIONAL_JUMP` [`00beff3c`](#insn-00beff3c) → [`00bf0130`](#insn-00bf0130)
  - `FALL_THROUGH` [`00beff3c`](#insn-00beff3c) → [`00beff40`](#insn-00beff40)
- ブロック [`00beff40`](#insn-00beff40) 範囲 `[['00beff40', '00beff47']]`
  - `UNCONDITIONAL_JUMP` [`00beff44`](#insn-00beff44) → [`00bf0148`](#insn-00bf0148)
- ブロック [`00beff48`](#insn-00beff48) 範囲 `[['00beff48', '00beff63']]`
  - `CONDITIONAL_JUMP` [`00beff60`](#insn-00beff60) → [`00bf000c`](#insn-00bf000c)
  - `FALL_THROUGH` [`00beff60`](#insn-00beff60) → [`00beff64`](#insn-00beff64)
- ブロック [`00beff64`](#insn-00beff64) 範囲 `[['00beff64', '00beff73']]`
  - `CONDITIONAL_JUMP` [`00beff70`](#insn-00beff70) → [`00bf002c`](#insn-00bf002c)
  - `FALL_THROUGH` [`00beff70`](#insn-00beff70) → [`00beff74`](#insn-00beff74)
- ブロック [`00beff74`](#insn-00beff74) 範囲 `[['00beff74', '00beff8b']]`
  - `CONDITIONAL_JUMP` [`00beff88`](#insn-00beff88) → [`00bf002c`](#insn-00bf002c)
  - `FALL_THROUGH` [`00beff88`](#insn-00beff88) → [`00beff8c`](#insn-00beff8c)
- ブロック [`00beff8c`](#insn-00beff8c) 範囲 `[['00beff8c', '00beff8f']]`
  - `UNCONDITIONAL_JUMP` [`00beff8c`](#insn-00beff8c) → [`00bf0034`](#insn-00bf0034)
- ブロック [`00beff90`](#insn-00beff90) 範囲 `[['00beff90', '00beffab']]`
  - `CONDITIONAL_JUMP` [`00beffa8`](#insn-00beffa8) → [`00bf00b4`](#insn-00bf00b4)
  - `FALL_THROUGH` [`00beffa8`](#insn-00beffa8) → [`00beffac`](#insn-00beffac)
- ブロック [`00beffac`](#insn-00beffac) 範囲 `[['00beffac', '00beffbf']]`
  - `CONDITIONAL_JUMP` [`00beffbc`](#insn-00beffbc) → [`00bf00d8`](#insn-00bf00d8)
  - `FALL_THROUGH` [`00beffbc`](#insn-00beffbc) → [`00beffc0`](#insn-00beffc0)
- ブロック [`00beffc0`](#insn-00beffc0) 範囲 `[['00beffc0', '00beffdb']]`
  - `CONDITIONAL_JUMP` [`00beffd8`](#insn-00beffd8) → [`00bf00d8`](#insn-00bf00d8)
  - `FALL_THROUGH` [`00beffd8`](#insn-00beffd8) → [`00beffdc`](#insn-00beffdc)
- ブロック [`00beffdc`](#insn-00beffdc) 範囲 `[['00beffdc', '00beffdf']]`
  - `UNCONDITIONAL_JUMP` [`00beffdc`](#insn-00beffdc) → [`00bf00e8`](#insn-00bf00e8)
- ブロック [`00beffe0`](#insn-00beffe0) 範囲 `[['00beffe0', '00beffe7']]`
  - `CONDITIONAL_JUMP` [`00beffe4`](#insn-00beffe4) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00beffe4`](#insn-00beffe4) → [`00beffe8`](#insn-00beffe8)
- ブロック [`00beffe8`](#insn-00beffe8) 範囲 `[['00beffe8', '00beffff']]`
  - `CONDITIONAL_JUMP` [`00befffc`](#insn-00befffc) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00befffc`](#insn-00befffc) → [`00bf0000`](#insn-00bf0000)
- ブロック [`00bf0000`](#insn-00bf0000) 範囲 `[['00bf0000', '00bf000b']]`
  - `UNCONDITIONAL_JUMP` [`00bf0008`](#insn-00bf0008) → [`00bf0154`](#insn-00bf0154)
- ブロック [`00bf000c`](#insn-00bf000c) 範囲 `[['00bf000c', '00bf0013']]`
  - `CONDITIONAL_JUMP` [`00bf0010`](#insn-00bf0010) → [`00bf0034`](#insn-00bf0034)
  - `FALL_THROUGH` [`00bf0010`](#insn-00bf0010) → [`00bf0014`](#insn-00bf0014)
- ブロック [`00bf0014`](#insn-00bf0014) 範囲 `[['00bf0014', '00bf0023']]`
  - `FALL_THROUGH` [`00bf0020`](#insn-00bf0020) → [`00bf0024`](#insn-00bf0024)
- ブロック [`00bf0024`](#insn-00bf0024) 範囲 `[['00bf0024', '00bf002b']]`
  - `CONDITIONAL_JUMP` [`00bf0028`](#insn-00bf0028) → [`00bf0034`](#insn-00bf0034)
  - `FALL_THROUGH` [`00bf0028`](#insn-00bf0028) → [`00bf002c`](#insn-00bf002c)
- ブロック [`00bf002c`](#insn-00bf002c) 範囲 `[['00bf002c', '00bf0033']]`
  - `FALL_THROUGH` [`00bf0030`](#insn-00bf0030) → [`00bf0034`](#insn-00bf0034)
- ブロック [`00bf0034`](#insn-00bf0034) 範囲 `[['00bf0034', '00bf003f']]`
  - `CONDITIONAL_JUMP` [`00bf003c`](#insn-00bf003c) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf003c`](#insn-00bf003c) → [`00bf0040`](#insn-00bf0040)
- ブロック [`00bf0040`](#insn-00bf0040) 範囲 `[['00bf0040', '00bf004b']]`
  - `UNCONDITIONAL_JUMP` [`00bf0048`](#insn-00bf0048) → [`00bf0078`](#insn-00bf0078)
- ブロック [`00bf004c`](#insn-00bf004c) 範囲 `[['00bf004c', '00bf004f']]`
  - `FALL_THROUGH` [`00bf004c`](#insn-00bf004c) → [`00bf0050`](#insn-00bf0050)
- ブロック [`00bf0050`](#insn-00bf0050) 範囲 `[['00bf0050', '00bf0057']]`
  - `FALL_THROUGH` [`00bf0054`](#insn-00bf0054) → [`00bf0058`](#insn-00bf0058)
- ブロック [`00bf0058`](#insn-00bf0058) 範囲 `[['00bf0058', '00bf005f']]`
  - `CONDITIONAL_JUMP` [`00bf005c`](#insn-00bf005c) → [`00bf0164`](#insn-00bf0164)
  - `FALL_THROUGH` [`00bf005c`](#insn-00bf005c) → [`00bf0060`](#insn-00bf0060)
- ブロック [`00bf0060`](#insn-00bf0060) 範囲 `[['00bf0060', '00bf0077']]`
  - `CONDITIONAL_JUMP` [`00bf0074`](#insn-00bf0074) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf0074`](#insn-00bf0074) → [`00bf0078`](#insn-00bf0078)
- ブロック [`00bf0078`](#insn-00bf0078) 範囲 `[['00bf0078', '00bf0083']]`
  - `FALL_THROUGH` [`00bf0080`](#insn-00bf0080) → [`00bf0084`](#insn-00bf0084)
- ブロック [`00bf0084`](#insn-00bf0084) 範囲 `[['00bf0084', '00bf0087']]`
  - `CONDITIONAL_JUMP` [`00bf0084`](#insn-00bf0084) → [`00bf0060`](#insn-00bf0060)
  - `FALL_THROUGH` [`00bf0084`](#insn-00bf0084) → [`00bf0088`](#insn-00bf0088)
- ブロック [`00bf0088`](#insn-00bf0088) 範囲 `[['00bf0088', '00bf008b']]`
  - `FALL_THROUGH` [`00bf0088`](#insn-00bf0088) → [`00bf008c`](#insn-00bf008c)
- ブロック [`00bf008c`](#insn-00bf008c) 範囲 `[['00bf008c', '00bf0097']]`
  - `CONDITIONAL_JUMP` [`00bf0094`](#insn-00bf0094) → [`00bf004c`](#insn-00bf004c)
  - `FALL_THROUGH` [`00bf0094`](#insn-00bf0094) → [`00bf0098`](#insn-00bf0098)
- ブロック [`00bf0098`](#insn-00bf0098) 範囲 `[['00bf0098', '00bf00ab']]`
  - `CONDITIONAL_JUMP` [`00bf00a8`](#insn-00bf00a8) → [`00bf008c`](#insn-00bf008c)
  - `FALL_THROUGH` [`00bf00a8`](#insn-00bf00a8) → [`00bf00ac`](#insn-00bf00ac)
- ブロック [`00bf00ac`](#insn-00bf00ac) 範囲 `[['00bf00ac', '00bf00b3']]`
  - `UNCONDITIONAL_JUMP` [`00bf00b0`](#insn-00bf00b0) → [`00bf0050`](#insn-00bf0050)
- ブロック [`00bf00b4`](#insn-00bf00b4) 範囲 `[['00bf00b4', '00bf00bb']]`
  - `CONDITIONAL_JUMP` [`00bf00b8`](#insn-00bf00b8) → [`00bf00e8`](#insn-00bf00e8)
  - `FALL_THROUGH` [`00bf00b8`](#insn-00bf00b8) → [`00bf00bc`](#insn-00bf00bc)
- ブロック [`00bf00bc`](#insn-00bf00bc) 範囲 `[['00bf00bc', '00bf00c7']]`
  - `FALL_THROUGH` [`00bf00c4`](#insn-00bf00c4) → [`00bf00c8`](#insn-00bf00c8)
- ブロック [`00bf00c8`](#insn-00bf00c8) 範囲 `[['00bf00c8', '00bf00cf']]`
  - `FALL_THROUGH` [`00bf00cc`](#insn-00bf00cc) → [`00bf00d0`](#insn-00bf00d0)
- ブロック [`00bf00d0`](#insn-00bf00d0) 範囲 `[['00bf00d0', '00bf00d7']]`
  - `CONDITIONAL_JUMP` [`00bf00d4`](#insn-00bf00d4) → [`00bf00ec`](#insn-00bf00ec)
  - `FALL_THROUGH` [`00bf00d4`](#insn-00bf00d4) → [`00bf00d8`](#insn-00bf00d8)
- ブロック [`00bf00d8`](#insn-00bf00d8) 範囲 `[['00bf00d8', '00bf00e7']]`
  - `UNCONDITIONAL_JUMP` [`00bf00e4`](#insn-00bf00e4) → [`00bf00ec`](#insn-00bf00ec)
- ブロック [`00bf00e8`](#insn-00bf00e8) 範囲 `[['00bf00e8', '00bf00eb']]`
  - `FALL_THROUGH` [`00bf00e8`](#insn-00bf00e8) → [`00bf00ec`](#insn-00bf00ec)
- ブロック [`00bf00ec`](#insn-00bf00ec) 範囲 `[['00bf00ec', '00bf00f7']]`
  - `CONDITIONAL_JUMP` [`00bf00f4`](#insn-00bf00f4) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf00f4`](#insn-00bf00f4) → [`00bf00f8`](#insn-00bf00f8)
- ブロック [`00bf00f8`](#insn-00bf00f8) 範囲 `[['00bf00f8', '00bf010f']]`
  - `CONDITIONAL_JUMP` [`00bf010c`](#insn-00bf010c) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf010c`](#insn-00bf010c) → [`00bf0110`](#insn-00bf0110)
- ブロック [`00bf0110`](#insn-00bf0110) 範囲 `[['00bf0110', '00bf0123']]`
  - `CONDITIONAL_JUMP` [`00bf0120`](#insn-00bf0120) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf0120`](#insn-00bf0120) → [`00bf0124`](#insn-00bf0124)
- ブロック [`00bf0124`](#insn-00bf0124) 範囲 `[['00bf0124', '00bf012f']]`
  - `UNCONDITIONAL_JUMP` [`00bf012c`](#insn-00bf012c) → [`00bf0154`](#insn-00bf0154)
- ブロック [`00bf0130`](#insn-00bf0130) 範囲 `[['00bf0130', '00bf0143']]`
  - `CONDITIONAL_JUMP` [`00bf0140`](#insn-00bf0140) → [`00bf0154`](#insn-00bf0154)
  - `FALL_THROUGH` [`00bf0140`](#insn-00bf0140) → [`00bf0144`](#insn-00bf0144)
- ブロック [`00bf0144`](#insn-00bf0144) 範囲 `[['00bf0144', '00bf0147']]`
  - `FALL_THROUGH` [`00bf0144`](#insn-00bf0144) → [`00bf0148`](#insn-00bf0148)
- ブロック [`00bf0148`](#insn-00bf0148) 範囲 `[['00bf0148', '00bf0153']]`
  - `UNCONDITIONAL_JUMP` [`00bf0150`](#insn-00bf0150) → [`00bf0158`](#insn-00bf0158)
- ブロック [`00bf0154`](#insn-00bf0154) 範囲 `[['00bf0154', '00bf0157']]`
  - `FALL_THROUGH` [`00bf0154`](#insn-00bf0154) → [`00bf0158`](#insn-00bf0158)
- ブロック [`00bf0158`](#insn-00bf0158) 範囲 `[['00bf0158', '00bf0163']]`
- ブロック [`00bf0164`](#insn-00bf0164) 範囲 `[['00bf0164', '00bf0173']]`
  - `UNCONDITIONAL_JUMP` [`00bf0170`](#insn-00bf0170) → [`00bf0158`](#insn-00bf0158)

## 命令位置別の参照

- [`00befeb8`](#insn-00befeb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befecc`](#insn-00befecc) → [`00befef4`](#insn-00befef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befed0`](#insn-00befed0) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befed8`](#insn-00befed8) → [`00beff48`](#insn-00beff48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befee8`](#insn-00befee8) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befef0`](#insn-00befef0) → [`00bf0148`](#insn-00bf0148) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befef8`](#insn-00befef8) → [`00beff24`](#insn-00beff24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff00`](#insn-00beff00) → [`00beff90`](#insn-00beff90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff08`](#insn-00beff08) → [`00beff48`](#insn-00beff48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff1c`](#insn-00beff1c) → [`00bf0174`](../00bf0/00bf0174.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bf0174` · 推定シンボル `None` · 推定型 `None`
- [`00beff20`](#insn-00beff20) → [`00bf0154`](#insn-00bf0154) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff34`](#insn-00beff34) → [`00beffe0`](#insn-00beffe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff3c`](#insn-00beff3c) → [`00bf0130`](#insn-00bf0130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff44`](#insn-00beff44) → [`00bf0148`](#insn-00bf0148) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff60`](#insn-00beff60) → [`00bf000c`](#insn-00bf000c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff70`](#insn-00beff70) → [`00bf002c`](#insn-00bf002c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff88`](#insn-00beff88) → [`00bf002c`](#insn-00bf002c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beff8c`](#insn-00beff8c) → [`00bf0034`](#insn-00bf0034) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffa8`](#insn-00beffa8) → [`00bf00b4`](#insn-00bf00b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffbc`](#insn-00beffbc) → [`00bf00d8`](#insn-00bf00d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffd8`](#insn-00beffd8) → [`00bf00d8`](#insn-00bf00d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffdc`](#insn-00beffdc) → [`00bf00e8`](#insn-00bf00e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beffe4`](#insn-00beffe4) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befffc`](#insn-00befffc) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0008`](#insn-00bf0008) → [`00bf0154`](#insn-00bf0154) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0010`](#insn-00bf0010) → [`00bf0034`](#insn-00bf0034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0028`](#insn-00bf0028) → [`00bf0034`](#insn-00bf0034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf003c`](#insn-00bf003c) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0048`](#insn-00bf0048) → [`00bf0078`](#insn-00bf0078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf005c`](#insn-00bf005c) → [`00bf0164`](#insn-00bf0164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0074`](#insn-00bf0074) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0084`](#insn-00bf0084) → [`00bf0060`](#insn-00bf0060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0094`](#insn-00bf0094) → [`00bf004c`](#insn-00bf004c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00a8`](#insn-00bf00a8) → [`00bf008c`](#insn-00bf008c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00b0`](#insn-00bf00b0) → [`00bf0050`](#insn-00bf0050) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00b8`](#insn-00bf00b8) → [`00bf00e8`](#insn-00bf00e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00d4`](#insn-00bf00d4) → [`00bf00ec`](#insn-00bf00ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00e4`](#insn-00bf00e4) → [`00bf00ec`](#insn-00bf00ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf00f4`](#insn-00bf00f4) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf010c`](#insn-00bf010c) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0120`](#insn-00bf0120) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf012c`](#insn-00bf012c) → [`00bf0154`](#insn-00bf0154) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0140`](#insn-00bf0140) → [`00bf0154`](#insn-00bf0154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0150`](#insn-00bf0150) → [`00bf0158`](#insn-00bf0158) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0158`](#insn-00bf0158) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0170`](#insn-00bf0170) → [`00bf0158`](#insn-00bf0158) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00befeb8`](#insn-00befeb8)

~~~json
{
  "source": "00befeb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befecc`](#insn-00befecc)

~~~json
{
  "source": "00befecc",
  "target": "00befef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befed0`](#insn-00befed0)

~~~json
{
  "source": "00befed0",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befed8`](#insn-00befed8)

~~~json
{
  "source": "00befed8",
  "target": "00beff48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befee8`](#insn-00befee8)

~~~json
{
  "source": "00befee8",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befef0`](#insn-00befef0)

~~~json
{
  "source": "00befef0",
  "target": "00bf0148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befef8`](#insn-00befef8)

~~~json
{
  "source": "00befef8",
  "target": "00beff24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff00`](#insn-00beff00)

~~~json
{
  "source": "00beff00",
  "target": "00beff90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff08`](#insn-00beff08)

~~~json
{
  "source": "00beff08",
  "target": "00beff48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff1c`](#insn-00beff1c)

~~~json
{
  "source": "00beff1c",
  "target": "00bf0174",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00beff20`](#insn-00beff20)

~~~json
{
  "source": "00beff20",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff34`](#insn-00beff34)

~~~json
{
  "source": "00beff34",
  "target": "00beffe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff3c`](#insn-00beff3c)

~~~json
{
  "source": "00beff3c",
  "target": "00bf0130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff44`](#insn-00beff44)

~~~json
{
  "source": "00beff44",
  "target": "00bf0148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff60`](#insn-00beff60)

~~~json
{
  "source": "00beff60",
  "target": "00bf000c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff70`](#insn-00beff70)

~~~json
{
  "source": "00beff70",
  "target": "00bf002c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff88`](#insn-00beff88)

~~~json
{
  "source": "00beff88",
  "target": "00bf002c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beff8c`](#insn-00beff8c)

~~~json
{
  "source": "00beff8c",
  "target": "00bf0034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffa8`](#insn-00beffa8)

~~~json
{
  "source": "00beffa8",
  "target": "00bf00b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffbc`](#insn-00beffbc)

~~~json
{
  "source": "00beffbc",
  "target": "00bf00d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffd8`](#insn-00beffd8)

~~~json
{
  "source": "00beffd8",
  "target": "00bf00d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffdc`](#insn-00beffdc)

~~~json
{
  "source": "00beffdc",
  "target": "00bf00e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beffe4`](#insn-00beffe4)

~~~json
{
  "source": "00beffe4",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befffc`](#insn-00befffc)

~~~json
{
  "source": "00befffc",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0008`](#insn-00bf0008)

~~~json
{
  "source": "00bf0008",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0010`](#insn-00bf0010)

~~~json
{
  "source": "00bf0010",
  "target": "00bf0034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0028`](#insn-00bf0028)

~~~json
{
  "source": "00bf0028",
  "target": "00bf0034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf003c`](#insn-00bf003c)

~~~json
{
  "source": "00bf003c",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0048`](#insn-00bf0048)

~~~json
{
  "source": "00bf0048",
  "target": "00bf0078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf005c`](#insn-00bf005c)

~~~json
{
  "source": "00bf005c",
  "target": "00bf0164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0074`](#insn-00bf0074)

~~~json
{
  "source": "00bf0074",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0084`](#insn-00bf0084)

~~~json
{
  "source": "00bf0084",
  "target": "00bf0060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0094`](#insn-00bf0094)

~~~json
{
  "source": "00bf0094",
  "target": "00bf004c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00a8`](#insn-00bf00a8)

~~~json
{
  "source": "00bf00a8",
  "target": "00bf008c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00b0`](#insn-00bf00b0)

~~~json
{
  "source": "00bf00b0",
  "target": "00bf0050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00b8`](#insn-00bf00b8)

~~~json
{
  "source": "00bf00b8",
  "target": "00bf00e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00d4`](#insn-00bf00d4)

~~~json
{
  "source": "00bf00d4",
  "target": "00bf00ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00e4`](#insn-00bf00e4)

~~~json
{
  "source": "00bf00e4",
  "target": "00bf00ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf00f4`](#insn-00bf00f4)

~~~json
{
  "source": "00bf00f4",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf010c`](#insn-00bf010c)

~~~json
{
  "source": "00bf010c",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0120`](#insn-00bf0120)

~~~json
{
  "source": "00bf0120",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf012c`](#insn-00bf012c)

~~~json
{
  "source": "00bf012c",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0140`](#insn-00bf0140)

~~~json
{
  "source": "00bf0140",
  "target": "00bf0154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0150`](#insn-00bf0150)

~~~json
{
  "source": "00bf0150",
  "target": "00bf0158",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0158`](#insn-00bf0158)

~~~json
{
  "source": "00bf0158",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0170`](#insn-00bf0170)

~~~json
{
  "source": "00bf0170",
  "target": "00bf0158",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

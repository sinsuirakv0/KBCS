# 00b0eadc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b0b1c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0b/00b0b1c0.md) · 移動量 `+0x391c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0023.md#compare-43e4e5e68ca662e69de5d56a4cabe5e7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b0eadc",
  "name": "FUN_00b0eadc",
  "size": 476,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ef727d61ba4dc0fbb2028e52783b2b13c41e493fd47ec07ae17cfe87cc3adaa8",
  "source_text_sha256": "ef727d61ba4dc0fbb2028e52783b2b13c41e493fd47ec07ae17cfe87cc3adaa8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b0eadc",
        "00b0ecb7"
      ]
    ],
    "bytes_sha256": "eb9e2fbab054f89af79fcb3fe4e3dadcc91e5fe63f371f1ad8b6e154d3e1f1b2",
    "instruction_count": 119,
    "instruction_bytes": 476,
    "body_bytes": 476,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a2f824](../00a2f/00a2f824.md)

## 呼び出し先

- [004830d8](../00483/004830d8.md)
- [00483130](../00483/00483130.md)
- [00483188](../00483/00483188.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2179 bytes

~~~c

void FUN_00b0eadc(long *param_1,undefined8 param_2)

{
  undefined4 *puVar1;
  undefined2 *puVar2;
  undefined4 *puVar3;
  bool bVar4;
  long *plVar5;
  long *plVar6;
  undefined2 *puVar7;
  long *plVar8;
  
  FUN_00483130(param_2,(short)param_1[2]);
  plVar5 = (long *)*param_1;
  while (plVar5 != param_1 + 1) {
    FUN_00483188(param_2,*(undefined4 *)(plVar5 + 4));
    FUN_004830d8(param_2,(ulong)(plVar5[6] - plVar5[5]) >> 1);
    puVar2 = (undefined2 *)plVar5[6];
    for (puVar7 = (undefined2 *)plVar5[5]; puVar7 != puVar2; puVar7 = puVar7 + 1) {
      FUN_00483130(param_2,*puVar7);
    }
    FUN_004830d8(param_2,*(undefined1 *)(plVar5 + 8));
    FUN_004830d8(param_2,*(undefined1 *)((long)plVar5 + 0x41));
    FUN_004830d8(param_2,*(undefined1 *)((long)plVar5 + 0x42));
    plVar8 = (long *)plVar5[1];
    plVar6 = plVar5;
    if ((long *)plVar5[1] == (long *)0x0) {
      do {
        plVar5 = (long *)plVar6[2];
        bVar4 = (long *)*plVar5 != plVar6;
        plVar6 = plVar5;
      } while (bVar4);
    }
    else {
      do {
        plVar5 = plVar8;
        plVar8 = (long *)*plVar5;
      } while ((long *)*plVar5 != (long *)0x0);
    }
  }
  FUN_00483130(param_2,(short)param_1[5]);
  plVar5 = (long *)param_1[3];
  while (plVar5 != param_1 + 4) {
    FUN_00483188(param_2,(int)plVar5[4]);
    FUN_004830d8(param_2,(int)((ulong)(plVar5[6] - plVar5[5]) >> 3) * -0x55555555);
    plVar6 = (long *)plVar5[6];
    for (plVar8 = (long *)plVar5[5]; plVar8 != plVar6; plVar8 = plVar8 + 3) {
      FUN_004830d8(param_2,(ulong)(plVar8[1] - *plVar8) >> 3);
      puVar3 = (undefined4 *)plVar8[1];
      for (puVar1 = (undefined4 *)*plVar8; puVar1 != puVar3; puVar1 = puVar1 + 2) {
        FUN_00483130(param_2,*puVar1);
        FUN_004830d8(param_2,puVar1[1]);
      }
    }
    plVar8 = (long *)plVar5[1];
    plVar6 = plVar5;
    if ((long *)plVar5[1] == (long *)0x0) {
      do {
        plVar5 = (long *)plVar6[2];
        bVar4 = (long *)*plVar5 != plVar6;
        plVar6 = plVar5;
      } while (bVar4);
    }
    else {
      do {
        plVar5 = plVar8;
        plVar8 = (long *)*plVar5;
      } while ((long *)*plVar5 != (long *)0x0);
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b0eadc"></a> `00b0eadc` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00b0eae0"></a> `00b0eae0` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0eae4"></a> `00b0eae4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0eae8"></a> `00b0eae8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b0eaec"></a> `00b0eaec` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b0eaf0"></a> `00b0eaf0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b0eaf4"></a> `00b0eaf4` | `08 20 40 79` | ldrh w8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00b0eaf8"></a> `00b0eaf8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b0eafc"></a> `00b0eafc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00b0eb00"></a> `00b0eb00` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00b0eb04"></a> `00b0eb04` | `e1 03 08 2a` | mov w1,w8 | `FALL_THROUGH`
<a id="insn-00b0eb08"></a> `00b0eb08` | `8a d1 e5 97` | bl 0x00483130 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb0c"></a> `00b0eb0c` | `96 02 40 f9` | ldr x22,[x20] | `FALL_THROUGH`
<a id="insn-00b0eb10"></a> `00b0eb10` | `95 22 00 91` | add x21,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00b0eb14"></a> `00b0eb14` | `df 02 15 eb` | cmp x22,x21 | `FALL_THROUGH`
<a id="insn-00b0eb18"></a> `00b0eb18` | `c1 01 00 54` | b.ne 0x00b0eb50 | `CONDITIONAL_JUMP`
<a id="insn-00b0eb1c"></a> `00b0eb1c` | `81 52 40 79` | ldrh w1,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00b0eb20"></a> `00b0eb20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eb24"></a> `00b0eb24` | `83 d1 e5 97` | bl 0x00483130 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb28"></a> `00b0eb28` | `96 0e 40 f9` | ldr x22,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00b0eb2c"></a> `00b0eb2c` | `94 82 00 91` | add x20,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00b0eb30"></a> `00b0eb30` | `df 02 14 eb` | cmp x22,x20 | `FALL_THROUGH`
<a id="insn-00b0eb34"></a> `00b0eb34` | `60 0b 00 54` | b.eq 0x00b0eca0 | `CONDITIONAL_JUMP`
<a id="insn-00b0eb38"></a> `00b0eb38` | `75 55 95 52` | mov w21,#0xaaab | `FALL_THROUGH`
<a id="insn-00b0eb3c"></a> `00b0eb3c` | `55 55 b5 72` | movk w21,#0xaaaa, LSL #16 | `FALL_THROUGH`
<a id="insn-00b0eb40"></a> `00b0eb40` | `2c 00 00 14` | b 0x00b0ebf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0eb44"></a> `00b0eb44` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00b0eb48"></a> `00b0eb48` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b0eb4c"></a> `00b0eb4c` | `80 fe ff 54` | b.eq 0x00b0eb1c | `CONDITIONAL_JUMP`
<a id="insn-00b0eb50"></a> `00b0eb50` | `c1 22 40 b9` | ldr w1,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00b0eb54"></a> `00b0eb54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eb58"></a> `00b0eb58` | `8c d1 e5 97` | bl 0x00483188 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb5c"></a> `00b0eb5c` | `c9 a2 42 a9` | ldp x9,x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b0eb60"></a> `00b0eb60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eb64"></a> `00b0eb64` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00b0eb68"></a> `00b0eb68` | `01 fd 41 d3` | lsr x1,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b0eb6c"></a> `00b0eb6c` | `5b d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb70"></a> `00b0eb70` | `d7 e2 42 a9` | ldp x23,x24,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b0eb74"></a> `00b0eb74` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00b0eb78"></a> `00b0eb78` | `c0 00 00 54` | b.eq 0x00b0eb90 | `CONDITIONAL_JUMP`
<a id="insn-00b0eb7c"></a> `00b0eb7c` | `e1 26 40 78` | ldrh w1,[x23], #0x2 | `FALL_THROUGH`
<a id="insn-00b0eb80"></a> `00b0eb80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eb84"></a> `00b0eb84` | `6b d1 e5 97` | bl 0x00483130 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb88"></a> `00b0eb88` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00b0eb8c"></a> `00b0eb8c` | `81 ff ff 54` | b.ne 0x00b0eb7c | `CONDITIONAL_JUMP`
<a id="insn-00b0eb90"></a> `00b0eb90` | `c1 02 41 39` | ldrb w1,[x22, #0x40] | `FALL_THROUGH`
<a id="insn-00b0eb94"></a> `00b0eb94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eb98"></a> `00b0eb98` | `50 d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eb9c"></a> `00b0eb9c` | `c1 06 41 39` | ldrb w1,[x22, #0x41] | `FALL_THROUGH`
<a id="insn-00b0eba0"></a> `00b0eba0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0eba4"></a> `00b0eba4` | `4d d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0eba8"></a> `00b0eba8` | `c1 0a 41 39` | ldrb w1,[x22, #0x42] | `FALL_THROUGH`
<a id="insn-00b0ebac"></a> `00b0ebac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ebb0"></a> `00b0ebb0` | `4a d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ebb4"></a> `00b0ebb4` | `c9 06 40 f9` | ldr x9,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00b0ebb8"></a> `00b0ebb8` | `a9 00 00 b4` | cbz x9,0x00b0ebcc | `CONDITIONAL_JUMP`
<a id="insn-00b0ebbc"></a> `00b0ebbc` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00b0ebc0"></a> `00b0ebc0` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00b0ebc4"></a> `00b0ebc4` | `c9 ff ff b5` | cbnz x9,0x00b0ebbc | `CONDITIONAL_JUMP`
<a id="insn-00b0ebc8"></a> `00b0ebc8` | `df ff ff 17` | b 0x00b0eb44 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ebcc"></a> `00b0ebcc` | `c8 0a 40 f9` | ldr x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ebd0"></a> `00b0ebd0` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00b0ebd4"></a> `00b0ebd4` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00b0ebd8"></a> `00b0ebd8` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b0ebdc"></a> `00b0ebdc` | `81 ff ff 54` | b.ne 0x00b0ebcc | `CONDITIONAL_JUMP`
<a id="insn-00b0ebe0"></a> `00b0ebe0` | `d9 ff ff 17` | b 0x00b0eb44 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ebe4"></a> `00b0ebe4` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00b0ebe8"></a> `00b0ebe8` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b0ebec"></a> `00b0ebec` | `a0 05 00 54` | b.eq 0x00b0eca0 | `CONDITIONAL_JUMP`
<a id="insn-00b0ebf0"></a> `00b0ebf0` | `c1 22 40 b9` | ldr w1,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ebf4"></a> `00b0ebf4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ebf8"></a> `00b0ebf8` | `64 d1 e5 97` | bl 0x00483188 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ebfc"></a> `00b0ebfc` | `c9 a2 42 a9` | ldp x9,x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b0ec00"></a> `00b0ec00` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ec04"></a> `00b0ec04` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00b0ec08"></a> `00b0ec08` | `08 fd 43 d3` | lsr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b0ec0c"></a> `00b0ec0c` | `01 7d 15 1b` | mul w1,w8,w21 | `FALL_THROUGH`
<a id="insn-00b0ec10"></a> `00b0ec10` | `32 d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ec14"></a> `00b0ec14` | `d7 e2 42 a9` | ldp x23,x24,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b0ec18"></a> `00b0ec18` | `02 00 00 14` | b 0x00b0ec20 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ec1c"></a> `00b0ec1c` | `f7 62 00 91` | add x23,x23,#0x18 | `FALL_THROUGH`
<a id="insn-00b0ec20"></a> `00b0ec20` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00b0ec24"></a> `00b0ec24` | `60 02 00 54` | b.eq 0x00b0ec70 | `CONDITIONAL_JUMP`
<a id="insn-00b0ec28"></a> `00b0ec28` | `e9 22 40 a9` | ldp x9,x8,[x23] | `FALL_THROUGH`
<a id="insn-00b0ec2c"></a> `00b0ec2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ec30"></a> `00b0ec30` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00b0ec34"></a> `00b0ec34` | `01 fd 43 d3` | lsr x1,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b0ec38"></a> `00b0ec38` | `28 d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ec3c"></a> `00b0ec3c` | `f9 6a 40 a9` | ldp x25,x26,[x23] | `FALL_THROUGH`
<a id="insn-00b0ec40"></a> `00b0ec40` | `3f 03 1a eb` | cmp x25,x26 | `FALL_THROUGH`
<a id="insn-00b0ec44"></a> `00b0ec44` | `c0 fe ff 54` | b.eq 0x00b0ec1c | `CONDITIONAL_JUMP`
<a id="insn-00b0ec48"></a> `00b0ec48` | `21 03 40 b9` | ldr w1,[x25] | `FALL_THROUGH`
<a id="insn-00b0ec4c"></a> `00b0ec4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ec50"></a> `00b0ec50` | `38 d1 e5 97` | bl 0x00483130 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ec54"></a> `00b0ec54` | `21 07 40 b9` | ldr w1,[x25, #0x4] | `FALL_THROUGH`
<a id="insn-00b0ec58"></a> `00b0ec58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b0ec5c"></a> `00b0ec5c` | `1f d1 e5 97` | bl 0x004830d8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0ec60"></a> `00b0ec60` | `39 23 00 91` | add x25,x25,#0x8 | `FALL_THROUGH`
<a id="insn-00b0ec64"></a> `00b0ec64` | `3f 03 1a eb` | cmp x25,x26 | `FALL_THROUGH`
<a id="insn-00b0ec68"></a> `00b0ec68` | `01 ff ff 54` | b.ne 0x00b0ec48 | `CONDITIONAL_JUMP`
<a id="insn-00b0ec6c"></a> `00b0ec6c` | `ec ff ff 17` | b 0x00b0ec1c | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ec70"></a> `00b0ec70` | `c9 06 40 f9` | ldr x9,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00b0ec74"></a> `00b0ec74` | `a9 00 00 b4` | cbz x9,0x00b0ec88 | `CONDITIONAL_JUMP`
<a id="insn-00b0ec78"></a> `00b0ec78` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00b0ec7c"></a> `00b0ec7c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00b0ec80"></a> `00b0ec80` | `c9 ff ff b5` | cbnz x9,0x00b0ec78 | `CONDITIONAL_JUMP`
<a id="insn-00b0ec84"></a> `00b0ec84` | `d8 ff ff 17` | b 0x00b0ebe4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0ec88"></a> `00b0ec88` | `c8 0a 40 f9` | ldr x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ec8c"></a> `00b0ec8c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-00b0ec90"></a> `00b0ec90` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00b0ec94"></a> `00b0ec94` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00b0ec98"></a> `00b0ec98` | `81 ff ff 54` | b.ne 0x00b0ec88 | `CONDITIONAL_JUMP`
<a id="insn-00b0ec9c"></a> `00b0ec9c` | `d2 ff ff 17` | b 0x00b0ebe4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0eca0"></a> `00b0eca0` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b0eca4"></a> `00b0eca4` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b0eca8"></a> `00b0eca8` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0ecac"></a> `00b0ecac` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0ecb0"></a> `00b0ecb0` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00b0ecb4"></a> `00b0ecb4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b0eadc`](#insn-00b0eadc) 範囲 `[['00b0eadc', '00b0eb1b']]`
  - `CONDITIONAL_JUMP` [`00b0eb18`](#insn-00b0eb18) → [`00b0eb50`](#insn-00b0eb50)
  - `FALL_THROUGH` [`00b0eb18`](#insn-00b0eb18) → [`00b0eb1c`](#insn-00b0eb1c)
- ブロック [`00b0eb1c`](#insn-00b0eb1c) 範囲 `[['00b0eb1c', '00b0eb37']]`
  - `CONDITIONAL_JUMP` [`00b0eb34`](#insn-00b0eb34) → [`00b0eca0`](#insn-00b0eca0)
  - `FALL_THROUGH` [`00b0eb34`](#insn-00b0eb34) → [`00b0eb38`](#insn-00b0eb38)
- ブロック [`00b0eb38`](#insn-00b0eb38) 範囲 `[['00b0eb38', '00b0eb43']]`
  - `UNCONDITIONAL_JUMP` [`00b0eb40`](#insn-00b0eb40) → [`00b0ebf0`](#insn-00b0ebf0)
- ブロック [`00b0eb44`](#insn-00b0eb44) 範囲 `[['00b0eb44', '00b0eb4f']]`
  - `CONDITIONAL_JUMP` [`00b0eb4c`](#insn-00b0eb4c) → [`00b0eb1c`](#insn-00b0eb1c)
  - `FALL_THROUGH` [`00b0eb4c`](#insn-00b0eb4c) → [`00b0eb50`](#insn-00b0eb50)
- ブロック [`00b0eb50`](#insn-00b0eb50) 範囲 `[['00b0eb50', '00b0eb7b']]`
  - `CONDITIONAL_JUMP` [`00b0eb78`](#insn-00b0eb78) → [`00b0eb90`](#insn-00b0eb90)
  - `FALL_THROUGH` [`00b0eb78`](#insn-00b0eb78) → [`00b0eb7c`](#insn-00b0eb7c)
- ブロック [`00b0eb7c`](#insn-00b0eb7c) 範囲 `[['00b0eb7c', '00b0eb8f']]`
  - `CONDITIONAL_JUMP` [`00b0eb8c`](#insn-00b0eb8c) → [`00b0eb7c`](#insn-00b0eb7c)
  - `FALL_THROUGH` [`00b0eb8c`](#insn-00b0eb8c) → [`00b0eb90`](#insn-00b0eb90)
- ブロック [`00b0eb90`](#insn-00b0eb90) 範囲 `[['00b0eb90', '00b0ebbb']]`
  - `CONDITIONAL_JUMP` [`00b0ebb8`](#insn-00b0ebb8) → [`00b0ebcc`](#insn-00b0ebcc)
  - `FALL_THROUGH` [`00b0ebb8`](#insn-00b0ebb8) → [`00b0ebbc`](#insn-00b0ebbc)
- ブロック [`00b0ebbc`](#insn-00b0ebbc) 範囲 `[['00b0ebbc', '00b0ebc7']]`
  - `CONDITIONAL_JUMP` [`00b0ebc4`](#insn-00b0ebc4) → [`00b0ebbc`](#insn-00b0ebbc)
  - `FALL_THROUGH` [`00b0ebc4`](#insn-00b0ebc4) → [`00b0ebc8`](#insn-00b0ebc8)
- ブロック [`00b0ebc8`](#insn-00b0ebc8) 範囲 `[['00b0ebc8', '00b0ebcb']]`
  - `UNCONDITIONAL_JUMP` [`00b0ebc8`](#insn-00b0ebc8) → [`00b0eb44`](#insn-00b0eb44)
- ブロック [`00b0ebcc`](#insn-00b0ebcc) 範囲 `[['00b0ebcc', '00b0ebdf']]`
  - `CONDITIONAL_JUMP` [`00b0ebdc`](#insn-00b0ebdc) → [`00b0ebcc`](#insn-00b0ebcc)
  - `FALL_THROUGH` [`00b0ebdc`](#insn-00b0ebdc) → [`00b0ebe0`](#insn-00b0ebe0)
- ブロック [`00b0ebe0`](#insn-00b0ebe0) 範囲 `[['00b0ebe0', '00b0ebe3']]`
  - `UNCONDITIONAL_JUMP` [`00b0ebe0`](#insn-00b0ebe0) → [`00b0eb44`](#insn-00b0eb44)
- ブロック [`00b0ebe4`](#insn-00b0ebe4) 範囲 `[['00b0ebe4', '00b0ebef']]`
  - `CONDITIONAL_JUMP` [`00b0ebec`](#insn-00b0ebec) → [`00b0eca0`](#insn-00b0eca0)
  - `FALL_THROUGH` [`00b0ebec`](#insn-00b0ebec) → [`00b0ebf0`](#insn-00b0ebf0)
- ブロック [`00b0ebf0`](#insn-00b0ebf0) 範囲 `[['00b0ebf0', '00b0ec1b']]`
  - `UNCONDITIONAL_JUMP` [`00b0ec18`](#insn-00b0ec18) → [`00b0ec20`](#insn-00b0ec20)
- ブロック [`00b0ec1c`](#insn-00b0ec1c) 範囲 `[['00b0ec1c', '00b0ec1f']]`
  - `FALL_THROUGH` [`00b0ec1c`](#insn-00b0ec1c) → [`00b0ec20`](#insn-00b0ec20)
- ブロック [`00b0ec20`](#insn-00b0ec20) 範囲 `[['00b0ec20', '00b0ec27']]`
  - `CONDITIONAL_JUMP` [`00b0ec24`](#insn-00b0ec24) → [`00b0ec70`](#insn-00b0ec70)
  - `FALL_THROUGH` [`00b0ec24`](#insn-00b0ec24) → [`00b0ec28`](#insn-00b0ec28)
- ブロック [`00b0ec28`](#insn-00b0ec28) 範囲 `[['00b0ec28', '00b0ec47']]`
  - `CONDITIONAL_JUMP` [`00b0ec44`](#insn-00b0ec44) → [`00b0ec1c`](#insn-00b0ec1c)
  - `FALL_THROUGH` [`00b0ec44`](#insn-00b0ec44) → [`00b0ec48`](#insn-00b0ec48)
- ブロック [`00b0ec48`](#insn-00b0ec48) 範囲 `[['00b0ec48', '00b0ec6b']]`
  - `CONDITIONAL_JUMP` [`00b0ec68`](#insn-00b0ec68) → [`00b0ec48`](#insn-00b0ec48)
  - `FALL_THROUGH` [`00b0ec68`](#insn-00b0ec68) → [`00b0ec6c`](#insn-00b0ec6c)
- ブロック [`00b0ec6c`](#insn-00b0ec6c) 範囲 `[['00b0ec6c', '00b0ec6f']]`
  - `UNCONDITIONAL_JUMP` [`00b0ec6c`](#insn-00b0ec6c) → [`00b0ec1c`](#insn-00b0ec1c)
- ブロック [`00b0ec70`](#insn-00b0ec70) 範囲 `[['00b0ec70', '00b0ec77']]`
  - `CONDITIONAL_JUMP` [`00b0ec74`](#insn-00b0ec74) → [`00b0ec88`](#insn-00b0ec88)
  - `FALL_THROUGH` [`00b0ec74`](#insn-00b0ec74) → [`00b0ec78`](#insn-00b0ec78)
- ブロック [`00b0ec78`](#insn-00b0ec78) 範囲 `[['00b0ec78', '00b0ec83']]`
  - `CONDITIONAL_JUMP` [`00b0ec80`](#insn-00b0ec80) → [`00b0ec78`](#insn-00b0ec78)
  - `FALL_THROUGH` [`00b0ec80`](#insn-00b0ec80) → [`00b0ec84`](#insn-00b0ec84)
- ブロック [`00b0ec84`](#insn-00b0ec84) 範囲 `[['00b0ec84', '00b0ec87']]`
  - `UNCONDITIONAL_JUMP` [`00b0ec84`](#insn-00b0ec84) → [`00b0ebe4`](#insn-00b0ebe4)
- ブロック [`00b0ec88`](#insn-00b0ec88) 範囲 `[['00b0ec88', '00b0ec9b']]`
  - `CONDITIONAL_JUMP` [`00b0ec98`](#insn-00b0ec98) → [`00b0ec88`](#insn-00b0ec88)
  - `FALL_THROUGH` [`00b0ec98`](#insn-00b0ec98) → [`00b0ec9c`](#insn-00b0ec9c)
- ブロック [`00b0ec9c`](#insn-00b0ec9c) 範囲 `[['00b0ec9c', '00b0ec9f']]`
  - `UNCONDITIONAL_JUMP` [`00b0ec9c`](#insn-00b0ec9c) → [`00b0ebe4`](#insn-00b0ebe4)
- ブロック [`00b0eca0`](#insn-00b0eca0) 範囲 `[['00b0eca0', '00b0ecb7']]`

## 命令位置別の参照

- [`00b0eadc`](#insn-00b0eadc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eae0`](#insn-00b0eae0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eae4`](#insn-00b0eae4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eae8`](#insn-00b0eae8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eaec`](#insn-00b0eaec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb08`](#insn-00b0eb08) → [`00483130`](../00483/00483130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483130` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb18`](#insn-00b0eb18) → [`00b0eb50`](#insn-00b0eb50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb24`](#insn-00b0eb24) → [`00483130`](../00483/00483130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483130` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb34`](#insn-00b0eb34) → [`00b0eca0`](#insn-00b0eca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb40`](#insn-00b0eb40) → [`00b0ebf0`](#insn-00b0ebf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb4c`](#insn-00b0eb4c) → [`00b0eb1c`](#insn-00b0eb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb58`](#insn-00b0eb58) → [`00483188`](../00483/00483188.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483188` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb6c`](#insn-00b0eb6c) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb78`](#insn-00b0eb78) → [`00b0eb90`](#insn-00b0eb90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb84`](#insn-00b0eb84) → [`00483130`](../00483/00483130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483130` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb8c`](#insn-00b0eb8c) → [`00b0eb7c`](#insn-00b0eb7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eb98`](#insn-00b0eb98) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0eba4`](#insn-00b0eba4) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebb0`](#insn-00b0ebb0) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebb8`](#insn-00b0ebb8) → [`00b0ebcc`](#insn-00b0ebcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebc4`](#insn-00b0ebc4) → [`00b0ebbc`](#insn-00b0ebbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebc8`](#insn-00b0ebc8) → [`00b0eb44`](#insn-00b0eb44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebdc`](#insn-00b0ebdc) → [`00b0ebcc`](#insn-00b0ebcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebe0`](#insn-00b0ebe0) → [`00b0eb44`](#insn-00b0eb44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebec`](#insn-00b0ebec) → [`00b0eca0`](#insn-00b0eca0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ebf8`](#insn-00b0ebf8) → [`00483188`](../00483/00483188.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483188` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec10`](#insn-00b0ec10) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec18`](#insn-00b0ec18) → [`00b0ec20`](#insn-00b0ec20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec24`](#insn-00b0ec24) → [`00b0ec70`](#insn-00b0ec70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec38`](#insn-00b0ec38) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec44`](#insn-00b0ec44) → [`00b0ec1c`](#insn-00b0ec1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec50`](#insn-00b0ec50) → [`00483130`](../00483/00483130.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00483130` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec5c`](#insn-00b0ec5c) → [`004830d8`](../00483/004830d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004830d8` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec68`](#insn-00b0ec68) → [`00b0ec48`](#insn-00b0ec48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec6c`](#insn-00b0ec6c) → [`00b0ec1c`](#insn-00b0ec1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec74`](#insn-00b0ec74) → [`00b0ec88`](#insn-00b0ec88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec80`](#insn-00b0ec80) → [`00b0ec78`](#insn-00b0ec78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec84`](#insn-00b0ec84) → [`00b0ebe4`](#insn-00b0ebe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec98`](#insn-00b0ec98) → [`00b0ec88`](#insn-00b0ec88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ec9c`](#insn-00b0ec9c) → [`00b0ebe4`](#insn-00b0ebe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eca0`](#insn-00b0eca0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eca4`](#insn-00b0eca4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0eca8`](#insn-00b0eca8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ecac`](#insn-00b0ecac) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0ecb0`](#insn-00b0ecb0) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b0eadc`](#insn-00b0eadc)

~~~json
{
  "source": "00b0eadc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eae0`](#insn-00b0eae0)

~~~json
{
  "source": "00b0eae0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eae4`](#insn-00b0eae4)

~~~json
{
  "source": "00b0eae4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eae8`](#insn-00b0eae8)

~~~json
{
  "source": "00b0eae8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eaec`](#insn-00b0eaec)

~~~json
{
  "source": "00b0eaec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb08`](#insn-00b0eb08)

~~~json
{
  "source": "00b0eb08",
  "target": "00483130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eb18`](#insn-00b0eb18)

~~~json
{
  "source": "00b0eb18",
  "target": "00b0eb50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb24`](#insn-00b0eb24)

~~~json
{
  "source": "00b0eb24",
  "target": "00483130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eb34`](#insn-00b0eb34)

~~~json
{
  "source": "00b0eb34",
  "target": "00b0eca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb40`](#insn-00b0eb40)

~~~json
{
  "source": "00b0eb40",
  "target": "00b0ebf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb4c`](#insn-00b0eb4c)

~~~json
{
  "source": "00b0eb4c",
  "target": "00b0eb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb58`](#insn-00b0eb58)

~~~json
{
  "source": "00b0eb58",
  "target": "00483188",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eb6c`](#insn-00b0eb6c)

~~~json
{
  "source": "00b0eb6c",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eb78`](#insn-00b0eb78)

~~~json
{
  "source": "00b0eb78",
  "target": "00b0eb90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb84`](#insn-00b0eb84)

~~~json
{
  "source": "00b0eb84",
  "target": "00483130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eb8c`](#insn-00b0eb8c)

~~~json
{
  "source": "00b0eb8c",
  "target": "00b0eb7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eb98`](#insn-00b0eb98)

~~~json
{
  "source": "00b0eb98",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0eba4`](#insn-00b0eba4)

~~~json
{
  "source": "00b0eba4",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ebb0`](#insn-00b0ebb0)

~~~json
{
  "source": "00b0ebb0",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ebb8`](#insn-00b0ebb8)

~~~json
{
  "source": "00b0ebb8",
  "target": "00b0ebcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebc4`](#insn-00b0ebc4)

~~~json
{
  "source": "00b0ebc4",
  "target": "00b0ebbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebc8`](#insn-00b0ebc8)

~~~json
{
  "source": "00b0ebc8",
  "target": "00b0eb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebdc`](#insn-00b0ebdc)

~~~json
{
  "source": "00b0ebdc",
  "target": "00b0ebcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebe0`](#insn-00b0ebe0)

~~~json
{
  "source": "00b0ebe0",
  "target": "00b0eb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebec`](#insn-00b0ebec)

~~~json
{
  "source": "00b0ebec",
  "target": "00b0eca0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ebf8`](#insn-00b0ebf8)

~~~json
{
  "source": "00b0ebf8",
  "target": "00483188",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ec10`](#insn-00b0ec10)

~~~json
{
  "source": "00b0ec10",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ec18`](#insn-00b0ec18)

~~~json
{
  "source": "00b0ec18",
  "target": "00b0ec20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec24`](#insn-00b0ec24)

~~~json
{
  "source": "00b0ec24",
  "target": "00b0ec70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec38`](#insn-00b0ec38)

~~~json
{
  "source": "00b0ec38",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ec44`](#insn-00b0ec44)

~~~json
{
  "source": "00b0ec44",
  "target": "00b0ec1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec50`](#insn-00b0ec50)

~~~json
{
  "source": "00b0ec50",
  "target": "00483130",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ec5c`](#insn-00b0ec5c)

~~~json
{
  "source": "00b0ec5c",
  "target": "004830d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0ec68`](#insn-00b0ec68)

~~~json
{
  "source": "00b0ec68",
  "target": "00b0ec48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec6c`](#insn-00b0ec6c)

~~~json
{
  "source": "00b0ec6c",
  "target": "00b0ec1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec74`](#insn-00b0ec74)

~~~json
{
  "source": "00b0ec74",
  "target": "00b0ec88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec80`](#insn-00b0ec80)

~~~json
{
  "source": "00b0ec80",
  "target": "00b0ec78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec84`](#insn-00b0ec84)

~~~json
{
  "source": "00b0ec84",
  "target": "00b0ebe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec98`](#insn-00b0ec98)

~~~json
{
  "source": "00b0ec98",
  "target": "00b0ec88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ec9c`](#insn-00b0ec9c)

~~~json
{
  "source": "00b0ec9c",
  "target": "00b0ebe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eca0`](#insn-00b0eca0)

~~~json
{
  "source": "00b0eca0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eca4`](#insn-00b0eca4)

~~~json
{
  "source": "00b0eca4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0eca8`](#insn-00b0eca8)

~~~json
{
  "source": "00b0eca8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ecac`](#insn-00b0ecac)

~~~json
{
  "source": "00b0ecac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0ecb0`](#insn-00b0ecb0)

~~~json
{
  "source": "00b0ecb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

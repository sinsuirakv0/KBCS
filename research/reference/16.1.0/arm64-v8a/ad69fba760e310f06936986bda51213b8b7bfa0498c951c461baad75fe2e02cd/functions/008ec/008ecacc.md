# 008ecacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008ea2f0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md) · 移動量 `+0x27dc`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0049.md#compare-817fee072c7fccab198817ddfe8a6a22)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ecacc",
  "name": "FUN_008ecacc",
  "size": 328,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4a0c68e35b2916a501516f62726c496c5b2a31ee2bf0982909d0fd021869065f",
  "source_text_sha256": "4a0c68e35b2916a501516f62726c496c5b2a31ee2bf0982909d0fd021869065f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ecacc",
        "008ecc13"
      ]
    ],
    "bytes_sha256": "bcdda7b08b28ddaddc737e7e1e653bd764744094b4a0eb37707893aeffa9e406",
    "instruction_count": 82,
    "instruction_bytes": 328,
    "body_bytes": 328,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008e6400](../008e6/008e6400.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [008ec548](../008ec/008ec548.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2953 bytes

~~~c

undefined4 * FUN_008ecacc(long *param_1,undefined4 *param_2)

{
  ulong uVar1;
  undefined4 *puVar2;
  undefined4 *puVar3;
  long lVar4;
  undefined8 uVar5;
  undefined4 *puVar6;
  ulong uVar7;
  undefined4 *puVar8;
  ulong uVar9;
  undefined4 *__ptr;
  long lVar10;
  undefined4 *puVar11;
  undefined8 uVar12;
  undefined8 uVar13;
  
  lVar10 = param_1[1] - *param_1 >> 5;
  uVar1 = lVar10 + 1;
                    /* try { // try from 008ecaf8 to 009ecb43 has its CatchHandler @ 008f2878 */
  if (uVar1 >> 0x3b != 0) {
    FUN_008ec548(param_1);
LAB_008ecc10:
                    /* WARNING: Subroutine does not return */
    FUN_00443460();
  }
  uVar7 = param_1[2] - *param_1;
  uVar9 = (long)uVar7 >> 4;
  if (uVar9 <= uVar1) {
    uVar9 = uVar1;
  }
  if (0x7fffffffffffffdf < uVar7) {
    uVar9 = 0x7ffffffffffffff;
  }
  if (uVar9 == 0) {
    lVar4 = 0;
  }
  else {
    if (uVar9 >> 0x3b != 0) goto LAB_008ecc10;
    lVar4 = _Znwm(uVar9 << 5);
  }
  uVar5 = *(undefined8 *)(param_2 + 6);
                    /* try { // try from 008ecb44 to 009ecb83 has its CatchHandler @ 008f2874 */
  uVar13 = *(undefined8 *)(param_2 + 4);
  uVar12 = *(undefined8 *)(param_2 + 2);
  puVar2 = (undefined4 *)(lVar4 + lVar10 * 0x20);
  *(undefined8 *)(param_2 + 2) = 0;
  *(undefined8 *)(param_2 + 4) = 0;
  *(undefined8 *)(param_2 + 6) = 0;
  puVar11 = (undefined4 *)*param_1;
  __ptr = (undefined4 *)param_1[1];
  *puVar2 = *param_2;
  *(undefined8 *)(puVar2 + 6) = uVar5;
  *(undefined8 *)(puVar2 + 4) = uVar13;
  *(undefined8 *)(puVar2 + 2) = uVar12;
  puVar3 = (undefined4 *)((long)puVar2 + ((long)puVar11 - (long)__ptr));
  puVar6 = puVar11;
  puVar8 = puVar3;
  if ((long)puVar11 - (long)__ptr != 0) {
    do {
                    /* try { // try from 008ecb84 to 009ecb8f has its CatchHandler @ 008f291c */
      *puVar8 = *puVar6;
                    /* try { // try from 008ecb90 to 009ecb97 has its CatchHandler @ 008f28a4 */
      uVar12 = *(undefined8 *)(puVar6 + 4);
      uVar5 = *(undefined8 *)(puVar6 + 2);
      *(undefined8 *)(puVar8 + 6) = *(undefined8 *)(puVar6 + 6);
      *(undefined8 *)(puVar8 + 4) = uVar12;
      *(undefined8 *)(puVar8 + 2) = uVar5;
      *(undefined8 *)(puVar6 + 4) = 0;
      *(undefined8 *)(puVar6 + 6) = 0;
      *(undefined8 *)(puVar6 + 2) = 0;
      puVar6 = puVar6 + 8;
      puVar8 = puVar8 + 8;
                    /* try { // try from 008ecbb0 to 009ecbb7 has its CatchHandler @ 008f291c */
    } while (puVar6 != __ptr);
    do {
      if ((*(byte *)(puVar11 + 2) & 1) != 0) {
        _ZdlPv(*(void **)(puVar11 + 6));
      }
                    /* try { // try from 008ecbb8 to 009ee4a7 has its CatchHandler @ 008e2848 */
      puVar11 = puVar11 + 8;
    } while (puVar11 != __ptr);
    __ptr = (undefined4 *)*param_1;
  }
  *param_1 = (long)puVar3;
  param_1[1] = (long)(puVar2 + 8);
  param_1[2] = lVar4 + uVar9 * 0x20;
  if (__ptr != (undefined4 *)0x0) {
    _ZdlPv(__ptr);
  }
  return puVar2 + 8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ecacc"></a> `008ecacc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-008ecad0"></a> `008ecad0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ecad4"></a> `008ecad4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ecad8"></a> `008ecad8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008ecadc"></a> `008ecadc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008ecae0"></a> `008ecae0` | `09 20 40 a9` | ldp x9,x8,[x0] | `FALL_THROUGH`
<a id="insn-008ecae4"></a> `008ecae4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008ecae8"></a> `008ecae8` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-008ecaec"></a> `008ecaec` | `15 fd 45 93` | asr x21,x8,#0x5 | `FALL_THROUGH`
<a id="insn-008ecaf0"></a> `008ecaf0` | `a8 06 00 91` | add x8,x21,#0x1 | `FALL_THROUGH`
<a id="insn-008ecaf4"></a> `008ecaf4` | `0a fd 7b d3` | lsr x10,x8,#0x3b | `FALL_THROUGH`
<a id="insn-008ecaf8"></a> `008ecaf8` | `8a 08 00 b5` | cbnz x10,0x008ecc08 | `CONDITIONAL_JUMP`
<a id="insn-008ecafc"></a> `008ecafc` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008ecb00"></a> `008ecb00` | `eb e7 7b b2` | orr x11,xzr,#0x7fffffffffffffe0 | `FALL_THROUGH`
<a id="insn-008ecb04"></a> `008ecb04` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-008ecb08"></a> `008ecb08` | `49 01 09 cb` | sub x9,x10,x9 | `FALL_THROUGH`
<a id="insn-008ecb0c"></a> `008ecb0c` | `2a fd 44 93` | asr x10,x9,#0x4 | `FALL_THROUGH`
<a id="insn-008ecb10"></a> `008ecb10` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-008ecb14"></a> `008ecb14` | `48 81 88 9a` | csel x8,x10,x8,hi | `FALL_THROUGH`
<a id="insn-008ecb18"></a> `008ecb18` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-008ecb1c"></a> `008ecb1c` | `09 00 ff 92` | mov x9,#0x7ffffffffffffff | `FALL_THROUGH`
<a id="insn-008ecb20"></a> `008ecb20` | `16 31 89 9a` | csel x22,x8,x9,cc | `FALL_THROUGH`
<a id="insn-008ecb24"></a> `008ecb24` | `d6 00 00 b4` | cbz x22,0x008ecb3c | `CONDITIONAL_JUMP`
<a id="insn-008ecb28"></a> `008ecb28` | `c8 fe 7b d3` | lsr x8,x22,#0x3b | `FALL_THROUGH`
<a id="insn-008ecb2c"></a> `008ecb2c` | `28 07 00 b5` | cbnz x8,0x008ecc10 | `CONDITIONAL_JUMP`
<a id="insn-008ecb30"></a> `008ecb30` | `c0 ea 7b d3` | lsl x0,x22,#0x5 | `FALL_THROUGH`
<a id="insn-008ecb34"></a> `008ecb34` | `eb bf 0d 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008ecb38"></a> `008ecb38` | `02 00 00 14` | b 0x008ecb40 | `UNCONDITIONAL_JUMP`
<a id="insn-008ecb3c"></a> `008ecb3c` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-008ecb40"></a> `008ecb40` | `88 0e 40 f9` | ldr x8,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-008ecb44"></a> `008ecb44` | `80 82 c0 3c` | ldur q0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-008ecb48"></a> `008ecb48` | `09 14 15 8b` | add x9,x0,x21, LSL #0x5 | `FALL_THROUGH`
<a id="insn-008ecb4c"></a> `008ecb4c` | `9f 06 00 f9` | str xzr,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-008ecb50"></a> `008ecb50` | `8a 02 40 b9` | ldr w10,[x20] | `FALL_THROUGH`
<a id="insn-008ecb54"></a> `008ecb54` | `16 14 16 8b` | add x22,x0,x22, LSL #0x5 | `FALL_THROUGH`
<a id="insn-008ecb58"></a> `008ecb58` | `9f 7e 01 a9` | stp xzr,xzr,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-008ecb5c"></a> `008ecb5c` | `35 81 00 91` | add x21,x9,#0x20 | `FALL_THROUGH`
<a id="insn-008ecb60"></a> `008ecb60` | `78 52 40 a9` | ldp x24,x20,[x19] | `FALL_THROUGH`
<a id="insn-008ecb64"></a> `008ecb64` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-008ecb68"></a> `008ecb68` | `28 0d 00 f9` | str x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-008ecb6c"></a> `008ecb6c` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-008ecb70"></a> `008ecb70` | `0a 03 14 eb` | subs x10,x24,x20 | `FALL_THROUGH`
<a id="insn-008ecb74"></a> `008ecb74` | `37 01 0a 8b` | add x23,x9,x10 | `FALL_THROUGH`
<a id="insn-008ecb78"></a> `008ecb78` | `20 03 00 54` | b.eq 0x008ecbdc | `CONDITIONAL_JUMP`
<a id="insn-008ecb7c"></a> `008ecb7c` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-008ecb80"></a> `008ecb80` | `e9 03 17 aa` | mov x9,x23 | `FALL_THROUGH`
<a id="insn-008ecb84"></a> `008ecb84` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-008ecb88"></a> `008ecb88` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-008ecb8c"></a> `008ecb8c` | `0a 0d 40 f9` | ldr x10,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-008ecb90"></a> `008ecb90` | `00 81 c0 3c` | ldur q0,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-008ecb94"></a> `008ecb94` | `2a 0d 00 f9` | str x10,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-008ecb98"></a> `008ecb98` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-008ecb9c"></a> `008ecb9c` | `29 81 00 91` | add x9,x9,#0x20 | `FALL_THROUGH`
<a id="insn-008ecba0"></a> `008ecba0` | `1f 7d 01 a9` | stp xzr,xzr,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008ecba4"></a> `008ecba4` | `1f 05 00 f9` | str xzr,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-008ecba8"></a> `008ecba8` | `08 81 00 91` | add x8,x8,#0x20 | `FALL_THROUGH`
<a id="insn-008ecbac"></a> `008ecbac` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-008ecbb0"></a> `008ecbb0` | `a1 fe ff 54` | b.ne 0x008ecb84 | `CONDITIONAL_JUMP`
<a id="insn-008ecbb4"></a> `008ecbb4` | `04 00 00 14` | b 0x008ecbc4 | `UNCONDITIONAL_JUMP`
<a id="insn-008ecbb8"></a> `008ecbb8` | `18 83 00 91` | add x24,x24,#0x20 | `FALL_THROUGH`
<a id="insn-008ecbbc"></a> `008ecbbc` | `1f 03 14 eb` | cmp x24,x20 | `FALL_THROUGH`
<a id="insn-008ecbc0"></a> `008ecbc0` | `c0 00 00 54` | b.eq 0x008ecbd8 | `CONDITIONAL_JUMP`
<a id="insn-008ecbc4"></a> `008ecbc4` | `08 23 40 39` | ldrb w8,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-008ecbc8"></a> `008ecbc8` | `88 ff 07 36` | tbz w8,#0x0,0x008ecbb8 | `CONDITIONAL_JUMP`
<a id="insn-008ecbcc"></a> `008ecbcc` | `00 0f 40 f9` | ldr x0,[x24, #0x18] | `FALL_THROUGH`
<a id="insn-008ecbd0"></a> `008ecbd0` | `cc bf 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ecbd4"></a> `008ecbd4` | `f9 ff ff 17` | b 0x008ecbb8 | `UNCONDITIONAL_JUMP`
<a id="insn-008ecbd8"></a> `008ecbd8` | `74 02 40 f9` | ldr x20,[x19] | `FALL_THROUGH`
<a id="insn-008ecbdc"></a> `008ecbdc` | `77 56 00 a9` | stp x23,x21,[x19] | `FALL_THROUGH`
<a id="insn-008ecbe0"></a> `008ecbe0` | `76 0a 00 f9` | str x22,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008ecbe4"></a> `008ecbe4` | `74 00 00 b4` | cbz x20,0x008ecbf0 | `CONDITIONAL_JUMP`
<a id="insn-008ecbe8"></a> `008ecbe8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008ecbec"></a> `008ecbec` | `c5 bf 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ecbf0"></a> `008ecbf0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-008ecbf4"></a> `008ecbf4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008ecbf8"></a> `008ecbf8` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ecbfc"></a> `008ecbfc` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ecc00"></a> `008ecc00` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-008ecc04"></a> `008ecc04` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008ecc08"></a> `008ecc08` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ecc0c"></a> `008ecc0c` | `4f fe ff 97` | bl 0x008ec548 | `UNCONDITIONAL_CALL`
<a id="insn-008ecc10"></a> `008ecc10` | `14 5a ed 97` | bl 0x00443460 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008ecacc`](#insn-008ecacc) 範囲 `[['008ecacc', '008ecaf7']]`
  - `FALL_THROUGH` [`008ecaf4`](#insn-008ecaf4) → [`008ecaf8`](#insn-008ecaf8)
- ブロック [`008ecaf8`](#insn-008ecaf8) 範囲 `[['008ecaf8', '008ecafb']]`
  - `CONDITIONAL_JUMP` [`008ecaf8`](#insn-008ecaf8) → [`008ecc08`](#insn-008ecc08)
  - `FALL_THROUGH` [`008ecaf8`](#insn-008ecaf8) → [`008ecafc`](#insn-008ecafc)
- ブロック [`008ecafc`](#insn-008ecafc) 範囲 `[['008ecafc', '008ecb27']]`
  - `CONDITIONAL_JUMP` [`008ecb24`](#insn-008ecb24) → [`008ecb3c`](#insn-008ecb3c)
  - `FALL_THROUGH` [`008ecb24`](#insn-008ecb24) → [`008ecb28`](#insn-008ecb28)
- ブロック [`008ecb28`](#insn-008ecb28) 範囲 `[['008ecb28', '008ecb2f']]`
  - `CONDITIONAL_JUMP` [`008ecb2c`](#insn-008ecb2c) → [`008ecc10`](#insn-008ecc10)
  - `FALL_THROUGH` [`008ecb2c`](#insn-008ecb2c) → [`008ecb30`](#insn-008ecb30)
- ブロック [`008ecb30`](#insn-008ecb30) 範囲 `[['008ecb30', '008ecb3b']]`
  - `UNCONDITIONAL_JUMP` [`008ecb38`](#insn-008ecb38) → [`008ecb40`](#insn-008ecb40)
- ブロック [`008ecb3c`](#insn-008ecb3c) 範囲 `[['008ecb3c', '008ecb3f']]`
  - `FALL_THROUGH` [`008ecb3c`](#insn-008ecb3c) → [`008ecb40`](#insn-008ecb40)
- ブロック [`008ecb40`](#insn-008ecb40) 範囲 `[['008ecb40', '008ecb43']]`
  - `FALL_THROUGH` [`008ecb40`](#insn-008ecb40) → [`008ecb44`](#insn-008ecb44)
- ブロック [`008ecb44`](#insn-008ecb44) 範囲 `[['008ecb44', '008ecb7b']]`
  - `CONDITIONAL_JUMP` [`008ecb78`](#insn-008ecb78) → [`008ecbdc`](#insn-008ecbdc)
  - `FALL_THROUGH` [`008ecb78`](#insn-008ecb78) → [`008ecb7c`](#insn-008ecb7c)
- ブロック [`008ecb7c`](#insn-008ecb7c) 範囲 `[['008ecb7c', '008ecb83']]`
  - `FALL_THROUGH` [`008ecb80`](#insn-008ecb80) → [`008ecb84`](#insn-008ecb84)
- ブロック [`008ecb84`](#insn-008ecb84) 範囲 `[['008ecb84', '008ecb8f']]`
  - `FALL_THROUGH` [`008ecb8c`](#insn-008ecb8c) → [`008ecb90`](#insn-008ecb90)
- ブロック [`008ecb90`](#insn-008ecb90) 範囲 `[['008ecb90', '008ecbaf']]`
  - `FALL_THROUGH` [`008ecbac`](#insn-008ecbac) → [`008ecbb0`](#insn-008ecbb0)
- ブロック [`008ecbb0`](#insn-008ecbb0) 範囲 `[['008ecbb0', '008ecbb3']]`
  - `CONDITIONAL_JUMP` [`008ecbb0`](#insn-008ecbb0) → [`008ecb84`](#insn-008ecb84)
  - `FALL_THROUGH` [`008ecbb0`](#insn-008ecbb0) → [`008ecbb4`](#insn-008ecbb4)
- ブロック [`008ecbb4`](#insn-008ecbb4) 範囲 `[['008ecbb4', '008ecbb7']]`
  - `UNCONDITIONAL_JUMP` [`008ecbb4`](#insn-008ecbb4) → [`008ecbc4`](#insn-008ecbc4)
- ブロック [`008ecbb8`](#insn-008ecbb8) 範囲 `[['008ecbb8', '008ecbc3']]`
  - `CONDITIONAL_JUMP` [`008ecbc0`](#insn-008ecbc0) → [`008ecbd8`](#insn-008ecbd8)
  - `FALL_THROUGH` [`008ecbc0`](#insn-008ecbc0) → [`008ecbc4`](#insn-008ecbc4)
- ブロック [`008ecbc4`](#insn-008ecbc4) 範囲 `[['008ecbc4', '008ecbcb']]`
  - `CONDITIONAL_JUMP` [`008ecbc8`](#insn-008ecbc8) → [`008ecbb8`](#insn-008ecbb8)
  - `FALL_THROUGH` [`008ecbc8`](#insn-008ecbc8) → [`008ecbcc`](#insn-008ecbcc)
- ブロック [`008ecbcc`](#insn-008ecbcc) 範囲 `[['008ecbcc', '008ecbd7']]`
  - `UNCONDITIONAL_JUMP` [`008ecbd4`](#insn-008ecbd4) → [`008ecbb8`](#insn-008ecbb8)
- ブロック [`008ecbd8`](#insn-008ecbd8) 範囲 `[['008ecbd8', '008ecbdb']]`
  - `FALL_THROUGH` [`008ecbd8`](#insn-008ecbd8) → [`008ecbdc`](#insn-008ecbdc)
- ブロック [`008ecbdc`](#insn-008ecbdc) 範囲 `[['008ecbdc', '008ecbe7']]`
  - `CONDITIONAL_JUMP` [`008ecbe4`](#insn-008ecbe4) → [`008ecbf0`](#insn-008ecbf0)
  - `FALL_THROUGH` [`008ecbe4`](#insn-008ecbe4) → [`008ecbe8`](#insn-008ecbe8)
- ブロック [`008ecbe8`](#insn-008ecbe8) 範囲 `[['008ecbe8', '008ecbef']]`
  - `FALL_THROUGH` [`008ecbec`](#insn-008ecbec) → [`008ecbf0`](#insn-008ecbf0)
- ブロック [`008ecbf0`](#insn-008ecbf0) 範囲 `[['008ecbf0', '008ecc07']]`
- ブロック [`008ecc08`](#insn-008ecc08) 範囲 `[['008ecc08', '008ecc0f']]`
  - `FALL_THROUGH` [`008ecc0c`](#insn-008ecc0c) → [`008ecc10`](#insn-008ecc10)
- ブロック [`008ecc10`](#insn-008ecc10) 範囲 `[['008ecc10', '008ecc13']]`

## 命令位置別の参照

- [`008ecacc`](#insn-008ecacc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecad0`](#insn-008ecad0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecad4`](#insn-008ecad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecad8`](#insn-008ecad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecaf8`](#insn-008ecaf8) → [`008ecc08`](#insn-008ecc08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecb24`](#insn-008ecb24) → [`008ecb3c`](#insn-008ecb3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecb2c`](#insn-008ecb2c) → [`008ecc10`](#insn-008ecc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecb34`](#insn-008ecb34) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008ecb38`](#insn-008ecb38) → [`008ecb40`](#insn-008ecb40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecb78`](#insn-008ecb78) → [`008ecbdc`](#insn-008ecbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbb0`](#insn-008ecbb0) → [`008ecb84`](#insn-008ecb84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbb4`](#insn-008ecbb4) → [`008ecbc4`](#insn-008ecbc4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbc0`](#insn-008ecbc0) → [`008ecbd8`](#insn-008ecbd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbc8`](#insn-008ecbc8) → [`008ecbb8`](#insn-008ecbb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbd0`](#insn-008ecbd0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ecbd4`](#insn-008ecbd4) → [`008ecbb8`](#insn-008ecbb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbe4`](#insn-008ecbe4) → [`008ecbf0`](#insn-008ecbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbec`](#insn-008ecbec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ecbf4`](#insn-008ecbf4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbf8`](#insn-008ecbf8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecbfc`](#insn-008ecbfc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecc00`](#insn-008ecc00) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ecc0c`](#insn-008ecc0c) → [`008ec548`](008ec548.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ec548` · 推定シンボル `None` · 推定型 `None`
- [`008ecc10`](#insn-008ecc10) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ecacc`](#insn-008ecacc)

~~~json
{
  "source": "008ecacc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecad0`](#insn-008ecad0)

~~~json
{
  "source": "008ecad0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecad4`](#insn-008ecad4)

~~~json
{
  "source": "008ecad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecad8`](#insn-008ecad8)

~~~json
{
  "source": "008ecad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecaf8`](#insn-008ecaf8)

~~~json
{
  "source": "008ecaf8",
  "target": "008ecc08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecb24`](#insn-008ecb24)

~~~json
{
  "source": "008ecb24",
  "target": "008ecb3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecb2c`](#insn-008ecb2c)

~~~json
{
  "source": "008ecb2c",
  "target": "008ecc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecb34`](#insn-008ecb34)

~~~json
{
  "source": "008ecb34",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ecb38`](#insn-008ecb38)

~~~json
{
  "source": "008ecb38",
  "target": "008ecb40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecb78`](#insn-008ecb78)

~~~json
{
  "source": "008ecb78",
  "target": "008ecbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbb0`](#insn-008ecbb0)

~~~json
{
  "source": "008ecbb0",
  "target": "008ecb84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbb4`](#insn-008ecbb4)

~~~json
{
  "source": "008ecbb4",
  "target": "008ecbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbc0`](#insn-008ecbc0)

~~~json
{
  "source": "008ecbc0",
  "target": "008ecbd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbc8`](#insn-008ecbc8)

~~~json
{
  "source": "008ecbc8",
  "target": "008ecbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbd0`](#insn-008ecbd0)

~~~json
{
  "source": "008ecbd0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ecbd4`](#insn-008ecbd4)

~~~json
{
  "source": "008ecbd4",
  "target": "008ecbb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbe4`](#insn-008ecbe4)

~~~json
{
  "source": "008ecbe4",
  "target": "008ecbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbec`](#insn-008ecbec)

~~~json
{
  "source": "008ecbec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ecbf4`](#insn-008ecbf4)

~~~json
{
  "source": "008ecbf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbf8`](#insn-008ecbf8)

~~~json
{
  "source": "008ecbf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecbfc`](#insn-008ecbfc)

~~~json
{
  "source": "008ecbfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecc00`](#insn-008ecc00)

~~~json
{
  "source": "008ecc00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ecc0c`](#insn-008ecc0c)

~~~json
{
  "source": "008ecc0c",
  "target": "008ec548",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ecc10`](#insn-008ecc10)

~~~json
{
  "source": "008ecc10",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~

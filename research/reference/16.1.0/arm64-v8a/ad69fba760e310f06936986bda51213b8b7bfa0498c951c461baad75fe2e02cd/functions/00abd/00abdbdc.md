# 00abdbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aba8a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00aba8a0.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0012.md#compare-80a8078612eddf3f88edbfc1cab4e6da)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abdbdc",
  "name": "FUN_00abdbdc",
  "size": 400,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9716e68384f104b8d85f38a3dc6e68f0c4575d3a01e4538334a3f8310f92001b",
  "source_text_sha256": "9716e68384f104b8d85f38a3dc6e68f0c4575d3a01e4538334a3f8310f92001b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abdbdc",
        "00abdd6b"
      ]
    ],
    "bytes_sha256": "7121efd42633479dbc5f54415be766f63ffecff797f6518bea9f311644136005",
    "instruction_count": 100,
    "instruction_bytes": 400,
    "body_bytes": 400,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00abcec8](../00abc/00abcec8.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [00abdd6c](../00abd/00abdd6c.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4524 bytes

~~~c

undefined4 * FUN_00abdbdc(long *param_1,undefined4 *param_2)

{
  ulong uVar1;
  undefined4 *puVar2;
  undefined4 *puVar3;
  undefined4 uVar4;
  void *__ptr;
  long lVar5;
  undefined8 uVar6;
  undefined4 *puVar7;
  undefined4 *puVar8;
  undefined4 *puVar9;
  long lVar10;
  ulong uVar11;
  undefined8 uVar12;
  undefined4 *__ptr_00;
  undefined4 *puVar13;
  undefined8 uVar14;
  undefined8 uVar15;
  undefined8 uVar16;
  
                    /* try { // try from 00abdbf0 to 00bbdc53 has its CatchHandler @ 00abdbf0
                       catch() { ... } // from try @ 00abdbf0 with catch @ 00abdbf0
                       catch() { ... } // from try @ 00abdc8c with catch @ 00abdbf0
                       catch() { ... } // from try @ 00abdd0c with catch @ 00abdbf0
                       catch() { ... } // from try @ 00abddac with catch @ 00abdbf0
                       catch() { ... } // from try @ 00abe1ac with catch @ 00abdbf0 */
  lVar5 = param_1[1] - *param_1 >> 4;
  uVar1 = lVar5 * -0x5555555555555555 + 1;
  if (0x555555555555555 < uVar1) {
    FUN_00abdd6c(param_1);
LAB_00abdd68:
                    /* WARNING: Subroutine does not return */
    FUN_00443460();
  }
  lVar10 = param_1[2] - *param_1 >> 4;
  uVar11 = lVar10 * 0x5555555555555556;
  if (uVar11 < uVar1 || uVar11 - uVar1 == 0) {
    uVar11 = uVar1;
  }
  if (0x2aaaaaaaaaaaaa9 < (ulong)(lVar10 * -0x5555555555555555)) {
    uVar11 = 0x555555555555555;
  }
  if (uVar11 == 0) {
    lVar10 = 0;
  }
  else {
                    /* try { // try from 00abdc54 to 00bbdc57 has its CatchHandler @ 00abe248 */
    if (0x555555555555555 < uVar11) goto LAB_00abdd68;
    lVar10 = _Znwm(uVar11 * 0x30);
  }
  uVar15 = *(undefined8 *)(param_2 + 4);
  uVar14 = *(undefined8 *)(param_2 + 2);
  *(undefined8 *)(param_2 + 2) = 0;
  *(undefined8 *)(param_2 + 4) = 0;
  puVar8 = (undefined4 *)(lVar10 + lVar5 * 0x10);
                    /* try { // try from 00abdc84 to 00bbdc8b has its CatchHandler @ 00abe224 */
  uVar12 = *(undefined8 *)(param_2 + 6);
  uVar16 = *(undefined8 *)(param_2 + 8);
  *(undefined8 *)(param_2 + 6) = 0;
                    /* try { // try from 00abdc8c to 00bbdcab has its CatchHandler @ 00abdbf0 */
  uVar6 = *(undefined8 *)((long)param_2 + 0x25);
  puVar13 = (undefined4 *)*param_1;
  __ptr_00 = (undefined4 *)param_1[1];
  *puVar8 = *param_2;
                    /* try { // try from 00abdcac to 00bbdcb7 has its CatchHandler @ 00abe244 */
  *(undefined8 *)(puVar8 + 6) = uVar12;
  *(undefined8 *)(puVar8 + 8) = uVar16;
  puVar3 = (undefined4 *)((long)puVar8 + ((long)puVar13 - (long)__ptr_00));
  *(undefined8 *)((long)puVar8 + 0x25) = uVar6;
  *(undefined8 *)(puVar8 + 4) = uVar15;
  *(undefined8 *)(puVar8 + 2) = uVar14;
  puVar7 = puVar13;
  puVar9 = puVar3;
  if ((long)puVar13 - (long)__ptr_00 != 0) {
    do {
      uVar4 = *puVar7;
      *(undefined8 *)(puVar9 + 4) = 0;
      *(undefined8 *)(puVar9 + 6) = 0;
      uVar16 = *(undefined8 *)(puVar7 + 4);
      uVar12 = *(undefined8 *)(puVar7 + 2);
                    /* try { // try from 00abdcd4 to 00bbdcef has its CatchHandler @ 00abe240 */
      *puVar9 = uVar4;
      *(undefined8 *)(puVar9 + 4) = uVar16;
      *(undefined8 *)(puVar9 + 2) = uVar12;
      *(undefined8 *)(puVar9 + 6) = *(undefined8 *)(puVar7 + 6);
      uVar12 = *(undefined8 *)(puVar7 + 8);
      *(undefined8 *)(puVar7 + 2) = 0;
      *(undefined8 *)(puVar7 + 4) = 0;
      *(undefined8 *)(puVar7 + 6) = 0;
                    /* try { // try from 00abdcf4 to 00bbdd0b has its CatchHandler @ 00abe23c */
      puVar2 = puVar7 + 0xc;
      *(undefined8 *)((long)puVar9 + 0x25) = *(undefined8 *)((long)puVar7 + 0x25);
      *(undefined8 *)(puVar9 + 8) = uVar12;
      puVar7 = puVar2;
      puVar9 = puVar9 + 0xc;
    } while (puVar2 != __ptr_00);
    do {
      __ptr = *(void **)(puVar13 + 2);
      if (__ptr != (void *)0x0) {
        *(void **)(puVar13 + 4) = __ptr;
        _ZdlPv(__ptr);
      }
      puVar13 = puVar13 + 0xc;
    } while (puVar13 != __ptr_00);
    __ptr_00 = (undefined4 *)*param_1;
  }
  *param_1 = (long)puVar3;
  param_1[1] = (long)(puVar8 + 0xc);
  param_1[2] = lVar10 + uVar11 * 0x30;
                    /* try { // try from 00abdd3c to 00bbdd43 has its CatchHandler @ 00abe238 */
  if (__ptr_00 != (undefined4 *)0x0) {
    _ZdlPv(__ptr_00);
  }
                    /* try { // try from 00abdd54 to 00bbdd5b has its CatchHandler @ 00abe234 */
                    /* try { // try from 00abdd5c to 00bbddab has its CatchHandler @ 00abe25c */
  return puVar8 + 0xc;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abdbdc"></a> `00abdbdc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00abdbe0"></a> `00abdbe0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdbe4"></a> `00abdbe4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdbe8"></a> `00abdbe8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdbec"></a> `00abdbec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abdbf0"></a> `00abdbf0` | `0a 20 40 a9` | ldp x10,x8,[x0] | `FALL_THROUGH`
<a id="insn-00abdbf4"></a> `00abdbf4` | `eb f3 01 b2` | orr x11,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdbf8"></a> `00abdbf8` | `6b 55 95 f2` | movk x11,#0xaaab | `FALL_THROUGH`
<a id="insn-00abdbfc"></a> `00abdbfc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abdc00"></a> `00abdc00` | `08 01 0a cb` | sub x8,x8,x10 | `FALL_THROUGH`
<a id="insn-00abdc04"></a> `00abdc04` | `08 fd 44 93` | asr x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc08"></a> `00abdc08` | `15 7d 0b 9b` | mul x21,x8,x11 | `FALL_THROUGH`
<a id="insn-00abdc0c"></a> `00abdc0c` | `e8 f3 00 b2` | orr x8,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-00abdc10"></a> `00abdc10` | `a8 aa e0 f2` | movk x8,#0x555, LSL #48 | `FALL_THROUGH`
<a id="insn-00abdc14"></a> `00abdc14` | `a9 06 00 91` | add x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc18"></a> `00abdc18` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00abdc1c"></a> `00abdc1c` | `28 0a 00 54` | b.hi 0x00abdd60 | `CONDITIONAL_JUMP`
<a id="insn-00abdc20"></a> `00abdc20` | `6c 0a 40 f9` | ldr x12,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abdc24"></a> `00abdc24` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00abdc28"></a> `00abdc28` | `8a 01 0a cb` | sub x10,x12,x10 | `FALL_THROUGH`
<a id="insn-00abdc2c"></a> `00abdc2c` | `ec f3 01 b2` | orr x12,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdc30"></a> `00abdc30` | `4a fd 44 93` | asr x10,x10,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc34"></a> `00abdc34` | `4c 55 e0 f2` | movk x12,#0x2aa, LSL #48 | `FALL_THROUGH`
<a id="insn-00abdc38"></a> `00abdc38` | `4a 7d 0b 9b` | mul x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00abdc3c"></a> `00abdc3c` | `4b f9 7f d3` | lsl x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00abdc40"></a> `00abdc40` | `7f 01 09 eb` | cmp x11,x9 | `FALL_THROUGH`
<a id="insn-00abdc44"></a> `00abdc44` | `69 81 89 9a` | csel x9,x11,x9,hi | `FALL_THROUGH`
<a id="insn-00abdc48"></a> `00abdc48` | `5f 01 0c eb` | cmp x10,x12 | `FALL_THROUGH`
<a id="insn-00abdc4c"></a> `00abdc4c` | `36 31 88 9a` | csel x22,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abdc50"></a> `00abdc50` | `f6 00 00 b4` | cbz x22,0x00abdc6c | `CONDITIONAL_JUMP`
<a id="insn-00abdc54"></a> `00abdc54` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00abdc58"></a> `00abdc58` | `88 08 00 54` | b.hi 0x00abdd68 | `CONDITIONAL_JUMP`
<a id="insn-00abdc5c"></a> `00abdc5c` | `c8 06 16 8b` | add x8,x22,x22, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00abdc60"></a> `00abdc60` | `00 ed 7c d3` | lsl x0,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdc64"></a> `00abdc64` | `9f 7b 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdc68"></a> `00abdc68` | `02 00 00 14` | b 0x00abdc70 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdc6c"></a> `00abdc6c` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00abdc70"></a> `00abdc70` | `08 06 80 52` | mov w8,#0x30 | `FALL_THROUGH`
<a id="insn-00abdc74"></a> `00abdc74` | `80 82 c0 3c` | ldur q0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00abdc78"></a> `00abdc78` | `9f fe 00 a9` | stp xzr,xzr,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00abdc7c"></a> `00abdc7c` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00abdc80"></a> `00abdc80` | `a9 02 08 9b` | madd x9,x21,x8,x0 | `FALL_THROUGH`
<a id="insn-00abdc84"></a> `00abdc84` | `8b b2 41 a9` | ldp x11,x12,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00abdc88"></a> `00abdc88` | `9f 0e 00 f9` | str xzr,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00abdc8c"></a> `00abdc8c` | `8a 02 40 b9` | ldr w10,[x20] | `FALL_THROUGH`
<a id="insn-00abdc90"></a> `00abdc90` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00abdc94"></a> `00abdc94` | `d6 02 08 9b` | madd x22,x22,x8,x0 | `FALL_THROUGH`
<a id="insn-00abdc98"></a> `00abdc98` | `88 52 42 f8` | ldur x8,[x20, #0x25] | `FALL_THROUGH`
<a id="insn-00abdc9c"></a> `00abdc9c` | `78 52 40 a9` | ldp x24,x20,[x19] | `FALL_THROUGH`
<a id="insn-00abdca0"></a> `00abdca0` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-00abdca4"></a> `00abdca4` | `35 c1 00 91` | add x21,x9,#0x30 | `FALL_THROUGH`
<a id="insn-00abdca8"></a> `00abdca8` | `0a 03 14 eb` | subs x10,x24,x20 | `FALL_THROUGH`
<a id="insn-00abdcac"></a> `00abdcac` | `2b b1 01 a9` | stp x11,x12,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00abdcb0"></a> `00abdcb0` | `37 01 0a 8b` | add x23,x9,x10 | `FALL_THROUGH`
<a id="insn-00abdcb4"></a> `00abdcb4` | `28 51 02 f8` | stur x8,[x9, #0x25] | `FALL_THROUGH`
<a id="insn-00abdcb8"></a> `00abdcb8` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00abdcbc"></a> `00abdcbc` | `c0 03 00 54` | b.eq 0x00abdd34 | `CONDITIONAL_JUMP`
<a id="insn-00abdcc0"></a> `00abdcc0` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00abdcc4"></a> `00abdcc4` | `e9 03 17 aa` | mov x9,x23 | `FALL_THROUGH`
<a id="insn-00abdcc8"></a> `00abdcc8` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00abdccc"></a> `00abdccc` | `3f 7d 01 a9` | stp xzr,xzr,[x9, #0x10] | `FALL_THROUGH`
<a id="insn-00abdcd0"></a> `00abdcd0` | `00 81 c0 3c` | ldur q0,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abdcd4"></a> `00abdcd4` | `2a 01 00 b9` | str w10,[x9] | `FALL_THROUGH`
<a id="insn-00abdcd8"></a> `00abdcd8` | `20 81 80 3c` | stur q0,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00abdcdc"></a> `00abdcdc` | `0b 0d 40 f9` | ldr x11,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00abdce0"></a> `00abdce0` | `2b 0d 00 f9` | str x11,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00abdce4"></a> `00abdce4` | `0a 51 42 f8` | ldur x10,[x8, #0x25] | `FALL_THROUGH`
<a id="insn-00abdce8"></a> `00abdce8` | `0b 11 40 f9` | ldr x11,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00abdcec"></a> `00abdcec` | `1f fd 00 a9` | stp xzr,xzr,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abdcf0"></a> `00abdcf0` | `1f 0d 00 f9` | str xzr,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00abdcf4"></a> `00abdcf4` | `08 c1 00 91` | add x8,x8,#0x30 | `FALL_THROUGH`
<a id="insn-00abdcf8"></a> `00abdcf8` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00abdcfc"></a> `00abdcfc` | `2a 51 02 f8` | stur x10,[x9, #0x25] | `FALL_THROUGH`
<a id="insn-00abdd00"></a> `00abdd00` | `2b 11 00 f9` | str x11,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00abdd04"></a> `00abdd04` | `29 c1 00 91` | add x9,x9,#0x30 | `FALL_THROUGH`
<a id="insn-00abdd08"></a> `00abdd08` | `01 fe ff 54` | b.ne 0x00abdcc8 | `CONDITIONAL_JUMP`
<a id="insn-00abdd0c"></a> `00abdd0c` | `04 00 00 14` | b 0x00abdd1c | `UNCONDITIONAL_JUMP`
<a id="insn-00abdd10"></a> `00abdd10` | `18 c3 00 91` | add x24,x24,#0x30 | `FALL_THROUGH`
<a id="insn-00abdd14"></a> `00abdd14` | `1f 03 14 eb` | cmp x24,x20 | `FALL_THROUGH`
<a id="insn-00abdd18"></a> `00abdd18` | `c0 00 00 54` | b.eq 0x00abdd30 | `CONDITIONAL_JUMP`
<a id="insn-00abdd1c"></a> `00abdd1c` | `00 07 40 f9` | ldr x0,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00abdd20"></a> `00abdd20` | `80 ff ff b4` | cbz x0,0x00abdd10 | `CONDITIONAL_JUMP`
<a id="insn-00abdd24"></a> `00abdd24` | `00 0b 00 f9` | str x0,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00abdd28"></a> `00abdd28` | `76 7b 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abdd2c"></a> `00abdd2c` | `f9 ff ff 17` | b 0x00abdd10 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdd30"></a> `00abdd30` | `74 02 40 f9` | ldr x20,[x19] | `FALL_THROUGH`
<a id="insn-00abdd34"></a> `00abdd34` | `77 56 00 a9` | stp x23,x21,[x19] | `FALL_THROUGH`
<a id="insn-00abdd38"></a> `00abdd38` | `76 0a 00 f9` | str x22,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abdd3c"></a> `00abdd3c` | `74 00 00 b4` | cbz x20,0x00abdd48 | `CONDITIONAL_JUMP`
<a id="insn-00abdd40"></a> `00abdd40` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abdd44"></a> `00abdd44` | `6f 7b 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abdd48"></a> `00abdd48` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abdd4c"></a> `00abdd4c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdd50"></a> `00abdd50` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdd54"></a> `00abdd54` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdd58"></a> `00abdd58` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00abdd5c"></a> `00abdd5c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abdd60"></a> `00abdd60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abdd64"></a> `00abdd64` | `02 00 00 94` | bl 0x00abdd6c | `UNCONDITIONAL_CALL`
<a id="insn-00abdd68"></a> `00abdd68` | `be 15 e6 97` | bl 0x00443460 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abdbdc`](#insn-00abdbdc) 範囲 `[['00abdbdc', '00abdbef']]`
  - `FALL_THROUGH` [`00abdbec`](#insn-00abdbec) → [`00abdbf0`](#insn-00abdbf0)
- ブロック [`00abdbf0`](#insn-00abdbf0) 範囲 `[['00abdbf0', '00abdc1f']]`
  - `CONDITIONAL_JUMP` [`00abdc1c`](#insn-00abdc1c) → [`00abdd60`](#insn-00abdd60)
  - `FALL_THROUGH` [`00abdc1c`](#insn-00abdc1c) → [`00abdc20`](#insn-00abdc20)
- ブロック [`00abdc20`](#insn-00abdc20) 範囲 `[['00abdc20', '00abdc53']]`
  - `CONDITIONAL_JUMP` [`00abdc50`](#insn-00abdc50) → [`00abdc6c`](#insn-00abdc6c)
  - `FALL_THROUGH` [`00abdc50`](#insn-00abdc50) → [`00abdc54`](#insn-00abdc54)
- ブロック [`00abdc54`](#insn-00abdc54) 範囲 `[['00abdc54', '00abdc5b']]`
  - `CONDITIONAL_JUMP` [`00abdc58`](#insn-00abdc58) → [`00abdd68`](#insn-00abdd68)
  - `FALL_THROUGH` [`00abdc58`](#insn-00abdc58) → [`00abdc5c`](#insn-00abdc5c)
- ブロック [`00abdc5c`](#insn-00abdc5c) 範囲 `[['00abdc5c', '00abdc6b']]`
  - `UNCONDITIONAL_JUMP` [`00abdc68`](#insn-00abdc68) → [`00abdc70`](#insn-00abdc70)
- ブロック [`00abdc6c`](#insn-00abdc6c) 範囲 `[['00abdc6c', '00abdc6f']]`
  - `FALL_THROUGH` [`00abdc6c`](#insn-00abdc6c) → [`00abdc70`](#insn-00abdc70)
- ブロック [`00abdc70`](#insn-00abdc70) 範囲 `[['00abdc70', '00abdc83']]`
  - `FALL_THROUGH` [`00abdc80`](#insn-00abdc80) → [`00abdc84`](#insn-00abdc84)
- ブロック [`00abdc84`](#insn-00abdc84) 範囲 `[['00abdc84', '00abdc8b']]`
  - `FALL_THROUGH` [`00abdc88`](#insn-00abdc88) → [`00abdc8c`](#insn-00abdc8c)
- ブロック [`00abdc8c`](#insn-00abdc8c) 範囲 `[['00abdc8c', '00abdcab']]`
  - `FALL_THROUGH` [`00abdca8`](#insn-00abdca8) → [`00abdcac`](#insn-00abdcac)
- ブロック [`00abdcac`](#insn-00abdcac) 範囲 `[['00abdcac', '00abdcbf']]`
  - `CONDITIONAL_JUMP` [`00abdcbc`](#insn-00abdcbc) → [`00abdd34`](#insn-00abdd34)
  - `FALL_THROUGH` [`00abdcbc`](#insn-00abdcbc) → [`00abdcc0`](#insn-00abdcc0)
- ブロック [`00abdcc0`](#insn-00abdcc0) 範囲 `[['00abdcc0', '00abdcc7']]`
  - `FALL_THROUGH` [`00abdcc4`](#insn-00abdcc4) → [`00abdcc8`](#insn-00abdcc8)
- ブロック [`00abdcc8`](#insn-00abdcc8) 範囲 `[['00abdcc8', '00abdcd3']]`
  - `FALL_THROUGH` [`00abdcd0`](#insn-00abdcd0) → [`00abdcd4`](#insn-00abdcd4)
- ブロック [`00abdcd4`](#insn-00abdcd4) 範囲 `[['00abdcd4', '00abdcf3']]`
  - `FALL_THROUGH` [`00abdcf0`](#insn-00abdcf0) → [`00abdcf4`](#insn-00abdcf4)
- ブロック [`00abdcf4`](#insn-00abdcf4) 範囲 `[['00abdcf4', '00abdd0b']]`
  - `CONDITIONAL_JUMP` [`00abdd08`](#insn-00abdd08) → [`00abdcc8`](#insn-00abdcc8)
  - `FALL_THROUGH` [`00abdd08`](#insn-00abdd08) → [`00abdd0c`](#insn-00abdd0c)
- ブロック [`00abdd0c`](#insn-00abdd0c) 範囲 `[['00abdd0c', '00abdd0f']]`
  - `UNCONDITIONAL_JUMP` [`00abdd0c`](#insn-00abdd0c) → [`00abdd1c`](#insn-00abdd1c)
- ブロック [`00abdd10`](#insn-00abdd10) 範囲 `[['00abdd10', '00abdd1b']]`
  - `CONDITIONAL_JUMP` [`00abdd18`](#insn-00abdd18) → [`00abdd30`](#insn-00abdd30)
  - `FALL_THROUGH` [`00abdd18`](#insn-00abdd18) → [`00abdd1c`](#insn-00abdd1c)
- ブロック [`00abdd1c`](#insn-00abdd1c) 範囲 `[['00abdd1c', '00abdd23']]`
  - `CONDITIONAL_JUMP` [`00abdd20`](#insn-00abdd20) → [`00abdd10`](#insn-00abdd10)
  - `FALL_THROUGH` [`00abdd20`](#insn-00abdd20) → [`00abdd24`](#insn-00abdd24)
- ブロック [`00abdd24`](#insn-00abdd24) 範囲 `[['00abdd24', '00abdd2f']]`
  - `UNCONDITIONAL_JUMP` [`00abdd2c`](#insn-00abdd2c) → [`00abdd10`](#insn-00abdd10)
- ブロック [`00abdd30`](#insn-00abdd30) 範囲 `[['00abdd30', '00abdd33']]`
  - `FALL_THROUGH` [`00abdd30`](#insn-00abdd30) → [`00abdd34`](#insn-00abdd34)
- ブロック [`00abdd34`](#insn-00abdd34) 範囲 `[['00abdd34', '00abdd3b']]`
  - `FALL_THROUGH` [`00abdd38`](#insn-00abdd38) → [`00abdd3c`](#insn-00abdd3c)
- ブロック [`00abdd3c`](#insn-00abdd3c) 範囲 `[['00abdd3c', '00abdd3f']]`
  - `CONDITIONAL_JUMP` [`00abdd3c`](#insn-00abdd3c) → [`00abdd48`](#insn-00abdd48)
  - `FALL_THROUGH` [`00abdd3c`](#insn-00abdd3c) → [`00abdd40`](#insn-00abdd40)
- ブロック [`00abdd40`](#insn-00abdd40) 範囲 `[['00abdd40', '00abdd47']]`
  - `FALL_THROUGH` [`00abdd44`](#insn-00abdd44) → [`00abdd48`](#insn-00abdd48)
- ブロック [`00abdd48`](#insn-00abdd48) 範囲 `[['00abdd48', '00abdd53']]`
  - `FALL_THROUGH` [`00abdd50`](#insn-00abdd50) → [`00abdd54`](#insn-00abdd54)
- ブロック [`00abdd54`](#insn-00abdd54) 範囲 `[['00abdd54', '00abdd5b']]`
  - `FALL_THROUGH` [`00abdd58`](#insn-00abdd58) → [`00abdd5c`](#insn-00abdd5c)
- ブロック [`00abdd5c`](#insn-00abdd5c) 範囲 `[['00abdd5c', '00abdd5f']]`
- ブロック [`00abdd60`](#insn-00abdd60) 範囲 `[['00abdd60', '00abdd67']]`
  - `FALL_THROUGH` [`00abdd64`](#insn-00abdd64) → [`00abdd68`](#insn-00abdd68)
- ブロック [`00abdd68`](#insn-00abdd68) 範囲 `[['00abdd68', '00abdd6b']]`

## 命令位置別の参照

- [`00abdbdc`](#insn-00abdbdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbe0`](#insn-00abdbe0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbe4`](#insn-00abdbe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdbe8`](#insn-00abdbe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc1c`](#insn-00abdc1c) → [`00abdd60`](#insn-00abdd60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc50`](#insn-00abdc50) → [`00abdc6c`](#insn-00abdc6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc58`](#insn-00abdc58) → [`00abdd68`](#insn-00abdd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdc64`](#insn-00abdc64) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abdc68`](#insn-00abdc68) → [`00abdc70`](#insn-00abdc70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdcbc`](#insn-00abdcbc) → [`00abdd34`](#insn-00abdd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd08`](#insn-00abdd08) → [`00abdcc8`](#insn-00abdcc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd0c`](#insn-00abdd0c) → [`00abdd1c`](#insn-00abdd1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd18`](#insn-00abdd18) → [`00abdd30`](#insn-00abdd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd20`](#insn-00abdd20) → [`00abdd10`](#insn-00abdd10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd28`](#insn-00abdd28) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abdd2c`](#insn-00abdd2c) → [`00abdd10`](#insn-00abdd10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd3c`](#insn-00abdd3c) → [`00abdd48`](#insn-00abdd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd44`](#insn-00abdd44) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abdd4c`](#insn-00abdd4c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd50`](#insn-00abdd50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd54`](#insn-00abdd54) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd58`](#insn-00abdd58) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd64`](#insn-00abdd64) → [`00abdd6c`](00abdd6c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abdd6c` · 推定シンボル `None` · 推定型 `None`
- [`00abdd68`](#insn-00abdd68) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abdbdc`](#insn-00abdbdc)

~~~json
{
  "source": "00abdbdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbe0`](#insn-00abdbe0)

~~~json
{
  "source": "00abdbe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbe4`](#insn-00abdbe4)

~~~json
{
  "source": "00abdbe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdbe8`](#insn-00abdbe8)

~~~json
{
  "source": "00abdbe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc1c`](#insn-00abdc1c)

~~~json
{
  "source": "00abdc1c",
  "target": "00abdd60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc50`](#insn-00abdc50)

~~~json
{
  "source": "00abdc50",
  "target": "00abdc6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc58`](#insn-00abdc58)

~~~json
{
  "source": "00abdc58",
  "target": "00abdd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdc64`](#insn-00abdc64)

~~~json
{
  "source": "00abdc64",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdc68`](#insn-00abdc68)

~~~json
{
  "source": "00abdc68",
  "target": "00abdc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdcbc`](#insn-00abdcbc)

~~~json
{
  "source": "00abdcbc",
  "target": "00abdd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd08`](#insn-00abdd08)

~~~json
{
  "source": "00abdd08",
  "target": "00abdcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd0c`](#insn-00abdd0c)

~~~json
{
  "source": "00abdd0c",
  "target": "00abdd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd18`](#insn-00abdd18)

~~~json
{
  "source": "00abdd18",
  "target": "00abdd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd20`](#insn-00abdd20)

~~~json
{
  "source": "00abdd20",
  "target": "00abdd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd28`](#insn-00abdd28)

~~~json
{
  "source": "00abdd28",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdd2c`](#insn-00abdd2c)

~~~json
{
  "source": "00abdd2c",
  "target": "00abdd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd3c`](#insn-00abdd3c)

~~~json
{
  "source": "00abdd3c",
  "target": "00abdd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd44`](#insn-00abdd44)

~~~json
{
  "source": "00abdd44",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdd4c`](#insn-00abdd4c)

~~~json
{
  "source": "00abdd4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd50`](#insn-00abdd50)

~~~json
{
  "source": "00abdd50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd54`](#insn-00abdd54)

~~~json
{
  "source": "00abdd54",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd58`](#insn-00abdd58)

~~~json
{
  "source": "00abdd58",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd64`](#insn-00abdd64)

~~~json
{
  "source": "00abdd64",
  "target": "00abdd6c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdd68`](#insn-00abdd68)

~~~json
{
  "source": "00abdd68",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~

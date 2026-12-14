# 00aeebec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aeb8c4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aeb/00aeb8c4.md) · 移動量 `+0x3328`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-2f8830f71d55c1e25814e0363adadd7f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeebec",
  "name": "FUN_00aeebec",
  "size": 372,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "84798dcc66d0d554970b6b45f00364fe6ac9e0ad9e79c03e1c42d13714468eb6",
  "source_text_sha256": "84798dcc66d0d554970b6b45f00364fe6ac9e0ad9e79c03e1c42d13714468eb6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeebec",
        "00aeed5f"
      ]
    ],
    "bytes_sha256": "1c75e8cd166c79e433e4f73892a4170633c817e889d32f048d659bc90549ebf9",
    "instruction_count": 93,
    "instruction_bytes": 372,
    "body_bytes": 372,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00ae58c8](../00ae5/00ae58c8.md)
- [00af378c](../00af3/00af378c.md)
- [00af44ac](../00af4/00af44ac.md)

## 呼び出し先

- [005c2b1c](../005c2/005c2b1c.md)
- [00746454](../00746/00746454.md)
- [007466c0](../00746/007466c0.md)
- [00746730](../00746/00746730.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2881 bytes

~~~c

bool FUN_00aeebec(long param_1,ulong param_2)

{
  byte *pbVar1;
  int iVar2;
  bool bVar3;
  undefined4 uVar4;
  ulong uVar5;
  long lVar6;
  long lVar7;
  ulong uVar8;
  long lVar9;
  
  lVar9 = 0;
  uVar8 = 0;
  bVar3 = true;
  do {
    uVar5 = FUN_00746730(param_1 + 0xbe0);
    if ((uVar5 & 1) == 0) {
LAB_00aeecd4:
      lVar7 = lVar9;
      if ((param_2 & 1) == 0) {
        iVar2 = *(int *)(BYTE_ARRAY_003c5f05 + param_1 + 0x1f);
        lVar7 = param_1 + 0xc640 + (long)iVar2 * 0x2c;
        pbVar1 = (byte *)(param_1 + 0xc641 + lVar9 + (long)iVar2 * 0x2c);
                    /* try { // try from 00aeecfc to 00beecff has its CatchHandler @ 00aeed98 */
                    /* try { // try from 00aeed00 to 00beed27 has its CatchHandler @ 00aee7c8 */
                    /* try { // try from 00aeed28 to 00beed2b has its CatchHandler @ 00aeed7c */
        uVar5 = FUN_005c2b1c(param_1 + 0x4a0,(long)iVar2,
                             CONCAT13(*(byte *)(lVar7 + 0x2b) ^ pbVar1[2],
                                      CONCAT12(*(byte *)(lVar7 + 0x2a) ^ pbVar1[1],
                                               CONCAT11(*(byte *)(lVar7 + 0x29) ^ *pbVar1,
                                                        *(byte *)(lVar7 + 0x28) ^ pbVar1[-1]))) + -2
                            );
        if ((uVar5 & 1) != 0) goto LAB_00aeec94;
        lVar7 = uVar8 << 2;
                    /* try { // try from 00aeed3c to 00beed3f has its CatchHandler @ 00aeed58 */
      }
      lVar6 = param_1 + 0xc640 + (long)*(int *)(BYTE_ARRAY_003c5f05 + param_1 + 0x1f) * 0x2c;
      pbVar1 = (byte *)(lVar6 + lVar7);
      if (1 < (int)((uint)(*(byte *)(lVar6 + 0x2a) ^ pbVar1[2]) << 0x10 |
                    (uint)(*(byte *)(lVar6 + 0x2b) ^ pbVar1[3]) << 0x18 |
                    (uint)(*(byte *)(lVar6 + 0x29) ^ pbVar1[1]) << 8 |
                   (uint)(*(byte *)(lVar6 + 0x28) ^ *pbVar1))) {
        return bVar3;
      }
    }
    else {
      uVar4 = FUN_007466c0(param_1 + 0xbe0,uVar8 & 0xffffffff);
      uVar5 = FUN_00746454(param_1 + 0xbe0,uVar4);
      if ((uVar5 & 1) == 0) goto LAB_00aeecd4;
    }
LAB_00aeec94:
    bVar3 = uVar8 < 9;
    uVar8 = uVar8 + 1;
    lVar9 = lVar9 + 4;
    if (uVar8 == 10) {
                    /* catch() { ... } // from try @ 00aeeba4 with catch @ 00aeed40
                       try { // try from 00aeed40 to 00beedd7 has its CatchHandler @ 00aee7c8 */
                    /* catch() { ... } // from try @ 00aee9c0 with catch @ 00aeed44 */
                    /* catch() { ... } // from try @ 00aeeb00 with catch @ 00aeed4c */
                    /* catch() { ... } // from try @ 00aeea40 with catch @ 00aeed50 */
                    /* catch() { ... } // from try @ 00aee9e0 with catch @ 00aeed58
                       catch() { ... } // from try @ 00aeed3c with catch @ 00aeed58 */
      return bVar3;
    }
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aeebec"></a> `00aeebec` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00aeebf0"></a> `00aeebf0` | `fb 0b 00 f9` | str x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeebf4"></a> `00aeebf4` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeebf8"></a> `00aeebf8` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aeebfc"></a> `00aeebfc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aeec00"></a> `00aeec00` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aeec04"></a> `00aeec04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aeec08"></a> `00aeec08` | `08 c8 98 52` | mov w8,#0xc640 | `FALL_THROUGH`
<a id="insn-00aeec0c"></a> `00aeec0c` | `97 e4 8b 52` | mov w23,#0x5f24 | `FALL_THROUGH`
<a id="insn-00aeec10"></a> `00aeec10` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00aeec14"></a> `00aeec14` | `18 00 08 8b` | add x24,x0,x8 | `FALL_THROUGH`
<a id="insn-00aeec18"></a> `00aeec18` | `28 c8 98 52` | mov w8,#0xc641 | `FALL_THROUGH`
<a id="insn-00aeec1c"></a> `00aeec1c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aeec20"></a> `00aeec20` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00aeec24"></a> `00aeec24` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00aeec28"></a> `00aeec28` | `97 07 a0 72` | movk w23,#0x3c, LSL #16 | `FALL_THROUGH`
<a id="insn-00aeec2c"></a> `00aeec2c` | `19 00 08 8b` | add x25,x0,x8 | `FALL_THROUGH`
<a id="insn-00aeec30"></a> `00aeec30` | `3a 00 80 52` | mov w26,#0x1 | `FALL_THROUGH`
<a id="insn-00aeec34"></a> `00aeec34` | `9b 05 80 52` | mov w27,#0x2c | `FALL_THROUGH`
<a id="insn-00aeec38"></a> `00aeec38` | `1d 00 00 14` | b 0x00aeecac | `UNCONDITIONAL_JUMP`
<a id="insn-00aeec3c"></a> `00aeec3c` | `89 6a b7 b8` | ldrsw x9,[x20, x23, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aeec40"></a> `00aeec40` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00aeec44"></a> `00aeec44` | `29 61 3b 9b` | smaddl x9,w9,w27,x24 | `FALL_THROUGH`
<a id="insn-00aeec48"></a> `00aeec48` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00aeec4c"></a> `00aeec4c` | `2b a9 40 39` | ldrb w11,[x9, #0x2a] | `FALL_THROUGH`
<a id="insn-00aeec50"></a> `00aeec50` | `2c ad 40 39` | ldrb w12,[x9, #0x2b] | `FALL_THROUGH`
<a id="insn-00aeec54"></a> `00aeec54` | `0a 09 40 39` | ldrb w10,[x8, #0x2] | `FALL_THROUGH`
<a id="insn-00aeec58"></a> `00aeec58` | `0d 05 40 39` | ldrb w13,[x8, #0x1] | `FALL_THROUGH`
<a id="insn-00aeec5c"></a> `00aeec5c` | `6a 01 0a 4a` | eor w10,w11,w10 | `FALL_THROUGH`
<a id="insn-00aeec60"></a> `00aeec60` | `0b 0d 40 39` | ldrb w11,[x8, #0x3] | `FALL_THROUGH`
<a id="insn-00aeec64"></a> `00aeec64` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00aeec68"></a> `00aeec68` | `4a 3d 10 53` | lsl w10,w10,#0x10 | `FALL_THROUGH`
<a id="insn-00aeec6c"></a> `00aeec6c` | `8b 01 0b 4a` | eor w11,w12,w11 | `FALL_THROUGH`
<a id="insn-00aeec70"></a> `00aeec70` | `2c a5 40 39` | ldrb w12,[x9, #0x29] | `FALL_THROUGH`
<a id="insn-00aeec74"></a> `00aeec74` | `29 a1 40 39` | ldrb w9,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00aeec78"></a> `00aeec78` | `4a 61 0b 2a` | orr w10,w10,w11, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00aeec7c"></a> `00aeec7c` | `8b 01 0d 4a` | eor w11,w12,w13 | `FALL_THROUGH`
<a id="insn-00aeec80"></a> `00aeec80` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-00aeec84"></a> `00aeec84` | `4a 21 0b 2a` | orr w10,w10,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00aeec88"></a> `00aeec88` | `48 01 08 2a` | orr w8,w10,w8 | `FALL_THROUGH`
<a id="insn-00aeec8c"></a> `00aeec8c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00aeec90"></a> `00aeec90` | `8c 05 00 54` | b.gt 0x00aeed40 | `CONDITIONAL_JUMP`
<a id="insn-00aeec94"></a> `00aeec94` | `bf 26 00 f1` | cmp x21,#0x9 | `FALL_THROUGH`
<a id="insn-00aeec98"></a> `00aeec98` | `b5 06 00 91` | add x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00aeec9c"></a> `00aeec9c` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-00aeeca0"></a> `00aeeca0` | `fa 27 9f 1a` | cset w26,cc | `FALL_THROUGH`
<a id="insn-00aeeca4"></a> `00aeeca4` | `bf 2a 00 f1` | cmp x21,#0xa | `FALL_THROUGH`
<a id="insn-00aeeca8"></a> `00aeeca8` | `c0 04 00 54` | b.eq 0x00aeed40 | `CONDITIONAL_JUMP`
<a id="insn-00aeecac"></a> `00aeecac` | `80 82 2f 91` | add x0,x20,#0xbe0 | `FALL_THROUGH`
<a id="insn-00aeecb0"></a> `00aeecb0` | `a0 5e f1 97` | bl 0x00746730 | `UNCONDITIONAL_CALL`
<a id="insn-00aeecb4"></a> `00aeecb4` | `00 01 00 36` | tbz w0,#0x0,0x00aeecd4 | `CONDITIONAL_JUMP`
<a id="insn-00aeecb8"></a> `00aeecb8` | `80 82 2f 91` | add x0,x20,#0xbe0 | `FALL_THROUGH`
<a id="insn-00aeecbc"></a> `00aeecbc` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00aeecc0"></a> `00aeecc0` | `80 5e f1 97` | bl 0x007466c0 | `UNCONDITIONAL_CALL`
<a id="insn-00aeecc4"></a> `00aeecc4` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00aeecc8"></a> `00aeecc8` | `80 82 2f 91` | add x0,x20,#0xbe0 | `FALL_THROUGH`
<a id="insn-00aeeccc"></a> `00aeeccc` | `e2 5d f1 97` | bl 0x00746454 | `UNCONDITIONAL_CALL`
<a id="insn-00aeecd0"></a> `00aeecd0` | `20 fe 07 37` | tbnz w0,#0x0,0x00aeec94 | `CONDITIONAL_JUMP`
<a id="insn-00aeecd4"></a> `00aeecd4` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00aeecd8"></a> `00aeecd8` | `33 fb 07 37` | tbnz w19,#0x0,0x00aeec3c | `CONDITIONAL_JUMP`
<a id="insn-00aeecdc"></a> `00aeecdc` | `81 6a b7 b8` | ldrsw x1,[x20, x23, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aeece0"></a> `00aeece0` | `80 82 12 91` | add x0,x20,#0x4a0 | `FALL_THROUGH`
<a id="insn-00aeece4"></a> `00aeece4` | `28 58 3b 9b` | smaddl x8,w1,w27,x22 | `FALL_THROUGH`
<a id="insn-00aeece8"></a> `00aeece8` | `29 60 3b 9b` | smaddl x9,w1,w27,x24 | `FALL_THROUGH`
<a id="insn-00aeecec"></a> `00aeecec` | `28 03 08 8b` | add x8,x25,x8 | `FALL_THROUGH`
<a id="insn-00aeecf0"></a> `00aeecf0` | `2a a1 40 39` | ldrb w10,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00aeecf4"></a> `00aeecf4` | `0b f1 5f 38` | ldurb w11,[x8, #-0x1] | `FALL_THROUGH`
<a id="insn-00aeecf8"></a> `00aeecf8` | `2c a5 40 39` | ldrb w12,[x9, #0x29] | `FALL_THROUGH`
<a id="insn-00aeecfc"></a> `00aeecfc` | `0d 01 40 39` | ldrb w13,[x8] | `FALL_THROUGH`
<a id="insn-00aeed00"></a> `00aeed00` | `4a 01 0b 4a` | eor w10,w10,w11 | `FALL_THROUGH`
<a id="insn-00aeed04"></a> `00aeed04` | `8b 01 0d 4a` | eor w11,w12,w13 | `FALL_THROUGH`
<a id="insn-00aeed08"></a> `00aeed08` | `0c 05 40 39` | ldrb w12,[x8, #0x1] | `FALL_THROUGH`
<a id="insn-00aeed0c"></a> `00aeed0c` | `2d a9 40 39` | ldrb w13,[x9, #0x2a] | `FALL_THROUGH`
<a id="insn-00aeed10"></a> `00aeed10` | `4a 21 0b 2a` | orr w10,w10,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00aeed14"></a> `00aeed14` | `08 09 40 39` | ldrb w8,[x8, #0x2] | `FALL_THROUGH`
<a id="insn-00aeed18"></a> `00aeed18` | `29 ad 40 39` | ldrb w9,[x9, #0x2b] | `FALL_THROUGH`
<a id="insn-00aeed1c"></a> `00aeed1c` | `ab 01 0c 4a` | eor w11,w13,w12 | `FALL_THROUGH`
<a id="insn-00aeed20"></a> `00aeed20` | `4a 41 0b 2a` | orr w10,w10,w11, LSL #0x10 | `FALL_THROUGH`
<a id="insn-00aeed24"></a> `00aeed24` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-00aeed28"></a> `00aeed28` | `48 61 08 2a` | orr w8,w10,w8, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00aeed2c"></a> `00aeed2c` | `02 09 00 51` | sub w2,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00aeed30"></a> `00aeed30` | `7b 4f eb 97` | bl 0x005c2b1c | `UNCONDITIONAL_CALL`
<a id="insn-00aeed34"></a> `00aeed34` | `00 fb 07 37` | tbnz w0,#0x0,0x00aeec94 | `CONDITIONAL_JUMP`
<a id="insn-00aeed38"></a> `00aeed38` | `a8 f6 7e d3` | lsl x8,x21,#0x2 | `FALL_THROUGH`
<a id="insn-00aeed3c"></a> `00aeed3c` | `c0 ff ff 17` | b 0x00aeec3c | `UNCONDITIONAL_JUMP`
<a id="insn-00aeed40"></a> `00aeed40` | `40 03 00 12` | and w0,w26,#0x1 | `FALL_THROUGH`
<a id="insn-00aeed44"></a> `00aeed44` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aeed48"></a> `00aeed48` | `fb 0b 40 f9` | ldr x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeed4c"></a> `00aeed4c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aeed50"></a> `00aeed50` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aeed54"></a> `00aeed54` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeed58"></a> `00aeed58` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00aeed5c"></a> `00aeed5c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeebec`](#insn-00aeebec) 範囲 `[['00aeebec', '00aeec3b']]`
  - `UNCONDITIONAL_JUMP` [`00aeec38`](#insn-00aeec38) → [`00aeecac`](#insn-00aeecac)
- ブロック [`00aeec3c`](#insn-00aeec3c) 範囲 `[['00aeec3c', '00aeec93']]`
  - `CONDITIONAL_JUMP` [`00aeec90`](#insn-00aeec90) → [`00aeed40`](#insn-00aeed40)
  - `FALL_THROUGH` [`00aeec90`](#insn-00aeec90) → [`00aeec94`](#insn-00aeec94)
- ブロック [`00aeec94`](#insn-00aeec94) 範囲 `[['00aeec94', '00aeecab']]`
  - `CONDITIONAL_JUMP` [`00aeeca8`](#insn-00aeeca8) → [`00aeed40`](#insn-00aeed40)
  - `FALL_THROUGH` [`00aeeca8`](#insn-00aeeca8) → [`00aeecac`](#insn-00aeecac)
- ブロック [`00aeecac`](#insn-00aeecac) 範囲 `[['00aeecac', '00aeecb7']]`
  - `CONDITIONAL_JUMP` [`00aeecb4`](#insn-00aeecb4) → [`00aeecd4`](#insn-00aeecd4)
  - `FALL_THROUGH` [`00aeecb4`](#insn-00aeecb4) → [`00aeecb8`](#insn-00aeecb8)
- ブロック [`00aeecb8`](#insn-00aeecb8) 範囲 `[['00aeecb8', '00aeecd3']]`
  - `CONDITIONAL_JUMP` [`00aeecd0`](#insn-00aeecd0) → [`00aeec94`](#insn-00aeec94)
  - `FALL_THROUGH` [`00aeecd0`](#insn-00aeecd0) → [`00aeecd4`](#insn-00aeecd4)
- ブロック [`00aeecd4`](#insn-00aeecd4) 範囲 `[['00aeecd4', '00aeecdb']]`
  - `CONDITIONAL_JUMP` [`00aeecd8`](#insn-00aeecd8) → [`00aeec3c`](#insn-00aeec3c)
  - `FALL_THROUGH` [`00aeecd8`](#insn-00aeecd8) → [`00aeecdc`](#insn-00aeecdc)
- ブロック [`00aeecdc`](#insn-00aeecdc) 範囲 `[['00aeecdc', '00aeecfb']]`
  - `FALL_THROUGH` [`00aeecf8`](#insn-00aeecf8) → [`00aeecfc`](#insn-00aeecfc)
- ブロック [`00aeecfc`](#insn-00aeecfc) 範囲 `[['00aeecfc', '00aeecff']]`
  - `FALL_THROUGH` [`00aeecfc`](#insn-00aeecfc) → [`00aeed00`](#insn-00aeed00)
- ブロック [`00aeed00`](#insn-00aeed00) 範囲 `[['00aeed00', '00aeed27']]`
  - `FALL_THROUGH` [`00aeed24`](#insn-00aeed24) → [`00aeed28`](#insn-00aeed28)
- ブロック [`00aeed28`](#insn-00aeed28) 範囲 `[['00aeed28', '00aeed37']]`
  - `CONDITIONAL_JUMP` [`00aeed34`](#insn-00aeed34) → [`00aeec94`](#insn-00aeec94)
  - `FALL_THROUGH` [`00aeed34`](#insn-00aeed34) → [`00aeed38`](#insn-00aeed38)
- ブロック [`00aeed38`](#insn-00aeed38) 範囲 `[['00aeed38', '00aeed3b']]`
  - `FALL_THROUGH` [`00aeed38`](#insn-00aeed38) → [`00aeed3c`](#insn-00aeed3c)
- ブロック [`00aeed3c`](#insn-00aeed3c) 範囲 `[['00aeed3c', '00aeed3f']]`
  - `UNCONDITIONAL_JUMP` [`00aeed3c`](#insn-00aeed3c) → [`00aeec3c`](#insn-00aeec3c)
- ブロック [`00aeed40`](#insn-00aeed40) 範囲 `[['00aeed40', '00aeed43']]`
  - `FALL_THROUGH` [`00aeed40`](#insn-00aeed40) → [`00aeed44`](#insn-00aeed44)
- ブロック [`00aeed44`](#insn-00aeed44) 範囲 `[['00aeed44', '00aeed4b']]`
  - `FALL_THROUGH` [`00aeed48`](#insn-00aeed48) → [`00aeed4c`](#insn-00aeed4c)
- ブロック [`00aeed4c`](#insn-00aeed4c) 範囲 `[['00aeed4c', '00aeed4f']]`
  - `FALL_THROUGH` [`00aeed4c`](#insn-00aeed4c) → [`00aeed50`](#insn-00aeed50)
- ブロック [`00aeed50`](#insn-00aeed50) 範囲 `[['00aeed50', '00aeed57']]`
  - `FALL_THROUGH` [`00aeed54`](#insn-00aeed54) → [`00aeed58`](#insn-00aeed58)
- ブロック [`00aeed58`](#insn-00aeed58) 範囲 `[['00aeed58', '00aeed5f']]`

## 命令位置別の参照

- [`00aeebec`](#insn-00aeebec) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebf0`](#insn-00aeebf0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebf4`](#insn-00aeebf4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebf8`](#insn-00aeebf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeebfc`](#insn-00aeebfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeec00`](#insn-00aeec00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeec38`](#insn-00aeec38) → [`00aeecac`](#insn-00aeecac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeec3c`](#insn-00aeec3c) → `003c5f24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00aeec90`](#insn-00aeec90) → [`00aeed40`](#insn-00aeed40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeeca8`](#insn-00aeeca8) → [`00aeed40`](#insn-00aeed40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeecb0`](#insn-00aeecb0) → [`00746730`](../00746/00746730.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00746730` · 推定シンボル `None` · 推定型 `None`
- [`00aeecb4`](#insn-00aeecb4) → [`00aeecd4`](#insn-00aeecd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeecc0`](#insn-00aeecc0) → [`007466c0`](../00746/007466c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007466c0` · 推定シンボル `None` · 推定型 `None`
- [`00aeeccc`](#insn-00aeeccc) → [`00746454`](../00746/00746454.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00746454` · 推定シンボル `None` · 推定型 `None`
- [`00aeecd0`](#insn-00aeecd0) → [`00aeec94`](#insn-00aeec94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeecd8`](#insn-00aeecd8) → [`00aeec3c`](#insn-00aeec3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeecdc`](#insn-00aeecdc) → `003c5f24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00aeed30`](#insn-00aeed30) → [`005c2b1c`](../005c2/005c2b1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005c2b1c` · 推定シンボル `None` · 推定型 `None`
- [`00aeed34`](#insn-00aeed34) → [`00aeec94`](#insn-00aeec94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed3c`](#insn-00aeed3c) → [`00aeec3c`](#insn-00aeec3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed44`](#insn-00aeed44) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed48`](#insn-00aeed48) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed4c`](#insn-00aeed4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed50`](#insn-00aeed50) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed54`](#insn-00aeed54) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeed58`](#insn-00aeed58) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeebec`](#insn-00aeebec)

~~~json
{
  "source": "00aeebec",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebf0`](#insn-00aeebf0)

~~~json
{
  "source": "00aeebf0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebf4`](#insn-00aeebf4)

~~~json
{
  "source": "00aeebf4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebf8`](#insn-00aeebf8)

~~~json
{
  "source": "00aeebf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeebfc`](#insn-00aeebfc)

~~~json
{
  "source": "00aeebfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeec00`](#insn-00aeec00)

~~~json
{
  "source": "00aeec00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeec38`](#insn-00aeec38)

~~~json
{
  "source": "00aeec38",
  "target": "00aeecac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeec3c`](#insn-00aeec3c)

~~~json
{
  "source": "00aeec3c",
  "target": "003c5f24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003c5f05",
  "offset": 31,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c02880c1f304c0e00d3d4d5d6de",
  "capture_start": "003c5f05",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00aeec90`](#insn-00aeec90)

~~~json
{
  "source": "00aeec90",
  "target": "00aeed40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeeca8`](#insn-00aeeca8)

~~~json
{
  "source": "00aeeca8",
  "target": "00aeed40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeecb0`](#insn-00aeecb0)

~~~json
{
  "source": "00aeecb0",
  "target": "00746730",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeecb4`](#insn-00aeecb4)

~~~json
{
  "source": "00aeecb4",
  "target": "00aeecd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeecc0`](#insn-00aeecc0)

~~~json
{
  "source": "00aeecc0",
  "target": "007466c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeeccc`](#insn-00aeeccc)

~~~json
{
  "source": "00aeeccc",
  "target": "00746454",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeecd0`](#insn-00aeecd0)

~~~json
{
  "source": "00aeecd0",
  "target": "00aeec94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeecd8`](#insn-00aeecd8)

~~~json
{
  "source": "00aeecd8",
  "target": "00aeec3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeecdc`](#insn-00aeecdc)

~~~json
{
  "source": "00aeecdc",
  "target": "003c5f24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003c5f05",
  "offset": 31,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e304c0c1d3093029404950696089e0a9d0c02880c1f304c0e00d3d4d5d6de",
  "capture_start": "003c5f05",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00aeed30`](#insn-00aeed30)

~~~json
{
  "source": "00aeed30",
  "target": "005c2b1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeed34`](#insn-00aeed34)

~~~json
{
  "source": "00aeed34",
  "target": "00aeec94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed3c`](#insn-00aeed3c)

~~~json
{
  "source": "00aeed3c",
  "target": "00aeec3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed44`](#insn-00aeed44)

~~~json
{
  "source": "00aeed44",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed48`](#insn-00aeed48)

~~~json
{
  "source": "00aeed48",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed4c`](#insn-00aeed4c)

~~~json
{
  "source": "00aeed4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed50`](#insn-00aeed50)

~~~json
{
  "source": "00aeed50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed54`](#insn-00aeed54)

~~~json
{
  "source": "00aeed54",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeed58`](#insn-00aeed58)

~~~json
{
  "source": "00aeed58",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

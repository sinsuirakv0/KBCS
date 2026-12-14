# 00b5cacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b59190`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0067.md#compare-a85d2ba03d250aaf652ed33cf1952f4a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5cacc",
  "name": "_ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_",
  "size": 336,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "17b44f46ac57de7816ae583bd369f3f10987986e3b6752f29fba254299851e99",
  "source_text_sha256": "17b44f46ac57de7816ae583bd369f3f10987986e3b6752f29fba254299851e99",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5cacc",
        "00b5cc1b"
      ]
    ],
    "bytes_sha256": "46be6788dc1dffc39376b4a475e0fed7843a1a404f54c7b758c60ef2d716b1e0",
    "instruction_count": 84,
    "instruction_bytes": 336,
    "body_bytes": 336,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c60290](../00c60/00c60290.md)

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5fd90](../00c5f/00c5fd90.md)
- [00c60200](../00c60/00c60200.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3268 bytes

~~~c

void _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
               (long *param_1,undefined8 param_2)

{
  ulong uVar1;
  byte bVar2;
  byte *pbVar3;
  long lVar4;
  byte *pbVar5;
  long lVar6;
  ulong uVar7;
  byte *pbVar8;
  long lVar9;
  byte *__ptr;
  ulong uVar10;
  undefined8 uVar11;
  undefined8 uVar12;
  
  lVar4 = param_1[1] - *param_1 >> 3;
  uVar10 = 0xaaaaaaaaaaaaaaa;
  uVar1 = lVar4 * -0x5555555555555555 + 1;
  if (0xaaaaaaaaaaaaaaa < uVar1) {
                    /* WARNING: Subroutine does not return */
    abort();
  }
                    /* try { // try from 00b5cb08 to 00c5cb27 has its CatchHandler @ 00b61e30 */
  lVar6 = param_1[2] - *param_1 >> 3;
  if ((ulong)(lVar6 * -0x5555555555555555) < 0x555555555555555) {
    uVar7 = lVar6 * 0x5555555555555556;
    uVar10 = uVar1;
    if (uVar1 <= uVar7) {
      uVar10 = uVar7;
    }
    if (uVar10 == 0) {
      lVar6 = 0;
                    /* try { // try from 00b5cc14 to 00c5cc37 has its CatchHandler @ 00b62274 */
      goto LAB_00b5cb50;
    }
  }
  lVar6 = _Znwm(uVar10 * 0x18);
LAB_00b5cb50:
                    /* try { // try from 00b5cb50 to 00c5cb5f has its CatchHandler @ 00b613a0 */
  lVar9 = lVar6 + lVar4 * 8;
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_(lVar9,param_2);
  pbVar5 = (byte *)*param_1;
  pbVar8 = (byte *)param_1[1];
  lVar4 = lVar9 + 0x18;
  __ptr = pbVar5;
  if (pbVar8 != pbVar5) {
    do {
      uVar12 = *(undefined8 *)(pbVar8 + -0x10);
      uVar11 = *(undefined8 *)(pbVar8 + -0x18);
      *(undefined8 *)(lVar9 + -8) = *(undefined8 *)(pbVar8 + -8);
      *(undefined8 *)(lVar9 + -0x10) = uVar12;
      *(undefined8 *)(lVar9 + -0x18) = uVar11;
      pbVar8[-0x10] = 0;
      pbVar8[-0xf] = 0;
      pbVar8[-0xe] = 0;
      pbVar8[-0xd] = 0;
      pbVar8[-0xc] = 0;
      pbVar8[-0xb] = 0;
      pbVar8[-10] = 0;
      pbVar8[-9] = 0;
      pbVar8[-8] = 0;
      pbVar8[-7] = 0;
      pbVar8[-6] = 0;
      pbVar8[-5] = 0;
      pbVar8[-4] = 0;
      pbVar8[-3] = 0;
      pbVar8[-2] = 0;
      pbVar8[-1] = 0;
      pbVar8[-0x18] = 0;
      pbVar8[-0x17] = 0;
      pbVar8[-0x16] = 0;
      pbVar8[-0x15] = 0;
      pbVar8[-0x14] = 0;
      pbVar8[-0x13] = 0;
      pbVar8[-0x12] = 0;
      pbVar8[-0x11] = 0;
      pbVar8 = pbVar8 + -0x18;
      lVar9 = lVar9 + -0x18;
                    /* try { // try from 00b5cb9c to 00c5cbaf has its CatchHandler @ 00b6139c */
    } while (pbVar5 != pbVar8);
    pbVar5 = (byte *)param_1[1];
    __ptr = (byte *)*param_1;
  }
  *param_1 = lVar9;
  param_1[1] = lVar4;
  param_1[2] = lVar6 + uVar10 * 0x18;
  if (pbVar5 != __ptr) {
                    /* try { // try from 00b5cbc0 to 00c5cbc7 has its CatchHandler @ 00b61398 */
    bVar2 = pbVar5[-0x18];
    pbVar8 = pbVar5 + -0x18;
    while( true ) {
      pbVar3 = pbVar8;
      if ((bVar2 & 1) != 0) {
        _ZdlPv(*(void **)(pbVar5 + -8));
      }
      if (__ptr == pbVar3) break;
      bVar2 = pbVar3[-0x18];
      pbVar8 = pbVar3 + -0x18;
      pbVar5 = pbVar3;
    }
  }
  if (__ptr != (byte *)0x0) {
                    /* try { // try from 00b5cbf0 to 00c5cc03 has its CatchHandler @ 00b61394 */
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
<a id="insn-00b5cacc"></a> `00b5cacc` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b5cad0"></a> `00b5cad0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cad4"></a> `00b5cad4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5cad8"></a> `00b5cad8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b5cadc"></a> `00b5cadc` | `09 20 40 a9` | ldp x9,x8,[x0] | `FALL_THROUGH`
<a id="insn-00b5cae0"></a> `00b5cae0` | `ea f3 01 b2` | orr x10,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b5cae4"></a> `00b5cae4` | `6a 55 95 f2` | movk x10,#0xaaab | `FALL_THROUGH`
<a id="insn-00b5cae8"></a> `00b5cae8` | `f6 f3 01 b2` | orr x22,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00b5caec"></a> `00b5caec` | `08 01 09 cb` | sub x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00b5caf0"></a> `00b5caf0` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b5caf4"></a> `00b5caf4` | `14 7d 0a 9b` | mul x20,x8,x10 | `FALL_THROUGH`
<a id="insn-00b5caf8"></a> `00b5caf8` | `56 55 e1 f2` | movk x22,#0xaaa, LSL #48 | `FALL_THROUGH`
<a id="insn-00b5cafc"></a> `00b5cafc` | `88 06 00 91` | add x8,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00b5cb00"></a> `00b5cb00` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00b5cb04"></a> `00b5cb04` | `a8 08 00 54` | b.hi 0x00b5cc18 | `CONDITIONAL_JUMP`
<a id="insn-00b5cb08"></a> `00b5cb08` | `0b 08 40 f9` | ldr x11,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cb0c"></a> `00b5cb0c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b5cb10"></a> `00b5cb10` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00b5cb14"></a> `00b5cb14` | `69 01 09 cb` | sub x9,x11,x9 | `FALL_THROUGH`
<a id="insn-00b5cb18"></a> `00b5cb18` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00b5cb1c"></a> `00b5cb1c` | `29 7d 0a 9b` | mul x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00b5cb20"></a> `00b5cb20` | `ea f3 00 b2` | orr x10,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-00b5cb24"></a> `00b5cb24` | `8a aa 8a f2` | movk x10,#0x5554 | `FALL_THROUGH`
<a id="insn-00b5cb28"></a> `00b5cb28` | `aa aa e0 f2` | movk x10,#0x555, LSL #48 | `FALL_THROUGH`
<a id="insn-00b5cb2c"></a> `00b5cb2c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00b5cb30"></a> `00b5cb30` | `a8 00 00 54` | b.hi 0x00b5cb44 | `CONDITIONAL_JUMP`
<a id="insn-00b5cb34"></a> `00b5cb34` | `29 f9 7f d3` | lsl x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5cb38"></a> `00b5cb38` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00b5cb3c"></a> `00b5cb3c` | `16 31 89 9a` | csel x22,x8,x9,cc | `FALL_THROUGH`
<a id="insn-00b5cb40"></a> `00b5cb40` | `96 06 00 b4` | cbz x22,0x00b5cc10 | `CONDITIONAL_JUMP`
<a id="insn-00b5cb44"></a> `00b5cb44` | `c8 06 16 8b` | add x8,x22,x22, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00b5cb48"></a> `00b5cb48` | `00 f1 7d d3` | lsl x0,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00b5cb4c"></a> `00b5cb4c` | `e5 ff 03 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cb50"></a> `00b5cb50` | `08 03 80 52` | mov w8,#0x18 | `FALL_THROUGH`
<a id="insn-00b5cb54"></a> `00b5cb54` | `94 02 08 9b` | madd x20,x20,x8,x0 | `FALL_THROUGH`
<a id="insn-00b5cb58"></a> `00b5cb58` | `d6 02 08 9b` | madd x22,x22,x8,x0 | `FALL_THROUGH`
<a id="insn-00b5cb5c"></a> `00b5cb5c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b5cb60"></a> `00b5cb60` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b5cb64"></a> `00b5cb64` | `a7 0d 04 94` | bl 0x00c60200 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cb68"></a> `00b5cb68` | `68 2a 40 a9` | ldp x8,x10,[x19] | `FALL_THROUGH`
<a id="insn-00b5cb6c"></a> `00b5cb6c` | `89 62 00 91` | add x9,x20,#0x18 | `FALL_THROUGH`
<a id="insn-00b5cb70"></a> `00b5cb70` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-00b5cb74"></a> `00b5cb74` | `a0 01 00 54` | b.eq 0x00b5cba8 | `CONDITIONAL_JUMP`
<a id="insn-00b5cb78"></a> `00b5cb78` | `4b 81 5f f8` | ldur x11,[x10, #-0x8] | `FALL_THROUGH`
<a id="insn-00b5cb7c"></a> `00b5cb7c` | `40 81 de 3c` | ldur q0,[x10, #-0x18] | `FALL_THROUGH`
<a id="insn-00b5cb80"></a> `00b5cb80` | `8b 82 1f f8` | stur x11,[x20, #-0x8] | `FALL_THROUGH`
<a id="insn-00b5cb84"></a> `00b5cb84` | `80 82 9e 3c` | stur q0,[x20, #-0x18] | `FALL_THROUGH`
<a id="insn-00b5cb88"></a> `00b5cb88` | `5f 7d 3f a9` | stp xzr,xzr,[x10, #-0x10] | `FALL_THROUGH`
<a id="insn-00b5cb8c"></a> `00b5cb8c` | `5f 81 1e f8` | stur xzr,[x10, #-0x18] | `FALL_THROUGH`
<a id="insn-00b5cb90"></a> `00b5cb90` | `4a 61 00 d1` | sub x10,x10,#0x18 | `FALL_THROUGH`
<a id="insn-00b5cb94"></a> `00b5cb94` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00b5cb98"></a> `00b5cb98` | `94 62 00 d1` | sub x20,x20,#0x18 | `FALL_THROUGH`
<a id="insn-00b5cb9c"></a> `00b5cb9c` | `e1 fe ff 54` | b.ne 0x00b5cb78 | `CONDITIONAL_JUMP`
<a id="insn-00b5cba0"></a> `00b5cba0` | `75 22 40 a9` | ldp x21,x8,[x19] | `FALL_THROUGH`
<a id="insn-00b5cba4"></a> `00b5cba4` | `02 00 00 14` | b 0x00b5cbac | `UNCONDITIONAL_JUMP`
<a id="insn-00b5cba8"></a> `00b5cba8` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00b5cbac"></a> `00b5cbac` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00b5cbb0"></a> `00b5cbb0` | `74 26 00 a9` | stp x20,x9,[x19] | `FALL_THROUGH`
<a id="insn-00b5cbb4"></a> `00b5cbb4` | `76 0a 00 f9` | str x22,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cbb8"></a> `00b5cbb8` | `80 01 00 54` | b.eq 0x00b5cbe8 | `CONDITIONAL_JUMP`
<a id="insn-00b5cbbc"></a> `00b5cbbc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00b5cbc0"></a> `00b5cbc0` | `69 8e 5e 38` | ldrb w9,[x19, #-0x18]! | `FALL_THROUGH`
<a id="insn-00b5cbc4"></a> `00b5cbc4` | `c9 00 00 37` | tbnz w9,#0x0,0x00b5cbdc | `CONDITIONAL_JUMP`
<a id="insn-00b5cbc8"></a> `00b5cbc8` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00b5cbcc"></a> `00b5cbcc` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00b5cbd0"></a> `00b5cbd0` | `c0 00 00 54` | b.eq 0x00b5cbe8 | `CONDITIONAL_JUMP`
<a id="insn-00b5cbd4"></a> `00b5cbd4` | `69 8e 5e 38` | ldrb w9,[x19, #-0x18]! | `FALL_THROUGH`
<a id="insn-00b5cbd8"></a> `00b5cbd8` | `89 ff 07 36` | tbz w9,#0x0,0x00b5cbc8 | `CONDITIONAL_JUMP`
<a id="insn-00b5cbdc"></a> `00b5cbdc` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00b5cbe0"></a> `00b5cbe0` | `c8 ff 03 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b5cbe4"></a> `00b5cbe4` | `f9 ff ff 17` | b 0x00b5cbc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5cbe8"></a> `00b5cbe8` | `d5 00 00 b4` | cbz x21,0x00b5cc00 | `CONDITIONAL_JUMP`
<a id="insn-00b5cbec"></a> `00b5cbec` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5cbf0"></a> `00b5cbf0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cbf4"></a> `00b5cbf4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b5cbf8"></a> `00b5cbf8` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b5cbfc"></a> `00b5cbfc` | `c1 ff 03 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-00b5cc00"></a> `00b5cc00` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5cc04"></a> `00b5cc04` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5cc08"></a> `00b5cc08` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b5cc0c"></a> `00b5cc0c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b5cc10"></a> `00b5cc10` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00b5cc14"></a> `00b5cc14` | `cf ff ff 17` | b 0x00b5cb50 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5cc18"></a> `00b5cc18` | `5e 0c 04 94` | bl 0x00c5fd90 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5cacc`](#insn-00b5cacc) 範囲 `[['00b5cacc', '00b5cb07']]`
  - `CONDITIONAL_JUMP` [`00b5cb04`](#insn-00b5cb04) → [`00b5cc18`](#insn-00b5cc18)
  - `FALL_THROUGH` [`00b5cb04`](#insn-00b5cb04) → [`00b5cb08`](#insn-00b5cb08)
- ブロック [`00b5cb08`](#insn-00b5cb08) 範囲 `[['00b5cb08', '00b5cb33']]`
  - `CONDITIONAL_JUMP` [`00b5cb30`](#insn-00b5cb30) → [`00b5cb44`](#insn-00b5cb44)
  - `FALL_THROUGH` [`00b5cb30`](#insn-00b5cb30) → [`00b5cb34`](#insn-00b5cb34)
- ブロック [`00b5cb34`](#insn-00b5cb34) 範囲 `[['00b5cb34', '00b5cb43']]`
  - `CONDITIONAL_JUMP` [`00b5cb40`](#insn-00b5cb40) → [`00b5cc10`](#insn-00b5cc10)
  - `FALL_THROUGH` [`00b5cb40`](#insn-00b5cb40) → [`00b5cb44`](#insn-00b5cb44)
- ブロック [`00b5cb44`](#insn-00b5cb44) 範囲 `[['00b5cb44', '00b5cb4f']]`
  - `FALL_THROUGH` [`00b5cb4c`](#insn-00b5cb4c) → [`00b5cb50`](#insn-00b5cb50)
- ブロック [`00b5cb50`](#insn-00b5cb50) 範囲 `[['00b5cb50', '00b5cb77']]`
  - `CONDITIONAL_JUMP` [`00b5cb74`](#insn-00b5cb74) → [`00b5cba8`](#insn-00b5cba8)
  - `FALL_THROUGH` [`00b5cb74`](#insn-00b5cb74) → [`00b5cb78`](#insn-00b5cb78)
- ブロック [`00b5cb78`](#insn-00b5cb78) 範囲 `[['00b5cb78', '00b5cb9b']]`
  - `FALL_THROUGH` [`00b5cb98`](#insn-00b5cb98) → [`00b5cb9c`](#insn-00b5cb9c)
- ブロック [`00b5cb9c`](#insn-00b5cb9c) 範囲 `[['00b5cb9c', '00b5cb9f']]`
  - `CONDITIONAL_JUMP` [`00b5cb9c`](#insn-00b5cb9c) → [`00b5cb78`](#insn-00b5cb78)
  - `FALL_THROUGH` [`00b5cb9c`](#insn-00b5cb9c) → [`00b5cba0`](#insn-00b5cba0)
- ブロック [`00b5cba0`](#insn-00b5cba0) 範囲 `[['00b5cba0', '00b5cba7']]`
  - `UNCONDITIONAL_JUMP` [`00b5cba4`](#insn-00b5cba4) → [`00b5cbac`](#insn-00b5cbac)
- ブロック [`00b5cba8`](#insn-00b5cba8) 範囲 `[['00b5cba8', '00b5cbab']]`
  - `FALL_THROUGH` [`00b5cba8`](#insn-00b5cba8) → [`00b5cbac`](#insn-00b5cbac)
- ブロック [`00b5cbac`](#insn-00b5cbac) 範囲 `[['00b5cbac', '00b5cbbb']]`
  - `CONDITIONAL_JUMP` [`00b5cbb8`](#insn-00b5cbb8) → [`00b5cbe8`](#insn-00b5cbe8)
  - `FALL_THROUGH` [`00b5cbb8`](#insn-00b5cbb8) → [`00b5cbbc`](#insn-00b5cbbc)
- ブロック [`00b5cbbc`](#insn-00b5cbbc) 範囲 `[['00b5cbbc', '00b5cbbf']]`
  - `FALL_THROUGH` [`00b5cbbc`](#insn-00b5cbbc) → [`00b5cbc0`](#insn-00b5cbc0)
- ブロック [`00b5cbc0`](#insn-00b5cbc0) 範囲 `[['00b5cbc0', '00b5cbc7']]`
  - `CONDITIONAL_JUMP` [`00b5cbc4`](#insn-00b5cbc4) → [`00b5cbdc`](#insn-00b5cbdc)
  - `FALL_THROUGH` [`00b5cbc4`](#insn-00b5cbc4) → [`00b5cbc8`](#insn-00b5cbc8)
- ブロック [`00b5cbc8`](#insn-00b5cbc8) 範囲 `[['00b5cbc8', '00b5cbd3']]`
  - `CONDITIONAL_JUMP` [`00b5cbd0`](#insn-00b5cbd0) → [`00b5cbe8`](#insn-00b5cbe8)
  - `FALL_THROUGH` [`00b5cbd0`](#insn-00b5cbd0) → [`00b5cbd4`](#insn-00b5cbd4)
- ブロック [`00b5cbd4`](#insn-00b5cbd4) 範囲 `[['00b5cbd4', '00b5cbdb']]`
  - `CONDITIONAL_JUMP` [`00b5cbd8`](#insn-00b5cbd8) → [`00b5cbc8`](#insn-00b5cbc8)
  - `FALL_THROUGH` [`00b5cbd8`](#insn-00b5cbd8) → [`00b5cbdc`](#insn-00b5cbdc)
- ブロック [`00b5cbdc`](#insn-00b5cbdc) 範囲 `[['00b5cbdc', '00b5cbe7']]`
  - `UNCONDITIONAL_JUMP` [`00b5cbe4`](#insn-00b5cbe4) → [`00b5cbc8`](#insn-00b5cbc8)
- ブロック [`00b5cbe8`](#insn-00b5cbe8) 範囲 `[['00b5cbe8', '00b5cbeb']]`
  - `CONDITIONAL_JUMP` [`00b5cbe8`](#insn-00b5cbe8) → [`00b5cc00`](#insn-00b5cc00)
  - `FALL_THROUGH` [`00b5cbe8`](#insn-00b5cbe8) → [`00b5cbec`](#insn-00b5cbec)
- ブロック [`00b5cbec`](#insn-00b5cbec) 範囲 `[['00b5cbec', '00b5cbef']]`
  - `FALL_THROUGH` [`00b5cbec`](#insn-00b5cbec) → [`00b5cbf0`](#insn-00b5cbf0)
- ブロック [`00b5cbf0`](#insn-00b5cbf0) 範囲 `[['00b5cbf0', '00b5cbff']]`
- ブロック [`00b5cc00`](#insn-00b5cc00) 範囲 `[['00b5cc00', '00b5cc0f']]`
- ブロック [`00b5cc10`](#insn-00b5cc10) 範囲 `[['00b5cc10', '00b5cc13']]`
  - `FALL_THROUGH` [`00b5cc10`](#insn-00b5cc10) → [`00b5cc14`](#insn-00b5cc14)
- ブロック [`00b5cc14`](#insn-00b5cc14) 範囲 `[['00b5cc14', '00b5cc17']]`
  - `UNCONDITIONAL_JUMP` [`00b5cc14`](#insn-00b5cc14) → [`00b5cb50`](#insn-00b5cb50)
- ブロック [`00b5cc18`](#insn-00b5cc18) 範囲 `[['00b5cc18', '00b5cc1b']]`

## 命令位置別の参照

- [`00b5cacc`](#insn-00b5cacc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cad0`](#insn-00b5cad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cad4`](#insn-00b5cad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb04`](#insn-00b5cb04) → [`00b5cc18`](#insn-00b5cc18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb30`](#insn-00b5cb30) → [`00b5cb44`](#insn-00b5cb44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb40`](#insn-00b5cb40) → [`00b5cc10`](#insn-00b5cc10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb4c`](#insn-00b5cb4c) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb64`](#insn-00b5cb64) → [`00c60200`](../00c60/00c60200.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60200` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb74`](#insn-00b5cb74) → [`00b5cba8`](#insn-00b5cba8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cb9c`](#insn-00b5cb9c) → [`00b5cb78`](#insn-00b5cb78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cba4`](#insn-00b5cba4) → [`00b5cbac`](#insn-00b5cbac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbb8`](#insn-00b5cbb8) → [`00b5cbe8`](#insn-00b5cbe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbc4`](#insn-00b5cbc4) → [`00b5cbdc`](#insn-00b5cbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbd0`](#insn-00b5cbd0) → [`00b5cbe8`](#insn-00b5cbe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbd8`](#insn-00b5cbd8) → [`00b5cbc8`](#insn-00b5cbc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbe0`](#insn-00b5cbe0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbe4`](#insn-00b5cbe4) → [`00b5cbc8`](#insn-00b5cbc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbe8`](#insn-00b5cbe8) → [`00b5cc00`](#insn-00b5cc00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbec`](#insn-00b5cbec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbf0`](#insn-00b5cbf0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cbfc`](#insn-00b5cbfc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b5cc00`](#insn-00b5cc00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cc04`](#insn-00b5cc04) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cc14`](#insn-00b5cc14) → [`00b5cb50`](#insn-00b5cb50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5cc18`](#insn-00b5cc18) → [`00c5fd90`](../00c5f/00c5fd90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd90` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5cacc`](#insn-00b5cacc)

~~~json
{
  "source": "00b5cacc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cad0`](#insn-00b5cad0)

~~~json
{
  "source": "00b5cad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cad4`](#insn-00b5cad4)

~~~json
{
  "source": "00b5cad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb04`](#insn-00b5cb04)

~~~json
{
  "source": "00b5cb04",
  "target": "00b5cc18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb30`](#insn-00b5cb30)

~~~json
{
  "source": "00b5cb30",
  "target": "00b5cb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb40`](#insn-00b5cb40)

~~~json
{
  "source": "00b5cb40",
  "target": "00b5cc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb4c`](#insn-00b5cb4c)

~~~json
{
  "source": "00b5cb4c",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cb64`](#insn-00b5cb64)

~~~json
{
  "source": "00b5cb64",
  "target": "00c60200",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cb74`](#insn-00b5cb74)

~~~json
{
  "source": "00b5cb74",
  "target": "00b5cba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cb9c`](#insn-00b5cb9c)

~~~json
{
  "source": "00b5cb9c",
  "target": "00b5cb78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cba4`](#insn-00b5cba4)

~~~json
{
  "source": "00b5cba4",
  "target": "00b5cbac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbb8`](#insn-00b5cbb8)

~~~json
{
  "source": "00b5cbb8",
  "target": "00b5cbe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbc4`](#insn-00b5cbc4)

~~~json
{
  "source": "00b5cbc4",
  "target": "00b5cbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbd0`](#insn-00b5cbd0)

~~~json
{
  "source": "00b5cbd0",
  "target": "00b5cbe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbd8`](#insn-00b5cbd8)

~~~json
{
  "source": "00b5cbd8",
  "target": "00b5cbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbe0`](#insn-00b5cbe0)

~~~json
{
  "source": "00b5cbe0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cbe4`](#insn-00b5cbe4)

~~~json
{
  "source": "00b5cbe4",
  "target": "00b5cbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbe8`](#insn-00b5cbe8)

~~~json
{
  "source": "00b5cbe8",
  "target": "00b5cc00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbec`](#insn-00b5cbec)

~~~json
{
  "source": "00b5cbec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbf0`](#insn-00b5cbf0)

~~~json
{
  "source": "00b5cbf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cbfc`](#insn-00b5cbfc)

~~~json
{
  "source": "00b5cbfc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5cc00`](#insn-00b5cc00)

~~~json
{
  "source": "00b5cc00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cc04`](#insn-00b5cc04)

~~~json
{
  "source": "00b5cc04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cc14`](#insn-00b5cc14)

~~~json
{
  "source": "00b5cc14",
  "target": "00b5cb50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5cc18`](#insn-00b5cc18)

~~~json
{
  "source": "00b5cc18",
  "target": "00c5fd90",
  "target_space": "ram",
  "resolution": "function"
}
~~~

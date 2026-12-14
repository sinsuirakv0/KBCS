# 00bfb3dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf7aa0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7aa0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-686a37c7624bb5df393cc70317216805)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfb3dc",
  "name": "_ZNSt6__ndk19to_stringEm",
  "size": 456,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "849e16aeaaa4cfabafc29c5a2a87367812630a4f2d9aa2affea7c7d24c8cd874",
  "source_text_sha256": "849e16aeaaa4cfabafc29c5a2a87367812630a4f2d9aa2affea7c7d24c8cd874",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfb3dc",
        "00bfb5a3"
      ]
    ],
    "bytes_sha256": "3e55fb86574deb37caf3ea048495f978b3879351b394202c81a48536680cc216",
    "instruction_count": 114,
    "instruction_bytes": 456,
    "body_bytes": 456,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cdb0](../00c5c/00c5cdb0.md)

## 呼び出し先

- [0043dd04](../0043d/0043dd04.md)
- [00bfcea8](../00bfc/00bfcea8.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cc50](../00c5c/00c5cc50.md)

## 関連文字列（未確認候補）

~~~text
"00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1771 bytes

~~~c

void _ZNSt6__ndk19to_stringEm(ulong *param_1,ulong param_2)

{
  ulong uVar1;
  uint uVar2;
  uint uVar3;
  undefined2 *puVar4;
  undefined2 *puVar5;
  undefined1 *__dest;
  ulong uVar6;
  undefined2 auStack_45 [10];
  
  if (param_2 >> 0x20 == 0) {
    puVar4 = (undefined2 *)FUN_00bfcea8(auStack_45,param_2 & 0xffffffff);
  }
  else {
    if (param_2 < 10000000000) {
      puVar5 = auStack_45;
    }
    else {
      puVar5 = (undefined2 *)FUN_00bfcea8(auStack_45,param_2 / 10000000000);
      param_2 = param_2 % 10000000000;
    }
    puVar4 = puVar5 + 5;
    uVar6 = param_2 % 100000000;
    uVar2 = (int)uVar6 + (int)(uVar6 / 1000000) * -1000000;
    uVar3 = uVar2 % 10000;
    *puVar5 = *(undefined2 *)(&DAT_00311df8 + (param_2 / 100000000) * 2);
    puVar5[1] = *(undefined2 *)(&DAT_00311df8 + (uVar6 / 1000000) * 2);
    puVar5[2] = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar2 / 10000) * 2);
    puVar5[3] = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar3 / 100) * 2);
    puVar5[4] = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar3 % 100) * 2);
  }
  uVar6 = (long)puVar4 - (long)auStack_45;
  if (uVar6 < 0xfffffffffffffff8) {
    if (uVar6 < 0x17) {
      __dest = (undefined1 *)((long)param_1 + 1);
      *(char *)param_1 = (char)((int)uVar6 << 1);
    }
    else {
      uVar1 = (uVar6 & 0xfffffffffffffff8) + 8;
      if ((uVar6 | 7) != 0x17) {
        uVar1 = uVar6 | 7;
      }
      __dest = (undefined1 *)_Znwm(uVar1 + 1);
      param_1[1] = uVar6;
      param_1[2] = (ulong)__dest;
      *param_1 = uVar1 + 1 | 1;
    }
    if (auStack_45 != puVar4) {
      memcpy(__dest,auStack_45,uVar6);
      __dest = __dest + uVar6;
    }
    *__dest = 0;
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0043dd04(param_1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfb3dc"></a> `00bfb3dc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfb3e0"></a> `00bfb3e0` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfb3e4"></a> `00bfb3e4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfb3e8"></a> `00bfb3e8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfb3ec"></a> `00bfb3ec` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfb3f0"></a> `00bfb3f0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfb3f4"></a> `00bfb3f4` | `09 fc 60 d3` | lsr x9,x0,#0x20 | `FALL_THROUGH`
<a id="insn-00bfb3f8"></a> `00bfb3f8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfb3fc"></a> `00bfb3fc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfb400"></a> `00bfb400` | `c9 00 00 b5` | cbnz x9,0x00bfb418 | `CONDITIONAL_JUMP`
<a id="insn-00bfb404"></a> `00bfb404` | `e0 2f 00 91` | add x0,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb408"></a> `00bfb408` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00bfb40c"></a> `00bfb40c` | `a7 06 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb410"></a> `00bfb410` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfb414"></a> `00bfb414` | `3e 00 00 14` | b 0x00bfb50c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb418"></a> `00bfb418` | `f6 7f 9c d2` | mov x22,#0xe3ff | `FALL_THROUGH`
<a id="insn-00bfb41c"></a> `00bfb41c` | `76 81 aa f2` | movk x22,#0x540b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb420"></a> `00bfb420` | `56 00 c0 f2` | movk x22,#0x2, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb424"></a> `00bfb424` | `9f 02 16 eb` | cmp x20,x22 | `FALL_THROUGH`
<a id="insn-00bfb428"></a> `00bfb428` | `a9 01 00 54` | b.ls 0x00bfb45c | `CONDITIONAL_JUMP`
<a id="insn-00bfb42c"></a> `00bfb42c` | `e8 b7 9a d2` | mov x8,#0xd5bf | `FALL_THROUGH`
<a id="insn-00bfb430"></a> `00bfb430` | `e0 2f 00 91` | add x0,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb434"></a> `00bfb434` | `a8 bd b7 f2` | movk x8,#0xbded, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb438"></a> `00bfb438` | `c8 d9 df f2` | movk x8,#0xfece, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb43c"></a> `00bfb43c` | `c8 7c fb f2` | movk x8,#0xdbe6, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfb440"></a> `00bfb440` | `88 7e c8 9b` | umulh x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfb444"></a> `00bfb444` | `15 fd 61 d3` | lsr x21,x8,#0x21 | `FALL_THROUGH`
<a id="insn-00bfb448"></a> `00bfb448` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00bfb44c"></a> `00bfb44c` | `97 06 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb450"></a> `00bfb450` | `a8 56 16 9b` | madd x8,x21,x22,x21 | `FALL_THROUGH`
<a id="insn-00bfb454"></a> `00bfb454` | `94 02 08 cb` | sub x20,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfb458"></a> `00bfb458` | `02 00 00 14` | b 0x00bfb460 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb45c"></a> `00bfb45c` | `e0 2f 00 91` | add x0,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb460"></a> `00bfb460` | `a8 df 99 d2` | mov x8,#0xcefd | `FALL_THROUGH`
<a id="insn-00bfb464"></a> `00bfb464` | `09 20 9c 52` | mov w9,#0xe100 | `FALL_THROUGH`
<a id="insn-00bfb468"></a> `00bfb468` | `6b d0 9b 52` | mov w11,#0xde83 | `FALL_THROUGH`
<a id="insn-00bfb46c"></a> `00bfb46c` | `28 8c b0 f2` | movk x8,#0x8461, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb470"></a> `00bfb470` | `a9 be a0 72` | movk w9,#0x5f5, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb474"></a> `00bfb474` | `6b 63 a8 72` | movk w11,#0x431b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb478"></a> `00bfb478` | `28 e2 ce f2` | movk x8,#0x7711, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb47c"></a> `00bfb47c` | `0c e2 84 52` | mov w12,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfb480"></a> `00bfb480` | `15 28 00 91` | add x21,x0,#0xa | `FALL_THROUGH`
<a id="insn-00bfb484"></a> `00bfb484` | `88 79 f5 f2` | movk x8,#0xabcc, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfb488"></a> `00bfb488` | `88 7e c8 9b` | umulh x8,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfb48c"></a> `00bfb48c` | `08 fd 5a d3` | lsr x8,x8,#0x1a | `FALL_THROUGH`
<a id="insn-00bfb490"></a> `00bfb490` | `09 d1 09 9b` | msub x9,x8,x9,x20 | `FALL_THROUGH`
<a id="insn-00bfb494"></a> `00bfb494` | `2a 7d 40 92` | and x10,x9,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bfb498"></a> `00bfb498` | `4a 7d ab 9b` | umull x10,w10,w11 | `FALL_THROUGH`
<a id="insn-00bfb49c"></a> `00bfb49c` | `0b 48 88 52` | mov w11,#0x4240 | `FALL_THROUGH`
<a id="insn-00bfb4a0"></a> `00bfb4a0` | `eb 01 a0 72` | movk w11,#0xf, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb4a4"></a> `00bfb4a4` | `4a fd 72 d3` | lsr x10,x10,#0x32 | `FALL_THROUGH`
<a id="insn-00bfb4a8"></a> `00bfb4a8` | `49 a5 0b 1b` | msub w9,w10,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb4ac"></a> `00bfb4ac` | `2b eb 82 52` | mov w11,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfb4b0"></a> `00bfb4b0` | `eb 36 ba 72` | movk w11,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb4b4"></a> `00bfb4b4` | `2b 7d ab 9b` | umull x11,w9,w11 | `FALL_THROUGH`
<a id="insn-00bfb4b8"></a> `00bfb4b8` | `6b fd 6d d3` | lsr x11,x11,#0x2d | `FALL_THROUGH`
<a id="insn-00bfb4bc"></a> `00bfb4bc` | `69 a5 0c 1b` | msub w9,w11,w12,w9 | `FALL_THROUGH`
<a id="insn-00bfb4c0"></a> `00bfb4c0` | `ac b8 ff d0` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfb4c4"></a> `00bfb4c4` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfb4c8"></a> `00bfb4c8` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb4cc"></a> `00bfb4cc` | `2d 3d 02 53` | ubfx w13,w9,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfb4d0"></a> `00bfb4d0` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfb4d4"></a> `00bfb4d4` | `68 8f 82 52` | mov w8,#0x147b | `FALL_THROUGH`
<a id="insn-00bfb4d8"></a> `00bfb4d8` | `8a 79 6a 78` | ldrh w10,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb4dc"></a> `00bfb4dc` | `a8 7d 08 1b` | mul w8,w13,w8 | `FALL_THROUGH`
<a id="insn-00bfb4e0"></a> `00bfb4e0` | `0a 04 00 79` | strh w10,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfb4e4"></a> `00bfb4e4` | `8a 79 6b 78` | ldrh w10,[x12, x11, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb4e8"></a> `00bfb4e8` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfb4ec"></a> `00bfb4ec` | `08 7d 11 53` | lsr w8,w8,#0x11 | `FALL_THROUGH`
<a id="insn-00bfb4f0"></a> `00bfb4f0` | `0a 08 00 79` | strh w10,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfb4f4"></a> `00bfb4f4` | `09 a5 0b 1b` | msub w9,w8,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb4f8"></a> `00bfb4f8` | `88 59 68 78` | ldrh w8,[x12, w8, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfb4fc"></a> `00bfb4fc` | `08 0c 00 79` | strh w8,[x0, #0x6] | `FALL_THROUGH`
<a id="insn-00bfb500"></a> `00bfb500` | `28 3d 40 92` | and x8,x9,#0xffff | `FALL_THROUGH`
<a id="insn-00bfb504"></a> `00bfb504` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb508"></a> `00bfb508` | `08 10 00 79` | strh w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb50c"></a> `00bfb50c` | `e8 2f 00 91` | add x8,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb510"></a> `00bfb510` | `b4 02 08 cb` | sub x20,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfb514"></a> `00bfb514` | `9f 22 00 b1` | cmn x20,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb518"></a> `00bfb518` | `22 04 00 54` | b.cs 0x00bfb59c | `CONDITIONAL_JUMP`
<a id="insn-00bfb51c"></a> `00bfb51c` | `9f 5a 00 f1` | cmp x20,#0x16 | `FALL_THROUGH`
<a id="insn-00bfb520"></a> `00bfb520` | `88 00 00 54` | b.hi 0x00bfb530 | `CONDITIONAL_JUMP`
<a id="insn-00bfb524"></a> `00bfb524` | `88 7a 1f 53` | lsl w8,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb528"></a> `00bfb528` | `68 16 00 38` | strb w8,[x19], #0x1 | `FALL_THROUGH`
<a id="insn-00bfb52c"></a> `00bfb52c` | `0d 00 00 14` | b 0x00bfb560 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb530"></a> `00bfb530` | `88 f2 7d 92` | and x8,x20,#-0x8 | `FALL_THROUGH`
<a id="insn-00bfb534"></a> `00bfb534` | `89 0a 40 b2` | orr x9,x20,#0x7 | `FALL_THROUGH`
<a id="insn-00bfb538"></a> `00bfb538` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb53c"></a> `00bfb53c` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bfb540"></a> `00bfb540` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bfb544"></a> `00bfb544` | `16 05 00 91` | add x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb548"></a> `00bfb548` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfb54c"></a> `00bfb54c` | `65 85 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb550"></a> `00bfb550` | `c8 02 40 b2` | orr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb554"></a> `00bfb554` | `74 82 00 a9` | stp x20,x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb558"></a> `00bfb558` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfb55c"></a> `00bfb55c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfb560"></a> `00bfb560` | `e8 2f 00 91` | add x8,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb564"></a> `00bfb564` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00bfb568"></a> `00bfb568` | `c0 00 00 54` | b.eq 0x00bfb580 | `CONDITIONAL_JUMP`
<a id="insn-00bfb56c"></a> `00bfb56c` | `e1 2f 00 91` | add x1,sp,#0xb | `FALL_THROUGH`
<a id="insn-00bfb570"></a> `00bfb570` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb574"></a> `00bfb574` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bfb578"></a> `00bfb578` | `b6 85 01 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb57c"></a> `00bfb57c` | `73 02 14 8b` | add x19,x19,x20 | `FALL_THROUGH`
<a id="insn-00bfb580"></a> `00bfb580` | `7f 02 00 39` | strb wzr,[x19] | `FALL_THROUGH`
<a id="insn-00bfb584"></a> `00bfb584` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfb588"></a> `00bfb588` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfb58c"></a> `00bfb58c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfb590"></a> `00bfb590` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfb594"></a> `00bfb594` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfb598"></a> `00bfb598` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfb59c"></a> `00bfb59c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb5a0"></a> `00bfb5a0` | `d9 09 e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfb3dc`](#insn-00bfb3dc) 範囲 `[['00bfb3dc', '00bfb403']]`
  - `CONDITIONAL_JUMP` [`00bfb400`](#insn-00bfb400) → [`00bfb418`](#insn-00bfb418)
  - `FALL_THROUGH` [`00bfb400`](#insn-00bfb400) → [`00bfb404`](#insn-00bfb404)
- ブロック [`00bfb404`](#insn-00bfb404) 範囲 `[['00bfb404', '00bfb417']]`
  - `UNCONDITIONAL_JUMP` [`00bfb414`](#insn-00bfb414) → [`00bfb50c`](#insn-00bfb50c)
- ブロック [`00bfb418`](#insn-00bfb418) 範囲 `[['00bfb418', '00bfb42b']]`
  - `CONDITIONAL_JUMP` [`00bfb428`](#insn-00bfb428) → [`00bfb45c`](#insn-00bfb45c)
  - `FALL_THROUGH` [`00bfb428`](#insn-00bfb428) → [`00bfb42c`](#insn-00bfb42c)
- ブロック [`00bfb42c`](#insn-00bfb42c) 範囲 `[['00bfb42c', '00bfb45b']]`
  - `UNCONDITIONAL_JUMP` [`00bfb458`](#insn-00bfb458) → [`00bfb460`](#insn-00bfb460)
- ブロック [`00bfb45c`](#insn-00bfb45c) 範囲 `[['00bfb45c', '00bfb45f']]`
  - `FALL_THROUGH` [`00bfb45c`](#insn-00bfb45c) → [`00bfb460`](#insn-00bfb460)
- ブロック [`00bfb460`](#insn-00bfb460) 範囲 `[['00bfb460', '00bfb50b']]`
  - `FALL_THROUGH` [`00bfb508`](#insn-00bfb508) → [`00bfb50c`](#insn-00bfb50c)
- ブロック [`00bfb50c`](#insn-00bfb50c) 範囲 `[['00bfb50c', '00bfb51b']]`
  - `CONDITIONAL_JUMP` [`00bfb518`](#insn-00bfb518) → [`00bfb59c`](#insn-00bfb59c)
  - `FALL_THROUGH` [`00bfb518`](#insn-00bfb518) → [`00bfb51c`](#insn-00bfb51c)
- ブロック [`00bfb51c`](#insn-00bfb51c) 範囲 `[['00bfb51c', '00bfb523']]`
  - `CONDITIONAL_JUMP` [`00bfb520`](#insn-00bfb520) → [`00bfb530`](#insn-00bfb530)
  - `FALL_THROUGH` [`00bfb520`](#insn-00bfb520) → [`00bfb524`](#insn-00bfb524)
- ブロック [`00bfb524`](#insn-00bfb524) 範囲 `[['00bfb524', '00bfb52f']]`
  - `UNCONDITIONAL_JUMP` [`00bfb52c`](#insn-00bfb52c) → [`00bfb560`](#insn-00bfb560)
- ブロック [`00bfb530`](#insn-00bfb530) 範囲 `[['00bfb530', '00bfb55f']]`
  - `FALL_THROUGH` [`00bfb55c`](#insn-00bfb55c) → [`00bfb560`](#insn-00bfb560)
- ブロック [`00bfb560`](#insn-00bfb560) 範囲 `[['00bfb560', '00bfb56b']]`
  - `CONDITIONAL_JUMP` [`00bfb568`](#insn-00bfb568) → [`00bfb580`](#insn-00bfb580)
  - `FALL_THROUGH` [`00bfb568`](#insn-00bfb568) → [`00bfb56c`](#insn-00bfb56c)
- ブロック [`00bfb56c`](#insn-00bfb56c) 範囲 `[['00bfb56c', '00bfb57f']]`
  - `FALL_THROUGH` [`00bfb57c`](#insn-00bfb57c) → [`00bfb580`](#insn-00bfb580)
- ブロック [`00bfb580`](#insn-00bfb580) 範囲 `[['00bfb580', '00bfb59b']]`
- ブロック [`00bfb59c`](#insn-00bfb59c) 範囲 `[['00bfb59c', '00bfb5a3']]`

## 命令位置別の参照

- [`00bfb3e4`](#insn-00bfb3e4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb3e8`](#insn-00bfb3e8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb3ec`](#insn-00bfb3ec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb400`](#insn-00bfb400) → [`00bfb418`](#insn-00bfb418) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb40c`](#insn-00bfb40c) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfb414`](#insn-00bfb414) → [`00bfb50c`](#insn-00bfb50c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb428`](#insn-00bfb428) → [`00bfb45c`](#insn-00bfb45c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb44c`](#insn-00bfb44c) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfb458`](#insn-00bfb458) → [`00bfb460`](#insn-00bfb460) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb4c8`](#insn-00bfb4c8) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb4d8`](#insn-00bfb4d8) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb4e4`](#insn-00bfb4e4) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb4f8`](#insn-00bfb4f8) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb504`](#insn-00bfb504) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb518`](#insn-00bfb518) → [`00bfb59c`](#insn-00bfb59c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb520`](#insn-00bfb520) → [`00bfb530`](#insn-00bfb530) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb52c`](#insn-00bfb52c) → [`00bfb560`](#insn-00bfb560) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb54c`](#insn-00bfb54c) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfb568`](#insn-00bfb568) → [`00bfb580`](#insn-00bfb580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb578`](#insn-00bfb578) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bfb584`](#insn-00bfb584) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb588`](#insn-00bfb588) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb58c`](#insn-00bfb58c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb5a0`](#insn-00bfb5a0) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfb3e4`](#insn-00bfb3e4)

~~~json
{
  "source": "00bfb3e4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb3e8`](#insn-00bfb3e8)

~~~json
{
  "source": "00bfb3e8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb3ec`](#insn-00bfb3ec)

~~~json
{
  "source": "00bfb3ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb400`](#insn-00bfb400)

~~~json
{
  "source": "00bfb400",
  "target": "00bfb418",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb40c`](#insn-00bfb40c)

~~~json
{
  "source": "00bfb40c",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb414`](#insn-00bfb414)

~~~json
{
  "source": "00bfb414",
  "target": "00bfb50c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb428`](#insn-00bfb428)

~~~json
{
  "source": "00bfb428",
  "target": "00bfb45c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb44c`](#insn-00bfb44c)

~~~json
{
  "source": "00bfb44c",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb458`](#insn-00bfb458)

~~~json
{
  "source": "00bfb458",
  "target": "00bfb460",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb4c8`](#insn-00bfb4c8)

~~~json
{
  "source": "00bfb4c8",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb4d8`](#insn-00bfb4d8)

~~~json
{
  "source": "00bfb4d8",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb4e4`](#insn-00bfb4e4)

~~~json
{
  "source": "00bfb4e4",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb4f8`](#insn-00bfb4f8)

~~~json
{
  "source": "00bfb4f8",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb504`](#insn-00bfb504)

~~~json
{
  "source": "00bfb504",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb518`](#insn-00bfb518)

~~~json
{
  "source": "00bfb518",
  "target": "00bfb59c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb520`](#insn-00bfb520)

~~~json
{
  "source": "00bfb520",
  "target": "00bfb530",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb52c`](#insn-00bfb52c)

~~~json
{
  "source": "00bfb52c",
  "target": "00bfb560",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb54c`](#insn-00bfb54c)

~~~json
{
  "source": "00bfb54c",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb568`](#insn-00bfb568)

~~~json
{
  "source": "00bfb568",
  "target": "00bfb580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb578`](#insn-00bfb578)

~~~json
{
  "source": "00bfb578",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb584`](#insn-00bfb584)

~~~json
{
  "source": "00bfb584",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb588`](#insn-00bfb588)

~~~json
{
  "source": "00bfb588",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb58c`](#insn-00bfb58c)

~~~json
{
  "source": "00bfb58c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb5a0`](#insn-00bfb5a0)

~~~json
{
  "source": "00bfb5a0",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

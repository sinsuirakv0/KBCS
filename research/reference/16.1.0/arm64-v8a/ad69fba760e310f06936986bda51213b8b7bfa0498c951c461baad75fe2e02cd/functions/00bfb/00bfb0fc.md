# 00bfb0fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf77c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf77c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-67c64ce97a02995aabc6351d3335af84)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfb0fc",
  "name": "_ZNSt6__ndk19to_stringEx",
  "size": 540,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3925c473ba4d89ec5fe05d7f8a6f09fd5b489d2200dd1a394f6a305cd6eff16c",
  "source_text_sha256": "3925c473ba4d89ec5fe05d7f8a6f09fd5b489d2200dd1a394f6a305cd6eff16c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfb0fc",
        "00bfb317"
      ]
    ],
    "bytes_sha256": "3e80f691af62fa81958a297ebb39d0fbf86f41ed28cf6b6b4774ae73006763bc",
    "instruction_count": 135,
    "instruction_bytes": 540,
    "body_bytes": 540,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f790](../00c5f/00c5f790.md)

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

## 疑似コード / UTF-8 2230 bytes

~~~c

void _ZNSt6__ndk19to_stringEx(ulong *param_1,ulong param_2)

{
  ulong uVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  undefined2 *puVar5;
  undefined2 *puVar6;
  undefined1 *__dest;
  ulong __n;
  undefined1 local_44 [20];
  
  puVar5 = (undefined2 *)local_44;
  puVar6 = (undefined2 *)&stack0xffffffffffffffd0;
  if ((long)param_2 < 0) {
    puVar5 = (undefined2 *)((ulong)puVar5 | 1);
    param_2 = -param_2;
    local_44[0] = 0x2d;
  }
  if ((0x13 < (long)puVar6 - (long)puVar5) ||
     (uVar2 = (uint)((0x40 - (int)LZCOUNT(param_2 | 1)) * 0x4d1) >> 0xc,
     (long)(ulong)((uVar2 - (param_2 < *(ulong *)(&DAT_00311ec0 + (ulong)uVar2 * 8))) + 1) <=
     (long)puVar6 - (long)puVar5)) {
    if (param_2 >> 0x20 == 0) {
      puVar6 = (undefined2 *)FUN_00bfcea8(puVar5,param_2 & 0xffffffff);
    }
    else {
      if (9999999999 < param_2) {
        puVar5 = (undefined2 *)FUN_00bfcea8(puVar5,param_2 / 10000000000);
        param_2 = param_2 % 10000000000;
      }
      puVar6 = puVar5 + 5;
      uVar2 = (int)param_2 + (int)(param_2 / 100000000) * -100000000;
      uVar3 = uVar2 % 1000000;
      uVar4 = uVar3 % 10000;
      *puVar5 = *(undefined2 *)(&DAT_00311df8 + (param_2 / 100000000) * 2);
      puVar5[1] = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar2 / 1000000) * 2);
      puVar5[2] = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar3 / 10000) * 2);
      puVar5[3] = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar4 / 100) * 2);
      puVar5[4] = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar4 % 100) * 2);
    }
  }
  __n = (long)puVar6 - (long)local_44;
  if (__n < 0xfffffffffffffff8) {
    if (__n < 0x17) {
      __dest = (undefined1 *)((long)param_1 + 1);
      *(char *)param_1 = (char)((int)__n << 1);
    }
    else {
      uVar1 = (__n & 0xfffffffffffffff8) + 8;
      if ((__n | 7) != 0x17) {
        uVar1 = __n | 7;
      }
      __dest = (undefined1 *)_Znwm(uVar1 + 1);
      param_1[1] = __n;
      param_1[2] = (ulong)__dest;
      *param_1 = uVar1 + 1 | 1;
    }
    if ((undefined2 *)local_44 != puVar6) {
      memcpy(__dest,local_44,__n);
      __dest = __dest + __n;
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
<a id="insn-00bfb0fc"></a> `00bfb0fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfb100"></a> `00bfb100` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfb104"></a> `00bfb104` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfb108"></a> `00bfb108` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfb10c"></a> `00bfb10c` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfb110"></a> `00bfb110` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfb114"></a> `00bfb114` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfb118"></a> `00bfb118` | `e0 33 00 91` | add x0,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb11c"></a> `00bfb11c` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfb120"></a> `00bfb120` | `14 50 00 91` | add x20,x0,#0x14 | `FALL_THROUGH`
<a id="insn-00bfb124"></a> `00bfb124` | `b5 00 f8 b6` | tbz x21,#0x3f,0x00bfb138 | `CONDITIONAL_JUMP`
<a id="insn-00bfb128"></a> `00bfb128` | `a8 05 80 52` | mov w8,#0x2d | `FALL_THROUGH`
<a id="insn-00bfb12c"></a> `00bfb12c` | `00 00 40 b2` | orr x0,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb130"></a> `00bfb130` | `f5 03 15 cb` | neg x21,x21 | `FALL_THROUGH`
<a id="insn-00bfb134"></a> `00bfb134` | `e8 33 00 39` | strb w8,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-00bfb138"></a> `00bfb138` | `88 02 00 cb` | sub x8,x20,x0 | `FALL_THROUGH`
<a id="insn-00bfb13c"></a> `00bfb13c` | `1f 4d 00 f1` | cmp x8,#0x13 | `FALL_THROUGH`
<a id="insn-00bfb140"></a> `00bfb140` | `2c 02 00 54` | b.gt 0x00bfb184 | `CONDITIONAL_JUMP`
<a id="insn-00bfb144"></a> `00bfb144` | `a9 02 40 b2` | orr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb148"></a> `00bfb148` | `0a 08 80 52` | mov w10,#0x40 | `FALL_THROUGH`
<a id="insn-00bfb14c"></a> `00bfb14c` | `29 11 c0 da` | clz x9,x9 | `FALL_THROUGH`
<a id="insn-00bfb150"></a> `00bfb150` | `49 01 09 4b` | sub w9,w10,w9 | `FALL_THROUGH`
<a id="insn-00bfb154"></a> `00bfb154` | `2a 9a 80 52` | mov w10,#0x4d1 | `FALL_THROUGH`
<a id="insn-00bfb158"></a> `00bfb158` | `29 7d 0a 1b` | mul w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfb15c"></a> `00bfb15c` | `aa b8 ff d0` | adrp x10,0x311000 | `FALL_THROUGH`
<a id="insn-00bfb160"></a> `00bfb160` | `4a 01 3b 91` | add x10,x10,#0xec0 | `FALL_THROUGH`
<a id="insn-00bfb164"></a> `00bfb164` | `29 7d 0c 53` | lsr w9,w9,#0xc | `FALL_THROUGH`
<a id="insn-00bfb168"></a> `00bfb168` | `4a 59 69 f8` | ldr x10,[x10, w9, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bfb16c"></a> `00bfb16c` | `5f 01 15 eb` | cmp x10,x21 | `FALL_THROUGH`
<a id="insn-00bfb170"></a> `00bfb170` | `ea 97 9f 1a` | cset w10,hi | `FALL_THROUGH`
<a id="insn-00bfb174"></a> `00bfb174` | `29 01 0a 4b` | sub w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfb178"></a> `00bfb178` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb17c"></a> `00bfb17c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfb180"></a> `00bfb180` | `0b 08 00 54` | b.lt 0x00bfb280 | `CONDITIONAL_JUMP`
<a id="insn-00bfb184"></a> `00bfb184` | `a8 fe 60 d3` | lsr x8,x21,#0x20 | `FALL_THROUGH`
<a id="insn-00bfb188"></a> `00bfb188` | `a8 00 00 b5` | cbnz x8,0x00bfb19c | `CONDITIONAL_JUMP`
<a id="insn-00bfb18c"></a> `00bfb18c` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00bfb190"></a> `00bfb190` | `46 07 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb194"></a> `00bfb194` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfb198"></a> `00bfb198` | `3a 00 00 14` | b 0x00bfb280 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb19c"></a> `00bfb19c` | `f6 7f 9c d2` | mov x22,#0xe3ff | `FALL_THROUGH`
<a id="insn-00bfb1a0"></a> `00bfb1a0` | `76 81 aa f2` | movk x22,#0x540b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb1a4"></a> `00bfb1a4` | `56 00 c0 f2` | movk x22,#0x2, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb1a8"></a> `00bfb1a8` | `bf 02 16 eb` | cmp x21,x22 | `FALL_THROUGH`
<a id="insn-00bfb1ac"></a> `00bfb1ac` | `69 01 00 54` | b.ls 0x00bfb1d8 | `CONDITIONAL_JUMP`
<a id="insn-00bfb1b0"></a> `00bfb1b0` | `e8 b7 9a d2` | mov x8,#0xd5bf | `FALL_THROUGH`
<a id="insn-00bfb1b4"></a> `00bfb1b4` | `a8 bd b7 f2` | movk x8,#0xbded, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb1b8"></a> `00bfb1b8` | `c8 d9 df f2` | movk x8,#0xfece, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb1bc"></a> `00bfb1bc` | `c8 7c fb f2` | movk x8,#0xdbe6, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfb1c0"></a> `00bfb1c0` | `a8 7e c8 9b` | umulh x8,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfb1c4"></a> `00bfb1c4` | `14 fd 61 d3` | lsr x20,x8,#0x21 | `FALL_THROUGH`
<a id="insn-00bfb1c8"></a> `00bfb1c8` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00bfb1cc"></a> `00bfb1cc` | `37 07 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb1d0"></a> `00bfb1d0` | `88 52 16 9b` | madd x8,x20,x22,x20 | `FALL_THROUGH`
<a id="insn-00bfb1d4"></a> `00bfb1d4` | `b5 02 08 cb` | sub x21,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfb1d8"></a> `00bfb1d8` | `a8 df 99 d2` | mov x8,#0xcefd | `FALL_THROUGH`
<a id="insn-00bfb1dc"></a> `00bfb1dc` | `09 20 9c 52` | mov w9,#0xe100 | `FALL_THROUGH`
<a id="insn-00bfb1e0"></a> `00bfb1e0` | `6a d0 9b 52` | mov w10,#0xde83 | `FALL_THROUGH`
<a id="insn-00bfb1e4"></a> `00bfb1e4` | `28 8c b0 f2` | movk x8,#0x8461, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb1e8"></a> `00bfb1e8` | `a9 be a0 72` | movk w9,#0x5f5, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb1ec"></a> `00bfb1ec` | `6a 63 a8 72` | movk w10,#0x431b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb1f0"></a> `00bfb1f0` | `28 e2 ce f2` | movk x8,#0x7711, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfb1f4"></a> `00bfb1f4` | `0b 48 88 52` | mov w11,#0x4240 | `FALL_THROUGH`
<a id="insn-00bfb1f8"></a> `00bfb1f8` | `0c e2 84 52` | mov w12,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfb1fc"></a> `00bfb1fc` | `88 79 f5 f2` | movk x8,#0xabcc, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfb200"></a> `00bfb200` | `eb 01 a0 72` | movk w11,#0xf, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb204"></a> `00bfb204` | `14 28 00 91` | add x20,x0,#0xa | `FALL_THROUGH`
<a id="insn-00bfb208"></a> `00bfb208` | `a8 7e c8 9b` | umulh x8,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfb20c"></a> `00bfb20c` | `08 fd 5a d3` | lsr x8,x8,#0x1a | `FALL_THROUGH`
<a id="insn-00bfb210"></a> `00bfb210` | `09 d5 09 1b` | msub w9,w8,w9,w21 | `FALL_THROUGH`
<a id="insn-00bfb214"></a> `00bfb214` | `2a 7d aa 9b` | umull x10,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfb218"></a> `00bfb218` | `4a fd 72 d3` | lsr x10,x10,#0x32 | `FALL_THROUGH`
<a id="insn-00bfb21c"></a> `00bfb21c` | `49 a5 0b 1b` | msub w9,w10,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb220"></a> `00bfb220` | `2b eb 82 52` | mov w11,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfb224"></a> `00bfb224` | `eb 36 ba 72` | movk w11,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb228"></a> `00bfb228` | `2b 7d ab 9b` | umull x11,w9,w11 | `FALL_THROUGH`
<a id="insn-00bfb22c"></a> `00bfb22c` | `6b fd 6d d3` | lsr x11,x11,#0x2d | `FALL_THROUGH`
<a id="insn-00bfb230"></a> `00bfb230` | `69 a5 0c 1b` | msub w9,w11,w12,w9 | `FALL_THROUGH`
<a id="insn-00bfb234"></a> `00bfb234` | `ac b8 ff d0` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfb238"></a> `00bfb238` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfb23c"></a> `00bfb23c` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb240"></a> `00bfb240` | `2d 3d 02 53` | ubfx w13,w9,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfb244"></a> `00bfb244` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfb248"></a> `00bfb248` | `68 8f 82 52` | mov w8,#0x147b | `FALL_THROUGH`
<a id="insn-00bfb24c"></a> `00bfb24c` | `8a 79 6a 78` | ldrh w10,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb250"></a> `00bfb250` | `a8 7d 08 1b` | mul w8,w13,w8 | `FALL_THROUGH`
<a id="insn-00bfb254"></a> `00bfb254` | `0a 04 00 79` | strh w10,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfb258"></a> `00bfb258` | `8a 79 6b 78` | ldrh w10,[x12, x11, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb25c"></a> `00bfb25c` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfb260"></a> `00bfb260` | `08 7d 11 53` | lsr w8,w8,#0x11 | `FALL_THROUGH`
<a id="insn-00bfb264"></a> `00bfb264` | `0a 08 00 79` | strh w10,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfb268"></a> `00bfb268` | `09 a5 0b 1b` | msub w9,w8,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb26c"></a> `00bfb26c` | `88 59 68 78` | ldrh w8,[x12, w8, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfb270"></a> `00bfb270` | `08 0c 00 79` | strh w8,[x0, #0x6] | `FALL_THROUGH`
<a id="insn-00bfb274"></a> `00bfb274` | `28 3d 40 92` | and x8,x9,#0xffff | `FALL_THROUGH`
<a id="insn-00bfb278"></a> `00bfb278` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb27c"></a> `00bfb27c` | `08 10 00 79` | strh w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb280"></a> `00bfb280` | `e8 33 00 91` | add x8,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb284"></a> `00bfb284` | `95 02 08 cb` | sub x21,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfb288"></a> `00bfb288` | `bf 22 00 b1` | cmn x21,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb28c"></a> `00bfb28c` | `22 04 00 54` | b.cs 0x00bfb310 | `CONDITIONAL_JUMP`
<a id="insn-00bfb290"></a> `00bfb290` | `bf 5a 00 f1` | cmp x21,#0x16 | `FALL_THROUGH`
<a id="insn-00bfb294"></a> `00bfb294` | `88 00 00 54` | b.hi 0x00bfb2a4 | `CONDITIONAL_JUMP`
<a id="insn-00bfb298"></a> `00bfb298` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb29c"></a> `00bfb29c` | `68 16 00 38` | strb w8,[x19], #0x1 | `FALL_THROUGH`
<a id="insn-00bfb2a0"></a> `00bfb2a0` | `0d 00 00 14` | b 0x00bfb2d4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb2a4"></a> `00bfb2a4` | `a8 f2 7d 92` | and x8,x21,#-0x8 | `FALL_THROUGH`
<a id="insn-00bfb2a8"></a> `00bfb2a8` | `a9 0a 40 b2` | orr x9,x21,#0x7 | `FALL_THROUGH`
<a id="insn-00bfb2ac"></a> `00bfb2ac` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb2b0"></a> `00bfb2b0` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bfb2b4"></a> `00bfb2b4` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bfb2b8"></a> `00bfb2b8` | `16 05 00 91` | add x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb2bc"></a> `00bfb2bc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfb2c0"></a> `00bfb2c0` | `08 86 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb2c4"></a> `00bfb2c4` | `c8 02 40 b2` | orr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb2c8"></a> `00bfb2c8` | `75 82 00 a9` | stp x21,x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb2cc"></a> `00bfb2cc` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfb2d0"></a> `00bfb2d0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfb2d4"></a> `00bfb2d4` | `e8 33 00 91` | add x8,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb2d8"></a> `00bfb2d8` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00bfb2dc"></a> `00bfb2dc` | `c0 00 00 54` | b.eq 0x00bfb2f4 | `CONDITIONAL_JUMP`
<a id="insn-00bfb2e0"></a> `00bfb2e0` | `e1 33 00 91` | add x1,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb2e4"></a> `00bfb2e4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb2e8"></a> `00bfb2e8` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bfb2ec"></a> `00bfb2ec` | `59 86 01 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb2f0"></a> `00bfb2f0` | `73 02 15 8b` | add x19,x19,x21 | `FALL_THROUGH`
<a id="insn-00bfb2f4"></a> `00bfb2f4` | `7f 02 00 39` | strb wzr,[x19] | `FALL_THROUGH`
<a id="insn-00bfb2f8"></a> `00bfb2f8` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfb2fc"></a> `00bfb2fc` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfb300"></a> `00bfb300` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfb304"></a> `00bfb304` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfb308"></a> `00bfb308` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfb30c"></a> `00bfb30c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfb310"></a> `00bfb310` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb314"></a> `00bfb314` | `7c 0a e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfb0fc`](#insn-00bfb0fc) 範囲 `[['00bfb0fc', '00bfb127']]`
  - `CONDITIONAL_JUMP` [`00bfb124`](#insn-00bfb124) → [`00bfb138`](#insn-00bfb138)
  - `FALL_THROUGH` [`00bfb124`](#insn-00bfb124) → [`00bfb128`](#insn-00bfb128)
- ブロック [`00bfb128`](#insn-00bfb128) 範囲 `[['00bfb128', '00bfb137']]`
  - `FALL_THROUGH` [`00bfb134`](#insn-00bfb134) → [`00bfb138`](#insn-00bfb138)
- ブロック [`00bfb138`](#insn-00bfb138) 範囲 `[['00bfb138', '00bfb143']]`
  - `CONDITIONAL_JUMP` [`00bfb140`](#insn-00bfb140) → [`00bfb184`](#insn-00bfb184)
  - `FALL_THROUGH` [`00bfb140`](#insn-00bfb140) → [`00bfb144`](#insn-00bfb144)
- ブロック [`00bfb144`](#insn-00bfb144) 範囲 `[['00bfb144', '00bfb183']]`
  - `CONDITIONAL_JUMP` [`00bfb180`](#insn-00bfb180) → [`00bfb280`](#insn-00bfb280)
  - `FALL_THROUGH` [`00bfb180`](#insn-00bfb180) → [`00bfb184`](#insn-00bfb184)
- ブロック [`00bfb184`](#insn-00bfb184) 範囲 `[['00bfb184', '00bfb18b']]`
  - `CONDITIONAL_JUMP` [`00bfb188`](#insn-00bfb188) → [`00bfb19c`](#insn-00bfb19c)
  - `FALL_THROUGH` [`00bfb188`](#insn-00bfb188) → [`00bfb18c`](#insn-00bfb18c)
- ブロック [`00bfb18c`](#insn-00bfb18c) 範囲 `[['00bfb18c', '00bfb19b']]`
  - `UNCONDITIONAL_JUMP` [`00bfb198`](#insn-00bfb198) → [`00bfb280`](#insn-00bfb280)
- ブロック [`00bfb19c`](#insn-00bfb19c) 範囲 `[['00bfb19c', '00bfb1af']]`
  - `CONDITIONAL_JUMP` [`00bfb1ac`](#insn-00bfb1ac) → [`00bfb1d8`](#insn-00bfb1d8)
  - `FALL_THROUGH` [`00bfb1ac`](#insn-00bfb1ac) → [`00bfb1b0`](#insn-00bfb1b0)
- ブロック [`00bfb1b0`](#insn-00bfb1b0) 範囲 `[['00bfb1b0', '00bfb1d7']]`
  - `FALL_THROUGH` [`00bfb1d4`](#insn-00bfb1d4) → [`00bfb1d8`](#insn-00bfb1d8)
- ブロック [`00bfb1d8`](#insn-00bfb1d8) 範囲 `[['00bfb1d8', '00bfb27f']]`
  - `FALL_THROUGH` [`00bfb27c`](#insn-00bfb27c) → [`00bfb280`](#insn-00bfb280)
- ブロック [`00bfb280`](#insn-00bfb280) 範囲 `[['00bfb280', '00bfb28f']]`
  - `CONDITIONAL_JUMP` [`00bfb28c`](#insn-00bfb28c) → [`00bfb310`](#insn-00bfb310)
  - `FALL_THROUGH` [`00bfb28c`](#insn-00bfb28c) → [`00bfb290`](#insn-00bfb290)
- ブロック [`00bfb290`](#insn-00bfb290) 範囲 `[['00bfb290', '00bfb297']]`
  - `CONDITIONAL_JUMP` [`00bfb294`](#insn-00bfb294) → [`00bfb2a4`](#insn-00bfb2a4)
  - `FALL_THROUGH` [`00bfb294`](#insn-00bfb294) → [`00bfb298`](#insn-00bfb298)
- ブロック [`00bfb298`](#insn-00bfb298) 範囲 `[['00bfb298', '00bfb2a3']]`
  - `UNCONDITIONAL_JUMP` [`00bfb2a0`](#insn-00bfb2a0) → [`00bfb2d4`](#insn-00bfb2d4)
- ブロック [`00bfb2a4`](#insn-00bfb2a4) 範囲 `[['00bfb2a4', '00bfb2d3']]`
  - `FALL_THROUGH` [`00bfb2d0`](#insn-00bfb2d0) → [`00bfb2d4`](#insn-00bfb2d4)
- ブロック [`00bfb2d4`](#insn-00bfb2d4) 範囲 `[['00bfb2d4', '00bfb2df']]`
  - `CONDITIONAL_JUMP` [`00bfb2dc`](#insn-00bfb2dc) → [`00bfb2f4`](#insn-00bfb2f4)
  - `FALL_THROUGH` [`00bfb2dc`](#insn-00bfb2dc) → [`00bfb2e0`](#insn-00bfb2e0)
- ブロック [`00bfb2e0`](#insn-00bfb2e0) 範囲 `[['00bfb2e0', '00bfb2f3']]`
  - `FALL_THROUGH` [`00bfb2f0`](#insn-00bfb2f0) → [`00bfb2f4`](#insn-00bfb2f4)
- ブロック [`00bfb2f4`](#insn-00bfb2f4) 範囲 `[['00bfb2f4', '00bfb30f']]`
- ブロック [`00bfb310`](#insn-00bfb310) 範囲 `[['00bfb310', '00bfb317']]`

## 命令位置別の参照

- [`00bfb104`](#insn-00bfb104) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb108`](#insn-00bfb108) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb10c`](#insn-00bfb10c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb124`](#insn-00bfb124) → [`00bfb138`](#insn-00bfb138) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb134`](#insn-00bfb134) → `Stack[-0x44]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb140`](#insn-00bfb140) → [`00bfb184`](#insn-00bfb184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb168`](#insn-00bfb168) → `00311ec0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb180`](#insn-00bfb180) → [`00bfb280`](#insn-00bfb280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb188`](#insn-00bfb188) → [`00bfb19c`](#insn-00bfb19c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb190`](#insn-00bfb190) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfb198`](#insn-00bfb198) → [`00bfb280`](#insn-00bfb280) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb1ac`](#insn-00bfb1ac) → [`00bfb1d8`](#insn-00bfb1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb1cc`](#insn-00bfb1cc) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfb23c`](#insn-00bfb23c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb24c`](#insn-00bfb24c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb258`](#insn-00bfb258) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb26c`](#insn-00bfb26c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb278`](#insn-00bfb278) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb28c`](#insn-00bfb28c) → [`00bfb310`](#insn-00bfb310) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb294`](#insn-00bfb294) → [`00bfb2a4`](#insn-00bfb2a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2a0`](#insn-00bfb2a0) → [`00bfb2d4`](#insn-00bfb2d4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2c0`](#insn-00bfb2c0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2dc`](#insn-00bfb2dc) → [`00bfb2f4`](#insn-00bfb2f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2ec`](#insn-00bfb2ec) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2f8`](#insn-00bfb2f8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb2fc`](#insn-00bfb2fc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb300`](#insn-00bfb300) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb314`](#insn-00bfb314) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfb104`](#insn-00bfb104)

~~~json
{
  "source": "00bfb104",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb108`](#insn-00bfb108)

~~~json
{
  "source": "00bfb108",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb10c`](#insn-00bfb10c)

~~~json
{
  "source": "00bfb10c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb124`](#insn-00bfb124)

~~~json
{
  "source": "00bfb124",
  "target": "00bfb138",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb134`](#insn-00bfb134)

~~~json
{
  "source": "00bfb134",
  "target": "Stack[-0x44]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb140`](#insn-00bfb140)

~~~json
{
  "source": "00bfb140",
  "target": "00bfb184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb168`](#insn-00bfb168)

~~~json
{
  "source": "00bfb168",
  "target": "00311ec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb180`](#insn-00bfb180)

~~~json
{
  "source": "00bfb180",
  "target": "00bfb280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb188`](#insn-00bfb188)

~~~json
{
  "source": "00bfb188",
  "target": "00bfb19c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb190`](#insn-00bfb190)

~~~json
{
  "source": "00bfb190",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb198`](#insn-00bfb198)

~~~json
{
  "source": "00bfb198",
  "target": "00bfb280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb1ac`](#insn-00bfb1ac)

~~~json
{
  "source": "00bfb1ac",
  "target": "00bfb1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb1cc`](#insn-00bfb1cc)

~~~json
{
  "source": "00bfb1cc",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb23c`](#insn-00bfb23c)

~~~json
{
  "source": "00bfb23c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb24c`](#insn-00bfb24c)

~~~json
{
  "source": "00bfb24c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb258`](#insn-00bfb258)

~~~json
{
  "source": "00bfb258",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb26c`](#insn-00bfb26c)

~~~json
{
  "source": "00bfb26c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb278`](#insn-00bfb278)

~~~json
{
  "source": "00bfb278",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb28c`](#insn-00bfb28c)

~~~json
{
  "source": "00bfb28c",
  "target": "00bfb310",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb294`](#insn-00bfb294)

~~~json
{
  "source": "00bfb294",
  "target": "00bfb2a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb2a0`](#insn-00bfb2a0)

~~~json
{
  "source": "00bfb2a0",
  "target": "00bfb2d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb2c0`](#insn-00bfb2c0)

~~~json
{
  "source": "00bfb2c0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb2dc`](#insn-00bfb2dc)

~~~json
{
  "source": "00bfb2dc",
  "target": "00bfb2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb2ec`](#insn-00bfb2ec)

~~~json
{
  "source": "00bfb2ec",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb2f8`](#insn-00bfb2f8)

~~~json
{
  "source": "00bfb2f8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb2fc`](#insn-00bfb2fc)

~~~json
{
  "source": "00bfb2fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb300`](#insn-00bfb300)

~~~json
{
  "source": "00bfb300",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb314`](#insn-00bfb314)

~~~json
{
  "source": "00bfb314",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

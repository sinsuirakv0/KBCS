# 00bfaee0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf75a4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf75a4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-cd60c163fc80f95ec00138ca1945c308)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaee0",
  "name": "_ZNSt6__ndk19to_stringEl",
  "size": 540,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e93622fc7921a629e121b1ce1e11aa04a90dfedb72d1dc1c846896ce5efcccf1",
  "source_text_sha256": "e93622fc7921a629e121b1ce1e11aa04a90dfedb72d1dc1c846896ce5efcccf1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaee0",
        "00bfb0fb"
      ]
    ],
    "bytes_sha256": "9a296ef65bb2152131f14d638bd95150db920d7fbdf9381641b213ea341dd100",
    "instruction_count": 135,
    "instruction_bytes": 540,
    "body_bytes": 540,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ce20](../00c5c/00c5ce20.md)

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

void _ZNSt6__ndk19to_stringEl(ulong *param_1,ulong param_2)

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
<a id="insn-00bfaee0"></a> `00bfaee0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaee4"></a> `00bfaee4` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfaee8"></a> `00bfaee8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfaeec"></a> `00bfaeec` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfaef0"></a> `00bfaef0` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfaef4"></a> `00bfaef4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfaef8"></a> `00bfaef8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfaefc"></a> `00bfaefc` | `e0 33 00 91` | add x0,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfaf00"></a> `00bfaf00` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfaf04"></a> `00bfaf04` | `14 50 00 91` | add x20,x0,#0x14 | `FALL_THROUGH`
<a id="insn-00bfaf08"></a> `00bfaf08` | `b5 00 f8 b6` | tbz x21,#0x3f,0x00bfaf1c | `CONDITIONAL_JUMP`
<a id="insn-00bfaf0c"></a> `00bfaf0c` | `a8 05 80 52` | mov w8,#0x2d | `FALL_THROUGH`
<a id="insn-00bfaf10"></a> `00bfaf10` | `00 00 40 b2` | orr x0,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaf14"></a> `00bfaf14` | `f5 03 15 cb` | neg x21,x21 | `FALL_THROUGH`
<a id="insn-00bfaf18"></a> `00bfaf18` | `e8 33 00 39` | strb w8,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-00bfaf1c"></a> `00bfaf1c` | `88 02 00 cb` | sub x8,x20,x0 | `FALL_THROUGH`
<a id="insn-00bfaf20"></a> `00bfaf20` | `1f 4d 00 f1` | cmp x8,#0x13 | `FALL_THROUGH`
<a id="insn-00bfaf24"></a> `00bfaf24` | `2c 02 00 54` | b.gt 0x00bfaf68 | `CONDITIONAL_JUMP`
<a id="insn-00bfaf28"></a> `00bfaf28` | `a9 02 40 b2` | orr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaf2c"></a> `00bfaf2c` | `0a 08 80 52` | mov w10,#0x40 | `FALL_THROUGH`
<a id="insn-00bfaf30"></a> `00bfaf30` | `29 11 c0 da` | clz x9,x9 | `FALL_THROUGH`
<a id="insn-00bfaf34"></a> `00bfaf34` | `49 01 09 4b` | sub w9,w10,w9 | `FALL_THROUGH`
<a id="insn-00bfaf38"></a> `00bfaf38` | `2a 9a 80 52` | mov w10,#0x4d1 | `FALL_THROUGH`
<a id="insn-00bfaf3c"></a> `00bfaf3c` | `29 7d 0a 1b` | mul w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfaf40"></a> `00bfaf40` | `aa b8 ff f0` | adrp x10,0x311000 | `FALL_THROUGH`
<a id="insn-00bfaf44"></a> `00bfaf44` | `4a 01 3b 91` | add x10,x10,#0xec0 | `FALL_THROUGH`
<a id="insn-00bfaf48"></a> `00bfaf48` | `29 7d 0c 53` | lsr w9,w9,#0xc | `FALL_THROUGH`
<a id="insn-00bfaf4c"></a> `00bfaf4c` | `4a 59 69 f8` | ldr x10,[x10, w9, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bfaf50"></a> `00bfaf50` | `5f 01 15 eb` | cmp x10,x21 | `FALL_THROUGH`
<a id="insn-00bfaf54"></a> `00bfaf54` | `ea 97 9f 1a` | cset w10,hi | `FALL_THROUGH`
<a id="insn-00bfaf58"></a> `00bfaf58` | `29 01 0a 4b` | sub w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfaf5c"></a> `00bfaf5c` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaf60"></a> `00bfaf60` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfaf64"></a> `00bfaf64` | `0b 08 00 54` | b.lt 0x00bfb064 | `CONDITIONAL_JUMP`
<a id="insn-00bfaf68"></a> `00bfaf68` | `a8 fe 60 d3` | lsr x8,x21,#0x20 | `FALL_THROUGH`
<a id="insn-00bfaf6c"></a> `00bfaf6c` | `a8 00 00 b5` | cbnz x8,0x00bfaf80 | `CONDITIONAL_JUMP`
<a id="insn-00bfaf70"></a> `00bfaf70` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00bfaf74"></a> `00bfaf74` | `cd 07 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaf78"></a> `00bfaf78` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfaf7c"></a> `00bfaf7c` | `3a 00 00 14` | b 0x00bfb064 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfaf80"></a> `00bfaf80` | `f6 7f 9c d2` | mov x22,#0xe3ff | `FALL_THROUGH`
<a id="insn-00bfaf84"></a> `00bfaf84` | `76 81 aa f2` | movk x22,#0x540b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfaf88"></a> `00bfaf88` | `56 00 c0 f2` | movk x22,#0x2, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfaf8c"></a> `00bfaf8c` | `bf 02 16 eb` | cmp x21,x22 | `FALL_THROUGH`
<a id="insn-00bfaf90"></a> `00bfaf90` | `69 01 00 54` | b.ls 0x00bfafbc | `CONDITIONAL_JUMP`
<a id="insn-00bfaf94"></a> `00bfaf94` | `e8 b7 9a d2` | mov x8,#0xd5bf | `FALL_THROUGH`
<a id="insn-00bfaf98"></a> `00bfaf98` | `a8 bd b7 f2` | movk x8,#0xbded, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfaf9c"></a> `00bfaf9c` | `c8 d9 df f2` | movk x8,#0xfece, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfafa0"></a> `00bfafa0` | `c8 7c fb f2` | movk x8,#0xdbe6, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfafa4"></a> `00bfafa4` | `a8 7e c8 9b` | umulh x8,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfafa8"></a> `00bfafa8` | `14 fd 61 d3` | lsr x20,x8,#0x21 | `FALL_THROUGH`
<a id="insn-00bfafac"></a> `00bfafac` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00bfafb0"></a> `00bfafb0` | `be 07 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfafb4"></a> `00bfafb4` | `88 52 16 9b` | madd x8,x20,x22,x20 | `FALL_THROUGH`
<a id="insn-00bfafb8"></a> `00bfafb8` | `b5 02 08 cb` | sub x21,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfafbc"></a> `00bfafbc` | `a8 df 99 d2` | mov x8,#0xcefd | `FALL_THROUGH`
<a id="insn-00bfafc0"></a> `00bfafc0` | `09 20 9c 52` | mov w9,#0xe100 | `FALL_THROUGH`
<a id="insn-00bfafc4"></a> `00bfafc4` | `6a d0 9b 52` | mov w10,#0xde83 | `FALL_THROUGH`
<a id="insn-00bfafc8"></a> `00bfafc8` | `28 8c b0 f2` | movk x8,#0x8461, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfafcc"></a> `00bfafcc` | `a9 be a0 72` | movk w9,#0x5f5, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfafd0"></a> `00bfafd0` | `6a 63 a8 72` | movk w10,#0x431b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfafd4"></a> `00bfafd4` | `28 e2 ce f2` | movk x8,#0x7711, LSL #32 | `FALL_THROUGH`
<a id="insn-00bfafd8"></a> `00bfafd8` | `0b 48 88 52` | mov w11,#0x4240 | `FALL_THROUGH`
<a id="insn-00bfafdc"></a> `00bfafdc` | `0c e2 84 52` | mov w12,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfafe0"></a> `00bfafe0` | `88 79 f5 f2` | movk x8,#0xabcc, LSL #48 | `FALL_THROUGH`
<a id="insn-00bfafe4"></a> `00bfafe4` | `eb 01 a0 72` | movk w11,#0xf, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfafe8"></a> `00bfafe8` | `14 28 00 91` | add x20,x0,#0xa | `FALL_THROUGH`
<a id="insn-00bfafec"></a> `00bfafec` | `a8 7e c8 9b` | umulh x8,x21,x8 | `FALL_THROUGH`
<a id="insn-00bfaff0"></a> `00bfaff0` | `08 fd 5a d3` | lsr x8,x8,#0x1a | `FALL_THROUGH`
<a id="insn-00bfaff4"></a> `00bfaff4` | `09 d5 09 1b` | msub w9,w8,w9,w21 | `FALL_THROUGH`
<a id="insn-00bfaff8"></a> `00bfaff8` | `2a 7d aa 9b` | umull x10,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfaffc"></a> `00bfaffc` | `4a fd 72 d3` | lsr x10,x10,#0x32 | `FALL_THROUGH`
<a id="insn-00bfb000"></a> `00bfb000` | `49 a5 0b 1b` | msub w9,w10,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb004"></a> `00bfb004` | `2b eb 82 52` | mov w11,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfb008"></a> `00bfb008` | `eb 36 ba 72` | movk w11,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfb00c"></a> `00bfb00c` | `2b 7d ab 9b` | umull x11,w9,w11 | `FALL_THROUGH`
<a id="insn-00bfb010"></a> `00bfb010` | `6b fd 6d d3` | lsr x11,x11,#0x2d | `FALL_THROUGH`
<a id="insn-00bfb014"></a> `00bfb014` | `69 a5 0c 1b` | msub w9,w11,w12,w9 | `FALL_THROUGH`
<a id="insn-00bfb018"></a> `00bfb018` | `ac b8 ff d0` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfb01c"></a> `00bfb01c` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfb020"></a> `00bfb020` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb024"></a> `00bfb024` | `2d 3d 02 53` | ubfx w13,w9,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfb028"></a> `00bfb028` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfb02c"></a> `00bfb02c` | `68 8f 82 52` | mov w8,#0x147b | `FALL_THROUGH`
<a id="insn-00bfb030"></a> `00bfb030` | `8a 79 6a 78` | ldrh w10,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb034"></a> `00bfb034` | `a8 7d 08 1b` | mul w8,w13,w8 | `FALL_THROUGH`
<a id="insn-00bfb038"></a> `00bfb038` | `0a 04 00 79` | strh w10,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfb03c"></a> `00bfb03c` | `8a 79 6b 78` | ldrh w10,[x12, x11, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb040"></a> `00bfb040` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfb044"></a> `00bfb044` | `08 7d 11 53` | lsr w8,w8,#0x11 | `FALL_THROUGH`
<a id="insn-00bfb048"></a> `00bfb048` | `0a 08 00 79` | strh w10,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfb04c"></a> `00bfb04c` | `09 a5 0b 1b` | msub w9,w8,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfb050"></a> `00bfb050` | `88 59 68 78` | ldrh w8,[x12, w8, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfb054"></a> `00bfb054` | `08 0c 00 79` | strh w8,[x0, #0x6] | `FALL_THROUGH`
<a id="insn-00bfb058"></a> `00bfb058` | `28 3d 40 92` | and x8,x9,#0xffff | `FALL_THROUGH`
<a id="insn-00bfb05c"></a> `00bfb05c` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfb060"></a> `00bfb060` | `08 10 00 79` | strh w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb064"></a> `00bfb064` | `e8 33 00 91` | add x8,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb068"></a> `00bfb068` | `95 02 08 cb` | sub x21,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfb06c"></a> `00bfb06c` | `bf 22 00 b1` | cmn x21,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb070"></a> `00bfb070` | `22 04 00 54` | b.cs 0x00bfb0f4 | `CONDITIONAL_JUMP`
<a id="insn-00bfb074"></a> `00bfb074` | `bf 5a 00 f1` | cmp x21,#0x16 | `FALL_THROUGH`
<a id="insn-00bfb078"></a> `00bfb078` | `88 00 00 54` | b.hi 0x00bfb088 | `CONDITIONAL_JUMP`
<a id="insn-00bfb07c"></a> `00bfb07c` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb080"></a> `00bfb080` | `68 16 00 38` | strb w8,[x19], #0x1 | `FALL_THROUGH`
<a id="insn-00bfb084"></a> `00bfb084` | `0d 00 00 14` | b 0x00bfb0b8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfb088"></a> `00bfb088` | `a8 f2 7d 92` | and x8,x21,#-0x8 | `FALL_THROUGH`
<a id="insn-00bfb08c"></a> `00bfb08c` | `a9 0a 40 b2` | orr x9,x21,#0x7 | `FALL_THROUGH`
<a id="insn-00bfb090"></a> `00bfb090` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfb094"></a> `00bfb094` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bfb098"></a> `00bfb098` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bfb09c"></a> `00bfb09c` | `16 05 00 91` | add x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb0a0"></a> `00bfb0a0` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfb0a4"></a> `00bfb0a4` | `8f 86 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb0a8"></a> `00bfb0a8` | `c8 02 40 b2` | orr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfb0ac"></a> `00bfb0ac` | `75 82 00 a9` | stp x21,x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfb0b0"></a> `00bfb0b0` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfb0b4"></a> `00bfb0b4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfb0b8"></a> `00bfb0b8` | `e8 33 00 91` | add x8,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb0bc"></a> `00bfb0bc` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00bfb0c0"></a> `00bfb0c0` | `c0 00 00 54` | b.eq 0x00bfb0d8 | `CONDITIONAL_JUMP`
<a id="insn-00bfb0c4"></a> `00bfb0c4` | `e1 33 00 91` | add x1,sp,#0xc | `FALL_THROUGH`
<a id="insn-00bfb0c8"></a> `00bfb0c8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb0cc"></a> `00bfb0cc` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bfb0d0"></a> `00bfb0d0` | `e0 86 01 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfb0d4"></a> `00bfb0d4` | `73 02 15 8b` | add x19,x19,x21 | `FALL_THROUGH`
<a id="insn-00bfb0d8"></a> `00bfb0d8` | `7f 02 00 39` | strb wzr,[x19] | `FALL_THROUGH`
<a id="insn-00bfb0dc"></a> `00bfb0dc` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfb0e0"></a> `00bfb0e0` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfb0e4"></a> `00bfb0e4` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfb0e8"></a> `00bfb0e8` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfb0ec"></a> `00bfb0ec` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfb0f0"></a> `00bfb0f0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfb0f4"></a> `00bfb0f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfb0f8"></a> `00bfb0f8` | `03 0b e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfaee0`](#insn-00bfaee0) 範囲 `[['00bfaee0', '00bfaf0b']]`
  - `CONDITIONAL_JUMP` [`00bfaf08`](#insn-00bfaf08) → [`00bfaf1c`](#insn-00bfaf1c)
  - `FALL_THROUGH` [`00bfaf08`](#insn-00bfaf08) → [`00bfaf0c`](#insn-00bfaf0c)
- ブロック [`00bfaf0c`](#insn-00bfaf0c) 範囲 `[['00bfaf0c', '00bfaf1b']]`
  - `FALL_THROUGH` [`00bfaf18`](#insn-00bfaf18) → [`00bfaf1c`](#insn-00bfaf1c)
- ブロック [`00bfaf1c`](#insn-00bfaf1c) 範囲 `[['00bfaf1c', '00bfaf27']]`
  - `CONDITIONAL_JUMP` [`00bfaf24`](#insn-00bfaf24) → [`00bfaf68`](#insn-00bfaf68)
  - `FALL_THROUGH` [`00bfaf24`](#insn-00bfaf24) → [`00bfaf28`](#insn-00bfaf28)
- ブロック [`00bfaf28`](#insn-00bfaf28) 範囲 `[['00bfaf28', '00bfaf67']]`
  - `CONDITIONAL_JUMP` [`00bfaf64`](#insn-00bfaf64) → [`00bfb064`](#insn-00bfb064)
  - `FALL_THROUGH` [`00bfaf64`](#insn-00bfaf64) → [`00bfaf68`](#insn-00bfaf68)
- ブロック [`00bfaf68`](#insn-00bfaf68) 範囲 `[['00bfaf68', '00bfaf6f']]`
  - `CONDITIONAL_JUMP` [`00bfaf6c`](#insn-00bfaf6c) → [`00bfaf80`](#insn-00bfaf80)
  - `FALL_THROUGH` [`00bfaf6c`](#insn-00bfaf6c) → [`00bfaf70`](#insn-00bfaf70)
- ブロック [`00bfaf70`](#insn-00bfaf70) 範囲 `[['00bfaf70', '00bfaf7f']]`
  - `UNCONDITIONAL_JUMP` [`00bfaf7c`](#insn-00bfaf7c) → [`00bfb064`](#insn-00bfb064)
- ブロック [`00bfaf80`](#insn-00bfaf80) 範囲 `[['00bfaf80', '00bfaf93']]`
  - `CONDITIONAL_JUMP` [`00bfaf90`](#insn-00bfaf90) → [`00bfafbc`](#insn-00bfafbc)
  - `FALL_THROUGH` [`00bfaf90`](#insn-00bfaf90) → [`00bfaf94`](#insn-00bfaf94)
- ブロック [`00bfaf94`](#insn-00bfaf94) 範囲 `[['00bfaf94', '00bfafbb']]`
  - `FALL_THROUGH` [`00bfafb8`](#insn-00bfafb8) → [`00bfafbc`](#insn-00bfafbc)
- ブロック [`00bfafbc`](#insn-00bfafbc) 範囲 `[['00bfafbc', '00bfb063']]`
  - `FALL_THROUGH` [`00bfb060`](#insn-00bfb060) → [`00bfb064`](#insn-00bfb064)
- ブロック [`00bfb064`](#insn-00bfb064) 範囲 `[['00bfb064', '00bfb073']]`
  - `CONDITIONAL_JUMP` [`00bfb070`](#insn-00bfb070) → [`00bfb0f4`](#insn-00bfb0f4)
  - `FALL_THROUGH` [`00bfb070`](#insn-00bfb070) → [`00bfb074`](#insn-00bfb074)
- ブロック [`00bfb074`](#insn-00bfb074) 範囲 `[['00bfb074', '00bfb07b']]`
  - `CONDITIONAL_JUMP` [`00bfb078`](#insn-00bfb078) → [`00bfb088`](#insn-00bfb088)
  - `FALL_THROUGH` [`00bfb078`](#insn-00bfb078) → [`00bfb07c`](#insn-00bfb07c)
- ブロック [`00bfb07c`](#insn-00bfb07c) 範囲 `[['00bfb07c', '00bfb087']]`
  - `UNCONDITIONAL_JUMP` [`00bfb084`](#insn-00bfb084) → [`00bfb0b8`](#insn-00bfb0b8)
- ブロック [`00bfb088`](#insn-00bfb088) 範囲 `[['00bfb088', '00bfb0b7']]`
  - `FALL_THROUGH` [`00bfb0b4`](#insn-00bfb0b4) → [`00bfb0b8`](#insn-00bfb0b8)
- ブロック [`00bfb0b8`](#insn-00bfb0b8) 範囲 `[['00bfb0b8', '00bfb0c3']]`
  - `CONDITIONAL_JUMP` [`00bfb0c0`](#insn-00bfb0c0) → [`00bfb0d8`](#insn-00bfb0d8)
  - `FALL_THROUGH` [`00bfb0c0`](#insn-00bfb0c0) → [`00bfb0c4`](#insn-00bfb0c4)
- ブロック [`00bfb0c4`](#insn-00bfb0c4) 範囲 `[['00bfb0c4', '00bfb0d7']]`
  - `FALL_THROUGH` [`00bfb0d4`](#insn-00bfb0d4) → [`00bfb0d8`](#insn-00bfb0d8)
- ブロック [`00bfb0d8`](#insn-00bfb0d8) 範囲 `[['00bfb0d8', '00bfb0f3']]`
- ブロック [`00bfb0f4`](#insn-00bfb0f4) 範囲 `[['00bfb0f4', '00bfb0fb']]`

## 命令位置別の参照

- [`00bfaee8`](#insn-00bfaee8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeec`](#insn-00bfaeec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaef0`](#insn-00bfaef0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf08`](#insn-00bfaf08) → [`00bfaf1c`](#insn-00bfaf1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf18`](#insn-00bfaf18) → `Stack[-0x44]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf24`](#insn-00bfaf24) → [`00bfaf68`](#insn-00bfaf68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf4c`](#insn-00bfaf4c) → `00311ec0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf64`](#insn-00bfaf64) → [`00bfb064`](#insn-00bfb064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf6c`](#insn-00bfaf6c) → [`00bfaf80`](#insn-00bfaf80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf74`](#insn-00bfaf74) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf7c`](#insn-00bfaf7c) → [`00bfb064`](#insn-00bfb064) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaf90`](#insn-00bfaf90) → [`00bfafbc`](#insn-00bfafbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfafb0`](#insn-00bfafb0) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfb020`](#insn-00bfb020) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb030`](#insn-00bfb030) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb03c`](#insn-00bfb03c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb050`](#insn-00bfb050) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb05c`](#insn-00bfb05c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb070`](#insn-00bfb070) → [`00bfb0f4`](#insn-00bfb0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb078`](#insn-00bfb078) → [`00bfb088`](#insn-00bfb088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb084`](#insn-00bfb084) → [`00bfb0b8`](#insn-00bfb0b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0a4`](#insn-00bfb0a4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0c0`](#insn-00bfb0c0) → [`00bfb0d8`](#insn-00bfb0d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0d0`](#insn-00bfb0d0) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0dc`](#insn-00bfb0dc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0e0`](#insn-00bfb0e0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0e4`](#insn-00bfb0e4) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfb0f8`](#insn-00bfb0f8) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaee8`](#insn-00bfaee8)

~~~json
{
  "source": "00bfaee8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaeec`](#insn-00bfaeec)

~~~json
{
  "source": "00bfaeec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaef0`](#insn-00bfaef0)

~~~json
{
  "source": "00bfaef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf08`](#insn-00bfaf08)

~~~json
{
  "source": "00bfaf08",
  "target": "00bfaf1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf18`](#insn-00bfaf18)

~~~json
{
  "source": "00bfaf18",
  "target": "Stack[-0x44]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf24`](#insn-00bfaf24)

~~~json
{
  "source": "00bfaf24",
  "target": "00bfaf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf4c`](#insn-00bfaf4c)

~~~json
{
  "source": "00bfaf4c",
  "target": "00311ec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf64`](#insn-00bfaf64)

~~~json
{
  "source": "00bfaf64",
  "target": "00bfb064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf6c`](#insn-00bfaf6c)

~~~json
{
  "source": "00bfaf6c",
  "target": "00bfaf80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf74`](#insn-00bfaf74)

~~~json
{
  "source": "00bfaf74",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaf7c`](#insn-00bfaf7c)

~~~json
{
  "source": "00bfaf7c",
  "target": "00bfb064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaf90`](#insn-00bfaf90)

~~~json
{
  "source": "00bfaf90",
  "target": "00bfafbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfafb0`](#insn-00bfafb0)

~~~json
{
  "source": "00bfafb0",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb020`](#insn-00bfb020)

~~~json
{
  "source": "00bfb020",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb030`](#insn-00bfb030)

~~~json
{
  "source": "00bfb030",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb03c`](#insn-00bfb03c)

~~~json
{
  "source": "00bfb03c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb050`](#insn-00bfb050)

~~~json
{
  "source": "00bfb050",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb05c`](#insn-00bfb05c)

~~~json
{
  "source": "00bfb05c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb070`](#insn-00bfb070)

~~~json
{
  "source": "00bfb070",
  "target": "00bfb0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb078`](#insn-00bfb078)

~~~json
{
  "source": "00bfb078",
  "target": "00bfb088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb084`](#insn-00bfb084)

~~~json
{
  "source": "00bfb084",
  "target": "00bfb0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb0a4`](#insn-00bfb0a4)

~~~json
{
  "source": "00bfb0a4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb0c0`](#insn-00bfb0c0)

~~~json
{
  "source": "00bfb0c0",
  "target": "00bfb0d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb0d0`](#insn-00bfb0d0)

~~~json
{
  "source": "00bfb0d0",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfb0dc`](#insn-00bfb0dc)

~~~json
{
  "source": "00bfb0dc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb0e0`](#insn-00bfb0e0)

~~~json
{
  "source": "00bfb0e0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb0e4`](#insn-00bfb0e4)

~~~json
{
  "source": "00bfb0e4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfb0f8`](#insn-00bfb0f8)

~~~json
{
  "source": "00bfb0f8",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

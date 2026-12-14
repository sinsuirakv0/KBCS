# 004cbcac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004c9a7c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0009.md#compare-d3a0a2a7e336117d4607734552eadf24)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004cbcac",
  "name": "FUN_004cbcac",
  "size": 352,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ae59ae2f77e5188c545ee254fe426bd9b1ebb58f57809f304ee3d97f4d89c6df",
  "source_text_sha256": "ae59ae2f77e5188c545ee254fe426bd9b1ebb58f57809f304ee3d97f4d89c6df",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004cbcac",
        "004cbe07"
      ],
      [
        "004cbe4c",
        "004cbe4f"
      ]
    ],
    "bytes_sha256": "d109534c39f291c77290aba95228303544199f259562288ec53dfeca0300958f",
    "instruction_count": 88,
    "instruction_bytes": 352,
    "body_bytes": 352,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [004ca838](../004ca/004ca838.md)
- [004cbc00](../004cb/004cbc00.md)
- [004cbf20](../004cb/004cbf20.md)
- [004cc29c](../004cc/004cc29c.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cbc0](../00c5c/00c5cbc0.md)
- [00c5cbd0](../00c5c/00c5cbd0.md)
- [00c5cd00](../00c5c/00c5cd00.md)
- [00c5cdb0](../00c5c/00c5cdb0.md)
- [00c5d3d0](../00c5d/00c5d3d0.md)

## 関連文字列（未確認候補）

~~~text
": Invalid message number "
"Invalid argument"
"Pipe::"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2054 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void FUN_004cbcac(long *param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  undefined1 *puVar2;
  ulong *puVar3;
  byte local_a0;
  undefined1 auStack_9f [7];
  ulong local_98;
  undefined1 *local_90;
  byte local_88 [16];
  void *local_78;
  ulong local_70;
  ulong uStack_68;
  void *local_60;
  ulong local_50;
  ulong uStack_48;
  void *local_40;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
            (local_88,"Pipe::");
  puVar3 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                              (local_88,": Invalid message number ");
  local_60 = (void *)puVar3[2];
  uStack_68 = puVar3[1];
  local_70 = *puVar3;
  puVar3[1] = 0;
  puVar3[2] = 0;
  *puVar3 = 0;
  _ZNSt6__ndk19to_stringEm(&local_a0,param_3);
  puVar2 = local_90;
  if ((local_a0 & 1) == 0) {
    local_98 = (ulong)(local_a0 >> 1);
    puVar2 = auStack_9f;
  }
  puVar3 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                              (&local_70,puVar2,local_98);
  local_40 = (void *)puVar3[2];
  uStack_48 = puVar3[1];
  local_50 = *puVar3;
  puVar3[1] = 0;
  puVar3[2] = 0;
  *puVar3 = 0;
  _ZN5Botan9ExceptionC1EPKcRKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
            (param_1,"Invalid argument",&local_50);
  *param_1 = (long)(PTR__ZTVN5Botan16Invalid_ArgumentE_00c9fdb0 + 0x10);
  if ((local_50 & 1) != 0) {
    _ZdlPv(local_40);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv(local_60);
  }
  if ((local_88[0] & 1) != 0) {
    _ZdlPv(local_78);
  }
  *param_1 = (long)(PTR__ZTVN5Botan4Pipe22Invalid_Message_NumberE_00c9ff68 + 0x10);
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004cbcac"></a> `004cbcac` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-004cbcb0"></a> `004cbcb0` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004cbcb4"></a> `004cbcb4` | `f5 43 00 f9` | str x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004cbcb8"></a> `004cbcb8` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004cbcbc"></a> `004cbcbc` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-004cbcc0"></a> `004cbcc0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004cbcc4"></a> `004cbcc4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004cbcc8"></a> `004cbcc8` | `80 ef ff f0` | adrp x0,0x2be000 | `FALL_THROUGH`
<a id="insn-004cbccc"></a> `004cbccc` | `00 64 1e 91` | add x0,x0,#0x799 | `FALL_THROUGH`
<a id="insn-004cbcd0"></a> `004cbcd0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-004cbcd4"></a> `004cbcd4` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-004cbcd8"></a> `004cbcd8` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cbcdc"></a> `004cbcdc` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004cbce0"></a> `004cbce0` | `08 44 1e 94` | bl 0x00c5cd00 | `UNCONDITIONAL_CALL`
<a id="insn-004cbce4"></a> `004cbce4` | `81 ef ff b0` | adrp x1,0x2bc000 | `FALL_THROUGH`
<a id="insn-004cbce8"></a> `004cbce8` | `21 88 06 91` | add x1,x1,#0x1a2 | `FALL_THROUGH`
<a id="insn-004cbcec"></a> `004cbcec` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004cbcf0"></a> `004cbcf0` | `b4 43 1e 94` | bl 0x00c5cbc0 | `UNCONDITIONAL_CALL`
<a id="insn-004cbcf4"></a> `004cbcf4` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004cbcf8"></a> `004cbcf8` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004cbcfc"></a> `004cbcfc` | `e8 23 00 f9` | str x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004cbd00"></a> `004cbd00` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cbd04"></a> `004cbd04` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004cbd08"></a> `004cbd08` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004cbd0c"></a> `004cbd0c` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004cbd10"></a> `004cbd10` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004cbd14"></a> `004cbd14` | `f4 03 00 91` | mov x20,sp | `FALL_THROUGH`
<a id="insn-004cbd18"></a> `004cbd18` | `26 44 1e 94` | bl 0x00c5cdb0 | `UNCONDITIONAL_CALL`
<a id="insn-004cbd1c"></a> `004cbd1c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004cbd20"></a> `004cbd20` | `ea a7 40 a9` | ldp x10,x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004cbd24"></a> `004cbd24` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004cbd28"></a> `004cbd28` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004cbd2c"></a> `004cbd2c` | `21 15 94 9a` | csinc x1,x9,x20,ne | `FALL_THROUGH`
<a id="insn-004cbd30"></a> `004cbd30` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-004cbd34"></a> `004cbd34` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-004cbd38"></a> `004cbd38` | `a6 43 1e 94` | bl 0x00c5cbd0 | `UNCONDITIONAL_CALL`
<a id="insn-004cbd3c"></a> `004cbd3c` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004cbd40"></a> `004cbd40` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004cbd44"></a> `004cbd44` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004cbd48"></a> `004cbd48` | `a0 03 9e 3c` | stur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004cbd4c"></a> `004cbd4c` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004cbd50"></a> `004cbd50` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004cbd54"></a> `004cbd54` | `e1 ee ff 90` | adrp x1,0x2a7000 | `FALL_THROUGH`
<a id="insn-004cbd58"></a> `004cbd58` | `21 f4 03 91` | add x1,x1,#0xfd | `FALL_THROUGH`
<a id="insn-004cbd5c"></a> `004cbd5c` | `a2 83 00 d1` | sub x2,x29,#0x20 | `FALL_THROUGH`
<a id="insn-004cbd60"></a> `004cbd60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004cbd64"></a> `004cbd64` | `9b 45 1e 94` | bl 0x00c5d3d0 | `UNCONDITIONAL_CALL`
<a id="insn-004cbd68"></a> `004cbd68` | `a8 3e 00 90` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cbd6c"></a> `004cbd6c` | `08 d9 46 f9` | ldr x8,[x8, #0xdb0] | `FALL_THROUGH`
<a id="insn-004cbd70"></a> `004cbd70` | `a9 03 5e 38` | ldurb w9,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004cbd74"></a> `004cbd74` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004cbd78"></a> `004cbd78` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-004cbd7c"></a> `004cbd7c` | `c9 02 00 37` | tbnz w9,#0x0,0x004cbdd4 | `CONDITIONAL_JUMP`
<a id="insn-004cbd80"></a> `004cbd80` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004cbd84"></a> `004cbd84` | `08 03 00 37` | tbnz w8,#0x0,0x004cbde4 | `CONDITIONAL_JUMP`
<a id="insn-004cbd88"></a> `004cbd88` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cbd8c"></a> `004cbd8c` | `48 03 00 37` | tbnz w8,#0x0,0x004cbdf4 | `CONDITIONAL_JUMP`
<a id="insn-004cbd90"></a> `004cbd90` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004cbd94"></a> `004cbd94` | `68 00 00 36` | tbz w8,#0x0,0x004cbda0 | `CONDITIONAL_JUMP`
<a id="insn-004cbd98"></a> `004cbd98` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-004cbd9c"></a> `004cbd9c` | `59 43 1e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004cbda0"></a> `004cbda0` | `a8 3e 00 90` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cbda4"></a> `004cbda4` | `08 b5 47 f9` | ldr x8,[x8, #0xf68] | `FALL_THROUGH`
<a id="insn-004cbda8"></a> `004cbda8` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004cbdac"></a> `004cbdac` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-004cbdb0"></a> `004cbdb0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-004cbdb4"></a> `004cbdb4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cbdb8"></a> `004cbdb8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cbdbc"></a> `004cbdbc` | `81 04 00 54` | b.ne 0x004cbe4c | `CONDITIONAL_JUMP`
<a id="insn-004cbdc0"></a> `004cbdc0` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004cbdc4"></a> `004cbdc4` | `f5 43 40 f9` | ldr x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004cbdc8"></a> `004cbdc8` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004cbdcc"></a> `004cbdcc` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-004cbdd0"></a> `004cbdd0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004cbdd4"></a> `004cbdd4` | `a0 03 5f f8` | ldur x0,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004cbdd8"></a> `004cbdd8` | `4a 43 1e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004cbddc"></a> `004cbddc` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004cbde0"></a> `004cbde0` | `48 fd 07 36` | tbz w8,#0x0,0x004cbd88 | `CONDITIONAL_JUMP`
<a id="insn-004cbde4"></a> `004cbde4` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cbde8"></a> `004cbde8` | `46 43 1e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004cbdec"></a> `004cbdec` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cbdf0"></a> `004cbdf0` | `08 fd 07 36` | tbz w8,#0x0,0x004cbd90 | `CONDITIONAL_JUMP`
<a id="insn-004cbdf4"></a> `004cbdf4` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004cbdf8"></a> `004cbdf8` | `42 43 1e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004cbdfc"></a> `004cbdfc` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004cbe00"></a> `004cbe00` | `c8 fc 07 37` | tbnz w8,#0x0,0x004cbd98 | `CONDITIONAL_JUMP`
<a id="insn-004cbe04"></a> `004cbe04` | `e7 ff ff 17` | b 0x004cbda0 | `UNCONDITIONAL_JUMP`
<a id="insn-004cbe4c"></a> `004cbe4c` | `39 43 1e 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004cbcac`](#insn-004cbcac) 範囲 `[['004cbcac', '004cbd7f']]`
  - `CONDITIONAL_JUMP` [`004cbd7c`](#insn-004cbd7c) → [`004cbdd4`](#insn-004cbdd4)
  - `FALL_THROUGH` [`004cbd7c`](#insn-004cbd7c) → [`004cbd80`](#insn-004cbd80)
- ブロック [`004cbd80`](#insn-004cbd80) 範囲 `[['004cbd80', '004cbd87']]`
  - `CONDITIONAL_JUMP` [`004cbd84`](#insn-004cbd84) → [`004cbde4`](#insn-004cbde4)
  - `FALL_THROUGH` [`004cbd84`](#insn-004cbd84) → [`004cbd88`](#insn-004cbd88)
- ブロック [`004cbd88`](#insn-004cbd88) 範囲 `[['004cbd88', '004cbd8f']]`
  - `CONDITIONAL_JUMP` [`004cbd8c`](#insn-004cbd8c) → [`004cbdf4`](#insn-004cbdf4)
  - `FALL_THROUGH` [`004cbd8c`](#insn-004cbd8c) → [`004cbd90`](#insn-004cbd90)
- ブロック [`004cbd90`](#insn-004cbd90) 範囲 `[['004cbd90', '004cbd97']]`
  - `CONDITIONAL_JUMP` [`004cbd94`](#insn-004cbd94) → [`004cbda0`](#insn-004cbda0)
  - `FALL_THROUGH` [`004cbd94`](#insn-004cbd94) → [`004cbd98`](#insn-004cbd98)
- ブロック [`004cbd98`](#insn-004cbd98) 範囲 `[['004cbd98', '004cbd9f']]`
  - `FALL_THROUGH` [`004cbd9c`](#insn-004cbd9c) → [`004cbda0`](#insn-004cbda0)
- ブロック [`004cbda0`](#insn-004cbda0) 範囲 `[['004cbda0', '004cbdbf']]`
  - `CONDITIONAL_JUMP` [`004cbdbc`](#insn-004cbdbc) → [`004cbe4c`](#insn-004cbe4c)
  - `FALL_THROUGH` [`004cbdbc`](#insn-004cbdbc) → [`004cbdc0`](#insn-004cbdc0)
- ブロック [`004cbdc0`](#insn-004cbdc0) 範囲 `[['004cbdc0', '004cbdd3']]`
- ブロック [`004cbdd4`](#insn-004cbdd4) 範囲 `[['004cbdd4', '004cbde3']]`
  - `CONDITIONAL_JUMP` [`004cbde0`](#insn-004cbde0) → [`004cbd88`](#insn-004cbd88)
  - `FALL_THROUGH` [`004cbde0`](#insn-004cbde0) → [`004cbde4`](#insn-004cbde4)
- ブロック [`004cbde4`](#insn-004cbde4) 範囲 `[['004cbde4', '004cbdf3']]`
  - `CONDITIONAL_JUMP` [`004cbdf0`](#insn-004cbdf0) → [`004cbd90`](#insn-004cbd90)
  - `FALL_THROUGH` [`004cbdf0`](#insn-004cbdf0) → [`004cbdf4`](#insn-004cbdf4)
- ブロック [`004cbdf4`](#insn-004cbdf4) 範囲 `[['004cbdf4', '004cbe03']]`
  - `CONDITIONAL_JUMP` [`004cbe00`](#insn-004cbe00) → [`004cbd98`](#insn-004cbd98)
  - `FALL_THROUGH` [`004cbe00`](#insn-004cbe00) → [`004cbe04`](#insn-004cbe04)
- ブロック [`004cbe04`](#insn-004cbe04) 範囲 `[['004cbe04', '004cbe07']]`
  - `UNCONDITIONAL_JUMP` [`004cbe04`](#insn-004cbe04) → [`004cbda0`](#insn-004cbda0)
- ブロック [`004cbe4c`](#insn-004cbe4c) 範囲 `[['004cbe4c', '004cbe4f']]`

## 命令位置別の参照

- [`004cbcb0`](#insn-004cbcb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbcb4`](#insn-004cbcb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbcb8`](#insn-004cbcb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbccc`](#insn-004cbccc) → `002be799`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004cbcd8`](#insn-004cbcd8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbce0`](#insn-004cbce0) → [`00c5cd00`](../00c5c/00c5cd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd00` · 推定シンボル `None` · 推定型 `None`
- [`004cbce8`](#insn-004cbce8) → `002bc1a2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004cbcf0`](#insn-004cbcf0) → [`00c5cbc0`](../00c5c/00c5cbc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbc0` · 推定シンボル `None` · 推定型 `None`
- [`004cbcfc`](#insn-004cbcfc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd00`](#insn-004cbd00) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd18`](#insn-004cbd18) → [`00c5cdb0`](../00c5c/00c5cdb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cdb0` · 推定シンボル `None` · 推定型 `None`
- [`004cbd1c`](#insn-004cbd1c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd20`](#insn-004cbd20) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd38`](#insn-004cbd38) → [`00c5cbd0`](../00c5c/00c5cbd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbd0` · 推定シンボル `None` · 推定型 `None`
- [`004cbd44`](#insn-004cbd44) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd48`](#insn-004cbd48) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd58`](#insn-004cbd58) → `002a70fd`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004cbd64`](#insn-004cbd64) → [`00c5d3d0`](../00c5d/00c5d3d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d3d0` · 推定シンボル `None` · 推定型 `None`
- [`004cbd6c`](#insn-004cbd6c) → `00c9fdb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cbd70`](#insn-004cbd70) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd78`](#insn-004cbd78) → `00c6c0a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004cbd7c`](#insn-004cbd7c) → [`004cbdd4`](#insn-004cbdd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd80`](#insn-004cbd80) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd84`](#insn-004cbd84) → [`004cbde4`](#insn-004cbde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd88`](#insn-004cbd88) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd8c`](#insn-004cbd8c) → [`004cbdf4`](#insn-004cbdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd90`](#insn-004cbd90) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd94`](#insn-004cbd94) → [`004cbda0`](#insn-004cbda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd98`](#insn-004cbd98) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbd9c`](#insn-004cbd9c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004cbda4`](#insn-004cbda4) → `00c9ff68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cbdac`](#insn-004cbdac) → `00c6e930`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004cbdb4`](#insn-004cbdb4) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdbc`](#insn-004cbdbc) → [`004cbe4c`](#insn-004cbe4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdc0`](#insn-004cbdc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdc4`](#insn-004cbdc4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdc8`](#insn-004cbdc8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdd4`](#insn-004cbdd4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdd8`](#insn-004cbdd8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004cbddc`](#insn-004cbddc) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbde0`](#insn-004cbde0) → [`004cbd88`](#insn-004cbd88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbde4`](#insn-004cbde4) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbde8`](#insn-004cbde8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004cbdec`](#insn-004cbdec) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdf0`](#insn-004cbdf0) → [`004cbd90`](#insn-004cbd90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdf4`](#insn-004cbdf4) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbdf8`](#insn-004cbdf8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004cbdfc`](#insn-004cbdfc) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbe00`](#insn-004cbe00) → [`004cbd98`](#insn-004cbd98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbe04`](#insn-004cbe04) → [`004cbda0`](#insn-004cbda0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cbe4c`](#insn-004cbe4c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004cbcb0`](#insn-004cbcb0)

~~~json
{
  "source": "004cbcb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbcb4`](#insn-004cbcb4)

~~~json
{
  "source": "004cbcb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbcb8`](#insn-004cbcb8)

~~~json
{
  "source": "004cbcb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbccc`](#insn-004cbccc)

~~~json
{
  "source": "004cbccc",
  "target": "002be799",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be799",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "506970653a3a00",
  "capture_start": "002be799",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004cbcd8`](#insn-004cbcd8)

~~~json
{
  "source": "004cbcd8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbce0`](#insn-004cbce0)

~~~json
{
  "source": "004cbce0",
  "target": "00c5cd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbce8`](#insn-004cbce8)

~~~json
{
  "source": "004cbce8",
  "target": "002bc1a2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bc1a2",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "3a20496e76616c6964206d657373616765206e756d6265722000",
  "capture_start": "002bc1a2",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004cbcf0`](#insn-004cbcf0)

~~~json
{
  "source": "004cbcf0",
  "target": "00c5cbc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbcfc`](#insn-004cbcfc)

~~~json
{
  "source": "004cbcfc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd00`](#insn-004cbd00)

~~~json
{
  "source": "004cbd00",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd18`](#insn-004cbd18)

~~~json
{
  "source": "004cbd18",
  "target": "00c5cdb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbd1c`](#insn-004cbd1c)

~~~json
{
  "source": "004cbd1c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd20`](#insn-004cbd20)

~~~json
{
  "source": "004cbd20",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd38`](#insn-004cbd38)

~~~json
{
  "source": "004cbd38",
  "target": "00c5cbd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbd44`](#insn-004cbd44)

~~~json
{
  "source": "004cbd44",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd48`](#insn-004cbd48)

~~~json
{
  "source": "004cbd48",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd58`](#insn-004cbd58)

~~~json
{
  "source": "004cbd58",
  "target": "002a70fd",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a70fd",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "496e76616c696420617267756d656e7400",
  "capture_start": "002a70fd",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004cbd64`](#insn-004cbd64)

~~~json
{
  "source": "004cbd64",
  "target": "00c5d3d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbd6c`](#insn-004cbd6c)

~~~json
{
  "source": "004cbd6c",
  "target": "00c9fdb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fdb0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cbd70`](#insn-004cbd70)

~~~json
{
  "source": "004cbd70",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd78`](#insn-004cbd78)

~~~json
{
  "source": "004cbd78",
  "target": "00c6c0a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6c090",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004cbd7c`](#insn-004cbd7c)

~~~json
{
  "source": "004cbd7c",
  "target": "004cbdd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd80`](#insn-004cbd80)

~~~json
{
  "source": "004cbd80",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd84`](#insn-004cbd84)

~~~json
{
  "source": "004cbd84",
  "target": "004cbde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd88`](#insn-004cbd88)

~~~json
{
  "source": "004cbd88",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd8c`](#insn-004cbd8c)

~~~json
{
  "source": "004cbd8c",
  "target": "004cbdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd90`](#insn-004cbd90)

~~~json
{
  "source": "004cbd90",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd94`](#insn-004cbd94)

~~~json
{
  "source": "004cbd94",
  "target": "004cbda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd98`](#insn-004cbd98)

~~~json
{
  "source": "004cbd98",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbd9c`](#insn-004cbd9c)

~~~json
{
  "source": "004cbd9c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbda4`](#insn-004cbda4)

~~~json
{
  "source": "004cbda4",
  "target": "00c9ff68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ff68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cbdac`](#insn-004cbdac)

~~~json
{
  "source": "004cbdac",
  "target": "00c6e930",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6e920",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004cbdb4`](#insn-004cbdb4)

~~~json
{
  "source": "004cbdb4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdbc`](#insn-004cbdbc)

~~~json
{
  "source": "004cbdbc",
  "target": "004cbe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdc0`](#insn-004cbdc0)

~~~json
{
  "source": "004cbdc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdc4`](#insn-004cbdc4)

~~~json
{
  "source": "004cbdc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdc8`](#insn-004cbdc8)

~~~json
{
  "source": "004cbdc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdd4`](#insn-004cbdd4)

~~~json
{
  "source": "004cbdd4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdd8`](#insn-004cbdd8)

~~~json
{
  "source": "004cbdd8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbddc`](#insn-004cbddc)

~~~json
{
  "source": "004cbddc",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbde0`](#insn-004cbde0)

~~~json
{
  "source": "004cbde0",
  "target": "004cbd88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbde4`](#insn-004cbde4)

~~~json
{
  "source": "004cbde4",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbde8`](#insn-004cbde8)

~~~json
{
  "source": "004cbde8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbdec`](#insn-004cbdec)

~~~json
{
  "source": "004cbdec",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdf0`](#insn-004cbdf0)

~~~json
{
  "source": "004cbdf0",
  "target": "004cbd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdf4`](#insn-004cbdf4)

~~~json
{
  "source": "004cbdf4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbdf8`](#insn-004cbdf8)

~~~json
{
  "source": "004cbdf8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cbdfc`](#insn-004cbdfc)

~~~json
{
  "source": "004cbdfc",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbe00`](#insn-004cbe00)

~~~json
{
  "source": "004cbe00",
  "target": "004cbd98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbe04`](#insn-004cbe04)

~~~json
{
  "source": "004cbe04",
  "target": "004cbda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cbe4c`](#insn-004cbe4c)

~~~json
{
  "source": "004cbe4c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 008ebeac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008e96d0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md) · 移動量 `+0x27dc`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0020.md#compare-a85ec3a6139da6e58f43d308e39ad0c3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ebeac",
  "name": "FUN_008ebeac",
  "size": 332,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "903fbc7fda2c9f4614fd7b927f8aed05ac81485bc81609f8fb11639d9e7365ec",
  "source_text_sha256": "903fbc7fda2c9f4614fd7b927f8aed05ac81485bc81609f8fb11639d9e7365ec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ebeac",
        "008ebfd3"
      ],
      [
        "008ebfe4",
        "008ec007"
      ]
    ],
    "bytes_sha256": "b74467042998f2ca9c57c806eff8e6647de9d6ed86c523c2d0e06cba043665f2",
    "instruction_count": 83,
    "instruction_bytes": 332,
    "body_bytes": 332,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008e80d4](../008e8/008e80d4.md)

## 呼び出し先

- [0043e0c0](../0043e/0043e0c0.md)
- [008ec008](../008ec/008ec008.md)
- [008ec090](../008ec/008ec090.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1703 bytes

~~~c

void FUN_008ebeac(long *param_1,undefined8 *param_2,undefined8 *param_3,ulong param_4)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined8 *local_88;
  undefined8 *local_80;
  long *local_78;
  undefined1 local_70;
  long *local_68;
  undefined8 **ppuStack_60;
  undefined8 **local_58;
  undefined1 local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  local_70 = 0;
  local_78 = param_1;
  if (param_4 != 0) {
    if (param_4 >> 0x3b != 0) {
      if (*(long *)(lVar1 + 0x28) == local_48) {
        uVar2 = FUN_008ec090(param_1);
        FUN_008ec008(&local_78);
        if (*(long *)(lVar1 + 0x28) == local_48) {
                    /* WARNING: Subroutine does not return */
          FUN_00c58bac(uVar2);
        }
      }
      goto LAB_008ec004;
    }
    local_80 = (undefined8 *)_Znwm(param_4 << 5);
    *param_1 = (long)local_80;
    param_1[1] = (long)local_80;
    local_68 = param_1 + 2;
    *local_68 = (long)(local_80 + param_4 * 4);
    ppuStack_60 = &local_88;
    local_58 = &local_80;
    local_50 = 0;
    local_88 = local_80;
    for (; param_2 != param_3; param_2 = param_2 + 4) {
      *local_80 = *param_2;
      if ((*(byte *)(param_2 + 1) & 1) == 0) {
        uVar3 = param_2[2];
        uVar2 = param_2[1];
        local_80[3] = param_2[3];
        local_80[2] = uVar3;
        local_80[1] = uVar2;
      }
      else {
        FUN_0043e0c0(local_80 + 1,param_2[3],param_2[2]);
      }
      local_80 = local_80 + 4;
    }
    param_1[1] = (long)local_80;
  }
  if (*(long *)(lVar1 + 0x28) == local_48) {
    return;
  }
LAB_008ec004:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ebeac"></a> `008ebeac` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-008ebeb0"></a> `008ebeb0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008ebeb4"></a> `008ebeb4` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008ebeb8"></a> `008ebeb8` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008ebebc"></a> `008ebebc` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008ebec0"></a> `008ebec0` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-008ebec4"></a> `008ebec4` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008ebec8"></a> `008ebec8` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-008ebecc"></a> `008ebecc` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ebed0"></a> `008ebed0` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008ebed4"></a> `008ebed4` | `ff 83 00 39` | strb wzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ebed8"></a> `008ebed8` | `a3 05 00 b4` | cbz x3,0x008ebf8c | `CONDITIONAL_JUMP`
<a id="insn-008ebedc"></a> `008ebedc` | `68 fc 7b d3` | lsr x8,x3,#0x3b | `FALL_THROUGH`
<a id="insn-008ebee0"></a> `008ebee0` | `f7 03 03 aa` | mov x23,x3 | `FALL_THROUGH`
<a id="insn-008ebee4"></a> `008ebee4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008ebee8"></a> `008ebee8` | `68 06 00 b5` | cbnz x8,0x008ebfb4 | `CONDITIONAL_JUMP`
<a id="insn-008ebeec"></a> `008ebeec` | `e0 ea 7b d3` | lsl x0,x23,#0x5 | `FALL_THROUGH`
<a id="insn-008ebef0"></a> `008ebef0` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-008ebef4"></a> `008ebef4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-008ebef8"></a> `008ebef8` | `fa c2 0d 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008ebefc"></a> `008ebefc` | `08 14 17 8b` | add x8,x0,x23, LSL #0x5 | `FALL_THROUGH`
<a id="insn-008ebf00"></a> `008ebf00` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-008ebf04"></a> `008ebf04` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-008ebf08"></a> `008ebf08` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008ebf0c"></a> `008ebf0c` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-008ebf10"></a> `008ebf10` | `28 0d 01 f8` | str x8,[x9, #0x10]! | `FALL_THROUGH`
<a id="insn-008ebf14"></a> `008ebf14` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008ebf18"></a> `008ebf18` | `e9 a3 02 a9` | stp x9,x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008ebf1c"></a> `008ebf1c` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-008ebf20"></a> `008ebf20` | `e0 83 00 a9` | stp x0,x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008ebf24"></a> `008ebf24` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-008ebf28"></a> `008ebf28` | `ff 03 01 39` | strb wzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008ebf2c"></a> `008ebf2c` | `c0 02 00 54` | b.eq 0x008ebf84 | `CONDITIONAL_JUMP`
<a id="insn-008ebf30"></a> `008ebf30` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-008ebf34"></a> `008ebf34` | `0a 00 00 14` | b 0x008ebf5c | `UNCONDITIONAL_JUMP`
<a id="insn-008ebf38"></a> `008ebf38` | `2a 09 40 f9` | ldr x10,[x9, #0x10] | `FALL_THROUGH`
<a id="insn-008ebf3c"></a> `008ebf3c` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008ebf40"></a> `008ebf40` | `0a 08 00 f9` | str x10,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-008ebf44"></a> `008ebf44` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-008ebf48"></a> `008ebf48` | `b5 82 00 91` | add x21,x21,#0x20 | `FALL_THROUGH`
<a id="insn-008ebf4c"></a> `008ebf4c` | `08 81 00 91` | add x8,x8,#0x20 | `FALL_THROUGH`
<a id="insn-008ebf50"></a> `008ebf50` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008ebf54"></a> `008ebf54` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ebf58"></a> `008ebf58` | `80 01 00 54` | b.eq 0x008ebf88 | `CONDITIONAL_JUMP`
<a id="insn-008ebf5c"></a> `008ebf5c` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-008ebf60"></a> `008ebf60` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-008ebf64"></a> `008ebf64` | `09 84 00 f8` | str x9,[x0], #0x8 | `FALL_THROUGH`
<a id="insn-008ebf68"></a> `008ebf68` | `e9 03 15 aa` | mov x9,x21 | `FALL_THROUGH`
<a id="insn-008ebf6c"></a> `008ebf6c` | `2a 8d 40 38` | ldrb w10,[x9, #0x8]! | `FALL_THROUGH`
<a id="insn-008ebf70"></a> `008ebf70` | `4a fe 07 36` | tbz w10,#0x0,0x008ebf38 | `CONDITIONAL_JUMP`
<a id="insn-008ebf74"></a> `008ebf74` | `a2 06 41 a9` | ldp x2,x1,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-008ebf78"></a> `008ebf78` | `52 48 ed 97` | bl 0x0043e0c0 | `UNCONDITIONAL_CALL`
<a id="insn-008ebf7c"></a> `008ebf7c` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ebf80"></a> `008ebf80` | `f2 ff ff 17` | b 0x008ebf48 | `UNCONDITIONAL_JUMP`
<a id="insn-008ebf84"></a> `008ebf84` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-008ebf88"></a> `008ebf88` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008ebf8c"></a> `008ebf8c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-008ebf90"></a> `008ebf90` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ebf94"></a> `008ebf94` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008ebf98"></a> `008ebf98` | `61 03 00 54` | b.ne 0x008ec004 | `CONDITIONAL_JUMP`
<a id="insn-008ebf9c"></a> `008ebf9c` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008ebfa0"></a> `008ebfa0` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008ebfa4"></a> `008ebfa4` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008ebfa8"></a> `008ebfa8` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008ebfac"></a> `008ebfac` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-008ebfb0"></a> `008ebfb0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008ebfb4"></a> `008ebfb4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-008ebfb8"></a> `008ebfb8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ebfbc"></a> `008ebfbc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008ebfc0"></a> `008ebfc0` | `21 02 00 54` | b.ne 0x008ec004 | `CONDITIONAL_JUMP`
<a id="insn-008ebfc4"></a> `008ebfc4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ebfc8"></a> `008ebfc8` | `32 00 00 94` | bl 0x008ec090 | `UNCONDITIONAL_CALL`
<a id="insn-008ebfcc"></a> `008ebfcc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008ebfd0"></a> `008ebfd0` | `05 00 00 14` | b 0x008ebfe4 | `UNCONDITIONAL_JUMP`
<a id="insn-008ebfe4"></a> `008ebfe4` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-008ebfe8"></a> `008ebfe8` | `08 00 00 94` | bl 0x008ec008 | `UNCONDITIONAL_CALL`
<a id="insn-008ebfec"></a> `008ebfec` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-008ebff0"></a> `008ebff0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ebff4"></a> `008ebff4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008ebff8"></a> `008ebff8` | `61 00 00 54` | b.ne 0x008ec004 | `CONDITIONAL_JUMP`
<a id="insn-008ebffc"></a> `008ebffc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008ec000"></a> `008ec000` | `eb b2 0d 94` | bl 0x00c58bac | `CALL_TERMINATOR`
<a id="insn-008ec004"></a> `008ec004` | `cb c2 0d 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008ebeac`](#insn-008ebeac) 範囲 `[['008ebeac', '008ebedb']]`
  - `CONDITIONAL_JUMP` [`008ebed8`](#insn-008ebed8) → [`008ebf8c`](#insn-008ebf8c)
  - `FALL_THROUGH` [`008ebed8`](#insn-008ebed8) → [`008ebedc`](#insn-008ebedc)
- ブロック [`008ebedc`](#insn-008ebedc) 範囲 `[['008ebedc', '008ebeeb']]`
  - `CONDITIONAL_JUMP` [`008ebee8`](#insn-008ebee8) → [`008ebfb4`](#insn-008ebfb4)
  - `FALL_THROUGH` [`008ebee8`](#insn-008ebee8) → [`008ebeec`](#insn-008ebeec)
- ブロック [`008ebeec`](#insn-008ebeec) 範囲 `[['008ebeec', '008ebf2f']]`
  - `CONDITIONAL_JUMP` [`008ebf2c`](#insn-008ebf2c) → [`008ebf84`](#insn-008ebf84)
  - `FALL_THROUGH` [`008ebf2c`](#insn-008ebf2c) → [`008ebf30`](#insn-008ebf30)
- ブロック [`008ebf30`](#insn-008ebf30) 範囲 `[['008ebf30', '008ebf37']]`
  - `UNCONDITIONAL_JUMP` [`008ebf34`](#insn-008ebf34) → [`008ebf5c`](#insn-008ebf5c)
- ブロック [`008ebf38`](#insn-008ebf38) 範囲 `[['008ebf38', '008ebf47']]`
  - `FALL_THROUGH` [`008ebf44`](#insn-008ebf44) → [`008ebf48`](#insn-008ebf48)
- ブロック [`008ebf48`](#insn-008ebf48) 範囲 `[['008ebf48', '008ebf5b']]`
  - `CONDITIONAL_JUMP` [`008ebf58`](#insn-008ebf58) → [`008ebf88`](#insn-008ebf88)
  - `FALL_THROUGH` [`008ebf58`](#insn-008ebf58) → [`008ebf5c`](#insn-008ebf5c)
- ブロック [`008ebf5c`](#insn-008ebf5c) 範囲 `[['008ebf5c', '008ebf73']]`
  - `CONDITIONAL_JUMP` [`008ebf70`](#insn-008ebf70) → [`008ebf38`](#insn-008ebf38)
  - `FALL_THROUGH` [`008ebf70`](#insn-008ebf70) → [`008ebf74`](#insn-008ebf74)
- ブロック [`008ebf74`](#insn-008ebf74) 範囲 `[['008ebf74', '008ebf83']]`
  - `UNCONDITIONAL_JUMP` [`008ebf80`](#insn-008ebf80) → [`008ebf48`](#insn-008ebf48)
- ブロック [`008ebf84`](#insn-008ebf84) 範囲 `[['008ebf84', '008ebf87']]`
  - `FALL_THROUGH` [`008ebf84`](#insn-008ebf84) → [`008ebf88`](#insn-008ebf88)
- ブロック [`008ebf88`](#insn-008ebf88) 範囲 `[['008ebf88', '008ebf8b']]`
  - `FALL_THROUGH` [`008ebf88`](#insn-008ebf88) → [`008ebf8c`](#insn-008ebf8c)
- ブロック [`008ebf8c`](#insn-008ebf8c) 範囲 `[['008ebf8c', '008ebf9b']]`
  - `CONDITIONAL_JUMP` [`008ebf98`](#insn-008ebf98) → [`008ec004`](#insn-008ec004)
  - `FALL_THROUGH` [`008ebf98`](#insn-008ebf98) → [`008ebf9c`](#insn-008ebf9c)
- ブロック [`008ebf9c`](#insn-008ebf9c) 範囲 `[['008ebf9c', '008ebfb3']]`
- ブロック [`008ebfb4`](#insn-008ebfb4) 範囲 `[['008ebfb4', '008ebfc3']]`
  - `CONDITIONAL_JUMP` [`008ebfc0`](#insn-008ebfc0) → [`008ec004`](#insn-008ec004)
  - `FALL_THROUGH` [`008ebfc0`](#insn-008ebfc0) → [`008ebfc4`](#insn-008ebfc4)
- ブロック [`008ebfc4`](#insn-008ebfc4) 範囲 `[['008ebfc4', '008ebfd3']]`
  - `UNCONDITIONAL_JUMP` [`008ebfd0`](#insn-008ebfd0) → [`008ebfe4`](#insn-008ebfe4)
- ブロック [`008ebfe4`](#insn-008ebfe4) 範囲 `[['008ebfe4', '008ebffb']]`
  - `CONDITIONAL_JUMP` [`008ebff8`](#insn-008ebff8) → [`008ec004`](#insn-008ec004)
  - `FALL_THROUGH` [`008ebff8`](#insn-008ebff8) → [`008ebffc`](#insn-008ebffc)
- ブロック [`008ebffc`](#insn-008ebffc) 範囲 `[['008ebffc', '008ec003']]`
- ブロック [`008ec004`](#insn-008ec004) 範囲 `[['008ec004', '008ec007']]`

## 命令位置別の参照

- [`008ebeb0`](#insn-008ebeb0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebeb4`](#insn-008ebeb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebeb8`](#insn-008ebeb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebebc`](#insn-008ebebc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebecc`](#insn-008ebecc) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebed0`](#insn-008ebed0) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebed4`](#insn-008ebed4) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebed8`](#insn-008ebed8) → [`008ebf8c`](#insn-008ebf8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebee8`](#insn-008ebee8) → [`008ebfb4`](#insn-008ebfb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebef8`](#insn-008ebef8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008ebf18`](#insn-008ebf18) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf20`](#insn-008ebf20) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf24`](#insn-008ebf24) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf28`](#insn-008ebf28) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf2c`](#insn-008ebf2c) → [`008ebf84`](#insn-008ebf84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf34`](#insn-008ebf34) → [`008ebf5c`](#insn-008ebf5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf54`](#insn-008ebf54) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf58`](#insn-008ebf58) → [`008ebf88`](#insn-008ebf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf70`](#insn-008ebf70) → [`008ebf38`](#insn-008ebf38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf78`](#insn-008ebf78) → [`0043e0c0`](../0043e/0043e0c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e0c0` · 推定シンボル `None` · 推定型 `None`
- [`008ebf7c`](#insn-008ebf7c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf80`](#insn-008ebf80) → [`008ebf48`](#insn-008ebf48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf90`](#insn-008ebf90) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf98`](#insn-008ebf98) → [`008ec004`](#insn-008ec004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebf9c`](#insn-008ebf9c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfa0`](#insn-008ebfa0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfa4`](#insn-008ebfa4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfa8`](#insn-008ebfa8) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfb8`](#insn-008ebfb8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfc0`](#insn-008ebfc0) → [`008ec004`](#insn-008ec004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfc8`](#insn-008ebfc8) → [`008ec090`](../008ec/008ec090.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ec090` · 推定シンボル `None` · 推定型 `None`
- [`008ebfd0`](#insn-008ebfd0) → [`008ebfe4`](#insn-008ebfe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebfe8`](#insn-008ebfe8) → [`008ec008`](../008ec/008ec008.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ec008` · 推定シンボル `None` · 推定型 `None`
- [`008ebff0`](#insn-008ebff0) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebff8`](#insn-008ebff8) → [`008ec004`](#insn-008ec004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ec000`](#insn-008ec000) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`
- [`008ec004`](#insn-008ec004) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ebeb0`](#insn-008ebeb0)

~~~json
{
  "source": "008ebeb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebeb4`](#insn-008ebeb4)

~~~json
{
  "source": "008ebeb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebeb8`](#insn-008ebeb8)

~~~json
{
  "source": "008ebeb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebebc`](#insn-008ebebc)

~~~json
{
  "source": "008ebebc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebecc`](#insn-008ebecc)

~~~json
{
  "source": "008ebecc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebed0`](#insn-008ebed0)

~~~json
{
  "source": "008ebed0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebed4`](#insn-008ebed4)

~~~json
{
  "source": "008ebed4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebed8`](#insn-008ebed8)

~~~json
{
  "source": "008ebed8",
  "target": "008ebf8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebee8`](#insn-008ebee8)

~~~json
{
  "source": "008ebee8",
  "target": "008ebfb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebef8`](#insn-008ebef8)

~~~json
{
  "source": "008ebef8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebf18`](#insn-008ebf18)

~~~json
{
  "source": "008ebf18",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf20`](#insn-008ebf20)

~~~json
{
  "source": "008ebf20",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf24`](#insn-008ebf24)

~~~json
{
  "source": "008ebf24",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf28`](#insn-008ebf28)

~~~json
{
  "source": "008ebf28",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf2c`](#insn-008ebf2c)

~~~json
{
  "source": "008ebf2c",
  "target": "008ebf84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf34`](#insn-008ebf34)

~~~json
{
  "source": "008ebf34",
  "target": "008ebf5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf54`](#insn-008ebf54)

~~~json
{
  "source": "008ebf54",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf58`](#insn-008ebf58)

~~~json
{
  "source": "008ebf58",
  "target": "008ebf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf70`](#insn-008ebf70)

~~~json
{
  "source": "008ebf70",
  "target": "008ebf38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf78`](#insn-008ebf78)

~~~json
{
  "source": "008ebf78",
  "target": "0043e0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebf7c`](#insn-008ebf7c)

~~~json
{
  "source": "008ebf7c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf80`](#insn-008ebf80)

~~~json
{
  "source": "008ebf80",
  "target": "008ebf48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf90`](#insn-008ebf90)

~~~json
{
  "source": "008ebf90",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf98`](#insn-008ebf98)

~~~json
{
  "source": "008ebf98",
  "target": "008ec004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebf9c`](#insn-008ebf9c)

~~~json
{
  "source": "008ebf9c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfa0`](#insn-008ebfa0)

~~~json
{
  "source": "008ebfa0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfa4`](#insn-008ebfa4)

~~~json
{
  "source": "008ebfa4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfa8`](#insn-008ebfa8)

~~~json
{
  "source": "008ebfa8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfb8`](#insn-008ebfb8)

~~~json
{
  "source": "008ebfb8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfc0`](#insn-008ebfc0)

~~~json
{
  "source": "008ebfc0",
  "target": "008ec004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfc8`](#insn-008ebfc8)

~~~json
{
  "source": "008ebfc8",
  "target": "008ec090",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebfd0`](#insn-008ebfd0)

~~~json
{
  "source": "008ebfd0",
  "target": "008ebfe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebfe8`](#insn-008ebfe8)

~~~json
{
  "source": "008ebfe8",
  "target": "008ec008",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebff0`](#insn-008ebff0)

~~~json
{
  "source": "008ebff0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebff8`](#insn-008ebff8)

~~~json
{
  "source": "008ebff8",
  "target": "008ec004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ec000`](#insn-008ec000)

~~~json
{
  "source": "008ec000",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ec004`](#insn-008ec004)

~~~json
{
  "source": "008ec004",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

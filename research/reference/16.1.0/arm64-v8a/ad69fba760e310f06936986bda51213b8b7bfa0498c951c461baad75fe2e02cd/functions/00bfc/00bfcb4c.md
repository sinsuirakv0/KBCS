# 00bfcb4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf9210`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-64329cbb5d476d9ff732663ce2c0b570)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcb4c",
  "name": "_ZNSt6__ndk110to_wstringEd",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "40f39a6ff97f9e65365f35125c069bee81da214f078dc003bbc779e8aac5152a",
  "source_text_sha256": "40f39a6ff97f9e65365f35125c069bee81da214f078dc003bbc779e8aac5152a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcb4c",
        "00bfcc73"
      ]
    ],
    "bytes_sha256": "60cadb52f0936ad690992b2529625cdfedb8853fba153aa938223bc7600c74ce",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5f4e0](../00c5f/00c5f4e0.md)
- [00c62d60](../00c62/00c62d60.md)
- [00c62d70](../00c62/00c62d70.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1998 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void _ZNSt6__ndk110to_wstringEd(ulong *param_1,undefined8 param_2)

{
  wchar_t *pwVar1;
  uint uVar2;
  ulong uVar3;
  ulong uVar4;
  ulong local_60;
  ulong uStack_58;
  wchar_t *local_50;
  
  local_50 = (wchar_t *)_Znwm(0x58);
  uStack_58 = _UNK_002c3fc8;
  local_60 = _DAT_002c3fc0;
  local_50[0x14] = L'\0';
  local_50[2] = L'\0';
  local_50[3] = L'\0';
  local_50[0] = L'\0';
  local_50[1] = L'\0';
  local_50[6] = L'\0';
  local_50[7] = L'\0';
  local_50[4] = L'\0';
  local_50[5] = L'\0';
  local_50[10] = L'\0';
  local_50[0xb] = L'\0';
  local_50[8] = L'\0';
  local_50[9] = L'\0';
  local_50[0xe] = L'\0';
  local_50[0xf] = L'\0';
  local_50[0xc] = L'\0';
  local_50[0xd] = L'\0';
  local_50[0x12] = L'\0';
  local_50[0x13] = L'\0';
  local_50[0x10] = L'\0';
  local_50[0x11] = L'\0';
  _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6resizeEmw(&local_60,0x15,0);
  uVar4 = (ulong)((byte)local_60 >> 1);
  if ((local_60 & 1) != 0) {
    uVar4 = uStack_58;
  }
  do {
    pwVar1 = (wchar_t *)((ulong)&local_60 | 4);
    if (((byte)local_60 & 1) != 0) {
      pwVar1 = local_50;
    }
    uVar2 = swprintf(pwVar1,uVar4 + 1,L"%f",param_2);
    if ((int)uVar2 < 0) {
      uVar3 = uVar4 << 1 | 1;
    }
    else {
      uVar3 = (ulong)uVar2;
      if (uVar3 <= uVar4) {
        _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6resizeEmw
                  (&local_60,uVar3,0);
        pwVar1 = local_50;
        uVar4 = uStack_58;
        uStack_58 = 0;
        local_50 = (wchar_t *)0x0;
        param_1[1] = uVar4;
        *param_1 = local_60;
        param_1[2] = (ulong)pwVar1;
        local_60 = 0;
        _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEED1Ev(&local_60);
        return;
      }
    }
    _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6resizeEmw(&local_60,uVar3,0);
    uVar4 = uVar3;
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcb4c"></a> `00bfcb4c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfcb50"></a> `00bfcb50` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfcb54"></a> `00bfcb54` | `e8 13 00 fd` | str d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcb58"></a> `00bfcb58` | `fd fb 02 a9` | stp x29,x30,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfcb5c"></a> `00bfcb5c` | `f7 1f 00 f9` | str x23,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcb60"></a> `00bfcb60` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcb64"></a> `00bfcb64` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcb68"></a> `00bfcb68` | `fd a3 00 91` | add x29,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bfcb6c"></a> `00bfcb6c` | `00 0b 80 52` | mov w0,#0x58 | `FALL_THROUGH`
<a id="insn-00bfcb70"></a> `00bfcb70` | `08 40 60 1e` | fmov d8,d0 | `FALL_THROUGH`
<a id="insn-00bfcb74"></a> `00bfcb74` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfcb78"></a> `00bfcb78` | `da 7f 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcb7c"></a> `00bfcb7c` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bfcb80"></a> `00bfcb80` | `28 b6 ff f0` | adrp x8,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bfcb84"></a> `00bfcb84` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcb88"></a> `00bfcb88` | `01 f1 c3 3d` | ldr q1,[x8, #0xfc0] | `FALL_THROUGH`
<a id="insn-00bfcb8c"></a> `00bfcb8c` | `1f 50 00 b9` | str wzr,[x0, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcb90"></a> `00bfcb90` | `e1 03 80 3d` | str q1,[sp] | `FALL_THROUGH`
<a id="insn-00bfcb94"></a> `00bfcb94` | `00 00 00 ad` | stp q0,q0,[x0] | `FALL_THROUGH`
<a id="insn-00bfcb98"></a> `00bfcb98` | `00 00 01 ad` | stp q0,q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcb9c"></a> `00bfcb9c` | `00 10 80 3d` | str q0,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcba0"></a> `00bfcba0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfcba4"></a> `00bfcba4` | `a1 02 80 52` | mov w1,#0x15 | `FALL_THROUGH`
<a id="insn-00bfcba8"></a> `00bfcba8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfcbac"></a> `00bfcbac` | `f4 03 00 91` | mov x20,sp | `FALL_THROUGH`
<a id="insn-00bfcbb0"></a> `00bfcbb0` | `4c 8a 01 94` | bl 0x00c5f4e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcbb4"></a> `00bfcbb4` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bfcbb8"></a> `00bfcbb8` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfcbbc"></a> `00bfcbbc` | `96 02 7e b2` | orr x22,x20,#0x4 | `FALL_THROUGH`
<a id="insn-00bfcbc0"></a> `00bfcbc0` | `b4 b8 ff b0` | adrp x20,0x311000 | `FALL_THROUGH`
<a id="insn-00bfcbc4"></a> `00bfcbc4` | `94 32 2b 91` | add x20,x20,#0xacc | `FALL_THROUGH`
<a id="insn-00bfcbc8"></a> `00bfcbc8` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcbcc"></a> `00bfcbcc` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcbd0"></a> `00bfcbd0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcbd4"></a> `00bfcbd4` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bfcbd8"></a> `00bfcbd8` | `e9 0b 40 f9` | ldr x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcbdc"></a> `00bfcbdc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcbe0"></a> `00bfcbe0` | `c0 02 89 9a` | csel x0,x22,x9,eq | `FALL_THROUGH`
<a id="insn-00bfcbe4"></a> `00bfcbe4` | `00 41 60 1e` | fmov d0,d8 | `FALL_THROUGH`
<a id="insn-00bfcbe8"></a> `00bfcbe8` | `a1 06 00 91` | add x1,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcbec"></a> `00bfcbec` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bfcbf0"></a> `00bfcbf0` | `5c 98 01 94` | bl 0x00c62d60 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcbf4"></a> `00bfcbf4` | `c0 00 f8 37` | tbnz w0,#0x1f,0x00bfcc0c | `CONDITIONAL_JUMP`
<a id="insn-00bfcbf8"></a> `00bfcbf8` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00bfcbfc"></a> `00bfcbfc` | `bf 02 01 eb` | cmp x21,x1 | `FALL_THROUGH`
<a id="insn-00bfcc00"></a> `00bfcc00` | `42 01 00 54` | b.cs 0x00bfcc28 | `CONDITIONAL_JUMP`
<a id="insn-00bfcc04"></a> `00bfcc04` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bfcc08"></a> `00bfcc08` | `02 00 00 14` | b 0x00bfcc10 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfcc0c"></a> `00bfcc0c` | `f5 06 15 aa` | orr x21,x23,x21, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00bfcc10"></a> `00bfcc10` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfcc14"></a> `00bfcc14` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bfcc18"></a> `00bfcc18` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfcc1c"></a> `00bfcc1c` | `31 8a 01 94` | bl 0x00c5f4e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcc20"></a> `00bfcc20` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bfcc24"></a> `00bfcc24` | `ed ff ff 17` | b 0x00bfcbd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfcc28"></a> `00bfcc28` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfcc2c"></a> `00bfcc2c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfcc30"></a> `00bfcc30` | `2c 8a 01 94` | bl 0x00c5f4e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcc34"></a> `00bfcc34` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00bfcc38"></a> `00bfcc38` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcc3c"></a> `00bfcc3c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfcc40"></a> `00bfcc40` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfcc44"></a> `00bfcc44` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-00bfcc48"></a> `00bfcc48` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcc4c"></a> `00bfcc4c` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00bfcc50"></a> `00bfcc50` | `48 98 01 94` | bl 0x00c62d70 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcc54"></a> `00bfcc54` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcc58"></a> `00bfcc58` | `f7 1f 40 f9` | ldr x23,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcc5c"></a> `00bfcc5c` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcc60"></a> `00bfcc60` | `e8 13 40 fd` | ldr d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcc64"></a> `00bfcc64` | `fd fb 42 a9` | ldp x29,x30,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfcc68"></a> `00bfcc68` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfcc6c"></a> `00bfcc6c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfcc70"></a> `00bfcc70` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcb4c`](#insn-00bfcb4c) 範囲 `[['00bfcb4c', '00bfcbd7']]`
  - `FALL_THROUGH` [`00bfcbd4`](#insn-00bfcbd4) → [`00bfcbd8`](#insn-00bfcbd8)
- ブロック [`00bfcbd8`](#insn-00bfcbd8) 範囲 `[['00bfcbd8', '00bfcbf7']]`
  - `CONDITIONAL_JUMP` [`00bfcbf4`](#insn-00bfcbf4) → [`00bfcc0c`](#insn-00bfcc0c)
  - `FALL_THROUGH` [`00bfcbf4`](#insn-00bfcbf4) → [`00bfcbf8`](#insn-00bfcbf8)
- ブロック [`00bfcbf8`](#insn-00bfcbf8) 範囲 `[['00bfcbf8', '00bfcc03']]`
  - `CONDITIONAL_JUMP` [`00bfcc00`](#insn-00bfcc00) → [`00bfcc28`](#insn-00bfcc28)
  - `FALL_THROUGH` [`00bfcc00`](#insn-00bfcc00) → [`00bfcc04`](#insn-00bfcc04)
- ブロック [`00bfcc04`](#insn-00bfcc04) 範囲 `[['00bfcc04', '00bfcc0b']]`
  - `UNCONDITIONAL_JUMP` [`00bfcc08`](#insn-00bfcc08) → [`00bfcc10`](#insn-00bfcc10)
- ブロック [`00bfcc0c`](#insn-00bfcc0c) 範囲 `[['00bfcc0c', '00bfcc0f']]`
  - `FALL_THROUGH` [`00bfcc0c`](#insn-00bfcc0c) → [`00bfcc10`](#insn-00bfcc10)
- ブロック [`00bfcc10`](#insn-00bfcc10) 範囲 `[['00bfcc10', '00bfcc27']]`
  - `UNCONDITIONAL_JUMP` [`00bfcc24`](#insn-00bfcc24) → [`00bfcbd8`](#insn-00bfcbd8)
- ブロック [`00bfcc28`](#insn-00bfcc28) 範囲 `[['00bfcc28', '00bfcc73']]`

## 命令位置別の参照

- [`00bfcb54`](#insn-00bfcb54) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb58`](#insn-00bfcb58) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb5c`](#insn-00bfcb5c) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb60`](#insn-00bfcb60) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb64`](#insn-00bfcb64) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb78`](#insn-00bfcb78) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb84`](#insn-00bfcb84) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb88`](#insn-00bfcb88) → `002c3fc0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcb90`](#insn-00bfcb90) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbb0`](#insn-00bfcbb0) → [`00c5f4e0`](../00c5f/00c5f4e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f4e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbb4`](#insn-00bfcbb4) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbb8`](#insn-00bfcbb8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbd8`](#insn-00bfcbd8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbec`](#insn-00bfcbec) → `00311acc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbf0`](#insn-00bfcbf0) → [`00c62d60`](../00c62/00c62d60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d60` · 推定シンボル `None` · 推定型 `None`
- [`00bfcbf4`](#insn-00bfcbf4) → [`00bfcc0c`](#insn-00bfcc0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc00`](#insn-00bfcc00) → [`00bfcc28`](#insn-00bfcc28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc08`](#insn-00bfcc08) → [`00bfcc10`](#insn-00bfcc10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc1c`](#insn-00bfcc1c) → [`00c5f4e0`](../00c5f/00c5f4e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f4e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc20`](#insn-00bfcc20) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc24`](#insn-00bfcc24) → [`00bfcbd8`](#insn-00bfcbd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc30`](#insn-00bfcc30) → [`00c5f4e0`](../00c5f/00c5f4e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f4e0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc34`](#insn-00bfcc34) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc38`](#insn-00bfcc38) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc40`](#insn-00bfcc40) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc4c`](#insn-00bfcc4c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc50`](#insn-00bfcc50) → [`00c62d70`](../00c62/00c62d70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d70` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc54`](#insn-00bfcc54) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc58`](#insn-00bfcc58) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc5c`](#insn-00bfcc5c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc60`](#insn-00bfcc60) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcc64`](#insn-00bfcc64) → `Stack[-0x38]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcb54`](#insn-00bfcb54)

~~~json
{
  "source": "00bfcb54",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb58`](#insn-00bfcb58)

~~~json
{
  "source": "00bfcb58",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb5c`](#insn-00bfcb5c)

~~~json
{
  "source": "00bfcb5c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb60`](#insn-00bfcb60)

~~~json
{
  "source": "00bfcb60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb64`](#insn-00bfcb64)

~~~json
{
  "source": "00bfcb64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb78`](#insn-00bfcb78)

~~~json
{
  "source": "00bfcb78",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcb84`](#insn-00bfcb84)

~~~json
{
  "source": "00bfcb84",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb88`](#insn-00bfcb88)

~~~json
{
  "source": "00bfcb88",
  "target": "002c3fc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcb90`](#insn-00bfcb90)

~~~json
{
  "source": "00bfcb90",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbb0`](#insn-00bfcbb0)

~~~json
{
  "source": "00bfcbb0",
  "target": "00c5f4e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcbb4`](#insn-00bfcbb4)

~~~json
{
  "source": "00bfcbb4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbb8`](#insn-00bfcbb8)

~~~json
{
  "source": "00bfcbb8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbd8`](#insn-00bfcbd8)

~~~json
{
  "source": "00bfcbd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbec`](#insn-00bfcbec)

~~~json
{
  "source": "00bfcbec",
  "target": "00311acc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcbf0`](#insn-00bfcbf0)

~~~json
{
  "source": "00bfcbf0",
  "target": "00c62d60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcbf4`](#insn-00bfcbf4)

~~~json
{
  "source": "00bfcbf4",
  "target": "00bfcc0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc00`](#insn-00bfcc00)

~~~json
{
  "source": "00bfcc00",
  "target": "00bfcc28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc08`](#insn-00bfcc08)

~~~json
{
  "source": "00bfcc08",
  "target": "00bfcc10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc1c`](#insn-00bfcc1c)

~~~json
{
  "source": "00bfcc1c",
  "target": "00c5f4e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcc20`](#insn-00bfcc20)

~~~json
{
  "source": "00bfcc20",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc24`](#insn-00bfcc24)

~~~json
{
  "source": "00bfcc24",
  "target": "00bfcbd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc30`](#insn-00bfcc30)

~~~json
{
  "source": "00bfcc30",
  "target": "00c5f4e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcc34`](#insn-00bfcc34)

~~~json
{
  "source": "00bfcc34",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc38`](#insn-00bfcc38)

~~~json
{
  "source": "00bfcc38",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc40`](#insn-00bfcc40)

~~~json
{
  "source": "00bfcc40",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc4c`](#insn-00bfcc4c)

~~~json
{
  "source": "00bfcc4c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc50`](#insn-00bfcc50)

~~~json
{
  "source": "00bfcc50",
  "target": "00c62d70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcc54`](#insn-00bfcc54)

~~~json
{
  "source": "00bfcc54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc58`](#insn-00bfcc58)

~~~json
{
  "source": "00bfcc58",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc5c`](#insn-00bfcc5c)

~~~json
{
  "source": "00bfcc5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc60`](#insn-00bfcc60)

~~~json
{
  "source": "00bfcc60",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcc64`](#insn-00bfcc64)

~~~json
{
  "source": "00bfcc64",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

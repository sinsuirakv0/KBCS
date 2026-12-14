# 00bfc6dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf8da0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8da0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-7ebf2f06567c457068fdbf00c1fb9a3e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfc6dc",
  "name": "_ZNSt6__ndk19to_stringEd",
  "size": 380,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b985dc6d881b978a9a12f65fb1e88b65bb2ca1c1ab49461c556dfd99d134b5b0",
  "source_text_sha256": "b985dc6d881b978a9a12f65fb1e88b65bb2ca1c1ab49461c556dfd99d134b5b0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfc6dc",
        "00bfc857"
      ]
    ],
    "bytes_sha256": "69a36aeeb22097b7217f32005295476cd2a341638bb747453548ee8d304a4910",
    "instruction_count": 95,
    "instruction_bytes": 380,
    "body_bytes": 380,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f3b0](../00c5f/00c5f3b0.md)

## 呼び出し先

- [00c60ac0](../00c60/00c60ac0.md)
- [00c62ca0](../00c62/00c62ca0.md)
- [00c62d50](../00c62/00c62d50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2360 bytes

~~~c

void _ZNSt6__ndk19to_stringEd(ulong *param_1,undefined8 param_2)

{
  uint uVar1;
  ulong uVar2;
  char *pcVar3;
  char *pcVar4;
  ulong uVar5;
  ulong local_58;
  ulong uStack_50;
  char *local_48;
  
  local_58 = 0;
  uStack_50 = 0;
  local_48 = (char *)0x0;
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc(&local_58,0x16,0);
  pcVar4 = (char *)((ulong)&local_58 | 1);
  uVar5 = (ulong)((byte)local_58 >> 1);
  if ((local_58 & 1) != 0) {
    uVar5 = uStack_50;
  }
  do {
    pcVar3 = pcVar4;
    if (((byte)local_58 & 1) != 0) {
      pcVar3 = local_48;
    }
    uVar1 = snprintf(pcVar3,uVar5 + 1,"%f",param_2);
    if ((int)uVar1 < 0) {
      uVar2 = uVar5 << 1 | 1;
    }
    else {
      uVar2 = (ulong)uVar1;
      if (uVar2 <= uVar5) {
        uVar5 = (ulong)((byte)local_58 >> 1);
        if ((local_58 & 1) != 0) {
          uVar5 = uStack_50;
        }
        if (uVar2 < uVar5 || uVar2 - uVar5 == 0) {
          pcVar3 = local_48;
          uVar5 = uVar2;
          if ((local_58 & 1) == 0) {
            local_58 = CONCAT71(local_58._1_7_,(char)(uVar1 << 1));
            pcVar3 = pcVar4;
            uVar5 = uStack_50;
          }
          uStack_50 = uVar5;
          pcVar3[uVar2] = '\0';
        }
        else {
          _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                    (&local_58,uVar2 - uVar5,0);
        }
        pcVar4 = local_48;
        uVar5 = uStack_50;
        uStack_50 = 0;
        local_48 = (char *)0x0;
        param_1[1] = uVar5;
        *param_1 = local_58;
        param_1[2] = (ulong)pcVar4;
        local_58 = 0;
        _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_58);
        return;
      }
    }
    uVar5 = (ulong)((byte)local_58 >> 1);
    if ((local_58 & 1) != 0) {
      uVar5 = uStack_50;
    }
    if (uVar2 < uVar5 || uVar2 - uVar5 == 0) {
      pcVar3 = local_48;
      uVar5 = uVar2;
      if ((local_58 & 1) == 0) {
        local_58 = CONCAT71(local_58._1_7_,(char)((int)uVar2 << 1));
        pcVar3 = pcVar4;
        uVar5 = uStack_50;
      }
      uStack_50 = uVar5;
      pcVar3[uVar2] = '\0';
    }
    else {
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                (&local_58,uVar2 - uVar5,0);
    }
    uVar5 = uVar2;
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfc6dc"></a> `00bfc6dc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfc6e0"></a> `00bfc6e0` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfc6e4"></a> `00bfc6e4` | `e8 13 00 fd` | str d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfc6e8"></a> `00bfc6e8` | `fd fb 02 a9` | stp x29,x30,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfc6ec"></a> `00bfc6ec` | `f7 1f 00 f9` | str x23,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bfc6f0"></a> `00bfc6f0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfc6f4"></a> `00bfc6f4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfc6f8"></a> `00bfc6f8` | `fd a3 00 91` | add x29,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bfc6fc"></a> `00bfc6fc` | `08 40 60 1e` | fmov d8,d0 | `FALL_THROUGH`
<a id="insn-00bfc700"></a> `00bfc700` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfc704"></a> `00bfc704` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc708"></a> `00bfc708` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc70c"></a> `00bfc70c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc710"></a> `00bfc710` | `c1 02 80 52` | mov w1,#0x16 | `FALL_THROUGH`
<a id="insn-00bfc714"></a> `00bfc714` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfc718"></a> `00bfc718` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc71c"></a> `00bfc71c` | `e9 90 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc720"></a> `00bfc720` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc724"></a> `00bfc724` | `e9 0b 40 f9` | ldr x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc728"></a> `00bfc728` | `95 02 40 b2` | orr x21,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc72c"></a> `00bfc72c` | `34 b5 ff b0` | adrp x20,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bfc730"></a> `00bfc730` | `94 1a 2c 91` | add x20,x20,#0xb06 | `FALL_THROUGH`
<a id="insn-00bfc734"></a> `00bfc734` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc738"></a> `00bfc738` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc73c"></a> `00bfc73c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc740"></a> `00bfc740` | `57 01 89 9a` | csel x23,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bfc744"></a> `00bfc744` | `05 00 00 14` | b 0x00bfc758 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc748"></a> `00bfc748` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc74c"></a> `00bfc74c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfc750"></a> `00bfc750` | `dc 90 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc754"></a> `00bfc754` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc758"></a> `00bfc758` | `00 41 60 1e` | fmov d0,d8 | `FALL_THROUGH`
<a id="insn-00bfc75c"></a> `00bfc75c` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc760"></a> `00bfc760` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc764"></a> `00bfc764` | `e1 06 00 91` | add x1,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc768"></a> `00bfc768` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bfc76c"></a> `00bfc76c` | `a0 02 89 9a` | csel x0,x21,x9,eq | `FALL_THROUGH`
<a id="insn-00bfc770"></a> `00bfc770` | `78 99 01 94` | bl 0x00c62d50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc774"></a> `00bfc774` | `c0 00 f8 37` | tbnz w0,#0x1f,0x00bfc78c | `CONDITIONAL_JUMP`
<a id="insn-00bfc778"></a> `00bfc778` | `e8 03 00 2a` | mov w8,w0 | `FALL_THROUGH`
<a id="insn-00bfc77c"></a> `00bfc77c` | `ff 02 08 eb` | cmp x23,x8 | `FALL_THROUGH`
<a id="insn-00bfc780"></a> `00bfc780` | `82 02 00 54` | b.cs 0x00bfc7d0 | `CONDITIONAL_JUMP`
<a id="insn-00bfc784"></a> `00bfc784` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00bfc788"></a> `00bfc788` | `02 00 00 14` | b 0x00bfc790 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc78c"></a> `00bfc78c` | `d7 06 17 aa` | orr x23,x22,x23, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00bfc790"></a> `00bfc790` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc794"></a> `00bfc794` | `e9 0b 40 f9` | ldr x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc798"></a> `00bfc798` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc79c"></a> `00bfc79c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc7a0"></a> `00bfc7a0` | `49 01 89 9a` | csel x9,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bfc7a4"></a> `00bfc7a4` | `e1 02 09 eb` | subs x1,x23,x9 | `FALL_THROUGH`
<a id="insn-00bfc7a8"></a> `00bfc7a8` | `08 fd ff 54` | b.hi 0x00bfc748 | `CONDITIONAL_JUMP`
<a id="insn-00bfc7ac"></a> `00bfc7ac` | `a8 00 00 37` | tbnz w8,#0x0,0x00bfc7c0 | `CONDITIONAL_JUMP`
<a id="insn-00bfc7b0"></a> `00bfc7b0` | `e8 7a 1f 53` | lsl w8,w23,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc7b4"></a> `00bfc7b4` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc7b8"></a> `00bfc7b8` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00bfc7bc"></a> `00bfc7bc` | `03 00 00 14` | b 0x00bfc7c8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc7c0"></a> `00bfc7c0` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc7c4"></a> `00bfc7c4` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc7c8"></a> `00bfc7c8` | `1f 69 37 38` | strb wzr,[x8, x23, LSL ] | `FALL_THROUGH`
<a id="insn-00bfc7cc"></a> `00bfc7cc` | `e2 ff ff 17` | b 0x00bfc754 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc7d0"></a> `00bfc7d0` | `e9 23 40 39` | ldrb w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc7d4"></a> `00bfc7d4` | `ea 0b 40 f9` | ldr x10,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc7d8"></a> `00bfc7d8` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc7dc"></a> `00bfc7dc` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc7e0"></a> `00bfc7e0` | `6a 01 8a 9a` | csel x10,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bfc7e4"></a> `00bfc7e4` | `01 01 0a eb` | subs x1,x8,x10 | `FALL_THROUGH`
<a id="insn-00bfc7e8"></a> `00bfc7e8` | `a9 00 00 54` | b.ls 0x00bfc7fc | `CONDITIONAL_JUMP`
<a id="insn-00bfc7ec"></a> `00bfc7ec` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc7f0"></a> `00bfc7f0` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bfc7f4"></a> `00bfc7f4` | `b3 90 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc7f8"></a> `00bfc7f8` | `08 00 00 14` | b 0x00bfc818 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc7fc"></a> `00bfc7fc` | `89 00 00 37` | tbnz w9,#0x0,0x00bfc80c | `CONDITIONAL_JUMP`
<a id="insn-00bfc800"></a> `00bfc800` | `09 78 1f 53` | lsl w9,w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfc804"></a> `00bfc804` | `e9 23 00 39` | strb w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc808"></a> `00bfc808` | `03 00 00 14` | b 0x00bfc814 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfc80c"></a> `00bfc80c` | `f5 0f 40 f9` | ldr x21,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc810"></a> `00bfc810` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc814"></a> `00bfc814` | `bf 6a 28 38` | strb wzr,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bfc818"></a> `00bfc818` | `e0 83 c0 3c` | ldur q0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc81c"></a> `00bfc81c` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfc820"></a> `00bfc820` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfc824"></a> `00bfc824` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc828"></a> `00bfc828` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-00bfc82c"></a> `00bfc82c` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfc830"></a> `00bfc830` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfc834"></a> `00bfc834` | `1b 99 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfc838"></a> `00bfc838` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfc83c"></a> `00bfc83c` | `f7 1f 40 f9` | ldr x23,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00bfc840"></a> `00bfc840` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfc844"></a> `00bfc844` | `e8 13 40 fd` | ldr d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfc848"></a> `00bfc848` | `fd fb 42 a9` | ldp x29,x30,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfc84c"></a> `00bfc84c` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bfc850"></a> `00bfc850` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfc854"></a> `00bfc854` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfc6dc`](#insn-00bfc6dc) 範囲 `[['00bfc6dc', '00bfc747']]`
  - `UNCONDITIONAL_JUMP` [`00bfc744`](#insn-00bfc744) → [`00bfc758`](#insn-00bfc758)
- ブロック [`00bfc748`](#insn-00bfc748) 範囲 `[['00bfc748', '00bfc753']]`
  - `FALL_THROUGH` [`00bfc750`](#insn-00bfc750) → [`00bfc754`](#insn-00bfc754)
- ブロック [`00bfc754`](#insn-00bfc754) 範囲 `[['00bfc754', '00bfc757']]`
  - `FALL_THROUGH` [`00bfc754`](#insn-00bfc754) → [`00bfc758`](#insn-00bfc758)
- ブロック [`00bfc758`](#insn-00bfc758) 範囲 `[['00bfc758', '00bfc777']]`
  - `CONDITIONAL_JUMP` [`00bfc774`](#insn-00bfc774) → [`00bfc78c`](#insn-00bfc78c)
  - `FALL_THROUGH` [`00bfc774`](#insn-00bfc774) → [`00bfc778`](#insn-00bfc778)
- ブロック [`00bfc778`](#insn-00bfc778) 範囲 `[['00bfc778', '00bfc783']]`
  - `CONDITIONAL_JUMP` [`00bfc780`](#insn-00bfc780) → [`00bfc7d0`](#insn-00bfc7d0)
  - `FALL_THROUGH` [`00bfc780`](#insn-00bfc780) → [`00bfc784`](#insn-00bfc784)
- ブロック [`00bfc784`](#insn-00bfc784) 範囲 `[['00bfc784', '00bfc78b']]`
  - `UNCONDITIONAL_JUMP` [`00bfc788`](#insn-00bfc788) → [`00bfc790`](#insn-00bfc790)
- ブロック [`00bfc78c`](#insn-00bfc78c) 範囲 `[['00bfc78c', '00bfc78f']]`
  - `FALL_THROUGH` [`00bfc78c`](#insn-00bfc78c) → [`00bfc790`](#insn-00bfc790)
- ブロック [`00bfc790`](#insn-00bfc790) 範囲 `[['00bfc790', '00bfc7ab']]`
  - `CONDITIONAL_JUMP` [`00bfc7a8`](#insn-00bfc7a8) → [`00bfc748`](#insn-00bfc748)
  - `FALL_THROUGH` [`00bfc7a8`](#insn-00bfc7a8) → [`00bfc7ac`](#insn-00bfc7ac)
- ブロック [`00bfc7ac`](#insn-00bfc7ac) 範囲 `[['00bfc7ac', '00bfc7af']]`
  - `CONDITIONAL_JUMP` [`00bfc7ac`](#insn-00bfc7ac) → [`00bfc7c0`](#insn-00bfc7c0)
  - `FALL_THROUGH` [`00bfc7ac`](#insn-00bfc7ac) → [`00bfc7b0`](#insn-00bfc7b0)
- ブロック [`00bfc7b0`](#insn-00bfc7b0) 範囲 `[['00bfc7b0', '00bfc7bf']]`
  - `UNCONDITIONAL_JUMP` [`00bfc7bc`](#insn-00bfc7bc) → [`00bfc7c8`](#insn-00bfc7c8)
- ブロック [`00bfc7c0`](#insn-00bfc7c0) 範囲 `[['00bfc7c0', '00bfc7c7']]`
  - `FALL_THROUGH` [`00bfc7c4`](#insn-00bfc7c4) → [`00bfc7c8`](#insn-00bfc7c8)
- ブロック [`00bfc7c8`](#insn-00bfc7c8) 範囲 `[['00bfc7c8', '00bfc7cf']]`
  - `UNCONDITIONAL_JUMP` [`00bfc7cc`](#insn-00bfc7cc) → [`00bfc754`](#insn-00bfc754)
- ブロック [`00bfc7d0`](#insn-00bfc7d0) 範囲 `[['00bfc7d0', '00bfc7eb']]`
  - `CONDITIONAL_JUMP` [`00bfc7e8`](#insn-00bfc7e8) → [`00bfc7fc`](#insn-00bfc7fc)
  - `FALL_THROUGH` [`00bfc7e8`](#insn-00bfc7e8) → [`00bfc7ec`](#insn-00bfc7ec)
- ブロック [`00bfc7ec`](#insn-00bfc7ec) 範囲 `[['00bfc7ec', '00bfc7fb']]`
  - `UNCONDITIONAL_JUMP` [`00bfc7f8`](#insn-00bfc7f8) → [`00bfc818`](#insn-00bfc818)
- ブロック [`00bfc7fc`](#insn-00bfc7fc) 範囲 `[['00bfc7fc', '00bfc7ff']]`
  - `CONDITIONAL_JUMP` [`00bfc7fc`](#insn-00bfc7fc) → [`00bfc80c`](#insn-00bfc80c)
  - `FALL_THROUGH` [`00bfc7fc`](#insn-00bfc7fc) → [`00bfc800`](#insn-00bfc800)
- ブロック [`00bfc800`](#insn-00bfc800) 範囲 `[['00bfc800', '00bfc80b']]`
  - `UNCONDITIONAL_JUMP` [`00bfc808`](#insn-00bfc808) → [`00bfc814`](#insn-00bfc814)
- ブロック [`00bfc80c`](#insn-00bfc80c) 範囲 `[['00bfc80c', '00bfc813']]`
  - `FALL_THROUGH` [`00bfc810`](#insn-00bfc810) → [`00bfc814`](#insn-00bfc814)
- ブロック [`00bfc814`](#insn-00bfc814) 範囲 `[['00bfc814', '00bfc817']]`
  - `FALL_THROUGH` [`00bfc814`](#insn-00bfc814) → [`00bfc818`](#insn-00bfc818)
- ブロック [`00bfc818`](#insn-00bfc818) 範囲 `[['00bfc818', '00bfc857']]`

## 命令位置別の参照

- [`00bfc6e4`](#insn-00bfc6e4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc6e8`](#insn-00bfc6e8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc6ec`](#insn-00bfc6ec) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc6f0`](#insn-00bfc6f0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc6f4`](#insn-00bfc6f4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc704`](#insn-00bfc704) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc708`](#insn-00bfc708) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc71c`](#insn-00bfc71c) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc720`](#insn-00bfc720) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc724`](#insn-00bfc724) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc744`](#insn-00bfc744) → [`00bfc758`](#insn-00bfc758) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc750`](#insn-00bfc750) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc754`](#insn-00bfc754) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc75c`](#insn-00bfc75c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc768`](#insn-00bfc768) → `002a1b06`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc770`](#insn-00bfc770) → [`00c62d50`](../00c62/00c62d50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d50` · 推定シンボル `None` · 推定型 `None`
- [`00bfc774`](#insn-00bfc774) → [`00bfc78c`](#insn-00bfc78c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc780`](#insn-00bfc780) → [`00bfc7d0`](#insn-00bfc7d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc788`](#insn-00bfc788) → [`00bfc790`](#insn-00bfc790) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc790`](#insn-00bfc790) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc794`](#insn-00bfc794) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7a8`](#insn-00bfc7a8) → [`00bfc748`](#insn-00bfc748) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7ac`](#insn-00bfc7ac) → [`00bfc7c0`](#insn-00bfc7c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7b4`](#insn-00bfc7b4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7bc`](#insn-00bfc7bc) → [`00bfc7c8`](#insn-00bfc7c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7c0`](#insn-00bfc7c0) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7c4`](#insn-00bfc7c4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7cc`](#insn-00bfc7cc) → [`00bfc754`](#insn-00bfc754) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7d0`](#insn-00bfc7d0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7d4`](#insn-00bfc7d4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7e8`](#insn-00bfc7e8) → [`00bfc7fc`](#insn-00bfc7fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7f4`](#insn-00bfc7f4) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7f8`](#insn-00bfc7f8) → [`00bfc818`](#insn-00bfc818) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc7fc`](#insn-00bfc7fc) → [`00bfc80c`](#insn-00bfc80c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc804`](#insn-00bfc804) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc808`](#insn-00bfc808) → [`00bfc814`](#insn-00bfc814) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc80c`](#insn-00bfc80c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc810`](#insn-00bfc810) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc818`](#insn-00bfc818) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc81c`](#insn-00bfc81c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc824`](#insn-00bfc824) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc830`](#insn-00bfc830) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc834`](#insn-00bfc834) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfc838`](#insn-00bfc838) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc83c`](#insn-00bfc83c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc840`](#insn-00bfc840) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc844`](#insn-00bfc844) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfc848`](#insn-00bfc848) → `Stack[-0x38]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfc6e4`](#insn-00bfc6e4)

~~~json
{
  "source": "00bfc6e4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc6e8`](#insn-00bfc6e8)

~~~json
{
  "source": "00bfc6e8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc6ec`](#insn-00bfc6ec)

~~~json
{
  "source": "00bfc6ec",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc6f0`](#insn-00bfc6f0)

~~~json
{
  "source": "00bfc6f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc6f4`](#insn-00bfc6f4)

~~~json
{
  "source": "00bfc6f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc704`](#insn-00bfc704)

~~~json
{
  "source": "00bfc704",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc708`](#insn-00bfc708)

~~~json
{
  "source": "00bfc708",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc71c`](#insn-00bfc71c)

~~~json
{
  "source": "00bfc71c",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc720`](#insn-00bfc720)

~~~json
{
  "source": "00bfc720",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc724`](#insn-00bfc724)

~~~json
{
  "source": "00bfc724",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc744`](#insn-00bfc744)

~~~json
{
  "source": "00bfc744",
  "target": "00bfc758",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc750`](#insn-00bfc750)

~~~json
{
  "source": "00bfc750",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc754`](#insn-00bfc754)

~~~json
{
  "source": "00bfc754",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc75c`](#insn-00bfc75c)

~~~json
{
  "source": "00bfc75c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc768`](#insn-00bfc768)

~~~json
{
  "source": "00bfc768",
  "target": "002a1b06",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc770`](#insn-00bfc770)

~~~json
{
  "source": "00bfc770",
  "target": "00c62d50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc774`](#insn-00bfc774)

~~~json
{
  "source": "00bfc774",
  "target": "00bfc78c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc780`](#insn-00bfc780)

~~~json
{
  "source": "00bfc780",
  "target": "00bfc7d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc788`](#insn-00bfc788)

~~~json
{
  "source": "00bfc788",
  "target": "00bfc790",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc790`](#insn-00bfc790)

~~~json
{
  "source": "00bfc790",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc794`](#insn-00bfc794)

~~~json
{
  "source": "00bfc794",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7a8`](#insn-00bfc7a8)

~~~json
{
  "source": "00bfc7a8",
  "target": "00bfc748",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7ac`](#insn-00bfc7ac)

~~~json
{
  "source": "00bfc7ac",
  "target": "00bfc7c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7b4`](#insn-00bfc7b4)

~~~json
{
  "source": "00bfc7b4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7bc`](#insn-00bfc7bc)

~~~json
{
  "source": "00bfc7bc",
  "target": "00bfc7c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7c0`](#insn-00bfc7c0)

~~~json
{
  "source": "00bfc7c0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7c4`](#insn-00bfc7c4)

~~~json
{
  "source": "00bfc7c4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7cc`](#insn-00bfc7cc)

~~~json
{
  "source": "00bfc7cc",
  "target": "00bfc754",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7d0`](#insn-00bfc7d0)

~~~json
{
  "source": "00bfc7d0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7d4`](#insn-00bfc7d4)

~~~json
{
  "source": "00bfc7d4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7e8`](#insn-00bfc7e8)

~~~json
{
  "source": "00bfc7e8",
  "target": "00bfc7fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7f4`](#insn-00bfc7f4)

~~~json
{
  "source": "00bfc7f4",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc7f8`](#insn-00bfc7f8)

~~~json
{
  "source": "00bfc7f8",
  "target": "00bfc818",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc7fc`](#insn-00bfc7fc)

~~~json
{
  "source": "00bfc7fc",
  "target": "00bfc80c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc804`](#insn-00bfc804)

~~~json
{
  "source": "00bfc804",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc808`](#insn-00bfc808)

~~~json
{
  "source": "00bfc808",
  "target": "00bfc814",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc80c`](#insn-00bfc80c)

~~~json
{
  "source": "00bfc80c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc810`](#insn-00bfc810)

~~~json
{
  "source": "00bfc810",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc818`](#insn-00bfc818)

~~~json
{
  "source": "00bfc818",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc81c`](#insn-00bfc81c)

~~~json
{
  "source": "00bfc81c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc824`](#insn-00bfc824)

~~~json
{
  "source": "00bfc824",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc830`](#insn-00bfc830)

~~~json
{
  "source": "00bfc830",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc834`](#insn-00bfc834)

~~~json
{
  "source": "00bfc834",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfc838`](#insn-00bfc838)

~~~json
{
  "source": "00bfc838",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc83c`](#insn-00bfc83c)

~~~json
{
  "source": "00bfc83c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc840`](#insn-00bfc840)

~~~json
{
  "source": "00bfc840",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc844`](#insn-00bfc844)

~~~json
{
  "source": "00bfc844",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfc848`](#insn-00bfc848)

~~~json
{
  "source": "00bfc848",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

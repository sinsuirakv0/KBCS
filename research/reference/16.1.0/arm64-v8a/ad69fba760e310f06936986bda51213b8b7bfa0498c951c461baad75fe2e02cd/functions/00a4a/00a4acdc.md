# 00a4acdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a47b34`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47b34.md) · 移動量 `+0x31a8`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0022.md#compare-cce0fcc1326a450366aac0030b77a43e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a4acdc",
  "name": "FUN_00a4acdc",
  "size": 260,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dfaf59c47d3fa54a18a7c0d0108dfb0296d572d8b12c87869e22a35bca23ae26",
  "source_text_sha256": "dfaf59c47d3fa54a18a7c0d0108dfb0296d572d8b12c87869e22a35bca23ae26",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a4acdc",
        "00a4addf"
      ]
    ],
    "bytes_sha256": "20db03047e7c5d844295e0a81e17c2395b7f63667ac7227922ce4fefa1643c3d",
    "instruction_count": 65,
    "instruction_bytes": 260,
    "body_bytes": 260,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005c6f84](../005c6/005c6f84.md)
- [005cb528](../005cb/005cb528.md)
- [00600cc4](../00600/00600cc4.md)
- [00608920](../00608/00608920.md)
- [00608f30](../00608/00608f30.md)
- [0062d4bc](../0062d/0062d4bc.md)
- [006305e8](../00630/006305e8.md)
- [006360d4](../00636/006360d4.md)
- [00645544](../00645/00645544.md)
- [0065b1f8](../0065b/0065b1f8.md)
- [0065c2e8](../0065c/0065c2e8.md)
- [0065d18c](../0065d/0065d18c.md)
- [0065e278](../0065e/0065e278.md)
- [0068d280](../0068d/0068d280.md)
- [0068ea60](../0068e/0068ea60.md)
- [00691a28](../00691/00691a28.md)
- [00692b38](../00692/00692b38.md)
- [006932f0](../00693/006932f0.md)
- [006a9910](../006a9/006a9910.md)
- [006d0180](../006d0/006d0180.md)
- [006d3138](../006d3/006d3138.md)
- [006d3444](../006d3/006d3444.md)
- [006d44dc](../006d4/006d44dc.md)
- [006f3b6c](../006f3/006f3b6c.md)
- [00788a84](../00788/00788a84.md)
- [00788ea4](../00788/00788ea4.md)
- [0078936c](../00789/0078936c.md)
- [0079289c](../00792/0079289c.md)
- [007c19e0](../007c1/007c19e0.md)
- [007cd6ac](../007cd/007cd6ac.md)
- [007cdfcc](../007cd/007cdfcc.md)
- [007ce488](../007ce/007ce488.md)
- [007cea28](../007ce/007cea28.md)
- [007d0e38](../007d0/007d0e38.md)
- [007f3ce0](../007f3/007f3ce0.md)
- [0082a98c](../0082a/0082a98c.md)
- [0082f11c](../0082f/0082f11c.md)
- [0082f684](../0082f/0082f684.md)
- [008c164c](../008c1/008c164c.md)
- [008c8d50](../008c8/008c8d50.md)
- [008d59fc](../008d5/008d59fc.md)
- [008e6ef0](../008e6/008e6ef0.md)
- [0092c46c](../0092c/0092c46c.md)
- [0092e954](../0092e/0092e954.md)
- [0093281c](../00932/0093281c.md)
- [009398f8](../00939/009398f8.md)
- [0098995c](../00989/0098995c.md)
- [009fc244](../009fc/009fc244.md)
- [009fe350](../009fe/009fe350.md)
- [009ff048](../009ff/009ff048.md)
- [009ff8cc](../009ff/009ff8cc.md)
- [00a65e44](../00a65/00a65e44.md)
- [00a743cc](../00a74/00a743cc.md)
- [00a77b70](../00a77/00a77b70.md)
- [00a8e1c0](../00a8e/00a8e1c0.md)
- [00a8ea7c](../00a8e/00a8ea7c.md)
- [00a96448](../00a96/00a96448.md)
- [00ace134](../00ace/00ace134.md)
- [00ace5a8](../00ace/00ace5a8.md)
- [00ad4fa0](../00ad4/00ad4fa0.md)
- [00af2420](../00af2/00af2420.md)
- [00af378c](../00af3/00af378c.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [00a4bff4](../00a4b/00a4bff4.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1642 bytes

~~~c

long FUN_00a4acdc(long param_1,long *param_2)

{
  ulong uVar1;
  long *plVar2;
  void *__src;
  long lVar3;
  size_t __n;
  long lVar4;
  ulong uVar5;
  long lVar6;
  ulong uVar7;
  void *__dest;
  long *plVar8;
  
  *(long *)(*param_2 + 0x48) = param_1;
  plVar2 = *(long **)(param_1 + 0x58);
  if (plVar2 < *(long **)(param_1 + 0x60)) {
    lVar4 = *param_2;
    *param_2 = 0;
    plVar8 = plVar2 + 1;
    *plVar2 = lVar4;
  }
  else {
    lVar4 = (long)plVar2 - *(long *)(param_1 + 0x50) >> 3;
    uVar1 = lVar4 + 1;
    if (uVar1 >> 0x3d != 0) {
      FUN_00a4bff4(param_1 + 0x50);
LAB_00a4addc:
                    /* WARNING: Subroutine does not return */
      FUN_00443460();
    }
    uVar5 = (long)*(long **)(param_1 + 0x60) - *(long *)(param_1 + 0x50);
    uVar7 = (long)uVar5 >> 2;
    if (uVar7 <= uVar1) {
      uVar7 = uVar1;
    }
    if (0x7ffffffffffffff7 < uVar5) {
      uVar7 = 0x1fffffffffffffff;
    }
    if (uVar7 == 0) {
      lVar3 = 0;
    }
    else {
      if (uVar7 >> 0x3d != 0) goto LAB_00a4addc;
      lVar3 = _Znwm(uVar7 << 3);
    }
    lVar6 = *param_2;
    *param_2 = 0;
    plVar2 = (long *)(lVar3 + lVar4 * 8);
    __src = *(void **)(param_1 + 0x50);
    lVar4 = *(long *)(param_1 + 0x58);
    plVar8 = plVar2 + 1;
    *plVar2 = lVar6;
    __n = lVar4 - (long)__src;
    __dest = (void *)((long)plVar2 - __n);
    memcpy(__dest,__src,__n);
    *(void **)(param_1 + 0x50) = __dest;
    *(long **)(param_1 + 0x58) = plVar8;
    *(ulong *)(param_1 + 0x60) = lVar3 + uVar7 * 8;
    if (__src != (void *)0x0) {
      _ZdlPv(__src);
    }
  }
  *(long **)(param_1 + 0x58) = plVar8;
  return plVar8[-1];
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a4acdc"></a> `00a4acdc` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00a4ace0"></a> `00a4ace0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a4ace4"></a> `00a4ace4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a4ace8"></a> `00a4ace8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a4acec"></a> `00a4acec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a4acf0"></a> `00a4acf0` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00a4acf4"></a> `00a4acf4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a4acf8"></a> `00a4acf8` | `00 25 00 f9` | str x0,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00a4acfc"></a> `00a4acfc` | `16 a0 45 a9` | ldp x22,x8,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00a4ad00"></a> `00a4ad00` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00a4ad04"></a> `00a4ad04` | `a2 00 00 54` | b.cs 0x00a4ad18 | `CONDITIONAL_JUMP`
<a id="insn-00a4ad08"></a> `00a4ad08` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00a4ad0c"></a> `00a4ad0c` | `3f 00 00 f9` | str xzr,[x1] | `FALL_THROUGH`
<a id="insn-00a4ad10"></a> `00a4ad10` | `c8 86 00 f8` | str x8,[x22], #0x8 | `FALL_THROUGH`
<a id="insn-00a4ad14"></a> `00a4ad14` | `29 00 00 14` | b 0x00a4adb8 | `UNCONDITIONAL_JUMP`
<a id="insn-00a4ad18"></a> `00a4ad18` | `6a 02 45 f8` | ldur x10,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00a4ad1c"></a> `00a4ad1c` | `c9 02 0a cb` | sub x9,x22,x10 | `FALL_THROUGH`
<a id="insn-00a4ad20"></a> `00a4ad20` | `34 fd 43 93` | asr x20,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00a4ad24"></a> `00a4ad24` | `89 06 00 91` | add x9,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00a4ad28"></a> `00a4ad28` | `2b fd 7d d3` | lsr x11,x9,#0x3d | `FALL_THROUGH`
<a id="insn-00a4ad2c"></a> `00a4ad2c` | `4b 05 00 b5` | cbnz x11,0x00a4add4 | `CONDITIONAL_JUMP`
<a id="insn-00a4ad30"></a> `00a4ad30` | `08 01 0a cb` | sub x8,x8,x10 | `FALL_THROUGH`
<a id="insn-00a4ad34"></a> `00a4ad34` | `eb ef 7d b2` | orr x11,xzr,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-00a4ad38"></a> `00a4ad38` | `0a fd 42 93` | asr x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00a4ad3c"></a> `00a4ad3c` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00a4ad40"></a> `00a4ad40` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00a4ad44"></a> `00a4ad44` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00a4ad48"></a> `00a4ad48` | `08 00 fc 92` | mov x8,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00a4ad4c"></a> `00a4ad4c` | `35 31 88 9a` | csel x21,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00a4ad50"></a> `00a4ad50` | `15 01 00 b4` | cbz x21,0x00a4ad70 | `CONDITIONAL_JUMP`
<a id="insn-00a4ad54"></a> `00a4ad54` | `a8 fe 7d d3` | lsr x8,x21,#0x3d | `FALL_THROUGH`
<a id="insn-00a4ad58"></a> `00a4ad58` | `28 04 00 b5` | cbnz x8,0x00a4addc | `CONDITIONAL_JUMP`
<a id="insn-00a4ad5c"></a> `00a4ad5c` | `a0 f2 7d d3` | lsl x0,x21,#0x3 | `FALL_THROUGH`
<a id="insn-00a4ad60"></a> `00a4ad60` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00a4ad64"></a> `00a4ad64` | `5f 47 08 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00a4ad68"></a> `00a4ad68` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00a4ad6c"></a> `00a4ad6c` | `02 00 00 14` | b 0x00a4ad74 | `UNCONDITIONAL_JUMP`
<a id="insn-00a4ad70"></a> `00a4ad70` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00a4ad74"></a> `00a4ad74` | `28 00 40 f9` | ldr x8,[x1] | `FALL_THROUGH`
<a id="insn-00a4ad78"></a> `00a4ad78` | `3f 00 00 f9` | str xzr,[x1] | `FALL_THROUGH`
<a id="insn-00a4ad7c"></a> `00a4ad7c` | `09 0c 14 8b` | add x9,x0,x20, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00a4ad80"></a> `00a4ad80` | `74 2a 45 a9` | ldp x20,x10,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00a4ad84"></a> `00a4ad84` | `17 0c 15 8b` | add x23,x0,x21, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00a4ad88"></a> `00a4ad88` | `f6 03 09 aa` | mov x22,x9 | `FALL_THROUGH`
<a id="insn-00a4ad8c"></a> `00a4ad8c` | `c8 86 00 f8` | str x8,[x22], #0x8 | `FALL_THROUGH`
<a id="insn-00a4ad90"></a> `00a4ad90` | `42 01 14 cb` | sub x2,x10,x20 | `FALL_THROUGH`
<a id="insn-00a4ad94"></a> `00a4ad94` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00a4ad98"></a> `00a4ad98` | `35 01 02 cb` | sub x21,x9,x2 | `FALL_THROUGH`
<a id="insn-00a4ad9c"></a> `00a4ad9c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00a4ada0"></a> `00a4ada0` | `ac 47 08 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00a4ada4"></a> `00a4ada4` | `75 5a 05 a9` | stp x21,x22,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00a4ada8"></a> `00a4ada8` | `77 32 00 f9` | str x23,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00a4adac"></a> `00a4adac` | `74 00 00 b4` | cbz x20,0x00a4adb8 | `CONDITIONAL_JUMP`
<a id="insn-00a4adb0"></a> `00a4adb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a4adb4"></a> `00a4adb4` | `53 47 08 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a4adb8"></a> `00a4adb8` | `76 2e 00 f9` | str x22,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00a4adbc"></a> `00a4adbc` | `c0 82 5f f8` | ldur x0,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00a4adc0"></a> `00a4adc0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a4adc4"></a> `00a4adc4` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a4adc8"></a> `00a4adc8` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a4adcc"></a> `00a4adcc` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00a4add0"></a> `00a4add0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a4add4"></a> `00a4add4` | `60 42 01 91` | add x0,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00a4add8"></a> `00a4add8` | `87 04 00 94` | bl 0x00a4bff4 | `UNCONDITIONAL_CALL`
<a id="insn-00a4addc"></a> `00a4addc` | `a1 e1 e7 97` | bl 0x00443460 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a4acdc`](#insn-00a4acdc) 範囲 `[['00a4acdc', '00a4ad07']]`
  - `CONDITIONAL_JUMP` [`00a4ad04`](#insn-00a4ad04) → [`00a4ad18`](#insn-00a4ad18)
  - `FALL_THROUGH` [`00a4ad04`](#insn-00a4ad04) → [`00a4ad08`](#insn-00a4ad08)
- ブロック [`00a4ad08`](#insn-00a4ad08) 範囲 `[['00a4ad08', '00a4ad17']]`
  - `UNCONDITIONAL_JUMP` [`00a4ad14`](#insn-00a4ad14) → [`00a4adb8`](#insn-00a4adb8)
- ブロック [`00a4ad18`](#insn-00a4ad18) 範囲 `[['00a4ad18', '00a4ad2f']]`
  - `CONDITIONAL_JUMP` [`00a4ad2c`](#insn-00a4ad2c) → [`00a4add4`](#insn-00a4add4)
  - `FALL_THROUGH` [`00a4ad2c`](#insn-00a4ad2c) → [`00a4ad30`](#insn-00a4ad30)
- ブロック [`00a4ad30`](#insn-00a4ad30) 範囲 `[['00a4ad30', '00a4ad53']]`
  - `CONDITIONAL_JUMP` [`00a4ad50`](#insn-00a4ad50) → [`00a4ad70`](#insn-00a4ad70)
  - `FALL_THROUGH` [`00a4ad50`](#insn-00a4ad50) → [`00a4ad54`](#insn-00a4ad54)
- ブロック [`00a4ad54`](#insn-00a4ad54) 範囲 `[['00a4ad54', '00a4ad5b']]`
  - `CONDITIONAL_JUMP` [`00a4ad58`](#insn-00a4ad58) → [`00a4addc`](#insn-00a4addc)
  - `FALL_THROUGH` [`00a4ad58`](#insn-00a4ad58) → [`00a4ad5c`](#insn-00a4ad5c)
- ブロック [`00a4ad5c`](#insn-00a4ad5c) 範囲 `[['00a4ad5c', '00a4ad6f']]`
  - `UNCONDITIONAL_JUMP` [`00a4ad6c`](#insn-00a4ad6c) → [`00a4ad74`](#insn-00a4ad74)
- ブロック [`00a4ad70`](#insn-00a4ad70) 範囲 `[['00a4ad70', '00a4ad73']]`
  - `FALL_THROUGH` [`00a4ad70`](#insn-00a4ad70) → [`00a4ad74`](#insn-00a4ad74)
- ブロック [`00a4ad74`](#insn-00a4ad74) 範囲 `[['00a4ad74', '00a4adaf']]`
  - `CONDITIONAL_JUMP` [`00a4adac`](#insn-00a4adac) → [`00a4adb8`](#insn-00a4adb8)
  - `FALL_THROUGH` [`00a4adac`](#insn-00a4adac) → [`00a4adb0`](#insn-00a4adb0)
- ブロック [`00a4adb0`](#insn-00a4adb0) 範囲 `[['00a4adb0', '00a4adb7']]`
  - `FALL_THROUGH` [`00a4adb4`](#insn-00a4adb4) → [`00a4adb8`](#insn-00a4adb8)
- ブロック [`00a4adb8`](#insn-00a4adb8) 範囲 `[['00a4adb8', '00a4add3']]`
- ブロック [`00a4add4`](#insn-00a4add4) 範囲 `[['00a4add4', '00a4addb']]`
  - `FALL_THROUGH` [`00a4add8`](#insn-00a4add8) → [`00a4addc`](#insn-00a4addc)
- ブロック [`00a4addc`](#insn-00a4addc) 範囲 `[['00a4addc', '00a4addf']]`

## 命令位置別の参照

- [`00a4acdc`](#insn-00a4acdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ace0`](#insn-00a4ace0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ace4`](#insn-00a4ace4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ace8`](#insn-00a4ace8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad04`](#insn-00a4ad04) → [`00a4ad18`](#insn-00a4ad18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad14`](#insn-00a4ad14) → [`00a4adb8`](#insn-00a4adb8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad2c`](#insn-00a4ad2c) → [`00a4add4`](#insn-00a4add4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad50`](#insn-00a4ad50) → [`00a4ad70`](#insn-00a4ad70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad58`](#insn-00a4ad58) → [`00a4addc`](#insn-00a4addc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad64`](#insn-00a4ad64) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00a4ad6c`](#insn-00a4ad6c) → [`00a4ad74`](#insn-00a4ad74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4ada0`](#insn-00a4ada0) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00a4adac`](#insn-00a4adac) → [`00a4adb8`](#insn-00a4adb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4adb4`](#insn-00a4adb4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a4adc0`](#insn-00a4adc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4adc4`](#insn-00a4adc4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4adc8`](#insn-00a4adc8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4adcc`](#insn-00a4adcc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a4add8`](#insn-00a4add8) → [`00a4bff4`](../00a4b/00a4bff4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4bff4` · 推定シンボル `None` · 推定型 `None`
- [`00a4addc`](#insn-00a4addc) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a4acdc`](#insn-00a4acdc)

~~~json
{
  "source": "00a4acdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ace0`](#insn-00a4ace0)

~~~json
{
  "source": "00a4ace0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ace4`](#insn-00a4ace4)

~~~json
{
  "source": "00a4ace4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ace8`](#insn-00a4ace8)

~~~json
{
  "source": "00a4ace8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad04`](#insn-00a4ad04)

~~~json
{
  "source": "00a4ad04",
  "target": "00a4ad18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad14`](#insn-00a4ad14)

~~~json
{
  "source": "00a4ad14",
  "target": "00a4adb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad2c`](#insn-00a4ad2c)

~~~json
{
  "source": "00a4ad2c",
  "target": "00a4add4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad50`](#insn-00a4ad50)

~~~json
{
  "source": "00a4ad50",
  "target": "00a4ad70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad58`](#insn-00a4ad58)

~~~json
{
  "source": "00a4ad58",
  "target": "00a4addc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ad64`](#insn-00a4ad64)

~~~json
{
  "source": "00a4ad64",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a4ad6c`](#insn-00a4ad6c)

~~~json
{
  "source": "00a4ad6c",
  "target": "00a4ad74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4ada0`](#insn-00a4ada0)

~~~json
{
  "source": "00a4ada0",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a4adac`](#insn-00a4adac)

~~~json
{
  "source": "00a4adac",
  "target": "00a4adb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4adb4`](#insn-00a4adb4)

~~~json
{
  "source": "00a4adb4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a4adc0`](#insn-00a4adc0)

~~~json
{
  "source": "00a4adc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4adc4`](#insn-00a4adc4)

~~~json
{
  "source": "00a4adc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4adc8`](#insn-00a4adc8)

~~~json
{
  "source": "00a4adc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4adcc`](#insn-00a4adcc)

~~~json
{
  "source": "00a4adcc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a4add8`](#insn-00a4add8)

~~~json
{
  "source": "00a4add8",
  "target": "00a4bff4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a4addc`](#insn-00a4addc)

~~~json
{
  "source": "00a4addc",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~

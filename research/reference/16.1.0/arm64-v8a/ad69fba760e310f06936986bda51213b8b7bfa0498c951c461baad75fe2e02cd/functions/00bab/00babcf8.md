# 00babcf8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba83bc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-6bd96be5351fb15c919d4cf8d3333368)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00babcf8",
  "name": "_ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_",
  "size": 312,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3a6fe0ca6f031701d42cc78b55d6a6c09d53d8cc6f4236c328674aedb1ddfbff",
  "source_text_sha256": "3a6fe0ca6f031701d42cc78b55d6a6c09d53d8cc6f4236c328674aedb1ddfbff",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00babcf8",
        "00babe2f"
      ]
    ],
    "bytes_sha256": "e34e48cfe82da05ec531823fe5c9746294ce71afc5cf5adaa3b384ce48597dcc",
    "instruction_count": 78,
    "instruction_bytes": 312,
    "body_bytes": 312,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61910](../00c61/00c61910.md)

## 呼び出し先

- [00c5cb90](../00c5c/00c5cb90.md)
- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1887 bytes

~~~c

void _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EESA_SA_EEvT0_SB_T1_SC_T2_T_
               (uint *param_1,uint *param_2,uint *param_3,uint *param_4,uint *param_5,long *param_6)

{
  long lVar1;
  uint *puVar2;
  uint *puVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  bool bVar9;
  int iVar10;
  int *piVar11;
  int *piVar12;
  
  while( true ) {
    if (param_1 == param_2) {
                    /* catch() { ... } // from try @ 00baba38 with catch @ 00babe14 */
      return;
    }
    if (param_3 == param_4) break;
    uVar5 = *param_3;
    uVar6 = *param_1;
    lVar1 = *(long *)(*param_6 + 0x38) + *(long *)(*param_6 + 0x28);
    piVar12 = (int *)(lVar1 - (ulong)uVar5);
    piVar11 = (int *)(lVar1 - (ulong)uVar6);
    puVar2 = (uint *)((long)piVar12 + (ulong)*(ushort *)((long)piVar12 + (4 - (long)*piVar12)));
    puVar3 = (uint *)((long)piVar11 + (ulong)*(ushort *)((long)piVar11 + (4 - (long)*piVar11)));
    puVar2 = (uint *)((long)puVar2 + (ulong)*puVar2);
    puVar3 = (uint *)((long)puVar3 + (ulong)*puVar3);
    uVar7 = *puVar2;
    uVar8 = *puVar3;
    uVar4 = uVar8;
    if (uVar7 <= uVar8) {
      uVar4 = uVar7;
    }
    iVar10 = memcmp(puVar2 + 1,puVar3 + 1,(ulong)uVar4);
    bVar9 = uVar7 < uVar8;
    if (iVar10 != 0) {
      bVar9 = iVar10 < 0;
    }
    if (bVar9) {
      *param_5 = uVar5;
      param_3 = param_3 + 1;
    }
    else {
      param_1 = param_1 + 1;
      *param_5 = uVar6;
    }
    param_5 = param_5 + 1;
  }
  if ((long)param_2 - (long)param_1 == 0) {
    return;
  }
                    /* catch() { ... } // from try @ 00babcdc with catch @ 00babdf8 */
                    /* catch() { ... } // from try @ 00baba68 with catch @ 00babe0c */
  memmove(param_5,param_1,(long)param_2 - (long)param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00babcf8"></a> `00babcf8` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00babcfc"></a> `00babcfc` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00babd00"></a> `00babd00` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00babd04"></a> `00babd04` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00babd08"></a> `00babd08` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00babd0c"></a> `00babd0c` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00babd10"></a> `00babd10` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00babd14"></a> `00babd14` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00babd18"></a> `00babd18` | `e0 07 00 54` | b.eq 0x00babe14 | `CONDITIONAL_JUMP`
<a id="insn-00babd1c"></a> `00babd1c` | `f5 03 05 aa` | mov x21,x5 | `FALL_THROUGH`
<a id="insn-00babd20"></a> `00babd20` | `f3 03 04 aa` | mov x19,x4 | `FALL_THROUGH`
<a id="insn-00babd24"></a> `00babd24` | `f6 03 03 aa` | mov x22,x3 | `FALL_THROUGH`
<a id="insn-00babd28"></a> `00babd28` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00babd2c"></a> `00babd2c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00babd30"></a> `00babd30` | `f8 03 02 aa` | mov x24,x2 | `FALL_THROUGH`
<a id="insn-00babd34"></a> `00babd34` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00babd38"></a> `00babd38` | `21 01 00 54` | b.ne 0x00babd5c | `CONDITIONAL_JUMP`
<a id="insn-00babd3c"></a> `00babd3c` | `2b 00 00 14` | b 0x00babde8 | `UNCONDITIONAL_JUMP`
<a id="insn-00babd40"></a> `00babd40` | `94 12 00 91` | add x20,x20,#0x4 | `FALL_THROUGH`
<a id="insn-00babd44"></a> `00babd44` | `7a 02 00 b9` | str w26,[x19] | `FALL_THROUGH`
<a id="insn-00babd48"></a> `00babd48` | `9f 02 17 eb` | cmp x20,x23 | `FALL_THROUGH`
<a id="insn-00babd4c"></a> `00babd4c` | `73 12 00 91` | add x19,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00babd50"></a> `00babd50` | `20 06 00 54` | b.eq 0x00babe14 | `CONDITIONAL_JUMP`
<a id="insn-00babd54"></a> `00babd54` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00babd58"></a> `00babd58` | `80 04 00 54` | b.eq 0x00babde8 | `CONDITIONAL_JUMP`
<a id="insn-00babd5c"></a> `00babd5c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00babd60"></a> `00babd60` | `19 03 40 b9` | ldr w25,[x24] | `FALL_THROUGH`
<a id="insn-00babd64"></a> `00babd64` | `9a 02 40 b9` | ldr w26,[x20] | `FALL_THROUGH`
<a id="insn-00babd68"></a> `00babd68` | `09 1d 40 f9` | ldr x9,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00babd6c"></a> `00babd6c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00babd70"></a> `00babd70` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00babd74"></a> `00babd74` | `09 01 19 cb` | sub x9,x8,x25 | `FALL_THROUGH`
<a id="insn-00babd78"></a> `00babd78` | `08 01 1a cb` | sub x8,x8,x26 | `FALL_THROUGH`
<a id="insn-00babd7c"></a> `00babd7c` | `2a 01 80 b9` | ldrsw x10,[x9] | `FALL_THROUGH`
<a id="insn-00babd80"></a> `00babd80` | `0b 01 80 b9` | ldrsw x11,[x8] | `FALL_THROUGH`
<a id="insn-00babd84"></a> `00babd84` | `2a 01 0a cb` | sub x10,x9,x10 | `FALL_THROUGH`
<a id="insn-00babd88"></a> `00babd88` | `0b 01 0b cb` | sub x11,x8,x11 | `FALL_THROUGH`
<a id="insn-00babd8c"></a> `00babd8c` | `4a 09 40 79` | ldrh w10,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-00babd90"></a> `00babd90` | `6b 09 40 79` | ldrh w11,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-00babd94"></a> `00babd94` | `29 01 0a 8b` | add x9,x9,x10 | `FALL_THROUGH`
<a id="insn-00babd98"></a> `00babd98` | `08 01 0b 8b` | add x8,x8,x11 | `FALL_THROUGH`
<a id="insn-00babd9c"></a> `00babd9c` | `2a 01 40 b9` | ldr w10,[x9] | `FALL_THROUGH`
<a id="insn-00babda0"></a> `00babda0` | `0b 01 40 b9` | ldr w11,[x8] | `FALL_THROUGH`
<a id="insn-00babda4"></a> `00babda4` | `20 01 0a 8b` | add x0,x9,x10 | `FALL_THROUGH`
<a id="insn-00babda8"></a> `00babda8` | `01 01 0b 8b` | add x1,x8,x11 | `FALL_THROUGH`
<a id="insn-00babdac"></a> `00babdac` | `1b 44 40 b8` | ldr w27,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00babdb0"></a> `00babdb0` | `3c 44 40 b8` | ldr w28,[x1], #0x4 | `FALL_THROUGH`
<a id="insn-00babdb4"></a> `00babdb4` | `9f 03 1b 6b` | cmp w28,w27 | `FALL_THROUGH`
<a id="insn-00babdb8"></a> `00babdb8` | `82 33 9b 1a` | csel w2,w28,w27,cc | `FALL_THROUGH`
<a id="insn-00babdbc"></a> `00babdbc` | `b9 c3 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00babdc0"></a> `00babdc0` | `7f 03 1c 6b` | cmp w27,w28 | `FALL_THROUGH`
<a id="insn-00babdc4"></a> `00babdc4` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00babdc8"></a> `00babdc8` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00babdcc"></a> `00babdcc` | `e9 a7 9f 1a` | cset w9,lt | `FALL_THROUGH`
<a id="insn-00babdd0"></a> `00babdd0` | `08 01 89 1a` | csel w8,w8,w9,eq | `FALL_THROUGH`
<a id="insn-00babdd4"></a> `00babdd4` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00babdd8"></a> `00babdd8` | `41 fb ff 54` | b.ne 0x00babd40 | `CONDITIONAL_JUMP`
<a id="insn-00babddc"></a> `00babddc` | `79 02 00 b9` | str w25,[x19] | `FALL_THROUGH`
<a id="insn-00babde0"></a> `00babde0` | `18 13 00 91` | add x24,x24,#0x4 | `FALL_THROUGH`
<a id="insn-00babde4"></a> `00babde4` | `d9 ff ff 17` | b 0x00babd48 | `UNCONDITIONAL_JUMP`
<a id="insn-00babde8"></a> `00babde8` | `e2 02 14 eb` | subs x2,x23,x20 | `FALL_THROUGH`
<a id="insn-00babdec"></a> `00babdec` | `40 01 00 54` | b.eq 0x00babe14 | `CONDITIONAL_JUMP`
<a id="insn-00babdf0"></a> `00babdf0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00babdf4"></a> `00babdf4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00babdf8"></a> `00babdf8` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00babdfc"></a> `00babdfc` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00babe00"></a> `00babe00` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00babe04"></a> `00babe04` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00babe08"></a> `00babe08` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00babe0c"></a> `00babe0c` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00babe10"></a> `00babe10` | `60 c3 02 14` | b 0x00c5cb90 | `CALL_TERMINATOR`
<a id="insn-00babe14"></a> `00babe14` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00babe18"></a> `00babe18` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00babe1c"></a> `00babe1c` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00babe20"></a> `00babe20` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00babe24"></a> `00babe24` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00babe28"></a> `00babe28` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00babe2c"></a> `00babe2c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00babcf8`](#insn-00babcf8) 範囲 `[['00babcf8', '00babd1b']]`
  - `CONDITIONAL_JUMP` [`00babd18`](#insn-00babd18) → [`00babe14`](#insn-00babe14)
  - `FALL_THROUGH` [`00babd18`](#insn-00babd18) → [`00babd1c`](#insn-00babd1c)
- ブロック [`00babd1c`](#insn-00babd1c) 範囲 `[['00babd1c', '00babd3b']]`
  - `CONDITIONAL_JUMP` [`00babd38`](#insn-00babd38) → [`00babd5c`](#insn-00babd5c)
  - `FALL_THROUGH` [`00babd38`](#insn-00babd38) → [`00babd3c`](#insn-00babd3c)
- ブロック [`00babd3c`](#insn-00babd3c) 範囲 `[['00babd3c', '00babd3f']]`
  - `UNCONDITIONAL_JUMP` [`00babd3c`](#insn-00babd3c) → [`00babde8`](#insn-00babde8)
- ブロック [`00babd40`](#insn-00babd40) 範囲 `[['00babd40', '00babd47']]`
  - `FALL_THROUGH` [`00babd44`](#insn-00babd44) → [`00babd48`](#insn-00babd48)
- ブロック [`00babd48`](#insn-00babd48) 範囲 `[['00babd48', '00babd53']]`
  - `CONDITIONAL_JUMP` [`00babd50`](#insn-00babd50) → [`00babe14`](#insn-00babe14)
  - `FALL_THROUGH` [`00babd50`](#insn-00babd50) → [`00babd54`](#insn-00babd54)
- ブロック [`00babd54`](#insn-00babd54) 範囲 `[['00babd54', '00babd5b']]`
  - `CONDITIONAL_JUMP` [`00babd58`](#insn-00babd58) → [`00babde8`](#insn-00babde8)
  - `FALL_THROUGH` [`00babd58`](#insn-00babd58) → [`00babd5c`](#insn-00babd5c)
- ブロック [`00babd5c`](#insn-00babd5c) 範囲 `[['00babd5c', '00babddb']]`
  - `CONDITIONAL_JUMP` [`00babdd8`](#insn-00babdd8) → [`00babd40`](#insn-00babd40)
  - `FALL_THROUGH` [`00babdd8`](#insn-00babdd8) → [`00babddc`](#insn-00babddc)
- ブロック [`00babddc`](#insn-00babddc) 範囲 `[['00babddc', '00babde7']]`
  - `UNCONDITIONAL_JUMP` [`00babde4`](#insn-00babde4) → [`00babd48`](#insn-00babd48)
- ブロック [`00babde8`](#insn-00babde8) 範囲 `[['00babde8', '00babdef']]`
  - `CONDITIONAL_JUMP` [`00babdec`](#insn-00babdec) → [`00babe14`](#insn-00babe14)
  - `FALL_THROUGH` [`00babdec`](#insn-00babdec) → [`00babdf0`](#insn-00babdf0)
- ブロック [`00babdf0`](#insn-00babdf0) 範囲 `[['00babdf0', '00babdf7']]`
  - `FALL_THROUGH` [`00babdf4`](#insn-00babdf4) → [`00babdf8`](#insn-00babdf8)
- ブロック [`00babdf8`](#insn-00babdf8) 範囲 `[['00babdf8', '00babe0b']]`
  - `FALL_THROUGH` [`00babe08`](#insn-00babe08) → [`00babe0c`](#insn-00babe0c)
- ブロック [`00babe0c`](#insn-00babe0c) 範囲 `[['00babe0c', '00babe13']]`
- ブロック [`00babe14`](#insn-00babe14) 範囲 `[['00babe14', '00babe2f']]`

## 命令位置別の参照

- [`00babcf8`](#insn-00babcf8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babcfc`](#insn-00babcfc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd00`](#insn-00babd00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd04`](#insn-00babd04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd08`](#insn-00babd08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd0c`](#insn-00babd0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd18`](#insn-00babd18) → [`00babe14`](#insn-00babe14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd38`](#insn-00babd38) → [`00babd5c`](#insn-00babd5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd3c`](#insn-00babd3c) → [`00babde8`](#insn-00babde8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd50`](#insn-00babd50) → [`00babe14`](#insn-00babe14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babd58`](#insn-00babd58) → [`00babde8`](#insn-00babde8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babdbc`](#insn-00babdbc) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00babdd8`](#insn-00babdd8) → [`00babd40`](#insn-00babd40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babde4`](#insn-00babde4) → [`00babd48`](#insn-00babd48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babdec`](#insn-00babdec) → [`00babe14`](#insn-00babe14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babdf8`](#insn-00babdf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babdfc`](#insn-00babdfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe00`](#insn-00babe00) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe04`](#insn-00babe04) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe08`](#insn-00babe08) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe10`](#insn-00babe10) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00babe14`](#insn-00babe14) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe18`](#insn-00babe18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe1c`](#insn-00babe1c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe20`](#insn-00babe20) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00babe24`](#insn-00babe24) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00babcf8`](#insn-00babcf8)

~~~json
{
  "source": "00babcf8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babcfc`](#insn-00babcfc)

~~~json
{
  "source": "00babcfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd00`](#insn-00babd00)

~~~json
{
  "source": "00babd00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd04`](#insn-00babd04)

~~~json
{
  "source": "00babd04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd08`](#insn-00babd08)

~~~json
{
  "source": "00babd08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd0c`](#insn-00babd0c)

~~~json
{
  "source": "00babd0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd18`](#insn-00babd18)

~~~json
{
  "source": "00babd18",
  "target": "00babe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd38`](#insn-00babd38)

~~~json
{
  "source": "00babd38",
  "target": "00babd5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd3c`](#insn-00babd3c)

~~~json
{
  "source": "00babd3c",
  "target": "00babde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd50`](#insn-00babd50)

~~~json
{
  "source": "00babd50",
  "target": "00babe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babd58`](#insn-00babd58)

~~~json
{
  "source": "00babd58",
  "target": "00babde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babdbc`](#insn-00babdbc)

~~~json
{
  "source": "00babdbc",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00babdd8`](#insn-00babdd8)

~~~json
{
  "source": "00babdd8",
  "target": "00babd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babde4`](#insn-00babde4)

~~~json
{
  "source": "00babde4",
  "target": "00babd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babdec`](#insn-00babdec)

~~~json
{
  "source": "00babdec",
  "target": "00babe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babdf8`](#insn-00babdf8)

~~~json
{
  "source": "00babdf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babdfc`](#insn-00babdfc)

~~~json
{
  "source": "00babdfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe00`](#insn-00babe00)

~~~json
{
  "source": "00babe00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe04`](#insn-00babe04)

~~~json
{
  "source": "00babe04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe08`](#insn-00babe08)

~~~json
{
  "source": "00babe08",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe10`](#insn-00babe10)

~~~json
{
  "source": "00babe10",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00babe14`](#insn-00babe14)

~~~json
{
  "source": "00babe14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe18`](#insn-00babe18)

~~~json
{
  "source": "00babe18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe1c`](#insn-00babe1c)

~~~json
{
  "source": "00babe1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe20`](#insn-00babe20)

~~~json
{
  "source": "00babe20",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00babe24`](#insn-00babe24)

~~~json
{
  "source": "00babe24",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

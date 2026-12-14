# 00b7bfcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b78690`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78690.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0069.md#compare-0b4c1d06ffd035188c07b7676b46f6ac)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b7bfcc",
  "name": "_ZN11flatbuffers11NumToStringIjEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_",
  "size": 364,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "81d5c33ac71e08ce22e2a2d0f891fea6b5cf37ee0a79179c57be647a7c5cfd0c",
  "source_text_sha256": "81d5c33ac71e08ce22e2a2d0f891fea6b5cf37ee0a79179c57be647a7c5cfd0c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b7bfcc",
        "00b7c137"
      ]
    ],
    "bytes_sha256": "565137fab73f7f28c431d9a256e89e5307c663402776bcdd0666b389773c87b3",
    "instruction_count": 91,
    "instruction_bytes": 364,
    "body_bytes": 364,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c60c40](../00c60/00c60c40.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5ce00](../00c5c/00c5ce00.md)
- [00c5ce30](../00c5c/00c5ce30.md)
- [00c5cee0](../00c5c/00c5cee0.md)
- [00c5d5b0](../00c5d/00c5d5b0.md)
- [00c5f3f0](../00c5f/00c5f3f0.md)
- [00c61d30](../00c61/00c61d30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2391 bytes

~~~c

void _ZN11flatbuffers11NumToStringIjEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_
               (undefined8 param_1,undefined4 param_2)

{
  undefined *puVar1;
  undefined *puVar2;
  undefined *puVar3;
  undefined *puVar4;
  long lVar5;
  undefined *local_180;
  undefined *puStack_178;
  undefined1 auStack_170 [8];
  undefined8 local_168;
  undefined8 uStack_160;
  undefined8 local_158;
  undefined8 uStack_150;
  undefined8 local_148;
  undefined8 uStack_140;
  ulong local_138;
  undefined8 uStack_130;
  void *local_128;
  undefined8 uStack_120;
  undefined4 local_118;
  undefined *local_110 [17];
  undefined8 local_88;
  undefined4 local_80;
  long local_70;
  
  puVar2 = PTR__ZTVNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc68;
  lVar5 = tpidr_el0;
  local_70 = *(long *)(lVar5 + 0x28);
  puVar1 = PTR__ZTVNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc68
           + 0x40;
  local_110[0] = PTR__ZTCNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE0_NS_13basic_istreamIcS2_EE_00ca0890
                 + 0x40;
  local_180 = puVar1;
  _ZNSt6__ndk18ios_base4initEPv(local_110,&puStack_178);
  puVar2 = puVar2 + 0x68;
  puVar3 = PTR__ZTVNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEE_00ca0898 + 0x10;
  local_80 = 0xffffffff;
  local_88 = 0;
  local_180 = puVar1;
  puStack_178 = puVar3;
  local_110[0] = puVar2;
  _ZNSt6__ndk16localeC2Ev(auStack_170);
  uStack_140 = 0;
  local_148 = 0;
  uStack_150 = 0;
  local_158 = 0;
  uStack_160 = 0;
  local_168 = 0;
  puVar4 = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc10 +
           0x10;
  uStack_130 = 0;
  local_138 = 0;
  uStack_120 = 0;
  local_128 = (void *)0x0;
  local_118 = 0x18;
  puStack_178 = puVar4;
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEj(&local_180,param_2);
  _ZNKSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv(param_1,&puStack_178)
  ;
  local_180 = puVar1;
  local_110[0] = puVar2;
  if ((local_138 & 1) != 0) {
    puStack_178 = puVar4;
    _ZdlPv(local_128);
  }
  puStack_178 = puVar3;
  _ZNSt6__ndk16localeD1Ev(auStack_170);
  _ZNSt6__ndk18ios_baseD1Ev(local_110);
  if (*(long *)(lVar5 + 0x28) == local_70) {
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
<a id="insn-00b7bfcc"></a> `00b7bfcc` | `ff 83 06 d1` | sub sp,sp,#0x1a0 | `FALL_THROUGH`
<a id="insn-00b7bfd0"></a> `00b7bfd0` | `fc 6f 14 a9` | stp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00b7bfd4"></a> `00b7bfd4` | `fa 67 15 a9` | stp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00b7bfd8"></a> `00b7bfd8` | `f8 5f 16 a9` | stp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00b7bfdc"></a> `00b7bfdc` | `f6 57 17 a9` | stp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00b7bfe0"></a> `00b7bfe0` | `f4 4f 18 a9` | stp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00b7bfe4"></a> `00b7bfe4` | `fd 7b 19 a9` | stp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00b7bfe8"></a> `00b7bfe8` | `fd 43 06 91` | add x29,sp,#0x190 | `FALL_THROUGH`
<a id="insn-00b7bfec"></a> `00b7bfec` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b7bff0"></a> `00b7bff0` | `3a 09 00 90` | adrp x26,0xc9f000 | `FALL_THROUGH`
<a id="insn-00b7bff4"></a> `00b7bff4` | `28 09 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00b7bff8"></a> `00b7bff8` | `e0 07 00 b9` | str w0,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00b7bffc"></a> `00b7bffc` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b7c000"></a> `00b7c000` | `5a 37 46 f9` | ldr x26,[x26, #0xc68] | `FALL_THROUGH`
<a id="insn-00b7c004"></a> `00b7c004` | `08 49 44 f9` | ldr x8,[x8, #0x890] | `FALL_THROUGH`
<a id="insn-00b7c008"></a> `00b7c008` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00b7c00c"></a> `00b7c00c` | `f4 43 00 91` | add x20,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b7c010"></a> `00b7c010` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00b7c014"></a> `00b7c014` | `93 02 02 91` | add x19,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00b7c018"></a> `00b7c018` | `0a 61 00 91` | add x10,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00b7c01c"></a> `00b7c01c` | `98 62 00 91` | add x24,x20,#0x18 | `FALL_THROUGH`
<a id="insn-00b7c020"></a> `00b7c020` | `5b 03 01 91` | add x27,x26,#0x40 | `FALL_THROUGH`
<a id="insn-00b7c024"></a> `00b7c024` | `40 1d 08 4e` | mov v0.D[0x0],x10 | `FALL_THROUGH`
<a id="insn-00b7c028"></a> `00b7c028` | `08 01 01 91` | add x8,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00b7c02c"></a> `00b7c02c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b7c030"></a> `00b7c030` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00b7c034"></a> `00b7c034` | `97 42 00 91` | add x23,x20,#0x10 | `FALL_THROUGH`
<a id="insn-00b7c038"></a> `00b7c038` | `a9 03 1a f8` | stur x9,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00b7c03c"></a> `00b7c03c` | `e8 4b 00 f9` | str x8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b7c040"></a> `00b7c040` | `fb 13 00 f9` | str x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b7c044"></a> `00b7c044` | `e0 07 80 3d` | str q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b7c048"></a> `00b7c048` | `7a 83 03 94` | bl 0x00c5ce30 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c04c"></a> `00b7c04c` | `29 09 00 90` | adrp x9,0xca0000 | `FALL_THROUGH`
<a id="insn-00b7c050"></a> `00b7c050` | `29 4d 44 f9` | ldr x9,[x9, #0x898] | `FALL_THROUGH`
<a id="insn-00b7c054"></a> `00b7c054` | `5c 63 00 91` | add x28,x26,#0x18 | `FALL_THROUGH`
<a id="insn-00b7c058"></a> `00b7c058` | `56 a3 01 91` | add x22,x26,#0x68 | `FALL_THROUGH`
<a id="insn-00b7c05c"></a> `00b7c05c` | `60 03 67 9e` | fmov d0,x27 | `FALL_THROUGH`
<a id="insn-00b7c060"></a> `00b7c060` | `3a 41 00 91` | add x26,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00b7c064"></a> `00b7c064` | `94 82 00 91` | add x20,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00b7c068"></a> `00b7c068` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00b7c06c"></a> `00b7c06c` | `40 1f 18 4e` | mov v0.D[0x1],x26 | `FALL_THROUGH`
<a id="insn-00b7c070"></a> `00b7c070` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b7c074"></a> `00b7c074` | `e8 23 01 b9` | str w8,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00b7c078"></a> `00b7c078` | `fc 0b 00 f9` | str x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b7c07c"></a> `00b7c07c` | `ff 8f 00 f9` | str xzr,[sp, #0x118] | `FALL_THROUGH`
<a id="insn-00b7c080"></a> `00b7c080` | `f6 4b 00 f9` | str x22,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b7c084"></a> `00b7c084` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b7c088"></a> `00b7c088` | `da 8c 03 94` | bl 0x00c5f3f0 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c08c"></a> `00b7c08c` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00b7c090"></a> `00b7c090` | `e0 83 85 3c` | stur q0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00b7c094"></a> `00b7c094` | `e0 83 84 3c` | stur q0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00b7c098"></a> `00b7c098` | `e0 83 83 3c` | stur q0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00b7c09c"></a> `00b7c09c` | `08 09 00 f0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00b7c0a0"></a> `00b7c0a0` | `08 09 46 f9` | ldr x8,[x8, #0xc10] | `FALL_THROUGH`
<a id="insn-00b7c0a4"></a> `00b7c0a4` | `e1 07 40 b9` | ldr w1,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00b7c0a8"></a> `00b7c0a8` | `09 03 80 52` | mov w9,#0x18 | `FALL_THROUGH`
<a id="insn-00b7c0ac"></a> `00b7c0ac` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00b7c0b0"></a> `00b7c0b0` | `15 41 00 91` | add x21,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00b7c0b4"></a> `00b7c0b4` | `e0 83 86 3c` | stur q0,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00b7c0b8"></a> `00b7c0b8` | `e0 83 87 3c` | stur q0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00b7c0bc"></a> `00b7c0bc` | `f5 17 00 f9` | str x21,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00b7c0c0"></a> `00b7c0c0` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00b7c0c4"></a> `00b7c0c4` | `3b 85 03 94` | bl 0x00c5d5b0 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c0c8"></a> `00b7c0c8` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b7c0cc"></a> `00b7c0cc` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00b7c0d0"></a> `00b7c0d0` | `4c 83 03 94` | bl 0x00c5ce00 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c0d4"></a> `00b7c0d4` | `e8 a3 41 39` | ldrb w8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00b7c0d8"></a> `00b7c0d8` | `fb 57 02 a9` | stp x27,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b7c0dc"></a> `00b7c0dc` | `fc 0b 00 f9` | str x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b7c0e0"></a> `00b7c0e0` | `f6 4b 00 f9` | str x22,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00b7c0e4"></a> `00b7c0e4` | `68 00 00 36` | tbz w8,#0x0,0x00b7c0f0 | `CONDITIONAL_JUMP`
<a id="insn-00b7c0e8"></a> `00b7c0e8` | `e0 3f 40 f9` | ldr x0,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00b7c0ec"></a> `00b7c0ec` | `85 82 03 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c0f0"></a> `00b7c0f0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b7c0f4"></a> `00b7c0f4` | `fa 17 00 f9` | str x26,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00b7c0f8"></a> `00b7c0f8` | `7a 83 03 94` | bl 0x00c5cee0 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c0fc"></a> `00b7c0fc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b7c100"></a> `00b7c100` | `0c 97 03 94` | bl 0x00c61d30 | `UNCONDITIONAL_CALL`
<a id="insn-00b7c104"></a> `00b7c104` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00b7c108"></a> `00b7c108` | `a9 03 5a f8` | ldur x9,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00b7c10c"></a> `00b7c10c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b7c110"></a> `00b7c110` | `21 01 00 54` | b.ne 0x00b7c134 | `CONDITIONAL_JUMP`
<a id="insn-00b7c114"></a> `00b7c114` | `fd 7b 59 a9` | ldp x29,x30,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00b7c118"></a> `00b7c118` | `f4 4f 58 a9` | ldp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00b7c11c"></a> `00b7c11c` | `f6 57 57 a9` | ldp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00b7c120"></a> `00b7c120` | `f8 5f 56 a9` | ldp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00b7c124"></a> `00b7c124` | `fa 67 55 a9` | ldp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00b7c128"></a> `00b7c128` | `fc 6f 54 a9` | ldp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00b7c12c"></a> `00b7c12c` | `ff 83 06 91` | add sp,sp,#0x1a0 | `FALL_THROUGH`
<a id="insn-00b7c130"></a> `00b7c130` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b7c134"></a> `00b7c134` | `7f 82 03 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b7bfcc`](#insn-00b7bfcc) 範囲 `[['00b7bfcc', '00b7c0e7']]`
  - `CONDITIONAL_JUMP` [`00b7c0e4`](#insn-00b7c0e4) → [`00b7c0f0`](#insn-00b7c0f0)
  - `FALL_THROUGH` [`00b7c0e4`](#insn-00b7c0e4) → [`00b7c0e8`](#insn-00b7c0e8)
- ブロック [`00b7c0e8`](#insn-00b7c0e8) 範囲 `[['00b7c0e8', '00b7c0ef']]`
  - `FALL_THROUGH` [`00b7c0ec`](#insn-00b7c0ec) → [`00b7c0f0`](#insn-00b7c0f0)
- ブロック [`00b7c0f0`](#insn-00b7c0f0) 範囲 `[['00b7c0f0', '00b7c113']]`
  - `CONDITIONAL_JUMP` [`00b7c110`](#insn-00b7c110) → [`00b7c134`](#insn-00b7c134)
  - `FALL_THROUGH` [`00b7c110`](#insn-00b7c110) → [`00b7c114`](#insn-00b7c114)
- ブロック [`00b7c114`](#insn-00b7c114) 範囲 `[['00b7c114', '00b7c133']]`
- ブロック [`00b7c134`](#insn-00b7c134) 範囲 `[['00b7c134', '00b7c137']]`

## 命令位置別の参照

- [`00b7bfd0`](#insn-00b7bfd0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfd4`](#insn-00b7bfd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfd8`](#insn-00b7bfd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfdc`](#insn-00b7bfdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfe0`](#insn-00b7bfe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfe4`](#insn-00b7bfe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bfec`](#insn-00b7bfec) → `Stack[-0x198]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7bff8`](#insn-00b7bff8) → `Stack[-0x19c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c000`](#insn-00b7c000) → `00c9fc68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c004`](#insn-00b7c004) → `00ca0890`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c038`](#insn-00b7c038) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c03c`](#insn-00b7c03c) → `00c95c20`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c03c`](#insn-00b7c03c) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c040`](#insn-00b7c040) → `00c95b08`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c040`](#insn-00b7c040) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c044`](#insn-00b7c044) → `00c95bf8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c044`](#insn-00b7c044) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c048`](#insn-00b7c048) → [`00c5ce30`](../00c5c/00c5ce30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ce30` · 推定シンボル `None` · 推定型 `None`
- [`00b7c050`](#insn-00b7c050) → `00ca0898`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c074`](#insn-00b7c074) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c078`](#insn-00b7c078) → `00c95ae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c078`](#insn-00b7c078) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c07c`](#insn-00b7c07c) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c080`](#insn-00b7c080) → `00c95b30`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c080`](#insn-00b7c080) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c084`](#insn-00b7c084) → `00c95f08`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c084`](#insn-00b7c084) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c088`](#insn-00b7c088) → [`00c5f3f0`](../00c5f/00c5f3f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f3f0` · 推定シンボル `None` · 推定型 `None`
- [`00b7c090`](#insn-00b7c090) → `Stack[-0x148]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c094`](#insn-00b7c094) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c098`](#insn-00b7c098) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0a0`](#insn-00b7c0a0) → `00c9fc10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c0a4`](#insn-00b7c0a4) → `Stack[-0x19c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0b4`](#insn-00b7c0b4) → `Stack[-0x138]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0b8`](#insn-00b7c0b8) → `Stack[-0x128]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0bc`](#insn-00b7c0bc) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00b7c0bc`](#insn-00b7c0bc) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0c0`](#insn-00b7c0c0) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0c4`](#insn-00b7c0c4) → [`00c5d5b0`](../00c5d/00c5d5b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d5b0` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0c8`](#insn-00b7c0c8) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0d0`](#insn-00b7c0d0) → [`00c5ce00`](../00c5c/00c5ce00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ce00` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0d4`](#insn-00b7c0d4) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0d8`](#insn-00b7c0d8) → `00c95b08`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c0d8`](#insn-00b7c0d8) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00b7c0d8`](#insn-00b7c0d8) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0dc`](#insn-00b7c0dc) → `00c95ae0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c0dc`](#insn-00b7c0dc) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0e0`](#insn-00b7c0e0) → `00c95b30`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b7c0e0`](#insn-00b7c0e0) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0e4`](#insn-00b7c0e4) → [`00b7c0f0`](#insn-00b7c0f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0e8`](#insn-00b7c0e8) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0ec`](#insn-00b7c0ec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0f4`](#insn-00b7c0f4) → `00c95d00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00b7c0f4`](#insn-00b7c0f4) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c0f8`](#insn-00b7c0f8) → [`00c5cee0`](../00c5c/00c5cee0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cee0` · 推定シンボル `None` · 推定型 `None`
- [`00b7c100`](#insn-00b7c100) → [`00c61d30`](../00c61/00c61d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61d30` · 推定シンボル `None` · 推定型 `None`
- [`00b7c108`](#insn-00b7c108) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c110`](#insn-00b7c110) → [`00b7c134`](#insn-00b7c134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c114`](#insn-00b7c114) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c118`](#insn-00b7c118) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c11c`](#insn-00b7c11c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c120`](#insn-00b7c120) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c124`](#insn-00b7c124) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c128`](#insn-00b7c128) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b7c134`](#insn-00b7c134) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b7bfd0`](#insn-00b7bfd0)

~~~json
{
  "source": "00b7bfd0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfd4`](#insn-00b7bfd4)

~~~json
{
  "source": "00b7bfd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfd8`](#insn-00b7bfd8)

~~~json
{
  "source": "00b7bfd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfdc`](#insn-00b7bfdc)

~~~json
{
  "source": "00b7bfdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfe0`](#insn-00b7bfe0)

~~~json
{
  "source": "00b7bfe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfe4`](#insn-00b7bfe4)

~~~json
{
  "source": "00b7bfe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bfec`](#insn-00b7bfec)

~~~json
{
  "source": "00b7bfec",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7bff8`](#insn-00b7bff8)

~~~json
{
  "source": "00b7bff8",
  "target": "Stack[-0x19c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c000`](#insn-00b7c000)

~~~json
{
  "source": "00b7c000",
  "target": "00c9fc68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c004`](#insn-00b7c004)

~~~json
{
  "source": "00b7c004",
  "target": "00ca0890",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0890",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c038`](#insn-00b7c038)

~~~json
{
  "source": "00b7c038",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c03c`](#insn-00b7c03c)

~~~json
{
  "source": "00b7c03c",
  "target": "00c95c20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c20",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c03c`](#insn-00b7c03c)

~~~json
{
  "source": "00b7c03c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c040`](#insn-00b7c040)

~~~json
{
  "source": "00b7c040",
  "target": "00c95b08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95b08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c040`](#insn-00b7c040)

~~~json
{
  "source": "00b7c040",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c044`](#insn-00b7c044)

~~~json
{
  "source": "00b7c044",
  "target": "00c95bf8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95bf8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c044`](#insn-00b7c044)

~~~json
{
  "source": "00b7c044",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c048`](#insn-00b7c048)

~~~json
{
  "source": "00b7c048",
  "target": "00c5ce30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c050`](#insn-00b7c050)

~~~json
{
  "source": "00b7c050",
  "target": "00ca0898",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0898",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c074`](#insn-00b7c074)

~~~json
{
  "source": "00b7c074",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c078`](#insn-00b7c078)

~~~json
{
  "source": "00b7c078",
  "target": "00c95ae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95ae0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c078`](#insn-00b7c078)

~~~json
{
  "source": "00b7c078",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c07c`](#insn-00b7c07c)

~~~json
{
  "source": "00b7c07c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c080`](#insn-00b7c080)

~~~json
{
  "source": "00b7c080",
  "target": "00c95b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95b30",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c080`](#insn-00b7c080)

~~~json
{
  "source": "00b7c080",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c084`](#insn-00b7c084)

~~~json
{
  "source": "00b7c084",
  "target": "00c95f08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95f08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c084`](#insn-00b7c084)

~~~json
{
  "source": "00b7c084",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c088`](#insn-00b7c088)

~~~json
{
  "source": "00b7c088",
  "target": "00c5f3f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c090`](#insn-00b7c090)

~~~json
{
  "source": "00b7c090",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c094`](#insn-00b7c094)

~~~json
{
  "source": "00b7c094",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c098`](#insn-00b7c098)

~~~json
{
  "source": "00b7c098",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0a0`](#insn-00b7c0a0)

~~~json
{
  "source": "00b7c0a0",
  "target": "00c9fc10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c0a4`](#insn-00b7c0a4)

~~~json
{
  "source": "00b7c0a4",
  "target": "Stack[-0x19c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0b4`](#insn-00b7c0b4)

~~~json
{
  "source": "00b7c0b4",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0b8`](#insn-00b7c0b8)

~~~json
{
  "source": "00b7c0b8",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0bc`](#insn-00b7c0bc)

~~~json
{
  "source": "00b7c0bc",
  "target": "00c95c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c48",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00b7c0bc`](#insn-00b7c0bc)

~~~json
{
  "source": "00b7c0bc",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0c0`](#insn-00b7c0c0)

~~~json
{
  "source": "00b7c0c0",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0c4`](#insn-00b7c0c4)

~~~json
{
  "source": "00b7c0c4",
  "target": "00c5d5b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c0c8`](#insn-00b7c0c8)

~~~json
{
  "source": "00b7c0c8",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0d0`](#insn-00b7c0d0)

~~~json
{
  "source": "00b7c0d0",
  "target": "00c5ce00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c0d4`](#insn-00b7c0d4)

~~~json
{
  "source": "00b7c0d4",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0d8`](#insn-00b7c0d8)

~~~json
{
  "source": "00b7c0d8",
  "target": "00c95b08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95b08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c0d8`](#insn-00b7c0d8)

~~~json
{
  "source": "00b7c0d8",
  "target": "00c95c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c48",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00b7c0d8`](#insn-00b7c0d8)

~~~json
{
  "source": "00b7c0d8",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0dc`](#insn-00b7c0dc)

~~~json
{
  "source": "00b7c0dc",
  "target": "00c95ae0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95ae0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c0dc`](#insn-00b7c0dc)

~~~json
{
  "source": "00b7c0dc",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0e0`](#insn-00b7c0e0)

~~~json
{
  "source": "00b7c0e0",
  "target": "00c95b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95b30",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b7c0e0`](#insn-00b7c0e0)

~~~json
{
  "source": "00b7c0e0",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0e4`](#insn-00b7c0e4)

~~~json
{
  "source": "00b7c0e4",
  "target": "00b7c0f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0e8`](#insn-00b7c0e8)

~~~json
{
  "source": "00b7c0e8",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0ec`](#insn-00b7c0ec)

~~~json
{
  "source": "00b7c0ec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c0f4`](#insn-00b7c0f4)

~~~json
{
  "source": "00b7c0f4",
  "target": "00c95d00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95cf0",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00b7c0f4`](#insn-00b7c0f4)

~~~json
{
  "source": "00b7c0f4",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c0f8`](#insn-00b7c0f8)

~~~json
{
  "source": "00b7c0f8",
  "target": "00c5cee0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c100`](#insn-00b7c100)

~~~json
{
  "source": "00b7c100",
  "target": "00c61d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b7c108`](#insn-00b7c108)

~~~json
{
  "source": "00b7c108",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c110`](#insn-00b7c110)

~~~json
{
  "source": "00b7c110",
  "target": "00b7c134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c114`](#insn-00b7c114)

~~~json
{
  "source": "00b7c114",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c118`](#insn-00b7c118)

~~~json
{
  "source": "00b7c118",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c11c`](#insn-00b7c11c)

~~~json
{
  "source": "00b7c11c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c120`](#insn-00b7c120)

~~~json
{
  "source": "00b7c120",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c124`](#insn-00b7c124)

~~~json
{
  "source": "00b7c124",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c128`](#insn-00b7c128)

~~~json
{
  "source": "00b7c128",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b7c134`](#insn-00b7c134)

~~~json
{
  "source": "00b7c134",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

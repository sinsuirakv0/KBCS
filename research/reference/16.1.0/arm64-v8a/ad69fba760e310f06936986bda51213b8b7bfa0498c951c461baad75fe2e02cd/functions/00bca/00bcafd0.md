# 00bcafd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc7694`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-7972bcdc22a326f6fdbf0726baf99237)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcafd0",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEi",
  "size": 492,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7fca3ba22e6cdfd36d49064dc8037b13c66978acd5282de2af40c8380577728e",
  "source_text_sha256": "7fca3ba22e6cdfd36d49064dc8037b13c66978acd5282de2af40c8380577728e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcafd0",
        "00bcb1bb"
      ]
    ],
    "bytes_sha256": "1caaa1ed3c360375eebfed2a8da509e46352bd39d79f6feb92ff7eb10df510cd",
    "instruction_count": 123,
    "instruction_bytes": 492,
    "body_bytes": 492,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c62340](../00c62/00c62340.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f6e0](../00c5f/00c5f6e0.md)
- [00c5f9f0](../00c5f/00c5f9f0.md)
- [00c5fa20](../00c5f/00c5fa20.md)
- [00c5fa50](../00c5f/00c5fa50.md)
- [00c5fa90](../00c5f/00c5fa90.md)
- [00c5fb90](../00c5f/00c5fb90.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c625d0](../00c62/00c625d0.md)

## 関連文字列（未確認候補）

~~~text
"SetDefaults native function fails"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3122 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEi
               (undefined8 param_1,undefined8 *param_2,undefined4 param_3)

{
  undefined8 *puVar1;
  byte bVar2;
  long lVar3;
  byte *pbVar4;
  byte *pbVar5;
  byte *pbVar6;
  byte *pbVar7;
  long *plVar8;
  undefined8 uVar9;
  ulong uVar10;
  long *plVar11;
  long lVar12;
  byte *local_b0;
  byte *local_a8;
  undefined8 uStack_a0;
  undefined1 auStack_98 [16];
  undefined1 auStack_88 [16];
  undefined1 auStack_78 [16];
  long local_68;
  
  lVar3 = tpidr_el0;
  local_68 = *(long *)(lVar3 + 0x28);
  puVar1 = param_2 + 1;
  _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E(auStack_78,puVar1,4,0,0);
  _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,auStack_78);
  _ZN8firebase12FutureHandleD2Ev(auStack_78);
  plVar8 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_2);
  uVar9 = FUN_00499dd4(plVar8,param_2[0x33],DAT_01156658,param_3);
  uVar10 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar8);
  if ((uVar10 & 1) == 0) {
    plVar11 = (long *)_Znwm(0x38);
    *plVar11 = (long)puVar1;
    local_a8 = (byte *)0x0;
    uStack_a0 = 0;
    local_b0 = (byte *)0x0;
    _ZN8firebase12FutureHandleC1ERKS0_(plVar11 + 1,auStack_88);
    plVar11[3] = (long)param_2;
    _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2ERKS8_
              (plVar11 + 4,&local_b0);
    pbVar6 = local_b0;
    if (local_b0 != (byte *)0x0) {
      if (local_a8 != local_b0) {
        bVar2 = local_a8[-0x18];
        pbVar7 = local_a8 + -0x18;
        pbVar5 = local_a8;
        while( true ) {
          pbVar4 = pbVar7;
          if ((bVar2 & 1) != 0) {
            _ZdlPv(*(void **)(pbVar5 + -8));
          }
          if (pbVar6 == pbVar4) break;
          bVar2 = pbVar4[-0x18];
          pbVar7 = pbVar4 + -0x18;
          pbVar5 = pbVar4;
        }
      }
      local_a8 = pbVar6;
      _ZdlPv(local_b0);
    }
    if ((*(byte *)(param_2 + 0x40) & 1) == 0) {
      lVar12 = (long)param_2 + 0x201;
    }
    else {
      lVar12 = param_2[0x42];
    }
    _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
              (plVar8,uVar9,
               PTR__ZN8firebase13remote_config8internal19SetDefaultsCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00ca09b8
               ,plVar11,lVar12);
  }
  else {
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_98,auStack_88);
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIvEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_
              (puVar1,auStack_98,1,"SetDefaults native function fails",auStack_78);
    _ZN8firebase12FutureHandleD2Ev(auStack_98);
    uVar9 = 0;
  }
  (**(code **)(*plVar8 + 0xb8))(plVar8,uVar9);
  _ZN8firebase6FutureIvEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
            (param_1,puVar1,auStack_88);
  _ZN8firebase12FutureHandleD2Ev(auStack_88);
  if (*(long *)(lVar3 + 0x28) == local_68) {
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
<a id="insn-00bcafd0"></a> `00bcafd0` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bcafd4"></a> `00bcafd4` | `fb 2b 00 f9` | str x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcafd8"></a> `00bcafd8` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcafdc"></a> `00bcafdc` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcafe0"></a> `00bcafe0` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcafe4"></a> `00bcafe4` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bcafe8"></a> `00bcafe8` | `fd 7b 0a a9` | stp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bcafec"></a> `00bcafec` | `fd 83 02 91` | add x29,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bcaff0"></a> `00bcaff0` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcaff4"></a> `00bcaff4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcaff8"></a> `00bcaff8` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bcaffc"></a> `00bcaffc` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bcb000"></a> `00bcb000` | `f6 03 01 2a` | mov w22,w1 | `FALL_THROUGH`
<a id="insn-00bcb004"></a> `00bcb004` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcb008"></a> `00bcb008` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bcb00c"></a> `00bcb00c` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcb010"></a> `00bcb010` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00bcb014"></a> `00bcb014` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcb018"></a> `00bcb018` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcb01c"></a> `00bcb01c` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bcb020"></a> `00bcb020` | `9c 52 02 94` | bl 0x00c5fa90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb024"></a> `00bcb024` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcb028"></a> `00bcb028` | `e1 e3 00 91` | add x1,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcb02c"></a> `00bcb02c` | `89 52 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb030"></a> `00bcb030` | `e0 e3 00 91` | add x0,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcb034"></a> `00bcb034` | `ab 51 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb038"></a> `00bcb038` | `e0 02 40 f9` | ldr x0,[x23] | `FALL_THROUGH`
<a id="insn-00bcb03c"></a> `00bcb03c` | `25 53 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb040"></a> `00bcb040` | `e1 ce 40 f9` | ldr x1,[x23, #0x198] | `FALL_THROUGH`
<a id="insn-00bcb044"></a> `00bcb044` | `48 2c 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bcb048"></a> `00bcb048` | `02 2d 43 f9` | ldr x2,[x8, #0x658] | `FALL_THROUGH`
<a id="insn-00bcb04c"></a> `00bcb04c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcb050"></a> `00bcb050` | `e3 03 16 2a` | mov w3,w22 | `FALL_THROUGH`
<a id="insn-00bcb054"></a> `00bcb054` | `60 3b e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb058"></a> `00bcb058` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcb05c"></a> `00bcb05c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcb060"></a> `00bcb060` | `d4 52 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb064"></a> `00bcb064` | `e0 01 00 36` | tbz w0,#0x0,0x00bcb0a0 | `CONDITIONAL_JUMP`
<a id="insn-00bcb068"></a> `00bcb068` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcb06c"></a> `00bcb06c` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcb070"></a> `00bcb070` | `78 52 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb074"></a> `00bcb074` | `a3 b7 ff d0` | adrp x3,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bcb078"></a> `00bcb078` | `63 44 24 91` | add x3,x3,#0x911 | `FALL_THROUGH`
<a id="insn-00bcb07c"></a> `00bcb07c` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcb080"></a> `00bcb080` | `e4 e3 00 91` | add x4,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcb084"></a> `00bcb084` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bcb088"></a> `00bcb088` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcb08c"></a> `00bcb08c` | `59 52 02 94` | bl 0x00c5f9f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb090"></a> `00bcb090` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcb094"></a> `00bcb094` | `93 51 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb098"></a> `00bcb098` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00bcb09c"></a> `00bcb09c` | `30 00 00 14` | b 0x00bcb15c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcb0a0"></a> `00bcb0a0` | `00 07 80 52` | mov w0,#0x38 | `FALL_THROUGH`
<a id="insn-00bcb0a4"></a> `00bcb0a4` | `8f 46 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb0a8"></a> `00bcb0a8` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bcb0ac"></a> `00bcb0ac` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcb0b0"></a> `00bcb0b0` | `34 87 00 f8` | str x20,[x25], #0x8 | `FALL_THROUGH`
<a id="insn-00bcb0b4"></a> `00bcb0b4` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb0b8"></a> `00bcb0b8` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00bcb0bc"></a> `00bcb0bc` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcb0c0"></a> `00bcb0c0` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcb0c4"></a> `00bcb0c4` | `63 52 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb0c8"></a> `00bcb0c8` | `c0 82 00 91` | add x0,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00bcb0cc"></a> `00bcb0cc` | `d7 0e 00 f9` | str x23,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bcb0d0"></a> `00bcb0d0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bcb0d4"></a> `00bcb0d4` | `3f 5d 02 94` | bl 0x00c625d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb0d8"></a> `00bcb0d8` | `f9 03 40 f9` | ldr x25,[sp] | `FALL_THROUGH`
<a id="insn-00bcb0dc"></a> `00bcb0dc` | `99 02 00 b4` | cbz x25,0x00bcb12c | `CONDITIONAL_JUMP`
<a id="insn-00bcb0e0"></a> `00bcb0e0` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb0e4"></a> `00bcb0e4` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bcb0e8"></a> `00bcb0e8` | `c0 01 00 54` | b.eq 0x00bcb120 | `CONDITIONAL_JUMP`
<a id="insn-00bcb0ec"></a> `00bcb0ec` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-00bcb0f0"></a> `00bcb0f0` | `69 8f 5e 38` | ldrb w9,[x27, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bcb0f4"></a> `00bcb0f4` | `c9 00 00 37` | tbnz w9,#0x0,0x00bcb10c | `CONDITIONAL_JUMP`
<a id="insn-00bcb0f8"></a> `00bcb0f8` | `3f 03 1b eb` | cmp x25,x27 | `FALL_THROUGH`
<a id="insn-00bcb0fc"></a> `00bcb0fc` | `e8 03 1b aa` | mov x8,x27 | `FALL_THROUGH`
<a id="insn-00bcb100"></a> `00bcb100` | `c0 00 00 54` | b.eq 0x00bcb118 | `CONDITIONAL_JUMP`
<a id="insn-00bcb104"></a> `00bcb104` | `69 8f 5e 38` | ldrb w9,[x27, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bcb108"></a> `00bcb108` | `89 ff 07 36` | tbz w9,#0x0,0x00bcb0f8 | `CONDITIONAL_JUMP`
<a id="insn-00bcb10c"></a> `00bcb10c` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00bcb110"></a> `00bcb110` | `7c 46 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb114"></a> `00bcb114` | `f9 ff ff 17` | b 0x00bcb0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcb118"></a> `00bcb118` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00bcb11c"></a> `00bcb11c` | `02 00 00 14` | b 0x00bcb124 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcb120"></a> `00bcb120` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcb124"></a> `00bcb124` | `f9 07 00 f9` | str x25,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcb128"></a> `00bcb128` | `76 46 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb12c"></a> `00bcb12c` | `e8 02 48 39` | ldrb w8,[x23, #0x200] | `FALL_THROUGH`
<a id="insn-00bcb130"></a> `00bcb130` | `88 00 00 37` | tbnz w8,#0x0,0x00bcb140 | `CONDITIONAL_JUMP`
<a id="insn-00bcb134"></a> `00bcb134` | `e8 02 08 91` | add x8,x23,#0x200 | `FALL_THROUGH`
<a id="insn-00bcb138"></a> `00bcb138` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcb13c"></a> `00bcb13c` | `02 00 00 14` | b 0x00bcb144 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcb140"></a> `00bcb140` | `e4 0a 41 f9` | ldr x4,[x23, #0x210] | `FALL_THROUGH`
<a id="insn-00bcb144"></a> `00bcb144` | `a2 06 00 b0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcb148"></a> `00bcb148` | `42 dc 44 f9` | ldr x2,[x2, #0x9b8] | `FALL_THROUGH`
<a id="insn-00bcb14c"></a> `00bcb14c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcb150"></a> `00bcb150` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcb154"></a> `00bcb154` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bcb158"></a> `00bcb158` | `8e 52 02 94` | bl 0x00c5fb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb15c"></a> `00bcb15c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcb160"></a> `00bcb160` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcb164"></a> `00bcb164` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcb168"></a> `00bcb168` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcb16c"></a> `00bcb16c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcb170"></a> `00bcb170` | `e2 a3 00 91` | add x2,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcb174"></a> `00bcb174` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcb178"></a> `00bcb178` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcb17c"></a> `00bcb17c` | `29 52 02 94` | bl 0x00c5fa20 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb180"></a> `00bcb180` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcb184"></a> `00bcb184` | `57 51 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcb188"></a> `00bcb188` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bcb18c"></a> `00bcb18c` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bcb190"></a> `00bcb190` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcb194"></a> `00bcb194` | `21 01 00 54` | b.ne 0x00bcb1b8 | `CONDITIONAL_JUMP`
<a id="insn-00bcb198"></a> `00bcb198` | `fd 7b 4a a9` | ldp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bcb19c"></a> `00bcb19c` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bcb1a0"></a> `00bcb1a0` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcb1a4"></a> `00bcb1a4` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcb1a8"></a> `00bcb1a8` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcb1ac"></a> `00bcb1ac` | `fb 2b 40 f9` | ldr x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcb1b0"></a> `00bcb1b0` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bcb1b4"></a> `00bcb1b4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcb1b8"></a> `00bcb1b8` | `5e 46 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcafd0`](#insn-00bcafd0) 範囲 `[['00bcafd0', '00bcb067']]`
  - `CONDITIONAL_JUMP` [`00bcb064`](#insn-00bcb064) → [`00bcb0a0`](#insn-00bcb0a0)
  - `FALL_THROUGH` [`00bcb064`](#insn-00bcb064) → [`00bcb068`](#insn-00bcb068)
- ブロック [`00bcb068`](#insn-00bcb068) 範囲 `[['00bcb068', '00bcb09f']]`
  - `UNCONDITIONAL_JUMP` [`00bcb09c`](#insn-00bcb09c) → [`00bcb15c`](#insn-00bcb15c)
- ブロック [`00bcb0a0`](#insn-00bcb0a0) 範囲 `[['00bcb0a0', '00bcb0df']]`
  - `CONDITIONAL_JUMP` [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb12c`](#insn-00bcb12c)
  - `FALL_THROUGH` [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb0e0`](#insn-00bcb0e0)
- ブロック [`00bcb0e0`](#insn-00bcb0e0) 範囲 `[['00bcb0e0', '00bcb0eb']]`
  - `CONDITIONAL_JUMP` [`00bcb0e8`](#insn-00bcb0e8) → [`00bcb120`](#insn-00bcb120)
  - `FALL_THROUGH` [`00bcb0e8`](#insn-00bcb0e8) → [`00bcb0ec`](#insn-00bcb0ec)
- ブロック [`00bcb0ec`](#insn-00bcb0ec) 範囲 `[['00bcb0ec', '00bcb0f7']]`
  - `CONDITIONAL_JUMP` [`00bcb0f4`](#insn-00bcb0f4) → [`00bcb10c`](#insn-00bcb10c)
  - `FALL_THROUGH` [`00bcb0f4`](#insn-00bcb0f4) → [`00bcb0f8`](#insn-00bcb0f8)
- ブロック [`00bcb0f8`](#insn-00bcb0f8) 範囲 `[['00bcb0f8', '00bcb103']]`
  - `CONDITIONAL_JUMP` [`00bcb100`](#insn-00bcb100) → [`00bcb118`](#insn-00bcb118)
  - `FALL_THROUGH` [`00bcb100`](#insn-00bcb100) → [`00bcb104`](#insn-00bcb104)
- ブロック [`00bcb104`](#insn-00bcb104) 範囲 `[['00bcb104', '00bcb10b']]`
  - `CONDITIONAL_JUMP` [`00bcb108`](#insn-00bcb108) → [`00bcb0f8`](#insn-00bcb0f8)
  - `FALL_THROUGH` [`00bcb108`](#insn-00bcb108) → [`00bcb10c`](#insn-00bcb10c)
- ブロック [`00bcb10c`](#insn-00bcb10c) 範囲 `[['00bcb10c', '00bcb117']]`
  - `UNCONDITIONAL_JUMP` [`00bcb114`](#insn-00bcb114) → [`00bcb0f8`](#insn-00bcb0f8)
- ブロック [`00bcb118`](#insn-00bcb118) 範囲 `[['00bcb118', '00bcb11f']]`
  - `UNCONDITIONAL_JUMP` [`00bcb11c`](#insn-00bcb11c) → [`00bcb124`](#insn-00bcb124)
- ブロック [`00bcb120`](#insn-00bcb120) 範囲 `[['00bcb120', '00bcb123']]`
  - `FALL_THROUGH` [`00bcb120`](#insn-00bcb120) → [`00bcb124`](#insn-00bcb124)
- ブロック [`00bcb124`](#insn-00bcb124) 範囲 `[['00bcb124', '00bcb12b']]`
  - `FALL_THROUGH` [`00bcb128`](#insn-00bcb128) → [`00bcb12c`](#insn-00bcb12c)
- ブロック [`00bcb12c`](#insn-00bcb12c) 範囲 `[['00bcb12c', '00bcb133']]`
  - `CONDITIONAL_JUMP` [`00bcb130`](#insn-00bcb130) → [`00bcb140`](#insn-00bcb140)
  - `FALL_THROUGH` [`00bcb130`](#insn-00bcb130) → [`00bcb134`](#insn-00bcb134)
- ブロック [`00bcb134`](#insn-00bcb134) 範囲 `[['00bcb134', '00bcb13f']]`
  - `UNCONDITIONAL_JUMP` [`00bcb13c`](#insn-00bcb13c) → [`00bcb144`](#insn-00bcb144)
- ブロック [`00bcb140`](#insn-00bcb140) 範囲 `[['00bcb140', '00bcb143']]`
  - `FALL_THROUGH` [`00bcb140`](#insn-00bcb140) → [`00bcb144`](#insn-00bcb144)
- ブロック [`00bcb144`](#insn-00bcb144) 範囲 `[['00bcb144', '00bcb15b']]`
  - `FALL_THROUGH` [`00bcb158`](#insn-00bcb158) → [`00bcb15c`](#insn-00bcb15c)
- ブロック [`00bcb15c`](#insn-00bcb15c) 範囲 `[['00bcb15c', '00bcb197']]`
  - `CONDITIONAL_JUMP` [`00bcb194`](#insn-00bcb194) → [`00bcb1b8`](#insn-00bcb1b8)
  - `FALL_THROUGH` [`00bcb194`](#insn-00bcb194) → [`00bcb198`](#insn-00bcb198)
- ブロック [`00bcb198`](#insn-00bcb198) 範囲 `[['00bcb198', '00bcb1b7']]`
- ブロック [`00bcb1b8`](#insn-00bcb1b8) 範囲 `[['00bcb1b8', '00bcb1bb']]`

## 命令位置別の参照

- [`00bcafd4`](#insn-00bcafd4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcafd8`](#insn-00bcafd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcafdc`](#insn-00bcafdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcafe0`](#insn-00bcafe0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcafe4`](#insn-00bcafe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcafe8`](#insn-00bcafe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb008`](#insn-00bcb008) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb020`](#insn-00bcb020) → [`00c5fa90`](../00c5f/00c5fa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa90` · 推定シンボル `None` · 推定型 `None`
- [`00bcb02c`](#insn-00bcb02c) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcb034`](#insn-00bcb034) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb03c`](#insn-00bcb03c) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb048`](#insn-00bcb048) → `01156658`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcb054`](#insn-00bcb054) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bcb060`](#insn-00bcb060) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb064`](#insn-00bcb064) → [`00bcb0a0`](#insn-00bcb0a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb070`](#insn-00bcb070) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcb078`](#insn-00bcb078) → `002c1911`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcb08c`](#insn-00bcb08c) → [`00c5f9f0`](../00c5f/00c5f9f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9f0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb094`](#insn-00bcb094) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb09c`](#insn-00bcb09c) → [`00bcb15c`](#insn-00bcb15c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0a4`](#insn-00bcb0a4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0b4`](#insn-00bcb0b4) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0b8`](#insn-00bcb0b8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0c4`](#insn-00bcb0c4) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0d4`](#insn-00bcb0d4) → [`00c625d0`](../00c62/00c625d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c625d0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0d8`](#insn-00bcb0d8) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0dc`](#insn-00bcb0dc) → [`00bcb12c`](#insn-00bcb12c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0e0`](#insn-00bcb0e0) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0e8`](#insn-00bcb0e8) → [`00bcb120`](#insn-00bcb120) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb0f4`](#insn-00bcb0f4) → [`00bcb10c`](#insn-00bcb10c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb100`](#insn-00bcb100) → [`00bcb118`](#insn-00bcb118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb108`](#insn-00bcb108) → [`00bcb0f8`](#insn-00bcb0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb110`](#insn-00bcb110) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bcb114`](#insn-00bcb114) → [`00bcb0f8`](#insn-00bcb0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb118`](#insn-00bcb118) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb11c`](#insn-00bcb11c) → [`00bcb124`](#insn-00bcb124) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb124`](#insn-00bcb124) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb128`](#insn-00bcb128) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bcb130`](#insn-00bcb130) → [`00bcb140`](#insn-00bcb140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb13c`](#insn-00bcb13c) → [`00bcb144`](#insn-00bcb144) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb148`](#insn-00bcb148) → `00ca09b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcb148`](#insn-00bcb148) → [`00bca028`](00bca028.md) · `PARAM` · `ANALYSIS` · 関数 `00bca028` · 推定シンボル `_ZN8firebase13remote_config8internal19SetDefaultsCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bcb158`](#insn-00bcb158) → [`00c5fb90`](../00c5f/00c5fb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb90` · 推定シンボル `None` · 推定型 `None`
- [`00bcb17c`](#insn-00bcb17c) → [`00c5fa20`](../00c5f/00c5fa20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa20` · 推定シンボル `None` · 推定型 `None`
- [`00bcb184`](#insn-00bcb184) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcb18c`](#insn-00bcb18c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb194`](#insn-00bcb194) → [`00bcb1b8`](#insn-00bcb1b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb198`](#insn-00bcb198) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb19c`](#insn-00bcb19c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb1a0`](#insn-00bcb1a0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb1a4`](#insn-00bcb1a4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb1a8`](#insn-00bcb1a8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb1ac`](#insn-00bcb1ac) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcb1b8`](#insn-00bcb1b8) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcafd4`](#insn-00bcafd4)

~~~json
{
  "source": "00bcafd4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcafd8`](#insn-00bcafd8)

~~~json
{
  "source": "00bcafd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcafdc`](#insn-00bcafdc)

~~~json
{
  "source": "00bcafdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcafe0`](#insn-00bcafe0)

~~~json
{
  "source": "00bcafe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcafe4`](#insn-00bcafe4)

~~~json
{
  "source": "00bcafe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcafe8`](#insn-00bcafe8)

~~~json
{
  "source": "00bcafe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb008`](#insn-00bcb008)

~~~json
{
  "source": "00bcb008",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb020`](#insn-00bcb020)

~~~json
{
  "source": "00bcb020",
  "target": "00c5fa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb02c`](#insn-00bcb02c)

~~~json
{
  "source": "00bcb02c",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb034`](#insn-00bcb034)

~~~json
{
  "source": "00bcb034",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb03c`](#insn-00bcb03c)

~~~json
{
  "source": "00bcb03c",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb048`](#insn-00bcb048)

~~~json
{
  "source": "00bcb048",
  "target": "01156658",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156658",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcb054`](#insn-00bcb054)

~~~json
{
  "source": "00bcb054",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb060`](#insn-00bcb060)

~~~json
{
  "source": "00bcb060",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb064`](#insn-00bcb064)

~~~json
{
  "source": "00bcb064",
  "target": "00bcb0a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb070`](#insn-00bcb070)

~~~json
{
  "source": "00bcb070",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb078`](#insn-00bcb078)

~~~json
{
  "source": "00bcb078",
  "target": "002c1911",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1911",
  "offset": 0,
  "size": 34,
  "datatype": "string",
  "bytes": "53657444656661756c7473206e61746976652066756e6374696f6e206661696c",
  "capture_start": "002c1911",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcb08c`](#insn-00bcb08c)

~~~json
{
  "source": "00bcb08c",
  "target": "00c5f9f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb094`](#insn-00bcb094)

~~~json
{
  "source": "00bcb094",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb09c`](#insn-00bcb09c)

~~~json
{
  "source": "00bcb09c",
  "target": "00bcb15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0a4`](#insn-00bcb0a4)

~~~json
{
  "source": "00bcb0a4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb0b4`](#insn-00bcb0b4)

~~~json
{
  "source": "00bcb0b4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0b8`](#insn-00bcb0b8)

~~~json
{
  "source": "00bcb0b8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0c4`](#insn-00bcb0c4)

~~~json
{
  "source": "00bcb0c4",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb0d4`](#insn-00bcb0d4)

~~~json
{
  "source": "00bcb0d4",
  "target": "00c625d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb0d8`](#insn-00bcb0d8)

~~~json
{
  "source": "00bcb0d8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0dc`](#insn-00bcb0dc)

~~~json
{
  "source": "00bcb0dc",
  "target": "00bcb12c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0e0`](#insn-00bcb0e0)

~~~json
{
  "source": "00bcb0e0",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0e8`](#insn-00bcb0e8)

~~~json
{
  "source": "00bcb0e8",
  "target": "00bcb120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb0f4`](#insn-00bcb0f4)

~~~json
{
  "source": "00bcb0f4",
  "target": "00bcb10c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb100`](#insn-00bcb100)

~~~json
{
  "source": "00bcb100",
  "target": "00bcb118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb108`](#insn-00bcb108)

~~~json
{
  "source": "00bcb108",
  "target": "00bcb0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb110`](#insn-00bcb110)

~~~json
{
  "source": "00bcb110",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb114`](#insn-00bcb114)

~~~json
{
  "source": "00bcb114",
  "target": "00bcb0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb118`](#insn-00bcb118)

~~~json
{
  "source": "00bcb118",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb11c`](#insn-00bcb11c)

~~~json
{
  "source": "00bcb11c",
  "target": "00bcb124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb124`](#insn-00bcb124)

~~~json
{
  "source": "00bcb124",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb128`](#insn-00bcb128)

~~~json
{
  "source": "00bcb128",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb130`](#insn-00bcb130)

~~~json
{
  "source": "00bcb130",
  "target": "00bcb140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb13c`](#insn-00bcb13c)

~~~json
{
  "source": "00bcb13c",
  "target": "00bcb144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb148`](#insn-00bcb148)

~~~json
{
  "source": "00bcb148",
  "target": "00ca09b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca09b8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcb148`](#insn-00bcb148)

~~~json
{
  "source": "00bcb148",
  "target": "00bca028",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb158`](#insn-00bcb158)

~~~json
{
  "source": "00bcb158",
  "target": "00c5fb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb17c`](#insn-00bcb17c)

~~~json
{
  "source": "00bcb17c",
  "target": "00c5fa20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb184`](#insn-00bcb184)

~~~json
{
  "source": "00bcb184",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcb18c`](#insn-00bcb18c)

~~~json
{
  "source": "00bcb18c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb194`](#insn-00bcb194)

~~~json
{
  "source": "00bcb194",
  "target": "00bcb1b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb198`](#insn-00bcb198)

~~~json
{
  "source": "00bcb198",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb19c`](#insn-00bcb19c)

~~~json
{
  "source": "00bcb19c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb1a0`](#insn-00bcb1a0)

~~~json
{
  "source": "00bcb1a0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb1a4`](#insn-00bcb1a4)

~~~json
{
  "source": "00bcb1a4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb1a8`](#insn-00bcb1a8)

~~~json
{
  "source": "00bcb1a8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb1ac`](#insn-00bcb1ac)

~~~json
{
  "source": "00bcb1ac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcb1b8`](#insn-00bcb1b8)

~~~json
{
  "source": "00bcb1b8",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bcaca8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc736c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-58603ad3d2d2cd89d9e2c21c340128b9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcaca8",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal5FetchEm",
  "size": 492,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "484d63f5b10ca0c9937e15fd789184f1d60e88702bb6c1b7abd90d0f555656c7",
  "source_text_sha256": "484d63f5b10ca0c9937e15fd789184f1d60e88702bb6c1b7abd90d0f555656c7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcaca8",
        "00bcae93"
      ]
    ],
    "bytes_sha256": "dd482cb3446a2eff4e56c9dbca4224df20f96fcd4d2598ca54b1bb2247b17612",
    "instruction_count": 123,
    "instruction_bytes": 492,
    "body_bytes": 492,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c62430](../00c62/00c62430.md)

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
"Fetch native function fails"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3103 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal5FetchEm
               (undefined8 param_1,undefined8 *param_2,undefined8 param_3)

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
  _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E(auStack_78,puVar1,0,0,0);
  _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,auStack_78);
  _ZN8firebase12FutureHandleD2Ev(auStack_78);
  plVar8 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_2);
  uVar9 = FUN_00499dd4(plVar8,param_2[0x33],DAT_011566b8,param_3);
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
               PTR__ZN8firebase13remote_config8internal13FetchCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00ca09a8
               ,plVar11,lVar12);
  }
  else {
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_98,auStack_88);
    _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIvEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_
              (puVar1,auStack_98,1,"Fetch native function fails",auStack_78);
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
<a id="insn-00bcaca8"></a> `00bcaca8` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bcacac"></a> `00bcacac` | `fb 2b 00 f9` | str x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcacb0"></a> `00bcacb0` | `fa 67 06 a9` | stp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcacb4"></a> `00bcacb4` | `f8 5f 07 a9` | stp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcacb8"></a> `00bcacb8` | `f6 57 08 a9` | stp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcacbc"></a> `00bcacbc` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bcacc0"></a> `00bcacc0` | `fd 7b 0a a9` | stp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bcacc4"></a> `00bcacc4` | `fd 83 02 91` | add x29,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00bcacc8"></a> `00bcacc8` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcaccc"></a> `00bcaccc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bcacd0"></a> `00bcacd0` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bcacd4"></a> `00bcacd4` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bcacd8"></a> `00bcacd8` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00bcacdc"></a> `00bcacdc` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcace0"></a> `00bcace0` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bcace4"></a> `00bcace4` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcace8"></a> `00bcace8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcacec"></a> `00bcacec` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bcacf0"></a> `00bcacf0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bcacf4"></a> `00bcacf4` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00bcacf8"></a> `00bcacf8` | `66 53 02 94` | bl 0x00c5fa90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcacfc"></a> `00bcacfc` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcad00"></a> `00bcad00` | `e1 e3 00 91` | add x1,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcad04"></a> `00bcad04` | `53 53 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad08"></a> `00bcad08` | `e0 e3 00 91` | add x0,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcad0c"></a> `00bcad0c` | `75 52 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad10"></a> `00bcad10` | `e0 02 40 f9` | ldr x0,[x23] | `FALL_THROUGH`
<a id="insn-00bcad14"></a> `00bcad14` | `ef 53 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad18"></a> `00bcad18` | `e1 ce 40 f9` | ldr x1,[x23, #0x198] | `FALL_THROUGH`
<a id="insn-00bcad1c"></a> `00bcad1c` | `68 2c 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bcad20"></a> `00bcad20` | `02 5d 43 f9` | ldr x2,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bcad24"></a> `00bcad24` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcad28"></a> `00bcad28` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bcad2c"></a> `00bcad2c` | `2a 3c e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad30"></a> `00bcad30` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcad34"></a> `00bcad34` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcad38"></a> `00bcad38` | `9e 53 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad3c"></a> `00bcad3c` | `e0 01 00 36` | tbz w0,#0x0,0x00bcad78 | `CONDITIONAL_JUMP`
<a id="insn-00bcad40"></a> `00bcad40` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcad44"></a> `00bcad44` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcad48"></a> `00bcad48` | `42 53 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad4c"></a> `00bcad4c` | `e3 b6 ff d0` | adrp x3,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bcad50"></a> `00bcad50` | `63 b8 01 91` | add x3,x3,#0x6e | `FALL_THROUGH`
<a id="insn-00bcad54"></a> `00bcad54` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcad58"></a> `00bcad58` | `e4 e3 00 91` | add x4,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00bcad5c"></a> `00bcad5c` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bcad60"></a> `00bcad60` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcad64"></a> `00bcad64` | `23 53 02 94` | bl 0x00c5f9f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad68"></a> `00bcad68` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bcad6c"></a> `00bcad6c` | `5d 52 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad70"></a> `00bcad70` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00bcad74"></a> `00bcad74` | `30 00 00 14` | b 0x00bcae34 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcad78"></a> `00bcad78` | `00 07 80 52` | mov w0,#0x38 | `FALL_THROUGH`
<a id="insn-00bcad7c"></a> `00bcad7c` | `59 47 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcad80"></a> `00bcad80` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bcad84"></a> `00bcad84` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcad88"></a> `00bcad88` | `34 87 00 f8` | str x20,[x25], #0x8 | `FALL_THROUGH`
<a id="insn-00bcad8c"></a> `00bcad8c` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcad90"></a> `00bcad90` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00bcad94"></a> `00bcad94` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcad98"></a> `00bcad98` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcad9c"></a> `00bcad9c` | `2d 53 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcada0"></a> `00bcada0` | `c0 82 00 91` | add x0,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00bcada4"></a> `00bcada4` | `d7 0e 00 f9` | str x23,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00bcada8"></a> `00bcada8` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bcadac"></a> `00bcadac` | `09 5e 02 94` | bl 0x00c625d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcadb0"></a> `00bcadb0` | `f9 03 40 f9` | ldr x25,[sp] | `FALL_THROUGH`
<a id="insn-00bcadb4"></a> `00bcadb4` | `99 02 00 b4` | cbz x25,0x00bcae04 | `CONDITIONAL_JUMP`
<a id="insn-00bcadb8"></a> `00bcadb8` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcadbc"></a> `00bcadbc` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bcadc0"></a> `00bcadc0` | `c0 01 00 54` | b.eq 0x00bcadf8 | `CONDITIONAL_JUMP`
<a id="insn-00bcadc4"></a> `00bcadc4` | `fb 03 08 aa` | mov x27,x8 | `FALL_THROUGH`
<a id="insn-00bcadc8"></a> `00bcadc8` | `69 8f 5e 38` | ldrb w9,[x27, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bcadcc"></a> `00bcadcc` | `c9 00 00 37` | tbnz w9,#0x0,0x00bcade4 | `CONDITIONAL_JUMP`
<a id="insn-00bcadd0"></a> `00bcadd0` | `3f 03 1b eb` | cmp x25,x27 | `FALL_THROUGH`
<a id="insn-00bcadd4"></a> `00bcadd4` | `e8 03 1b aa` | mov x8,x27 | `FALL_THROUGH`
<a id="insn-00bcadd8"></a> `00bcadd8` | `c0 00 00 54` | b.eq 0x00bcadf0 | `CONDITIONAL_JUMP`
<a id="insn-00bcaddc"></a> `00bcaddc` | `69 8f 5e 38` | ldrb w9,[x27, #-0x18]! | `FALL_THROUGH`
<a id="insn-00bcade0"></a> `00bcade0` | `89 ff 07 36` | tbz w9,#0x0,0x00bcadd0 | `CONDITIONAL_JUMP`
<a id="insn-00bcade4"></a> `00bcade4` | `00 81 5f f8` | ldur x0,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-00bcade8"></a> `00bcade8` | `46 47 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bcadec"></a> `00bcadec` | `f9 ff ff 17` | b 0x00bcadd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcadf0"></a> `00bcadf0` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00bcadf4"></a> `00bcadf4` | `02 00 00 14` | b 0x00bcadfc | `UNCONDITIONAL_JUMP`
<a id="insn-00bcadf8"></a> `00bcadf8` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00bcadfc"></a> `00bcadfc` | `f9 07 00 f9` | str x25,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bcae00"></a> `00bcae00` | `40 47 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bcae04"></a> `00bcae04` | `e8 02 48 39` | ldrb w8,[x23, #0x200] | `FALL_THROUGH`
<a id="insn-00bcae08"></a> `00bcae08` | `88 00 00 37` | tbnz w8,#0x0,0x00bcae18 | `CONDITIONAL_JUMP`
<a id="insn-00bcae0c"></a> `00bcae0c` | `e8 02 08 91` | add x8,x23,#0x200 | `FALL_THROUGH`
<a id="insn-00bcae10"></a> `00bcae10` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bcae14"></a> `00bcae14` | `02 00 00 14` | b 0x00bcae1c | `UNCONDITIONAL_JUMP`
<a id="insn-00bcae18"></a> `00bcae18` | `e4 0a 41 f9` | ldr x4,[x23, #0x210] | `FALL_THROUGH`
<a id="insn-00bcae1c"></a> `00bcae1c` | `a2 06 00 d0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcae20"></a> `00bcae20` | `42 d4 44 f9` | ldr x2,[x2, #0x9a8] | `FALL_THROUGH`
<a id="insn-00bcae24"></a> `00bcae24` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcae28"></a> `00bcae28` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcae2c"></a> `00bcae2c` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bcae30"></a> `00bcae30` | `58 53 02 94` | bl 0x00c5fb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bcae34"></a> `00bcae34` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcae38"></a> `00bcae38` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcae3c"></a> `00bcae3c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcae40"></a> `00bcae40` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcae44"></a> `00bcae44` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcae48"></a> `00bcae48` | `e2 a3 00 91` | add x2,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcae4c"></a> `00bcae4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcae50"></a> `00bcae50` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcae54"></a> `00bcae54` | `f3 52 02 94` | bl 0x00c5fa20 | `UNCONDITIONAL_CALL`
<a id="insn-00bcae58"></a> `00bcae58` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00bcae5c"></a> `00bcae5c` | `21 52 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcae60"></a> `00bcae60` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00bcae64"></a> `00bcae64` | `e9 27 40 f9` | ldr x9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00bcae68"></a> `00bcae68` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcae6c"></a> `00bcae6c` | `21 01 00 54` | b.ne 0x00bcae90 | `CONDITIONAL_JUMP`
<a id="insn-00bcae70"></a> `00bcae70` | `fd 7b 4a a9` | ldp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00bcae74"></a> `00bcae74` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00bcae78"></a> `00bcae78` | `f6 57 48 a9` | ldp x22,x21,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bcae7c"></a> `00bcae7c` | `f8 5f 47 a9` | ldp x24,x23,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bcae80"></a> `00bcae80` | `fa 67 46 a9` | ldp x26,x25,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcae84"></a> `00bcae84` | `fb 2b 40 f9` | ldr x27,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcae88"></a> `00bcae88` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00bcae8c"></a> `00bcae8c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcae90"></a> `00bcae90` | `28 47 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcaca8`](#insn-00bcaca8) 範囲 `[['00bcaca8', '00bcad3f']]`
  - `CONDITIONAL_JUMP` [`00bcad3c`](#insn-00bcad3c) → [`00bcad78`](#insn-00bcad78)
  - `FALL_THROUGH` [`00bcad3c`](#insn-00bcad3c) → [`00bcad40`](#insn-00bcad40)
- ブロック [`00bcad40`](#insn-00bcad40) 範囲 `[['00bcad40', '00bcad77']]`
  - `UNCONDITIONAL_JUMP` [`00bcad74`](#insn-00bcad74) → [`00bcae34`](#insn-00bcae34)
- ブロック [`00bcad78`](#insn-00bcad78) 範囲 `[['00bcad78', '00bcadb7']]`
  - `CONDITIONAL_JUMP` [`00bcadb4`](#insn-00bcadb4) → [`00bcae04`](#insn-00bcae04)
  - `FALL_THROUGH` [`00bcadb4`](#insn-00bcadb4) → [`00bcadb8`](#insn-00bcadb8)
- ブロック [`00bcadb8`](#insn-00bcadb8) 範囲 `[['00bcadb8', '00bcadc3']]`
  - `CONDITIONAL_JUMP` [`00bcadc0`](#insn-00bcadc0) → [`00bcadf8`](#insn-00bcadf8)
  - `FALL_THROUGH` [`00bcadc0`](#insn-00bcadc0) → [`00bcadc4`](#insn-00bcadc4)
- ブロック [`00bcadc4`](#insn-00bcadc4) 範囲 `[['00bcadc4', '00bcadcf']]`
  - `CONDITIONAL_JUMP` [`00bcadcc`](#insn-00bcadcc) → [`00bcade4`](#insn-00bcade4)
  - `FALL_THROUGH` [`00bcadcc`](#insn-00bcadcc) → [`00bcadd0`](#insn-00bcadd0)
- ブロック [`00bcadd0`](#insn-00bcadd0) 範囲 `[['00bcadd0', '00bcaddb']]`
  - `CONDITIONAL_JUMP` [`00bcadd8`](#insn-00bcadd8) → [`00bcadf0`](#insn-00bcadf0)
  - `FALL_THROUGH` [`00bcadd8`](#insn-00bcadd8) → [`00bcaddc`](#insn-00bcaddc)
- ブロック [`00bcaddc`](#insn-00bcaddc) 範囲 `[['00bcaddc', '00bcade3']]`
  - `CONDITIONAL_JUMP` [`00bcade0`](#insn-00bcade0) → [`00bcadd0`](#insn-00bcadd0)
  - `FALL_THROUGH` [`00bcade0`](#insn-00bcade0) → [`00bcade4`](#insn-00bcade4)
- ブロック [`00bcade4`](#insn-00bcade4) 範囲 `[['00bcade4', '00bcadef']]`
  - `UNCONDITIONAL_JUMP` [`00bcadec`](#insn-00bcadec) → [`00bcadd0`](#insn-00bcadd0)
- ブロック [`00bcadf0`](#insn-00bcadf0) 範囲 `[['00bcadf0', '00bcadf7']]`
  - `UNCONDITIONAL_JUMP` [`00bcadf4`](#insn-00bcadf4) → [`00bcadfc`](#insn-00bcadfc)
- ブロック [`00bcadf8`](#insn-00bcadf8) 範囲 `[['00bcadf8', '00bcadfb']]`
  - `FALL_THROUGH` [`00bcadf8`](#insn-00bcadf8) → [`00bcadfc`](#insn-00bcadfc)
- ブロック [`00bcadfc`](#insn-00bcadfc) 範囲 `[['00bcadfc', '00bcae03']]`
  - `FALL_THROUGH` [`00bcae00`](#insn-00bcae00) → [`00bcae04`](#insn-00bcae04)
- ブロック [`00bcae04`](#insn-00bcae04) 範囲 `[['00bcae04', '00bcae0b']]`
  - `CONDITIONAL_JUMP` [`00bcae08`](#insn-00bcae08) → [`00bcae18`](#insn-00bcae18)
  - `FALL_THROUGH` [`00bcae08`](#insn-00bcae08) → [`00bcae0c`](#insn-00bcae0c)
- ブロック [`00bcae0c`](#insn-00bcae0c) 範囲 `[['00bcae0c', '00bcae17']]`
  - `UNCONDITIONAL_JUMP` [`00bcae14`](#insn-00bcae14) → [`00bcae1c`](#insn-00bcae1c)
- ブロック [`00bcae18`](#insn-00bcae18) 範囲 `[['00bcae18', '00bcae1b']]`
  - `FALL_THROUGH` [`00bcae18`](#insn-00bcae18) → [`00bcae1c`](#insn-00bcae1c)
- ブロック [`00bcae1c`](#insn-00bcae1c) 範囲 `[['00bcae1c', '00bcae33']]`
  - `FALL_THROUGH` [`00bcae30`](#insn-00bcae30) → [`00bcae34`](#insn-00bcae34)
- ブロック [`00bcae34`](#insn-00bcae34) 範囲 `[['00bcae34', '00bcae6f']]`
  - `CONDITIONAL_JUMP` [`00bcae6c`](#insn-00bcae6c) → [`00bcae90`](#insn-00bcae90)
  - `FALL_THROUGH` [`00bcae6c`](#insn-00bcae6c) → [`00bcae70`](#insn-00bcae70)
- ブロック [`00bcae70`](#insn-00bcae70) 範囲 `[['00bcae70', '00bcae8f']]`
- ブロック [`00bcae90`](#insn-00bcae90) 範囲 `[['00bcae90', '00bcae93']]`

## 命令位置別の参照

- [`00bcacac`](#insn-00bcacac) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacb0`](#insn-00bcacb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacb4`](#insn-00bcacb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacb8`](#insn-00bcacb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacbc`](#insn-00bcacbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacc0`](#insn-00bcacc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcace0`](#insn-00bcace0) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcacf8`](#insn-00bcacf8) → [`00c5fa90`](../00c5f/00c5fa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa90` · 推定シンボル `None` · 推定型 `None`
- [`00bcad04`](#insn-00bcad04) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcad0c`](#insn-00bcad0c) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad14`](#insn-00bcad14) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad20`](#insn-00bcad20) → `011566b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcad2c`](#insn-00bcad2c) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bcad38`](#insn-00bcad38) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad3c`](#insn-00bcad3c) → [`00bcad78`](#insn-00bcad78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad48`](#insn-00bcad48) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcad50`](#insn-00bcad50) → `002a806e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcad64`](#insn-00bcad64) → [`00c5f9f0`](../00c5f/00c5f9f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f9f0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad6c`](#insn-00bcad6c) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad74`](#insn-00bcad74) → [`00bcae34`](#insn-00bcae34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad7c`](#insn-00bcad7c) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bcad8c`](#insn-00bcad8c) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad90`](#insn-00bcad90) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcad9c`](#insn-00bcad9c) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bcadac`](#insn-00bcadac) → [`00c625d0`](../00c62/00c625d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c625d0` · 推定シンボル `None` · 推定型 `None`
- [`00bcadb0`](#insn-00bcadb0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadb4`](#insn-00bcadb4) → [`00bcae04`](#insn-00bcae04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadb8`](#insn-00bcadb8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadc0`](#insn-00bcadc0) → [`00bcadf8`](#insn-00bcadf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadcc`](#insn-00bcadcc) → [`00bcade4`](#insn-00bcade4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadd8`](#insn-00bcadd8) → [`00bcadf0`](#insn-00bcadf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcade0`](#insn-00bcade0) → [`00bcadd0`](#insn-00bcadd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcade8`](#insn-00bcade8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bcadec`](#insn-00bcadec) → [`00bcadd0`](#insn-00bcadd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadf0`](#insn-00bcadf0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadf4`](#insn-00bcadf4) → [`00bcadfc`](#insn-00bcadfc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcadfc`](#insn-00bcadfc) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae00`](#insn-00bcae00) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bcae08`](#insn-00bcae08) → [`00bcae18`](#insn-00bcae18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae14`](#insn-00bcae14) → [`00bcae1c`](#insn-00bcae1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae20`](#insn-00bcae20) → `00ca09a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcae20`](#insn-00bcae20) → [`00bc9fa8`](../00bc9/00bc9fa8.md) · `PARAM` · `ANALYSIS` · 関数 `00bc9fa8` · 推定シンボル `_ZN8firebase13remote_config8internal13FetchCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00bcae30`](#insn-00bcae30) → [`00c5fb90`](../00c5f/00c5fb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb90` · 推定シンボル `None` · 推定型 `None`
- [`00bcae54`](#insn-00bcae54) → [`00c5fa20`](../00c5f/00c5fa20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa20` · 推定シンボル `None` · 推定型 `None`
- [`00bcae5c`](#insn-00bcae5c) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bcae64`](#insn-00bcae64) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae6c`](#insn-00bcae6c) → [`00bcae90`](#insn-00bcae90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae70`](#insn-00bcae70) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae74`](#insn-00bcae74) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae78`](#insn-00bcae78) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae7c`](#insn-00bcae7c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae80`](#insn-00bcae80) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae84`](#insn-00bcae84) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcae90`](#insn-00bcae90) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcacac`](#insn-00bcacac)

~~~json
{
  "source": "00bcacac",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacb0`](#insn-00bcacb0)

~~~json
{
  "source": "00bcacb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacb4`](#insn-00bcacb4)

~~~json
{
  "source": "00bcacb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacb8`](#insn-00bcacb8)

~~~json
{
  "source": "00bcacb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacbc`](#insn-00bcacbc)

~~~json
{
  "source": "00bcacbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacc0`](#insn-00bcacc0)

~~~json
{
  "source": "00bcacc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcace0`](#insn-00bcace0)

~~~json
{
  "source": "00bcace0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcacf8`](#insn-00bcacf8)

~~~json
{
  "source": "00bcacf8",
  "target": "00c5fa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad04`](#insn-00bcad04)

~~~json
{
  "source": "00bcad04",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad0c`](#insn-00bcad0c)

~~~json
{
  "source": "00bcad0c",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad14`](#insn-00bcad14)

~~~json
{
  "source": "00bcad14",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad20`](#insn-00bcad20)

~~~json
{
  "source": "00bcad20",
  "target": "011566b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcad2c`](#insn-00bcad2c)

~~~json
{
  "source": "00bcad2c",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad38`](#insn-00bcad38)

~~~json
{
  "source": "00bcad38",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad3c`](#insn-00bcad3c)

~~~json
{
  "source": "00bcad3c",
  "target": "00bcad78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad48`](#insn-00bcad48)

~~~json
{
  "source": "00bcad48",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad50`](#insn-00bcad50)

~~~json
{
  "source": "00bcad50",
  "target": "002a806e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a806e",
  "offset": 0,
  "size": 28,
  "datatype": "string",
  "bytes": "4665746368206e61746976652066756e6374696f6e206661696c7300",
  "capture_start": "002a806e",
  "capture_bytes": 28,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bcad64`](#insn-00bcad64)

~~~json
{
  "source": "00bcad64",
  "target": "00c5f9f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad6c`](#insn-00bcad6c)

~~~json
{
  "source": "00bcad6c",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad74`](#insn-00bcad74)

~~~json
{
  "source": "00bcad74",
  "target": "00bcae34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad7c`](#insn-00bcad7c)

~~~json
{
  "source": "00bcad7c",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcad8c`](#insn-00bcad8c)

~~~json
{
  "source": "00bcad8c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad90`](#insn-00bcad90)

~~~json
{
  "source": "00bcad90",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcad9c`](#insn-00bcad9c)

~~~json
{
  "source": "00bcad9c",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcadac`](#insn-00bcadac)

~~~json
{
  "source": "00bcadac",
  "target": "00c625d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcadb0`](#insn-00bcadb0)

~~~json
{
  "source": "00bcadb0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadb4`](#insn-00bcadb4)

~~~json
{
  "source": "00bcadb4",
  "target": "00bcae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadb8`](#insn-00bcadb8)

~~~json
{
  "source": "00bcadb8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadc0`](#insn-00bcadc0)

~~~json
{
  "source": "00bcadc0",
  "target": "00bcadf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadcc`](#insn-00bcadcc)

~~~json
{
  "source": "00bcadcc",
  "target": "00bcade4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadd8`](#insn-00bcadd8)

~~~json
{
  "source": "00bcadd8",
  "target": "00bcadf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcade0`](#insn-00bcade0)

~~~json
{
  "source": "00bcade0",
  "target": "00bcadd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcade8`](#insn-00bcade8)

~~~json
{
  "source": "00bcade8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcadec`](#insn-00bcadec)

~~~json
{
  "source": "00bcadec",
  "target": "00bcadd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadf0`](#insn-00bcadf0)

~~~json
{
  "source": "00bcadf0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadf4`](#insn-00bcadf4)

~~~json
{
  "source": "00bcadf4",
  "target": "00bcadfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcadfc`](#insn-00bcadfc)

~~~json
{
  "source": "00bcadfc",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae00`](#insn-00bcae00)

~~~json
{
  "source": "00bcae00",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae08`](#insn-00bcae08)

~~~json
{
  "source": "00bcae08",
  "target": "00bcae18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae14`](#insn-00bcae14)

~~~json
{
  "source": "00bcae14",
  "target": "00bcae1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae20`](#insn-00bcae20)

~~~json
{
  "source": "00bcae20",
  "target": "00ca09a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca09a8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcae20`](#insn-00bcae20)

~~~json
{
  "source": "00bcae20",
  "target": "00bc9fa8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae30`](#insn-00bcae30)

~~~json
{
  "source": "00bcae30",
  "target": "00c5fb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae54`](#insn-00bcae54)

~~~json
{
  "source": "00bcae54",
  "target": "00c5fa20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae5c`](#insn-00bcae5c)

~~~json
{
  "source": "00bcae5c",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcae64`](#insn-00bcae64)

~~~json
{
  "source": "00bcae64",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae6c`](#insn-00bcae6c)

~~~json
{
  "source": "00bcae6c",
  "target": "00bcae90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae70`](#insn-00bcae70)

~~~json
{
  "source": "00bcae70",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae74`](#insn-00bcae74)

~~~json
{
  "source": "00bcae74",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae78`](#insn-00bcae78)

~~~json
{
  "source": "00bcae78",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae7c`](#insn-00bcae7c)

~~~json
{
  "source": "00bcae7c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae80`](#insn-00bcae80)

~~~json
{
  "source": "00bcae80",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae84`](#insn-00bcae84)

~~~json
{
  "source": "00bcae84",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcae90`](#insn-00bcae90)

~~~json
{
  "source": "00bcae90",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bcd1cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc9890`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-831331bf418efbc6ceee042b21d4dbc9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcd1cc",
  "name": "_ZN8firebase13remote_config8internal20RemoteConfigInternal7GetDataEPKcPNS0_9ValueInfoE",
  "size": 348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0e1cfe377b658f9a54ddd6c8af28c1083a3081f6f043de135e487b26d44902c0",
  "source_text_sha256": "0e1cfe377b658f9a54ddd6c8af28c1083a3081f6f043de135e487b26d44902c0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcd1cc",
        "00bcd327"
      ]
    ],
    "bytes_sha256": "4c8fbbef18213f70671865b588c9abb4a55801b6d2611d4ed7d30b1db8c3296b",
    "instruction_count": 87,
    "instruction_bytes": 348,
    "body_bytes": 348,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00c62460](../00c62/00c62460.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00bcccb0](../00bcc/00bcccb0.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c600c0](../00c60/00c600c0.md)

## 関連文字列（未確認候補）

~~~text
"Remote Config: Failed to retrieve %s value from key %s"
"vector"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2005 bytes

~~~c

void _ZN8firebase13remote_config8internal20RemoteConfigInternal7GetDataEPKcPNS0_9ValueInfoE
               (undefined8 *param_1,undefined8 *param_2,undefined8 param_3,long param_4)

{
  undefined8 uVar1;
  long lVar2;
  bool bVar3;
  char cVar4;
  long *plVar5;
  long lVar6;
  undefined8 uVar7;
  ulong uVar8;
  undefined8 local_70;
  undefined8 uStack_68;
  undefined8 local_60;
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  plVar5 = (long *)_ZNK8firebase3App9GetJNIEnvEv(*param_2);
  lVar6 = FUN_00bcccb0(plVar5,param_2[0x33],param_3,param_4);
  if (lVar6 != 0) {
    uVar7 = FUN_00499dd4(plVar5,lVar6,DAT_011566f8);
    uVar8 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar5);
    uVar1 = 0;
    if ((uVar8 & 1) == 0) {
      uVar1 = uVar7;
    }
    cVar4 = (**(code **)(*plVar5 + 0x720))(plVar5);
    bVar3 = cVar4 == '\0';
    if (!bVar3) {
      (**(code **)(*plVar5 + 0x80))(plVar5);
      (**(code **)(*plVar5 + 0x88))(plVar5);
      _ZN8firebase8LogErrorEPKcz
                ("Remote Config: Failed to retrieve %s value from key %s","vector",param_3);
    }
                    /* try { // try from 00bcd2b8 to 00ccd317 has its CatchHandler @ 00bcd2b8
                       catch() { ... } // from try @ 00bcd2b8 with catch @ 00bcd2b8
                       catch() { ... } // from try @ 00bcd340 with catch @ 00bcd2b8 */
    (**(code **)(*plVar5 + 0xb8))(plVar5,lVar6);
    if (bVar3) {
      _ZN8firebase4util20JniByteArrayToVectorEP7_JNIEnvP8_jobject(&local_70,plVar5,uVar1);
      param_1[1] = uStack_68;
      *param_1 = local_70;
      param_1[2] = local_60;
    }
    if (param_4 != 0) {
      *(bool *)(param_4 + 4) = bVar3;
    }
  }
  if (*(long *)(lVar2 + 0x28) != local_58) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
                    /* try { // try from 00bcd318 to 00ccd33f has its CatchHandler @ 00bcd390 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcd1cc"></a> `00bcd1cc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcd1d0"></a> `00bcd1d0` | `f9 13 00 f9` | str x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcd1d4"></a> `00bcd1d4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcd1d8"></a> `00bcd1d8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcd1dc"></a> `00bcd1dc` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcd1e0"></a> `00bcd1e0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcd1e4"></a> `00bcd1e4` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bcd1e8"></a> `00bcd1e8` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bcd1ec"></a> `00bcd1ec` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bcd1f0"></a> `00bcd1f0` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcd1f4"></a> `00bcd1f4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcd1f8"></a> `00bcd1f8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bcd1fc"></a> `00bcd1fc` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00bcd200"></a> `00bcd200` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcd204"></a> `00bcd204` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-00bcd208"></a> `00bcd208` | `9f 0a 00 f9` | str xzr,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd20c"></a> `00bcd20c` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-00bcd210"></a> `00bcd210` | `b0 4a 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd214"></a> `00bcd214` | `c1 ce 40 f9` | ldr x1,[x22, #0x198] | `FALL_THROUGH`
<a id="insn-00bcd218"></a> `00bcd218` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcd21c"></a> `00bcd21c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00bcd220"></a> `00bcd220` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-00bcd224"></a> `00bcd224` | `a3 fe ff 97` | bl 0x00bcccb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd228"></a> `00bcd228` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bcd22c"></a> `00bcd22c` | `60 06 00 b4` | cbz x0,0x00bcd2f8 | `CONDITIONAL_JUMP`
<a id="insn-00bcd230"></a> `00bcd230` | `48 2c 00 b0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bcd234"></a> `00bcd234` | `02 7d 43 f9` | ldr x2,[x8, #0x6f8] | `FALL_THROUGH`
<a id="insn-00bcd238"></a> `00bcd238` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd23c"></a> `00bcd23c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcd240"></a> `00bcd240` | `e5 32 e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd244"></a> `00bcd244` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bcd248"></a> `00bcd248` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd24c"></a> `00bcd24c` | `59 4a 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd250"></a> `00bcd250` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcd254"></a> `00bcd254` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd258"></a> `00bcd258` | `f8 13 98 9a` | csel x24,xzr,x24,ne | `FALL_THROUGH`
<a id="insn-00bcd25c"></a> `00bcd25c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bcd260"></a> `00bcd260` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd264"></a> `00bcd264` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcd268"></a> `00bcd268` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bcd26c"></a> `00bcd26c` | `20 02 00 54` | b.eq 0x00bcd2b0 | `CONDITIONAL_JUMP`
<a id="insn-00bcd270"></a> `00bcd270` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcd274"></a> `00bcd274` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bcd278"></a> `00bcd278` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd27c"></a> `00bcd27c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcd280"></a> `00bcd280` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcd284"></a> `00bcd284` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bcd288"></a> `00bcd288` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd28c"></a> `00bcd28c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcd290"></a> `00bcd290` | `a0 b6 ff 90` | adrp x0,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bcd294"></a> `00bcd294` | `41 b7 ff f0` | adrp x1,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bcd298"></a> `00bcd298` | `00 24 25 91` | add x0,x0,#0x949 | `FALL_THROUGH`
<a id="insn-00bcd29c"></a> `00bcd29c` | `21 70 34 91` | add x1,x1,#0xd1c | `FALL_THROUGH`
<a id="insn-00bcd2a0"></a> `00bcd2a0` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00bcd2a4"></a> `00bcd2a4` | `93 49 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd2a8"></a> `00bcd2a8` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd2ac"></a> `00bcd2ac` | `02 00 00 14` | b 0x00bcd2b4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcd2b0"></a> `00bcd2b0` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00bcd2b4"></a> `00bcd2b4` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bcd2b8"></a> `00bcd2b8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bcd2bc"></a> `00bcd2bc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd2c0"></a> `00bcd2c0` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bcd2c4"></a> `00bcd2c4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcd2c8"></a> `00bcd2c8` | `37 01 00 37` | tbnz w23,#0x0,0x00bcd2ec | `CONDITIONAL_JUMP`
<a id="insn-00bcd2cc"></a> `00bcd2cc` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bcd2d0"></a> `00bcd2d0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcd2d4"></a> `00bcd2d4` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bcd2d8"></a> `00bcd2d8` | `7a 4b 02 94` | bl 0x00c600c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcd2dc"></a> `00bcd2dc` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00bcd2e0"></a> `00bcd2e0` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd2e4"></a> `00bcd2e4` | `80 02 80 3d` | str q0,[x20] | `FALL_THROUGH`
<a id="insn-00bcd2e8"></a> `00bcd2e8` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bcd2ec"></a> `00bcd2ec` | `73 00 00 b4` | cbz x19,0x00bcd2f8 | `CONDITIONAL_JUMP`
<a id="insn-00bcd2f0"></a> `00bcd2f0` | `e8 02 00 52` | eor w8,w23,#0x1 | `FALL_THROUGH`
<a id="insn-00bcd2f4"></a> `00bcd2f4` | `68 12 00 39` | strb w8,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00bcd2f8"></a> `00bcd2f8` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bcd2fc"></a> `00bcd2fc` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bcd300"></a> `00bcd300` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcd304"></a> `00bcd304` | `01 01 00 54` | b.ne 0x00bcd324 | `CONDITIONAL_JUMP`
<a id="insn-00bcd308"></a> `00bcd308` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bcd30c"></a> `00bcd30c` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bcd310"></a> `00bcd310` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bcd314"></a> `00bcd314` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcd318"></a> `00bcd318` | `f9 13 40 f9` | ldr x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcd31c"></a> `00bcd31c` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bcd320"></a> `00bcd320` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bcd324"></a> `00bcd324` | `03 3e 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcd1cc`](#insn-00bcd1cc) 範囲 `[['00bcd1cc', '00bcd22f']]`
  - `CONDITIONAL_JUMP` [`00bcd22c`](#insn-00bcd22c) → [`00bcd2f8`](#insn-00bcd2f8)
  - `FALL_THROUGH` [`00bcd22c`](#insn-00bcd22c) → [`00bcd230`](#insn-00bcd230)
- ブロック [`00bcd230`](#insn-00bcd230) 範囲 `[['00bcd230', '00bcd26f']]`
  - `CONDITIONAL_JUMP` [`00bcd26c`](#insn-00bcd26c) → [`00bcd2b0`](#insn-00bcd2b0)
  - `FALL_THROUGH` [`00bcd26c`](#insn-00bcd26c) → [`00bcd270`](#insn-00bcd270)
- ブロック [`00bcd270`](#insn-00bcd270) 範囲 `[['00bcd270', '00bcd2af']]`
  - `UNCONDITIONAL_JUMP` [`00bcd2ac`](#insn-00bcd2ac) → [`00bcd2b4`](#insn-00bcd2b4)
- ブロック [`00bcd2b0`](#insn-00bcd2b0) 範囲 `[['00bcd2b0', '00bcd2b3']]`
  - `FALL_THROUGH` [`00bcd2b0`](#insn-00bcd2b0) → [`00bcd2b4`](#insn-00bcd2b4)
- ブロック [`00bcd2b4`](#insn-00bcd2b4) 範囲 `[['00bcd2b4', '00bcd2b7']]`
  - `FALL_THROUGH` [`00bcd2b4`](#insn-00bcd2b4) → [`00bcd2b8`](#insn-00bcd2b8)
- ブロック [`00bcd2b8`](#insn-00bcd2b8) 範囲 `[['00bcd2b8', '00bcd2cb']]`
  - `CONDITIONAL_JUMP` [`00bcd2c8`](#insn-00bcd2c8) → [`00bcd2ec`](#insn-00bcd2ec)
  - `FALL_THROUGH` [`00bcd2c8`](#insn-00bcd2c8) → [`00bcd2cc`](#insn-00bcd2cc)
- ブロック [`00bcd2cc`](#insn-00bcd2cc) 範囲 `[['00bcd2cc', '00bcd2eb']]`
  - `FALL_THROUGH` [`00bcd2e8`](#insn-00bcd2e8) → [`00bcd2ec`](#insn-00bcd2ec)
- ブロック [`00bcd2ec`](#insn-00bcd2ec) 範囲 `[['00bcd2ec', '00bcd2ef']]`
  - `CONDITIONAL_JUMP` [`00bcd2ec`](#insn-00bcd2ec) → [`00bcd2f8`](#insn-00bcd2f8)
  - `FALL_THROUGH` [`00bcd2ec`](#insn-00bcd2ec) → [`00bcd2f0`](#insn-00bcd2f0)
- ブロック [`00bcd2f0`](#insn-00bcd2f0) 範囲 `[['00bcd2f0', '00bcd2f7']]`
  - `FALL_THROUGH` [`00bcd2f4`](#insn-00bcd2f4) → [`00bcd2f8`](#insn-00bcd2f8)
- ブロック [`00bcd2f8`](#insn-00bcd2f8) 範囲 `[['00bcd2f8', '00bcd307']]`
  - `CONDITIONAL_JUMP` [`00bcd304`](#insn-00bcd304) → [`00bcd324`](#insn-00bcd324)
  - `FALL_THROUGH` [`00bcd304`](#insn-00bcd304) → [`00bcd308`](#insn-00bcd308)
- ブロック [`00bcd308`](#insn-00bcd308) 範囲 `[['00bcd308', '00bcd317']]`
  - `FALL_THROUGH` [`00bcd314`](#insn-00bcd314) → [`00bcd318`](#insn-00bcd318)
- ブロック [`00bcd318`](#insn-00bcd318) 範囲 `[['00bcd318', '00bcd323']]`
- ブロック [`00bcd324`](#insn-00bcd324) 範囲 `[['00bcd324', '00bcd327']]`

## 命令位置別の参照

- [`00bcd1d0`](#insn-00bcd1d0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd1d4`](#insn-00bcd1d4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd1d8`](#insn-00bcd1d8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd1dc`](#insn-00bcd1dc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd1e0`](#insn-00bcd1e0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd200`](#insn-00bcd200) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd210`](#insn-00bcd210) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd224`](#insn-00bcd224) → [`00bcccb0`](../00bcc/00bcccb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bcccb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd22c`](#insn-00bcd22c) → [`00bcd2f8`](#insn-00bcd2f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd234`](#insn-00bcd234) → `011566f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcd240`](#insn-00bcd240) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bcd24c`](#insn-00bcd24c) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd26c`](#insn-00bcd26c) → [`00bcd2b0`](#insn-00bcd2b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd298`](#insn-00bcd298) → `002a1949`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcd29c`](#insn-00bcd29c) → `002b8d1c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcd2a4`](#insn-00bcd2a4) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2ac`](#insn-00bcd2ac) → [`00bcd2b4`](#insn-00bcd2b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2c8`](#insn-00bcd2c8) → [`00bcd2ec`](#insn-00bcd2ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2d8`](#insn-00bcd2d8) → [`00c600c0`](../00c60/00c600c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c600c0` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2dc`](#insn-00bcd2dc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2e0`](#insn-00bcd2e0) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2ec`](#insn-00bcd2ec) → [`00bcd2f8`](#insn-00bcd2f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd2fc`](#insn-00bcd2fc) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd304`](#insn-00bcd304) → [`00bcd324`](#insn-00bcd324) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd308`](#insn-00bcd308) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd30c`](#insn-00bcd30c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd310`](#insn-00bcd310) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd314`](#insn-00bcd314) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd318`](#insn-00bcd318) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcd324`](#insn-00bcd324) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcd1d0`](#insn-00bcd1d0)

~~~json
{
  "source": "00bcd1d0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd1d4`](#insn-00bcd1d4)

~~~json
{
  "source": "00bcd1d4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd1d8`](#insn-00bcd1d8)

~~~json
{
  "source": "00bcd1d8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd1dc`](#insn-00bcd1dc)

~~~json
{
  "source": "00bcd1dc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd1e0`](#insn-00bcd1e0)

~~~json
{
  "source": "00bcd1e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd200`](#insn-00bcd200)

~~~json
{
  "source": "00bcd200",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd210`](#insn-00bcd210)

~~~json
{
  "source": "00bcd210",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd224`](#insn-00bcd224)

~~~json
{
  "source": "00bcd224",
  "target": "00bcccb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd22c`](#insn-00bcd22c)

~~~json
{
  "source": "00bcd22c",
  "target": "00bcd2f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd234`](#insn-00bcd234)

~~~json
{
  "source": "00bcd234",
  "target": "011566f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcd240`](#insn-00bcd240)

~~~json
{
  "source": "00bcd240",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd24c`](#insn-00bcd24c)

~~~json
{
  "source": "00bcd24c",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd26c`](#insn-00bcd26c)

~~~json
{
  "source": "00bcd26c",
  "target": "00bcd2b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd298`](#insn-00bcd298)

~~~json
{
  "source": "00bcd298",
  "target": "002a1949",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1949",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a1949",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcd29c`](#insn-00bcd29c)

~~~json
{
  "source": "00bcd29c",
  "target": "002b8d1c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8d1c",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "766563746f7200",
  "capture_start": "002b8d1c",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bcd2a4`](#insn-00bcd2a4)

~~~json
{
  "source": "00bcd2a4",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd2ac`](#insn-00bcd2ac)

~~~json
{
  "source": "00bcd2ac",
  "target": "00bcd2b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd2c8`](#insn-00bcd2c8)

~~~json
{
  "source": "00bcd2c8",
  "target": "00bcd2ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd2d8`](#insn-00bcd2d8)

~~~json
{
  "source": "00bcd2d8",
  "target": "00c600c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcd2dc`](#insn-00bcd2dc)

~~~json
{
  "source": "00bcd2dc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd2e0`](#insn-00bcd2e0)

~~~json
{
  "source": "00bcd2e0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd2ec`](#insn-00bcd2ec)

~~~json
{
  "source": "00bcd2ec",
  "target": "00bcd2f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd2fc`](#insn-00bcd2fc)

~~~json
{
  "source": "00bcd2fc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd304`](#insn-00bcd304)

~~~json
{
  "source": "00bcd304",
  "target": "00bcd324",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd308`](#insn-00bcd308)

~~~json
{
  "source": "00bcd308",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd30c`](#insn-00bcd30c)

~~~json
{
  "source": "00bcd30c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd310`](#insn-00bcd310)

~~~json
{
  "source": "00bcd310",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd314`](#insn-00bcd314)

~~~json
{
  "source": "00bcd314",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd318`](#insn-00bcd318)

~~~json
{
  "source": "00bcd318",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcd324`](#insn-00bcd324)

~~~json
{
  "source": "00bcd324",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

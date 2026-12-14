# 004fcdfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004fabcc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0010.md#compare-a511043dea466b6c7c173279ac02cc86)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004fcdfc",
  "name": "_ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_",
  "size": 496,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "13dd1afeb03ae20acc7182fc0076c7bf3e744f72a525bf1c825a9760ac1d176f",
  "source_text_sha256": "13dd1afeb03ae20acc7182fc0076c7bf3e744f72a525bf1c825a9760ac1d176f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004fcdfc",
        "004fcfe7"
      ],
      [
        "004fd054",
        "004fd057"
      ]
    ],
    "bytes_sha256": "3b5a0488c4969b5f6647f8e0eea721590b2d3d7da0708a39ea413d6179d7a04d",
    "instruction_count": 124,
    "instruction_bytes": 496,
    "body_bytes": 496,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d9a0](../00c5d/00c5d9a0.md)

## 呼び出し先

- [0043e0c0](../0043e/0043e0c0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cbc0](../00c5c/00c5cbc0.md)
- [00c5cbd0](../00c5c/00c5cbd0.md)
- [00c5cd00](../00c5c/00c5cd00.md)

## 関連文字列（未確認候補）

~~~text
" for provider "
"Unavailable "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3844 bytes

~~~c

void _ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
               (long *param_1,undefined8 param_2,byte *param_3,byte *param_4)

{
  long lVar1;
  void *pvVar2;
  undefined4 uVar3;
  byte bVar4;
  long lVar5;
  undefined *puVar6;
  ulong *puVar7;
  byte *pbVar8;
  ulong uVar9;
  void *pvVar10;
  void *pvVar11;
  undefined2 local_b0;
  void *local_a8;
  void *local_a0;
  byte local_98 [16];
  void *local_88;
  ulong local_80;
  ulong uStack_78;
  void *local_70;
  ulong local_60;
  ulong uStack_58;
  void *local_50;
  undefined4 local_40;
  undefined3 uStack_3c;
  long local_38;
  
  lVar5 = tpidr_el0;
  local_38 = *(long *)(lVar5 + 0x28);
  _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
            (local_98,"Unavailable ");
  puVar7 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                              (local_98,&DAT_002a1c3a);
  local_70 = (void *)puVar7[2];
  uStack_78 = puVar7[1];
  local_80 = *puVar7;
  puVar7[1] = 0;
  puVar7[2] = 0;
  *puVar7 = 0;
  uVar9 = *(ulong *)(param_3 + 8);
  pbVar8 = *(byte **)(param_3 + 0x10);
  if ((*param_3 & 1) == 0) {
    pbVar8 = param_3 + 1;
    uVar9 = (ulong)(*param_3 >> 1);
  }
  puVar7 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                              (&local_80,pbVar8,uVar9);
  local_50 = (void *)puVar7[2];
  uStack_58 = puVar7[1];
  local_60 = *puVar7;
  puVar7[1] = 0;
  puVar7[2] = 0;
  *puVar7 = 0;
  pvVar10 = *(void **)(param_4 + 8);
  pvVar11 = (void *)(ulong)(*param_4 >> 1);
  pvVar2 = pvVar11;
  if ((*param_4 & 1) != 0) {
    pvVar2 = pvVar10;
  }
  if (pvVar2 == (void *)0x0) {
    local_b0 = 0;
    uVar9 = 0;
  }
  else {
    _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
              (&local_b0," for provider ",param_4);
    uVar9 = (ulong)(byte)local_b0;
    pvVar10 = local_a8;
    pvVar11 = local_a0;
  }
  if ((uVar9 & 1) == 0) {
    pvVar11 = (void *)((long)&local_b0 + 1);
    pvVar10 = (void *)(uVar9 >> 1);
  }
  pbVar8 = (byte *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                             (&local_60,pvVar11,pvVar10);
  uVar3 = *(undefined4 *)(pbVar8 + 4);
  lVar1 = *(long *)(pbVar8 + 8);
  pvVar2 = *(void **)(pbVar8 + 0x10);
  pbVar8[0x10] = 0;
  puVar6 = PTR__ZTVN5Botan9ExceptionE_00c9fe20;
  pbVar8[0x11] = 0;
  pbVar8[0x12] = 0;
  pbVar8[0x13] = 0;
  pbVar8[0x14] = 0;
  pbVar8[0x15] = 0;
  pbVar8[0x16] = 0;
  pbVar8[0x17] = 0;
  local_40._0_3_ = (undefined3)*(undefined4 *)(pbVar8 + 1);
  local_40._3_1_ = (undefined1)uVar3;
  uStack_3c = (undefined3)((uint)uVar3 >> 8);
  bVar4 = *pbVar8;
  pbVar8[0] = 0;
  pbVar8[1] = 0;
  pbVar8[2] = 0;
  pbVar8[3] = 0;
  pbVar8[4] = 0;
  pbVar8[5] = 0;
  pbVar8[6] = 0;
  pbVar8[7] = 0;
  pbVar8[8] = 0;
  pbVar8[9] = 0;
  pbVar8[10] = 0;
  pbVar8[0xb] = 0;
  pbVar8[0xc] = 0;
  pbVar8[0xd] = 0;
  pbVar8[0xe] = 0;
  pbVar8[0xf] = 0;
  *param_1 = (long)(puVar6 + 0x10);
  if ((bVar4 & 1) == 0) {
    *(byte *)(param_1 + 1) = bVar4;
    param_1[2] = lVar1;
    param_1[3] = (long)pvVar2;
    *(undefined4 *)((long)param_1 + 9) = local_40;
    *(undefined4 *)((long)param_1 + 0xc) = uVar3;
  }
  else {
    FUN_0043e0c0(param_1 + 1,pvVar2);
    _ZdlPv(pvVar2);
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv(local_a0);
  }
  if ((local_60 & 1) != 0) {
    _ZdlPv(local_50);
  }
  if ((local_80 & 1) != 0) {
    _ZdlPv(local_70);
  }
  if ((local_98[0] & 1) != 0) {
    _ZdlPv(local_88);
  }
  *param_1 = (long)(PTR__ZTVN5Botan12Lookup_ErrorE_00ca0040 + 0x10);
  if (*(long *)(lVar5 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004fcdfc"></a> `004fcdfc` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-004fce00"></a> `004fce00` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004fce04"></a> `004fce04` | `f6 57 09 a9` | stp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004fce08"></a> `004fce08` | `f4 4f 0a a9` | stp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-004fce0c"></a> `004fce0c` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004fce10"></a> `004fce10` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004fce14"></a> `004fce14` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004fce18"></a> `004fce18` | `20 ee ff 90` | adrp x0,0x2c0000 | `FALL_THROUGH`
<a id="insn-004fce1c"></a> `004fce1c` | `00 38 2e 91` | add x0,x0,#0xb8e | `FALL_THROUGH`
<a id="insn-004fce20"></a> `004fce20` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-004fce24"></a> `004fce24` | `f4 03 03 aa` | mov x20,x3 | `FALL_THROUGH`
<a id="insn-004fce28"></a> `004fce28` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-004fce2c"></a> `004fce2c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004fce30"></a> `004fce30` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004fce34"></a> `004fce34` | `b3 7f 1d 94` | bl 0x00c5cd00 | `UNCONDITIONAL_CALL`
<a id="insn-004fce38"></a> `004fce38` | `21 ed ff b0` | adrp x1,0x2a1000 | `FALL_THROUGH`
<a id="insn-004fce3c"></a> `004fce3c` | `21 e8 30 91` | add x1,x1,#0xc3a | `FALL_THROUGH`
<a id="insn-004fce40"></a> `004fce40` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-004fce44"></a> `004fce44` | `5f 7f 1d 94` | bl 0x00c5cbc0 | `UNCONDITIONAL_CALL`
<a id="insn-004fce48"></a> `004fce48` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004fce4c"></a> `004fce4c` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004fce50"></a> `004fce50` | `e8 23 00 f9` | str x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004fce54"></a> `004fce54` | `e0 0f 80 3d` | str q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fce58"></a> `004fce58` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004fce5c"></a> `004fce5c` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004fce60"></a> `004fce60` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-004fce64"></a> `004fce64` | `aa a6 40 a9` | ldp x10,x9,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-004fce68"></a> `004fce68` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004fce6c"></a> `004fce6c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fce70"></a> `004fce70` | `21 15 95 9a` | csinc x1,x9,x21,ne | `FALL_THROUGH`
<a id="insn-004fce74"></a> `004fce74` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-004fce78"></a> `004fce78` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-004fce7c"></a> `004fce7c` | `55 7f 1d 94` | bl 0x00c5cbd0 | `UNCONDITIONAL_CALL`
<a id="insn-004fce80"></a> `004fce80` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004fce84"></a> `004fce84` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-004fce88"></a> `004fce88` | `a8 03 1e f8` | stur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004fce8c"></a> `004fce8c` | `a0 03 9d 3c` | stur q0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004fce90"></a> `004fce90` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004fce94"></a> `004fce94` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-004fce98"></a> `004fce98` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-004fce9c"></a> `004fce9c` | `89 06 40 f9` | ldr x9,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-004fcea0"></a> `004fcea0` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004fcea4"></a> `004fcea4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fcea8"></a> `004fcea8` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004fceac"></a> `004fceac` | `28 01 00 b4` | cbz x8,0x004fced0 | `CONDITIONAL_JUMP`
<a id="insn-004fceb0"></a> `004fceb0` | `80 ed ff b0` | adrp x0,0x2ad000 | `FALL_THROUGH`
<a id="insn-004fceb4"></a> `004fceb4` | `00 98 12 91` | add x0,x0,#0x4a6 | `FALL_THROUGH`
<a id="insn-004fceb8"></a> `004fceb8` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004fcebc"></a> `004fcebc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-004fcec0"></a> `004fcec0` | `90 7f 1d 94` | bl 0x00c5cd00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcec4"></a> `004fcec4` | `e9 ab 40 a9` | ldp x9,x10,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004fcec8"></a> `004fcec8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fcecc"></a> `004fcecc` | `02 00 00 14` | b 0x004fced4 | `UNCONDITIONAL_JUMP`
<a id="insn-004fced0"></a> `004fced0` | `ff 03 00 79` | strh wzr,[sp] | `FALL_THROUGH`
<a id="insn-004fced4"></a> `004fced4` | `0b 7d 01 53` | lsr w11,w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fced8"></a> `004fced8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004fcedc"></a> `004fcedc` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-004fcee0"></a> `004fcee0` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-004fcee4"></a> `004fcee4` | `62 01 89 9a` | csel x2,x11,x9,eq | `FALL_THROUGH`
<a id="insn-004fcee8"></a> `004fcee8` | `a0 c3 00 d1` | sub x0,x29,#0x30 | `FALL_THROUGH`
<a id="insn-004fceec"></a> `004fceec` | `39 7f 1d 94` | bl 0x00c5cbd0 | `UNCONDITIONAL_CALL`
<a id="insn-004fcef0"></a> `004fcef0` | `08 10 40 b8` | ldur w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-004fcef4"></a> `004fcef4` | `09 04 40 b9` | ldr w9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-004fcef8"></a> `004fcef8` | `02 d4 40 a9` | ldp x2,x21,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004fcefc"></a> `004fcefc` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004fcf00"></a> `004fcf00` | `a8 03 1f b8` | stur w8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004fcf04"></a> `004fcf04` | `08 3d 00 f0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-004fcf08"></a> `004fcf08` | `a9 33 1f b8` | stur w9,[x29, #-0xd] | `FALL_THROUGH`
<a id="insn-004fcf0c"></a> `004fcf0c` | `08 11 47 f9` | ldr x8,[x8, #0xe20] | `FALL_THROUGH`
<a id="insn-004fcf10"></a> `004fcf10` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-004fcf14"></a> `004fcf14` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-004fcf18"></a> `004fcf18` | `0a 41 00 91` | add x10,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004fcf1c"></a> `004fcf1c` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-004fcf20"></a> `004fcf20` | `0a 85 00 f8` | str x10,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004fcf24"></a> `004fcf24` | `09 04 00 37` | tbnz w9,#0x0,0x004fcfa4 | `CONDITIONAL_JUMP`
<a id="insn-004fcf28"></a> `004fcf28` | `a8 03 5f b8` | ldur w8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-004fcf2c"></a> `004fcf2c` | `69 22 00 39` | strb w9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004fcf30"></a> `004fcf30` | `a9 33 5f b8` | ldur w9,[x29, #-0xd] | `FALL_THROUGH`
<a id="insn-004fcf34"></a> `004fcf34` | `62 56 01 a9` | stp x2,x21,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004fcf38"></a> `004fcf38` | `68 92 00 b8` | stur w8,[x19, #0x9] | `FALL_THROUGH`
<a id="insn-004fcf3c"></a> `004fcf3c` | `69 0e 00 b9` | str w9,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-004fcf40"></a> `004fcf40` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fcf44"></a> `004fcf44` | `68 00 00 36` | tbz w8,#0x0,0x004fcf50 | `CONDITIONAL_JUMP`
<a id="insn-004fcf48"></a> `004fcf48` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004fcf4c"></a> `004fcf4c` | `ed 7e 1d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcf50"></a> `004fcf50` | `a8 03 5d 38` | ldurb w8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-004fcf54"></a> `004fcf54` | `88 03 00 37` | tbnz w8,#0x0,0x004fcfc4 | `CONDITIONAL_JUMP`
<a id="insn-004fcf58"></a> `004fcf58` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fcf5c"></a> `004fcf5c` | `c8 03 00 37` | tbnz w8,#0x0,0x004fcfd4 | `CONDITIONAL_JUMP`
<a id="insn-004fcf60"></a> `004fcf60` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004fcf64"></a> `004fcf64` | `68 00 00 36` | tbz w8,#0x0,0x004fcf70 | `CONDITIONAL_JUMP`
<a id="insn-004fcf68"></a> `004fcf68` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-004fcf6c"></a> `004fcf6c` | `e5 7e 1d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcf70"></a> `004fcf70` | `28 3d 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-004fcf74"></a> `004fcf74` | `08 21 40 f9` | ldr x8,[x8, #0x40] | `FALL_THROUGH`
<a id="insn-004fcf78"></a> `004fcf78` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004fcf7c"></a> `004fcf7c` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-004fcf80"></a> `004fcf80` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-004fcf84"></a> `004fcf84` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004fcf88"></a> `004fcf88` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004fcf8c"></a> `004fcf8c` | `41 06 00 54` | b.ne 0x004fd054 | `CONDITIONAL_JUMP`
<a id="insn-004fcf90"></a> `004fcf90` | `f4 4f 4a a9` | ldp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-004fcf94"></a> `004fcf94` | `f6 57 49 a9` | ldp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-004fcf98"></a> `004fcf98` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-004fcf9c"></a> `004fcf9c` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-004fcfa0"></a> `004fcfa0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004fcfa4"></a> `004fcfa4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004fcfa8"></a> `004fcfa8` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-004fcfac"></a> `004fcfac` | `45 04 fd 97` | bl 0x0043e0c0 | `UNCONDITIONAL_CALL`
<a id="insn-004fcfb0"></a> `004fcfb0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004fcfb4"></a> `004fcfb4` | `d3 7e 1d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcfb8"></a> `004fcfb8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-004fcfbc"></a> `004fcfbc` | `68 fc 07 37` | tbnz w8,#0x0,0x004fcf48 | `CONDITIONAL_JUMP`
<a id="insn-004fcfc0"></a> `004fcfc0` | `e4 ff ff 17` | b 0x004fcf50 | `UNCONDITIONAL_JUMP`
<a id="insn-004fcfc4"></a> `004fcfc4` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-004fcfc8"></a> `004fcfc8` | `ce 7e 1d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcfcc"></a> `004fcfcc` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004fcfd0"></a> `004fcfd0` | `88 fc 07 36` | tbz w8,#0x0,0x004fcf60 | `CONDITIONAL_JUMP`
<a id="insn-004fcfd4"></a> `004fcfd4` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004fcfd8"></a> `004fcfd8` | `ca 7e 1d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004fcfdc"></a> `004fcfdc` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004fcfe0"></a> `004fcfe0` | `48 fc 07 37` | tbnz w8,#0x0,0x004fcf68 | `CONDITIONAL_JUMP`
<a id="insn-004fcfe4"></a> `004fcfe4` | `e3 ff ff 17` | b 0x004fcf70 | `UNCONDITIONAL_JUMP`
<a id="insn-004fd054"></a> `004fd054` | `b7 7e 1d 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004fcdfc`](#insn-004fcdfc) 範囲 `[['004fcdfc', '004fceaf']]`
  - `CONDITIONAL_JUMP` [`004fceac`](#insn-004fceac) → [`004fced0`](#insn-004fced0)
  - `FALL_THROUGH` [`004fceac`](#insn-004fceac) → [`004fceb0`](#insn-004fceb0)
- ブロック [`004fceb0`](#insn-004fceb0) 範囲 `[['004fceb0', '004fcecf']]`
  - `UNCONDITIONAL_JUMP` [`004fcecc`](#insn-004fcecc) → [`004fced4`](#insn-004fced4)
- ブロック [`004fced0`](#insn-004fced0) 範囲 `[['004fced0', '004fced3']]`
  - `FALL_THROUGH` [`004fced0`](#insn-004fced0) → [`004fced4`](#insn-004fced4)
- ブロック [`004fced4`](#insn-004fced4) 範囲 `[['004fced4', '004fcf27']]`
  - `CONDITIONAL_JUMP` [`004fcf24`](#insn-004fcf24) → [`004fcfa4`](#insn-004fcfa4)
  - `FALL_THROUGH` [`004fcf24`](#insn-004fcf24) → [`004fcf28`](#insn-004fcf28)
- ブロック [`004fcf28`](#insn-004fcf28) 範囲 `[['004fcf28', '004fcf47']]`
  - `CONDITIONAL_JUMP` [`004fcf44`](#insn-004fcf44) → [`004fcf50`](#insn-004fcf50)
  - `FALL_THROUGH` [`004fcf44`](#insn-004fcf44) → [`004fcf48`](#insn-004fcf48)
- ブロック [`004fcf48`](#insn-004fcf48) 範囲 `[['004fcf48', '004fcf4f']]`
  - `FALL_THROUGH` [`004fcf4c`](#insn-004fcf4c) → [`004fcf50`](#insn-004fcf50)
- ブロック [`004fcf50`](#insn-004fcf50) 範囲 `[['004fcf50', '004fcf57']]`
  - `CONDITIONAL_JUMP` [`004fcf54`](#insn-004fcf54) → [`004fcfc4`](#insn-004fcfc4)
  - `FALL_THROUGH` [`004fcf54`](#insn-004fcf54) → [`004fcf58`](#insn-004fcf58)
- ブロック [`004fcf58`](#insn-004fcf58) 範囲 `[['004fcf58', '004fcf5f']]`
  - `CONDITIONAL_JUMP` [`004fcf5c`](#insn-004fcf5c) → [`004fcfd4`](#insn-004fcfd4)
  - `FALL_THROUGH` [`004fcf5c`](#insn-004fcf5c) → [`004fcf60`](#insn-004fcf60)
- ブロック [`004fcf60`](#insn-004fcf60) 範囲 `[['004fcf60', '004fcf67']]`
  - `CONDITIONAL_JUMP` [`004fcf64`](#insn-004fcf64) → [`004fcf70`](#insn-004fcf70)
  - `FALL_THROUGH` [`004fcf64`](#insn-004fcf64) → [`004fcf68`](#insn-004fcf68)
- ブロック [`004fcf68`](#insn-004fcf68) 範囲 `[['004fcf68', '004fcf6f']]`
  - `FALL_THROUGH` [`004fcf6c`](#insn-004fcf6c) → [`004fcf70`](#insn-004fcf70)
- ブロック [`004fcf70`](#insn-004fcf70) 範囲 `[['004fcf70', '004fcf8f']]`
  - `CONDITIONAL_JUMP` [`004fcf8c`](#insn-004fcf8c) → [`004fd054`](#insn-004fd054)
  - `FALL_THROUGH` [`004fcf8c`](#insn-004fcf8c) → [`004fcf90`](#insn-004fcf90)
- ブロック [`004fcf90`](#insn-004fcf90) 範囲 `[['004fcf90', '004fcfa3']]`
- ブロック [`004fcfa4`](#insn-004fcfa4) 範囲 `[['004fcfa4', '004fcfbf']]`
  - `CONDITIONAL_JUMP` [`004fcfbc`](#insn-004fcfbc) → [`004fcf48`](#insn-004fcf48)
  - `FALL_THROUGH` [`004fcfbc`](#insn-004fcfbc) → [`004fcfc0`](#insn-004fcfc0)
- ブロック [`004fcfc0`](#insn-004fcfc0) 範囲 `[['004fcfc0', '004fcfc3']]`
  - `UNCONDITIONAL_JUMP` [`004fcfc0`](#insn-004fcfc0) → [`004fcf50`](#insn-004fcf50)
- ブロック [`004fcfc4`](#insn-004fcfc4) 範囲 `[['004fcfc4', '004fcfd3']]`
  - `CONDITIONAL_JUMP` [`004fcfd0`](#insn-004fcfd0) → [`004fcf60`](#insn-004fcf60)
  - `FALL_THROUGH` [`004fcfd0`](#insn-004fcfd0) → [`004fcfd4`](#insn-004fcfd4)
- ブロック [`004fcfd4`](#insn-004fcfd4) 範囲 `[['004fcfd4', '004fcfe3']]`
  - `CONDITIONAL_JUMP` [`004fcfe0`](#insn-004fcfe0) → [`004fcf68`](#insn-004fcf68)
  - `FALL_THROUGH` [`004fcfe0`](#insn-004fcfe0) → [`004fcfe4`](#insn-004fcfe4)
- ブロック [`004fcfe4`](#insn-004fcfe4) 範囲 `[['004fcfe4', '004fcfe7']]`
  - `UNCONDITIONAL_JUMP` [`004fcfe4`](#insn-004fcfe4) → [`004fcf70`](#insn-004fcf70)
- ブロック [`004fd054`](#insn-004fd054) 範囲 `[['004fd054', '004fd057']]`

## 命令位置別の参照

- [`004fce00`](#insn-004fce00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce04`](#insn-004fce04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce08`](#insn-004fce08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce1c`](#insn-004fce1c) → `002c0b8e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004fce2c`](#insn-004fce2c) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce34`](#insn-004fce34) → [`00c5cd00`](../00c5c/00c5cd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd00` · 推定シンボル `None` · 推定型 `None`
- [`004fce3c`](#insn-004fce3c) → `002a1c3a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce44`](#insn-004fce44) → [`00c5cbc0`](../00c5c/00c5cbc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbc0` · 推定シンボル `None` · 推定型 `None`
- [`004fce50`](#insn-004fce50) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce54`](#insn-004fce54) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce7c`](#insn-004fce7c) → [`00c5cbd0`](../00c5c/00c5cbd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbd0` · 推定シンボル `None` · 推定型 `None`
- [`004fce88`](#insn-004fce88) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fce8c`](#insn-004fce8c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fceac`](#insn-004fceac) → [`004fced0`](#insn-004fced0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fceb4`](#insn-004fceb4) → `002ad4a6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004fcec0`](#insn-004fcec0) → [`00c5cd00`](../00c5c/00c5cd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd00` · 推定シンボル `None` · 推定型 `None`
- [`004fcec4`](#insn-004fcec4) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcec8`](#insn-004fcec8) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcecc`](#insn-004fcecc) → [`004fced4`](#insn-004fced4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fced0`](#insn-004fced0) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fceec`](#insn-004fceec) → [`00c5cbd0`](../00c5c/00c5cbd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbd0` · 推定シンボル `None` · 推定型 `None`
- [`004fcf00`](#insn-004fcf00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf08`](#insn-004fcf08) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf0c`](#insn-004fcf0c) → `00c9fe20`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004fcf20`](#insn-004fcf20) → `00c6c078`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004fcf24`](#insn-004fcf24) → [`004fcfa4`](#insn-004fcfa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf28`](#insn-004fcf28) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf30`](#insn-004fcf30) → `Stack[-0x3d]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf40`](#insn-004fcf40) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf44`](#insn-004fcf44) → [`004fcf50`](#insn-004fcf50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf48`](#insn-004fcf48) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf4c`](#insn-004fcf4c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004fcf50`](#insn-004fcf50) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf54`](#insn-004fcf54) → [`004fcfc4`](#insn-004fcfc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf58`](#insn-004fcf58) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf5c`](#insn-004fcf5c) → [`004fcfd4`](#insn-004fcfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf60`](#insn-004fcf60) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf64`](#insn-004fcf64) → [`004fcf70`](#insn-004fcf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf68`](#insn-004fcf68) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf6c`](#insn-004fcf6c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004fcf74`](#insn-004fcf74) → `00ca0040`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004fcf7c`](#insn-004fcf7c) → `00c6c0c8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`004fcf84`](#insn-004fcf84) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf8c`](#insn-004fcf8c) → [`004fd054`](#insn-004fd054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf90`](#insn-004fcf90) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf94`](#insn-004fcf94) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcf98`](#insn-004fcf98) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfac`](#insn-004fcfac) → [`0043e0c0`](../0043e/0043e0c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e0c0` · 推定シンボル `None` · 推定型 `None`
- [`004fcfb4`](#insn-004fcfb4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004fcfb8`](#insn-004fcfb8) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfbc`](#insn-004fcfbc) → [`004fcf48`](#insn-004fcf48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfc0`](#insn-004fcfc0) → [`004fcf50`](#insn-004fcf50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfc4`](#insn-004fcfc4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfc8`](#insn-004fcfc8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004fcfcc`](#insn-004fcfcc) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfd0`](#insn-004fcfd0) → [`004fcf60`](#insn-004fcf60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfd4`](#insn-004fcfd4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfd8`](#insn-004fcfd8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004fcfdc`](#insn-004fcfdc) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfe0`](#insn-004fcfe0) → [`004fcf68`](#insn-004fcf68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fcfe4`](#insn-004fcfe4) → [`004fcf70`](#insn-004fcf70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004fd054`](#insn-004fd054) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004fce00`](#insn-004fce00)

~~~json
{
  "source": "004fce00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce04`](#insn-004fce04)

~~~json
{
  "source": "004fce04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce08`](#insn-004fce08)

~~~json
{
  "source": "004fce08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce1c`](#insn-004fce1c)

~~~json
{
  "source": "004fce1c",
  "target": "002c0b8e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c0b8e",
  "offset": 0,
  "size": 13,
  "datatype": "string",
  "bytes": "556e617661696c61626c652000",
  "capture_start": "002c0b8e",
  "capture_bytes": 13,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004fce2c`](#insn-004fce2c)

~~~json
{
  "source": "004fce2c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce34`](#insn-004fce34)

~~~json
{
  "source": "004fce34",
  "target": "00c5cd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fce3c`](#insn-004fce3c)

~~~json
{
  "source": "004fce3c",
  "target": "002a1c3a",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce44`](#insn-004fce44)

~~~json
{
  "source": "004fce44",
  "target": "00c5cbc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fce50`](#insn-004fce50)

~~~json
{
  "source": "004fce50",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce54`](#insn-004fce54)

~~~json
{
  "source": "004fce54",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce7c`](#insn-004fce7c)

~~~json
{
  "source": "004fce7c",
  "target": "00c5cbd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fce88`](#insn-004fce88)

~~~json
{
  "source": "004fce88",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fce8c`](#insn-004fce8c)

~~~json
{
  "source": "004fce8c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fceac`](#insn-004fceac)

~~~json
{
  "source": "004fceac",
  "target": "004fced0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fceb4`](#insn-004fceb4)

~~~json
{
  "source": "004fceb4",
  "target": "002ad4a6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad4a6",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "20666f722070726f76696465722000",
  "capture_start": "002ad4a6",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004fcec0`](#insn-004fcec0)

~~~json
{
  "source": "004fcec0",
  "target": "00c5cd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcec4`](#insn-004fcec4)

~~~json
{
  "source": "004fcec4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcec8`](#insn-004fcec8)

~~~json
{
  "source": "004fcec8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcecc`](#insn-004fcecc)

~~~json
{
  "source": "004fcecc",
  "target": "004fced4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fced0`](#insn-004fced0)

~~~json
{
  "source": "004fced0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fceec`](#insn-004fceec)

~~~json
{
  "source": "004fceec",
  "target": "00c5cbd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcf00`](#insn-004fcf00)

~~~json
{
  "source": "004fcf00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf08`](#insn-004fcf08)

~~~json
{
  "source": "004fcf08",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf0c`](#insn-004fcf0c)

~~~json
{
  "source": "004fcf0c",
  "target": "00c9fe20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fe20",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004fcf20`](#insn-004fcf20)

~~~json
{
  "source": "004fcf20",
  "target": "00c6c078",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6c068",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004fcf24`](#insn-004fcf24)

~~~json
{
  "source": "004fcf24",
  "target": "004fcfa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf28`](#insn-004fcf28)

~~~json
{
  "source": "004fcf28",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf30`](#insn-004fcf30)

~~~json
{
  "source": "004fcf30",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf40`](#insn-004fcf40)

~~~json
{
  "source": "004fcf40",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf44`](#insn-004fcf44)

~~~json
{
  "source": "004fcf44",
  "target": "004fcf50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf48`](#insn-004fcf48)

~~~json
{
  "source": "004fcf48",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf4c`](#insn-004fcf4c)

~~~json
{
  "source": "004fcf4c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcf50`](#insn-004fcf50)

~~~json
{
  "source": "004fcf50",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf54`](#insn-004fcf54)

~~~json
{
  "source": "004fcf54",
  "target": "004fcfc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf58`](#insn-004fcf58)

~~~json
{
  "source": "004fcf58",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf5c`](#insn-004fcf5c)

~~~json
{
  "source": "004fcf5c",
  "target": "004fcfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf60`](#insn-004fcf60)

~~~json
{
  "source": "004fcf60",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf64`](#insn-004fcf64)

~~~json
{
  "source": "004fcf64",
  "target": "004fcf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf68`](#insn-004fcf68)

~~~json
{
  "source": "004fcf68",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf6c`](#insn-004fcf6c)

~~~json
{
  "source": "004fcf6c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcf74`](#insn-004fcf74)

~~~json
{
  "source": "004fcf74",
  "target": "00ca0040",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0040",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004fcf7c`](#insn-004fcf7c)

~~~json
{
  "source": "004fcf7c",
  "target": "00c6c0c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6c0b8",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004fcf84`](#insn-004fcf84)

~~~json
{
  "source": "004fcf84",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf8c`](#insn-004fcf8c)

~~~json
{
  "source": "004fcf8c",
  "target": "004fd054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf90`](#insn-004fcf90)

~~~json
{
  "source": "004fcf90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf94`](#insn-004fcf94)

~~~json
{
  "source": "004fcf94",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcf98`](#insn-004fcf98)

~~~json
{
  "source": "004fcf98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfac`](#insn-004fcfac)

~~~json
{
  "source": "004fcfac",
  "target": "0043e0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcfb4`](#insn-004fcfb4)

~~~json
{
  "source": "004fcfb4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcfb8`](#insn-004fcfb8)

~~~json
{
  "source": "004fcfb8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfbc`](#insn-004fcfbc)

~~~json
{
  "source": "004fcfbc",
  "target": "004fcf48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfc0`](#insn-004fcfc0)

~~~json
{
  "source": "004fcfc0",
  "target": "004fcf50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfc4`](#insn-004fcfc4)

~~~json
{
  "source": "004fcfc4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfc8`](#insn-004fcfc8)

~~~json
{
  "source": "004fcfc8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcfcc`](#insn-004fcfcc)

~~~json
{
  "source": "004fcfcc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfd0`](#insn-004fcfd0)

~~~json
{
  "source": "004fcfd0",
  "target": "004fcf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfd4`](#insn-004fcfd4)

~~~json
{
  "source": "004fcfd4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfd8`](#insn-004fcfd8)

~~~json
{
  "source": "004fcfd8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004fcfdc`](#insn-004fcfdc)

~~~json
{
  "source": "004fcfdc",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfe0`](#insn-004fcfe0)

~~~json
{
  "source": "004fcfe0",
  "target": "004fcf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fcfe4`](#insn-004fcfe4)

~~~json
{
  "source": "004fcfe4",
  "target": "004fcf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004fd054`](#insn-004fd054)

~~~json
{
  "source": "004fd054",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

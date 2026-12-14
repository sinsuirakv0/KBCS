# 00c0cbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c092a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0080.md#compare-d36650ba370ad490b85f41e371abd543)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0cbdc",
  "name": "FUN_00c0cbdc",
  "size": 1004,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fd21011e15f7f88c9ab6f5244903f81a52843e5af465491ef0bba98257642cfe",
  "source_text_sha256": "fd21011e15f7f88c9ab6f5244903f81a52843e5af465491ef0bba98257642cfe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0cbdc",
        "00c0cfc7"
      ]
    ],
    "bytes_sha256": "c752c6880b75628289d8985fff633e72fbb54245bfea2d798b45dbf5029a9b30",
    "instruction_count": 251,
    "instruction_bytes": 1004,
    "body_bytes": 1004,
    "indirect": 6,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

- [00c0cbd4](../00c0c/00c0cbd4.md)

## 呼び出し先

- [00c3adbc](../00c3a/00c3adbc.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c60ac0](../00c60/00c60ac0.md)
- [00c63170](../00c63/00c63170.md)
- [00c63180](../00c63/00c63180.md)
- [00c63190](../00c63/00c63190.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6172 bytes

~~~c

long * FUN_00c0cbdc(undefined8 param_1,long *param_2,long *param_3,long param_4,uint *param_5,
                   undefined8 *param_6)

{
  uint uVar1;
  ulong uVar2;
  long *plVar3;
  bool bVar4;
  int iVar5;
  ulong uVar6;
  undefined8 uVar7;
  void *pvVar8;
  ulong uVar9;
  long *plVar10;
  undefined4 uVar11;
  void *pvVar12;
  undefined4 local_16c;
  undefined4 *local_168;
  undefined4 auStack_160 [40];
  void *local_c0;
  undefined8 local_b8;
  ulong local_b0;
  void *local_a8;
  byte local_a0 [8];
  ulong local_98;
  void *local_90;
  undefined1 auStack_86 [26];
  undefined1 local_6c [12];
  
                    /* try { // try from 00c0cbec to 00d0cc83 has its CatchHandler @ 00c0d8a0 */
  uVar1 = *(uint *)(param_4 + 8) & 0x4a;
  if (uVar1 == 0) {
    uVar11 = 0;
  }
  else if (uVar1 == 0x40) {
    uVar11 = 8;
  }
  else if (uVar1 == 8) {
    uVar11 = 0x10;
  }
  else {
    uVar11 = 10;
  }
  _ZNSt6__ndk19__num_getIcE17__stage2_int_prepERNS_8ios_baseEPcRc
            (local_a0,param_4,auStack_86,local_6c);
  local_b8 = 0;
  local_b0 = 0;
  local_a8 = (void *)0x0;
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc(&local_b8,0x16,0);
                    /* try { // try from 00c0cc84 to 00d0cd1b has its CatchHandler @ 00c0c5f8 */
  local_168 = auStack_160;
  pvVar12 = (void *)((ulong)&local_b8 | 1);
  pvVar8 = local_a8;
  if ((local_b8 & 1) == 0) {
    pvVar8 = (void *)((long)&local_b8 + 1);
  }
  local_16c = 0;
  local_c0 = pvVar8;
LAB_00c0ccc0:
  plVar10 = param_3;
  if (param_2 == (long *)0x0) {
    bVar4 = true;
    plVar3 = param_2;
joined_r0x00c0cce0:
    param_2 = plVar3;
    if (param_3 != (long *)0x0) goto LAB_00c0cce4;
LAB_00c0cd18:
    if (bVar4 != false) goto LAB_00c0ce88;
  }
  else {
    if (param_2[3] == param_2[4]) {
      iVar5 = (**(code **)(*param_2 + 0x48))(param_2);
      bVar4 = iVar5 == -1;
      plVar3 = (long *)0x0;
      if (!bVar4) {
        plVar3 = param_2;
      }
      goto joined_r0x00c0cce0;
    }
    bVar4 = false;
    if (param_3 == (long *)0x0) goto LAB_00c0cd18;
LAB_00c0cce4:
    if (param_3[3] == param_3[4]) {
      iVar5 = (**(code **)(*param_3 + 0x48))(param_3);
      plVar10 = (long *)0x0;
      if (iVar5 != -1) {
        plVar10 = param_3;
      }
      param_3 = plVar10;
      if (bVar4 == (iVar5 == -1)) goto LAB_00c0ce88;
    }
    else if (bVar4 == false) goto LAB_00c0ce88;
  }
  uVar6 = local_b8 >> 1 & 0x7f;
  if ((local_b8 & 1) != 0) {
    uVar6 = local_b0;
  }
  if (local_c0 == (void *)((long)pvVar8 + uVar6)) {
    if ((long)uVar6 < 1) {
      uVar9 = uVar6 * 2;
                    /* try { // try from 00c0cd88 to 00d0cdf7 has its CatchHandler @ 00c0d844 */
      pvVar8 = local_a8;
      uVar2 = uVar9;
      if ((local_b8 & 1) == 0) {
        local_b8 = CONCAT71(local_b8._1_7_,(char)((int)uVar9 << 1));
        pvVar8 = pvVar12;
        uVar2 = local_b0;
      }
      local_b0 = uVar2;
      *(undefined1 *)((long)pvVar8 + uVar9) = 0;
    }
    else {
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                (&local_b8,uVar6,0);
    }
    uVar2 = 0x16;
    if ((local_b8 & 1) != 0) {
      uVar2 = (local_b8 & 0xfffffffffffffffe) - 1;
    }
    uVar9 = local_b8 >> 1 & 0x7f;
    if ((local_b8 & 1) != 0) {
      uVar9 = local_b0;
    }
    if (uVar2 < uVar9 || uVar2 - uVar9 == 0) {
      pvVar8 = local_a8;
      uVar9 = uVar2;
      if ((local_b8 & 1) == 0) {
        local_b8 = CONCAT71(local_b8._1_7_,(char)((int)uVar2 << 1));
        pvVar8 = pvVar12;
        uVar9 = local_b0;
      }
      local_b0 = uVar9;
      *(undefined1 *)((long)pvVar8 + uVar2) = 0;
    }
    else {
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
                (&local_b8,uVar2 - uVar9,0);
    }
    pvVar8 = pvVar12;
    if ((local_b8 & 1) != 0) {
      pvVar8 = local_a8;
    }
    local_c0 = (void *)((long)pvVar8 + uVar6);
  }
  if ((byte *)param_2[3] == (byte *)param_2[4]) {
    uVar6 = (**(code **)(*param_2 + 0x48))(param_2);
  }
  else {
    uVar6 = (ulong)*(byte *)param_2[3];
  }
  iVar5 = _ZNSt6__ndk19__num_getIcE17__stage2_int_loopEciPcRS2_RjcRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSD_S2_
                    (uVar6,uVar11,pvVar8,&local_c0,&local_16c,local_6c[0],local_a0,auStack_160,
                     &local_168,auStack_86);
  param_3 = plVar10;
  if (iVar5 != 0) goto LAB_00c0ce88;
  if (param_2[3] == param_2[4]) {
    (**(code **)(*param_2 + 0x50))(param_2);
  }
  else {
    param_2[3] = param_2[3] + 1;
  }
  goto LAB_00c0ccc0;
LAB_00c0ce88:
  uVar6 = (ulong)(local_a0[0] >> 1);
                    /* try { // try from 00c0ce9c to 00d0cea7 has its CatchHandler @ 00c0d820 */
  if ((local_a0[0] & 1) != 0) {
    uVar6 = local_98;
  }
  if ((uVar6 != 0) && ((long)local_168 - (long)auStack_160 < 0xa0)) {
    *local_168 = local_16c;
    local_168 = local_168 + 1;
  }
  uVar7 = FUN_00c3adbc(pvVar8,local_c0,param_5,uVar11);
  *param_6 = uVar7;
  _ZNSt6__ndk116__check_groupingERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjS8_Rj
            (local_a0,auStack_160,local_168,param_5);
  if (param_2 == (long *)0x0) {
    bVar4 = true;
    plVar10 = param_2;
joined_r0x00c0cf14:
    param_2 = plVar10;
    if (param_3 != (long *)0x0) goto LAB_00c0cf18;
LAB_00c0cf9c:
    if (bVar4 == false) goto LAB_00c0cf34;
  }
  else {
    if (param_2[3] == param_2[4]) {
      iVar5 = (**(code **)(*param_2 + 0x48))(param_2);
      bVar4 = iVar5 == -1;
      plVar10 = (long *)0x0;
      if (!bVar4) {
        plVar10 = param_2;
      }
      goto joined_r0x00c0cf14;
    }
    bVar4 = false;
    if (param_3 == (long *)0x0) goto LAB_00c0cf9c;
LAB_00c0cf18:
    if (param_3[3] == param_3[4]) {
      iVar5 = (**(code **)(*param_3 + 0x48))(param_3);
      if (bVar4 != (iVar5 == -1)) goto LAB_00c0cf34;
    }
    else if (bVar4 != false) goto LAB_00c0cf34;
  }
  *param_5 = *param_5 | 2;
LAB_00c0cf34:
  if ((local_b8 & 1) != 0) {
    _ZdlPv(local_a8);
  }
  if ((local_a0[0] & 1) != 0) {
    _ZdlPv(local_90);
  }
                    /* try { // try from 00c0cf5c to 00d0cf67 has its CatchHandler @ 00c0d878 */
  return param_2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0cbdc"></a> `00c0cbdc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0cbe0"></a> `00c0cbe0` | `ff 43 06 d1` | sub sp,sp,#0x190 | `FALL_THROUGH`
<a id="insn-00c0cbe4"></a> `00c0cbe4` | `fd 7b 13 a9` | stp x29,x30,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00c0cbe8"></a> `00c0cbe8` | `fc 6f 14 a9` | stp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00c0cbec"></a> `00c0cbec` | `fa 67 15 a9` | stp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00c0cbf0"></a> `00c0cbf0` | `f8 5f 16 a9` | stp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00c0cbf4"></a> `00c0cbf4` | `f6 57 17 a9` | stp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00c0cbf8"></a> `00c0cbf8` | `f4 4f 18 a9` | stp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00c0cbfc"></a> `00c0cbfc` | `fd c3 04 91` | add x29,sp,#0x130 | `FALL_THROUGH`
<a id="insn-00c0cc00"></a> `00c0cc00` | `68 08 40 b9` | ldr w8,[x3, #0x8] | `FALL_THROUGH`
<a id="insn-00c0cc04"></a> `00c0cc04` | `49 09 80 52` | mov w9,#0x4a | `FALL_THROUGH`
<a id="insn-00c0cc08"></a> `00c0cc08` | `f6 03 04 aa` | mov x22,x4 | `FALL_THROUGH`
<a id="insn-00c0cc0c"></a> `00c0cc0c` | `e0 03 03 aa` | mov x0,x3 | `FALL_THROUGH`
<a id="insn-00c0cc10"></a> `00c0cc10` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00c0cc14"></a> `00c0cc14` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c0cc18"></a> `00c0cc18` | `08 01 09 6a` | ands w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00c0cc1c"></a> `00c0cc1c` | `ba 83 01 d1` | sub x26,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00c0cc20"></a> `00c0cc20` | `e5 0b 00 f9` | str x5,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0cc24"></a> `00c0cc24` | `20 01 00 54` | b.eq 0x00c0cc48 | `CONDITIONAL_JUMP`
<a id="insn-00c0cc28"></a> `00c0cc28` | `1f 01 01 71` | cmp w8,#0x40 | `FALL_THROUGH`
<a id="insn-00c0cc2c"></a> `00c0cc2c` | `a0 00 00 54` | b.eq 0x00c0cc40 | `CONDITIONAL_JUMP`
<a id="insn-00c0cc30"></a> `00c0cc30` | `1f 21 00 71` | cmp w8,#0x8 | `FALL_THROUGH`
<a id="insn-00c0cc34"></a> `00c0cc34` | `e1 00 00 54` | b.ne 0x00c0cc50 | `CONDITIONAL_JUMP`
<a id="insn-00c0cc38"></a> `00c0cc38` | `17 02 80 52` | mov w23,#0x10 | `FALL_THROUGH`
<a id="insn-00c0cc3c"></a> `00c0cc3c` | `06 00 00 14` | b 0x00c0cc54 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cc40"></a> `00c0cc40` | `17 01 80 52` | mov w23,#0x8 | `FALL_THROUGH`
<a id="insn-00c0cc44"></a> `00c0cc44` | `04 00 00 14` | b 0x00c0cc54 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cc48"></a> `00c0cc48` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00c0cc4c"></a> `00c0cc4c` | `02 00 00 14` | b 0x00c0cc54 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cc50"></a> `00c0cc50` | `57 01 80 52` | mov w23,#0xa | `FALL_THROUGH`
<a id="insn-00c0cc54"></a> `00c0cc54` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0cc58"></a> `00c0cc58` | `a1 9b 00 d1` | sub x1,x29,#0x26 | `FALL_THROUGH`
<a id="insn-00c0cc5c"></a> `00c0cc5c` | `a2 33 00 d1` | sub x2,x29,#0xc | `FALL_THROUGH`
<a id="insn-00c0cc60"></a> `00c0cc60` | `bb 9b 00 d1` | sub x27,x29,#0x26 | `FALL_THROUGH`
<a id="insn-00c0cc64"></a> `00c0cc64` | `43 59 01 94` | bl 0x00c63170 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cc68"></a> `00c0cc68` | `5f ff 00 a9` | stp xzr,xzr,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00c0cc6c"></a> `00c0cc6c` | `5f 0f 00 f9` | str xzr,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cc70"></a> `00c0cc70` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0cc74"></a> `00c0cc74` | `c1 02 80 52` | mov w1,#0x16 | `FALL_THROUGH`
<a id="insn-00c0cc78"></a> `00c0cc78` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0cc7c"></a> `00c0cc7c` | `b4 63 01 d1` | sub x20,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0cc80"></a> `00c0cc80` | `90 4f 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cc84"></a> `00c0cc84` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cc88"></a> `00c0cc88` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cc8c"></a> `00c0cc8c` | `ea c3 00 91` | add x10,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0cc90"></a> `00c0cc90` | `f6 0f 00 f9` | str x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cc94"></a> `00c0cc94` | `9c 02 40 b2` | orr x28,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cc98"></a> `00c0cc98` | `d6 02 80 52` | mov w22,#0x16 | `FALL_THROUGH`
<a id="insn-00c0cc9c"></a> `00c0cc9c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cca0"></a> `00c0cca0` | `ea 17 00 f9` | str x10,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0cca4"></a> `00c0cca4` | `38 15 94 9a` | csinc x24,x9,x20,ne | `FALL_THROUGH`
<a id="insn-00c0cca8"></a> `00c0cca8` | `f4 a3 00 91` | add x20,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00c0ccac"></a> `00c0ccac` | `ff 27 00 b9` | str wzr,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00c0ccb0"></a> `00c0ccb0` | `58 03 00 f9` | str x24,[x26] | `FALL_THROUGH`
<a id="insn-00c0ccb4"></a> `00c0ccb4` | `03 00 00 14` | b 0x00c0ccc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ccb8"></a> `00c0ccb8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ccbc"></a> `00c0ccbc` | `68 0e 00 f9` | str x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ccc0"></a> `00c0ccc0` | `f3 00 00 b4` | cbz x19,0x00c0ccdc | `CONDITIONAL_JUMP`
<a id="insn-00c0ccc4"></a> `00c0ccc4` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ccc8"></a> `00c0ccc8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0cccc"></a> `00c0cccc` | `60 01 00 54` | b.eq 0x00c0ccf8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ccd0"></a> `00c0ccd0` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-00c0ccd4"></a> `00c0ccd4` | `95 00 00 b5` | cbnz x21,0x00c0cce4 | `CONDITIONAL_JUMP`
<a id="insn-00c0ccd8"></a> `00c0ccd8` | `10 00 00 14` | b 0x00c0cd18 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ccdc"></a> `00c0ccdc` | `39 00 80 52` | mov w25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cce0"></a> `00c0cce0` | `d5 01 00 b4` | cbz x21,0x00c0cd18 | `CONDITIONAL_JUMP`
<a id="insn-00c0cce4"></a> `00c0cce4` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cce8"></a> `00c0cce8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ccec"></a> `00c0ccec` | `a0 01 00 54` | b.eq 0x00c0cd20 | `CONDITIONAL_JUMP`
<a id="insn-00c0ccf0"></a> `00c0ccf0` | `b9 02 00 37` | tbnz w25,#0x0,0x00c0cd44 | `CONDITIONAL_JUMP`
<a id="insn-00c0ccf4"></a> `00c0ccf4` | `65 00 00 14` | b 0x00c0ce88 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ccf8"></a> `00c0ccf8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0ccfc"></a> `00c0ccfc` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0cd00"></a> `00c0cd00` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0cd04"></a> `00c0cd04` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0cd08"></a> `00c0cd08` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd0c"></a> `00c0cd0c` | `f9 17 9f 1a` | cset w25,eq | `FALL_THROUGH`
<a id="insn-00c0cd10"></a> `00c0cd10` | `f3 03 93 9a` | csel x19,xzr,x19,eq | `FALL_THROUGH`
<a id="insn-00c0cd14"></a> `00c0cd14` | `95 fe ff b5` | cbnz x21,0x00c0cce4 | `CONDITIONAL_JUMP`
<a id="insn-00c0cd18"></a> `00c0cd18` | `79 01 00 36` | tbz w25,#0x0,0x00c0cd44 | `CONDITIONAL_JUMP`
<a id="insn-00c0cd1c"></a> `00c0cd1c` | `5b 00 00 14` | b 0x00c0ce88 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cd20"></a> `00c0cd20` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0cd24"></a> `00c0cd24` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0cd28"></a> `00c0cd28` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0cd2c"></a> `00c0cd2c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0cd30"></a> `00c0cd30` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd34"></a> `00c0cd34` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0cd38"></a> `00c0cd38` | `f5 03 95 9a` | csel x21,xzr,x21,eq | `FALL_THROUGH`
<a id="insn-00c0cd3c"></a> `00c0cd3c` | `3f 03 08 6b` | cmp w25,w8 | `FALL_THROUGH`
<a id="insn-00c0cd40"></a> `00c0cd40` | `40 0a 00 54` | b.eq 0x00c0ce88 | `CONDITIONAL_JUMP`
<a id="insn-00c0cd44"></a> `00c0cd44` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cd48"></a> `00c0cd48` | `49 0b 40 f9` | ldr x9,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0cd4c"></a> `00c0cd4c` | `4b 03 40 f9` | ldr x11,[x26] | `FALL_THROUGH`
<a id="insn-00c0cd50"></a> `00c0cd50` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd54"></a> `00c0cd54` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd58"></a> `00c0cd58` | `59 01 89 9a` | csel x25,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0cd5c"></a> `00c0cd5c` | `09 03 19 8b` | add x9,x24,x25 | `FALL_THROUGH`
<a id="insn-00c0cd60"></a> `00c0cd60` | `7f 01 09 eb` | cmp x11,x9 | `FALL_THROUGH`
<a id="insn-00c0cd64"></a> `00c0cd64` | `c1 05 00 54` | b.ne 0x00c0ce1c | `CONDITIONAL_JUMP`
<a id="insn-00c0cd68"></a> `00c0cd68` | `3f 07 00 f1` | cmp x25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd6c"></a> `00c0cd6c` | `cb 00 00 54` | b.lt 0x00c0cd84 | `CONDITIONAL_JUMP`
<a id="insn-00c0cd70"></a> `00c0cd70` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0cd74"></a> `00c0cd74` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00c0cd78"></a> `00c0cd78` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0cd7c"></a> `00c0cd7c` | `51 4f 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cd80"></a> `00c0cd80` | `0a 00 00 14` | b 0x00c0cda8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cd84"></a> `00c0cd84` | `29 fb 7f d3` | lsl x9,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd88"></a> `00c0cd88` | `a8 00 00 37` | tbnz w8,#0x0,0x00c0cd9c | `CONDITIONAL_JUMP`
<a id="insn-00c0cd8c"></a> `00c0cd8c` | `28 79 1f 53` | lsl w8,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cd90"></a> `00c0cd90` | `a8 83 1a 38` | sturb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cd94"></a> `00c0cd94` | `e8 03 1c aa` | mov x8,x28 | `FALL_THROUGH`
<a id="insn-00c0cd98"></a> `00c0cd98` | `03 00 00 14` | b 0x00c0cda4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cd9c"></a> `00c0cd9c` | `48 0f 40 f9` | ldr x8,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cda0"></a> `00c0cda0` | `49 0b 00 f9` | str x9,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0cda4"></a> `00c0cda4` | `1f 69 29 38` | strb wzr,[x8, x9, LSL ] | `FALL_THROUGH`
<a id="insn-00c0cda8"></a> `00c0cda8` | `49 ab 40 a9` | ldp x9,x10,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00c0cdac"></a> `00c0cdac` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cdb0"></a> `00c0cdb0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cdb4"></a> `00c0cdb4` | `2b f9 7f 92` | and x11,x9,#-0x2 | `FALL_THROUGH`
<a id="insn-00c0cdb8"></a> `00c0cdb8` | `2c 1d 41 d3` | ubfx x12,x9,#0x1,#0x7 | `FALL_THROUGH`
<a id="insn-00c0cdbc"></a> `00c0cdbc` | `6b 05 00 d1` | sub x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cdc0"></a> `00c0cdc0` | `c8 02 8b 9a` | csel x8,x22,x11,eq | `FALL_THROUGH`
<a id="insn-00c0cdc4"></a> `00c0cdc4` | `3f 01 40 f2` | tst x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cdc8"></a> `00c0cdc8` | `8a 01 8a 9a` | csel x10,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00c0cdcc"></a> `00c0cdcc` | `01 01 0a eb` | subs x1,x8,x10 | `FALL_THROUGH`
<a id="insn-00c0cdd0"></a> `00c0cdd0` | `a9 00 00 54` | b.ls 0x00c0cde4 | `CONDITIONAL_JUMP`
<a id="insn-00c0cdd4"></a> `00c0cdd4` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0cdd8"></a> `00c0cdd8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0cddc"></a> `00c0cddc` | `39 4f 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cde0"></a> `00c0cde0` | `09 00 00 14` | b 0x00c0ce04 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cde4"></a> `00c0cde4` | `a9 00 00 37` | tbnz w9,#0x0,0x00c0cdf8 | `CONDITIONAL_JUMP`
<a id="insn-00c0cde8"></a> `00c0cde8` | `09 79 1f 53` | lsl w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cdec"></a> `00c0cdec` | `a9 83 1a 38` | sturb w9,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cdf0"></a> `00c0cdf0` | `e9 03 1c aa` | mov x9,x28 | `FALL_THROUGH`
<a id="insn-00c0cdf4"></a> `00c0cdf4` | `03 00 00 14` | b 0x00c0ce00 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cdf8"></a> `00c0cdf8` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cdfc"></a> `00c0cdfc` | `48 0b 00 f9` | str x8,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0ce00"></a> `00c0ce00` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c0ce04"></a> `00c0ce04` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0ce08"></a> `00c0ce08` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ce0c"></a> `00c0ce0c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ce10"></a> `00c0ce10` | `98 03 89 9a` | csel x24,x28,x9,eq | `FALL_THROUGH`
<a id="insn-00c0ce14"></a> `00c0ce14` | `08 03 19 8b` | add x8,x24,x25 | `FALL_THROUGH`
<a id="insn-00c0ce18"></a> `00c0ce18` | `48 03 00 f9` | str x8,[x26] | `FALL_THROUGH`
<a id="insn-00c0ce1c"></a> `00c0ce1c` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ce20"></a> `00c0ce20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ce24"></a> `00c0ce24` | `60 00 00 54` | b.eq 0x00c0ce30 | `CONDITIONAL_JUMP`
<a id="insn-00c0ce28"></a> `00c0ce28` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0ce2c"></a> `00c0ce2c` | `05 00 00 14` | b 0x00c0ce40 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ce30"></a> `00c0ce30` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0ce34"></a> `00c0ce34` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0ce38"></a> `00c0ce38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0ce3c"></a> `00c0ce3c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ce40"></a> `00c0ce40` | `a5 43 5f 38` | ldurb w5,[x29, #-0xc] | `FALL_THROUGH`
<a id="insn-00c0ce44"></a> `00c0ce44` | `a3 83 01 d1` | sub x3,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00c0ce48"></a> `00c0ce48` | `e4 93 00 91` | add x4,sp,#0x24 | `FALL_THROUGH`
<a id="insn-00c0ce4c"></a> `00c0ce4c` | `a6 03 01 d1` | sub x6,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0ce50"></a> `00c0ce50` | `e7 c3 00 91` | add x7,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0ce54"></a> `00c0ce54` | `e1 03 17 2a` | mov w1,w23 | `FALL_THROUGH`
<a id="insn-00c0ce58"></a> `00c0ce58` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00c0ce5c"></a> `00c0ce5c` | `f4 6f 00 a9` | stp x20,x27,[sp] | `FALL_THROUGH`
<a id="insn-00c0ce60"></a> `00c0ce60` | `c8 58 01 94` | bl 0x00c63180 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ce64"></a> `00c0ce64` | `20 01 00 35` | cbnz w0,0x00c0ce88 | `CONDITIONAL_JUMP`
<a id="insn-00c0ce68"></a> `00c0ce68` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ce6c"></a> `00c0ce6c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ce70"></a> `00c0ce70` | `41 f2 ff 54` | b.ne 0x00c0ccb8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ce74"></a> `00c0ce74` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0ce78"></a> `00c0ce78` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00c0ce7c"></a> `00c0ce7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0ce80"></a> `00c0ce80` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ce84"></a> `00c0ce84` | `8f ff ff 17` | b 0x00c0ccc0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ce88"></a> `00c0ce88` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00c0ce8c"></a> `00c0ce8c` | `49 17 40 f9` | ldr x9,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00c0ce90"></a> `00c0ce90` | `f6 0f 40 f9` | ldr x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ce94"></a> `00c0ce94` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ce98"></a> `00c0ce98` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ce9c"></a> `00c0ce9c` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0cea0"></a> `00c0cea0` | `28 01 00 b4` | cbz x8,0x00c0cec4 | `CONDITIONAL_JUMP`
<a id="insn-00c0cea4"></a> `00c0cea4` | `e8 17 40 f9` | ldr x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0cea8"></a> `00c0cea8` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0ceac"></a> `00c0ceac` | `09 01 09 cb` | sub x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ceb0"></a> `00c0ceb0` | `3f 7d 02 f1` | cmp x9,#0x9f | `FALL_THROUGH`
<a id="insn-00c0ceb4"></a> `00c0ceb4` | `8c 00 00 54` | b.gt 0x00c0cec4 | `CONDITIONAL_JUMP`
<a id="insn-00c0ceb8"></a> `00c0ceb8` | `e9 27 40 b9` | ldr w9,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00c0cebc"></a> `00c0cebc` | `09 45 00 b8` | str w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00c0cec0"></a> `00c0cec0` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0cec4"></a> `00c0cec4` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00c0cec8"></a> `00c0cec8` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00c0cecc"></a> `00c0cecc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00c0ced0"></a> `00c0ced0` | `e3 03 17 2a` | mov w3,w23 | `FALL_THROUGH`
<a id="insn-00c0ced4"></a> `00c0ced4` | `ba b7 00 94` | bl 0x00c3adbc | `UNCONDITIONAL_CALL`
<a id="insn-00c0ced8"></a> `00c0ced8` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0cedc"></a> `00c0cedc` | `e2 17 40 f9` | ldr x2,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0cee0"></a> `00c0cee0` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0cee4"></a> `00c0cee4` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00c0cee8"></a> `00c0cee8` | `00 01 00 f9` | str x0,[x8] | `FALL_THROUGH`
<a id="insn-00c0ceec"></a> `00c0ceec` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0cef0"></a> `00c0cef0` | `a8 58 01 94` | bl 0x00c63190 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cef4"></a> `00c0cef4` | `f3 00 00 b4` | cbz x19,0x00c0cf10 | `CONDITIONAL_JUMP`
<a id="insn-00c0cef8"></a> `00c0cef8` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cefc"></a> `00c0cefc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0cf00"></a> `00c0cf00` | `e0 03 00 54` | b.eq 0x00c0cf7c | `CONDITIONAL_JUMP`
<a id="insn-00c0cf04"></a> `00c0cf04` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-00c0cf08"></a> `00c0cf08` | `95 00 00 b5` | cbnz x21,0x00c0cf18 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf0c"></a> `00c0cf0c` | `24 00 00 14` | b 0x00c0cf9c | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cf10"></a> `00c0cf10` | `34 00 80 52` | mov w20,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cf14"></a> `00c0cf14` | `55 04 00 b4` | cbz x21,0x00c0cf9c | `CONDITIONAL_JUMP`
<a id="insn-00c0cf18"></a> `00c0cf18` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cf1c"></a> `00c0cf1c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0cf20"></a> `00c0cf20` | `20 04 00 54` | b.eq 0x00c0cfa4 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf24"></a> `00c0cf24` | `94 00 00 37` | tbnz w20,#0x0,0x00c0cf34 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf28"></a> `00c0cf28` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0cf2c"></a> `00c0cf2c` | `08 01 1f 32` | orr w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c0cf30"></a> `00c0cf30` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0cf34"></a> `00c0cf34` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0cf38"></a> `00c0cf38` | `68 00 00 36` | tbz w8,#0x0,0x00c0cf44 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf3c"></a> `00c0cf3c` | `40 0f 40 f9` | ldr x0,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0cf40"></a> `00c0cf40` | `f0 3e 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cf44"></a> `00c0cf44` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00c0cf48"></a> `00c0cf48` | `68 00 00 36` | tbz w8,#0x0,0x00c0cf54 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf4c"></a> `00c0cf4c` | `40 1b 40 f9` | ldr x0,[x26, #0x30] | `FALL_THROUGH`
<a id="insn-00c0cf50"></a> `00c0cf50` | `ec 3e 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c0cf54"></a> `00c0cf54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0cf58"></a> `00c0cf58` | `f4 4f 58 a9` | ldp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00c0cf5c"></a> `00c0cf5c` | `f6 57 57 a9` | ldp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00c0cf60"></a> `00c0cf60` | `f8 5f 56 a9` | ldp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00c0cf64"></a> `00c0cf64` | `fa 67 55 a9` | ldp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00c0cf68"></a> `00c0cf68` | `fc 6f 54 a9` | ldp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00c0cf6c"></a> `00c0cf6c` | `fd 7b 53 a9` | ldp x29,x30,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00c0cf70"></a> `00c0cf70` | `ff 43 06 91` | add sp,sp,#0x190 | `FALL_THROUGH`
<a id="insn-00c0cf74"></a> `00c0cf74` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0cf78"></a> `00c0cf78` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c0cf7c"></a> `00c0cf7c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0cf80"></a> `00c0cf80` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0cf84"></a> `00c0cf84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0cf88"></a> `00c0cf88` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0cf8c"></a> `00c0cf8c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cf90"></a> `00c0cf90` | `f4 17 9f 1a` | cset w20,eq | `FALL_THROUGH`
<a id="insn-00c0cf94"></a> `00c0cf94` | `f3 03 93 9a` | csel x19,xzr,x19,eq | `FALL_THROUGH`
<a id="insn-00c0cf98"></a> `00c0cf98` | `15 fc ff b5` | cbnz x21,0x00c0cf18 | `CONDITIONAL_JUMP`
<a id="insn-00c0cf9c"></a> `00c0cf9c` | `74 fc 07 37` | tbnz w20,#0x0,0x00c0cf28 | `CONDITIONAL_JUMP`
<a id="insn-00c0cfa0"></a> `00c0cfa0` | `e5 ff ff 17` | b 0x00c0cf34 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0cfa4"></a> `00c0cfa4` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0cfa8"></a> `00c0cfa8` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0cfac"></a> `00c0cfac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0cfb0"></a> `00c0cfb0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0cfb4"></a> `00c0cfb4` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0cfb8"></a> `00c0cfb8` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0cfbc"></a> `00c0cfbc` | `88 02 08 4a` | eor w8,w20,w8 | `FALL_THROUGH`
<a id="insn-00c0cfc0"></a> `00c0cfc0` | `48 fb 07 36` | tbz w8,#0x0,0x00c0cf28 | `CONDITIONAL_JUMP`
<a id="insn-00c0cfc4"></a> `00c0cfc4` | `dc ff ff 17` | b 0x00c0cf34 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c0cbdc`](#insn-00c0cbdc) 範囲 `[['00c0cbdc', '00c0cbeb']]`
  - `FALL_THROUGH` [`00c0cbe8`](#insn-00c0cbe8) → [`00c0cbec`](#insn-00c0cbec)
- ブロック [`00c0cbec`](#insn-00c0cbec) 範囲 `[['00c0cbec', '00c0cc27']]`
  - `CONDITIONAL_JUMP` [`00c0cc24`](#insn-00c0cc24) → [`00c0cc48`](#insn-00c0cc48)
  - `FALL_THROUGH` [`00c0cc24`](#insn-00c0cc24) → [`00c0cc28`](#insn-00c0cc28)
- ブロック [`00c0cc28`](#insn-00c0cc28) 範囲 `[['00c0cc28', '00c0cc2f']]`
  - `CONDITIONAL_JUMP` [`00c0cc2c`](#insn-00c0cc2c) → [`00c0cc40`](#insn-00c0cc40)
  - `FALL_THROUGH` [`00c0cc2c`](#insn-00c0cc2c) → [`00c0cc30`](#insn-00c0cc30)
- ブロック [`00c0cc30`](#insn-00c0cc30) 範囲 `[['00c0cc30', '00c0cc37']]`
  - `CONDITIONAL_JUMP` [`00c0cc34`](#insn-00c0cc34) → [`00c0cc50`](#insn-00c0cc50)
  - `FALL_THROUGH` [`00c0cc34`](#insn-00c0cc34) → [`00c0cc38`](#insn-00c0cc38)
- ブロック [`00c0cc38`](#insn-00c0cc38) 範囲 `[['00c0cc38', '00c0cc3f']]`
  - `UNCONDITIONAL_JUMP` [`00c0cc3c`](#insn-00c0cc3c) → [`00c0cc54`](#insn-00c0cc54)
- ブロック [`00c0cc40`](#insn-00c0cc40) 範囲 `[['00c0cc40', '00c0cc47']]`
  - `UNCONDITIONAL_JUMP` [`00c0cc44`](#insn-00c0cc44) → [`00c0cc54`](#insn-00c0cc54)
- ブロック [`00c0cc48`](#insn-00c0cc48) 範囲 `[['00c0cc48', '00c0cc4f']]`
  - `UNCONDITIONAL_JUMP` [`00c0cc4c`](#insn-00c0cc4c) → [`00c0cc54`](#insn-00c0cc54)
- ブロック [`00c0cc50`](#insn-00c0cc50) 範囲 `[['00c0cc50', '00c0cc53']]`
  - `FALL_THROUGH` [`00c0cc50`](#insn-00c0cc50) → [`00c0cc54`](#insn-00c0cc54)
- ブロック [`00c0cc54`](#insn-00c0cc54) 範囲 `[['00c0cc54', '00c0cc83']]`
  - `FALL_THROUGH` [`00c0cc80`](#insn-00c0cc80) → [`00c0cc84`](#insn-00c0cc84)
- ブロック [`00c0cc84`](#insn-00c0cc84) 範囲 `[['00c0cc84', '00c0ccb7']]`
  - `UNCONDITIONAL_JUMP` [`00c0ccb4`](#insn-00c0ccb4) → [`00c0ccc0`](#insn-00c0ccc0)
- ブロック [`00c0ccb8`](#insn-00c0ccb8) 範囲 `[['00c0ccb8', '00c0ccbf']]`
  - `FALL_THROUGH` [`00c0ccbc`](#insn-00c0ccbc) → [`00c0ccc0`](#insn-00c0ccc0)
- ブロック [`00c0ccc0`](#insn-00c0ccc0) 範囲 `[['00c0ccc0', '00c0ccc3']]`
  - `CONDITIONAL_JUMP` [`00c0ccc0`](#insn-00c0ccc0) → [`00c0ccdc`](#insn-00c0ccdc)
  - `FALL_THROUGH` [`00c0ccc0`](#insn-00c0ccc0) → [`00c0ccc4`](#insn-00c0ccc4)
- ブロック [`00c0ccc4`](#insn-00c0ccc4) 範囲 `[['00c0ccc4', '00c0cccf']]`
  - `CONDITIONAL_JUMP` [`00c0cccc`](#insn-00c0cccc) → [`00c0ccf8`](#insn-00c0ccf8)
  - `FALL_THROUGH` [`00c0cccc`](#insn-00c0cccc) → [`00c0ccd0`](#insn-00c0ccd0)
- ブロック [`00c0ccd0`](#insn-00c0ccd0) 範囲 `[['00c0ccd0', '00c0ccd7']]`
  - `CONDITIONAL_JUMP` [`00c0ccd4`](#insn-00c0ccd4) → [`00c0cce4`](#insn-00c0cce4)
  - `FALL_THROUGH` [`00c0ccd4`](#insn-00c0ccd4) → [`00c0ccd8`](#insn-00c0ccd8)
- ブロック [`00c0ccd8`](#insn-00c0ccd8) 範囲 `[['00c0ccd8', '00c0ccdb']]`
  - `UNCONDITIONAL_JUMP` [`00c0ccd8`](#insn-00c0ccd8) → [`00c0cd18`](#insn-00c0cd18)
- ブロック [`00c0ccdc`](#insn-00c0ccdc) 範囲 `[['00c0ccdc', '00c0cce3']]`
  - `CONDITIONAL_JUMP` [`00c0cce0`](#insn-00c0cce0) → [`00c0cd18`](#insn-00c0cd18)
  - `FALL_THROUGH` [`00c0cce0`](#insn-00c0cce0) → [`00c0cce4`](#insn-00c0cce4)
- ブロック [`00c0cce4`](#insn-00c0cce4) 範囲 `[['00c0cce4', '00c0ccef']]`
  - `CONDITIONAL_JUMP` [`00c0ccec`](#insn-00c0ccec) → [`00c0cd20`](#insn-00c0cd20)
  - `FALL_THROUGH` [`00c0ccec`](#insn-00c0ccec) → [`00c0ccf0`](#insn-00c0ccf0)
- ブロック [`00c0ccf0`](#insn-00c0ccf0) 範囲 `[['00c0ccf0', '00c0ccf3']]`
  - `CONDITIONAL_JUMP` [`00c0ccf0`](#insn-00c0ccf0) → [`00c0cd44`](#insn-00c0cd44)
  - `FALL_THROUGH` [`00c0ccf0`](#insn-00c0ccf0) → [`00c0ccf4`](#insn-00c0ccf4)
- ブロック [`00c0ccf4`](#insn-00c0ccf4) 範囲 `[['00c0ccf4', '00c0ccf7']]`
  - `UNCONDITIONAL_JUMP` [`00c0ccf4`](#insn-00c0ccf4) → [`00c0ce88`](#insn-00c0ce88)
- ブロック [`00c0ccf8`](#insn-00c0ccf8) 範囲 `[['00c0ccf8', '00c0cd17']]`
  - `CONDITIONAL_JUMP` [`00c0cd14`](#insn-00c0cd14) → [`00c0cce4`](#insn-00c0cce4)
  - `FALL_THROUGH` [`00c0cd14`](#insn-00c0cd14) → [`00c0cd18`](#insn-00c0cd18)
- ブロック [`00c0cd18`](#insn-00c0cd18) 範囲 `[['00c0cd18', '00c0cd1b']]`
  - `CONDITIONAL_JUMP` [`00c0cd18`](#insn-00c0cd18) → [`00c0cd44`](#insn-00c0cd44)
  - `FALL_THROUGH` [`00c0cd18`](#insn-00c0cd18) → [`00c0cd1c`](#insn-00c0cd1c)
- ブロック [`00c0cd1c`](#insn-00c0cd1c) 範囲 `[['00c0cd1c', '00c0cd1f']]`
  - `UNCONDITIONAL_JUMP` [`00c0cd1c`](#insn-00c0cd1c) → [`00c0ce88`](#insn-00c0ce88)
- ブロック [`00c0cd20`](#insn-00c0cd20) 範囲 `[['00c0cd20', '00c0cd43']]`
  - `CONDITIONAL_JUMP` [`00c0cd40`](#insn-00c0cd40) → [`00c0ce88`](#insn-00c0ce88)
  - `FALL_THROUGH` [`00c0cd40`](#insn-00c0cd40) → [`00c0cd44`](#insn-00c0cd44)
- ブロック [`00c0cd44`](#insn-00c0cd44) 範囲 `[['00c0cd44', '00c0cd67']]`
  - `CONDITIONAL_JUMP` [`00c0cd64`](#insn-00c0cd64) → [`00c0ce1c`](#insn-00c0ce1c)
  - `FALL_THROUGH` [`00c0cd64`](#insn-00c0cd64) → [`00c0cd68`](#insn-00c0cd68)
- ブロック [`00c0cd68`](#insn-00c0cd68) 範囲 `[['00c0cd68', '00c0cd6f']]`
  - `CONDITIONAL_JUMP` [`00c0cd6c`](#insn-00c0cd6c) → [`00c0cd84`](#insn-00c0cd84)
  - `FALL_THROUGH` [`00c0cd6c`](#insn-00c0cd6c) → [`00c0cd70`](#insn-00c0cd70)
- ブロック [`00c0cd70`](#insn-00c0cd70) 範囲 `[['00c0cd70', '00c0cd83']]`
  - `UNCONDITIONAL_JUMP` [`00c0cd80`](#insn-00c0cd80) → [`00c0cda8`](#insn-00c0cda8)
- ブロック [`00c0cd84`](#insn-00c0cd84) 範囲 `[['00c0cd84', '00c0cd87']]`
  - `FALL_THROUGH` [`00c0cd84`](#insn-00c0cd84) → [`00c0cd88`](#insn-00c0cd88)
- ブロック [`00c0cd88`](#insn-00c0cd88) 範囲 `[['00c0cd88', '00c0cd8b']]`
  - `CONDITIONAL_JUMP` [`00c0cd88`](#insn-00c0cd88) → [`00c0cd9c`](#insn-00c0cd9c)
  - `FALL_THROUGH` [`00c0cd88`](#insn-00c0cd88) → [`00c0cd8c`](#insn-00c0cd8c)
- ブロック [`00c0cd8c`](#insn-00c0cd8c) 範囲 `[['00c0cd8c', '00c0cd9b']]`
  - `UNCONDITIONAL_JUMP` [`00c0cd98`](#insn-00c0cd98) → [`00c0cda4`](#insn-00c0cda4)
- ブロック [`00c0cd9c`](#insn-00c0cd9c) 範囲 `[['00c0cd9c', '00c0cda3']]`
  - `FALL_THROUGH` [`00c0cda0`](#insn-00c0cda0) → [`00c0cda4`](#insn-00c0cda4)
- ブロック [`00c0cda4`](#insn-00c0cda4) 範囲 `[['00c0cda4', '00c0cda7']]`
  - `FALL_THROUGH` [`00c0cda4`](#insn-00c0cda4) → [`00c0cda8`](#insn-00c0cda8)
- ブロック [`00c0cda8`](#insn-00c0cda8) 範囲 `[['00c0cda8', '00c0cdd3']]`
  - `CONDITIONAL_JUMP` [`00c0cdd0`](#insn-00c0cdd0) → [`00c0cde4`](#insn-00c0cde4)
  - `FALL_THROUGH` [`00c0cdd0`](#insn-00c0cdd0) → [`00c0cdd4`](#insn-00c0cdd4)
- ブロック [`00c0cdd4`](#insn-00c0cdd4) 範囲 `[['00c0cdd4', '00c0cde3']]`
  - `UNCONDITIONAL_JUMP` [`00c0cde0`](#insn-00c0cde0) → [`00c0ce04`](#insn-00c0ce04)
- ブロック [`00c0cde4`](#insn-00c0cde4) 範囲 `[['00c0cde4', '00c0cde7']]`
  - `CONDITIONAL_JUMP` [`00c0cde4`](#insn-00c0cde4) → [`00c0cdf8`](#insn-00c0cdf8)
  - `FALL_THROUGH` [`00c0cde4`](#insn-00c0cde4) → [`00c0cde8`](#insn-00c0cde8)
- ブロック [`00c0cde8`](#insn-00c0cde8) 範囲 `[['00c0cde8', '00c0cdf7']]`
  - `UNCONDITIONAL_JUMP` [`00c0cdf4`](#insn-00c0cdf4) → [`00c0ce00`](#insn-00c0ce00)
- ブロック [`00c0cdf8`](#insn-00c0cdf8) 範囲 `[['00c0cdf8', '00c0cdff']]`
  - `FALL_THROUGH` [`00c0cdfc`](#insn-00c0cdfc) → [`00c0ce00`](#insn-00c0ce00)
- ブロック [`00c0ce00`](#insn-00c0ce00) 範囲 `[['00c0ce00', '00c0ce03']]`
  - `FALL_THROUGH` [`00c0ce00`](#insn-00c0ce00) → [`00c0ce04`](#insn-00c0ce04)
- ブロック [`00c0ce04`](#insn-00c0ce04) 範囲 `[['00c0ce04', '00c0ce1b']]`
  - `FALL_THROUGH` [`00c0ce18`](#insn-00c0ce18) → [`00c0ce1c`](#insn-00c0ce1c)
- ブロック [`00c0ce1c`](#insn-00c0ce1c) 範囲 `[['00c0ce1c', '00c0ce27']]`
  - `CONDITIONAL_JUMP` [`00c0ce24`](#insn-00c0ce24) → [`00c0ce30`](#insn-00c0ce30)
  - `FALL_THROUGH` [`00c0ce24`](#insn-00c0ce24) → [`00c0ce28`](#insn-00c0ce28)
- ブロック [`00c0ce28`](#insn-00c0ce28) 範囲 `[['00c0ce28', '00c0ce2f']]`
  - `UNCONDITIONAL_JUMP` [`00c0ce2c`](#insn-00c0ce2c) → [`00c0ce40`](#insn-00c0ce40)
- ブロック [`00c0ce30`](#insn-00c0ce30) 範囲 `[['00c0ce30', '00c0ce3f']]`
  - `FALL_THROUGH` [`00c0ce3c`](#insn-00c0ce3c) → [`00c0ce40`](#insn-00c0ce40)
- ブロック [`00c0ce40`](#insn-00c0ce40) 範囲 `[['00c0ce40', '00c0ce67']]`
  - `CONDITIONAL_JUMP` [`00c0ce64`](#insn-00c0ce64) → [`00c0ce88`](#insn-00c0ce88)
  - `FALL_THROUGH` [`00c0ce64`](#insn-00c0ce64) → [`00c0ce68`](#insn-00c0ce68)
- ブロック [`00c0ce68`](#insn-00c0ce68) 範囲 `[['00c0ce68', '00c0ce73']]`
  - `CONDITIONAL_JUMP` [`00c0ce70`](#insn-00c0ce70) → [`00c0ccb8`](#insn-00c0ccb8)
  - `FALL_THROUGH` [`00c0ce70`](#insn-00c0ce70) → [`00c0ce74`](#insn-00c0ce74)
- ブロック [`00c0ce74`](#insn-00c0ce74) 範囲 `[['00c0ce74', '00c0ce87']]`
  - `UNCONDITIONAL_JUMP` [`00c0ce84`](#insn-00c0ce84) → [`00c0ccc0`](#insn-00c0ccc0)
- ブロック [`00c0ce88`](#insn-00c0ce88) 範囲 `[['00c0ce88', '00c0ce9b']]`
  - `FALL_THROUGH` [`00c0ce98`](#insn-00c0ce98) → [`00c0ce9c`](#insn-00c0ce9c)
- ブロック [`00c0ce9c`](#insn-00c0ce9c) 範囲 `[['00c0ce9c', '00c0cea3']]`
  - `CONDITIONAL_JUMP` [`00c0cea0`](#insn-00c0cea0) → [`00c0cec4`](#insn-00c0cec4)
  - `FALL_THROUGH` [`00c0cea0`](#insn-00c0cea0) → [`00c0cea4`](#insn-00c0cea4)
- ブロック [`00c0cea4`](#insn-00c0cea4) 範囲 `[['00c0cea4', '00c0ceb7']]`
  - `CONDITIONAL_JUMP` [`00c0ceb4`](#insn-00c0ceb4) → [`00c0cec4`](#insn-00c0cec4)
  - `FALL_THROUGH` [`00c0ceb4`](#insn-00c0ceb4) → [`00c0ceb8`](#insn-00c0ceb8)
- ブロック [`00c0ceb8`](#insn-00c0ceb8) 範囲 `[['00c0ceb8', '00c0cec3']]`
  - `FALL_THROUGH` [`00c0cec0`](#insn-00c0cec0) → [`00c0cec4`](#insn-00c0cec4)
- ブロック [`00c0cec4`](#insn-00c0cec4) 範囲 `[['00c0cec4', '00c0cef7']]`
  - `CONDITIONAL_JUMP` [`00c0cef4`](#insn-00c0cef4) → [`00c0cf10`](#insn-00c0cf10)
  - `FALL_THROUGH` [`00c0cef4`](#insn-00c0cef4) → [`00c0cef8`](#insn-00c0cef8)
- ブロック [`00c0cef8`](#insn-00c0cef8) 範囲 `[['00c0cef8', '00c0cf03']]`
  - `CONDITIONAL_JUMP` [`00c0cf00`](#insn-00c0cf00) → [`00c0cf7c`](#insn-00c0cf7c)
  - `FALL_THROUGH` [`00c0cf00`](#insn-00c0cf00) → [`00c0cf04`](#insn-00c0cf04)
- ブロック [`00c0cf04`](#insn-00c0cf04) 範囲 `[['00c0cf04', '00c0cf0b']]`
  - `CONDITIONAL_JUMP` [`00c0cf08`](#insn-00c0cf08) → [`00c0cf18`](#insn-00c0cf18)
  - `FALL_THROUGH` [`00c0cf08`](#insn-00c0cf08) → [`00c0cf0c`](#insn-00c0cf0c)
- ブロック [`00c0cf0c`](#insn-00c0cf0c) 範囲 `[['00c0cf0c', '00c0cf0f']]`
  - `UNCONDITIONAL_JUMP` [`00c0cf0c`](#insn-00c0cf0c) → [`00c0cf9c`](#insn-00c0cf9c)
- ブロック [`00c0cf10`](#insn-00c0cf10) 範囲 `[['00c0cf10', '00c0cf17']]`
  - `CONDITIONAL_JUMP` [`00c0cf14`](#insn-00c0cf14) → [`00c0cf9c`](#insn-00c0cf9c)
  - `FALL_THROUGH` [`00c0cf14`](#insn-00c0cf14) → [`00c0cf18`](#insn-00c0cf18)
- ブロック [`00c0cf18`](#insn-00c0cf18) 範囲 `[['00c0cf18', '00c0cf23']]`
  - `CONDITIONAL_JUMP` [`00c0cf20`](#insn-00c0cf20) → [`00c0cfa4`](#insn-00c0cfa4)
  - `FALL_THROUGH` [`00c0cf20`](#insn-00c0cf20) → [`00c0cf24`](#insn-00c0cf24)
- ブロック [`00c0cf24`](#insn-00c0cf24) 範囲 `[['00c0cf24', '00c0cf27']]`
  - `CONDITIONAL_JUMP` [`00c0cf24`](#insn-00c0cf24) → [`00c0cf34`](#insn-00c0cf34)
  - `FALL_THROUGH` [`00c0cf24`](#insn-00c0cf24) → [`00c0cf28`](#insn-00c0cf28)
- ブロック [`00c0cf28`](#insn-00c0cf28) 範囲 `[['00c0cf28', '00c0cf33']]`
  - `FALL_THROUGH` [`00c0cf30`](#insn-00c0cf30) → [`00c0cf34`](#insn-00c0cf34)
- ブロック [`00c0cf34`](#insn-00c0cf34) 範囲 `[['00c0cf34', '00c0cf3b']]`
  - `CONDITIONAL_JUMP` [`00c0cf38`](#insn-00c0cf38) → [`00c0cf44`](#insn-00c0cf44)
  - `FALL_THROUGH` [`00c0cf38`](#insn-00c0cf38) → [`00c0cf3c`](#insn-00c0cf3c)
- ブロック [`00c0cf3c`](#insn-00c0cf3c) 範囲 `[['00c0cf3c', '00c0cf43']]`
  - `FALL_THROUGH` [`00c0cf40`](#insn-00c0cf40) → [`00c0cf44`](#insn-00c0cf44)
- ブロック [`00c0cf44`](#insn-00c0cf44) 範囲 `[['00c0cf44', '00c0cf4b']]`
  - `CONDITIONAL_JUMP` [`00c0cf48`](#insn-00c0cf48) → [`00c0cf54`](#insn-00c0cf54)
  - `FALL_THROUGH` [`00c0cf48`](#insn-00c0cf48) → [`00c0cf4c`](#insn-00c0cf4c)
- ブロック [`00c0cf4c`](#insn-00c0cf4c) 範囲 `[['00c0cf4c', '00c0cf53']]`
  - `FALL_THROUGH` [`00c0cf50`](#insn-00c0cf50) → [`00c0cf54`](#insn-00c0cf54)
- ブロック [`00c0cf54`](#insn-00c0cf54) 範囲 `[['00c0cf54', '00c0cf5b']]`
  - `FALL_THROUGH` [`00c0cf58`](#insn-00c0cf58) → [`00c0cf5c`](#insn-00c0cf5c)
- ブロック [`00c0cf5c`](#insn-00c0cf5c) 範囲 `[['00c0cf5c', '00c0cf7b']]`
- ブロック [`00c0cf7c`](#insn-00c0cf7c) 範囲 `[['00c0cf7c', '00c0cf9b']]`
  - `CONDITIONAL_JUMP` [`00c0cf98`](#insn-00c0cf98) → [`00c0cf18`](#insn-00c0cf18)
  - `FALL_THROUGH` [`00c0cf98`](#insn-00c0cf98) → [`00c0cf9c`](#insn-00c0cf9c)
- ブロック [`00c0cf9c`](#insn-00c0cf9c) 範囲 `[['00c0cf9c', '00c0cf9f']]`
  - `CONDITIONAL_JUMP` [`00c0cf9c`](#insn-00c0cf9c) → [`00c0cf28`](#insn-00c0cf28)
  - `FALL_THROUGH` [`00c0cf9c`](#insn-00c0cf9c) → [`00c0cfa0`](#insn-00c0cfa0)
- ブロック [`00c0cfa0`](#insn-00c0cfa0) 範囲 `[['00c0cfa0', '00c0cfa3']]`
  - `UNCONDITIONAL_JUMP` [`00c0cfa0`](#insn-00c0cfa0) → [`00c0cf34`](#insn-00c0cf34)
- ブロック [`00c0cfa4`](#insn-00c0cfa4) 範囲 `[['00c0cfa4', '00c0cfc3']]`
  - `CONDITIONAL_JUMP` [`00c0cfc0`](#insn-00c0cfc0) → [`00c0cf28`](#insn-00c0cf28)
  - `FALL_THROUGH` [`00c0cfc0`](#insn-00c0cfc0) → [`00c0cfc4`](#insn-00c0cfc4)
- ブロック [`00c0cfc4`](#insn-00c0cfc4) 範囲 `[['00c0cfc4', '00c0cfc7']]`
  - `UNCONDITIONAL_JUMP` [`00c0cfc4`](#insn-00c0cfc4) → [`00c0cf34`](#insn-00c0cf34)

## 命令位置別の参照

- [`00c0cbe4`](#insn-00c0cbe4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cbe8`](#insn-00c0cbe8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cbec`](#insn-00c0cbec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cbf0`](#insn-00c0cbf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cbf4`](#insn-00c0cbf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cbf8`](#insn-00c0cbf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc20`](#insn-00c0cc20) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc24`](#insn-00c0cc24) → [`00c0cc48`](#insn-00c0cc48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc2c`](#insn-00c0cc2c) → [`00c0cc40`](#insn-00c0cc40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc34`](#insn-00c0cc34) → [`00c0cc50`](#insn-00c0cc50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc3c`](#insn-00c0cc3c) → [`00c0cc54`](#insn-00c0cc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc44`](#insn-00c0cc44) → [`00c0cc54`](#insn-00c0cc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc4c`](#insn-00c0cc4c) → [`00c0cc54`](#insn-00c0cc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc64`](#insn-00c0cc64) → [`00c63170`](../00c63/00c63170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63170` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc68`](#insn-00c0cc68) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc6c`](#insn-00c0cc6c) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc80`](#insn-00c0cc80) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc84`](#insn-00c0cc84) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc88`](#insn-00c0cc88) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cc90`](#insn-00c0cc90) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cca0`](#insn-00c0cca0) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccac`](#insn-00c0ccac) → `Stack[-0x16c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccb0`](#insn-00c0ccb0) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccb4`](#insn-00c0ccb4) → [`00c0ccc0`](#insn-00c0ccc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccc0`](#insn-00c0ccc0) → [`00c0ccdc`](#insn-00c0ccdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cccc`](#insn-00c0cccc) → [`00c0ccf8`](#insn-00c0ccf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccd4`](#insn-00c0ccd4) → [`00c0cce4`](#insn-00c0cce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccd8`](#insn-00c0ccd8) → [`00c0cd18`](#insn-00c0cd18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cce0`](#insn-00c0cce0) → [`00c0cd18`](#insn-00c0cd18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccec`](#insn-00c0ccec) → [`00c0cd20`](#insn-00c0cd20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccf0`](#insn-00c0ccf0) → [`00c0cd44`](#insn-00c0cd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ccf4`](#insn-00c0ccf4) → [`00c0ce88`](#insn-00c0ce88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd14`](#insn-00c0cd14) → [`00c0cce4`](#insn-00c0cce4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd18`](#insn-00c0cd18) → [`00c0cd44`](#insn-00c0cd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd1c`](#insn-00c0cd1c) → [`00c0ce88`](#insn-00c0ce88) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd40`](#insn-00c0cd40) → [`00c0ce88`](#insn-00c0ce88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd44`](#insn-00c0cd44) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd48`](#insn-00c0cd48) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd4c`](#insn-00c0cd4c) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd64`](#insn-00c0cd64) → [`00c0ce1c`](#insn-00c0ce1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd6c`](#insn-00c0cd6c) → [`00c0cd84`](#insn-00c0cd84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd7c`](#insn-00c0cd7c) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd80`](#insn-00c0cd80) → [`00c0cda8`](#insn-00c0cda8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd88`](#insn-00c0cd88) → [`00c0cd9c`](#insn-00c0cd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd90`](#insn-00c0cd90) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd98`](#insn-00c0cd98) → [`00c0cda4`](#insn-00c0cda4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cd9c`](#insn-00c0cd9c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cda0`](#insn-00c0cda0) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cda8`](#insn-00c0cda8) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdac`](#insn-00c0cdac) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdd0`](#insn-00c0cdd0) → [`00c0cde4`](#insn-00c0cde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cddc`](#insn-00c0cddc) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0cde0`](#insn-00c0cde0) → [`00c0ce04`](#insn-00c0ce04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cde4`](#insn-00c0cde4) → [`00c0cdf8`](#insn-00c0cdf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdec`](#insn-00c0cdec) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdf4`](#insn-00c0cdf4) → [`00c0ce00`](#insn-00c0ce00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdf8`](#insn-00c0cdf8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cdfc`](#insn-00c0cdfc) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce04`](#insn-00c0ce04) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce08`](#insn-00c0ce08) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce18`](#insn-00c0ce18) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce24`](#insn-00c0ce24) → [`00c0ce30`](#insn-00c0ce30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce2c`](#insn-00c0ce2c) → [`00c0ce40`](#insn-00c0ce40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce40`](#insn-00c0ce40) → `Stack[-0x6c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce5c`](#insn-00c0ce5c) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce60`](#insn-00c0ce60) → [`00c63180`](../00c63/00c63180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63180` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce64`](#insn-00c0ce64) → [`00c0ce88`](#insn-00c0ce88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce70`](#insn-00c0ce70) → [`00c0ccb8`](#insn-00c0ccb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce84`](#insn-00c0ce84) → [`00c0ccc0`](#insn-00c0ccc0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce88`](#insn-00c0ce88) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce8c`](#insn-00c0ce8c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ce90`](#insn-00c0ce90) → `Stack[-0x178]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cea0`](#insn-00c0cea0) → [`00c0cec4`](#insn-00c0cec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cea4`](#insn-00c0cea4) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ceb4`](#insn-00c0ceb4) → [`00c0cec4`](#insn-00c0cec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ceb8`](#insn-00c0ceb8) → `Stack[-0x16c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cec0`](#insn-00c0cec0) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cec4`](#insn-00c0cec4) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ced4`](#insn-00c0ced4) → [`00c3adbc`](../00c3a/00c3adbc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c3adbc` · 推定シンボル `None` · 推定型 `None`
- [`00c0ced8`](#insn-00c0ced8) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cedc`](#insn-00c0cedc) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cef0`](#insn-00c0cef0) → [`00c63190`](../00c63/00c63190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63190` · 推定シンボル `None` · 推定型 `None`
- [`00c0cef4`](#insn-00c0cef4) → [`00c0cf10`](#insn-00c0cf10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf00`](#insn-00c0cf00) → [`00c0cf7c`](#insn-00c0cf7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf08`](#insn-00c0cf08) → [`00c0cf18`](#insn-00c0cf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf0c`](#insn-00c0cf0c) → [`00c0cf9c`](#insn-00c0cf9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf14`](#insn-00c0cf14) → [`00c0cf9c`](#insn-00c0cf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf20`](#insn-00c0cf20) → [`00c0cfa4`](#insn-00c0cfa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf24`](#insn-00c0cf24) → [`00c0cf34`](#insn-00c0cf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf34`](#insn-00c0cf34) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf38`](#insn-00c0cf38) → [`00c0cf44`](#insn-00c0cf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf3c`](#insn-00c0cf3c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf40`](#insn-00c0cf40) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf44`](#insn-00c0cf44) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf48`](#insn-00c0cf48) → [`00c0cf54`](#insn-00c0cf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf4c`](#insn-00c0cf4c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf50`](#insn-00c0cf50) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf58`](#insn-00c0cf58) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf5c`](#insn-00c0cf5c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf60`](#insn-00c0cf60) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf64`](#insn-00c0cf64) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf68`](#insn-00c0cf68) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf6c`](#insn-00c0cf6c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf98`](#insn-00c0cf98) → [`00c0cf18`](#insn-00c0cf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cf9c`](#insn-00c0cf9c) → [`00c0cf28`](#insn-00c0cf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cfa0`](#insn-00c0cfa0) → [`00c0cf34`](#insn-00c0cf34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cfc0`](#insn-00c0cfc0) → [`00c0cf28`](#insn-00c0cf28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0cfc4`](#insn-00c0cfc4) → [`00c0cf34`](#insn-00c0cf34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0cbe4`](#insn-00c0cbe4)

~~~json
{
  "source": "00c0cbe4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cbe8`](#insn-00c0cbe8)

~~~json
{
  "source": "00c0cbe8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cbec`](#insn-00c0cbec)

~~~json
{
  "source": "00c0cbec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cbf0`](#insn-00c0cbf0)

~~~json
{
  "source": "00c0cbf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cbf4`](#insn-00c0cbf4)

~~~json
{
  "source": "00c0cbf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cbf8`](#insn-00c0cbf8)

~~~json
{
  "source": "00c0cbf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc20`](#insn-00c0cc20)

~~~json
{
  "source": "00c0cc20",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc24`](#insn-00c0cc24)

~~~json
{
  "source": "00c0cc24",
  "target": "00c0cc48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc2c`](#insn-00c0cc2c)

~~~json
{
  "source": "00c0cc2c",
  "target": "00c0cc40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc34`](#insn-00c0cc34)

~~~json
{
  "source": "00c0cc34",
  "target": "00c0cc50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc3c`](#insn-00c0cc3c)

~~~json
{
  "source": "00c0cc3c",
  "target": "00c0cc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc44`](#insn-00c0cc44)

~~~json
{
  "source": "00c0cc44",
  "target": "00c0cc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc4c`](#insn-00c0cc4c)

~~~json
{
  "source": "00c0cc4c",
  "target": "00c0cc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc64`](#insn-00c0cc64)

~~~json
{
  "source": "00c0cc64",
  "target": "00c63170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cc68`](#insn-00c0cc68)

~~~json
{
  "source": "00c0cc68",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc6c`](#insn-00c0cc6c)

~~~json
{
  "source": "00c0cc6c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc80`](#insn-00c0cc80)

~~~json
{
  "source": "00c0cc80",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cc84`](#insn-00c0cc84)

~~~json
{
  "source": "00c0cc84",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc88`](#insn-00c0cc88)

~~~json
{
  "source": "00c0cc88",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cc90`](#insn-00c0cc90)

~~~json
{
  "source": "00c0cc90",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cca0`](#insn-00c0cca0)

~~~json
{
  "source": "00c0cca0",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccac`](#insn-00c0ccac)

~~~json
{
  "source": "00c0ccac",
  "target": "Stack[-0x16c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccb0`](#insn-00c0ccb0)

~~~json
{
  "source": "00c0ccb0",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccb4`](#insn-00c0ccb4)

~~~json
{
  "source": "00c0ccb4",
  "target": "00c0ccc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccc0`](#insn-00c0ccc0)

~~~json
{
  "source": "00c0ccc0",
  "target": "00c0ccdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cccc`](#insn-00c0cccc)

~~~json
{
  "source": "00c0cccc",
  "target": "00c0ccf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccd4`](#insn-00c0ccd4)

~~~json
{
  "source": "00c0ccd4",
  "target": "00c0cce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccd8`](#insn-00c0ccd8)

~~~json
{
  "source": "00c0ccd8",
  "target": "00c0cd18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cce0`](#insn-00c0cce0)

~~~json
{
  "source": "00c0cce0",
  "target": "00c0cd18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccec`](#insn-00c0ccec)

~~~json
{
  "source": "00c0ccec",
  "target": "00c0cd20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccf0`](#insn-00c0ccf0)

~~~json
{
  "source": "00c0ccf0",
  "target": "00c0cd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ccf4`](#insn-00c0ccf4)

~~~json
{
  "source": "00c0ccf4",
  "target": "00c0ce88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd14`](#insn-00c0cd14)

~~~json
{
  "source": "00c0cd14",
  "target": "00c0cce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd18`](#insn-00c0cd18)

~~~json
{
  "source": "00c0cd18",
  "target": "00c0cd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd1c`](#insn-00c0cd1c)

~~~json
{
  "source": "00c0cd1c",
  "target": "00c0ce88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd40`](#insn-00c0cd40)

~~~json
{
  "source": "00c0cd40",
  "target": "00c0ce88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd44`](#insn-00c0cd44)

~~~json
{
  "source": "00c0cd44",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd48`](#insn-00c0cd48)

~~~json
{
  "source": "00c0cd48",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd4c`](#insn-00c0cd4c)

~~~json
{
  "source": "00c0cd4c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd64`](#insn-00c0cd64)

~~~json
{
  "source": "00c0cd64",
  "target": "00c0ce1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd6c`](#insn-00c0cd6c)

~~~json
{
  "source": "00c0cd6c",
  "target": "00c0cd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd7c`](#insn-00c0cd7c)

~~~json
{
  "source": "00c0cd7c",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cd80`](#insn-00c0cd80)

~~~json
{
  "source": "00c0cd80",
  "target": "00c0cda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd88`](#insn-00c0cd88)

~~~json
{
  "source": "00c0cd88",
  "target": "00c0cd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd90`](#insn-00c0cd90)

~~~json
{
  "source": "00c0cd90",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd98`](#insn-00c0cd98)

~~~json
{
  "source": "00c0cd98",
  "target": "00c0cda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cd9c`](#insn-00c0cd9c)

~~~json
{
  "source": "00c0cd9c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cda0`](#insn-00c0cda0)

~~~json
{
  "source": "00c0cda0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cda8`](#insn-00c0cda8)

~~~json
{
  "source": "00c0cda8",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdac`](#insn-00c0cdac)

~~~json
{
  "source": "00c0cdac",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdd0`](#insn-00c0cdd0)

~~~json
{
  "source": "00c0cdd0",
  "target": "00c0cde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cddc`](#insn-00c0cddc)

~~~json
{
  "source": "00c0cddc",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cde0`](#insn-00c0cde0)

~~~json
{
  "source": "00c0cde0",
  "target": "00c0ce04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cde4`](#insn-00c0cde4)

~~~json
{
  "source": "00c0cde4",
  "target": "00c0cdf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdec`](#insn-00c0cdec)

~~~json
{
  "source": "00c0cdec",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdf4`](#insn-00c0cdf4)

~~~json
{
  "source": "00c0cdf4",
  "target": "00c0ce00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdf8`](#insn-00c0cdf8)

~~~json
{
  "source": "00c0cdf8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cdfc`](#insn-00c0cdfc)

~~~json
{
  "source": "00c0cdfc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce04`](#insn-00c0ce04)

~~~json
{
  "source": "00c0ce04",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce08`](#insn-00c0ce08)

~~~json
{
  "source": "00c0ce08",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce18`](#insn-00c0ce18)

~~~json
{
  "source": "00c0ce18",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce24`](#insn-00c0ce24)

~~~json
{
  "source": "00c0ce24",
  "target": "00c0ce30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce2c`](#insn-00c0ce2c)

~~~json
{
  "source": "00c0ce2c",
  "target": "00c0ce40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce40`](#insn-00c0ce40)

~~~json
{
  "source": "00c0ce40",
  "target": "Stack[-0x6c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce5c`](#insn-00c0ce5c)

~~~json
{
  "source": "00c0ce5c",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce60`](#insn-00c0ce60)

~~~json
{
  "source": "00c0ce60",
  "target": "00c63180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ce64`](#insn-00c0ce64)

~~~json
{
  "source": "00c0ce64",
  "target": "00c0ce88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce70`](#insn-00c0ce70)

~~~json
{
  "source": "00c0ce70",
  "target": "00c0ccb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce84`](#insn-00c0ce84)

~~~json
{
  "source": "00c0ce84",
  "target": "00c0ccc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce88`](#insn-00c0ce88)

~~~json
{
  "source": "00c0ce88",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce8c`](#insn-00c0ce8c)

~~~json
{
  "source": "00c0ce8c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ce90`](#insn-00c0ce90)

~~~json
{
  "source": "00c0ce90",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cea0`](#insn-00c0cea0)

~~~json
{
  "source": "00c0cea0",
  "target": "00c0cec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cea4`](#insn-00c0cea4)

~~~json
{
  "source": "00c0cea4",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ceb4`](#insn-00c0ceb4)

~~~json
{
  "source": "00c0ceb4",
  "target": "00c0cec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ceb8`](#insn-00c0ceb8)

~~~json
{
  "source": "00c0ceb8",
  "target": "Stack[-0x16c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cec0`](#insn-00c0cec0)

~~~json
{
  "source": "00c0cec0",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cec4`](#insn-00c0cec4)

~~~json
{
  "source": "00c0cec4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ced4`](#insn-00c0ced4)

~~~json
{
  "source": "00c0ced4",
  "target": "00c3adbc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ced8`](#insn-00c0ced8)

~~~json
{
  "source": "00c0ced8",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cedc`](#insn-00c0cedc)

~~~json
{
  "source": "00c0cedc",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cef0`](#insn-00c0cef0)

~~~json
{
  "source": "00c0cef0",
  "target": "00c63190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cef4`](#insn-00c0cef4)

~~~json
{
  "source": "00c0cef4",
  "target": "00c0cf10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf00`](#insn-00c0cf00)

~~~json
{
  "source": "00c0cf00",
  "target": "00c0cf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf08`](#insn-00c0cf08)

~~~json
{
  "source": "00c0cf08",
  "target": "00c0cf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf0c`](#insn-00c0cf0c)

~~~json
{
  "source": "00c0cf0c",
  "target": "00c0cf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf14`](#insn-00c0cf14)

~~~json
{
  "source": "00c0cf14",
  "target": "00c0cf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf20`](#insn-00c0cf20)

~~~json
{
  "source": "00c0cf20",
  "target": "00c0cfa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf24`](#insn-00c0cf24)

~~~json
{
  "source": "00c0cf24",
  "target": "00c0cf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf34`](#insn-00c0cf34)

~~~json
{
  "source": "00c0cf34",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf38`](#insn-00c0cf38)

~~~json
{
  "source": "00c0cf38",
  "target": "00c0cf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf3c`](#insn-00c0cf3c)

~~~json
{
  "source": "00c0cf3c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf40`](#insn-00c0cf40)

~~~json
{
  "source": "00c0cf40",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cf44`](#insn-00c0cf44)

~~~json
{
  "source": "00c0cf44",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf48`](#insn-00c0cf48)

~~~json
{
  "source": "00c0cf48",
  "target": "00c0cf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf4c`](#insn-00c0cf4c)

~~~json
{
  "source": "00c0cf4c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf50`](#insn-00c0cf50)

~~~json
{
  "source": "00c0cf50",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0cf58`](#insn-00c0cf58)

~~~json
{
  "source": "00c0cf58",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf5c`](#insn-00c0cf5c)

~~~json
{
  "source": "00c0cf5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf60`](#insn-00c0cf60)

~~~json
{
  "source": "00c0cf60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf64`](#insn-00c0cf64)

~~~json
{
  "source": "00c0cf64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf68`](#insn-00c0cf68)

~~~json
{
  "source": "00c0cf68",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf6c`](#insn-00c0cf6c)

~~~json
{
  "source": "00c0cf6c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf98`](#insn-00c0cf98)

~~~json
{
  "source": "00c0cf98",
  "target": "00c0cf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cf9c`](#insn-00c0cf9c)

~~~json
{
  "source": "00c0cf9c",
  "target": "00c0cf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cfa0`](#insn-00c0cfa0)

~~~json
{
  "source": "00c0cfa0",
  "target": "00c0cf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cfc0`](#insn-00c0cfc0)

~~~json
{
  "source": "00c0cfc0",
  "target": "00c0cf28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0cfc4`](#insn-00c0cfc4)

~~~json
{
  "source": "00c0cfc4",
  "target": "00c0cf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

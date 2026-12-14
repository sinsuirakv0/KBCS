# 00c0dccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c0a390`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0017.md#compare-9ff10837f9e2001b8a717adfd02ef915)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0dccc",
  "name": "FUN_00c0dccc",
  "size": 1004,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e7c2dcc7e4189559bcec5de7b2fae92a402ba3a1c07c54f0498f6c082aa48b5e",
  "source_text_sha256": "e7c2dcc7e4189559bcec5de7b2fae92a402ba3a1c07c54f0498f6c082aa48b5e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0dccc",
        "00c0e0b7"
      ]
    ],
    "bytes_sha256": "b9978c168f5f0e6b2b7b79f39e7666960b984726fd45feeffcc9bf6430b7548c",
    "instruction_count": 251,
    "instruction_bytes": 1004,
    "body_bytes": 1004,
    "indirect": 6,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

- [00c0dcc4](../00c0d/00c0dcc4.md)

## 呼び出し先

- [00c3b2b8](../00c3b/00c3b2b8.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c60ac0](../00c60/00c60ac0.md)
- [00c63170](../00c63/00c63170.md)
- [00c63180](../00c63/00c63180.md)
- [00c63190](../00c63/00c63190.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5968 bytes

~~~c

long * FUN_00c0dccc(undefined8 param_1,long *param_2,long *param_3,long param_4,uint *param_5,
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
  local_168 = auStack_160;
  pvVar12 = (void *)((ulong)&local_b8 | 1);
  pvVar8 = local_a8;
  if ((local_b8 & 1) == 0) {
    pvVar8 = (void *)((long)&local_b8 + 1);
  }
  local_16c = 0;
  local_c0 = pvVar8;
LAB_00c0ddb0:
  plVar10 = param_3;
  if (param_2 == (long *)0x0) {
    bVar4 = true;
    plVar3 = param_2;
joined_r0x00c0ddd0:
    param_2 = plVar3;
    if (param_3 != (long *)0x0) goto LAB_00c0ddd4;
LAB_00c0de08:
    if (bVar4 != false) goto LAB_00c0df78;
  }
  else {
    if (param_2[3] == param_2[4]) {
      iVar5 = (**(code **)(*param_2 + 0x48))(param_2);
      bVar4 = iVar5 == -1;
      plVar3 = (long *)0x0;
      if (!bVar4) {
        plVar3 = param_2;
      }
      goto joined_r0x00c0ddd0;
    }
    bVar4 = false;
    if (param_3 == (long *)0x0) goto LAB_00c0de08;
LAB_00c0ddd4:
    if (param_3[3] == param_3[4]) {
      iVar5 = (**(code **)(*param_3 + 0x48))(param_3);
      plVar10 = (long *)0x0;
      if (iVar5 != -1) {
        plVar10 = param_3;
      }
      param_3 = plVar10;
      if (bVar4 == (iVar5 == -1)) goto LAB_00c0df78;
    }
    else if (bVar4 == false) goto LAB_00c0df78;
  }
  uVar6 = local_b8 >> 1 & 0x7f;
  if ((local_b8 & 1) != 0) {
    uVar6 = local_b0;
  }
  if (local_c0 == (void *)((long)pvVar8 + uVar6)) {
    if ((long)uVar6 < 1) {
      uVar9 = uVar6 * 2;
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
                    /* catch() { ... } // from try @ 00c0e080 with catch @ 00c0dea4 */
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
  if (iVar5 != 0) goto LAB_00c0df78;
  if (param_2[3] == param_2[4]) {
    (**(code **)(*param_2 + 0x50))(param_2);
  }
  else {
    param_2[3] = param_2[3] + 1;
  }
  goto LAB_00c0ddb0;
LAB_00c0df78:
  uVar6 = (ulong)(local_a0[0] >> 1);
  if ((local_a0[0] & 1) != 0) {
    uVar6 = local_98;
  }
  if ((uVar6 != 0) && ((long)local_168 - (long)auStack_160 < 0xa0)) {
    *local_168 = local_16c;
    local_168 = local_168 + 1;
  }
  uVar7 = FUN_00c3b2b8(pvVar8,local_c0,param_5,uVar11);
  *param_6 = uVar7;
  _ZNSt6__ndk116__check_groupingERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjS8_Rj
            (local_a0,auStack_160,local_168,param_5);
  if (param_2 == (long *)0x0) {
    bVar4 = true;
    plVar10 = param_2;
joined_r0x00c0e004:
    param_2 = plVar10;
    if (param_3 != (long *)0x0) goto LAB_00c0e008;
LAB_00c0e08c:
    if (bVar4 == false) goto LAB_00c0e024;
  }
  else {
    if (param_2[3] == param_2[4]) {
      iVar5 = (**(code **)(*param_2 + 0x48))(param_2);
      bVar4 = iVar5 == -1;
                    /* try { // try from 00c0e080 to 00d0e233 has its CatchHandler @ 00c0dea4 */
      plVar10 = (long *)0x0;
      if (!bVar4) {
        plVar10 = param_2;
      }
      goto joined_r0x00c0e004;
    }
    bVar4 = false;
                    /* try { // try from 00c0dff8 to 00d0e07f has its CatchHandler @ 00c0e164 */
    if (param_3 == (long *)0x0) goto LAB_00c0e08c;
LAB_00c0e008:
    if (param_3[3] == param_3[4]) {
      iVar5 = (**(code **)(*param_3 + 0x48))(param_3);
      if (bVar4 != (iVar5 == -1)) goto LAB_00c0e024;
    }
    else if (bVar4 != false) goto LAB_00c0e024;
  }
  *param_5 = *param_5 | 2;
LAB_00c0e024:
  if ((local_b8 & 1) != 0) {
    _ZdlPv(local_a8);
  }
  if ((local_a0[0] & 1) != 0) {
    _ZdlPv(local_90);
  }
  return param_2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0dccc"></a> `00c0dccc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0dcd0"></a> `00c0dcd0` | `ff 43 06 d1` | sub sp,sp,#0x190 | `FALL_THROUGH`
<a id="insn-00c0dcd4"></a> `00c0dcd4` | `fd 7b 13 a9` | stp x29,x30,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00c0dcd8"></a> `00c0dcd8` | `fc 6f 14 a9` | stp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00c0dcdc"></a> `00c0dcdc` | `fa 67 15 a9` | stp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00c0dce0"></a> `00c0dce0` | `f8 5f 16 a9` | stp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00c0dce4"></a> `00c0dce4` | `f6 57 17 a9` | stp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00c0dce8"></a> `00c0dce8` | `f4 4f 18 a9` | stp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00c0dcec"></a> `00c0dcec` | `fd c3 04 91` | add x29,sp,#0x130 | `FALL_THROUGH`
<a id="insn-00c0dcf0"></a> `00c0dcf0` | `68 08 40 b9` | ldr w8,[x3, #0x8] | `FALL_THROUGH`
<a id="insn-00c0dcf4"></a> `00c0dcf4` | `49 09 80 52` | mov w9,#0x4a | `FALL_THROUGH`
<a id="insn-00c0dcf8"></a> `00c0dcf8` | `f6 03 04 aa` | mov x22,x4 | `FALL_THROUGH`
<a id="insn-00c0dcfc"></a> `00c0dcfc` | `e0 03 03 aa` | mov x0,x3 | `FALL_THROUGH`
<a id="insn-00c0dd00"></a> `00c0dd00` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-00c0dd04"></a> `00c0dd04` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c0dd08"></a> `00c0dd08` | `08 01 09 6a` | ands w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00c0dd0c"></a> `00c0dd0c` | `ba 83 01 d1` | sub x26,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00c0dd10"></a> `00c0dd10` | `e5 0b 00 f9` | str x5,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0dd14"></a> `00c0dd14` | `20 01 00 54` | b.eq 0x00c0dd38 | `CONDITIONAL_JUMP`
<a id="insn-00c0dd18"></a> `00c0dd18` | `1f 01 01 71` | cmp w8,#0x40 | `FALL_THROUGH`
<a id="insn-00c0dd1c"></a> `00c0dd1c` | `a0 00 00 54` | b.eq 0x00c0dd30 | `CONDITIONAL_JUMP`
<a id="insn-00c0dd20"></a> `00c0dd20` | `1f 21 00 71` | cmp w8,#0x8 | `FALL_THROUGH`
<a id="insn-00c0dd24"></a> `00c0dd24` | `e1 00 00 54` | b.ne 0x00c0dd40 | `CONDITIONAL_JUMP`
<a id="insn-00c0dd28"></a> `00c0dd28` | `17 02 80 52` | mov w23,#0x10 | `FALL_THROUGH`
<a id="insn-00c0dd2c"></a> `00c0dd2c` | `06 00 00 14` | b 0x00c0dd44 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dd30"></a> `00c0dd30` | `17 01 80 52` | mov w23,#0x8 | `FALL_THROUGH`
<a id="insn-00c0dd34"></a> `00c0dd34` | `04 00 00 14` | b 0x00c0dd44 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dd38"></a> `00c0dd38` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00c0dd3c"></a> `00c0dd3c` | `02 00 00 14` | b 0x00c0dd44 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dd40"></a> `00c0dd40` | `57 01 80 52` | mov w23,#0xa | `FALL_THROUGH`
<a id="insn-00c0dd44"></a> `00c0dd44` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0dd48"></a> `00c0dd48` | `a1 9b 00 d1` | sub x1,x29,#0x26 | `FALL_THROUGH`
<a id="insn-00c0dd4c"></a> `00c0dd4c` | `a2 33 00 d1` | sub x2,x29,#0xc | `FALL_THROUGH`
<a id="insn-00c0dd50"></a> `00c0dd50` | `bb 9b 00 d1` | sub x27,x29,#0x26 | `FALL_THROUGH`
<a id="insn-00c0dd54"></a> `00c0dd54` | `07 55 01 94` | bl 0x00c63170 | `UNCONDITIONAL_CALL`
<a id="insn-00c0dd58"></a> `00c0dd58` | `5f ff 00 a9` | stp xzr,xzr,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00c0dd5c"></a> `00c0dd5c` | `5f 0f 00 f9` | str xzr,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0dd60"></a> `00c0dd60` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0dd64"></a> `00c0dd64` | `c1 02 80 52` | mov w1,#0x16 | `FALL_THROUGH`
<a id="insn-00c0dd68"></a> `00c0dd68` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0dd6c"></a> `00c0dd6c` | `b4 63 01 d1` | sub x20,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0dd70"></a> `00c0dd70` | `54 4b 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0dd74"></a> `00c0dd74` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0dd78"></a> `00c0dd78` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0dd7c"></a> `00c0dd7c` | `ea c3 00 91` | add x10,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0dd80"></a> `00c0dd80` | `f6 0f 00 f9` | str x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0dd84"></a> `00c0dd84` | `9c 02 40 b2` | orr x28,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00c0dd88"></a> `00c0dd88` | `d6 02 80 52` | mov w22,#0x16 | `FALL_THROUGH`
<a id="insn-00c0dd8c"></a> `00c0dd8c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0dd90"></a> `00c0dd90` | `ea 17 00 f9` | str x10,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0dd94"></a> `00c0dd94` | `38 15 94 9a` | csinc x24,x9,x20,ne | `FALL_THROUGH`
<a id="insn-00c0dd98"></a> `00c0dd98` | `f4 a3 00 91` | add x20,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00c0dd9c"></a> `00c0dd9c` | `ff 27 00 b9` | str wzr,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00c0dda0"></a> `00c0dda0` | `58 03 00 f9` | str x24,[x26] | `FALL_THROUGH`
<a id="insn-00c0dda4"></a> `00c0dda4` | `03 00 00 14` | b 0x00c0ddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dda8"></a> `00c0dda8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ddac"></a> `00c0ddac` | `68 0e 00 f9` | str x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ddb0"></a> `00c0ddb0` | `f3 00 00 b4` | cbz x19,0x00c0ddcc | `CONDITIONAL_JUMP`
<a id="insn-00c0ddb4"></a> `00c0ddb4` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ddb8"></a> `00c0ddb8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0ddbc"></a> `00c0ddbc` | `60 01 00 54` | b.eq 0x00c0dde8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ddc0"></a> `00c0ddc0` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-00c0ddc4"></a> `00c0ddc4` | `95 00 00 b5` | cbnz x21,0x00c0ddd4 | `CONDITIONAL_JUMP`
<a id="insn-00c0ddc8"></a> `00c0ddc8` | `10 00 00 14` | b 0x00c0de08 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ddcc"></a> `00c0ddcc` | `39 00 80 52` | mov w25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ddd0"></a> `00c0ddd0` | `d5 01 00 b4` | cbz x21,0x00c0de08 | `CONDITIONAL_JUMP`
<a id="insn-00c0ddd4"></a> `00c0ddd4` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0ddd8"></a> `00c0ddd8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0dddc"></a> `00c0dddc` | `a0 01 00 54` | b.eq 0x00c0de10 | `CONDITIONAL_JUMP`
<a id="insn-00c0dde0"></a> `00c0dde0` | `b9 02 00 37` | tbnz w25,#0x0,0x00c0de34 | `CONDITIONAL_JUMP`
<a id="insn-00c0dde4"></a> `00c0dde4` | `65 00 00 14` | b 0x00c0df78 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dde8"></a> `00c0dde8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0ddec"></a> `00c0ddec` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0ddf0"></a> `00c0ddf0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0ddf4"></a> `00c0ddf4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0ddf8"></a> `00c0ddf8` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0ddfc"></a> `00c0ddfc` | `f9 17 9f 1a` | cset w25,eq | `FALL_THROUGH`
<a id="insn-00c0de00"></a> `00c0de00` | `f3 03 93 9a` | csel x19,xzr,x19,eq | `FALL_THROUGH`
<a id="insn-00c0de04"></a> `00c0de04` | `95 fe ff b5` | cbnz x21,0x00c0ddd4 | `CONDITIONAL_JUMP`
<a id="insn-00c0de08"></a> `00c0de08` | `79 01 00 36` | tbz w25,#0x0,0x00c0de34 | `CONDITIONAL_JUMP`
<a id="insn-00c0de0c"></a> `00c0de0c` | `5b 00 00 14` | b 0x00c0df78 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0de10"></a> `00c0de10` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0de14"></a> `00c0de14` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0de18"></a> `00c0de18` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0de1c"></a> `00c0de1c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0de20"></a> `00c0de20` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de24"></a> `00c0de24` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0de28"></a> `00c0de28` | `f5 03 95 9a` | csel x21,xzr,x21,eq | `FALL_THROUGH`
<a id="insn-00c0de2c"></a> `00c0de2c` | `3f 03 08 6b` | cmp w25,w8 | `FALL_THROUGH`
<a id="insn-00c0de30"></a> `00c0de30` | `40 0a 00 54` | b.eq 0x00c0df78 | `CONDITIONAL_JUMP`
<a id="insn-00c0de34"></a> `00c0de34` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0de38"></a> `00c0de38` | `49 0b 40 f9` | ldr x9,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0de3c"></a> `00c0de3c` | `4b 03 40 f9` | ldr x11,[x26] | `FALL_THROUGH`
<a id="insn-00c0de40"></a> `00c0de40` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de44"></a> `00c0de44` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de48"></a> `00c0de48` | `59 01 89 9a` | csel x25,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0de4c"></a> `00c0de4c` | `09 03 19 8b` | add x9,x24,x25 | `FALL_THROUGH`
<a id="insn-00c0de50"></a> `00c0de50` | `7f 01 09 eb` | cmp x11,x9 | `FALL_THROUGH`
<a id="insn-00c0de54"></a> `00c0de54` | `c1 05 00 54` | b.ne 0x00c0df0c | `CONDITIONAL_JUMP`
<a id="insn-00c0de58"></a> `00c0de58` | `3f 07 00 f1` | cmp x25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de5c"></a> `00c0de5c` | `cb 00 00 54` | b.lt 0x00c0de74 | `CONDITIONAL_JUMP`
<a id="insn-00c0de60"></a> `00c0de60` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0de64"></a> `00c0de64` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00c0de68"></a> `00c0de68` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0de6c"></a> `00c0de6c` | `15 4b 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0de70"></a> `00c0de70` | `0a 00 00 14` | b 0x00c0de98 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0de74"></a> `00c0de74` | `29 fb 7f d3` | lsl x9,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de78"></a> `00c0de78` | `a8 00 00 37` | tbnz w8,#0x0,0x00c0de8c | `CONDITIONAL_JUMP`
<a id="insn-00c0de7c"></a> `00c0de7c` | `28 79 1f 53` | lsl w8,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0de80"></a> `00c0de80` | `a8 83 1a 38` | sturb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0de84"></a> `00c0de84` | `e8 03 1c aa` | mov x8,x28 | `FALL_THROUGH`
<a id="insn-00c0de88"></a> `00c0de88` | `03 00 00 14` | b 0x00c0de94 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0de8c"></a> `00c0de8c` | `48 0f 40 f9` | ldr x8,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0de90"></a> `00c0de90` | `49 0b 00 f9` | str x9,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0de94"></a> `00c0de94` | `1f 69 29 38` | strb wzr,[x8, x9, LSL ] | `FALL_THROUGH`
<a id="insn-00c0de98"></a> `00c0de98` | `49 ab 40 a9` | ldp x9,x10,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00c0de9c"></a> `00c0de9c` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0dea0"></a> `00c0dea0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0dea4"></a> `00c0dea4` | `2b f9 7f 92` | and x11,x9,#-0x2 | `FALL_THROUGH`
<a id="insn-00c0dea8"></a> `00c0dea8` | `2c 1d 41 d3` | ubfx x12,x9,#0x1,#0x7 | `FALL_THROUGH`
<a id="insn-00c0deac"></a> `00c0deac` | `6b 05 00 d1` | sub x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00c0deb0"></a> `00c0deb0` | `c8 02 8b 9a` | csel x8,x22,x11,eq | `FALL_THROUGH`
<a id="insn-00c0deb4"></a> `00c0deb4` | `3f 01 40 f2` | tst x9,#0x1 | `FALL_THROUGH`
<a id="insn-00c0deb8"></a> `00c0deb8` | `8a 01 8a 9a` | csel x10,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00c0debc"></a> `00c0debc` | `01 01 0a eb` | subs x1,x8,x10 | `FALL_THROUGH`
<a id="insn-00c0dec0"></a> `00c0dec0` | `a9 00 00 54` | b.ls 0x00c0ded4 | `CONDITIONAL_JUMP`
<a id="insn-00c0dec4"></a> `00c0dec4` | `a0 63 01 d1` | sub x0,x29,#0x58 | `FALL_THROUGH`
<a id="insn-00c0dec8"></a> `00c0dec8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00c0decc"></a> `00c0decc` | `fd 4a 01 94` | bl 0x00c60ac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0ded0"></a> `00c0ded0` | `09 00 00 14` | b 0x00c0def4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0ded4"></a> `00c0ded4` | `a9 00 00 37` | tbnz w9,#0x0,0x00c0dee8 | `CONDITIONAL_JUMP`
<a id="insn-00c0ded8"></a> `00c0ded8` | `09 79 1f 53` | lsl w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0dedc"></a> `00c0dedc` | `a9 83 1a 38` | sturb w9,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0dee0"></a> `00c0dee0` | `e9 03 1c aa` | mov x9,x28 | `FALL_THROUGH`
<a id="insn-00c0dee4"></a> `00c0dee4` | `03 00 00 14` | b 0x00c0def0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0dee8"></a> `00c0dee8` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0deec"></a> `00c0deec` | `48 0b 00 f9` | str x8,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00c0def0"></a> `00c0def0` | `3f 69 28 38` | strb wzr,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00c0def4"></a> `00c0def4` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0def8"></a> `00c0def8` | `49 0f 40 f9` | ldr x9,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0defc"></a> `00c0defc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0df00"></a> `00c0df00` | `98 03 89 9a` | csel x24,x28,x9,eq | `FALL_THROUGH`
<a id="insn-00c0df04"></a> `00c0df04` | `08 03 19 8b` | add x8,x24,x25 | `FALL_THROUGH`
<a id="insn-00c0df08"></a> `00c0df08` | `48 03 00 f9` | str x8,[x26] | `FALL_THROUGH`
<a id="insn-00c0df0c"></a> `00c0df0c` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0df10"></a> `00c0df10` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0df14"></a> `00c0df14` | `60 00 00 54` | b.eq 0x00c0df20 | `CONDITIONAL_JUMP`
<a id="insn-00c0df18"></a> `00c0df18` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00c0df1c"></a> `00c0df1c` | `05 00 00 14` | b 0x00c0df30 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0df20"></a> `00c0df20` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0df24"></a> `00c0df24` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0df28"></a> `00c0df28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0df2c"></a> `00c0df2c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0df30"></a> `00c0df30` | `a5 43 5f 38` | ldurb w5,[x29, #-0xc] | `FALL_THROUGH`
<a id="insn-00c0df34"></a> `00c0df34` | `a3 83 01 d1` | sub x3,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00c0df38"></a> `00c0df38` | `e4 93 00 91` | add x4,sp,#0x24 | `FALL_THROUGH`
<a id="insn-00c0df3c"></a> `00c0df3c` | `a6 03 01 d1` | sub x6,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0df40"></a> `00c0df40` | `e7 c3 00 91` | add x7,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0df44"></a> `00c0df44` | `e1 03 17 2a` | mov w1,w23 | `FALL_THROUGH`
<a id="insn-00c0df48"></a> `00c0df48` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00c0df4c"></a> `00c0df4c` | `f4 6f 00 a9` | stp x20,x27,[sp] | `FALL_THROUGH`
<a id="insn-00c0df50"></a> `00c0df50` | `8c 54 01 94` | bl 0x00c63180 | `UNCONDITIONAL_CALL`
<a id="insn-00c0df54"></a> `00c0df54` | `20 01 00 35` | cbnz w0,0x00c0df78 | `CONDITIONAL_JUMP`
<a id="insn-00c0df58"></a> `00c0df58` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0df5c"></a> `00c0df5c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0df60"></a> `00c0df60` | `41 f2 ff 54` | b.ne 0x00c0dda8 | `CONDITIONAL_JUMP`
<a id="insn-00c0df64"></a> `00c0df64` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0df68"></a> `00c0df68` | `08 29 40 f9` | ldr x8,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00c0df6c"></a> `00c0df6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0df70"></a> `00c0df70` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0df74"></a> `00c0df74` | `8f ff ff 17` | b 0x00c0ddb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0df78"></a> `00c0df78` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00c0df7c"></a> `00c0df7c` | `49 17 40 f9` | ldr x9,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00c0df80"></a> `00c0df80` | `f6 0f 40 f9` | ldr x22,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c0df84"></a> `00c0df84` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0df88"></a> `00c0df88` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c0df8c"></a> `00c0df8c` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00c0df90"></a> `00c0df90` | `28 01 00 b4` | cbz x8,0x00c0dfb4 | `CONDITIONAL_JUMP`
<a id="insn-00c0df94"></a> `00c0df94` | `e8 17 40 f9` | ldr x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0df98"></a> `00c0df98` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0df9c"></a> `00c0df9c` | `09 01 09 cb` | sub x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00c0dfa0"></a> `00c0dfa0` | `3f 7d 02 f1` | cmp x9,#0x9f | `FALL_THROUGH`
<a id="insn-00c0dfa4"></a> `00c0dfa4` | `8c 00 00 54` | b.gt 0x00c0dfb4 | `CONDITIONAL_JUMP`
<a id="insn-00c0dfa8"></a> `00c0dfa8` | `e9 27 40 b9` | ldr w9,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00c0dfac"></a> `00c0dfac` | `09 45 00 b8` | str w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-00c0dfb0"></a> `00c0dfb0` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0dfb4"></a> `00c0dfb4` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-00c0dfb8"></a> `00c0dfb8` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00c0dfbc"></a> `00c0dfbc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00c0dfc0"></a> `00c0dfc0` | `e3 03 17 2a` | mov w3,w23 | `FALL_THROUGH`
<a id="insn-00c0dfc4"></a> `00c0dfc4` | `bd b4 00 94` | bl 0x00c3b2b8 | `UNCONDITIONAL_CALL`
<a id="insn-00c0dfc8"></a> `00c0dfc8` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0dfcc"></a> `00c0dfcc` | `e2 17 40 f9` | ldr x2,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c0dfd0"></a> `00c0dfd0` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c0dfd4"></a> `00c0dfd4` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00c0dfd8"></a> `00c0dfd8` | `00 01 00 f9` | str x0,[x8] | `FALL_THROUGH`
<a id="insn-00c0dfdc"></a> `00c0dfdc` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00c0dfe0"></a> `00c0dfe0` | `6c 54 01 94` | bl 0x00c63190 | `UNCONDITIONAL_CALL`
<a id="insn-00c0dfe4"></a> `00c0dfe4` | `f3 00 00 b4` | cbz x19,0x00c0e000 | `CONDITIONAL_JUMP`
<a id="insn-00c0dfe8"></a> `00c0dfe8` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00c0dfec"></a> `00c0dfec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0dff0"></a> `00c0dff0` | `e0 03 00 54` | b.eq 0x00c0e06c | `CONDITIONAL_JUMP`
<a id="insn-00c0dff4"></a> `00c0dff4` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-00c0dff8"></a> `00c0dff8` | `95 00 00 b5` | cbnz x21,0x00c0e008 | `CONDITIONAL_JUMP`
<a id="insn-00c0dffc"></a> `00c0dffc` | `24 00 00 14` | b 0x00c0e08c | `UNCONDITIONAL_JUMP`
<a id="insn-00c0e000"></a> `00c0e000` | `34 00 80 52` | mov w20,#0x1 | `FALL_THROUGH`
<a id="insn-00c0e004"></a> `00c0e004` | `55 04 00 b4` | cbz x21,0x00c0e08c | `CONDITIONAL_JUMP`
<a id="insn-00c0e008"></a> `00c0e008` | `a8 a6 41 a9` | ldp x8,x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00c0e00c"></a> `00c0e00c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00c0e010"></a> `00c0e010` | `20 04 00 54` | b.eq 0x00c0e094 | `CONDITIONAL_JUMP`
<a id="insn-00c0e014"></a> `00c0e014` | `94 00 00 37` | tbnz w20,#0x0,0x00c0e024 | `CONDITIONAL_JUMP`
<a id="insn-00c0e018"></a> `00c0e018` | `c8 02 40 b9` | ldr w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0e01c"></a> `00c0e01c` | `08 01 1f 32` | orr w8,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c0e020"></a> `00c0e020` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00c0e024"></a> `00c0e024` | `a8 83 5a 38` | ldurb w8,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00c0e028"></a> `00c0e028` | `68 00 00 36` | tbz w8,#0x0,0x00c0e034 | `CONDITIONAL_JUMP`
<a id="insn-00c0e02c"></a> `00c0e02c` | `40 0f 40 f9` | ldr x0,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00c0e030"></a> `00c0e030` | `b4 3a 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c0e034"></a> `00c0e034` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00c0e038"></a> `00c0e038` | `68 00 00 36` | tbz w8,#0x0,0x00c0e044 | `CONDITIONAL_JUMP`
<a id="insn-00c0e03c"></a> `00c0e03c` | `40 1b 40 f9` | ldr x0,[x26, #0x30] | `FALL_THROUGH`
<a id="insn-00c0e040"></a> `00c0e040` | `b0 3a 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c0e044"></a> `00c0e044` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0e048"></a> `00c0e048` | `f4 4f 58 a9` | ldp x20,x19,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00c0e04c"></a> `00c0e04c` | `f6 57 57 a9` | ldp x22,x21,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00c0e050"></a> `00c0e050` | `f8 5f 56 a9` | ldp x24,x23,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00c0e054"></a> `00c0e054` | `fa 67 55 a9` | ldp x26,x25,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00c0e058"></a> `00c0e058` | `fc 6f 54 a9` | ldp x28,x27,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00c0e05c"></a> `00c0e05c` | `fd 7b 53 a9` | ldp x29,x30,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00c0e060"></a> `00c0e060` | `ff 43 06 91` | add sp,sp,#0x190 | `FALL_THROUGH`
<a id="insn-00c0e064"></a> `00c0e064` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0e068"></a> `00c0e068` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c0e06c"></a> `00c0e06c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c0e070"></a> `00c0e070` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0e074"></a> `00c0e074` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c0e078"></a> `00c0e078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0e07c"></a> `00c0e07c` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0e080"></a> `00c0e080` | `f4 17 9f 1a` | cset w20,eq | `FALL_THROUGH`
<a id="insn-00c0e084"></a> `00c0e084` | `f3 03 93 9a` | csel x19,xzr,x19,eq | `FALL_THROUGH`
<a id="insn-00c0e088"></a> `00c0e088` | `15 fc ff b5` | cbnz x21,0x00c0e008 | `CONDITIONAL_JUMP`
<a id="insn-00c0e08c"></a> `00c0e08c` | `74 fc 07 37` | tbnz w20,#0x0,0x00c0e018 | `CONDITIONAL_JUMP`
<a id="insn-00c0e090"></a> `00c0e090` | `e5 ff ff 17` | b 0x00c0e024 | `UNCONDITIONAL_JUMP`
<a id="insn-00c0e094"></a> `00c0e094` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00c0e098"></a> `00c0e098` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-00c0e09c"></a> `00c0e09c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c0e0a0"></a> `00c0e0a0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0e0a4"></a> `00c0e0a4` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0e0a8"></a> `00c0e0a8` | `e8 17 9f 1a` | cset w8,eq | `FALL_THROUGH`
<a id="insn-00c0e0ac"></a> `00c0e0ac` | `88 02 08 4a` | eor w8,w20,w8 | `FALL_THROUGH`
<a id="insn-00c0e0b0"></a> `00c0e0b0` | `48 fb 07 36` | tbz w8,#0x0,0x00c0e018 | `CONDITIONAL_JUMP`
<a id="insn-00c0e0b4"></a> `00c0e0b4` | `dc ff ff 17` | b 0x00c0e024 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c0dccc`](#insn-00c0dccc) 範囲 `[['00c0dccc', '00c0dd17']]`
  - `CONDITIONAL_JUMP` [`00c0dd14`](#insn-00c0dd14) → [`00c0dd38`](#insn-00c0dd38)
  - `FALL_THROUGH` [`00c0dd14`](#insn-00c0dd14) → [`00c0dd18`](#insn-00c0dd18)
- ブロック [`00c0dd18`](#insn-00c0dd18) 範囲 `[['00c0dd18', '00c0dd1f']]`
  - `CONDITIONAL_JUMP` [`00c0dd1c`](#insn-00c0dd1c) → [`00c0dd30`](#insn-00c0dd30)
  - `FALL_THROUGH` [`00c0dd1c`](#insn-00c0dd1c) → [`00c0dd20`](#insn-00c0dd20)
- ブロック [`00c0dd20`](#insn-00c0dd20) 範囲 `[['00c0dd20', '00c0dd27']]`
  - `CONDITIONAL_JUMP` [`00c0dd24`](#insn-00c0dd24) → [`00c0dd40`](#insn-00c0dd40)
  - `FALL_THROUGH` [`00c0dd24`](#insn-00c0dd24) → [`00c0dd28`](#insn-00c0dd28)
- ブロック [`00c0dd28`](#insn-00c0dd28) 範囲 `[['00c0dd28', '00c0dd2f']]`
  - `UNCONDITIONAL_JUMP` [`00c0dd2c`](#insn-00c0dd2c) → [`00c0dd44`](#insn-00c0dd44)
- ブロック [`00c0dd30`](#insn-00c0dd30) 範囲 `[['00c0dd30', '00c0dd37']]`
  - `UNCONDITIONAL_JUMP` [`00c0dd34`](#insn-00c0dd34) → [`00c0dd44`](#insn-00c0dd44)
- ブロック [`00c0dd38`](#insn-00c0dd38) 範囲 `[['00c0dd38', '00c0dd3f']]`
  - `UNCONDITIONAL_JUMP` [`00c0dd3c`](#insn-00c0dd3c) → [`00c0dd44`](#insn-00c0dd44)
- ブロック [`00c0dd40`](#insn-00c0dd40) 範囲 `[['00c0dd40', '00c0dd43']]`
  - `FALL_THROUGH` [`00c0dd40`](#insn-00c0dd40) → [`00c0dd44`](#insn-00c0dd44)
- ブロック [`00c0dd44`](#insn-00c0dd44) 範囲 `[['00c0dd44', '00c0dda7']]`
  - `UNCONDITIONAL_JUMP` [`00c0dda4`](#insn-00c0dda4) → [`00c0ddb0`](#insn-00c0ddb0)
- ブロック [`00c0dda8`](#insn-00c0dda8) 範囲 `[['00c0dda8', '00c0ddaf']]`
  - `FALL_THROUGH` [`00c0ddac`](#insn-00c0ddac) → [`00c0ddb0`](#insn-00c0ddb0)
- ブロック [`00c0ddb0`](#insn-00c0ddb0) 範囲 `[['00c0ddb0', '00c0ddb3']]`
  - `CONDITIONAL_JUMP` [`00c0ddb0`](#insn-00c0ddb0) → [`00c0ddcc`](#insn-00c0ddcc)
  - `FALL_THROUGH` [`00c0ddb0`](#insn-00c0ddb0) → [`00c0ddb4`](#insn-00c0ddb4)
- ブロック [`00c0ddb4`](#insn-00c0ddb4) 範囲 `[['00c0ddb4', '00c0ddbf']]`
  - `CONDITIONAL_JUMP` [`00c0ddbc`](#insn-00c0ddbc) → [`00c0dde8`](#insn-00c0dde8)
  - `FALL_THROUGH` [`00c0ddbc`](#insn-00c0ddbc) → [`00c0ddc0`](#insn-00c0ddc0)
- ブロック [`00c0ddc0`](#insn-00c0ddc0) 範囲 `[['00c0ddc0', '00c0ddc7']]`
  - `CONDITIONAL_JUMP` [`00c0ddc4`](#insn-00c0ddc4) → [`00c0ddd4`](#insn-00c0ddd4)
  - `FALL_THROUGH` [`00c0ddc4`](#insn-00c0ddc4) → [`00c0ddc8`](#insn-00c0ddc8)
- ブロック [`00c0ddc8`](#insn-00c0ddc8) 範囲 `[['00c0ddc8', '00c0ddcb']]`
  - `UNCONDITIONAL_JUMP` [`00c0ddc8`](#insn-00c0ddc8) → [`00c0de08`](#insn-00c0de08)
- ブロック [`00c0ddcc`](#insn-00c0ddcc) 範囲 `[['00c0ddcc', '00c0ddd3']]`
  - `CONDITIONAL_JUMP` [`00c0ddd0`](#insn-00c0ddd0) → [`00c0de08`](#insn-00c0de08)
  - `FALL_THROUGH` [`00c0ddd0`](#insn-00c0ddd0) → [`00c0ddd4`](#insn-00c0ddd4)
- ブロック [`00c0ddd4`](#insn-00c0ddd4) 範囲 `[['00c0ddd4', '00c0dddf']]`
  - `CONDITIONAL_JUMP` [`00c0dddc`](#insn-00c0dddc) → [`00c0de10`](#insn-00c0de10)
  - `FALL_THROUGH` [`00c0dddc`](#insn-00c0dddc) → [`00c0dde0`](#insn-00c0dde0)
- ブロック [`00c0dde0`](#insn-00c0dde0) 範囲 `[['00c0dde0', '00c0dde3']]`
  - `CONDITIONAL_JUMP` [`00c0dde0`](#insn-00c0dde0) → [`00c0de34`](#insn-00c0de34)
  - `FALL_THROUGH` [`00c0dde0`](#insn-00c0dde0) → [`00c0dde4`](#insn-00c0dde4)
- ブロック [`00c0dde4`](#insn-00c0dde4) 範囲 `[['00c0dde4', '00c0dde7']]`
  - `UNCONDITIONAL_JUMP` [`00c0dde4`](#insn-00c0dde4) → [`00c0df78`](#insn-00c0df78)
- ブロック [`00c0dde8`](#insn-00c0dde8) 範囲 `[['00c0dde8', '00c0de07']]`
  - `CONDITIONAL_JUMP` [`00c0de04`](#insn-00c0de04) → [`00c0ddd4`](#insn-00c0ddd4)
  - `FALL_THROUGH` [`00c0de04`](#insn-00c0de04) → [`00c0de08`](#insn-00c0de08)
- ブロック [`00c0de08`](#insn-00c0de08) 範囲 `[['00c0de08', '00c0de0b']]`
  - `CONDITIONAL_JUMP` [`00c0de08`](#insn-00c0de08) → [`00c0de34`](#insn-00c0de34)
  - `FALL_THROUGH` [`00c0de08`](#insn-00c0de08) → [`00c0de0c`](#insn-00c0de0c)
- ブロック [`00c0de0c`](#insn-00c0de0c) 範囲 `[['00c0de0c', '00c0de0f']]`
  - `UNCONDITIONAL_JUMP` [`00c0de0c`](#insn-00c0de0c) → [`00c0df78`](#insn-00c0df78)
- ブロック [`00c0de10`](#insn-00c0de10) 範囲 `[['00c0de10', '00c0de33']]`
  - `CONDITIONAL_JUMP` [`00c0de30`](#insn-00c0de30) → [`00c0df78`](#insn-00c0df78)
  - `FALL_THROUGH` [`00c0de30`](#insn-00c0de30) → [`00c0de34`](#insn-00c0de34)
- ブロック [`00c0de34`](#insn-00c0de34) 範囲 `[['00c0de34', '00c0de57']]`
  - `CONDITIONAL_JUMP` [`00c0de54`](#insn-00c0de54) → [`00c0df0c`](#insn-00c0df0c)
  - `FALL_THROUGH` [`00c0de54`](#insn-00c0de54) → [`00c0de58`](#insn-00c0de58)
- ブロック [`00c0de58`](#insn-00c0de58) 範囲 `[['00c0de58', '00c0de5f']]`
  - `CONDITIONAL_JUMP` [`00c0de5c`](#insn-00c0de5c) → [`00c0de74`](#insn-00c0de74)
  - `FALL_THROUGH` [`00c0de5c`](#insn-00c0de5c) → [`00c0de60`](#insn-00c0de60)
- ブロック [`00c0de60`](#insn-00c0de60) 範囲 `[['00c0de60', '00c0de73']]`
  - `UNCONDITIONAL_JUMP` [`00c0de70`](#insn-00c0de70) → [`00c0de98`](#insn-00c0de98)
- ブロック [`00c0de74`](#insn-00c0de74) 範囲 `[['00c0de74', '00c0de7b']]`
  - `CONDITIONAL_JUMP` [`00c0de78`](#insn-00c0de78) → [`00c0de8c`](#insn-00c0de8c)
  - `FALL_THROUGH` [`00c0de78`](#insn-00c0de78) → [`00c0de7c`](#insn-00c0de7c)
- ブロック [`00c0de7c`](#insn-00c0de7c) 範囲 `[['00c0de7c', '00c0de8b']]`
  - `UNCONDITIONAL_JUMP` [`00c0de88`](#insn-00c0de88) → [`00c0de94`](#insn-00c0de94)
- ブロック [`00c0de8c`](#insn-00c0de8c) 範囲 `[['00c0de8c', '00c0de93']]`
  - `FALL_THROUGH` [`00c0de90`](#insn-00c0de90) → [`00c0de94`](#insn-00c0de94)
- ブロック [`00c0de94`](#insn-00c0de94) 範囲 `[['00c0de94', '00c0de97']]`
  - `FALL_THROUGH` [`00c0de94`](#insn-00c0de94) → [`00c0de98`](#insn-00c0de98)
- ブロック [`00c0de98`](#insn-00c0de98) 範囲 `[['00c0de98', '00c0dea3']]`
  - `FALL_THROUGH` [`00c0dea0`](#insn-00c0dea0) → [`00c0dea4`](#insn-00c0dea4)
- ブロック [`00c0dea4`](#insn-00c0dea4) 範囲 `[['00c0dea4', '00c0dec3']]`
  - `CONDITIONAL_JUMP` [`00c0dec0`](#insn-00c0dec0) → [`00c0ded4`](#insn-00c0ded4)
  - `FALL_THROUGH` [`00c0dec0`](#insn-00c0dec0) → [`00c0dec4`](#insn-00c0dec4)
- ブロック [`00c0dec4`](#insn-00c0dec4) 範囲 `[['00c0dec4', '00c0ded3']]`
  - `UNCONDITIONAL_JUMP` [`00c0ded0`](#insn-00c0ded0) → [`00c0def4`](#insn-00c0def4)
- ブロック [`00c0ded4`](#insn-00c0ded4) 範囲 `[['00c0ded4', '00c0ded7']]`
  - `CONDITIONAL_JUMP` [`00c0ded4`](#insn-00c0ded4) → [`00c0dee8`](#insn-00c0dee8)
  - `FALL_THROUGH` [`00c0ded4`](#insn-00c0ded4) → [`00c0ded8`](#insn-00c0ded8)
- ブロック [`00c0ded8`](#insn-00c0ded8) 範囲 `[['00c0ded8', '00c0dee7']]`
  - `UNCONDITIONAL_JUMP` [`00c0dee4`](#insn-00c0dee4) → [`00c0def0`](#insn-00c0def0)
- ブロック [`00c0dee8`](#insn-00c0dee8) 範囲 `[['00c0dee8', '00c0deef']]`
  - `FALL_THROUGH` [`00c0deec`](#insn-00c0deec) → [`00c0def0`](#insn-00c0def0)
- ブロック [`00c0def0`](#insn-00c0def0) 範囲 `[['00c0def0', '00c0def3']]`
  - `FALL_THROUGH` [`00c0def0`](#insn-00c0def0) → [`00c0def4`](#insn-00c0def4)
- ブロック [`00c0def4`](#insn-00c0def4) 範囲 `[['00c0def4', '00c0df0b']]`
  - `FALL_THROUGH` [`00c0df08`](#insn-00c0df08) → [`00c0df0c`](#insn-00c0df0c)
- ブロック [`00c0df0c`](#insn-00c0df0c) 範囲 `[['00c0df0c', '00c0df17']]`
  - `CONDITIONAL_JUMP` [`00c0df14`](#insn-00c0df14) → [`00c0df20`](#insn-00c0df20)
  - `FALL_THROUGH` [`00c0df14`](#insn-00c0df14) → [`00c0df18`](#insn-00c0df18)
- ブロック [`00c0df18`](#insn-00c0df18) 範囲 `[['00c0df18', '00c0df1f']]`
  - `UNCONDITIONAL_JUMP` [`00c0df1c`](#insn-00c0df1c) → [`00c0df30`](#insn-00c0df30)
- ブロック [`00c0df20`](#insn-00c0df20) 範囲 `[['00c0df20', '00c0df2f']]`
  - `FALL_THROUGH` [`00c0df2c`](#insn-00c0df2c) → [`00c0df30`](#insn-00c0df30)
- ブロック [`00c0df30`](#insn-00c0df30) 範囲 `[['00c0df30', '00c0df57']]`
  - `CONDITIONAL_JUMP` [`00c0df54`](#insn-00c0df54) → [`00c0df78`](#insn-00c0df78)
  - `FALL_THROUGH` [`00c0df54`](#insn-00c0df54) → [`00c0df58`](#insn-00c0df58)
- ブロック [`00c0df58`](#insn-00c0df58) 範囲 `[['00c0df58', '00c0df63']]`
  - `CONDITIONAL_JUMP` [`00c0df60`](#insn-00c0df60) → [`00c0dda8`](#insn-00c0dda8)
  - `FALL_THROUGH` [`00c0df60`](#insn-00c0df60) → [`00c0df64`](#insn-00c0df64)
- ブロック [`00c0df64`](#insn-00c0df64) 範囲 `[['00c0df64', '00c0df77']]`
  - `UNCONDITIONAL_JUMP` [`00c0df74`](#insn-00c0df74) → [`00c0ddb0`](#insn-00c0ddb0)
- ブロック [`00c0df78`](#insn-00c0df78) 範囲 `[['00c0df78', '00c0df93']]`
  - `CONDITIONAL_JUMP` [`00c0df90`](#insn-00c0df90) → [`00c0dfb4`](#insn-00c0dfb4)
  - `FALL_THROUGH` [`00c0df90`](#insn-00c0df90) → [`00c0df94`](#insn-00c0df94)
- ブロック [`00c0df94`](#insn-00c0df94) 範囲 `[['00c0df94', '00c0dfa7']]`
  - `CONDITIONAL_JUMP` [`00c0dfa4`](#insn-00c0dfa4) → [`00c0dfb4`](#insn-00c0dfb4)
  - `FALL_THROUGH` [`00c0dfa4`](#insn-00c0dfa4) → [`00c0dfa8`](#insn-00c0dfa8)
- ブロック [`00c0dfa8`](#insn-00c0dfa8) 範囲 `[['00c0dfa8', '00c0dfb3']]`
  - `FALL_THROUGH` [`00c0dfb0`](#insn-00c0dfb0) → [`00c0dfb4`](#insn-00c0dfb4)
- ブロック [`00c0dfb4`](#insn-00c0dfb4) 範囲 `[['00c0dfb4', '00c0dfe7']]`
  - `CONDITIONAL_JUMP` [`00c0dfe4`](#insn-00c0dfe4) → [`00c0e000`](#insn-00c0e000)
  - `FALL_THROUGH` [`00c0dfe4`](#insn-00c0dfe4) → [`00c0dfe8`](#insn-00c0dfe8)
- ブロック [`00c0dfe8`](#insn-00c0dfe8) 範囲 `[['00c0dfe8', '00c0dff3']]`
  - `CONDITIONAL_JUMP` [`00c0dff0`](#insn-00c0dff0) → [`00c0e06c`](#insn-00c0e06c)
  - `FALL_THROUGH` [`00c0dff0`](#insn-00c0dff0) → [`00c0dff4`](#insn-00c0dff4)
- ブロック [`00c0dff4`](#insn-00c0dff4) 範囲 `[['00c0dff4', '00c0dff7']]`
  - `FALL_THROUGH` [`00c0dff4`](#insn-00c0dff4) → [`00c0dff8`](#insn-00c0dff8)
- ブロック [`00c0dff8`](#insn-00c0dff8) 範囲 `[['00c0dff8', '00c0dffb']]`
  - `CONDITIONAL_JUMP` [`00c0dff8`](#insn-00c0dff8) → [`00c0e008`](#insn-00c0e008)
  - `FALL_THROUGH` [`00c0dff8`](#insn-00c0dff8) → [`00c0dffc`](#insn-00c0dffc)
- ブロック [`00c0dffc`](#insn-00c0dffc) 範囲 `[['00c0dffc', '00c0dfff']]`
  - `UNCONDITIONAL_JUMP` [`00c0dffc`](#insn-00c0dffc) → [`00c0e08c`](#insn-00c0e08c)
- ブロック [`00c0e000`](#insn-00c0e000) 範囲 `[['00c0e000', '00c0e007']]`
  - `CONDITIONAL_JUMP` [`00c0e004`](#insn-00c0e004) → [`00c0e08c`](#insn-00c0e08c)
  - `FALL_THROUGH` [`00c0e004`](#insn-00c0e004) → [`00c0e008`](#insn-00c0e008)
- ブロック [`00c0e008`](#insn-00c0e008) 範囲 `[['00c0e008', '00c0e013']]`
  - `CONDITIONAL_JUMP` [`00c0e010`](#insn-00c0e010) → [`00c0e094`](#insn-00c0e094)
  - `FALL_THROUGH` [`00c0e010`](#insn-00c0e010) → [`00c0e014`](#insn-00c0e014)
- ブロック [`00c0e014`](#insn-00c0e014) 範囲 `[['00c0e014', '00c0e017']]`
  - `CONDITIONAL_JUMP` [`00c0e014`](#insn-00c0e014) → [`00c0e024`](#insn-00c0e024)
  - `FALL_THROUGH` [`00c0e014`](#insn-00c0e014) → [`00c0e018`](#insn-00c0e018)
- ブロック [`00c0e018`](#insn-00c0e018) 範囲 `[['00c0e018', '00c0e023']]`
  - `FALL_THROUGH` [`00c0e020`](#insn-00c0e020) → [`00c0e024`](#insn-00c0e024)
- ブロック [`00c0e024`](#insn-00c0e024) 範囲 `[['00c0e024', '00c0e02b']]`
  - `CONDITIONAL_JUMP` [`00c0e028`](#insn-00c0e028) → [`00c0e034`](#insn-00c0e034)
  - `FALL_THROUGH` [`00c0e028`](#insn-00c0e028) → [`00c0e02c`](#insn-00c0e02c)
- ブロック [`00c0e02c`](#insn-00c0e02c) 範囲 `[['00c0e02c', '00c0e033']]`
  - `FALL_THROUGH` [`00c0e030`](#insn-00c0e030) → [`00c0e034`](#insn-00c0e034)
- ブロック [`00c0e034`](#insn-00c0e034) 範囲 `[['00c0e034', '00c0e03b']]`
  - `CONDITIONAL_JUMP` [`00c0e038`](#insn-00c0e038) → [`00c0e044`](#insn-00c0e044)
  - `FALL_THROUGH` [`00c0e038`](#insn-00c0e038) → [`00c0e03c`](#insn-00c0e03c)
- ブロック [`00c0e03c`](#insn-00c0e03c) 範囲 `[['00c0e03c', '00c0e043']]`
  - `FALL_THROUGH` [`00c0e040`](#insn-00c0e040) → [`00c0e044`](#insn-00c0e044)
- ブロック [`00c0e044`](#insn-00c0e044) 範囲 `[['00c0e044', '00c0e06b']]`
- ブロック [`00c0e06c`](#insn-00c0e06c) 範囲 `[['00c0e06c', '00c0e07f']]`
  - `FALL_THROUGH` [`00c0e07c`](#insn-00c0e07c) → [`00c0e080`](#insn-00c0e080)
- ブロック [`00c0e080`](#insn-00c0e080) 範囲 `[['00c0e080', '00c0e08b']]`
  - `CONDITIONAL_JUMP` [`00c0e088`](#insn-00c0e088) → [`00c0e008`](#insn-00c0e008)
  - `FALL_THROUGH` [`00c0e088`](#insn-00c0e088) → [`00c0e08c`](#insn-00c0e08c)
- ブロック [`00c0e08c`](#insn-00c0e08c) 範囲 `[['00c0e08c', '00c0e08f']]`
  - `CONDITIONAL_JUMP` [`00c0e08c`](#insn-00c0e08c) → [`00c0e018`](#insn-00c0e018)
  - `FALL_THROUGH` [`00c0e08c`](#insn-00c0e08c) → [`00c0e090`](#insn-00c0e090)
- ブロック [`00c0e090`](#insn-00c0e090) 範囲 `[['00c0e090', '00c0e093']]`
  - `UNCONDITIONAL_JUMP` [`00c0e090`](#insn-00c0e090) → [`00c0e024`](#insn-00c0e024)
- ブロック [`00c0e094`](#insn-00c0e094) 範囲 `[['00c0e094', '00c0e0b3']]`
  - `CONDITIONAL_JUMP` [`00c0e0b0`](#insn-00c0e0b0) → [`00c0e018`](#insn-00c0e018)
  - `FALL_THROUGH` [`00c0e0b0`](#insn-00c0e0b0) → [`00c0e0b4`](#insn-00c0e0b4)
- ブロック [`00c0e0b4`](#insn-00c0e0b4) 範囲 `[['00c0e0b4', '00c0e0b7']]`
  - `UNCONDITIONAL_JUMP` [`00c0e0b4`](#insn-00c0e0b4) → [`00c0e024`](#insn-00c0e024)

## 命令位置別の参照

- [`00c0dcd4`](#insn-00c0dcd4) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dcd8`](#insn-00c0dcd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dcdc`](#insn-00c0dcdc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dce0`](#insn-00c0dce0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dce4`](#insn-00c0dce4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dce8`](#insn-00c0dce8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd10`](#insn-00c0dd10) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd14`](#insn-00c0dd14) → [`00c0dd38`](#insn-00c0dd38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd1c`](#insn-00c0dd1c) → [`00c0dd30`](#insn-00c0dd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd24`](#insn-00c0dd24) → [`00c0dd40`](#insn-00c0dd40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd2c`](#insn-00c0dd2c) → [`00c0dd44`](#insn-00c0dd44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd34`](#insn-00c0dd34) → [`00c0dd44`](#insn-00c0dd44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd3c`](#insn-00c0dd3c) → [`00c0dd44`](#insn-00c0dd44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd54`](#insn-00c0dd54) → [`00c63170`](../00c63/00c63170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63170` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd58`](#insn-00c0dd58) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd5c`](#insn-00c0dd5c) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd70`](#insn-00c0dd70) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd74`](#insn-00c0dd74) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd78`](#insn-00c0dd78) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd80`](#insn-00c0dd80) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd90`](#insn-00c0dd90) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dd9c`](#insn-00c0dd9c) → `Stack[-0x16c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dda0`](#insn-00c0dda0) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dda4`](#insn-00c0dda4) → [`00c0ddb0`](#insn-00c0ddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ddb0`](#insn-00c0ddb0) → [`00c0ddcc`](#insn-00c0ddcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ddbc`](#insn-00c0ddbc) → [`00c0dde8`](#insn-00c0dde8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ddc4`](#insn-00c0ddc4) → [`00c0ddd4`](#insn-00c0ddd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ddc8`](#insn-00c0ddc8) → [`00c0de08`](#insn-00c0de08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ddd0`](#insn-00c0ddd0) → [`00c0de08`](#insn-00c0de08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dddc`](#insn-00c0dddc) → [`00c0de10`](#insn-00c0de10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dde0`](#insn-00c0dde0) → [`00c0de34`](#insn-00c0de34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dde4`](#insn-00c0dde4) → [`00c0df78`](#insn-00c0df78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de04`](#insn-00c0de04) → [`00c0ddd4`](#insn-00c0ddd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de08`](#insn-00c0de08) → [`00c0de34`](#insn-00c0de34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de0c`](#insn-00c0de0c) → [`00c0df78`](#insn-00c0df78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de30`](#insn-00c0de30) → [`00c0df78`](#insn-00c0df78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de34`](#insn-00c0de34) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de38`](#insn-00c0de38) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de3c`](#insn-00c0de3c) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de54`](#insn-00c0de54) → [`00c0df0c`](#insn-00c0df0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de5c`](#insn-00c0de5c) → [`00c0de74`](#insn-00c0de74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de6c`](#insn-00c0de6c) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0de70`](#insn-00c0de70) → [`00c0de98`](#insn-00c0de98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de78`](#insn-00c0de78) → [`00c0de8c`](#insn-00c0de8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de80`](#insn-00c0de80) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de88`](#insn-00c0de88) → [`00c0de94`](#insn-00c0de94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de8c`](#insn-00c0de8c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de90`](#insn-00c0de90) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de98`](#insn-00c0de98) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0de9c`](#insn-00c0de9c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dec0`](#insn-00c0dec0) → [`00c0ded4`](#insn-00c0ded4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0decc`](#insn-00c0decc) → [`00c60ac0`](../00c60/00c60ac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60ac0` · 推定シンボル `None` · 推定型 `None`
- [`00c0ded0`](#insn-00c0ded0) → [`00c0def4`](#insn-00c0def4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0ded4`](#insn-00c0ded4) → [`00c0dee8`](#insn-00c0dee8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dedc`](#insn-00c0dedc) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dee4`](#insn-00c0dee4) → [`00c0def0`](#insn-00c0def0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dee8`](#insn-00c0dee8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0deec`](#insn-00c0deec) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0def4`](#insn-00c0def4) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0def8`](#insn-00c0def8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df08`](#insn-00c0df08) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df14`](#insn-00c0df14) → [`00c0df20`](#insn-00c0df20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df1c`](#insn-00c0df1c) → [`00c0df30`](#insn-00c0df30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df30`](#insn-00c0df30) → `Stack[-0x6c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df4c`](#insn-00c0df4c) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df50`](#insn-00c0df50) → [`00c63180`](../00c63/00c63180.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63180` · 推定シンボル `None` · 推定型 `None`
- [`00c0df54`](#insn-00c0df54) → [`00c0df78`](#insn-00c0df78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df60`](#insn-00c0df60) → [`00c0dda8`](#insn-00c0dda8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df74`](#insn-00c0df74) → [`00c0ddb0`](#insn-00c0ddb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df78`](#insn-00c0df78) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df7c`](#insn-00c0df7c) → `Stack[-0x98]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df80`](#insn-00c0df80) → `Stack[-0x178]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df90`](#insn-00c0df90) → [`00c0dfb4`](#insn-00c0dfb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0df94`](#insn-00c0df94) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfa4`](#insn-00c0dfa4) → [`00c0dfb4`](#insn-00c0dfb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfa8`](#insn-00c0dfa8) → `Stack[-0x16c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfb0`](#insn-00c0dfb0) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfb4`](#insn-00c0dfb4) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfc4`](#insn-00c0dfc4) → [`00c3b2b8`](../00c3b/00c3b2b8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c3b2b8` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfc8`](#insn-00c0dfc8) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfcc`](#insn-00c0dfcc) → `Stack[-0x168]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfe0`](#insn-00c0dfe0) → [`00c63190`](../00c63/00c63190.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63190` · 推定シンボル `None` · 推定型 `None`
- [`00c0dfe4`](#insn-00c0dfe4) → [`00c0e000`](#insn-00c0e000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dff0`](#insn-00c0dff0) → [`00c0e06c`](#insn-00c0e06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dff8`](#insn-00c0dff8) → [`00c0e008`](#insn-00c0e008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0dffc`](#insn-00c0dffc) → [`00c0e08c`](#insn-00c0e08c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e004`](#insn-00c0e004) → [`00c0e08c`](#insn-00c0e08c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e010`](#insn-00c0e010) → [`00c0e094`](#insn-00c0e094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e014`](#insn-00c0e014) → [`00c0e024`](#insn-00c0e024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e024`](#insn-00c0e024) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e028`](#insn-00c0e028) → [`00c0e034`](#insn-00c0e034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e02c`](#insn-00c0e02c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e030`](#insn-00c0e030) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c0e034`](#insn-00c0e034) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e038`](#insn-00c0e038) → [`00c0e044`](#insn-00c0e044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e03c`](#insn-00c0e03c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e040`](#insn-00c0e040) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c0e048`](#insn-00c0e048) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e04c`](#insn-00c0e04c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e050`](#insn-00c0e050) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e054`](#insn-00c0e054) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e058`](#insn-00c0e058) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e05c`](#insn-00c0e05c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e088`](#insn-00c0e088) → [`00c0e008`](#insn-00c0e008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e08c`](#insn-00c0e08c) → [`00c0e018`](#insn-00c0e018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e090`](#insn-00c0e090) → [`00c0e024`](#insn-00c0e024) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e0b0`](#insn-00c0e0b0) → [`00c0e018`](#insn-00c0e018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0e0b4`](#insn-00c0e0b4) → [`00c0e024`](#insn-00c0e024) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0dcd4`](#insn-00c0dcd4)

~~~json
{
  "source": "00c0dcd4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dcd8`](#insn-00c0dcd8)

~~~json
{
  "source": "00c0dcd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dcdc`](#insn-00c0dcdc)

~~~json
{
  "source": "00c0dcdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dce0`](#insn-00c0dce0)

~~~json
{
  "source": "00c0dce0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dce4`](#insn-00c0dce4)

~~~json
{
  "source": "00c0dce4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dce8`](#insn-00c0dce8)

~~~json
{
  "source": "00c0dce8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd10`](#insn-00c0dd10)

~~~json
{
  "source": "00c0dd10",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd14`](#insn-00c0dd14)

~~~json
{
  "source": "00c0dd14",
  "target": "00c0dd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd1c`](#insn-00c0dd1c)

~~~json
{
  "source": "00c0dd1c",
  "target": "00c0dd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd24`](#insn-00c0dd24)

~~~json
{
  "source": "00c0dd24",
  "target": "00c0dd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd2c`](#insn-00c0dd2c)

~~~json
{
  "source": "00c0dd2c",
  "target": "00c0dd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd34`](#insn-00c0dd34)

~~~json
{
  "source": "00c0dd34",
  "target": "00c0dd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd3c`](#insn-00c0dd3c)

~~~json
{
  "source": "00c0dd3c",
  "target": "00c0dd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd54`](#insn-00c0dd54)

~~~json
{
  "source": "00c0dd54",
  "target": "00c63170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0dd58`](#insn-00c0dd58)

~~~json
{
  "source": "00c0dd58",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd5c`](#insn-00c0dd5c)

~~~json
{
  "source": "00c0dd5c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd70`](#insn-00c0dd70)

~~~json
{
  "source": "00c0dd70",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0dd74`](#insn-00c0dd74)

~~~json
{
  "source": "00c0dd74",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd78`](#insn-00c0dd78)

~~~json
{
  "source": "00c0dd78",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd80`](#insn-00c0dd80)

~~~json
{
  "source": "00c0dd80",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd90`](#insn-00c0dd90)

~~~json
{
  "source": "00c0dd90",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dd9c`](#insn-00c0dd9c)

~~~json
{
  "source": "00c0dd9c",
  "target": "Stack[-0x16c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dda0`](#insn-00c0dda0)

~~~json
{
  "source": "00c0dda0",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dda4`](#insn-00c0dda4)

~~~json
{
  "source": "00c0dda4",
  "target": "00c0ddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ddb0`](#insn-00c0ddb0)

~~~json
{
  "source": "00c0ddb0",
  "target": "00c0ddcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ddbc`](#insn-00c0ddbc)

~~~json
{
  "source": "00c0ddbc",
  "target": "00c0dde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ddc4`](#insn-00c0ddc4)

~~~json
{
  "source": "00c0ddc4",
  "target": "00c0ddd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ddc8`](#insn-00c0ddc8)

~~~json
{
  "source": "00c0ddc8",
  "target": "00c0de08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ddd0`](#insn-00c0ddd0)

~~~json
{
  "source": "00c0ddd0",
  "target": "00c0de08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dddc`](#insn-00c0dddc)

~~~json
{
  "source": "00c0dddc",
  "target": "00c0de10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dde0`](#insn-00c0dde0)

~~~json
{
  "source": "00c0dde0",
  "target": "00c0de34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dde4`](#insn-00c0dde4)

~~~json
{
  "source": "00c0dde4",
  "target": "00c0df78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de04`](#insn-00c0de04)

~~~json
{
  "source": "00c0de04",
  "target": "00c0ddd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de08`](#insn-00c0de08)

~~~json
{
  "source": "00c0de08",
  "target": "00c0de34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de0c`](#insn-00c0de0c)

~~~json
{
  "source": "00c0de0c",
  "target": "00c0df78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de30`](#insn-00c0de30)

~~~json
{
  "source": "00c0de30",
  "target": "00c0df78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de34`](#insn-00c0de34)

~~~json
{
  "source": "00c0de34",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de38`](#insn-00c0de38)

~~~json
{
  "source": "00c0de38",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de3c`](#insn-00c0de3c)

~~~json
{
  "source": "00c0de3c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de54`](#insn-00c0de54)

~~~json
{
  "source": "00c0de54",
  "target": "00c0df0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de5c`](#insn-00c0de5c)

~~~json
{
  "source": "00c0de5c",
  "target": "00c0de74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de6c`](#insn-00c0de6c)

~~~json
{
  "source": "00c0de6c",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0de70`](#insn-00c0de70)

~~~json
{
  "source": "00c0de70",
  "target": "00c0de98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de78`](#insn-00c0de78)

~~~json
{
  "source": "00c0de78",
  "target": "00c0de8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de80`](#insn-00c0de80)

~~~json
{
  "source": "00c0de80",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de88`](#insn-00c0de88)

~~~json
{
  "source": "00c0de88",
  "target": "00c0de94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de8c`](#insn-00c0de8c)

~~~json
{
  "source": "00c0de8c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de90`](#insn-00c0de90)

~~~json
{
  "source": "00c0de90",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de98`](#insn-00c0de98)

~~~json
{
  "source": "00c0de98",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0de9c`](#insn-00c0de9c)

~~~json
{
  "source": "00c0de9c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dec0`](#insn-00c0dec0)

~~~json
{
  "source": "00c0dec0",
  "target": "00c0ded4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0decc`](#insn-00c0decc)

~~~json
{
  "source": "00c0decc",
  "target": "00c60ac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0ded0`](#insn-00c0ded0)

~~~json
{
  "source": "00c0ded0",
  "target": "00c0def4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0ded4`](#insn-00c0ded4)

~~~json
{
  "source": "00c0ded4",
  "target": "00c0dee8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dedc`](#insn-00c0dedc)

~~~json
{
  "source": "00c0dedc",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dee4`](#insn-00c0dee4)

~~~json
{
  "source": "00c0dee4",
  "target": "00c0def0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dee8`](#insn-00c0dee8)

~~~json
{
  "source": "00c0dee8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0deec`](#insn-00c0deec)

~~~json
{
  "source": "00c0deec",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0def4`](#insn-00c0def4)

~~~json
{
  "source": "00c0def4",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0def8`](#insn-00c0def8)

~~~json
{
  "source": "00c0def8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df08`](#insn-00c0df08)

~~~json
{
  "source": "00c0df08",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df14`](#insn-00c0df14)

~~~json
{
  "source": "00c0df14",
  "target": "00c0df20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df1c`](#insn-00c0df1c)

~~~json
{
  "source": "00c0df1c",
  "target": "00c0df30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df30`](#insn-00c0df30)

~~~json
{
  "source": "00c0df30",
  "target": "Stack[-0x6c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df4c`](#insn-00c0df4c)

~~~json
{
  "source": "00c0df4c",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df50`](#insn-00c0df50)

~~~json
{
  "source": "00c0df50",
  "target": "00c63180",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0df54`](#insn-00c0df54)

~~~json
{
  "source": "00c0df54",
  "target": "00c0df78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df60`](#insn-00c0df60)

~~~json
{
  "source": "00c0df60",
  "target": "00c0dda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df74`](#insn-00c0df74)

~~~json
{
  "source": "00c0df74",
  "target": "00c0ddb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df78`](#insn-00c0df78)

~~~json
{
  "source": "00c0df78",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df7c`](#insn-00c0df7c)

~~~json
{
  "source": "00c0df7c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df80`](#insn-00c0df80)

~~~json
{
  "source": "00c0df80",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df90`](#insn-00c0df90)

~~~json
{
  "source": "00c0df90",
  "target": "00c0dfb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0df94`](#insn-00c0df94)

~~~json
{
  "source": "00c0df94",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfa4`](#insn-00c0dfa4)

~~~json
{
  "source": "00c0dfa4",
  "target": "00c0dfb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfa8`](#insn-00c0dfa8)

~~~json
{
  "source": "00c0dfa8",
  "target": "Stack[-0x16c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfb0`](#insn-00c0dfb0)

~~~json
{
  "source": "00c0dfb0",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfb4`](#insn-00c0dfb4)

~~~json
{
  "source": "00c0dfb4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfc4`](#insn-00c0dfc4)

~~~json
{
  "source": "00c0dfc4",
  "target": "00c3b2b8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0dfc8`](#insn-00c0dfc8)

~~~json
{
  "source": "00c0dfc8",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfcc`](#insn-00c0dfcc)

~~~json
{
  "source": "00c0dfcc",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dfe0`](#insn-00c0dfe0)

~~~json
{
  "source": "00c0dfe0",
  "target": "00c63190",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0dfe4`](#insn-00c0dfe4)

~~~json
{
  "source": "00c0dfe4",
  "target": "00c0e000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dff0`](#insn-00c0dff0)

~~~json
{
  "source": "00c0dff0",
  "target": "00c0e06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dff8`](#insn-00c0dff8)

~~~json
{
  "source": "00c0dff8",
  "target": "00c0e008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0dffc`](#insn-00c0dffc)

~~~json
{
  "source": "00c0dffc",
  "target": "00c0e08c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e004`](#insn-00c0e004)

~~~json
{
  "source": "00c0e004",
  "target": "00c0e08c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e010`](#insn-00c0e010)

~~~json
{
  "source": "00c0e010",
  "target": "00c0e094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e014`](#insn-00c0e014)

~~~json
{
  "source": "00c0e014",
  "target": "00c0e024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e024`](#insn-00c0e024)

~~~json
{
  "source": "00c0e024",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e028`](#insn-00c0e028)

~~~json
{
  "source": "00c0e028",
  "target": "00c0e034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e02c`](#insn-00c0e02c)

~~~json
{
  "source": "00c0e02c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e030`](#insn-00c0e030)

~~~json
{
  "source": "00c0e030",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0e034`](#insn-00c0e034)

~~~json
{
  "source": "00c0e034",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e038`](#insn-00c0e038)

~~~json
{
  "source": "00c0e038",
  "target": "00c0e044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e03c`](#insn-00c0e03c)

~~~json
{
  "source": "00c0e03c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e040`](#insn-00c0e040)

~~~json
{
  "source": "00c0e040",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0e048`](#insn-00c0e048)

~~~json
{
  "source": "00c0e048",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e04c`](#insn-00c0e04c)

~~~json
{
  "source": "00c0e04c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e050`](#insn-00c0e050)

~~~json
{
  "source": "00c0e050",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e054`](#insn-00c0e054)

~~~json
{
  "source": "00c0e054",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e058`](#insn-00c0e058)

~~~json
{
  "source": "00c0e058",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e05c`](#insn-00c0e05c)

~~~json
{
  "source": "00c0e05c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e088`](#insn-00c0e088)

~~~json
{
  "source": "00c0e088",
  "target": "00c0e008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e08c`](#insn-00c0e08c)

~~~json
{
  "source": "00c0e08c",
  "target": "00c0e018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e090`](#insn-00c0e090)

~~~json
{
  "source": "00c0e090",
  "target": "00c0e024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e0b0`](#insn-00c0e0b0)

~~~json
{
  "source": "00c0e0b0",
  "target": "00c0e018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0e0b4`](#insn-00c0e0b4)

~~~json
{
  "source": "00c0e0b4",
  "target": "00c0e024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

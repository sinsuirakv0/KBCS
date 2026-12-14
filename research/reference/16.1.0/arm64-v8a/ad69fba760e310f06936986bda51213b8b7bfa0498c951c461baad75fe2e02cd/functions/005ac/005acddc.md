# 005acddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005aabac`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0022.md#compare-b0159c2b6d71529d45c5f8cfbe0501e5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005acddc",
  "name": "FUN_005acddc",
  "size": 1508,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c9b861a1ecf0944c9c7c76ee7c168a0c9521a0ecb85cf4ee79f4056084164299",
  "source_text_sha256": "c9b861a1ecf0944c9c7c76ee7c168a0c9521a0ecb85cf4ee79f4056084164299",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005acddc",
        "005ad3bb"
      ],
      [
        "005ad490",
        "005ad493"
      ]
    ],
    "bytes_sha256": "3d9b5d35dd59f47051daa2a109bed948c61dd5c49432f829285cfa7468e4c5e5",
    "instruction_count": 377,
    "instruction_bytes": 1508,
    "body_bytes": 1508,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0044362c](../00443/0044362c.md)
- [005acc68](../005ac/005acc68.md)
- [009b7c48](../009b7/009b7c48.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)

## 関連文字列（未確認候補）

~~~text
"accountCode"
"completed"
"rankingTitleKey"
"statusCode"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 8298 bytes

~~~c

void FUN_005acddc(long *param_1,undefined8 param_2,long *param_3)

{
  long lVar1;
  byte bVar2;
  byte bVar3;
  undefined4 uVar4;
  undefined4 uVar5;
  undefined4 uVar6;
  long lVar7;
  long lVar8;
  undefined8 *puVar9;
  long lVar10;
  byte local_108;
  undefined7 local_107;
  undefined4 uStack_100;
  uint uStack_fc;
  undefined1 local_f8;
  undefined7 uStack_f7;
  byte local_f0;
  char cStack_ef;
  undefined2 uStack_ee;
  char cStack_ec;
  char cStack_eb;
  char cStack_ea;
  char cStack_e9;
  char cStack_e8;
  undefined2 uStack_e7;
  undefined5 uStack_e5;
  void *local_e0;
  void *local_d8;
  void *local_d0;
  undefined8 local_c8;
  ulong local_c0;
  undefined8 uStack_b8;
  void *local_b0;
  undefined8 local_a0;
  ulong uStack_98;
  void *local_90;
  byte local_88;
  char cStack_87;
  undefined7 uStack_86;
  undefined2 local_7f;
  undefined1 local_7d;
  void *local_78;
  undefined4 local_6e;
  undefined2 local_6a;
  long local_68;
  
  lVar1 = tpidr_el0;
  local_68 = *(long *)(lVar1 + 0x28);
  local_88 = 0x14;
  lVar10 = *param_3;
  local_7f = 0x6564;
  local_7d = 0;
  cStack_87 = (char)s_statusCode_002b7f75._0_8_;
  uStack_86 = SUB87(s_statusCode_002b7f75._0_8_,1);
  lVar7 = FUN_0044362c(lVar10 + 0x10,&local_88);
  if (lVar10 + 0x18 == lVar7) {
    uVar4 = 0;
  }
  else {
    uVar4 = (**(code **)(**(long **)(lVar7 + 0x38) + 0x18))();
  }
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
  lVar10 = *param_3;
  local_a0 = CONCAT17(local_a0._7_1_,0x65636e6f6e0a);
  lVar7 = FUN_0044362c(lVar10 + 0x10,&local_a0);
  if (lVar10 + 0x18 == lVar7) {
    local_88 = 0;
    cStack_87 = '\0';
  }
  else {
    (**(code **)(**(long **)(lVar7 + 0x38) + 0x30))(&local_88);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  lVar10 = *param_3;
  local_a0 = 0x64616f6c7961700e;
  uStack_98 = uStack_98 & 0xffffffffffffff00;
  lVar7 = FUN_0044362c(lVar10 + 0x10,&local_a0);
  if (lVar10 + 0x18 == lVar7) {
    lVar7 = 0;
  }
  else {
    lVar7 = *(long *)(lVar7 + 0x38);
    if (*(int *)(lVar7 + 8) != 7) {
      lVar7 = 0;
    }
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  local_a0 = 0;
  uStack_98 = 0;
  local_90 = (void *)0x0;
  local_c0 = 0;
  uStack_b8 = 0;
  local_b0 = (void *)0x0;
  local_d8 = (void *)0x0;
  local_d0 = (void *)0x0;
  local_c8 = 0;
  if (lVar7 == 0) {
    uVar5 = 0;
    uVar6 = 0;
    bVar2 = 0;
    bVar3 = 0;
  }
  else {
    local_108 = 0x16;
    local_107 = (undefined7)s_accountCode_002a0ba0._0_8_;
    uStack_100 = CONCAT31(0x65646f,SUB81(s_accountCode_002a0ba0._0_8_,7));
    uStack_fc = uStack_fc & 0xffffff00;
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_108);
    lVar10 = lVar7 + 0x18;
    if (lVar10 == lVar8) {
      local_f0 = 0;
      cStack_ef = 0;
      uStack_ee = (undefined2)local_6e;
      cStack_ec = (char)((uint)local_6e >> 0x10);
      cStack_eb = (char)((uint)local_6e >> 0x18);
      cStack_ea = (char)local_6a;
      cStack_e9 = (char)((ushort)local_6a >> 8);
    }
    else {
      (**(code **)(**(long **)(lVar8 + 0x38) + 0x30))(&local_f0);
    }
    if ((local_a0 & 1) != 0) {
      _ZdlPv(local_90);
    }
    uStack_98 = CONCAT53(uStack_e5,CONCAT21(uStack_e7,cStack_e8));
    local_a0 = CONCAT17(cStack_e9,
                        CONCAT16(cStack_ea,
                                 CONCAT15(cStack_eb,
                                          CONCAT14(cStack_ec,
                                                   CONCAT22(uStack_ee,CONCAT11(cStack_ef,local_f0)))
                                         )));
    local_f0 = 0;
    cStack_ef = 0;
    local_90 = local_e0;
    if ((local_108 & 1) != 0) {
      _ZdlPv((void *)CONCAT71(uStack_f7,local_f8));
    }
    cStack_e8 = 0;
    local_f0 = 0xe;
    cStack_ef = 0x72;
    uStack_ee = 0x6e61;
    cStack_ec = 0x6b;
    cStack_eb = 0x69;
    cStack_ea = 0x6e;
    cStack_e9 = 0x67;
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      uVar5 = 0;
    }
    else {
      uVar5 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x18))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 10;
    cStack_ef = 0x73;
    uStack_ee = 0x6f63;
    cStack_ec = 0x72;
    cStack_eb = 0x65;
    cStack_ea = 0;
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      uVar6 = 0;
    }
    else {
      uVar6 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x18))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_108 = 0x1e;
    local_f8 = 0;
    local_107._0_1_ = s_rankingTitleKey_002b9dcc[0];
    local_107._1_1_ = s_rankingTitleKey_002b9dcc[1];
    local_107._2_1_ = s_rankingTitleKey_002b9dcc[2];
    local_107._3_1_ = s_rankingTitleKey_002b9dcc[3];
    local_107._4_1_ = s_rankingTitleKey_002b9dcc[4];
    local_107._5_1_ = s_rankingTitleKey_002b9dcc[5];
    local_107._6_1_ = s_rankingTitleKey_002b9dcc[6];
    uStack_100 = (undefined4)
                 CONCAT71(s_rankingTitleKey_002b9dcc._8_7_,s_rankingTitleKey_002b9dcc[7]);
    uStack_fc = SUB74(s_rankingTitleKey_002b9dcc._8_7_,3);
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_108);
    if (lVar10 == lVar8) {
      local_f0 = 0;
      cStack_ef = 0;
      uStack_ee = (undefined2)local_6e;
      cStack_ec = (char)((uint)local_6e >> 0x10);
      cStack_eb = (char)((uint)local_6e >> 0x18);
      cStack_ea = (char)local_6a;
      cStack_e9 = (char)((ushort)local_6a >> 8);
    }
    else {
      (**(code **)(**(long **)(lVar8 + 0x38) + 0x30))(&local_f0);
    }
    if ((local_c0 & 1) != 0) {
      _ZdlPv(local_b0);
    }
    uStack_b8 = CONCAT53(uStack_e5,CONCAT21(uStack_e7,cStack_e8));
    local_c0 = CONCAT17(cStack_e9,
                        CONCAT16(cStack_ea,
                                 CONCAT15(cStack_eb,
                                          CONCAT14(cStack_ec,
                                                   CONCAT22(uStack_ee,CONCAT11(cStack_ef,local_f0)))
                                         )));
    local_f0 = 0;
    cStack_ef = 0;
    local_b0 = local_e0;
    if ((local_108 & 1) != 0) {
      _ZdlPv((void *)CONCAT71(uStack_f7,local_f8));
    }
    cStack_e8 = 0;
    local_f0 = 0xe;
    cStack_ef = 0x72;
    uStack_ee = 0x7765;
    cStack_ec = 0x61;
    cStack_eb = 0x72;
    cStack_ea = 100;
    cStack_e9 = 0x73;
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      lVar8 = 0;
    }
    else {
      lVar8 = *(long *)(lVar8 + 0x38);
      if (*(int *)(lVar8 + 8) != 6) {
        lVar8 = 0;
      }
    }
    FUN_009b7c48(lVar8,&local_d8);
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 0x12;
    uStack_e7 = 100;
    cStack_ef = (char)s_completed_0029fe5c._0_8_;
    uStack_ee = SUB82(s_completed_0029fe5c._0_8_,1);
    cStack_ec = SUB81(s_completed_0029fe5c._0_8_,3);
    cStack_eb = SUB81(s_completed_0029fe5c._0_8_,4);
    cStack_ea = SUB81(s_completed_0029fe5c._0_8_,5);
    cStack_e9 = SUB81(s_completed_0029fe5c._0_8_,6);
    cStack_e8 = SUB81(s_completed_0029fe5c._0_8_,7);
    lVar8 = FUN_0044362c(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar8) {
      bVar2 = 0;
    }
    else {
      bVar2 = (**(code **)(**(long **)(lVar8 + 0x38) + 0x10))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
    local_f0 = 10;
    cStack_ef = 99;
    uStack_ee = 0x6f6c;
    cStack_ec = 0x73;
    cStack_eb = 0x65;
    cStack_ea = 0;
    lVar7 = FUN_0044362c(lVar7 + 0x10,&local_f0);
    if (lVar10 == lVar7) {
      bVar3 = 0;
    }
    else {
      bVar3 = (**(code **)(**(long **)(lVar7 + 0x38) + 0x10))();
    }
    if ((local_f0 & 1) != 0) {
      _ZdlPv(local_e0);
    }
  }
  puVar9 = (undefined8 *)_Znwm(0x98);
  puVar9[1] = 0;
  puVar9[2] = 0;
  *puVar9 = &PTR_FUN_00c73f50;
  FUN_005acc68(puVar9 + 3,uVar4,&local_88,&local_a0,uVar5,uVar6,&local_c0,&local_d8,bVar2 & 1,
               bVar3 & 1);
  *param_1 = (long)(puVar9 + 3);
  param_1[1] = (long)puVar9;
  if (local_d8 != (void *)0x0) {
    local_d0 = local_d8;
    _ZdlPv(local_d8);
  }
  if ((local_c0 & 1) != 0) {
    _ZdlPv(local_b0);
  }
  if ((local_a0 & 1) != 0) {
    _ZdlPv(local_90);
  }
  if ((local_88 & 1) != 0) {
    _ZdlPv(local_78);
  }
  if (*(long *)(lVar1 + 0x28) == local_68) {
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
<a id="insn-005acddc"></a> `005acddc` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-005acde0"></a> `005acde0` | `fd 7b 0c a9` | stp x29,x30,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005acde4"></a> `005acde4` | `fc 6f 0d a9` | stp x28,x27,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005acde8"></a> `005acde8` | `fa 67 0e a9` | stp x26,x25,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005acdec"></a> `005acdec` | `f8 5f 0f a9` | stp x24,x23,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-005acdf0"></a> `005acdf0` | `f6 57 10 a9` | stp x22,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-005acdf4"></a> `005acdf4` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-005acdf8"></a> `005acdf8` | `fd 03 03 91` | add x29,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-005acdfc"></a> `005acdfc` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005ace00"></a> `005ace00` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-005ace04"></a> `005ace04` | `89 02 80 52` | mov w9,#0x14 | `FALL_THROUGH`
<a id="insn-005ace08"></a> `005ace08` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-005ace0c"></a> `005ace0c` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-005ace10"></a> `005ace10` | `b7 a3 00 d1` | sub x23,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005ace14"></a> `005ace14` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ace18"></a> `005ace18` | `88 ac 8c 52` | mov w8,#0x6564 | `FALL_THROUGH`
<a id="insn-005ace1c"></a> `005ace1c` | `a9 83 1d 38` | sturb w9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ace20"></a> `005ace20` | `49 e8 ff f0` | adrp x9,0x2b7000 | `FALL_THROUGH`
<a id="insn-005ace24"></a> `005ace24` | `29 d5 3d 91` | add x9,x9,#0xf75 | `FALL_THROUGH`
<a id="insn-005ace28"></a> `005ace28` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005ace2c"></a> `005ace2c` | `34 00 40 f9` | ldr x20,[x1] | `FALL_THROUGH`
<a id="insn-005ace30"></a> `005ace30` | `e8 92 00 78` | sturh w8,[x23, #0x9] | `FALL_THROUGH`
<a id="insn-005ace34"></a> `005ace34` | `bf 33 1e 38` | sturb wzr,[x29, #-0x1d] | `FALL_THROUGH`
<a id="insn-005ace38"></a> `005ace38` | `e9 12 00 f8` | stur x9,[x23, #0x1] | `FALL_THROUGH`
<a id="insn-005ace3c"></a> `005ace3c` | `80 42 00 91` | add x0,x20,#0x10 | `FALL_THROUGH`
<a id="insn-005ace40"></a> `005ace40` | `a1 a3 00 d1` | sub x1,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005ace44"></a> `005ace44` | `fa 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ace48"></a> `005ace48` | `88 62 00 91` | add x8,x20,#0x18 | `FALL_THROUGH`
<a id="insn-005ace4c"></a> `005ace4c` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005ace50"></a> `005ace50` | `20 18 00 54` | b.eq 0x005ad154 | `CONDITIONAL_JUMP`
<a id="insn-005ace54"></a> `005ace54` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ace58"></a> `005ace58` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ace5c"></a> `005ace5c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005ace60"></a> `005ace60` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ace64"></a> `005ace64` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005ace68"></a> `005ace68` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ace6c"></a> `005ace6c` | `68 00 00 36` | tbz w8,#0x0,0x005ace78 | `CONDITIONAL_JUMP`
<a id="insn-005ace70"></a> `005ace70` | `a0 83 5e f8` | ldur x0,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005ace74"></a> `005ace74` | `23 bf 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ace78"></a> `005ace78` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005ace7c"></a> `005ace7c` | `c9 ed 8d 52` | mov w9,#0x6f6e | `FALL_THROUGH`
<a id="insn-005ace80"></a> `005ace80` | `b6 02 40 f9` | ldr x22,[x21] | `FALL_THROUGH`
<a id="insn-005ace84"></a> `005ace84` | `c9 6d ac 72` | movk w9,#0x636e, LSL #16 | `FALL_THROUGH`
<a id="insn-005ace88"></a> `005ace88` | `a8 03 1c 38` | sturb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ace8c"></a> `005ace8c` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005ace90"></a> `005ace90` | `a9 13 1c b8` | stur w9,[x29, #-0x3f] | `FALL_THROUGH`
<a id="insn-005ace94"></a> `005ace94` | `a8 53 1c 78` | sturh w8,[x29, #-0x3b] | `FALL_THROUGH`
<a id="insn-005ace98"></a> `005ace98` | `c0 42 00 91` | add x0,x22,#0x10 | `FALL_THROUGH`
<a id="insn-005ace9c"></a> `005ace9c` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005acea0"></a> `005acea0` | `e3 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005acea4"></a> `005acea4` | `c8 62 00 91` | add x8,x22,#0x18 | `FALL_THROUGH`
<a id="insn-005acea8"></a> `005acea8` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005aceac"></a> `005aceac` | `c0 15 00 54` | b.eq 0x005ad164 | `CONDITIONAL_JUMP`
<a id="insn-005aceb0"></a> `005aceb0` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aceb4"></a> `005aceb4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005aceb8"></a> `005aceb8` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005acebc"></a> `005acebc` | `a8 a3 00 d1` | sub x8,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005acec0"></a> `005acec0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005acec4"></a> `005acec4` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acec8"></a> `005acec8` | `68 00 00 36` | tbz w8,#0x0,0x005aced4 | `CONDITIONAL_JUMP`
<a id="insn-005acecc"></a> `005acecc` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005aced0"></a> `005aced0` | `0c bf 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005aced4"></a> `005aced4` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005aced8"></a> `005aced8` | `09 2e 8c 52` | mov w9,#0x6170 | `FALL_THROUGH`
<a id="insn-005acedc"></a> `005acedc` | `b5 02 40 f9` | ldr x21,[x21] | `FALL_THROUGH`
<a id="insn-005acee0"></a> `005acee0` | `a8 03 1c 38` | sturb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acee4"></a> `005acee4` | `88 ed 8d 52` | mov w8,#0x6f6c | `FALL_THROUGH`
<a id="insn-005acee8"></a> `005acee8` | `29 8f ad 72` | movk w9,#0x6c79, LSL #16 | `FALL_THROUGH`
<a id="insn-005aceec"></a> `005aceec` | `28 8c ac 72` | movk w8,#0x6461, LSL #16 | `FALL_THROUGH`
<a id="insn-005acef0"></a> `005acef0` | `a9 13 1c b8` | stur w9,[x29, #-0x3f] | `FALL_THROUGH`
<a id="insn-005acef4"></a> `005acef4` | `a8 43 1c b8` | stur w8,[x29, #-0x3c] | `FALL_THROUGH`
<a id="insn-005acef8"></a> `005acef8` | `bf 83 1c 38` | sturb wzr,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-005acefc"></a> `005acefc` | `a0 42 00 91` | add x0,x21,#0x10 | `FALL_THROUGH`
<a id="insn-005acf00"></a> `005acf00` | `a1 03 01 d1` | sub x1,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005acf04"></a> `005acf04` | `ca 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005acf08"></a> `005acf08` | `a8 62 00 91` | add x8,x21,#0x18 | `FALL_THROUGH`
<a id="insn-005acf0c"></a> `005acf0c` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-005acf10"></a> `005acf10` | `20 13 00 54` | b.eq 0x005ad174 | `CONDITIONAL_JUMP`
<a id="insn-005acf14"></a> `005acf14` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005acf18"></a> `005acf18` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-005acf1c"></a> `005acf1c` | `3f 1d 00 71` | cmp w9,#0x7 | `FALL_THROUGH`
<a id="insn-005acf20"></a> `005acf20` | `18 01 9f 9a` | csel x24,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-005acf24"></a> `005acf24` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acf28"></a> `005acf28` | `68 00 00 36` | tbz w8,#0x0,0x005acf34 | `CONDITIONAL_JUMP`
<a id="insn-005acf2c"></a> `005acf2c` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005acf30"></a> `005acf30` | `f4 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005acf34"></a> `005acf34` | `bf 7f 3c a9` | stp xzr,xzr,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acf38"></a> `005acf38` | `bf 03 1d f8` | stur xzr,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005acf3c"></a> `005acf3c` | `ff 7f 06 a9` | stp xzr,xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005acf40"></a> `005acf40` | `ff 3b 00 f9` | str xzr,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005acf44"></a> `005acf44` | `ff ff 04 a9` | stp xzr,xzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005acf48"></a> `005acf48` | `ff 2f 00 f9` | str xzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-005acf4c"></a> `005acf4c` | `d8 11 00 b4` | cbz x24,0x005ad184 | `CONDITIONAL_JUMP`
<a id="insn-005acf50"></a> `005acf50` | `a9 e7 ff 90` | adrp x9,0x2a0000 | `FALL_THROUGH`
<a id="insn-005acf54"></a> `005acf54` | `29 81 2e 91` | add x9,x9,#0xba0 | `FALL_THROUGH`
<a id="insn-005acf58"></a> `005acf58` | `6a e8 8d 52` | mov w10,#0x6f43 | `FALL_THROUGH`
<a id="insn-005acf5c"></a> `005acf5c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005acf60"></a> `005acf60` | `c8 02 80 52` | mov w8,#0x16 | `FALL_THROUGH`
<a id="insn-005acf64"></a> `005acf64` | `8a ac ac 72` | movk w10,#0x6564, LSL #16 | `FALL_THROUGH`
<a id="insn-005acf68"></a> `005acf68` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005acf6c"></a> `005acf6c` | `ea 23 00 b9` | str w10,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005acf70"></a> `005acf70` | `e9 93 01 f8` | stur x9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-005acf74"></a> `005acf74` | `ff 93 00 39` | strb wzr,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-005acf78"></a> `005acf78` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005acf7c"></a> `005acf7c` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005acf80"></a> `005acf80` | `ab 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005acf84"></a> `005acf84` | `19 63 00 91` | add x25,x24,#0x18 | `FALL_THROUGH`
<a id="insn-005acf88"></a> `005acf88` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005acf8c"></a> `005acf8c` | `60 10 00 54` | b.eq 0x005ad198 | `CONDITIONAL_JUMP`
<a id="insn-005acf90"></a> `005acf90` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005acf94"></a> `005acf94` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005acf98"></a> `005acf98` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005acf9c"></a> `005acf9c` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005acfa0"></a> `005acfa0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005acfa4"></a> `005acfa4` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acfa8"></a> `005acfa8` | `68 00 00 36` | tbz w8,#0x0,0x005acfb4 | `CONDITIONAL_JUMP`
<a id="insn-005acfac"></a> `005acfac` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005acfb0"></a> `005acfb0` | `d4 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005acfb4"></a> `005acfb4` | `e0 0f c0 3d` | ldr q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005acfb8"></a> `005acfb8` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005acfbc"></a> `005acfbc` | `e9 63 40 39` | ldrb w9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005acfc0"></a> `005acfc0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005acfc4"></a> `005acfc4` | `a0 03 9c 3c` | stur q0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005acfc8"></a> `005acfc8` | `a8 03 1d f8` | stur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005acfcc"></a> `005acfcc` | `69 00 00 36` | tbz w9,#0x0,0x005acfd8 | `CONDITIONAL_JUMP`
<a id="insn-005acfd0"></a> `005acfd0` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005acfd4"></a> `005acfd4` | `cb be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005acfd8"></a> `005acfd8` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005acfdc"></a> `005acfdc` | `49 2e 8c 52` | mov w9,#0x6172 | `FALL_THROUGH`
<a id="insn-005acfe0"></a> `005acfe0` | `ff e3 00 39` | strb wzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005acfe4"></a> `005acfe4` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005acfe8"></a> `005acfe8` | `68 2d 8d 52` | mov w8,#0x696b | `FALL_THROUGH`
<a id="insn-005acfec"></a> `005acfec` | `c9 6d ad 72` | movk w9,#0x6b6e, LSL #16 | `FALL_THROUGH`
<a id="insn-005acff0"></a> `005acff0` | `c8 ed ac 72` | movk w8,#0x676e, LSL #16 | `FALL_THROUGH`
<a id="insn-005acff4"></a> `005acff4` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005acff8"></a> `005acff8` | `e8 37 00 b9` | str w8,[sp, #0x34] | `FALL_THROUGH`
<a id="insn-005acffc"></a> `005acffc` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad000"></a> `005ad000` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad004"></a> `005ad004` | `8a 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad008"></a> `005ad008` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad00c"></a> `005ad00c` | `60 0d 00 54` | b.eq 0x005ad1b8 | `CONDITIONAL_JUMP`
<a id="insn-005ad010"></a> `005ad010` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad014"></a> `005ad014` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad018"></a> `005ad018` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005ad01c"></a> `005ad01c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ad020"></a> `005ad020` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-005ad024"></a> `005ad024` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad028"></a> `005ad028` | `68 00 00 36` | tbz w8,#0x0,0x005ad034 | `CONDITIONAL_JUMP`
<a id="insn-005ad02c"></a> `005ad02c` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad030"></a> `005ad030` | `b4 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad034"></a> `005ad034` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005ad038"></a> `005ad038` | `69 6e 8c 52` | mov w9,#0x6373 | `FALL_THROUGH`
<a id="insn-005ad03c"></a> `005ad03c` | `e9 4d ae 72` | movk w9,#0x726f, LSL #16 | `FALL_THROUGH`
<a id="insn-005ad040"></a> `005ad040` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad044"></a> `005ad044` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005ad048"></a> `005ad048` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ad04c"></a> `005ad04c` | `e8 53 03 78` | sturh w8,[sp, #0x35] | `FALL_THROUGH`
<a id="insn-005ad050"></a> `005ad050` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad054"></a> `005ad054` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad058"></a> `005ad058` | `75 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad05c"></a> `005ad05c` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad060"></a> `005ad060` | `40 0b 00 54` | b.eq 0x005ad1c8 | `CONDITIONAL_JUMP`
<a id="insn-005ad064"></a> `005ad064` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad068"></a> `005ad068` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad06c"></a> `005ad06c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-005ad070"></a> `005ad070` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ad074"></a> `005ad074` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-005ad078"></a> `005ad078` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad07c"></a> `005ad07c` | `68 00 00 36` | tbz w8,#0x0,0x005ad088 | `CONDITIONAL_JUMP`
<a id="insn-005ad080"></a> `005ad080` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad084"></a> `005ad084` | `9f be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad088"></a> `005ad088` | `69 e8 ff 90` | adrp x9,0x2b9000 | `FALL_THROUGH`
<a id="insn-005ad08c"></a> `005ad08c` | `29 31 37 91` | add x9,x9,#0xdcc | `FALL_THROUGH`
<a id="insn-005ad090"></a> `005ad090` | `c8 03 80 52` | mov w8,#0x1e | `FALL_THROUGH`
<a id="insn-005ad094"></a> `005ad094` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-005ad098"></a> `005ad098` | `29 71 40 f8` | ldur x9,[x9, #0x7] | `FALL_THROUGH`
<a id="insn-005ad09c"></a> `005ad09c` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005ad0a0"></a> `005ad0a0` | `ff a3 00 39` | strb wzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005ad0a4"></a> `005ad0a4` | `ea 93 01 f8` | stur x10,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-005ad0a8"></a> `005ad0a8` | `e9 13 00 f9` | str x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005ad0ac"></a> `005ad0ac` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad0b0"></a> `005ad0b0` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-005ad0b4"></a> `005ad0b4` | `5e 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad0b8"></a> `005ad0b8` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad0bc"></a> `005ad0bc` | `e0 08 00 54` | b.eq 0x005ad1d8 | `CONDITIONAL_JUMP`
<a id="insn-005ad0c0"></a> `005ad0c0` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad0c4"></a> `005ad0c4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad0c8"></a> `005ad0c8` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-005ad0cc"></a> `005ad0cc` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad0d0"></a> `005ad0d0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-005ad0d4"></a> `005ad0d4` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ad0d8"></a> `005ad0d8` | `68 00 00 36` | tbz w8,#0x0,0x005ad0e4 | `CONDITIONAL_JUMP`
<a id="insn-005ad0dc"></a> `005ad0dc` | `e0 3b 40 f9` | ldr x0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005ad0e0"></a> `005ad0e0` | `88 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad0e4"></a> `005ad0e4` | `e0 0f c0 3d` | ldr q0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad0e8"></a> `005ad0e8` | `e8 23 40 f9` | ldr x8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad0ec"></a> `005ad0ec` | `e9 63 40 39` | ldrb w9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005ad0f0"></a> `005ad0f0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad0f4"></a> `005ad0f4` | `e0 1b 80 3d` | str q0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ad0f8"></a> `005ad0f8` | `e8 3b 00 f9` | str x8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005ad0fc"></a> `005ad0fc` | `69 00 00 36` | tbz w9,#0x0,0x005ad108 | `CONDITIONAL_JUMP`
<a id="insn-005ad100"></a> `005ad100` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005ad104"></a> `005ad104` | `7f be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad108"></a> `005ad108` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-005ad10c"></a> `005ad10c` | `49 ae 8c 52` | mov w9,#0x6572 | `FALL_THROUGH`
<a id="insn-005ad110"></a> `005ad110` | `ff e3 00 39` | strb wzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005ad114"></a> `005ad114` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad118"></a> `005ad118` | `28 4c 8e 52` | mov w8,#0x7261 | `FALL_THROUGH`
<a id="insn-005ad11c"></a> `005ad11c` | `e9 2e ac 72` | movk w9,#0x6177, LSL #16 | `FALL_THROUGH`
<a id="insn-005ad120"></a> `005ad120` | `88 6c ae 72` | movk w8,#0x7364, LSL #16 | `FALL_THROUGH`
<a id="insn-005ad124"></a> `005ad124` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ad128"></a> `005ad128` | `e8 37 00 b9` | str w8,[sp, #0x34] | `FALL_THROUGH`
<a id="insn-005ad12c"></a> `005ad12c` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad130"></a> `005ad130` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad134"></a> `005ad134` | `3e 59 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad138"></a> `005ad138` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad13c"></a> `005ad13c` | `e0 05 00 54` | b.eq 0x005ad1f8 | `CONDITIONAL_JUMP`
<a id="insn-005ad140"></a> `005ad140` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad144"></a> `005ad144` | `09 09 40 b9` | ldr w9,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-005ad148"></a> `005ad148` | `3f 19 00 71` | cmp w9,#0x6 | `FALL_THROUGH`
<a id="insn-005ad14c"></a> `005ad14c` | `00 01 9f 9a` | csel x0,x8,xzr,eq | `FALL_THROUGH`
<a id="insn-005ad150"></a> `005ad150` | `2b 00 00 14` | b 0x005ad1fc | `UNCONDITIONAL_JUMP`
<a id="insn-005ad154"></a> `005ad154` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-005ad158"></a> `005ad158` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ad15c"></a> `005ad15c` | `a8 e8 07 37` | tbnz w8,#0x0,0x005ace70 | `CONDITIONAL_JUMP`
<a id="insn-005ad160"></a> `005ad160` | `46 ff ff 17` | b 0x005ace78 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad164"></a> `005ad164` | `bf 83 1d 78` | sturh wzr,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ad168"></a> `005ad168` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ad16c"></a> `005ad16c` | `08 eb 07 37` | tbnz w8,#0x0,0x005acecc | `CONDITIONAL_JUMP`
<a id="insn-005ad170"></a> `005ad170` | `59 ff ff 17` | b 0x005aced4 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad174"></a> `005ad174` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-005ad178"></a> `005ad178` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ad17c"></a> `005ad17c` | `88 ed 07 37` | tbnz w8,#0x0,0x005acf2c | `CONDITIONAL_JUMP`
<a id="insn-005ad180"></a> `005ad180` | `6d ff ff 17` | b 0x005acf34 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad184"></a> `005ad184` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-005ad188"></a> `005ad188` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-005ad18c"></a> `005ad18c` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-005ad190"></a> `005ad190` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-005ad194"></a> `005ad194` | `4b 00 00 14` | b 0x005ad2c0 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad198"></a> `005ad198` | `e8 a2 41 b8` | ldur w8,[x23, #0x1a] | `FALL_THROUGH`
<a id="insn-005ad19c"></a> `005ad19c` | `a9 63 5f 78` | ldurh w9,[x29, #-0xa] | `FALL_THROUGH`
<a id="insn-005ad1a0"></a> `005ad1a0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad1a4"></a> `005ad1a4` | `e8 23 03 b8` | stur w8,[sp, #0x32] | `FALL_THROUGH`
<a id="insn-005ad1a8"></a> `005ad1a8` | `e9 6f 00 79` | strh w9,[sp, #0x36] | `FALL_THROUGH`
<a id="insn-005ad1ac"></a> `005ad1ac` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ad1b0"></a> `005ad1b0` | `e8 ef 07 37` | tbnz w8,#0x0,0x005acfac | `CONDITIONAL_JUMP`
<a id="insn-005ad1b4"></a> `005ad1b4` | `80 ff ff 17` | b 0x005acfb4 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad1b8"></a> `005ad1b8` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-005ad1bc"></a> `005ad1bc` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad1c0"></a> `005ad1c0` | `68 f3 07 37` | tbnz w8,#0x0,0x005ad02c | `CONDITIONAL_JUMP`
<a id="insn-005ad1c4"></a> `005ad1c4` | `9c ff ff 17` | b 0x005ad034 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad1c8"></a> `005ad1c8` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-005ad1cc"></a> `005ad1cc` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad1d0"></a> `005ad1d0` | `88 f5 07 37` | tbnz w8,#0x0,0x005ad080 | `CONDITIONAL_JUMP`
<a id="insn-005ad1d4"></a> `005ad1d4` | `ad ff ff 17` | b 0x005ad088 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad1d8"></a> `005ad1d8` | `e8 a2 41 b8` | ldur w8,[x23, #0x1a] | `FALL_THROUGH`
<a id="insn-005ad1dc"></a> `005ad1dc` | `a9 63 5f 78` | ldurh w9,[x29, #-0xa] | `FALL_THROUGH`
<a id="insn-005ad1e0"></a> `005ad1e0` | `ff 63 00 79` | strh wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad1e4"></a> `005ad1e4` | `e8 23 03 b8` | stur w8,[sp, #0x32] | `FALL_THROUGH`
<a id="insn-005ad1e8"></a> `005ad1e8` | `e9 6f 00 79` | strh w9,[sp, #0x36] | `FALL_THROUGH`
<a id="insn-005ad1ec"></a> `005ad1ec` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ad1f0"></a> `005ad1f0` | `68 f7 07 37` | tbnz w8,#0x0,0x005ad0dc | `CONDITIONAL_JUMP`
<a id="insn-005ad1f4"></a> `005ad1f4` | `bc ff ff 17` | b 0x005ad0e4 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad1f8"></a> `005ad1f8` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-005ad1fc"></a> `005ad1fc` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-005ad200"></a> `005ad200` | `92 2a 10 94` | bl 0x009b7c48 | `UNCONDITIONAL_CALL`
<a id="insn-005ad204"></a> `005ad204` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad208"></a> `005ad208` | `68 00 00 36` | tbz w8,#0x0,0x005ad214 | `CONDITIONAL_JUMP`
<a id="insn-005ad20c"></a> `005ad20c` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad210"></a> `005ad210` | `3c be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad214"></a> `005ad214` | `89 e7 ff d0` | adrp x9,0x29f000 | `FALL_THROUGH`
<a id="insn-005ad218"></a> `005ad218` | `29 71 39 91` | add x9,x9,#0xe5c | `FALL_THROUGH`
<a id="insn-005ad21c"></a> `005ad21c` | `48 02 80 52` | mov w8,#0x12 | `FALL_THROUGH`
<a id="insn-005ad220"></a> `005ad220` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-005ad224"></a> `005ad224` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad228"></a> `005ad228` | `88 0c 80 52` | mov w8,#0x64 | `FALL_THROUGH`
<a id="insn-005ad22c"></a> `005ad22c` | `e8 93 03 78` | sturh w8,[sp, #0x39] | `FALL_THROUGH`
<a id="insn-005ad230"></a> `005ad230` | `e9 13 03 f8` | stur x9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ad234"></a> `005ad234` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad238"></a> `005ad238` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad23c"></a> `005ad23c` | `fc 58 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad240"></a> `005ad240` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad244"></a> `005ad244` | `c0 0a 00 54` | b.eq 0x005ad39c | `CONDITIONAL_JUMP`
<a id="insn-005ad248"></a> `005ad248` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad24c"></a> `005ad24c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad250"></a> `005ad250` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-005ad254"></a> `005ad254` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ad258"></a> `005ad258` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-005ad25c"></a> `005ad25c` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad260"></a> `005ad260` | `68 00 00 36` | tbz w8,#0x0,0x005ad26c | `CONDITIONAL_JUMP`
<a id="insn-005ad264"></a> `005ad264` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad268"></a> `005ad268` | `26 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad26c"></a> `005ad26c` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-005ad270"></a> `005ad270` | `69 8c 8d 52` | mov w9,#0x6c63 | `FALL_THROUGH`
<a id="insn-005ad274"></a> `005ad274` | `e9 6d ae 72` | movk w9,#0x736f, LSL #16 | `FALL_THROUGH`
<a id="insn-005ad278"></a> `005ad278` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad27c"></a> `005ad27c` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-005ad280"></a> `005ad280` | `e9 13 03 b8` | stur w9,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-005ad284"></a> `005ad284` | `e8 53 03 78` | sturh w8,[sp, #0x35] | `FALL_THROUGH`
<a id="insn-005ad288"></a> `005ad288` | `00 43 00 91` | add x0,x24,#0x10 | `FALL_THROUGH`
<a id="insn-005ad28c"></a> `005ad28c` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-005ad290"></a> `005ad290` | `e7 58 fa 97` | bl 0x0044362c | `UNCONDITIONAL_CALL`
<a id="insn-005ad294"></a> `005ad294` | `3f 03 00 eb` | cmp x25,x0 | `FALL_THROUGH`
<a id="insn-005ad298"></a> `005ad298` | `a0 08 00 54` | b.eq 0x005ad3ac | `CONDITIONAL_JUMP`
<a id="insn-005ad29c"></a> `005ad29c` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005ad2a0"></a> `005ad2a0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad2a4"></a> `005ad2a4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-005ad2a8"></a> `005ad2a8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005ad2ac"></a> `005ad2ac` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-005ad2b0"></a> `005ad2b0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad2b4"></a> `005ad2b4` | `68 00 00 36` | tbz w8,#0x0,0x005ad2c0 | `CONDITIONAL_JUMP`
<a id="insn-005ad2b8"></a> `005ad2b8` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005ad2bc"></a> `005ad2bc` | `11 be 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad2c0"></a> `005ad2c0` | `00 13 80 52` | mov w0,#0x98 | `FALL_THROUGH`
<a id="insn-005ad2c4"></a> `005ad2c4` | `07 be 1a 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-005ad2c8"></a> `005ad2c8` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-005ad2cc"></a> `005ad2cc` | `28 36 00 d0` | adrp x8,0xc73000 | `FALL_THROUGH`
<a id="insn-005ad2d0"></a> `005ad2d0` | `08 41 3d 91` | add x8,x8,#0xf50 | `FALL_THROUGH`
<a id="insn-005ad2d4"></a> `005ad2d4` | `1a 60 00 91` | add x26,x0,#0x18 | `FALL_THROUGH`
<a id="insn-005ad2d8"></a> `005ad2d8` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005ad2dc"></a> `005ad2dc` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-005ad2e0"></a> `005ad2e0` | `28 03 00 12` | and w8,w25,#0x1 | `FALL_THROUGH`
<a id="insn-005ad2e4"></a> `005ad2e4` | `e9 02 00 12` | and w9,w23,#0x1 | `FALL_THROUGH`
<a id="insn-005ad2e8"></a> `005ad2e8` | `a2 a3 00 d1` | sub x2,x29,#0x28 | `FALL_THROUGH`
<a id="insn-005ad2ec"></a> `005ad2ec` | `a3 03 01 d1` | sub x3,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005ad2f0"></a> `005ad2f0` | `e6 83 01 91` | add x6,sp,#0x60 | `FALL_THROUGH`
<a id="insn-005ad2f4"></a> `005ad2f4` | `e7 23 01 91` | add x7,sp,#0x48 | `FALL_THROUGH`
<a id="insn-005ad2f8"></a> `005ad2f8` | `e0 03 1a aa` | mov x0,x26 | `FALL_THROUGH`
<a id="insn-005ad2fc"></a> `005ad2fc` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-005ad300"></a> `005ad300` | `e4 03 15 2a` | mov w4,w21 | `FALL_THROUGH`
<a id="insn-005ad304"></a> `005ad304` | `e5 03 16 2a` | mov w5,w22 | `FALL_THROUGH`
<a id="insn-005ad308"></a> `005ad308` | `e8 23 00 39` | strb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005ad30c"></a> `005ad30c` | `e9 03 00 39` | strb w9,[sp] | `FALL_THROUGH`
<a id="insn-005ad310"></a> `005ad310` | `56 fe ff 97` | bl 0x005acc68 | `UNCONDITIONAL_CALL`
<a id="insn-005ad314"></a> `005ad314` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005ad318"></a> `005ad318` | `7a 62 00 a9` | stp x26,x24,[x19] | `FALL_THROUGH`
<a id="insn-005ad31c"></a> `005ad31c` | `60 00 00 b4` | cbz x0,0x005ad328 | `CONDITIONAL_JUMP`
<a id="insn-005ad320"></a> `005ad320` | `e0 2b 00 f9` | str x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005ad324"></a> `005ad324` | `f7 bd 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad328"></a> `005ad328` | `e8 83 41 39` | ldrb w8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ad32c"></a> `005ad32c` | `68 02 00 37` | tbnz w8,#0x0,0x005ad378 | `CONDITIONAL_JUMP`
<a id="insn-005ad330"></a> `005ad330` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ad334"></a> `005ad334` | `a8 02 00 37` | tbnz w8,#0x0,0x005ad388 | `CONDITIONAL_JUMP`
<a id="insn-005ad338"></a> `005ad338` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ad33c"></a> `005ad33c` | `68 00 00 36` | tbz w8,#0x0,0x005ad348 | `CONDITIONAL_JUMP`
<a id="insn-005ad340"></a> `005ad340` | `a0 83 5e f8` | ldur x0,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-005ad344"></a> `005ad344` | `ef bd 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad348"></a> `005ad348` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-005ad34c"></a> `005ad34c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ad350"></a> `005ad350` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005ad354"></a> `005ad354` | `e1 09 00 54` | b.ne 0x005ad490 | `CONDITIONAL_JUMP`
<a id="insn-005ad358"></a> `005ad358` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-005ad35c"></a> `005ad35c` | `f6 57 50 a9` | ldp x22,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-005ad360"></a> `005ad360` | `f8 5f 4f a9` | ldp x24,x23,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-005ad364"></a> `005ad364` | `fa 67 4e a9` | ldp x26,x25,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005ad368"></a> `005ad368` | `fc 6f 4d a9` | ldp x28,x27,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005ad36c"></a> `005ad36c` | `fd 7b 4c a9` | ldp x29,x30,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005ad370"></a> `005ad370` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-005ad374"></a> `005ad374` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005ad378"></a> `005ad378` | `e0 3b 40 f9` | ldr x0,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005ad37c"></a> `005ad37c` | `e1 bd 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad380"></a> `005ad380` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005ad384"></a> `005ad384` | `a8 fd 07 36` | tbz w8,#0x0,0x005ad338 | `CONDITIONAL_JUMP`
<a id="insn-005ad388"></a> `005ad388` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005ad38c"></a> `005ad38c` | `dd bd 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005ad390"></a> `005ad390` | `a8 83 5d 38` | ldurb w8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005ad394"></a> `005ad394` | `68 fd 07 37` | tbnz w8,#0x0,0x005ad340 | `CONDITIONAL_JUMP`
<a id="insn-005ad398"></a> `005ad398` | `ec ff ff 17` | b 0x005ad348 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad39c"></a> `005ad39c` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-005ad3a0"></a> `005ad3a0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad3a4"></a> `005ad3a4` | `08 f6 07 37` | tbnz w8,#0x0,0x005ad264 | `CONDITIONAL_JUMP`
<a id="insn-005ad3a8"></a> `005ad3a8` | `b1 ff ff 17` | b 0x005ad26c | `UNCONDITIONAL_JUMP`
<a id="insn-005ad3ac"></a> `005ad3ac` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-005ad3b0"></a> `005ad3b0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005ad3b4"></a> `005ad3b4` | `28 f8 07 37` | tbnz w8,#0x0,0x005ad2b8 | `CONDITIONAL_JUMP`
<a id="insn-005ad3b8"></a> `005ad3b8` | `c2 ff ff 17` | b 0x005ad2c0 | `UNCONDITIONAL_JUMP`
<a id="insn-005ad490"></a> `005ad490` | `a8 bd 1a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005acddc`](#insn-005acddc) 範囲 `[['005acddc', '005ace53']]`
  - `CONDITIONAL_JUMP` [`005ace50`](#insn-005ace50) → [`005ad154`](#insn-005ad154)
  - `FALL_THROUGH` [`005ace50`](#insn-005ace50) → [`005ace54`](#insn-005ace54)
- ブロック [`005ace54`](#insn-005ace54) 範囲 `[['005ace54', '005ace6f']]`
  - `CONDITIONAL_JUMP` [`005ace6c`](#insn-005ace6c) → [`005ace78`](#insn-005ace78)
  - `FALL_THROUGH` [`005ace6c`](#insn-005ace6c) → [`005ace70`](#insn-005ace70)
- ブロック [`005ace70`](#insn-005ace70) 範囲 `[['005ace70', '005ace77']]`
  - `FALL_THROUGH` [`005ace74`](#insn-005ace74) → [`005ace78`](#insn-005ace78)
- ブロック [`005ace78`](#insn-005ace78) 範囲 `[['005ace78', '005aceaf']]`
  - `CONDITIONAL_JUMP` [`005aceac`](#insn-005aceac) → [`005ad164`](#insn-005ad164)
  - `FALL_THROUGH` [`005aceac`](#insn-005aceac) → [`005aceb0`](#insn-005aceb0)
- ブロック [`005aceb0`](#insn-005aceb0) 範囲 `[['005aceb0', '005acecb']]`
  - `CONDITIONAL_JUMP` [`005acec8`](#insn-005acec8) → [`005aced4`](#insn-005aced4)
  - `FALL_THROUGH` [`005acec8`](#insn-005acec8) → [`005acecc`](#insn-005acecc)
- ブロック [`005acecc`](#insn-005acecc) 範囲 `[['005acecc', '005aced3']]`
  - `FALL_THROUGH` [`005aced0`](#insn-005aced0) → [`005aced4`](#insn-005aced4)
- ブロック [`005aced4`](#insn-005aced4) 範囲 `[['005aced4', '005acf13']]`
  - `CONDITIONAL_JUMP` [`005acf10`](#insn-005acf10) → [`005ad174`](#insn-005ad174)
  - `FALL_THROUGH` [`005acf10`](#insn-005acf10) → [`005acf14`](#insn-005acf14)
- ブロック [`005acf14`](#insn-005acf14) 範囲 `[['005acf14', '005acf2b']]`
  - `CONDITIONAL_JUMP` [`005acf28`](#insn-005acf28) → [`005acf34`](#insn-005acf34)
  - `FALL_THROUGH` [`005acf28`](#insn-005acf28) → [`005acf2c`](#insn-005acf2c)
- ブロック [`005acf2c`](#insn-005acf2c) 範囲 `[['005acf2c', '005acf33']]`
  - `FALL_THROUGH` [`005acf30`](#insn-005acf30) → [`005acf34`](#insn-005acf34)
- ブロック [`005acf34`](#insn-005acf34) 範囲 `[['005acf34', '005acf4f']]`
  - `CONDITIONAL_JUMP` [`005acf4c`](#insn-005acf4c) → [`005ad184`](#insn-005ad184)
  - `FALL_THROUGH` [`005acf4c`](#insn-005acf4c) → [`005acf50`](#insn-005acf50)
- ブロック [`005acf50`](#insn-005acf50) 範囲 `[['005acf50', '005acf8f']]`
  - `CONDITIONAL_JUMP` [`005acf8c`](#insn-005acf8c) → [`005ad198`](#insn-005ad198)
  - `FALL_THROUGH` [`005acf8c`](#insn-005acf8c) → [`005acf90`](#insn-005acf90)
- ブロック [`005acf90`](#insn-005acf90) 範囲 `[['005acf90', '005acfab']]`
  - `CONDITIONAL_JUMP` [`005acfa8`](#insn-005acfa8) → [`005acfb4`](#insn-005acfb4)
  - `FALL_THROUGH` [`005acfa8`](#insn-005acfa8) → [`005acfac`](#insn-005acfac)
- ブロック [`005acfac`](#insn-005acfac) 範囲 `[['005acfac', '005acfb3']]`
  - `FALL_THROUGH` [`005acfb0`](#insn-005acfb0) → [`005acfb4`](#insn-005acfb4)
- ブロック [`005acfb4`](#insn-005acfb4) 範囲 `[['005acfb4', '005acfcf']]`
  - `CONDITIONAL_JUMP` [`005acfcc`](#insn-005acfcc) → [`005acfd8`](#insn-005acfd8)
  - `FALL_THROUGH` [`005acfcc`](#insn-005acfcc) → [`005acfd0`](#insn-005acfd0)
- ブロック [`005acfd0`](#insn-005acfd0) 範囲 `[['005acfd0', '005acfd7']]`
  - `FALL_THROUGH` [`005acfd4`](#insn-005acfd4) → [`005acfd8`](#insn-005acfd8)
- ブロック [`005acfd8`](#insn-005acfd8) 範囲 `[['005acfd8', '005ad00f']]`
  - `CONDITIONAL_JUMP` [`005ad00c`](#insn-005ad00c) → [`005ad1b8`](#insn-005ad1b8)
  - `FALL_THROUGH` [`005ad00c`](#insn-005ad00c) → [`005ad010`](#insn-005ad010)
- ブロック [`005ad010`](#insn-005ad010) 範囲 `[['005ad010', '005ad02b']]`
  - `CONDITIONAL_JUMP` [`005ad028`](#insn-005ad028) → [`005ad034`](#insn-005ad034)
  - `FALL_THROUGH` [`005ad028`](#insn-005ad028) → [`005ad02c`](#insn-005ad02c)
- ブロック [`005ad02c`](#insn-005ad02c) 範囲 `[['005ad02c', '005ad033']]`
  - `FALL_THROUGH` [`005ad030`](#insn-005ad030) → [`005ad034`](#insn-005ad034)
- ブロック [`005ad034`](#insn-005ad034) 範囲 `[['005ad034', '005ad063']]`
  - `CONDITIONAL_JUMP` [`005ad060`](#insn-005ad060) → [`005ad1c8`](#insn-005ad1c8)
  - `FALL_THROUGH` [`005ad060`](#insn-005ad060) → [`005ad064`](#insn-005ad064)
- ブロック [`005ad064`](#insn-005ad064) 範囲 `[['005ad064', '005ad07f']]`
  - `CONDITIONAL_JUMP` [`005ad07c`](#insn-005ad07c) → [`005ad088`](#insn-005ad088)
  - `FALL_THROUGH` [`005ad07c`](#insn-005ad07c) → [`005ad080`](#insn-005ad080)
- ブロック [`005ad080`](#insn-005ad080) 範囲 `[['005ad080', '005ad087']]`
  - `FALL_THROUGH` [`005ad084`](#insn-005ad084) → [`005ad088`](#insn-005ad088)
- ブロック [`005ad088`](#insn-005ad088) 範囲 `[['005ad088', '005ad0bf']]`
  - `CONDITIONAL_JUMP` [`005ad0bc`](#insn-005ad0bc) → [`005ad1d8`](#insn-005ad1d8)
  - `FALL_THROUGH` [`005ad0bc`](#insn-005ad0bc) → [`005ad0c0`](#insn-005ad0c0)
- ブロック [`005ad0c0`](#insn-005ad0c0) 範囲 `[['005ad0c0', '005ad0db']]`
  - `CONDITIONAL_JUMP` [`005ad0d8`](#insn-005ad0d8) → [`005ad0e4`](#insn-005ad0e4)
  - `FALL_THROUGH` [`005ad0d8`](#insn-005ad0d8) → [`005ad0dc`](#insn-005ad0dc)
- ブロック [`005ad0dc`](#insn-005ad0dc) 範囲 `[['005ad0dc', '005ad0e3']]`
  - `FALL_THROUGH` [`005ad0e0`](#insn-005ad0e0) → [`005ad0e4`](#insn-005ad0e4)
- ブロック [`005ad0e4`](#insn-005ad0e4) 範囲 `[['005ad0e4', '005ad0ff']]`
  - `CONDITIONAL_JUMP` [`005ad0fc`](#insn-005ad0fc) → [`005ad108`](#insn-005ad108)
  - `FALL_THROUGH` [`005ad0fc`](#insn-005ad0fc) → [`005ad100`](#insn-005ad100)
- ブロック [`005ad100`](#insn-005ad100) 範囲 `[['005ad100', '005ad107']]`
  - `FALL_THROUGH` [`005ad104`](#insn-005ad104) → [`005ad108`](#insn-005ad108)
- ブロック [`005ad108`](#insn-005ad108) 範囲 `[['005ad108', '005ad13f']]`
  - `CONDITIONAL_JUMP` [`005ad13c`](#insn-005ad13c) → [`005ad1f8`](#insn-005ad1f8)
  - `FALL_THROUGH` [`005ad13c`](#insn-005ad13c) → [`005ad140`](#insn-005ad140)
- ブロック [`005ad140`](#insn-005ad140) 範囲 `[['005ad140', '005ad153']]`
  - `UNCONDITIONAL_JUMP` [`005ad150`](#insn-005ad150) → [`005ad1fc`](#insn-005ad1fc)
- ブロック [`005ad154`](#insn-005ad154) 範囲 `[['005ad154', '005ad15f']]`
  - `CONDITIONAL_JUMP` [`005ad15c`](#insn-005ad15c) → [`005ace70`](#insn-005ace70)
  - `FALL_THROUGH` [`005ad15c`](#insn-005ad15c) → [`005ad160`](#insn-005ad160)
- ブロック [`005ad160`](#insn-005ad160) 範囲 `[['005ad160', '005ad163']]`
  - `UNCONDITIONAL_JUMP` [`005ad160`](#insn-005ad160) → [`005ace78`](#insn-005ace78)
- ブロック [`005ad164`](#insn-005ad164) 範囲 `[['005ad164', '005ad16f']]`
  - `CONDITIONAL_JUMP` [`005ad16c`](#insn-005ad16c) → [`005acecc`](#insn-005acecc)
  - `FALL_THROUGH` [`005ad16c`](#insn-005ad16c) → [`005ad170`](#insn-005ad170)
- ブロック [`005ad170`](#insn-005ad170) 範囲 `[['005ad170', '005ad173']]`
  - `UNCONDITIONAL_JUMP` [`005ad170`](#insn-005ad170) → [`005aced4`](#insn-005aced4)
- ブロック [`005ad174`](#insn-005ad174) 範囲 `[['005ad174', '005ad17f']]`
  - `CONDITIONAL_JUMP` [`005ad17c`](#insn-005ad17c) → [`005acf2c`](#insn-005acf2c)
  - `FALL_THROUGH` [`005ad17c`](#insn-005ad17c) → [`005ad180`](#insn-005ad180)
- ブロック [`005ad180`](#insn-005ad180) 範囲 `[['005ad180', '005ad183']]`
  - `UNCONDITIONAL_JUMP` [`005ad180`](#insn-005ad180) → [`005acf34`](#insn-005acf34)
- ブロック [`005ad184`](#insn-005ad184) 範囲 `[['005ad184', '005ad197']]`
  - `UNCONDITIONAL_JUMP` [`005ad194`](#insn-005ad194) → [`005ad2c0`](#insn-005ad2c0)
- ブロック [`005ad198`](#insn-005ad198) 範囲 `[['005ad198', '005ad1b3']]`
  - `CONDITIONAL_JUMP` [`005ad1b0`](#insn-005ad1b0) → [`005acfac`](#insn-005acfac)
  - `FALL_THROUGH` [`005ad1b0`](#insn-005ad1b0) → [`005ad1b4`](#insn-005ad1b4)
- ブロック [`005ad1b4`](#insn-005ad1b4) 範囲 `[['005ad1b4', '005ad1b7']]`
  - `UNCONDITIONAL_JUMP` [`005ad1b4`](#insn-005ad1b4) → [`005acfb4`](#insn-005acfb4)
- ブロック [`005ad1b8`](#insn-005ad1b8) 範囲 `[['005ad1b8', '005ad1c3']]`
  - `CONDITIONAL_JUMP` [`005ad1c0`](#insn-005ad1c0) → [`005ad02c`](#insn-005ad02c)
  - `FALL_THROUGH` [`005ad1c0`](#insn-005ad1c0) → [`005ad1c4`](#insn-005ad1c4)
- ブロック [`005ad1c4`](#insn-005ad1c4) 範囲 `[['005ad1c4', '005ad1c7']]`
  - `UNCONDITIONAL_JUMP` [`005ad1c4`](#insn-005ad1c4) → [`005ad034`](#insn-005ad034)
- ブロック [`005ad1c8`](#insn-005ad1c8) 範囲 `[['005ad1c8', '005ad1d3']]`
  - `CONDITIONAL_JUMP` [`005ad1d0`](#insn-005ad1d0) → [`005ad080`](#insn-005ad080)
  - `FALL_THROUGH` [`005ad1d0`](#insn-005ad1d0) → [`005ad1d4`](#insn-005ad1d4)
- ブロック [`005ad1d4`](#insn-005ad1d4) 範囲 `[['005ad1d4', '005ad1d7']]`
  - `UNCONDITIONAL_JUMP` [`005ad1d4`](#insn-005ad1d4) → [`005ad088`](#insn-005ad088)
- ブロック [`005ad1d8`](#insn-005ad1d8) 範囲 `[['005ad1d8', '005ad1f3']]`
  - `CONDITIONAL_JUMP` [`005ad1f0`](#insn-005ad1f0) → [`005ad0dc`](#insn-005ad0dc)
  - `FALL_THROUGH` [`005ad1f0`](#insn-005ad1f0) → [`005ad1f4`](#insn-005ad1f4)
- ブロック [`005ad1f4`](#insn-005ad1f4) 範囲 `[['005ad1f4', '005ad1f7']]`
  - `UNCONDITIONAL_JUMP` [`005ad1f4`](#insn-005ad1f4) → [`005ad0e4`](#insn-005ad0e4)
- ブロック [`005ad1f8`](#insn-005ad1f8) 範囲 `[['005ad1f8', '005ad1fb']]`
  - `FALL_THROUGH` [`005ad1f8`](#insn-005ad1f8) → [`005ad1fc`](#insn-005ad1fc)
- ブロック [`005ad1fc`](#insn-005ad1fc) 範囲 `[['005ad1fc', '005ad20b']]`
  - `CONDITIONAL_JUMP` [`005ad208`](#insn-005ad208) → [`005ad214`](#insn-005ad214)
  - `FALL_THROUGH` [`005ad208`](#insn-005ad208) → [`005ad20c`](#insn-005ad20c)
- ブロック [`005ad20c`](#insn-005ad20c) 範囲 `[['005ad20c', '005ad213']]`
  - `FALL_THROUGH` [`005ad210`](#insn-005ad210) → [`005ad214`](#insn-005ad214)
- ブロック [`005ad214`](#insn-005ad214) 範囲 `[['005ad214', '005ad247']]`
  - `CONDITIONAL_JUMP` [`005ad244`](#insn-005ad244) → [`005ad39c`](#insn-005ad39c)
  - `FALL_THROUGH` [`005ad244`](#insn-005ad244) → [`005ad248`](#insn-005ad248)
- ブロック [`005ad248`](#insn-005ad248) 範囲 `[['005ad248', '005ad263']]`
  - `CONDITIONAL_JUMP` [`005ad260`](#insn-005ad260) → [`005ad26c`](#insn-005ad26c)
  - `FALL_THROUGH` [`005ad260`](#insn-005ad260) → [`005ad264`](#insn-005ad264)
- ブロック [`005ad264`](#insn-005ad264) 範囲 `[['005ad264', '005ad26b']]`
  - `FALL_THROUGH` [`005ad268`](#insn-005ad268) → [`005ad26c`](#insn-005ad26c)
- ブロック [`005ad26c`](#insn-005ad26c) 範囲 `[['005ad26c', '005ad29b']]`
  - `CONDITIONAL_JUMP` [`005ad298`](#insn-005ad298) → [`005ad3ac`](#insn-005ad3ac)
  - `FALL_THROUGH` [`005ad298`](#insn-005ad298) → [`005ad29c`](#insn-005ad29c)
- ブロック [`005ad29c`](#insn-005ad29c) 範囲 `[['005ad29c', '005ad2b7']]`
  - `CONDITIONAL_JUMP` [`005ad2b4`](#insn-005ad2b4) → [`005ad2c0`](#insn-005ad2c0)
  - `FALL_THROUGH` [`005ad2b4`](#insn-005ad2b4) → [`005ad2b8`](#insn-005ad2b8)
- ブロック [`005ad2b8`](#insn-005ad2b8) 範囲 `[['005ad2b8', '005ad2bf']]`
  - `FALL_THROUGH` [`005ad2bc`](#insn-005ad2bc) → [`005ad2c0`](#insn-005ad2c0)
- ブロック [`005ad2c0`](#insn-005ad2c0) 範囲 `[['005ad2c0', '005ad31f']]`
  - `CONDITIONAL_JUMP` [`005ad31c`](#insn-005ad31c) → [`005ad328`](#insn-005ad328)
  - `FALL_THROUGH` [`005ad31c`](#insn-005ad31c) → [`005ad320`](#insn-005ad320)
- ブロック [`005ad320`](#insn-005ad320) 範囲 `[['005ad320', '005ad327']]`
  - `FALL_THROUGH` [`005ad324`](#insn-005ad324) → [`005ad328`](#insn-005ad328)
- ブロック [`005ad328`](#insn-005ad328) 範囲 `[['005ad328', '005ad32f']]`
  - `CONDITIONAL_JUMP` [`005ad32c`](#insn-005ad32c) → [`005ad378`](#insn-005ad378)
  - `FALL_THROUGH` [`005ad32c`](#insn-005ad32c) → [`005ad330`](#insn-005ad330)
- ブロック [`005ad330`](#insn-005ad330) 範囲 `[['005ad330', '005ad337']]`
  - `CONDITIONAL_JUMP` [`005ad334`](#insn-005ad334) → [`005ad388`](#insn-005ad388)
  - `FALL_THROUGH` [`005ad334`](#insn-005ad334) → [`005ad338`](#insn-005ad338)
- ブロック [`005ad338`](#insn-005ad338) 範囲 `[['005ad338', '005ad33f']]`
  - `CONDITIONAL_JUMP` [`005ad33c`](#insn-005ad33c) → [`005ad348`](#insn-005ad348)
  - `FALL_THROUGH` [`005ad33c`](#insn-005ad33c) → [`005ad340`](#insn-005ad340)
- ブロック [`005ad340`](#insn-005ad340) 範囲 `[['005ad340', '005ad347']]`
  - `FALL_THROUGH` [`005ad344`](#insn-005ad344) → [`005ad348`](#insn-005ad348)
- ブロック [`005ad348`](#insn-005ad348) 範囲 `[['005ad348', '005ad357']]`
  - `CONDITIONAL_JUMP` [`005ad354`](#insn-005ad354) → [`005ad490`](#insn-005ad490)
  - `FALL_THROUGH` [`005ad354`](#insn-005ad354) → [`005ad358`](#insn-005ad358)
- ブロック [`005ad358`](#insn-005ad358) 範囲 `[['005ad358', '005ad377']]`
- ブロック [`005ad378`](#insn-005ad378) 範囲 `[['005ad378', '005ad387']]`
  - `CONDITIONAL_JUMP` [`005ad384`](#insn-005ad384) → [`005ad338`](#insn-005ad338)
  - `FALL_THROUGH` [`005ad384`](#insn-005ad384) → [`005ad388`](#insn-005ad388)
- ブロック [`005ad388`](#insn-005ad388) 範囲 `[['005ad388', '005ad397']]`
  - `CONDITIONAL_JUMP` [`005ad394`](#insn-005ad394) → [`005ad340`](#insn-005ad340)
  - `FALL_THROUGH` [`005ad394`](#insn-005ad394) → [`005ad398`](#insn-005ad398)
- ブロック [`005ad398`](#insn-005ad398) 範囲 `[['005ad398', '005ad39b']]`
  - `UNCONDITIONAL_JUMP` [`005ad398`](#insn-005ad398) → [`005ad348`](#insn-005ad348)
- ブロック [`005ad39c`](#insn-005ad39c) 範囲 `[['005ad39c', '005ad3a7']]`
  - `CONDITIONAL_JUMP` [`005ad3a4`](#insn-005ad3a4) → [`005ad264`](#insn-005ad264)
  - `FALL_THROUGH` [`005ad3a4`](#insn-005ad3a4) → [`005ad3a8`](#insn-005ad3a8)
- ブロック [`005ad3a8`](#insn-005ad3a8) 範囲 `[['005ad3a8', '005ad3ab']]`
  - `UNCONDITIONAL_JUMP` [`005ad3a8`](#insn-005ad3a8) → [`005ad26c`](#insn-005ad26c)
- ブロック [`005ad3ac`](#insn-005ad3ac) 範囲 `[['005ad3ac', '005ad3b7']]`
  - `CONDITIONAL_JUMP` [`005ad3b4`](#insn-005ad3b4) → [`005ad2b8`](#insn-005ad2b8)
  - `FALL_THROUGH` [`005ad3b4`](#insn-005ad3b4) → [`005ad3b8`](#insn-005ad3b8)
- ブロック [`005ad3b8`](#insn-005ad3b8) 範囲 `[['005ad3b8', '005ad3bb']]`
  - `UNCONDITIONAL_JUMP` [`005ad3b8`](#insn-005ad3b8) → [`005ad2c0`](#insn-005ad2c0)
- ブロック [`005ad490`](#insn-005ad490) 範囲 `[['005ad490', '005ad493']]`

## 命令位置別の参照

- [`005acde0`](#insn-005acde0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acde4`](#insn-005acde4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acde8`](#insn-005acde8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acdec`](#insn-005acdec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acdf0`](#insn-005acdf0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acdf4`](#insn-005acdf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace14`](#insn-005ace14) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace1c`](#insn-005ace1c) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace28`](#insn-005ace28) → `002b7f75`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005ace30`](#insn-005ace30) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace34`](#insn-005ace34) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace38`](#insn-005ace38) → `Stack[-0x87]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace44`](#insn-005ace44) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ace50`](#insn-005ace50) → [`005ad154`](#insn-005ad154) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace68`](#insn-005ace68) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace6c`](#insn-005ace6c) → [`005ace78`](#insn-005ace78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace70`](#insn-005ace70) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace74`](#insn-005ace74) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ace88`](#insn-005ace88) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace90`](#insn-005ace90) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ace94`](#insn-005ace94) → `Stack[-0x9b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acea0`](#insn-005acea0) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005aceac`](#insn-005aceac) → [`005ad164`](#insn-005ad164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acec4`](#insn-005acec4) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acec8`](#insn-005acec8) → [`005aced4`](#insn-005aced4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acecc`](#insn-005acecc) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aced0`](#insn-005aced0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005acee0`](#insn-005acee0) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acef0`](#insn-005acef0) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acef4`](#insn-005acef4) → `Stack[-0x9c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acef8`](#insn-005acef8) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf04`](#insn-005acf04) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005acf10`](#insn-005acf10) → [`005ad174`](#insn-005ad174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf24`](#insn-005acf24) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf28`](#insn-005acf28) → [`005acf34`](#insn-005acf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf2c`](#insn-005acf2c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf30`](#insn-005acf30) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005acf34`](#insn-005acf34) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf38`](#insn-005acf38) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf3c`](#insn-005acf3c) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf40`](#insn-005acf40) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf44`](#insn-005acf44) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf48`](#insn-005acf48) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf4c`](#insn-005acf4c) → [`005ad184`](#insn-005ad184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf5c`](#insn-005acf5c) → `002a0ba0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005acf68`](#insn-005acf68) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf6c`](#insn-005acf6c) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf70`](#insn-005acf70) → `Stack[-0x107]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf74`](#insn-005acf74) → `Stack[-0xfc]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acf80`](#insn-005acf80) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005acf8c`](#insn-005acf8c) → [`005ad198`](#insn-005ad198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfa4`](#insn-005acfa4) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfa8`](#insn-005acfa8) → [`005acfb4`](#insn-005acfb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfac`](#insn-005acfac) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfb0`](#insn-005acfb0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005acfb4`](#insn-005acfb4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfb8`](#insn-005acfb8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfbc`](#insn-005acfbc) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfc0`](#insn-005acfc0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfc4`](#insn-005acfc4) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfc8`](#insn-005acfc8) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfcc`](#insn-005acfcc) → [`005acfd8`](#insn-005acfd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfd0`](#insn-005acfd0) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfd4`](#insn-005acfd4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005acfe0`](#insn-005acfe0) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acfe4`](#insn-005acfe4) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acff4`](#insn-005acff4) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005acff8`](#insn-005acff8) → `Stack[-0xec]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad004`](#insn-005ad004) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad00c`](#insn-005ad00c) → [`005ad1b8`](#insn-005ad1b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad024`](#insn-005ad024) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad028`](#insn-005ad028) → [`005ad034`](#insn-005ad034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad02c`](#insn-005ad02c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad030`](#insn-005ad030) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad040`](#insn-005ad040) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad048`](#insn-005ad048) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad04c`](#insn-005ad04c) → `Stack[-0xeb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad058`](#insn-005ad058) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad060`](#insn-005ad060) → [`005ad1c8`](#insn-005ad1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad078`](#insn-005ad078) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad07c`](#insn-005ad07c) → [`005ad088`](#insn-005ad088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad080`](#insn-005ad080) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad084`](#insn-005ad084) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad094`](#insn-005ad094) → `002b9dcc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005ad098`](#insn-005ad098) → `002b9dd3`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005ad09c`](#insn-005ad09c) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0a0`](#insn-005ad0a0) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0a4`](#insn-005ad0a4) → `Stack[-0x107]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0a8`](#insn-005ad0a8) → `Stack[-0x100]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0b4`](#insn-005ad0b4) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad0bc`](#insn-005ad0bc) → [`005ad1d8`](#insn-005ad1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0d4`](#insn-005ad0d4) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0d8`](#insn-005ad0d8) → [`005ad0e4`](#insn-005ad0e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0dc`](#insn-005ad0dc) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0e0`](#insn-005ad0e0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad0e4`](#insn-005ad0e4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0e8`](#insn-005ad0e8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0ec`](#insn-005ad0ec) → `Stack[-0x108]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0f0`](#insn-005ad0f0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0f4`](#insn-005ad0f4) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0f8`](#insn-005ad0f8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad0fc`](#insn-005ad0fc) → [`005ad108`](#insn-005ad108) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad100`](#insn-005ad100) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad104`](#insn-005ad104) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad110`](#insn-005ad110) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad114`](#insn-005ad114) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad124`](#insn-005ad124) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad128`](#insn-005ad128) → `Stack[-0xec]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad134`](#insn-005ad134) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad13c`](#insn-005ad13c) → [`005ad1f8`](#insn-005ad1f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad150`](#insn-005ad150) → [`005ad1fc`](#insn-005ad1fc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad158`](#insn-005ad158) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad15c`](#insn-005ad15c) → [`005ace70`](#insn-005ace70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad160`](#insn-005ad160) → [`005ace78`](#insn-005ace78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad164`](#insn-005ad164) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad168`](#insn-005ad168) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad16c`](#insn-005ad16c) → [`005acecc`](#insn-005acecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad170`](#insn-005ad170) → [`005aced4`](#insn-005aced4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad178`](#insn-005ad178) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad17c`](#insn-005ad17c) → [`005acf2c`](#insn-005acf2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad180`](#insn-005ad180) → [`005acf34`](#insn-005acf34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad194`](#insn-005ad194) → [`005ad2c0`](#insn-005ad2c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad198`](#insn-005ad198) → `Stack[-0x6e]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad19c`](#insn-005ad19c) → `Stack[-0x6a]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1a0`](#insn-005ad1a0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1a4`](#insn-005ad1a4) → `Stack[-0xee]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1a8`](#insn-005ad1a8) → `Stack[-0xea]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1ac`](#insn-005ad1ac) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1b0`](#insn-005ad1b0) → [`005acfac`](#insn-005acfac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1b4`](#insn-005ad1b4) → [`005acfb4`](#insn-005acfb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1bc`](#insn-005ad1bc) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1c0`](#insn-005ad1c0) → [`005ad02c`](#insn-005ad02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1c4`](#insn-005ad1c4) → [`005ad034`](#insn-005ad034) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1cc`](#insn-005ad1cc) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1d0`](#insn-005ad1d0) → [`005ad080`](#insn-005ad080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1d4`](#insn-005ad1d4) → [`005ad088`](#insn-005ad088) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1d8`](#insn-005ad1d8) → `Stack[-0x6e]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1dc`](#insn-005ad1dc) → `Stack[-0x6a]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1e0`](#insn-005ad1e0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1e4`](#insn-005ad1e4) → `Stack[-0xee]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1e8`](#insn-005ad1e8) → `Stack[-0xea]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1ec`](#insn-005ad1ec) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1f0`](#insn-005ad1f0) → [`005ad0dc`](#insn-005ad0dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad1f4`](#insn-005ad1f4) → [`005ad0e4`](#insn-005ad0e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad200`](#insn-005ad200) → [`009b7c48`](../009b7/009b7c48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009b7c48` · 推定シンボル `None` · 推定型 `None`
- [`005ad204`](#insn-005ad204) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad208`](#insn-005ad208) → [`005ad214`](#insn-005ad214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad20c`](#insn-005ad20c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad210`](#insn-005ad210) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad220`](#insn-005ad220) → `0029fe5c`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005ad224`](#insn-005ad224) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad22c`](#insn-005ad22c) → `Stack[-0xe7]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad230`](#insn-005ad230) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad23c`](#insn-005ad23c) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad244`](#insn-005ad244) → [`005ad39c`](#insn-005ad39c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad25c`](#insn-005ad25c) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad260`](#insn-005ad260) → [`005ad26c`](#insn-005ad26c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad264`](#insn-005ad264) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad268`](#insn-005ad268) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad278`](#insn-005ad278) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad280`](#insn-005ad280) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad284`](#insn-005ad284) → `Stack[-0xeb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad290`](#insn-005ad290) → [`0044362c`](../00443/0044362c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044362c` · 推定シンボル `None` · 推定型 `None`
- [`005ad298`](#insn-005ad298) → [`005ad3ac`](#insn-005ad3ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad2b0`](#insn-005ad2b0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad2b4`](#insn-005ad2b4) → [`005ad2c0`](#insn-005ad2c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad2b8`](#insn-005ad2b8) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad2bc`](#insn-005ad2bc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad2c4`](#insn-005ad2c4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`005ad2dc`](#insn-005ad2dc) → `00c73f50`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005ad308`](#insn-005ad308) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad30c`](#insn-005ad30c) → `Stack[-0x120]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad310`](#insn-005ad310) → [`005acc68`](005acc68.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005acc68` · 推定シンボル `None` · 推定型 `None`
- [`005ad314`](#insn-005ad314) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad31c`](#insn-005ad31c) → [`005ad328`](#insn-005ad328) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad320`](#insn-005ad320) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad324`](#insn-005ad324) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad328`](#insn-005ad328) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad32c`](#insn-005ad32c) → [`005ad378`](#insn-005ad378) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad330`](#insn-005ad330) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad334`](#insn-005ad334) → [`005ad388`](#insn-005ad388) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad338`](#insn-005ad338) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad33c`](#insn-005ad33c) → [`005ad348`](#insn-005ad348) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad340`](#insn-005ad340) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad344`](#insn-005ad344) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad34c`](#insn-005ad34c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad354`](#insn-005ad354) → [`005ad490`](#insn-005ad490) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad358`](#insn-005ad358) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad35c`](#insn-005ad35c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad360`](#insn-005ad360) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad364`](#insn-005ad364) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad368`](#insn-005ad368) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad36c`](#insn-005ad36c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad378`](#insn-005ad378) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad37c`](#insn-005ad37c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad380`](#insn-005ad380) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad384`](#insn-005ad384) → [`005ad338`](#insn-005ad338) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad388`](#insn-005ad388) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad38c`](#insn-005ad38c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005ad390`](#insn-005ad390) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad394`](#insn-005ad394) → [`005ad340`](#insn-005ad340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad398`](#insn-005ad398) → [`005ad348`](#insn-005ad348) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3a0`](#insn-005ad3a0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3a4`](#insn-005ad3a4) → [`005ad264`](#insn-005ad264) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3a8`](#insn-005ad3a8) → [`005ad26c`](#insn-005ad26c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3b0`](#insn-005ad3b0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3b4`](#insn-005ad3b4) → [`005ad2b8`](#insn-005ad2b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad3b8`](#insn-005ad3b8) → [`005ad2c0`](#insn-005ad2c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ad490`](#insn-005ad490) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005acde0`](#insn-005acde0)

~~~json
{
  "source": "005acde0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acde4`](#insn-005acde4)

~~~json
{
  "source": "005acde4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acde8`](#insn-005acde8)

~~~json
{
  "source": "005acde8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acdec`](#insn-005acdec)

~~~json
{
  "source": "005acdec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acdf0`](#insn-005acdf0)

~~~json
{
  "source": "005acdf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acdf4`](#insn-005acdf4)

~~~json
{
  "source": "005acdf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace14`](#insn-005ace14)

~~~json
{
  "source": "005ace14",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace1c`](#insn-005ace1c)

~~~json
{
  "source": "005ace1c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace28`](#insn-005ace28)

~~~json
{
  "source": "005ace28",
  "target": "002b7f75",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7f75",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "737461747573436f646500",
  "capture_start": "002b7f75",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005ace30`](#insn-005ace30)

~~~json
{
  "source": "005ace30",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace34`](#insn-005ace34)

~~~json
{
  "source": "005ace34",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace38`](#insn-005ace38)

~~~json
{
  "source": "005ace38",
  "target": "Stack[-0x87]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace44`](#insn-005ace44)

~~~json
{
  "source": "005ace44",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ace50`](#insn-005ace50)

~~~json
{
  "source": "005ace50",
  "target": "005ad154",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace68`](#insn-005ace68)

~~~json
{
  "source": "005ace68",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace6c`](#insn-005ace6c)

~~~json
{
  "source": "005ace6c",
  "target": "005ace78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace70`](#insn-005ace70)

~~~json
{
  "source": "005ace70",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace74`](#insn-005ace74)

~~~json
{
  "source": "005ace74",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ace88`](#insn-005ace88)

~~~json
{
  "source": "005ace88",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace90`](#insn-005ace90)

~~~json
{
  "source": "005ace90",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ace94`](#insn-005ace94)

~~~json
{
  "source": "005ace94",
  "target": "Stack[-0x9b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acea0`](#insn-005acea0)

~~~json
{
  "source": "005acea0",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aceac`](#insn-005aceac)

~~~json
{
  "source": "005aceac",
  "target": "005ad164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acec4`](#insn-005acec4)

~~~json
{
  "source": "005acec4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acec8`](#insn-005acec8)

~~~json
{
  "source": "005acec8",
  "target": "005aced4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acecc`](#insn-005acecc)

~~~json
{
  "source": "005acecc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aced0`](#insn-005aced0)

~~~json
{
  "source": "005aced0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acee0`](#insn-005acee0)

~~~json
{
  "source": "005acee0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acef0`](#insn-005acef0)

~~~json
{
  "source": "005acef0",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acef4`](#insn-005acef4)

~~~json
{
  "source": "005acef4",
  "target": "Stack[-0x9c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acef8`](#insn-005acef8)

~~~json
{
  "source": "005acef8",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf04`](#insn-005acf04)

~~~json
{
  "source": "005acf04",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acf10`](#insn-005acf10)

~~~json
{
  "source": "005acf10",
  "target": "005ad174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf24`](#insn-005acf24)

~~~json
{
  "source": "005acf24",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf28`](#insn-005acf28)

~~~json
{
  "source": "005acf28",
  "target": "005acf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf2c`](#insn-005acf2c)

~~~json
{
  "source": "005acf2c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf30`](#insn-005acf30)

~~~json
{
  "source": "005acf30",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acf34`](#insn-005acf34)

~~~json
{
  "source": "005acf34",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf38`](#insn-005acf38)

~~~json
{
  "source": "005acf38",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf3c`](#insn-005acf3c)

~~~json
{
  "source": "005acf3c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf40`](#insn-005acf40)

~~~json
{
  "source": "005acf40",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf44`](#insn-005acf44)

~~~json
{
  "source": "005acf44",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf48`](#insn-005acf48)

~~~json
{
  "source": "005acf48",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf4c`](#insn-005acf4c)

~~~json
{
  "source": "005acf4c",
  "target": "005ad184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf5c`](#insn-005acf5c)

~~~json
{
  "source": "005acf5c",
  "target": "002a0ba0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0ba0",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "6163636f756e74436f646500",
  "capture_start": "002a0ba0",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005acf68`](#insn-005acf68)

~~~json
{
  "source": "005acf68",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf6c`](#insn-005acf6c)

~~~json
{
  "source": "005acf6c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf70`](#insn-005acf70)

~~~json
{
  "source": "005acf70",
  "target": "Stack[-0x107]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf74`](#insn-005acf74)

~~~json
{
  "source": "005acf74",
  "target": "Stack[-0xfc]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acf80`](#insn-005acf80)

~~~json
{
  "source": "005acf80",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acf8c`](#insn-005acf8c)

~~~json
{
  "source": "005acf8c",
  "target": "005ad198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfa4`](#insn-005acfa4)

~~~json
{
  "source": "005acfa4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfa8`](#insn-005acfa8)

~~~json
{
  "source": "005acfa8",
  "target": "005acfb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfac`](#insn-005acfac)

~~~json
{
  "source": "005acfac",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfb0`](#insn-005acfb0)

~~~json
{
  "source": "005acfb0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acfb4`](#insn-005acfb4)

~~~json
{
  "source": "005acfb4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfb8`](#insn-005acfb8)

~~~json
{
  "source": "005acfb8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfbc`](#insn-005acfbc)

~~~json
{
  "source": "005acfbc",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfc0`](#insn-005acfc0)

~~~json
{
  "source": "005acfc0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfc4`](#insn-005acfc4)

~~~json
{
  "source": "005acfc4",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfc8`](#insn-005acfc8)

~~~json
{
  "source": "005acfc8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfcc`](#insn-005acfcc)

~~~json
{
  "source": "005acfcc",
  "target": "005acfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfd0`](#insn-005acfd0)

~~~json
{
  "source": "005acfd0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfd4`](#insn-005acfd4)

~~~json
{
  "source": "005acfd4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005acfe0`](#insn-005acfe0)

~~~json
{
  "source": "005acfe0",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acfe4`](#insn-005acfe4)

~~~json
{
  "source": "005acfe4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acff4`](#insn-005acff4)

~~~json
{
  "source": "005acff4",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005acff8`](#insn-005acff8)

~~~json
{
  "source": "005acff8",
  "target": "Stack[-0xec]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad004`](#insn-005ad004)

~~~json
{
  "source": "005ad004",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad00c`](#insn-005ad00c)

~~~json
{
  "source": "005ad00c",
  "target": "005ad1b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad024`](#insn-005ad024)

~~~json
{
  "source": "005ad024",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad028`](#insn-005ad028)

~~~json
{
  "source": "005ad028",
  "target": "005ad034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad02c`](#insn-005ad02c)

~~~json
{
  "source": "005ad02c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad030`](#insn-005ad030)

~~~json
{
  "source": "005ad030",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad040`](#insn-005ad040)

~~~json
{
  "source": "005ad040",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad048`](#insn-005ad048)

~~~json
{
  "source": "005ad048",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad04c`](#insn-005ad04c)

~~~json
{
  "source": "005ad04c",
  "target": "Stack[-0xeb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad058`](#insn-005ad058)

~~~json
{
  "source": "005ad058",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad060`](#insn-005ad060)

~~~json
{
  "source": "005ad060",
  "target": "005ad1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad078`](#insn-005ad078)

~~~json
{
  "source": "005ad078",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad07c`](#insn-005ad07c)

~~~json
{
  "source": "005ad07c",
  "target": "005ad088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad080`](#insn-005ad080)

~~~json
{
  "source": "005ad080",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad084`](#insn-005ad084)

~~~json
{
  "source": "005ad084",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad094`](#insn-005ad094)

~~~json
{
  "source": "005ad094",
  "target": "002b9dcc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9dcc",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "72616e6b696e675469746c654b657900",
  "capture_start": "002b9dcc",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005ad098`](#insn-005ad098)

~~~json
{
  "source": "005ad098",
  "target": "002b9dd3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9dcc",
  "offset": 7,
  "size": 16,
  "datatype": "string",
  "bytes": "72616e6b696e675469746c654b657900",
  "capture_start": "002b9dcc",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005ad09c`](#insn-005ad09c)

~~~json
{
  "source": "005ad09c",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0a0`](#insn-005ad0a0)

~~~json
{
  "source": "005ad0a0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0a4`](#insn-005ad0a4)

~~~json
{
  "source": "005ad0a4",
  "target": "Stack[-0x107]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0a8`](#insn-005ad0a8)

~~~json
{
  "source": "005ad0a8",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0b4`](#insn-005ad0b4)

~~~json
{
  "source": "005ad0b4",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad0bc`](#insn-005ad0bc)

~~~json
{
  "source": "005ad0bc",
  "target": "005ad1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0d4`](#insn-005ad0d4)

~~~json
{
  "source": "005ad0d4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0d8`](#insn-005ad0d8)

~~~json
{
  "source": "005ad0d8",
  "target": "005ad0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0dc`](#insn-005ad0dc)

~~~json
{
  "source": "005ad0dc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0e0`](#insn-005ad0e0)

~~~json
{
  "source": "005ad0e0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad0e4`](#insn-005ad0e4)

~~~json
{
  "source": "005ad0e4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0e8`](#insn-005ad0e8)

~~~json
{
  "source": "005ad0e8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0ec`](#insn-005ad0ec)

~~~json
{
  "source": "005ad0ec",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0f0`](#insn-005ad0f0)

~~~json
{
  "source": "005ad0f0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0f4`](#insn-005ad0f4)

~~~json
{
  "source": "005ad0f4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0f8`](#insn-005ad0f8)

~~~json
{
  "source": "005ad0f8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad0fc`](#insn-005ad0fc)

~~~json
{
  "source": "005ad0fc",
  "target": "005ad108",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad100`](#insn-005ad100)

~~~json
{
  "source": "005ad100",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad104`](#insn-005ad104)

~~~json
{
  "source": "005ad104",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad110`](#insn-005ad110)

~~~json
{
  "source": "005ad110",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad114`](#insn-005ad114)

~~~json
{
  "source": "005ad114",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad124`](#insn-005ad124)

~~~json
{
  "source": "005ad124",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad128`](#insn-005ad128)

~~~json
{
  "source": "005ad128",
  "target": "Stack[-0xec]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad134`](#insn-005ad134)

~~~json
{
  "source": "005ad134",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad13c`](#insn-005ad13c)

~~~json
{
  "source": "005ad13c",
  "target": "005ad1f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad150`](#insn-005ad150)

~~~json
{
  "source": "005ad150",
  "target": "005ad1fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad158`](#insn-005ad158)

~~~json
{
  "source": "005ad158",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad15c`](#insn-005ad15c)

~~~json
{
  "source": "005ad15c",
  "target": "005ace70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad160`](#insn-005ad160)

~~~json
{
  "source": "005ad160",
  "target": "005ace78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad164`](#insn-005ad164)

~~~json
{
  "source": "005ad164",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad168`](#insn-005ad168)

~~~json
{
  "source": "005ad168",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad16c`](#insn-005ad16c)

~~~json
{
  "source": "005ad16c",
  "target": "005acecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad170`](#insn-005ad170)

~~~json
{
  "source": "005ad170",
  "target": "005aced4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad178`](#insn-005ad178)

~~~json
{
  "source": "005ad178",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad17c`](#insn-005ad17c)

~~~json
{
  "source": "005ad17c",
  "target": "005acf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad180`](#insn-005ad180)

~~~json
{
  "source": "005ad180",
  "target": "005acf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad194`](#insn-005ad194)

~~~json
{
  "source": "005ad194",
  "target": "005ad2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad198`](#insn-005ad198)

~~~json
{
  "source": "005ad198",
  "target": "Stack[-0x6e]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad19c`](#insn-005ad19c)

~~~json
{
  "source": "005ad19c",
  "target": "Stack[-0x6a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1a0`](#insn-005ad1a0)

~~~json
{
  "source": "005ad1a0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1a4`](#insn-005ad1a4)

~~~json
{
  "source": "005ad1a4",
  "target": "Stack[-0xee]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1a8`](#insn-005ad1a8)

~~~json
{
  "source": "005ad1a8",
  "target": "Stack[-0xea]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1ac`](#insn-005ad1ac)

~~~json
{
  "source": "005ad1ac",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1b0`](#insn-005ad1b0)

~~~json
{
  "source": "005ad1b0",
  "target": "005acfac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1b4`](#insn-005ad1b4)

~~~json
{
  "source": "005ad1b4",
  "target": "005acfb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1bc`](#insn-005ad1bc)

~~~json
{
  "source": "005ad1bc",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1c0`](#insn-005ad1c0)

~~~json
{
  "source": "005ad1c0",
  "target": "005ad02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1c4`](#insn-005ad1c4)

~~~json
{
  "source": "005ad1c4",
  "target": "005ad034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1cc`](#insn-005ad1cc)

~~~json
{
  "source": "005ad1cc",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1d0`](#insn-005ad1d0)

~~~json
{
  "source": "005ad1d0",
  "target": "005ad080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1d4`](#insn-005ad1d4)

~~~json
{
  "source": "005ad1d4",
  "target": "005ad088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1d8`](#insn-005ad1d8)

~~~json
{
  "source": "005ad1d8",
  "target": "Stack[-0x6e]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1dc`](#insn-005ad1dc)

~~~json
{
  "source": "005ad1dc",
  "target": "Stack[-0x6a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1e0`](#insn-005ad1e0)

~~~json
{
  "source": "005ad1e0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1e4`](#insn-005ad1e4)

~~~json
{
  "source": "005ad1e4",
  "target": "Stack[-0xee]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1e8`](#insn-005ad1e8)

~~~json
{
  "source": "005ad1e8",
  "target": "Stack[-0xea]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1ec`](#insn-005ad1ec)

~~~json
{
  "source": "005ad1ec",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1f0`](#insn-005ad1f0)

~~~json
{
  "source": "005ad1f0",
  "target": "005ad0dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad1f4`](#insn-005ad1f4)

~~~json
{
  "source": "005ad1f4",
  "target": "005ad0e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad200`](#insn-005ad200)

~~~json
{
  "source": "005ad200",
  "target": "009b7c48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad204`](#insn-005ad204)

~~~json
{
  "source": "005ad204",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad208`](#insn-005ad208)

~~~json
{
  "source": "005ad208",
  "target": "005ad214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad20c`](#insn-005ad20c)

~~~json
{
  "source": "005ad20c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad210`](#insn-005ad210)

~~~json
{
  "source": "005ad210",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad220`](#insn-005ad220)

~~~json
{
  "source": "005ad220",
  "target": "0029fe5c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0029fe5c",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "636f6d706c6574656400",
  "capture_start": "0029fe5c",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005ad224`](#insn-005ad224)

~~~json
{
  "source": "005ad224",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad22c`](#insn-005ad22c)

~~~json
{
  "source": "005ad22c",
  "target": "Stack[-0xe7]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad230`](#insn-005ad230)

~~~json
{
  "source": "005ad230",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad23c`](#insn-005ad23c)

~~~json
{
  "source": "005ad23c",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad244`](#insn-005ad244)

~~~json
{
  "source": "005ad244",
  "target": "005ad39c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad25c`](#insn-005ad25c)

~~~json
{
  "source": "005ad25c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad260`](#insn-005ad260)

~~~json
{
  "source": "005ad260",
  "target": "005ad26c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad264`](#insn-005ad264)

~~~json
{
  "source": "005ad264",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad268`](#insn-005ad268)

~~~json
{
  "source": "005ad268",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad278`](#insn-005ad278)

~~~json
{
  "source": "005ad278",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad280`](#insn-005ad280)

~~~json
{
  "source": "005ad280",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad284`](#insn-005ad284)

~~~json
{
  "source": "005ad284",
  "target": "Stack[-0xeb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad290`](#insn-005ad290)

~~~json
{
  "source": "005ad290",
  "target": "0044362c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad298`](#insn-005ad298)

~~~json
{
  "source": "005ad298",
  "target": "005ad3ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad2b0`](#insn-005ad2b0)

~~~json
{
  "source": "005ad2b0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad2b4`](#insn-005ad2b4)

~~~json
{
  "source": "005ad2b4",
  "target": "005ad2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad2b8`](#insn-005ad2b8)

~~~json
{
  "source": "005ad2b8",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad2bc`](#insn-005ad2bc)

~~~json
{
  "source": "005ad2bc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad2c4`](#insn-005ad2c4)

~~~json
{
  "source": "005ad2c4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad2dc`](#insn-005ad2dc)

~~~json
{
  "source": "005ad2dc",
  "target": "00c73f50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c73f50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005ad308`](#insn-005ad308)

~~~json
{
  "source": "005ad308",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad30c`](#insn-005ad30c)

~~~json
{
  "source": "005ad30c",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad310`](#insn-005ad310)

~~~json
{
  "source": "005ad310",
  "target": "005acc68",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad314`](#insn-005ad314)

~~~json
{
  "source": "005ad314",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad31c`](#insn-005ad31c)

~~~json
{
  "source": "005ad31c",
  "target": "005ad328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad320`](#insn-005ad320)

~~~json
{
  "source": "005ad320",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad324`](#insn-005ad324)

~~~json
{
  "source": "005ad324",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad328`](#insn-005ad328)

~~~json
{
  "source": "005ad328",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad32c`](#insn-005ad32c)

~~~json
{
  "source": "005ad32c",
  "target": "005ad378",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad330`](#insn-005ad330)

~~~json
{
  "source": "005ad330",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad334`](#insn-005ad334)

~~~json
{
  "source": "005ad334",
  "target": "005ad388",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad338`](#insn-005ad338)

~~~json
{
  "source": "005ad338",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad33c`](#insn-005ad33c)

~~~json
{
  "source": "005ad33c",
  "target": "005ad348",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad340`](#insn-005ad340)

~~~json
{
  "source": "005ad340",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad344`](#insn-005ad344)

~~~json
{
  "source": "005ad344",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad34c`](#insn-005ad34c)

~~~json
{
  "source": "005ad34c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad354`](#insn-005ad354)

~~~json
{
  "source": "005ad354",
  "target": "005ad490",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad358`](#insn-005ad358)

~~~json
{
  "source": "005ad358",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad35c`](#insn-005ad35c)

~~~json
{
  "source": "005ad35c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad360`](#insn-005ad360)

~~~json
{
  "source": "005ad360",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad364`](#insn-005ad364)

~~~json
{
  "source": "005ad364",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad368`](#insn-005ad368)

~~~json
{
  "source": "005ad368",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad36c`](#insn-005ad36c)

~~~json
{
  "source": "005ad36c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad378`](#insn-005ad378)

~~~json
{
  "source": "005ad378",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad37c`](#insn-005ad37c)

~~~json
{
  "source": "005ad37c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad380`](#insn-005ad380)

~~~json
{
  "source": "005ad380",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad384`](#insn-005ad384)

~~~json
{
  "source": "005ad384",
  "target": "005ad338",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad388`](#insn-005ad388)

~~~json
{
  "source": "005ad388",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad38c`](#insn-005ad38c)

~~~json
{
  "source": "005ad38c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ad390`](#insn-005ad390)

~~~json
{
  "source": "005ad390",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad394`](#insn-005ad394)

~~~json
{
  "source": "005ad394",
  "target": "005ad340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad398`](#insn-005ad398)

~~~json
{
  "source": "005ad398",
  "target": "005ad348",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3a0`](#insn-005ad3a0)

~~~json
{
  "source": "005ad3a0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3a4`](#insn-005ad3a4)

~~~json
{
  "source": "005ad3a4",
  "target": "005ad264",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3a8`](#insn-005ad3a8)

~~~json
{
  "source": "005ad3a8",
  "target": "005ad26c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3b0`](#insn-005ad3b0)

~~~json
{
  "source": "005ad3b0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3b4`](#insn-005ad3b4)

~~~json
{
  "source": "005ad3b4",
  "target": "005ad2b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad3b8`](#insn-005ad3b8)

~~~json
{
  "source": "005ad3b8",
  "target": "005ad2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ad490`](#insn-005ad490)

~~~json
{
  "source": "005ad490",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

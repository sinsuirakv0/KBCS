# 005ddeec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005dbcc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005db/005dbcc0.md) · 移動量 `+0x222c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0025.md#compare-9dd24b81ff5a60c88ea483e2cea37435)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005ddeec",
  "name": "FUN_005ddeec",
  "size": 868,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5465ce18e62e4995e1330f4a62dc555c0f6788760690cf78562e9075a53cf307",
  "source_text_sha256": "5465ce18e62e4995e1330f4a62dc555c0f6788760690cf78562e9075a53cf307",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005ddeec",
        "005de24b"
      ],
      [
        "005de314",
        "005de317"
      ]
    ],
    "bytes_sha256": "c06299992d6efce7f97c188afe25bf200762642e969002c4cad927bbde3385e9",
    "instruction_count": 217,
    "instruction_bytes": 868,
    "body_bytes": 868,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0044a494](../0044a/0044a494.md)
- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [0048f3f4](../0048f/0048f3f4.md)
- [005de340](../005de/005de340.md)
- [005de4c4](../005de/005de4c4.md)
- [005de4c8](../005de/005de4c8.md)
- [00687274](../00687/00687274.md)
- [006873e8](../00687/006873e8.md)
- [00689a60](../00689/00689a60.md)
- [00689c00](../00689/00689c00.md)
- [00854db4](../00854/00854db4.md)
- [008bd3a4](../008bd/008bd3a4.md)
- [008be814](../008be/008be814.md)
- [008bec38](../008be/008bec38.md)
- [00b40ae4](../00b40/00b40ae4.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)

## 関連文字列（未確認候補）

~~~text
"release_confirm"
"release_error"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 8202 bytes

~~~c

void FUN_005ddeec(long param_1,undefined8 param_2,int *param_3)

{
  int iVar1;
  long lVar2;
  undefined4 uVar3;
  int iVar4;
  undefined4 uVar5;
  undefined8 uVar6;
  long lVar7;
  undefined ***pppuVar8;
  undefined8 uVar9;
  long lVar10;
  byte local_e8 [16];
  void *local_d8;
  byte local_d0;
  char local_cf [5];
  undefined2 uStack_ca;
  char cStack_c8;
  char acStack_c7 [5];
  char local_c2;
  char cStack_c1;
  undefined1 local_c0;
  undefined7 uStack_bf;
  byte local_b8 [16];
  void *local_a8;
  undefined **local_a0;
  long lStack_98;
  void *local_90;
  undefined **local_80;
  long lStack_78;
  int local_70;
  undefined4 uStack_6c;
  undefined4 local_68;
  undefined ***local_60;
  long local_48;
  
                    /* catch(type#1 @ 00000000) { ... } // from try @ 005ddce8 with catch @ 005ddef0
                        */
  lVar2 = tpidr_el0;
  local_48 = *(long *)(lVar2 + 0x28);
  iVar1 = *param_3;
                    /* try { // try from 005ddf18 to 006ddf5f has its CatchHandler @ 005ddf18
                       catch() { ... } // from try @ 005ddf18 with catch @ 005ddf18
                       catch() { ... } // from try @ 005ddf78 with catch @ 005ddf18
                       catch() { ... } // from try @ 005ddff4 with catch @ 005ddf18 */
  if (iVar1 == 4) {
                    /* try { // try from 005ddf78 to 006ddfa7 has its CatchHandler @ 005ddf18 */
    lVar10 = *(long *)(param_1 + 8);
    lVar7 = FUN_00854db4();
                    /* try { // try from 005ddfa8 to 006ddfb7 has its CatchHandler @ 005de018 */
    uVar3 = FUN_00689c00(lVar7 + 0x1648,*(undefined4 *)(param_1 + 0x10),
                         *(undefined4 *)
                          (*(long *)(lVar10 + 8) + (long)*(int *)(lVar10 + 0x330) * 0x68 + 100));
    lVar7 = FUN_00854db4();
                    /* try { // try from 005ddfbc to 006ddff3 has its CatchHandler @ 005ddff4 */
    uVar6 = FUN_00689a60(lVar7 + 0x1648,uVar3);
    lVar7 = FUN_00687274();
    iVar1 = *(int *)(lVar7 + 8);
    local_a0 = (undefined **)0x0;
    lStack_98 = 0;
    local_90 = (void *)0x0;
    lVar7 = FUN_00854db4();
    iVar4 = FUN_00b40ae4(lVar7 + 0xc600);
    if (iVar4 < iVar1) {
                    /* catch() { ... } // from try @ 005ddfbc with catch @ 005ddff4
                       try { // try from 005ddff4 to 006de04f has its CatchHandler @ 005ddf18 */
      local_d0 = 0x1a;
      local_c2 = '\0';
      local_cf[0] = s_release_error_002b5de1[0];
      local_cf[1] = s_release_error_002b5de1[1];
      local_cf[2] = s_release_error_002b5de1[2];
      local_cf[3] = s_release_error_002b5de1[3];
      local_cf[4] = s_release_error_002b5de1[4];
      uStack_ca = (undefined2)s_release_error_002b5de1._5_3_;
      cStack_c8 = SUB31(s_release_error_002b5de1._5_3_,2);
      acStack_c7[0] = s_release_error_002b5de1[8];
      acStack_c7[1] = s_release_error_002b5de1[9];
      acStack_c7[2] = s_release_error_002b5de1[10];
      acStack_c7[3] = s_release_error_002b5de1[0xb];
      acStack_c7[4] = s_release_error_002b5de1[0xc];
                    /* catch() { ... } // from try @ 005ddfa8 with catch @ 005de018 */
      FUN_0048f3f4(local_b8,&local_d0);
                    /* catch() { ... } // from try @ 005ddf60 with catch @ 005de028 */
      FUN_0044a494(&local_80,local_b8,0,iVar1);
      if (((ulong)local_a0 & 1) != 0) {
        _ZdlPv(local_90);
      }
      local_a0 = local_80;
      local_90 = (void *)CONCAT44(uStack_6c,local_70);
      local_80 = (undefined **)((ulong)local_80 & 0xffffffffffff0000);
                    /* try { // try from 005de050 to 006de0cf has its CatchHandler @ 005de050
                       catch() { ... } // from try @ 005de050 with catch @ 005de050
                       catch() { ... } // from try @ 005de11c with catch @ 005de050
                       catch() { ... } // from try @ 005de13c with catch @ 005de050 */
      lStack_98 = lStack_78;
      if ((local_b8[0] & 1) != 0) {
        _ZdlPv(local_a8);
      }
      if ((local_d0 & 1) != 0) {
        _ZdlPv((void *)CONCAT71(uStack_bf,local_c0));
      }
      lVar7 = FUN_00854db4();
      local_60 = &local_80;
      local_80 = &PTR_FUN_00c76348;
      lStack_78 = lVar10;
      uVar6 = FUN_008be814(lVar7 + 0x2f10,&local_a0,0,0,4,&local_80);
      FUN_008bd3a4(uVar6,0);
    }
    else {
      local_d0 = 0x1e;
                    /* try { // try from 005de0d0 to 006de0df has its CatchHandler @ 005de194 */
      local_c0 = 0;
      local_cf = SUB75(s_release_confirm_002b1a5b._0_7_,0);
      uStack_ca = SUB72(s_release_confirm_002b1a5b._0_7_,5);
      cStack_c8 = s_release_confirm_002b1a5b[7];
      acStack_c7 = SUB75(s_release_confirm_002b1a5b._8_7_,0);
      local_c2 = SUB71(s_release_confirm_002b1a5b._8_7_,5);
      cStack_c1 = SUB71(s_release_confirm_002b1a5b._8_7_,6);
                    /* try { // try from 005de0e4 to 006de11b has its CatchHandler @ 005de170 */
      FUN_0048f3f4(local_b8,&local_d0);
      FUN_006873e8(local_e8,uVar6);
      lVar7 = FUN_00854db4();
      uVar5 = FUN_00b40ae4(lVar7 + 0xc600);
      lVar7 = FUN_00854db4();
      iVar4 = FUN_00b40ae4(lVar7 + 0xc600);
                    /* try { // try from 005de11c to 006de123 has its CatchHandler @ 005de050 */
                    /* try { // try from 005de124 to 006de13b has its CatchHandler @ 005de160 */
      FUN_005de340(&local_80,local_b8,local_e8,uVar5,iVar4 - iVar1);
      if (((ulong)local_a0 & 1) != 0) {
                    /* try { // try from 005de13c to 006de1bb has its CatchHandler @ 005de050 */
        _ZdlPv(local_90);
      }
      local_a0 = local_80;
      local_90 = (void *)CONCAT44(uStack_6c,local_70);
      local_80 = (undefined **)((ulong)local_80 & 0xffffffffffff0000);
      lStack_98 = lStack_78;
      if ((local_e8[0] & 1) != 0) {
                    /* try { // try from 005de22c to 006de237 has its CatchHandler @ 005de294 */
        _ZdlPv(local_d8);
      }
      if ((local_b8[0] & 1) != 0) {
        _ZdlPv(local_a8);
      }
      if ((local_d0 & 1) != 0) {
                    /* catch() { ... } // from try @ 005de0e4 with catch @ 005de170 */
        _ZdlPv((void *)CONCAT71(uStack_bf,local_c0));
      }
      lVar7 = FUN_00854db4();
      local_80 = &PTR_FUN_00c763c8;
      uStack_6c = *(undefined4 *)(param_1 + 0x10);
      local_60 = &local_80;
                    /* catch() { ... } // from try @ 005de0d0 with catch @ 005de194 */
      lStack_78 = lVar10;
      local_70 = iVar1;
      local_68 = uVar3;
      uVar6 = FUN_008bec38(lVar7 + 0x2f10,&local_a0,0,0,4,&local_80);
                    /* try { // try from 005de1bc to 006de1ef has its CatchHandler @ 005de1bc
                       catch(type#1 @ 00000000) { ... } // from try @ 005de1bc with catch @ 005de1bc
                       catch(type#1 @ 00000000) { ... } // from try @ 005de264 with catch @ 005de1bc
                        */
      FUN_008bd3a4(uVar6,1);
    }
    if (local_60 == &local_80) {
      lVar7 = 0x20;
      pppuVar8 = &local_80;
LAB_005de1e4:
      (**(code **)((long)*pppuVar8 + lVar7))();
    }
    else if (local_60 != (undefined ***)0x0) {
      lVar7 = 0x28;
      pppuVar8 = local_60;
      goto LAB_005de1e4;
    }
                    /* try { // try from 005de1f0 to 006de1ff has its CatchHandler @ 005de2a8 */
    if (((ulong)local_a0 & 1) != 0) {
      _ZdlPv(local_90);
    }
  }
  else {
    if (iVar1 == 3) {
      uVar6 = FUN_0047d294();
      if (*(long *)(lVar2 + 0x28) == local_48) {
        uVar9 = 0xb;
LAB_005ddf5c:
                    /* try { // try from 005ddf60 to 006ddf77 has its CatchHandler @ 005de028 */
        FUN_0047f374(uVar6,uVar9,0);
        return;
      }
      goto LAB_005de314;
    }
    if (iVar1 == 0) {
      uVar6 = FUN_0047d294();
      if (*(long *)(lVar2 + 0x28) == local_48) {
        uVar9 = 10;
        goto LAB_005ddf5c;
      }
      goto LAB_005de314;
    }
  }
                    /* try { // try from 005de200 to 006de20f has its CatchHandler @ 005de298 */
  if (*(long *)(lVar2 + 0x28) == local_48) {
    return;
  }
LAB_005de314:
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 005de314 to 006de31f has its CatchHandler @ 005debd8 */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005ddeec"></a> `005ddeec` | `ff c3 03 d1` | sub sp,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-005ddef0"></a> `005ddef0` | `fd 7b 0b a9` | stp x29,x30,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-005ddef4"></a> `005ddef4` | `f8 5f 0c a9` | stp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005ddef8"></a> `005ddef8` | `f6 57 0d a9` | stp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005ddefc"></a> `005ddefc` | `f4 4f 0e a9` | stp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005ddf00"></a> `005ddf00` | `fd c3 02 91` | add x29,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-005ddf04"></a> `005ddf04` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005ddf08"></a> `005ddf08` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-005ddf0c"></a> `005ddf0c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ddf10"></a> `005ddf10` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-005ddf14"></a> `005ddf14` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-005ddf18"></a> `005ddf18` | `00 03 00 54` | b.eq 0x005ddf78 | `CONDITIONAL_JUMP`
<a id="insn-005ddf1c"></a> `005ddf1c` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-005ddf20"></a> `005ddf20` | `20 01 00 54` | b.eq 0x005ddf44 | `CONDITIONAL_JUMP`
<a id="insn-005ddf24"></a> `005ddf24` | `e8 16 00 35` | cbnz w8,0x005de200 | `CONDITIONAL_JUMP`
<a id="insn-005ddf28"></a> `005ddf28` | `db 7c fa 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-005ddf2c"></a> `005ddf2c` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-005ddf30"></a> `005ddf30` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ddf34"></a> `005ddf34` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005ddf38"></a> `005ddf38` | `e1 1e 00 54` | b.ne 0x005de314 | `CONDITIONAL_JUMP`
<a id="insn-005ddf3c"></a> `005ddf3c` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-005ddf40"></a> `005ddf40` | `07 00 00 14` | b 0x005ddf5c | `UNCONDITIONAL_JUMP`
<a id="insn-005ddf44"></a> `005ddf44` | `d4 7c fa 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-005ddf48"></a> `005ddf48` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-005ddf4c"></a> `005ddf4c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005ddf50"></a> `005ddf50` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005ddf54"></a> `005ddf54` | `01 1e 00 54` | b.ne 0x005de314 | `CONDITIONAL_JUMP`
<a id="insn-005ddf58"></a> `005ddf58` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-005ddf5c"></a> `005ddf5c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-005ddf60"></a> `005ddf60` | `f4 4f 4e a9` | ldp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005ddf64"></a> `005ddf64` | `f6 57 4d a9` | ldp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005ddf68"></a> `005ddf68` | `f8 5f 4c a9` | ldp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005ddf6c"></a> `005ddf6c` | `fd 7b 4b a9` | ldp x29,x30,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-005ddf70"></a> `005ddf70` | `ff c3 03 91` | add sp,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-005ddf74"></a> `005ddf74` | `00 85 fa 17` | b 0x0047f374 | `CALL_TERMINATOR`
<a id="insn-005ddf78"></a> `005ddf78` | `17 04 40 f9` | ldr x23,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005ddf7c"></a> `005ddf7c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005ddf80"></a> `005ddf80` | `8d db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005ddf84"></a> `005ddf84` | `e8 32 83 b9` | ldrsw x8,[x23, #0x330] | `FALL_THROUGH`
<a id="insn-005ddf88"></a> `005ddf88` | `09 0d 80 52` | mov w9,#0x68 | `FALL_THROUGH`
<a id="insn-005ddf8c"></a> `005ddf8c` | `ea 06 40 f9` | ldr x10,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-005ddf90"></a> `005ddf90` | `f8 03 13 aa` | mov x24,x19 | `FALL_THROUGH`
<a id="insn-005ddf94"></a> `005ddf94` | `61 12 40 b9` | ldr w1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-005ddf98"></a> `005ddf98` | `13 c9 82 52` | mov w19,#0x1648 | `FALL_THROUGH`
<a id="insn-005ddf9c"></a> `005ddf9c` | `08 29 29 9b` | smaddl x8,w8,w9,x10 | `FALL_THROUGH`
<a id="insn-005ddfa0"></a> `005ddfa0` | `00 00 13 8b` | add x0,x0,x19 | `FALL_THROUGH`
<a id="insn-005ddfa4"></a> `005ddfa4` | `02 65 40 b9` | ldr w2,[x8, #0x64] | `FALL_THROUGH`
<a id="insn-005ddfa8"></a> `005ddfa8` | `16 af 02 94` | bl 0x00689c00 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfac"></a> `005ddfac` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-005ddfb0"></a> `005ddfb0` | `81 db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfb4"></a> `005ddfb4` | `00 00 13 8b` | add x0,x0,x19 | `FALL_THROUGH`
<a id="insn-005ddfb8"></a> `005ddfb8` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-005ddfbc"></a> `005ddfbc` | `a9 ae 02 94` | bl 0x00689a60 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfc0"></a> `005ddfc0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-005ddfc4"></a> `005ddfc4` | `ac a4 02 94` | bl 0x00687274 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfc8"></a> `005ddfc8` | `13 08 40 b9` | ldr w19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005ddfcc"></a> `005ddfcc` | `ff 7f 05 a9` | stp xzr,xzr,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005ddfd0"></a> `005ddfd0` | `ff 33 00 f9` | str xzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005ddfd4"></a> `005ddfd4` | `78 db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfd8"></a> `005ddfd8` | `08 c0 98 52` | mov w8,#0xc600 | `FALL_THROUGH`
<a id="insn-005ddfdc"></a> `005ddfdc` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-005ddfe0"></a> `005ddfe0` | `c1 8a 15 94` | bl 0x00b40ae4 | `UNCONDITIONAL_CALL`
<a id="insn-005ddfe4"></a> `005ddfe4` | `1f 00 13 6b` | cmp w0,w19 | `FALL_THROUGH`
<a id="insn-005ddfe8"></a> `005ddfe8` | `8a 06 00 54` | b.ge 0x005de0b8 | `CONDITIONAL_JUMP`
<a id="insn-005ddfec"></a> `005ddfec` | `c9 e6 ff 90` | adrp x9,0x2b5000 | `FALL_THROUGH`
<a id="insn-005ddff0"></a> `005ddff0` | `29 85 37 91` | add x9,x9,#0xde1 | `FALL_THROUGH`
<a id="insn-005ddff4"></a> `005ddff4` | `48 03 80 52` | mov w8,#0x1a | `FALL_THROUGH`
<a id="insn-005ddff8"></a> `005ddff8` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-005ddffc"></a> `005ddffc` | `29 51 40 f8` | ldur x9,[x9, #0x5] | `FALL_THROUGH`
<a id="insn-005de000"></a> `005de000` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005de004"></a> `005de004` | `ff bb 00 39` | strb wzr,[sp, #0x2e] | `FALL_THROUGH`
<a id="insn-005de008"></a> `005de008` | `ea 13 02 f8` | stur x10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-005de00c"></a> `005de00c` | `e9 63 02 f8` | stur x9,[sp, #0x26] | `FALL_THROUGH`
<a id="insn-005de010"></a> `005de010` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-005de014"></a> `005de014` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005de018"></a> `005de018` | `f7 c4 fa 97` | bl 0x0048f3f4 | `UNCONDITIONAL_CALL`
<a id="insn-005de01c"></a> `005de01c` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de020"></a> `005de020` | `e0 e3 00 91` | add x0,sp,#0x38 | `FALL_THROUGH`
<a id="insn-005de024"></a> `005de024` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-005de028"></a> `005de028` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-005de02c"></a> `005de02c` | `1a b1 f9 97` | bl 0x0044a494 | `UNCONDITIONAL_CALL`
<a id="insn-005de030"></a> `005de030` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005de034"></a> `005de034` | `68 00 00 36` | tbz w8,#0x0,0x005de040 | `CONDITIONAL_JUMP`
<a id="insn-005de038"></a> `005de038` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005de03c"></a> `005de03c` | `b1 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de040"></a> `005de040` | `a0 03 dc 3c` | ldur q0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de044"></a> `005de044` | `a8 03 5d f8` | ldur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005de048"></a> `005de048` | `e9 e3 40 39` | ldrb w9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005de04c"></a> `005de04c` | `bf 03 1c 78` | sturh wzr,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de050"></a> `005de050` | `e0 17 80 3d` | str q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005de054"></a> `005de054` | `e8 33 00 f9` | str x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005de058"></a> `005de058` | `69 00 00 36` | tbz w9,#0x0,0x005de064 | `CONDITIONAL_JUMP`
<a id="insn-005de05c"></a> `005de05c` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005de060"></a> `005de060` | `a8 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de064"></a> `005de064` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005de068"></a> `005de068` | `68 00 00 36` | tbz w8,#0x0,0x005de074 | `CONDITIONAL_JUMP`
<a id="insn-005de06c"></a> `005de06c` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005de070"></a> `005de070` | `a4 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de074"></a> `005de074` | `50 db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005de078"></a> `005de078` | `c8 34 00 90` | adrp x8,0xc76000 | `FALL_THROUGH`
<a id="insn-005de07c"></a> `005de07c` | `08 21 0d 91` | add x8,x8,#0x348 | `FALL_THROUGH`
<a id="insn-005de080"></a> `005de080` | `b3 03 01 d1` | sub x19,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de084"></a> `005de084` | `a8 5f 3c a9` | stp x8,x23,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de088"></a> `005de088` | `08 e2 85 52` | mov w8,#0x2f10 | `FALL_THROUGH`
<a id="insn-005de08c"></a> `005de08c` | `b3 03 1e f8` | stur x19,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-005de090"></a> `005de090` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-005de094"></a> `005de094` | `e1 43 01 91` | add x1,sp,#0x50 | `FALL_THROUGH`
<a id="insn-005de098"></a> `005de098` | `a5 03 01 d1` | sub x5,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de09c"></a> `005de09c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-005de0a0"></a> `005de0a0` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-005de0a4"></a> `005de0a4` | `84 00 80 52` | mov w4,#0x4 | `FALL_THROUGH`
<a id="insn-005de0a8"></a> `005de0a8` | `db 81 0b 94` | bl 0x008be814 | `UNCONDITIONAL_CALL`
<a id="insn-005de0ac"></a> `005de0ac` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005de0b0"></a> `005de0b0` | `bd 7c 0b 94` | bl 0x008bd3a4 | `UNCONDITIONAL_CALL`
<a id="insn-005de0b4"></a> `005de0b4` | `43 00 00 14` | b 0x005de1c0 | `UNCONDITIONAL_JUMP`
<a id="insn-005de0b8"></a> `005de0b8` | `89 e6 ff f0` | adrp x9,0x2b1000 | `FALL_THROUGH`
<a id="insn-005de0bc"></a> `005de0bc` | `29 6d 29 91` | add x9,x9,#0xa5b | `FALL_THROUGH`
<a id="insn-005de0c0"></a> `005de0c0` | `c8 03 80 52` | mov w8,#0x1e | `FALL_THROUGH`
<a id="insn-005de0c4"></a> `005de0c4` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-005de0c8"></a> `005de0c8` | `29 71 40 f8` | ldur x9,[x9, #0x7] | `FALL_THROUGH`
<a id="insn-005de0cc"></a> `005de0cc` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005de0d0"></a> `005de0d0` | `ff c3 00 39` | strb wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005de0d4"></a> `005de0d4` | `ea 13 02 f8` | stur x10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-005de0d8"></a> `005de0d8` | `e9 17 00 f9` | str x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-005de0dc"></a> `005de0dc` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-005de0e0"></a> `005de0e0` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005de0e4"></a> `005de0e4` | `c4 c4 fa 97` | bl 0x0048f3f4 | `UNCONDITIONAL_CALL`
<a id="insn-005de0e8"></a> `005de0e8` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005de0ec"></a> `005de0ec` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-005de0f0"></a> `005de0f0` | `be a4 02 94` | bl 0x006873e8 | `UNCONDITIONAL_CALL`
<a id="insn-005de0f4"></a> `005de0f4` | `30 db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005de0f8"></a> `005de0f8` | `08 c0 98 52` | mov w8,#0xc600 | `FALL_THROUGH`
<a id="insn-005de0fc"></a> `005de0fc` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-005de100"></a> `005de100` | `79 8a 15 94` | bl 0x00b40ae4 | `UNCONDITIONAL_CALL`
<a id="insn-005de104"></a> `005de104` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-005de108"></a> `005de108` | `2b db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005de10c"></a> `005de10c` | `08 c0 98 52` | mov w8,#0xc600 | `FALL_THROUGH`
<a id="insn-005de110"></a> `005de110` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-005de114"></a> `005de114` | `74 8a 15 94` | bl 0x00b40ae4 | `UNCONDITIONAL_CALL`
<a id="insn-005de118"></a> `005de118` | `03 00 13 4b` | sub w3,w0,w19 | `FALL_THROUGH`
<a id="insn-005de11c"></a> `005de11c` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de120"></a> `005de120` | `e0 e3 00 91` | add x0,sp,#0x38 | `FALL_THROUGH`
<a id="insn-005de124"></a> `005de124` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005de128"></a> `005de128` | `e2 03 15 2a` | mov w2,w21 | `FALL_THROUGH`
<a id="insn-005de12c"></a> `005de12c` | `85 00 00 94` | bl 0x005de340 | `UNCONDITIONAL_CALL`
<a id="insn-005de130"></a> `005de130` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005de134"></a> `005de134` | `68 00 00 36` | tbz w8,#0x0,0x005de140 | `CONDITIONAL_JUMP`
<a id="insn-005de138"></a> `005de138` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005de13c"></a> `005de13c` | `71 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de140"></a> `005de140` | `a0 03 dc 3c` | ldur q0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de144"></a> `005de144` | `a8 03 5d f8` | ldur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005de148"></a> `005de148` | `e9 23 40 39` | ldrb w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005de14c"></a> `005de14c` | `bf 03 1c 78` | sturh wzr,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de150"></a> `005de150` | `e0 17 80 3d` | str q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005de154"></a> `005de154` | `e8 33 00 f9` | str x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005de158"></a> `005de158` | `89 06 00 37` | tbnz w9,#0x0,0x005de228 | `CONDITIONAL_JUMP`
<a id="insn-005de15c"></a> `005de15c` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005de160"></a> `005de160` | `c8 06 00 37` | tbnz w8,#0x0,0x005de238 | `CONDITIONAL_JUMP`
<a id="insn-005de164"></a> `005de164` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005de168"></a> `005de168` | `68 00 00 36` | tbz w8,#0x0,0x005de174 | `CONDITIONAL_JUMP`
<a id="insn-005de16c"></a> `005de16c` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005de170"></a> `005de170` | `64 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de174"></a> `005de174` | `10 db 09 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005de178"></a> `005de178` | `c8 34 00 90` | adrp x8,0xc76000 | `FALL_THROUGH`
<a id="insn-005de17c"></a> `005de17c` | `08 21 0f 91` | add x8,x8,#0x3c8 | `FALL_THROUGH`
<a id="insn-005de180"></a> `005de180` | `b4 83 1d b8` | stur w20,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-005de184"></a> `005de184` | `a8 5f 3c a9` | stp x8,x23,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-005de188"></a> `005de188` | `08 13 40 b9` | ldr w8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-005de18c"></a> `005de18c` | `b3 23 3a 29` | stp w19,w8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-005de190"></a> `005de190` | `b3 03 01 d1` | sub x19,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de194"></a> `005de194` | `08 e2 85 52` | mov w8,#0x2f10 | `FALL_THROUGH`
<a id="insn-005de198"></a> `005de198` | `b3 03 1e f8` | stur x19,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-005de19c"></a> `005de19c` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-005de1a0"></a> `005de1a0` | `e1 43 01 91` | add x1,sp,#0x50 | `FALL_THROUGH`
<a id="insn-005de1a4"></a> `005de1a4` | `a5 03 01 d1` | sub x5,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de1a8"></a> `005de1a8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-005de1ac"></a> `005de1ac` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-005de1b0"></a> `005de1b0` | `84 00 80 52` | mov w4,#0x4 | `FALL_THROUGH`
<a id="insn-005de1b4"></a> `005de1b4` | `a1 82 0b 94` | bl 0x008bec38 | `UNCONDITIONAL_CALL`
<a id="insn-005de1b8"></a> `005de1b8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-005de1bc"></a> `005de1bc` | `7a 7c 0b 94` | bl 0x008bd3a4 | `UNCONDITIONAL_CALL`
<a id="insn-005de1c0"></a> `005de1c0` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-005de1c4"></a> `005de1c4` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de1c8"></a> `005de1c8` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-005de1cc"></a> `005de1cc` | `80 00 00 54` | b.eq 0x005de1dc | `CONDITIONAL_JUMP`
<a id="insn-005de1d0"></a> `005de1d0` | `00 01 00 b4` | cbz x0,0x005de1f0 | `CONDITIONAL_JUMP`
<a id="insn-005de1d4"></a> `005de1d4` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-005de1d8"></a> `005de1d8` | `03 00 00 14` | b 0x005de1e4 | `UNCONDITIONAL_JUMP`
<a id="insn-005de1dc"></a> `005de1dc` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-005de1e0"></a> `005de1e0` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-005de1e4"></a> `005de1e4` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-005de1e8"></a> `005de1e8` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-005de1ec"></a> `005de1ec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005de1f0"></a> `005de1f0` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005de1f4"></a> `005de1f4` | `68 00 00 36` | tbz w8,#0x0,0x005de200 | `CONDITIONAL_JUMP`
<a id="insn-005de1f8"></a> `005de1f8` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005de1fc"></a> `005de1fc` | `41 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de200"></a> `005de200` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-005de204"></a> `005de204` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005de208"></a> `005de208` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005de20c"></a> `005de20c` | `41 08 00 54` | b.ne 0x005de314 | `CONDITIONAL_JUMP`
<a id="insn-005de210"></a> `005de210` | `f4 4f 4e a9` | ldp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-005de214"></a> `005de214` | `f6 57 4d a9` | ldp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-005de218"></a> `005de218` | `f8 5f 4c a9` | ldp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-005de21c"></a> `005de21c` | `fd 7b 4b a9` | ldp x29,x30,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-005de220"></a> `005de220` | `ff c3 03 91` | add sp,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-005de224"></a> `005de224` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005de228"></a> `005de228` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005de22c"></a> `005de22c` | `35 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de230"></a> `005de230` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-005de234"></a> `005de234` | `88 f9 07 36` | tbz w8,#0x0,0x005de164 | `CONDITIONAL_JUMP`
<a id="insn-005de238"></a> `005de238` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-005de23c"></a> `005de23c` | `31 fa 19 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005de240"></a> `005de240` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005de244"></a> `005de244` | `48 f9 07 37` | tbnz w8,#0x0,0x005de16c | `CONDITIONAL_JUMP`
<a id="insn-005de248"></a> `005de248` | `cb ff ff 17` | b 0x005de174 | `UNCONDITIONAL_JUMP`
<a id="insn-005de314"></a> `005de314` | `07 fa 19 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005ddeec`](#insn-005ddeec) 範囲 `[['005ddeec', '005ddeef']]`
  - `FALL_THROUGH` [`005ddeec`](#insn-005ddeec) → [`005ddef0`](#insn-005ddef0)
- ブロック [`005ddef0`](#insn-005ddef0) 範囲 `[['005ddef0', '005ddf17']]`
  - `FALL_THROUGH` [`005ddf14`](#insn-005ddf14) → [`005ddf18`](#insn-005ddf18)
- ブロック [`005ddf18`](#insn-005ddf18) 範囲 `[['005ddf18', '005ddf1b']]`
  - `CONDITIONAL_JUMP` [`005ddf18`](#insn-005ddf18) → [`005ddf78`](#insn-005ddf78)
  - `FALL_THROUGH` [`005ddf18`](#insn-005ddf18) → [`005ddf1c`](#insn-005ddf1c)
- ブロック [`005ddf1c`](#insn-005ddf1c) 範囲 `[['005ddf1c', '005ddf23']]`
  - `CONDITIONAL_JUMP` [`005ddf20`](#insn-005ddf20) → [`005ddf44`](#insn-005ddf44)
  - `FALL_THROUGH` [`005ddf20`](#insn-005ddf20) → [`005ddf24`](#insn-005ddf24)
- ブロック [`005ddf24`](#insn-005ddf24) 範囲 `[['005ddf24', '005ddf27']]`
  - `CONDITIONAL_JUMP` [`005ddf24`](#insn-005ddf24) → [`005de200`](#insn-005de200)
  - `FALL_THROUGH` [`005ddf24`](#insn-005ddf24) → [`005ddf28`](#insn-005ddf28)
- ブロック [`005ddf28`](#insn-005ddf28) 範囲 `[['005ddf28', '005ddf3b']]`
  - `CONDITIONAL_JUMP` [`005ddf38`](#insn-005ddf38) → [`005de314`](#insn-005de314)
  - `FALL_THROUGH` [`005ddf38`](#insn-005ddf38) → [`005ddf3c`](#insn-005ddf3c)
- ブロック [`005ddf3c`](#insn-005ddf3c) 範囲 `[['005ddf3c', '005ddf43']]`
  - `UNCONDITIONAL_JUMP` [`005ddf40`](#insn-005ddf40) → [`005ddf5c`](#insn-005ddf5c)
- ブロック [`005ddf44`](#insn-005ddf44) 範囲 `[['005ddf44', '005ddf57']]`
  - `CONDITIONAL_JUMP` [`005ddf54`](#insn-005ddf54) → [`005de314`](#insn-005de314)
  - `FALL_THROUGH` [`005ddf54`](#insn-005ddf54) → [`005ddf58`](#insn-005ddf58)
- ブロック [`005ddf58`](#insn-005ddf58) 範囲 `[['005ddf58', '005ddf5b']]`
  - `FALL_THROUGH` [`005ddf58`](#insn-005ddf58) → [`005ddf5c`](#insn-005ddf5c)
- ブロック [`005ddf5c`](#insn-005ddf5c) 範囲 `[['005ddf5c', '005ddf5f']]`
  - `FALL_THROUGH` [`005ddf5c`](#insn-005ddf5c) → [`005ddf60`](#insn-005ddf60)
- ブロック [`005ddf60`](#insn-005ddf60) 範囲 `[['005ddf60', '005ddf77']]`
- ブロック [`005ddf78`](#insn-005ddf78) 範囲 `[['005ddf78', '005ddfa7']]`
  - `FALL_THROUGH` [`005ddfa4`](#insn-005ddfa4) → [`005ddfa8`](#insn-005ddfa8)
- ブロック [`005ddfa8`](#insn-005ddfa8) 範囲 `[['005ddfa8', '005ddfbb']]`
  - `FALL_THROUGH` [`005ddfb8`](#insn-005ddfb8) → [`005ddfbc`](#insn-005ddfbc)
- ブロック [`005ddfbc`](#insn-005ddfbc) 範囲 `[['005ddfbc', '005ddfeb']]`
  - `CONDITIONAL_JUMP` [`005ddfe8`](#insn-005ddfe8) → [`005de0b8`](#insn-005de0b8)
  - `FALL_THROUGH` [`005ddfe8`](#insn-005ddfe8) → [`005ddfec`](#insn-005ddfec)
- ブロック [`005ddfec`](#insn-005ddfec) 範囲 `[['005ddfec', '005ddff3']]`
  - `FALL_THROUGH` [`005ddff0`](#insn-005ddff0) → [`005ddff4`](#insn-005ddff4)
- ブロック [`005ddff4`](#insn-005ddff4) 範囲 `[['005ddff4', '005de017']]`
  - `FALL_THROUGH` [`005de014`](#insn-005de014) → [`005de018`](#insn-005de018)
- ブロック [`005de018`](#insn-005de018) 範囲 `[['005de018', '005de027']]`
  - `FALL_THROUGH` [`005de024`](#insn-005de024) → [`005de028`](#insn-005de028)
- ブロック [`005de028`](#insn-005de028) 範囲 `[['005de028', '005de037']]`
  - `CONDITIONAL_JUMP` [`005de034`](#insn-005de034) → [`005de040`](#insn-005de040)
  - `FALL_THROUGH` [`005de034`](#insn-005de034) → [`005de038`](#insn-005de038)
- ブロック [`005de038`](#insn-005de038) 範囲 `[['005de038', '005de03f']]`
  - `FALL_THROUGH` [`005de03c`](#insn-005de03c) → [`005de040`](#insn-005de040)
- ブロック [`005de040`](#insn-005de040) 範囲 `[['005de040', '005de04f']]`
  - `FALL_THROUGH` [`005de04c`](#insn-005de04c) → [`005de050`](#insn-005de050)
- ブロック [`005de050`](#insn-005de050) 範囲 `[['005de050', '005de05b']]`
  - `CONDITIONAL_JUMP` [`005de058`](#insn-005de058) → [`005de064`](#insn-005de064)
  - `FALL_THROUGH` [`005de058`](#insn-005de058) → [`005de05c`](#insn-005de05c)
- ブロック [`005de05c`](#insn-005de05c) 範囲 `[['005de05c', '005de063']]`
  - `FALL_THROUGH` [`005de060`](#insn-005de060) → [`005de064`](#insn-005de064)
- ブロック [`005de064`](#insn-005de064) 範囲 `[['005de064', '005de06b']]`
  - `CONDITIONAL_JUMP` [`005de068`](#insn-005de068) → [`005de074`](#insn-005de074)
  - `FALL_THROUGH` [`005de068`](#insn-005de068) → [`005de06c`](#insn-005de06c)
- ブロック [`005de06c`](#insn-005de06c) 範囲 `[['005de06c', '005de073']]`
  - `FALL_THROUGH` [`005de070`](#insn-005de070) → [`005de074`](#insn-005de074)
- ブロック [`005de074`](#insn-005de074) 範囲 `[['005de074', '005de0b7']]`
  - `UNCONDITIONAL_JUMP` [`005de0b4`](#insn-005de0b4) → [`005de1c0`](#insn-005de1c0)
- ブロック [`005de0b8`](#insn-005de0b8) 範囲 `[['005de0b8', '005de0cf']]`
  - `FALL_THROUGH` [`005de0cc`](#insn-005de0cc) → [`005de0d0`](#insn-005de0d0)
- ブロック [`005de0d0`](#insn-005de0d0) 範囲 `[['005de0d0', '005de0e3']]`
  - `FALL_THROUGH` [`005de0e0`](#insn-005de0e0) → [`005de0e4`](#insn-005de0e4)
- ブロック [`005de0e4`](#insn-005de0e4) 範囲 `[['005de0e4', '005de11b']]`
  - `FALL_THROUGH` [`005de118`](#insn-005de118) → [`005de11c`](#insn-005de11c)
- ブロック [`005de11c`](#insn-005de11c) 範囲 `[['005de11c', '005de123']]`
  - `FALL_THROUGH` [`005de120`](#insn-005de120) → [`005de124`](#insn-005de124)
- ブロック [`005de124`](#insn-005de124) 範囲 `[['005de124', '005de137']]`
  - `CONDITIONAL_JUMP` [`005de134`](#insn-005de134) → [`005de140`](#insn-005de140)
  - `FALL_THROUGH` [`005de134`](#insn-005de134) → [`005de138`](#insn-005de138)
- ブロック [`005de138`](#insn-005de138) 範囲 `[['005de138', '005de13b']]`
  - `FALL_THROUGH` [`005de138`](#insn-005de138) → [`005de13c`](#insn-005de13c)
- ブロック [`005de13c`](#insn-005de13c) 範囲 `[['005de13c', '005de13f']]`
  - `FALL_THROUGH` [`005de13c`](#insn-005de13c) → [`005de140`](#insn-005de140)
- ブロック [`005de140`](#insn-005de140) 範囲 `[['005de140', '005de15b']]`
  - `CONDITIONAL_JUMP` [`005de158`](#insn-005de158) → [`005de228`](#insn-005de228)
  - `FALL_THROUGH` [`005de158`](#insn-005de158) → [`005de15c`](#insn-005de15c)
- ブロック [`005de15c`](#insn-005de15c) 範囲 `[['005de15c', '005de15f']]`
  - `FALL_THROUGH` [`005de15c`](#insn-005de15c) → [`005de160`](#insn-005de160)
- ブロック [`005de160`](#insn-005de160) 範囲 `[['005de160', '005de163']]`
  - `CONDITIONAL_JUMP` [`005de160`](#insn-005de160) → [`005de238`](#insn-005de238)
  - `FALL_THROUGH` [`005de160`](#insn-005de160) → [`005de164`](#insn-005de164)
- ブロック [`005de164`](#insn-005de164) 範囲 `[['005de164', '005de16b']]`
  - `CONDITIONAL_JUMP` [`005de168`](#insn-005de168) → [`005de174`](#insn-005de174)
  - `FALL_THROUGH` [`005de168`](#insn-005de168) → [`005de16c`](#insn-005de16c)
- ブロック [`005de16c`](#insn-005de16c) 範囲 `[['005de16c', '005de16f']]`
  - `FALL_THROUGH` [`005de16c`](#insn-005de16c) → [`005de170`](#insn-005de170)
- ブロック [`005de170`](#insn-005de170) 範囲 `[['005de170', '005de173']]`
  - `FALL_THROUGH` [`005de170`](#insn-005de170) → [`005de174`](#insn-005de174)
- ブロック [`005de174`](#insn-005de174) 範囲 `[['005de174', '005de193']]`
  - `FALL_THROUGH` [`005de190`](#insn-005de190) → [`005de194`](#insn-005de194)
- ブロック [`005de194`](#insn-005de194) 範囲 `[['005de194', '005de1bb']]`
  - `FALL_THROUGH` [`005de1b8`](#insn-005de1b8) → [`005de1bc`](#insn-005de1bc)
- ブロック [`005de1bc`](#insn-005de1bc) 範囲 `[['005de1bc', '005de1bf']]`
  - `FALL_THROUGH` [`005de1bc`](#insn-005de1bc) → [`005de1c0`](#insn-005de1c0)
- ブロック [`005de1c0`](#insn-005de1c0) 範囲 `[['005de1c0', '005de1cf']]`
  - `CONDITIONAL_JUMP` [`005de1cc`](#insn-005de1cc) → [`005de1dc`](#insn-005de1dc)
  - `FALL_THROUGH` [`005de1cc`](#insn-005de1cc) → [`005de1d0`](#insn-005de1d0)
- ブロック [`005de1d0`](#insn-005de1d0) 範囲 `[['005de1d0', '005de1d3']]`
  - `CONDITIONAL_JUMP` [`005de1d0`](#insn-005de1d0) → [`005de1f0`](#insn-005de1f0)
  - `FALL_THROUGH` [`005de1d0`](#insn-005de1d0) → [`005de1d4`](#insn-005de1d4)
- ブロック [`005de1d4`](#insn-005de1d4) 範囲 `[['005de1d4', '005de1db']]`
  - `UNCONDITIONAL_JUMP` [`005de1d8`](#insn-005de1d8) → [`005de1e4`](#insn-005de1e4)
- ブロック [`005de1dc`](#insn-005de1dc) 範囲 `[['005de1dc', '005de1e3']]`
  - `FALL_THROUGH` [`005de1e0`](#insn-005de1e0) → [`005de1e4`](#insn-005de1e4)
- ブロック [`005de1e4`](#insn-005de1e4) 範囲 `[['005de1e4', '005de1ef']]`
  - `FALL_THROUGH` [`005de1ec`](#insn-005de1ec) → [`005de1f0`](#insn-005de1f0)
- ブロック [`005de1f0`](#insn-005de1f0) 範囲 `[['005de1f0', '005de1f7']]`
  - `CONDITIONAL_JUMP` [`005de1f4`](#insn-005de1f4) → [`005de200`](#insn-005de200)
  - `FALL_THROUGH` [`005de1f4`](#insn-005de1f4) → [`005de1f8`](#insn-005de1f8)
- ブロック [`005de1f8`](#insn-005de1f8) 範囲 `[['005de1f8', '005de1ff']]`
  - `FALL_THROUGH` [`005de1fc`](#insn-005de1fc) → [`005de200`](#insn-005de200)
- ブロック [`005de200`](#insn-005de200) 範囲 `[['005de200', '005de20f']]`
  - `CONDITIONAL_JUMP` [`005de20c`](#insn-005de20c) → [`005de314`](#insn-005de314)
  - `FALL_THROUGH` [`005de20c`](#insn-005de20c) → [`005de210`](#insn-005de210)
- ブロック [`005de210`](#insn-005de210) 範囲 `[['005de210', '005de227']]`
- ブロック [`005de228`](#insn-005de228) 範囲 `[['005de228', '005de22b']]`
  - `FALL_THROUGH` [`005de228`](#insn-005de228) → [`005de22c`](#insn-005de22c)
- ブロック [`005de22c`](#insn-005de22c) 範囲 `[['005de22c', '005de237']]`
  - `CONDITIONAL_JUMP` [`005de234`](#insn-005de234) → [`005de164`](#insn-005de164)
  - `FALL_THROUGH` [`005de234`](#insn-005de234) → [`005de238`](#insn-005de238)
- ブロック [`005de238`](#insn-005de238) 範囲 `[['005de238', '005de247']]`
  - `CONDITIONAL_JUMP` [`005de244`](#insn-005de244) → [`005de16c`](#insn-005de16c)
  - `FALL_THROUGH` [`005de244`](#insn-005de244) → [`005de248`](#insn-005de248)
- ブロック [`005de248`](#insn-005de248) 範囲 `[['005de248', '005de24b']]`
  - `UNCONDITIONAL_JUMP` [`005de248`](#insn-005de248) → [`005de174`](#insn-005de174)
- ブロック [`005de314`](#insn-005de314) 範囲 `[['005de314', '005de317']]`

## 命令位置別の参照

- [`005ddef0`](#insn-005ddef0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddef4`](#insn-005ddef4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddef8`](#insn-005ddef8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddefc`](#insn-005ddefc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf0c`](#insn-005ddf0c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf18`](#insn-005ddf18) → [`005ddf78`](#insn-005ddf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf20`](#insn-005ddf20) → [`005ddf44`](#insn-005ddf44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf24`](#insn-005ddf24) → [`005de200`](#insn-005de200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf28`](#insn-005ddf28) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`005ddf30`](#insn-005ddf30) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf38`](#insn-005ddf38) → [`005de314`](#insn-005de314) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf40`](#insn-005ddf40) → [`005ddf5c`](#insn-005ddf5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf44`](#insn-005ddf44) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`005ddf4c`](#insn-005ddf4c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf54`](#insn-005ddf54) → [`005de314`](#insn-005de314) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf60`](#insn-005ddf60) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf64`](#insn-005ddf64) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf68`](#insn-005ddf68) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf6c`](#insn-005ddf6c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddf74`](#insn-005ddf74) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`005ddf80`](#insn-005ddf80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005ddfa8`](#insn-005ddfa8) → [`00689c00`](../00689/00689c00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00689c00` · 推定シンボル `None` · 推定型 `None`
- [`005ddfb0`](#insn-005ddfb0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005ddfbc`](#insn-005ddfbc) → [`00689a60`](../00689/00689a60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00689a60` · 推定シンボル `None` · 推定型 `None`
- [`005ddfc4`](#insn-005ddfc4) → [`00687274`](../00687/00687274.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00687274` · 推定シンボル `None` · 推定型 `None`
- [`005ddfcc`](#insn-005ddfcc) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddfd0`](#insn-005ddfd0) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddfd4`](#insn-005ddfd4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005ddfe0`](#insn-005ddfe0) → [`00b40ae4`](../00b40/00b40ae4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b40ae4` · 推定シンボル `None` · 推定型 `None`
- [`005ddfe8`](#insn-005ddfe8) → [`005de0b8`](#insn-005de0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ddff8`](#insn-005ddff8) → `002b5de1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005ddffc`](#insn-005ddffc) → `002b5de6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005de000`](#insn-005de000) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de004`](#insn-005de004) → `Stack[-0xc2]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de008`](#insn-005de008) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de00c`](#insn-005de00c) → `Stack[-0xca]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de018`](#insn-005de018) → [`0048f3f4`](../0048f/0048f3f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048f3f4` · 推定シンボル `None` · 推定型 `None`
- [`005de02c`](#insn-005de02c) → [`0044a494`](../0044a/0044a494.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044a494` · 推定シンボル `None` · 推定型 `None`
- [`005de030`](#insn-005de030) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de034`](#insn-005de034) → [`005de040`](#insn-005de040) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de038`](#insn-005de038) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de03c`](#insn-005de03c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de040`](#insn-005de040) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de044`](#insn-005de044) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de048`](#insn-005de048) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de04c`](#insn-005de04c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de050`](#insn-005de050) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de054`](#insn-005de054) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de058`](#insn-005de058) → [`005de064`](#insn-005de064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de05c`](#insn-005de05c) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de060`](#insn-005de060) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de064`](#insn-005de064) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de068`](#insn-005de068) → [`005de074`](#insn-005de074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de06c`](#insn-005de06c) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de070`](#insn-005de070) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de074`](#insn-005de074) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005de084`](#insn-005de084) → `00c76348`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005de084`](#insn-005de084) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de08c`](#insn-005de08c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0a8`](#insn-005de0a8) → [`008be814`](../008be/008be814.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008be814` · 推定シンボル `None` · 推定型 `None`
- [`005de0b0`](#insn-005de0b0) → [`008bd3a4`](../008bd/008bd3a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bd3a4` · 推定シンボル `None` · 推定型 `None`
- [`005de0b4`](#insn-005de0b4) → [`005de1c0`](#insn-005de1c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0c4`](#insn-005de0c4) → `002b1a5b`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005de0c8`](#insn-005de0c8) → `002b1a62`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005de0cc`](#insn-005de0cc) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0d0`](#insn-005de0d0) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0d4`](#insn-005de0d4) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0d8`](#insn-005de0d8) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de0e4`](#insn-005de0e4) → [`0048f3f4`](../0048f/0048f3f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048f3f4` · 推定シンボル `None` · 推定型 `None`
- [`005de0f0`](#insn-005de0f0) → [`006873e8`](../00687/006873e8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006873e8` · 推定シンボル `None` · 推定型 `None`
- [`005de0f4`](#insn-005de0f4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005de100`](#insn-005de100) → [`00b40ae4`](../00b40/00b40ae4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b40ae4` · 推定シンボル `None` · 推定型 `None`
- [`005de108`](#insn-005de108) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005de114`](#insn-005de114) → [`00b40ae4`](../00b40/00b40ae4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b40ae4` · 推定シンボル `None` · 推定型 `None`
- [`005de12c`](#insn-005de12c) → [`005de340`](../005de/005de340.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005de340` · 推定シンボル `None` · 推定型 `None`
- [`005de130`](#insn-005de130) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de134`](#insn-005de134) → [`005de140`](#insn-005de140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de138`](#insn-005de138) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de13c`](#insn-005de13c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de140`](#insn-005de140) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de144`](#insn-005de144) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de148`](#insn-005de148) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de14c`](#insn-005de14c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de150`](#insn-005de150) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de154`](#insn-005de154) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de158`](#insn-005de158) → [`005de228`](#insn-005de228) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de15c`](#insn-005de15c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de160`](#insn-005de160) → [`005de238`](#insn-005de238) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de164`](#insn-005de164) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de168`](#insn-005de168) → [`005de174`](#insn-005de174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de16c`](#insn-005de16c) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de170`](#insn-005de170) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de174`](#insn-005de174) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005de180`](#insn-005de180) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de184`](#insn-005de184) → `00c763c8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005de184`](#insn-005de184) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de18c`](#insn-005de18c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de198`](#insn-005de198) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1b4`](#insn-005de1b4) → [`008bec38`](../008be/008bec38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bec38` · 推定シンボル `None` · 推定型 `None`
- [`005de1bc`](#insn-005de1bc) → [`008bd3a4`](../008bd/008bd3a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bd3a4` · 推定シンボル `None` · 推定型 `None`
- [`005de1c0`](#insn-005de1c0) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1cc`](#insn-005de1cc) → [`005de1dc`](#insn-005de1dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1d0`](#insn-005de1d0) → [`005de1f0`](#insn-005de1f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1d8`](#insn-005de1d8) → [`005de1e4`](#insn-005de1e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1e4`](#insn-005de1e4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1e8`](#insn-005de1e8) → `00c76368`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`005de1e8`](#insn-005de1e8) → `00c76370`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005de1ec`](#insn-005de1ec) → [`005de4c4`](../005de/005de4c4.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `005de4c4` · 推定シンボル `None` · 推定型 `None`
- [`005de1ec`](#insn-005de1ec) → [`005de4c8`](../005de/005de4c8.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `005de4c8` · 推定シンボル `None` · 推定型 `None`
- [`005de1f0`](#insn-005de1f0) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1f4`](#insn-005de1f4) → [`005de200`](#insn-005de200) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1f8`](#insn-005de1f8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de1fc`](#insn-005de1fc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de204`](#insn-005de204) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de20c`](#insn-005de20c) → [`005de314`](#insn-005de314) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de210`](#insn-005de210) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de214`](#insn-005de214) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de218`](#insn-005de218) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de21c`](#insn-005de21c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de228`](#insn-005de228) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de22c`](#insn-005de22c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de230`](#insn-005de230) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de234`](#insn-005de234) → [`005de164`](#insn-005de164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de238`](#insn-005de238) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de23c`](#insn-005de23c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005de240`](#insn-005de240) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de244`](#insn-005de244) → [`005de16c`](#insn-005de16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de248`](#insn-005de248) → [`005de174`](#insn-005de174) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005de314`](#insn-005de314) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005ddef0`](#insn-005ddef0)

~~~json
{
  "source": "005ddef0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddef4`](#insn-005ddef4)

~~~json
{
  "source": "005ddef4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddef8`](#insn-005ddef8)

~~~json
{
  "source": "005ddef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddefc`](#insn-005ddefc)

~~~json
{
  "source": "005ddefc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf0c`](#insn-005ddf0c)

~~~json
{
  "source": "005ddf0c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf18`](#insn-005ddf18)

~~~json
{
  "source": "005ddf18",
  "target": "005ddf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf20`](#insn-005ddf20)

~~~json
{
  "source": "005ddf20",
  "target": "005ddf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf24`](#insn-005ddf24)

~~~json
{
  "source": "005ddf24",
  "target": "005de200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf28`](#insn-005ddf28)

~~~json
{
  "source": "005ddf28",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddf30`](#insn-005ddf30)

~~~json
{
  "source": "005ddf30",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf38`](#insn-005ddf38)

~~~json
{
  "source": "005ddf38",
  "target": "005de314",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf40`](#insn-005ddf40)

~~~json
{
  "source": "005ddf40",
  "target": "005ddf5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf44`](#insn-005ddf44)

~~~json
{
  "source": "005ddf44",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddf4c`](#insn-005ddf4c)

~~~json
{
  "source": "005ddf4c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf54`](#insn-005ddf54)

~~~json
{
  "source": "005ddf54",
  "target": "005de314",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf60`](#insn-005ddf60)

~~~json
{
  "source": "005ddf60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf64`](#insn-005ddf64)

~~~json
{
  "source": "005ddf64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf68`](#insn-005ddf68)

~~~json
{
  "source": "005ddf68",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf6c`](#insn-005ddf6c)

~~~json
{
  "source": "005ddf6c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddf74`](#insn-005ddf74)

~~~json
{
  "source": "005ddf74",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddf80`](#insn-005ddf80)

~~~json
{
  "source": "005ddf80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfa8`](#insn-005ddfa8)

~~~json
{
  "source": "005ddfa8",
  "target": "00689c00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfb0`](#insn-005ddfb0)

~~~json
{
  "source": "005ddfb0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfbc`](#insn-005ddfbc)

~~~json
{
  "source": "005ddfbc",
  "target": "00689a60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfc4`](#insn-005ddfc4)

~~~json
{
  "source": "005ddfc4",
  "target": "00687274",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfcc`](#insn-005ddfcc)

~~~json
{
  "source": "005ddfcc",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddfd0`](#insn-005ddfd0)

~~~json
{
  "source": "005ddfd0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddfd4`](#insn-005ddfd4)

~~~json
{
  "source": "005ddfd4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfe0`](#insn-005ddfe0)

~~~json
{
  "source": "005ddfe0",
  "target": "00b40ae4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ddfe8`](#insn-005ddfe8)

~~~json
{
  "source": "005ddfe8",
  "target": "005de0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ddff8`](#insn-005ddff8)

~~~json
{
  "source": "005ddff8",
  "target": "002b5de1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5de1",
  "offset": 0,
  "size": 14,
  "datatype": "string",
  "bytes": "72656c656173655f6572726f7200",
  "capture_start": "002b5de1",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005ddffc`](#insn-005ddffc)

~~~json
{
  "source": "005ddffc",
  "target": "002b5de6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5de1",
  "offset": 5,
  "size": 14,
  "datatype": "string",
  "bytes": "72656c656173655f6572726f7200",
  "capture_start": "002b5de1",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005de000`](#insn-005de000)

~~~json
{
  "source": "005de000",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de004`](#insn-005de004)

~~~json
{
  "source": "005de004",
  "target": "Stack[-0xc2]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de008`](#insn-005de008)

~~~json
{
  "source": "005de008",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de00c`](#insn-005de00c)

~~~json
{
  "source": "005de00c",
  "target": "Stack[-0xca]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de018`](#insn-005de018)

~~~json
{
  "source": "005de018",
  "target": "0048f3f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de02c`](#insn-005de02c)

~~~json
{
  "source": "005de02c",
  "target": "0044a494",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de030`](#insn-005de030)

~~~json
{
  "source": "005de030",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de034`](#insn-005de034)

~~~json
{
  "source": "005de034",
  "target": "005de040",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de038`](#insn-005de038)

~~~json
{
  "source": "005de038",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de03c`](#insn-005de03c)

~~~json
{
  "source": "005de03c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de040`](#insn-005de040)

~~~json
{
  "source": "005de040",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de044`](#insn-005de044)

~~~json
{
  "source": "005de044",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de048`](#insn-005de048)

~~~json
{
  "source": "005de048",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de04c`](#insn-005de04c)

~~~json
{
  "source": "005de04c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de050`](#insn-005de050)

~~~json
{
  "source": "005de050",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de054`](#insn-005de054)

~~~json
{
  "source": "005de054",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de058`](#insn-005de058)

~~~json
{
  "source": "005de058",
  "target": "005de064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de05c`](#insn-005de05c)

~~~json
{
  "source": "005de05c",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de060`](#insn-005de060)

~~~json
{
  "source": "005de060",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de064`](#insn-005de064)

~~~json
{
  "source": "005de064",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de068`](#insn-005de068)

~~~json
{
  "source": "005de068",
  "target": "005de074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de06c`](#insn-005de06c)

~~~json
{
  "source": "005de06c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de070`](#insn-005de070)

~~~json
{
  "source": "005de070",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de074`](#insn-005de074)

~~~json
{
  "source": "005de074",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de084`](#insn-005de084)

~~~json
{
  "source": "005de084",
  "target": "00c76348",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c76348",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005de084`](#insn-005de084)

~~~json
{
  "source": "005de084",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de08c`](#insn-005de08c)

~~~json
{
  "source": "005de08c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0a8`](#insn-005de0a8)

~~~json
{
  "source": "005de0a8",
  "target": "008be814",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de0b0`](#insn-005de0b0)

~~~json
{
  "source": "005de0b0",
  "target": "008bd3a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de0b4`](#insn-005de0b4)

~~~json
{
  "source": "005de0b4",
  "target": "005de1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0c4`](#insn-005de0c4)

~~~json
{
  "source": "005de0c4",
  "target": "002b1a5b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1a5b",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "72656c656173655f636f6e6669726d00",
  "capture_start": "002b1a5b",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005de0c8`](#insn-005de0c8)

~~~json
{
  "source": "005de0c8",
  "target": "002b1a62",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1a5b",
  "offset": 7,
  "size": 16,
  "datatype": "string",
  "bytes": "72656c656173655f636f6e6669726d00",
  "capture_start": "002b1a5b",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005de0cc`](#insn-005de0cc)

~~~json
{
  "source": "005de0cc",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0d0`](#insn-005de0d0)

~~~json
{
  "source": "005de0d0",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0d4`](#insn-005de0d4)

~~~json
{
  "source": "005de0d4",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0d8`](#insn-005de0d8)

~~~json
{
  "source": "005de0d8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de0e4`](#insn-005de0e4)

~~~json
{
  "source": "005de0e4",
  "target": "0048f3f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de0f0`](#insn-005de0f0)

~~~json
{
  "source": "005de0f0",
  "target": "006873e8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de0f4`](#insn-005de0f4)

~~~json
{
  "source": "005de0f4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de100`](#insn-005de100)

~~~json
{
  "source": "005de100",
  "target": "00b40ae4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de108`](#insn-005de108)

~~~json
{
  "source": "005de108",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de114`](#insn-005de114)

~~~json
{
  "source": "005de114",
  "target": "00b40ae4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de12c`](#insn-005de12c)

~~~json
{
  "source": "005de12c",
  "target": "005de340",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de130`](#insn-005de130)

~~~json
{
  "source": "005de130",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de134`](#insn-005de134)

~~~json
{
  "source": "005de134",
  "target": "005de140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de138`](#insn-005de138)

~~~json
{
  "source": "005de138",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de13c`](#insn-005de13c)

~~~json
{
  "source": "005de13c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de140`](#insn-005de140)

~~~json
{
  "source": "005de140",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de144`](#insn-005de144)

~~~json
{
  "source": "005de144",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de148`](#insn-005de148)

~~~json
{
  "source": "005de148",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de14c`](#insn-005de14c)

~~~json
{
  "source": "005de14c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de150`](#insn-005de150)

~~~json
{
  "source": "005de150",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de154`](#insn-005de154)

~~~json
{
  "source": "005de154",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de158`](#insn-005de158)

~~~json
{
  "source": "005de158",
  "target": "005de228",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de15c`](#insn-005de15c)

~~~json
{
  "source": "005de15c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de160`](#insn-005de160)

~~~json
{
  "source": "005de160",
  "target": "005de238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de164`](#insn-005de164)

~~~json
{
  "source": "005de164",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de168`](#insn-005de168)

~~~json
{
  "source": "005de168",
  "target": "005de174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de16c`](#insn-005de16c)

~~~json
{
  "source": "005de16c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de170`](#insn-005de170)

~~~json
{
  "source": "005de170",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de174`](#insn-005de174)

~~~json
{
  "source": "005de174",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de180`](#insn-005de180)

~~~json
{
  "source": "005de180",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de184`](#insn-005de184)

~~~json
{
  "source": "005de184",
  "target": "00c763c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c763c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005de184`](#insn-005de184)

~~~json
{
  "source": "005de184",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de18c`](#insn-005de18c)

~~~json
{
  "source": "005de18c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de198`](#insn-005de198)

~~~json
{
  "source": "005de198",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1b4`](#insn-005de1b4)

~~~json
{
  "source": "005de1b4",
  "target": "008bec38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de1bc`](#insn-005de1bc)

~~~json
{
  "source": "005de1bc",
  "target": "008bd3a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de1c0`](#insn-005de1c0)

~~~json
{
  "source": "005de1c0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1cc`](#insn-005de1cc)

~~~json
{
  "source": "005de1cc",
  "target": "005de1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1d0`](#insn-005de1d0)

~~~json
{
  "source": "005de1d0",
  "target": "005de1f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1d8`](#insn-005de1d8)

~~~json
{
  "source": "005de1d8",
  "target": "005de1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1e4`](#insn-005de1e4)

~~~json
{
  "source": "005de1e4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1e8`](#insn-005de1e8)

~~~json
{
  "source": "005de1e8",
  "target": "00c76368",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c76368",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005de1e8`](#insn-005de1e8)

~~~json
{
  "source": "005de1e8",
  "target": "00c76370",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c76370",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005de1ec`](#insn-005de1ec)

~~~json
{
  "source": "005de1ec",
  "target": "005de4c4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de1ec`](#insn-005de1ec)

~~~json
{
  "source": "005de1ec",
  "target": "005de4c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de1f0`](#insn-005de1f0)

~~~json
{
  "source": "005de1f0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1f4`](#insn-005de1f4)

~~~json
{
  "source": "005de1f4",
  "target": "005de200",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1f8`](#insn-005de1f8)

~~~json
{
  "source": "005de1f8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de1fc`](#insn-005de1fc)

~~~json
{
  "source": "005de1fc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de204`](#insn-005de204)

~~~json
{
  "source": "005de204",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de20c`](#insn-005de20c)

~~~json
{
  "source": "005de20c",
  "target": "005de314",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de210`](#insn-005de210)

~~~json
{
  "source": "005de210",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de214`](#insn-005de214)

~~~json
{
  "source": "005de214",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de218`](#insn-005de218)

~~~json
{
  "source": "005de218",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de21c`](#insn-005de21c)

~~~json
{
  "source": "005de21c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de228`](#insn-005de228)

~~~json
{
  "source": "005de228",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de22c`](#insn-005de22c)

~~~json
{
  "source": "005de22c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de230`](#insn-005de230)

~~~json
{
  "source": "005de230",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de234`](#insn-005de234)

~~~json
{
  "source": "005de234",
  "target": "005de164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de238`](#insn-005de238)

~~~json
{
  "source": "005de238",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de23c`](#insn-005de23c)

~~~json
{
  "source": "005de23c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005de240`](#insn-005de240)

~~~json
{
  "source": "005de240",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de244`](#insn-005de244)

~~~json
{
  "source": "005de244",
  "target": "005de16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de248`](#insn-005de248)

~~~json
{
  "source": "005de248",
  "target": "005de174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005de314`](#insn-005de314)

~~~json
{
  "source": "005de314",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

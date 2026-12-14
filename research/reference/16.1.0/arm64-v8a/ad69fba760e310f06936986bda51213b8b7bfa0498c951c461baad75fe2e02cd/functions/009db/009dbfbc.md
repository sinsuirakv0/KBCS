# 009dbfbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0123.md#review-a940ed65f06ab5e88f87126982543124)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009dbfbc",
  "name": "FUN_009dbfbc",
  "size": 1060,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c183c947c6b3aa5651182b7cbfd788f15c515903e2030e10f1957ae131d1fe2f",
  "source_text_sha256": "c183c947c6b3aa5651182b7cbfd788f15c515903e2030e10f1957ae131d1fe2f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009dbfbc",
        "009dc3db"
      ],
      [
        "009dc424",
        "009dc427"
      ]
    ],
    "bytes_sha256": "3cb143ac20b593067ffcb90a43e9f551444b4496ba6f9925532e499dacae6030",
    "instruction_count": 265,
    "instruction_bytes": 1060,
    "body_bytes": 1060,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [008552c8](../00855/008552c8.md)

## 呼び出し先

- [00480bac](../00480/00480bac.md)
- [006779fc](../00677/006779fc.md)
- [006d3d40](../006d3/006d3d40.md)
- [007587a4](../00758/007587a4.md)
- [00805e34](../00805/00805e34.md)
- [008062d4](../00806/008062d4.md)
- [00806424](../00806/00806424.md)
- [009da134](../009da/009da134.md)
- [009dc428](../009dc/009dc428.md)
- [009ddd08](../009dd/009ddd08.md)
- [00a1ec60](../00a1e/00a1ec60.md)
- [00a691cc](../00a69/00a691cc.md)
- [00a6920c](../00a69/00a6920c.md)
- [00a6d5a0](../00a6d/00a6d5a0.md)
- [00a6ed60](../00a6e/00a6ed60.md)
- [00a6ef90](../00a6e/00a6ef90.md)
- [00a6f294](../00a6f/00a6f294.md)
- [00a96020](../00a96/00a96020.md)
- [00c58950](../00c58/00c58950.md)
- [00c5ca80](../00c5c/00c5ca80.md)
- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)
- [00c5cad0](../00c5c/00c5cad0.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5d260](../00c5d/00c5d260.md)

## 関連文字列（未確認候補）

~~~text
"5.imgcut"
"img015.imgcut"
"img015.png"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6562 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_009dbfbc(long param_1)

{
  byte *pbVar1;
  long lVar2;
  long *plVar3;
  undefined4 uVar4;
  int iVar5;
  ulong uVar6;
  long lVar7;
  long lVar8;
  undefined8 uVar9;
  long *plVar10;
  byte local_90;
  undefined5 local_8f;
  char acStack_8a [3];
  char acStack_87 [5];
  undefined1 local_82;
  void *local_80;
  byte local_78;
  char local_77 [8];
  undefined2 local_6f;
  undefined1 local_6d;
  void *local_68;
  undefined8 local_60;
  long *plStack_58;
  long local_48;
  
  lVar2 = tpidr_el0;
  local_48 = *(long *)(lVar2 + 0x28);
  pbVar1 = BYTE_ARRAY_003627dd + param_1 + 0x1b;
  FUN_00a96020();
                    /* catch() { ... } // from try @ 009dbf88 with catch @ 009dbff8 */
  *(undefined1 *)((long)&QWORD_00362c0c + param_1) = 0;
  *(undefined1 *)((long)&DWORD_0035c560 + param_1) = 1;
  *(undefined4 *)((long)&QWORD_0035c564 + param_1 + 4) = 1;
  FUN_006779fc(param_1 + 0x13d8);
  FUN_00a1ec60(param_1);
  FUN_009dc428(param_1);
  uVar4 = FUN_00a691cc();
  FUN_00a6920c(param_1 + 0x361814,uVar4);
  uVar9 = *(undefined8 *)(param_1 + 0x8d0);
  uVar4 = FUN_008062d4(0);
  FUN_00a6ef90(uVar9,uVar4);
  uVar6 = FUN_00a6d5a0(*(undefined8 *)(param_1 + 0x8d0));
  if ((uVar6 & 1) != 0) {
    uVar9 = *(undefined8 *)(param_1 + 0x8d0);
    uVar4 = FUN_008062d4(0);
    FUN_00a6ed60(uVar9,uVar4);
    uVar9 = *(undefined8 *)(param_1 + 0x8d0);
    uVar4 = FUN_00806424();
    FUN_00a6f294(uVar9,uVar4);
  }
  plVar3 = DAT_00ca99e8;
  DAT_00ca99e8 = DAT_00ca99f8;
  DAT_00ca99f8 = plVar3;
  lVar7 = _Znwm(0x518);
  FUN_007587a4(lVar7,param_1);
  if (DAT_00ca99f8 == (long *)0x0) {
LAB_009dc0d4:
    DAT_00ca99f8 = (long *)lVar7;
    lVar8 = __dynamic_cast(DAT_00ca99f8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c6aaa8,
                           &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c7c658,0);
  }
  else {
    lVar8 = *DAT_00ca99f8;
                    /* try { // try from 009dc0c4 to 00adc153 has its CatchHandler @ 009dc0c4
                       catch() { ... } // from try @ 009dc0c4 with catch @ 009dc0c4
                       catch() { ... } // from try @ 009dc15c with catch @ 009dc0c4 */
    DAT_00ca99f8 = (long *)lVar7;
    (**(code **)(lVar8 + 8))();
    lVar8 = 0;
    lVar7 = (long)DAT_00ca99f8;
    if (DAT_00ca99f8 != (long *)0x0) goto LAB_009dc0d4;
  }
  if (((DAT_00ca9fb8 & 1) == 0) && (iVar5 = __cxa_guard_acquire(&DAT_00ca9fb8), iVar5 != 0)) {
    DAT_00ca9f88 = 0;
    DAT_00ca9f80 = &DAT_00ca9f88;
    DAT_00ca9fa8 = 0;
    DAT_00ca9fb0 = 0;
    DAT_00ca9fa0 = 0;
    DAT_00ca9f90 = 0;
    DAT_00ca9f98 = &DAT_00ca9fa0;
    __cxa_atexit(FUN_00481354,&DAT_00ca9f80,&PTR_LOOP_00c67be0);
    __cxa_guard_release(&DAT_00ca9fb8);
  }
  local_6d = 0;
  local_78 = 0x14;
  local_6f = 0x676e;
  local_90 = 0x1a;
  local_77[0] = s_img015_png_002b9f09[0];
  local_77[1] = s_img015_png_002b9f09[1];
  local_77[2] = s_img015_png_002b9f09[2];
  local_77[3] = s_img015_png_002b9f09[3];
  local_77[4] = s_img015_png_002b9f09[4];
  local_77[5] = s_img015_png_002b9f09[5];
  local_77[6] = s_img015_png_002b9f09[6];
  local_77[7] = s_img015_png_002b9f09[7];
  local_82 = 0;
  local_8f = _DAT_002be9a7;
  acStack_8a[0] = s_5_imgcut_002be9ac[0];
  acStack_8a[1] = s_5_imgcut_002be9ac[1];
  acStack_8a[2] = s_5_imgcut_002be9ac[2];
  acStack_87[0] = s_5_imgcut_002be9ac[3];
  acStack_87[1] = s_5_imgcut_002be9ac[4];
  acStack_87[2] = s_5_imgcut_002be9ac[5];
  acStack_87[3] = s_5_imgcut_002be9ac[6];
  acStack_87[4] = s_5_imgcut_002be9ac[7];
                    /* try { // try from 009dc154 to 00adc15b has its CatchHandler @ 009dc1c8 */
                    /* try { // try from 009dc15c to 00adc1db has its CatchHandler @ 009dc0c4 */
  FUN_00480bac(&local_60,&DAT_00ca9f80,&local_78,&local_90,0x2601);
  plVar3 = plStack_58;
  uVar9 = local_60;
  plVar10 = *(long **)(lVar8 + 0x230);
  local_60 = 0;
  plStack_58 = (long *)0x0;
  *(long **)(lVar8 + 0x230) = plVar3;
  *(undefined8 *)(lVar8 + 0x228) = uVar9;
  if ((plVar10 != (long *)0x0) && (lVar7 = FUN_00c58950(0xffffffffffffffff,plVar10 + 1), lVar7 == 0)
     ) {
    (**(code **)(*plVar10 + 0x10))(plVar10);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar10);
  }
  plVar3 = plStack_58;
  if ((plStack_58 != (long *)0x0) &&
     (lVar7 = FUN_00c58950(0xffffffffffffffff,plStack_58 + 1), lVar7 == 0)) {
                    /* catch() { ... } // from try @ 009dc154 with catch @ 009dc1c8 */
    (**(code **)(*plVar3 + 0x10))(plVar3);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
  }
  if ((local_90 & 1) != 0) {
    _ZdlPv(local_80);
  }
  if ((local_78 & 1) != 0) {
    _ZdlPv(local_68);
  }
  FUN_006d3d40(&DAT_004a2800 + param_1,(undefined8 *)(lVar8 + 0x228));
  iVar5 = *(int *)((long)&QWORD_0035de84 + param_1);
  pbVar1[0] = 0x26;
  pbVar1[1] = 7;
  pbVar1[2] = 0;
  pbVar1[3] = 0;
  if (iVar5 < 3) {
    *(int *)((long)&DWORD_003be160 + param_1) = iVar5;
LAB_009dc294:
    iVar5 = FUN_00805e34(0);
    if ((iVar5 == -2) || (iVar5 = FUN_00805e34(0), iVar5 == -0xc)) {
      iVar5 = *(int *)((long)&QWORD_0035de84 + param_1);
      uVar9 = 0;
    }
    else {
      iVar5 = FUN_00805e34(0);
      if ((iVar5 == -3) || (iVar5 = FUN_00805e34(0), iVar5 == -0xd)) {
        uVar9 = 1;
        iVar5 = *(int *)((long)&QWORD_0035de84 + param_1) + -4;
      }
      else {
        iVar5 = FUN_00805e34(0);
        if ((iVar5 == -7) || (iVar5 = FUN_00805e34(0), iVar5 == -0xe)) {
                    /* try { // try from 009dc368 to 00adc467 has its CatchHandler @ 009dc368
                       catch() { ... } // from try @ 009dc368 with catch @ 009dc368
                       catch() { ... } // from try @ 009dc4a8 with catch @ 009dc368 */
          uVar9 = 2;
          iVar5 = *(int *)((long)&QWORD_0035de84 + param_1) + -7;
        }
        else {
          uVar9 = 0;
          iVar5 = 0;
        }
      }
    }
    uVar6 = FUN_009ddd08(param_1,uVar9,iVar5,1,1,0,1);
    uVar9 = 0;
    if ((uVar6 & 1) == 0) goto LAB_009dc2e4;
  }
  else {
    *(undefined4 *)((long)&DWORD_003be160 + param_1) = 1;
    if (iVar5 != 3) goto LAB_009dc294;
    uVar6 = FUN_009ddd08(param_1,*(undefined4 *)((long)&QWORD_0036e9a8 + param_1),0,1,0,0,1);
    uVar9 = 0;
    if ((uVar6 & 1) == 0) goto LAB_009dc2e4;
    FUN_009da134(param_1,*(undefined4 *)(param_1 + 0x8bd3c),1);
  }
  uVar9 = 1;
LAB_009dc2e4:
  if (*(long *)(lVar2 + 0x28) == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(uVar9);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009dbfbc"></a> `009dbfbc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-009dbfc0"></a> `009dbfc0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009dbfc4"></a> `009dbfc4` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009dbfc8"></a> `009dbfc8` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009dbfcc"></a> `009dbfcc` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-009dbfd0"></a> `009dbfd0` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-009dbfd4"></a> `009dbfd4` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-009dbfd8"></a> `009dbfd8` | `09 88 4d 91` | add x9,x0,#0x362, LSL #12 | `FALL_THROUGH`
<a id="insn-009dbfdc"></a> `009dbfdc` | `0a 70 4d 91` | add x10,x0,#0x35c, LSL #12 | `FALL_THROUGH`
<a id="insn-009dbfe0"></a> `009dbfe0` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-009dbfe4"></a> `009dbfe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-009dbfe8"></a> `009dbfe8` | `37 e1 1f 91` | add x23,x9,#0x7f8 | `FALL_THROUGH`
<a id="insn-009dbfec"></a> `009dbfec` | `54 81 15 91` | add x20,x10,#0x560 | `FALL_THROUGH`
<a id="insn-009dbff0"></a> `009dbff0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009dbff4"></a> `009dbff4` | `0b e8 02 94` | bl 0x00a96020 | `UNCONDITIONAL_CALL`
<a id="insn-009dbff8"></a> `009dbff8` | `09 7b 82 52` | mov w9,#0x13d8 | `FALL_THROUGH`
<a id="insn-009dbffc"></a> `009dbffc` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-009dc000"></a> `009dc000` | `ff 52 10 39` | strb wzr,[x23, #0x414] | `FALL_THROUGH`
<a id="insn-009dc004"></a> `009dc004` | `60 02 09 8b` | add x0,x19,x9 | `FALL_THROUGH`
<a id="insn-009dc008"></a> `009dc008` | `88 02 00 39` | strb w8,[x20] | `FALL_THROUGH`
<a id="insn-009dc00c"></a> `009dc00c` | `88 0a 00 b9` | str w8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009dc010"></a> `009dc010` | `7b 6e f2 97` | bl 0x006779fc | `UNCONDITIONAL_CALL`
<a id="insn-009dc014"></a> `009dc014` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc018"></a> `009dc018` | `12 0b 01 94` | bl 0x00a1ec60 | `UNCONDITIONAL_CALL`
<a id="insn-009dc01c"></a> `009dc01c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc020"></a> `009dc020` | `02 01 00 94` | bl 0x009dc428 | `UNCONDITIONAL_CALL`
<a id="insn-009dc024"></a> `009dc024` | `6a 34 02 94` | bl 0x00a691cc | `UNCONDITIONAL_CALL`
<a id="insn-009dc028"></a> `009dc028` | `68 86 4d 91` | add x8,x19,#0x361, LSL #12 | `FALL_THROUGH`
<a id="insn-009dc02c"></a> `009dc02c` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-009dc030"></a> `009dc030` | `00 51 20 91` | add x0,x8,#0x814 | `FALL_THROUGH`
<a id="insn-009dc034"></a> `009dc034` | `76 34 02 94` | bl 0x00a6920c | `UNCONDITIONAL_CALL`
<a id="insn-009dc038"></a> `009dc038` | `74 6a 44 f9` | ldr x20,[x19, #0x8d0] | `FALL_THROUGH`
<a id="insn-009dc03c"></a> `009dc03c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc040"></a> `009dc040` | `a5 a8 f8 97` | bl 0x008062d4 | `UNCONDITIONAL_CALL`
<a id="insn-009dc044"></a> `009dc044` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-009dc048"></a> `009dc048` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009dc04c"></a> `009dc04c` | `d1 4b 02 94` | bl 0x00a6ef90 | `UNCONDITIONAL_CALL`
<a id="insn-009dc050"></a> `009dc050` | `60 6a 44 f9` | ldr x0,[x19, #0x8d0] | `FALL_THROUGH`
<a id="insn-009dc054"></a> `009dc054` | `53 45 02 94` | bl 0x00a6d5a0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc058"></a> `009dc058` | `80 01 00 36` | tbz w0,#0x0,0x009dc088 | `CONDITIONAL_JUMP`
<a id="insn-009dc05c"></a> `009dc05c` | `74 6a 44 f9` | ldr x20,[x19, #0x8d0] | `FALL_THROUGH`
<a id="insn-009dc060"></a> `009dc060` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc064"></a> `009dc064` | `9c a8 f8 97` | bl 0x008062d4 | `UNCONDITIONAL_CALL`
<a id="insn-009dc068"></a> `009dc068` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-009dc06c"></a> `009dc06c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009dc070"></a> `009dc070` | `3c 4b 02 94` | bl 0x00a6ed60 | `UNCONDITIONAL_CALL`
<a id="insn-009dc074"></a> `009dc074` | `74 6a 44 f9` | ldr x20,[x19, #0x8d0] | `FALL_THROUGH`
<a id="insn-009dc078"></a> `009dc078` | `eb a8 f8 97` | bl 0x00806424 | `UNCONDITIONAL_CALL`
<a id="insn-009dc07c"></a> `009dc07c` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-009dc080"></a> `009dc080` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009dc084"></a> `009dc084` | `84 4c 02 94` | bl 0x00a6f294 | `UNCONDITIONAL_CALL`
<a id="insn-009dc088"></a> `009dc088` | `75 16 00 b0` | adrp x21,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc08c"></a> `009dc08c` | `68 16 00 b0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc090"></a> `009dc090` | `00 a3 80 52` | mov w0,#0x518 | `FALL_THROUGH`
<a id="insn-009dc094"></a> `009dc094` | `a9 fe 44 f9` | ldr x9,[x21, #0x9f8] | `FALL_THROUGH`
<a id="insn-009dc098"></a> `009dc098` | `0a f5 44 f9` | ldr x10,[x8, #0x9e8] | `FALL_THROUGH`
<a id="insn-009dc09c"></a> `009dc09c` | `09 f5 04 f9` | str x9,[x8, #0x9e8] | `FALL_THROUGH`
<a id="insn-009dc0a0"></a> `009dc0a0` | `aa fe 04 f9` | str x10,[x21, #0x9f8] | `FALL_THROUGH`
<a id="insn-009dc0a4"></a> `009dc0a4` | `8f 02 0a 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc0a8"></a> `009dc0a8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-009dc0ac"></a> `009dc0ac` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-009dc0b0"></a> `009dc0b0` | `bd f1 f5 97` | bl 0x007587a4 | `UNCONDITIONAL_CALL`
<a id="insn-009dc0b4"></a> `009dc0b4` | `a0 fe 44 f9` | ldr x0,[x21, #0x9f8] | `FALL_THROUGH`
<a id="insn-009dc0b8"></a> `009dc0b8` | `b4 fe 04 f9` | str x20,[x21, #0x9f8] | `FALL_THROUGH`
<a id="insn-009dc0bc"></a> `009dc0bc` | `c0 00 00 b4` | cbz x0,0x009dc0d4 | `CONDITIONAL_JUMP`
<a id="insn-009dc0c0"></a> `009dc0c0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-009dc0c4"></a> `009dc0c4` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-009dc0c8"></a> `009dc0c8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009dc0cc"></a> `009dc0cc` | `b4 fe 44 f9` | ldr x20,[x21, #0x9f8] | `FALL_THROUGH`
<a id="insn-009dc0d0"></a> `009dc0d0` | `34 01 00 b4` | cbz x20,0x009dc0f4 | `CONDITIONAL_JUMP`
<a id="insn-009dc0d4"></a> `009dc0d4` | `61 14 00 d0` | adrp x1,0xc6a000 | `FALL_THROUGH`
<a id="insn-009dc0d8"></a> `009dc0d8` | `21 a0 2a 91` | add x1,x1,#0xaa8 | `FALL_THROUGH`
<a id="insn-009dc0dc"></a> `009dc0dc` | `02 15 00 90` | adrp x2,0xc7c000 | `FALL_THROUGH`
<a id="insn-009dc0e0"></a> `009dc0e0` | `42 60 19 91` | add x2,x2,#0x658 | `FALL_THROUGH`
<a id="insn-009dc0e4"></a> `009dc0e4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-009dc0e8"></a> `009dc0e8` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-009dc0ec"></a> `009dc0ec` | `5d 04 0a 94` | bl 0x00c5d260 | `UNCONDITIONAL_CALL`
<a id="insn-009dc0f0"></a> `009dc0f0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-009dc0f4"></a> `009dc0f4` | `68 16 00 b0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc0f8"></a> `009dc0f8` | `08 e1 3e 91` | add x8,x8,#0xfb8 | `FALL_THROUGH`
<a id="insn-009dc0fc"></a> `009dc0fc` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-009dc100"></a> `009dc100` | `28 14 00 36` | tbz w8,#0x0,0x009dc384 | `CONDITIONAL_JUMP`
<a id="insn-009dc104"></a> `009dc104` | `88 02 80 52` | mov w8,#0x14 | `FALL_THROUGH`
<a id="insn-009dc108"></a> `009dc108` | `c9 ed 8c 52` | mov w9,#0x676e | `FALL_THROUGH`
<a id="insn-009dc10c"></a> `009dc10c` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-009dc110"></a> `009dc110` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009dc114"></a> `009dc114` | `e8 c6 ff b0` | adrp x8,0x2b9000 | `FALL_THROUGH`
<a id="insn-009dc118"></a> `009dc118` | `08 25 3c 91` | add x8,x8,#0xf09 | `FALL_THROUGH`
<a id="insn-009dc11c"></a> `009dc11c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-009dc120"></a> `009dc120` | `e9 13 02 78` | sturh w9,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-009dc124"></a> `009dc124` | `49 03 80 52` | mov w9,#0x1a | `FALL_THROUGH`
<a id="insn-009dc128"></a> `009dc128` | `e9 03 00 39` | strb w9,[sp] | `FALL_THROUGH`
<a id="insn-009dc12c"></a> `009dc12c` | `e8 93 01 f8` | stur x8,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-009dc130"></a> `009dc130` | `08 c7 ff d0` | adrp x8,0x2be000 | `FALL_THROUGH`
<a id="insn-009dc134"></a> `009dc134` | `08 9d 26 91` | add x8,x8,#0x9a7 | `FALL_THROUGH`
<a id="insn-009dc138"></a> `009dc138` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009dc13c"></a> `009dc13c` | `08 51 40 f8` | ldur x8,[x8, #0x5] | `FALL_THROUGH`
<a id="insn-009dc140"></a> `009dc140` | `ff 3b 00 39` | strb wzr,[sp, #0xe] | `FALL_THROUGH`
<a id="insn-009dc144"></a> `009dc144` | `e9 13 00 f8` | stur x9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-009dc148"></a> `009dc148` | `e8 63 00 f8` | stur x8,[sp, #0x6] | `FALL_THROUGH`
<a id="insn-009dc14c"></a> `009dc14c` | `60 16 00 b0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc150"></a> `009dc150` | `00 00 3e 91` | add x0,x0,#0xf80 | `FALL_THROUGH`
<a id="insn-009dc154"></a> `009dc154` | `a8 83 00 d1` | sub x8,x29,#0x20 | `FALL_THROUGH`
<a id="insn-009dc158"></a> `009dc158` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-009dc15c"></a> `009dc15c` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-009dc160"></a> `009dc160` | `23 c0 84 52` | mov w3,#0x2601 | `FALL_THROUGH`
<a id="insn-009dc164"></a> `009dc164` | `92 92 ea 97` | bl 0x00480bac | `UNCONDITIONAL_CALL`
<a id="insn-009dc168"></a> `009dc168` | `a0 03 de 3c` | ldur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-009dc16c"></a> `009dc16c` | `95 1a 41 f9` | ldr x21,[x20, #0x230] | `FALL_THROUGH`
<a id="insn-009dc170"></a> `009dc170` | `94 a2 08 91` | add x20,x20,#0x228 | `FALL_THROUGH`
<a id="insn-009dc174"></a> `009dc174` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-009dc178"></a> `009dc178` | `80 02 80 3d` | str q0,[x20] | `FALL_THROUGH`
<a id="insn-009dc17c"></a> `009dc17c` | `75 01 00 b4` | cbz x21,0x009dc1a8 | `CONDITIONAL_JUMP`
<a id="insn-009dc180"></a> `009dc180` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009dc184"></a> `009dc184` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009dc188"></a> `009dc188` | `f2 f1 09 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-009dc18c"></a> `009dc18c` | `e0 00 00 b5` | cbnz x0,0x009dc1a8 | `CONDITIONAL_JUMP`
<a id="insn-009dc190"></a> `009dc190` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-009dc194"></a> `009dc194` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009dc198"></a> `009dc198` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009dc19c"></a> `009dc19c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009dc1a0"></a> `009dc1a0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009dc1a4"></a> `009dc1a4` | `4b 02 0a 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc1a8"></a> `009dc1a8` | `b5 83 5e f8` | ldur x21,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-009dc1ac"></a> `009dc1ac` | `75 01 00 b4` | cbz x21,0x009dc1d8 | `CONDITIONAL_JUMP`
<a id="insn-009dc1b0"></a> `009dc1b0` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-009dc1b4"></a> `009dc1b4` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-009dc1b8"></a> `009dc1b8` | `e6 f1 09 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-009dc1bc"></a> `009dc1bc` | `e0 00 00 b5` | cbnz x0,0x009dc1d8 | `CONDITIONAL_JUMP`
<a id="insn-009dc1c0"></a> `009dc1c0` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-009dc1c4"></a> `009dc1c4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009dc1c8"></a> `009dc1c8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009dc1cc"></a> `009dc1cc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009dc1d0"></a> `009dc1d0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-009dc1d4"></a> `009dc1d4` | `3f 02 0a 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc1d8"></a> `009dc1d8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-009dc1dc"></a> `009dc1dc` | `95 d0 9b 52` | mov w21,#0xde84 | `FALL_THROUGH`
<a id="insn-009dc1e0"></a> `009dc1e0` | `b5 06 a0 72` | movk w21,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-009dc1e4"></a> `009dc1e4` | `68 00 00 36` | tbz w8,#0x0,0x009dc1f0 | `CONDITIONAL_JUMP`
<a id="insn-009dc1e8"></a> `009dc1e8` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009dc1ec"></a> `009dc1ec` | `45 02 0a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-009dc1f0"></a> `009dc1f0` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-009dc1f4"></a> `009dc1f4` | `18 2c 9c 52` | mov w24,#0xe160 | `FALL_THROUGH`
<a id="insn-009dc1f8"></a> `009dc1f8` | `78 07 a0 72` | movk w24,#0x3b, LSL #16 | `FALL_THROUGH`
<a id="insn-009dc1fc"></a> `009dc1fc` | `68 00 00 36` | tbz w8,#0x0,0x009dc208 | `CONDITIONAL_JUMP`
<a id="insn-009dc200"></a> `009dc200` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-009dc204"></a> `009dc204` | `3f 02 0a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-009dc208"></a> `009dc208` | `68 8a 52 91` | add x8,x19,#0x4a2, LSL #12 | `FALL_THROUGH`
<a id="insn-009dc20c"></a> `009dc20c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-009dc210"></a> `009dc210` | `00 01 20 91` | add x0,x8,#0x800 | `FALL_THROUGH`
<a id="insn-009dc214"></a> `009dc214` | `cb de f3 97` | bl 0x006d3d40 | `UNCONDITIONAL_CALL`
<a id="insn-009dc218"></a> `009dc218` | `68 6a 75 b8` | ldr w8,[x19, x21, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc21c"></a> `009dc21c` | `c9 e4 80 52` | mov w9,#0x726 | `FALL_THROUGH`
<a id="insn-009dc220"></a> `009dc220` | `e9 02 00 b9` | str w9,[x23] | `FALL_THROUGH`
<a id="insn-009dc224"></a> `009dc224` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-009dc228"></a> `009dc228` | `6c 00 00 54` | b.gt 0x009dc234 | `CONDITIONAL_JUMP`
<a id="insn-009dc22c"></a> `009dc22c` | `68 6a 38 b8` | str w8,[x19, x24, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc230"></a> `009dc230` | `19 00 00 14` | b 0x009dc294 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc234"></a> `009dc234` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-009dc238"></a> `009dc238` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-009dc23c"></a> `009dc23c` | `68 6a 38 b8` | str w8,[x19, x24, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc240"></a> `009dc240` | `a1 02 00 54` | b.ne 0x009dc294 | `CONDITIONAL_JUMP`
<a id="insn-009dc244"></a> `009dc244` | `08 35 9d 52` | mov w8,#0xe9a8 | `FALL_THROUGH`
<a id="insn-009dc248"></a> `009dc248` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc24c"></a> `009dc24c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-009dc250"></a> `009dc250` | `c8 06 a0 72` | movk w8,#0x36, LSL #16 | `FALL_THROUGH`
<a id="insn-009dc254"></a> `009dc254` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-009dc258"></a> `009dc258` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-009dc25c"></a> `009dc25c` | `61 6a 68 b8` | ldr w1,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc260"></a> `009dc260` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-009dc264"></a> `009dc264` | `26 00 80 52` | mov w6,#0x1 | `FALL_THROUGH`
<a id="insn-009dc268"></a> `009dc268` | `a8 06 00 94` | bl 0x009ddd08 | `UNCONDITIONAL_CALL`
<a id="insn-009dc26c"></a> `009dc26c` | `e8 03 00 2a` | mov w8,w0 | `FALL_THROUGH`
<a id="insn-009dc270"></a> `009dc270` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc274"></a> `009dc274` | `88 03 00 36` | tbz w8,#0x0,0x009dc2e4 | `CONDITIONAL_JUMP`
<a id="insn-009dc278"></a> `009dc278` | `88 a7 97 52` | mov w8,#0xbd3c | `FALL_THROUGH`
<a id="insn-009dc27c"></a> `009dc27c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc280"></a> `009dc280` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-009dc284"></a> `009dc284` | `08 01 a0 72` | movk w8,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-009dc288"></a> `009dc288` | `61 6a 68 b8` | ldr w1,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc28c"></a> `009dc28c` | `aa f7 ff 97` | bl 0x009da134 | `UNCONDITIONAL_CALL`
<a id="insn-009dc290"></a> `009dc290` | `14 00 00 14` | b 0x009dc2e0 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc294"></a> `009dc294` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc298"></a> `009dc298` | `e7 a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc29c"></a> `009dc29c` | `1f 08 00 31` | cmn w0,#0x2 | `FALL_THROUGH`
<a id="insn-009dc2a0"></a> `009dc2a0` | `a0 00 00 54` | b.eq 0x009dc2b4 | `CONDITIONAL_JUMP`
<a id="insn-009dc2a4"></a> `009dc2a4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc2a8"></a> `009dc2a8` | `e3 a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc2ac"></a> `009dc2ac` | `1f 30 00 31` | cmn w0,#0xc | `FALL_THROUGH`
<a id="insn-009dc2b0"></a> `009dc2b0` | `e1 02 00 54` | b.ne 0x009dc30c | `CONDITIONAL_JUMP`
<a id="insn-009dc2b4"></a> `009dc2b4` | `62 6a 75 b8` | ldr w2,[x19, x21, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc2b8"></a> `009dc2b8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc2bc"></a> `009dc2bc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-009dc2c0"></a> `009dc2c0` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-009dc2c4"></a> `009dc2c4` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-009dc2c8"></a> `009dc2c8` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-009dc2cc"></a> `009dc2cc` | `26 00 80 52` | mov w6,#0x1 | `FALL_THROUGH`
<a id="insn-009dc2d0"></a> `009dc2d0` | `8e 06 00 94` | bl 0x009ddd08 | `UNCONDITIONAL_CALL`
<a id="insn-009dc2d4"></a> `009dc2d4` | `e8 03 00 2a` | mov w8,w0 | `FALL_THROUGH`
<a id="insn-009dc2d8"></a> `009dc2d8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc2dc"></a> `009dc2dc` | `48 00 00 36` | tbz w8,#0x0,0x009dc2e4 | `CONDITIONAL_JUMP`
<a id="insn-009dc2e0"></a> `009dc2e0` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-009dc2e4"></a> `009dc2e4` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-009dc2e8"></a> `009dc2e8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-009dc2ec"></a> `009dc2ec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009dc2f0"></a> `009dc2f0` | `a1 09 00 54` | b.ne 0x009dc424 | `CONDITIONAL_JUMP`
<a id="insn-009dc2f4"></a> `009dc2f4` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-009dc2f8"></a> `009dc2f8` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-009dc2fc"></a> `009dc2fc` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-009dc300"></a> `009dc300` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-009dc304"></a> `009dc304` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-009dc308"></a> `009dc308` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009dc30c"></a> `009dc30c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc310"></a> `009dc310` | `c9 a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc314"></a> `009dc314` | `1f 0c 00 31` | cmn w0,#0x3 | `FALL_THROUGH`
<a id="insn-009dc318"></a> `009dc318` | `a0 00 00 54` | b.eq 0x009dc32c | `CONDITIONAL_JUMP`
<a id="insn-009dc31c"></a> `009dc31c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc320"></a> `009dc320` | `c5 a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc324"></a> `009dc324` | `1f 34 00 31` | cmn w0,#0xd | `FALL_THROUGH`
<a id="insn-009dc328"></a> `009dc328` | `c1 00 00 54` | b.ne 0x009dc340 | `CONDITIONAL_JUMP`
<a id="insn-009dc32c"></a> `009dc32c` | `68 6a 75 b8` | ldr w8,[x19, x21, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc330"></a> `009dc330` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc334"></a> `009dc334` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-009dc338"></a> `009dc338` | `02 11 00 51` | sub w2,w8,#0x4 | `FALL_THROUGH`
<a id="insn-009dc33c"></a> `009dc33c` | `e1 ff ff 17` | b 0x009dc2c0 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc340"></a> `009dc340` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc344"></a> `009dc344` | `bc a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc348"></a> `009dc348` | `1f 1c 00 31` | cmn w0,#0x7 | `FALL_THROUGH`
<a id="insn-009dc34c"></a> `009dc34c` | `a0 00 00 54` | b.eq 0x009dc360 | `CONDITIONAL_JUMP`
<a id="insn-009dc350"></a> `009dc350` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-009dc354"></a> `009dc354` | `b8 a6 f8 97` | bl 0x00805e34 | `UNCONDITIONAL_CALL`
<a id="insn-009dc358"></a> `009dc358` | `1f 38 00 31` | cmn w0,#0xe | `FALL_THROUGH`
<a id="insn-009dc35c"></a> `009dc35c` | `c1 00 00 54` | b.ne 0x009dc374 | `CONDITIONAL_JUMP`
<a id="insn-009dc360"></a> `009dc360` | `68 6a 75 b8` | ldr w8,[x19, x21, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009dc364"></a> `009dc364` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc368"></a> `009dc368` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-009dc36c"></a> `009dc36c` | `02 1d 00 51` | sub w2,w8,#0x7 | `FALL_THROUGH`
<a id="insn-009dc370"></a> `009dc370` | `d4 ff ff 17` | b 0x009dc2c0 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc374"></a> `009dc374` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009dc378"></a> `009dc378` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-009dc37c"></a> `009dc37c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-009dc380"></a> `009dc380` | `d0 ff ff 17` | b 0x009dc2c0 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc384"></a> `009dc384` | `60 16 00 b0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc388"></a> `009dc388` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-009dc38c"></a> `009dc38c` | `c5 01 0a 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc390"></a> `009dc390` | `a0 eb ff 34` | cbz w0,0x009dc104 | `CONDITIONAL_JUMP`
<a id="insn-009dc394"></a> `009dc394` | `61 16 00 b0` | adrp x1,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc398"></a> `009dc398` | `21 00 3e 91` | add x1,x1,#0xf80 | `FALL_THROUGH`
<a id="insn-009dc39c"></a> `009dc39c` | `20 d5 ff b0` | adrp x0,0x481000 | `FALL_THROUGH`
<a id="insn-009dc3a0"></a> `009dc3a0` | `00 50 0d 91` | add x0,x0,#0x354 | `FALL_THROUGH`
<a id="insn-009dc3a4"></a> `009dc3a4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-009dc3a8"></a> `009dc3a8` | `42 14 00 f0` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-009dc3ac"></a> `009dc3ac` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-009dc3b0"></a> `009dc3b0` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-009dc3b4"></a> `009dc3b4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-009dc3b8"></a> `009dc3b8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-009dc3bc"></a> `009dc3bc` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-009dc3c0"></a> `009dc3c0` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-009dc3c4"></a> `009dc3c4` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-009dc3c8"></a> `009dc3c8` | `ae 01 0a 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-009dc3cc"></a> `009dc3cc` | `60 16 00 b0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-009dc3d0"></a> `009dc3d0` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-009dc3d4"></a> `009dc3d4` | `bb 01 0a 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-009dc3d8"></a> `009dc3d8` | `4b ff ff 17` | b 0x009dc104 | `UNCONDITIONAL_JUMP`
<a id="insn-009dc424"></a> `009dc424` | `c3 01 0a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009dbfbc`](#insn-009dbfbc) 範囲 `[['009dbfbc', '009dbff7']]`
  - `FALL_THROUGH` [`009dbff4`](#insn-009dbff4) → [`009dbff8`](#insn-009dbff8)
- ブロック [`009dbff8`](#insn-009dbff8) 範囲 `[['009dbff8', '009dc05b']]`
  - `CONDITIONAL_JUMP` [`009dc058`](#insn-009dc058) → [`009dc088`](#insn-009dc088)
  - `FALL_THROUGH` [`009dc058`](#insn-009dc058) → [`009dc05c`](#insn-009dc05c)
- ブロック [`009dc05c`](#insn-009dc05c) 範囲 `[['009dc05c', '009dc087']]`
  - `FALL_THROUGH` [`009dc084`](#insn-009dc084) → [`009dc088`](#insn-009dc088)
- ブロック [`009dc088`](#insn-009dc088) 範囲 `[['009dc088', '009dc0bf']]`
  - `CONDITIONAL_JUMP` [`009dc0bc`](#insn-009dc0bc) → [`009dc0d4`](#insn-009dc0d4)
  - `FALL_THROUGH` [`009dc0bc`](#insn-009dc0bc) → [`009dc0c0`](#insn-009dc0c0)
- ブロック [`009dc0c0`](#insn-009dc0c0) 範囲 `[['009dc0c0', '009dc0c3']]`
  - `FALL_THROUGH` [`009dc0c0`](#insn-009dc0c0) → [`009dc0c4`](#insn-009dc0c4)
- ブロック [`009dc0c4`](#insn-009dc0c4) 範囲 `[['009dc0c4', '009dc0d3']]`
  - `CONDITIONAL_JUMP` [`009dc0d0`](#insn-009dc0d0) → [`009dc0f4`](#insn-009dc0f4)
  - `FALL_THROUGH` [`009dc0d0`](#insn-009dc0d0) → [`009dc0d4`](#insn-009dc0d4)
- ブロック [`009dc0d4`](#insn-009dc0d4) 範囲 `[['009dc0d4', '009dc0f3']]`
  - `FALL_THROUGH` [`009dc0f0`](#insn-009dc0f0) → [`009dc0f4`](#insn-009dc0f4)
- ブロック [`009dc0f4`](#insn-009dc0f4) 範囲 `[['009dc0f4', '009dc103']]`
  - `CONDITIONAL_JUMP` [`009dc100`](#insn-009dc100) → [`009dc384`](#insn-009dc384)
  - `FALL_THROUGH` [`009dc100`](#insn-009dc100) → [`009dc104`](#insn-009dc104)
- ブロック [`009dc104`](#insn-009dc104) 範囲 `[['009dc104', '009dc153']]`
  - `FALL_THROUGH` [`009dc150`](#insn-009dc150) → [`009dc154`](#insn-009dc154)
- ブロック [`009dc154`](#insn-009dc154) 範囲 `[['009dc154', '009dc15b']]`
  - `FALL_THROUGH` [`009dc158`](#insn-009dc158) → [`009dc15c`](#insn-009dc15c)
- ブロック [`009dc15c`](#insn-009dc15c) 範囲 `[['009dc15c', '009dc17f']]`
  - `CONDITIONAL_JUMP` [`009dc17c`](#insn-009dc17c) → [`009dc1a8`](#insn-009dc1a8)
  - `FALL_THROUGH` [`009dc17c`](#insn-009dc17c) → [`009dc180`](#insn-009dc180)
- ブロック [`009dc180`](#insn-009dc180) 範囲 `[['009dc180', '009dc18f']]`
  - `CONDITIONAL_JUMP` [`009dc18c`](#insn-009dc18c) → [`009dc1a8`](#insn-009dc1a8)
  - `FALL_THROUGH` [`009dc18c`](#insn-009dc18c) → [`009dc190`](#insn-009dc190)
- ブロック [`009dc190`](#insn-009dc190) 範囲 `[['009dc190', '009dc1a7']]`
  - `FALL_THROUGH` [`009dc1a4`](#insn-009dc1a4) → [`009dc1a8`](#insn-009dc1a8)
- ブロック [`009dc1a8`](#insn-009dc1a8) 範囲 `[['009dc1a8', '009dc1af']]`
  - `CONDITIONAL_JUMP` [`009dc1ac`](#insn-009dc1ac) → [`009dc1d8`](#insn-009dc1d8)
  - `FALL_THROUGH` [`009dc1ac`](#insn-009dc1ac) → [`009dc1b0`](#insn-009dc1b0)
- ブロック [`009dc1b0`](#insn-009dc1b0) 範囲 `[['009dc1b0', '009dc1bf']]`
  - `CONDITIONAL_JUMP` [`009dc1bc`](#insn-009dc1bc) → [`009dc1d8`](#insn-009dc1d8)
  - `FALL_THROUGH` [`009dc1bc`](#insn-009dc1bc) → [`009dc1c0`](#insn-009dc1c0)
- ブロック [`009dc1c0`](#insn-009dc1c0) 範囲 `[['009dc1c0', '009dc1c7']]`
  - `FALL_THROUGH` [`009dc1c4`](#insn-009dc1c4) → [`009dc1c8`](#insn-009dc1c8)
- ブロック [`009dc1c8`](#insn-009dc1c8) 範囲 `[['009dc1c8', '009dc1d7']]`
  - `FALL_THROUGH` [`009dc1d4`](#insn-009dc1d4) → [`009dc1d8`](#insn-009dc1d8)
- ブロック [`009dc1d8`](#insn-009dc1d8) 範囲 `[['009dc1d8', '009dc1e7']]`
  - `CONDITIONAL_JUMP` [`009dc1e4`](#insn-009dc1e4) → [`009dc1f0`](#insn-009dc1f0)
  - `FALL_THROUGH` [`009dc1e4`](#insn-009dc1e4) → [`009dc1e8`](#insn-009dc1e8)
- ブロック [`009dc1e8`](#insn-009dc1e8) 範囲 `[['009dc1e8', '009dc1ef']]`
  - `FALL_THROUGH` [`009dc1ec`](#insn-009dc1ec) → [`009dc1f0`](#insn-009dc1f0)
- ブロック [`009dc1f0`](#insn-009dc1f0) 範囲 `[['009dc1f0', '009dc1ff']]`
  - `CONDITIONAL_JUMP` [`009dc1fc`](#insn-009dc1fc) → [`009dc208`](#insn-009dc208)
  - `FALL_THROUGH` [`009dc1fc`](#insn-009dc1fc) → [`009dc200`](#insn-009dc200)
- ブロック [`009dc200`](#insn-009dc200) 範囲 `[['009dc200', '009dc207']]`
  - `FALL_THROUGH` [`009dc204`](#insn-009dc204) → [`009dc208`](#insn-009dc208)
- ブロック [`009dc208`](#insn-009dc208) 範囲 `[['009dc208', '009dc22b']]`
  - `CONDITIONAL_JUMP` [`009dc228`](#insn-009dc228) → [`009dc234`](#insn-009dc234)
  - `FALL_THROUGH` [`009dc228`](#insn-009dc228) → [`009dc22c`](#insn-009dc22c)
- ブロック [`009dc22c`](#insn-009dc22c) 範囲 `[['009dc22c', '009dc233']]`
  - `UNCONDITIONAL_JUMP` [`009dc230`](#insn-009dc230) → [`009dc294`](#insn-009dc294)
- ブロック [`009dc234`](#insn-009dc234) 範囲 `[['009dc234', '009dc243']]`
  - `CONDITIONAL_JUMP` [`009dc240`](#insn-009dc240) → [`009dc294`](#insn-009dc294)
  - `FALL_THROUGH` [`009dc240`](#insn-009dc240) → [`009dc244`](#insn-009dc244)
- ブロック [`009dc244`](#insn-009dc244) 範囲 `[['009dc244', '009dc277']]`
  - `CONDITIONAL_JUMP` [`009dc274`](#insn-009dc274) → [`009dc2e4`](#insn-009dc2e4)
  - `FALL_THROUGH` [`009dc274`](#insn-009dc274) → [`009dc278`](#insn-009dc278)
- ブロック [`009dc278`](#insn-009dc278) 範囲 `[['009dc278', '009dc293']]`
  - `UNCONDITIONAL_JUMP` [`009dc290`](#insn-009dc290) → [`009dc2e0`](#insn-009dc2e0)
- ブロック [`009dc294`](#insn-009dc294) 範囲 `[['009dc294', '009dc2a3']]`
  - `CONDITIONAL_JUMP` [`009dc2a0`](#insn-009dc2a0) → [`009dc2b4`](#insn-009dc2b4)
  - `FALL_THROUGH` [`009dc2a0`](#insn-009dc2a0) → [`009dc2a4`](#insn-009dc2a4)
- ブロック [`009dc2a4`](#insn-009dc2a4) 範囲 `[['009dc2a4', '009dc2b3']]`
  - `CONDITIONAL_JUMP` [`009dc2b0`](#insn-009dc2b0) → [`009dc30c`](#insn-009dc30c)
  - `FALL_THROUGH` [`009dc2b0`](#insn-009dc2b0) → [`009dc2b4`](#insn-009dc2b4)
- ブロック [`009dc2b4`](#insn-009dc2b4) 範囲 `[['009dc2b4', '009dc2bf']]`
  - `FALL_THROUGH` [`009dc2bc`](#insn-009dc2bc) → [`009dc2c0`](#insn-009dc2c0)
- ブロック [`009dc2c0`](#insn-009dc2c0) 範囲 `[['009dc2c0', '009dc2df']]`
  - `CONDITIONAL_JUMP` [`009dc2dc`](#insn-009dc2dc) → [`009dc2e4`](#insn-009dc2e4)
  - `FALL_THROUGH` [`009dc2dc`](#insn-009dc2dc) → [`009dc2e0`](#insn-009dc2e0)
- ブロック [`009dc2e0`](#insn-009dc2e0) 範囲 `[['009dc2e0', '009dc2e3']]`
  - `FALL_THROUGH` [`009dc2e0`](#insn-009dc2e0) → [`009dc2e4`](#insn-009dc2e4)
- ブロック [`009dc2e4`](#insn-009dc2e4) 範囲 `[['009dc2e4', '009dc2f3']]`
  - `CONDITIONAL_JUMP` [`009dc2f0`](#insn-009dc2f0) → [`009dc424`](#insn-009dc424)
  - `FALL_THROUGH` [`009dc2f0`](#insn-009dc2f0) → [`009dc2f4`](#insn-009dc2f4)
- ブロック [`009dc2f4`](#insn-009dc2f4) 範囲 `[['009dc2f4', '009dc30b']]`
- ブロック [`009dc30c`](#insn-009dc30c) 範囲 `[['009dc30c', '009dc31b']]`
  - `CONDITIONAL_JUMP` [`009dc318`](#insn-009dc318) → [`009dc32c`](#insn-009dc32c)
  - `FALL_THROUGH` [`009dc318`](#insn-009dc318) → [`009dc31c`](#insn-009dc31c)
- ブロック [`009dc31c`](#insn-009dc31c) 範囲 `[['009dc31c', '009dc32b']]`
  - `CONDITIONAL_JUMP` [`009dc328`](#insn-009dc328) → [`009dc340`](#insn-009dc340)
  - `FALL_THROUGH` [`009dc328`](#insn-009dc328) → [`009dc32c`](#insn-009dc32c)
- ブロック [`009dc32c`](#insn-009dc32c) 範囲 `[['009dc32c', '009dc33f']]`
  - `UNCONDITIONAL_JUMP` [`009dc33c`](#insn-009dc33c) → [`009dc2c0`](#insn-009dc2c0)
- ブロック [`009dc340`](#insn-009dc340) 範囲 `[['009dc340', '009dc34f']]`
  - `CONDITIONAL_JUMP` [`009dc34c`](#insn-009dc34c) → [`009dc360`](#insn-009dc360)
  - `FALL_THROUGH` [`009dc34c`](#insn-009dc34c) → [`009dc350`](#insn-009dc350)
- ブロック [`009dc350`](#insn-009dc350) 範囲 `[['009dc350', '009dc35f']]`
  - `CONDITIONAL_JUMP` [`009dc35c`](#insn-009dc35c) → [`009dc374`](#insn-009dc374)
  - `FALL_THROUGH` [`009dc35c`](#insn-009dc35c) → [`009dc360`](#insn-009dc360)
- ブロック [`009dc360`](#insn-009dc360) 範囲 `[['009dc360', '009dc367']]`
  - `FALL_THROUGH` [`009dc364`](#insn-009dc364) → [`009dc368`](#insn-009dc368)
- ブロック [`009dc368`](#insn-009dc368) 範囲 `[['009dc368', '009dc373']]`
  - `UNCONDITIONAL_JUMP` [`009dc370`](#insn-009dc370) → [`009dc2c0`](#insn-009dc2c0)
- ブロック [`009dc374`](#insn-009dc374) 範囲 `[['009dc374', '009dc383']]`
  - `UNCONDITIONAL_JUMP` [`009dc380`](#insn-009dc380) → [`009dc2c0`](#insn-009dc2c0)
- ブロック [`009dc384`](#insn-009dc384) 範囲 `[['009dc384', '009dc393']]`
  - `CONDITIONAL_JUMP` [`009dc390`](#insn-009dc390) → [`009dc104`](#insn-009dc104)
  - `FALL_THROUGH` [`009dc390`](#insn-009dc390) → [`009dc394`](#insn-009dc394)
- ブロック [`009dc394`](#insn-009dc394) 範囲 `[['009dc394', '009dc3db']]`
  - `UNCONDITIONAL_JUMP` [`009dc3d8`](#insn-009dc3d8) → [`009dc104`](#insn-009dc104)
- ブロック [`009dc424`](#insn-009dc424) 範囲 `[['009dc424', '009dc427']]`

## 命令位置別の参照

- [`009dbfc0`](#insn-009dbfc0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dbfc4`](#insn-009dbfc4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dbfc8`](#insn-009dbfc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dbfcc`](#insn-009dbfcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dbff0`](#insn-009dbff0) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dbff4`](#insn-009dbff4) → [`00a96020`](../00a96/00a96020.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a96020` · 推定シンボル `None` · 推定型 `None`
- [`009dc000`](#insn-009dc000) → `00362c0c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc008`](#insn-009dc008) → `0035c560`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`009dc00c`](#insn-009dc00c) → `0035c568`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc010`](#insn-009dc010) → [`006779fc`](../00677/006779fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006779fc` · 推定シンボル `None` · 推定型 `None`
- [`009dc018`](#insn-009dc018) → [`00a1ec60`](../00a1e/00a1ec60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a1ec60` · 推定シンボル `None` · 推定型 `None`
- [`009dc020`](#insn-009dc020) → [`009dc428`](../009dc/009dc428.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009dc428` · 推定シンボル `None` · 推定型 `None`
- [`009dc024`](#insn-009dc024) → [`00a691cc`](../00a69/00a691cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a691cc` · 推定シンボル `None` · 推定型 `None`
- [`009dc034`](#insn-009dc034) → [`00a6920c`](../00a69/00a6920c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6920c` · 推定シンボル `None` · 推定型 `None`
- [`009dc040`](#insn-009dc040) → [`008062d4`](../00806/008062d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008062d4` · 推定シンボル `None` · 推定型 `None`
- [`009dc04c`](#insn-009dc04c) → [`00a6ef90`](../00a6e/00a6ef90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6ef90` · 推定シンボル `None` · 推定型 `None`
- [`009dc054`](#insn-009dc054) → [`00a6d5a0`](../00a6d/00a6d5a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6d5a0` · 推定シンボル `None` · 推定型 `None`
- [`009dc058`](#insn-009dc058) → [`009dc088`](#insn-009dc088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc064`](#insn-009dc064) → [`008062d4`](../00806/008062d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008062d4` · 推定シンボル `None` · 推定型 `None`
- [`009dc070`](#insn-009dc070) → [`00a6ed60`](../00a6e/00a6ed60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6ed60` · 推定シンボル `None` · 推定型 `None`
- [`009dc078`](#insn-009dc078) → [`00806424`](../00806/00806424.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00806424` · 推定シンボル `None` · 推定型 `None`
- [`009dc084`](#insn-009dc084) → [`00a6f294`](../00a6f/00a6f294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a6f294` · 推定シンボル `None` · 推定型 `None`
- [`009dc094`](#insn-009dc094) → `00ca99f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc098`](#insn-009dc098) → `00ca99e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc09c`](#insn-009dc09c) → `00ca99e8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc0a0`](#insn-009dc0a0) → `00ca99f8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc0a4`](#insn-009dc0a4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`009dc0b0`](#insn-009dc0b0) → [`007587a4`](../00758/007587a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007587a4` · 推定シンボル `None` · 推定型 `None`
- [`009dc0b4`](#insn-009dc0b4) → `00ca99f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc0b8`](#insn-009dc0b8) → `00ca99f8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc0bc`](#insn-009dc0bc) → [`009dc0d4`](#insn-009dc0d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc0cc`](#insn-009dc0cc) → `00ca99f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc0d0`](#insn-009dc0d0) → [`009dc0f4`](#insn-009dc0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc0d8`](#insn-009dc0d8) → `00c6aaa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`009dc0e0`](#insn-009dc0e0) → `00c7c658`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`009dc0ec`](#insn-009dc0ec) → [`00c5d260`](../00c5d/00c5d260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d260` · 推定シンボル `None` · 推定型 `None`
- [`009dc0fc`](#insn-009dc0fc) → `00ca9fb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`009dc100`](#insn-009dc100) → [`009dc384`](#insn-009dc384) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc10c`](#insn-009dc10c) → `Stack[-0x6d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc110`](#insn-009dc110) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc11c`](#insn-009dc11c) → `002b9f09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009dc120`](#insn-009dc120) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc128`](#insn-009dc128) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc12c`](#insn-009dc12c) → `Stack[-0x77]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc138`](#insn-009dc138) → `002be9a7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc13c`](#insn-009dc13c) → `002be9ac`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`009dc140`](#insn-009dc140) → `Stack[-0x82]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc144`](#insn-009dc144) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc148`](#insn-009dc148) → `Stack[-0x8a]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc150`](#insn-009dc150) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc164`](#insn-009dc164) → [`00480bac`](../00480/00480bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00480bac` · 推定シンボル `None` · 推定型 `None`
- [`009dc168`](#insn-009dc168) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc174`](#insn-009dc174) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc17c`](#insn-009dc17c) → [`009dc1a8`](#insn-009dc1a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc188`](#insn-009dc188) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`009dc18c`](#insn-009dc18c) → [`009dc1a8`](#insn-009dc1a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1a4`](#insn-009dc1a4) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`009dc1a8`](#insn-009dc1a8) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1ac`](#insn-009dc1ac) → [`009dc1d8`](#insn-009dc1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1b8`](#insn-009dc1b8) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`009dc1bc`](#insn-009dc1bc) → [`009dc1d8`](#insn-009dc1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1d4`](#insn-009dc1d4) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`009dc1d8`](#insn-009dc1d8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1e4`](#insn-009dc1e4) → [`009dc1f0`](#insn-009dc1f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1e8`](#insn-009dc1e8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1ec`](#insn-009dc1ec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`009dc1f0`](#insn-009dc1f0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc1fc`](#insn-009dc1fc) → [`009dc208`](#insn-009dc208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc200`](#insn-009dc200) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc204`](#insn-009dc204) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`009dc214`](#insn-009dc214) → [`006d3d40`](../006d3/006d3d40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006d3d40` · 推定シンボル `None` · 推定型 `None`
- [`009dc218`](#insn-009dc218) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc220`](#insn-009dc220) → `003627f8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[71]`
- [`009dc228`](#insn-009dc228) → [`009dc234`](#insn-009dc234) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc22c`](#insn-009dc22c) → `003be160`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`009dc230`](#insn-009dc230) → [`009dc294`](#insn-009dc294) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc23c`](#insn-009dc23c) → `003be160`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`009dc240`](#insn-009dc240) → [`009dc294`](#insn-009dc294) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc25c`](#insn-009dc25c) → `0036e9a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc268`](#insn-009dc268) → [`009ddd08`](../009dd/009ddd08.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ddd08` · 推定シンボル `None` · 推定型 `None`
- [`009dc274`](#insn-009dc274) → [`009dc2e4`](#insn-009dc2e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc28c`](#insn-009dc28c) → [`009da134`](../009da/009da134.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009da134` · 推定シンボル `None` · 推定型 `None`
- [`009dc290`](#insn-009dc290) → [`009dc2e0`](#insn-009dc2e0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc298`](#insn-009dc298) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc2a0`](#insn-009dc2a0) → [`009dc2b4`](#insn-009dc2b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2a8`](#insn-009dc2a8) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc2b0`](#insn-009dc2b0) → [`009dc30c`](#insn-009dc30c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2b4`](#insn-009dc2b4) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc2d0`](#insn-009dc2d0) → [`009ddd08`](../009dd/009ddd08.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009ddd08` · 推定シンボル `None` · 推定型 `None`
- [`009dc2dc`](#insn-009dc2dc) → [`009dc2e4`](#insn-009dc2e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2e8`](#insn-009dc2e8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2f0`](#insn-009dc2f0) → [`009dc424`](#insn-009dc424) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2f4`](#insn-009dc2f4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2f8`](#insn-009dc2f8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc2fc`](#insn-009dc2fc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc300`](#insn-009dc300) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc310`](#insn-009dc310) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc318`](#insn-009dc318) → [`009dc32c`](#insn-009dc32c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc320`](#insn-009dc320) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc328`](#insn-009dc328) → [`009dc340`](#insn-009dc340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc32c`](#insn-009dc32c) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc33c`](#insn-009dc33c) → [`009dc2c0`](#insn-009dc2c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc344`](#insn-009dc344) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc34c`](#insn-009dc34c) → [`009dc360`](#insn-009dc360) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc354`](#insn-009dc354) → [`00805e34`](../00805/00805e34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00805e34` · 推定シンボル `None` · 推定型 `None`
- [`009dc35c`](#insn-009dc35c) → [`009dc374`](#insn-009dc374) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc360`](#insn-009dc360) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`009dc370`](#insn-009dc370) → [`009dc2c0`](#insn-009dc2c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc380`](#insn-009dc380) → [`009dc2c0`](#insn-009dc2c0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc388`](#insn-009dc388) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`009dc38c`](#insn-009dc38c) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`009dc390`](#insn-009dc390) → [`009dc104`](#insn-009dc104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc398`](#insn-009dc398) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3a0`](#insn-009dc3a0) → [`00481354`](../00481/00481354.md) · `PARAM` · `ANALYSIS` · 関数 `00481354` · 推定シンボル `None` · 推定型 `None`
- [`009dc3ac`](#insn-009dc3ac) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`009dc3b0`](#insn-009dc3b0) → `00ca9f88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3b4`](#insn-009dc3b4) → `00ca9f80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3b4`](#insn-009dc3b4) → `00ca9f88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3bc`](#insn-009dc3bc) → `00ca9fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3bc`](#insn-009dc3bc) → `00ca9fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3c0`](#insn-009dc3c0) → `00ca9fa0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3c4`](#insn-009dc3c4) → `00ca9f90`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3c4`](#insn-009dc3c4) → `00ca9f98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3c4`](#insn-009dc3c4) → `00ca9fa0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`009dc3c8`](#insn-009dc3c8) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`009dc3d0`](#insn-009dc3d0) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`009dc3d4`](#insn-009dc3d4) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`009dc3d8`](#insn-009dc3d8) → [`009dc104`](#insn-009dc104) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009dc424`](#insn-009dc424) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009dbfc0`](#insn-009dbfc0)

~~~json
{
  "source": "009dbfc0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dbfc4`](#insn-009dbfc4)

~~~json
{
  "source": "009dbfc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dbfc8`](#insn-009dbfc8)

~~~json
{
  "source": "009dbfc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dbfcc`](#insn-009dbfcc)

~~~json
{
  "source": "009dbfcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dbff0`](#insn-009dbff0)

~~~json
{
  "source": "009dbff0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dbff4`](#insn-009dbff4)

~~~json
{
  "source": "009dbff4",
  "target": "00a96020",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc000`](#insn-009dc000)

~~~json
{
  "source": "009dc000",
  "target": "00362c0c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00362c0c",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0400000000000000",
  "capture_start": "00362c0c",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc008`](#insn-009dc008)

~~~json
{
  "source": "009dc008",
  "target": "0035c560",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c560",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "ac6c2000",
  "capture_start": "0035c560",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc00c`](#insn-009dc00c)

~~~json
{
  "source": "009dc00c",
  "target": "0035c568",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c564",
  "offset": 4,
  "size": 8,
  "datatype": "qword",
  "bytes": "0400000000000000",
  "capture_start": "0035c564",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc010`](#insn-009dc010)

~~~json
{
  "source": "009dc010",
  "target": "006779fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc018`](#insn-009dc018)

~~~json
{
  "source": "009dc018",
  "target": "00a1ec60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc020`](#insn-009dc020)

~~~json
{
  "source": "009dc020",
  "target": "009dc428",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc024`](#insn-009dc024)

~~~json
{
  "source": "009dc024",
  "target": "00a691cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc034`](#insn-009dc034)

~~~json
{
  "source": "009dc034",
  "target": "00a6920c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc040`](#insn-009dc040)

~~~json
{
  "source": "009dc040",
  "target": "008062d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc04c`](#insn-009dc04c)

~~~json
{
  "source": "009dc04c",
  "target": "00a6ef90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc054`](#insn-009dc054)

~~~json
{
  "source": "009dc054",
  "target": "00a6d5a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc058`](#insn-009dc058)

~~~json
{
  "source": "009dc058",
  "target": "009dc088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc064`](#insn-009dc064)

~~~json
{
  "source": "009dc064",
  "target": "008062d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc070`](#insn-009dc070)

~~~json
{
  "source": "009dc070",
  "target": "00a6ed60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc078`](#insn-009dc078)

~~~json
{
  "source": "009dc078",
  "target": "00806424",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc084`](#insn-009dc084)

~~~json
{
  "source": "009dc084",
  "target": "00a6f294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc094`](#insn-009dc094)

~~~json
{
  "source": "009dc094",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc098`](#insn-009dc098)

~~~json
{
  "source": "009dc098",
  "target": "00ca99e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc09c`](#insn-009dc09c)

~~~json
{
  "source": "009dc09c",
  "target": "00ca99e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc0a0`](#insn-009dc0a0)

~~~json
{
  "source": "009dc0a0",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc0a4`](#insn-009dc0a4)

~~~json
{
  "source": "009dc0a4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc0b0`](#insn-009dc0b0)

~~~json
{
  "source": "009dc0b0",
  "target": "007587a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc0b4`](#insn-009dc0b4)

~~~json
{
  "source": "009dc0b4",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc0b8`](#insn-009dc0b8)

~~~json
{
  "source": "009dc0b8",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc0bc`](#insn-009dc0bc)

~~~json
{
  "source": "009dc0bc",
  "target": "009dc0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc0cc`](#insn-009dc0cc)

~~~json
{
  "source": "009dc0cc",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc0d0`](#insn-009dc0d0)

~~~json
{
  "source": "009dc0d0",
  "target": "009dc0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc0d8`](#insn-009dc0d8)

~~~json
{
  "source": "009dc0d8",
  "target": "00c6aaa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6aaa8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009dc0e0`](#insn-009dc0e0)

~~~json
{
  "source": "009dc0e0",
  "target": "00c7c658",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c7c658",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009dc0ec`](#insn-009dc0ec)

~~~json
{
  "source": "009dc0ec",
  "target": "00c5d260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc0fc`](#insn-009dc0fc)

~~~json
{
  "source": "009dc0fc",
  "target": "00ca9fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc100`](#insn-009dc100)

~~~json
{
  "source": "009dc100",
  "target": "009dc384",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc10c`](#insn-009dc10c)

~~~json
{
  "source": "009dc10c",
  "target": "Stack[-0x6d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc110`](#insn-009dc110)

~~~json
{
  "source": "009dc110",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc11c`](#insn-009dc11c)

~~~json
{
  "source": "009dc11c",
  "target": "002b9f09",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9f09",
  "offset": 0,
  "size": 11,
  "datatype": "string",
  "bytes": "696d673031352e706e6700",
  "capture_start": "002b9f09",
  "capture_bytes": 11,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc120`](#insn-009dc120)

~~~json
{
  "source": "009dc120",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc128`](#insn-009dc128)

~~~json
{
  "source": "009dc128",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc12c`](#insn-009dc12c)

~~~json
{
  "source": "009dc12c",
  "target": "Stack[-0x77]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc138`](#insn-009dc138)

~~~json
{
  "source": "009dc138",
  "target": "002be9a7",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc13c`](#insn-009dc13c)

~~~json
{
  "source": "009dc13c",
  "target": "002be9ac",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be9ac",
  "offset": 0,
  "size": 9,
  "datatype": "string",
  "bytes": "352e696d6763757400",
  "capture_start": "002be9ac",
  "capture_bytes": 9,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc140`](#insn-009dc140)

~~~json
{
  "source": "009dc140",
  "target": "Stack[-0x82]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc144`](#insn-009dc144)

~~~json
{
  "source": "009dc144",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc148`](#insn-009dc148)

~~~json
{
  "source": "009dc148",
  "target": "Stack[-0x8a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc150`](#insn-009dc150)

~~~json
{
  "source": "009dc150",
  "target": "00ca9f80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc164`](#insn-009dc164)

~~~json
{
  "source": "009dc164",
  "target": "00480bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc168`](#insn-009dc168)

~~~json
{
  "source": "009dc168",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc174`](#insn-009dc174)

~~~json
{
  "source": "009dc174",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc17c`](#insn-009dc17c)

~~~json
{
  "source": "009dc17c",
  "target": "009dc1a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc188`](#insn-009dc188)

~~~json
{
  "source": "009dc188",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc18c`](#insn-009dc18c)

~~~json
{
  "source": "009dc18c",
  "target": "009dc1a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1a4`](#insn-009dc1a4)

~~~json
{
  "source": "009dc1a4",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc1a8`](#insn-009dc1a8)

~~~json
{
  "source": "009dc1a8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1ac`](#insn-009dc1ac)

~~~json
{
  "source": "009dc1ac",
  "target": "009dc1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1b8`](#insn-009dc1b8)

~~~json
{
  "source": "009dc1b8",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc1bc`](#insn-009dc1bc)

~~~json
{
  "source": "009dc1bc",
  "target": "009dc1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1d4`](#insn-009dc1d4)

~~~json
{
  "source": "009dc1d4",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc1d8`](#insn-009dc1d8)

~~~json
{
  "source": "009dc1d8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1e4`](#insn-009dc1e4)

~~~json
{
  "source": "009dc1e4",
  "target": "009dc1f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1e8`](#insn-009dc1e8)

~~~json
{
  "source": "009dc1e8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1ec`](#insn-009dc1ec)

~~~json
{
  "source": "009dc1ec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc1f0`](#insn-009dc1f0)

~~~json
{
  "source": "009dc1f0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc1fc`](#insn-009dc1fc)

~~~json
{
  "source": "009dc1fc",
  "target": "009dc208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc200`](#insn-009dc200)

~~~json
{
  "source": "009dc200",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc204`](#insn-009dc204)

~~~json
{
  "source": "009dc204",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc214`](#insn-009dc214)

~~~json
{
  "source": "009dc214",
  "target": "006d3d40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc218`](#insn-009dc218)

~~~json
{
  "source": "009dc218",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc220`](#insn-009dc220)

~~~json
{
  "source": "009dc220",
  "target": "003627f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003627dd",
  "offset": 27,
  "size": 71,
  "datatype": "byte[71]",
  "bytes": "440e10440c1d109e029d040a780c1f10440e00dedd440b0a6c0c1f10440e00de",
  "capture_start": "003627dd",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`009dc228`](#insn-009dc228)

~~~json
{
  "source": "009dc228",
  "target": "009dc234",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc22c`](#insn-009dc22c)

~~~json
{
  "source": "009dc22c",
  "target": "003be160",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003be160",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "e0910700",
  "capture_start": "003be160",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc230`](#insn-009dc230)

~~~json
{
  "source": "009dc230",
  "target": "009dc294",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc23c`](#insn-009dc23c)

~~~json
{
  "source": "009dc23c",
  "target": "003be160",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003be160",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "e0910700",
  "capture_start": "003be160",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc240`](#insn-009dc240)

~~~json
{
  "source": "009dc240",
  "target": "009dc294",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc25c`](#insn-009dc25c)

~~~json
{
  "source": "009dc25c",
  "target": "0036e9a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036e9a8",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0400000000000000",
  "capture_start": "0036e9a8",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc268`](#insn-009dc268)

~~~json
{
  "source": "009dc268",
  "target": "009ddd08",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc274`](#insn-009dc274)

~~~json
{
  "source": "009dc274",
  "target": "009dc2e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc28c`](#insn-009dc28c)

~~~json
{
  "source": "009dc28c",
  "target": "009da134",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc290`](#insn-009dc290)

~~~json
{
  "source": "009dc290",
  "target": "009dc2e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc298`](#insn-009dc298)

~~~json
{
  "source": "009dc298",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc2a0`](#insn-009dc2a0)

~~~json
{
  "source": "009dc2a0",
  "target": "009dc2b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2a8`](#insn-009dc2a8)

~~~json
{
  "source": "009dc2a8",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc2b0`](#insn-009dc2b0)

~~~json
{
  "source": "009dc2b0",
  "target": "009dc30c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2b4`](#insn-009dc2b4)

~~~json
{
  "source": "009dc2b4",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc2d0`](#insn-009dc2d0)

~~~json
{
  "source": "009dc2d0",
  "target": "009ddd08",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc2dc`](#insn-009dc2dc)

~~~json
{
  "source": "009dc2dc",
  "target": "009dc2e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2e8`](#insn-009dc2e8)

~~~json
{
  "source": "009dc2e8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2f0`](#insn-009dc2f0)

~~~json
{
  "source": "009dc2f0",
  "target": "009dc424",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2f4`](#insn-009dc2f4)

~~~json
{
  "source": "009dc2f4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2f8`](#insn-009dc2f8)

~~~json
{
  "source": "009dc2f8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc2fc`](#insn-009dc2fc)

~~~json
{
  "source": "009dc2fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc300`](#insn-009dc300)

~~~json
{
  "source": "009dc300",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc310`](#insn-009dc310)

~~~json
{
  "source": "009dc310",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc318`](#insn-009dc318)

~~~json
{
  "source": "009dc318",
  "target": "009dc32c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc320`](#insn-009dc320)

~~~json
{
  "source": "009dc320",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc328`](#insn-009dc328)

~~~json
{
  "source": "009dc328",
  "target": "009dc340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc32c`](#insn-009dc32c)

~~~json
{
  "source": "009dc32c",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc33c`](#insn-009dc33c)

~~~json
{
  "source": "009dc33c",
  "target": "009dc2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc344`](#insn-009dc344)

~~~json
{
  "source": "009dc344",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc34c`](#insn-009dc34c)

~~~json
{
  "source": "009dc34c",
  "target": "009dc360",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc354`](#insn-009dc354)

~~~json
{
  "source": "009dc354",
  "target": "00805e34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc35c`](#insn-009dc35c)

~~~json
{
  "source": "009dc35c",
  "target": "009dc374",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc360`](#insn-009dc360)

~~~json
{
  "source": "009dc360",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009dc370`](#insn-009dc370)

~~~json
{
  "source": "009dc370",
  "target": "009dc2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc380`](#insn-009dc380)

~~~json
{
  "source": "009dc380",
  "target": "009dc2c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc388`](#insn-009dc388)

~~~json
{
  "source": "009dc388",
  "target": "00ca9fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc38c`](#insn-009dc38c)

~~~json
{
  "source": "009dc38c",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc390`](#insn-009dc390)

~~~json
{
  "source": "009dc390",
  "target": "009dc104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc398`](#insn-009dc398)

~~~json
{
  "source": "009dc398",
  "target": "00ca9f80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3a0`](#insn-009dc3a0)

~~~json
{
  "source": "009dc3a0",
  "target": "00481354",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc3ac`](#insn-009dc3ac)

~~~json
{
  "source": "009dc3ac",
  "target": "00c67be0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67be0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009dc3b0`](#insn-009dc3b0)

~~~json
{
  "source": "009dc3b0",
  "target": "00ca9f88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3b4`](#insn-009dc3b4)

~~~json
{
  "source": "009dc3b4",
  "target": "00ca9f80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3b4`](#insn-009dc3b4)

~~~json
{
  "source": "009dc3b4",
  "target": "00ca9f88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3bc`](#insn-009dc3bc)

~~~json
{
  "source": "009dc3bc",
  "target": "00ca9fa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fa8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3bc`](#insn-009dc3bc)

~~~json
{
  "source": "009dc3bc",
  "target": "00ca9fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3c0`](#insn-009dc3c0)

~~~json
{
  "source": "009dc3c0",
  "target": "00ca9fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3c4`](#insn-009dc3c4)

~~~json
{
  "source": "009dc3c4",
  "target": "00ca9f90",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f90",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3c4`](#insn-009dc3c4)

~~~json
{
  "source": "009dc3c4",
  "target": "00ca9f98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9f98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3c4`](#insn-009dc3c4)

~~~json
{
  "source": "009dc3c4",
  "target": "00ca9fa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fa0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3c8`](#insn-009dc3c8)

~~~json
{
  "source": "009dc3c8",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc3d0`](#insn-009dc3d0)

~~~json
{
  "source": "009dc3d0",
  "target": "00ca9fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9fb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`009dc3d4`](#insn-009dc3d4)

~~~json
{
  "source": "009dc3d4",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009dc3d8`](#insn-009dc3d8)

~~~json
{
  "source": "009dc3d8",
  "target": "009dc104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009dc424`](#insn-009dc424)

~~~json
{
  "source": "009dc424",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

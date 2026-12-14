# 007cdfcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0100.md#review-938aea82fd197cb4e7e2f0505ce5dde5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007cdfcc",
  "name": "FUN_007cdfcc",
  "size": 1048,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5d01f13833a1a203c681402cf9619e9c553137a3e8e6af59137e94bba98ffbb6",
  "source_text_sha256": "5d01f13833a1a203c681402cf9619e9c553137a3e8e6af59137e94bba98ffbb6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007cdfcc",
        "007ce3df"
      ],
      [
        "007ce484",
        "007ce487"
      ]
    ],
    "bytes_sha256": "54e15979674118fdf747ebc3743bdf826c5b97ac75d2e59a28f7deeb178ef61c",
    "instruction_count": 262,
    "instruction_bytes": 1048,
    "body_bytes": 1048,
    "indirect": 7,
    "unresolved": 6
  }
}
~~~

## 呼び出し元

- [007c19e0](../007c1/007c19e0.md)
- [007f3414](../007f3/007f3414.md)

## 呼び出し先

- [00480e7c](../00480/00480e7c.md)
- [0048c4ec](../0048c/0048c4ec.md)
- [0048f3f4](../0048f/0048f3f4.md)
- [005db1f4](../005db/005db1f4.md)
- [00802e04](../00802/00802e04.md)
- [00802e08](../00802/00802e08.md)
- [008062d4](../00806/008062d4.md)
- [008baa64](../008ba/008baa64.md)
- [008bab38](../008ba/008bab38.md)
- [00a36078](../00a36/00a36078.md)
- [00a360d4](../00a36/00a360d4.md)
- [00a4acdc](../00a4a/00a4acdc.md)
- [00a4ae54](../00a4a/00a4ae54.md)
- [00c58950](../00c58/00c58950.md)
- [00c5ca80](../00c5c/00c5ca80.md)
- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)
- [00c5cad0](../00c5c/00c5cad0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5d260](../00c5d/00c5d260.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6208 bytes

~~~c

void FUN_007cdfcc(long param_1)

{
  int iVar1;
  int iVar2;
  int iVar3;
  long lVar4;
  undefined *puVar5;
  undefined *puVar6;
  undefined4 uVar7;
  int iVar8;
  ulong uVar9;
  long lVar10;
  undefined8 uVar11;
  long lVar12;
  long *plVar13;
  undefined ***pppuVar14;
  long *plVar15;
  long *plVar16;
  long *local_d8 [2];
  void *local_c8;
  long *local_c0;
  long *plStack_b8;
  long *local_a8;
  undefined **local_a0;
  long local_98;
  undefined8 uStack_90;
  undefined ***local_80;
  long local_68;
  
  lVar4 = tpidr_el0;
  local_68 = *(long *)(lVar4 + 0x28);
  uVar9 = FUN_00a36078(param_1 + 0x510);
  if ((uVar9 & 1) == 0) goto LAB_007ce358;
                    /* try { // try from 007ce00c to 008ce013 has its CatchHandler @ 007cef60 */
  if (DAT_00ca99f8 == 0) {
    lVar10 = 0;
  }
  else {
                    /* try { // try from 007ce014 to 008ce083 has its CatchHandler @ 007cdf6c */
    lVar10 = __dynamic_cast(DAT_00ca99f8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c6aaa8,
                            &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c765e0,0);
  }
  uVar7 = FUN_008062d4(0);
  uVar11 = FUN_00a360d4(param_1 + 0x510,uVar7);
  lVar12 = FUN_0048c4ec(*(undefined8 *)(lVar10 + 0x138),0x88);
  iVar2 = *(int *)(lVar12 + 8);
  lVar12 = FUN_0048c4ec(*(undefined8 *)(lVar10 + 0x138),0x88);
  iVar3 = *(int *)(lVar12 + 0xc);
  iVar8 = iVar2;
  if (iVar2 < 0) {
    iVar8 = iVar2 + 1;
  }
                    /* try { // try from 007ce084 to 008ce08b has its CatchHandler @ 007cef70 */
  iVar1 = iVar3;
  if (iVar3 < 0) {
    iVar1 = iVar3 + 1;
  }
  FUN_00a4ae54(&local_a8,lVar10 + 0x138,(iVar8 >> 1) + 0x33,(iVar1 >> 1) + 0x155,0x88);
  (**(code **)(*local_a8 + 0x10))(local_a8,1);
  if (((DAT_00ca9fb8 & 1) == 0) && (iVar8 = __cxa_guard_acquire(&DAT_00ca9fb8), iVar8 != 0)) {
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
  FUN_0048f3f4(local_d8,uVar11);
  FUN_00480e7c(&local_c0,&DAT_00ca9f80,local_d8,PTR_DAT_00c9fcf0,0xf,1,0,0);
  plVar16 = plStack_b8;
  plVar13 = local_c0;
  plVar15 = *(long **)(lVar10 + 0xc30);
  local_c0 = (long *)0x0;
  plStack_b8 = (long *)0x0;
  *(long **)(lVar10 + 0xc30) = plVar16;
  *(undefined8 *)(lVar10 + 0xc28) = plVar13;
                    /* try { // try from 007ce124 to 008ce137 has its CatchHandler @ 007cef3c */
  if ((plVar15 != (long *)0x0) &&
     (lVar12 = FUN_00c58950(0xffffffffffffffff,plVar15 + 1), lVar12 == 0)) {
    (**(code **)(*plVar15 + 0x10))(plVar15);
                    /* try { // try from 007ce13c to 008ce14f has its CatchHandler @ 007cef34 */
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar15);
  }
  plVar13 = plStack_b8;
                    /* try { // try from 007ce150 to 008ce163 has its CatchHandler @ 007cef30 */
  if ((plStack_b8 != (long *)0x0) &&
     (lVar12 = FUN_00c58950(0xffffffffffffffff,plStack_b8 + 1), lVar12 == 0)) {
    (**(code **)(*plVar13 + 0x10))(plVar13);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar13);
  }
  if (((byte)local_d8[0] & 1) != 0) {
    _ZdlPv(local_c8);
  }
  plVar13 = local_a8;
  FUN_00a4ae54(&local_c0,(undefined8 *)(lVar10 + 0xc28),0,0x23,0xffffffff);
  local_d8[0] = local_c0;
  local_c0 = (long *)0x0;
  plVar13 = (long *)FUN_00a4acdc(plVar13,local_d8);
  (**(code **)(*plVar13 + 0x10))(plVar13,1);
  plVar13 = local_d8[0];
  puVar5 = PTR_DAT_00ca03b8;
  local_d8[0] = (long *)0x0;
  if (plVar13 != (long *)0x0) {
    *plVar13 = (long)(PTR_DAT_00ca03b8 + 0x10);
    FUN_005db1f4(plVar13 + 10);
                    /* try { // try from 007ce1ec to 008ce1ef has its CatchHandler @ 007cefb8 */
    _ZdlPv(plVar13);
  }
  plVar13 = local_c0;
  puVar6 = PTR_DAT_00ca03c0;
                    /* try { // try from 007ce1f8 to 008ce1fb has its CatchHandler @ 007cefbc */
  local_c0 = (long *)0x0;
  if (plVar13 != (long *)0x0) {
    plVar16 = (long *)plVar13[0x16];
    *plVar13 = (long)(PTR_DAT_00ca03c0 + 0x10);
                    /* try { // try from 007ce220 to 008ce223 has its CatchHandler @ 007cf00c */
    if ((plVar16 != (long *)0x0) &&
       (lVar10 = FUN_00c58950(0xffffffffffffffff,plVar16 + 1), lVar10 == 0)) {
      (**(code **)(*plVar16 + 0x10))(plVar16);
                    /* try { // try from 007ce238 to 008ce23b has its CatchHandler @ 007cefe4 */
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar16);
    }
    *plVar13 = (long)(puVar5 + 0x10);
    FUN_005db1f4(plVar13 + 10);
    _ZdlPv(plVar13);
  }
  local_80 = &local_a0;
  local_d8[0] = local_a8;
  local_a8 = (long *)0x0;
  local_a0 = &PTR_FUN_00c82e80;
  local_98 = param_1;
  uStack_90 = uVar11;
  uVar11 = FUN_008bab38(param_1 + 0x2f40,0xb,0x33,0x155,iVar2,iVar3,local_d8,&local_a0);
  FUN_008baa64(uVar11,0);
  if (local_80 == &local_a0) {
    lVar10 = 0x20;
    pppuVar14 = &local_a0;
LAB_007ce2cc:
    (**(code **)((long)*pppuVar14 + lVar10))();
  }
  else if (local_80 != (undefined ***)0x0) {
    lVar10 = 0x28;
    pppuVar14 = local_80;
    goto LAB_007ce2cc;
  }
  plVar13 = local_d8[0];
  local_d8[0] = (long *)0x0;
  if (plVar13 != (long *)0x0) {
    *plVar13 = (long)(puVar5 + 0x10);
    FUN_005db1f4(plVar13 + 10);
                    /* try { // try from 007ce2f4 to 008ce313 has its CatchHandler @ 007cf008 */
    _ZdlPv(plVar13);
  }
  plVar13 = local_a8;
  local_a8 = (long *)0x0;
  if (plVar13 != (long *)0x0) {
    plVar16 = (long *)plVar13[0x16];
    *plVar13 = (long)(puVar6 + 0x10);
    if ((plVar16 != (long *)0x0) &&
       (lVar10 = FUN_00c58950(0xffffffffffffffff,plVar16 + 1), lVar10 == 0)) {
                    /* try { // try from 007ce334 to 008ce3df has its CatchHandler @ 007cefe8 */
      (**(code **)(*plVar16 + 0x10))(plVar16);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar16);
    }
    *plVar13 = (long)(puVar5 + 0x10);
    FUN_005db1f4(plVar13 + 10);
    _ZdlPv(plVar13);
  }
LAB_007ce358:
  if (*(long *)(lVar4 + 0x28) == local_68) {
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
<a id="insn-007cdfcc"></a> `007cdfcc` | `ff 83 03 d1` | sub sp,sp,#0xe0 | `FALL_THROUGH`
<a id="insn-007cdfd0"></a> `007cdfd0` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007cdfd4"></a> `007cdfd4` | `fb 4b 00 f9` | str x27,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-007cdfd8"></a> `007cdfd8` | `fa 67 0a a9` | stp x26,x25,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-007cdfdc"></a> `007cdfdc` | `f8 5f 0b a9` | stp x24,x23,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-007cdfe0"></a> `007cdfe0` | `f6 57 0c a9` | stp x22,x21,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-007cdfe4"></a> `007cdfe4` | `f4 4f 0d a9` | stp x20,x19,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-007cdfe8"></a> `007cdfe8` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-007cdfec"></a> `007cdfec` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007cdff0"></a> `007cdff0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007cdff4"></a> `007cdff4` | `00 40 14 91` | add x0,x0,#0x510 | `FALL_THROUGH`
<a id="insn-007cdff8"></a> `007cdff8` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-007cdffc"></a> `007cdffc` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007ce000"></a> `007ce000` | `1e a0 09 94` | bl 0x00a36078 | `UNCONDITIONAL_CALL`
<a id="insn-007ce004"></a> `007ce004` | `a0 1a 00 36` | tbz w0,#0x0,0x007ce358 | `CONDITIONAL_JUMP`
<a id="insn-007ce008"></a> `007ce008` | `c8 26 00 f0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce00c"></a> `007ce00c` | `00 fd 44 f9` | ldr x0,[x8, #0x9f8] | `FALL_THROUGH`
<a id="insn-007ce010"></a> `007ce010` | `20 01 00 b4` | cbz x0,0x007ce034 | `CONDITIONAL_JUMP`
<a id="insn-007ce014"></a> `007ce014` | `e1 24 00 90` | adrp x1,0xc6a000 | `FALL_THROUGH`
<a id="insn-007ce018"></a> `007ce018` | `21 a0 2a 91` | add x1,x1,#0xaa8 | `FALL_THROUGH`
<a id="insn-007ce01c"></a> `007ce01c` | `42 25 00 90` | adrp x2,0xc76000 | `FALL_THROUGH`
<a id="insn-007ce020"></a> `007ce020` | `42 80 17 91` | add x2,x2,#0x5e0 | `FALL_THROUGH`
<a id="insn-007ce024"></a> `007ce024` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-007ce028"></a> `007ce028` | `8e 3c 12 94` | bl 0x00c5d260 | `UNCONDITIONAL_CALL`
<a id="insn-007ce02c"></a> `007ce02c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-007ce030"></a> `007ce030` | `02 00 00 14` | b 0x007ce038 | `UNCONDITIONAL_JUMP`
<a id="insn-007ce034"></a> `007ce034` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-007ce038"></a> `007ce038` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-007ce03c"></a> `007ce03c` | `a6 e0 00 94` | bl 0x008062d4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce040"></a> `007ce040` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-007ce044"></a> `007ce044` | `60 42 14 91` | add x0,x19,#0x510 | `FALL_THROUGH`
<a id="insn-007ce048"></a> `007ce048` | `23 a0 09 94` | bl 0x00a360d4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce04c"></a> `007ce04c` | `e8 9e 40 f9` | ldr x8,[x23, #0x138] | `FALL_THROUGH`
<a id="insn-007ce050"></a> `007ce050` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-007ce054"></a> `007ce054` | `01 11 80 52` | mov w1,#0x88 | `FALL_THROUGH`
<a id="insn-007ce058"></a> `007ce058` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-007ce05c"></a> `007ce05c` | `24 f9 f2 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-007ce060"></a> `007ce060` | `e8 9e 40 f9` | ldr x8,[x23, #0x138] | `FALL_THROUGH`
<a id="insn-007ce064"></a> `007ce064` | `14 08 40 b9` | ldr w20,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007ce068"></a> `007ce068` | `01 11 80 52` | mov w1,#0x88 | `FALL_THROUGH`
<a id="insn-007ce06c"></a> `007ce06c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-007ce070"></a> `007ce070` | `1f f9 f2 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-007ce074"></a> `007ce074` | `15 0c 40 b9` | ldr w21,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-007ce078"></a> `007ce078` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-007ce07c"></a> `007ce07c` | `e0 e2 04 91` | add x0,x23,#0x138 | `FALL_THROUGH`
<a id="insn-007ce080"></a> `007ce080` | `88 a6 94 1a` | cinc w8,w20,lt | `FALL_THROUGH`
<a id="insn-007ce084"></a> `007ce084` | `03 11 80 52` | mov w3,#0x88 | `FALL_THROUGH`
<a id="insn-007ce088"></a> `007ce088` | `bf 02 00 71` | cmp w21,#0x0 | `FALL_THROUGH`
<a id="insn-007ce08c"></a> `007ce08c` | `0a 7d 01 13` | asr w10,w8,#0x1 | `FALL_THROUGH`
<a id="insn-007ce090"></a> `007ce090` | `e8 e3 00 91` | add x8,sp,#0x38 | `FALL_THROUGH`
<a id="insn-007ce094"></a> `007ce094` | `a9 a6 95 1a` | cinc w9,w21,lt | `FALL_THROUGH`
<a id="insn-007ce098"></a> `007ce098` | `29 7d 01 13` | asr w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-007ce09c"></a> `007ce09c` | `41 cd 00 11` | add w1,w10,#0x33 | `FALL_THROUGH`
<a id="insn-007ce0a0"></a> `007ce0a0` | `22 55 05 11` | add w2,w9,#0x155 | `FALL_THROUGH`
<a id="insn-007ce0a4"></a> `007ce0a4` | `6c f3 09 94` | bl 0x00a4ae54 | `UNCONDITIONAL_CALL`
<a id="insn-007ce0a8"></a> `007ce0a8` | `e0 1f 40 f9` | ldr x0,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce0ac"></a> `007ce0ac` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007ce0b0"></a> `007ce0b0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce0b4"></a> `007ce0b4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-007ce0b8"></a> `007ce0b8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce0bc"></a> `007ce0bc` | `c8 26 00 f0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce0c0"></a> `007ce0c0` | `08 e1 3e 91` | add x8,x8,#0xfb8 | `FALL_THROUGH`
<a id="insn-007ce0c4"></a> `007ce0c4` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-007ce0c8"></a> `007ce0c8` | `08 16 00 36` | tbz w8,#0x0,0x007ce388 | `CONDITIONAL_JUMP`
<a id="insn-007ce0cc"></a> `007ce0cc` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-007ce0d0"></a> `007ce0d0` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-007ce0d4"></a> `007ce0d4` | `c8 04 f3 97` | bl 0x0048f3f4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce0d8"></a> `007ce0d8` | `82 26 00 b0` | adrp x2,0xc9f000 | `FALL_THROUGH`
<a id="insn-007ce0dc"></a> `007ce0dc` | `c0 26 00 f0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce0e0"></a> `007ce0e0` | `00 00 3e 91` | add x0,x0,#0xf80 | `FALL_THROUGH`
<a id="insn-007ce0e4"></a> `007ce0e4` | `42 78 46 f9` | ldr x2,[x2, #0xcf0] | `FALL_THROUGH`
<a id="insn-007ce0e8"></a> `007ce0e8` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-007ce0ec"></a> `007ce0ec` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-007ce0f0"></a> `007ce0f0` | `e3 01 80 52` | mov w3,#0xf | `FALL_THROUGH`
<a id="insn-007ce0f4"></a> `007ce0f4` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-007ce0f8"></a> `007ce0f8` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-007ce0fc"></a> `007ce0fc` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-007ce100"></a> `007ce100` | `5f cb f2 97` | bl 0x00480e7c | `UNCONDITIONAL_CALL`
<a id="insn-007ce104"></a> `007ce104` | `e0 0b c0 3d` | ldr q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce108"></a> `007ce108` | `f8 1a 46 f9` | ldr x24,[x23, #0xc30] | `FALL_THROUGH`
<a id="insn-007ce10c"></a> `007ce10c` | `f7 a2 30 91` | add x23,x23,#0xc28 | `FALL_THROUGH`
<a id="insn-007ce110"></a> `007ce110` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce114"></a> `007ce114` | `e0 02 80 3d` | str q0,[x23] | `FALL_THROUGH`
<a id="insn-007ce118"></a> `007ce118` | `78 01 00 b4` | cbz x24,0x007ce144 | `CONDITIONAL_JUMP`
<a id="insn-007ce11c"></a> `007ce11c` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-007ce120"></a> `007ce120` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ce124"></a> `007ce124` | `0b 2a 12 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-007ce128"></a> `007ce128` | `e0 00 00 b5` | cbnz x0,0x007ce144 | `CONDITIONAL_JUMP`
<a id="insn-007ce12c"></a> `007ce12c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-007ce130"></a> `007ce130` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce134"></a> `007ce134` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce138"></a> `007ce138` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce13c"></a> `007ce13c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce140"></a> `007ce140` | `64 3a 12 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce144"></a> `007ce144` | `f8 17 40 f9` | ldr x24,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-007ce148"></a> `007ce148` | `78 01 00 b4` | cbz x24,0x007ce174 | `CONDITIONAL_JUMP`
<a id="insn-007ce14c"></a> `007ce14c` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-007ce150"></a> `007ce150` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ce154"></a> `007ce154` | `ff 29 12 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-007ce158"></a> `007ce158` | `e0 00 00 b5` | cbnz x0,0x007ce174 | `CONDITIONAL_JUMP`
<a id="insn-007ce15c"></a> `007ce15c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-007ce160"></a> `007ce160` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce164"></a> `007ce164` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce168"></a> `007ce168` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce16c"></a> `007ce16c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce170"></a> `007ce170` | `58 3a 12 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce174"></a> `007ce174` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce178"></a> `007ce178` | `68 00 00 36` | tbz w8,#0x0,0x007ce184 | `CONDITIONAL_JUMP`
<a id="insn-007ce17c"></a> `007ce17c` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-007ce180"></a> `007ce180` | `60 3a 12 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007ce184"></a> `007ce184` | `f8 1f 40 f9` | ldr x24,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce188"></a> `007ce188` | `e8 83 00 91` | add x8,sp,#0x20 | `FALL_THROUGH`
<a id="insn-007ce18c"></a> `007ce18c` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007ce190"></a> `007ce190` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-007ce194"></a> `007ce194` | `62 04 80 52` | mov w2,#0x23 | `FALL_THROUGH`
<a id="insn-007ce198"></a> `007ce198` | `03 00 80 12` | mov w3,#0xffffffff | `FALL_THROUGH`
<a id="insn-007ce19c"></a> `007ce19c` | `2e f3 09 94` | bl 0x00a4ae54 | `UNCONDITIONAL_CALL`
<a id="insn-007ce1a0"></a> `007ce1a0` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce1a4"></a> `007ce1a4` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce1a8"></a> `007ce1a8` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce1ac"></a> `007ce1ac` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-007ce1b0"></a> `007ce1b0` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce1b4"></a> `007ce1b4` | `ca f2 09 94` | bl 0x00a4acdc | `UNCONDITIONAL_CALL`
<a id="insn-007ce1b8"></a> `007ce1b8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007ce1bc"></a> `007ce1bc` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce1c0"></a> `007ce1c0` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-007ce1c4"></a> `007ce1c4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce1c8"></a> `007ce1c8` | `9a 26 00 d0` | adrp x26,0xca0000 | `FALL_THROUGH`
<a id="insn-007ce1cc"></a> `007ce1cc` | `f7 07 40 f9` | ldr x23,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce1d0"></a> `007ce1d0` | `5a df 41 f9` | ldr x26,[x26, #0x3b8] | `FALL_THROUGH`
<a id="insn-007ce1d4"></a> `007ce1d4` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce1d8"></a> `007ce1d8` | `f7 00 00 b4` | cbz x23,0x007ce1f4 | `CONDITIONAL_JUMP`
<a id="insn-007ce1dc"></a> `007ce1dc` | `48 43 00 91` | add x8,x26,#0x10 | `FALL_THROUGH`
<a id="insn-007ce1e0"></a> `007ce1e0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007ce1e4"></a> `007ce1e4` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-007ce1e8"></a> `007ce1e8` | `03 34 f8 97` | bl 0x005db1f4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce1ec"></a> `007ce1ec` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007ce1f0"></a> `007ce1f0` | `44 3a 12 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007ce1f4"></a> `007ce1f4` | `9b 26 00 d0` | adrp x27,0xca0000 | `FALL_THROUGH`
<a id="insn-007ce1f8"></a> `007ce1f8` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce1fc"></a> `007ce1fc` | `7b e3 41 f9` | ldr x27,[x27, #0x3c0] | `FALL_THROUGH`
<a id="insn-007ce200"></a> `007ce200` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-007ce204"></a> `007ce204` | `b7 02 00 b4` | cbz x23,0x007ce258 | `CONDITIONAL_JUMP`
<a id="insn-007ce208"></a> `007ce208` | `f8 5a 40 f9` | ldr x24,[x23, #0xb0] | `FALL_THROUGH`
<a id="insn-007ce20c"></a> `007ce20c` | `68 43 00 91` | add x8,x27,#0x10 | `FALL_THROUGH`
<a id="insn-007ce210"></a> `007ce210` | `e8 02 00 f9` | str x8,[x23] | `FALL_THROUGH`
<a id="insn-007ce214"></a> `007ce214` | `78 01 00 b4` | cbz x24,0x007ce240 | `CONDITIONAL_JUMP`
<a id="insn-007ce218"></a> `007ce218` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-007ce21c"></a> `007ce21c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ce220"></a> `007ce220` | `cc 29 12 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-007ce224"></a> `007ce224` | `e0 00 00 b5` | cbnz x0,0x007ce240 | `CONDITIONAL_JUMP`
<a id="insn-007ce228"></a> `007ce228` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-007ce22c"></a> `007ce22c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce230"></a> `007ce230` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce234"></a> `007ce234` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce238"></a> `007ce238` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-007ce23c"></a> `007ce23c` | `25 3a 12 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce240"></a> `007ce240` | `48 43 00 91` | add x8,x26,#0x10 | `FALL_THROUGH`
<a id="insn-007ce244"></a> `007ce244` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007ce248"></a> `007ce248` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-007ce24c"></a> `007ce24c` | `ea 33 f8 97` | bl 0x005db1f4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce250"></a> `007ce250` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-007ce254"></a> `007ce254` | `2b 3a 12 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007ce258"></a> `007ce258` | `e8 1f 40 f9` | ldr x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce25c"></a> `007ce25c` | `f7 03 01 91` | add x23,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007ce260"></a> `007ce260` | `f3 db 04 a9` | stp x19,x22,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-007ce264"></a> `007ce264` | `f7 33 00 f9` | str x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007ce268"></a> `007ce268` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce26c"></a> `007ce26c` | `a8 25 00 90` | adrp x8,0xc82000 | `FALL_THROUGH`
<a id="insn-007ce270"></a> `007ce270` | `08 01 3a 91` | add x8,x8,#0xe80 | `FALL_THROUGH`
<a id="insn-007ce274"></a> `007ce274` | `ff a3 03 a9` | stp xzr,x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce278"></a> `007ce278` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-007ce27c"></a> `007ce27c` | `60 02 08 8b` | add x0,x19,x8 | `FALL_THROUGH`
<a id="insn-007ce280"></a> `007ce280` | `e6 23 00 91` | add x6,sp,#0x8 | `FALL_THROUGH`
<a id="insn-007ce284"></a> `007ce284` | `e7 03 01 91` | add x7,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007ce288"></a> `007ce288` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-007ce28c"></a> `007ce28c` | `62 06 80 52` | mov w2,#0x33 | `FALL_THROUGH`
<a id="insn-007ce290"></a> `007ce290` | `a3 2a 80 52` | mov w3,#0x155 | `FALL_THROUGH`
<a id="insn-007ce294"></a> `007ce294` | `e4 03 14 2a` | mov w4,w20 | `FALL_THROUGH`
<a id="insn-007ce298"></a> `007ce298` | `e5 03 15 2a` | mov w5,w21 | `FALL_THROUGH`
<a id="insn-007ce29c"></a> `007ce29c` | `27 b2 03 94` | bl 0x008bab38 | `UNCONDITIONAL_CALL`
<a id="insn-007ce2a0"></a> `007ce2a0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-007ce2a4"></a> `007ce2a4` | `f0 b1 03 94` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-007ce2a8"></a> `007ce2a8` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007ce2ac"></a> `007ce2ac` | `e8 03 01 91` | add x8,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007ce2b0"></a> `007ce2b0` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-007ce2b4"></a> `007ce2b4` | `80 00 00 54` | b.eq 0x007ce2c4 | `CONDITIONAL_JUMP`
<a id="insn-007ce2b8"></a> `007ce2b8` | `00 01 00 b4` | cbz x0,0x007ce2d8 | `CONDITIONAL_JUMP`
<a id="insn-007ce2bc"></a> `007ce2bc` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-007ce2c0"></a> `007ce2c0` | `03 00 00 14` | b 0x007ce2cc | `UNCONDITIONAL_JUMP`
<a id="insn-007ce2c4"></a> `007ce2c4` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-007ce2c8"></a> `007ce2c8` | `e0 03 01 91` | add x0,sp,#0x40 | `FALL_THROUGH`
<a id="insn-007ce2cc"></a> `007ce2cc` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007ce2d0"></a> `007ce2d0` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-007ce2d4"></a> `007ce2d4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce2d8"></a> `007ce2d8` | `f3 07 40 f9` | ldr x19,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce2dc"></a> `007ce2dc` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-007ce2e0"></a> `007ce2e0` | `f3 00 00 b4` | cbz x19,0x007ce2fc | `CONDITIONAL_JUMP`
<a id="insn-007ce2e4"></a> `007ce2e4` | `48 43 00 91` | add x8,x26,#0x10 | `FALL_THROUGH`
<a id="insn-007ce2e8"></a> `007ce2e8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ce2ec"></a> `007ce2ec` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-007ce2f0"></a> `007ce2f0` | `c1 33 f8 97` | bl 0x005db1f4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce2f4"></a> `007ce2f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ce2f8"></a> `007ce2f8` | `02 3a 12 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007ce2fc"></a> `007ce2fc` | `f3 1f 40 f9` | ldr x19,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce300"></a> `007ce300` | `ff 1f 00 f9` | str xzr,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-007ce304"></a> `007ce304` | `b3 02 00 b4` | cbz x19,0x007ce358 | `CONDITIONAL_JUMP`
<a id="insn-007ce308"></a> `007ce308` | `74 5a 40 f9` | ldr x20,[x19, #0xb0] | `FALL_THROUGH`
<a id="insn-007ce30c"></a> `007ce30c` | `68 43 00 91` | add x8,x27,#0x10 | `FALL_THROUGH`
<a id="insn-007ce310"></a> `007ce310` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-007ce314"></a> `007ce314` | `74 01 00 b4` | cbz x20,0x007ce340 | `CONDITIONAL_JUMP`
<a id="insn-007ce318"></a> `007ce318` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-007ce31c"></a> `007ce31c` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-007ce320"></a> `007ce320` | `8c 29 12 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-007ce324"></a> `007ce324` | `e0 00 00 b5` | cbnz x0,0x007ce340 | `CONDITIONAL_JUMP`
<a id="insn-007ce328"></a> `007ce328` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007ce32c"></a> `007ce32c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007ce330"></a> `007ce330` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-007ce334"></a> `007ce334` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007ce338"></a> `007ce338` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007ce33c"></a> `007ce33c` | `e5 39 12 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce340"></a> `007ce340` | `48 43 00 91` | add x8,x26,#0x10 | `FALL_THROUGH`
<a id="insn-007ce344"></a> `007ce344` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ce348"></a> `007ce348` | `08 04 05 f8` | str x8,[x0], #0x50 | `FALL_THROUGH`
<a id="insn-007ce34c"></a> `007ce34c` | `aa 33 f8 97` | bl 0x005db1f4 | `UNCONDITIONAL_CALL`
<a id="insn-007ce350"></a> `007ce350` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ce354"></a> `007ce354` | `eb 39 12 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007ce358"></a> `007ce358` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-007ce35c"></a> `007ce35c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007ce360"></a> `007ce360` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007ce364"></a> `007ce364` | `01 09 00 54` | b.ne 0x007ce484 | `CONDITIONAL_JUMP`
<a id="insn-007ce368"></a> `007ce368` | `f4 4f 4d a9` | ldp x20,x19,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-007ce36c"></a> `007ce36c` | `fb 4b 40 f9` | ldr x27,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-007ce370"></a> `007ce370` | `f6 57 4c a9` | ldp x22,x21,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-007ce374"></a> `007ce374` | `f8 5f 4b a9` | ldp x24,x23,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-007ce378"></a> `007ce378` | `fa 67 4a a9` | ldp x26,x25,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-007ce37c"></a> `007ce37c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007ce380"></a> `007ce380` | `ff 83 03 91` | add sp,sp,#0xe0 | `FALL_THROUGH`
<a id="insn-007ce384"></a> `007ce384` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007ce388"></a> `007ce388` | `c0 26 00 f0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce38c"></a> `007ce38c` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-007ce390"></a> `007ce390` | `c4 39 12 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce394"></a> `007ce394` | `c0 e9 ff 34` | cbz w0,0x007ce0cc | `CONDITIONAL_JUMP`
<a id="insn-007ce398"></a> `007ce398` | `c1 26 00 f0` | adrp x1,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce39c"></a> `007ce39c` | `21 00 3e 91` | add x1,x1,#0xf80 | `FALL_THROUGH`
<a id="insn-007ce3a0"></a> `007ce3a0` | `80 e5 ff f0` | adrp x0,0x481000 | `FALL_THROUGH`
<a id="insn-007ce3a4"></a> `007ce3a4` | `00 50 0d 91` | add x0,x0,#0x354 | `FALL_THROUGH`
<a id="insn-007ce3a8"></a> `007ce3a8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-007ce3ac"></a> `007ce3ac` | `c2 24 00 b0` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-007ce3b0"></a> `007ce3b0` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-007ce3b4"></a> `007ce3b4` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-007ce3b8"></a> `007ce3b8` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-007ce3bc"></a> `007ce3bc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-007ce3c0"></a> `007ce3c0` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-007ce3c4"></a> `007ce3c4` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-007ce3c8"></a> `007ce3c8` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-007ce3cc"></a> `007ce3cc` | `ad 39 12 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-007ce3d0"></a> `007ce3d0` | `c0 26 00 f0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-007ce3d4"></a> `007ce3d4` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-007ce3d8"></a> `007ce3d8` | `ba 39 12 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-007ce3dc"></a> `007ce3dc` | `3c ff ff 17` | b 0x007ce0cc | `UNCONDITIONAL_JUMP`
<a id="insn-007ce484"></a> `007ce484` | `ab 39 12 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007cdfcc`](#insn-007cdfcc) 範囲 `[['007cdfcc', '007ce007']]`
  - `CONDITIONAL_JUMP` [`007ce004`](#insn-007ce004) → [`007ce358`](#insn-007ce358)
  - `FALL_THROUGH` [`007ce004`](#insn-007ce004) → [`007ce008`](#insn-007ce008)
- ブロック [`007ce008`](#insn-007ce008) 範囲 `[['007ce008', '007ce00b']]`
  - `FALL_THROUGH` [`007ce008`](#insn-007ce008) → [`007ce00c`](#insn-007ce00c)
- ブロック [`007ce00c`](#insn-007ce00c) 範囲 `[['007ce00c', '007ce013']]`
  - `CONDITIONAL_JUMP` [`007ce010`](#insn-007ce010) → [`007ce034`](#insn-007ce034)
  - `FALL_THROUGH` [`007ce010`](#insn-007ce010) → [`007ce014`](#insn-007ce014)
- ブロック [`007ce014`](#insn-007ce014) 範囲 `[['007ce014', '007ce033']]`
  - `UNCONDITIONAL_JUMP` [`007ce030`](#insn-007ce030) → [`007ce038`](#insn-007ce038)
- ブロック [`007ce034`](#insn-007ce034) 範囲 `[['007ce034', '007ce037']]`
  - `FALL_THROUGH` [`007ce034`](#insn-007ce034) → [`007ce038`](#insn-007ce038)
- ブロック [`007ce038`](#insn-007ce038) 範囲 `[['007ce038', '007ce083']]`
  - `FALL_THROUGH` [`007ce080`](#insn-007ce080) → [`007ce084`](#insn-007ce084)
- ブロック [`007ce084`](#insn-007ce084) 範囲 `[['007ce084', '007ce0cb']]`
  - `CONDITIONAL_JUMP` [`007ce0c8`](#insn-007ce0c8) → [`007ce388`](#insn-007ce388)
  - `FALL_THROUGH` [`007ce0c8`](#insn-007ce0c8) → [`007ce0cc`](#insn-007ce0cc)
- ブロック [`007ce0cc`](#insn-007ce0cc) 範囲 `[['007ce0cc', '007ce11b']]`
  - `CONDITIONAL_JUMP` [`007ce118`](#insn-007ce118) → [`007ce144`](#insn-007ce144)
  - `FALL_THROUGH` [`007ce118`](#insn-007ce118) → [`007ce11c`](#insn-007ce11c)
- ブロック [`007ce11c`](#insn-007ce11c) 範囲 `[['007ce11c', '007ce123']]`
  - `FALL_THROUGH` [`007ce120`](#insn-007ce120) → [`007ce124`](#insn-007ce124)
- ブロック [`007ce124`](#insn-007ce124) 範囲 `[['007ce124', '007ce12b']]`
  - `CONDITIONAL_JUMP` [`007ce128`](#insn-007ce128) → [`007ce144`](#insn-007ce144)
  - `FALL_THROUGH` [`007ce128`](#insn-007ce128) → [`007ce12c`](#insn-007ce12c)
- ブロック [`007ce12c`](#insn-007ce12c) 範囲 `[['007ce12c', '007ce13b']]`
  - `FALL_THROUGH` [`007ce138`](#insn-007ce138) → [`007ce13c`](#insn-007ce13c)
- ブロック [`007ce13c`](#insn-007ce13c) 範囲 `[['007ce13c', '007ce143']]`
  - `FALL_THROUGH` [`007ce140`](#insn-007ce140) → [`007ce144`](#insn-007ce144)
- ブロック [`007ce144`](#insn-007ce144) 範囲 `[['007ce144', '007ce14b']]`
  - `CONDITIONAL_JUMP` [`007ce148`](#insn-007ce148) → [`007ce174`](#insn-007ce174)
  - `FALL_THROUGH` [`007ce148`](#insn-007ce148) → [`007ce14c`](#insn-007ce14c)
- ブロック [`007ce14c`](#insn-007ce14c) 範囲 `[['007ce14c', '007ce14f']]`
  - `FALL_THROUGH` [`007ce14c`](#insn-007ce14c) → [`007ce150`](#insn-007ce150)
- ブロック [`007ce150`](#insn-007ce150) 範囲 `[['007ce150', '007ce15b']]`
  - `CONDITIONAL_JUMP` [`007ce158`](#insn-007ce158) → [`007ce174`](#insn-007ce174)
  - `FALL_THROUGH` [`007ce158`](#insn-007ce158) → [`007ce15c`](#insn-007ce15c)
- ブロック [`007ce15c`](#insn-007ce15c) 範囲 `[['007ce15c', '007ce173']]`
  - `FALL_THROUGH` [`007ce170`](#insn-007ce170) → [`007ce174`](#insn-007ce174)
- ブロック [`007ce174`](#insn-007ce174) 範囲 `[['007ce174', '007ce17b']]`
  - `CONDITIONAL_JUMP` [`007ce178`](#insn-007ce178) → [`007ce184`](#insn-007ce184)
  - `FALL_THROUGH` [`007ce178`](#insn-007ce178) → [`007ce17c`](#insn-007ce17c)
- ブロック [`007ce17c`](#insn-007ce17c) 範囲 `[['007ce17c', '007ce183']]`
  - `FALL_THROUGH` [`007ce180`](#insn-007ce180) → [`007ce184`](#insn-007ce184)
- ブロック [`007ce184`](#insn-007ce184) 範囲 `[['007ce184', '007ce1db']]`
  - `CONDITIONAL_JUMP` [`007ce1d8`](#insn-007ce1d8) → [`007ce1f4`](#insn-007ce1f4)
  - `FALL_THROUGH` [`007ce1d8`](#insn-007ce1d8) → [`007ce1dc`](#insn-007ce1dc)
- ブロック [`007ce1dc`](#insn-007ce1dc) 範囲 `[['007ce1dc', '007ce1eb']]`
  - `FALL_THROUGH` [`007ce1e8`](#insn-007ce1e8) → [`007ce1ec`](#insn-007ce1ec)
- ブロック [`007ce1ec`](#insn-007ce1ec) 範囲 `[['007ce1ec', '007ce1f3']]`
  - `FALL_THROUGH` [`007ce1f0`](#insn-007ce1f0) → [`007ce1f4`](#insn-007ce1f4)
- ブロック [`007ce1f4`](#insn-007ce1f4) 範囲 `[['007ce1f4', '007ce1f7']]`
  - `FALL_THROUGH` [`007ce1f4`](#insn-007ce1f4) → [`007ce1f8`](#insn-007ce1f8)
- ブロック [`007ce1f8`](#insn-007ce1f8) 範囲 `[['007ce1f8', '007ce207']]`
  - `CONDITIONAL_JUMP` [`007ce204`](#insn-007ce204) → [`007ce258`](#insn-007ce258)
  - `FALL_THROUGH` [`007ce204`](#insn-007ce204) → [`007ce208`](#insn-007ce208)
- ブロック [`007ce208`](#insn-007ce208) 範囲 `[['007ce208', '007ce217']]`
  - `CONDITIONAL_JUMP` [`007ce214`](#insn-007ce214) → [`007ce240`](#insn-007ce240)
  - `FALL_THROUGH` [`007ce214`](#insn-007ce214) → [`007ce218`](#insn-007ce218)
- ブロック [`007ce218`](#insn-007ce218) 範囲 `[['007ce218', '007ce21f']]`
  - `FALL_THROUGH` [`007ce21c`](#insn-007ce21c) → [`007ce220`](#insn-007ce220)
- ブロック [`007ce220`](#insn-007ce220) 範囲 `[['007ce220', '007ce227']]`
  - `CONDITIONAL_JUMP` [`007ce224`](#insn-007ce224) → [`007ce240`](#insn-007ce240)
  - `FALL_THROUGH` [`007ce224`](#insn-007ce224) → [`007ce228`](#insn-007ce228)
- ブロック [`007ce228`](#insn-007ce228) 範囲 `[['007ce228', '007ce237']]`
  - `FALL_THROUGH` [`007ce234`](#insn-007ce234) → [`007ce238`](#insn-007ce238)
- ブロック [`007ce238`](#insn-007ce238) 範囲 `[['007ce238', '007ce23f']]`
  - `FALL_THROUGH` [`007ce23c`](#insn-007ce23c) → [`007ce240`](#insn-007ce240)
- ブロック [`007ce240`](#insn-007ce240) 範囲 `[['007ce240', '007ce257']]`
  - `FALL_THROUGH` [`007ce254`](#insn-007ce254) → [`007ce258`](#insn-007ce258)
- ブロック [`007ce258`](#insn-007ce258) 範囲 `[['007ce258', '007ce2b7']]`
  - `CONDITIONAL_JUMP` [`007ce2b4`](#insn-007ce2b4) → [`007ce2c4`](#insn-007ce2c4)
  - `FALL_THROUGH` [`007ce2b4`](#insn-007ce2b4) → [`007ce2b8`](#insn-007ce2b8)
- ブロック [`007ce2b8`](#insn-007ce2b8) 範囲 `[['007ce2b8', '007ce2bb']]`
  - `CONDITIONAL_JUMP` [`007ce2b8`](#insn-007ce2b8) → [`007ce2d8`](#insn-007ce2d8)
  - `FALL_THROUGH` [`007ce2b8`](#insn-007ce2b8) → [`007ce2bc`](#insn-007ce2bc)
- ブロック [`007ce2bc`](#insn-007ce2bc) 範囲 `[['007ce2bc', '007ce2c3']]`
  - `UNCONDITIONAL_JUMP` [`007ce2c0`](#insn-007ce2c0) → [`007ce2cc`](#insn-007ce2cc)
- ブロック [`007ce2c4`](#insn-007ce2c4) 範囲 `[['007ce2c4', '007ce2cb']]`
  - `FALL_THROUGH` [`007ce2c8`](#insn-007ce2c8) → [`007ce2cc`](#insn-007ce2cc)
- ブロック [`007ce2cc`](#insn-007ce2cc) 範囲 `[['007ce2cc', '007ce2d7']]`
  - `FALL_THROUGH` [`007ce2d4`](#insn-007ce2d4) → [`007ce2d8`](#insn-007ce2d8)
- ブロック [`007ce2d8`](#insn-007ce2d8) 範囲 `[['007ce2d8', '007ce2e3']]`
  - `CONDITIONAL_JUMP` [`007ce2e0`](#insn-007ce2e0) → [`007ce2fc`](#insn-007ce2fc)
  - `FALL_THROUGH` [`007ce2e0`](#insn-007ce2e0) → [`007ce2e4`](#insn-007ce2e4)
- ブロック [`007ce2e4`](#insn-007ce2e4) 範囲 `[['007ce2e4', '007ce2f3']]`
  - `FALL_THROUGH` [`007ce2f0`](#insn-007ce2f0) → [`007ce2f4`](#insn-007ce2f4)
- ブロック [`007ce2f4`](#insn-007ce2f4) 範囲 `[['007ce2f4', '007ce2fb']]`
  - `FALL_THROUGH` [`007ce2f8`](#insn-007ce2f8) → [`007ce2fc`](#insn-007ce2fc)
- ブロック [`007ce2fc`](#insn-007ce2fc) 範囲 `[['007ce2fc', '007ce307']]`
  - `CONDITIONAL_JUMP` [`007ce304`](#insn-007ce304) → [`007ce358`](#insn-007ce358)
  - `FALL_THROUGH` [`007ce304`](#insn-007ce304) → [`007ce308`](#insn-007ce308)
- ブロック [`007ce308`](#insn-007ce308) 範囲 `[['007ce308', '007ce317']]`
  - `CONDITIONAL_JUMP` [`007ce314`](#insn-007ce314) → [`007ce340`](#insn-007ce340)
  - `FALL_THROUGH` [`007ce314`](#insn-007ce314) → [`007ce318`](#insn-007ce318)
- ブロック [`007ce318`](#insn-007ce318) 範囲 `[['007ce318', '007ce327']]`
  - `CONDITIONAL_JUMP` [`007ce324`](#insn-007ce324) → [`007ce340`](#insn-007ce340)
  - `FALL_THROUGH` [`007ce324`](#insn-007ce324) → [`007ce328`](#insn-007ce328)
- ブロック [`007ce328`](#insn-007ce328) 範囲 `[['007ce328', '007ce333']]`
  - `FALL_THROUGH` [`007ce330`](#insn-007ce330) → [`007ce334`](#insn-007ce334)
- ブロック [`007ce334`](#insn-007ce334) 範囲 `[['007ce334', '007ce33f']]`
  - `FALL_THROUGH` [`007ce33c`](#insn-007ce33c) → [`007ce340`](#insn-007ce340)
- ブロック [`007ce340`](#insn-007ce340) 範囲 `[['007ce340', '007ce357']]`
  - `FALL_THROUGH` [`007ce354`](#insn-007ce354) → [`007ce358`](#insn-007ce358)
- ブロック [`007ce358`](#insn-007ce358) 範囲 `[['007ce358', '007ce367']]`
  - `CONDITIONAL_JUMP` [`007ce364`](#insn-007ce364) → [`007ce484`](#insn-007ce484)
  - `FALL_THROUGH` [`007ce364`](#insn-007ce364) → [`007ce368`](#insn-007ce368)
- ブロック [`007ce368`](#insn-007ce368) 範囲 `[['007ce368', '007ce387']]`
- ブロック [`007ce388`](#insn-007ce388) 範囲 `[['007ce388', '007ce397']]`
  - `CONDITIONAL_JUMP` [`007ce394`](#insn-007ce394) → [`007ce0cc`](#insn-007ce0cc)
  - `FALL_THROUGH` [`007ce394`](#insn-007ce394) → [`007ce398`](#insn-007ce398)
- ブロック [`007ce398`](#insn-007ce398) 範囲 `[['007ce398', '007ce3df']]`
  - `UNCONDITIONAL_JUMP` [`007ce3dc`](#insn-007ce3dc) → [`007ce0cc`](#insn-007ce0cc)
- ブロック [`007ce484`](#insn-007ce484) 範囲 `[['007ce484', '007ce487']]`

## 命令位置別の参照

- [`007cdfd0`](#insn-007cdfd0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdfd4`](#insn-007cdfd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdfd8`](#insn-007cdfd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdfdc`](#insn-007cdfdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdfe0`](#insn-007cdfe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdfe4`](#insn-007cdfe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007cdffc`](#insn-007cdffc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce000`](#insn-007ce000) → [`00a36078`](../00a36/00a36078.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a36078` · 推定シンボル `None` · 推定型 `None`
- [`007ce004`](#insn-007ce004) → [`007ce358`](#insn-007ce358) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce00c`](#insn-007ce00c) → `00ca99f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce010`](#insn-007ce010) → [`007ce034`](#insn-007ce034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce018`](#insn-007ce018) → `00c6aaa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`007ce020`](#insn-007ce020) → `00c765e0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`007ce028`](#insn-007ce028) → [`00c5d260`](../00c5d/00c5d260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d260` · 推定シンボル `None` · 推定型 `None`
- [`007ce030`](#insn-007ce030) → [`007ce038`](#insn-007ce038) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce03c`](#insn-007ce03c) → [`008062d4`](../00806/008062d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008062d4` · 推定シンボル `None` · 推定型 `None`
- [`007ce048`](#insn-007ce048) → [`00a360d4`](../00a36/00a360d4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a360d4` · 推定シンボル `None` · 推定型 `None`
- [`007ce05c`](#insn-007ce05c) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`007ce070`](#insn-007ce070) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`007ce0a4`](#insn-007ce0a4) → [`00a4ae54`](../00a4a/00a4ae54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae54` · 推定シンボル `None` · 推定型 `None`
- [`007ce0a8`](#insn-007ce0a8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce0c4`](#insn-007ce0c4) → `00ca9fb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`007ce0c8`](#insn-007ce0c8) → [`007ce388`](#insn-007ce388) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce0d4`](#insn-007ce0d4) → [`0048f3f4`](../0048f/0048f3f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048f3f4` · 推定シンボル `None` · 推定型 `None`
- [`007ce0e0`](#insn-007ce0e0) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce0e4`](#insn-007ce0e4) → `00c9fcf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007ce0e4`](#insn-007ce0e4) → `00caa058`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`007ce100`](#insn-007ce100) → [`00480e7c`](../00480/00480e7c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00480e7c` · 推定シンボル `None` · 推定型 `None`
- [`007ce104`](#insn-007ce104) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce110`](#insn-007ce110) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce118`](#insn-007ce118) → [`007ce144`](#insn-007ce144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce124`](#insn-007ce124) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`007ce128`](#insn-007ce128) → [`007ce144`](#insn-007ce144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce140`](#insn-007ce140) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`007ce144`](#insn-007ce144) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce148`](#insn-007ce148) → [`007ce174`](#insn-007ce174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce154`](#insn-007ce154) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`007ce158`](#insn-007ce158) → [`007ce174`](#insn-007ce174) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce170`](#insn-007ce170) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`007ce174`](#insn-007ce174) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce178`](#insn-007ce178) → [`007ce184`](#insn-007ce184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce17c`](#insn-007ce17c) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce180`](#insn-007ce180) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007ce184`](#insn-007ce184) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce19c`](#insn-007ce19c) → [`00a4ae54`](../00a4a/00a4ae54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae54` · 推定シンボル `None` · 推定型 `None`
- [`007ce1a0`](#insn-007ce1a0) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1a4`](#insn-007ce1a4) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1a8`](#insn-007ce1a8) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1b4`](#insn-007ce1b4) → [`00a4acdc`](../00a4a/00a4acdc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4acdc` · 推定シンボル `None` · 推定型 `None`
- [`007ce1cc`](#insn-007ce1cc) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1d0`](#insn-007ce1d0) → `00ca03b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007ce1d4`](#insn-007ce1d4) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1d8`](#insn-007ce1d8) → [`007ce1f4`](#insn-007ce1f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1e4`](#insn-007ce1e4) → `00c907a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce1e8`](#insn-007ce1e8) → [`005db1f4`](../005db/005db1f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005db1f4` · 推定シンボル `None` · 推定型 `None`
- [`007ce1f0`](#insn-007ce1f0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007ce1f8`](#insn-007ce1f8) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce1fc`](#insn-007ce1fc) → `00ca03c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007ce200`](#insn-007ce200) → `Stack[-0xc0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce204`](#insn-007ce204) → [`007ce258`](#insn-007ce258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce210`](#insn-007ce210) → `00c90800`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce214`](#insn-007ce214) → [`007ce240`](#insn-007ce240) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce220`](#insn-007ce220) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`007ce224`](#insn-007ce224) → [`007ce240`](#insn-007ce240) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce23c`](#insn-007ce23c) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`007ce248`](#insn-007ce248) → `00c907a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce24c`](#insn-007ce24c) → [`005db1f4`](../005db/005db1f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005db1f4` · 推定シンボル `None` · 推定型 `None`
- [`007ce254`](#insn-007ce254) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007ce258`](#insn-007ce258) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce260`](#insn-007ce260) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce264`](#insn-007ce264) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce268`](#insn-007ce268) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce274`](#insn-007ce274) → `00c82e80`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce274`](#insn-007ce274) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce29c`](#insn-007ce29c) → [`008bab38`](../008ba/008bab38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bab38` · 推定シンボル `None` · 推定型 `None`
- [`007ce2a4`](#insn-007ce2a4) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`007ce2a8`](#insn-007ce2a8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2b4`](#insn-007ce2b4) → [`007ce2c4`](#insn-007ce2c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2b8`](#insn-007ce2b8) → [`007ce2d8`](#insn-007ce2d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2c0`](#insn-007ce2c0) → [`007ce2cc`](#insn-007ce2cc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2cc`](#insn-007ce2cc) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2d0`](#insn-007ce2d0) → `00c82ea0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007ce2d0`](#insn-007ce2d0) → `00c82ea8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce2d4`](#insn-007ce2d4) → [`00802e04`](../00802/00802e04.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00802e04` · 推定シンボル `None` · 推定型 `None`
- [`007ce2d4`](#insn-007ce2d4) → [`00802e08`](../00802/00802e08.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00802e08` · 推定シンボル `None` · 推定型 `None`
- [`007ce2d8`](#insn-007ce2d8) → `Stack[-0xd8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2dc`](#insn-007ce2dc) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2e0`](#insn-007ce2e0) → [`007ce2fc`](#insn-007ce2fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce2ec`](#insn-007ce2ec) → `00c907a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce2f0`](#insn-007ce2f0) → [`005db1f4`](../005db/005db1f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005db1f4` · 推定シンボル `None` · 推定型 `None`
- [`007ce2f8`](#insn-007ce2f8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007ce2fc`](#insn-007ce2fc) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce300`](#insn-007ce300) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce304`](#insn-007ce304) → [`007ce358`](#insn-007ce358) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce310`](#insn-007ce310) → `00c90800`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce314`](#insn-007ce314) → [`007ce340`](#insn-007ce340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce320`](#insn-007ce320) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`007ce324`](#insn-007ce324) → [`007ce340`](#insn-007ce340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce33c`](#insn-007ce33c) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`007ce348`](#insn-007ce348) → `00c907a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ce34c`](#insn-007ce34c) → [`005db1f4`](../005db/005db1f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005db1f4` · 推定シンボル `None` · 推定型 `None`
- [`007ce354`](#insn-007ce354) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007ce35c`](#insn-007ce35c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce364`](#insn-007ce364) → [`007ce484`](#insn-007ce484) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce368`](#insn-007ce368) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce36c`](#insn-007ce36c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce370`](#insn-007ce370) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce374`](#insn-007ce374) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce378`](#insn-007ce378) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce37c`](#insn-007ce37c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce38c`](#insn-007ce38c) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`007ce390`](#insn-007ce390) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`007ce394`](#insn-007ce394) → [`007ce0cc`](#insn-007ce0cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce39c`](#insn-007ce39c) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3a4`](#insn-007ce3a4) → [`00481354`](../00481/00481354.md) · `PARAM` · `ANALYSIS` · 関数 `00481354` · 推定シンボル `None` · 推定型 `None`
- [`007ce3b0`](#insn-007ce3b0) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`007ce3b4`](#insn-007ce3b4) → `00ca9f88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3b8`](#insn-007ce3b8) → `00ca9f80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3b8`](#insn-007ce3b8) → `00ca9f88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c0`](#insn-007ce3c0) → `00ca9fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c0`](#insn-007ce3c0) → `00ca9fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c4`](#insn-007ce3c4) → `00ca9fa0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c8`](#insn-007ce3c8) → `00ca9f90`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c8`](#insn-007ce3c8) → `00ca9f98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3c8`](#insn-007ce3c8) → `00ca9fa0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`007ce3cc`](#insn-007ce3cc) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`007ce3d4`](#insn-007ce3d4) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`007ce3d8`](#insn-007ce3d8) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`007ce3dc`](#insn-007ce3dc) → [`007ce0cc`](#insn-007ce0cc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ce484`](#insn-007ce484) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007cdfd0`](#insn-007cdfd0)

~~~json
{
  "source": "007cdfd0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdfd4`](#insn-007cdfd4)

~~~json
{
  "source": "007cdfd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdfd8`](#insn-007cdfd8)

~~~json
{
  "source": "007cdfd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdfdc`](#insn-007cdfdc)

~~~json
{
  "source": "007cdfdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdfe0`](#insn-007cdfe0)

~~~json
{
  "source": "007cdfe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdfe4`](#insn-007cdfe4)

~~~json
{
  "source": "007cdfe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007cdffc`](#insn-007cdffc)

~~~json
{
  "source": "007cdffc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce000`](#insn-007ce000)

~~~json
{
  "source": "007ce000",
  "target": "00a36078",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce004`](#insn-007ce004)

~~~json
{
  "source": "007ce004",
  "target": "007ce358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce00c`](#insn-007ce00c)

~~~json
{
  "source": "007ce00c",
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
- 参照命令 [`007ce010`](#insn-007ce010)

~~~json
{
  "source": "007ce010",
  "target": "007ce034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce018`](#insn-007ce018)

~~~json
{
  "source": "007ce018",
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
- 参照命令 [`007ce020`](#insn-007ce020)

~~~json
{
  "source": "007ce020",
  "target": "00c765e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c765e0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce028`](#insn-007ce028)

~~~json
{
  "source": "007ce028",
  "target": "00c5d260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce030`](#insn-007ce030)

~~~json
{
  "source": "007ce030",
  "target": "007ce038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce03c`](#insn-007ce03c)

~~~json
{
  "source": "007ce03c",
  "target": "008062d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce048`](#insn-007ce048)

~~~json
{
  "source": "007ce048",
  "target": "00a360d4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce05c`](#insn-007ce05c)

~~~json
{
  "source": "007ce05c",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce070`](#insn-007ce070)

~~~json
{
  "source": "007ce070",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce0a4`](#insn-007ce0a4)

~~~json
{
  "source": "007ce0a4",
  "target": "00a4ae54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce0a8`](#insn-007ce0a8)

~~~json
{
  "source": "007ce0a8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce0c4`](#insn-007ce0c4)

~~~json
{
  "source": "007ce0c4",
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
- 参照命令 [`007ce0c8`](#insn-007ce0c8)

~~~json
{
  "source": "007ce0c8",
  "target": "007ce388",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce0d4`](#insn-007ce0d4)

~~~json
{
  "source": "007ce0d4",
  "target": "0048f3f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce0e0`](#insn-007ce0e0)

~~~json
{
  "source": "007ce0e0",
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
- 参照命令 [`007ce0e4`](#insn-007ce0e4)

~~~json
{
  "source": "007ce0e4",
  "target": "00c9fcf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fcf0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce0e4`](#insn-007ce0e4)

~~~json
{
  "source": "007ce0e4",
  "target": "00caa058",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00caa058",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`007ce100`](#insn-007ce100)

~~~json
{
  "source": "007ce100",
  "target": "00480e7c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce104`](#insn-007ce104)

~~~json
{
  "source": "007ce104",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce110`](#insn-007ce110)

~~~json
{
  "source": "007ce110",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce118`](#insn-007ce118)

~~~json
{
  "source": "007ce118",
  "target": "007ce144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce124`](#insn-007ce124)

~~~json
{
  "source": "007ce124",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce128`](#insn-007ce128)

~~~json
{
  "source": "007ce128",
  "target": "007ce144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce140`](#insn-007ce140)

~~~json
{
  "source": "007ce140",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce144`](#insn-007ce144)

~~~json
{
  "source": "007ce144",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce148`](#insn-007ce148)

~~~json
{
  "source": "007ce148",
  "target": "007ce174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce154`](#insn-007ce154)

~~~json
{
  "source": "007ce154",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce158`](#insn-007ce158)

~~~json
{
  "source": "007ce158",
  "target": "007ce174",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce170`](#insn-007ce170)

~~~json
{
  "source": "007ce170",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce174`](#insn-007ce174)

~~~json
{
  "source": "007ce174",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce178`](#insn-007ce178)

~~~json
{
  "source": "007ce178",
  "target": "007ce184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce17c`](#insn-007ce17c)

~~~json
{
  "source": "007ce17c",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce180`](#insn-007ce180)

~~~json
{
  "source": "007ce180",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce184`](#insn-007ce184)

~~~json
{
  "source": "007ce184",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce19c`](#insn-007ce19c)

~~~json
{
  "source": "007ce19c",
  "target": "00a4ae54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce1a0`](#insn-007ce1a0)

~~~json
{
  "source": "007ce1a0",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1a4`](#insn-007ce1a4)

~~~json
{
  "source": "007ce1a4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1a8`](#insn-007ce1a8)

~~~json
{
  "source": "007ce1a8",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1b4`](#insn-007ce1b4)

~~~json
{
  "source": "007ce1b4",
  "target": "00a4acdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce1cc`](#insn-007ce1cc)

~~~json
{
  "source": "007ce1cc",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1d0`](#insn-007ce1d0)

~~~json
{
  "source": "007ce1d0",
  "target": "00ca03b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca03b8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce1d4`](#insn-007ce1d4)

~~~json
{
  "source": "007ce1d4",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1d8`](#insn-007ce1d8)

~~~json
{
  "source": "007ce1d8",
  "target": "007ce1f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1e4`](#insn-007ce1e4)

~~~json
{
  "source": "007ce1e4",
  "target": "00c907a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c907a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce1e8`](#insn-007ce1e8)

~~~json
{
  "source": "007ce1e8",
  "target": "005db1f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce1f0`](#insn-007ce1f0)

~~~json
{
  "source": "007ce1f0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce1f8`](#insn-007ce1f8)

~~~json
{
  "source": "007ce1f8",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce1fc`](#insn-007ce1fc)

~~~json
{
  "source": "007ce1fc",
  "target": "00ca03c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca03c0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce200`](#insn-007ce200)

~~~json
{
  "source": "007ce200",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce204`](#insn-007ce204)

~~~json
{
  "source": "007ce204",
  "target": "007ce258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce210`](#insn-007ce210)

~~~json
{
  "source": "007ce210",
  "target": "00c90800",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c90800",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce214`](#insn-007ce214)

~~~json
{
  "source": "007ce214",
  "target": "007ce240",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce220`](#insn-007ce220)

~~~json
{
  "source": "007ce220",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce224`](#insn-007ce224)

~~~json
{
  "source": "007ce224",
  "target": "007ce240",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce23c`](#insn-007ce23c)

~~~json
{
  "source": "007ce23c",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce248`](#insn-007ce248)

~~~json
{
  "source": "007ce248",
  "target": "00c907a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c907a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce24c`](#insn-007ce24c)

~~~json
{
  "source": "007ce24c",
  "target": "005db1f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce254`](#insn-007ce254)

~~~json
{
  "source": "007ce254",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce258`](#insn-007ce258)

~~~json
{
  "source": "007ce258",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce260`](#insn-007ce260)

~~~json
{
  "source": "007ce260",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce264`](#insn-007ce264)

~~~json
{
  "source": "007ce264",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce268`](#insn-007ce268)

~~~json
{
  "source": "007ce268",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce274`](#insn-007ce274)

~~~json
{
  "source": "007ce274",
  "target": "00c82e80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c82e80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce274`](#insn-007ce274)

~~~json
{
  "source": "007ce274",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce29c`](#insn-007ce29c)

~~~json
{
  "source": "007ce29c",
  "target": "008bab38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2a4`](#insn-007ce2a4)

~~~json
{
  "source": "007ce2a4",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2a8`](#insn-007ce2a8)

~~~json
{
  "source": "007ce2a8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2b4`](#insn-007ce2b4)

~~~json
{
  "source": "007ce2b4",
  "target": "007ce2c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2b8`](#insn-007ce2b8)

~~~json
{
  "source": "007ce2b8",
  "target": "007ce2d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2c0`](#insn-007ce2c0)

~~~json
{
  "source": "007ce2c0",
  "target": "007ce2cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2cc`](#insn-007ce2cc)

~~~json
{
  "source": "007ce2cc",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2d0`](#insn-007ce2d0)

~~~json
{
  "source": "007ce2d0",
  "target": "00c82ea0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c82ea0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce2d0`](#insn-007ce2d0)

~~~json
{
  "source": "007ce2d0",
  "target": "00c82ea8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c82ea8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce2d4`](#insn-007ce2d4)

~~~json
{
  "source": "007ce2d4",
  "target": "00802e04",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2d4`](#insn-007ce2d4)

~~~json
{
  "source": "007ce2d4",
  "target": "00802e08",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2d8`](#insn-007ce2d8)

~~~json
{
  "source": "007ce2d8",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2dc`](#insn-007ce2dc)

~~~json
{
  "source": "007ce2dc",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2e0`](#insn-007ce2e0)

~~~json
{
  "source": "007ce2e0",
  "target": "007ce2fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce2ec`](#insn-007ce2ec)

~~~json
{
  "source": "007ce2ec",
  "target": "00c907a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c907a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce2f0`](#insn-007ce2f0)

~~~json
{
  "source": "007ce2f0",
  "target": "005db1f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2f8`](#insn-007ce2f8)

~~~json
{
  "source": "007ce2f8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce2fc`](#insn-007ce2fc)

~~~json
{
  "source": "007ce2fc",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce300`](#insn-007ce300)

~~~json
{
  "source": "007ce300",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce304`](#insn-007ce304)

~~~json
{
  "source": "007ce304",
  "target": "007ce358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce310`](#insn-007ce310)

~~~json
{
  "source": "007ce310",
  "target": "00c90800",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c90800",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce314`](#insn-007ce314)

~~~json
{
  "source": "007ce314",
  "target": "007ce340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce320`](#insn-007ce320)

~~~json
{
  "source": "007ce320",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce324`](#insn-007ce324)

~~~json
{
  "source": "007ce324",
  "target": "007ce340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce33c`](#insn-007ce33c)

~~~json
{
  "source": "007ce33c",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce348`](#insn-007ce348)

~~~json
{
  "source": "007ce348",
  "target": "00c907a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c907a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ce34c`](#insn-007ce34c)

~~~json
{
  "source": "007ce34c",
  "target": "005db1f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce354`](#insn-007ce354)

~~~json
{
  "source": "007ce354",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce35c`](#insn-007ce35c)

~~~json
{
  "source": "007ce35c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce364`](#insn-007ce364)

~~~json
{
  "source": "007ce364",
  "target": "007ce484",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce368`](#insn-007ce368)

~~~json
{
  "source": "007ce368",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce36c`](#insn-007ce36c)

~~~json
{
  "source": "007ce36c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce370`](#insn-007ce370)

~~~json
{
  "source": "007ce370",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce374`](#insn-007ce374)

~~~json
{
  "source": "007ce374",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce378`](#insn-007ce378)

~~~json
{
  "source": "007ce378",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce37c`](#insn-007ce37c)

~~~json
{
  "source": "007ce37c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce38c`](#insn-007ce38c)

~~~json
{
  "source": "007ce38c",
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
- 参照命令 [`007ce390`](#insn-007ce390)

~~~json
{
  "source": "007ce390",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce394`](#insn-007ce394)

~~~json
{
  "source": "007ce394",
  "target": "007ce0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce39c`](#insn-007ce39c)

~~~json
{
  "source": "007ce39c",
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
- 参照命令 [`007ce3a4`](#insn-007ce3a4)

~~~json
{
  "source": "007ce3a4",
  "target": "00481354",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce3b0`](#insn-007ce3b0)

~~~json
{
  "source": "007ce3b0",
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
- 参照命令 [`007ce3b4`](#insn-007ce3b4)

~~~json
{
  "source": "007ce3b4",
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
- 参照命令 [`007ce3b8`](#insn-007ce3b8)

~~~json
{
  "source": "007ce3b8",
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
- 参照命令 [`007ce3b8`](#insn-007ce3b8)

~~~json
{
  "source": "007ce3b8",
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
- 参照命令 [`007ce3c0`](#insn-007ce3c0)

~~~json
{
  "source": "007ce3c0",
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
- 参照命令 [`007ce3c0`](#insn-007ce3c0)

~~~json
{
  "source": "007ce3c0",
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
- 参照命令 [`007ce3c4`](#insn-007ce3c4)

~~~json
{
  "source": "007ce3c4",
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
- 参照命令 [`007ce3c8`](#insn-007ce3c8)

~~~json
{
  "source": "007ce3c8",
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
- 参照命令 [`007ce3c8`](#insn-007ce3c8)

~~~json
{
  "source": "007ce3c8",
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
- 参照命令 [`007ce3c8`](#insn-007ce3c8)

~~~json
{
  "source": "007ce3c8",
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
- 参照命令 [`007ce3cc`](#insn-007ce3cc)

~~~json
{
  "source": "007ce3cc",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce3d4`](#insn-007ce3d4)

~~~json
{
  "source": "007ce3d4",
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
- 参照命令 [`007ce3d8`](#insn-007ce3d8)

~~~json
{
  "source": "007ce3d8",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ce3dc`](#insn-007ce3dc)

~~~json
{
  "source": "007ce3dc",
  "target": "007ce0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ce484`](#insn-007ce484)

~~~json
{
  "source": "007ce484",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

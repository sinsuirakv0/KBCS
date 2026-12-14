# 008bbbfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008b941c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b9/008b941c.md) · 移動量 `+0x27e0`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0047.md#compare-acdc511a2fa67f504c36995e3b97cdf2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008bbbfc",
  "name": "FUN_008bbbfc",
  "size": 560,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "989df1e75c3d4a5552100ecfac59c857d01d7350b8d5e3e8ecebd84648f3119f",
  "source_text_sha256": "989df1e75c3d4a5552100ecfac59c857d01d7350b8d5e3e8ecebd84648f3119f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008bbbfc",
        "008bbe27"
      ],
      [
        "008bbe4c",
        "008bbe4f"
      ]
    ],
    "bytes_sha256": "1dda35e04e332a5ded0bc8fcf62683ab879580ab8a308ab67795e70f77c6ec13",
    "instruction_count": 140,
    "instruction_bytes": 560,
    "body_bytes": 560,
    "indirect": 3,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [008bbea0](../008bb/008bbea0.md)

## 呼び出し先

- [00480e7c](../00480/00480e7c.md)
- [0048d0e0](../0048d/0048d0e0.md)
- [008bf610](../008bf/008bf610.md)
- [00c58950](../00c58/00c58950.md)
- [00c5ca80](../00c5c/00c5ca80.md)
- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)
- [00c5cad0](../00c5c/00c5cad0.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3444 bytes

~~~c

void FUN_008bbbfc(long param_1,undefined8 param_2,undefined4 param_3,undefined4 param_4,
                 undefined4 param_5,byte param_6)

{
  undefined8 *puVar1;
  long lVar2;
  long *plVar3;
  int iVar4;
  undefined8 uVar5;
  long lVar6;
  long *plVar7;
  long lVar8;
  undefined8 local_90;
  long *plStack_88;
  undefined8 uStack_80;
  undefined8 uStack_78;
  long *local_70;
  long local_68;
  
  lVar2 = tpidr_el0;
  local_68 = *(long *)(lVar2 + 0x28);
  lVar8 = *(long *)(param_1 + 0x20);
  local_70 = (long *)0x0;
  plStack_88 = (long *)0x0;
  local_90 = 0;
  uStack_78 = 0;
  uStack_80 = 0;
  puVar1 = *(undefined8 **)(lVar8 + -0x10);
  if (puVar1 < *(undefined8 **)(lVar8 + -8)) {
    *puVar1 = 0;
    puVar1[1] = 0;
    *(undefined1 *)(puVar1 + 2) = 0;
    puVar1[3] = 0;
    puVar1[4] = 0;
    *(undefined8 **)(lVar8 + -0x10) = puVar1 + 5;
  }
  else {
    uVar5 = FUN_008bf610(lVar8 + -0x18,&local_90);
    plVar3 = local_70;
    *(undefined8 *)(lVar8 + -0x10) = uVar5;
    if ((local_70 != (long *)0x0) &&
       (lVar8 = FUN_00c58950(0xffffffffffffffff,local_70 + 1), lVar8 == 0)) {
      (**(code **)(*plVar3 + 0x10))(plVar3);
      _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
    }
  }
  if (((DAT_00ca9fb8 & 1) == 0) && (iVar4 = __cxa_guard_acquire(&DAT_00ca9fb8), iVar4 != 0)) {
    DAT_00ca9f88 = 0;
    DAT_00ca9f80 = &DAT_00ca9f88;
    DAT_00ca9fa8 = 0;
    DAT_00ca9fb0 = 0;
    DAT_00ca9fa0 = 0;
    DAT_00ca9f90 = 0;
    DAT_00ca9f98 = &DAT_00ca9fa0;
    __cxa_atexit(FUN_00481354,&DAT_00ca9f80,&PTR_LOOP_00c67be0);
                    /* try { // try from 008bbe18 to 009bbe1f has its CatchHandler @ 008befec */
    __cxa_guard_release(&DAT_00ca9fb8);
  }
  FUN_00480e7c(&local_90,&DAT_00ca9f80,param_2,PTR_DAT_00c9fcf0,0x1e,0,0,0);
  plVar3 = plStack_88;
  uVar5 = local_90;
  lVar8 = *(long *)(*(long *)(param_1 + 0x20) + -0x10);
  local_90 = 0;
  plStack_88 = (long *)0x0;
  plVar7 = *(long **)(lVar8 + -8);
  *(long **)(lVar8 + -8) = plVar3;
  *(undefined8 *)(lVar8 + -0x10) = uVar5;
  if ((plVar7 != (long *)0x0) && (lVar8 = FUN_00c58950(0xffffffffffffffff,plVar7 + 1), lVar8 == 0))
  {
    (**(code **)(*plVar7 + 0x10))(plVar7);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar7);
  }
  plVar3 = plStack_88;
                    /* try { // try from 008bbd38 to 009bbd43 has its CatchHandler @ 008beff4 */
                    /* try { // try from 008bbd44 to 009bbd73 has its CatchHandler @ 008beff0 */
  if ((plStack_88 != (long *)0x0) &&
     (lVar8 = FUN_00c58950(0xffffffffffffffff,plStack_88 + 1), lVar8 == 0)) {
    (**(code **)(*plVar3 + 0x10))(plVar3);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
  }
  lVar8 = *(long *)(*(long *)(param_1 + 0x20) + -0x10);
                    /* try { // try from 008bbd74 to 009bbe17 has its CatchHandler @ 008b49b4 */
  *(undefined4 *)(lVar8 + -0x28) = *(undefined4 *)(*(long *)(param_1 + 0x20) + -0x24);
  iVar4 = FUN_0048d0e0(*(undefined8 *)(lVar8 + -0x10));
  lVar8 = *(long *)(param_1 + 0x20);
  lVar6 = *(long *)(lVar8 + -0x10);
  *(int *)(lVar8 + -0x24) = *(int *)(lVar8 + -0x24) + iVar4;
  *(undefined4 *)(lVar6 + -0x24) = param_3;
  *(undefined4 *)(lVar6 + -0x20) = param_4;
  *(undefined4 *)(lVar6 + -0x1c) = param_5;
  *(byte *)(lVar6 + -0x18) = param_6 & 1;
  if (*(long *)(lVar2 + 0x28) == local_68) {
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
<a id="insn-008bbbfc"></a> `008bbbfc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-008bbc00"></a> `008bbc00` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008bbc04"></a> `008bbc04` | `fb 23 00 f9` | str x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008bbc08"></a> `008bbc08` | `fa 67 05 a9` | stp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008bbc0c"></a> `008bbc0c` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008bbc10"></a> `008bbc10` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008bbc14"></a> `008bbc14` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008bbc18"></a> `008bbc18` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-008bbc1c"></a> `008bbc1c` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008bbc20"></a> `008bbc20` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-008bbc24"></a> `008bbc24` | `f7 03 05 2a` | mov w23,w5 | `FALL_THROUGH`
<a id="insn-008bbc28"></a> `008bbc28` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-008bbc2c"></a> `008bbc2c` | `f3 03 04 2a` | mov w19,w4 | `FALL_THROUGH`
<a id="insn-008bbc30"></a> `008bbc30` | `f4 03 03 2a` | mov w20,w3 | `FALL_THROUGH`
<a id="insn-008bbc34"></a> `008bbc34` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-008bbc38"></a> `008bbc38` | `f5 03 02 2a` | mov w21,w2 | `FALL_THROUGH`
<a id="insn-008bbc3c"></a> `008bbc3c` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-008bbc40"></a> `008bbc40` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008bbc44"></a> `008bbc44` | `1b 10 40 f9` | ldr x27,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-008bbc48"></a> `008bbc48` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008bbc4c"></a> `008bbc4c` | `e0 03 00 ad` | stp q0,q0,[sp] | `FALL_THROUGH`
<a id="insn-008bbc50"></a> `008bbc50` | `68 27 7f a9` | ldp x8,x9,[x27, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbc54"></a> `008bbc54` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008bbc58"></a> `008bbc58` | `e2 00 00 54` | b.cs 0x008bbc74 | `CONDITIONAL_JUMP`
<a id="insn-008bbc5c"></a> `008bbc5c` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-008bbc60"></a> `008bbc60` | `1f 41 00 39` | strb wzr,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008bbc64"></a> `008bbc64` | `1f fd 01 a9` | stp xzr,xzr,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-008bbc68"></a> `008bbc68` | `08 a1 00 91` | add x8,x8,#0x28 | `FALL_THROUGH`
<a id="insn-008bbc6c"></a> `008bbc6c` | `68 03 1f f8` | stur x8,[x27, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbc70"></a> `008bbc70` | `11 00 00 14` | b 0x008bbcb4 | `UNCONDITIONAL_JUMP`
<a id="insn-008bbc74"></a> `008bbc74` | `60 63 00 d1` | sub x0,x27,#0x18 | `FALL_THROUGH`
<a id="insn-008bbc78"></a> `008bbc78` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-008bbc7c"></a> `008bbc7c` | `65 0e 00 94` | bl 0x008bf610 | `UNCONDITIONAL_CALL`
<a id="insn-008bbc80"></a> `008bbc80` | `f9 13 40 f9` | ldr x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008bbc84"></a> `008bbc84` | `60 03 1f f8` | stur x0,[x27, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbc88"></a> `008bbc88` | `79 01 00 b4` | cbz x25,0x008bbcb4 | `CONDITIONAL_JUMP`
<a id="insn-008bbc8c"></a> `008bbc8c` | `21 23 00 91` | add x1,x25,#0x8 | `FALL_THROUGH`
<a id="insn-008bbc90"></a> `008bbc90` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008bbc94"></a> `008bbc94` | `2f 73 0e 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-008bbc98"></a> `008bbc98` | `e0 00 00 b5` | cbnz x0,0x008bbcb4 | `CONDITIONAL_JUMP`
<a id="insn-008bbc9c"></a> `008bbc9c` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-008bbca0"></a> `008bbca0` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-008bbca4"></a> `008bbca4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008bbca8"></a> `008bbca8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bbcac"></a> `008bbcac` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-008bbcb0"></a> `008bbcb0` | `88 83 0e 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbcb4"></a> `008bbcb4` | `68 1f 00 d0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-008bbcb8"></a> `008bbcb8` | `08 e1 3e 91` | add x8,x8,#0xfb8 | `FALL_THROUGH`
<a id="insn-008bbcbc"></a> `008bbcbc` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-008bbcc0"></a> `008bbcc0` | `88 08 00 36` | tbz w8,#0x0,0x008bbdd0 | `CONDITIONAL_JUMP`
<a id="insn-008bbcc4"></a> `008bbcc4` | `22 1f 00 90` | adrp x2,0xc9f000 | `FALL_THROUGH`
<a id="insn-008bbcc8"></a> `008bbcc8` | `60 1f 00 d0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-008bbccc"></a> `008bbccc` | `00 00 3e 91` | add x0,x0,#0xf80 | `FALL_THROUGH`
<a id="insn-008bbcd0"></a> `008bbcd0` | `42 78 46 f9` | ldr x2,[x2, #0xcf0] | `FALL_THROUGH`
<a id="insn-008bbcd4"></a> `008bbcd4` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-008bbcd8"></a> `008bbcd8` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-008bbcdc"></a> `008bbcdc` | `c3 03 80 52` | mov w3,#0x1e | `FALL_THROUGH`
<a id="insn-008bbce0"></a> `008bbce0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-008bbce4"></a> `008bbce4` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-008bbce8"></a> `008bbce8` | `e6 03 1f 2a` | mov w6,wzr | `FALL_THROUGH`
<a id="insn-008bbcec"></a> `008bbcec` | `64 14 ef 97` | bl 0x00480e7c | `UNCONDITIONAL_CALL`
<a id="insn-008bbcf0"></a> `008bbcf0` | `c8 12 40 f9` | ldr x8,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-008bbcf4"></a> `008bbcf4` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-008bbcf8"></a> `008bbcf8` | `08 01 5f f8` | ldur x8,[x8, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbcfc"></a> `008bbcfc` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-008bbd00"></a> `008bbd00` | `18 81 5f f8` | ldur x24,[x8, #-0x8] | `FALL_THROUGH`
<a id="insn-008bbd04"></a> `008bbd04` | `00 01 9f 3c` | stur q0,[x8, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbd08"></a> `008bbd08` | `78 01 00 b4` | cbz x24,0x008bbd34 | `CONDITIONAL_JUMP`
<a id="insn-008bbd0c"></a> `008bbd0c` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-008bbd10"></a> `008bbd10` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008bbd14"></a> `008bbd14` | `0f 73 0e 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-008bbd18"></a> `008bbd18` | `e0 00 00 b5` | cbnz x0,0x008bbd34 | `CONDITIONAL_JUMP`
<a id="insn-008bbd1c"></a> `008bbd1c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-008bbd20"></a> `008bbd20` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008bbd24"></a> `008bbd24` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008bbd28"></a> `008bbd28` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bbd2c"></a> `008bbd2c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008bbd30"></a> `008bbd30` | `68 83 0e 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbd34"></a> `008bbd34` | `f8 07 40 f9` | ldr x24,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008bbd38"></a> `008bbd38` | `78 01 00 b4` | cbz x24,0x008bbd64 | `CONDITIONAL_JUMP`
<a id="insn-008bbd3c"></a> `008bbd3c` | `01 23 00 91` | add x1,x24,#0x8 | `FALL_THROUGH`
<a id="insn-008bbd40"></a> `008bbd40` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-008bbd44"></a> `008bbd44` | `03 73 0e 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-008bbd48"></a> `008bbd48` | `e0 00 00 b5` | cbnz x0,0x008bbd64 | `CONDITIONAL_JUMP`
<a id="insn-008bbd4c"></a> `008bbd4c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-008bbd50"></a> `008bbd50` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008bbd54"></a> `008bbd54` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008bbd58"></a> `008bbd58` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-008bbd5c"></a> `008bbd5c` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008bbd60"></a> `008bbd60` | `5c 83 0e 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbd64"></a> `008bbd64` | `c8 12 40 f9` | ldr x8,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-008bbd68"></a> `008bbd68` | `f7 02 00 12` | and w23,w23,#0x1 | `FALL_THROUGH`
<a id="insn-008bbd6c"></a> `008bbd6c` | `09 01 5f f8` | ldur x9,[x8, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbd70"></a> `008bbd70` | `08 c1 5d b8` | ldur w8,[x8, #-0x24] | `FALL_THROUGH`
<a id="insn-008bbd74"></a> `008bbd74` | `20 01 5f f8` | ldur x0,[x9, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbd78"></a> `008bbd78` | `28 81 1d b8` | stur w8,[x9, #-0x28] | `FALL_THROUGH`
<a id="insn-008bbd7c"></a> `008bbd7c` | `d9 44 ef 97` | bl 0x0048d0e0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbd80"></a> `008bbd80` | `c8 12 40 f9` | ldr x8,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-008bbd84"></a> `008bbd84` | `09 c1 5d b8` | ldur w9,[x8, #-0x24] | `FALL_THROUGH`
<a id="insn-008bbd88"></a> `008bbd88` | `0a 01 5f f8` | ldur x10,[x8, #-0x10] | `FALL_THROUGH`
<a id="insn-008bbd8c"></a> `008bbd8c` | `29 01 00 0b` | add w9,w9,w0 | `FALL_THROUGH`
<a id="insn-008bbd90"></a> `008bbd90` | `09 c1 1d b8` | stur w9,[x8, #-0x24] | `FALL_THROUGH`
<a id="insn-008bbd94"></a> `008bbd94` | `55 d1 3b 29` | stp w21,w20,[x10, #-0x24] | `FALL_THROUGH`
<a id="insn-008bbd98"></a> `008bbd98` | `53 41 1e b8` | stur w19,[x10, #-0x1c] | `FALL_THROUGH`
<a id="insn-008bbd9c"></a> `008bbd9c` | `57 81 1e 38` | sturb w23,[x10, #-0x18] | `FALL_THROUGH`
<a id="insn-008bbda0"></a> `008bbda0` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-008bbda4"></a> `008bbda4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008bbda8"></a> `008bbda8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008bbdac"></a> `008bbdac` | `01 05 00 54` | b.ne 0x008bbe4c | `CONDITIONAL_JUMP`
<a id="insn-008bbdb0"></a> `008bbdb0` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008bbdb4"></a> `008bbdb4` | `fb 23 40 f9` | ldr x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008bbdb8"></a> `008bbdb8` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008bbdbc"></a> `008bbdbc` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008bbdc0"></a> `008bbdc0` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008bbdc4"></a> `008bbdc4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008bbdc8"></a> `008bbdc8` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-008bbdcc"></a> `008bbdcc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008bbdd0"></a> `008bbdd0` | `60 1f 00 d0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-008bbdd4"></a> `008bbdd4` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-008bbdd8"></a> `008bbdd8` | `32 83 0e 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbddc"></a> `008bbddc` | `40 f7 ff 34` | cbz w0,0x008bbcc4 | `CONDITIONAL_JUMP`
<a id="insn-008bbde0"></a> `008bbde0` | `61 1f 00 d0` | adrp x1,0xca9000 | `FALL_THROUGH`
<a id="insn-008bbde4"></a> `008bbde4` | `21 00 3e 91` | add x1,x1,#0xf80 | `FALL_THROUGH`
<a id="insn-008bbde8"></a> `008bbde8` | `20 de ff d0` | adrp x0,0x481000 | `FALL_THROUGH`
<a id="insn-008bbdec"></a> `008bbdec` | `00 50 0d 91` | add x0,x0,#0x354 | `FALL_THROUGH`
<a id="insn-008bbdf0"></a> `008bbdf0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-008bbdf4"></a> `008bbdf4` | `62 1d 00 90` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-008bbdf8"></a> `008bbdf8` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-008bbdfc"></a> `008bbdfc` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-008bbe00"></a> `008bbe00` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-008bbe04"></a> `008bbe04` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-008bbe08"></a> `008bbe08` | `3f fc 02 a9` | stp xzr,xzr,[x1, #0x28] | `FALL_THROUGH`
<a id="insn-008bbe0c"></a> `008bbe0c` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-008bbe10"></a> `008bbe10` | `3f 20 01 a9` | stp xzr,x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-008bbe14"></a> `008bbe14` | `1b 83 0e 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-008bbe18"></a> `008bbe18` | `60 1f 00 d0` | adrp x0,0xca9000 | `FALL_THROUGH`
<a id="insn-008bbe1c"></a> `008bbe1c` | `00 e0 3e 91` | add x0,x0,#0xfb8 | `FALL_THROUGH`
<a id="insn-008bbe20"></a> `008bbe20` | `28 83 0e 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-008bbe24"></a> `008bbe24` | `a8 ff ff 17` | b 0x008bbcc4 | `UNCONDITIONAL_JUMP`
<a id="insn-008bbe4c"></a> `008bbe4c` | `39 83 0e 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008bbbfc`](#insn-008bbbfc) 範囲 `[['008bbbfc', '008bbc5b']]`
  - `CONDITIONAL_JUMP` [`008bbc58`](#insn-008bbc58) → [`008bbc74`](#insn-008bbc74)
  - `FALL_THROUGH` [`008bbc58`](#insn-008bbc58) → [`008bbc5c`](#insn-008bbc5c)
- ブロック [`008bbc5c`](#insn-008bbc5c) 範囲 `[['008bbc5c', '008bbc73']]`
  - `UNCONDITIONAL_JUMP` [`008bbc70`](#insn-008bbc70) → [`008bbcb4`](#insn-008bbcb4)
- ブロック [`008bbc74`](#insn-008bbc74) 範囲 `[['008bbc74', '008bbc8b']]`
  - `CONDITIONAL_JUMP` [`008bbc88`](#insn-008bbc88) → [`008bbcb4`](#insn-008bbcb4)
  - `FALL_THROUGH` [`008bbc88`](#insn-008bbc88) → [`008bbc8c`](#insn-008bbc8c)
- ブロック [`008bbc8c`](#insn-008bbc8c) 範囲 `[['008bbc8c', '008bbc9b']]`
  - `CONDITIONAL_JUMP` [`008bbc98`](#insn-008bbc98) → [`008bbcb4`](#insn-008bbcb4)
  - `FALL_THROUGH` [`008bbc98`](#insn-008bbc98) → [`008bbc9c`](#insn-008bbc9c)
- ブロック [`008bbc9c`](#insn-008bbc9c) 範囲 `[['008bbc9c', '008bbcb3']]`
  - `FALL_THROUGH` [`008bbcb0`](#insn-008bbcb0) → [`008bbcb4`](#insn-008bbcb4)
- ブロック [`008bbcb4`](#insn-008bbcb4) 範囲 `[['008bbcb4', '008bbcc3']]`
  - `CONDITIONAL_JUMP` [`008bbcc0`](#insn-008bbcc0) → [`008bbdd0`](#insn-008bbdd0)
  - `FALL_THROUGH` [`008bbcc0`](#insn-008bbcc0) → [`008bbcc4`](#insn-008bbcc4)
- ブロック [`008bbcc4`](#insn-008bbcc4) 範囲 `[['008bbcc4', '008bbd0b']]`
  - `CONDITIONAL_JUMP` [`008bbd08`](#insn-008bbd08) → [`008bbd34`](#insn-008bbd34)
  - `FALL_THROUGH` [`008bbd08`](#insn-008bbd08) → [`008bbd0c`](#insn-008bbd0c)
- ブロック [`008bbd0c`](#insn-008bbd0c) 範囲 `[['008bbd0c', '008bbd1b']]`
  - `CONDITIONAL_JUMP` [`008bbd18`](#insn-008bbd18) → [`008bbd34`](#insn-008bbd34)
  - `FALL_THROUGH` [`008bbd18`](#insn-008bbd18) → [`008bbd1c`](#insn-008bbd1c)
- ブロック [`008bbd1c`](#insn-008bbd1c) 範囲 `[['008bbd1c', '008bbd33']]`
  - `FALL_THROUGH` [`008bbd30`](#insn-008bbd30) → [`008bbd34`](#insn-008bbd34)
- ブロック [`008bbd34`](#insn-008bbd34) 範囲 `[['008bbd34', '008bbd37']]`
  - `FALL_THROUGH` [`008bbd34`](#insn-008bbd34) → [`008bbd38`](#insn-008bbd38)
- ブロック [`008bbd38`](#insn-008bbd38) 範囲 `[['008bbd38', '008bbd3b']]`
  - `CONDITIONAL_JUMP` [`008bbd38`](#insn-008bbd38) → [`008bbd64`](#insn-008bbd64)
  - `FALL_THROUGH` [`008bbd38`](#insn-008bbd38) → [`008bbd3c`](#insn-008bbd3c)
- ブロック [`008bbd3c`](#insn-008bbd3c) 範囲 `[['008bbd3c', '008bbd43']]`
  - `FALL_THROUGH` [`008bbd40`](#insn-008bbd40) → [`008bbd44`](#insn-008bbd44)
- ブロック [`008bbd44`](#insn-008bbd44) 範囲 `[['008bbd44', '008bbd4b']]`
  - `CONDITIONAL_JUMP` [`008bbd48`](#insn-008bbd48) → [`008bbd64`](#insn-008bbd64)
  - `FALL_THROUGH` [`008bbd48`](#insn-008bbd48) → [`008bbd4c`](#insn-008bbd4c)
- ブロック [`008bbd4c`](#insn-008bbd4c) 範囲 `[['008bbd4c', '008bbd63']]`
  - `FALL_THROUGH` [`008bbd60`](#insn-008bbd60) → [`008bbd64`](#insn-008bbd64)
- ブロック [`008bbd64`](#insn-008bbd64) 範囲 `[['008bbd64', '008bbd73']]`
  - `FALL_THROUGH` [`008bbd70`](#insn-008bbd70) → [`008bbd74`](#insn-008bbd74)
- ブロック [`008bbd74`](#insn-008bbd74) 範囲 `[['008bbd74', '008bbdaf']]`
  - `CONDITIONAL_JUMP` [`008bbdac`](#insn-008bbdac) → [`008bbe4c`](#insn-008bbe4c)
  - `FALL_THROUGH` [`008bbdac`](#insn-008bbdac) → [`008bbdb0`](#insn-008bbdb0)
- ブロック [`008bbdb0`](#insn-008bbdb0) 範囲 `[['008bbdb0', '008bbdcf']]`
- ブロック [`008bbdd0`](#insn-008bbdd0) 範囲 `[['008bbdd0', '008bbddf']]`
  - `CONDITIONAL_JUMP` [`008bbddc`](#insn-008bbddc) → [`008bbcc4`](#insn-008bbcc4)
  - `FALL_THROUGH` [`008bbddc`](#insn-008bbddc) → [`008bbde0`](#insn-008bbde0)
- ブロック [`008bbde0`](#insn-008bbde0) 範囲 `[['008bbde0', '008bbe17']]`
  - `FALL_THROUGH` [`008bbe14`](#insn-008bbe14) → [`008bbe18`](#insn-008bbe18)
- ブロック [`008bbe18`](#insn-008bbe18) 範囲 `[['008bbe18', '008bbe27']]`
  - `UNCONDITIONAL_JUMP` [`008bbe24`](#insn-008bbe24) → [`008bbcc4`](#insn-008bbcc4)
- ブロック [`008bbe4c`](#insn-008bbe4c) 範囲 `[['008bbe4c', '008bbe4f']]`

## 命令位置別の参照

- [`008bbc00`](#insn-008bbc00) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc04`](#insn-008bbc04) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc08`](#insn-008bbc08) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc0c`](#insn-008bbc0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc10`](#insn-008bbc10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc14`](#insn-008bbc14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc40`](#insn-008bbc40) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc48`](#insn-008bbc48) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc4c`](#insn-008bbc4c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc58`](#insn-008bbc58) → [`008bbc74`](#insn-008bbc74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc70`](#insn-008bbc70) → [`008bbcb4`](#insn-008bbcb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc7c`](#insn-008bbc7c) → [`008bf610`](../008bf/008bf610.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bf610` · 推定シンボル `None` · 推定型 `None`
- [`008bbc80`](#insn-008bbc80) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc88`](#insn-008bbc88) → [`008bbcb4`](#insn-008bbcb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbc94`](#insn-008bbc94) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`008bbc98`](#insn-008bbc98) → [`008bbcb4`](#insn-008bbcb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbcb0`](#insn-008bbcb0) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`008bbcbc`](#insn-008bbcbc) → `00ca9fb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`008bbcc0`](#insn-008bbcc0) → [`008bbdd0`](#insn-008bbdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbccc`](#insn-008bbccc) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbcd0`](#insn-008bbcd0) → `00c9fcf0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008bbcd0`](#insn-008bbcd0) → `00caa058`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`008bbcec`](#insn-008bbcec) → [`00480e7c`](../00480/00480e7c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00480e7c` · 推定シンボル `None` · 推定型 `None`
- [`008bbcf4`](#insn-008bbcf4) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbcfc`](#insn-008bbcfc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd08`](#insn-008bbd08) → [`008bbd34`](#insn-008bbd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd14`](#insn-008bbd14) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`008bbd18`](#insn-008bbd18) → [`008bbd34`](#insn-008bbd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd30`](#insn-008bbd30) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`008bbd34`](#insn-008bbd34) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd38`](#insn-008bbd38) → [`008bbd64`](#insn-008bbd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd44`](#insn-008bbd44) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`008bbd48`](#insn-008bbd48) → [`008bbd64`](#insn-008bbd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbd60`](#insn-008bbd60) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`008bbd7c`](#insn-008bbd7c) → [`0048d0e0`](../0048d/0048d0e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048d0e0` · 推定シンボル `None` · 推定型 `None`
- [`008bbda4`](#insn-008bbda4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdac`](#insn-008bbdac) → [`008bbe4c`](#insn-008bbe4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdb0`](#insn-008bbdb0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdb4`](#insn-008bbdb4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdb8`](#insn-008bbdb8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdbc`](#insn-008bbdbc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdc0`](#insn-008bbdc0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdc4`](#insn-008bbdc4) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbdd4`](#insn-008bbdd4) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`008bbdd8`](#insn-008bbdd8) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`008bbddc`](#insn-008bbddc) → [`008bbcc4`](#insn-008bbcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbde4`](#insn-008bbde4) → `00ca9f80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbdec`](#insn-008bbdec) → [`00481354`](../00481/00481354.md) · `PARAM` · `ANALYSIS` · 関数 `00481354` · 推定シンボル `None` · 推定型 `None`
- [`008bbdf8`](#insn-008bbdf8) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008bbdfc`](#insn-008bbdfc) → `00ca9f88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe00`](#insn-008bbe00) → `00ca9f80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe00`](#insn-008bbe00) → `00ca9f88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe08`](#insn-008bbe08) → `00ca9fa8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe08`](#insn-008bbe08) → `00ca9fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe0c`](#insn-008bbe0c) → `00ca9fa0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe10`](#insn-008bbe10) → `00ca9f90`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe10`](#insn-008bbe10) → `00ca9f98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe10`](#insn-008bbe10) → `00ca9fa0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008bbe14`](#insn-008bbe14) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`008bbe1c`](#insn-008bbe1c) → `00ca9fb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`008bbe20`](#insn-008bbe20) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`008bbe24`](#insn-008bbe24) → [`008bbcc4`](#insn-008bbcc4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008bbe4c`](#insn-008bbe4c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008bbc00`](#insn-008bbc00)

~~~json
{
  "source": "008bbc00",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc04`](#insn-008bbc04)

~~~json
{
  "source": "008bbc04",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc08`](#insn-008bbc08)

~~~json
{
  "source": "008bbc08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc0c`](#insn-008bbc0c)

~~~json
{
  "source": "008bbc0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc10`](#insn-008bbc10)

~~~json
{
  "source": "008bbc10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc14`](#insn-008bbc14)

~~~json
{
  "source": "008bbc14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc40`](#insn-008bbc40)

~~~json
{
  "source": "008bbc40",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc48`](#insn-008bbc48)

~~~json
{
  "source": "008bbc48",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc4c`](#insn-008bbc4c)

~~~json
{
  "source": "008bbc4c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc58`](#insn-008bbc58)

~~~json
{
  "source": "008bbc58",
  "target": "008bbc74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc70`](#insn-008bbc70)

~~~json
{
  "source": "008bbc70",
  "target": "008bbcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc7c`](#insn-008bbc7c)

~~~json
{
  "source": "008bbc7c",
  "target": "008bf610",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbc80`](#insn-008bbc80)

~~~json
{
  "source": "008bbc80",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc88`](#insn-008bbc88)

~~~json
{
  "source": "008bbc88",
  "target": "008bbcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbc94`](#insn-008bbc94)

~~~json
{
  "source": "008bbc94",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbc98`](#insn-008bbc98)

~~~json
{
  "source": "008bbc98",
  "target": "008bbcb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbcb0`](#insn-008bbcb0)

~~~json
{
  "source": "008bbcb0",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbcbc`](#insn-008bbcbc)

~~~json
{
  "source": "008bbcbc",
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
- 参照命令 [`008bbcc0`](#insn-008bbcc0)

~~~json
{
  "source": "008bbcc0",
  "target": "008bbdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbccc`](#insn-008bbccc)

~~~json
{
  "source": "008bbccc",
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
- 参照命令 [`008bbcd0`](#insn-008bbcd0)

~~~json
{
  "source": "008bbcd0",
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
- 参照命令 [`008bbcd0`](#insn-008bbcd0)

~~~json
{
  "source": "008bbcd0",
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
- 参照命令 [`008bbcec`](#insn-008bbcec)

~~~json
{
  "source": "008bbcec",
  "target": "00480e7c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbcf4`](#insn-008bbcf4)

~~~json
{
  "source": "008bbcf4",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbcfc`](#insn-008bbcfc)

~~~json
{
  "source": "008bbcfc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd08`](#insn-008bbd08)

~~~json
{
  "source": "008bbd08",
  "target": "008bbd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd14`](#insn-008bbd14)

~~~json
{
  "source": "008bbd14",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbd18`](#insn-008bbd18)

~~~json
{
  "source": "008bbd18",
  "target": "008bbd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd30`](#insn-008bbd30)

~~~json
{
  "source": "008bbd30",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbd34`](#insn-008bbd34)

~~~json
{
  "source": "008bbd34",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd38`](#insn-008bbd38)

~~~json
{
  "source": "008bbd38",
  "target": "008bbd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd44`](#insn-008bbd44)

~~~json
{
  "source": "008bbd44",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbd48`](#insn-008bbd48)

~~~json
{
  "source": "008bbd48",
  "target": "008bbd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbd60`](#insn-008bbd60)

~~~json
{
  "source": "008bbd60",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbd7c`](#insn-008bbd7c)

~~~json
{
  "source": "008bbd7c",
  "target": "0048d0e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbda4`](#insn-008bbda4)

~~~json
{
  "source": "008bbda4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdac`](#insn-008bbdac)

~~~json
{
  "source": "008bbdac",
  "target": "008bbe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdb0`](#insn-008bbdb0)

~~~json
{
  "source": "008bbdb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdb4`](#insn-008bbdb4)

~~~json
{
  "source": "008bbdb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdb8`](#insn-008bbdb8)

~~~json
{
  "source": "008bbdb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdbc`](#insn-008bbdbc)

~~~json
{
  "source": "008bbdbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdc0`](#insn-008bbdc0)

~~~json
{
  "source": "008bbdc0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdc4`](#insn-008bbdc4)

~~~json
{
  "source": "008bbdc4",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbdd4`](#insn-008bbdd4)

~~~json
{
  "source": "008bbdd4",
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
- 参照命令 [`008bbdd8`](#insn-008bbdd8)

~~~json
{
  "source": "008bbdd8",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbddc`](#insn-008bbddc)

~~~json
{
  "source": "008bbddc",
  "target": "008bbcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbde4`](#insn-008bbde4)

~~~json
{
  "source": "008bbde4",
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
- 参照命令 [`008bbdec`](#insn-008bbdec)

~~~json
{
  "source": "008bbdec",
  "target": "00481354",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbdf8`](#insn-008bbdf8)

~~~json
{
  "source": "008bbdf8",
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
- 参照命令 [`008bbdfc`](#insn-008bbdfc)

~~~json
{
  "source": "008bbdfc",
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
- 参照命令 [`008bbe00`](#insn-008bbe00)

~~~json
{
  "source": "008bbe00",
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
- 参照命令 [`008bbe00`](#insn-008bbe00)

~~~json
{
  "source": "008bbe00",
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
- 参照命令 [`008bbe08`](#insn-008bbe08)

~~~json
{
  "source": "008bbe08",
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
- 参照命令 [`008bbe08`](#insn-008bbe08)

~~~json
{
  "source": "008bbe08",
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
- 参照命令 [`008bbe0c`](#insn-008bbe0c)

~~~json
{
  "source": "008bbe0c",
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
- 参照命令 [`008bbe10`](#insn-008bbe10)

~~~json
{
  "source": "008bbe10",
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
- 参照命令 [`008bbe10`](#insn-008bbe10)

~~~json
{
  "source": "008bbe10",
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
- 参照命令 [`008bbe10`](#insn-008bbe10)

~~~json
{
  "source": "008bbe10",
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
- 参照命令 [`008bbe14`](#insn-008bbe14)

~~~json
{
  "source": "008bbe14",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbe1c`](#insn-008bbe1c)

~~~json
{
  "source": "008bbe1c",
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
- 参照命令 [`008bbe20`](#insn-008bbe20)

~~~json
{
  "source": "008bbe20",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008bbe24`](#insn-008bbe24)

~~~json
{
  "source": "008bbe24",
  "target": "008bbcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008bbe4c`](#insn-008bbe4c)

~~~json
{
  "source": "008bbe4c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

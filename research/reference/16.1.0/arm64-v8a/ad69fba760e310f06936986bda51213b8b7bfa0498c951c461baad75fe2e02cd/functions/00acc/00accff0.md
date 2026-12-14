# 00accff0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ac9c90`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9c90.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0012.md#compare-d85cec95e2a1ce71d6e3301a185e59f7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00accff0",
  "name": "FUN_00accff0",
  "size": 416,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "12a12c6846853272a8b27925dcae91930e484256739e29659b110df1ae26df49",
  "source_text_sha256": "12a12c6846853272a8b27925dcae91930e484256739e29659b110df1ae26df49",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00accff0",
        "00acd18f"
      ]
    ],
    "bytes_sha256": "c6644257d6585fd8d96ada8e0db657d9e477d94dd7f168f993cfd1a735d4c0c0",
    "instruction_count": 104,
    "instruction_bytes": 416,
    "body_bytes": 416,
    "indirect": 5,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

- [00645544](../00645/00645544.md)
- [00680c40](../00680/00680c40.md)
- [006e7264](../006e7/006e7264.md)
- [0073ee64](../0073e/0073ee64.md)
- [008e0480](../008e0/008e0480.md)
- [008f74e8](../008f7/008f74e8.md)
- [0098995c](../00989/0098995c.md)
- [009c28b4](../009c2/009c28b4.md)
- [009c4a2c](../009c4/009c4a2c.md)
- [00accea4](../00acc/00accea4.md)
- [00acd2b8](../00acd/00acd2b8.md)
- [00ad4fa0](../00ad4/00ad4fa0.md)

## 呼び出し先

- [00acf6b0](../00acf/00acf6b0.md)
- [00acf850](../00acf/00acf850.md)
- [00acf854](../00acf/00acf854.md)
- [00acf888](../00acf/00acf888.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2965 bytes

~~~c

void FUN_00accff0(undefined4 param_1,undefined4 param_2,float param_3,long param_4,
                 undefined4 param_5,undefined8 param_6,undefined4 param_7,long *param_8)

{
  long lVar1;
  long *plVar2;
  undefined ***pppuVar3;
  undefined ***pppuVar4;
  long lVar5;
  undefined **local_a0 [4];
  long *local_80;
  undefined **local_70 [4];
  undefined ***local_50;
  long local_38;
  
  pppuVar4 = local_a0;
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  *(undefined8 *)(param_4 + 0x1f8) = param_6;
  *(undefined4 *)(param_4 + 0x200) = param_5;
  *(undefined4 *)(param_4 + 0x208) = param_1;
  *(undefined4 *)(param_4 + 0x20c) = param_2;
  *(undefined1 *)(param_4 + 0x214) = 0;
  *(undefined4 *)(param_4 + 0x204) = param_7;
  plVar2 = (long *)param_8[4];
  if (plVar2 == (long *)0x0) {
    local_50 = (undefined ***)0x0;
  }
  else if (plVar2 == param_8) {
    local_50 = local_70;
                    /* try { // try from 00acd06c to 00bcd1cf has its CatchHandler @ 00acd06c
                       catch() { ... } // from try @ 00acd06c with catch @ 00acd06c
                       catch() { ... } // from try @ 00acd290 with catch @ 00acd06c
                       catch() { ... } // from try @ 00acd50c with catch @ 00acd06c
                       catch() { ... } // from try @ 00acd5b4 with catch @ 00acd06c
                       catch() { ... } // from try @ 00acd710 with catch @ 00acd06c
                       catch() { ... } // from try @ 00acd79c with catch @ 00acd06c */
    (**(code **)(*param_8 + 0x18))(param_8,local_70);
  }
  else {
    local_50 = (undefined ***)(**(code **)(*plVar2 + 0x10))();
  }
  FUN_00acf6b0(local_70,param_4 + 0x220);
  if (local_50 == local_70) {
    lVar5 = 0x20;
    pppuVar3 = local_70;
LAB_00acd0ac:
    (**(code **)((long)*pppuVar3 + lVar5))();
  }
  else if (local_50 != (undefined ***)0x0) {
    lVar5 = 0x28;
    pppuVar3 = local_50;
    goto LAB_00acd0ac;
  }
  local_a0[0] = &PTR_FUN_00c92790;
  local_70[0] = &PTR_FUN_00c92790;
  local_80 = (long *)local_a0;
  local_50 = local_70;
  FUN_00acf888(local_70,param_4 + 0x250);
  if (local_50 == local_70) {
    lVar5 = 0x20;
    pppuVar3 = local_70;
LAB_00acd104:
    (**(code **)((long)*pppuVar3 + lVar5))();
  }
  else if (local_50 != (undefined ***)0x0) {
    lVar5 = 0x28;
    pppuVar3 = local_50;
    goto LAB_00acd104;
  }
  if ((undefined ***)local_80 == local_a0) {
    lVar5 = 0x20;
  }
  else {
    if (local_80 == (long *)0x0) goto LAB_00acd140;
    lVar5 = 0x28;
    pppuVar4 = (undefined ***)local_80;
  }
  (**(code **)((long)*pppuVar4 + lVar5))();
LAB_00acd140:
  if (*(int *)(param_4 + 0x200) < 0x18) {
    param_3 = (float)((*(int *)(param_4 + 0x204) + 0xc) * *(int *)(param_4 + 0x200) -
                     *(int *)(param_4 + 0x204));
  }
  *(float *)(param_4 + 0x210) = param_3;
  if (*(long *)(lVar1 + 0x28) == local_38) {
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
<a id="insn-00accff0"></a> `00accff0` | `ff 83 02 d1` | sub sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00accff4"></a> `00accff4` | `e8 3b 00 fd` | str d8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00accff8"></a> `00accff8` | `fd fb 07 a9` | stp x29,x30,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00accffc"></a> `00accffc` | `f5 47 00 f9` | str x21,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00acd000"></a> `00acd000` | `f4 4f 09 a9` | stp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acd004"></a> `00acd004` | `fd e3 01 91` | add x29,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00acd008"></a> `00acd008` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acd00c"></a> `00acd00c` | `48 40 20 1e` | fmov s8,s2 | `FALL_THROUGH`
<a id="insn-00acd010"></a> `00acd010` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acd014"></a> `00acd014` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00acd018"></a> `00acd018` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00acd01c"></a> `00acd01c` | `02 fc 00 f9` | str x2,[x0, #0x1f8] | `FALL_THROUGH`
<a id="insn-00acd020"></a> `00acd020` | `01 00 02 b9` | str w1,[x0, #0x200] | `FALL_THROUGH`
<a id="insn-00acd024"></a> `00acd024` | `00 08 02 bd` | str s0,[x0, #0x208] | `FALL_THROUGH`
<a id="insn-00acd028"></a> `00acd028` | `01 0c 02 bd` | str s1,[x0, #0x20c] | `FALL_THROUGH`
<a id="insn-00acd02c"></a> `00acd02c` | `1f 50 08 39` | strb wzr,[x0, #0x214] | `FALL_THROUGH`
<a id="insn-00acd030"></a> `00acd030` | `03 04 02 b9` | str w3,[x0, #0x204] | `FALL_THROUGH`
<a id="insn-00acd034"></a> `00acd034` | `80 10 40 f9` | ldr x0,[x4, #0x20] | `FALL_THROUGH`
<a id="insn-00acd038"></a> `00acd038` | `00 01 00 b4` | cbz x0,0x00acd058 | `CONDITIONAL_JUMP`
<a id="insn-00acd03c"></a> `00acd03c` | `1f 00 04 eb` | cmp x0,x4 | `FALL_THROUGH`
<a id="insn-00acd040"></a> `00acd040` | `00 01 00 54` | b.eq 0x00acd060 | `CONDITIONAL_JUMP`
<a id="insn-00acd044"></a> `00acd044` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00acd048"></a> `00acd048` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00acd04c"></a> `00acd04c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acd050"></a> `00acd050` | `e0 2b 00 f9` | str x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd054"></a> `00acd054` | `0a 00 00 14` | b 0x00acd07c | `UNCONDITIONAL_JUMP`
<a id="insn-00acd058"></a> `00acd058` | `ff 2b 00 f9` | str xzr,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd05c"></a> `00acd05c` | `08 00 00 14` | b 0x00acd07c | `UNCONDITIONAL_JUMP`
<a id="insn-00acd060"></a> `00acd060` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd064"></a> `00acd064` | `89 00 40 f9` | ldr x9,[x4] | `FALL_THROUGH`
<a id="insn-00acd068"></a> `00acd068` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd06c"></a> `00acd06c` | `e8 2b 00 f9` | str x8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd070"></a> `00acd070` | `e0 03 04 aa` | mov x0,x4 | `FALL_THROUGH`
<a id="insn-00acd074"></a> `00acd074` | `28 0d 40 f9` | ldr x8,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-00acd078"></a> `00acd078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acd07c"></a> `00acd07c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd080"></a> `00acd080` | `61 82 08 91` | add x1,x19,#0x220 | `FALL_THROUGH`
<a id="insn-00acd084"></a> `00acd084` | `f5 c3 00 91` | add x21,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd088"></a> `00acd088` | `8a 09 00 94` | bl 0x00acf6b0 | `UNCONDITIONAL_CALL`
<a id="insn-00acd08c"></a> `00acd08c` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd090"></a> `00acd090` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00acd094"></a> `00acd094` | `80 00 00 54` | b.eq 0x00acd0a4 | `CONDITIONAL_JUMP`
<a id="insn-00acd098"></a> `00acd098` | `00 01 00 b4` | cbz x0,0x00acd0b8 | `CONDITIONAL_JUMP`
<a id="insn-00acd09c"></a> `00acd09c` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acd0a0"></a> `00acd0a0` | `03 00 00 14` | b 0x00acd0ac | `UNCONDITIONAL_JUMP`
<a id="insn-00acd0a4"></a> `00acd0a4` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acd0a8"></a> `00acd0a8` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd0ac"></a> `00acd0ac` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acd0b0"></a> `00acd0b0` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acd0b4"></a> `00acd0b4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acd0b8"></a> `00acd0b8` | `28 0e 00 b0` | adrp x8,0xc92000 | `FALL_THROUGH`
<a id="insn-00acd0bc"></a> `00acd0bc` | `08 41 1e 91` | add x8,x8,#0x790 | `FALL_THROUGH`
<a id="insn-00acd0c0"></a> `00acd0c0` | `e9 03 00 91` | mov x9,sp | `FALL_THROUGH`
<a id="insn-00acd0c4"></a> `00acd0c4` | `f5 c3 00 91` | add x21,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd0c8"></a> `00acd0c8` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd0cc"></a> `00acd0cc` | `61 42 09 91` | add x1,x19,#0x250 | `FALL_THROUGH`
<a id="insn-00acd0d0"></a> `00acd0d0` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00acd0d4"></a> `00acd0d4` | `e9 13 00 f9` | str x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acd0d8"></a> `00acd0d8` | `f5 2b 00 f9` | str x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd0dc"></a> `00acd0dc` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acd0e0"></a> `00acd0e0` | `ea 09 00 94` | bl 0x00acf888 | `UNCONDITIONAL_CALL`
<a id="insn-00acd0e4"></a> `00acd0e4` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acd0e8"></a> `00acd0e8` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00acd0ec"></a> `00acd0ec` | `80 00 00 54` | b.eq 0x00acd0fc | `CONDITIONAL_JUMP`
<a id="insn-00acd0f0"></a> `00acd0f0` | `00 01 00 b4` | cbz x0,0x00acd110 | `CONDITIONAL_JUMP`
<a id="insn-00acd0f4"></a> `00acd0f4` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acd0f8"></a> `00acd0f8` | `03 00 00 14` | b 0x00acd104 | `UNCONDITIONAL_JUMP`
<a id="insn-00acd0fc"></a> `00acd0fc` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acd100"></a> `00acd100` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acd104"></a> `00acd104` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acd108"></a> `00acd108` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acd10c"></a> `00acd10c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acd110"></a> `00acd110` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acd114"></a> `00acd114` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00acd118"></a> `00acd118` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00acd11c"></a> `00acd11c` | `80 00 00 54` | b.eq 0x00acd12c | `CONDITIONAL_JUMP`
<a id="insn-00acd120"></a> `00acd120` | `00 01 00 b4` | cbz x0,0x00acd140 | `CONDITIONAL_JUMP`
<a id="insn-00acd124"></a> `00acd124` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00acd128"></a> `00acd128` | `03 00 00 14` | b 0x00acd134 | `UNCONDITIONAL_JUMP`
<a id="insn-00acd12c"></a> `00acd12c` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00acd130"></a> `00acd130` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00acd134"></a> `00acd134` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00acd138"></a> `00acd138` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acd13c"></a> `00acd13c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00acd140"></a> `00acd140` | `68 02 42 b9` | ldr w8,[x19, #0x200] | `FALL_THROUGH`
<a id="insn-00acd144"></a> `00acd144` | `1f 5d 00 71` | cmp w8,#0x17 | `FALL_THROUGH`
<a id="insn-00acd148"></a> `00acd148` | `cc 00 00 54` | b.gt 0x00acd160 | `CONDITIONAL_JUMP`
<a id="insn-00acd14c"></a> `00acd14c` | `69 06 42 b9` | ldr w9,[x19, #0x204] | `FALL_THROUGH`
<a id="insn-00acd150"></a> `00acd150` | `2a 31 00 11` | add w10,w9,#0xc | `FALL_THROUGH`
<a id="insn-00acd154"></a> `00acd154` | `e9 03 09 4b` | neg w9,w9 | `FALL_THROUGH`
<a id="insn-00acd158"></a> `00acd158` | `48 25 08 1b` | madd w8,w10,w8,w9 | `FALL_THROUGH`
<a id="insn-00acd15c"></a> `00acd15c` | `08 01 22 1e` | scvtf s8,w8 | `FALL_THROUGH`
<a id="insn-00acd160"></a> `00acd160` | `68 12 02 bd` | str s8,[x19, #0x210] | `FALL_THROUGH`
<a id="insn-00acd164"></a> `00acd164` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00acd168"></a> `00acd168` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00acd16c"></a> `00acd16c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acd170"></a> `00acd170` | `e1 00 00 54` | b.ne 0x00acd18c | `CONDITIONAL_JUMP`
<a id="insn-00acd174"></a> `00acd174` | `f4 4f 49 a9` | ldp x20,x19,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acd178"></a> `00acd178` | `f5 47 40 f9` | ldr x21,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00acd17c"></a> `00acd17c` | `fd fb 47 a9` | ldp x29,x30,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00acd180"></a> `00acd180` | `e8 3b 40 fd` | ldr d8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acd184"></a> `00acd184` | `ff 83 02 91` | add sp,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00acd188"></a> `00acd188` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acd18c"></a> `00acd18c` | `69 3e 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00accff0`](#insn-00accff0) 範囲 `[['00accff0', '00acd03b']]`
  - `CONDITIONAL_JUMP` [`00acd038`](#insn-00acd038) → [`00acd058`](#insn-00acd058)
  - `FALL_THROUGH` [`00acd038`](#insn-00acd038) → [`00acd03c`](#insn-00acd03c)
- ブロック [`00acd03c`](#insn-00acd03c) 範囲 `[['00acd03c', '00acd043']]`
  - `CONDITIONAL_JUMP` [`00acd040`](#insn-00acd040) → [`00acd060`](#insn-00acd060)
  - `FALL_THROUGH` [`00acd040`](#insn-00acd040) → [`00acd044`](#insn-00acd044)
- ブロック [`00acd044`](#insn-00acd044) 範囲 `[['00acd044', '00acd057']]`
  - `UNCONDITIONAL_JUMP` [`00acd054`](#insn-00acd054) → [`00acd07c`](#insn-00acd07c)
- ブロック [`00acd058`](#insn-00acd058) 範囲 `[['00acd058', '00acd05f']]`
  - `UNCONDITIONAL_JUMP` [`00acd05c`](#insn-00acd05c) → [`00acd07c`](#insn-00acd07c)
- ブロック [`00acd060`](#insn-00acd060) 範囲 `[['00acd060', '00acd06b']]`
  - `FALL_THROUGH` [`00acd068`](#insn-00acd068) → [`00acd06c`](#insn-00acd06c)
- ブロック [`00acd06c`](#insn-00acd06c) 範囲 `[['00acd06c', '00acd07b']]`
  - `FALL_THROUGH` [`00acd078`](#insn-00acd078) → [`00acd07c`](#insn-00acd07c)
- ブロック [`00acd07c`](#insn-00acd07c) 範囲 `[['00acd07c', '00acd097']]`
  - `CONDITIONAL_JUMP` [`00acd094`](#insn-00acd094) → [`00acd0a4`](#insn-00acd0a4)
  - `FALL_THROUGH` [`00acd094`](#insn-00acd094) → [`00acd098`](#insn-00acd098)
- ブロック [`00acd098`](#insn-00acd098) 範囲 `[['00acd098', '00acd09b']]`
  - `CONDITIONAL_JUMP` [`00acd098`](#insn-00acd098) → [`00acd0b8`](#insn-00acd0b8)
  - `FALL_THROUGH` [`00acd098`](#insn-00acd098) → [`00acd09c`](#insn-00acd09c)
- ブロック [`00acd09c`](#insn-00acd09c) 範囲 `[['00acd09c', '00acd0a3']]`
  - `UNCONDITIONAL_JUMP` [`00acd0a0`](#insn-00acd0a0) → [`00acd0ac`](#insn-00acd0ac)
- ブロック [`00acd0a4`](#insn-00acd0a4) 範囲 `[['00acd0a4', '00acd0ab']]`
  - `FALL_THROUGH` [`00acd0a8`](#insn-00acd0a8) → [`00acd0ac`](#insn-00acd0ac)
- ブロック [`00acd0ac`](#insn-00acd0ac) 範囲 `[['00acd0ac', '00acd0b7']]`
  - `FALL_THROUGH` [`00acd0b4`](#insn-00acd0b4) → [`00acd0b8`](#insn-00acd0b8)
- ブロック [`00acd0b8`](#insn-00acd0b8) 範囲 `[['00acd0b8', '00acd0ef']]`
  - `CONDITIONAL_JUMP` [`00acd0ec`](#insn-00acd0ec) → [`00acd0fc`](#insn-00acd0fc)
  - `FALL_THROUGH` [`00acd0ec`](#insn-00acd0ec) → [`00acd0f0`](#insn-00acd0f0)
- ブロック [`00acd0f0`](#insn-00acd0f0) 範囲 `[['00acd0f0', '00acd0f3']]`
  - `CONDITIONAL_JUMP` [`00acd0f0`](#insn-00acd0f0) → [`00acd110`](#insn-00acd110)
  - `FALL_THROUGH` [`00acd0f0`](#insn-00acd0f0) → [`00acd0f4`](#insn-00acd0f4)
- ブロック [`00acd0f4`](#insn-00acd0f4) 範囲 `[['00acd0f4', '00acd0fb']]`
  - `UNCONDITIONAL_JUMP` [`00acd0f8`](#insn-00acd0f8) → [`00acd104`](#insn-00acd104)
- ブロック [`00acd0fc`](#insn-00acd0fc) 範囲 `[['00acd0fc', '00acd103']]`
  - `FALL_THROUGH` [`00acd100`](#insn-00acd100) → [`00acd104`](#insn-00acd104)
- ブロック [`00acd104`](#insn-00acd104) 範囲 `[['00acd104', '00acd10f']]`
  - `FALL_THROUGH` [`00acd10c`](#insn-00acd10c) → [`00acd110`](#insn-00acd110)
- ブロック [`00acd110`](#insn-00acd110) 範囲 `[['00acd110', '00acd11f']]`
  - `CONDITIONAL_JUMP` [`00acd11c`](#insn-00acd11c) → [`00acd12c`](#insn-00acd12c)
  - `FALL_THROUGH` [`00acd11c`](#insn-00acd11c) → [`00acd120`](#insn-00acd120)
- ブロック [`00acd120`](#insn-00acd120) 範囲 `[['00acd120', '00acd123']]`
  - `CONDITIONAL_JUMP` [`00acd120`](#insn-00acd120) → [`00acd140`](#insn-00acd140)
  - `FALL_THROUGH` [`00acd120`](#insn-00acd120) → [`00acd124`](#insn-00acd124)
- ブロック [`00acd124`](#insn-00acd124) 範囲 `[['00acd124', '00acd12b']]`
  - `UNCONDITIONAL_JUMP` [`00acd128`](#insn-00acd128) → [`00acd134`](#insn-00acd134)
- ブロック [`00acd12c`](#insn-00acd12c) 範囲 `[['00acd12c', '00acd133']]`
  - `FALL_THROUGH` [`00acd130`](#insn-00acd130) → [`00acd134`](#insn-00acd134)
- ブロック [`00acd134`](#insn-00acd134) 範囲 `[['00acd134', '00acd13f']]`
  - `FALL_THROUGH` [`00acd13c`](#insn-00acd13c) → [`00acd140`](#insn-00acd140)
- ブロック [`00acd140`](#insn-00acd140) 範囲 `[['00acd140', '00acd14b']]`
  - `CONDITIONAL_JUMP` [`00acd148`](#insn-00acd148) → [`00acd160`](#insn-00acd160)
  - `FALL_THROUGH` [`00acd148`](#insn-00acd148) → [`00acd14c`](#insn-00acd14c)
- ブロック [`00acd14c`](#insn-00acd14c) 範囲 `[['00acd14c', '00acd15f']]`
  - `FALL_THROUGH` [`00acd15c`](#insn-00acd15c) → [`00acd160`](#insn-00acd160)
- ブロック [`00acd160`](#insn-00acd160) 範囲 `[['00acd160', '00acd173']]`
  - `CONDITIONAL_JUMP` [`00acd170`](#insn-00acd170) → [`00acd18c`](#insn-00acd18c)
  - `FALL_THROUGH` [`00acd170`](#insn-00acd170) → [`00acd174`](#insn-00acd174)
- ブロック [`00acd174`](#insn-00acd174) 範囲 `[['00acd174', '00acd18b']]`
- ブロック [`00acd18c`](#insn-00acd18c) 範囲 `[['00acd18c', '00acd18f']]`

## 命令位置別の参照

- [`00accff4`](#insn-00accff4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accff8`](#insn-00accff8) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accffc`](#insn-00accffc) → `Stack[-0x18]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd000`](#insn-00acd000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd018`](#insn-00acd018) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd038`](#insn-00acd038) → [`00acd058`](#insn-00acd058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd040`](#insn-00acd040) → [`00acd060`](#insn-00acd060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd050`](#insn-00acd050) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd054`](#insn-00acd054) → [`00acd07c`](#insn-00acd07c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd058`](#insn-00acd058) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd05c`](#insn-00acd05c) → [`00acd07c`](#insn-00acd07c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd06c`](#insn-00acd06c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd088`](#insn-00acd088) → [`00acf6b0`](../00acf/00acf6b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00acf6b0` · 推定シンボル `None` · 推定型 `None`
- [`00acd08c`](#insn-00acd08c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd094`](#insn-00acd094) → [`00acd0a4`](#insn-00acd0a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd098`](#insn-00acd098) → [`00acd0b8`](#insn-00acd0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0a0`](#insn-00acd0a0) → [`00acd0ac`](#insn-00acd0ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0ac`](#insn-00acd0ac) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0d0`](#insn-00acd0d0) → `00c92790`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acd0d0`](#insn-00acd0d0) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0d4`](#insn-00acd0d4) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0d8`](#insn-00acd0d8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0dc`](#insn-00acd0dc) → `00c92790`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acd0dc`](#insn-00acd0dc) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0e0`](#insn-00acd0e0) → [`00acf888`](../00acf/00acf888.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00acf888` · 推定シンボル `None` · 推定型 `None`
- [`00acd0e4`](#insn-00acd0e4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0ec`](#insn-00acd0ec) → [`00acd0fc`](#insn-00acd0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0f0`](#insn-00acd0f0) → [`00acd110`](#insn-00acd110) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd0f8`](#insn-00acd0f8) → [`00acd104`](#insn-00acd104) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd104`](#insn-00acd104) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd108`](#insn-00acd108) → `00c927b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acd108`](#insn-00acd108) → `00c927b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acd10c`](#insn-00acd10c) → [`00acf850`](../00acf/00acf850.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acf850` · 推定シンボル `None` · 推定型 `None`
- [`00acd10c`](#insn-00acd10c) → [`00acf854`](../00acf/00acf854.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acf854` · 推定シンボル `None` · 推定型 `None`
- [`00acd110`](#insn-00acd110) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd11c`](#insn-00acd11c) → [`00acd12c`](#insn-00acd12c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd120`](#insn-00acd120) → [`00acd140`](#insn-00acd140) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd128`](#insn-00acd128) → [`00acd134`](#insn-00acd134) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd134`](#insn-00acd134) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd138`](#insn-00acd138) → `00c927b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acd138`](#insn-00acd138) → `00c927b8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00acd13c`](#insn-00acd13c) → [`00acf850`](../00acf/00acf850.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acf850` · 推定シンボル `None` · 推定型 `None`
- [`00acd13c`](#insn-00acd13c) → [`00acf854`](../00acf/00acf854.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00acf854` · 推定シンボル `None` · 推定型 `None`
- [`00acd148`](#insn-00acd148) → [`00acd160`](#insn-00acd160) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd168`](#insn-00acd168) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd170`](#insn-00acd170) → [`00acd18c`](#insn-00acd18c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd174`](#insn-00acd174) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd178`](#insn-00acd178) → `Stack[-0x18]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd17c`](#insn-00acd17c) → `Stack[-0x28]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd180`](#insn-00acd180) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acd18c`](#insn-00acd18c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00accff4`](#insn-00accff4)

~~~json
{
  "source": "00accff4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accff8`](#insn-00accff8)

~~~json
{
  "source": "00accff8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accffc`](#insn-00accffc)

~~~json
{
  "source": "00accffc",
  "target": "Stack[-0x18]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd000`](#insn-00acd000)

~~~json
{
  "source": "00acd000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd018`](#insn-00acd018)

~~~json
{
  "source": "00acd018",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd038`](#insn-00acd038)

~~~json
{
  "source": "00acd038",
  "target": "00acd058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd040`](#insn-00acd040)

~~~json
{
  "source": "00acd040",
  "target": "00acd060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd050`](#insn-00acd050)

~~~json
{
  "source": "00acd050",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd054`](#insn-00acd054)

~~~json
{
  "source": "00acd054",
  "target": "00acd07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd058`](#insn-00acd058)

~~~json
{
  "source": "00acd058",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd05c`](#insn-00acd05c)

~~~json
{
  "source": "00acd05c",
  "target": "00acd07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd06c`](#insn-00acd06c)

~~~json
{
  "source": "00acd06c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd088`](#insn-00acd088)

~~~json
{
  "source": "00acd088",
  "target": "00acf6b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd08c`](#insn-00acd08c)

~~~json
{
  "source": "00acd08c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd094`](#insn-00acd094)

~~~json
{
  "source": "00acd094",
  "target": "00acd0a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd098`](#insn-00acd098)

~~~json
{
  "source": "00acd098",
  "target": "00acd0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0a0`](#insn-00acd0a0)

~~~json
{
  "source": "00acd0a0",
  "target": "00acd0ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0ac`](#insn-00acd0ac)

~~~json
{
  "source": "00acd0ac",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0d0`](#insn-00acd0d0)

~~~json
{
  "source": "00acd0d0",
  "target": "00c92790",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92790",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd0d0`](#insn-00acd0d0)

~~~json
{
  "source": "00acd0d0",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0d4`](#insn-00acd0d4)

~~~json
{
  "source": "00acd0d4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0d8`](#insn-00acd0d8)

~~~json
{
  "source": "00acd0d8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0dc`](#insn-00acd0dc)

~~~json
{
  "source": "00acd0dc",
  "target": "00c92790",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c92790",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd0dc`](#insn-00acd0dc)

~~~json
{
  "source": "00acd0dc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0e0`](#insn-00acd0e0)

~~~json
{
  "source": "00acd0e0",
  "target": "00acf888",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd0e4`](#insn-00acd0e4)

~~~json
{
  "source": "00acd0e4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0ec`](#insn-00acd0ec)

~~~json
{
  "source": "00acd0ec",
  "target": "00acd0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0f0`](#insn-00acd0f0)

~~~json
{
  "source": "00acd0f0",
  "target": "00acd110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd0f8`](#insn-00acd0f8)

~~~json
{
  "source": "00acd0f8",
  "target": "00acd104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd104`](#insn-00acd104)

~~~json
{
  "source": "00acd104",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd108`](#insn-00acd108)

~~~json
{
  "source": "00acd108",
  "target": "00c927b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c927b0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd108`](#insn-00acd108)

~~~json
{
  "source": "00acd108",
  "target": "00c927b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c927b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd10c`](#insn-00acd10c)

~~~json
{
  "source": "00acd10c",
  "target": "00acf850",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd10c`](#insn-00acd10c)

~~~json
{
  "source": "00acd10c",
  "target": "00acf854",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd110`](#insn-00acd110)

~~~json
{
  "source": "00acd110",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd11c`](#insn-00acd11c)

~~~json
{
  "source": "00acd11c",
  "target": "00acd12c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd120`](#insn-00acd120)

~~~json
{
  "source": "00acd120",
  "target": "00acd140",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd128`](#insn-00acd128)

~~~json
{
  "source": "00acd128",
  "target": "00acd134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd134`](#insn-00acd134)

~~~json
{
  "source": "00acd134",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd138`](#insn-00acd138)

~~~json
{
  "source": "00acd138",
  "target": "00c927b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c927b0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd138`](#insn-00acd138)

~~~json
{
  "source": "00acd138",
  "target": "00c927b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c927b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00acd13c`](#insn-00acd13c)

~~~json
{
  "source": "00acd13c",
  "target": "00acf850",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd13c`](#insn-00acd13c)

~~~json
{
  "source": "00acd13c",
  "target": "00acf854",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acd148`](#insn-00acd148)

~~~json
{
  "source": "00acd148",
  "target": "00acd160",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd168`](#insn-00acd168)

~~~json
{
  "source": "00acd168",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd170`](#insn-00acd170)

~~~json
{
  "source": "00acd170",
  "target": "00acd18c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd174`](#insn-00acd174)

~~~json
{
  "source": "00acd174",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd178`](#insn-00acd178)

~~~json
{
  "source": "00acd178",
  "target": "Stack[-0x18]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd17c`](#insn-00acd17c)

~~~json
{
  "source": "00acd17c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd180`](#insn-00acd180)

~~~json
{
  "source": "00acd180",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acd18c`](#insn-00acd18c)

~~~json
{
  "source": "00acd18c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

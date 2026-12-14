# 007fcfdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007fa95c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) · 移動量 `+0x2680`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0039.md#compare-6b33943c760ba99850a5efeaf3dd3963)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fcfdc",
  "name": "FUN_007fcfdc",
  "size": 840,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1bf4257776e810fa5eea8b022b49b83bcfbbca94cf38c2cf03799068b5cdaea2",
  "source_text_sha256": "1bf4257776e810fa5eea8b022b49b83bcfbbca94cf38c2cf03799068b5cdaea2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fcfdc",
        "007fd323"
      ]
    ],
    "bytes_sha256": "227013ddf179bd6b6b5155d0e6765679552ba55f1d51551f53f9789e11a837a6",
    "instruction_count": 210,
    "instruction_bytes": 840,
    "body_bytes": 840,
    "indirect": 7,
    "unresolved": 7
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00443460](../00443/00443460.md)
- [007fd34c](../007fd/007fd34c.md)
- [007fd600](../007fd/007fd600.md)
- [009e3f00](../009e3/009e3f00.md)
- [009e6fa4](../009e6/009e6fa4.md)
- [009e73f8](../009e7/009e73f8.md)
- [009e781c](../009e7/009e781c.md)
- [009e7e80](../009e7/009e7e80.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cb90](../00c5c/00c5cb90.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4333 bytes

~~~c

void FUN_007fcfdc(long param_1,int *param_2,int *param_3)

{
  ulong uVar1;
  int iVar2;
  int iVar3;
  long lVar4;
  undefined4 uVar5;
  int iVar6;
  undefined4 uVar7;
  long lVar8;
  long *plVar9;
  long *plVar10;
  undefined4 *puVar11;
  long lVar12;
  ulong uVar13;
  void *pvVar14;
  size_t sVar15;
  long lVar16;
  undefined4 local_84;
  undefined8 local_80;
  undefined4 local_78;
  int local_74;
  undefined4 uStack_70;
  undefined4 local_6c;
  long local_68;
  
  lVar4 = tpidr_el0;
  local_68 = *(long *)(lVar4 + 0x28);
  lVar16 = *(long *)(param_1 + 8);
  iVar2 = *param_2;
  iVar3 = *param_3;
  lVar8 = FUN_009e7e80(lVar16 + 0x50,0xffffffff,0xffffffff);
  iVar6 = *(int *)(lVar8 + 0xc);
  plVar9 = (long *)FUN_009e73f8(lVar16 + 0x50,0xffffffff,0xffffffff);
  if (iVar6 == 0) {
    plVar10 = (long *)(**(code **)(**(long **)(param_1 + 0x10) + 0x30))
                                (*(long **)(param_1 + 0x10),
                                 *(undefined4 *)(*(long *)(lVar8 + 0x10) + (long)iVar2 * 4));
    if (iVar3 == -1) {
      uVar5 = (**(code **)(*plVar10 + 0x28))(plVar10);
      iVar6 = (**(code **)(*plVar10 + 0x30))(plVar10);
      uVar7 = (**(code **)(*plVar10 + 0x38))(plVar10);
      puVar11 = (undefined4 *)plVar9[1];
      if (puVar11 < (undefined4 *)plVar9[2]) {
        puVar11[3] = 0;
        puVar11[4] = iVar6 + -1;
        *puVar11 = uVar5;
        puVar11[5] = 0;
        puVar11[6] = uVar7;
        plVar9[1] = (long)(puVar11 + 7);
        *(undefined8 *)(puVar11 + 1) = 0xffffffff00000000;
      }
      else {
        pvVar14 = (void *)*plVar9;
        sVar15 = (long)puVar11 - (long)pvVar14;
        uVar1 = ((long)sVar15 >> 2) * 0x6db6db6db6db6db7 + 1;
        if (0x924924924924924 < uVar1) {
          if (*(long *)(lVar4 + 0x28) != local_68) goto LAB_007fd320;
          FUN_007fd600(plVar9);
LAB_007fd30c:
          if (*(long *)(lVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
            FUN_00443460();
          }
          goto LAB_007fd320;
        }
        lVar8 = plVar9[2] - (long)pvVar14 >> 2;
        uVar13 = lVar8 * -0x2492492492492492;
        if (uVar13 < uVar1 || uVar13 - uVar1 == 0) {
          uVar13 = uVar1;
        }
        if (0x492492492492491 < (ulong)(lVar8 * 0x6db6db6db6db6db7)) {
          uVar13 = 0x924924924924924;
        }
        if (uVar13 == 0) {
          lVar8 = 0;
        }
        else {
          if (0x924924924924924 < uVar13) goto LAB_007fd30c;
          lVar8 = _Znwm(uVar13 * 0x1c);
        }
        puVar11 = (undefined4 *)(lVar8 + ((long)sVar15 >> 2) * 4);
        *puVar11 = uVar5;
        puVar11[5] = 0;
        puVar11[6] = uVar7;
        *(undefined8 *)(puVar11 + 1) = 0xffffffff00000000;
        puVar11[3] = 0;
        puVar11[4] = iVar6 + -1;
        memcpy((void *)((long)puVar11 - sVar15),pvVar14,sVar15);
        *plVar9 = (long)((long)puVar11 - sVar15);
        plVar9[1] = (long)(puVar11 + 7);
        plVar9[2] = lVar8 + uVar13 * 0x1c;
        if (pvVar14 != (void *)0x0) {
          _ZdlPv(pvVar14);
        }
        plVar9[1] = (long)(puVar11 + 7);
      }
    }
    else {
      lVar8 = *plVar9;
      pvVar14 = (void *)(lVar8 + (long)iVar3 * 0x1c);
      sVar15 = plVar9[1] - ((long)pvVar14 + 0x1c);
      if (sVar15 != 0) {
        memmove(pvVar14,(void *)((long)pvVar14 + 0x1c),sVar15);
        lVar8 = *plVar9;
      }
      lVar12 = *plVar10;
      plVar9[1] = (long)pvVar14 + sVar15;
      local_84 = (**(code **)(lVar12 + 0x28))(plVar10);
      local_78 = 0;
      local_80 = 0xffffffff00000000;
      local_74 = (**(code **)(*plVar10 + 0x30))(plVar10);
      local_74 = local_74 + -1;
      uStack_70 = 0;
      local_6c = (**(code **)(*plVar10 + 0x38))(plVar10);
      FUN_007fd34c(plVar9,lVar8 + (long)iVar3 * 0x1c,&local_84);
    }
    FUN_009e3f00(plVar9,lVar16 + 0x50);
    FUN_009e6fa4(lVar16 + 0x50,0xffffffff,0xffffffff);
  }
  else if (plVar9 != (long *)0x0) {
    if (*(long *)(lVar4 + 0x28) == local_68) {
      FUN_009e781c(lVar16 + 0x50,1,*(undefined4 *)(*(long *)(lVar8 + 0x10) + (long)iVar2 * 4),1,
                   0xffffffff,0xffffffff);
      return;
    }
    goto LAB_007fd320;
  }
  if (*(long *)(lVar4 + 0x28) == local_68) {
    return;
  }
LAB_007fd320:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007fcfdc"></a> `007fcfdc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-007fcfe0"></a> `007fcfe0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007fcfe4"></a> `007fcfe4` | `fc 6f 04 a9` | stp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007fcfe8"></a> `007fcfe8` | `fa 67 05 a9` | stp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007fcfec"></a> `007fcfec` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007fcff0"></a> `007fcff0` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-007fcff4"></a> `007fcff4` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007fcff8"></a> `007fcff8` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-007fcffc"></a> `007fcffc` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-007fd000"></a> `007fd000` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-007fd004"></a> `007fd004` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-007fd008"></a> `007fd008` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fd00c"></a> `007fd00c` | `18 04 40 f9` | ldr x24,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-007fd010"></a> `007fd010` | `36 00 80 b9` | ldrsw x22,[x1] | `FALL_THROUGH`
<a id="insn-007fd014"></a> `007fd014` | `59 00 80 b9` | ldrsw x25,[x2] | `FALL_THROUGH`
<a id="insn-007fd018"></a> `007fd018` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd01c"></a> `007fd01c` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd020"></a> `007fd020` | `00 43 01 91` | add x0,x24,#0x50 | `FALL_THROUGH`
<a id="insn-007fd024"></a> `007fd024` | `97 ab 07 94` | bl 0x009e7e80 | `UNCONDITIONAL_CALL`
<a id="insn-007fd028"></a> `007fd028` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-007fd02c"></a> `007fd02c` | `1a 0c 40 b9` | ldr w26,[x0, #0xc] | `FALL_THROUGH`
<a id="insn-007fd030"></a> `007fd030` | `00 43 01 91` | add x0,x24,#0x50 | `FALL_THROUGH`
<a id="insn-007fd034"></a> `007fd034` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd038"></a> `007fd038` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd03c"></a> `007fd03c` | `ef a8 07 94` | bl 0x009e73f8 | `UNCONDITIONAL_CALL`
<a id="insn-007fd040"></a> `007fd040` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-007fd044"></a> `007fd044` | `ba 02 00 34` | cbz w26,0x007fd098 | `CONDITIONAL_JUMP`
<a id="insn-007fd048"></a> `007fd048` | `f3 13 00 b4` | cbz x19,0x007fd2c4 | `CONDITIONAL_JUMP`
<a id="insn-007fd04c"></a> `007fd04c` | `a8 0a 40 f9` | ldr x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-007fd050"></a> `007fd050` | `02 79 76 b8` | ldr w2,[x8, x22, LSL #0x2] | `FALL_THROUGH`
<a id="insn-007fd054"></a> `007fd054` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-007fd058"></a> `007fd058` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fd05c"></a> `007fd05c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fd060"></a> `007fd060` | `01 16 00 54` | b.ne 0x007fd320 | `CONDITIONAL_JUMP`
<a id="insn-007fd064"></a> `007fd064` | `00 43 01 91` | add x0,x24,#0x50 | `FALL_THROUGH`
<a id="insn-007fd068"></a> `007fd068` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-007fd06c"></a> `007fd06c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-007fd070"></a> `007fd070` | `04 00 80 12` | mov w4,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd074"></a> `007fd074` | `05 00 80 12` | mov w5,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd078"></a> `007fd078` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007fd07c"></a> `007fd07c` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-007fd080"></a> `007fd080` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007fd084"></a> `007fd084` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007fd088"></a> `007fd088` | `fc 6f 44 a9` | ldp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007fd08c"></a> `007fd08c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007fd090"></a> `007fd090` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-007fd094"></a> `007fd094` | `e2 a9 07 14` | b 0x009e781c | `CALL_TERMINATOR`
<a id="insn-007fd098"></a> `007fd098` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-007fd09c"></a> `007fd09c` | `a8 0a 40 f9` | ldr x8,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-007fd0a0"></a> `007fd0a0` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-007fd0a4"></a> `007fd0a4` | `01 79 76 b8` | ldr w1,[x8, x22, LSL #0x2] | `FALL_THROUGH`
<a id="insn-007fd0a8"></a> `007fd0a8` | `28 19 40 f9` | ldr x8,[x9, #0x30] | `FALL_THROUGH`
<a id="insn-007fd0ac"></a> `007fd0ac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd0b0"></a> `007fd0b0` | `3f 07 00 31` | cmn w25,#0x1 | `FALL_THROUGH`
<a id="insn-007fd0b4"></a> `007fd0b4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-007fd0b8"></a> `007fd0b8` | `20 05 00 54` | b.eq 0x007fd15c | `CONDITIONAL_JUMP`
<a id="insn-007fd0bc"></a> `007fd0bc` | `89 03 80 52` | mov w9,#0x1c | `FALL_THROUGH`
<a id="insn-007fd0c0"></a> `007fd0c0` | `68 2a 40 a9` | ldp x8,x10,[x19] | `FALL_THROUGH`
<a id="insn-007fd0c4"></a> `007fd0c4` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-007fd0c8"></a> `007fd0c8` | `35 23 29 9b` | smaddl x21,w25,w9,x8 | `FALL_THROUGH`
<a id="insn-007fd0cc"></a> `007fd0cc` | `a1 72 00 91` | add x1,x21,#0x1c | `FALL_THROUGH`
<a id="insn-007fd0d0"></a> `007fd0d0` | `56 01 01 eb` | subs x22,x10,x1 | `FALL_THROUGH`
<a id="insn-007fd0d4"></a> `007fd0d4` | `a0 00 00 54` | b.eq 0x007fd0e8 | `CONDITIONAL_JUMP`
<a id="insn-007fd0d8"></a> `007fd0d8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-007fd0dc"></a> `007fd0dc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-007fd0e0"></a> `007fd0e0` | `ac 7e 11 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-007fd0e4"></a> `007fd0e4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-007fd0e8"></a> `007fd0e8` | `a9 02 16 8b` | add x9,x21,x22 | `FALL_THROUGH`
<a id="insn-007fd0ec"></a> `007fd0ec` | `8b 02 40 f9` | ldr x11,[x20] | `FALL_THROUGH`
<a id="insn-007fd0f0"></a> `007fd0f0` | `8a 03 80 52` | mov w10,#0x1c | `FALL_THROUGH`
<a id="insn-007fd0f4"></a> `007fd0f4` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fd0f8"></a> `007fd0f8` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-007fd0fc"></a> `007fd0fc` | `35 23 2a 9b` | smaddl x21,w25,w10,x8 | `FALL_THROUGH`
<a id="insn-007fd100"></a> `007fd100` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd104"></a> `007fd104` | `68 15 40 f9` | ldr x8,[x11, #0x28] | `FALL_THROUGH`
<a id="insn-007fd108"></a> `007fd108` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd10c"></a> `007fd10c` | `00 e6 07 2f` | movi d0,#-0x100000000 | `FALL_THROUGH`
<a id="insn-007fd110"></a> `007fd110` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007fd114"></a> `007fd114` | `e0 0f 00 b9` | str w0,[sp, #0xc] | `FALL_THROUGH`
<a id="insn-007fd118"></a> `007fd118` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd11c"></a> `007fd11c` | `ff 1b 00 b9` | str wzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-007fd120"></a> `007fd120` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-007fd124"></a> `007fd124` | `e0 03 01 fc` | stur d0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fd128"></a> `007fd128` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd12c"></a> `007fd12c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007fd130"></a> `007fd130` | `09 04 00 51` | sub w9,w0,#0x1 | `FALL_THROUGH`
<a id="insn-007fd134"></a> `007fd134` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd138"></a> `007fd138` | `e9 ff 03 29` | stp w9,wzr,[sp, #0x1c] | `FALL_THROUGH`
<a id="insn-007fd13c"></a> `007fd13c` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-007fd140"></a> `007fd140` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd144"></a> `007fd144` | `e0 27 00 b9` | str w0,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-007fd148"></a> `007fd148` | `e2 33 00 91` | add x2,sp,#0xc | `FALL_THROUGH`
<a id="insn-007fd14c"></a> `007fd14c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007fd150"></a> `007fd150` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-007fd154"></a> `007fd154` | `7e 00 00 94` | bl 0x007fd34c | `UNCONDITIONAL_CALL`
<a id="insn-007fd158"></a> `007fd158` | `54 00 00 14` | b 0x007fd2a8 | `UNCONDITIONAL_JUMP`
<a id="insn-007fd15c"></a> `007fd15c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007fd160"></a> `007fd160` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd164"></a> `007fd164` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-007fd168"></a> `007fd168` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd16c"></a> `007fd16c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007fd170"></a> `007fd170` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-007fd174"></a> `007fd174` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd178"></a> `007fd178` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-007fd17c"></a> `007fd17c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd180"></a> `007fd180` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-007fd184"></a> `007fd184` | `19 04 00 51` | sub w25,w0,#0x1 | `FALL_THROUGH`
<a id="insn-007fd188"></a> `007fd188` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd18c"></a> `007fd18c` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-007fd190"></a> `007fd190` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-007fd194"></a> `007fd194` | `68 a6 40 a9` | ldp x8,x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fd198"></a> `007fd198` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fd19c"></a> `007fd19c` | `22 01 00 54` | b.cs 0x007fd1c0 | `CONDITIONAL_JUMP`
<a id="insn-007fd1a0"></a> `007fd1a0` | `00 e6 07 2f` | movi d0,#-0x100000000 | `FALL_THROUGH`
<a id="insn-007fd1a4"></a> `007fd1a4` | `1f e5 01 29` | stp wzr,w25,[x8, #0xc] | `FALL_THROUGH`
<a id="insn-007fd1a8"></a> `007fd1a8` | `19 71 00 91` | add x25,x8,#0x1c | `FALL_THROUGH`
<a id="insn-007fd1ac"></a> `007fd1ac` | `15 01 00 b9` | str w21,[x8] | `FALL_THROUGH`
<a id="insn-007fd1b0"></a> `007fd1b0` | `1f 81 02 29` | stp wzr,w0,[x8, #0x14] | `FALL_THROUGH`
<a id="insn-007fd1b4"></a> `007fd1b4` | `79 06 00 f9` | str x25,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fd1b8"></a> `007fd1b8` | `00 41 00 fc` | stur d0,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-007fd1bc"></a> `007fd1bc` | `3b 00 00 14` | b 0x007fd2a8 | `UNCONDITIONAL_JUMP`
<a id="insn-007fd1c0"></a> `007fd1c0` | `74 02 40 f9` | ldr x20,[x19] | `FALL_THROUGH`
<a id="insn-007fd1c4"></a> `007fd1c4` | `eb b6 8d d2` | mov x11,#0x6db7 | `FALL_THROUGH`
<a id="insn-007fd1c8"></a> `007fd1c8` | `6b db b6 f2` | movk x11,#0xb6db, LSL #16 | `FALL_THROUGH`
<a id="insn-007fd1cc"></a> `007fd1cc` | `16 01 14 cb` | sub x22,x8,x20 | `FALL_THROUGH`
<a id="insn-007fd1d0"></a> `007fd1d0` | `ab 6d db f2` | movk x11,#0xdb6d, LSL #32 | `FALL_THROUGH`
<a id="insn-007fd1d4"></a> `007fd1d4` | `c8 fe 42 93` | asr x8,x22,#0x2 | `FALL_THROUGH`
<a id="insn-007fd1d8"></a> `007fd1d8` | `cb b6 ed f2` | movk x11,#0x6db6, LSL #48 | `FALL_THROUGH`
<a id="insn-007fd1dc"></a> `007fd1dc` | `1a 7d 0b 9b` | mul x26,x8,x11 | `FALL_THROUGH`
<a id="insn-007fd1e0"></a> `007fd1e0` | `88 24 89 d2` | mov x8,#0x4924 | `FALL_THROUGH`
<a id="insn-007fd1e4"></a> `007fd1e4` | `48 92 a4 f2` | movk x8,#0x2492, LSL #16 | `FALL_THROUGH`
<a id="insn-007fd1e8"></a> `007fd1e8` | `28 49 d2 f2` | movk x8,#0x9249, LSL #32 | `FALL_THROUGH`
<a id="insn-007fd1ec"></a> `007fd1ec` | `88 24 e1 f2` | movk x8,#0x924, LSL #48 | `FALL_THROUGH`
<a id="insn-007fd1f0"></a> `007fd1f0` | `4a 07 00 91` | add x10,x26,#0x1 | `FALL_THROUGH`
<a id="insn-007fd1f4"></a> `007fd1f4` | `5f 01 08 eb` | cmp x10,x8 | `FALL_THROUGH`
<a id="insn-007fd1f8"></a> `007fd1f8` | `e8 07 00 54` | b.hi 0x007fd2f4 | `CONDITIONAL_JUMP`
<a id="insn-007fd1fc"></a> `007fd1fc` | `29 01 14 cb` | sub x9,x9,x20 | `FALL_THROUGH`
<a id="insn-007fd200"></a> `007fd200` | `4c 92 84 d2` | mov x12,#0x2492 | `FALL_THROUGH`
<a id="insn-007fd204"></a> `007fd204` | `29 fd 42 93` | asr x9,x9,#0x2 | `FALL_THROUGH`
<a id="insn-007fd208"></a> `007fd208` | `2c 49 b2 f2` | movk x12,#0x9249, LSL #16 | `FALL_THROUGH`
<a id="insn-007fd20c"></a> `007fd20c` | `8c 24 c9 f2` | movk x12,#0x4924, LSL #32 | `FALL_THROUGH`
<a id="insn-007fd210"></a> `007fd210` | `29 7d 0b 9b` | mul x9,x9,x11 | `FALL_THROUGH`
<a id="insn-007fd214"></a> `007fd214` | `4c 92 e0 f2` | movk x12,#0x492, LSL #48 | `FALL_THROUGH`
<a id="insn-007fd218"></a> `007fd218` | `2b f9 7f d3` | lsl x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-007fd21c"></a> `007fd21c` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-007fd220"></a> `007fd220` | `6a 81 8a 9a` | csel x10,x11,x10,hi | `FALL_THROUGH`
<a id="insn-007fd224"></a> `007fd224` | `3f 01 0c eb` | cmp x9,x12 | `FALL_THROUGH`
<a id="insn-007fd228"></a> `007fd228` | `5b 31 88 9a` | csel x27,x10,x8,cc | `FALL_THROUGH`
<a id="insn-007fd22c"></a> `007fd22c` | `5b 01 00 b4` | cbz x27,0x007fd254 | `CONDITIONAL_JUMP`
<a id="insn-007fd230"></a> `007fd230` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-007fd234"></a> `007fd234` | `c8 06 00 54` | b.hi 0x007fd30c | `CONDITIONAL_JUMP`
<a id="insn-007fd238"></a> `007fd238` | `68 eb 7b d3` | lsl x8,x27,#0x5 | `FALL_THROUGH`
<a id="insn-007fd23c"></a> `007fd23c` | `fc 03 00 2a` | mov w28,w0 | `FALL_THROUGH`
<a id="insn-007fd240"></a> `007fd240` | `00 09 1b cb` | sub x0,x8,x27, LSL #0x2 | `FALL_THROUGH`
<a id="insn-007fd244"></a> `007fd244` | `27 7e 11 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-007fd248"></a> `007fd248` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-007fd24c"></a> `007fd24c` | `e0 03 1c 2a` | mov w0,w28 | `FALL_THROUGH`
<a id="insn-007fd250"></a> `007fd250` | `02 00 00 14` | b 0x007fd258 | `UNCONDITIONAL_JUMP`
<a id="insn-007fd254"></a> `007fd254` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-007fd258"></a> `007fd258` | `89 03 80 52` | mov w9,#0x1c | `FALL_THROUGH`
<a id="insn-007fd25c"></a> `007fd25c` | `00 e6 07 2f` | movi d0,#-0x100000000 | `FALL_THROUGH`
<a id="insn-007fd260"></a> `007fd260` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-007fd264"></a> `007fd264` | `4a 23 09 9b` | madd x10,x26,x9,x8 | `FALL_THROUGH`
<a id="insn-007fd268"></a> `007fd268` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-007fd26c"></a> `007fd26c` | `7a 23 09 9b` | madd x26,x27,x9,x8 | `FALL_THROUGH`
<a id="insn-007fd270"></a> `007fd270` | `55 01 00 b9` | str w21,[x10] | `FALL_THROUGH`
<a id="insn-007fd274"></a> `007fd274` | `55 01 16 cb` | sub x21,x10,x22 | `FALL_THROUGH`
<a id="insn-007fd278"></a> `007fd278` | `5f 81 02 29` | stp wzr,w0,[x10, #0x14] | `FALL_THROUGH`
<a id="insn-007fd27c"></a> `007fd27c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-007fd280"></a> `007fd280` | `40 41 00 fc` | stur d0,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-007fd284"></a> `007fd284` | `5f e5 01 29` | stp wzr,w25,[x10, #0xc] | `FALL_THROUGH`
<a id="insn-007fd288"></a> `007fd288` | `59 71 00 91` | add x25,x10,#0x1c | `FALL_THROUGH`
<a id="insn-007fd28c"></a> `007fd28c` | `71 7e 11 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-007fd290"></a> `007fd290` | `75 66 00 a9` | stp x21,x25,[x19] | `FALL_THROUGH`
<a id="insn-007fd294"></a> `007fd294` | `7a 0a 00 f9` | str x26,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-007fd298"></a> `007fd298` | `74 00 00 b4` | cbz x20,0x007fd2a4 | `CONDITIONAL_JUMP`
<a id="insn-007fd29c"></a> `007fd29c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-007fd2a0"></a> `007fd2a0` | `18 7e 11 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-007fd2a4"></a> `007fd2a4` | `79 06 00 f9` | str x25,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-007fd2a8"></a> `007fd2a8` | `01 43 01 91` | add x1,x24,#0x50 | `FALL_THROUGH`
<a id="insn-007fd2ac"></a> `007fd2ac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007fd2b0"></a> `007fd2b0` | `14 9b 07 94` | bl 0x009e3f00 | `UNCONDITIONAL_CALL`
<a id="insn-007fd2b4"></a> `007fd2b4` | `00 43 01 91` | add x0,x24,#0x50 | `FALL_THROUGH`
<a id="insn-007fd2b8"></a> `007fd2b8` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd2bc"></a> `007fd2bc` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-007fd2c0"></a> `007fd2c0` | `39 a7 07 94` | bl 0x009e6fa4 | `UNCONDITIONAL_CALL`
<a id="insn-007fd2c4"></a> `007fd2c4` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-007fd2c8"></a> `007fd2c8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fd2cc"></a> `007fd2cc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fd2d0"></a> `007fd2d0` | `81 02 00 54` | b.ne 0x007fd320 | `CONDITIONAL_JUMP`
<a id="insn-007fd2d4"></a> `007fd2d4` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-007fd2d8"></a> `007fd2d8` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-007fd2dc"></a> `007fd2dc` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-007fd2e0"></a> `007fd2e0` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-007fd2e4"></a> `007fd2e4` | `fc 6f 44 a9` | ldp x28,x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-007fd2e8"></a> `007fd2e8` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-007fd2ec"></a> `007fd2ec` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-007fd2f0"></a> `007fd2f0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-007fd2f4"></a> `007fd2f4` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-007fd2f8"></a> `007fd2f8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fd2fc"></a> `007fd2fc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fd300"></a> `007fd300` | `01 01 00 54` | b.ne 0x007fd320 | `CONDITIONAL_JUMP`
<a id="insn-007fd304"></a> `007fd304` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007fd308"></a> `007fd308` | `be 00 00 94` | bl 0x007fd600 | `UNCONDITIONAL_CALL`
<a id="insn-007fd30c"></a> `007fd30c` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-007fd310"></a> `007fd310` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-007fd314"></a> `007fd314` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-007fd318"></a> `007fd318` | `41 00 00 54` | b.ne 0x007fd320 | `CONDITIONAL_JUMP`
<a id="insn-007fd31c"></a> `007fd31c` | `51 18 f1 97` | bl 0x00443460 | `CALL_TERMINATOR`
<a id="insn-007fd320"></a> `007fd320` | `04 7e 11 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fcfdc`](#insn-007fcfdc) 範囲 `[['007fcfdc', '007fd047']]`
  - `CONDITIONAL_JUMP` [`007fd044`](#insn-007fd044) → [`007fd098`](#insn-007fd098)
  - `FALL_THROUGH` [`007fd044`](#insn-007fd044) → [`007fd048`](#insn-007fd048)
- ブロック [`007fd048`](#insn-007fd048) 範囲 `[['007fd048', '007fd04b']]`
  - `CONDITIONAL_JUMP` [`007fd048`](#insn-007fd048) → [`007fd2c4`](#insn-007fd2c4)
  - `FALL_THROUGH` [`007fd048`](#insn-007fd048) → [`007fd04c`](#insn-007fd04c)
- ブロック [`007fd04c`](#insn-007fd04c) 範囲 `[['007fd04c', '007fd063']]`
  - `CONDITIONAL_JUMP` [`007fd060`](#insn-007fd060) → [`007fd320`](#insn-007fd320)
  - `FALL_THROUGH` [`007fd060`](#insn-007fd060) → [`007fd064`](#insn-007fd064)
- ブロック [`007fd064`](#insn-007fd064) 範囲 `[['007fd064', '007fd097']]`
- ブロック [`007fd098`](#insn-007fd098) 範囲 `[['007fd098', '007fd0bb']]`
  - `CONDITIONAL_JUMP` [`007fd0b8`](#insn-007fd0b8) → [`007fd15c`](#insn-007fd15c)
  - `FALL_THROUGH` [`007fd0b8`](#insn-007fd0b8) → [`007fd0bc`](#insn-007fd0bc)
- ブロック [`007fd0bc`](#insn-007fd0bc) 範囲 `[['007fd0bc', '007fd0d7']]`
  - `CONDITIONAL_JUMP` [`007fd0d4`](#insn-007fd0d4) → [`007fd0e8`](#insn-007fd0e8)
  - `FALL_THROUGH` [`007fd0d4`](#insn-007fd0d4) → [`007fd0d8`](#insn-007fd0d8)
- ブロック [`007fd0d8`](#insn-007fd0d8) 範囲 `[['007fd0d8', '007fd0e7']]`
  - `FALL_THROUGH` [`007fd0e4`](#insn-007fd0e4) → [`007fd0e8`](#insn-007fd0e8)
- ブロック [`007fd0e8`](#insn-007fd0e8) 範囲 `[['007fd0e8', '007fd15b']]`
  - `UNCONDITIONAL_JUMP` [`007fd158`](#insn-007fd158) → [`007fd2a8`](#insn-007fd2a8)
- ブロック [`007fd15c`](#insn-007fd15c) 範囲 `[['007fd15c', '007fd19f']]`
  - `CONDITIONAL_JUMP` [`007fd19c`](#insn-007fd19c) → [`007fd1c0`](#insn-007fd1c0)
  - `FALL_THROUGH` [`007fd19c`](#insn-007fd19c) → [`007fd1a0`](#insn-007fd1a0)
- ブロック [`007fd1a0`](#insn-007fd1a0) 範囲 `[['007fd1a0', '007fd1bf']]`
  - `UNCONDITIONAL_JUMP` [`007fd1bc`](#insn-007fd1bc) → [`007fd2a8`](#insn-007fd2a8)
- ブロック [`007fd1c0`](#insn-007fd1c0) 範囲 `[['007fd1c0', '007fd1fb']]`
  - `CONDITIONAL_JUMP` [`007fd1f8`](#insn-007fd1f8) → [`007fd2f4`](#insn-007fd2f4)
  - `FALL_THROUGH` [`007fd1f8`](#insn-007fd1f8) → [`007fd1fc`](#insn-007fd1fc)
- ブロック [`007fd1fc`](#insn-007fd1fc) 範囲 `[['007fd1fc', '007fd22f']]`
  - `CONDITIONAL_JUMP` [`007fd22c`](#insn-007fd22c) → [`007fd254`](#insn-007fd254)
  - `FALL_THROUGH` [`007fd22c`](#insn-007fd22c) → [`007fd230`](#insn-007fd230)
- ブロック [`007fd230`](#insn-007fd230) 範囲 `[['007fd230', '007fd237']]`
  - `CONDITIONAL_JUMP` [`007fd234`](#insn-007fd234) → [`007fd30c`](#insn-007fd30c)
  - `FALL_THROUGH` [`007fd234`](#insn-007fd234) → [`007fd238`](#insn-007fd238)
- ブロック [`007fd238`](#insn-007fd238) 範囲 `[['007fd238', '007fd253']]`
  - `UNCONDITIONAL_JUMP` [`007fd250`](#insn-007fd250) → [`007fd258`](#insn-007fd258)
- ブロック [`007fd254`](#insn-007fd254) 範囲 `[['007fd254', '007fd257']]`
  - `FALL_THROUGH` [`007fd254`](#insn-007fd254) → [`007fd258`](#insn-007fd258)
- ブロック [`007fd258`](#insn-007fd258) 範囲 `[['007fd258', '007fd29b']]`
  - `CONDITIONAL_JUMP` [`007fd298`](#insn-007fd298) → [`007fd2a4`](#insn-007fd2a4)
  - `FALL_THROUGH` [`007fd298`](#insn-007fd298) → [`007fd29c`](#insn-007fd29c)
- ブロック [`007fd29c`](#insn-007fd29c) 範囲 `[['007fd29c', '007fd2a3']]`
  - `FALL_THROUGH` [`007fd2a0`](#insn-007fd2a0) → [`007fd2a4`](#insn-007fd2a4)
- ブロック [`007fd2a4`](#insn-007fd2a4) 範囲 `[['007fd2a4', '007fd2a7']]`
  - `FALL_THROUGH` [`007fd2a4`](#insn-007fd2a4) → [`007fd2a8`](#insn-007fd2a8)
- ブロック [`007fd2a8`](#insn-007fd2a8) 範囲 `[['007fd2a8', '007fd2c3']]`
  - `FALL_THROUGH` [`007fd2c0`](#insn-007fd2c0) → [`007fd2c4`](#insn-007fd2c4)
- ブロック [`007fd2c4`](#insn-007fd2c4) 範囲 `[['007fd2c4', '007fd2d3']]`
  - `CONDITIONAL_JUMP` [`007fd2d0`](#insn-007fd2d0) → [`007fd320`](#insn-007fd320)
  - `FALL_THROUGH` [`007fd2d0`](#insn-007fd2d0) → [`007fd2d4`](#insn-007fd2d4)
- ブロック [`007fd2d4`](#insn-007fd2d4) 範囲 `[['007fd2d4', '007fd2f3']]`
- ブロック [`007fd2f4`](#insn-007fd2f4) 範囲 `[['007fd2f4', '007fd303']]`
  - `CONDITIONAL_JUMP` [`007fd300`](#insn-007fd300) → [`007fd320`](#insn-007fd320)
  - `FALL_THROUGH` [`007fd300`](#insn-007fd300) → [`007fd304`](#insn-007fd304)
- ブロック [`007fd304`](#insn-007fd304) 範囲 `[['007fd304', '007fd30b']]`
  - `FALL_THROUGH` [`007fd308`](#insn-007fd308) → [`007fd30c`](#insn-007fd30c)
- ブロック [`007fd30c`](#insn-007fd30c) 範囲 `[['007fd30c', '007fd31b']]`
  - `CONDITIONAL_JUMP` [`007fd318`](#insn-007fd318) → [`007fd320`](#insn-007fd320)
  - `FALL_THROUGH` [`007fd318`](#insn-007fd318) → [`007fd31c`](#insn-007fd31c)
- ブロック [`007fd31c`](#insn-007fd31c) 範囲 `[['007fd31c', '007fd31f']]`
- ブロック [`007fd320`](#insn-007fd320) 範囲 `[['007fd320', '007fd323']]`

## 命令位置別の参照

- [`007fcfe0`](#insn-007fcfe0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fcfe4`](#insn-007fcfe4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fcfe8`](#insn-007fcfe8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fcfec`](#insn-007fcfec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fcff0`](#insn-007fcff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fcff4`](#insn-007fcff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd008`](#insn-007fd008) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd024`](#insn-007fd024) → [`009e7e80`](../009e7/009e7e80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e7e80` · 推定シンボル `None` · 推定型 `None`
- [`007fd03c`](#insn-007fd03c) → [`009e73f8`](../009e7/009e73f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e73f8` · 推定シンボル `None` · 推定型 `None`
- [`007fd044`](#insn-007fd044) → [`007fd098`](#insn-007fd098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd048`](#insn-007fd048) → [`007fd2c4`](#insn-007fd2c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd058`](#insn-007fd058) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd060`](#insn-007fd060) → [`007fd320`](#insn-007fd320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd078`](#insn-007fd078) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd07c`](#insn-007fd07c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd080`](#insn-007fd080) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd084`](#insn-007fd084) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd088`](#insn-007fd088) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd08c`](#insn-007fd08c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd094`](#insn-007fd094) → [`009e781c`](../009e7/009e781c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e781c` · 推定シンボル `None` · 推定型 `None`
- [`007fd0b8`](#insn-007fd0b8) → [`007fd15c`](#insn-007fd15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd0d4`](#insn-007fd0d4) → [`007fd0e8`](#insn-007fd0e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd0e0`](#insn-007fd0e0) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`007fd114`](#insn-007fd114) → `Stack[-0x84]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd11c`](#insn-007fd11c) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd124`](#insn-007fd124) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd138`](#insn-007fd138) → `Stack[-0x74]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd144`](#insn-007fd144) → `Stack[-0x6c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd154`](#insn-007fd154) → [`007fd34c`](../007fd/007fd34c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007fd34c` · 推定シンボル `None` · 推定型 `None`
- [`007fd158`](#insn-007fd158) → [`007fd2a8`](#insn-007fd2a8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd19c`](#insn-007fd19c) → [`007fd1c0`](#insn-007fd1c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd1bc`](#insn-007fd1bc) → [`007fd2a8`](#insn-007fd2a8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd1f8`](#insn-007fd1f8) → [`007fd2f4`](#insn-007fd2f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd22c`](#insn-007fd22c) → [`007fd254`](#insn-007fd254) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd234`](#insn-007fd234) → [`007fd30c`](#insn-007fd30c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd244`](#insn-007fd244) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`007fd250`](#insn-007fd250) → [`007fd258`](#insn-007fd258) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd28c`](#insn-007fd28c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`007fd298`](#insn-007fd298) → [`007fd2a4`](#insn-007fd2a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2a0`](#insn-007fd2a0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`007fd2b0`](#insn-007fd2b0) → [`009e3f00`](../009e3/009e3f00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e3f00` · 推定シンボル `None` · 推定型 `None`
- [`007fd2c0`](#insn-007fd2c0) → [`009e6fa4`](../009e6/009e6fa4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e6fa4` · 推定シンボル `None` · 推定型 `None`
- [`007fd2c8`](#insn-007fd2c8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2d0`](#insn-007fd2d0) → [`007fd320`](#insn-007fd320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2d4`](#insn-007fd2d4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2d8`](#insn-007fd2d8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2dc`](#insn-007fd2dc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2e0`](#insn-007fd2e0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2e4`](#insn-007fd2e4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2e8`](#insn-007fd2e8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd2f8`](#insn-007fd2f8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd300`](#insn-007fd300) → [`007fd320`](#insn-007fd320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd308`](#insn-007fd308) → [`007fd600`](../007fd/007fd600.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007fd600` · 推定シンボル `None` · 推定型 `None`
- [`007fd310`](#insn-007fd310) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd318`](#insn-007fd318) → [`007fd320`](#insn-007fd320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fd31c`](#insn-007fd31c) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`
- [`007fd320`](#insn-007fd320) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fcfe0`](#insn-007fcfe0)

~~~json
{
  "source": "007fcfe0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fcfe4`](#insn-007fcfe4)

~~~json
{
  "source": "007fcfe4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fcfe8`](#insn-007fcfe8)

~~~json
{
  "source": "007fcfe8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fcfec`](#insn-007fcfec)

~~~json
{
  "source": "007fcfec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fcff0`](#insn-007fcff0)

~~~json
{
  "source": "007fcff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fcff4`](#insn-007fcff4)

~~~json
{
  "source": "007fcff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd008`](#insn-007fd008)

~~~json
{
  "source": "007fd008",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd024`](#insn-007fd024)

~~~json
{
  "source": "007fd024",
  "target": "009e7e80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd03c`](#insn-007fd03c)

~~~json
{
  "source": "007fd03c",
  "target": "009e73f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd044`](#insn-007fd044)

~~~json
{
  "source": "007fd044",
  "target": "007fd098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd048`](#insn-007fd048)

~~~json
{
  "source": "007fd048",
  "target": "007fd2c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd058`](#insn-007fd058)

~~~json
{
  "source": "007fd058",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd060`](#insn-007fd060)

~~~json
{
  "source": "007fd060",
  "target": "007fd320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd078`](#insn-007fd078)

~~~json
{
  "source": "007fd078",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd07c`](#insn-007fd07c)

~~~json
{
  "source": "007fd07c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd080`](#insn-007fd080)

~~~json
{
  "source": "007fd080",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd084`](#insn-007fd084)

~~~json
{
  "source": "007fd084",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd088`](#insn-007fd088)

~~~json
{
  "source": "007fd088",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd08c`](#insn-007fd08c)

~~~json
{
  "source": "007fd08c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd094`](#insn-007fd094)

~~~json
{
  "source": "007fd094",
  "target": "009e781c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd0b8`](#insn-007fd0b8)

~~~json
{
  "source": "007fd0b8",
  "target": "007fd15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd0d4`](#insn-007fd0d4)

~~~json
{
  "source": "007fd0d4",
  "target": "007fd0e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd0e0`](#insn-007fd0e0)

~~~json
{
  "source": "007fd0e0",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd114`](#insn-007fd114)

~~~json
{
  "source": "007fd114",
  "target": "Stack[-0x84]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd11c`](#insn-007fd11c)

~~~json
{
  "source": "007fd11c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd124`](#insn-007fd124)

~~~json
{
  "source": "007fd124",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd138`](#insn-007fd138)

~~~json
{
  "source": "007fd138",
  "target": "Stack[-0x74]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd144`](#insn-007fd144)

~~~json
{
  "source": "007fd144",
  "target": "Stack[-0x6c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd154`](#insn-007fd154)

~~~json
{
  "source": "007fd154",
  "target": "007fd34c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd158`](#insn-007fd158)

~~~json
{
  "source": "007fd158",
  "target": "007fd2a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd19c`](#insn-007fd19c)

~~~json
{
  "source": "007fd19c",
  "target": "007fd1c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd1bc`](#insn-007fd1bc)

~~~json
{
  "source": "007fd1bc",
  "target": "007fd2a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd1f8`](#insn-007fd1f8)

~~~json
{
  "source": "007fd1f8",
  "target": "007fd2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd22c`](#insn-007fd22c)

~~~json
{
  "source": "007fd22c",
  "target": "007fd254",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd234`](#insn-007fd234)

~~~json
{
  "source": "007fd234",
  "target": "007fd30c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd244`](#insn-007fd244)

~~~json
{
  "source": "007fd244",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd250`](#insn-007fd250)

~~~json
{
  "source": "007fd250",
  "target": "007fd258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd28c`](#insn-007fd28c)

~~~json
{
  "source": "007fd28c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd298`](#insn-007fd298)

~~~json
{
  "source": "007fd298",
  "target": "007fd2a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2a0`](#insn-007fd2a0)

~~~json
{
  "source": "007fd2a0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd2b0`](#insn-007fd2b0)

~~~json
{
  "source": "007fd2b0",
  "target": "009e3f00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd2c0`](#insn-007fd2c0)

~~~json
{
  "source": "007fd2c0",
  "target": "009e6fa4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd2c8`](#insn-007fd2c8)

~~~json
{
  "source": "007fd2c8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2d0`](#insn-007fd2d0)

~~~json
{
  "source": "007fd2d0",
  "target": "007fd320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2d4`](#insn-007fd2d4)

~~~json
{
  "source": "007fd2d4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2d8`](#insn-007fd2d8)

~~~json
{
  "source": "007fd2d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2dc`](#insn-007fd2dc)

~~~json
{
  "source": "007fd2dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2e0`](#insn-007fd2e0)

~~~json
{
  "source": "007fd2e0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2e4`](#insn-007fd2e4)

~~~json
{
  "source": "007fd2e4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2e8`](#insn-007fd2e8)

~~~json
{
  "source": "007fd2e8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd2f8`](#insn-007fd2f8)

~~~json
{
  "source": "007fd2f8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd300`](#insn-007fd300)

~~~json
{
  "source": "007fd300",
  "target": "007fd320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd308`](#insn-007fd308)

~~~json
{
  "source": "007fd308",
  "target": "007fd600",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd310`](#insn-007fd310)

~~~json
{
  "source": "007fd310",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd318`](#insn-007fd318)

~~~json
{
  "source": "007fd318",
  "target": "007fd320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fd31c`](#insn-007fd31c)

~~~json
{
  "source": "007fd31c",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fd320`](#insn-007fd320)

~~~json
{
  "source": "007fd320",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 008afecc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008ad6ec`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad6ec.md) · 移動量 `+0x27e0`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0047.md#compare-32846b043eea36018035ed1e80772038)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008afecc",
  "name": "FUN_008afecc",
  "size": 1344,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d8d46288397bfce4c5be1f09bd997fc52f4defcb8d3d3c9a27d026932f95918c",
  "source_text_sha256": "d8d46288397bfce4c5be1f09bd997fc52f4defcb8d3d3c9a27d026932f95918c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008afecc",
        "008b0407"
      ],
      [
        "008b0448",
        "008b044b"
      ]
    ],
    "bytes_sha256": "8d002d4c0d229ebf97ff9ad8be38e7c789e957acb34c014fed0d176b15cf07a0",
    "instruction_count": 336,
    "instruction_bytes": 1344,
    "body_bytes": 1344,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008af844](../008af/008af844.md)
- [00900d10](../00900/00900d10.md)
- [00901030](../00901/00901030.md)

## 呼び出し先

- [0043e144](../0043e/0043e144.md)
- [00443460](../00443/00443460.md)
- [008b0528](../008b0/008b0528.md)
- [008b0730](../008b0/008b0730.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 12821 bytes

~~~c

void FUN_008afecc(long *param_1,long param_2)

{
  ulong uVar1;
  int iVar2;
  int iVar3;
  long lVar4;
  undefined8 *puVar5;
  bool bVar6;
  long *plVar7;
  long *plVar8;
  long lVar9;
  undefined8 *puVar10;
  long *plVar11;
  long *plVar12;
  long *plVar13;
  ulong uVar14;
  undefined8 *puVar15;
  size_t __n;
  undefined8 *__dest;
  long *plVar16;
  undefined8 *puVar17;
  undefined8 *local_a0;
  undefined8 *local_98;
  undefined8 *local_90;
  undefined8 local_84;
  undefined8 uStack_7c;
  undefined8 local_74;
  char local_6c;
  long local_68;
  
                    /* catch() { ... } // from try @ 008afdbc with catch @ 008afecc */
                    /* catch() { ... } // from try @ 008afd8c with catch @ 008afedc */
                    /* catch() { ... } // from try @ 008afd68 with catch @ 008afef0 */
  lVar4 = tpidr_el0;
  local_68 = *(long *)(lVar4 + 0x28);
  plVar16 = *(long **)(param_2 + 0x30);
  plVar13 = param_1 + 1;
  *plVar13 = 0;
  *param_1 = (long)plVar13;
                    /* try { // try from 008aff18 to 009aff73 has its CatchHandler @ 008aff18
                       catch() { ... } // from try @ 008aff18 with catch @ 008aff18
                       catch() { ... } // from try @ 008b00b4 with catch @ 008aff18
                       catch() { ... } // from try @ 008b01c4 with catch @ 008aff18
                       catch() { ... } // from try @ 008b0224 with catch @ 008aff18
                       catch() { ... } // from try @ 008b024c with catch @ 008aff18 */
  plVar8 = param_1 + 4;
  *plVar8 = 0;
  param_1[5] = 0;
  param_1[2] = 0;
  param_1[3] = (long)plVar8;
  local_a0 = (undefined8 *)0x0;
  local_98 = (undefined8 *)0x0;
  local_90 = (undefined8 *)0x0;
  if (plVar16 != (long *)(param_2 + 0x38)) {
    puVar10 = (undefined8 *)0x0;
    do {
      FUN_008b0528(&local_84,param_2,*(undefined4 *)((long)plVar16 + 0x1c));
      puVar5 = local_a0;
                    /* try { // try from 008aff74 to 009aff7b has its CatchHandler @ 008b02d4 */
      puVar15 = puVar10;
      if (local_6c != '\0') {
                    /* try { // try from 008aff7c to 009aff87 has its CatchHandler @ 008b041c */
        if (puVar10 < local_90) {
          puVar10[2] = local_74;
          puVar15 = puVar10 + 3;
          puVar10[1] = uStack_7c;
          *puVar10 = local_84;
          local_98 = puVar15;
        }
        else {
                    /* try { // try from 008aff9c to 009affab has its CatchHandler @ 008b040c */
          __n = (long)puVar10 - (long)local_a0;
          uVar1 = ((long)__n >> 3) * -0x5555555555555555 + 1;
          if (0xaaaaaaaaaaaaaaa < uVar1) {
            if (*(long *)(lVar4 + 0x28) == local_68) {
              FUN_008b0730(&local_a0);
LAB_008b03f0:
              if (*(long *)(lVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
                FUN_00443460();
              }
            }
            goto LAB_008b0448;
          }
          lVar9 = (long)local_90 - (long)local_a0 >> 3;
          uVar14 = lVar9 * 0x5555555555555556;
          if (uVar14 < uVar1 || uVar14 - uVar1 == 0) {
            uVar14 = uVar1;
          }
          if (0x555555555555554 < (ulong)(lVar9 * -0x5555555555555555)) {
            uVar14 = 0xaaaaaaaaaaaaaaa;
          }
          if (uVar14 == 0) {
            lVar9 = 0;
          }
          else {
            if (0xaaaaaaaaaaaaaaa < uVar14) goto LAB_008b03f0;
            lVar9 = _Znwm(uVar14 * 0x18);
          }
          puVar10 = (undefined8 *)(lVar9 + ((long)__n >> 3) * 8);
          puVar17 = (undefined8 *)(lVar9 + uVar14 * 0x18);
          __dest = (undefined8 *)((long)puVar10 - __n);
                    /* try { // try from 008b001c to 009b0043 has its CatchHandler @ 008b0304 */
          puVar10[1] = uStack_7c;
          *puVar10 = local_84;
          puVar15 = puVar10 + 3;
          puVar10[2] = local_74;
          memcpy(__dest,puVar5,__n);
          local_a0 = __dest;
          local_98 = puVar15;
          local_90 = puVar17;
          if (puVar5 != (undefined8 *)0x0) {
            _ZdlPv(puVar5);
            local_98 = puVar15;
          }
        }
      }
      plVar11 = (long *)plVar16[1];
      plVar7 = plVar16;
      if ((long *)plVar16[1] == (long *)0x0) {
        do {
          plVar16 = (long *)plVar7[2];
          bVar6 = (long *)*plVar16 != plVar7;
          plVar7 = plVar16;
        } while (bVar6);
      }
      else {
        do {
          plVar16 = plVar11;
          plVar11 = (long *)*plVar16;
        } while ((long *)*plVar16 != (long *)0x0);
      }
      puVar10 = puVar15;
      puVar5 = local_a0;
    } while (plVar16 != (long *)(param_2 + 0x38));
    for (; puVar5 != puVar15; puVar5 = puVar5 + 3) {
      iVar2 = *(int *)(puVar5 + 1);
      iVar3 = *(int *)((long)puVar5 + 0xc);
      if (*(int *)((long)puVar5 + 4) == 1) {
        plVar11 = (long *)*plVar8;
        plVar16 = plVar8;
        plVar7 = plVar11;
        plVar12 = plVar8;
        if (plVar11 != (long *)0x0) {
          do {
            if (iVar2 <= *(int *)((long)plVar7 + 0x1c)) {
              plVar16 = plVar7;
            }
            plVar12 = plVar7 + (*(int *)((long)plVar7 + 0x1c) < iVar2);
            plVar7 = (long *)*plVar12;
          } while ((long *)*plVar12 != (long *)0x0);
          if (plVar16 != plVar8) {
                    /* try { // try from 008b0158 to 009b015f has its CatchHandler @ 008b035c */
            plVar7 = plVar8;
            if (*(int *)((long)plVar16 + 0x1c) <= iVar2) {
              plVar7 = plVar16;
            }
            if (plVar8 != plVar7) {
              do {
                while (plVar16 = plVar11, *(int *)((long)plVar16 + 0x1c) <= iVar2) {
                  if (iVar2 <= *(int *)((long)plVar16 + 0x1c)) goto LAB_008b037c;
                    /* try { // try from 008b0244 to 009b024b has its CatchHandler @ 008b030c */
                  plVar11 = (long *)plVar16[1];
                  if ((long *)plVar16[1] == (long *)0x0) {
                    /* try { // try from 008b024c to 009b043b has its CatchHandler @ 008aff18 */
                    plVar7 = plVar16 + 1;
                    goto LAB_008b0334;
                  }
                }
                    /* try { // try from 008b0224 to 009b0243 has its CatchHandler @ 008aff18 */
                plVar11 = (long *)*plVar16;
                plVar7 = plVar16;
              } while ((long *)*plVar16 != (long *)0x0);
LAB_008b0334:
              plVar11 = (long *)_Znwm(0x28);
              *plVar11 = 0;
              plVar11[1] = 0;
              plVar11[2] = (long)plVar16;
              *plVar7 = (long)plVar11;
              plVar12 = (long *)param_1[3];
              *(int *)((long)plVar11 + 0x1c) = iVar2;
              *(undefined4 *)(plVar11 + 4) = 0;
                    /* catch() { ... } // from try @ 008b0158 with catch @ 008b035c */
              plVar16 = plVar11;
              if (*plVar12 != 0) {
                param_1[3] = *plVar12;
                plVar16 = (long *)*plVar7;
              }
              FUN_0043e144(param_1[4],plVar16);
              param_1[5] = param_1[5] + 1;
              plVar16 = plVar11;
LAB_008b037c:
                    /* catch() { ... } // from try @ 008b00a4 with catch @ 008b037c */
              *(int *)(plVar16 + 4) = (int)plVar16[4] + iVar3;
              goto LAB_008b00ac;
            }
          }
          do {
            while (plVar7 = plVar11, plVar16 = plVar7, *(int *)((long)plVar7 + 0x1c) <= iVar2) {
              if (iVar2 <= *(int *)((long)plVar7 + 0x1c)) goto LAB_008b00a8;
              plVar11 = (long *)plVar7[1];
              if ((long *)plVar7[1] == (long *)0x0) {
                plVar12 = plVar7 + 1;
                goto LAB_008b0284;
              }
            }
            plVar11 = (long *)*plVar7;
            plVar12 = plVar7;
          } while ((long *)*plVar7 != (long *)0x0);
        }
LAB_008b0284:
        plVar7 = (long *)_Znwm(0x28);
        *plVar7 = 0;
        plVar7[1] = 0;
        plVar7[2] = (long)plVar16;
        *plVar12 = (long)plVar7;
        plVar11 = (long *)param_1[3];
        *(int *)((long)plVar7 + 0x1c) = iVar2;
        *(undefined4 *)(plVar7 + 4) = 0;
        plVar16 = plVar7;
        if (*plVar11 != 0) {
          param_1[3] = *plVar11;
          plVar16 = (long *)*plVar12;
        }
        FUN_0043e144(param_1[4],plVar16);
        param_1[5] = param_1[5] + 1;
LAB_008b00a8:
        *(int *)(plVar7 + 4) = iVar3;
      }
      else if (*(int *)((long)puVar5 + 4) == 0) {
        plVar11 = (long *)*plVar13;
        plVar16 = plVar13;
        plVar7 = plVar11;
        plVar12 = plVar13;
        if (plVar11 != (long *)0x0) {
          do {
            if (iVar2 <= *(int *)((long)plVar7 + 0x1c)) {
              plVar16 = plVar7;
            }
            plVar12 = plVar7 + (*(int *)((long)plVar7 + 0x1c) < iVar2);
            plVar7 = (long *)*plVar12;
          } while ((long *)*plVar12 != (long *)0x0);
          if (plVar16 != plVar13) {
            plVar7 = plVar13;
            if (*(int *)((long)plVar16 + 0x1c) <= iVar2) {
              plVar7 = plVar16;
            }
            if (plVar13 != plVar7) {
              do {
                    /* try { // try from 008b0190 to 009b01af has its CatchHandler @ 008b02dc */
                while (plVar16 = plVar11, *(int *)((long)plVar16 + 0x1c) <= iVar2) {
                  if (iVar2 <= *(int *)((long)plVar16 + 0x1c)) goto LAB_008b037c;
                  plVar11 = (long *)plVar16[1];
                  if ((long *)plVar16[1] == (long *)0x0) {
                    plVar7 = plVar16 + 1;
                    goto LAB_008b02e4;
                  }
                }
                plVar11 = (long *)*plVar16;
                plVar7 = plVar16;
              } while ((long *)*plVar16 != (long *)0x0);
LAB_008b02e4:
              plVar11 = (long *)_Znwm(0x28);
                    /* catch() { ... } // from try @ 008b012c with catch @ 008b02ec */
              *plVar11 = 0;
              plVar11[1] = 0;
                    /* catch() { ... } // from try @ 008b0080 with catch @ 008b02f4 */
              plVar11[2] = (long)plVar16;
              *plVar7 = (long)plVar11;
              plVar12 = (long *)*param_1;
                    /* catch() { ... } // from try @ 008b001c with catch @ 008b0304 */
              *(int *)((long)plVar11 + 0x1c) = iVar2;
              *(undefined4 *)(plVar11 + 4) = 0;
                    /* catch() { ... } // from try @ 008b0244 with catch @ 008b030c */
              plVar16 = plVar11;
              if (*plVar12 != 0) {
                *param_1 = *plVar12;
                plVar16 = (long *)*plVar7;
              }
                    /* catch() { ... } // from try @ 008b0220 with catch @ 008b031c */
              FUN_0043e144(param_1[1],plVar16);
                    /* catch() { ... } // from try @ 008b01b4 with catch @ 008b0324 */
              param_1[2] = param_1[2] + 1;
              plVar16 = plVar11;
              goto LAB_008b037c;
            }
          }
          do {
                    /* try { // try from 008b01c4 to 009b021f has its CatchHandler @ 008aff18 */
            while (plVar7 = plVar11, plVar16 = plVar7, *(int *)((long)plVar7 + 0x1c) <= iVar2) {
              if (iVar2 <= *(int *)((long)plVar7 + 0x1c)) goto LAB_008b00a8;
              plVar11 = (long *)plVar7[1];
              if ((long *)plVar7[1] == (long *)0x0) {
                plVar12 = plVar7 + 1;
                goto LAB_008b01dc;
              }
            }
                    /* try { // try from 008b01b4 to 009b01c3 has its CatchHandler @ 008b0324 */
            plVar11 = (long *)*plVar7;
            plVar12 = plVar7;
          } while ((long *)*plVar7 != (long *)0x0);
        }
LAB_008b01dc:
        plVar7 = (long *)_Znwm(0x28);
        *plVar7 = 0;
        plVar7[1] = 0;
        plVar7[2] = (long)plVar16;
        *plVar12 = (long)plVar7;
        plVar11 = (long *)*param_1;
        *(int *)((long)plVar7 + 0x1c) = iVar2;
        *(undefined4 *)(plVar7 + 4) = 0;
        plVar16 = plVar7;
        if (*plVar11 != 0) {
          *param_1 = *plVar11;
          plVar16 = (long *)*plVar12;
        }
        FUN_0043e144(param_1[1],plVar16);
                    /* try { // try from 008b00a4 to 009b00b3 has its CatchHandler @ 008b037c */
        param_1[2] = param_1[2] + 1;
        goto LAB_008b00a8;
      }
LAB_008b00ac:
                    /* try { // try from 008b00b4 to 009b012b has its CatchHandler @ 008aff18 */
      puVar10 = local_a0;
    }
    if (puVar10 != (undefined8 *)0x0) {
      local_98 = puVar10;
      _ZdlPv(puVar10);
    }
  }
  if (*(long *)(lVar4 + 0x28) == local_68) {
                    /* catch() { ... } // from try @ 008b0048 with catch @ 008b03b4 */
    return;
  }
LAB_008b0448:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008afecc"></a> `008afecc` | `ff 03 03 d1` | sub sp,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-008afed0"></a> `008afed0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008afed4"></a> `008afed4` | `fc 6f 07 a9` | stp x28,x27,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008afed8"></a> `008afed8` | `fa 67 08 a9` | stp x26,x25,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008afedc"></a> `008afedc` | `f8 5f 09 a9` | stp x24,x23,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-008afee0"></a> `008afee0` | `f6 57 0a a9` | stp x22,x21,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-008afee4"></a> `008afee4` | `f4 4f 0b a9` | stp x20,x19,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-008afee8"></a> `008afee8` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-008afeec"></a> `008afeec` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-008afef0"></a> `008afef0` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008afef4"></a> `008afef4` | `1c e0 00 91` | add x28,x0,#0x38 | `FALL_THROUGH`
<a id="insn-008afef8"></a> `008afef8` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008afefc"></a> `008afefc` | `e9 03 13 aa` | mov x9,x19 | `FALL_THROUGH`
<a id="insn-008aff00"></a> `008aff00` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008aff04"></a> `008aff04` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008aff08"></a> `008aff08` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-008aff0c"></a> `008aff0c` | `19 18 40 f9` | ldr x25,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-008aff10"></a> `008aff10` | `3f 8d 00 f8` | str xzr,[x9, #0x8]! | `FALL_THROUGH`
<a id="insn-008aff14"></a> `008aff14` | `69 02 00 f9` | str x9,[x19] | `FALL_THROUGH`
<a id="insn-008aff18"></a> `008aff18` | `3f 03 1c eb` | cmp x25,x28 | `FALL_THROUGH`
<a id="insn-008aff1c"></a> `008aff1c` | `1f 0d 02 f8` | str xzr,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-008aff20"></a> `008aff20` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-008aff24"></a> `008aff24` | `7f 22 01 a9` | stp xzr,x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008aff28"></a> `008aff28` | `e8 a7 00 a9` | stp x8,x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008aff2c"></a> `008aff2c` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008aff30"></a> `008aff30` | `ff 1b 00 f9` | str xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008aff34"></a> `008aff34` | `60 23 00 54` | b.eq 0x008b03a0 | `CONDITIONAL_JUMP`
<a id="insn-008aff38"></a> `008aff38` | `fa f3 01 b2` | orr x26,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-008aff3c"></a> `008aff3c` | `f8 f3 01 b2` | orr x24,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-008aff40"></a> `008aff40` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008aff44"></a> `008aff44` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-008aff48"></a> `008aff48` | `5a 55 e1 f2` | movk x26,#0xaaa, LSL #48 | `FALL_THROUGH`
<a id="insn-008aff4c"></a> `008aff4c` | `78 55 95 f2` | movk x24,#0xaaab | `FALL_THROUGH`
<a id="insn-008aff50"></a> `008aff50` | `04 00 00 14` | b 0x008aff60 | `UNCONDITIONAL_JUMP`
<a id="insn-008aff54"></a> `008aff54` | `1f 01 1c eb` | cmp x8,x28 | `FALL_THROUGH`
<a id="insn-008aff58"></a> `008aff58` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008aff5c"></a> `008aff5c` | `20 09 00 54` | b.eq 0x008b0080 | `CONDITIONAL_JUMP`
<a id="insn-008aff60"></a> `008aff60` | `21 1f 40 b9` | ldr w1,[x25, #0x1c] | `FALL_THROUGH`
<a id="insn-008aff64"></a> `008aff64` | `a8 93 00 d1` | sub x8,x29,#0x24 | `FALL_THROUGH`
<a id="insn-008aff68"></a> `008aff68` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-008aff6c"></a> `008aff6c` | `6f 01 00 94` | bl 0x008b0528 | `UNCONDITIONAL_CALL`
<a id="insn-008aff70"></a> `008aff70` | `a8 43 5f 38` | ldurb w8,[x29, #-0xc] | `FALL_THROUGH`
<a id="insn-008aff74"></a> `008aff74` | `e8 06 00 34` | cbz w8,0x008b0050 | `CONDITIONAL_JUMP`
<a id="insn-008aff78"></a> `008aff78` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008aff7c"></a> `008aff7c` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-008aff80"></a> `008aff80` | `c2 00 00 54` | b.cs 0x008aff98 | `CONDITIONAL_JUMP`
<a id="insn-008aff84"></a> `008aff84` | `a8 c3 5e f8` | ldur x8,[x29, #-0x14] | `FALL_THROUGH`
<a id="insn-008aff88"></a> `008aff88` | `a0 c3 dd 3c` | ldur q0,[x29, #-0x24] | `FALL_THROUGH`
<a id="insn-008aff8c"></a> `008aff8c` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-008aff90"></a> `008aff90` | `80 86 81 3c` | str q0,[x20], #0x18 | `FALL_THROUGH`
<a id="insn-008aff94"></a> `008aff94` | `2e 00 00 14` | b 0x008b004c | `UNCONDITIONAL_JUMP`
<a id="insn-008aff98"></a> `008aff98` | `f6 13 40 f9` | ldr x22,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008aff9c"></a> `008aff9c` | `97 02 16 cb` | sub x23,x20,x22 | `FALL_THROUGH`
<a id="insn-008affa0"></a> `008affa0` | `e9 fe 43 93` | asr x9,x23,#0x3 | `FALL_THROUGH`
<a id="insn-008affa4"></a> `008affa4` | `34 7d 18 9b` | mul x20,x9,x24 | `FALL_THROUGH`
<a id="insn-008affa8"></a> `008affa8` | `89 06 00 91` | add x9,x20,#0x1 | `FALL_THROUGH`
<a id="insn-008affac"></a> `008affac` | `3f 01 1a eb` | cmp x9,x26 | `FALL_THROUGH`
<a id="insn-008affb0"></a> `008affb0` | `28 21 00 54` | b.hi 0x008b03d4 | `CONDITIONAL_JUMP`
<a id="insn-008affb4"></a> `008affb4` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-008affb8"></a> `008affb8` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-008affbc"></a> `008affbc` | `08 7d 18 9b` | mul x8,x8,x24 | `FALL_THROUGH`
<a id="insn-008affc0"></a> `008affc0` | `0a f9 7f d3` | lsl x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008affc4"></a> `008affc4` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-008affc8"></a> `008affc8` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-008affcc"></a> `008affcc` | `ea f3 00 b2` | orr x10,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-008affd0"></a> `008affd0` | `aa aa e0 f2` | movk x10,#0x555, LSL #48 | `FALL_THROUGH`
<a id="insn-008affd4"></a> `008affd4` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-008affd8"></a> `008affd8` | `38 31 9a 9a` | csel x24,x9,x26,cc | `FALL_THROUGH`
<a id="insn-008affdc"></a> `008affdc` | `f8 00 00 b4` | cbz x24,0x008afff8 | `CONDITIONAL_JUMP`
<a id="insn-008affe0"></a> `008affe0` | `1f 03 1a eb` | cmp x24,x26 | `FALL_THROUGH`
<a id="insn-008affe4"></a> `008affe4` | `68 20 00 54` | b.hi 0x008b03f0 | `CONDITIONAL_JUMP`
<a id="insn-008affe8"></a> `008affe8` | `08 07 18 8b` | add x8,x24,x24, LSL #0x1 | `FALL_THROUGH`
<a id="insn-008affec"></a> `008affec` | `00 f1 7d d3` | lsl x0,x8,#0x3 | `FALL_THROUGH`
<a id="insn-008afff0"></a> `008afff0` | `bc b2 0e 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008afff4"></a> `008afff4` | `02 00 00 14` | b 0x008afffc | `UNCONDITIONAL_JUMP`
<a id="insn-008afff8"></a> `008afff8` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-008afffc"></a> `008afffc` | `09 03 80 52` | mov w9,#0x18 | `FALL_THROUGH`
<a id="insn-008b0000"></a> `008b0000` | `a0 c3 dd 3c` | ldur q0,[x29, #-0x24] | `FALL_THROUGH`
<a id="insn-008b0004"></a> `008b0004` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-008b0008"></a> `008b0008` | `88 02 09 9b` | madd x8,x20,x9,x0 | `FALL_THROUGH`
<a id="insn-008b000c"></a> `008b000c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-008b0010"></a> `008b0010` | `1b 03 09 9b` | madd x27,x24,x9,x0 | `FALL_THROUGH`
<a id="insn-008b0014"></a> `008b0014` | `a9 c3 5e f8` | ldur x9,[x29, #-0x14] | `FALL_THROUGH`
<a id="insn-008b0018"></a> `008b0018` | `18 01 17 cb` | sub x24,x8,x23 | `FALL_THROUGH`
<a id="insn-008b001c"></a> `008b001c` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-008b0020"></a> `008b0020` | `14 61 00 91` | add x20,x8,#0x18 | `FALL_THROUGH`
<a id="insn-008b0024"></a> `008b0024` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-008b0028"></a> `008b0028` | `09 09 00 f9` | str x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-008b002c"></a> `008b002c` | `09 b3 0e 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-008b0030"></a> `008b0030` | `f8 53 02 a9` | stp x24,x20,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008b0034"></a> `008b0034` | `fb 1b 00 f9` | str x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008b0038"></a> `008b0038` | `76 00 00 b4` | cbz x22,0x008b0044 | `CONDITIONAL_JUMP`
<a id="insn-008b003c"></a> `008b003c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008b0040"></a> `008b0040` | `b0 b2 0e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008b0044"></a> `008b0044` | `f8 f3 01 b2` | orr x24,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-008b0048"></a> `008b0048` | `78 55 95 f2` | movk x24,#0xaaab | `FALL_THROUGH`
<a id="insn-008b004c"></a> `008b004c` | `f4 17 00 f9` | str x20,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008b0050"></a> `008b0050` | `29 07 40 f9` | ldr x9,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-008b0054"></a> `008b0054` | `a9 00 00 b4` | cbz x9,0x008b0068 | `CONDITIONAL_JUMP`
<a id="insn-008b0058"></a> `008b0058` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-008b005c"></a> `008b005c` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-008b0060"></a> `008b0060` | `c9 ff ff b5` | cbnz x9,0x008b0058 | `CONDITIONAL_JUMP`
<a id="insn-008b0064"></a> `008b0064` | `bc ff ff 17` | b 0x008aff54 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0068"></a> `008b0068` | `28 0b 40 f9` | ldr x8,[x25, #0x10] | `FALL_THROUGH`
<a id="insn-008b006c"></a> `008b006c` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-008b0070"></a> `008b0070` | `3f 01 19 eb` | cmp x9,x25 | `FALL_THROUGH`
<a id="insn-008b0074"></a> `008b0074` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008b0078"></a> `008b0078` | `81 ff ff 54` | b.ne 0x008b0068 | `CONDITIONAL_JUMP`
<a id="insn-008b007c"></a> `008b007c` | `b6 ff ff 17` | b 0x008aff54 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0080"></a> `008b0080` | `f6 13 40 f9` | ldr x22,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008b0084"></a> `008b0084` | `df 02 14 eb` | cmp x22,x20 | `FALL_THROUGH`
<a id="insn-008b0088"></a> `008b0088` | `40 18 00 54` | b.eq 0x008b0390 | `CONDITIONAL_JUMP`
<a id="insn-008b008c"></a> `008b008c` | `fc ef 40 a9` | ldp x28,x27,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008b0090"></a> `008b0090` | `0a 00 00 14` | b 0x008b00b8 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0094"></a> `008b0094` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008b0098"></a> `008b0098` | `2b 38 ee 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-008b009c"></a> `008b009c` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008b00a0"></a> `008b00a0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008b00a4"></a> `008b00a4` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008b00a8"></a> `008b00a8` | `b7 22 00 b9` | str w23,[x21, #0x20] | `FALL_THROUGH`
<a id="insn-008b00ac"></a> `008b00ac` | `d6 62 00 91` | add x22,x22,#0x18 | `FALL_THROUGH`
<a id="insn-008b00b0"></a> `008b00b0` | `df 02 14 eb` | cmp x22,x20 | `FALL_THROUGH`
<a id="insn-008b00b4"></a> `008b00b4` | `c0 16 00 54` | b.eq 0x008b038c | `CONDITIONAL_JUMP`
<a id="insn-008b00b8"></a> `008b00b8` | `c8 e2 40 29` | ldp w8,w24,[x22, #0x4] | `FALL_THROUGH`
<a id="insn-008b00bc"></a> `008b00bc` | `d7 0e 40 b9` | ldr w23,[x22, #0xc] | `FALL_THROUGH`
<a id="insn-008b00c0"></a> `008b00c0` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-008b00c4"></a> `008b00c4` | `c0 02 00 54` | b.eq 0x008b011c | `CONDITIONAL_JUMP`
<a id="insn-008b00c8"></a> `008b00c8` | `28 ff ff 35` | cbnz w8,0x008b00ac | `CONDITIONAL_JUMP`
<a id="insn-008b00cc"></a> `008b00cc` | `68 03 40 f9` | ldr x8,[x27] | `FALL_THROUGH`
<a id="insn-008b00d0"></a> `008b00d0` | `fa 03 1b aa` | mov x26,x27 | `FALL_THROUGH`
<a id="insn-008b00d4"></a> `008b00d4` | `f9 03 1b aa` | mov x25,x27 | `FALL_THROUGH`
<a id="insn-008b00d8"></a> `008b00d8` | `28 08 00 b4` | cbz x8,0x008b01dc | `CONDITIONAL_JUMP`
<a id="insn-008b00dc"></a> `008b00dc` | `e9 03 1b aa` | mov x9,x27 | `FALL_THROUGH`
<a id="insn-008b00e0"></a> `008b00e0` | `ea 03 08 aa` | mov x10,x8 | `FALL_THROUGH`
<a id="insn-008b00e4"></a> `008b00e4` | `4b 1d 40 b9` | ldr w11,[x10, #0x1c] | `FALL_THROUGH`
<a id="insn-008b00e8"></a> `008b00e8` | `7f 01 18 6b` | cmp w11,w24 | `FALL_THROUGH`
<a id="insn-008b00ec"></a> `008b00ec` | `eb a7 9f 1a` | cset w11,lt | `FALL_THROUGH`
<a id="insn-008b00f0"></a> `008b00f0` | `29 b1 8a 9a` | csel x9,x9,x10,lt | `FALL_THROUGH`
<a id="insn-008b00f4"></a> `008b00f4` | `4a 59 6b f8` | ldr x10,[x10, w11, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-008b00f8"></a> `008b00f8` | `6a ff ff b5` | cbnz x10,0x008b00e4 | `CONDITIONAL_JUMP`
<a id="insn-008b00fc"></a> `008b00fc` | `3f 01 1b eb` | cmp x9,x27 | `FALL_THROUGH`
<a id="insn-008b0100"></a> `008b0100` | `60 03 00 54` | b.eq 0x008b016c | `CONDITIONAL_JUMP`
<a id="insn-008b0104"></a> `008b0104` | `2a 1d 40 b9` | ldr w10,[x9, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0108"></a> `008b0108` | `1f 03 0a 6b` | cmp w24,w10 | `FALL_THROUGH`
<a id="insn-008b010c"></a> `008b010c` | `69 b3 89 9a` | csel x9,x27,x9,lt | `FALL_THROUGH`
<a id="insn-008b0110"></a> `008b0110` | `7f 03 09 eb` | cmp x27,x9 | `FALL_THROUGH`
<a id="insn-008b0114"></a> `008b0114` | `81 03 00 54` | b.ne 0x008b0184 | `CONDITIONAL_JUMP`
<a id="insn-008b0118"></a> `008b0118` | `28 00 00 14` | b 0x008b01b8 | `UNCONDITIONAL_JUMP`
<a id="insn-008b011c"></a> `008b011c` | `88 03 40 f9` | ldr x8,[x28] | `FALL_THROUGH`
<a id="insn-008b0120"></a> `008b0120` | `fa 03 1c aa` | mov x26,x28 | `FALL_THROUGH`
<a id="insn-008b0124"></a> `008b0124` | `f9 03 1c aa` | mov x25,x28 | `FALL_THROUGH`
<a id="insn-008b0128"></a> `008b0128` | `e8 0a 00 b4` | cbz x8,0x008b0284 | `CONDITIONAL_JUMP`
<a id="insn-008b012c"></a> `008b012c` | `e9 03 1c aa` | mov x9,x28 | `FALL_THROUGH`
<a id="insn-008b0130"></a> `008b0130` | `ea 03 08 aa` | mov x10,x8 | `FALL_THROUGH`
<a id="insn-008b0134"></a> `008b0134` | `4b 1d 40 b9` | ldr w11,[x10, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0138"></a> `008b0138` | `7f 01 18 6b` | cmp w11,w24 | `FALL_THROUGH`
<a id="insn-008b013c"></a> `008b013c` | `eb a7 9f 1a` | cset w11,lt | `FALL_THROUGH`
<a id="insn-008b0140"></a> `008b0140` | `29 b1 8a 9a` | csel x9,x9,x10,lt | `FALL_THROUGH`
<a id="insn-008b0144"></a> `008b0144` | `4a 59 6b f8` | ldr x10,[x10, w11, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-008b0148"></a> `008b0148` | `6a ff ff b5` | cbnz x10,0x008b0134 | `CONDITIONAL_JUMP`
<a id="insn-008b014c"></a> `008b014c` | `3f 01 1c eb` | cmp x9,x28 | `FALL_THROUGH`
<a id="insn-008b0150"></a> `008b0150` | `20 06 00 54` | b.eq 0x008b0214 | `CONDITIONAL_JUMP`
<a id="insn-008b0154"></a> `008b0154` | `2a 1d 40 b9` | ldr w10,[x9, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0158"></a> `008b0158` | `1f 03 0a 6b` | cmp w24,w10 | `FALL_THROUGH`
<a id="insn-008b015c"></a> `008b015c` | `89 b3 89 9a` | csel x9,x28,x9,lt | `FALL_THROUGH`
<a id="insn-008b0160"></a> `008b0160` | `9f 03 09 eb` | cmp x28,x9 | `FALL_THROUGH`
<a id="insn-008b0164"></a> `008b0164` | `41 06 00 54` | b.ne 0x008b022c | `CONDITIONAL_JUMP`
<a id="insn-008b0168"></a> `008b0168` | `3e 00 00 14` | b 0x008b0260 | `UNCONDITIONAL_JUMP`
<a id="insn-008b016c"></a> `008b016c` | `e9 03 1b aa` | mov x9,x27 | `FALL_THROUGH`
<a id="insn-008b0170"></a> `008b0170` | `7f 03 09 eb` | cmp x27,x9 | `FALL_THROUGH`
<a id="insn-008b0174"></a> `008b0174` | `81 00 00 54` | b.ne 0x008b0184 | `CONDITIONAL_JUMP`
<a id="insn-008b0178"></a> `008b0178` | `10 00 00 14` | b 0x008b01b8 | `UNCONDITIONAL_JUMP`
<a id="insn-008b017c"></a> `008b017c` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-008b0180"></a> `008b0180` | `08 0b 00 b4` | cbz x8,0x008b02e0 | `CONDITIONAL_JUMP`
<a id="insn-008b0184"></a> `008b0184` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008b0188"></a> `008b0188` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-008b018c"></a> `008b018c` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-008b0190"></a> `008b0190` | `6b ff ff 54` | b.lt 0x008b017c | `CONDITIONAL_JUMP`
<a id="insn-008b0194"></a> `008b0194` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-008b0198"></a> `008b0198` | `ca 09 00 54` | b.ge 0x008b02d0 | `CONDITIONAL_JUMP`
<a id="insn-008b019c"></a> `008b019c` | `28 07 40 f9` | ldr x8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-008b01a0"></a> `008b01a0` | `28 ff ff b5` | cbnz x8,0x008b0184 | `CONDITIONAL_JUMP`
<a id="insn-008b01a4"></a> `008b01a4` | `3a 23 00 91` | add x26,x25,#0x8 | `FALL_THROUGH`
<a id="insn-008b01a8"></a> `008b01a8` | `4f 00 00 14` | b 0x008b02e4 | `UNCONDITIONAL_JUMP`
<a id="insn-008b01ac"></a> `008b01ac` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-008b01b0"></a> `008b01b0` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-008b01b4"></a> `008b01b4` | `48 01 00 b4` | cbz x8,0x008b01dc | `CONDITIONAL_JUMP`
<a id="insn-008b01b8"></a> `008b01b8` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008b01bc"></a> `008b01bc` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-008b01c0"></a> `008b01c0` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-008b01c4"></a> `008b01c4` | `4b ff ff 54` | b.lt 0x008b01ac | `CONDITIONAL_JUMP`
<a id="insn-008b01c8"></a> `008b01c8` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-008b01cc"></a> `008b01cc` | `6a 08 00 54` | b.ge 0x008b02d8 | `CONDITIONAL_JUMP`
<a id="insn-008b01d0"></a> `008b01d0` | `28 07 40 f9` | ldr x8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-008b01d4"></a> `008b01d4` | `28 ff ff b5` | cbnz x8,0x008b01b8 | `CONDITIONAL_JUMP`
<a id="insn-008b01d8"></a> `008b01d8` | `3a 23 00 91` | add x26,x25,#0x8 | `FALL_THROUGH`
<a id="insn-008b01dc"></a> `008b01dc` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-008b01e0"></a> `008b01e0` | `40 b2 0e 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008b01e4"></a> `008b01e4` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-008b01e8"></a> `008b01e8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008b01ec"></a> `008b01ec` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-008b01f0"></a> `008b01f0` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-008b01f4"></a> `008b01f4` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-008b01f8"></a> `008b01f8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-008b01fc"></a> `008b01fc` | `18 fc 03 29` | stp w24,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0200"></a> `008b0200` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-008b0204"></a> `008b0204` | `88 f4 ff b4` | cbz x8,0x008b0094 | `CONDITIONAL_JUMP`
<a id="insn-008b0208"></a> `008b0208` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-008b020c"></a> `008b020c` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-008b0210"></a> `008b0210` | `a1 ff ff 17` | b 0x008b0094 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0214"></a> `008b0214` | `e9 03 1c aa` | mov x9,x28 | `FALL_THROUGH`
<a id="insn-008b0218"></a> `008b0218` | `9f 03 09 eb` | cmp x28,x9 | `FALL_THROUGH`
<a id="insn-008b021c"></a> `008b021c` | `81 00 00 54` | b.ne 0x008b022c | `CONDITIONAL_JUMP`
<a id="insn-008b0220"></a> `008b0220` | `10 00 00 14` | b 0x008b0260 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0224"></a> `008b0224` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-008b0228"></a> `008b0228` | `48 08 00 b4` | cbz x8,0x008b0330 | `CONDITIONAL_JUMP`
<a id="insn-008b022c"></a> `008b022c` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008b0230"></a> `008b0230` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0234"></a> `008b0234` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-008b0238"></a> `008b0238` | `6b ff ff 54` | b.lt 0x008b0224 | `CONDITIONAL_JUMP`
<a id="insn-008b023c"></a> `008b023c` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-008b0240"></a> `008b0240` | `8a 04 00 54` | b.ge 0x008b02d0 | `CONDITIONAL_JUMP`
<a id="insn-008b0244"></a> `008b0244` | `28 07 40 f9` | ldr x8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-008b0248"></a> `008b0248` | `28 ff ff b5` | cbnz x8,0x008b022c | `CONDITIONAL_JUMP`
<a id="insn-008b024c"></a> `008b024c` | `3a 23 00 91` | add x26,x25,#0x8 | `FALL_THROUGH`
<a id="insn-008b0250"></a> `008b0250` | `39 00 00 14` | b 0x008b0334 | `UNCONDITIONAL_JUMP`
<a id="insn-008b0254"></a> `008b0254` | `28 03 40 f9` | ldr x8,[x25] | `FALL_THROUGH`
<a id="insn-008b0258"></a> `008b0258` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-008b025c"></a> `008b025c` | `48 01 00 b4` | cbz x8,0x008b0284 | `CONDITIONAL_JUMP`
<a id="insn-008b0260"></a> `008b0260` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008b0264"></a> `008b0264` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0268"></a> `008b0268` | `1f 03 08 6b` | cmp w24,w8 | `FALL_THROUGH`
<a id="insn-008b026c"></a> `008b026c` | `4b ff ff 54` | b.lt 0x008b0254 | `CONDITIONAL_JUMP`
<a id="insn-008b0270"></a> `008b0270` | `1f 01 18 6b` | cmp w8,w24 | `FALL_THROUGH`
<a id="insn-008b0274"></a> `008b0274` | `2a 03 00 54` | b.ge 0x008b02d8 | `CONDITIONAL_JUMP`
<a id="insn-008b0278"></a> `008b0278` | `28 07 40 f9` | ldr x8,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-008b027c"></a> `008b027c` | `28 ff ff b5` | cbnz x8,0x008b0260 | `CONDITIONAL_JUMP`
<a id="insn-008b0280"></a> `008b0280` | `3a 23 00 91` | add x26,x25,#0x8 | `FALL_THROUGH`
<a id="insn-008b0284"></a> `008b0284` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-008b0288"></a> `008b0288` | `16 b2 0e 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008b028c"></a> `008b028c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-008b0290"></a> `008b0290` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008b0294"></a> `008b0294` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-008b0298"></a> `008b0298` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-008b029c"></a> `008b029c` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-008b02a0"></a> `008b02a0` | `68 0e 40 f9` | ldr x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-008b02a4"></a> `008b02a4` | `18 fc 03 29` | stp w24,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-008b02a8"></a> `008b02a8` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-008b02ac"></a> `008b02ac` | `68 00 00 b4` | cbz x8,0x008b02b8 | `CONDITIONAL_JUMP`
<a id="insn-008b02b0"></a> `008b02b0` | `68 0e 00 f9` | str x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-008b02b4"></a> `008b02b4` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-008b02b8"></a> `008b02b8` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-008b02bc"></a> `008b02bc` | `a2 37 ee 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-008b02c0"></a> `008b02c0` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-008b02c4"></a> `008b02c4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008b02c8"></a> `008b02c8` | `68 16 00 f9` | str x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-008b02cc"></a> `008b02cc` | `77 ff ff 17` | b 0x008b00a8 | `UNCONDITIONAL_JUMP`
<a id="insn-008b02d0"></a> `008b02d0` | `f5 03 19 aa` | mov x21,x25 | `FALL_THROUGH`
<a id="insn-008b02d4"></a> `008b02d4` | `2a 00 00 14` | b 0x008b037c | `UNCONDITIONAL_JUMP`
<a id="insn-008b02d8"></a> `008b02d8` | `f5 03 19 aa` | mov x21,x25 | `FALL_THROUGH`
<a id="insn-008b02dc"></a> `008b02dc` | `73 ff ff 17` | b 0x008b00a8 | `UNCONDITIONAL_JUMP`
<a id="insn-008b02e0"></a> `008b02e0` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-008b02e4"></a> `008b02e4` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-008b02e8"></a> `008b02e8` | `fe b1 0e 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008b02ec"></a> `008b02ec` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-008b02f0"></a> `008b02f0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008b02f4"></a> `008b02f4` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-008b02f8"></a> `008b02f8` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-008b02fc"></a> `008b02fc` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-008b0300"></a> `008b0300` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-008b0304"></a> `008b0304` | `18 fc 03 29` | stp w24,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0308"></a> `008b0308` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-008b030c"></a> `008b030c` | `68 00 00 b4` | cbz x8,0x008b0318 | `CONDITIONAL_JUMP`
<a id="insn-008b0310"></a> `008b0310` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-008b0314"></a> `008b0314` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-008b0318"></a> `008b0318` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008b031c"></a> `008b031c` | `8a 37 ee 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-008b0320"></a> `008b0320` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008b0324"></a> `008b0324` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008b0328"></a> `008b0328` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008b032c"></a> `008b032c` | `14 00 00 14` | b 0x008b037c | `UNCONDITIONAL_JUMP`
<a id="insn-008b0330"></a> `008b0330` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-008b0334"></a> `008b0334` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-008b0338"></a> `008b0338` | `ea b1 0e 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-008b033c"></a> `008b033c` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-008b0340"></a> `008b0340` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008b0344"></a> `008b0344` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-008b0348"></a> `008b0348` | `19 08 00 f9` | str x25,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-008b034c"></a> `008b034c` | `40 03 00 f9` | str x0,[x26] | `FALL_THROUGH`
<a id="insn-008b0350"></a> `008b0350` | `68 0e 40 f9` | ldr x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-008b0354"></a> `008b0354` | `18 fc 03 29` | stp w24,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-008b0358"></a> `008b0358` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-008b035c"></a> `008b035c` | `68 00 00 b4` | cbz x8,0x008b0368 | `CONDITIONAL_JUMP`
<a id="insn-008b0360"></a> `008b0360` | `68 0e 00 f9` | str x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-008b0364"></a> `008b0364` | `41 03 40 f9` | ldr x1,[x26] | `FALL_THROUGH`
<a id="insn-008b0368"></a> `008b0368` | `60 12 40 f9` | ldr x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-008b036c"></a> `008b036c` | `76 37 ee 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-008b0370"></a> `008b0370` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-008b0374"></a> `008b0374` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008b0378"></a> `008b0378` | `68 16 00 f9` | str x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-008b037c"></a> `008b037c` | `a8 22 40 b9` | ldr w8,[x21, #0x20] | `FALL_THROUGH`
<a id="insn-008b0380"></a> `008b0380` | `08 01 17 0b` | add w8,w8,w23 | `FALL_THROUGH`
<a id="insn-008b0384"></a> `008b0384` | `a8 22 00 b9` | str w8,[x21, #0x20] | `FALL_THROUGH`
<a id="insn-008b0388"></a> `008b0388` | `49 ff ff 17` | b 0x008b00ac | `UNCONDITIONAL_JUMP`
<a id="insn-008b038c"></a> `008b038c` | `f4 13 40 f9` | ldr x20,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008b0390"></a> `008b0390` | `94 00 00 b4` | cbz x20,0x008b03a0 | `CONDITIONAL_JUMP`
<a id="insn-008b0394"></a> `008b0394` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008b0398"></a> `008b0398` | `f4 17 00 f9` | str x20,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008b039c"></a> `008b039c` | `d9 b1 0e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008b03a0"></a> `008b03a0` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008b03a4"></a> `008b03a4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008b03a8"></a> `008b03a8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008b03ac"></a> `008b03ac` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008b03b0"></a> `008b03b0` | `c1 04 00 54` | b.ne 0x008b0448 | `CONDITIONAL_JUMP`
<a id="insn-008b03b4"></a> `008b03b4` | `f4 4f 4b a9` | ldp x20,x19,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-008b03b8"></a> `008b03b8` | `f6 57 4a a9` | ldp x22,x21,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-008b03bc"></a> `008b03bc` | `f8 5f 49 a9` | ldp x24,x23,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-008b03c0"></a> `008b03c0` | `fa 67 48 a9` | ldp x26,x25,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008b03c4"></a> `008b03c4` | `fc 6f 47 a9` | ldp x28,x27,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008b03c8"></a> `008b03c8` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008b03cc"></a> `008b03cc` | `ff 03 03 91` | add sp,sp,#0xc0 | `FALL_THROUGH`
<a id="insn-008b03d0"></a> `008b03d0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008b03d4"></a> `008b03d4` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008b03d8"></a> `008b03d8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008b03dc"></a> `008b03dc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008b03e0"></a> `008b03e0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008b03e4"></a> `008b03e4` | `21 03 00 54` | b.ne 0x008b0448 | `CONDITIONAL_JUMP`
<a id="insn-008b03e8"></a> `008b03e8` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-008b03ec"></a> `008b03ec` | `d1 00 00 94` | bl 0x008b0730 | `UNCONDITIONAL_CALL`
<a id="insn-008b03f0"></a> `008b03f0` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-008b03f4"></a> `008b03f4` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-008b03f8"></a> `008b03f8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008b03fc"></a> `008b03fc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008b0400"></a> `008b0400` | `41 02 00 54` | b.ne 0x008b0448 | `CONDITIONAL_JUMP`
<a id="insn-008b0404"></a> `008b0404` | `17 4c ee 97` | bl 0x00443460 | `CALL_TERMINATOR`
<a id="insn-008b0448"></a> `008b0448` | `ba b1 0e 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008afecc`](#insn-008afecc) 範囲 `[['008afecc', '008afedb']]`
  - `FALL_THROUGH` [`008afed8`](#insn-008afed8) → [`008afedc`](#insn-008afedc)
- ブロック [`008afedc`](#insn-008afedc) 範囲 `[['008afedc', '008afeef']]`
  - `FALL_THROUGH` [`008afeec`](#insn-008afeec) → [`008afef0`](#insn-008afef0)
- ブロック [`008afef0`](#insn-008afef0) 範囲 `[['008afef0', '008aff17']]`
  - `FALL_THROUGH` [`008aff14`](#insn-008aff14) → [`008aff18`](#insn-008aff18)
- ブロック [`008aff18`](#insn-008aff18) 範囲 `[['008aff18', '008aff37']]`
  - `CONDITIONAL_JUMP` [`008aff34`](#insn-008aff34) → [`008b03a0`](#insn-008b03a0)
  - `FALL_THROUGH` [`008aff34`](#insn-008aff34) → [`008aff38`](#insn-008aff38)
- ブロック [`008aff38`](#insn-008aff38) 範囲 `[['008aff38', '008aff53']]`
  - `UNCONDITIONAL_JUMP` [`008aff50`](#insn-008aff50) → [`008aff60`](#insn-008aff60)
- ブロック [`008aff54`](#insn-008aff54) 範囲 `[['008aff54', '008aff5f']]`
  - `CONDITIONAL_JUMP` [`008aff5c`](#insn-008aff5c) → [`008b0080`](#insn-008b0080)
  - `FALL_THROUGH` [`008aff5c`](#insn-008aff5c) → [`008aff60`](#insn-008aff60)
- ブロック [`008aff60`](#insn-008aff60) 範囲 `[['008aff60', '008aff73']]`
  - `FALL_THROUGH` [`008aff70`](#insn-008aff70) → [`008aff74`](#insn-008aff74)
- ブロック [`008aff74`](#insn-008aff74) 範囲 `[['008aff74', '008aff77']]`
  - `CONDITIONAL_JUMP` [`008aff74`](#insn-008aff74) → [`008b0050`](#insn-008b0050)
  - `FALL_THROUGH` [`008aff74`](#insn-008aff74) → [`008aff78`](#insn-008aff78)
- ブロック [`008aff78`](#insn-008aff78) 範囲 `[['008aff78', '008aff7b']]`
  - `FALL_THROUGH` [`008aff78`](#insn-008aff78) → [`008aff7c`](#insn-008aff7c)
- ブロック [`008aff7c`](#insn-008aff7c) 範囲 `[['008aff7c', '008aff83']]`
  - `CONDITIONAL_JUMP` [`008aff80`](#insn-008aff80) → [`008aff98`](#insn-008aff98)
  - `FALL_THROUGH` [`008aff80`](#insn-008aff80) → [`008aff84`](#insn-008aff84)
- ブロック [`008aff84`](#insn-008aff84) 範囲 `[['008aff84', '008aff97']]`
  - `UNCONDITIONAL_JUMP` [`008aff94`](#insn-008aff94) → [`008b004c`](#insn-008b004c)
- ブロック [`008aff98`](#insn-008aff98) 範囲 `[['008aff98', '008aff9b']]`
  - `FALL_THROUGH` [`008aff98`](#insn-008aff98) → [`008aff9c`](#insn-008aff9c)
- ブロック [`008aff9c`](#insn-008aff9c) 範囲 `[['008aff9c', '008affb3']]`
  - `CONDITIONAL_JUMP` [`008affb0`](#insn-008affb0) → [`008b03d4`](#insn-008b03d4)
  - `FALL_THROUGH` [`008affb0`](#insn-008affb0) → [`008affb4`](#insn-008affb4)
- ブロック [`008affb4`](#insn-008affb4) 範囲 `[['008affb4', '008affdf']]`
  - `CONDITIONAL_JUMP` [`008affdc`](#insn-008affdc) → [`008afff8`](#insn-008afff8)
  - `FALL_THROUGH` [`008affdc`](#insn-008affdc) → [`008affe0`](#insn-008affe0)
- ブロック [`008affe0`](#insn-008affe0) 範囲 `[['008affe0', '008affe7']]`
  - `CONDITIONAL_JUMP` [`008affe4`](#insn-008affe4) → [`008b03f0`](#insn-008b03f0)
  - `FALL_THROUGH` [`008affe4`](#insn-008affe4) → [`008affe8`](#insn-008affe8)
- ブロック [`008affe8`](#insn-008affe8) 範囲 `[['008affe8', '008afff7']]`
  - `UNCONDITIONAL_JUMP` [`008afff4`](#insn-008afff4) → [`008afffc`](#insn-008afffc)
- ブロック [`008afff8`](#insn-008afff8) 範囲 `[['008afff8', '008afffb']]`
  - `FALL_THROUGH` [`008afff8`](#insn-008afff8) → [`008afffc`](#insn-008afffc)
- ブロック [`008afffc`](#insn-008afffc) 範囲 `[['008afffc', '008b001b']]`
  - `FALL_THROUGH` [`008b0018`](#insn-008b0018) → [`008b001c`](#insn-008b001c)
- ブロック [`008b001c`](#insn-008b001c) 範囲 `[['008b001c', '008b003b']]`
  - `CONDITIONAL_JUMP` [`008b0038`](#insn-008b0038) → [`008b0044`](#insn-008b0044)
  - `FALL_THROUGH` [`008b0038`](#insn-008b0038) → [`008b003c`](#insn-008b003c)
- ブロック [`008b003c`](#insn-008b003c) 範囲 `[['008b003c', '008b0043']]`
  - `FALL_THROUGH` [`008b0040`](#insn-008b0040) → [`008b0044`](#insn-008b0044)
- ブロック [`008b0044`](#insn-008b0044) 範囲 `[['008b0044', '008b0047']]`
  - `FALL_THROUGH` [`008b0044`](#insn-008b0044) → [`008b0048`](#insn-008b0048)
- ブロック [`008b0048`](#insn-008b0048) 範囲 `[['008b0048', '008b004b']]`
  - `FALL_THROUGH` [`008b0048`](#insn-008b0048) → [`008b004c`](#insn-008b004c)
- ブロック [`008b004c`](#insn-008b004c) 範囲 `[['008b004c', '008b004f']]`
  - `FALL_THROUGH` [`008b004c`](#insn-008b004c) → [`008b0050`](#insn-008b0050)
- ブロック [`008b0050`](#insn-008b0050) 範囲 `[['008b0050', '008b0057']]`
  - `CONDITIONAL_JUMP` [`008b0054`](#insn-008b0054) → [`008b0068`](#insn-008b0068)
  - `FALL_THROUGH` [`008b0054`](#insn-008b0054) → [`008b0058`](#insn-008b0058)
- ブロック [`008b0058`](#insn-008b0058) 範囲 `[['008b0058', '008b0063']]`
  - `CONDITIONAL_JUMP` [`008b0060`](#insn-008b0060) → [`008b0058`](#insn-008b0058)
  - `FALL_THROUGH` [`008b0060`](#insn-008b0060) → [`008b0064`](#insn-008b0064)
- ブロック [`008b0064`](#insn-008b0064) 範囲 `[['008b0064', '008b0067']]`
  - `UNCONDITIONAL_JUMP` [`008b0064`](#insn-008b0064) → [`008aff54`](#insn-008aff54)
- ブロック [`008b0068`](#insn-008b0068) 範囲 `[['008b0068', '008b007b']]`
  - `CONDITIONAL_JUMP` [`008b0078`](#insn-008b0078) → [`008b0068`](#insn-008b0068)
  - `FALL_THROUGH` [`008b0078`](#insn-008b0078) → [`008b007c`](#insn-008b007c)
- ブロック [`008b007c`](#insn-008b007c) 範囲 `[['008b007c', '008b007f']]`
  - `UNCONDITIONAL_JUMP` [`008b007c`](#insn-008b007c) → [`008aff54`](#insn-008aff54)
- ブロック [`008b0080`](#insn-008b0080) 範囲 `[['008b0080', '008b008b']]`
  - `CONDITIONAL_JUMP` [`008b0088`](#insn-008b0088) → [`008b0390`](#insn-008b0390)
  - `FALL_THROUGH` [`008b0088`](#insn-008b0088) → [`008b008c`](#insn-008b008c)
- ブロック [`008b008c`](#insn-008b008c) 範囲 `[['008b008c', '008b0093']]`
  - `UNCONDITIONAL_JUMP` [`008b0090`](#insn-008b0090) → [`008b00b8`](#insn-008b00b8)
- ブロック [`008b0094`](#insn-008b0094) 範囲 `[['008b0094', '008b00a3']]`
  - `FALL_THROUGH` [`008b00a0`](#insn-008b00a0) → [`008b00a4`](#insn-008b00a4)
- ブロック [`008b00a4`](#insn-008b00a4) 範囲 `[['008b00a4', '008b00a7']]`
  - `FALL_THROUGH` [`008b00a4`](#insn-008b00a4) → [`008b00a8`](#insn-008b00a8)
- ブロック [`008b00a8`](#insn-008b00a8) 範囲 `[['008b00a8', '008b00ab']]`
  - `FALL_THROUGH` [`008b00a8`](#insn-008b00a8) → [`008b00ac`](#insn-008b00ac)
- ブロック [`008b00ac`](#insn-008b00ac) 範囲 `[['008b00ac', '008b00b3']]`
  - `FALL_THROUGH` [`008b00b0`](#insn-008b00b0) → [`008b00b4`](#insn-008b00b4)
- ブロック [`008b00b4`](#insn-008b00b4) 範囲 `[['008b00b4', '008b00b7']]`
  - `CONDITIONAL_JUMP` [`008b00b4`](#insn-008b00b4) → [`008b038c`](#insn-008b038c)
  - `FALL_THROUGH` [`008b00b4`](#insn-008b00b4) → [`008b00b8`](#insn-008b00b8)
- ブロック [`008b00b8`](#insn-008b00b8) 範囲 `[['008b00b8', '008b00c7']]`
  - `CONDITIONAL_JUMP` [`008b00c4`](#insn-008b00c4) → [`008b011c`](#insn-008b011c)
  - `FALL_THROUGH` [`008b00c4`](#insn-008b00c4) → [`008b00c8`](#insn-008b00c8)
- ブロック [`008b00c8`](#insn-008b00c8) 範囲 `[['008b00c8', '008b00cb']]`
  - `CONDITIONAL_JUMP` [`008b00c8`](#insn-008b00c8) → [`008b00ac`](#insn-008b00ac)
  - `FALL_THROUGH` [`008b00c8`](#insn-008b00c8) → [`008b00cc`](#insn-008b00cc)
- ブロック [`008b00cc`](#insn-008b00cc) 範囲 `[['008b00cc', '008b00db']]`
  - `CONDITIONAL_JUMP` [`008b00d8`](#insn-008b00d8) → [`008b01dc`](#insn-008b01dc)
  - `FALL_THROUGH` [`008b00d8`](#insn-008b00d8) → [`008b00dc`](#insn-008b00dc)
- ブロック [`008b00dc`](#insn-008b00dc) 範囲 `[['008b00dc', '008b00e3']]`
  - `FALL_THROUGH` [`008b00e0`](#insn-008b00e0) → [`008b00e4`](#insn-008b00e4)
- ブロック [`008b00e4`](#insn-008b00e4) 範囲 `[['008b00e4', '008b00fb']]`
  - `CONDITIONAL_JUMP` [`008b00f8`](#insn-008b00f8) → [`008b00e4`](#insn-008b00e4)
  - `FALL_THROUGH` [`008b00f8`](#insn-008b00f8) → [`008b00fc`](#insn-008b00fc)
- ブロック [`008b00fc`](#insn-008b00fc) 範囲 `[['008b00fc', '008b0103']]`
  - `CONDITIONAL_JUMP` [`008b0100`](#insn-008b0100) → [`008b016c`](#insn-008b016c)
  - `FALL_THROUGH` [`008b0100`](#insn-008b0100) → [`008b0104`](#insn-008b0104)
- ブロック [`008b0104`](#insn-008b0104) 範囲 `[['008b0104', '008b0117']]`
  - `CONDITIONAL_JUMP` [`008b0114`](#insn-008b0114) → [`008b0184`](#insn-008b0184)
  - `FALL_THROUGH` [`008b0114`](#insn-008b0114) → [`008b0118`](#insn-008b0118)
- ブロック [`008b0118`](#insn-008b0118) 範囲 `[['008b0118', '008b011b']]`
  - `UNCONDITIONAL_JUMP` [`008b0118`](#insn-008b0118) → [`008b01b8`](#insn-008b01b8)
- ブロック [`008b011c`](#insn-008b011c) 範囲 `[['008b011c', '008b012b']]`
  - `CONDITIONAL_JUMP` [`008b0128`](#insn-008b0128) → [`008b0284`](#insn-008b0284)
  - `FALL_THROUGH` [`008b0128`](#insn-008b0128) → [`008b012c`](#insn-008b012c)
- ブロック [`008b012c`](#insn-008b012c) 範囲 `[['008b012c', '008b0133']]`
  - `FALL_THROUGH` [`008b0130`](#insn-008b0130) → [`008b0134`](#insn-008b0134)
- ブロック [`008b0134`](#insn-008b0134) 範囲 `[['008b0134', '008b014b']]`
  - `CONDITIONAL_JUMP` [`008b0148`](#insn-008b0148) → [`008b0134`](#insn-008b0134)
  - `FALL_THROUGH` [`008b0148`](#insn-008b0148) → [`008b014c`](#insn-008b014c)
- ブロック [`008b014c`](#insn-008b014c) 範囲 `[['008b014c', '008b0153']]`
  - `CONDITIONAL_JUMP` [`008b0150`](#insn-008b0150) → [`008b0214`](#insn-008b0214)
  - `FALL_THROUGH` [`008b0150`](#insn-008b0150) → [`008b0154`](#insn-008b0154)
- ブロック [`008b0154`](#insn-008b0154) 範囲 `[['008b0154', '008b0157']]`
  - `FALL_THROUGH` [`008b0154`](#insn-008b0154) → [`008b0158`](#insn-008b0158)
- ブロック [`008b0158`](#insn-008b0158) 範囲 `[['008b0158', '008b0167']]`
  - `CONDITIONAL_JUMP` [`008b0164`](#insn-008b0164) → [`008b022c`](#insn-008b022c)
  - `FALL_THROUGH` [`008b0164`](#insn-008b0164) → [`008b0168`](#insn-008b0168)
- ブロック [`008b0168`](#insn-008b0168) 範囲 `[['008b0168', '008b016b']]`
  - `UNCONDITIONAL_JUMP` [`008b0168`](#insn-008b0168) → [`008b0260`](#insn-008b0260)
- ブロック [`008b016c`](#insn-008b016c) 範囲 `[['008b016c', '008b0177']]`
  - `CONDITIONAL_JUMP` [`008b0174`](#insn-008b0174) → [`008b0184`](#insn-008b0184)
  - `FALL_THROUGH` [`008b0174`](#insn-008b0174) → [`008b0178`](#insn-008b0178)
- ブロック [`008b0178`](#insn-008b0178) 範囲 `[['008b0178', '008b017b']]`
  - `UNCONDITIONAL_JUMP` [`008b0178`](#insn-008b0178) → [`008b01b8`](#insn-008b01b8)
- ブロック [`008b017c`](#insn-008b017c) 範囲 `[['008b017c', '008b0183']]`
  - `CONDITIONAL_JUMP` [`008b0180`](#insn-008b0180) → [`008b02e0`](#insn-008b02e0)
  - `FALL_THROUGH` [`008b0180`](#insn-008b0180) → [`008b0184`](#insn-008b0184)
- ブロック [`008b0184`](#insn-008b0184) 範囲 `[['008b0184', '008b018f']]`
  - `FALL_THROUGH` [`008b018c`](#insn-008b018c) → [`008b0190`](#insn-008b0190)
- ブロック [`008b0190`](#insn-008b0190) 範囲 `[['008b0190', '008b0193']]`
  - `CONDITIONAL_JUMP` [`008b0190`](#insn-008b0190) → [`008b017c`](#insn-008b017c)
  - `FALL_THROUGH` [`008b0190`](#insn-008b0190) → [`008b0194`](#insn-008b0194)
- ブロック [`008b0194`](#insn-008b0194) 範囲 `[['008b0194', '008b019b']]`
  - `CONDITIONAL_JUMP` [`008b0198`](#insn-008b0198) → [`008b02d0`](#insn-008b02d0)
  - `FALL_THROUGH` [`008b0198`](#insn-008b0198) → [`008b019c`](#insn-008b019c)
- ブロック [`008b019c`](#insn-008b019c) 範囲 `[['008b019c', '008b01a3']]`
  - `CONDITIONAL_JUMP` [`008b01a0`](#insn-008b01a0) → [`008b0184`](#insn-008b0184)
  - `FALL_THROUGH` [`008b01a0`](#insn-008b01a0) → [`008b01a4`](#insn-008b01a4)
- ブロック [`008b01a4`](#insn-008b01a4) 範囲 `[['008b01a4', '008b01ab']]`
  - `UNCONDITIONAL_JUMP` [`008b01a8`](#insn-008b01a8) → [`008b02e4`](#insn-008b02e4)
- ブロック [`008b01ac`](#insn-008b01ac) 範囲 `[['008b01ac', '008b01b3']]`
  - `FALL_THROUGH` [`008b01b0`](#insn-008b01b0) → [`008b01b4`](#insn-008b01b4)
- ブロック [`008b01b4`](#insn-008b01b4) 範囲 `[['008b01b4', '008b01b7']]`
  - `CONDITIONAL_JUMP` [`008b01b4`](#insn-008b01b4) → [`008b01dc`](#insn-008b01dc)
  - `FALL_THROUGH` [`008b01b4`](#insn-008b01b4) → [`008b01b8`](#insn-008b01b8)
- ブロック [`008b01b8`](#insn-008b01b8) 範囲 `[['008b01b8', '008b01c3']]`
  - `FALL_THROUGH` [`008b01c0`](#insn-008b01c0) → [`008b01c4`](#insn-008b01c4)
- ブロック [`008b01c4`](#insn-008b01c4) 範囲 `[['008b01c4', '008b01c7']]`
  - `CONDITIONAL_JUMP` [`008b01c4`](#insn-008b01c4) → [`008b01ac`](#insn-008b01ac)
  - `FALL_THROUGH` [`008b01c4`](#insn-008b01c4) → [`008b01c8`](#insn-008b01c8)
- ブロック [`008b01c8`](#insn-008b01c8) 範囲 `[['008b01c8', '008b01cf']]`
  - `CONDITIONAL_JUMP` [`008b01cc`](#insn-008b01cc) → [`008b02d8`](#insn-008b02d8)
  - `FALL_THROUGH` [`008b01cc`](#insn-008b01cc) → [`008b01d0`](#insn-008b01d0)
- ブロック [`008b01d0`](#insn-008b01d0) 範囲 `[['008b01d0', '008b01d7']]`
  - `CONDITIONAL_JUMP` [`008b01d4`](#insn-008b01d4) → [`008b01b8`](#insn-008b01b8)
  - `FALL_THROUGH` [`008b01d4`](#insn-008b01d4) → [`008b01d8`](#insn-008b01d8)
- ブロック [`008b01d8`](#insn-008b01d8) 範囲 `[['008b01d8', '008b01db']]`
  - `FALL_THROUGH` [`008b01d8`](#insn-008b01d8) → [`008b01dc`](#insn-008b01dc)
- ブロック [`008b01dc`](#insn-008b01dc) 範囲 `[['008b01dc', '008b0207']]`
  - `CONDITIONAL_JUMP` [`008b0204`](#insn-008b0204) → [`008b0094`](#insn-008b0094)
  - `FALL_THROUGH` [`008b0204`](#insn-008b0204) → [`008b0208`](#insn-008b0208)
- ブロック [`008b0208`](#insn-008b0208) 範囲 `[['008b0208', '008b0213']]`
  - `UNCONDITIONAL_JUMP` [`008b0210`](#insn-008b0210) → [`008b0094`](#insn-008b0094)
- ブロック [`008b0214`](#insn-008b0214) 範囲 `[['008b0214', '008b021f']]`
  - `CONDITIONAL_JUMP` [`008b021c`](#insn-008b021c) → [`008b022c`](#insn-008b022c)
  - `FALL_THROUGH` [`008b021c`](#insn-008b021c) → [`008b0220`](#insn-008b0220)
- ブロック [`008b0220`](#insn-008b0220) 範囲 `[['008b0220', '008b0223']]`
  - `UNCONDITIONAL_JUMP` [`008b0220`](#insn-008b0220) → [`008b0260`](#insn-008b0260)
- ブロック [`008b0224`](#insn-008b0224) 範囲 `[['008b0224', '008b022b']]`
  - `CONDITIONAL_JUMP` [`008b0228`](#insn-008b0228) → [`008b0330`](#insn-008b0330)
  - `FALL_THROUGH` [`008b0228`](#insn-008b0228) → [`008b022c`](#insn-008b022c)
- ブロック [`008b022c`](#insn-008b022c) 範囲 `[['008b022c', '008b023b']]`
  - `CONDITIONAL_JUMP` [`008b0238`](#insn-008b0238) → [`008b0224`](#insn-008b0224)
  - `FALL_THROUGH` [`008b0238`](#insn-008b0238) → [`008b023c`](#insn-008b023c)
- ブロック [`008b023c`](#insn-008b023c) 範囲 `[['008b023c', '008b0243']]`
  - `CONDITIONAL_JUMP` [`008b0240`](#insn-008b0240) → [`008b02d0`](#insn-008b02d0)
  - `FALL_THROUGH` [`008b0240`](#insn-008b0240) → [`008b0244`](#insn-008b0244)
- ブロック [`008b0244`](#insn-008b0244) 範囲 `[['008b0244', '008b024b']]`
  - `CONDITIONAL_JUMP` [`008b0248`](#insn-008b0248) → [`008b022c`](#insn-008b022c)
  - `FALL_THROUGH` [`008b0248`](#insn-008b0248) → [`008b024c`](#insn-008b024c)
- ブロック [`008b024c`](#insn-008b024c) 範囲 `[['008b024c', '008b0253']]`
  - `UNCONDITIONAL_JUMP` [`008b0250`](#insn-008b0250) → [`008b0334`](#insn-008b0334)
- ブロック [`008b0254`](#insn-008b0254) 範囲 `[['008b0254', '008b025f']]`
  - `CONDITIONAL_JUMP` [`008b025c`](#insn-008b025c) → [`008b0284`](#insn-008b0284)
  - `FALL_THROUGH` [`008b025c`](#insn-008b025c) → [`008b0260`](#insn-008b0260)
- ブロック [`008b0260`](#insn-008b0260) 範囲 `[['008b0260', '008b026f']]`
  - `CONDITIONAL_JUMP` [`008b026c`](#insn-008b026c) → [`008b0254`](#insn-008b0254)
  - `FALL_THROUGH` [`008b026c`](#insn-008b026c) → [`008b0270`](#insn-008b0270)
- ブロック [`008b0270`](#insn-008b0270) 範囲 `[['008b0270', '008b0277']]`
  - `CONDITIONAL_JUMP` [`008b0274`](#insn-008b0274) → [`008b02d8`](#insn-008b02d8)
  - `FALL_THROUGH` [`008b0274`](#insn-008b0274) → [`008b0278`](#insn-008b0278)
- ブロック [`008b0278`](#insn-008b0278) 範囲 `[['008b0278', '008b027f']]`
  - `CONDITIONAL_JUMP` [`008b027c`](#insn-008b027c) → [`008b0260`](#insn-008b0260)
  - `FALL_THROUGH` [`008b027c`](#insn-008b027c) → [`008b0280`](#insn-008b0280)
- ブロック [`008b0280`](#insn-008b0280) 範囲 `[['008b0280', '008b0283']]`
  - `FALL_THROUGH` [`008b0280`](#insn-008b0280) → [`008b0284`](#insn-008b0284)
- ブロック [`008b0284`](#insn-008b0284) 範囲 `[['008b0284', '008b02af']]`
  - `CONDITIONAL_JUMP` [`008b02ac`](#insn-008b02ac) → [`008b02b8`](#insn-008b02b8)
  - `FALL_THROUGH` [`008b02ac`](#insn-008b02ac) → [`008b02b0`](#insn-008b02b0)
- ブロック [`008b02b0`](#insn-008b02b0) 範囲 `[['008b02b0', '008b02b7']]`
  - `FALL_THROUGH` [`008b02b4`](#insn-008b02b4) → [`008b02b8`](#insn-008b02b8)
- ブロック [`008b02b8`](#insn-008b02b8) 範囲 `[['008b02b8', '008b02cf']]`
  - `UNCONDITIONAL_JUMP` [`008b02cc`](#insn-008b02cc) → [`008b00a8`](#insn-008b00a8)
- ブロック [`008b02d0`](#insn-008b02d0) 範囲 `[['008b02d0', '008b02d3']]`
  - `FALL_THROUGH` [`008b02d0`](#insn-008b02d0) → [`008b02d4`](#insn-008b02d4)
- ブロック [`008b02d4`](#insn-008b02d4) 範囲 `[['008b02d4', '008b02d7']]`
  - `UNCONDITIONAL_JUMP` [`008b02d4`](#insn-008b02d4) → [`008b037c`](#insn-008b037c)
- ブロック [`008b02d8`](#insn-008b02d8) 範囲 `[['008b02d8', '008b02db']]`
  - `FALL_THROUGH` [`008b02d8`](#insn-008b02d8) → [`008b02dc`](#insn-008b02dc)
- ブロック [`008b02dc`](#insn-008b02dc) 範囲 `[['008b02dc', '008b02df']]`
  - `UNCONDITIONAL_JUMP` [`008b02dc`](#insn-008b02dc) → [`008b00a8`](#insn-008b00a8)
- ブロック [`008b02e0`](#insn-008b02e0) 範囲 `[['008b02e0', '008b02e3']]`
  - `FALL_THROUGH` [`008b02e0`](#insn-008b02e0) → [`008b02e4`](#insn-008b02e4)
- ブロック [`008b02e4`](#insn-008b02e4) 範囲 `[['008b02e4', '008b02eb']]`
  - `FALL_THROUGH` [`008b02e8`](#insn-008b02e8) → [`008b02ec`](#insn-008b02ec)
- ブロック [`008b02ec`](#insn-008b02ec) 範囲 `[['008b02ec', '008b02f3']]`
  - `FALL_THROUGH` [`008b02f0`](#insn-008b02f0) → [`008b02f4`](#insn-008b02f4)
- ブロック [`008b02f4`](#insn-008b02f4) 範囲 `[['008b02f4', '008b0303']]`
  - `FALL_THROUGH` [`008b0300`](#insn-008b0300) → [`008b0304`](#insn-008b0304)
- ブロック [`008b0304`](#insn-008b0304) 範囲 `[['008b0304', '008b030b']]`
  - `FALL_THROUGH` [`008b0308`](#insn-008b0308) → [`008b030c`](#insn-008b030c)
- ブロック [`008b030c`](#insn-008b030c) 範囲 `[['008b030c', '008b030f']]`
  - `CONDITIONAL_JUMP` [`008b030c`](#insn-008b030c) → [`008b0318`](#insn-008b0318)
  - `FALL_THROUGH` [`008b030c`](#insn-008b030c) → [`008b0310`](#insn-008b0310)
- ブロック [`008b0310`](#insn-008b0310) 範囲 `[['008b0310', '008b0317']]`
  - `FALL_THROUGH` [`008b0314`](#insn-008b0314) → [`008b0318`](#insn-008b0318)
- ブロック [`008b0318`](#insn-008b0318) 範囲 `[['008b0318', '008b031b']]`
  - `FALL_THROUGH` [`008b0318`](#insn-008b0318) → [`008b031c`](#insn-008b031c)
- ブロック [`008b031c`](#insn-008b031c) 範囲 `[['008b031c', '008b0323']]`
  - `FALL_THROUGH` [`008b0320`](#insn-008b0320) → [`008b0324`](#insn-008b0324)
- ブロック [`008b0324`](#insn-008b0324) 範囲 `[['008b0324', '008b032f']]`
  - `UNCONDITIONAL_JUMP` [`008b032c`](#insn-008b032c) → [`008b037c`](#insn-008b037c)
- ブロック [`008b0330`](#insn-008b0330) 範囲 `[['008b0330', '008b0333']]`
  - `FALL_THROUGH` [`008b0330`](#insn-008b0330) → [`008b0334`](#insn-008b0334)
- ブロック [`008b0334`](#insn-008b0334) 範囲 `[['008b0334', '008b035b']]`
  - `FALL_THROUGH` [`008b0358`](#insn-008b0358) → [`008b035c`](#insn-008b035c)
- ブロック [`008b035c`](#insn-008b035c) 範囲 `[['008b035c', '008b035f']]`
  - `CONDITIONAL_JUMP` [`008b035c`](#insn-008b035c) → [`008b0368`](#insn-008b0368)
  - `FALL_THROUGH` [`008b035c`](#insn-008b035c) → [`008b0360`](#insn-008b0360)
- ブロック [`008b0360`](#insn-008b0360) 範囲 `[['008b0360', '008b0367']]`
  - `FALL_THROUGH` [`008b0364`](#insn-008b0364) → [`008b0368`](#insn-008b0368)
- ブロック [`008b0368`](#insn-008b0368) 範囲 `[['008b0368', '008b037b']]`
  - `FALL_THROUGH` [`008b0378`](#insn-008b0378) → [`008b037c`](#insn-008b037c)
- ブロック [`008b037c`](#insn-008b037c) 範囲 `[['008b037c', '008b038b']]`
  - `UNCONDITIONAL_JUMP` [`008b0388`](#insn-008b0388) → [`008b00ac`](#insn-008b00ac)
- ブロック [`008b038c`](#insn-008b038c) 範囲 `[['008b038c', '008b038f']]`
  - `FALL_THROUGH` [`008b038c`](#insn-008b038c) → [`008b0390`](#insn-008b0390)
- ブロック [`008b0390`](#insn-008b0390) 範囲 `[['008b0390', '008b0393']]`
  - `CONDITIONAL_JUMP` [`008b0390`](#insn-008b0390) → [`008b03a0`](#insn-008b03a0)
  - `FALL_THROUGH` [`008b0390`](#insn-008b0390) → [`008b0394`](#insn-008b0394)
- ブロック [`008b0394`](#insn-008b0394) 範囲 `[['008b0394', '008b039f']]`
  - `FALL_THROUGH` [`008b039c`](#insn-008b039c) → [`008b03a0`](#insn-008b03a0)
- ブロック [`008b03a0`](#insn-008b03a0) 範囲 `[['008b03a0', '008b03b3']]`
  - `CONDITIONAL_JUMP` [`008b03b0`](#insn-008b03b0) → [`008b0448`](#insn-008b0448)
  - `FALL_THROUGH` [`008b03b0`](#insn-008b03b0) → [`008b03b4`](#insn-008b03b4)
- ブロック [`008b03b4`](#insn-008b03b4) 範囲 `[['008b03b4', '008b03d3']]`
- ブロック [`008b03d4`](#insn-008b03d4) 範囲 `[['008b03d4', '008b03e7']]`
  - `CONDITIONAL_JUMP` [`008b03e4`](#insn-008b03e4) → [`008b0448`](#insn-008b0448)
  - `FALL_THROUGH` [`008b03e4`](#insn-008b03e4) → [`008b03e8`](#insn-008b03e8)
- ブロック [`008b03e8`](#insn-008b03e8) 範囲 `[['008b03e8', '008b03ef']]`
  - `FALL_THROUGH` [`008b03ec`](#insn-008b03ec) → [`008b03f0`](#insn-008b03f0)
- ブロック [`008b03f0`](#insn-008b03f0) 範囲 `[['008b03f0', '008b0403']]`
  - `CONDITIONAL_JUMP` [`008b0400`](#insn-008b0400) → [`008b0448`](#insn-008b0448)
  - `FALL_THROUGH` [`008b0400`](#insn-008b0400) → [`008b0404`](#insn-008b0404)
- ブロック [`008b0404`](#insn-008b0404) 範囲 `[['008b0404', '008b0407']]`
- ブロック [`008b0448`](#insn-008b0448) 範囲 `[['008b0448', '008b044b']]`

## 命令位置別の参照

- [`008afed0`](#insn-008afed0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afed4`](#insn-008afed4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afed8`](#insn-008afed8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afedc`](#insn-008afedc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afee0`](#insn-008afee0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afee4`](#insn-008afee4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afef8`](#insn-008afef8) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff04`](#insn-008aff04) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff28`](#insn-008aff28) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff2c`](#insn-008aff2c) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff30`](#insn-008aff30) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff34`](#insn-008aff34) → [`008b03a0`](#insn-008b03a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff50`](#insn-008aff50) → [`008aff60`](#insn-008aff60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff5c`](#insn-008aff5c) → [`008b0080`](#insn-008b0080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff6c`](#insn-008aff6c) → [`008b0528`](../008b0/008b0528.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b0528` · 推定シンボル `None` · 推定型 `None`
- [`008aff70`](#insn-008aff70) → `Stack[-0x6c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff74`](#insn-008aff74) → [`008b0050`](#insn-008b0050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff78`](#insn-008aff78) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff80`](#insn-008aff80) → [`008aff98`](#insn-008aff98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff84`](#insn-008aff84) → `Stack[-0x74]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff88`](#insn-008aff88) → `Stack[-0x84]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff94`](#insn-008aff94) → [`008b004c`](#insn-008b004c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008aff98`](#insn-008aff98) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008affb0`](#insn-008affb0) → [`008b03d4`](#insn-008b03d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008affdc`](#insn-008affdc) → [`008afff8`](#insn-008afff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008affe4`](#insn-008affe4) → [`008b03f0`](#insn-008b03f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008afff0`](#insn-008afff0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008afff4`](#insn-008afff4) → [`008afffc`](#insn-008afffc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0000`](#insn-008b0000) → `Stack[-0x84]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0014`](#insn-008b0014) → `Stack[-0x74]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b002c`](#insn-008b002c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`008b0030`](#insn-008b0030) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0034`](#insn-008b0034) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0038`](#insn-008b0038) → [`008b0044`](#insn-008b0044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0040`](#insn-008b0040) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008b004c`](#insn-008b004c) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0054`](#insn-008b0054) → [`008b0068`](#insn-008b0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0060`](#insn-008b0060) → [`008b0058`](#insn-008b0058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0064`](#insn-008b0064) → [`008aff54`](#insn-008aff54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0078`](#insn-008b0078) → [`008b0068`](#insn-008b0068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b007c`](#insn-008b007c) → [`008aff54`](#insn-008aff54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0080`](#insn-008b0080) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0088`](#insn-008b0088) → [`008b0390`](#insn-008b0390) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b008c`](#insn-008b008c) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0090`](#insn-008b0090) → [`008b00b8`](#insn-008b00b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0098`](#insn-008b0098) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`008b00b4`](#insn-008b00b4) → [`008b038c`](#insn-008b038c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b00c4`](#insn-008b00c4) → [`008b011c`](#insn-008b011c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b00c8`](#insn-008b00c8) → [`008b00ac`](#insn-008b00ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b00d8`](#insn-008b00d8) → [`008b01dc`](#insn-008b01dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b00f8`](#insn-008b00f8) → [`008b00e4`](#insn-008b00e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0100`](#insn-008b0100) → [`008b016c`](#insn-008b016c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0114`](#insn-008b0114) → [`008b0184`](#insn-008b0184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0118`](#insn-008b0118) → [`008b01b8`](#insn-008b01b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0128`](#insn-008b0128) → [`008b0284`](#insn-008b0284) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0148`](#insn-008b0148) → [`008b0134`](#insn-008b0134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0150`](#insn-008b0150) → [`008b0214`](#insn-008b0214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0164`](#insn-008b0164) → [`008b022c`](#insn-008b022c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0168`](#insn-008b0168) → [`008b0260`](#insn-008b0260) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0174`](#insn-008b0174) → [`008b0184`](#insn-008b0184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0178`](#insn-008b0178) → [`008b01b8`](#insn-008b01b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0180`](#insn-008b0180) → [`008b02e0`](#insn-008b02e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0190`](#insn-008b0190) → [`008b017c`](#insn-008b017c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0198`](#insn-008b0198) → [`008b02d0`](#insn-008b02d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01a0`](#insn-008b01a0) → [`008b0184`](#insn-008b0184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01a8`](#insn-008b01a8) → [`008b02e4`](#insn-008b02e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01b4`](#insn-008b01b4) → [`008b01dc`](#insn-008b01dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01c4`](#insn-008b01c4) → [`008b01ac`](#insn-008b01ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01cc`](#insn-008b01cc) → [`008b02d8`](#insn-008b02d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01d4`](#insn-008b01d4) → [`008b01b8`](#insn-008b01b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b01e0`](#insn-008b01e0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008b0204`](#insn-008b0204) → [`008b0094`](#insn-008b0094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0210`](#insn-008b0210) → [`008b0094`](#insn-008b0094) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b021c`](#insn-008b021c) → [`008b022c`](#insn-008b022c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0220`](#insn-008b0220) → [`008b0260`](#insn-008b0260) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0228`](#insn-008b0228) → [`008b0330`](#insn-008b0330) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0238`](#insn-008b0238) → [`008b0224`](#insn-008b0224) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0240`](#insn-008b0240) → [`008b02d0`](#insn-008b02d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0248`](#insn-008b0248) → [`008b022c`](#insn-008b022c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0250`](#insn-008b0250) → [`008b0334`](#insn-008b0334) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b025c`](#insn-008b025c) → [`008b0284`](#insn-008b0284) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b026c`](#insn-008b026c) → [`008b0254`](#insn-008b0254) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0274`](#insn-008b0274) → [`008b02d8`](#insn-008b02d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b027c`](#insn-008b027c) → [`008b0260`](#insn-008b0260) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0288`](#insn-008b0288) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008b02ac`](#insn-008b02ac) → [`008b02b8`](#insn-008b02b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b02bc`](#insn-008b02bc) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`008b02cc`](#insn-008b02cc) → [`008b00a8`](#insn-008b00a8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b02d4`](#insn-008b02d4) → [`008b037c`](#insn-008b037c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b02dc`](#insn-008b02dc) → [`008b00a8`](#insn-008b00a8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b02e8`](#insn-008b02e8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008b030c`](#insn-008b030c) → [`008b0318`](#insn-008b0318) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b031c`](#insn-008b031c) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`008b032c`](#insn-008b032c) → [`008b037c`](#insn-008b037c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0338`](#insn-008b0338) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`008b035c`](#insn-008b035c) → [`008b0368`](#insn-008b0368) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b036c`](#insn-008b036c) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`008b0388`](#insn-008b0388) → [`008b00ac`](#insn-008b00ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b038c`](#insn-008b038c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0390`](#insn-008b0390) → [`008b03a0`](#insn-008b03a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0398`](#insn-008b0398) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b039c`](#insn-008b039c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008b03a0`](#insn-008b03a0) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03a8`](#insn-008b03a8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03b0`](#insn-008b03b0) → [`008b0448`](#insn-008b0448) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03b4`](#insn-008b03b4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03b8`](#insn-008b03b8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03bc`](#insn-008b03bc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03c0`](#insn-008b03c0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03c4`](#insn-008b03c4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03c8`](#insn-008b03c8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03d4`](#insn-008b03d4) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03dc`](#insn-008b03dc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03e4`](#insn-008b03e4) → [`008b0448`](#insn-008b0448) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03ec`](#insn-008b03ec) → [`008b0730`](../008b0/008b0730.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008b0730` · 推定シンボル `None` · 推定型 `None`
- [`008b03f0`](#insn-008b03f0) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b03f8`](#insn-008b03f8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0400`](#insn-008b0400) → [`008b0448`](#insn-008b0448) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008b0404`](#insn-008b0404) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`
- [`008b0448`](#insn-008b0448) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008afed0`](#insn-008afed0)

~~~json
{
  "source": "008afed0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afed4`](#insn-008afed4)

~~~json
{
  "source": "008afed4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afed8`](#insn-008afed8)

~~~json
{
  "source": "008afed8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afedc`](#insn-008afedc)

~~~json
{
  "source": "008afedc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afee0`](#insn-008afee0)

~~~json
{
  "source": "008afee0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afee4`](#insn-008afee4)

~~~json
{
  "source": "008afee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afef8`](#insn-008afef8)

~~~json
{
  "source": "008afef8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff04`](#insn-008aff04)

~~~json
{
  "source": "008aff04",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff28`](#insn-008aff28)

~~~json
{
  "source": "008aff28",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff2c`](#insn-008aff2c)

~~~json
{
  "source": "008aff2c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff30`](#insn-008aff30)

~~~json
{
  "source": "008aff30",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff34`](#insn-008aff34)

~~~json
{
  "source": "008aff34",
  "target": "008b03a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff50`](#insn-008aff50)

~~~json
{
  "source": "008aff50",
  "target": "008aff60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff5c`](#insn-008aff5c)

~~~json
{
  "source": "008aff5c",
  "target": "008b0080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff6c`](#insn-008aff6c)

~~~json
{
  "source": "008aff6c",
  "target": "008b0528",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008aff70`](#insn-008aff70)

~~~json
{
  "source": "008aff70",
  "target": "Stack[-0x6c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff74`](#insn-008aff74)

~~~json
{
  "source": "008aff74",
  "target": "008b0050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff78`](#insn-008aff78)

~~~json
{
  "source": "008aff78",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff80`](#insn-008aff80)

~~~json
{
  "source": "008aff80",
  "target": "008aff98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff84`](#insn-008aff84)

~~~json
{
  "source": "008aff84",
  "target": "Stack[-0x74]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff88`](#insn-008aff88)

~~~json
{
  "source": "008aff88",
  "target": "Stack[-0x84]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff94`](#insn-008aff94)

~~~json
{
  "source": "008aff94",
  "target": "008b004c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008aff98`](#insn-008aff98)

~~~json
{
  "source": "008aff98",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008affb0`](#insn-008affb0)

~~~json
{
  "source": "008affb0",
  "target": "008b03d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008affdc`](#insn-008affdc)

~~~json
{
  "source": "008affdc",
  "target": "008afff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008affe4`](#insn-008affe4)

~~~json
{
  "source": "008affe4",
  "target": "008b03f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008afff0`](#insn-008afff0)

~~~json
{
  "source": "008afff0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008afff4`](#insn-008afff4)

~~~json
{
  "source": "008afff4",
  "target": "008afffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0000`](#insn-008b0000)

~~~json
{
  "source": "008b0000",
  "target": "Stack[-0x84]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0014`](#insn-008b0014)

~~~json
{
  "source": "008b0014",
  "target": "Stack[-0x74]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b002c`](#insn-008b002c)

~~~json
{
  "source": "008b002c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b0030`](#insn-008b0030)

~~~json
{
  "source": "008b0030",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0034`](#insn-008b0034)

~~~json
{
  "source": "008b0034",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0038`](#insn-008b0038)

~~~json
{
  "source": "008b0038",
  "target": "008b0044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0040`](#insn-008b0040)

~~~json
{
  "source": "008b0040",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b004c`](#insn-008b004c)

~~~json
{
  "source": "008b004c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0054`](#insn-008b0054)

~~~json
{
  "source": "008b0054",
  "target": "008b0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0060`](#insn-008b0060)

~~~json
{
  "source": "008b0060",
  "target": "008b0058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0064`](#insn-008b0064)

~~~json
{
  "source": "008b0064",
  "target": "008aff54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0078`](#insn-008b0078)

~~~json
{
  "source": "008b0078",
  "target": "008b0068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b007c`](#insn-008b007c)

~~~json
{
  "source": "008b007c",
  "target": "008aff54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0080`](#insn-008b0080)

~~~json
{
  "source": "008b0080",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0088`](#insn-008b0088)

~~~json
{
  "source": "008b0088",
  "target": "008b0390",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b008c`](#insn-008b008c)

~~~json
{
  "source": "008b008c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0090`](#insn-008b0090)

~~~json
{
  "source": "008b0090",
  "target": "008b00b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0098`](#insn-008b0098)

~~~json
{
  "source": "008b0098",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b00b4`](#insn-008b00b4)

~~~json
{
  "source": "008b00b4",
  "target": "008b038c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b00c4`](#insn-008b00c4)

~~~json
{
  "source": "008b00c4",
  "target": "008b011c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b00c8`](#insn-008b00c8)

~~~json
{
  "source": "008b00c8",
  "target": "008b00ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b00d8`](#insn-008b00d8)

~~~json
{
  "source": "008b00d8",
  "target": "008b01dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b00f8`](#insn-008b00f8)

~~~json
{
  "source": "008b00f8",
  "target": "008b00e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0100`](#insn-008b0100)

~~~json
{
  "source": "008b0100",
  "target": "008b016c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0114`](#insn-008b0114)

~~~json
{
  "source": "008b0114",
  "target": "008b0184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0118`](#insn-008b0118)

~~~json
{
  "source": "008b0118",
  "target": "008b01b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0128`](#insn-008b0128)

~~~json
{
  "source": "008b0128",
  "target": "008b0284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0148`](#insn-008b0148)

~~~json
{
  "source": "008b0148",
  "target": "008b0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0150`](#insn-008b0150)

~~~json
{
  "source": "008b0150",
  "target": "008b0214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0164`](#insn-008b0164)

~~~json
{
  "source": "008b0164",
  "target": "008b022c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0168`](#insn-008b0168)

~~~json
{
  "source": "008b0168",
  "target": "008b0260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0174`](#insn-008b0174)

~~~json
{
  "source": "008b0174",
  "target": "008b0184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0178`](#insn-008b0178)

~~~json
{
  "source": "008b0178",
  "target": "008b01b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0180`](#insn-008b0180)

~~~json
{
  "source": "008b0180",
  "target": "008b02e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0190`](#insn-008b0190)

~~~json
{
  "source": "008b0190",
  "target": "008b017c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0198`](#insn-008b0198)

~~~json
{
  "source": "008b0198",
  "target": "008b02d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01a0`](#insn-008b01a0)

~~~json
{
  "source": "008b01a0",
  "target": "008b0184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01a8`](#insn-008b01a8)

~~~json
{
  "source": "008b01a8",
  "target": "008b02e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01b4`](#insn-008b01b4)

~~~json
{
  "source": "008b01b4",
  "target": "008b01dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01c4`](#insn-008b01c4)

~~~json
{
  "source": "008b01c4",
  "target": "008b01ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01cc`](#insn-008b01cc)

~~~json
{
  "source": "008b01cc",
  "target": "008b02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01d4`](#insn-008b01d4)

~~~json
{
  "source": "008b01d4",
  "target": "008b01b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b01e0`](#insn-008b01e0)

~~~json
{
  "source": "008b01e0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b0204`](#insn-008b0204)

~~~json
{
  "source": "008b0204",
  "target": "008b0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0210`](#insn-008b0210)

~~~json
{
  "source": "008b0210",
  "target": "008b0094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b021c`](#insn-008b021c)

~~~json
{
  "source": "008b021c",
  "target": "008b022c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0220`](#insn-008b0220)

~~~json
{
  "source": "008b0220",
  "target": "008b0260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0228`](#insn-008b0228)

~~~json
{
  "source": "008b0228",
  "target": "008b0330",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0238`](#insn-008b0238)

~~~json
{
  "source": "008b0238",
  "target": "008b0224",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0240`](#insn-008b0240)

~~~json
{
  "source": "008b0240",
  "target": "008b02d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0248`](#insn-008b0248)

~~~json
{
  "source": "008b0248",
  "target": "008b022c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0250`](#insn-008b0250)

~~~json
{
  "source": "008b0250",
  "target": "008b0334",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b025c`](#insn-008b025c)

~~~json
{
  "source": "008b025c",
  "target": "008b0284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b026c`](#insn-008b026c)

~~~json
{
  "source": "008b026c",
  "target": "008b0254",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0274`](#insn-008b0274)

~~~json
{
  "source": "008b0274",
  "target": "008b02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b027c`](#insn-008b027c)

~~~json
{
  "source": "008b027c",
  "target": "008b0260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0288`](#insn-008b0288)

~~~json
{
  "source": "008b0288",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b02ac`](#insn-008b02ac)

~~~json
{
  "source": "008b02ac",
  "target": "008b02b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b02bc`](#insn-008b02bc)

~~~json
{
  "source": "008b02bc",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b02cc`](#insn-008b02cc)

~~~json
{
  "source": "008b02cc",
  "target": "008b00a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b02d4`](#insn-008b02d4)

~~~json
{
  "source": "008b02d4",
  "target": "008b037c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b02dc`](#insn-008b02dc)

~~~json
{
  "source": "008b02dc",
  "target": "008b00a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b02e8`](#insn-008b02e8)

~~~json
{
  "source": "008b02e8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b030c`](#insn-008b030c)

~~~json
{
  "source": "008b030c",
  "target": "008b0318",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b031c`](#insn-008b031c)

~~~json
{
  "source": "008b031c",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b032c`](#insn-008b032c)

~~~json
{
  "source": "008b032c",
  "target": "008b037c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0338`](#insn-008b0338)

~~~json
{
  "source": "008b0338",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b035c`](#insn-008b035c)

~~~json
{
  "source": "008b035c",
  "target": "008b0368",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b036c`](#insn-008b036c)

~~~json
{
  "source": "008b036c",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b0388`](#insn-008b0388)

~~~json
{
  "source": "008b0388",
  "target": "008b00ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b038c`](#insn-008b038c)

~~~json
{
  "source": "008b038c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0390`](#insn-008b0390)

~~~json
{
  "source": "008b0390",
  "target": "008b03a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0398`](#insn-008b0398)

~~~json
{
  "source": "008b0398",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b039c`](#insn-008b039c)

~~~json
{
  "source": "008b039c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b03a0`](#insn-008b03a0)

~~~json
{
  "source": "008b03a0",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03a8`](#insn-008b03a8)

~~~json
{
  "source": "008b03a8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03b0`](#insn-008b03b0)

~~~json
{
  "source": "008b03b0",
  "target": "008b0448",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03b4`](#insn-008b03b4)

~~~json
{
  "source": "008b03b4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03b8`](#insn-008b03b8)

~~~json
{
  "source": "008b03b8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03bc`](#insn-008b03bc)

~~~json
{
  "source": "008b03bc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03c0`](#insn-008b03c0)

~~~json
{
  "source": "008b03c0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03c4`](#insn-008b03c4)

~~~json
{
  "source": "008b03c4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03c8`](#insn-008b03c8)

~~~json
{
  "source": "008b03c8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03d4`](#insn-008b03d4)

~~~json
{
  "source": "008b03d4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03dc`](#insn-008b03dc)

~~~json
{
  "source": "008b03dc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03e4`](#insn-008b03e4)

~~~json
{
  "source": "008b03e4",
  "target": "008b0448",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03ec`](#insn-008b03ec)

~~~json
{
  "source": "008b03ec",
  "target": "008b0730",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b03f0`](#insn-008b03f0)

~~~json
{
  "source": "008b03f0",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b03f8`](#insn-008b03f8)

~~~json
{
  "source": "008b03f8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0400`](#insn-008b0400)

~~~json
{
  "source": "008b0400",
  "target": "008b0448",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008b0404`](#insn-008b0404)

~~~json
{
  "source": "008b0404",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008b0448`](#insn-008b0448)

~~~json
{
  "source": "008b0448",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

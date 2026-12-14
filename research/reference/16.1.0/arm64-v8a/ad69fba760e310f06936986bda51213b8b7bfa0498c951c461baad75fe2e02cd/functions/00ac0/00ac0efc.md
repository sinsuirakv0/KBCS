# 00ac0efc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abdbc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abd/00abdbc0.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-6de17ff45a89845e9cf379b0b17c46bf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ac0efc",
  "name": "FUN_00ac0efc",
  "size": 1348,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a6bfc22c981767ea0ab29c266e3fbb78f798dcbb3771b0e580f0ec48e54c04ec",
  "source_text_sha256": "a6bfc22c981767ea0ab29c266e3fbb78f798dcbb3771b0e580f0ec48e54c04ec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ac0efc",
        "00ac143b"
      ],
      [
        "00ac14d4",
        "00ac14d7"
      ]
    ],
    "bytes_sha256": "c453272253d4e712b71f97beddd8b0eee7c38371ae9376e6f91416db7e48ef67",
    "instruction_count": 337,
    "instruction_bytes": 1348,
    "body_bytes": 1348,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00ac29e8](../00ac2/00ac29e8.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [0046ffe8](../0046f/0046ffe8.md)
- [00472de0](../00472/00472de0.md)
- [004a1990](../004a1/004a1990.md)
- [0061811c](../00618/0061811c.md)
- [0072b0ac](../0072b/0072b0ac.md)
- [0080eb4c](../0080e/0080eb4c.md)
- [00ac14d8](../00ac1/00ac14d8.md)
- [00ac1634](../00ac1/00ac1634.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cc50](../00c5c/00c5cc50.md)
- [00c5d0a0](../00c5d/00c5d0a0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 11954 bytes

~~~c

byte FUN_00ac0efc(int *param_1,long param_2,int param_3)

{
  undefined4 *puVar1;
  wchar_t *pwVar2;
  undefined4 *puVar3;
  ulong uVar4;
  byte bVar5;
  int iVar6;
  int *__ptr;
  int *piVar7;
  wchar_t *pwVar8;
  ulong uVar9;
  void *__dest;
  ulong uVar10;
  undefined8 *puVar11;
  undefined8 *__ptr_00;
  int *piVar12;
  ulong uVar13;
  undefined8 *extraout_x8;
  undefined8 *puVar14;
  ulong uVar15;
  ulong uVar16;
  undefined8 *puVar17;
  wchar_t *pwVar18;
  void *pvVar19;
  int *piVar20;
  ulong uVar21;
  undefined4 *puVar22;
  long lVar23;
  void *local_a0;
  void *pvStack_98;
  undefined8 local_90;
  undefined8 *local_80;
  undefined8 *local_78;
  undefined8 *local_70;
  long local_68;
  
                    /* catch() { ... } // from try @ 00abf490 with catch @ 00ac0f04 */
                    /* catch() { ... } // from try @ 00abf464 with catch @ 00ac0f08 */
                    /* catch() { ... } // from try @ 00abf7f8 with catch @ 00ac0f0c */
  uVar4 = tpidr_el0;
  local_68 = *(long *)(uVar4 + 0x28);
  __ptr = (int *)_Znwm(4);
  iVar6 = *param_1;
  bVar5 = 0;
  *__ptr = 0;
  piVar7 = __ptr;
  if (iVar6 < 2) {
    if (iVar6 == 0) {
      piVar7 = (int *)_Znwm(8);
LAB_00ac0fac:
                    /* catch() { ... } // from try @ 00abf2e4 with catch @ 00ac0fac */
      iVar6 = 3;
      goto LAB_00ac100c;
    }
                    /* catch() { ... } // from try @ 00abf684 with catch @ 00ac0f5c */
    if (iVar6 == 1) {
      iVar6 = param_1[0x1d];
      piVar20 = __ptr + 1;
      if (iVar6 < 2) {
        if (iVar6 == 0) {
          piVar7 = (int *)_Znwm(8);
          goto LAB_00ac0fac;
        }
        if (iVar6 == 1) {
          piVar7 = (int *)_Znwm(8);
LAB_00ac0fe4:
          iVar6 = 1;
          goto LAB_00ac100c;
        }
      }
      else {
        if (iVar6 == 2) {
                    /* catch() { ... } // from try @ 00abf7e8 with catch @ 00ac0ffc */
          piVar7 = (int *)_Znwm(8);
          iVar6 = 2;
          goto LAB_00ac100c;
        }
        if (iVar6 == 4) {
          piVar7 = (int *)_Znwm(8);
          goto LAB_00ac0fe4;
        }
      }
      goto LAB_00ac1028;
    }
  }
  else {
    if (iVar6 != 2) {
      if (iVar6 != 3) goto LAB_00ac10ec;
      piVar7 = (int *)_Znwm(8);
      goto LAB_00ac0fac;
    }
    piVar7 = (int *)_Znwm(8);
    iVar6 = 4;
LAB_00ac100c:
    piVar20 = piVar7 + 2;
    *piVar7 = *__ptr;
    piVar7[1] = iVar6;
    _ZdlPv(__ptr);
                    /* catch() { ... } // from try @ 00abf674 with catch @ 00ac1020 */
    __ptr = piVar7;
LAB_00ac1028:
    do {
      piVar12 = __ptr;
      if (*__ptr == param_3) break;
      __ptr = __ptr + 1;
      piVar12 = piVar20;
    } while (__ptr != piVar20);
                    /* catch() { ... } // from try @ 00abf2d4 with catch @ 00ac1044 */
    if (piVar12 == piVar20) {
LAB_00ac10e8:
      bVar5 = 0;
    }
    else {
      iVar6 = *param_1;
      if (iVar6 < 2) {
        if (iVar6 == 0) {
          local_80 = (undefined8 *)0x0;
          local_78 = (undefined8 *)0x0;
          lVar23 = *(long *)(param_1 + 0x14);
                    /* catch() { ... } // from try @ 00abf790 with catch @ 00ac1134 */
          local_70 = (undefined8 *)0x0;
          if (*(long *)(param_1 + 0x16) == lVar23) {
LAB_00ac12ac:
            bVar5 = 1;
          }
          else {
            uVar21 = 0;
            uVar10 = uVar4;
            do {
              if (-1 < *(int *)(lVar23 + uVar21 * 4)) {
                local_a0 = (void *)0x0;
                pvStack_98 = (void *)0x0;
                local_90 = 0;
                    /* catch() { ... } // from try @ 00abf784 with catch @ 00ac1180 */
                    /* catch() { ... } // from try @ 00abf610 with catch @ 00ac1184 */
                if (local_78 < local_70) {
                    /* catch() { ... } // from try @ 00abf270 with catch @ 00ac1188 */
                  *local_78 = 0;
                  local_78[1] = 0;
                  local_78[2] = 0;
                  local_78[1] = 0;
                  *local_78 = 0;
                    /* catch() { ... } // from try @ 00abf760 with catch @ 00ac119c */
                  local_78[2] = 0;
                    /* catch() { ... } // from try @ 00abf5ec with catch @ 00ac11a0 */
                  local_78 = local_78 + 3;
                    /* catch() { ... } // from try @ 00abf24c with catch @ 00ac11a4 */
                    /* catch() { ... } // from try @ 00ac0410 with catch @ 00ac11a8 */
                }
                else {
                    /* catch() { ... } // from try @ 00ac03f8 with catch @ 00ac11ac */
                    /* catch() { ... } // from try @ 00ac035c with catch @ 00ac11b0 */
                  local_78 = (undefined8 *)FUN_0061811c(&local_80,&local_a0);
                  if (local_a0 != (void *)0x0) {
                    pvStack_98 = local_a0;
                    /* catch() { ... } // from try @ 00ac034c with catch @ 00ac11cc */
                    _ZdlPv(local_a0);
                    /* catch() { ... } // from try @ 00ac028c with catch @ 00ac11d0 */
                  }
                }
              }
              puVar11 = local_78;
              if (local_78 == local_80) {
                if (*(long *)(uVar4 + 0x28) != local_68) goto LAB_00ac14d4;
                FUN_0080eb4c(&local_80);
                goto LAB_00ac13f0;
              }
              if ((ulong)(*(long *)(param_1 + 0x16) - *(long *)(param_1 + 0x14) >> 2) <= uVar21) {
                if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
                  FUN_004a1990(param_1 + 0x14);
                }
                goto LAB_00ac14d4;
              }
              uVar9 = FUN_0046ffe8(*(undefined4 *)(*(long *)(param_1 + 0x14) + uVar21 * 4));
              puVar3 = (undefined4 *)puVar11[-2];
              if (puVar3 < (undefined4 *)puVar11[-1]) {
                puVar22 = puVar3 + 1;
                    /* catch() { ... } // from try @ 00abf61c with catch @ 00ac114c */
                *puVar3 = (int)uVar9;
              }
              else {
                puVar14 = puVar11 + -3;
                pvVar19 = (void *)*puVar14;
                lVar23 = (long)puVar3 - (long)pvVar19 >> 2;
                uVar16 = lVar23 + 1;
                if (uVar16 >> 0x3e != 0) goto LAB_00ac1408;
                uVar13 = (long)puVar11[-1] - (long)pvVar19;
                uVar15 = (long)uVar13 >> 1;
                if (uVar15 <= uVar16) {
                  uVar15 = uVar16;
                }
                if (0x7ffffffffffffffb < uVar13) {
                  uVar15 = 0x3fffffffffffffff;
                }
                if (uVar15 == 0) {
                  __dest = (void *)0x0;
                }
                else {
                  if (uVar15 >> 0x3e != 0) {
                    if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
                      FUN_00443460();
                    }
                    goto LAB_00ac14d4;
                  }
                  uVar9 = uVar9 & 0xffffffff;
                  __dest = (void *)_Znwm(uVar15 << 2);
                  uVar10 = uVar9;
                }
                puVar1 = (undefined4 *)((long)__dest + lVar23 * 4);
                puVar22 = puVar1 + 1;
                *puVar1 = (int)uVar9;
                memcpy(__dest,pvVar19,(long)puVar3 - (long)pvVar19);
                puVar11[-3] = __dest;
                puVar11[-2] = puVar22;
                puVar11[-1] = (void *)((long)__dest + uVar15 * 4);
                if (pvVar19 != (void *)0x0) {
                  _ZdlPv(pvVar19);
                }
              }
              puVar11[-2] = puVar22;
              uVar21 = uVar21 + 1;
              lVar23 = *(long *)(param_1 + 0x14);
                    /* catch() { ... } // from try @ 00abf27c with catch @ 00ac1164 */
            } while (uVar21 < (ulong)(*(long *)(param_1 + 0x16) - lVar23 >> 2));
            puVar11 = local_80;
            if (local_78 != local_80) {
              uVar21 = 0;
              do {
                uVar9 = ((long)local_78 - (long)local_80 >> 3) * -0x5555555555555555;
                uVar10 = uVar4;
                if (uVar9 < uVar21 || uVar9 - uVar21 == 0) goto LAB_00ac13f0;
                lVar23 = local_80[uVar21 * 3];
                if ((local_80 + uVar21 * 3)[1] == lVar23) {
LAB_00ac1354:
                  bVar5 = 0;
                  __ptr_00 = local_78;
                  puVar11 = local_78;
                  puVar14 = local_80;
                  if (local_78 == local_80) goto LAB_00ac13ac;
                  goto LAB_00ac1390;
                }
                uVar9 = 0;
                while( true ) {
                  uVar10 = FUN_00ac14d8(param_1,*(undefined4 *)(lVar23 + uVar9 * 4));
                  uVar16 = ((long)local_78 - (long)local_80 >> 3) * -0x5555555555555555;
                  if ((uVar10 & 1) != 0) break;
                  uVar10 = uVar4;
                  if (uVar16 < uVar21 || uVar16 - uVar21 == 0) goto LAB_00ac13f0;
                  uVar9 = uVar9 + 1;
                  lVar23 = local_80[uVar21 * 3];
                  if ((ulong)((local_80 + uVar21 * 3)[1] - lVar23 >> 2) <= uVar9) goto LAB_00ac1354;
                }
                uVar21 = uVar21 + 1;
                puVar11 = local_78;
              } while (uVar21 <= uVar16 && uVar16 - uVar21 != 0);
            }
            bVar5 = 1;
            if (local_80 != (undefined8 *)0x0) {
              __ptr_00 = puVar11;
              puVar14 = local_80;
              if (puVar11 != local_80) {
LAB_00ac1390:
                do {
                  puVar17 = puVar11 + -3;
                  pvVar19 = (void *)*puVar17;
                  if (pvVar19 != (void *)0x0) {
                    puVar11[-2] = pvVar19;
                    _ZdlPv(pvVar19);
                  }
                  __ptr_00 = local_80;
                  puVar11 = puVar17;
                } while (puVar17 != puVar14);
              }
LAB_00ac13ac:
              local_78 = puVar14;
              _ZdlPv(__ptr_00);
            }
          }
        }
        else {
          if (iVar6 != 1) goto LAB_00ac10e8;
                    /* catch() { ... } // from try @ 00abf7dc with catch @ 00ac1068 */
          iVar6 = FUN_00ac1634(param_2,param_1[0x1d]);
          bVar5 = param_1[0x1e] <= iVar6;
        }
      }
      else if (iVar6 == 2) {
        bVar5 = FUN_0072b0ac(param_1[0x1f]);
      }
      else {
        if (iVar6 != 3) goto LAB_00ac10e8;
        lVar23 = *(long *)(param_1 + 8);
        if (*(long *)(param_1 + 10) == lVar23) goto LAB_00ac12ac;
        pwVar18 = *(wchar_t **)(param_2 + 0x38);
        uVar21 = 0;
        do {
                    /* catch() { ... } // from try @ 00abf668 with catch @ 00ac10ac */
          pwVar8 = wmemchr(*(wchar_t **)(param_2 + 0x30),*(wchar_t *)(lVar23 + uVar21 * 4),
                           (long)pwVar18 - (long)*(wchar_t **)(param_2 + 0x30) >> 2);
          pwVar2 = pwVar18;
          if (pwVar8 != (wchar_t *)0x0) {
            pwVar2 = pwVar8;
          }
          pwVar18 = *(wchar_t **)(param_2 + 0x38);
          bVar5 = pwVar2 != pwVar18;
          if (pwVar2 == pwVar18) break;
          lVar23 = *(long *)(param_1 + 8);
          uVar21 = uVar21 + 1;
        } while (uVar21 < (ulong)(*(long *)(param_1 + 10) - lVar23 >> 2));
      }
    }
  }
LAB_00ac10ec:
                    /* catch() { ... } // from try @ 00abf2c8 with catch @ 00ac10f0 */
  _ZdlPv(piVar7);
  if (*(long *)(uVar4 + 0x28) == local_68) {
    return bVar5 & 1;
  }
LAB_00ac14d4:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
LAB_00ac13f0:
  if (*(long *)(uVar10 + 0x28) == local_68) {
    FUN_0080eb4c(&local_80);
    puVar14 = extraout_x8;
LAB_00ac1408:
    if (*(long *)(uVar4 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
      FUN_00472de0(puVar14);
    }
  }
  goto LAB_00ac14d4;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ac0efc"></a> `00ac0efc` | `ff c3 02 d1` | sub sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00ac0f00"></a> `00ac0f00` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ac0f04"></a> `00ac0f04` | `fc 6f 06 a9` | stp x28,x27,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ac0f08"></a> `00ac0f08` | `fa 67 07 a9` | stp x26,x25,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac0f0c"></a> `00ac0f0c` | `f8 5f 08 a9` | stp x24,x23,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ac0f10"></a> `00ac0f10` | `f6 57 09 a9` | stp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00ac0f14"></a> `00ac0f14` | `f4 4f 0a a9` | stp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00ac0f18"></a> `00ac0f18` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00ac0f1c"></a> `00ac0f1c` | `5a d0 3b d5` | mrs x26,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00ac0f20"></a> `00ac0f20` | `f6 03 02 2a` | mov w22,w2 | `FALL_THROUGH`
<a id="insn-00ac0f24"></a> `00ac0f24` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00ac0f28"></a> `00ac0f28` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00ac0f2c"></a> `00ac0f2c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ac0f30"></a> `00ac0f30` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac0f34"></a> `00ac0f34` | `80 00 80 52` | mov w0,#0x4 | `FALL_THROUGH`
<a id="insn-00ac0f38"></a> `00ac0f38` | `ea 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0f3c"></a> `00ac0f3c` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00ac0f40"></a> `00ac0f40` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ac0f44"></a> `00ac0f44` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00ac0f48"></a> `00ac0f48` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00ac0f4c"></a> `00ac0f4c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0f50"></a> `00ac0f50` | `cc 01 00 54` | b.gt 0x00ac0f88 | `CONDITIONAL_JUMP`
<a id="insn-00ac0f54"></a> `00ac0f54` | `88 02 00 34` | cbz w8,0x00ac0fa4 | `CONDITIONAL_JUMP`
<a id="insn-00ac0f58"></a> `00ac0f58` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0f5c"></a> `00ac0f5c` | `81 0c 00 54` | b.ne 0x00ac10ec | `CONDITIONAL_JUMP`
<a id="insn-00ac0f60"></a> `00ac0f60` | `88 76 40 b9` | ldr w8,[x20, #0x74] | `FALL_THROUGH`
<a id="insn-00ac0f64"></a> `00ac0f64` | `78 12 00 91` | add x24,x19,#0x4 | `FALL_THROUGH`
<a id="insn-00ac0f68"></a> `00ac0f68` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0f6c"></a> `00ac0f6c` | `0c 03 00 54` | b.gt 0x00ac0fcc | `CONDITIONAL_JUMP`
<a id="insn-00ac0f70"></a> `00ac0f70` | `08 04 00 34` | cbz w8,0x00ac0ff0 | `CONDITIONAL_JUMP`
<a id="insn-00ac0f74"></a> `00ac0f74` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0f78"></a> `00ac0f78` | `61 05 00 54` | b.ne 0x00ac1024 | `CONDITIONAL_JUMP`
<a id="insn-00ac0f7c"></a> `00ac0f7c` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0f80"></a> `00ac0f80` | `d8 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0f84"></a> `00ac0f84` | `18 00 00 14` | b 0x00ac0fe4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0f88"></a> `00ac0f88` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac0f8c"></a> `00ac0f8c` | `60 01 00 54` | b.eq 0x00ac0fb8 | `CONDITIONAL_JUMP`
<a id="insn-00ac0f90"></a> `00ac0f90` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00ac0f94"></a> `00ac0f94` | `c1 0a 00 54` | b.ne 0x00ac10ec | `CONDITIONAL_JUMP`
<a id="insn-00ac0f98"></a> `00ac0f98` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0f9c"></a> `00ac0f9c` | `d1 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0fa0"></a> `00ac0fa0` | `03 00 00 14` | b 0x00ac0fac | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0fa4"></a> `00ac0fa4` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0fa8"></a> `00ac0fa8` | `ce 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0fac"></a> `00ac0fac` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ac0fb0"></a> `00ac0fb0` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00ac0fb4"></a> `00ac0fb4` | `16 00 00 14` | b 0x00ac100c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0fb8"></a> `00ac0fb8` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0fbc"></a> `00ac0fbc` | `c9 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0fc0"></a> `00ac0fc0` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ac0fc4"></a> `00ac0fc4` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00ac0fc8"></a> `00ac0fc8` | `11 00 00 14` | b 0x00ac100c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0fcc"></a> `00ac0fcc` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac0fd0"></a> `00ac0fd0` | `60 01 00 54` | b.eq 0x00ac0ffc | `CONDITIONAL_JUMP`
<a id="insn-00ac0fd4"></a> `00ac0fd4` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00ac0fd8"></a> `00ac0fd8` | `61 02 00 54` | b.ne 0x00ac1024 | `CONDITIONAL_JUMP`
<a id="insn-00ac0fdc"></a> `00ac0fdc` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0fe0"></a> `00ac0fe0` | `c0 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0fe4"></a> `00ac0fe4` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ac0fe8"></a> `00ac0fe8` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac0fec"></a> `00ac0fec` | `08 00 00 14` | b 0x00ac100c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0ff0"></a> `00ac0ff0` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac0ff4"></a> `00ac0ff4` | `bb 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac0ff8"></a> `00ac0ff8` | `ed ff ff 17` | b 0x00ac0fac | `UNCONDITIONAL_JUMP`
<a id="insn-00ac0ffc"></a> `00ac0ffc` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00ac1000"></a> `00ac1000` | `b8 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1004"></a> `00ac1004` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ac1008"></a> `00ac1008` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac100c"></a> `00ac100c` | `69 02 40 b9` | ldr w9,[x19] | `FALL_THROUGH`
<a id="insn-00ac1010"></a> `00ac1010` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ac1014"></a> `00ac1014` | `f8 22 00 91` | add x24,x23,#0x8 | `FALL_THROUGH`
<a id="insn-00ac1018"></a> `00ac1018` | `e9 22 00 29` | stp w9,w8,[x23] | `FALL_THROUGH`
<a id="insn-00ac101c"></a> `00ac101c` | `b9 6e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1020"></a> `00ac1020` | `f3 03 17 aa` | mov x19,x23 | `FALL_THROUGH`
<a id="insn-00ac1024"></a> `00ac1024` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00ac1028"></a> `00ac1028` | `09 01 40 b9` | ldr w9,[x8] | `FALL_THROUGH`
<a id="insn-00ac102c"></a> `00ac102c` | `3f 01 16 6b` | cmp w9,w22 | `FALL_THROUGH`
<a id="insn-00ac1030"></a> `00ac1030` | `a0 00 00 54` | b.eq 0x00ac1044 | `CONDITIONAL_JUMP`
<a id="insn-00ac1034"></a> `00ac1034` | `08 11 00 91` | add x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00ac1038"></a> `00ac1038` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-00ac103c"></a> `00ac103c` | `61 ff ff 54` | b.ne 0x00ac1028 | `CONDITIONAL_JUMP`
<a id="insn-00ac1040"></a> `00ac1040` | `e8 03 18 aa` | mov x8,x24 | `FALL_THROUGH`
<a id="insn-00ac1044"></a> `00ac1044` | `1f 01 18 eb` | cmp x8,x24 | `FALL_THROUGH`
<a id="insn-00ac1048"></a> `00ac1048` | `00 05 00 54` | b.eq 0x00ac10e8 | `CONDITIONAL_JUMP`
<a id="insn-00ac104c"></a> `00ac104c` | `88 02 40 b9` | ldr w8,[x20] | `FALL_THROUGH`
<a id="insn-00ac1050"></a> `00ac1050` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1054"></a> `00ac1054` | `6c 01 00 54` | b.gt 0x00ac1080 | `CONDITIONAL_JUMP`
<a id="insn-00ac1058"></a> `00ac1058` | `88 06 00 34` | cbz w8,0x00ac1128 | `CONDITIONAL_JUMP`
<a id="insn-00ac105c"></a> `00ac105c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1060"></a> `00ac1060` | `41 04 00 54` | b.ne 0x00ac10e8 | `CONDITIONAL_JUMP`
<a id="insn-00ac1064"></a> `00ac1064` | `81 76 40 b9` | ldr w1,[x20, #0x74] | `FALL_THROUGH`
<a id="insn-00ac1068"></a> `00ac1068` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00ac106c"></a> `00ac106c` | `72 01 00 94` | bl 0x00ac1634 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1070"></a> `00ac1070` | `88 7a 40 b9` | ldr w8,[x20, #0x78] | `FALL_THROUGH`
<a id="insn-00ac1074"></a> `00ac1074` | `1f 00 08 6b` | cmp w0,w8 | `FALL_THROUGH`
<a id="insn-00ac1078"></a> `00ac1078` | `f7 b7 9f 1a` | cset w23,ge | `FALL_THROUGH`
<a id="insn-00ac107c"></a> `00ac107c` | `1c 00 00 14` | b 0x00ac10ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1080"></a> `00ac1080` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00ac1084"></a> `00ac1084` | `c0 10 00 54` | b.eq 0x00ac129c | `CONDITIONAL_JUMP`
<a id="insn-00ac1088"></a> `00ac1088` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00ac108c"></a> `00ac108c` | `e1 02 00 54` | b.ne 0x00ac10e8 | `CONDITIONAL_JUMP`
<a id="insn-00ac1090"></a> `00ac1090` | `88 26 42 a9` | ldp x8,x9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00ac1094"></a> `00ac1094` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00ac1098"></a> `00ac1098` | `a0 10 00 54` | b.eq 0x00ac12ac | `CONDITIONAL_JUMP`
<a id="insn-00ac109c"></a> `00ac109c` | `b6 1e 40 f9` | ldr x22,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00ac10a0"></a> `00ac10a0` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00ac10a4"></a> `00ac10a4` | `a0 1a 40 f9` | ldr x0,[x21, #0x30] | `FALL_THROUGH`
<a id="insn-00ac10a8"></a> `00ac10a8` | `01 79 78 b8` | ldr w1,[x8, x24, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00ac10ac"></a> `00ac10ac` | `c9 02 00 cb` | sub x9,x22,x0 | `FALL_THROUGH`
<a id="insn-00ac10b0"></a> `00ac10b0` | `22 fd 42 93` | asr x2,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00ac10b4"></a> `00ac10b4` | `fb 6f 06 94` | bl 0x00c5d0a0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac10b8"></a> `00ac10b8` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00ac10bc"></a> `00ac10bc` | `c8 02 80 9a` | csel x8,x22,x0,eq | `FALL_THROUGH`
<a id="insn-00ac10c0"></a> `00ac10c0` | `b6 1e 40 f9` | ldr x22,[x21, #0x38] | `FALL_THROUGH`
<a id="insn-00ac10c4"></a> `00ac10c4` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00ac10c8"></a> `00ac10c8` | `f7 07 9f 1a` | cset w23,ne | `FALL_THROUGH`
<a id="insn-00ac10cc"></a> `00ac10cc` | `00 01 00 54` | b.eq 0x00ac10ec | `CONDITIONAL_JUMP`
<a id="insn-00ac10d0"></a> `00ac10d0` | `88 26 42 a9` | ldp x8,x9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00ac10d4"></a> `00ac10d4` | `18 07 00 91` | add x24,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00ac10d8"></a> `00ac10d8` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00ac10dc"></a> `00ac10dc` | `1f 0b 89 eb` | cmp x24,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00ac10e0"></a> `00ac10e0` | `23 fe ff 54` | b.cc 0x00ac10a4 | `CONDITIONAL_JUMP`
<a id="insn-00ac10e4"></a> `00ac10e4` | `02 00 00 14` | b 0x00ac10ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac10e8"></a> `00ac10e8` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00ac10ec"></a> `00ac10ec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ac10f0"></a> `00ac10f0` | `84 6e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac10f4"></a> `00ac10f4` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00ac10f8"></a> `00ac10f8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac10fc"></a> `00ac10fc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac1100"></a> `00ac1100` | `a1 1e 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1104"></a> `00ac1104` | `e0 02 00 12` | and w0,w23,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1108"></a> `00ac1108` | `f4 4f 4a a9` | ldp x20,x19,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00ac110c"></a> `00ac110c` | `f6 57 49 a9` | ldp x22,x21,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00ac1110"></a> `00ac1110` | `f8 5f 48 a9` | ldp x24,x23,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00ac1114"></a> `00ac1114` | `fa 67 47 a9` | ldp x26,x25,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00ac1118"></a> `00ac1118` | `fc 6f 46 a9` | ldp x28,x27,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00ac111c"></a> `00ac111c` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00ac1120"></a> `00ac1120` | `ff c3 02 91` | add sp,sp,#0xb0 | `FALL_THROUGH`
<a id="insn-00ac1124"></a> `00ac1124` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ac1128"></a> `00ac1128` | `ea 03 14 aa` | mov x10,x20 | `FALL_THROUGH`
<a id="insn-00ac112c"></a> `00ac112c` | `bf 7f 3e a9` | stp xzr,xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac1130"></a> `00ac1130` | `48 25 c5 a9` | ldp x8,x9,[x10, #0x50]! | `FALL_THROUGH`
<a id="insn-00ac1134"></a> `00ac1134` | `bf 03 1f f8` | stur xzr,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac1138"></a> `00ac1138` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00ac113c"></a> `00ac113c` | `80 0b 00 54` | b.eq 0x00ac12ac | `CONDITIONAL_JUMP`
<a id="insn-00ac1140"></a> `00ac1140` | `fb 03 1f aa` | mov x27,xzr | `FALL_THROUGH`
<a id="insn-00ac1144"></a> `00ac1144` | `ea 6b 00 a9` | stp x10,x26,[sp] | `FALL_THROUGH`
<a id="insn-00ac1148"></a> `00ac1148` | `08 00 00 14` | b 0x00ac1168 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac114c"></a> `00ac114c` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00ac1150"></a> `00ac1150` | `dc 02 1f f8` | stur x28,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac1154"></a> `00ac1154` | `7b 07 00 91` | add x27,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1158"></a> `00ac1158` | `88 26 45 a9` | ldp x8,x9,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00ac115c"></a> `00ac115c` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00ac1160"></a> `00ac1160` | `7f 0b 89 eb` | cmp x27,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00ac1164"></a> `00ac1164` | `82 0a 00 54` | b.cs 0x00ac12b4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1168"></a> `00ac1168` | `08 79 7b b8` | ldr w8,[x8, x27, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00ac116c"></a> `00ac116c` | `b6 83 5e f8` | ldur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac1170"></a> `00ac1170` | `28 03 f8 37` | tbnz w8,#0x1f,0x00ac11d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1174"></a> `00ac1174` | `a8 03 5f f8` | ldur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac1178"></a> `00ac1178` | `ff 7f 01 a9` | stp xzr,xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac117c"></a> `00ac117c` | `ff 13 00 f9` | str xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ac1180"></a> `00ac1180` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00ac1184"></a> `00ac1184` | `42 01 00 54` | b.cs 0x00ac11ac | `CONDITIONAL_JUMP`
<a id="insn-00ac1188"></a> `00ac1188` | `df 7e 00 a9` | stp xzr,xzr,[x22] | `FALL_THROUGH`
<a id="insn-00ac118c"></a> `00ac118c` | `df 0a 00 f9` | str xzr,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00ac1190"></a> `00ac1190` | `e0 07 c0 3d` | ldr q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac1194"></a> `00ac1194` | `c0 02 80 3d` | str q0,[x22] | `FALL_THROUGH`
<a id="insn-00ac1198"></a> `00ac1198` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ac119c"></a> `00ac119c` | `c8 0a 00 f9` | str x8,[x22, #0x10] | `FALL_THROUGH`
<a id="insn-00ac11a0"></a> `00ac11a0` | `d6 62 00 91` | add x22,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00ac11a4"></a> `00ac11a4` | `b6 83 1e f8` | stur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac11a8"></a> `00ac11a8` | `0b 00 00 14` | b 0x00ac11d4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac11ac"></a> `00ac11ac` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ac11b0"></a> `00ac11b0` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00ac11b4"></a> `00ac11b4` | `da 5b ed 97` | bl 0x0061811c | `UNCONDITIONAL_CALL`
<a id="insn-00ac11b8"></a> `00ac11b8` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00ac11bc"></a> `00ac11bc` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac11c0"></a> `00ac11c0` | `b6 83 1e f8` | stur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac11c4"></a> `00ac11c4` | `80 00 00 b4` | cbz x0,0x00ac11d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac11c8"></a> `00ac11c8` | `e0 0f 00 f9` | str x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00ac11cc"></a> `00ac11cc` | `4d 6e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac11d0"></a> `00ac11d0` | `b6 83 5e f8` | ldur x22,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac11d4"></a> `00ac11d4` | `a8 03 5e f8` | ldur x8,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac11d8"></a> `00ac11d8` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00ac11dc"></a> `00ac11dc` | `c0 0f 00 54` | b.eq 0x00ac13d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac11e0"></a> `00ac11e0` | `88 26 45 a9` | ldp x8,x9,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00ac11e4"></a> `00ac11e4` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00ac11e8"></a> `00ac11e8` | `7f 0b 89 eb` | cmp x27,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00ac11ec"></a> `00ac11ec` | `62 0e 00 54` | b.cs 0x00ac13b8 | `CONDITIONAL_JUMP`
<a id="insn-00ac11f0"></a> `00ac11f0` | `00 79 7b b8` | ldr w0,[x8, x27, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00ac11f4"></a> `00ac11f4` | `7d bb e6 97` | bl 0x0046ffe8 | `UNCONDITIONAL_CALL`
<a id="insn-00ac11f8"></a> `00ac11f8` | `dc 26 7f a9` | ldp x28,x9,[x22, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac11fc"></a> `00ac11fc` | `9f 03 09 eb` | cmp x28,x9 | `FALL_THROUGH`
<a id="insn-00ac1200"></a> `00ac1200` | `63 fa ff 54` | b.cc 0x00ac114c | `CONDITIONAL_JUMP`
<a id="insn-00ac1204"></a> `00ac1204` | `c8 62 00 d1` | sub x8,x22,#0x18 | `FALL_THROUGH`
<a id="insn-00ac1208"></a> `00ac1208` | `17 01 40 f9` | ldr x23,[x8] | `FALL_THROUGH`
<a id="insn-00ac120c"></a> `00ac120c` | `98 03 17 cb` | sub x24,x28,x23 | `FALL_THROUGH`
<a id="insn-00ac1210"></a> `00ac1210` | `1c ff 42 93` | asr x28,x24,#0x2 | `FALL_THROUGH`
<a id="insn-00ac1214"></a> `00ac1214` | `8a 07 00 91` | add x10,x28,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1218"></a> `00ac1218` | `4b fd 7e d3` | lsr x11,x10,#0x3e | `FALL_THROUGH`
<a id="insn-00ac121c"></a> `00ac121c` | `6b 0f 00 b5` | cbnz x11,0x00ac1408 | `CONDITIONAL_JUMP`
<a id="insn-00ac1220"></a> `00ac1220` | `28 01 17 cb` | sub x8,x9,x23 | `FALL_THROUGH`
<a id="insn-00ac1224"></a> `00ac1224` | `09 fd 41 93` | asr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1228"></a> `00ac1228` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ac122c"></a> `00ac122c` | `29 81 8a 9a` | csel x9,x9,x10,hi | `FALL_THROUGH`
<a id="insn-00ac1230"></a> `00ac1230` | `ea f3 7e b2` | orr x10,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-00ac1234"></a> `00ac1234` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00ac1238"></a> `00ac1238` | `08 00 f8 92` | mov x8,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00ac123c"></a> `00ac123c` | `35 31 88 9a` | csel x21,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00ac1240"></a> `00ac1240` | `35 01 00 b4` | cbz x21,0x00ac1264 | `CONDITIONAL_JUMP`
<a id="insn-00ac1244"></a> `00ac1244` | `a8 fe 7e d3` | lsr x8,x21,#0x3e | `FALL_THROUGH`
<a id="insn-00ac1248"></a> `00ac1248` | `e8 0e 00 b5` | cbnz x8,0x00ac1424 | `CONDITIONAL_JUMP`
<a id="insn-00ac124c"></a> `00ac124c` | `fa 03 00 2a` | mov w26,w0 | `FALL_THROUGH`
<a id="insn-00ac1250"></a> `00ac1250` | `a0 f6 7e d3` | lsl x0,x21,#0x2 | `FALL_THROUGH`
<a id="insn-00ac1254"></a> `00ac1254` | `23 6e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1258"></a> `00ac1258` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00ac125c"></a> `00ac125c` | `e0 03 1a 2a` | mov w0,w26 | `FALL_THROUGH`
<a id="insn-00ac1260"></a> `00ac1260` | `02 00 00 14` | b 0x00ac1268 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1264"></a> `00ac1264` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00ac1268"></a> `00ac1268` | `3c 0b 1c 8b` | add x28,x25,x28, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00ac126c"></a> `00ac126c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00ac1270"></a> `00ac1270` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00ac1274"></a> `00ac1274` | `35 0b 15 8b` | add x21,x25,x21, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00ac1278"></a> `00ac1278` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00ac127c"></a> `00ac127c` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ac1280"></a> `00ac1280` | `74 6e 06 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1284"></a> `00ac1284` | `d9 f2 3e a9` | stp x25,x28,[x22, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac1288"></a> `00ac1288` | `d5 82 1f f8` | stur x21,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac128c"></a> `00ac128c` | `37 f6 ff b4` | cbz x23,0x00ac1150 | `CONDITIONAL_JUMP`
<a id="insn-00ac1290"></a> `00ac1290` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00ac1294"></a> `00ac1294` | `1b 6e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1298"></a> `00ac1298` | `ae ff ff 17` | b 0x00ac1150 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac129c"></a> `00ac129c` | `80 7e 40 b9` | ldr w0,[x20, #0x7c] | `FALL_THROUGH`
<a id="insn-00ac12a0"></a> `00ac12a0` | `83 a7 f1 97` | bl 0x0072b0ac | `UNCONDITIONAL_CALL`
<a id="insn-00ac12a4"></a> `00ac12a4` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00ac12a8"></a> `00ac12a8` | `91 ff ff 17` | b 0x00ac10ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac12ac"></a> `00ac12ac` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00ac12b0"></a> `00ac12b0` | `8f ff ff 17` | b 0x00ac10ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac12b4"></a> `00ac12b4` | `b5 03 7e a9` | ldp x21,x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac12b8"></a> `00ac12b8` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00ac12bc"></a> `00ac12bc` | `40 05 00 54` | b.eq 0x00ac1364 | `CONDITIONAL_JUMP`
<a id="insn-00ac12c0"></a> `00ac12c0` | `f7 f3 01 b2` | orr x23,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00ac12c4"></a> `00ac12c4` | `fa 07 40 f9` | ldr x26,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac12c8"></a> `00ac12c8` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00ac12cc"></a> `00ac12cc` | `77 55 95 f2` | movk x23,#0xaaab | `FALL_THROUGH`
<a id="insn-00ac12d0"></a> `00ac12d0` | `18 03 80 52` | mov w24,#0x18 | `FALL_THROUGH`
<a id="insn-00ac12d4"></a> `00ac12d4` | `08 00 15 cb` | sub x8,x0,x21 | `FALL_THROUGH`
<a id="insn-00ac12d8"></a> `00ac12d8` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00ac12dc"></a> `00ac12dc` | `08 7d 17 9b` | mul x8,x8,x23 | `FALL_THROUGH`
<a id="insn-00ac12e0"></a> `00ac12e0` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00ac12e4"></a> `00ac12e4` | `69 08 00 54` | b.ls 0x00ac13f0 | `CONDITIONAL_JUMP`
<a id="insn-00ac12e8"></a> `00ac12e8` | `c8 56 18 9b` | madd x8,x22,x24,x21 | `FALL_THROUGH`
<a id="insn-00ac12ec"></a> `00ac12ec` | `08 25 40 a9` | ldp x8,x9,[x8] | `FALL_THROUGH`
<a id="insn-00ac12f0"></a> `00ac12f0` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00ac12f4"></a> `00ac12f4` | `00 03 00 54` | b.eq 0x00ac1354 | `CONDITIONAL_JUMP`
<a id="insn-00ac12f8"></a> `00ac12f8` | `f9 03 1f aa` | mov x25,xzr | `FALL_THROUGH`
<a id="insn-00ac12fc"></a> `00ac12fc` | `01 79 79 b8` | ldr w1,[x8, x25, LSL #0x2] | `FALL_THROUGH`
<a id="insn-00ac1300"></a> `00ac1300` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ac1304"></a> `00ac1304` | `75 00 00 94` | bl 0x00ac14d8 | `UNCONDITIONAL_CALL`
<a id="insn-00ac1308"></a> `00ac1308` | `e8 03 00 2a` | mov w8,w0 | `FALL_THROUGH`
<a id="insn-00ac130c"></a> `00ac130c` | `b5 03 7e a9` | ldp x21,x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac1310"></a> `00ac1310` | `09 00 15 cb` | sub x9,x0,x21 | `FALL_THROUGH`
<a id="insn-00ac1314"></a> `00ac1314` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00ac1318"></a> `00ac1318` | `29 7d 17 9b` | mul x9,x9,x23 | `FALL_THROUGH`
<a id="insn-00ac131c"></a> `00ac131c` | `48 01 00 37` | tbnz w8,#0x0,0x00ac1344 | `CONDITIONAL_JUMP`
<a id="insn-00ac1320"></a> `00ac1320` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00ac1324"></a> `00ac1324` | `69 06 00 54` | b.ls 0x00ac13f0 | `CONDITIONAL_JUMP`
<a id="insn-00ac1328"></a> `00ac1328` | `c8 56 18 9b` | madd x8,x22,x24,x21 | `FALL_THROUGH`
<a id="insn-00ac132c"></a> `00ac132c` | `39 07 00 91` | add x25,x25,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1330"></a> `00ac1330` | `08 25 40 a9` | ldp x8,x9,[x8] | `FALL_THROUGH`
<a id="insn-00ac1334"></a> `00ac1334` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-00ac1338"></a> `00ac1338` | `3f 0b 89 eb` | cmp x25,x9, ASR #0x2 | `FALL_THROUGH`
<a id="insn-00ac133c"></a> `00ac133c` | `03 fe ff 54` | b.cc 0x00ac12fc | `CONDITIONAL_JUMP`
<a id="insn-00ac1340"></a> `00ac1340` | `05 00 00 14` | b 0x00ac1354 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1344"></a> `00ac1344` | `d6 06 00 91` | add x22,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1348"></a> `00ac1348` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-00ac134c"></a> `00ac134c` | `48 fc ff 54` | b.hi 0x00ac12d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1350"></a> `00ac1350` | `07 00 00 14` | b 0x00ac136c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1354"></a> `00ac1354` | `f7 03 1f 2a` | mov w23,wzr | `FALL_THROUGH`
<a id="insn-00ac1358"></a> `00ac1358` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00ac135c"></a> `00ac135c` | `01 01 00 54` | b.ne 0x00ac137c | `CONDITIONAL_JUMP`
<a id="insn-00ac1360"></a> `00ac1360` | `13 00 00 14` | b 0x00ac13ac | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1364"></a> `00ac1364` | `fa 07 40 f9` | ldr x26,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac1368"></a> `00ac1368` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00ac136c"></a> `00ac136c` | `37 00 80 52` | mov w23,#0x1 | `FALL_THROUGH`
<a id="insn-00ac1370"></a> `00ac1370` | `f5 eb ff b4` | cbz x21,0x00ac10ec | `CONDITIONAL_JUMP`
<a id="insn-00ac1374"></a> `00ac1374` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00ac1378"></a> `00ac1378` | `a0 01 00 54` | b.eq 0x00ac13ac | `CONDITIONAL_JUMP`
<a id="insn-00ac137c"></a> `00ac137c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00ac1380"></a> `00ac1380` | `04 00 00 14` | b 0x00ac1390 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac1384"></a> `00ac1384` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00ac1388"></a> `00ac1388` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ac138c"></a> `00ac138c` | `e0 00 00 54` | b.eq 0x00ac13a8 | `CONDITIONAL_JUMP`
<a id="insn-00ac1390"></a> `00ac1390` | `88 8e 5e f8` | ldr x8,[x20, #-0x18]! | `FALL_THROUGH`
<a id="insn-00ac1394"></a> `00ac1394` | `88 ff ff b4` | cbz x8,0x00ac1384 | `CONDITIONAL_JUMP`
<a id="insn-00ac1398"></a> `00ac1398` | `08 00 1f f8` | stur x8,[x0, #-0x10] | `FALL_THROUGH`
<a id="insn-00ac139c"></a> `00ac139c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00ac13a0"></a> `00ac13a0` | `d8 6d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac13a4"></a> `00ac13a4` | `f8 ff ff 17` | b 0x00ac1384 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac13a8"></a> `00ac13a8` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00ac13ac"></a> `00ac13ac` | `b5 83 1e f8` | stur x21,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00ac13b0"></a> `00ac13b0` | `d4 6d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00ac13b4"></a> `00ac13b4` | `4e ff ff 17` | b 0x00ac10ec | `UNCONDITIONAL_JUMP`
<a id="insn-00ac13b8"></a> `00ac13b8` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac13bc"></a> `00ac13bc` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac13c0"></a> `00ac13c0` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac13c4"></a> `00ac13c4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac13c8"></a> `00ac13c8` | `61 08 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac13cc"></a> `00ac13cc` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-00ac13d0"></a> `00ac13d0` | `70 81 e7 97` | bl 0x004a1990 | `CALL_TERMINATOR`
<a id="insn-00ac13d4"></a> `00ac13d4` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac13d8"></a> `00ac13d8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac13dc"></a> `00ac13dc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac13e0"></a> `00ac13e0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac13e4"></a> `00ac13e4` | `81 07 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac13e8"></a> `00ac13e8` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ac13ec"></a> `00ac13ec` | `d8 35 f5 97` | bl 0x0080eb4c | `UNCONDITIONAL_CALL`
<a id="insn-00ac13f0"></a> `00ac13f0` | `48 17 40 f9` | ldr x8,[x26, #0x28] | `FALL_THROUGH`
<a id="insn-00ac13f4"></a> `00ac13f4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac13f8"></a> `00ac13f8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac13fc"></a> `00ac13fc` | `c1 06 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1400"></a> `00ac1400` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00ac1404"></a> `00ac1404` | `d2 35 f5 97` | bl 0x0080eb4c | `UNCONDITIONAL_CALL`
<a id="insn-00ac1408"></a> `00ac1408` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac140c"></a> `00ac140c` | `29 15 40 f9` | ldr x9,[x9, #0x28] | `FALL_THROUGH`
<a id="insn-00ac1410"></a> `00ac1410` | `aa 83 5f f8` | ldur x10,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac1414"></a> `00ac1414` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00ac1418"></a> `00ac1418` | `e1 05 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac141c"></a> `00ac141c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00ac1420"></a> `00ac1420` | `70 c6 e6 97` | bl 0x00472de0 | `CALL_TERMINATOR`
<a id="insn-00ac1424"></a> `00ac1424` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00ac1428"></a> `00ac1428` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00ac142c"></a> `00ac142c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00ac1430"></a> `00ac1430` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00ac1434"></a> `00ac1434` | `01 05 00 54` | b.ne 0x00ac14d4 | `CONDITIONAL_JUMP`
<a id="insn-00ac1438"></a> `00ac1438` | `0a 08 e6 97` | bl 0x00443460 | `CALL_TERMINATOR`
<a id="insn-00ac14d4"></a> `00ac14d4` | `97 6d 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ac0efc`](#insn-00ac0efc) 範囲 `[['00ac0efc', '00ac0f03']]`
  - `FALL_THROUGH` [`00ac0f00`](#insn-00ac0f00) → [`00ac0f04`](#insn-00ac0f04)
- ブロック [`00ac0f04`](#insn-00ac0f04) 範囲 `[['00ac0f04', '00ac0f07']]`
  - `FALL_THROUGH` [`00ac0f04`](#insn-00ac0f04) → [`00ac0f08`](#insn-00ac0f08)
- ブロック [`00ac0f08`](#insn-00ac0f08) 範囲 `[['00ac0f08', '00ac0f0b']]`
  - `FALL_THROUGH` [`00ac0f08`](#insn-00ac0f08) → [`00ac0f0c`](#insn-00ac0f0c)
- ブロック [`00ac0f0c`](#insn-00ac0f0c) 範囲 `[['00ac0f0c', '00ac0f53']]`
  - `CONDITIONAL_JUMP` [`00ac0f50`](#insn-00ac0f50) → [`00ac0f88`](#insn-00ac0f88)
  - `FALL_THROUGH` [`00ac0f50`](#insn-00ac0f50) → [`00ac0f54`](#insn-00ac0f54)
- ブロック [`00ac0f54`](#insn-00ac0f54) 範囲 `[['00ac0f54', '00ac0f57']]`
  - `CONDITIONAL_JUMP` [`00ac0f54`](#insn-00ac0f54) → [`00ac0fa4`](#insn-00ac0fa4)
  - `FALL_THROUGH` [`00ac0f54`](#insn-00ac0f54) → [`00ac0f58`](#insn-00ac0f58)
- ブロック [`00ac0f58`](#insn-00ac0f58) 範囲 `[['00ac0f58', '00ac0f5b']]`
  - `FALL_THROUGH` [`00ac0f58`](#insn-00ac0f58) → [`00ac0f5c`](#insn-00ac0f5c)
- ブロック [`00ac0f5c`](#insn-00ac0f5c) 範囲 `[['00ac0f5c', '00ac0f5f']]`
  - `CONDITIONAL_JUMP` [`00ac0f5c`](#insn-00ac0f5c) → [`00ac10ec`](#insn-00ac10ec)
  - `FALL_THROUGH` [`00ac0f5c`](#insn-00ac0f5c) → [`00ac0f60`](#insn-00ac0f60)
- ブロック [`00ac0f60`](#insn-00ac0f60) 範囲 `[['00ac0f60', '00ac0f6f']]`
  - `CONDITIONAL_JUMP` [`00ac0f6c`](#insn-00ac0f6c) → [`00ac0fcc`](#insn-00ac0fcc)
  - `FALL_THROUGH` [`00ac0f6c`](#insn-00ac0f6c) → [`00ac0f70`](#insn-00ac0f70)
- ブロック [`00ac0f70`](#insn-00ac0f70) 範囲 `[['00ac0f70', '00ac0f73']]`
  - `CONDITIONAL_JUMP` [`00ac0f70`](#insn-00ac0f70) → [`00ac0ff0`](#insn-00ac0ff0)
  - `FALL_THROUGH` [`00ac0f70`](#insn-00ac0f70) → [`00ac0f74`](#insn-00ac0f74)
- ブロック [`00ac0f74`](#insn-00ac0f74) 範囲 `[['00ac0f74', '00ac0f7b']]`
  - `CONDITIONAL_JUMP` [`00ac0f78`](#insn-00ac0f78) → [`00ac1024`](#insn-00ac1024)
  - `FALL_THROUGH` [`00ac0f78`](#insn-00ac0f78) → [`00ac0f7c`](#insn-00ac0f7c)
- ブロック [`00ac0f7c`](#insn-00ac0f7c) 範囲 `[['00ac0f7c', '00ac0f87']]`
  - `UNCONDITIONAL_JUMP` [`00ac0f84`](#insn-00ac0f84) → [`00ac0fe4`](#insn-00ac0fe4)
- ブロック [`00ac0f88`](#insn-00ac0f88) 範囲 `[['00ac0f88', '00ac0f8f']]`
  - `CONDITIONAL_JUMP` [`00ac0f8c`](#insn-00ac0f8c) → [`00ac0fb8`](#insn-00ac0fb8)
  - `FALL_THROUGH` [`00ac0f8c`](#insn-00ac0f8c) → [`00ac0f90`](#insn-00ac0f90)
- ブロック [`00ac0f90`](#insn-00ac0f90) 範囲 `[['00ac0f90', '00ac0f97']]`
  - `CONDITIONAL_JUMP` [`00ac0f94`](#insn-00ac0f94) → [`00ac10ec`](#insn-00ac10ec)
  - `FALL_THROUGH` [`00ac0f94`](#insn-00ac0f94) → [`00ac0f98`](#insn-00ac0f98)
- ブロック [`00ac0f98`](#insn-00ac0f98) 範囲 `[['00ac0f98', '00ac0fa3']]`
  - `UNCONDITIONAL_JUMP` [`00ac0fa0`](#insn-00ac0fa0) → [`00ac0fac`](#insn-00ac0fac)
- ブロック [`00ac0fa4`](#insn-00ac0fa4) 範囲 `[['00ac0fa4', '00ac0fab']]`
  - `FALL_THROUGH` [`00ac0fa8`](#insn-00ac0fa8) → [`00ac0fac`](#insn-00ac0fac)
- ブロック [`00ac0fac`](#insn-00ac0fac) 範囲 `[['00ac0fac', '00ac0fb7']]`
  - `UNCONDITIONAL_JUMP` [`00ac0fb4`](#insn-00ac0fb4) → [`00ac100c`](#insn-00ac100c)
- ブロック [`00ac0fb8`](#insn-00ac0fb8) 範囲 `[['00ac0fb8', '00ac0fcb']]`
  - `UNCONDITIONAL_JUMP` [`00ac0fc8`](#insn-00ac0fc8) → [`00ac100c`](#insn-00ac100c)
- ブロック [`00ac0fcc`](#insn-00ac0fcc) 範囲 `[['00ac0fcc', '00ac0fd3']]`
  - `CONDITIONAL_JUMP` [`00ac0fd0`](#insn-00ac0fd0) → [`00ac0ffc`](#insn-00ac0ffc)
  - `FALL_THROUGH` [`00ac0fd0`](#insn-00ac0fd0) → [`00ac0fd4`](#insn-00ac0fd4)
- ブロック [`00ac0fd4`](#insn-00ac0fd4) 範囲 `[['00ac0fd4', '00ac0fdb']]`
  - `CONDITIONAL_JUMP` [`00ac0fd8`](#insn-00ac0fd8) → [`00ac1024`](#insn-00ac1024)
  - `FALL_THROUGH` [`00ac0fd8`](#insn-00ac0fd8) → [`00ac0fdc`](#insn-00ac0fdc)
- ブロック [`00ac0fdc`](#insn-00ac0fdc) 範囲 `[['00ac0fdc', '00ac0fe3']]`
  - `FALL_THROUGH` [`00ac0fe0`](#insn-00ac0fe0) → [`00ac0fe4`](#insn-00ac0fe4)
- ブロック [`00ac0fe4`](#insn-00ac0fe4) 範囲 `[['00ac0fe4', '00ac0fef']]`
  - `UNCONDITIONAL_JUMP` [`00ac0fec`](#insn-00ac0fec) → [`00ac100c`](#insn-00ac100c)
- ブロック [`00ac0ff0`](#insn-00ac0ff0) 範囲 `[['00ac0ff0', '00ac0ffb']]`
  - `UNCONDITIONAL_JUMP` [`00ac0ff8`](#insn-00ac0ff8) → [`00ac0fac`](#insn-00ac0fac)
- ブロック [`00ac0ffc`](#insn-00ac0ffc) 範囲 `[['00ac0ffc', '00ac100b']]`
  - `FALL_THROUGH` [`00ac1008`](#insn-00ac1008) → [`00ac100c`](#insn-00ac100c)
- ブロック [`00ac100c`](#insn-00ac100c) 範囲 `[['00ac100c', '00ac101f']]`
  - `FALL_THROUGH` [`00ac101c`](#insn-00ac101c) → [`00ac1020`](#insn-00ac1020)
- ブロック [`00ac1020`](#insn-00ac1020) 範囲 `[['00ac1020', '00ac1023']]`
  - `FALL_THROUGH` [`00ac1020`](#insn-00ac1020) → [`00ac1024`](#insn-00ac1024)
- ブロック [`00ac1024`](#insn-00ac1024) 範囲 `[['00ac1024', '00ac1027']]`
  - `FALL_THROUGH` [`00ac1024`](#insn-00ac1024) → [`00ac1028`](#insn-00ac1028)
- ブロック [`00ac1028`](#insn-00ac1028) 範囲 `[['00ac1028', '00ac1033']]`
  - `CONDITIONAL_JUMP` [`00ac1030`](#insn-00ac1030) → [`00ac1044`](#insn-00ac1044)
  - `FALL_THROUGH` [`00ac1030`](#insn-00ac1030) → [`00ac1034`](#insn-00ac1034)
- ブロック [`00ac1034`](#insn-00ac1034) 範囲 `[['00ac1034', '00ac103f']]`
  - `CONDITIONAL_JUMP` [`00ac103c`](#insn-00ac103c) → [`00ac1028`](#insn-00ac1028)
  - `FALL_THROUGH` [`00ac103c`](#insn-00ac103c) → [`00ac1040`](#insn-00ac1040)
- ブロック [`00ac1040`](#insn-00ac1040) 範囲 `[['00ac1040', '00ac1043']]`
  - `FALL_THROUGH` [`00ac1040`](#insn-00ac1040) → [`00ac1044`](#insn-00ac1044)
- ブロック [`00ac1044`](#insn-00ac1044) 範囲 `[['00ac1044', '00ac104b']]`
  - `CONDITIONAL_JUMP` [`00ac1048`](#insn-00ac1048) → [`00ac10e8`](#insn-00ac10e8)
  - `FALL_THROUGH` [`00ac1048`](#insn-00ac1048) → [`00ac104c`](#insn-00ac104c)
- ブロック [`00ac104c`](#insn-00ac104c) 範囲 `[['00ac104c', '00ac1057']]`
  - `CONDITIONAL_JUMP` [`00ac1054`](#insn-00ac1054) → [`00ac1080`](#insn-00ac1080)
  - `FALL_THROUGH` [`00ac1054`](#insn-00ac1054) → [`00ac1058`](#insn-00ac1058)
- ブロック [`00ac1058`](#insn-00ac1058) 範囲 `[['00ac1058', '00ac105b']]`
  - `CONDITIONAL_JUMP` [`00ac1058`](#insn-00ac1058) → [`00ac1128`](#insn-00ac1128)
  - `FALL_THROUGH` [`00ac1058`](#insn-00ac1058) → [`00ac105c`](#insn-00ac105c)
- ブロック [`00ac105c`](#insn-00ac105c) 範囲 `[['00ac105c', '00ac1063']]`
  - `CONDITIONAL_JUMP` [`00ac1060`](#insn-00ac1060) → [`00ac10e8`](#insn-00ac10e8)
  - `FALL_THROUGH` [`00ac1060`](#insn-00ac1060) → [`00ac1064`](#insn-00ac1064)
- ブロック [`00ac1064`](#insn-00ac1064) 範囲 `[['00ac1064', '00ac1067']]`
  - `FALL_THROUGH` [`00ac1064`](#insn-00ac1064) → [`00ac1068`](#insn-00ac1068)
- ブロック [`00ac1068`](#insn-00ac1068) 範囲 `[['00ac1068', '00ac107f']]`
  - `UNCONDITIONAL_JUMP` [`00ac107c`](#insn-00ac107c) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac1080`](#insn-00ac1080) 範囲 `[['00ac1080', '00ac1087']]`
  - `CONDITIONAL_JUMP` [`00ac1084`](#insn-00ac1084) → [`00ac129c`](#insn-00ac129c)
  - `FALL_THROUGH` [`00ac1084`](#insn-00ac1084) → [`00ac1088`](#insn-00ac1088)
- ブロック [`00ac1088`](#insn-00ac1088) 範囲 `[['00ac1088', '00ac108f']]`
  - `CONDITIONAL_JUMP` [`00ac108c`](#insn-00ac108c) → [`00ac10e8`](#insn-00ac10e8)
  - `FALL_THROUGH` [`00ac108c`](#insn-00ac108c) → [`00ac1090`](#insn-00ac1090)
- ブロック [`00ac1090`](#insn-00ac1090) 範囲 `[['00ac1090', '00ac109b']]`
  - `CONDITIONAL_JUMP` [`00ac1098`](#insn-00ac1098) → [`00ac12ac`](#insn-00ac12ac)
  - `FALL_THROUGH` [`00ac1098`](#insn-00ac1098) → [`00ac109c`](#insn-00ac109c)
- ブロック [`00ac109c`](#insn-00ac109c) 範囲 `[['00ac109c', '00ac10a3']]`
  - `FALL_THROUGH` [`00ac10a0`](#insn-00ac10a0) → [`00ac10a4`](#insn-00ac10a4)
- ブロック [`00ac10a4`](#insn-00ac10a4) 範囲 `[['00ac10a4', '00ac10ab']]`
  - `FALL_THROUGH` [`00ac10a8`](#insn-00ac10a8) → [`00ac10ac`](#insn-00ac10ac)
- ブロック [`00ac10ac`](#insn-00ac10ac) 範囲 `[['00ac10ac', '00ac10cf']]`
  - `CONDITIONAL_JUMP` [`00ac10cc`](#insn-00ac10cc) → [`00ac10ec`](#insn-00ac10ec)
  - `FALL_THROUGH` [`00ac10cc`](#insn-00ac10cc) → [`00ac10d0`](#insn-00ac10d0)
- ブロック [`00ac10d0`](#insn-00ac10d0) 範囲 `[['00ac10d0', '00ac10e3']]`
  - `CONDITIONAL_JUMP` [`00ac10e0`](#insn-00ac10e0) → [`00ac10a4`](#insn-00ac10a4)
  - `FALL_THROUGH` [`00ac10e0`](#insn-00ac10e0) → [`00ac10e4`](#insn-00ac10e4)
- ブロック [`00ac10e4`](#insn-00ac10e4) 範囲 `[['00ac10e4', '00ac10e7']]`
  - `UNCONDITIONAL_JUMP` [`00ac10e4`](#insn-00ac10e4) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac10e8`](#insn-00ac10e8) 範囲 `[['00ac10e8', '00ac10eb']]`
  - `FALL_THROUGH` [`00ac10e8`](#insn-00ac10e8) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac10ec`](#insn-00ac10ec) 範囲 `[['00ac10ec', '00ac10ef']]`
  - `FALL_THROUGH` [`00ac10ec`](#insn-00ac10ec) → [`00ac10f0`](#insn-00ac10f0)
- ブロック [`00ac10f0`](#insn-00ac10f0) 範囲 `[['00ac10f0', '00ac1103']]`
  - `CONDITIONAL_JUMP` [`00ac1100`](#insn-00ac1100) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac1100`](#insn-00ac1100) → [`00ac1104`](#insn-00ac1104)
- ブロック [`00ac1104`](#insn-00ac1104) 範囲 `[['00ac1104', '00ac1127']]`
- ブロック [`00ac1128`](#insn-00ac1128) 範囲 `[['00ac1128', '00ac1133']]`
  - `FALL_THROUGH` [`00ac1130`](#insn-00ac1130) → [`00ac1134`](#insn-00ac1134)
- ブロック [`00ac1134`](#insn-00ac1134) 範囲 `[['00ac1134', '00ac113f']]`
  - `CONDITIONAL_JUMP` [`00ac113c`](#insn-00ac113c) → [`00ac12ac`](#insn-00ac12ac)
  - `FALL_THROUGH` [`00ac113c`](#insn-00ac113c) → [`00ac1140`](#insn-00ac1140)
- ブロック [`00ac1140`](#insn-00ac1140) 範囲 `[['00ac1140', '00ac114b']]`
  - `UNCONDITIONAL_JUMP` [`00ac1148`](#insn-00ac1148) → [`00ac1168`](#insn-00ac1168)
- ブロック [`00ac114c`](#insn-00ac114c) 範囲 `[['00ac114c', '00ac114f']]`
  - `FALL_THROUGH` [`00ac114c`](#insn-00ac114c) → [`00ac1150`](#insn-00ac1150)
- ブロック [`00ac1150`](#insn-00ac1150) 範囲 `[['00ac1150', '00ac1163']]`
  - `FALL_THROUGH` [`00ac1160`](#insn-00ac1160) → [`00ac1164`](#insn-00ac1164)
- ブロック [`00ac1164`](#insn-00ac1164) 範囲 `[['00ac1164', '00ac1167']]`
  - `CONDITIONAL_JUMP` [`00ac1164`](#insn-00ac1164) → [`00ac12b4`](#insn-00ac12b4)
  - `FALL_THROUGH` [`00ac1164`](#insn-00ac1164) → [`00ac1168`](#insn-00ac1168)
- ブロック [`00ac1168`](#insn-00ac1168) 範囲 `[['00ac1168', '00ac1173']]`
  - `CONDITIONAL_JUMP` [`00ac1170`](#insn-00ac1170) → [`00ac11d4`](#insn-00ac11d4)
  - `FALL_THROUGH` [`00ac1170`](#insn-00ac1170) → [`00ac1174`](#insn-00ac1174)
- ブロック [`00ac1174`](#insn-00ac1174) 範囲 `[['00ac1174', '00ac117f']]`
  - `FALL_THROUGH` [`00ac117c`](#insn-00ac117c) → [`00ac1180`](#insn-00ac1180)
- ブロック [`00ac1180`](#insn-00ac1180) 範囲 `[['00ac1180', '00ac1183']]`
  - `FALL_THROUGH` [`00ac1180`](#insn-00ac1180) → [`00ac1184`](#insn-00ac1184)
- ブロック [`00ac1184`](#insn-00ac1184) 範囲 `[['00ac1184', '00ac1187']]`
  - `CONDITIONAL_JUMP` [`00ac1184`](#insn-00ac1184) → [`00ac11ac`](#insn-00ac11ac)
  - `FALL_THROUGH` [`00ac1184`](#insn-00ac1184) → [`00ac1188`](#insn-00ac1188)
- ブロック [`00ac1188`](#insn-00ac1188) 範囲 `[['00ac1188', '00ac119b']]`
  - `FALL_THROUGH` [`00ac1198`](#insn-00ac1198) → [`00ac119c`](#insn-00ac119c)
- ブロック [`00ac119c`](#insn-00ac119c) 範囲 `[['00ac119c', '00ac119f']]`
  - `FALL_THROUGH` [`00ac119c`](#insn-00ac119c) → [`00ac11a0`](#insn-00ac11a0)
- ブロック [`00ac11a0`](#insn-00ac11a0) 範囲 `[['00ac11a0', '00ac11a3']]`
  - `FALL_THROUGH` [`00ac11a0`](#insn-00ac11a0) → [`00ac11a4`](#insn-00ac11a4)
- ブロック [`00ac11a4`](#insn-00ac11a4) 範囲 `[['00ac11a4', '00ac11a7']]`
  - `FALL_THROUGH` [`00ac11a4`](#insn-00ac11a4) → [`00ac11a8`](#insn-00ac11a8)
- ブロック [`00ac11a8`](#insn-00ac11a8) 範囲 `[['00ac11a8', '00ac11ab']]`
  - `UNCONDITIONAL_JUMP` [`00ac11a8`](#insn-00ac11a8) → [`00ac11d4`](#insn-00ac11d4)
- ブロック [`00ac11ac`](#insn-00ac11ac) 範囲 `[['00ac11ac', '00ac11af']]`
  - `FALL_THROUGH` [`00ac11ac`](#insn-00ac11ac) → [`00ac11b0`](#insn-00ac11b0)
- ブロック [`00ac11b0`](#insn-00ac11b0) 範囲 `[['00ac11b0', '00ac11c7']]`
  - `CONDITIONAL_JUMP` [`00ac11c4`](#insn-00ac11c4) → [`00ac11d4`](#insn-00ac11d4)
  - `FALL_THROUGH` [`00ac11c4`](#insn-00ac11c4) → [`00ac11c8`](#insn-00ac11c8)
- ブロック [`00ac11c8`](#insn-00ac11c8) 範囲 `[['00ac11c8', '00ac11cb']]`
  - `FALL_THROUGH` [`00ac11c8`](#insn-00ac11c8) → [`00ac11cc`](#insn-00ac11cc)
- ブロック [`00ac11cc`](#insn-00ac11cc) 範囲 `[['00ac11cc', '00ac11cf']]`
  - `FALL_THROUGH` [`00ac11cc`](#insn-00ac11cc) → [`00ac11d0`](#insn-00ac11d0)
- ブロック [`00ac11d0`](#insn-00ac11d0) 範囲 `[['00ac11d0', '00ac11d3']]`
  - `FALL_THROUGH` [`00ac11d0`](#insn-00ac11d0) → [`00ac11d4`](#insn-00ac11d4)
- ブロック [`00ac11d4`](#insn-00ac11d4) 範囲 `[['00ac11d4', '00ac11df']]`
  - `CONDITIONAL_JUMP` [`00ac11dc`](#insn-00ac11dc) → [`00ac13d4`](#insn-00ac13d4)
  - `FALL_THROUGH` [`00ac11dc`](#insn-00ac11dc) → [`00ac11e0`](#insn-00ac11e0)
- ブロック [`00ac11e0`](#insn-00ac11e0) 範囲 `[['00ac11e0', '00ac11ef']]`
  - `CONDITIONAL_JUMP` [`00ac11ec`](#insn-00ac11ec) → [`00ac13b8`](#insn-00ac13b8)
  - `FALL_THROUGH` [`00ac11ec`](#insn-00ac11ec) → [`00ac11f0`](#insn-00ac11f0)
- ブロック [`00ac11f0`](#insn-00ac11f0) 範囲 `[['00ac11f0', '00ac1203']]`
  - `CONDITIONAL_JUMP` [`00ac1200`](#insn-00ac1200) → [`00ac114c`](#insn-00ac114c)
  - `FALL_THROUGH` [`00ac1200`](#insn-00ac1200) → [`00ac1204`](#insn-00ac1204)
- ブロック [`00ac1204`](#insn-00ac1204) 範囲 `[['00ac1204', '00ac121f']]`
  - `CONDITIONAL_JUMP` [`00ac121c`](#insn-00ac121c) → [`00ac1408`](#insn-00ac1408)
  - `FALL_THROUGH` [`00ac121c`](#insn-00ac121c) → [`00ac1220`](#insn-00ac1220)
- ブロック [`00ac1220`](#insn-00ac1220) 範囲 `[['00ac1220', '00ac1243']]`
  - `CONDITIONAL_JUMP` [`00ac1240`](#insn-00ac1240) → [`00ac1264`](#insn-00ac1264)
  - `FALL_THROUGH` [`00ac1240`](#insn-00ac1240) → [`00ac1244`](#insn-00ac1244)
- ブロック [`00ac1244`](#insn-00ac1244) 範囲 `[['00ac1244', '00ac124b']]`
  - `CONDITIONAL_JUMP` [`00ac1248`](#insn-00ac1248) → [`00ac1424`](#insn-00ac1424)
  - `FALL_THROUGH` [`00ac1248`](#insn-00ac1248) → [`00ac124c`](#insn-00ac124c)
- ブロック [`00ac124c`](#insn-00ac124c) 範囲 `[['00ac124c', '00ac1263']]`
  - `UNCONDITIONAL_JUMP` [`00ac1260`](#insn-00ac1260) → [`00ac1268`](#insn-00ac1268)
- ブロック [`00ac1264`](#insn-00ac1264) 範囲 `[['00ac1264', '00ac1267']]`
  - `FALL_THROUGH` [`00ac1264`](#insn-00ac1264) → [`00ac1268`](#insn-00ac1268)
- ブロック [`00ac1268`](#insn-00ac1268) 範囲 `[['00ac1268', '00ac128f']]`
  - `CONDITIONAL_JUMP` [`00ac128c`](#insn-00ac128c) → [`00ac1150`](#insn-00ac1150)
  - `FALL_THROUGH` [`00ac128c`](#insn-00ac128c) → [`00ac1290`](#insn-00ac1290)
- ブロック [`00ac1290`](#insn-00ac1290) 範囲 `[['00ac1290', '00ac129b']]`
  - `UNCONDITIONAL_JUMP` [`00ac1298`](#insn-00ac1298) → [`00ac1150`](#insn-00ac1150)
- ブロック [`00ac129c`](#insn-00ac129c) 範囲 `[['00ac129c', '00ac12ab']]`
  - `UNCONDITIONAL_JUMP` [`00ac12a8`](#insn-00ac12a8) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac12ac`](#insn-00ac12ac) 範囲 `[['00ac12ac', '00ac12b3']]`
  - `UNCONDITIONAL_JUMP` [`00ac12b0`](#insn-00ac12b0) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac12b4`](#insn-00ac12b4) 範囲 `[['00ac12b4', '00ac12bf']]`
  - `CONDITIONAL_JUMP` [`00ac12bc`](#insn-00ac12bc) → [`00ac1364`](#insn-00ac1364)
  - `FALL_THROUGH` [`00ac12bc`](#insn-00ac12bc) → [`00ac12c0`](#insn-00ac12c0)
- ブロック [`00ac12c0`](#insn-00ac12c0) 範囲 `[['00ac12c0', '00ac12d3']]`
  - `FALL_THROUGH` [`00ac12d0`](#insn-00ac12d0) → [`00ac12d4`](#insn-00ac12d4)
- ブロック [`00ac12d4`](#insn-00ac12d4) 範囲 `[['00ac12d4', '00ac12e7']]`
  - `CONDITIONAL_JUMP` [`00ac12e4`](#insn-00ac12e4) → [`00ac13f0`](#insn-00ac13f0)
  - `FALL_THROUGH` [`00ac12e4`](#insn-00ac12e4) → [`00ac12e8`](#insn-00ac12e8)
- ブロック [`00ac12e8`](#insn-00ac12e8) 範囲 `[['00ac12e8', '00ac12f7']]`
  - `CONDITIONAL_JUMP` [`00ac12f4`](#insn-00ac12f4) → [`00ac1354`](#insn-00ac1354)
  - `FALL_THROUGH` [`00ac12f4`](#insn-00ac12f4) → [`00ac12f8`](#insn-00ac12f8)
- ブロック [`00ac12f8`](#insn-00ac12f8) 範囲 `[['00ac12f8', '00ac12fb']]`
  - `FALL_THROUGH` [`00ac12f8`](#insn-00ac12f8) → [`00ac12fc`](#insn-00ac12fc)
- ブロック [`00ac12fc`](#insn-00ac12fc) 範囲 `[['00ac12fc', '00ac131f']]`
  - `CONDITIONAL_JUMP` [`00ac131c`](#insn-00ac131c) → [`00ac1344`](#insn-00ac1344)
  - `FALL_THROUGH` [`00ac131c`](#insn-00ac131c) → [`00ac1320`](#insn-00ac1320)
- ブロック [`00ac1320`](#insn-00ac1320) 範囲 `[['00ac1320', '00ac1327']]`
  - `CONDITIONAL_JUMP` [`00ac1324`](#insn-00ac1324) → [`00ac13f0`](#insn-00ac13f0)
  - `FALL_THROUGH` [`00ac1324`](#insn-00ac1324) → [`00ac1328`](#insn-00ac1328)
- ブロック [`00ac1328`](#insn-00ac1328) 範囲 `[['00ac1328', '00ac133f']]`
  - `CONDITIONAL_JUMP` [`00ac133c`](#insn-00ac133c) → [`00ac12fc`](#insn-00ac12fc)
  - `FALL_THROUGH` [`00ac133c`](#insn-00ac133c) → [`00ac1340`](#insn-00ac1340)
- ブロック [`00ac1340`](#insn-00ac1340) 範囲 `[['00ac1340', '00ac1343']]`
  - `UNCONDITIONAL_JUMP` [`00ac1340`](#insn-00ac1340) → [`00ac1354`](#insn-00ac1354)
- ブロック [`00ac1344`](#insn-00ac1344) 範囲 `[['00ac1344', '00ac134f']]`
  - `CONDITIONAL_JUMP` [`00ac134c`](#insn-00ac134c) → [`00ac12d4`](#insn-00ac12d4)
  - `FALL_THROUGH` [`00ac134c`](#insn-00ac134c) → [`00ac1350`](#insn-00ac1350)
- ブロック [`00ac1350`](#insn-00ac1350) 範囲 `[['00ac1350', '00ac1353']]`
  - `UNCONDITIONAL_JUMP` [`00ac1350`](#insn-00ac1350) → [`00ac136c`](#insn-00ac136c)
- ブロック [`00ac1354`](#insn-00ac1354) 範囲 `[['00ac1354', '00ac135f']]`
  - `CONDITIONAL_JUMP` [`00ac135c`](#insn-00ac135c) → [`00ac137c`](#insn-00ac137c)
  - `FALL_THROUGH` [`00ac135c`](#insn-00ac135c) → [`00ac1360`](#insn-00ac1360)
- ブロック [`00ac1360`](#insn-00ac1360) 範囲 `[['00ac1360', '00ac1363']]`
  - `UNCONDITIONAL_JUMP` [`00ac1360`](#insn-00ac1360) → [`00ac13ac`](#insn-00ac13ac)
- ブロック [`00ac1364`](#insn-00ac1364) 範囲 `[['00ac1364', '00ac136b']]`
  - `FALL_THROUGH` [`00ac1368`](#insn-00ac1368) → [`00ac136c`](#insn-00ac136c)
- ブロック [`00ac136c`](#insn-00ac136c) 範囲 `[['00ac136c', '00ac1373']]`
  - `CONDITIONAL_JUMP` [`00ac1370`](#insn-00ac1370) → [`00ac10ec`](#insn-00ac10ec)
  - `FALL_THROUGH` [`00ac1370`](#insn-00ac1370) → [`00ac1374`](#insn-00ac1374)
- ブロック [`00ac1374`](#insn-00ac1374) 範囲 `[['00ac1374', '00ac137b']]`
  - `CONDITIONAL_JUMP` [`00ac1378`](#insn-00ac1378) → [`00ac13ac`](#insn-00ac13ac)
  - `FALL_THROUGH` [`00ac1378`](#insn-00ac1378) → [`00ac137c`](#insn-00ac137c)
- ブロック [`00ac137c`](#insn-00ac137c) 範囲 `[['00ac137c', '00ac1383']]`
  - `UNCONDITIONAL_JUMP` [`00ac1380`](#insn-00ac1380) → [`00ac1390`](#insn-00ac1390)
- ブロック [`00ac1384`](#insn-00ac1384) 範囲 `[['00ac1384', '00ac138f']]`
  - `CONDITIONAL_JUMP` [`00ac138c`](#insn-00ac138c) → [`00ac13a8`](#insn-00ac13a8)
  - `FALL_THROUGH` [`00ac138c`](#insn-00ac138c) → [`00ac1390`](#insn-00ac1390)
- ブロック [`00ac1390`](#insn-00ac1390) 範囲 `[['00ac1390', '00ac1397']]`
  - `CONDITIONAL_JUMP` [`00ac1394`](#insn-00ac1394) → [`00ac1384`](#insn-00ac1384)
  - `FALL_THROUGH` [`00ac1394`](#insn-00ac1394) → [`00ac1398`](#insn-00ac1398)
- ブロック [`00ac1398`](#insn-00ac1398) 範囲 `[['00ac1398', '00ac13a7']]`
  - `UNCONDITIONAL_JUMP` [`00ac13a4`](#insn-00ac13a4) → [`00ac1384`](#insn-00ac1384)
- ブロック [`00ac13a8`](#insn-00ac13a8) 範囲 `[['00ac13a8', '00ac13ab']]`
  - `FALL_THROUGH` [`00ac13a8`](#insn-00ac13a8) → [`00ac13ac`](#insn-00ac13ac)
- ブロック [`00ac13ac`](#insn-00ac13ac) 範囲 `[['00ac13ac', '00ac13b7']]`
  - `UNCONDITIONAL_JUMP` [`00ac13b4`](#insn-00ac13b4) → [`00ac10ec`](#insn-00ac10ec)
- ブロック [`00ac13b8`](#insn-00ac13b8) 範囲 `[['00ac13b8', '00ac13cb']]`
  - `CONDITIONAL_JUMP` [`00ac13c8`](#insn-00ac13c8) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac13c8`](#insn-00ac13c8) → [`00ac13cc`](#insn-00ac13cc)
- ブロック [`00ac13cc`](#insn-00ac13cc) 範囲 `[['00ac13cc', '00ac13d3']]`
- ブロック [`00ac13d4`](#insn-00ac13d4) 範囲 `[['00ac13d4', '00ac13e7']]`
  - `CONDITIONAL_JUMP` [`00ac13e4`](#insn-00ac13e4) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac13e4`](#insn-00ac13e4) → [`00ac13e8`](#insn-00ac13e8)
- ブロック [`00ac13e8`](#insn-00ac13e8) 範囲 `[['00ac13e8', '00ac13ef']]`
  - `FALL_THROUGH` [`00ac13ec`](#insn-00ac13ec) → [`00ac13f0`](#insn-00ac13f0)
- ブロック [`00ac13f0`](#insn-00ac13f0) 範囲 `[['00ac13f0', '00ac13ff']]`
  - `CONDITIONAL_JUMP` [`00ac13fc`](#insn-00ac13fc) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac13fc`](#insn-00ac13fc) → [`00ac1400`](#insn-00ac1400)
- ブロック [`00ac1400`](#insn-00ac1400) 範囲 `[['00ac1400', '00ac1407']]`
  - `FALL_THROUGH` [`00ac1404`](#insn-00ac1404) → [`00ac1408`](#insn-00ac1408)
- ブロック [`00ac1408`](#insn-00ac1408) 範囲 `[['00ac1408', '00ac141b']]`
  - `CONDITIONAL_JUMP` [`00ac1418`](#insn-00ac1418) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac1418`](#insn-00ac1418) → [`00ac141c`](#insn-00ac141c)
- ブロック [`00ac141c`](#insn-00ac141c) 範囲 `[['00ac141c', '00ac1423']]`
- ブロック [`00ac1424`](#insn-00ac1424) 範囲 `[['00ac1424', '00ac1437']]`
  - `CONDITIONAL_JUMP` [`00ac1434`](#insn-00ac1434) → [`00ac14d4`](#insn-00ac14d4)
  - `FALL_THROUGH` [`00ac1434`](#insn-00ac1434) → [`00ac1438`](#insn-00ac1438)
- ブロック [`00ac1438`](#insn-00ac1438) 範囲 `[['00ac1438', '00ac143b']]`
- ブロック [`00ac14d4`](#insn-00ac14d4) 範囲 `[['00ac14d4', '00ac14d7']]`

## 命令位置別の参照

- [`00ac0f00`](#insn-00ac0f00) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f04`](#insn-00ac0f04) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f08`](#insn-00ac0f08) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f0c`](#insn-00ac0f0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f10`](#insn-00ac0f10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f14`](#insn-00ac0f14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f30`](#insn-00ac0f30) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f38`](#insn-00ac0f38) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f50`](#insn-00ac0f50) → [`00ac0f88`](#insn-00ac0f88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f54`](#insn-00ac0f54) → [`00ac0fa4`](#insn-00ac0fa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f5c`](#insn-00ac0f5c) → [`00ac10ec`](#insn-00ac10ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f6c`](#insn-00ac0f6c) → [`00ac0fcc`](#insn-00ac0fcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f70`](#insn-00ac0f70) → [`00ac0ff0`](#insn-00ac0ff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f78`](#insn-00ac0f78) → [`00ac1024`](#insn-00ac1024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f80`](#insn-00ac0f80) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f84`](#insn-00ac0f84) → [`00ac0fe4`](#insn-00ac0fe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f8c`](#insn-00ac0f8c) → [`00ac0fb8`](#insn-00ac0fb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f94`](#insn-00ac0f94) → [`00ac10ec`](#insn-00ac10ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0f9c`](#insn-00ac0f9c) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fa0`](#insn-00ac0fa0) → [`00ac0fac`](#insn-00ac0fac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fa8`](#insn-00ac0fa8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fb4`](#insn-00ac0fb4) → [`00ac100c`](#insn-00ac100c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fbc`](#insn-00ac0fbc) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fc8`](#insn-00ac0fc8) → [`00ac100c`](#insn-00ac100c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fd0`](#insn-00ac0fd0) → [`00ac0ffc`](#insn-00ac0ffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fd8`](#insn-00ac0fd8) → [`00ac1024`](#insn-00ac1024) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fe0`](#insn-00ac0fe0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0fec`](#insn-00ac0fec) → [`00ac100c`](#insn-00ac100c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac0ff4`](#insn-00ac0ff4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac0ff8`](#insn-00ac0ff8) → [`00ac0fac`](#insn-00ac0fac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1000`](#insn-00ac1000) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac101c`](#insn-00ac101c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac1030`](#insn-00ac1030) → [`00ac1044`](#insn-00ac1044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac103c`](#insn-00ac103c) → [`00ac1028`](#insn-00ac1028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1048`](#insn-00ac1048) → [`00ac10e8`](#insn-00ac10e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1054`](#insn-00ac1054) → [`00ac1080`](#insn-00ac1080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1058`](#insn-00ac1058) → [`00ac1128`](#insn-00ac1128) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1060`](#insn-00ac1060) → [`00ac10e8`](#insn-00ac10e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac106c`](#insn-00ac106c) → [`00ac1634`](../00ac1/00ac1634.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac1634` · 推定シンボル `None` · 推定型 `None`
- [`00ac107c`](#insn-00ac107c) → [`00ac10ec`](#insn-00ac10ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1084`](#insn-00ac1084) → [`00ac129c`](#insn-00ac129c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac108c`](#insn-00ac108c) → [`00ac10e8`](#insn-00ac10e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1098`](#insn-00ac1098) → [`00ac12ac`](#insn-00ac12ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac10b4`](#insn-00ac10b4) → [`00c5d0a0`](../00c5d/00c5d0a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d0a0` · 推定シンボル `None` · 推定型 `None`
- [`00ac10cc`](#insn-00ac10cc) → [`00ac10ec`](#insn-00ac10ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac10e0`](#insn-00ac10e0) → [`00ac10a4`](#insn-00ac10a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac10e4`](#insn-00ac10e4) → [`00ac10ec`](#insn-00ac10ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac10f0`](#insn-00ac10f0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac10f8`](#insn-00ac10f8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1100`](#insn-00ac1100) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1108`](#insn-00ac1108) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac110c`](#insn-00ac110c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1110`](#insn-00ac1110) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1114`](#insn-00ac1114) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1118`](#insn-00ac1118) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac111c`](#insn-00ac111c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac112c`](#insn-00ac112c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1134`](#insn-00ac1134) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac113c`](#insn-00ac113c) → [`00ac12ac`](#insn-00ac12ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1144`](#insn-00ac1144) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1148`](#insn-00ac1148) → [`00ac1168`](#insn-00ac1168) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1164`](#insn-00ac1164) → [`00ac12b4`](#insn-00ac12b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac116c`](#insn-00ac116c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1170`](#insn-00ac1170) → [`00ac11d4`](#insn-00ac11d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1174`](#insn-00ac1174) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1178`](#insn-00ac1178) → `Stack[-0xa0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac117c`](#insn-00ac117c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1184`](#insn-00ac1184) → [`00ac11ac`](#insn-00ac11ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1190`](#insn-00ac1190) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1198`](#insn-00ac1198) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11a4`](#insn-00ac11a4) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11a8`](#insn-00ac11a8) → [`00ac11d4`](#insn-00ac11d4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11b4`](#insn-00ac11b4) → [`0061811c`](../00618/0061811c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0061811c` · 推定シンボル `None` · 推定型 `None`
- [`00ac11bc`](#insn-00ac11bc) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11c0`](#insn-00ac11c0) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11c4`](#insn-00ac11c4) → [`00ac11d4`](#insn-00ac11d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11c8`](#insn-00ac11c8) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11cc`](#insn-00ac11cc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac11d0`](#insn-00ac11d0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11d4`](#insn-00ac11d4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11dc`](#insn-00ac11dc) → [`00ac13d4`](#insn-00ac13d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11ec`](#insn-00ac11ec) → [`00ac13b8`](#insn-00ac13b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac11f4`](#insn-00ac11f4) → [`0046ffe8`](../0046f/0046ffe8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ffe8` · 推定シンボル `None` · 推定型 `None`
- [`00ac1200`](#insn-00ac1200) → [`00ac114c`](#insn-00ac114c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac121c`](#insn-00ac121c) → [`00ac1408`](#insn-00ac1408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1240`](#insn-00ac1240) → [`00ac1264`](#insn-00ac1264) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1248`](#insn-00ac1248) → [`00ac1424`](#insn-00ac1424) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1254`](#insn-00ac1254) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00ac1260`](#insn-00ac1260) → [`00ac1268`](#insn-00ac1268) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1280`](#insn-00ac1280) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00ac128c`](#insn-00ac128c) → [`00ac1150`](#insn-00ac1150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1294`](#insn-00ac1294) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac1298`](#insn-00ac1298) → [`00ac1150`](#insn-00ac1150) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12a0`](#insn-00ac12a0) → [`0072b0ac`](../0072b/0072b0ac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0072b0ac` · 推定シンボル `None` · 推定型 `None`
- [`00ac12a8`](#insn-00ac12a8) → [`00ac10ec`](#insn-00ac10ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12b0`](#insn-00ac12b0) → [`00ac10ec`](#insn-00ac10ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12b4`](#insn-00ac12b4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12bc`](#insn-00ac12bc) → [`00ac1364`](#insn-00ac1364) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12c4`](#insn-00ac12c4) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12e4`](#insn-00ac12e4) → [`00ac13f0`](#insn-00ac13f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac12f4`](#insn-00ac12f4) → [`00ac1354`](#insn-00ac1354) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1304`](#insn-00ac1304) → [`00ac14d8`](../00ac1/00ac14d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ac14d8` · 推定シンボル `None` · 推定型 `None`
- [`00ac130c`](#insn-00ac130c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac131c`](#insn-00ac131c) → [`00ac1344`](#insn-00ac1344) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1324`](#insn-00ac1324) → [`00ac13f0`](#insn-00ac13f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac133c`](#insn-00ac133c) → [`00ac12fc`](#insn-00ac12fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1340`](#insn-00ac1340) → [`00ac1354`](#insn-00ac1354) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac134c`](#insn-00ac134c) → [`00ac12d4`](#insn-00ac12d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1350`](#insn-00ac1350) → [`00ac136c`](#insn-00ac136c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac135c`](#insn-00ac135c) → [`00ac137c`](#insn-00ac137c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1360`](#insn-00ac1360) → [`00ac13ac`](#insn-00ac13ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1364`](#insn-00ac1364) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1370`](#insn-00ac1370) → [`00ac10ec`](#insn-00ac10ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1378`](#insn-00ac1378) → [`00ac13ac`](#insn-00ac13ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1380`](#insn-00ac1380) → [`00ac1390`](#insn-00ac1390) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac138c`](#insn-00ac138c) → [`00ac13a8`](#insn-00ac13a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1394`](#insn-00ac1394) → [`00ac1384`](#insn-00ac1384) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13a0`](#insn-00ac13a0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac13a4`](#insn-00ac13a4) → [`00ac1384`](#insn-00ac1384) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13a8`](#insn-00ac13a8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13ac`](#insn-00ac13ac) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13b0`](#insn-00ac13b0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00ac13b4`](#insn-00ac13b4) → [`00ac10ec`](#insn-00ac10ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13b8`](#insn-00ac13b8) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13c0`](#insn-00ac13c0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13c8`](#insn-00ac13c8) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13cc`](#insn-00ac13cc) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13d0`](#insn-00ac13d0) → [`004a1990`](../004a1/004a1990.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004a1990` · 推定シンボル `None` · 推定型 `None`
- [`00ac13d4`](#insn-00ac13d4) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13dc`](#insn-00ac13dc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13e4`](#insn-00ac13e4) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13ec`](#insn-00ac13ec) → [`0080eb4c`](../0080e/0080eb4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0080eb4c` · 推定シンボル `None` · 推定型 `None`
- [`00ac13f4`](#insn-00ac13f4) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac13fc`](#insn-00ac13fc) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1404`](#insn-00ac1404) → [`0080eb4c`](../0080e/0080eb4c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0080eb4c` · 推定シンボル `None` · 推定型 `None`
- [`00ac1408`](#insn-00ac1408) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1410`](#insn-00ac1410) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1418`](#insn-00ac1418) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1420`](#insn-00ac1420) → [`00472de0`](../00472/00472de0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472de0` · 推定シンボル `None` · 推定型 `None`
- [`00ac1424`](#insn-00ac1424) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac142c`](#insn-00ac142c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1434`](#insn-00ac1434) → [`00ac14d4`](#insn-00ac14d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac1438`](#insn-00ac1438) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`
- [`00ac14d4`](#insn-00ac14d4) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ac0f00`](#insn-00ac0f00)

~~~json
{
  "source": "00ac0f00",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f04`](#insn-00ac0f04)

~~~json
{
  "source": "00ac0f04",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f08`](#insn-00ac0f08)

~~~json
{
  "source": "00ac0f08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f0c`](#insn-00ac0f0c)

~~~json
{
  "source": "00ac0f0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f10`](#insn-00ac0f10)

~~~json
{
  "source": "00ac0f10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f14`](#insn-00ac0f14)

~~~json
{
  "source": "00ac0f14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f30`](#insn-00ac0f30)

~~~json
{
  "source": "00ac0f30",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f38`](#insn-00ac0f38)

~~~json
{
  "source": "00ac0f38",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0f50`](#insn-00ac0f50)

~~~json
{
  "source": "00ac0f50",
  "target": "00ac0f88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f54`](#insn-00ac0f54)

~~~json
{
  "source": "00ac0f54",
  "target": "00ac0fa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f5c`](#insn-00ac0f5c)

~~~json
{
  "source": "00ac0f5c",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f6c`](#insn-00ac0f6c)

~~~json
{
  "source": "00ac0f6c",
  "target": "00ac0fcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f70`](#insn-00ac0f70)

~~~json
{
  "source": "00ac0f70",
  "target": "00ac0ff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f78`](#insn-00ac0f78)

~~~json
{
  "source": "00ac0f78",
  "target": "00ac1024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f80`](#insn-00ac0f80)

~~~json
{
  "source": "00ac0f80",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0f84`](#insn-00ac0f84)

~~~json
{
  "source": "00ac0f84",
  "target": "00ac0fe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f8c`](#insn-00ac0f8c)

~~~json
{
  "source": "00ac0f8c",
  "target": "00ac0fb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f94`](#insn-00ac0f94)

~~~json
{
  "source": "00ac0f94",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0f9c`](#insn-00ac0f9c)

~~~json
{
  "source": "00ac0f9c",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0fa0`](#insn-00ac0fa0)

~~~json
{
  "source": "00ac0fa0",
  "target": "00ac0fac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0fa8`](#insn-00ac0fa8)

~~~json
{
  "source": "00ac0fa8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0fb4`](#insn-00ac0fb4)

~~~json
{
  "source": "00ac0fb4",
  "target": "00ac100c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0fbc`](#insn-00ac0fbc)

~~~json
{
  "source": "00ac0fbc",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0fc8`](#insn-00ac0fc8)

~~~json
{
  "source": "00ac0fc8",
  "target": "00ac100c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0fd0`](#insn-00ac0fd0)

~~~json
{
  "source": "00ac0fd0",
  "target": "00ac0ffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0fd8`](#insn-00ac0fd8)

~~~json
{
  "source": "00ac0fd8",
  "target": "00ac1024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0fe0`](#insn-00ac0fe0)

~~~json
{
  "source": "00ac0fe0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0fec`](#insn-00ac0fec)

~~~json
{
  "source": "00ac0fec",
  "target": "00ac100c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac0ff4`](#insn-00ac0ff4)

~~~json
{
  "source": "00ac0ff4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac0ff8`](#insn-00ac0ff8)

~~~json
{
  "source": "00ac0ff8",
  "target": "00ac0fac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1000`](#insn-00ac1000)

~~~json
{
  "source": "00ac1000",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac101c`](#insn-00ac101c)

~~~json
{
  "source": "00ac101c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1030`](#insn-00ac1030)

~~~json
{
  "source": "00ac1030",
  "target": "00ac1044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac103c`](#insn-00ac103c)

~~~json
{
  "source": "00ac103c",
  "target": "00ac1028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1048`](#insn-00ac1048)

~~~json
{
  "source": "00ac1048",
  "target": "00ac10e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1054`](#insn-00ac1054)

~~~json
{
  "source": "00ac1054",
  "target": "00ac1080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1058`](#insn-00ac1058)

~~~json
{
  "source": "00ac1058",
  "target": "00ac1128",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1060`](#insn-00ac1060)

~~~json
{
  "source": "00ac1060",
  "target": "00ac10e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac106c`](#insn-00ac106c)

~~~json
{
  "source": "00ac106c",
  "target": "00ac1634",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac107c`](#insn-00ac107c)

~~~json
{
  "source": "00ac107c",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1084`](#insn-00ac1084)

~~~json
{
  "source": "00ac1084",
  "target": "00ac129c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac108c`](#insn-00ac108c)

~~~json
{
  "source": "00ac108c",
  "target": "00ac10e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1098`](#insn-00ac1098)

~~~json
{
  "source": "00ac1098",
  "target": "00ac12ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac10b4`](#insn-00ac10b4)

~~~json
{
  "source": "00ac10b4",
  "target": "00c5d0a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac10cc`](#insn-00ac10cc)

~~~json
{
  "source": "00ac10cc",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac10e0`](#insn-00ac10e0)

~~~json
{
  "source": "00ac10e0",
  "target": "00ac10a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac10e4`](#insn-00ac10e4)

~~~json
{
  "source": "00ac10e4",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac10f0`](#insn-00ac10f0)

~~~json
{
  "source": "00ac10f0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac10f8`](#insn-00ac10f8)

~~~json
{
  "source": "00ac10f8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1100`](#insn-00ac1100)

~~~json
{
  "source": "00ac1100",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1108`](#insn-00ac1108)

~~~json
{
  "source": "00ac1108",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac110c`](#insn-00ac110c)

~~~json
{
  "source": "00ac110c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1110`](#insn-00ac1110)

~~~json
{
  "source": "00ac1110",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1114`](#insn-00ac1114)

~~~json
{
  "source": "00ac1114",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1118`](#insn-00ac1118)

~~~json
{
  "source": "00ac1118",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac111c`](#insn-00ac111c)

~~~json
{
  "source": "00ac111c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac112c`](#insn-00ac112c)

~~~json
{
  "source": "00ac112c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1134`](#insn-00ac1134)

~~~json
{
  "source": "00ac1134",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac113c`](#insn-00ac113c)

~~~json
{
  "source": "00ac113c",
  "target": "00ac12ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1144`](#insn-00ac1144)

~~~json
{
  "source": "00ac1144",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1148`](#insn-00ac1148)

~~~json
{
  "source": "00ac1148",
  "target": "00ac1168",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1164`](#insn-00ac1164)

~~~json
{
  "source": "00ac1164",
  "target": "00ac12b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac116c`](#insn-00ac116c)

~~~json
{
  "source": "00ac116c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1170`](#insn-00ac1170)

~~~json
{
  "source": "00ac1170",
  "target": "00ac11d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1174`](#insn-00ac1174)

~~~json
{
  "source": "00ac1174",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1178`](#insn-00ac1178)

~~~json
{
  "source": "00ac1178",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac117c`](#insn-00ac117c)

~~~json
{
  "source": "00ac117c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1184`](#insn-00ac1184)

~~~json
{
  "source": "00ac1184",
  "target": "00ac11ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1190`](#insn-00ac1190)

~~~json
{
  "source": "00ac1190",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1198`](#insn-00ac1198)

~~~json
{
  "source": "00ac1198",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11a4`](#insn-00ac11a4)

~~~json
{
  "source": "00ac11a4",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11a8`](#insn-00ac11a8)

~~~json
{
  "source": "00ac11a8",
  "target": "00ac11d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11b4`](#insn-00ac11b4)

~~~json
{
  "source": "00ac11b4",
  "target": "0061811c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac11bc`](#insn-00ac11bc)

~~~json
{
  "source": "00ac11bc",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11c0`](#insn-00ac11c0)

~~~json
{
  "source": "00ac11c0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11c4`](#insn-00ac11c4)

~~~json
{
  "source": "00ac11c4",
  "target": "00ac11d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11c8`](#insn-00ac11c8)

~~~json
{
  "source": "00ac11c8",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11cc`](#insn-00ac11cc)

~~~json
{
  "source": "00ac11cc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac11d0`](#insn-00ac11d0)

~~~json
{
  "source": "00ac11d0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11d4`](#insn-00ac11d4)

~~~json
{
  "source": "00ac11d4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11dc`](#insn-00ac11dc)

~~~json
{
  "source": "00ac11dc",
  "target": "00ac13d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11ec`](#insn-00ac11ec)

~~~json
{
  "source": "00ac11ec",
  "target": "00ac13b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac11f4`](#insn-00ac11f4)

~~~json
{
  "source": "00ac11f4",
  "target": "0046ffe8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1200`](#insn-00ac1200)

~~~json
{
  "source": "00ac1200",
  "target": "00ac114c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac121c`](#insn-00ac121c)

~~~json
{
  "source": "00ac121c",
  "target": "00ac1408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1240`](#insn-00ac1240)

~~~json
{
  "source": "00ac1240",
  "target": "00ac1264",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1248`](#insn-00ac1248)

~~~json
{
  "source": "00ac1248",
  "target": "00ac1424",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1254`](#insn-00ac1254)

~~~json
{
  "source": "00ac1254",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1260`](#insn-00ac1260)

~~~json
{
  "source": "00ac1260",
  "target": "00ac1268",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1280`](#insn-00ac1280)

~~~json
{
  "source": "00ac1280",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac128c`](#insn-00ac128c)

~~~json
{
  "source": "00ac128c",
  "target": "00ac1150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1294`](#insn-00ac1294)

~~~json
{
  "source": "00ac1294",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1298`](#insn-00ac1298)

~~~json
{
  "source": "00ac1298",
  "target": "00ac1150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12a0`](#insn-00ac12a0)

~~~json
{
  "source": "00ac12a0",
  "target": "0072b0ac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac12a8`](#insn-00ac12a8)

~~~json
{
  "source": "00ac12a8",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12b0`](#insn-00ac12b0)

~~~json
{
  "source": "00ac12b0",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12b4`](#insn-00ac12b4)

~~~json
{
  "source": "00ac12b4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12bc`](#insn-00ac12bc)

~~~json
{
  "source": "00ac12bc",
  "target": "00ac1364",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12c4`](#insn-00ac12c4)

~~~json
{
  "source": "00ac12c4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12e4`](#insn-00ac12e4)

~~~json
{
  "source": "00ac12e4",
  "target": "00ac13f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac12f4`](#insn-00ac12f4)

~~~json
{
  "source": "00ac12f4",
  "target": "00ac1354",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1304`](#insn-00ac1304)

~~~json
{
  "source": "00ac1304",
  "target": "00ac14d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac130c`](#insn-00ac130c)

~~~json
{
  "source": "00ac130c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac131c`](#insn-00ac131c)

~~~json
{
  "source": "00ac131c",
  "target": "00ac1344",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1324`](#insn-00ac1324)

~~~json
{
  "source": "00ac1324",
  "target": "00ac13f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac133c`](#insn-00ac133c)

~~~json
{
  "source": "00ac133c",
  "target": "00ac12fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1340`](#insn-00ac1340)

~~~json
{
  "source": "00ac1340",
  "target": "00ac1354",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac134c`](#insn-00ac134c)

~~~json
{
  "source": "00ac134c",
  "target": "00ac12d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1350`](#insn-00ac1350)

~~~json
{
  "source": "00ac1350",
  "target": "00ac136c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac135c`](#insn-00ac135c)

~~~json
{
  "source": "00ac135c",
  "target": "00ac137c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1360`](#insn-00ac1360)

~~~json
{
  "source": "00ac1360",
  "target": "00ac13ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1364`](#insn-00ac1364)

~~~json
{
  "source": "00ac1364",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1370`](#insn-00ac1370)

~~~json
{
  "source": "00ac1370",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1378`](#insn-00ac1378)

~~~json
{
  "source": "00ac1378",
  "target": "00ac13ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1380`](#insn-00ac1380)

~~~json
{
  "source": "00ac1380",
  "target": "00ac1390",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac138c`](#insn-00ac138c)

~~~json
{
  "source": "00ac138c",
  "target": "00ac13a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1394`](#insn-00ac1394)

~~~json
{
  "source": "00ac1394",
  "target": "00ac1384",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13a0`](#insn-00ac13a0)

~~~json
{
  "source": "00ac13a0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac13a4`](#insn-00ac13a4)

~~~json
{
  "source": "00ac13a4",
  "target": "00ac1384",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13a8`](#insn-00ac13a8)

~~~json
{
  "source": "00ac13a8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13ac`](#insn-00ac13ac)

~~~json
{
  "source": "00ac13ac",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13b0`](#insn-00ac13b0)

~~~json
{
  "source": "00ac13b0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac13b4`](#insn-00ac13b4)

~~~json
{
  "source": "00ac13b4",
  "target": "00ac10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13b8`](#insn-00ac13b8)

~~~json
{
  "source": "00ac13b8",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13c0`](#insn-00ac13c0)

~~~json
{
  "source": "00ac13c0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13c8`](#insn-00ac13c8)

~~~json
{
  "source": "00ac13c8",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13cc`](#insn-00ac13cc)

~~~json
{
  "source": "00ac13cc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13d0`](#insn-00ac13d0)

~~~json
{
  "source": "00ac13d0",
  "target": "004a1990",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac13d4`](#insn-00ac13d4)

~~~json
{
  "source": "00ac13d4",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13dc`](#insn-00ac13dc)

~~~json
{
  "source": "00ac13dc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13e4`](#insn-00ac13e4)

~~~json
{
  "source": "00ac13e4",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13ec`](#insn-00ac13ec)

~~~json
{
  "source": "00ac13ec",
  "target": "0080eb4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac13f4`](#insn-00ac13f4)

~~~json
{
  "source": "00ac13f4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac13fc`](#insn-00ac13fc)

~~~json
{
  "source": "00ac13fc",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1404`](#insn-00ac1404)

~~~json
{
  "source": "00ac1404",
  "target": "0080eb4c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1408`](#insn-00ac1408)

~~~json
{
  "source": "00ac1408",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1410`](#insn-00ac1410)

~~~json
{
  "source": "00ac1410",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1418`](#insn-00ac1418)

~~~json
{
  "source": "00ac1418",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1420`](#insn-00ac1420)

~~~json
{
  "source": "00ac1420",
  "target": "00472de0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac1424`](#insn-00ac1424)

~~~json
{
  "source": "00ac1424",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac142c`](#insn-00ac142c)

~~~json
{
  "source": "00ac142c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1434`](#insn-00ac1434)

~~~json
{
  "source": "00ac1434",
  "target": "00ac14d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac1438`](#insn-00ac1438)

~~~json
{
  "source": "00ac1438",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac14d4`](#insn-00ac14d4)

~~~json
{
  "source": "00ac14d4",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00c3dbcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c3a290`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0029.md#compare-322c0e4f77b0df20e3bfe2cd5b77a0d6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3dbcc",
  "name": "FUN_00c3dbcc",
  "size": 944,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "30d1bf32b943ec22bcc3a5c6c6dd904af349f3603e8f5244f76d3ea3117929e1",
  "source_text_sha256": "30d1bf32b943ec22bcc3a5c6c6dd904af349f3603e8f5244f76d3ea3117929e1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3dbcc",
        "00c3df7b"
      ]
    ],
    "bytes_sha256": "d751365a42a82363659d8a24e1ac452137b2714dd5f2c04008e2e83e47471725",
    "instruction_count": 236,
    "instruction_bytes": 944,
    "body_bytes": 944,
    "indirect": 5,
    "unresolved": 5
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c604a0](../00c60/00c604a0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7822 bytes

~~~c

void FUN_00c3dbcc(long param_1,long *param_2,long *param_3,int param_4,uint param_5)

{
  undefined8 *puVar1;
  uint uVar2;
  bool bVar3;
  bool bVar4;
  int iVar5;
  undefined4 uVar6;
  long lVar7;
  ulong uVar8;
  undefined8 *puVar9;
  undefined8 *puVar10;
  char *__s1;
  
  lVar7 = param_2[2];
  if ((param_5 & 1) == 0) {
    if (*(long *)(param_1 + 8) != *(long *)(lVar7 + 8)) {
      if (*(long *)(param_1 + 8) != *(long *)(*param_2 + 8)) {
LAB_00c3dcac:
        uVar8 = *(ulong *)(param_1 + 0x20);
        uVar2 = *(uint *)(param_1 + 0x14);
        lVar7 = (long)uVar8 >> 8;
        if ((uVar8 & 1) != 0) {
                    /* try { // try from 00c3dcbc to 00d3dce7 has its CatchHandler @ 00c3dd3c */
          lVar7 = *(long *)(*param_3 + lVar7);
        }
        iVar5 = 2;
        if ((uVar8 & 2) != 0) {
          iVar5 = param_4;
        }
                    /* try { // try from 00c3dce8 to 00d3dd63 has its CatchHandler @ 00c3db68 */
        (**(code **)(**(long **)(param_1 + 0x18) + 0x30))
                  (*(long **)(param_1 + 0x18),param_2,(long)param_3 + lVar7,iVar5,param_5 & 1);
        if (uVar2 < 2) {
          return;
        }
        puVar10 = (undefined8 *)(param_1 + 0x28);
        puVar1 = (undefined8 *)(param_1 + (ulong)uVar2 * 0x10 + 0x18);
        if (((*(uint *)(param_1 + 0x10) >> 1 & 1) != 0) || (*(int *)((long)param_2 + 0x3c) == 1)) {
          do {
            if ((*(byte *)((long)param_2 + 0x4e) & 1) != 0) {
              return;
            }
            uVar8 = puVar10[1];
            lVar7 = (long)uVar8 >> 8;
            if ((uVar8 & 1) != 0) {
              lVar7 = *(long *)(*param_3 + lVar7);
                    /* try { // try from 00c3dd64 to 00d3ddc3 has its CatchHandler @ 00c3dd64
                       catch() { ... } // from try @ 00c3dd64 with catch @ 00c3dd64
                       catch() { ... } // from try @ 00c3ddd4 with catch @ 00c3dd64 */
            }
            puVar9 = puVar10 + 2;
            iVar5 = 2;
            if ((uVar8 & 2) != 0) {
              iVar5 = param_4;
            }
                    /* catch() { ... } // from try @ 00c3dcbc with catch @ 00c3dd3c */
            (**(code **)(*(long *)*puVar10 + 0x30))
                      ((long *)*puVar10,param_2,(long)param_3 + lVar7,iVar5,param_5 & 1);
            puVar10 = puVar9;
          } while (puVar9 < puVar1);
          return;
        }
        if ((*(uint *)(param_1 + 0x10) & 1) == 0) {
          while( true ) {
            if ((*(byte *)((long)param_2 + 0x4e) & 1) != 0) {
              return;
            }
                    /* try { // try from 00c3ded0 to 00d3df3b has its CatchHandler @ 00c3ded0
                       catch() { ... } // from try @ 00c3ded0 with catch @ 00c3ded0
                       catch() { ... } // from try @ 00c3df4c with catch @ 00c3ded0 */
            if (*(int *)((long)param_2 + 0x3c) == 1) break;
            uVar8 = puVar10[1];
            lVar7 = (long)uVar8 >> 8;
            if ((uVar8 & 1) != 0) {
              lVar7 = *(long *)(*param_3 + lVar7);
            }
            puVar9 = puVar10 + 2;
            iVar5 = 2;
            if ((uVar8 & 2) != 0) {
              iVar5 = param_4;
            }
            (**(code **)(*(long *)*puVar10 + 0x30))
                      ((long *)*puVar10,param_2,(long)param_3 + lVar7,iVar5,param_5 & 1);
            puVar10 = puVar9;
            if (puVar1 <= puVar9) {
              return;
            }
          }
          return;
        }
        while( true ) {
          if ((*(byte *)((long)param_2 + 0x4e) & 1) != 0) {
            return;
          }
          if ((*(int *)((long)param_2 + 0x3c) == 1) && ((int)param_2[6] == 1)) break;
          uVar8 = puVar10[1];
          lVar7 = (long)uVar8 >> 8;
          if ((uVar8 & 1) != 0) {
                    /* catch() { ... } // from try @ 00c3ddc4 with catch @ 00c3de90 */
            lVar7 = *(long *)(*param_3 + lVar7);
          }
          puVar9 = puVar10 + 2;
          iVar5 = 2;
          if ((uVar8 & 2) != 0) {
            iVar5 = param_4;
          }
          (**(code **)(*(long *)*puVar10 + 0x30))
                    ((long *)*puVar10,param_2,(long)param_3 + lVar7,iVar5,param_5 & 1);
          puVar10 = puVar9;
          if (puVar1 <= puVar9) {
            return;
          }
        }
        return;
      }
LAB_00c3dc40:
      if (((long *)param_2[4] == param_3) || ((long *)param_2[5] == param_3)) {
        if (param_4 != 1) {
          return;
        }
        *(undefined4 *)(param_2 + 7) = 1;
        return;
      }
      *(int *)(param_2 + 7) = param_4;
      if (*(int *)((long)param_2 + 0x44) != 4) {
        uVar2 = *(uint *)(param_1 + 0x14);
                    /* try { // try from 00c3dc6c to 00d3dc7b has its CatchHandler @ 00c3dd14 */
        if (uVar2 == 0) {
          *(undefined4 *)((long)param_2 + 0x44) = 4;
        }
        else {
          bVar4 = false;
          bVar3 = false;
                    /* try { // try from 00c3dc7c to 00d3dcbb has its CatchHandler @ 00c3db68 */
          puVar10 = (undefined8 *)(param_1 + 0x18);
          do {
            *(undefined2 *)((long)param_2 + 0x4c) = 0;
            uVar8 = puVar10[1];
            lVar7 = (long)uVar8 >> 8;
            if ((uVar8 & 1) != 0) {
                    /* try { // try from 00c3ddc4 to 00d3ddd3 has its CatchHandler @ 00c3de90 */
              lVar7 = *(long *)(*param_3 + lVar7);
            }
                    /* try { // try from 00c3ddd4 to 00d3decf has its CatchHandler @ 00c3dd64 */
            uVar6 = 1;
            if ((uVar8 & 2) == 0) {
              uVar6 = 2;
            }
            (**(code **)(*(long *)*puVar10 + 0x28))
                      ((long *)*puVar10,param_2,param_3,(long)param_3 + lVar7,uVar6,param_5 & 1);
            if ((*(byte *)((long)param_2 + 0x4e) & 1) != 0) break;
            if (*(char *)((long)param_2 + 0x4d) != '\0') {
              if (*(char *)((long)param_2 + 0x4c) == '\0') {
                if ((*(byte *)(param_1 + 0x10) & 1) == 0) {
                  *(undefined4 *)((long)param_2 + 0x44) = 3;
                  if (bVar4) {
                    return;
                  }
                  goto LAB_00c3df14;
                }
                bVar3 = true;
              }
              else {
                if (((int)param_2[6] == 1) || ((*(byte *)(param_1 + 0x10) >> 1 & 1) == 0)) {
                  *(undefined4 *)((long)param_2 + 0x44) = 3;
                  return;
                }
                bVar3 = true;
                bVar4 = true;
              }
            }
            puVar10 = puVar10 + 2;
          } while (puVar10 < (undefined8 *)(param_1 + (ulong)uVar2 * 0x10 + 0x18));
          uVar6 = 3;
          if (!bVar3) {
            uVar6 = 4;
          }
          *(undefined4 *)((long)param_2 + 0x44) = uVar6;
          if (bVar4) {
            return;
          }
        }
      }
LAB_00c3df14:
      param_2[5] = (long)param_3;
      *(int *)(param_2 + 8) = (int)param_2[8] + 1;
      if (*(int *)((long)param_2 + 0x3c) != 1) {
        return;
      }
      if ((int)param_2[6] != 2) {
        return;
      }
                    /* try { // try from 00c3df3c to 00d3df4b has its CatchHandler @ 00c3dfc0 */
      *(undefined1 *)((long)param_2 + 0x4e) = 1;
      return;
    }
  }
  else if (lVar7 != param_1) {
    __s1 = *(char **)(param_1 + 8);
    iVar5 = strcmp(__s1,*(char **)(lVar7 + 8));
    if (iVar5 != 0) {
      if ((*param_2 != param_1) && (iVar5 = strcmp(__s1,*(char **)(*param_2 + 8)), iVar5 != 0))
      goto LAB_00c3dcac;
      goto LAB_00c3dc40;
    }
  }
  if (((long *)param_2[1] == param_3) && (*(int *)((long)param_2 + 0x34) != 1)) {
    *(int *)((long)param_2 + 0x34) = param_4;
  }
                    /* try { // try from 00c3df4c to 00d3dfff has its CatchHandler @ 00c3ded0 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3dbcc"></a> `00c3dbcc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3dbd0"></a> `00c3dbd0` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00c3dbd4"></a> `00c3dbd4` | `fb 0b 00 f9` | str x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3dbd8"></a> `00c3dbd8` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3dbdc"></a> `00c3dbdc` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3dbe0"></a> `00c3dbe0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3dbe4"></a> `00c3dbe4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c3dbe8"></a> `00c3dbe8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3dbec"></a> `00c3dbec` | `28 08 40 f9` | ldr x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00c3dbf0"></a> `00c3dbf0` | `f5 03 04 2a` | mov w21,w4 | `FALL_THROUGH`
<a id="insn-00c3dbf4"></a> `00c3dbf4` | `f6 03 03 2a` | mov w22,w3 | `FALL_THROUGH`
<a id="insn-00c3dbf8"></a> `00c3dbf8` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00c3dbfc"></a> `00c3dbfc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00c3dc00"></a> `00c3dc00` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00c3dc04"></a> `00c3dc04` | `44 04 00 36` | tbz w4,#0x0,0x00c3dc8c | `CONDITIONAL_JUMP`
<a id="insn-00c3dc08"></a> `00c3dc08` | `1f 01 17 eb` | cmp x8,x23 | `FALL_THROUGH`
<a id="insn-00c3dc0c"></a> `00c3dc0c` | `e0 0a 00 54` | b.eq 0x00c3dd68 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc10"></a> `00c3dc10` | `f8 06 40 f9` | ldr x24,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dc14"></a> `00c3dc14` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dc18"></a> `00c3dc18` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00c3dc1c"></a> `00c3dc1c` | `21 8a 00 94` | bl 0x00c604a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3dc20"></a> `00c3dc20` | `40 0a 00 34` | cbz w0,0x00c3dd68 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc24"></a> `00c3dc24` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3dc28"></a> `00c3dc28` | `1f 01 17 eb` | cmp x8,x23 | `FALL_THROUGH`
<a id="insn-00c3dc2c"></a> `00c3dc2c` | `a0 00 00 54` | b.eq 0x00c3dc40 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc30"></a> `00c3dc30` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dc34"></a> `00c3dc34` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00c3dc38"></a> `00c3dc38` | `1a 8a 00 94` | bl 0x00c604a0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3dc3c"></a> `00c3dc3c` | `80 03 00 35` | cbnz w0,0x00c3dcac | `CONDITIONAL_JUMP`
<a id="insn-00c3dc40"></a> `00c3dc40` | `68 12 40 f9` | ldr x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00c3dc44"></a> `00c3dc44` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00c3dc48"></a> `00c3dc48` | `00 0a 00 54` | b.eq 0x00c3dd88 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc4c"></a> `00c3dc4c` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00c3dc50"></a> `00c3dc50` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00c3dc54"></a> `00c3dc54` | `a0 09 00 54` | b.eq 0x00c3dd88 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc58"></a> `00c3dc58` | `68 46 40 b9` | ldr w8,[x19, #0x44] | `FALL_THROUGH`
<a id="insn-00c3dc5c"></a> `00c3dc5c` | `76 3a 00 b9` | str w22,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00c3dc60"></a> `00c3dc60` | `1f 11 00 71` | cmp w8,#0x4 | `FALL_THROUGH`
<a id="insn-00c3dc64"></a> `00c3dc64` | `80 15 00 54` | b.eq 0x00c3df14 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc68"></a> `00c3dc68` | `e8 16 40 b9` | ldr w8,[x23, #0x14] | `FALL_THROUGH`
<a id="insn-00c3dc6c"></a> `00c3dc6c` | `08 15 00 34` | cbz w8,0x00c3df0c | `CONDITIONAL_JUMP`
<a id="insn-00c3dc70"></a> `00c3dc70` | `e8 12 08 8b` | add x8,x23,x8, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00c3dc74"></a> `00c3dc74` | `f6 03 1f 2a` | mov w22,wzr | `FALL_THROUGH`
<a id="insn-00c3dc78"></a> `00c3dc78` | `fb 03 1f 2a` | mov w27,wzr | `FALL_THROUGH`
<a id="insn-00c3dc7c"></a> `00c3dc7c` | `f9 62 00 91` | add x25,x23,#0x18 | `FALL_THROUGH`
<a id="insn-00c3dc80"></a> `00c3dc80` | `3a 00 80 52` | mov w26,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dc84"></a> `00c3dc84` | `18 61 00 91` | add x24,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00c3dc88"></a> `00c3dc88` | `4b 00 00 14` | b 0x00c3ddb4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3dc8c"></a> `00c3dc8c` | `e9 06 40 f9` | ldr x9,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dc90"></a> `00c3dc90` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dc94"></a> `00c3dc94` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c3dc98"></a> `00c3dc98` | `80 06 00 54` | b.eq 0x00c3dd68 | `CONDITIONAL_JUMP`
<a id="insn-00c3dc9c"></a> `00c3dc9c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3dca0"></a> `00c3dca0` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dca4"></a> `00c3dca4` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00c3dca8"></a> `00c3dca8` | `c0 fc ff 54` | b.eq 0x00c3dc40 | `CONDITIONAL_JUMP`
<a id="insn-00c3dcac"></a> `00c3dcac` | `e9 12 40 f9` | ldr x9,[x23, #0x20] | `FALL_THROUGH`
<a id="insn-00c3dcb0"></a> `00c3dcb0` | `f8 16 40 b9` | ldr w24,[x23, #0x14] | `FALL_THROUGH`
<a id="insn-00c3dcb4"></a> `00c3dcb4` | `28 fd 48 93` | asr x8,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00c3dcb8"></a> `00c3dcb8` | `69 00 00 36` | tbz w9,#0x0,0x00c3dcc4 | `CONDITIONAL_JUMP`
<a id="insn-00c3dcbc"></a> `00c3dcbc` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-00c3dcc0"></a> `00c3dcc0` | `48 69 68 f8` | ldr x8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c3dcc4"></a> `00c3dcc4` | `e0 0e 40 f9` | ldr x0,[x23, #0x18] | `FALL_THROUGH`
<a id="insn-00c3dcc8"></a> `00c3dcc8` | `3f 01 7f f2` | tst x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dccc"></a> `00c3dccc` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dcd0"></a> `00c3dcd0` | `23 01 96 1a` | csel w3,w9,w22,eq | `FALL_THROUGH`
<a id="insn-00c3dcd4"></a> `00c3dcd4` | `82 02 08 8b` | add x2,x20,x8 | `FALL_THROUGH`
<a id="insn-00c3dcd8"></a> `00c3dcd8` | `a4 02 00 12` | and w4,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dcdc"></a> `00c3dcdc` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00c3dce0"></a> `00c3dce0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c3dce4"></a> `00c3dce4` | `4a 19 40 f9` | ldr x10,[x10, #0x30] | `FALL_THROUGH`
<a id="insn-00c3dce8"></a> `00c3dce8` | `40 01 3f d6` | blr x10 | `COMPUTED_CALL`
<a id="insn-00c3dcec"></a> `00c3dcec` | `1f 0b 00 71` | cmp w24,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dcf0"></a> `00c3dcf0` | `e3 12 00 54` | b.cc 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dcf4"></a> `00c3dcf4` | `e9 12 18 8b` | add x9,x23,x24, LSL #0x4 | `FALL_THROUGH`
<a id="insn-00c3dcf8"></a> `00c3dcf8` | `e8 12 40 b9` | ldr w8,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00c3dcfc"></a> `00c3dcfc` | `f7 a2 00 91` | add x23,x23,#0x28 | `FALL_THROUGH`
<a id="insn-00c3dd00"></a> `00c3dd00` | `38 61 00 91` | add x24,x9,#0x18 | `FALL_THROUGH`
<a id="insn-00c3dd04"></a> `00c3dd04` | `88 00 08 37` | tbnz w8,#0x1,0x00c3dd14 | `CONDITIONAL_JUMP`
<a id="insn-00c3dd08"></a> `00c3dd08` | `69 3e 40 b9` | ldr w9,[x19, #0x3c] | `FALL_THROUGH`
<a id="insn-00c3dd0c"></a> `00c3dd0c` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dd10"></a> `00c3dd10` | `e1 08 00 54` | b.ne 0x00c3de2c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd14"></a> `00c3dd14` | `59 00 80 52` | mov w25,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dd18"></a> `00c3dd18` | `0c 00 00 14` | b 0x00c3dd48 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3dd1c"></a> `00c3dd1c` | `e0 06 41 f8` | ldr x0,[x23], #0x10 | `FALL_THROUGH`
<a id="insn-00c3dd20"></a> `00c3dd20` | `3f 01 7f f2` | tst x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dd24"></a> `00c3dd24` | `23 03 96 1a` | csel w3,w25,w22,eq | `FALL_THROUGH`
<a id="insn-00c3dd28"></a> `00c3dd28` | `82 02 08 8b` | add x2,x20,x8 | `FALL_THROUGH`
<a id="insn-00c3dd2c"></a> `00c3dd2c` | `a4 02 00 12` | and w4,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dd30"></a> `00c3dd30` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00c3dd34"></a> `00c3dd34` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c3dd38"></a> `00c3dd38` | `49 19 40 f9` | ldr x9,[x10, #0x30] | `FALL_THROUGH`
<a id="insn-00c3dd3c"></a> `00c3dd3c` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00c3dd40"></a> `00c3dd40` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00c3dd44"></a> `00c3dd44` | `42 10 00 54` | b.cs 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd48"></a> `00c3dd48` | `68 3a 41 39` | ldrb w8,[x19, #0x4e] | `FALL_THROUGH`
<a id="insn-00c3dd4c"></a> `00c3dd4c` | `08 10 00 37` | tbnz w8,#0x0,0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd50"></a> `00c3dd50` | `e9 06 40 f9` | ldr x9,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dd54"></a> `00c3dd54` | `28 fd 48 93` | asr x8,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00c3dd58"></a> `00c3dd58` | `29 fe 07 36` | tbz w9,#0x0,0x00c3dd1c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd5c"></a> `00c3dd5c` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-00c3dd60"></a> `00c3dd60` | `48 69 68 f8` | ldr x8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c3dd64"></a> `00c3dd64` | `ee ff ff 17` | b 0x00c3dd1c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3dd68"></a> `00c3dd68` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dd6c"></a> `00c3dd6c` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00c3dd70"></a> `00c3dd70` | `e1 0e 00 54` | b.ne 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd74"></a> `00c3dd74` | `68 36 40 b9` | ldr w8,[x19, #0x34] | `FALL_THROUGH`
<a id="insn-00c3dd78"></a> `00c3dd78` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dd7c"></a> `00c3dd7c` | `80 0e 00 54` | b.eq 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd80"></a> `00c3dd80` | `76 36 00 b9` | str w22,[x19, #0x34] | `FALL_THROUGH`
<a id="insn-00c3dd84"></a> `00c3dd84` | `72 00 00 14` | b 0x00c3df4c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3dd88"></a> `00c3dd88` | `df 06 00 71` | cmp w22,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dd8c"></a> `00c3dd8c` | `01 0e 00 54` | b.ne 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dd90"></a> `00c3dd90` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dd94"></a> `00c3dd94` | `68 3a 00 b9` | str w8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00c3dd98"></a> `00c3dd98` | `6d 00 00 14` | b 0x00c3df4c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3dd9c"></a> `00c3dd9c` | `e8 42 40 39` | ldrb w8,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00c3dda0"></a> `00c3dda0` | `68 0e 00 36` | tbz w8,#0x0,0x00c3df6c | `CONDITIONAL_JUMP`
<a id="insn-00c3dda4"></a> `00c3dda4` | `3b 00 80 52` | mov w27,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dda8"></a> `00c3dda8` | `39 43 00 91` | add x25,x25,#0x10 | `FALL_THROUGH`
<a id="insn-00c3ddac"></a> `00c3ddac` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00c3ddb0"></a> `00c3ddb0` | `22 0a 00 54` | b.cs 0x00c3def4 | `CONDITIONAL_JUMP`
<a id="insn-00c3ddb4"></a> `00c3ddb4` | `7f 9a 00 79` | strh wzr,[x19, #0x4c] | `FALL_THROUGH`
<a id="insn-00c3ddb8"></a> `00c3ddb8` | `29 07 40 f9` | ldr x9,[x25, #0x8] | `FALL_THROUGH`
<a id="insn-00c3ddbc"></a> `00c3ddbc` | `28 fd 48 93` | asr x8,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00c3ddc0"></a> `00c3ddc0` | `69 00 00 36` | tbz w9,#0x0,0x00c3ddcc | `CONDITIONAL_JUMP`
<a id="insn-00c3ddc4"></a> `00c3ddc4` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-00c3ddc8"></a> `00c3ddc8` | `48 69 68 f8` | ldr x8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c3ddcc"></a> `00c3ddcc` | `20 03 40 f9` | ldr x0,[x25] | `FALL_THROUGH`
<a id="insn-00c3ddd0"></a> `00c3ddd0` | `3f 01 7f f2` | tst x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3ddd4"></a> `00c3ddd4` | `83 02 08 8b` | add x3,x20,x8 | `FALL_THROUGH`
<a id="insn-00c3ddd8"></a> `00c3ddd8` | `44 17 9a 1a` | cinc w4,w26,eq | `FALL_THROUGH`
<a id="insn-00c3dddc"></a> `00c3dddc` | `a5 02 00 12` | and w5,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00c3dde0"></a> `00c3dde0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c3dde4"></a> `00c3dde4` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00c3dde8"></a> `00c3dde8` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00c3ddec"></a> `00c3ddec` | `49 15 40 f9` | ldr x9,[x10, #0x28] | `FALL_THROUGH`
<a id="insn-00c3ddf0"></a> `00c3ddf0` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00c3ddf4"></a> `00c3ddf4` | `68 3a 41 39` | ldrb w8,[x19, #0x4e] | `FALL_THROUGH`
<a id="insn-00c3ddf8"></a> `00c3ddf8` | `e8 07 00 37` | tbnz w8,#0x0,0x00c3def4 | `CONDITIONAL_JUMP`
<a id="insn-00c3ddfc"></a> `00c3ddfc` | `68 36 41 39` | ldrb w8,[x19, #0x4d] | `FALL_THROUGH`
<a id="insn-00c3de00"></a> `00c3de00` | `48 fd ff 34` | cbz w8,0x00c3dda8 | `CONDITIONAL_JUMP`
<a id="insn-00c3de04"></a> `00c3de04` | `68 32 41 39` | ldrb w8,[x19, #0x4c] | `FALL_THROUGH`
<a id="insn-00c3de08"></a> `00c3de08` | `a8 fc ff 34` | cbz w8,0x00c3dd9c | `CONDITIONAL_JUMP`
<a id="insn-00c3de0c"></a> `00c3de0c` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00c3de10"></a> `00c3de10` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de14"></a> `00c3de14` | `80 09 00 54` | b.eq 0x00c3df44 | `CONDITIONAL_JUMP`
<a id="insn-00c3de18"></a> `00c3de18` | `e8 42 40 39` | ldrb w8,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00c3de1c"></a> `00c3de1c` | `48 09 08 36` | tbz w8,#0x1,0x00c3df44 | `CONDITIONAL_JUMP`
<a id="insn-00c3de20"></a> `00c3de20` | `3b 00 80 52` | mov w27,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de24"></a> `00c3de24` | `36 00 80 52` | mov w22,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de28"></a> `00c3de28` | `e0 ff ff 17` | b 0x00c3dda8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3de2c"></a> `00c3de2c` | `59 00 80 52` | mov w25,#0x2 | `FALL_THROUGH`
<a id="insn-00c3de30"></a> `00c3de30` | `a8 01 00 37` | tbnz w8,#0x0,0x00c3de64 | `CONDITIONAL_JUMP`
<a id="insn-00c3de34"></a> `00c3de34` | `25 00 00 14` | b 0x00c3dec8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3de38"></a> `00c3de38` | `e0 06 41 f8` | ldr x0,[x23], #0x10 | `FALL_THROUGH`
<a id="insn-00c3de3c"></a> `00c3de3c` | `3f 01 7f f2` | tst x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3de40"></a> `00c3de40` | `23 03 96 1a` | csel w3,w25,w22,eq | `FALL_THROUGH`
<a id="insn-00c3de44"></a> `00c3de44` | `82 02 08 8b` | add x2,x20,x8 | `FALL_THROUGH`
<a id="insn-00c3de48"></a> `00c3de48` | `a4 02 00 12` | and w4,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de4c"></a> `00c3de4c` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00c3de50"></a> `00c3de50` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c3de54"></a> `00c3de54` | `49 19 40 f9` | ldr x9,[x10, #0x30] | `FALL_THROUGH`
<a id="insn-00c3de58"></a> `00c3de58` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00c3de5c"></a> `00c3de5c` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00c3de60"></a> `00c3de60` | `62 07 00 54` | b.cs 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3de64"></a> `00c3de64` | `68 3a 41 39` | ldrb w8,[x19, #0x4e] | `FALL_THROUGH`
<a id="insn-00c3de68"></a> `00c3de68` | `28 07 00 37` | tbnz w8,#0x0,0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3de6c"></a> `00c3de6c` | `68 3e 40 b9` | ldr w8,[x19, #0x3c] | `FALL_THROUGH`
<a id="insn-00c3de70"></a> `00c3de70` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de74"></a> `00c3de74` | `81 00 00 54` | b.ne 0x00c3de84 | `CONDITIONAL_JUMP`
<a id="insn-00c3de78"></a> `00c3de78` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00c3de7c"></a> `00c3de7c` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3de80"></a> `00c3de80` | `60 06 00 54` | b.eq 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3de84"></a> `00c3de84` | `e9 06 40 f9` | ldr x9,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c3de88"></a> `00c3de88` | `28 fd 48 93` | asr x8,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00c3de8c"></a> `00c3de8c` | `69 fd 07 36` | tbz w9,#0x0,0x00c3de38 | `CONDITIONAL_JUMP`
<a id="insn-00c3de90"></a> `00c3de90` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-00c3de94"></a> `00c3de94` | `48 69 68 f8` | ldr x8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c3de98"></a> `00c3de98` | `e8 ff ff 17` | b 0x00c3de38 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3de9c"></a> `00c3de9c` | `e0 06 41 f8` | ldr x0,[x23], #0x10 | `FALL_THROUGH`
<a id="insn-00c3dea0"></a> `00c3dea0` | `3f 01 7f f2` | tst x9,#0x2 | `FALL_THROUGH`
<a id="insn-00c3dea4"></a> `00c3dea4` | `23 03 96 1a` | csel w3,w25,w22,eq | `FALL_THROUGH`
<a id="insn-00c3dea8"></a> `00c3dea8` | `82 02 08 8b` | add x2,x20,x8 | `FALL_THROUGH`
<a id="insn-00c3deac"></a> `00c3deac` | `a4 02 00 12` | and w4,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00c3deb0"></a> `00c3deb0` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00c3deb4"></a> `00c3deb4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00c3deb8"></a> `00c3deb8` | `49 19 40 f9` | ldr x9,[x10, #0x30] | `FALL_THROUGH`
<a id="insn-00c3debc"></a> `00c3debc` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00c3dec0"></a> `00c3dec0` | `ff 02 18 eb` | cmp x23,x24 | `FALL_THROUGH`
<a id="insn-00c3dec4"></a> `00c3dec4` | `42 04 00 54` | b.cs 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dec8"></a> `00c3dec8` | `68 3a 41 39` | ldrb w8,[x19, #0x4e] | `FALL_THROUGH`
<a id="insn-00c3decc"></a> `00c3decc` | `08 04 00 37` | tbnz w8,#0x0,0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3ded0"></a> `00c3ded0` | `68 3e 40 b9` | ldr w8,[x19, #0x3c] | `FALL_THROUGH`
<a id="insn-00c3ded4"></a> `00c3ded4` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3ded8"></a> `00c3ded8` | `a0 03 00 54` | b.eq 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3dedc"></a> `00c3dedc` | `e9 06 40 f9` | ldr x9,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00c3dee0"></a> `00c3dee0` | `28 fd 48 93` | asr x8,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00c3dee4"></a> `00c3dee4` | `c9 fd 07 36` | tbz w9,#0x0,0x00c3de9c | `CONDITIONAL_JUMP`
<a id="insn-00c3dee8"></a> `00c3dee8` | `8a 02 40 f9` | ldr x10,[x20] | `FALL_THROUGH`
<a id="insn-00c3deec"></a> `00c3deec` | `48 69 68 f8` | ldr x8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00c3def0"></a> `00c3def0` | `eb ff ff 17` | b 0x00c3de9c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3def4"></a> `00c3def4` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00c3def8"></a> `00c3def8` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00c3defc"></a> `00c3defc` | `08 15 88 1a` | cinc w8,w8,eq | `FALL_THROUGH`
<a id="insn-00c3df00"></a> `00c3df00` | `68 46 00 b9` | str w8,[x19, #0x44] | `FALL_THROUGH`
<a id="insn-00c3df04"></a> `00c3df04` | `96 00 00 36` | tbz w22,#0x0,0x00c3df14 | `CONDITIONAL_JUMP`
<a id="insn-00c3df08"></a> `00c3df08` | `11 00 00 14` | b 0x00c3df4c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3df0c"></a> `00c3df0c` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00c3df10"></a> `00c3df10` | `68 46 00 b9` | str w8,[x19, #0x44] | `FALL_THROUGH`
<a id="insn-00c3df14"></a> `00c3df14` | `69 a2 47 29` | ldp w9,w8,[x19, #0x3c] | `FALL_THROUGH`
<a id="insn-00c3df18"></a> `00c3df18` | `74 16 00 f9` | str x20,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00c3df1c"></a> `00c3df1c` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3df20"></a> `00c3df20` | `3f 05 00 71` | cmp w9,#0x1 | `FALL_THROUGH`
<a id="insn-00c3df24"></a> `00c3df24` | `68 42 00 b9` | str w8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00c3df28"></a> `00c3df28` | `21 01 00 54` | b.ne 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3df2c"></a> `00c3df2c` | `68 32 40 b9` | ldr w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00c3df30"></a> `00c3df30` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-00c3df34"></a> `00c3df34` | `c1 00 00 54` | b.ne 0x00c3df4c | `CONDITIONAL_JUMP`
<a id="insn-00c3df38"></a> `00c3df38` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3df3c"></a> `00c3df3c` | `68 3a 01 39` | strb w8,[x19, #0x4e] | `FALL_THROUGH`
<a id="insn-00c3df40"></a> `00c3df40` | `03 00 00 14` | b 0x00c3df4c | `UNCONDITIONAL_JUMP`
<a id="insn-00c3df44"></a> `00c3df44` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00c3df48"></a> `00c3df48` | `68 46 00 b9` | str w8,[x19, #0x44] | `FALL_THROUGH`
<a id="insn-00c3df4c"></a> `00c3df4c` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c3df50"></a> `00c3df50` | `fb 0b 40 f9` | ldr x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3df54"></a> `00c3df54` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3df58"></a> `00c3df58` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3df5c"></a> `00c3df5c` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3df60"></a> `00c3df60` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00c3df64"></a> `00c3df64` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3df68"></a> `00c3df68` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c3df6c"></a> `00c3df6c` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00c3df70"></a> `00c3df70` | `68 46 00 b9` | str w8,[x19, #0x44] | `FALL_THROUGH`
<a id="insn-00c3df74"></a> `00c3df74` | `16 fd 07 36` | tbz w22,#0x0,0x00c3df14 | `CONDITIONAL_JUMP`
<a id="insn-00c3df78"></a> `00c3df78` | `f5 ff ff 17` | b 0x00c3df4c | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c3dbcc`](#insn-00c3dbcc) 範囲 `[['00c3dbcc', '00c3dc07']]`
  - `CONDITIONAL_JUMP` [`00c3dc04`](#insn-00c3dc04) → [`00c3dc8c`](#insn-00c3dc8c)
  - `FALL_THROUGH` [`00c3dc04`](#insn-00c3dc04) → [`00c3dc08`](#insn-00c3dc08)
- ブロック [`00c3dc08`](#insn-00c3dc08) 範囲 `[['00c3dc08', '00c3dc0f']]`
  - `CONDITIONAL_JUMP` [`00c3dc0c`](#insn-00c3dc0c) → [`00c3dd68`](#insn-00c3dd68)
  - `FALL_THROUGH` [`00c3dc0c`](#insn-00c3dc0c) → [`00c3dc10`](#insn-00c3dc10)
- ブロック [`00c3dc10`](#insn-00c3dc10) 範囲 `[['00c3dc10', '00c3dc23']]`
  - `CONDITIONAL_JUMP` [`00c3dc20`](#insn-00c3dc20) → [`00c3dd68`](#insn-00c3dd68)
  - `FALL_THROUGH` [`00c3dc20`](#insn-00c3dc20) → [`00c3dc24`](#insn-00c3dc24)
- ブロック [`00c3dc24`](#insn-00c3dc24) 範囲 `[['00c3dc24', '00c3dc2f']]`
  - `CONDITIONAL_JUMP` [`00c3dc2c`](#insn-00c3dc2c) → [`00c3dc40`](#insn-00c3dc40)
  - `FALL_THROUGH` [`00c3dc2c`](#insn-00c3dc2c) → [`00c3dc30`](#insn-00c3dc30)
- ブロック [`00c3dc30`](#insn-00c3dc30) 範囲 `[['00c3dc30', '00c3dc3f']]`
  - `CONDITIONAL_JUMP` [`00c3dc3c`](#insn-00c3dc3c) → [`00c3dcac`](#insn-00c3dcac)
  - `FALL_THROUGH` [`00c3dc3c`](#insn-00c3dc3c) → [`00c3dc40`](#insn-00c3dc40)
- ブロック [`00c3dc40`](#insn-00c3dc40) 範囲 `[['00c3dc40', '00c3dc4b']]`
  - `CONDITIONAL_JUMP` [`00c3dc48`](#insn-00c3dc48) → [`00c3dd88`](#insn-00c3dd88)
  - `FALL_THROUGH` [`00c3dc48`](#insn-00c3dc48) → [`00c3dc4c`](#insn-00c3dc4c)
- ブロック [`00c3dc4c`](#insn-00c3dc4c) 範囲 `[['00c3dc4c', '00c3dc57']]`
  - `CONDITIONAL_JUMP` [`00c3dc54`](#insn-00c3dc54) → [`00c3dd88`](#insn-00c3dd88)
  - `FALL_THROUGH` [`00c3dc54`](#insn-00c3dc54) → [`00c3dc58`](#insn-00c3dc58)
- ブロック [`00c3dc58`](#insn-00c3dc58) 範囲 `[['00c3dc58', '00c3dc67']]`
  - `CONDITIONAL_JUMP` [`00c3dc64`](#insn-00c3dc64) → [`00c3df14`](#insn-00c3df14)
  - `FALL_THROUGH` [`00c3dc64`](#insn-00c3dc64) → [`00c3dc68`](#insn-00c3dc68)
- ブロック [`00c3dc68`](#insn-00c3dc68) 範囲 `[['00c3dc68', '00c3dc6b']]`
  - `FALL_THROUGH` [`00c3dc68`](#insn-00c3dc68) → [`00c3dc6c`](#insn-00c3dc6c)
- ブロック [`00c3dc6c`](#insn-00c3dc6c) 範囲 `[['00c3dc6c', '00c3dc6f']]`
  - `CONDITIONAL_JUMP` [`00c3dc6c`](#insn-00c3dc6c) → [`00c3df0c`](#insn-00c3df0c)
  - `FALL_THROUGH` [`00c3dc6c`](#insn-00c3dc6c) → [`00c3dc70`](#insn-00c3dc70)
- ブロック [`00c3dc70`](#insn-00c3dc70) 範囲 `[['00c3dc70', '00c3dc7b']]`
  - `FALL_THROUGH` [`00c3dc78`](#insn-00c3dc78) → [`00c3dc7c`](#insn-00c3dc7c)
- ブロック [`00c3dc7c`](#insn-00c3dc7c) 範囲 `[['00c3dc7c', '00c3dc8b']]`
  - `UNCONDITIONAL_JUMP` [`00c3dc88`](#insn-00c3dc88) → [`00c3ddb4`](#insn-00c3ddb4)
- ブロック [`00c3dc8c`](#insn-00c3dc8c) 範囲 `[['00c3dc8c', '00c3dc9b']]`
  - `CONDITIONAL_JUMP` [`00c3dc98`](#insn-00c3dc98) → [`00c3dd68`](#insn-00c3dd68)
  - `FALL_THROUGH` [`00c3dc98`](#insn-00c3dc98) → [`00c3dc9c`](#insn-00c3dc9c)
- ブロック [`00c3dc9c`](#insn-00c3dc9c) 範囲 `[['00c3dc9c', '00c3dcab']]`
  - `CONDITIONAL_JUMP` [`00c3dca8`](#insn-00c3dca8) → [`00c3dc40`](#insn-00c3dc40)
  - `FALL_THROUGH` [`00c3dca8`](#insn-00c3dca8) → [`00c3dcac`](#insn-00c3dcac)
- ブロック [`00c3dcac`](#insn-00c3dcac) 範囲 `[['00c3dcac', '00c3dcbb']]`
  - `CONDITIONAL_JUMP` [`00c3dcb8`](#insn-00c3dcb8) → [`00c3dcc4`](#insn-00c3dcc4)
  - `FALL_THROUGH` [`00c3dcb8`](#insn-00c3dcb8) → [`00c3dcbc`](#insn-00c3dcbc)
- ブロック [`00c3dcbc`](#insn-00c3dcbc) 範囲 `[['00c3dcbc', '00c3dcc3']]`
  - `FALL_THROUGH` [`00c3dcc0`](#insn-00c3dcc0) → [`00c3dcc4`](#insn-00c3dcc4)
- ブロック [`00c3dcc4`](#insn-00c3dcc4) 範囲 `[['00c3dcc4', '00c3dce7']]`
  - `FALL_THROUGH` [`00c3dce4`](#insn-00c3dce4) → [`00c3dce8`](#insn-00c3dce8)
- ブロック [`00c3dce8`](#insn-00c3dce8) 範囲 `[['00c3dce8', '00c3dcf3']]`
  - `CONDITIONAL_JUMP` [`00c3dcf0`](#insn-00c3dcf0) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dcf0`](#insn-00c3dcf0) → [`00c3dcf4`](#insn-00c3dcf4)
- ブロック [`00c3dcf4`](#insn-00c3dcf4) 範囲 `[['00c3dcf4', '00c3dd07']]`
  - `CONDITIONAL_JUMP` [`00c3dd04`](#insn-00c3dd04) → [`00c3dd14`](#insn-00c3dd14)
  - `FALL_THROUGH` [`00c3dd04`](#insn-00c3dd04) → [`00c3dd08`](#insn-00c3dd08)
- ブロック [`00c3dd08`](#insn-00c3dd08) 範囲 `[['00c3dd08', '00c3dd13']]`
  - `CONDITIONAL_JUMP` [`00c3dd10`](#insn-00c3dd10) → [`00c3de2c`](#insn-00c3de2c)
  - `FALL_THROUGH` [`00c3dd10`](#insn-00c3dd10) → [`00c3dd14`](#insn-00c3dd14)
- ブロック [`00c3dd14`](#insn-00c3dd14) 範囲 `[['00c3dd14', '00c3dd1b']]`
  - `UNCONDITIONAL_JUMP` [`00c3dd18`](#insn-00c3dd18) → [`00c3dd48`](#insn-00c3dd48)
- ブロック [`00c3dd1c`](#insn-00c3dd1c) 範囲 `[['00c3dd1c', '00c3dd3b']]`
  - `FALL_THROUGH` [`00c3dd38`](#insn-00c3dd38) → [`00c3dd3c`](#insn-00c3dd3c)
- ブロック [`00c3dd3c`](#insn-00c3dd3c) 範囲 `[['00c3dd3c', '00c3dd47']]`
  - `CONDITIONAL_JUMP` [`00c3dd44`](#insn-00c3dd44) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dd44`](#insn-00c3dd44) → [`00c3dd48`](#insn-00c3dd48)
- ブロック [`00c3dd48`](#insn-00c3dd48) 範囲 `[['00c3dd48', '00c3dd4f']]`
  - `CONDITIONAL_JUMP` [`00c3dd4c`](#insn-00c3dd4c) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dd4c`](#insn-00c3dd4c) → [`00c3dd50`](#insn-00c3dd50)
- ブロック [`00c3dd50`](#insn-00c3dd50) 範囲 `[['00c3dd50', '00c3dd5b']]`
  - `CONDITIONAL_JUMP` [`00c3dd58`](#insn-00c3dd58) → [`00c3dd1c`](#insn-00c3dd1c)
  - `FALL_THROUGH` [`00c3dd58`](#insn-00c3dd58) → [`00c3dd5c`](#insn-00c3dd5c)
- ブロック [`00c3dd5c`](#insn-00c3dd5c) 範囲 `[['00c3dd5c', '00c3dd63']]`
  - `FALL_THROUGH` [`00c3dd60`](#insn-00c3dd60) → [`00c3dd64`](#insn-00c3dd64)
- ブロック [`00c3dd64`](#insn-00c3dd64) 範囲 `[['00c3dd64', '00c3dd67']]`
  - `UNCONDITIONAL_JUMP` [`00c3dd64`](#insn-00c3dd64) → [`00c3dd1c`](#insn-00c3dd1c)
- ブロック [`00c3dd68`](#insn-00c3dd68) 範囲 `[['00c3dd68', '00c3dd73']]`
  - `CONDITIONAL_JUMP` [`00c3dd70`](#insn-00c3dd70) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dd70`](#insn-00c3dd70) → [`00c3dd74`](#insn-00c3dd74)
- ブロック [`00c3dd74`](#insn-00c3dd74) 範囲 `[['00c3dd74', '00c3dd7f']]`
  - `CONDITIONAL_JUMP` [`00c3dd7c`](#insn-00c3dd7c) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dd7c`](#insn-00c3dd7c) → [`00c3dd80`](#insn-00c3dd80)
- ブロック [`00c3dd80`](#insn-00c3dd80) 範囲 `[['00c3dd80', '00c3dd87']]`
  - `UNCONDITIONAL_JUMP` [`00c3dd84`](#insn-00c3dd84) → [`00c3df4c`](#insn-00c3df4c)
- ブロック [`00c3dd88`](#insn-00c3dd88) 範囲 `[['00c3dd88', '00c3dd8f']]`
  - `CONDITIONAL_JUMP` [`00c3dd8c`](#insn-00c3dd8c) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dd8c`](#insn-00c3dd8c) → [`00c3dd90`](#insn-00c3dd90)
- ブロック [`00c3dd90`](#insn-00c3dd90) 範囲 `[['00c3dd90', '00c3dd9b']]`
  - `UNCONDITIONAL_JUMP` [`00c3dd98`](#insn-00c3dd98) → [`00c3df4c`](#insn-00c3df4c)
- ブロック [`00c3dd9c`](#insn-00c3dd9c) 範囲 `[['00c3dd9c', '00c3dda3']]`
  - `CONDITIONAL_JUMP` [`00c3dda0`](#insn-00c3dda0) → [`00c3df6c`](#insn-00c3df6c)
  - `FALL_THROUGH` [`00c3dda0`](#insn-00c3dda0) → [`00c3dda4`](#insn-00c3dda4)
- ブロック [`00c3dda4`](#insn-00c3dda4) 範囲 `[['00c3dda4', '00c3dda7']]`
  - `FALL_THROUGH` [`00c3dda4`](#insn-00c3dda4) → [`00c3dda8`](#insn-00c3dda8)
- ブロック [`00c3dda8`](#insn-00c3dda8) 範囲 `[['00c3dda8', '00c3ddb3']]`
  - `CONDITIONAL_JUMP` [`00c3ddb0`](#insn-00c3ddb0) → [`00c3def4`](#insn-00c3def4)
  - `FALL_THROUGH` [`00c3ddb0`](#insn-00c3ddb0) → [`00c3ddb4`](#insn-00c3ddb4)
- ブロック [`00c3ddb4`](#insn-00c3ddb4) 範囲 `[['00c3ddb4', '00c3ddc3']]`
  - `CONDITIONAL_JUMP` [`00c3ddc0`](#insn-00c3ddc0) → [`00c3ddcc`](#insn-00c3ddcc)
  - `FALL_THROUGH` [`00c3ddc0`](#insn-00c3ddc0) → [`00c3ddc4`](#insn-00c3ddc4)
- ブロック [`00c3ddc4`](#insn-00c3ddc4) 範囲 `[['00c3ddc4', '00c3ddcb']]`
  - `FALL_THROUGH` [`00c3ddc8`](#insn-00c3ddc8) → [`00c3ddcc`](#insn-00c3ddcc)
- ブロック [`00c3ddcc`](#insn-00c3ddcc) 範囲 `[['00c3ddcc', '00c3ddd3']]`
  - `FALL_THROUGH` [`00c3ddd0`](#insn-00c3ddd0) → [`00c3ddd4`](#insn-00c3ddd4)
- ブロック [`00c3ddd4`](#insn-00c3ddd4) 範囲 `[['00c3ddd4', '00c3ddfb']]`
  - `CONDITIONAL_JUMP` [`00c3ddf8`](#insn-00c3ddf8) → [`00c3def4`](#insn-00c3def4)
  - `FALL_THROUGH` [`00c3ddf8`](#insn-00c3ddf8) → [`00c3ddfc`](#insn-00c3ddfc)
- ブロック [`00c3ddfc`](#insn-00c3ddfc) 範囲 `[['00c3ddfc', '00c3de03']]`
  - `CONDITIONAL_JUMP` [`00c3de00`](#insn-00c3de00) → [`00c3dda8`](#insn-00c3dda8)
  - `FALL_THROUGH` [`00c3de00`](#insn-00c3de00) → [`00c3de04`](#insn-00c3de04)
- ブロック [`00c3de04`](#insn-00c3de04) 範囲 `[['00c3de04', '00c3de0b']]`
  - `CONDITIONAL_JUMP` [`00c3de08`](#insn-00c3de08) → [`00c3dd9c`](#insn-00c3dd9c)
  - `FALL_THROUGH` [`00c3de08`](#insn-00c3de08) → [`00c3de0c`](#insn-00c3de0c)
- ブロック [`00c3de0c`](#insn-00c3de0c) 範囲 `[['00c3de0c', '00c3de17']]`
  - `CONDITIONAL_JUMP` [`00c3de14`](#insn-00c3de14) → [`00c3df44`](#insn-00c3df44)
  - `FALL_THROUGH` [`00c3de14`](#insn-00c3de14) → [`00c3de18`](#insn-00c3de18)
- ブロック [`00c3de18`](#insn-00c3de18) 範囲 `[['00c3de18', '00c3de1f']]`
  - `CONDITIONAL_JUMP` [`00c3de1c`](#insn-00c3de1c) → [`00c3df44`](#insn-00c3df44)
  - `FALL_THROUGH` [`00c3de1c`](#insn-00c3de1c) → [`00c3de20`](#insn-00c3de20)
- ブロック [`00c3de20`](#insn-00c3de20) 範囲 `[['00c3de20', '00c3de2b']]`
  - `UNCONDITIONAL_JUMP` [`00c3de28`](#insn-00c3de28) → [`00c3dda8`](#insn-00c3dda8)
- ブロック [`00c3de2c`](#insn-00c3de2c) 範囲 `[['00c3de2c', '00c3de33']]`
  - `CONDITIONAL_JUMP` [`00c3de30`](#insn-00c3de30) → [`00c3de64`](#insn-00c3de64)
  - `FALL_THROUGH` [`00c3de30`](#insn-00c3de30) → [`00c3de34`](#insn-00c3de34)
- ブロック [`00c3de34`](#insn-00c3de34) 範囲 `[['00c3de34', '00c3de37']]`
  - `UNCONDITIONAL_JUMP` [`00c3de34`](#insn-00c3de34) → [`00c3dec8`](#insn-00c3dec8)
- ブロック [`00c3de38`](#insn-00c3de38) 範囲 `[['00c3de38', '00c3de63']]`
  - `CONDITIONAL_JUMP` [`00c3de60`](#insn-00c3de60) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3de60`](#insn-00c3de60) → [`00c3de64`](#insn-00c3de64)
- ブロック [`00c3de64`](#insn-00c3de64) 範囲 `[['00c3de64', '00c3de6b']]`
  - `CONDITIONAL_JUMP` [`00c3de68`](#insn-00c3de68) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3de68`](#insn-00c3de68) → [`00c3de6c`](#insn-00c3de6c)
- ブロック [`00c3de6c`](#insn-00c3de6c) 範囲 `[['00c3de6c', '00c3de77']]`
  - `CONDITIONAL_JUMP` [`00c3de74`](#insn-00c3de74) → [`00c3de84`](#insn-00c3de84)
  - `FALL_THROUGH` [`00c3de74`](#insn-00c3de74) → [`00c3de78`](#insn-00c3de78)
- ブロック [`00c3de78`](#insn-00c3de78) 範囲 `[['00c3de78', '00c3de83']]`
  - `CONDITIONAL_JUMP` [`00c3de80`](#insn-00c3de80) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3de80`](#insn-00c3de80) → [`00c3de84`](#insn-00c3de84)
- ブロック [`00c3de84`](#insn-00c3de84) 範囲 `[['00c3de84', '00c3de8f']]`
  - `CONDITIONAL_JUMP` [`00c3de8c`](#insn-00c3de8c) → [`00c3de38`](#insn-00c3de38)
  - `FALL_THROUGH` [`00c3de8c`](#insn-00c3de8c) → [`00c3de90`](#insn-00c3de90)
- ブロック [`00c3de90`](#insn-00c3de90) 範囲 `[['00c3de90', '00c3de9b']]`
  - `UNCONDITIONAL_JUMP` [`00c3de98`](#insn-00c3de98) → [`00c3de38`](#insn-00c3de38)
- ブロック [`00c3de9c`](#insn-00c3de9c) 範囲 `[['00c3de9c', '00c3dec7']]`
  - `CONDITIONAL_JUMP` [`00c3dec4`](#insn-00c3dec4) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3dec4`](#insn-00c3dec4) → [`00c3dec8`](#insn-00c3dec8)
- ブロック [`00c3dec8`](#insn-00c3dec8) 範囲 `[['00c3dec8', '00c3decf']]`
  - `CONDITIONAL_JUMP` [`00c3decc`](#insn-00c3decc) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3decc`](#insn-00c3decc) → [`00c3ded0`](#insn-00c3ded0)
- ブロック [`00c3ded0`](#insn-00c3ded0) 範囲 `[['00c3ded0', '00c3dedb']]`
  - `CONDITIONAL_JUMP` [`00c3ded8`](#insn-00c3ded8) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3ded8`](#insn-00c3ded8) → [`00c3dedc`](#insn-00c3dedc)
- ブロック [`00c3dedc`](#insn-00c3dedc) 範囲 `[['00c3dedc', '00c3dee7']]`
  - `CONDITIONAL_JUMP` [`00c3dee4`](#insn-00c3dee4) → [`00c3de9c`](#insn-00c3de9c)
  - `FALL_THROUGH` [`00c3dee4`](#insn-00c3dee4) → [`00c3dee8`](#insn-00c3dee8)
- ブロック [`00c3dee8`](#insn-00c3dee8) 範囲 `[['00c3dee8', '00c3def3']]`
  - `UNCONDITIONAL_JUMP` [`00c3def0`](#insn-00c3def0) → [`00c3de9c`](#insn-00c3de9c)
- ブロック [`00c3def4`](#insn-00c3def4) 範囲 `[['00c3def4', '00c3df07']]`
  - `CONDITIONAL_JUMP` [`00c3df04`](#insn-00c3df04) → [`00c3df14`](#insn-00c3df14)
  - `FALL_THROUGH` [`00c3df04`](#insn-00c3df04) → [`00c3df08`](#insn-00c3df08)
- ブロック [`00c3df08`](#insn-00c3df08) 範囲 `[['00c3df08', '00c3df0b']]`
  - `UNCONDITIONAL_JUMP` [`00c3df08`](#insn-00c3df08) → [`00c3df4c`](#insn-00c3df4c)
- ブロック [`00c3df0c`](#insn-00c3df0c) 範囲 `[['00c3df0c', '00c3df13']]`
  - `FALL_THROUGH` [`00c3df10`](#insn-00c3df10) → [`00c3df14`](#insn-00c3df14)
- ブロック [`00c3df14`](#insn-00c3df14) 範囲 `[['00c3df14', '00c3df2b']]`
  - `CONDITIONAL_JUMP` [`00c3df28`](#insn-00c3df28) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3df28`](#insn-00c3df28) → [`00c3df2c`](#insn-00c3df2c)
- ブロック [`00c3df2c`](#insn-00c3df2c) 範囲 `[['00c3df2c', '00c3df37']]`
  - `CONDITIONAL_JUMP` [`00c3df34`](#insn-00c3df34) → [`00c3df4c`](#insn-00c3df4c)
  - `FALL_THROUGH` [`00c3df34`](#insn-00c3df34) → [`00c3df38`](#insn-00c3df38)
- ブロック [`00c3df38`](#insn-00c3df38) 範囲 `[['00c3df38', '00c3df3b']]`
  - `FALL_THROUGH` [`00c3df38`](#insn-00c3df38) → [`00c3df3c`](#insn-00c3df3c)
- ブロック [`00c3df3c`](#insn-00c3df3c) 範囲 `[['00c3df3c', '00c3df43']]`
  - `UNCONDITIONAL_JUMP` [`00c3df40`](#insn-00c3df40) → [`00c3df4c`](#insn-00c3df4c)
- ブロック [`00c3df44`](#insn-00c3df44) 範囲 `[['00c3df44', '00c3df4b']]`
  - `FALL_THROUGH` [`00c3df48`](#insn-00c3df48) → [`00c3df4c`](#insn-00c3df4c)
- ブロック [`00c3df4c`](#insn-00c3df4c) 範囲 `[['00c3df4c', '00c3df6b']]`
- ブロック [`00c3df6c`](#insn-00c3df6c) 範囲 `[['00c3df6c', '00c3df77']]`
  - `CONDITIONAL_JUMP` [`00c3df74`](#insn-00c3df74) → [`00c3df14`](#insn-00c3df14)
  - `FALL_THROUGH` [`00c3df74`](#insn-00c3df74) → [`00c3df78`](#insn-00c3df78)
- ブロック [`00c3df78`](#insn-00c3df78) 範囲 `[['00c3df78', '00c3df7b']]`
  - `UNCONDITIONAL_JUMP` [`00c3df78`](#insn-00c3df78) → [`00c3df4c`](#insn-00c3df4c)

## 命令位置別の参照

- [`00c3dbd0`](#insn-00c3dbd0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dbd4`](#insn-00c3dbd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dbd8`](#insn-00c3dbd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dbdc`](#insn-00c3dbdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dbe0`](#insn-00c3dbe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dbe4`](#insn-00c3dbe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc04`](#insn-00c3dc04) → [`00c3dc8c`](#insn-00c3dc8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc0c`](#insn-00c3dc0c) → [`00c3dd68`](#insn-00c3dd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc1c`](#insn-00c3dc1c) → [`00c604a0`](../00c60/00c604a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c604a0` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc20`](#insn-00c3dc20) → [`00c3dd68`](#insn-00c3dd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc2c`](#insn-00c3dc2c) → [`00c3dc40`](#insn-00c3dc40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc38`](#insn-00c3dc38) → [`00c604a0`](../00c60/00c604a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c604a0` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc3c`](#insn-00c3dc3c) → [`00c3dcac`](#insn-00c3dcac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc48`](#insn-00c3dc48) → [`00c3dd88`](#insn-00c3dd88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc54`](#insn-00c3dc54) → [`00c3dd88`](#insn-00c3dd88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc64`](#insn-00c3dc64) → [`00c3df14`](#insn-00c3df14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc6c`](#insn-00c3dc6c) → [`00c3df0c`](#insn-00c3df0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc88`](#insn-00c3dc88) → [`00c3ddb4`](#insn-00c3ddb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dc98`](#insn-00c3dc98) → [`00c3dd68`](#insn-00c3dd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dca8`](#insn-00c3dca8) → [`00c3dc40`](#insn-00c3dc40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dcb8`](#insn-00c3dcb8) → [`00c3dcc4`](#insn-00c3dcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dcf0`](#insn-00c3dcf0) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd04`](#insn-00c3dd04) → [`00c3dd14`](#insn-00c3dd14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd10`](#insn-00c3dd10) → [`00c3de2c`](#insn-00c3de2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd18`](#insn-00c3dd18) → [`00c3dd48`](#insn-00c3dd48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd44`](#insn-00c3dd44) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd4c`](#insn-00c3dd4c) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd58`](#insn-00c3dd58) → [`00c3dd1c`](#insn-00c3dd1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd64`](#insn-00c3dd64) → [`00c3dd1c`](#insn-00c3dd1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd70`](#insn-00c3dd70) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd7c`](#insn-00c3dd7c) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd84`](#insn-00c3dd84) → [`00c3df4c`](#insn-00c3df4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd8c`](#insn-00c3dd8c) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dd98`](#insn-00c3dd98) → [`00c3df4c`](#insn-00c3df4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dda0`](#insn-00c3dda0) → [`00c3df6c`](#insn-00c3df6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ddb0`](#insn-00c3ddb0) → [`00c3def4`](#insn-00c3def4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ddc0`](#insn-00c3ddc0) → [`00c3ddcc`](#insn-00c3ddcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ddf8`](#insn-00c3ddf8) → [`00c3def4`](#insn-00c3def4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de00`](#insn-00c3de00) → [`00c3dda8`](#insn-00c3dda8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de08`](#insn-00c3de08) → [`00c3dd9c`](#insn-00c3dd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de14`](#insn-00c3de14) → [`00c3df44`](#insn-00c3df44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de1c`](#insn-00c3de1c) → [`00c3df44`](#insn-00c3df44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de28`](#insn-00c3de28) → [`00c3dda8`](#insn-00c3dda8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de30`](#insn-00c3de30) → [`00c3de64`](#insn-00c3de64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de34`](#insn-00c3de34) → [`00c3dec8`](#insn-00c3dec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de60`](#insn-00c3de60) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de68`](#insn-00c3de68) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de74`](#insn-00c3de74) → [`00c3de84`](#insn-00c3de84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de80`](#insn-00c3de80) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de8c`](#insn-00c3de8c) → [`00c3de38`](#insn-00c3de38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3de98`](#insn-00c3de98) → [`00c3de38`](#insn-00c3de38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dec4`](#insn-00c3dec4) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3decc`](#insn-00c3decc) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ded8`](#insn-00c3ded8) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3dee4`](#insn-00c3dee4) → [`00c3de9c`](#insn-00c3de9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3def0`](#insn-00c3def0) → [`00c3de9c`](#insn-00c3de9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df04`](#insn-00c3df04) → [`00c3df14`](#insn-00c3df14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df08`](#insn-00c3df08) → [`00c3df4c`](#insn-00c3df4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df28`](#insn-00c3df28) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df34`](#insn-00c3df34) → [`00c3df4c`](#insn-00c3df4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df40`](#insn-00c3df40) → [`00c3df4c`](#insn-00c3df4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df4c`](#insn-00c3df4c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df50`](#insn-00c3df50) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df54`](#insn-00c3df54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df58`](#insn-00c3df58) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df5c`](#insn-00c3df5c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df60`](#insn-00c3df60) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df74`](#insn-00c3df74) → [`00c3df14`](#insn-00c3df14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3df78`](#insn-00c3df78) → [`00c3df4c`](#insn-00c3df4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3dbd0`](#insn-00c3dbd0)

~~~json
{
  "source": "00c3dbd0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dbd4`](#insn-00c3dbd4)

~~~json
{
  "source": "00c3dbd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dbd8`](#insn-00c3dbd8)

~~~json
{
  "source": "00c3dbd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dbdc`](#insn-00c3dbdc)

~~~json
{
  "source": "00c3dbdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dbe0`](#insn-00c3dbe0)

~~~json
{
  "source": "00c3dbe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dbe4`](#insn-00c3dbe4)

~~~json
{
  "source": "00c3dbe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc04`](#insn-00c3dc04)

~~~json
{
  "source": "00c3dc04",
  "target": "00c3dc8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc0c`](#insn-00c3dc0c)

~~~json
{
  "source": "00c3dc0c",
  "target": "00c3dd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc1c`](#insn-00c3dc1c)

~~~json
{
  "source": "00c3dc1c",
  "target": "00c604a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3dc20`](#insn-00c3dc20)

~~~json
{
  "source": "00c3dc20",
  "target": "00c3dd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc2c`](#insn-00c3dc2c)

~~~json
{
  "source": "00c3dc2c",
  "target": "00c3dc40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc38`](#insn-00c3dc38)

~~~json
{
  "source": "00c3dc38",
  "target": "00c604a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3dc3c`](#insn-00c3dc3c)

~~~json
{
  "source": "00c3dc3c",
  "target": "00c3dcac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc48`](#insn-00c3dc48)

~~~json
{
  "source": "00c3dc48",
  "target": "00c3dd88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc54`](#insn-00c3dc54)

~~~json
{
  "source": "00c3dc54",
  "target": "00c3dd88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc64`](#insn-00c3dc64)

~~~json
{
  "source": "00c3dc64",
  "target": "00c3df14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc6c`](#insn-00c3dc6c)

~~~json
{
  "source": "00c3dc6c",
  "target": "00c3df0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc88`](#insn-00c3dc88)

~~~json
{
  "source": "00c3dc88",
  "target": "00c3ddb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dc98`](#insn-00c3dc98)

~~~json
{
  "source": "00c3dc98",
  "target": "00c3dd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dca8`](#insn-00c3dca8)

~~~json
{
  "source": "00c3dca8",
  "target": "00c3dc40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dcb8`](#insn-00c3dcb8)

~~~json
{
  "source": "00c3dcb8",
  "target": "00c3dcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dcf0`](#insn-00c3dcf0)

~~~json
{
  "source": "00c3dcf0",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd04`](#insn-00c3dd04)

~~~json
{
  "source": "00c3dd04",
  "target": "00c3dd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd10`](#insn-00c3dd10)

~~~json
{
  "source": "00c3dd10",
  "target": "00c3de2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd18`](#insn-00c3dd18)

~~~json
{
  "source": "00c3dd18",
  "target": "00c3dd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd44`](#insn-00c3dd44)

~~~json
{
  "source": "00c3dd44",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd4c`](#insn-00c3dd4c)

~~~json
{
  "source": "00c3dd4c",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd58`](#insn-00c3dd58)

~~~json
{
  "source": "00c3dd58",
  "target": "00c3dd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd64`](#insn-00c3dd64)

~~~json
{
  "source": "00c3dd64",
  "target": "00c3dd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd70`](#insn-00c3dd70)

~~~json
{
  "source": "00c3dd70",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd7c`](#insn-00c3dd7c)

~~~json
{
  "source": "00c3dd7c",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd84`](#insn-00c3dd84)

~~~json
{
  "source": "00c3dd84",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd8c`](#insn-00c3dd8c)

~~~json
{
  "source": "00c3dd8c",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dd98`](#insn-00c3dd98)

~~~json
{
  "source": "00c3dd98",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dda0`](#insn-00c3dda0)

~~~json
{
  "source": "00c3dda0",
  "target": "00c3df6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ddb0`](#insn-00c3ddb0)

~~~json
{
  "source": "00c3ddb0",
  "target": "00c3def4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ddc0`](#insn-00c3ddc0)

~~~json
{
  "source": "00c3ddc0",
  "target": "00c3ddcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ddf8`](#insn-00c3ddf8)

~~~json
{
  "source": "00c3ddf8",
  "target": "00c3def4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de00`](#insn-00c3de00)

~~~json
{
  "source": "00c3de00",
  "target": "00c3dda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de08`](#insn-00c3de08)

~~~json
{
  "source": "00c3de08",
  "target": "00c3dd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de14`](#insn-00c3de14)

~~~json
{
  "source": "00c3de14",
  "target": "00c3df44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de1c`](#insn-00c3de1c)

~~~json
{
  "source": "00c3de1c",
  "target": "00c3df44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de28`](#insn-00c3de28)

~~~json
{
  "source": "00c3de28",
  "target": "00c3dda8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de30`](#insn-00c3de30)

~~~json
{
  "source": "00c3de30",
  "target": "00c3de64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de34`](#insn-00c3de34)

~~~json
{
  "source": "00c3de34",
  "target": "00c3dec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de60`](#insn-00c3de60)

~~~json
{
  "source": "00c3de60",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de68`](#insn-00c3de68)

~~~json
{
  "source": "00c3de68",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de74`](#insn-00c3de74)

~~~json
{
  "source": "00c3de74",
  "target": "00c3de84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de80`](#insn-00c3de80)

~~~json
{
  "source": "00c3de80",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de8c`](#insn-00c3de8c)

~~~json
{
  "source": "00c3de8c",
  "target": "00c3de38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3de98`](#insn-00c3de98)

~~~json
{
  "source": "00c3de98",
  "target": "00c3de38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dec4`](#insn-00c3dec4)

~~~json
{
  "source": "00c3dec4",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3decc`](#insn-00c3decc)

~~~json
{
  "source": "00c3decc",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ded8`](#insn-00c3ded8)

~~~json
{
  "source": "00c3ded8",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3dee4`](#insn-00c3dee4)

~~~json
{
  "source": "00c3dee4",
  "target": "00c3de9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3def0`](#insn-00c3def0)

~~~json
{
  "source": "00c3def0",
  "target": "00c3de9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df04`](#insn-00c3df04)

~~~json
{
  "source": "00c3df04",
  "target": "00c3df14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df08`](#insn-00c3df08)

~~~json
{
  "source": "00c3df08",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df28`](#insn-00c3df28)

~~~json
{
  "source": "00c3df28",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df34`](#insn-00c3df34)

~~~json
{
  "source": "00c3df34",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df40`](#insn-00c3df40)

~~~json
{
  "source": "00c3df40",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df4c`](#insn-00c3df4c)

~~~json
{
  "source": "00c3df4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df50`](#insn-00c3df50)

~~~json
{
  "source": "00c3df50",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df54`](#insn-00c3df54)

~~~json
{
  "source": "00c3df54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df58`](#insn-00c3df58)

~~~json
{
  "source": "00c3df58",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df5c`](#insn-00c3df5c)

~~~json
{
  "source": "00c3df5c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df60`](#insn-00c3df60)

~~~json
{
  "source": "00c3df60",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df74`](#insn-00c3df74)

~~~json
{
  "source": "00c3df74",
  "target": "00c3df14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3df78`](#insn-00c3df78)

~~~json
{
  "source": "00c3df78",
  "target": "00c3df4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

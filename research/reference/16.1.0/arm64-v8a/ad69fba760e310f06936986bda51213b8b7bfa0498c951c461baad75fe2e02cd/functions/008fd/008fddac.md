# 008fddac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008fb5e4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md) · 移動量 `+0x27c8`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0049.md#compare-c9270281a5d7de1859809a83eeec2ab8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008fddac",
  "name": "FUN_008fddac",
  "size": 712,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "989f934d451d6c646fcb63dc3b6fdcbb3a7aae08ab62c86c1fc3d0ce954ba9e6",
  "source_text_sha256": "989f934d451d6c646fcb63dc3b6fdcbb3a7aae08ab62c86c1fc3d0ce954ba9e6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008fddac",
        "008fe073"
      ]
    ],
    "bytes_sha256": "45b773a45deb87c954ac47d8ab91bcb8b960d0565d966bbcf9032a3e9e72248d",
    "instruction_count": 178,
    "instruction_bytes": 712,
    "body_bytes": 712,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [008fd938](../008fd/008fd938.md)

## 呼び出し先

- [008fd938](../008fd/008fd938.md)
- [008fdc3c](../008fd/008fdc3c.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 5850 bytes

~~~c

void FUN_008fddac(undefined4 *param_1,undefined4 *param_2,ulong param_3,undefined4 *param_4)

{
  undefined8 *puVar1;
  undefined8 *puVar2;
  undefined4 *puVar3;
  bool bVar4;
  ulong uVar5;
  ulong uVar6;
  undefined4 *puVar7;
  undefined4 *puVar8;
  undefined4 *puVar9;
  undefined4 *puVar10;
  long lVar11;
  ulong uVar12;
  undefined4 *puVar13;
  undefined4 *puVar14;
  long lVar15;
  undefined8 uVar16;
  undefined8 uVar17;
  undefined8 uVar18;
  
  if (param_3 == 0) {
    return;
  }
                    /* catch() { ... } // from try @ 008fdb08 with catch @ 008fddbc */
                    /* catch() { ... } // from try @ 008fdaf4 with catch @ 008fddc4 */
                    /* catch() { ... } // from try @ 008fd9f4 with catch @ 008fddcc */
  puVar10 = param_4;
  puVar14 = param_1;
  if (param_3 != 1) {
                    /* catch() { ... } // from try @ 008fdb30 with catch @ 008fdddc */
    if (param_3 != 2) {
      if (8 < (long)param_3) {
        uVar5 = param_3 >> 1;
        puVar14 = param_1 + uVar5;
        FUN_008fd938(param_1,puVar14,uVar5,param_4,uVar5);
        FUN_008fd938(puVar14,param_2,param_3 - uVar5,param_4 + uVar5,param_3 - uVar5);
        puVar8 = puVar14;
        puVar9 = param_4;
        puVar10 = param_1;
        do {
          puVar7 = puVar8;
          if (puVar7 == param_2) {
            if (puVar10 == puVar14) {
              return;
            }
            uVar5 = (long)param_1 + (uVar5 * 4 - (long)puVar10) + -4;
            if ((0x1b < uVar5) && (0x1f < (ulong)((long)param_4 - (long)puVar10))) {
              lVar15 = 0;
              uVar5 = (uVar5 >> 2) + 1;
              uVar12 = uVar5 & 0x7ffffffffffffff8;
              uVar6 = uVar12;
              do {
                puVar1 = (undefined8 *)((long)puVar10 + lVar15);
                puVar2 = (undefined8 *)((long)puVar9 + lVar15);
                uVar6 = uVar6 - 8;
                uVar16 = *puVar1;
                uVar18 = puVar1[3];
                uVar17 = puVar1[2];
                lVar15 = lVar15 + 0x20;
                puVar2[1] = puVar1[1];
                *puVar2 = uVar16;
                puVar2[3] = uVar18;
                puVar2[2] = uVar17;
              } while (uVar6 != 0);
              puVar9 = puVar9 + uVar12;
              puVar10 = puVar10 + uVar12;
              if (uVar5 == uVar12) {
                return;
              }
            }
            do {
              puVar8 = puVar10 + 1;
              *puVar9 = *puVar10;
              puVar9 = puVar9 + 1;
              puVar10 = puVar8;
            } while (puVar8 != puVar14);
            return;
          }
          uVar6 = FUN_008fdc3c(*puVar7,*puVar10);
          bVar4 = (uVar6 & 1) == 0;
          param_4 = param_4 + 1;
          puVar3 = puVar7;
          if (bVar4) {
            puVar3 = puVar10;
          }
          lVar15 = 0;
          if (bVar4) {
            lVar15 = 4;
          }
          puVar10 = (undefined4 *)((long)puVar10 + lVar15);
          lVar15 = 4;
          if (bVar4) {
            lVar15 = 0;
          }
          puVar8 = (undefined4 *)((long)puVar7 + lVar15);
          puVar13 = puVar9 + 1;
          *puVar9 = *puVar3;
          puVar9 = puVar13;
        } while (puVar10 != puVar14);
        if (puVar8 == param_2) {
          return;
        }
        uVar5 = (long)param_2 + (-lVar15 - (long)puVar7) + -4;
        if ((0x2b < uVar5) && (0x1f < (ulong)((long)param_4 + (-lVar15 - (long)puVar7)))) {
          lVar11 = 0;
          uVar5 = (uVar5 >> 2) + 1;
          uVar12 = uVar5 & 0x7ffffffffffffff8;
          uVar6 = uVar12;
          do {
            puVar1 = (undefined8 *)((long)puVar7 + lVar11 + lVar15);
            puVar2 = (undefined8 *)((long)puVar13 + lVar11);
            uVar6 = uVar6 - 8;
            uVar16 = *puVar1;
            uVar18 = puVar1[3];
            uVar17 = puVar1[2];
            lVar11 = lVar11 + 0x20;
            puVar2[1] = puVar1[1];
            *puVar2 = uVar16;
            puVar2[3] = uVar18;
            puVar2[2] = uVar17;
          } while (uVar6 != 0);
          puVar8 = puVar8 + uVar12;
          puVar13 = puVar13 + uVar12;
          if (uVar5 == uVar12) {
            return;
          }
        }
        do {
          puVar14 = puVar8 + 1;
          *puVar13 = *puVar8;
          puVar8 = puVar14;
          puVar13 = puVar13 + 1;
        } while (puVar14 != param_2);
        return;
      }
      if (param_1 == param_2) {
        return;
      }
      *param_4 = *param_1;
      if (param_1 + 1 == param_2) {
        return;
      }
      lVar15 = 0;
      puVar14 = param_1 + 1;
      do {
        uVar5 = FUN_008fdc3c(*puVar14,*puVar10);
        puVar8 = puVar10 + 1;
        if (((uVar5 & 1) != 0) &&
           (puVar10[1] = *puVar10, puVar8 = param_4, lVar11 = lVar15, puVar10 != param_4)) {
          do {
            puVar8 = (undefined4 *)((long)param_4 + lVar11);
            uVar5 = FUN_008fdc3c(*puVar14,puVar8[-1]);
            if ((uVar5 & 1) == 0) break;
            lVar11 = lVar11 + -4;
            *puVar8 = puVar8[-1];
            puVar8 = param_4;
          } while (lVar11 != 0);
        }
        puVar9 = puVar14 + 1;
                    /* catch() { ... } // from try @ 008fda00 with catch @ 008fde64
                       catch() { ... } // from try @ 008fdab4 with catch @ 008fde64 */
        lVar15 = lVar15 + 4;
                    /* catch() { ... } // from try @ 008fda2c with catch @ 008fde68 */
        *puVar8 = *puVar14;
        puVar14 = puVar9;
        puVar10 = puVar10 + 1;
        if (puVar9 == param_2) {
          return;
        }
      } while( true );
    }
    param_2 = param_2 + -1;
    uVar5 = FUN_008fdc3c(*param_2,*param_1);
    if ((uVar5 & 1) == 0) {
      puVar14 = param_2;
      param_2 = param_1;
    }
    puVar10 = param_4 + 1;
    *param_4 = *param_2;
  }
  *puVar10 = *puVar14;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008fddac"></a> `008fddac` | `e2 03 00 b4` | cbz x2,0x008fde28 | `CONDITIONAL_JUMP`
<a id="insn-008fddb0"></a> `008fddb0` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-008fddb4"></a> `008fddb4` | `fb 0b 00 f9` | str x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008fddb8"></a> `008fddb8` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008fddbc"></a> `008fddbc` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008fddc0"></a> `008fddc0` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008fddc4"></a> `008fddc4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008fddc8"></a> `008fddc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008fddcc"></a> `008fddcc` | `f3 03 03 aa` | mov x19,x3 | `FALL_THROUGH`
<a id="insn-008fddd0"></a> `008fddd0` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-008fddd4"></a> `008fddd4` | `5f 04 00 f1` | cmp x2,#0x1 | `FALL_THROUGH`
<a id="insn-008fddd8"></a> `008fddd8` | `80 01 00 54` | b.eq 0x008fde08 | `CONDITIONAL_JUMP`
<a id="insn-008fdddc"></a> `008fdddc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-008fdde0"></a> `008fdde0` | `5f 08 00 f1` | cmp x2,#0x2 | `FALL_THROUGH`
<a id="insn-008fdde4"></a> `008fdde4` | `41 02 00 54` | b.ne 0x008fde2c | `CONDITIONAL_JUMP`
<a id="insn-008fdde8"></a> `008fdde8` | `80 ce 5f b8` | ldr w0,[x20, #-0x4]! | `FALL_THROUGH`
<a id="insn-008fddec"></a> `008fddec` | `a1 02 40 b9` | ldr w1,[x21] | `FALL_THROUGH`
<a id="insn-008fddf0"></a> `008fddf0` | `93 ff ff 97` | bl 0x008fdc3c | `UNCONDITIONAL_CALL`
<a id="insn-008fddf4"></a> `008fddf4` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-008fddf8"></a> `008fddf8` | `88 12 95 9a` | csel x8,x20,x21,ne | `FALL_THROUGH`
<a id="insn-008fddfc"></a> `008fddfc` | `b5 12 94 9a` | csel x21,x21,x20,ne | `FALL_THROUGH`
<a id="insn-008fde00"></a> `008fde00` | `08 01 40 b9` | ldr w8,[x8] | `FALL_THROUGH`
<a id="insn-008fde04"></a> `008fde04` | `68 46 00 b8` | str w8,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-008fde08"></a> `008fde08` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-008fde0c"></a> `008fde0c` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-008fde10"></a> `008fde10` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008fde14"></a> `008fde14` | `fb 0b 40 f9` | ldr x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008fde18"></a> `008fde18` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008fde1c"></a> `008fde1c` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008fde20"></a> `008fde20` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008fde24"></a> `008fde24` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-008fde28"></a> `008fde28` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008fde2c"></a> `008fde2c` | `5f 20 00 f1` | cmp x2,#0x8 | `FALL_THROUGH`
<a id="insn-008fde30"></a> `008fde30` | `cc 04 00 54` | b.gt 0x008fdec8 | `CONDITIONAL_JUMP`
<a id="insn-008fde34"></a> `008fde34` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008fde38"></a> `008fde38` | `c0 fe ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fde3c"></a> `008fde3c` | `a8 46 40 b8` | ldr w8,[x21], #0x4 | `FALL_THROUGH`
<a id="insn-008fde40"></a> `008fde40` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008fde44"></a> `008fde44` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-008fde48"></a> `008fde48` | `40 fe ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fde4c"></a> `008fde4c` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-008fde50"></a> `008fde50` | `f7 03 13 aa` | mov x23,x19 | `FALL_THROUGH`
<a id="insn-008fde54"></a> `008fde54` | `07 00 00 14` | b 0x008fde70 | `UNCONDITIONAL_JUMP`
<a id="insn-008fde58"></a> `008fde58` | `f8 03 13 aa` | mov x24,x19 | `FALL_THROUGH`
<a id="insn-008fde5c"></a> `008fde5c` | `a8 46 40 b8` | ldr w8,[x21], #0x4 | `FALL_THROUGH`
<a id="insn-008fde60"></a> `008fde60` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008fde64"></a> `008fde64` | `d6 12 00 91` | add x22,x22,#0x4 | `FALL_THROUGH`
<a id="insn-008fde68"></a> `008fde68` | `08 03 00 b9` | str w8,[x24] | `FALL_THROUGH`
<a id="insn-008fde6c"></a> `008fde6c` | `20 fd ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fde70"></a> `008fde70` | `f9 03 17 aa` | mov x25,x23 | `FALL_THROUGH`
<a id="insn-008fde74"></a> `008fde74` | `e1 46 40 b8` | ldr w1,[x23], #0x4 | `FALL_THROUGH`
<a id="insn-008fde78"></a> `008fde78` | `a0 02 40 b9` | ldr w0,[x21] | `FALL_THROUGH`
<a id="insn-008fde7c"></a> `008fde7c` | `70 ff ff 97` | bl 0x008fdc3c | `UNCONDITIONAL_CALL`
<a id="insn-008fde80"></a> `008fde80` | `f8 03 17 aa` | mov x24,x23 | `FALL_THROUGH`
<a id="insn-008fde84"></a> `008fde84` | `c0 fe 07 36` | tbz w0,#0x0,0x008fde5c | `CONDITIONAL_JUMP`
<a id="insn-008fde88"></a> `008fde88` | `28 03 40 b9` | ldr w8,[x25] | `FALL_THROUGH`
<a id="insn-008fde8c"></a> `008fde8c` | `3f 03 13 eb` | cmp x25,x19 | `FALL_THROUGH`
<a id="insn-008fde90"></a> `008fde90` | `f8 03 13 aa` | mov x24,x19 | `FALL_THROUGH`
<a id="insn-008fde94"></a> `008fde94` | `28 07 00 b9` | str w8,[x25, #0x4] | `FALL_THROUGH`
<a id="insn-008fde98"></a> `008fde98` | `20 fe ff 54` | b.eq 0x008fde5c | `CONDITIONAL_JUMP`
<a id="insn-008fde9c"></a> `008fde9c` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-008fdea0"></a> `008fdea0` | `78 02 19 8b` | add x24,x19,x25 | `FALL_THROUGH`
<a id="insn-008fdea4"></a> `008fdea4` | `a0 02 40 b9` | ldr w0,[x21] | `FALL_THROUGH`
<a id="insn-008fdea8"></a> `008fdea8` | `01 c3 5f b8` | ldur w1,[x24, #-0x4] | `FALL_THROUGH`
<a id="insn-008fdeac"></a> `008fdeac` | `64 ff ff 97` | bl 0x008fdc3c | `UNCONDITIONAL_CALL`
<a id="insn-008fdeb0"></a> `008fdeb0` | `60 fd 07 36` | tbz w0,#0x0,0x008fde5c | `CONDITIONAL_JUMP`
<a id="insn-008fdeb4"></a> `008fdeb4` | `08 c3 5f b8` | ldur w8,[x24, #-0x4] | `FALL_THROUGH`
<a id="insn-008fdeb8"></a> `008fdeb8` | `39 13 00 f1` | subs x25,x25,#0x4 | `FALL_THROUGH`
<a id="insn-008fdebc"></a> `008fdebc` | `08 03 00 b9` | str w8,[x24] | `FALL_THROUGH`
<a id="insn-008fdec0"></a> `008fdec0` | `01 ff ff 54` | b.ne 0x008fdea0 | `CONDITIONAL_JUMP`
<a id="insn-008fdec4"></a> `008fdec4` | `e5 ff ff 17` | b 0x008fde58 | `UNCONDITIONAL_JUMP`
<a id="insn-008fdec8"></a> `008fdec8` | `57 fc 41 d3` | lsr x23,x2,#0x1 | `FALL_THROUGH`
<a id="insn-008fdecc"></a> `008fdecc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-008fded0"></a> `008fded0` | `f9 03 02 aa` | mov x25,x2 | `FALL_THROUGH`
<a id="insn-008fded4"></a> `008fded4` | `e3 03 13 aa` | mov x3,x19 | `FALL_THROUGH`
<a id="insn-008fded8"></a> `008fded8` | `f8 f6 7e d3` | lsl x24,x23,#0x2 | `FALL_THROUGH`
<a id="insn-008fdedc"></a> `008fdedc` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-008fdee0"></a> `008fdee0` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-008fdee4"></a> `008fdee4` | `b6 02 18 8b` | add x22,x21,x24 | `FALL_THROUGH`
<a id="insn-008fdee8"></a> `008fdee8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-008fdeec"></a> `008fdeec` | `93 fe ff 97` | bl 0x008fd938 | `UNCONDITIONAL_CALL`
<a id="insn-008fdef0"></a> `008fdef0` | `22 03 17 cb` | sub x2,x25,x23 | `FALL_THROUGH`
<a id="insn-008fdef4"></a> `008fdef4` | `63 02 18 8b` | add x3,x19,x24 | `FALL_THROUGH`
<a id="insn-008fdef8"></a> `008fdef8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-008fdefc"></a> `008fdefc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-008fdf00"></a> `008fdf00` | `e4 03 02 aa` | mov x4,x2 | `FALL_THROUGH`
<a id="insn-008fdf04"></a> `008fdf04` | `8d fe ff 97` | bl 0x008fd938 | `UNCONDITIONAL_CALL`
<a id="insn-008fdf08"></a> `008fdf08` | `9b 00 80 52` | mov w27,#0x4 | `FALL_THROUGH`
<a id="insn-008fdf0c"></a> `008fdf0c` | `fa 03 13 aa` | mov x26,x19 | `FALL_THROUGH`
<a id="insn-008fdf10"></a> `008fdf10` | `f8 03 15 aa` | mov x24,x21 | `FALL_THROUGH`
<a id="insn-008fdf14"></a> `008fdf14` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-008fdf18"></a> `008fdf18` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-008fdf1c"></a> `008fdf1c` | `60 06 00 54` | b.eq 0x008fdfe8 | `CONDITIONAL_JUMP`
<a id="insn-008fdf20"></a> `008fdf20` | `00 01 40 b9` | ldr w0,[x8] | `FALL_THROUGH`
<a id="insn-008fdf24"></a> `008fdf24` | `01 03 40 b9` | ldr w1,[x24] | `FALL_THROUGH`
<a id="insn-008fdf28"></a> `008fdf28` | `f9 03 08 aa` | mov x25,x8 | `FALL_THROUGH`
<a id="insn-008fdf2c"></a> `008fdf2c` | `44 ff ff 97` | bl 0x008fdc3c | `UNCONDITIONAL_CALL`
<a id="insn-008fdf30"></a> `008fdf30` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-008fdf34"></a> `008fdf34` | `5a 13 00 91` | add x26,x26,#0x4 | `FALL_THROUGH`
<a id="insn-008fdf38"></a> `008fdf38` | `28 13 98 9a` | csel x8,x25,x24,ne | `FALL_THROUGH`
<a id="insn-008fdf3c"></a> `008fdf3c` | `e9 13 9b 9a` | csel x9,xzr,x27,ne | `FALL_THROUGH`
<a id="insn-008fdf40"></a> `008fdf40` | `18 03 09 8b` | add x24,x24,x9 | `FALL_THROUGH`
<a id="insn-008fdf44"></a> `008fdf44` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-008fdf48"></a> `008fdf48` | `69 13 9f 9a` | csel x9,x27,xzr,ne | `FALL_THROUGH`
<a id="insn-008fdf4c"></a> `008fdf4c` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-008fdf50"></a> `008fdf50` | `28 03 09 8b` | add x8,x25,x9 | `FALL_THROUGH`
<a id="insn-008fdf54"></a> `008fdf54` | `6a 46 00 b8` | str w10,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-008fdf58"></a> `008fdf58` | `01 fe ff 54` | b.ne 0x008fdf18 | `CONDITIONAL_JUMP`
<a id="insn-008fdf5c"></a> `008fdf5c` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-008fdf60"></a> `008fdf60` | `80 f5 ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fdf64"></a> `008fdf64` | `8a 02 19 cb` | sub x10,x20,x25 | `FALL_THROUGH`
<a id="insn-008fdf68"></a> `008fdf68` | `4a 01 09 cb` | sub x10,x10,x9 | `FALL_THROUGH`
<a id="insn-008fdf6c"></a> `008fdf6c` | `4b 11 00 d1` | sub x11,x10,#0x4 | `FALL_THROUGH`
<a id="insn-008fdf70"></a> `008fdf70` | `7f b1 00 f1` | cmp x11,#0x2c | `FALL_THROUGH`
<a id="insn-008fdf74"></a> `008fdf74` | `03 03 00 54` | b.cc 0x008fdfd4 | `CONDITIONAL_JUMP`
<a id="insn-008fdf78"></a> `008fdf78` | `4a 03 19 cb` | sub x10,x26,x25 | `FALL_THROUGH`
<a id="insn-008fdf7c"></a> `008fdf7c` | `4a 01 09 cb` | sub x10,x10,x9 | `FALL_THROUGH`
<a id="insn-008fdf80"></a> `008fdf80` | `5f 81 00 f1` | cmp x10,#0x20 | `FALL_THROUGH`
<a id="insn-008fdf84"></a> `008fdf84` | `83 02 00 54` | b.cc 0x008fdfd4 | `CONDITIONAL_JUMP`
<a id="insn-008fdf88"></a> `008fdf88` | `6b fd 42 d3` | lsr x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-008fdf8c"></a> `008fdf8c` | `ea 03 1f aa` | mov x10,xzr | `FALL_THROUGH`
<a id="insn-008fdf90"></a> `008fdf90` | `29 03 09 8b` | add x9,x25,x9 | `FALL_THROUGH`
<a id="insn-008fdf94"></a> `008fdf94` | `6b 05 00 91` | add x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-008fdf98"></a> `008fdf98` | `6c ed 7d 92` | and x12,x11,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-008fdf9c"></a> `008fdf9c` | `8e f5 7e d3` | lsl x14,x12,#0x2 | `FALL_THROUGH`
<a id="insn-008fdfa0"></a> `008fdfa0` | `6d 02 0e 8b` | add x13,x19,x14 | `FALL_THROUGH`
<a id="insn-008fdfa4"></a> `008fdfa4` | `08 01 0e 8b` | add x8,x8,x14 | `FALL_THROUGH`
<a id="insn-008fdfa8"></a> `008fdfa8` | `ee 03 0c aa` | mov x14,x12 | `FALL_THROUGH`
<a id="insn-008fdfac"></a> `008fdfac` | `2f 01 0a 8b` | add x15,x9,x10 | `FALL_THROUGH`
<a id="insn-008fdfb0"></a> `008fdfb0` | `70 02 0a 8b` | add x16,x19,x10 | `FALL_THROUGH`
<a id="insn-008fdfb4"></a> `008fdfb4` | `ce 21 00 f1` | subs x14,x14,#0x8 | `FALL_THROUGH`
<a id="insn-008fdfb8"></a> `008fdfb8` | `e0 05 40 ad` | ldp q0,q1,[x15] | `FALL_THROUGH`
<a id="insn-008fdfbc"></a> `008fdfbc` | `4a 81 00 91` | add x10,x10,#0x20 | `FALL_THROUGH`
<a id="insn-008fdfc0"></a> `008fdfc0` | `00 06 00 ad` | stp q0,q1,[x16] | `FALL_THROUGH`
<a id="insn-008fdfc4"></a> `008fdfc4` | `41 ff ff 54` | b.ne 0x008fdfac | `CONDITIONAL_JUMP`
<a id="insn-008fdfc8"></a> `008fdfc8` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-008fdfcc"></a> `008fdfcc` | `f3 03 0d aa` | mov x19,x13 | `FALL_THROUGH`
<a id="insn-008fdfd0"></a> `008fdfd0` | `00 f2 ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fdfd4"></a> `008fdfd4` | `09 45 40 b8` | ldr w9,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-008fdfd8"></a> `008fdfd8` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-008fdfdc"></a> `008fdfdc` | `69 46 00 b8` | str w9,[x19], #0x4 | `FALL_THROUGH`
<a id="insn-008fdfe0"></a> `008fdfe0` | `a1 ff ff 54` | b.ne 0x008fdfd4 | `CONDITIONAL_JUMP`
<a id="insn-008fdfe4"></a> `008fdfe4` | `8b ff ff 17` | b 0x008fde10 | `UNCONDITIONAL_JUMP`
<a id="insn-008fdfe8"></a> `008fdfe8` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-008fdfec"></a> `008fdfec` | `20 f1 ff 54` | b.eq 0x008fde10 | `CONDITIONAL_JUMP`
<a id="insn-008fdff0"></a> `008fdff0` | `a8 0a 17 8b` | add x8,x21,x23, LSL #0x2 | `FALL_THROUGH`
<a id="insn-008fdff4"></a> `008fdff4` | `08 01 18 cb` | sub x8,x8,x24 | `FALL_THROUGH`
<a id="insn-008fdff8"></a> `008fdff8` | `08 11 00 d1` | sub x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-008fdffc"></a> `008fdffc` | `1f 71 00 f1` | cmp x8,#0x1c | `FALL_THROUGH`
<a id="insn-008fe000"></a> `008fe000` | `83 00 00 54` | b.cc 0x008fe010 | `CONDITIONAL_JUMP`
<a id="insn-008fe004"></a> `008fe004` | `49 03 18 cb` | sub x9,x26,x24 | `FALL_THROUGH`
<a id="insn-008fe008"></a> `008fe008` | `3f 81 00 f1` | cmp x9,#0x20 | `FALL_THROUGH`
<a id="insn-008fe00c"></a> `008fe00c` | `02 01 00 54` | b.cs 0x008fe02c | `CONDITIONAL_JUMP`
<a id="insn-008fe010"></a> `008fe010` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-008fe014"></a> `008fe014` | `e9 03 18 aa` | mov x9,x24 | `FALL_THROUGH`
<a id="insn-008fe018"></a> `008fe018` | `2a 45 40 b8` | ldr w10,[x9], #0x4 | `FALL_THROUGH`
<a id="insn-008fe01c"></a> `008fe01c` | `3f 01 16 eb` | cmp x9,x22 | `FALL_THROUGH`
<a id="insn-008fe020"></a> `008fe020` | `0a 45 00 b8` | str w10,[x8], #0x4 | `FALL_THROUGH`
<a id="insn-008fe024"></a> `008fe024` | `a1 ff ff 54` | b.ne 0x008fe018 | `CONDITIONAL_JUMP`
<a id="insn-008fe028"></a> `008fe028` | `7a ff ff 17` | b 0x008fde10 | `UNCONDITIONAL_JUMP`
<a id="insn-008fe02c"></a> `008fe02c` | `08 fd 42 d3` | lsr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-008fe030"></a> `008fe030` | `ea 03 1f aa` | mov x10,xzr | `FALL_THROUGH`
<a id="insn-008fe034"></a> `008fe034` | `0b 05 00 91` | add x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-008fe038"></a> `008fe038` | `6c ed 7d 92` | and x12,x11,#0x7ffffffffffffff8 | `FALL_THROUGH`
<a id="insn-008fe03c"></a> `008fe03c` | `89 f5 7e d3` | lsl x9,x12,#0x2 | `FALL_THROUGH`
<a id="insn-008fe040"></a> `008fe040` | `ed 03 0c aa` | mov x13,x12 | `FALL_THROUGH`
<a id="insn-008fe044"></a> `008fe044` | `68 02 09 8b` | add x8,x19,x9 | `FALL_THROUGH`
<a id="insn-008fe048"></a> `008fe048` | `09 03 09 8b` | add x9,x24,x9 | `FALL_THROUGH`
<a id="insn-008fe04c"></a> `008fe04c` | `0e 03 0a 8b` | add x14,x24,x10 | `FALL_THROUGH`
<a id="insn-008fe050"></a> `008fe050` | `6f 02 0a 8b` | add x15,x19,x10 | `FALL_THROUGH`
<a id="insn-008fe054"></a> `008fe054` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-008fe058"></a> `008fe058` | `c0 05 40 ad` | ldp q0,q1,[x14] | `FALL_THROUGH`
<a id="insn-008fe05c"></a> `008fe05c` | `4a 81 00 91` | add x10,x10,#0x20 | `FALL_THROUGH`
<a id="insn-008fe060"></a> `008fe060` | `e0 05 00 ad` | stp q0,q1,[x15] | `FALL_THROUGH`
<a id="insn-008fe064"></a> `008fe064` | `41 ff ff 54` | b.ne 0x008fe04c | `CONDITIONAL_JUMP`
<a id="insn-008fe068"></a> `008fe068` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-008fe06c"></a> `008fe06c` | `61 fd ff 54` | b.ne 0x008fe018 | `CONDITIONAL_JUMP`
<a id="insn-008fe070"></a> `008fe070` | `68 ff ff 17` | b 0x008fde10 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`008fddac`](#insn-008fddac) 範囲 `[['008fddac', '008fddaf']]`
  - `CONDITIONAL_JUMP` [`008fddac`](#insn-008fddac) → [`008fde28`](#insn-008fde28)
  - `FALL_THROUGH` [`008fddac`](#insn-008fddac) → [`008fddb0`](#insn-008fddb0)
- ブロック [`008fddb0`](#insn-008fddb0) 範囲 `[['008fddb0', '008fddbb']]`
  - `FALL_THROUGH` [`008fddb8`](#insn-008fddb8) → [`008fddbc`](#insn-008fddbc)
- ブロック [`008fddbc`](#insn-008fddbc) 範囲 `[['008fddbc', '008fddc3']]`
  - `FALL_THROUGH` [`008fddc0`](#insn-008fddc0) → [`008fddc4`](#insn-008fddc4)
- ブロック [`008fddc4`](#insn-008fddc4) 範囲 `[['008fddc4', '008fddcb']]`
  - `FALL_THROUGH` [`008fddc8`](#insn-008fddc8) → [`008fddcc`](#insn-008fddcc)
- ブロック [`008fddcc`](#insn-008fddcc) 範囲 `[['008fddcc', '008fdddb']]`
  - `CONDITIONAL_JUMP` [`008fddd8`](#insn-008fddd8) → [`008fde08`](#insn-008fde08)
  - `FALL_THROUGH` [`008fddd8`](#insn-008fddd8) → [`008fdddc`](#insn-008fdddc)
- ブロック [`008fdddc`](#insn-008fdddc) 範囲 `[['008fdddc', '008fdde7']]`
  - `CONDITIONAL_JUMP` [`008fdde4`](#insn-008fdde4) → [`008fde2c`](#insn-008fde2c)
  - `FALL_THROUGH` [`008fdde4`](#insn-008fdde4) → [`008fdde8`](#insn-008fdde8)
- ブロック [`008fdde8`](#insn-008fdde8) 範囲 `[['008fdde8', '008fde07']]`
  - `FALL_THROUGH` [`008fde04`](#insn-008fde04) → [`008fde08`](#insn-008fde08)
- ブロック [`008fde08`](#insn-008fde08) 範囲 `[['008fde08', '008fde0f']]`
  - `FALL_THROUGH` [`008fde0c`](#insn-008fde0c) → [`008fde10`](#insn-008fde10)
- ブロック [`008fde10`](#insn-008fde10) 範囲 `[['008fde10', '008fde27']]`
  - `FALL_THROUGH` [`008fde24`](#insn-008fde24) → [`008fde28`](#insn-008fde28)
- ブロック [`008fde28`](#insn-008fde28) 範囲 `[['008fde28', '008fde2b']]`
- ブロック [`008fde2c`](#insn-008fde2c) 範囲 `[['008fde2c', '008fde33']]`
  - `CONDITIONAL_JUMP` [`008fde30`](#insn-008fde30) → [`008fdec8`](#insn-008fdec8)
  - `FALL_THROUGH` [`008fde30`](#insn-008fde30) → [`008fde34`](#insn-008fde34)
- ブロック [`008fde34`](#insn-008fde34) 範囲 `[['008fde34', '008fde3b']]`
  - `CONDITIONAL_JUMP` [`008fde38`](#insn-008fde38) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fde38`](#insn-008fde38) → [`008fde3c`](#insn-008fde3c)
- ブロック [`008fde3c`](#insn-008fde3c) 範囲 `[['008fde3c', '008fde4b']]`
  - `CONDITIONAL_JUMP` [`008fde48`](#insn-008fde48) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fde48`](#insn-008fde48) → [`008fde4c`](#insn-008fde4c)
- ブロック [`008fde4c`](#insn-008fde4c) 範囲 `[['008fde4c', '008fde57']]`
  - `UNCONDITIONAL_JUMP` [`008fde54`](#insn-008fde54) → [`008fde70`](#insn-008fde70)
- ブロック [`008fde58`](#insn-008fde58) 範囲 `[['008fde58', '008fde5b']]`
  - `FALL_THROUGH` [`008fde58`](#insn-008fde58) → [`008fde5c`](#insn-008fde5c)
- ブロック [`008fde5c`](#insn-008fde5c) 範囲 `[['008fde5c', '008fde63']]`
  - `FALL_THROUGH` [`008fde60`](#insn-008fde60) → [`008fde64`](#insn-008fde64)
- ブロック [`008fde64`](#insn-008fde64) 範囲 `[['008fde64', '008fde67']]`
  - `FALL_THROUGH` [`008fde64`](#insn-008fde64) → [`008fde68`](#insn-008fde68)
- ブロック [`008fde68`](#insn-008fde68) 範囲 `[['008fde68', '008fde6f']]`
  - `CONDITIONAL_JUMP` [`008fde6c`](#insn-008fde6c) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fde6c`](#insn-008fde6c) → [`008fde70`](#insn-008fde70)
- ブロック [`008fde70`](#insn-008fde70) 範囲 `[['008fde70', '008fde87']]`
  - `CONDITIONAL_JUMP` [`008fde84`](#insn-008fde84) → [`008fde5c`](#insn-008fde5c)
  - `FALL_THROUGH` [`008fde84`](#insn-008fde84) → [`008fde88`](#insn-008fde88)
- ブロック [`008fde88`](#insn-008fde88) 範囲 `[['008fde88', '008fde9b']]`
  - `CONDITIONAL_JUMP` [`008fde98`](#insn-008fde98) → [`008fde5c`](#insn-008fde5c)
  - `FALL_THROUGH` [`008fde98`](#insn-008fde98) → [`008fde9c`](#insn-008fde9c)
- ブロック [`008fde9c`](#insn-008fde9c) 範囲 `[['008fde9c', '008fde9f']]`
  - `FALL_THROUGH` [`008fde9c`](#insn-008fde9c) → [`008fdea0`](#insn-008fdea0)
- ブロック [`008fdea0`](#insn-008fdea0) 範囲 `[['008fdea0', '008fdeb3']]`
  - `CONDITIONAL_JUMP` [`008fdeb0`](#insn-008fdeb0) → [`008fde5c`](#insn-008fde5c)
  - `FALL_THROUGH` [`008fdeb0`](#insn-008fdeb0) → [`008fdeb4`](#insn-008fdeb4)
- ブロック [`008fdeb4`](#insn-008fdeb4) 範囲 `[['008fdeb4', '008fdec3']]`
  - `CONDITIONAL_JUMP` [`008fdec0`](#insn-008fdec0) → [`008fdea0`](#insn-008fdea0)
  - `FALL_THROUGH` [`008fdec0`](#insn-008fdec0) → [`008fdec4`](#insn-008fdec4)
- ブロック [`008fdec4`](#insn-008fdec4) 範囲 `[['008fdec4', '008fdec7']]`
  - `UNCONDITIONAL_JUMP` [`008fdec4`](#insn-008fdec4) → [`008fde58`](#insn-008fde58)
- ブロック [`008fdec8`](#insn-008fdec8) 範囲 `[['008fdec8', '008fdf17']]`
  - `FALL_THROUGH` [`008fdf14`](#insn-008fdf14) → [`008fdf18`](#insn-008fdf18)
- ブロック [`008fdf18`](#insn-008fdf18) 範囲 `[['008fdf18', '008fdf1f']]`
  - `CONDITIONAL_JUMP` [`008fdf1c`](#insn-008fdf1c) → [`008fdfe8`](#insn-008fdfe8)
  - `FALL_THROUGH` [`008fdf1c`](#insn-008fdf1c) → [`008fdf20`](#insn-008fdf20)
- ブロック [`008fdf20`](#insn-008fdf20) 範囲 `[['008fdf20', '008fdf5b']]`
  - `CONDITIONAL_JUMP` [`008fdf58`](#insn-008fdf58) → [`008fdf18`](#insn-008fdf18)
  - `FALL_THROUGH` [`008fdf58`](#insn-008fdf58) → [`008fdf5c`](#insn-008fdf5c)
- ブロック [`008fdf5c`](#insn-008fdf5c) 範囲 `[['008fdf5c', '008fdf63']]`
  - `CONDITIONAL_JUMP` [`008fdf60`](#insn-008fdf60) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fdf60`](#insn-008fdf60) → [`008fdf64`](#insn-008fdf64)
- ブロック [`008fdf64`](#insn-008fdf64) 範囲 `[['008fdf64', '008fdf77']]`
  - `CONDITIONAL_JUMP` [`008fdf74`](#insn-008fdf74) → [`008fdfd4`](#insn-008fdfd4)
  - `FALL_THROUGH` [`008fdf74`](#insn-008fdf74) → [`008fdf78`](#insn-008fdf78)
- ブロック [`008fdf78`](#insn-008fdf78) 範囲 `[['008fdf78', '008fdf87']]`
  - `CONDITIONAL_JUMP` [`008fdf84`](#insn-008fdf84) → [`008fdfd4`](#insn-008fdfd4)
  - `FALL_THROUGH` [`008fdf84`](#insn-008fdf84) → [`008fdf88`](#insn-008fdf88)
- ブロック [`008fdf88`](#insn-008fdf88) 範囲 `[['008fdf88', '008fdfab']]`
  - `FALL_THROUGH` [`008fdfa8`](#insn-008fdfa8) → [`008fdfac`](#insn-008fdfac)
- ブロック [`008fdfac`](#insn-008fdfac) 範囲 `[['008fdfac', '008fdfc7']]`
  - `CONDITIONAL_JUMP` [`008fdfc4`](#insn-008fdfc4) → [`008fdfac`](#insn-008fdfac)
  - `FALL_THROUGH` [`008fdfc4`](#insn-008fdfc4) → [`008fdfc8`](#insn-008fdfc8)
- ブロック [`008fdfc8`](#insn-008fdfc8) 範囲 `[['008fdfc8', '008fdfd3']]`
  - `CONDITIONAL_JUMP` [`008fdfd0`](#insn-008fdfd0) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fdfd0`](#insn-008fdfd0) → [`008fdfd4`](#insn-008fdfd4)
- ブロック [`008fdfd4`](#insn-008fdfd4) 範囲 `[['008fdfd4', '008fdfe3']]`
  - `CONDITIONAL_JUMP` [`008fdfe0`](#insn-008fdfe0) → [`008fdfd4`](#insn-008fdfd4)
  - `FALL_THROUGH` [`008fdfe0`](#insn-008fdfe0) → [`008fdfe4`](#insn-008fdfe4)
- ブロック [`008fdfe4`](#insn-008fdfe4) 範囲 `[['008fdfe4', '008fdfe7']]`
  - `UNCONDITIONAL_JUMP` [`008fdfe4`](#insn-008fdfe4) → [`008fde10`](#insn-008fde10)
- ブロック [`008fdfe8`](#insn-008fdfe8) 範囲 `[['008fdfe8', '008fdfef']]`
  - `CONDITIONAL_JUMP` [`008fdfec`](#insn-008fdfec) → [`008fde10`](#insn-008fde10)
  - `FALL_THROUGH` [`008fdfec`](#insn-008fdfec) → [`008fdff0`](#insn-008fdff0)
- ブロック [`008fdff0`](#insn-008fdff0) 範囲 `[['008fdff0', '008fe003']]`
  - `CONDITIONAL_JUMP` [`008fe000`](#insn-008fe000) → [`008fe010`](#insn-008fe010)
  - `FALL_THROUGH` [`008fe000`](#insn-008fe000) → [`008fe004`](#insn-008fe004)
- ブロック [`008fe004`](#insn-008fe004) 範囲 `[['008fe004', '008fe00f']]`
  - `CONDITIONAL_JUMP` [`008fe00c`](#insn-008fe00c) → [`008fe02c`](#insn-008fe02c)
  - `FALL_THROUGH` [`008fe00c`](#insn-008fe00c) → [`008fe010`](#insn-008fe010)
- ブロック [`008fe010`](#insn-008fe010) 範囲 `[['008fe010', '008fe017']]`
  - `FALL_THROUGH` [`008fe014`](#insn-008fe014) → [`008fe018`](#insn-008fe018)
- ブロック [`008fe018`](#insn-008fe018) 範囲 `[['008fe018', '008fe027']]`
  - `CONDITIONAL_JUMP` [`008fe024`](#insn-008fe024) → [`008fe018`](#insn-008fe018)
  - `FALL_THROUGH` [`008fe024`](#insn-008fe024) → [`008fe028`](#insn-008fe028)
- ブロック [`008fe028`](#insn-008fe028) 範囲 `[['008fe028', '008fe02b']]`
  - `UNCONDITIONAL_JUMP` [`008fe028`](#insn-008fe028) → [`008fde10`](#insn-008fde10)
- ブロック [`008fe02c`](#insn-008fe02c) 範囲 `[['008fe02c', '008fe04b']]`
  - `FALL_THROUGH` [`008fe048`](#insn-008fe048) → [`008fe04c`](#insn-008fe04c)
- ブロック [`008fe04c`](#insn-008fe04c) 範囲 `[['008fe04c', '008fe067']]`
  - `CONDITIONAL_JUMP` [`008fe064`](#insn-008fe064) → [`008fe04c`](#insn-008fe04c)
  - `FALL_THROUGH` [`008fe064`](#insn-008fe064) → [`008fe068`](#insn-008fe068)
- ブロック [`008fe068`](#insn-008fe068) 範囲 `[['008fe068', '008fe06f']]`
  - `CONDITIONAL_JUMP` [`008fe06c`](#insn-008fe06c) → [`008fe018`](#insn-008fe018)
  - `FALL_THROUGH` [`008fe06c`](#insn-008fe06c) → [`008fe070`](#insn-008fe070)
- ブロック [`008fe070`](#insn-008fe070) 範囲 `[['008fe070', '008fe073']]`
  - `UNCONDITIONAL_JUMP` [`008fe070`](#insn-008fe070) → [`008fde10`](#insn-008fde10)

## 命令位置別の参照

- [`008fddac`](#insn-008fddac) → [`008fde28`](#insn-008fde28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddb0`](#insn-008fddb0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddb4`](#insn-008fddb4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddb8`](#insn-008fddb8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddbc`](#insn-008fddbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddc0`](#insn-008fddc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddc4`](#insn-008fddc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddd8`](#insn-008fddd8) → [`008fde08`](#insn-008fde08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdde4`](#insn-008fdde4) → [`008fde2c`](#insn-008fde2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fddf0`](#insn-008fddf0) → [`008fdc3c`](008fdc3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fdc3c` · 推定シンボル `None` · 推定型 `None`
- [`008fde10`](#insn-008fde10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde14`](#insn-008fde14) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde18`](#insn-008fde18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde1c`](#insn-008fde1c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde20`](#insn-008fde20) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde24`](#insn-008fde24) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde30`](#insn-008fde30) → [`008fdec8`](#insn-008fdec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde38`](#insn-008fde38) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde48`](#insn-008fde48) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde54`](#insn-008fde54) → [`008fde70`](#insn-008fde70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde6c`](#insn-008fde6c) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde7c`](#insn-008fde7c) → [`008fdc3c`](008fdc3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fdc3c` · 推定シンボル `None` · 推定型 `None`
- [`008fde84`](#insn-008fde84) → [`008fde5c`](#insn-008fde5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fde98`](#insn-008fde98) → [`008fde5c`](#insn-008fde5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdeac`](#insn-008fdeac) → [`008fdc3c`](008fdc3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fdc3c` · 推定シンボル `None` · 推定型 `None`
- [`008fdeb0`](#insn-008fdeb0) → [`008fde5c`](#insn-008fde5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdec0`](#insn-008fdec0) → [`008fdea0`](#insn-008fdea0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdec4`](#insn-008fdec4) → [`008fde58`](#insn-008fde58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdeec`](#insn-008fdeec) → [`008fd938`](008fd938.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fd938` · 推定シンボル `None` · 推定型 `None`
- [`008fdf04`](#insn-008fdf04) → [`008fd938`](008fd938.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fd938` · 推定シンボル `None` · 推定型 `None`
- [`008fdf1c`](#insn-008fdf1c) → [`008fdfe8`](#insn-008fdfe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdf2c`](#insn-008fdf2c) → [`008fdc3c`](008fdc3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008fdc3c` · 推定シンボル `None` · 推定型 `None`
- [`008fdf58`](#insn-008fdf58) → [`008fdf18`](#insn-008fdf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdf60`](#insn-008fdf60) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdf74`](#insn-008fdf74) → [`008fdfd4`](#insn-008fdfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdf84`](#insn-008fdf84) → [`008fdfd4`](#insn-008fdfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdfc4`](#insn-008fdfc4) → [`008fdfac`](#insn-008fdfac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdfd0`](#insn-008fdfd0) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdfe0`](#insn-008fdfe0) → [`008fdfd4`](#insn-008fdfd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdfe4`](#insn-008fdfe4) → [`008fde10`](#insn-008fde10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fdfec`](#insn-008fdfec) → [`008fde10`](#insn-008fde10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe000`](#insn-008fe000) → [`008fe010`](#insn-008fe010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe00c`](#insn-008fe00c) → [`008fe02c`](#insn-008fe02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe024`](#insn-008fe024) → [`008fe018`](#insn-008fe018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe028`](#insn-008fe028) → [`008fde10`](#insn-008fde10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe064`](#insn-008fe064) → [`008fe04c`](#insn-008fe04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe06c`](#insn-008fe06c) → [`008fe018`](#insn-008fe018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008fe070`](#insn-008fe070) → [`008fde10`](#insn-008fde10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008fddac`](#insn-008fddac)

~~~json
{
  "source": "008fddac",
  "target": "008fde28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddb0`](#insn-008fddb0)

~~~json
{
  "source": "008fddb0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddb4`](#insn-008fddb4)

~~~json
{
  "source": "008fddb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddb8`](#insn-008fddb8)

~~~json
{
  "source": "008fddb8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddbc`](#insn-008fddbc)

~~~json
{
  "source": "008fddbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddc0`](#insn-008fddc0)

~~~json
{
  "source": "008fddc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddc4`](#insn-008fddc4)

~~~json
{
  "source": "008fddc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddd8`](#insn-008fddd8)

~~~json
{
  "source": "008fddd8",
  "target": "008fde08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdde4`](#insn-008fdde4)

~~~json
{
  "source": "008fdde4",
  "target": "008fde2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fddf0`](#insn-008fddf0)

~~~json
{
  "source": "008fddf0",
  "target": "008fdc3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fde10`](#insn-008fde10)

~~~json
{
  "source": "008fde10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde14`](#insn-008fde14)

~~~json
{
  "source": "008fde14",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde18`](#insn-008fde18)

~~~json
{
  "source": "008fde18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde1c`](#insn-008fde1c)

~~~json
{
  "source": "008fde1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde20`](#insn-008fde20)

~~~json
{
  "source": "008fde20",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde24`](#insn-008fde24)

~~~json
{
  "source": "008fde24",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde30`](#insn-008fde30)

~~~json
{
  "source": "008fde30",
  "target": "008fdec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde38`](#insn-008fde38)

~~~json
{
  "source": "008fde38",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde48`](#insn-008fde48)

~~~json
{
  "source": "008fde48",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde54`](#insn-008fde54)

~~~json
{
  "source": "008fde54",
  "target": "008fde70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde6c`](#insn-008fde6c)

~~~json
{
  "source": "008fde6c",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde7c`](#insn-008fde7c)

~~~json
{
  "source": "008fde7c",
  "target": "008fdc3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fde84`](#insn-008fde84)

~~~json
{
  "source": "008fde84",
  "target": "008fde5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fde98`](#insn-008fde98)

~~~json
{
  "source": "008fde98",
  "target": "008fde5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdeac`](#insn-008fdeac)

~~~json
{
  "source": "008fdeac",
  "target": "008fdc3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fdeb0`](#insn-008fdeb0)

~~~json
{
  "source": "008fdeb0",
  "target": "008fde5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdec0`](#insn-008fdec0)

~~~json
{
  "source": "008fdec0",
  "target": "008fdea0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdec4`](#insn-008fdec4)

~~~json
{
  "source": "008fdec4",
  "target": "008fde58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdeec`](#insn-008fdeec)

~~~json
{
  "source": "008fdeec",
  "target": "008fd938",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fdf04`](#insn-008fdf04)

~~~json
{
  "source": "008fdf04",
  "target": "008fd938",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fdf1c`](#insn-008fdf1c)

~~~json
{
  "source": "008fdf1c",
  "target": "008fdfe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdf2c`](#insn-008fdf2c)

~~~json
{
  "source": "008fdf2c",
  "target": "008fdc3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008fdf58`](#insn-008fdf58)

~~~json
{
  "source": "008fdf58",
  "target": "008fdf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdf60`](#insn-008fdf60)

~~~json
{
  "source": "008fdf60",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdf74`](#insn-008fdf74)

~~~json
{
  "source": "008fdf74",
  "target": "008fdfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdf84`](#insn-008fdf84)

~~~json
{
  "source": "008fdf84",
  "target": "008fdfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdfc4`](#insn-008fdfc4)

~~~json
{
  "source": "008fdfc4",
  "target": "008fdfac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdfd0`](#insn-008fdfd0)

~~~json
{
  "source": "008fdfd0",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdfe0`](#insn-008fdfe0)

~~~json
{
  "source": "008fdfe0",
  "target": "008fdfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdfe4`](#insn-008fdfe4)

~~~json
{
  "source": "008fdfe4",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fdfec`](#insn-008fdfec)

~~~json
{
  "source": "008fdfec",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe000`](#insn-008fe000)

~~~json
{
  "source": "008fe000",
  "target": "008fe010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe00c`](#insn-008fe00c)

~~~json
{
  "source": "008fe00c",
  "target": "008fe02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe024`](#insn-008fe024)

~~~json
{
  "source": "008fe024",
  "target": "008fe018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe028`](#insn-008fe028)

~~~json
{
  "source": "008fe028",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe064`](#insn-008fe064)

~~~json
{
  "source": "008fe064",
  "target": "008fe04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe06c`](#insn-008fe06c)

~~~json
{
  "source": "008fe06c",
  "target": "008fe018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008fe070`](#insn-008fe070)

~~~json
{
  "source": "008fe070",
  "target": "008fde10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

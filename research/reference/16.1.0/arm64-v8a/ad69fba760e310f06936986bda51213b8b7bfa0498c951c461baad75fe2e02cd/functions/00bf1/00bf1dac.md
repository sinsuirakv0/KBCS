# 00bf1dac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0007.md#review-12302f5cf1b5e2e919985e2da565e9cc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf1dac",
  "name": "FUN_00bf1dac",
  "size": 764,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "24d9ea32b31f397e78d5788c3574cdec69f2514ab457cedd77de79abe4de97dd",
  "source_text_sha256": "24d9ea32b31f397e78d5788c3574cdec69f2514ab457cedd77de79abe4de97dd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf1dac",
        "00bf20a7"
      ]
    ],
    "bytes_sha256": "8afdd3b2f6c538bfa452884526a87c1c55c347e8f3ecf14f12a3a8b348358cd4",
    "instruction_count": 191,
    "instruction_bytes": 764,
    "body_bytes": 764,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00beaf30](../00bea/00beaf30.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 7041 bytes

~~~c

ulong * FUN_00bf1dac(ulong *param_1,ulong *param_2,ulong *param_3)

{
  ulong *puVar1;
  bool bVar2;
  ulong uVar3;
  ulong *puVar4;
  ulong uVar5;
  long lVar6;
  ulong *puVar7;
  ulong uVar8;
  long lVar9;
  ulong *puVar10;
  ulong *puVar11;
  ulong uVar12;
  ulong uVar13;
  ulong uVar14;
  ulong *puVar15;
  ulong uVar16;
  ulong uVar17;
  
  if (param_1 != param_2) {
    lVar6 = (long)param_2 - (long)param_1 >> 3;
    if (1 < lVar6) {
      uVar8 = lVar6 - 2U >> 1;
      uVar13 = uVar8;
      do {
        if ((long)uVar13 <= (long)uVar8) {
          uVar12 = (uVar13 & 0x1fffffffffffffff) << 1 | 1;
          uVar5 = (uVar13 & 0x1fffffffffffffff) * 2 + 2;
          puVar10 = param_1 + uVar12;
          if ((long)uVar5 < lVar6) {
            uVar16 = *puVar10;
            uVar3 = puVar10[1];
            uVar14 = uVar16;
            if (uVar16 <= uVar3) {
              uVar14 = uVar3;
            }
            puVar11 = puVar10 + 1;
            if (uVar3 <= uVar16) {
              puVar11 = puVar10;
              uVar5 = uVar12;
            }
          }
          else {
            uVar14 = *puVar10;
            puVar11 = puVar10;
            uVar5 = uVar12;
          }
          uVar12 = param_1[uVar13];
          puVar10 = param_1 + uVar13;
          if (uVar12 <= uVar14) {
            do {
              while( true ) {
                puVar7 = puVar11;
                *puVar10 = uVar14;
                if ((long)uVar8 < (long)uVar5) goto LAB_00bf1dd4;
                uVar3 = uVar5 << 1 | 1;
                uVar5 = uVar5 * 2 + 2;
                puVar4 = param_1 + uVar3;
                puVar10 = puVar7;
                if ((long)uVar5 < lVar6) break;
                uVar14 = *puVar4;
                puVar11 = puVar4;
                uVar5 = uVar3;
                if (uVar14 < uVar12) goto LAB_00bf1dd4;
              }
              uVar17 = *puVar4;
              uVar16 = puVar4[1];
              uVar14 = uVar17;
              if (uVar17 <= uVar16) {
                uVar14 = uVar16;
              }
              puVar11 = puVar4 + 1;
              if (uVar16 <= uVar17) {
                uVar5 = uVar3;
                puVar11 = puVar4;
              }
            } while (uVar12 <= uVar14);
LAB_00bf1dd4:
            *puVar7 = uVar12;
          }
        }
        bVar2 = 0 < (long)uVar13;
        uVar13 = uVar13 - 1;
      } while (bVar2);
    }
    puVar10 = param_2;
    if (param_2 != param_3) {
      puVar11 = param_1 + 1;
      puVar7 = param_2;
      do {
        uVar13 = *puVar7;
        if (uVar13 < *param_1) {
          *puVar7 = *param_1;
          *param_1 = uVar13;
          if (1 < lVar6) {
            uVar8 = *puVar11;
            if ((long)param_2 - (long)param_1 == 0x10) {
              uVar5 = 1;
              puVar10 = puVar11;
            }
            else {
              uVar5 = param_1[2];
              bVar2 = uVar5 <= uVar8;
              if (uVar8 <= uVar5) {
                uVar8 = uVar5;
              }
              puVar10 = param_1 + 2;
              if (bVar2) {
                puVar10 = puVar11;
              }
              uVar5 = 1;
              if (!bVar2) {
                uVar5 = 2;
              }
            }
            puVar4 = param_1;
            if (uVar13 <= uVar8) {
              do {
                while( true ) {
                  puVar15 = puVar10;
                  *puVar4 = uVar8;
                  if ((long)(lVar6 - 2U >> 1) < (long)uVar5) goto LAB_00bf1ec8;
                  uVar12 = uVar5 << 1 | 1;
                  uVar5 = uVar5 * 2 + 2;
                  puVar1 = param_1 + uVar12;
                  puVar4 = puVar15;
                  if ((long)uVar5 < lVar6) break;
                  uVar8 = *puVar1;
                    /* try { // try from 00bf1f90 to 00cf2033 has its CatchHandler @ 00bf1f90
                       catch() { ... } // from try @ 00bf1f90 with catch @ 00bf1f90
                       catch() { ... } // from try @ 00bf20a0 with catch @ 00bf1f90
                       catch() { ... } // from try @ 00bf2260 with catch @ 00bf1f90 */
                  uVar5 = uVar12;
                  puVar10 = puVar1;
                  if (uVar8 < uVar13) goto LAB_00bf1ec8;
                }
                uVar3 = *puVar1;
                uVar14 = puVar1[1];
                uVar8 = uVar3;
                if (uVar3 <= uVar14) {
                  uVar8 = uVar14;
                }
                puVar10 = puVar1 + 1;
                if (uVar14 <= uVar3) {
                  uVar5 = uVar12;
                  puVar10 = puVar1;
                }
              } while (uVar13 <= uVar8);
LAB_00bf1ec8:
              *puVar15 = uVar13;
            }
          }
        }
        puVar7 = puVar7 + 1;
        puVar10 = param_3;
      } while (puVar7 != param_3);
    }
    param_3 = puVar10;
    if (1 < lVar6) {
      do {
        uVar8 = *param_1;
        uVar13 = 0;
        puVar10 = param_1;
        do {
          uVar12 = uVar13 << 1 | 1;
          uVar5 = uVar13 * 2 + 2;
          puVar11 = puVar10 + uVar13 + 1;
          if ((long)uVar5 < lVar6) {
            uVar3 = puVar10[uVar13 + 2];
            uVar16 = puVar10[uVar13 + 1];
            uVar14 = uVar16;
            if (uVar16 <= uVar3) {
              uVar14 = uVar3;
            }
            puVar7 = puVar10 + uVar13 + 2;
            uVar13 = uVar5;
            if (uVar3 <= uVar16) {
              puVar7 = puVar11;
              uVar13 = uVar12;
            }
          }
          else {
            uVar14 = *puVar11;
            puVar7 = puVar11;
            uVar13 = uVar12;
          }
          *puVar10 = uVar14;
          puVar10 = puVar7;
        } while ((long)uVar13 <= (long)(lVar6 - 2U >> 1));
                    /* try { // try from 00bf2034 to 00cf203f has its CatchHandler @ 00bf22e8 */
        param_2 = param_2 + -1;
        if (puVar7 == param_2) {
          *puVar7 = uVar8;
        }
        else {
                    /* try { // try from 00bf2040 to 00cf2063 has its CatchHandler @ 00bf2384 */
          lVar9 = (long)puVar7 + (8 - (long)param_1) >> 3;
          *puVar7 = *param_2;
          *param_2 = uVar8;
          if (1 < lVar9) {
            uVar13 = lVar9 - 2U >> 1;
            uVar8 = *puVar7;
            uVar5 = param_1[uVar13];
            puVar10 = param_1 + uVar13;
            if (uVar5 < uVar8) {
              do {
                puVar11 = puVar10;
                    /* try { // try from 00bf207c to 00cf209f has its CatchHandler @ 00bf22f8 */
                *puVar7 = uVar5;
                if (uVar13 == 0) break;
                uVar13 = uVar13 - 1 >> 1;
                uVar5 = param_1[uVar13];
                puVar7 = puVar11;
                puVar10 = param_1 + uVar13;
              } while (uVar5 < uVar8);
                    /* try { // try from 00bf20a0 to 00cf2257 has its CatchHandler @ 00bf1f90 */
              *puVar11 = uVar8;
            }
          }
        }
        bVar2 = 2 < lVar6;
        lVar6 = lVar6 + -1;
      } while (bVar2);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf1dac"></a> `00bf1dac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bf1db0"></a> `00bf1db0` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bf1db4"></a> `00bf1db4` | `e0 0f 00 54` | b.eq 0x00bf1fb0 | `CONDITIONAL_JUMP`
<a id="insn-00bf1db8"></a> `00bf1db8` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00bf1dbc"></a> `00bf1dbc` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bf1dc0"></a> `00bf1dc0` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1dc4"></a> `00bf1dc4` | `0b 07 00 54` | b.lt 0x00bf1ea4 | `CONDITIONAL_JUMP`
<a id="insn-00bf1dc8"></a> `00bf1dc8` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1dcc"></a> `00bf1dcc` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00bf1dd0"></a> `00bf1dd0` | `05 00 00 14` | b 0x00bf1de4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1dd4"></a> `00bf1dd4` | `0f 02 00 f9` | str x15,[x16] | `FALL_THROUGH`
<a id="insn-00bf1dd8"></a> `00bf1dd8` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00bf1ddc"></a> `00bf1ddc` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1de0"></a> `00bf1de0` | `2d 06 00 54` | b.le 0x00bf1ea4 | `CONDITIONAL_JUMP`
<a id="insn-00bf1de4"></a> `00bf1de4` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00bf1de8"></a> `00bf1de8` | `8b ff ff 54` | b.lt 0x00bf1dd8 | `CONDITIONAL_JUMP`
<a id="insn-00bf1dec"></a> `00bf1dec` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1df0"></a> `00bf1df0` | `8d f1 7f d3` | ubfiz x13,x12,#0x1,#0x3d | `FALL_THROUGH`
<a id="insn-00bf1df4"></a> `00bf1df4` | `8e f1 7f b3` | bfm x14,x12,#0x3f,#0x3c | `FALL_THROUGH`
<a id="insn-00bf1df8"></a> `00bf1df8` | `af 09 00 91` | add x15,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1dfc"></a> `00bf1dfc` | `0d 0c 0e 8b` | add x13,x0,x14, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf1e00"></a> `00bf1e00` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00bf1e04"></a> `00bf1e04` | `2a 01 00 54` | b.ge 0x00bf1e28 | `CONDITIONAL_JUMP`
<a id="insn-00bf1e08"></a> `00bf1e08` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00bf1e0c"></a> `00bf1e0c` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bf1e10"></a> `00bf1e10` | `03 8e 40 f8` | ldr x3,[x16, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf1e14"></a> `00bf1e14` | `3f 02 03 eb` | cmp x17,x3 | `FALL_THROUGH`
<a id="insn-00bf1e18"></a> `00bf1e18` | `31 82 83 9a` | csel x17,x17,x3,hi | `FALL_THROUGH`
<a id="insn-00bf1e1c"></a> `00bf1e1c` | `0d 32 8d 9a` | csel x13,x16,x13,cc | `FALL_THROUGH`
<a id="insn-00bf1e20"></a> `00bf1e20` | `ee 31 8e 9a` | csel x14,x15,x14,cc | `FALL_THROUGH`
<a id="insn-00bf1e24"></a> `00bf1e24` | `02 00 00 14` | b 0x00bf1e2c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1e28"></a> `00bf1e28` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bf1e2c"></a> `00bf1e2c` | `10 0c 0c 8b` | add x16,x0,x12, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf1e30"></a> `00bf1e30` | `0f 02 40 f9` | ldr x15,[x16] | `FALL_THROUGH`
<a id="insn-00bf1e34"></a> `00bf1e34` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1e38"></a> `00bf1e38` | `62 01 00 54` | b.cs 0x00bf1e64 | `CONDITIONAL_JUMP`
<a id="insn-00bf1e3c"></a> `00bf1e3c` | `e7 ff ff 17` | b 0x00bf1dd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1e40"></a> `00bf1e40` | `e4 03 0d aa` | mov x4,x13 | `FALL_THROUGH`
<a id="insn-00bf1e44"></a> `00bf1e44` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bf1e48"></a> `00bf1e48` | `85 8c 40 f8` | ldr x5,[x4, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf1e4c"></a> `00bf1e4c` | `3f 02 05 eb` | cmp x17,x5 | `FALL_THROUGH`
<a id="insn-00bf1e50"></a> `00bf1e50` | `31 82 85 9a` | csel x17,x17,x5,hi | `FALL_THROUGH`
<a id="insn-00bf1e54"></a> `00bf1e54` | `8d 30 8d 9a` | csel x13,x4,x13,cc | `FALL_THROUGH`
<a id="insn-00bf1e58"></a> `00bf1e58` | `ce 31 83 9a` | csel x14,x14,x3,cc | `FALL_THROUGH`
<a id="insn-00bf1e5c"></a> `00bf1e5c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1e60"></a> `00bf1e60` | `a3 fb ff 54` | b.cc 0x00bf1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00bf1e64"></a> `00bf1e64` | `7f 01 0e eb` | cmp x11,x14 | `FALL_THROUGH`
<a id="insn-00bf1e68"></a> `00bf1e68` | `11 02 00 f9` | str x17,[x16] | `FALL_THROUGH`
<a id="insn-00bf1e6c"></a> `00bf1e6c` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00bf1e70"></a> `00bf1e70` | `2b fb ff 54` | b.lt 0x00bf1dd4 | `CONDITIONAL_JUMP`
<a id="insn-00bf1e74"></a> `00bf1e74` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1e78"></a> `00bf1e78` | `cd f9 7f d3` | lsl x13,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1e7c"></a> `00bf1e7c` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf1e80"></a> `00bf1e80` | `ae 09 00 91` | add x14,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1e84"></a> `00bf1e84` | `0d 0c 03 8b` | add x13,x0,x3, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf1e88"></a> `00bf1e88` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00bf1e8c"></a> `00bf1e8c` | `ab fd ff 54` | b.lt 0x00bf1e40 | `CONDITIONAL_JUMP`
<a id="insn-00bf1e90"></a> `00bf1e90` | `b1 01 40 f9` | ldr x17,[x13] | `FALL_THROUGH`
<a id="insn-00bf1e94"></a> `00bf1e94` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00bf1e98"></a> `00bf1e98` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1e9c"></a> `00bf1e9c` | `42 fe ff 54` | b.cs 0x00bf1e64 | `CONDITIONAL_JUMP`
<a id="insn-00bf1ea0"></a> `00bf1ea0` | `cd ff ff 17` | b 0x00bf1dd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1ea4"></a> `00bf1ea4` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bf1ea8"></a> `00bf1ea8` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bf1eac"></a> `00bf1eac` | `c0 07 00 54` | b.eq 0x00bf1fa4 | `CONDITIONAL_JUMP`
<a id="insn-00bf1eb0"></a> `00bf1eb0` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1eb4"></a> `00bf1eb4` | `0b 20 00 91` | add x11,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bf1eb8"></a> `00bf1eb8` | `0c 40 00 91` | add x12,x0,#0x10 | `FALL_THROUGH`
<a id="insn-00bf1ebc"></a> `00bf1ebc` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1ec0"></a> `00bf1ec0` | `ee 03 01 aa` | mov x14,x1 | `FALL_THROUGH`
<a id="insn-00bf1ec4"></a> `00bf1ec4` | `05 00 00 14` | b 0x00bf1ed8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1ec8"></a> `00bf1ec8` | `6f 00 00 f9` | str x15,[x3] | `FALL_THROUGH`
<a id="insn-00bf1ecc"></a> `00bf1ecc` | `ce 21 00 91` | add x14,x14,#0x8 | `FALL_THROUGH`
<a id="insn-00bf1ed0"></a> `00bf1ed0` | `df 01 02 eb` | cmp x14,x2 | `FALL_THROUGH`
<a id="insn-00bf1ed4"></a> `00bf1ed4` | `60 06 00 54` | b.eq 0x00bf1fa0 | `CONDITIONAL_JUMP`
<a id="insn-00bf1ed8"></a> `00bf1ed8` | `cf 01 40 f9` | ldr x15,[x14] | `FALL_THROUGH`
<a id="insn-00bf1edc"></a> `00bf1edc` | `10 00 40 f9` | ldr x16,[x0] | `FALL_THROUGH`
<a id="insn-00bf1ee0"></a> `00bf1ee0` | `ff 01 10 eb` | cmp x15,x16 | `FALL_THROUGH`
<a id="insn-00bf1ee4"></a> `00bf1ee4` | `42 ff ff 54` | b.cs 0x00bf1ecc | `CONDITIONAL_JUMP`
<a id="insn-00bf1ee8"></a> `00bf1ee8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1eec"></a> `00bf1eec` | `d0 01 00 f9` | str x16,[x14] | `FALL_THROUGH`
<a id="insn-00bf1ef0"></a> `00bf1ef0` | `0f 00 00 f9` | str x15,[x0] | `FALL_THROUGH`
<a id="insn-00bf1ef4"></a> `00bf1ef4` | `cb fe ff 54` | b.lt 0x00bf1ecc | `CONDITIONAL_JUMP`
<a id="insn-00bf1ef8"></a> `00bf1ef8` | `71 01 40 f9` | ldr x17,[x11] | `FALL_THROUGH`
<a id="insn-00bf1efc"></a> `00bf1efc` | `3f 41 00 f1` | cmp x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bf1f00"></a> `00bf1f00` | `c1 00 00 54` | b.ne 0x00bf1f18 | `CONDITIONAL_JUMP`
<a id="insn-00bf1f04"></a> `00bf1f04` | `f0 03 0b aa` | mov x16,x11 | `FALL_THROUGH`
<a id="insn-00bf1f08"></a> `00bf1f08` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1f0c"></a> `00bf1f0c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1f10"></a> `00bf1f10` | `e3 fd ff 54` | b.cc 0x00bf1ecc | `CONDITIONAL_JUMP`
<a id="insn-00bf1f14"></a> `00bf1f14` | `08 00 00 14` | b 0x00bf1f34 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1f18"></a> `00bf1f18` | `90 01 40 f9` | ldr x16,[x12] | `FALL_THROUGH`
<a id="insn-00bf1f1c"></a> `00bf1f1c` | `3f 02 10 eb` | cmp x17,x16 | `FALL_THROUGH`
<a id="insn-00bf1f20"></a> `00bf1f20` | `31 82 90 9a` | csel x17,x17,x16,hi | `FALL_THROUGH`
<a id="insn-00bf1f24"></a> `00bf1f24` | `90 31 8b 9a` | csel x16,x12,x11,cc | `FALL_THROUGH`
<a id="insn-00bf1f28"></a> `00bf1f28` | `a4 25 8d 9a` | cinc x4,x13,cc | `FALL_THROUGH`
<a id="insn-00bf1f2c"></a> `00bf1f2c` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1f30"></a> `00bf1f30` | `e3 fc ff 54` | b.cc 0x00bf1ecc | `CONDITIONAL_JUMP`
<a id="insn-00bf1f34"></a> `00bf1f34` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00bf1f38"></a> `00bf1f38` | `0a 00 00 14` | b 0x00bf1f60 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1f3c"></a> `00bf1f3c` | `e6 03 10 aa` | mov x6,x16 | `FALL_THROUGH`
<a id="insn-00bf1f40"></a> `00bf1f40` | `11 02 40 f9` | ldr x17,[x16] | `FALL_THROUGH`
<a id="insn-00bf1f44"></a> `00bf1f44` | `c7 8c 40 f8` | ldr x7,[x6, #0x8]! | `FALL_THROUGH`
<a id="insn-00bf1f48"></a> `00bf1f48` | `3f 02 07 eb` | cmp x17,x7 | `FALL_THROUGH`
<a id="insn-00bf1f4c"></a> `00bf1f4c` | `31 82 87 9a` | csel x17,x17,x7,hi | `FALL_THROUGH`
<a id="insn-00bf1f50"></a> `00bf1f50` | `d0 30 90 9a` | csel x16,x6,x16,cc | `FALL_THROUGH`
<a id="insn-00bf1f54"></a> `00bf1f54` | `84 30 85 9a` | csel x4,x4,x5,cc | `FALL_THROUGH`
<a id="insn-00bf1f58"></a> `00bf1f58` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1f5c"></a> `00bf1f5c` | `63 fb ff 54` | b.cc 0x00bf1ec8 | `CONDITIONAL_JUMP`
<a id="insn-00bf1f60"></a> `00bf1f60` | `5f 01 04 eb` | cmp x10,x4 | `FALL_THROUGH`
<a id="insn-00bf1f64"></a> `00bf1f64` | `71 00 00 f9` | str x17,[x3] | `FALL_THROUGH`
<a id="insn-00bf1f68"></a> `00bf1f68` | `e3 03 10 aa` | mov x3,x16 | `FALL_THROUGH`
<a id="insn-00bf1f6c"></a> `00bf1f6c` | `eb fa ff 54` | b.lt 0x00bf1ec8 | `CONDITIONAL_JUMP`
<a id="insn-00bf1f70"></a> `00bf1f70` | `25 00 80 52` | mov w5,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1f74"></a> `00bf1f74` | `90 f8 7f d3` | lsl x16,x4,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1f78"></a> `00bf1f78` | `85 f8 7f b3` | bfm x5,x4,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf1f7c"></a> `00bf1f7c` | `04 0a 00 91` | add x4,x16,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1f80"></a> `00bf1f80` | `10 0c 05 8b` | add x16,x0,x5, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf1f84"></a> `00bf1f84` | `9f 00 08 eb` | cmp x4,x8 | `FALL_THROUGH`
<a id="insn-00bf1f88"></a> `00bf1f88` | `ab fd ff 54` | b.lt 0x00bf1f3c | `CONDITIONAL_JUMP`
<a id="insn-00bf1f8c"></a> `00bf1f8c` | `11 02 40 f9` | ldr x17,[x16] | `FALL_THROUGH`
<a id="insn-00bf1f90"></a> `00bf1f90` | `e4 03 05 aa` | mov x4,x5 | `FALL_THROUGH`
<a id="insn-00bf1f94"></a> `00bf1f94` | `3f 02 0f eb` | cmp x17,x15 | `FALL_THROUGH`
<a id="insn-00bf1f98"></a> `00bf1f98` | `42 fe ff 54` | b.cs 0x00bf1f60 | `CONDITIONAL_JUMP`
<a id="insn-00bf1f9c"></a> `00bf1f9c` | `cb ff ff 17` | b 0x00bf1ec8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1fa0"></a> `00bf1fa0` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bf1fa4"></a> `00bf1fa4` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1fa8"></a> `00bf1fa8` | `0a 01 00 54` | b.ge 0x00bf1fc8 | `CONDITIONAL_JUMP`
<a id="insn-00bf1fac"></a> `00bf1fac` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00bf1fb0"></a> `00bf1fb0` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00bf1fb4"></a> `00bf1fb4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf1fb8"></a> `00bf1fb8` | `2a 01 00 f9` | str x10,[x9] | `FALL_THROUGH`
<a id="insn-00bf1fbc"></a> `00bf1fbc` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1fc0"></a> `00bf1fc0` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1fc4"></a> `00bf1fc4` | `4d ff ff 54` | b.le 0x00bf1fac | `CONDITIONAL_JUMP`
<a id="insn-00bf1fc8"></a> `00bf1fc8` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bf1fcc"></a> `00bf1fcc` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00bf1fd0"></a> `00bf1fd0` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00bf1fd4"></a> `00bf1fd4` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf1fd8"></a> `00bf1fd8` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00bf1fdc"></a> `00bf1fdc` | `0b 00 00 14` | b 0x00bf2008 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf1fe0"></a> `00bf1fe0` | `0d 0e 41 f8` | ldr x13,[x16, #0x10]! | `FALL_THROUGH`
<a id="insn-00bf1fe4"></a> `00bf1fe4` | `0f 82 5f f8` | ldur x15,[x16, #-0x8] | `FALL_THROUGH`
<a id="insn-00bf1fe8"></a> `00bf1fe8` | `ff 01 0d eb` | cmp x15,x13 | `FALL_THROUGH`
<a id="insn-00bf1fec"></a> `00bf1fec` | `ef 81 8d 9a` | csel x15,x15,x13,hi | `FALL_THROUGH`
<a id="insn-00bf1ff0"></a> `00bf1ff0` | `09 32 89 9a` | csel x9,x16,x9,cc | `FALL_THROUGH`
<a id="insn-00bf1ff4"></a> `00bf1ff4` | `2d 32 8e 9a` | csel x13,x17,x14,cc | `FALL_THROUGH`
<a id="insn-00bf1ff8"></a> `00bf1ff8` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bf1ffc"></a> `00bf1ffc` | `8f 01 00 f9` | str x15,[x12] | `FALL_THROUGH`
<a id="insn-00bf2000"></a> `00bf2000` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00bf2004"></a> `00bf2004` | `8c 01 00 54` | b.gt 0x00bf2034 | `CONDITIONAL_JUMP`
<a id="insn-00bf2008"></a> `00bf2008` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bf200c"></a> `00bf200c` | `90 0d 0d 8b` | add x16,x12,x13, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf2010"></a> `00bf2010` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2014"></a> `00bf2014` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bf2018"></a> `00bf2018` | `31 09 00 91` | add x17,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bf201c"></a> `00bf201c` | `09 22 00 91` | add x9,x16,#0x8 | `FALL_THROUGH`
<a id="insn-00bf2020"></a> `00bf2020` | `3f 02 08 eb` | cmp x17,x8 | `FALL_THROUGH`
<a id="insn-00bf2024"></a> `00bf2024` | `eb fd ff 54` | b.lt 0x00bf1fe0 | `CONDITIONAL_JUMP`
<a id="insn-00bf2028"></a> `00bf2028` | `2f 01 40 f9` | ldr x15,[x9] | `FALL_THROUGH`
<a id="insn-00bf202c"></a> `00bf202c` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00bf2030"></a> `00bf2030` | `f2 ff ff 17` | b 0x00bf1ff8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf2034"></a> `00bf2034` | `21 20 00 d1` | sub x1,x1,#0x8 | `FALL_THROUGH`
<a id="insn-00bf2038"></a> `00bf2038` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00bf203c"></a> `00bf203c` | `e0 fb ff 54` | b.eq 0x00bf1fb8 | `CONDITIONAL_JUMP`
<a id="insn-00bf2040"></a> `00bf2040` | `2b 01 00 cb` | sub x11,x9,x0 | `FALL_THROUGH`
<a id="insn-00bf2044"></a> `00bf2044` | `2c 00 40 f9` | ldr x12,[x1] | `FALL_THROUGH`
<a id="insn-00bf2048"></a> `00bf2048` | `6b 21 00 91` | add x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bf204c"></a> `00bf204c` | `6b fd 43 93` | asr x11,x11,#0x3 | `FALL_THROUGH`
<a id="insn-00bf2050"></a> `00bf2050` | `2c 01 00 f9` | str x12,[x9] | `FALL_THROUGH`
<a id="insn-00bf2054"></a> `00bf2054` | `2a 00 00 f9` | str x10,[x1] | `FALL_THROUGH`
<a id="insn-00bf2058"></a> `00bf2058` | `6b 09 00 f1` | subs x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00bf205c"></a> `00bf205c` | `0b fb ff 54` | b.lt 0x00bf1fbc | `CONDITIONAL_JUMP`
<a id="insn-00bf2060"></a> `00bf2060` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2064"></a> `00bf2064` | `2b 01 40 f9` | ldr x11,[x9] | `FALL_THROUGH`
<a id="insn-00bf2068"></a> `00bf2068` | `0c 0c 0a 8b` | add x12,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf206c"></a> `00bf206c` | `8d 01 40 f9` | ldr x13,[x12] | `FALL_THROUGH`
<a id="insn-00bf2070"></a> `00bf2070` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bf2074"></a> `00bf2074` | `42 fa ff 54` | b.cs 0x00bf1fbc | `CONDITIONAL_JUMP`
<a id="insn-00bf2078"></a> `00bf2078` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00bf207c"></a> `00bf207c` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00bf2080"></a> `00bf2080` | `cd 01 00 f9` | str x13,[x14] | `FALL_THROUGH`
<a id="insn-00bf2084"></a> `00bf2084` | `ea 00 00 b4` | cbz x10,0x00bf20a0 | `CONDITIONAL_JUMP`
<a id="insn-00bf2088"></a> `00bf2088` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf208c"></a> `00bf208c` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf2090"></a> `00bf2090` | `0c 0c 0a 8b` | add x12,x0,x10, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bf2094"></a> `00bf2094` | `8d 01 40 f9` | ldr x13,[x12] | `FALL_THROUGH`
<a id="insn-00bf2098"></a> `00bf2098` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bf209c"></a> `00bf209c` | `e3 fe ff 54` | b.cc 0x00bf2078 | `CONDITIONAL_JUMP`
<a id="insn-00bf20a0"></a> `00bf20a0` | `2b 01 00 f9` | str x11,[x9] | `FALL_THROUGH`
<a id="insn-00bf20a4"></a> `00bf20a4` | `c6 ff ff 17` | b 0x00bf1fbc | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bf1dac`](#insn-00bf1dac) 範囲 `[['00bf1dac', '00bf1db7']]`
  - `CONDITIONAL_JUMP` [`00bf1db4`](#insn-00bf1db4) → [`00bf1fb0`](#insn-00bf1fb0)
  - `FALL_THROUGH` [`00bf1db4`](#insn-00bf1db4) → [`00bf1db8`](#insn-00bf1db8)
- ブロック [`00bf1db8`](#insn-00bf1db8) 範囲 `[['00bf1db8', '00bf1dc7']]`
  - `CONDITIONAL_JUMP` [`00bf1dc4`](#insn-00bf1dc4) → [`00bf1ea4`](#insn-00bf1ea4)
  - `FALL_THROUGH` [`00bf1dc4`](#insn-00bf1dc4) → [`00bf1dc8`](#insn-00bf1dc8)
- ブロック [`00bf1dc8`](#insn-00bf1dc8) 範囲 `[['00bf1dc8', '00bf1dd3']]`
  - `UNCONDITIONAL_JUMP` [`00bf1dd0`](#insn-00bf1dd0) → [`00bf1de4`](#insn-00bf1de4)
- ブロック [`00bf1dd4`](#insn-00bf1dd4) 範囲 `[['00bf1dd4', '00bf1dd7']]`
  - `FALL_THROUGH` [`00bf1dd4`](#insn-00bf1dd4) → [`00bf1dd8`](#insn-00bf1dd8)
- ブロック [`00bf1dd8`](#insn-00bf1dd8) 範囲 `[['00bf1dd8', '00bf1de3']]`
  - `CONDITIONAL_JUMP` [`00bf1de0`](#insn-00bf1de0) → [`00bf1ea4`](#insn-00bf1ea4)
  - `FALL_THROUGH` [`00bf1de0`](#insn-00bf1de0) → [`00bf1de4`](#insn-00bf1de4)
- ブロック [`00bf1de4`](#insn-00bf1de4) 範囲 `[['00bf1de4', '00bf1deb']]`
  - `CONDITIONAL_JUMP` [`00bf1de8`](#insn-00bf1de8) → [`00bf1dd8`](#insn-00bf1dd8)
  - `FALL_THROUGH` [`00bf1de8`](#insn-00bf1de8) → [`00bf1dec`](#insn-00bf1dec)
- ブロック [`00bf1dec`](#insn-00bf1dec) 範囲 `[['00bf1dec', '00bf1e07']]`
  - `CONDITIONAL_JUMP` [`00bf1e04`](#insn-00bf1e04) → [`00bf1e28`](#insn-00bf1e28)
  - `FALL_THROUGH` [`00bf1e04`](#insn-00bf1e04) → [`00bf1e08`](#insn-00bf1e08)
- ブロック [`00bf1e08`](#insn-00bf1e08) 範囲 `[['00bf1e08', '00bf1e27']]`
  - `UNCONDITIONAL_JUMP` [`00bf1e24`](#insn-00bf1e24) → [`00bf1e2c`](#insn-00bf1e2c)
- ブロック [`00bf1e28`](#insn-00bf1e28) 範囲 `[['00bf1e28', '00bf1e2b']]`
  - `FALL_THROUGH` [`00bf1e28`](#insn-00bf1e28) → [`00bf1e2c`](#insn-00bf1e2c)
- ブロック [`00bf1e2c`](#insn-00bf1e2c) 範囲 `[['00bf1e2c', '00bf1e3b']]`
  - `CONDITIONAL_JUMP` [`00bf1e38`](#insn-00bf1e38) → [`00bf1e64`](#insn-00bf1e64)
  - `FALL_THROUGH` [`00bf1e38`](#insn-00bf1e38) → [`00bf1e3c`](#insn-00bf1e3c)
- ブロック [`00bf1e3c`](#insn-00bf1e3c) 範囲 `[['00bf1e3c', '00bf1e3f']]`
  - `UNCONDITIONAL_JUMP` [`00bf1e3c`](#insn-00bf1e3c) → [`00bf1dd8`](#insn-00bf1dd8)
- ブロック [`00bf1e40`](#insn-00bf1e40) 範囲 `[['00bf1e40', '00bf1e63']]`
  - `CONDITIONAL_JUMP` [`00bf1e60`](#insn-00bf1e60) → [`00bf1dd4`](#insn-00bf1dd4)
  - `FALL_THROUGH` [`00bf1e60`](#insn-00bf1e60) → [`00bf1e64`](#insn-00bf1e64)
- ブロック [`00bf1e64`](#insn-00bf1e64) 範囲 `[['00bf1e64', '00bf1e73']]`
  - `CONDITIONAL_JUMP` [`00bf1e70`](#insn-00bf1e70) → [`00bf1dd4`](#insn-00bf1dd4)
  - `FALL_THROUGH` [`00bf1e70`](#insn-00bf1e70) → [`00bf1e74`](#insn-00bf1e74)
- ブロック [`00bf1e74`](#insn-00bf1e74) 範囲 `[['00bf1e74', '00bf1e8f']]`
  - `CONDITIONAL_JUMP` [`00bf1e8c`](#insn-00bf1e8c) → [`00bf1e40`](#insn-00bf1e40)
  - `FALL_THROUGH` [`00bf1e8c`](#insn-00bf1e8c) → [`00bf1e90`](#insn-00bf1e90)
- ブロック [`00bf1e90`](#insn-00bf1e90) 範囲 `[['00bf1e90', '00bf1e9f']]`
  - `CONDITIONAL_JUMP` [`00bf1e9c`](#insn-00bf1e9c) → [`00bf1e64`](#insn-00bf1e64)
  - `FALL_THROUGH` [`00bf1e9c`](#insn-00bf1e9c) → [`00bf1ea0`](#insn-00bf1ea0)
- ブロック [`00bf1ea0`](#insn-00bf1ea0) 範囲 `[['00bf1ea0', '00bf1ea3']]`
  - `UNCONDITIONAL_JUMP` [`00bf1ea0`](#insn-00bf1ea0) → [`00bf1dd4`](#insn-00bf1dd4)
- ブロック [`00bf1ea4`](#insn-00bf1ea4) 範囲 `[['00bf1ea4', '00bf1eaf']]`
  - `CONDITIONAL_JUMP` [`00bf1eac`](#insn-00bf1eac) → [`00bf1fa4`](#insn-00bf1fa4)
  - `FALL_THROUGH` [`00bf1eac`](#insn-00bf1eac) → [`00bf1eb0`](#insn-00bf1eb0)
- ブロック [`00bf1eb0`](#insn-00bf1eb0) 範囲 `[['00bf1eb0', '00bf1ec7']]`
  - `UNCONDITIONAL_JUMP` [`00bf1ec4`](#insn-00bf1ec4) → [`00bf1ed8`](#insn-00bf1ed8)
- ブロック [`00bf1ec8`](#insn-00bf1ec8) 範囲 `[['00bf1ec8', '00bf1ecb']]`
  - `FALL_THROUGH` [`00bf1ec8`](#insn-00bf1ec8) → [`00bf1ecc`](#insn-00bf1ecc)
- ブロック [`00bf1ecc`](#insn-00bf1ecc) 範囲 `[['00bf1ecc', '00bf1ed7']]`
  - `CONDITIONAL_JUMP` [`00bf1ed4`](#insn-00bf1ed4) → [`00bf1fa0`](#insn-00bf1fa0)
  - `FALL_THROUGH` [`00bf1ed4`](#insn-00bf1ed4) → [`00bf1ed8`](#insn-00bf1ed8)
- ブロック [`00bf1ed8`](#insn-00bf1ed8) 範囲 `[['00bf1ed8', '00bf1ee7']]`
  - `CONDITIONAL_JUMP` [`00bf1ee4`](#insn-00bf1ee4) → [`00bf1ecc`](#insn-00bf1ecc)
  - `FALL_THROUGH` [`00bf1ee4`](#insn-00bf1ee4) → [`00bf1ee8`](#insn-00bf1ee8)
- ブロック [`00bf1ee8`](#insn-00bf1ee8) 範囲 `[['00bf1ee8', '00bf1ef7']]`
  - `CONDITIONAL_JUMP` [`00bf1ef4`](#insn-00bf1ef4) → [`00bf1ecc`](#insn-00bf1ecc)
  - `FALL_THROUGH` [`00bf1ef4`](#insn-00bf1ef4) → [`00bf1ef8`](#insn-00bf1ef8)
- ブロック [`00bf1ef8`](#insn-00bf1ef8) 範囲 `[['00bf1ef8', '00bf1f03']]`
  - `CONDITIONAL_JUMP` [`00bf1f00`](#insn-00bf1f00) → [`00bf1f18`](#insn-00bf1f18)
  - `FALL_THROUGH` [`00bf1f00`](#insn-00bf1f00) → [`00bf1f04`](#insn-00bf1f04)
- ブロック [`00bf1f04`](#insn-00bf1f04) 範囲 `[['00bf1f04', '00bf1f13']]`
  - `CONDITIONAL_JUMP` [`00bf1f10`](#insn-00bf1f10) → [`00bf1ecc`](#insn-00bf1ecc)
  - `FALL_THROUGH` [`00bf1f10`](#insn-00bf1f10) → [`00bf1f14`](#insn-00bf1f14)
- ブロック [`00bf1f14`](#insn-00bf1f14) 範囲 `[['00bf1f14', '00bf1f17']]`
  - `UNCONDITIONAL_JUMP` [`00bf1f14`](#insn-00bf1f14) → [`00bf1f34`](#insn-00bf1f34)
- ブロック [`00bf1f18`](#insn-00bf1f18) 範囲 `[['00bf1f18', '00bf1f33']]`
  - `CONDITIONAL_JUMP` [`00bf1f30`](#insn-00bf1f30) → [`00bf1ecc`](#insn-00bf1ecc)
  - `FALL_THROUGH` [`00bf1f30`](#insn-00bf1f30) → [`00bf1f34`](#insn-00bf1f34)
- ブロック [`00bf1f34`](#insn-00bf1f34) 範囲 `[['00bf1f34', '00bf1f3b']]`
  - `UNCONDITIONAL_JUMP` [`00bf1f38`](#insn-00bf1f38) → [`00bf1f60`](#insn-00bf1f60)
- ブロック [`00bf1f3c`](#insn-00bf1f3c) 範囲 `[['00bf1f3c', '00bf1f5f']]`
  - `CONDITIONAL_JUMP` [`00bf1f5c`](#insn-00bf1f5c) → [`00bf1ec8`](#insn-00bf1ec8)
  - `FALL_THROUGH` [`00bf1f5c`](#insn-00bf1f5c) → [`00bf1f60`](#insn-00bf1f60)
- ブロック [`00bf1f60`](#insn-00bf1f60) 範囲 `[['00bf1f60', '00bf1f6f']]`
  - `CONDITIONAL_JUMP` [`00bf1f6c`](#insn-00bf1f6c) → [`00bf1ec8`](#insn-00bf1ec8)
  - `FALL_THROUGH` [`00bf1f6c`](#insn-00bf1f6c) → [`00bf1f70`](#insn-00bf1f70)
- ブロック [`00bf1f70`](#insn-00bf1f70) 範囲 `[['00bf1f70', '00bf1f8b']]`
  - `CONDITIONAL_JUMP` [`00bf1f88`](#insn-00bf1f88) → [`00bf1f3c`](#insn-00bf1f3c)
  - `FALL_THROUGH` [`00bf1f88`](#insn-00bf1f88) → [`00bf1f8c`](#insn-00bf1f8c)
- ブロック [`00bf1f8c`](#insn-00bf1f8c) 範囲 `[['00bf1f8c', '00bf1f8f']]`
  - `FALL_THROUGH` [`00bf1f8c`](#insn-00bf1f8c) → [`00bf1f90`](#insn-00bf1f90)
- ブロック [`00bf1f90`](#insn-00bf1f90) 範囲 `[['00bf1f90', '00bf1f9b']]`
  - `CONDITIONAL_JUMP` [`00bf1f98`](#insn-00bf1f98) → [`00bf1f60`](#insn-00bf1f60)
  - `FALL_THROUGH` [`00bf1f98`](#insn-00bf1f98) → [`00bf1f9c`](#insn-00bf1f9c)
- ブロック [`00bf1f9c`](#insn-00bf1f9c) 範囲 `[['00bf1f9c', '00bf1f9f']]`
  - `UNCONDITIONAL_JUMP` [`00bf1f9c`](#insn-00bf1f9c) → [`00bf1ec8`](#insn-00bf1ec8)
- ブロック [`00bf1fa0`](#insn-00bf1fa0) 範囲 `[['00bf1fa0', '00bf1fa3']]`
  - `FALL_THROUGH` [`00bf1fa0`](#insn-00bf1fa0) → [`00bf1fa4`](#insn-00bf1fa4)
- ブロック [`00bf1fa4`](#insn-00bf1fa4) 範囲 `[['00bf1fa4', '00bf1fab']]`
  - `CONDITIONAL_JUMP` [`00bf1fa8`](#insn-00bf1fa8) → [`00bf1fc8`](#insn-00bf1fc8)
  - `FALL_THROUGH` [`00bf1fa8`](#insn-00bf1fa8) → [`00bf1fac`](#insn-00bf1fac)
- ブロック [`00bf1fac`](#insn-00bf1fac) 範囲 `[['00bf1fac', '00bf1faf']]`
  - `FALL_THROUGH` [`00bf1fac`](#insn-00bf1fac) → [`00bf1fb0`](#insn-00bf1fb0)
- ブロック [`00bf1fb0`](#insn-00bf1fb0) 範囲 `[['00bf1fb0', '00bf1fb7']]`
- ブロック [`00bf1fb8`](#insn-00bf1fb8) 範囲 `[['00bf1fb8', '00bf1fbb']]`
  - `FALL_THROUGH` [`00bf1fb8`](#insn-00bf1fb8) → [`00bf1fbc`](#insn-00bf1fbc)
- ブロック [`00bf1fbc`](#insn-00bf1fbc) 範囲 `[['00bf1fbc', '00bf1fc7']]`
  - `CONDITIONAL_JUMP` [`00bf1fc4`](#insn-00bf1fc4) → [`00bf1fac`](#insn-00bf1fac)
  - `FALL_THROUGH` [`00bf1fc4`](#insn-00bf1fc4) → [`00bf1fc8`](#insn-00bf1fc8)
- ブロック [`00bf1fc8`](#insn-00bf1fc8) 範囲 `[['00bf1fc8', '00bf1fdf']]`
  - `UNCONDITIONAL_JUMP` [`00bf1fdc`](#insn-00bf1fdc) → [`00bf2008`](#insn-00bf2008)
- ブロック [`00bf1fe0`](#insn-00bf1fe0) 範囲 `[['00bf1fe0', '00bf1ff7']]`
  - `FALL_THROUGH` [`00bf1ff4`](#insn-00bf1ff4) → [`00bf1ff8`](#insn-00bf1ff8)
- ブロック [`00bf1ff8`](#insn-00bf1ff8) 範囲 `[['00bf1ff8', '00bf2007']]`
  - `CONDITIONAL_JUMP` [`00bf2004`](#insn-00bf2004) → [`00bf2034`](#insn-00bf2034)
  - `FALL_THROUGH` [`00bf2004`](#insn-00bf2004) → [`00bf2008`](#insn-00bf2008)
- ブロック [`00bf2008`](#insn-00bf2008) 範囲 `[['00bf2008', '00bf2027']]`
  - `CONDITIONAL_JUMP` [`00bf2024`](#insn-00bf2024) → [`00bf1fe0`](#insn-00bf1fe0)
  - `FALL_THROUGH` [`00bf2024`](#insn-00bf2024) → [`00bf2028`](#insn-00bf2028)
- ブロック [`00bf2028`](#insn-00bf2028) 範囲 `[['00bf2028', '00bf2033']]`
  - `UNCONDITIONAL_JUMP` [`00bf2030`](#insn-00bf2030) → [`00bf1ff8`](#insn-00bf1ff8)
- ブロック [`00bf2034`](#insn-00bf2034) 範囲 `[['00bf2034', '00bf203f']]`
  - `CONDITIONAL_JUMP` [`00bf203c`](#insn-00bf203c) → [`00bf1fb8`](#insn-00bf1fb8)
  - `FALL_THROUGH` [`00bf203c`](#insn-00bf203c) → [`00bf2040`](#insn-00bf2040)
- ブロック [`00bf2040`](#insn-00bf2040) 範囲 `[['00bf2040', '00bf205f']]`
  - `CONDITIONAL_JUMP` [`00bf205c`](#insn-00bf205c) → [`00bf1fbc`](#insn-00bf1fbc)
  - `FALL_THROUGH` [`00bf205c`](#insn-00bf205c) → [`00bf2060`](#insn-00bf2060)
- ブロック [`00bf2060`](#insn-00bf2060) 範囲 `[['00bf2060', '00bf2077']]`
  - `CONDITIONAL_JUMP` [`00bf2074`](#insn-00bf2074) → [`00bf1fbc`](#insn-00bf1fbc)
  - `FALL_THROUGH` [`00bf2074`](#insn-00bf2074) → [`00bf2078`](#insn-00bf2078)
- ブロック [`00bf2078`](#insn-00bf2078) 範囲 `[['00bf2078', '00bf207b']]`
  - `FALL_THROUGH` [`00bf2078`](#insn-00bf2078) → [`00bf207c`](#insn-00bf207c)
- ブロック [`00bf207c`](#insn-00bf207c) 範囲 `[['00bf207c', '00bf2087']]`
  - `CONDITIONAL_JUMP` [`00bf2084`](#insn-00bf2084) → [`00bf20a0`](#insn-00bf20a0)
  - `FALL_THROUGH` [`00bf2084`](#insn-00bf2084) → [`00bf2088`](#insn-00bf2088)
- ブロック [`00bf2088`](#insn-00bf2088) 範囲 `[['00bf2088', '00bf209f']]`
  - `CONDITIONAL_JUMP` [`00bf209c`](#insn-00bf209c) → [`00bf2078`](#insn-00bf2078)
  - `FALL_THROUGH` [`00bf209c`](#insn-00bf209c) → [`00bf20a0`](#insn-00bf20a0)
- ブロック [`00bf20a0`](#insn-00bf20a0) 範囲 `[['00bf20a0', '00bf20a7']]`
  - `UNCONDITIONAL_JUMP` [`00bf20a4`](#insn-00bf20a4) → [`00bf1fbc`](#insn-00bf1fbc)

## 命令位置別の参照

- [`00bf1db4`](#insn-00bf1db4) → [`00bf1fb0`](#insn-00bf1fb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1dc4`](#insn-00bf1dc4) → [`00bf1ea4`](#insn-00bf1ea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1dd0`](#insn-00bf1dd0) → [`00bf1de4`](#insn-00bf1de4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1de0`](#insn-00bf1de0) → [`00bf1ea4`](#insn-00bf1ea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1de8`](#insn-00bf1de8) → [`00bf1dd8`](#insn-00bf1dd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e04`](#insn-00bf1e04) → [`00bf1e28`](#insn-00bf1e28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e24`](#insn-00bf1e24) → [`00bf1e2c`](#insn-00bf1e2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e38`](#insn-00bf1e38) → [`00bf1e64`](#insn-00bf1e64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e3c`](#insn-00bf1e3c) → [`00bf1dd8`](#insn-00bf1dd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e60`](#insn-00bf1e60) → [`00bf1dd4`](#insn-00bf1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e70`](#insn-00bf1e70) → [`00bf1dd4`](#insn-00bf1dd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e8c`](#insn-00bf1e8c) → [`00bf1e40`](#insn-00bf1e40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1e9c`](#insn-00bf1e9c) → [`00bf1e64`](#insn-00bf1e64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1ea0`](#insn-00bf1ea0) → [`00bf1dd4`](#insn-00bf1dd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1eac`](#insn-00bf1eac) → [`00bf1fa4`](#insn-00bf1fa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1ec4`](#insn-00bf1ec4) → [`00bf1ed8`](#insn-00bf1ed8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1ed4`](#insn-00bf1ed4) → [`00bf1fa0`](#insn-00bf1fa0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1ee4`](#insn-00bf1ee4) → [`00bf1ecc`](#insn-00bf1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1ef4`](#insn-00bf1ef4) → [`00bf1ecc`](#insn-00bf1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f00`](#insn-00bf1f00) → [`00bf1f18`](#insn-00bf1f18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f10`](#insn-00bf1f10) → [`00bf1ecc`](#insn-00bf1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f14`](#insn-00bf1f14) → [`00bf1f34`](#insn-00bf1f34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f30`](#insn-00bf1f30) → [`00bf1ecc`](#insn-00bf1ecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f38`](#insn-00bf1f38) → [`00bf1f60`](#insn-00bf1f60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f5c`](#insn-00bf1f5c) → [`00bf1ec8`](#insn-00bf1ec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f6c`](#insn-00bf1f6c) → [`00bf1ec8`](#insn-00bf1ec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f88`](#insn-00bf1f88) → [`00bf1f3c`](#insn-00bf1f3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f98`](#insn-00bf1f98) → [`00bf1f60`](#insn-00bf1f60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1f9c`](#insn-00bf1f9c) → [`00bf1ec8`](#insn-00bf1ec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1fa8`](#insn-00bf1fa8) → [`00bf1fc8`](#insn-00bf1fc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1fc4`](#insn-00bf1fc4) → [`00bf1fac`](#insn-00bf1fac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1fdc`](#insn-00bf1fdc) → [`00bf2008`](#insn-00bf2008) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2004`](#insn-00bf2004) → [`00bf2034`](#insn-00bf2034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2024`](#insn-00bf2024) → [`00bf1fe0`](#insn-00bf1fe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2030`](#insn-00bf2030) → [`00bf1ff8`](#insn-00bf1ff8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf203c`](#insn-00bf203c) → [`00bf1fb8`](#insn-00bf1fb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf205c`](#insn-00bf205c) → [`00bf1fbc`](#insn-00bf1fbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2074`](#insn-00bf2074) → [`00bf1fbc`](#insn-00bf1fbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf2084`](#insn-00bf2084) → [`00bf20a0`](#insn-00bf20a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf209c`](#insn-00bf209c) → [`00bf2078`](#insn-00bf2078) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf20a4`](#insn-00bf20a4) → [`00bf1fbc`](#insn-00bf1fbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf1db4`](#insn-00bf1db4)

~~~json
{
  "source": "00bf1db4",
  "target": "00bf1fb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1dc4`](#insn-00bf1dc4)

~~~json
{
  "source": "00bf1dc4",
  "target": "00bf1ea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1dd0`](#insn-00bf1dd0)

~~~json
{
  "source": "00bf1dd0",
  "target": "00bf1de4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1de0`](#insn-00bf1de0)

~~~json
{
  "source": "00bf1de0",
  "target": "00bf1ea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1de8`](#insn-00bf1de8)

~~~json
{
  "source": "00bf1de8",
  "target": "00bf1dd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e04`](#insn-00bf1e04)

~~~json
{
  "source": "00bf1e04",
  "target": "00bf1e28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e24`](#insn-00bf1e24)

~~~json
{
  "source": "00bf1e24",
  "target": "00bf1e2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e38`](#insn-00bf1e38)

~~~json
{
  "source": "00bf1e38",
  "target": "00bf1e64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e3c`](#insn-00bf1e3c)

~~~json
{
  "source": "00bf1e3c",
  "target": "00bf1dd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e60`](#insn-00bf1e60)

~~~json
{
  "source": "00bf1e60",
  "target": "00bf1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e70`](#insn-00bf1e70)

~~~json
{
  "source": "00bf1e70",
  "target": "00bf1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e8c`](#insn-00bf1e8c)

~~~json
{
  "source": "00bf1e8c",
  "target": "00bf1e40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1e9c`](#insn-00bf1e9c)

~~~json
{
  "source": "00bf1e9c",
  "target": "00bf1e64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1ea0`](#insn-00bf1ea0)

~~~json
{
  "source": "00bf1ea0",
  "target": "00bf1dd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1eac`](#insn-00bf1eac)

~~~json
{
  "source": "00bf1eac",
  "target": "00bf1fa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1ec4`](#insn-00bf1ec4)

~~~json
{
  "source": "00bf1ec4",
  "target": "00bf1ed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1ed4`](#insn-00bf1ed4)

~~~json
{
  "source": "00bf1ed4",
  "target": "00bf1fa0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1ee4`](#insn-00bf1ee4)

~~~json
{
  "source": "00bf1ee4",
  "target": "00bf1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1ef4`](#insn-00bf1ef4)

~~~json
{
  "source": "00bf1ef4",
  "target": "00bf1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f00`](#insn-00bf1f00)

~~~json
{
  "source": "00bf1f00",
  "target": "00bf1f18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f10`](#insn-00bf1f10)

~~~json
{
  "source": "00bf1f10",
  "target": "00bf1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f14`](#insn-00bf1f14)

~~~json
{
  "source": "00bf1f14",
  "target": "00bf1f34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f30`](#insn-00bf1f30)

~~~json
{
  "source": "00bf1f30",
  "target": "00bf1ecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f38`](#insn-00bf1f38)

~~~json
{
  "source": "00bf1f38",
  "target": "00bf1f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f5c`](#insn-00bf1f5c)

~~~json
{
  "source": "00bf1f5c",
  "target": "00bf1ec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f6c`](#insn-00bf1f6c)

~~~json
{
  "source": "00bf1f6c",
  "target": "00bf1ec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f88`](#insn-00bf1f88)

~~~json
{
  "source": "00bf1f88",
  "target": "00bf1f3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f98`](#insn-00bf1f98)

~~~json
{
  "source": "00bf1f98",
  "target": "00bf1f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1f9c`](#insn-00bf1f9c)

~~~json
{
  "source": "00bf1f9c",
  "target": "00bf1ec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1fa8`](#insn-00bf1fa8)

~~~json
{
  "source": "00bf1fa8",
  "target": "00bf1fc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1fc4`](#insn-00bf1fc4)

~~~json
{
  "source": "00bf1fc4",
  "target": "00bf1fac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1fdc`](#insn-00bf1fdc)

~~~json
{
  "source": "00bf1fdc",
  "target": "00bf2008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2004`](#insn-00bf2004)

~~~json
{
  "source": "00bf2004",
  "target": "00bf2034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2024`](#insn-00bf2024)

~~~json
{
  "source": "00bf2024",
  "target": "00bf1fe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2030`](#insn-00bf2030)

~~~json
{
  "source": "00bf2030",
  "target": "00bf1ff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf203c`](#insn-00bf203c)

~~~json
{
  "source": "00bf203c",
  "target": "00bf1fb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf205c`](#insn-00bf205c)

~~~json
{
  "source": "00bf205c",
  "target": "00bf1fbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2074`](#insn-00bf2074)

~~~json
{
  "source": "00bf2074",
  "target": "00bf1fbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf2084`](#insn-00bf2084)

~~~json
{
  "source": "00bf2084",
  "target": "00bf20a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf209c`](#insn-00bf209c)

~~~json
{
  "source": "00bf209c",
  "target": "00bf2078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf20a4`](#insn-00bf20a4)

~~~json
{
  "source": "00bf20a4",
  "target": "00bf1fbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

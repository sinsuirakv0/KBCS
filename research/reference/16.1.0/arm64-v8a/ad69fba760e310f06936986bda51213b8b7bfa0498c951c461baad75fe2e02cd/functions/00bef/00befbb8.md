# 00befbb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bec27c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec27c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/no_difference_in_scope-0009.md#compare-c5efbd6436b62f03115359b060abb832)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00befbb8",
  "name": "FUN_00befbb8",
  "size": 764,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b20c094ede71d97c443dcd190018c687ddaa9c48c9d10ce1e769d376db47bcba",
  "source_text_sha256": "b20c094ede71d97c443dcd190018c687ddaa9c48c9d10ce1e769d376db47bcba",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00befbb8",
        "00befeb3"
      ]
    ],
    "bytes_sha256": "615ada46179eb8a98c4b2d8c5c4b463cd23bc68b351badc3322d5405367cbdd3",
    "instruction_count": 191,
    "instruction_bytes": 764,
    "body_bytes": 764,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be8b70](../00be8/00be8b70.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6806 bytes

~~~c

ushort * FUN_00befbb8(ushort *param_1,ushort *param_2,ushort *param_3)

{
  bool bVar1;
  ushort *puVar2;
  ulong uVar3;
  ushort uVar4;
  ushort uVar5;
  ushort *puVar6;
  ulong uVar7;
  long lVar8;
  ushort *puVar9;
  ulong uVar10;
  long lVar11;
  ushort *puVar12;
  ushort *puVar13;
  ulong uVar14;
  ushort uVar15;
  int iVar16;
  uint uVar17;
  ushort *puVar18;
  ushort uVar19;
  uint uVar20;
  
  if (param_1 != param_2) {
    lVar8 = (long)param_2 - (long)param_1 >> 1;
    if (1 < lVar8) {
      uVar10 = lVar8 - 2U >> 1;
      uVar7 = uVar10;
      do {
        if ((long)uVar7 <= (long)uVar10) {
          uVar3 = uVar7 << 1 | 1;
          uVar14 = uVar7 * 2 + 2;
          puVar12 = param_1 + uVar3;
          if ((long)uVar14 < lVar8) {
            uVar15 = *puVar12;
            uVar4 = puVar12[1];
            uVar19 = uVar15;
            if ((short)uVar15 <= (short)uVar4) {
              uVar19 = uVar4;
            }
            puVar13 = puVar12 + 1;
            if ((short)uVar4 <= (short)uVar15) {
              puVar13 = puVar12;
              uVar14 = uVar3;
            }
          }
          else {
            uVar19 = *puVar12;
            puVar13 = puVar12;
            uVar14 = uVar3;
          }
          uVar15 = param_1[uVar7];
          puVar12 = param_1 + uVar7;
          if ((short)uVar15 <= (short)uVar19) {
            do {
              while( true ) {
                puVar9 = puVar13;
                *puVar12 = uVar19;
                if ((long)uVar10 < (long)uVar14) goto LAB_00befbe0;
                uVar3 = uVar14 << 1 | 1;
                uVar14 = uVar14 * 2 + 2;
                puVar6 = param_1 + uVar3;
                puVar12 = puVar9;
                if ((long)uVar14 < lVar8) break;
                uVar19 = *puVar6;
                puVar13 = puVar6;
                uVar14 = uVar3;
                if ((short)uVar19 < (short)uVar15) goto LAB_00befbe0;
              }
              uVar4 = *puVar6;
              uVar5 = puVar6[1];
              uVar19 = uVar4;
              if ((short)uVar4 <= (short)uVar5) {
                uVar19 = uVar5;
              }
              puVar13 = puVar6 + 1;
              if ((short)uVar5 <= (short)uVar4) {
                uVar14 = uVar3;
                puVar13 = puVar6;
              }
            } while ((short)uVar15 <= (short)uVar19);
LAB_00befbe0:
            *puVar9 = uVar15;
          }
        }
        bVar1 = 0 < (long)uVar7;
        uVar7 = uVar7 - 1;
      } while (bVar1);
    }
    puVar12 = param_2;
    if (param_2 != param_3) {
      puVar13 = param_1 + 1;
      puVar9 = param_2;
      do {
        uVar19 = *puVar9;
        if ((short)uVar19 < (short)*param_1) {
          *puVar9 = *param_1;
          *param_1 = uVar19;
          if (1 < lVar8) {
            uVar15 = *puVar13;
            uVar20 = (uint)(short)uVar15;
            if ((long)param_2 - (long)param_1 == 4) {
              uVar7 = 1;
              puVar12 = puVar13;
            }
            else {
              uVar15 = param_1[2];
              iVar16 = (int)(short)uVar15;
              uVar17 = uVar20;
              if ((int)uVar20 <= iVar16) {
                uVar17 = (uint)(short)uVar15;
              }
              puVar12 = param_1 + 2;
              if (iVar16 <= (int)uVar20) {
                puVar12 = puVar13;
              }
              uVar7 = 1;
              if ((int)uVar20 < iVar16) {
                uVar7 = 2;
              }
              uVar15 = (ushort)uVar17;
              uVar20 = uVar17;
            }
            puVar6 = param_1;
            if ((short)uVar19 <= (short)uVar15) {
              do {
                while( true ) {
                  puVar18 = puVar12;
                  *puVar6 = (ushort)uVar20;
                  if ((long)(lVar8 - 2U >> 1) < (long)uVar7) goto LAB_00befcd4;
                  uVar10 = uVar7 << 1 | 1;
                  uVar7 = uVar7 * 2 + 2;
                  puVar2 = param_1 + uVar10;
                  puVar6 = puVar18;
                  if ((long)uVar7 < lVar8) break;
                  uVar20 = (uint)*puVar2;
                  uVar7 = uVar10;
                  puVar12 = puVar2;
                  if ((short)*puVar2 < (short)uVar19) goto LAB_00befcd4;
                }
                uVar15 = *puVar2;
                uVar4 = puVar2[1];
                uVar5 = uVar15;
                if ((short)uVar15 <= (short)uVar4) {
                  uVar5 = uVar4;
                }
                uVar20 = (uint)(short)uVar5;
                puVar12 = puVar2 + 1;
                if ((short)uVar4 <= (short)uVar15) {
                  uVar7 = uVar10;
                  puVar12 = puVar2;
                }
              } while ((short)uVar19 <= (short)uVar5);
LAB_00befcd4:
              *puVar18 = uVar19;
            }
          }
        }
        puVar9 = puVar9 + 1;
        puVar12 = param_3;
      } while (puVar9 != param_3);
    }
    param_3 = puVar12;
    if (1 < lVar8) {
      do {
        uVar19 = *param_1;
        uVar7 = 0;
        puVar12 = param_1;
        do {
          uVar14 = uVar7 << 1 | 1;
          uVar10 = uVar7 * 2 + 2;
          puVar13 = puVar12 + uVar7 + 1;
          if ((long)uVar10 < lVar8) {
            uVar5 = puVar12[uVar7 + 2];
            uVar4 = puVar12[uVar7 + 1];
            uVar15 = uVar4;
            if ((short)uVar4 <= (short)uVar5) {
              uVar15 = uVar5;
            }
            puVar9 = puVar12 + uVar7 + 2;
            uVar7 = uVar10;
            if ((short)uVar5 <= (short)uVar4) {
              puVar9 = puVar13;
              uVar7 = uVar14;
            }
          }
          else {
            uVar15 = *puVar13;
            puVar9 = puVar13;
            uVar7 = uVar14;
          }
          *puVar12 = uVar15;
          puVar12 = puVar9;
        } while ((long)uVar7 <= (long)(lVar8 - 2U >> 1));
        param_2 = param_2 + -1;
        if (puVar9 == param_2) {
          *puVar9 = uVar19;
        }
        else {
          lVar11 = (long)puVar9 + (2 - (long)param_1) >> 1;
          *puVar9 = *param_2;
          *param_2 = uVar19;
          if (1 < lVar11) {
            uVar7 = lVar11 - 2U >> 1;
            uVar19 = *puVar9;
            uVar15 = param_1[uVar7];
            puVar12 = param_1 + uVar7;
            if ((short)uVar15 < (short)uVar19) {
              do {
                puVar13 = puVar12;
                *puVar9 = uVar15;
                if (uVar7 == 0) break;
                uVar7 = uVar7 - 1 >> 1;
                uVar15 = param_1[uVar7];
                puVar9 = puVar13;
                puVar12 = param_1 + uVar7;
              } while ((short)uVar15 < (short)uVar19);
              *puVar13 = uVar19;
            }
          }
        }
        bVar1 = 2 < lVar8;
        lVar8 = lVar8 + -1;
      } while (bVar1);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00befbb8"></a> `00befbb8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00befbbc"></a> `00befbbc` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00befbc0"></a> `00befbc0` | `e0 0f 00 54` | b.eq 0x00befdbc | `CONDITIONAL_JUMP`
<a id="insn-00befbc4"></a> `00befbc4` | `29 00 00 cb` | sub x9,x1,x0 | `FALL_THROUGH`
<a id="insn-00befbc8"></a> `00befbc8` | `28 fd 41 93` | asr x8,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00befbcc"></a> `00befbcc` | `0a 09 00 f1` | subs x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befbd0"></a> `00befbd0` | `0b 07 00 54` | b.lt 0x00befcb0 | `CONDITIONAL_JUMP`
<a id="insn-00befbd4"></a> `00befbd4` | `4b fd 41 d3` | lsr x11,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befbd8"></a> `00befbd8` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00befbdc"></a> `00befbdc` | `05 00 00 14` | b 0x00befbf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00befbe0"></a> `00befbe0` | `0f 02 00 79` | strh w15,[x16] | `FALL_THROUGH`
<a id="insn-00befbe4"></a> `00befbe4` | `9f 01 00 f1` | cmp x12,#0x0 | `FALL_THROUGH`
<a id="insn-00befbe8"></a> `00befbe8` | `8c 05 00 d1` | sub x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00befbec"></a> `00befbec` | `2d 06 00 54` | b.le 0x00befcb0 | `CONDITIONAL_JUMP`
<a id="insn-00befbf0"></a> `00befbf0` | `7f 01 0c eb` | cmp x11,x12 | `FALL_THROUGH`
<a id="insn-00befbf4"></a> `00befbf4` | `8b ff ff 54` | b.lt 0x00befbe4 | `CONDITIONAL_JUMP`
<a id="insn-00befbf8"></a> `00befbf8` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00befbfc"></a> `00befbfc` | `8d f9 7f d3` | lsl x13,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00befc00"></a> `00befc00` | `8e f9 7f b3` | bfm x14,x12,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befc04"></a> `00befc04` | `af 09 00 91` | add x15,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00befc08"></a> `00befc08` | `0d 04 0e 8b` | add x13,x0,x14, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befc0c"></a> `00befc0c` | `ff 01 08 eb` | cmp x15,x8 | `FALL_THROUGH`
<a id="insn-00befc10"></a> `00befc10` | `2a 01 00 54` | b.ge 0x00befc34 | `CONDITIONAL_JUMP`
<a id="insn-00befc14"></a> `00befc14` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00befc18"></a> `00befc18` | `b1 01 c0 79` | ldrsh w17,[x13] | `FALL_THROUGH`
<a id="insn-00befc1c"></a> `00befc1c` | `03 2e c0 78` | ldrsh w3,[x16, #0x2]! | `FALL_THROUGH`
<a id="insn-00befc20"></a> `00befc20` | `3f 02 03 6b` | cmp w17,w3 | `FALL_THROUGH`
<a id="insn-00befc24"></a> `00befc24` | `31 c2 83 1a` | csel w17,w17,w3,gt | `FALL_THROUGH`
<a id="insn-00befc28"></a> `00befc28` | `0d b2 8d 9a` | csel x13,x16,x13,lt | `FALL_THROUGH`
<a id="insn-00befc2c"></a> `00befc2c` | `ee b1 8e 9a` | csel x14,x15,x14,lt | `FALL_THROUGH`
<a id="insn-00befc30"></a> `00befc30` | `02 00 00 14` | b 0x00befc38 | `UNCONDITIONAL_JUMP`
<a id="insn-00befc34"></a> `00befc34` | `b1 01 40 79` | ldrh w17,[x13] | `FALL_THROUGH`
<a id="insn-00befc38"></a> `00befc38` | `10 04 0c 8b` | add x16,x0,x12, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befc3c"></a> `00befc3c` | `0f 02 c0 79` | ldrsh w15,[x16] | `FALL_THROUGH`
<a id="insn-00befc40"></a> `00befc40` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befc44"></a> `00befc44` | `6d 01 00 54` | b.le 0x00befc70 | `CONDITIONAL_JUMP`
<a id="insn-00befc48"></a> `00befc48` | `e7 ff ff 17` | b 0x00befbe4 | `UNCONDITIONAL_JUMP`
<a id="insn-00befc4c"></a> `00befc4c` | `e4 03 0d aa` | mov x4,x13 | `FALL_THROUGH`
<a id="insn-00befc50"></a> `00befc50` | `b1 01 c0 79` | ldrsh w17,[x13] | `FALL_THROUGH`
<a id="insn-00befc54"></a> `00befc54` | `85 2c c0 78` | ldrsh w5,[x4, #0x2]! | `FALL_THROUGH`
<a id="insn-00befc58"></a> `00befc58` | `3f 02 05 6b` | cmp w17,w5 | `FALL_THROUGH`
<a id="insn-00befc5c"></a> `00befc5c` | `31 c2 85 1a` | csel w17,w17,w5,gt | `FALL_THROUGH`
<a id="insn-00befc60"></a> `00befc60` | `8d b0 8d 9a` | csel x13,x4,x13,lt | `FALL_THROUGH`
<a id="insn-00befc64"></a> `00befc64` | `ce b1 83 9a` | csel x14,x14,x3,lt | `FALL_THROUGH`
<a id="insn-00befc68"></a> `00befc68` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befc6c"></a> `00befc6c` | `ac fb ff 54` | b.gt 0x00befbe0 | `CONDITIONAL_JUMP`
<a id="insn-00befc70"></a> `00befc70` | `7f 01 0e eb` | cmp x11,x14 | `FALL_THROUGH`
<a id="insn-00befc74"></a> `00befc74` | `11 02 00 79` | strh w17,[x16] | `FALL_THROUGH`
<a id="insn-00befc78"></a> `00befc78` | `f0 03 0d aa` | mov x16,x13 | `FALL_THROUGH`
<a id="insn-00befc7c"></a> `00befc7c` | `2b fb ff 54` | b.lt 0x00befbe0 | `CONDITIONAL_JUMP`
<a id="insn-00befc80"></a> `00befc80` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00befc84"></a> `00befc84` | `cd f9 7f d3` | lsl x13,x14,#0x1 | `FALL_THROUGH`
<a id="insn-00befc88"></a> `00befc88` | `c3 f9 7f b3` | bfm x3,x14,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befc8c"></a> `00befc8c` | `ae 09 00 91` | add x14,x13,#0x2 | `FALL_THROUGH`
<a id="insn-00befc90"></a> `00befc90` | `0d 04 03 8b` | add x13,x0,x3, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befc94"></a> `00befc94` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00befc98"></a> `00befc98` | `ab fd ff 54` | b.lt 0x00befc4c | `CONDITIONAL_JUMP`
<a id="insn-00befc9c"></a> `00befc9c` | `b1 01 40 79` | ldrh w17,[x13] | `FALL_THROUGH`
<a id="insn-00befca0"></a> `00befca0` | `ee 03 03 aa` | mov x14,x3 | `FALL_THROUGH`
<a id="insn-00befca4"></a> `00befca4` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befca8"></a> `00befca8` | `4d fe ff 54` | b.le 0x00befc70 | `CONDITIONAL_JUMP`
<a id="insn-00befcac"></a> `00befcac` | `cd ff ff 17` | b 0x00befbe0 | `UNCONDITIONAL_JUMP`
<a id="insn-00befcb0"></a> `00befcb0` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00befcb4"></a> `00befcb4` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00befcb8"></a> `00befcb8` | `c0 07 00 54` | b.eq 0x00befdb0 | `CONDITIONAL_JUMP`
<a id="insn-00befcbc"></a> `00befcbc` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befcc0"></a> `00befcc0` | `0b 08 00 91` | add x11,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00befcc4"></a> `00befcc4` | `0c 10 00 91` | add x12,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00befcc8"></a> `00befcc8` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00befccc"></a> `00befccc` | `ee 03 01 aa` | mov x14,x1 | `FALL_THROUGH`
<a id="insn-00befcd0"></a> `00befcd0` | `05 00 00 14` | b 0x00befce4 | `UNCONDITIONAL_JUMP`
<a id="insn-00befcd4"></a> `00befcd4` | `6f 00 00 79` | strh w15,[x3] | `FALL_THROUGH`
<a id="insn-00befcd8"></a> `00befcd8` | `ce 09 00 91` | add x14,x14,#0x2 | `FALL_THROUGH`
<a id="insn-00befcdc"></a> `00befcdc` | `df 01 02 eb` | cmp x14,x2 | `FALL_THROUGH`
<a id="insn-00befce0"></a> `00befce0` | `60 06 00 54` | b.eq 0x00befdac | `CONDITIONAL_JUMP`
<a id="insn-00befce4"></a> `00befce4` | `cf 01 c0 79` | ldrsh w15,[x14] | `FALL_THROUGH`
<a id="insn-00befce8"></a> `00befce8` | `10 00 c0 79` | ldrsh w16,[x0] | `FALL_THROUGH`
<a id="insn-00befcec"></a> `00befcec` | `ff 01 10 6b` | cmp w15,w16 | `FALL_THROUGH`
<a id="insn-00befcf0"></a> `00befcf0` | `4a ff ff 54` | b.ge 0x00befcd8 | `CONDITIONAL_JUMP`
<a id="insn-00befcf4"></a> `00befcf4` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befcf8"></a> `00befcf8` | `d0 01 00 79` | strh w16,[x14] | `FALL_THROUGH`
<a id="insn-00befcfc"></a> `00befcfc` | `0f 00 00 79` | strh w15,[x0] | `FALL_THROUGH`
<a id="insn-00befd00"></a> `00befd00` | `cb fe ff 54` | b.lt 0x00befcd8 | `CONDITIONAL_JUMP`
<a id="insn-00befd04"></a> `00befd04` | `71 01 c0 79` | ldrsh w17,[x11] | `FALL_THROUGH`
<a id="insn-00befd08"></a> `00befd08` | `3f 11 00 f1` | cmp x9,#0x4 | `FALL_THROUGH`
<a id="insn-00befd0c"></a> `00befd0c` | `c1 00 00 54` | b.ne 0x00befd24 | `CONDITIONAL_JUMP`
<a id="insn-00befd10"></a> `00befd10` | `f0 03 0b aa` | mov x16,x11 | `FALL_THROUGH`
<a id="insn-00befd14"></a> `00befd14` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00befd18"></a> `00befd18` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befd1c"></a> `00befd1c` | `ec fd ff 54` | b.gt 0x00befcd8 | `CONDITIONAL_JUMP`
<a id="insn-00befd20"></a> `00befd20` | `08 00 00 14` | b 0x00befd40 | `UNCONDITIONAL_JUMP`
<a id="insn-00befd24"></a> `00befd24` | `90 01 c0 79` | ldrsh w16,[x12] | `FALL_THROUGH`
<a id="insn-00befd28"></a> `00befd28` | `3f 02 10 6b` | cmp w17,w16 | `FALL_THROUGH`
<a id="insn-00befd2c"></a> `00befd2c` | `31 c2 90 1a` | csel w17,w17,w16,gt | `FALL_THROUGH`
<a id="insn-00befd30"></a> `00befd30` | `90 b1 8b 9a` | csel x16,x12,x11,lt | `FALL_THROUGH`
<a id="insn-00befd34"></a> `00befd34` | `a4 a5 8d 9a` | cinc x4,x13,lt | `FALL_THROUGH`
<a id="insn-00befd38"></a> `00befd38` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befd3c"></a> `00befd3c` | `ec fc ff 54` | b.gt 0x00befcd8 | `CONDITIONAL_JUMP`
<a id="insn-00befd40"></a> `00befd40` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00befd44"></a> `00befd44` | `0a 00 00 14` | b 0x00befd6c | `UNCONDITIONAL_JUMP`
<a id="insn-00befd48"></a> `00befd48` | `e6 03 10 aa` | mov x6,x16 | `FALL_THROUGH`
<a id="insn-00befd4c"></a> `00befd4c` | `11 02 c0 79` | ldrsh w17,[x16] | `FALL_THROUGH`
<a id="insn-00befd50"></a> `00befd50` | `c7 2c c0 78` | ldrsh w7,[x6, #0x2]! | `FALL_THROUGH`
<a id="insn-00befd54"></a> `00befd54` | `3f 02 07 6b` | cmp w17,w7 | `FALL_THROUGH`
<a id="insn-00befd58"></a> `00befd58` | `31 c2 87 1a` | csel w17,w17,w7,gt | `FALL_THROUGH`
<a id="insn-00befd5c"></a> `00befd5c` | `d0 b0 90 9a` | csel x16,x6,x16,lt | `FALL_THROUGH`
<a id="insn-00befd60"></a> `00befd60` | `84 b0 85 9a` | csel x4,x4,x5,lt | `FALL_THROUGH`
<a id="insn-00befd64"></a> `00befd64` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befd68"></a> `00befd68` | `6c fb ff 54` | b.gt 0x00befcd4 | `CONDITIONAL_JUMP`
<a id="insn-00befd6c"></a> `00befd6c` | `5f 01 04 eb` | cmp x10,x4 | `FALL_THROUGH`
<a id="insn-00befd70"></a> `00befd70` | `71 00 00 79` | strh w17,[x3] | `FALL_THROUGH`
<a id="insn-00befd74"></a> `00befd74` | `e3 03 10 aa` | mov x3,x16 | `FALL_THROUGH`
<a id="insn-00befd78"></a> `00befd78` | `eb fa ff 54` | b.lt 0x00befcd4 | `CONDITIONAL_JUMP`
<a id="insn-00befd7c"></a> `00befd7c` | `25 00 80 52` | mov w5,#0x1 | `FALL_THROUGH`
<a id="insn-00befd80"></a> `00befd80` | `90 f8 7f d3` | lsl x16,x4,#0x1 | `FALL_THROUGH`
<a id="insn-00befd84"></a> `00befd84` | `85 f8 7f b3` | bfm x5,x4,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befd88"></a> `00befd88` | `04 0a 00 91` | add x4,x16,#0x2 | `FALL_THROUGH`
<a id="insn-00befd8c"></a> `00befd8c` | `10 04 05 8b` | add x16,x0,x5, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befd90"></a> `00befd90` | `9f 00 08 eb` | cmp x4,x8 | `FALL_THROUGH`
<a id="insn-00befd94"></a> `00befd94` | `ab fd ff 54` | b.lt 0x00befd48 | `CONDITIONAL_JUMP`
<a id="insn-00befd98"></a> `00befd98` | `11 02 40 79` | ldrh w17,[x16] | `FALL_THROUGH`
<a id="insn-00befd9c"></a> `00befd9c` | `e4 03 05 aa` | mov x4,x5 | `FALL_THROUGH`
<a id="insn-00befda0"></a> `00befda0` | `ff a1 31 6b` | cmp w15,w17, SXTH  | `FALL_THROUGH`
<a id="insn-00befda4"></a> `00befda4` | `4d fe ff 54` | b.le 0x00befd6c | `CONDITIONAL_JUMP`
<a id="insn-00befda8"></a> `00befda8` | `cb ff ff 17` | b 0x00befcd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00befdac"></a> `00befdac` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00befdb0"></a> `00befdb0` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befdb4"></a> `00befdb4` | `0a 01 00 54` | b.ge 0x00befdd4 | `CONDITIONAL_JUMP`
<a id="insn-00befdb8"></a> `00befdb8` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00befdbc"></a> `00befdbc` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00befdc0"></a> `00befdc0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00befdc4"></a> `00befdc4` | `2a 01 00 79` | strh w10,[x9] | `FALL_THROUGH`
<a id="insn-00befdc8"></a> `00befdc8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befdcc"></a> `00befdcc` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00befdd0"></a> `00befdd0` | `4d ff ff 54` | b.le 0x00befdb8 | `CONDITIONAL_JUMP`
<a id="insn-00befdd4"></a> `00befdd4` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00befdd8"></a> `00befdd8` | `0a 00 40 79` | ldrh w10,[x0] | `FALL_THROUGH`
<a id="insn-00befddc"></a> `00befddc` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00befde0"></a> `00befde0` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00befde4"></a> `00befde4` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00befde8"></a> `00befde8` | `0b 00 00 14` | b 0x00befe14 | `UNCONDITIONAL_JUMP`
<a id="insn-00befdec"></a> `00befdec` | `2d 4e c0 78` | ldrsh w13,[x17, #0x4]! | `FALL_THROUGH`
<a id="insn-00befdf0"></a> `00befdf0` | `2f e2 df 78` | ldursh w15,[x17, #-0x2] | `FALL_THROUGH`
<a id="insn-00befdf4"></a> `00befdf4` | `ff 01 0d 6b` | cmp w15,w13 | `FALL_THROUGH`
<a id="insn-00befdf8"></a> `00befdf8` | `ef c1 8d 1a` | csel w15,w15,w13,gt | `FALL_THROUGH`
<a id="insn-00befdfc"></a> `00befdfc` | `29 b2 89 9a` | csel x9,x17,x9,lt | `FALL_THROUGH`
<a id="insn-00befe00"></a> `00befe00` | `0d b2 8e 9a` | csel x13,x16,x14,lt | `FALL_THROUGH`
<a id="insn-00befe04"></a> `00befe04` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00befe08"></a> `00befe08` | `8f 01 00 79` | strh w15,[x12] | `FALL_THROUGH`
<a id="insn-00befe0c"></a> `00befe0c` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00befe10"></a> `00befe10` | `8c 01 00 54` | b.gt 0x00befe40 | `CONDITIONAL_JUMP`
<a id="insn-00befe14"></a> `00befe14` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00befe18"></a> `00befe18` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00befe1c"></a> `00befe1c` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00befe20"></a> `00befe20` | `30 09 00 91` | add x16,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00befe24"></a> `00befe24` | `91 01 09 8b` | add x17,x12,x9 | `FALL_THROUGH`
<a id="insn-00befe28"></a> `00befe28` | `1f 02 08 eb` | cmp x16,x8 | `FALL_THROUGH`
<a id="insn-00befe2c"></a> `00befe2c` | `29 0a 00 91` | add x9,x17,#0x2 | `FALL_THROUGH`
<a id="insn-00befe30"></a> `00befe30` | `eb fd ff 54` | b.lt 0x00befdec | `CONDITIONAL_JUMP`
<a id="insn-00befe34"></a> `00befe34` | `2f 01 40 79` | ldrh w15,[x9] | `FALL_THROUGH`
<a id="insn-00befe38"></a> `00befe38` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00befe3c"></a> `00befe3c` | `f2 ff ff 17` | b 0x00befe04 | `UNCONDITIONAL_JUMP`
<a id="insn-00befe40"></a> `00befe40` | `21 08 00 d1` | sub x1,x1,#0x2 | `FALL_THROUGH`
<a id="insn-00befe44"></a> `00befe44` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00befe48"></a> `00befe48` | `e0 fb ff 54` | b.eq 0x00befdc4 | `CONDITIONAL_JUMP`
<a id="insn-00befe4c"></a> `00befe4c` | `2b 01 00 cb` | sub x11,x9,x0 | `FALL_THROUGH`
<a id="insn-00befe50"></a> `00befe50` | `2c 00 40 79` | ldrh w12,[x1] | `FALL_THROUGH`
<a id="insn-00befe54"></a> `00befe54` | `6b 09 00 91` | add x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00befe58"></a> `00befe58` | `6b fd 41 93` | asr x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00befe5c"></a> `00befe5c` | `2c 01 00 79` | strh w12,[x9] | `FALL_THROUGH`
<a id="insn-00befe60"></a> `00befe60` | `2a 00 00 79` | strh w10,[x1] | `FALL_THROUGH`
<a id="insn-00befe64"></a> `00befe64` | `6b 09 00 f1` | subs x11,x11,#0x2 | `FALL_THROUGH`
<a id="insn-00befe68"></a> `00befe68` | `0b fb ff 54` | b.lt 0x00befdc8 | `CONDITIONAL_JUMP`
<a id="insn-00befe6c"></a> `00befe6c` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00befe70"></a> `00befe70` | `2b 01 c0 79` | ldrsh w11,[x9] | `FALL_THROUGH`
<a id="insn-00befe74"></a> `00befe74` | `0c 04 0a 8b` | add x12,x0,x10, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befe78"></a> `00befe78` | `8d 01 c0 79` | ldrsh w13,[x12] | `FALL_THROUGH`
<a id="insn-00befe7c"></a> `00befe7c` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00befe80"></a> `00befe80` | `4a fa ff 54` | b.ge 0x00befdc8 | `CONDITIONAL_JUMP`
<a id="insn-00befe84"></a> `00befe84` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00befe88"></a> `00befe88` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00befe8c"></a> `00befe8c` | `cd 01 00 79` | strh w13,[x14] | `FALL_THROUGH`
<a id="insn-00befe90"></a> `00befe90` | `ea 00 00 b4` | cbz x10,0x00befeac | `CONDITIONAL_JUMP`
<a id="insn-00befe94"></a> `00befe94` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befe98"></a> `00befe98` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00befe9c"></a> `00befe9c` | `0c 04 0a 8b` | add x12,x0,x10, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00befea0"></a> `00befea0` | `8d 01 c0 79` | ldrsh w13,[x12] | `FALL_THROUGH`
<a id="insn-00befea4"></a> `00befea4` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00befea8"></a> `00befea8` | `eb fe ff 54` | b.lt 0x00befe84 | `CONDITIONAL_JUMP`
<a id="insn-00befeac"></a> `00befeac` | `2b 01 00 79` | strh w11,[x9] | `FALL_THROUGH`
<a id="insn-00befeb0"></a> `00befeb0` | `c6 ff ff 17` | b 0x00befdc8 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00befbb8`](#insn-00befbb8) 範囲 `[['00befbb8', '00befbc3']]`
  - `CONDITIONAL_JUMP` [`00befbc0`](#insn-00befbc0) → [`00befdbc`](#insn-00befdbc)
  - `FALL_THROUGH` [`00befbc0`](#insn-00befbc0) → [`00befbc4`](#insn-00befbc4)
- ブロック [`00befbc4`](#insn-00befbc4) 範囲 `[['00befbc4', '00befbd3']]`
  - `CONDITIONAL_JUMP` [`00befbd0`](#insn-00befbd0) → [`00befcb0`](#insn-00befcb0)
  - `FALL_THROUGH` [`00befbd0`](#insn-00befbd0) → [`00befbd4`](#insn-00befbd4)
- ブロック [`00befbd4`](#insn-00befbd4) 範囲 `[['00befbd4', '00befbdf']]`
  - `UNCONDITIONAL_JUMP` [`00befbdc`](#insn-00befbdc) → [`00befbf0`](#insn-00befbf0)
- ブロック [`00befbe0`](#insn-00befbe0) 範囲 `[['00befbe0', '00befbe3']]`
  - `FALL_THROUGH` [`00befbe0`](#insn-00befbe0) → [`00befbe4`](#insn-00befbe4)
- ブロック [`00befbe4`](#insn-00befbe4) 範囲 `[['00befbe4', '00befbef']]`
  - `CONDITIONAL_JUMP` [`00befbec`](#insn-00befbec) → [`00befcb0`](#insn-00befcb0)
  - `FALL_THROUGH` [`00befbec`](#insn-00befbec) → [`00befbf0`](#insn-00befbf0)
- ブロック [`00befbf0`](#insn-00befbf0) 範囲 `[['00befbf0', '00befbf7']]`
  - `CONDITIONAL_JUMP` [`00befbf4`](#insn-00befbf4) → [`00befbe4`](#insn-00befbe4)
  - `FALL_THROUGH` [`00befbf4`](#insn-00befbf4) → [`00befbf8`](#insn-00befbf8)
- ブロック [`00befbf8`](#insn-00befbf8) 範囲 `[['00befbf8', '00befc13']]`
  - `CONDITIONAL_JUMP` [`00befc10`](#insn-00befc10) → [`00befc34`](#insn-00befc34)
  - `FALL_THROUGH` [`00befc10`](#insn-00befc10) → [`00befc14`](#insn-00befc14)
- ブロック [`00befc14`](#insn-00befc14) 範囲 `[['00befc14', '00befc33']]`
  - `UNCONDITIONAL_JUMP` [`00befc30`](#insn-00befc30) → [`00befc38`](#insn-00befc38)
- ブロック [`00befc34`](#insn-00befc34) 範囲 `[['00befc34', '00befc37']]`
  - `FALL_THROUGH` [`00befc34`](#insn-00befc34) → [`00befc38`](#insn-00befc38)
- ブロック [`00befc38`](#insn-00befc38) 範囲 `[['00befc38', '00befc47']]`
  - `CONDITIONAL_JUMP` [`00befc44`](#insn-00befc44) → [`00befc70`](#insn-00befc70)
  - `FALL_THROUGH` [`00befc44`](#insn-00befc44) → [`00befc48`](#insn-00befc48)
- ブロック [`00befc48`](#insn-00befc48) 範囲 `[['00befc48', '00befc4b']]`
  - `UNCONDITIONAL_JUMP` [`00befc48`](#insn-00befc48) → [`00befbe4`](#insn-00befbe4)
- ブロック [`00befc4c`](#insn-00befc4c) 範囲 `[['00befc4c', '00befc6f']]`
  - `CONDITIONAL_JUMP` [`00befc6c`](#insn-00befc6c) → [`00befbe0`](#insn-00befbe0)
  - `FALL_THROUGH` [`00befc6c`](#insn-00befc6c) → [`00befc70`](#insn-00befc70)
- ブロック [`00befc70`](#insn-00befc70) 範囲 `[['00befc70', '00befc7f']]`
  - `CONDITIONAL_JUMP` [`00befc7c`](#insn-00befc7c) → [`00befbe0`](#insn-00befbe0)
  - `FALL_THROUGH` [`00befc7c`](#insn-00befc7c) → [`00befc80`](#insn-00befc80)
- ブロック [`00befc80`](#insn-00befc80) 範囲 `[['00befc80', '00befc9b']]`
  - `CONDITIONAL_JUMP` [`00befc98`](#insn-00befc98) → [`00befc4c`](#insn-00befc4c)
  - `FALL_THROUGH` [`00befc98`](#insn-00befc98) → [`00befc9c`](#insn-00befc9c)
- ブロック [`00befc9c`](#insn-00befc9c) 範囲 `[['00befc9c', '00befcab']]`
  - `CONDITIONAL_JUMP` [`00befca8`](#insn-00befca8) → [`00befc70`](#insn-00befc70)
  - `FALL_THROUGH` [`00befca8`](#insn-00befca8) → [`00befcac`](#insn-00befcac)
- ブロック [`00befcac`](#insn-00befcac) 範囲 `[['00befcac', '00befcaf']]`
  - `UNCONDITIONAL_JUMP` [`00befcac`](#insn-00befcac) → [`00befbe0`](#insn-00befbe0)
- ブロック [`00befcb0`](#insn-00befcb0) 範囲 `[['00befcb0', '00befcbb']]`
  - `CONDITIONAL_JUMP` [`00befcb8`](#insn-00befcb8) → [`00befdb0`](#insn-00befdb0)
  - `FALL_THROUGH` [`00befcb8`](#insn-00befcb8) → [`00befcbc`](#insn-00befcbc)
- ブロック [`00befcbc`](#insn-00befcbc) 範囲 `[['00befcbc', '00befcd3']]`
  - `UNCONDITIONAL_JUMP` [`00befcd0`](#insn-00befcd0) → [`00befce4`](#insn-00befce4)
- ブロック [`00befcd4`](#insn-00befcd4) 範囲 `[['00befcd4', '00befcd7']]`
  - `FALL_THROUGH` [`00befcd4`](#insn-00befcd4) → [`00befcd8`](#insn-00befcd8)
- ブロック [`00befcd8`](#insn-00befcd8) 範囲 `[['00befcd8', '00befce3']]`
  - `CONDITIONAL_JUMP` [`00befce0`](#insn-00befce0) → [`00befdac`](#insn-00befdac)
  - `FALL_THROUGH` [`00befce0`](#insn-00befce0) → [`00befce4`](#insn-00befce4)
- ブロック [`00befce4`](#insn-00befce4) 範囲 `[['00befce4', '00befcf3']]`
  - `CONDITIONAL_JUMP` [`00befcf0`](#insn-00befcf0) → [`00befcd8`](#insn-00befcd8)
  - `FALL_THROUGH` [`00befcf0`](#insn-00befcf0) → [`00befcf4`](#insn-00befcf4)
- ブロック [`00befcf4`](#insn-00befcf4) 範囲 `[['00befcf4', '00befd03']]`
  - `CONDITIONAL_JUMP` [`00befd00`](#insn-00befd00) → [`00befcd8`](#insn-00befcd8)
  - `FALL_THROUGH` [`00befd00`](#insn-00befd00) → [`00befd04`](#insn-00befd04)
- ブロック [`00befd04`](#insn-00befd04) 範囲 `[['00befd04', '00befd0f']]`
  - `CONDITIONAL_JUMP` [`00befd0c`](#insn-00befd0c) → [`00befd24`](#insn-00befd24)
  - `FALL_THROUGH` [`00befd0c`](#insn-00befd0c) → [`00befd10`](#insn-00befd10)
- ブロック [`00befd10`](#insn-00befd10) 範囲 `[['00befd10', '00befd1f']]`
  - `CONDITIONAL_JUMP` [`00befd1c`](#insn-00befd1c) → [`00befcd8`](#insn-00befcd8)
  - `FALL_THROUGH` [`00befd1c`](#insn-00befd1c) → [`00befd20`](#insn-00befd20)
- ブロック [`00befd20`](#insn-00befd20) 範囲 `[['00befd20', '00befd23']]`
  - `UNCONDITIONAL_JUMP` [`00befd20`](#insn-00befd20) → [`00befd40`](#insn-00befd40)
- ブロック [`00befd24`](#insn-00befd24) 範囲 `[['00befd24', '00befd3f']]`
  - `CONDITIONAL_JUMP` [`00befd3c`](#insn-00befd3c) → [`00befcd8`](#insn-00befcd8)
  - `FALL_THROUGH` [`00befd3c`](#insn-00befd3c) → [`00befd40`](#insn-00befd40)
- ブロック [`00befd40`](#insn-00befd40) 範囲 `[['00befd40', '00befd47']]`
  - `UNCONDITIONAL_JUMP` [`00befd44`](#insn-00befd44) → [`00befd6c`](#insn-00befd6c)
- ブロック [`00befd48`](#insn-00befd48) 範囲 `[['00befd48', '00befd6b']]`
  - `CONDITIONAL_JUMP` [`00befd68`](#insn-00befd68) → [`00befcd4`](#insn-00befcd4)
  - `FALL_THROUGH` [`00befd68`](#insn-00befd68) → [`00befd6c`](#insn-00befd6c)
- ブロック [`00befd6c`](#insn-00befd6c) 範囲 `[['00befd6c', '00befd7b']]`
  - `CONDITIONAL_JUMP` [`00befd78`](#insn-00befd78) → [`00befcd4`](#insn-00befcd4)
  - `FALL_THROUGH` [`00befd78`](#insn-00befd78) → [`00befd7c`](#insn-00befd7c)
- ブロック [`00befd7c`](#insn-00befd7c) 範囲 `[['00befd7c', '00befd97']]`
  - `CONDITIONAL_JUMP` [`00befd94`](#insn-00befd94) → [`00befd48`](#insn-00befd48)
  - `FALL_THROUGH` [`00befd94`](#insn-00befd94) → [`00befd98`](#insn-00befd98)
- ブロック [`00befd98`](#insn-00befd98) 範囲 `[['00befd98', '00befda7']]`
  - `CONDITIONAL_JUMP` [`00befda4`](#insn-00befda4) → [`00befd6c`](#insn-00befd6c)
  - `FALL_THROUGH` [`00befda4`](#insn-00befda4) → [`00befda8`](#insn-00befda8)
- ブロック [`00befda8`](#insn-00befda8) 範囲 `[['00befda8', '00befdab']]`
  - `UNCONDITIONAL_JUMP` [`00befda8`](#insn-00befda8) → [`00befcd4`](#insn-00befcd4)
- ブロック [`00befdac`](#insn-00befdac) 範囲 `[['00befdac', '00befdaf']]`
  - `FALL_THROUGH` [`00befdac`](#insn-00befdac) → [`00befdb0`](#insn-00befdb0)
- ブロック [`00befdb0`](#insn-00befdb0) 範囲 `[['00befdb0', '00befdb7']]`
  - `CONDITIONAL_JUMP` [`00befdb4`](#insn-00befdb4) → [`00befdd4`](#insn-00befdd4)
  - `FALL_THROUGH` [`00befdb4`](#insn-00befdb4) → [`00befdb8`](#insn-00befdb8)
- ブロック [`00befdb8`](#insn-00befdb8) 範囲 `[['00befdb8', '00befdbb']]`
  - `FALL_THROUGH` [`00befdb8`](#insn-00befdb8) → [`00befdbc`](#insn-00befdbc)
- ブロック [`00befdbc`](#insn-00befdbc) 範囲 `[['00befdbc', '00befdc3']]`
- ブロック [`00befdc4`](#insn-00befdc4) 範囲 `[['00befdc4', '00befdc7']]`
  - `FALL_THROUGH` [`00befdc4`](#insn-00befdc4) → [`00befdc8`](#insn-00befdc8)
- ブロック [`00befdc8`](#insn-00befdc8) 範囲 `[['00befdc8', '00befdd3']]`
  - `CONDITIONAL_JUMP` [`00befdd0`](#insn-00befdd0) → [`00befdb8`](#insn-00befdb8)
  - `FALL_THROUGH` [`00befdd0`](#insn-00befdd0) → [`00befdd4`](#insn-00befdd4)
- ブロック [`00befdd4`](#insn-00befdd4) 範囲 `[['00befdd4', '00befdeb']]`
  - `UNCONDITIONAL_JUMP` [`00befde8`](#insn-00befde8) → [`00befe14`](#insn-00befe14)
- ブロック [`00befdec`](#insn-00befdec) 範囲 `[['00befdec', '00befe03']]`
  - `FALL_THROUGH` [`00befe00`](#insn-00befe00) → [`00befe04`](#insn-00befe04)
- ブロック [`00befe04`](#insn-00befe04) 範囲 `[['00befe04', '00befe13']]`
  - `CONDITIONAL_JUMP` [`00befe10`](#insn-00befe10) → [`00befe40`](#insn-00befe40)
  - `FALL_THROUGH` [`00befe10`](#insn-00befe10) → [`00befe14`](#insn-00befe14)
- ブロック [`00befe14`](#insn-00befe14) 範囲 `[['00befe14', '00befe33']]`
  - `CONDITIONAL_JUMP` [`00befe30`](#insn-00befe30) → [`00befdec`](#insn-00befdec)
  - `FALL_THROUGH` [`00befe30`](#insn-00befe30) → [`00befe34`](#insn-00befe34)
- ブロック [`00befe34`](#insn-00befe34) 範囲 `[['00befe34', '00befe3f']]`
  - `UNCONDITIONAL_JUMP` [`00befe3c`](#insn-00befe3c) → [`00befe04`](#insn-00befe04)
- ブロック [`00befe40`](#insn-00befe40) 範囲 `[['00befe40', '00befe4b']]`
  - `CONDITIONAL_JUMP` [`00befe48`](#insn-00befe48) → [`00befdc4`](#insn-00befdc4)
  - `FALL_THROUGH` [`00befe48`](#insn-00befe48) → [`00befe4c`](#insn-00befe4c)
- ブロック [`00befe4c`](#insn-00befe4c) 範囲 `[['00befe4c', '00befe6b']]`
  - `CONDITIONAL_JUMP` [`00befe68`](#insn-00befe68) → [`00befdc8`](#insn-00befdc8)
  - `FALL_THROUGH` [`00befe68`](#insn-00befe68) → [`00befe6c`](#insn-00befe6c)
- ブロック [`00befe6c`](#insn-00befe6c) 範囲 `[['00befe6c', '00befe83']]`
  - `CONDITIONAL_JUMP` [`00befe80`](#insn-00befe80) → [`00befdc8`](#insn-00befdc8)
  - `FALL_THROUGH` [`00befe80`](#insn-00befe80) → [`00befe84`](#insn-00befe84)
- ブロック [`00befe84`](#insn-00befe84) 範囲 `[['00befe84', '00befe93']]`
  - `CONDITIONAL_JUMP` [`00befe90`](#insn-00befe90) → [`00befeac`](#insn-00befeac)
  - `FALL_THROUGH` [`00befe90`](#insn-00befe90) → [`00befe94`](#insn-00befe94)
- ブロック [`00befe94`](#insn-00befe94) 範囲 `[['00befe94', '00befeab']]`
  - `CONDITIONAL_JUMP` [`00befea8`](#insn-00befea8) → [`00befe84`](#insn-00befe84)
  - `FALL_THROUGH` [`00befea8`](#insn-00befea8) → [`00befeac`](#insn-00befeac)
- ブロック [`00befeac`](#insn-00befeac) 範囲 `[['00befeac', '00befeb3']]`
  - `UNCONDITIONAL_JUMP` [`00befeb0`](#insn-00befeb0) → [`00befdc8`](#insn-00befdc8)

## 命令位置別の参照

- [`00befbc0`](#insn-00befbc0) → [`00befdbc`](#insn-00befdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befbd0`](#insn-00befbd0) → [`00befcb0`](#insn-00befcb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befbdc`](#insn-00befbdc) → [`00befbf0`](#insn-00befbf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befbec`](#insn-00befbec) → [`00befcb0`](#insn-00befcb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befbf4`](#insn-00befbf4) → [`00befbe4`](#insn-00befbe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc10`](#insn-00befc10) → [`00befc34`](#insn-00befc34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc30`](#insn-00befc30) → [`00befc38`](#insn-00befc38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc44`](#insn-00befc44) → [`00befc70`](#insn-00befc70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc48`](#insn-00befc48) → [`00befbe4`](#insn-00befbe4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc6c`](#insn-00befc6c) → [`00befbe0`](#insn-00befbe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc7c`](#insn-00befc7c) → [`00befbe0`](#insn-00befbe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befc98`](#insn-00befc98) → [`00befc4c`](#insn-00befc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befca8`](#insn-00befca8) → [`00befc70`](#insn-00befc70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befcac`](#insn-00befcac) → [`00befbe0`](#insn-00befbe0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befcb8`](#insn-00befcb8) → [`00befdb0`](#insn-00befdb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befcd0`](#insn-00befcd0) → [`00befce4`](#insn-00befce4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befce0`](#insn-00befce0) → [`00befdac`](#insn-00befdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befcf0`](#insn-00befcf0) → [`00befcd8`](#insn-00befcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd00`](#insn-00befd00) → [`00befcd8`](#insn-00befcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd0c`](#insn-00befd0c) → [`00befd24`](#insn-00befd24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd1c`](#insn-00befd1c) → [`00befcd8`](#insn-00befcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd20`](#insn-00befd20) → [`00befd40`](#insn-00befd40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd3c`](#insn-00befd3c) → [`00befcd8`](#insn-00befcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd44`](#insn-00befd44) → [`00befd6c`](#insn-00befd6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd68`](#insn-00befd68) → [`00befcd4`](#insn-00befcd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd78`](#insn-00befd78) → [`00befcd4`](#insn-00befcd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befd94`](#insn-00befd94) → [`00befd48`](#insn-00befd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befda4`](#insn-00befda4) → [`00befd6c`](#insn-00befd6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befda8`](#insn-00befda8) → [`00befcd4`](#insn-00befcd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befdb4`](#insn-00befdb4) → [`00befdd4`](#insn-00befdd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befdd0`](#insn-00befdd0) → [`00befdb8`](#insn-00befdb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befde8`](#insn-00befde8) → [`00befe14`](#insn-00befe14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe10`](#insn-00befe10) → [`00befe40`](#insn-00befe40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe30`](#insn-00befe30) → [`00befdec`](#insn-00befdec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe3c`](#insn-00befe3c) → [`00befe04`](#insn-00befe04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe48`](#insn-00befe48) → [`00befdc4`](#insn-00befdc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe68`](#insn-00befe68) → [`00befdc8`](#insn-00befdc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe80`](#insn-00befe80) → [`00befdc8`](#insn-00befdc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befe90`](#insn-00befe90) → [`00befeac`](#insn-00befeac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befea8`](#insn-00befea8) → [`00befe84`](#insn-00befe84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00befeb0`](#insn-00befeb0) → [`00befdc8`](#insn-00befdc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00befbc0`](#insn-00befbc0)

~~~json
{
  "source": "00befbc0",
  "target": "00befdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befbd0`](#insn-00befbd0)

~~~json
{
  "source": "00befbd0",
  "target": "00befcb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befbdc`](#insn-00befbdc)

~~~json
{
  "source": "00befbdc",
  "target": "00befbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befbec`](#insn-00befbec)

~~~json
{
  "source": "00befbec",
  "target": "00befcb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befbf4`](#insn-00befbf4)

~~~json
{
  "source": "00befbf4",
  "target": "00befbe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc10`](#insn-00befc10)

~~~json
{
  "source": "00befc10",
  "target": "00befc34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc30`](#insn-00befc30)

~~~json
{
  "source": "00befc30",
  "target": "00befc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc44`](#insn-00befc44)

~~~json
{
  "source": "00befc44",
  "target": "00befc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc48`](#insn-00befc48)

~~~json
{
  "source": "00befc48",
  "target": "00befbe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc6c`](#insn-00befc6c)

~~~json
{
  "source": "00befc6c",
  "target": "00befbe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc7c`](#insn-00befc7c)

~~~json
{
  "source": "00befc7c",
  "target": "00befbe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befc98`](#insn-00befc98)

~~~json
{
  "source": "00befc98",
  "target": "00befc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befca8`](#insn-00befca8)

~~~json
{
  "source": "00befca8",
  "target": "00befc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befcac`](#insn-00befcac)

~~~json
{
  "source": "00befcac",
  "target": "00befbe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befcb8`](#insn-00befcb8)

~~~json
{
  "source": "00befcb8",
  "target": "00befdb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befcd0`](#insn-00befcd0)

~~~json
{
  "source": "00befcd0",
  "target": "00befce4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befce0`](#insn-00befce0)

~~~json
{
  "source": "00befce0",
  "target": "00befdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befcf0`](#insn-00befcf0)

~~~json
{
  "source": "00befcf0",
  "target": "00befcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd00`](#insn-00befd00)

~~~json
{
  "source": "00befd00",
  "target": "00befcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd0c`](#insn-00befd0c)

~~~json
{
  "source": "00befd0c",
  "target": "00befd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd1c`](#insn-00befd1c)

~~~json
{
  "source": "00befd1c",
  "target": "00befcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd20`](#insn-00befd20)

~~~json
{
  "source": "00befd20",
  "target": "00befd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd3c`](#insn-00befd3c)

~~~json
{
  "source": "00befd3c",
  "target": "00befcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd44`](#insn-00befd44)

~~~json
{
  "source": "00befd44",
  "target": "00befd6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd68`](#insn-00befd68)

~~~json
{
  "source": "00befd68",
  "target": "00befcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd78`](#insn-00befd78)

~~~json
{
  "source": "00befd78",
  "target": "00befcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befd94`](#insn-00befd94)

~~~json
{
  "source": "00befd94",
  "target": "00befd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befda4`](#insn-00befda4)

~~~json
{
  "source": "00befda4",
  "target": "00befd6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befda8`](#insn-00befda8)

~~~json
{
  "source": "00befda8",
  "target": "00befcd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befdb4`](#insn-00befdb4)

~~~json
{
  "source": "00befdb4",
  "target": "00befdd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befdd0`](#insn-00befdd0)

~~~json
{
  "source": "00befdd0",
  "target": "00befdb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befde8`](#insn-00befde8)

~~~json
{
  "source": "00befde8",
  "target": "00befe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe10`](#insn-00befe10)

~~~json
{
  "source": "00befe10",
  "target": "00befe40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe30`](#insn-00befe30)

~~~json
{
  "source": "00befe30",
  "target": "00befdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe3c`](#insn-00befe3c)

~~~json
{
  "source": "00befe3c",
  "target": "00befe04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe48`](#insn-00befe48)

~~~json
{
  "source": "00befe48",
  "target": "00befdc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe68`](#insn-00befe68)

~~~json
{
  "source": "00befe68",
  "target": "00befdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe80`](#insn-00befe80)

~~~json
{
  "source": "00befe80",
  "target": "00befdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befe90`](#insn-00befe90)

~~~json
{
  "source": "00befe90",
  "target": "00befeac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befea8`](#insn-00befea8)

~~~json
{
  "source": "00befea8",
  "target": "00befe84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00befeb0`](#insn-00befeb0)

~~~json
{
  "source": "00befeb0",
  "target": "00befdc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

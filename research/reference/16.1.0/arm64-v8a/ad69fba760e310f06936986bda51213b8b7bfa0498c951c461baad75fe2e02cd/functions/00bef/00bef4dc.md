# 00bef4dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0007.md#review-64d0fb3140d9f5841c0dfb342a5dfa91)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bef4dc",
  "name": "FUN_00bef4dc",
  "size": 756,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f7108e5818bfcf2cb3202452ba6cc610a5336b1f56294c8c4870949d1904e68",
  "source_text_sha256": "9f7108e5818bfcf2cb3202452ba6cc610a5336b1f56294c8c4870949d1904e68",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bef4dc",
        "00bef7cf"
      ]
    ],
    "bytes_sha256": "b58b91c64accff7e9f790c12f15bc61911d77f6f5989d479d31273e2a725b4a8",
    "instruction_count": 189,
    "instruction_bytes": 756,
    "body_bytes": 756,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be8438](../00be8/00be8438.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6469 bytes

~~~c

byte * FUN_00bef4dc(byte *param_1,byte *param_2,byte *param_3)

{
  byte *pbVar1;
  ulong uVar2;
  byte bVar3;
  bool bVar4;
  ulong uVar5;
  long lVar6;
  byte *pbVar7;
  ulong uVar8;
  byte *pbVar9;
  byte *pbVar10;
  ulong uVar11;
  byte bVar12;
  byte bVar13;
  byte bVar14;
  byte *pbVar15;
  byte *pbVar16;
  
  if (param_1 != param_2) {
    lVar6 = (long)param_2 - (long)param_1;
    if (1 < lVar6) {
      uVar8 = lVar6 - 2U >> 1;
      uVar5 = uVar8;
      do {
        if ((long)uVar5 <= (long)uVar8) {
          uVar2 = uVar5 << 1 | 1;
          uVar11 = uVar5 * 2 + 2;
          pbVar10 = param_1 + uVar2;
          if ((long)uVar11 < lVar6) {
            bVar13 = *pbVar10;
            bVar12 = pbVar10[1];
            bVar14 = bVar13;
            if (bVar13 <= bVar12) {
              bVar14 = bVar12;
            }
            pbVar9 = pbVar10 + 1;
            if (bVar12 <= bVar13) {
              pbVar9 = pbVar10;
              uVar11 = uVar2;
            }
          }
          else {
            bVar14 = *pbVar10;
            pbVar9 = pbVar10;
            uVar11 = uVar2;
          }
          bVar12 = param_1[uVar5];
          pbVar10 = param_1 + uVar5;
          if (bVar12 <= bVar14) {
            do {
              while( true ) {
                    /* try { // try from 00bef590 to 00cef597 has its CatchHandler @ 00bef598 */
                pbVar7 = pbVar9;
                *pbVar10 = bVar14;
                    /* catch() { ... } // from try @ 00bef590 with catch @ 00bef598
                       try { // try from 00bef598 to 00cef5cf has its CatchHandler @ 00bef42c */
                if ((long)uVar8 < (long)uVar11) goto LAB_00bef500;
                uVar2 = uVar11 << 1 | 1;
                uVar11 = uVar11 * 2 + 2;
                pbVar16 = param_1 + uVar2;
                pbVar10 = pbVar7;
                if ((long)uVar11 < lVar6) break;
                bVar14 = *pbVar16;
                pbVar9 = pbVar16;
                uVar11 = uVar2;
                if (bVar14 < bVar12) goto LAB_00bef500;
              }
              bVar3 = *pbVar16;
              bVar13 = pbVar16[1];
              bVar14 = bVar3;
              if (bVar3 <= bVar13) {
                bVar14 = bVar13;
              }
              pbVar9 = pbVar16 + 1;
              if (bVar13 <= bVar3) {
                uVar11 = uVar2;
                pbVar9 = pbVar16;
              }
            } while (bVar12 <= bVar14);
LAB_00bef500:
            *pbVar7 = bVar12;
          }
        }
        bVar4 = 0 < (long)uVar5;
        uVar5 = uVar5 - 1;
      } while (bVar4);
    }
    pbVar10 = param_2;
    if (param_2 != param_3) {
      pbVar9 = param_1 + 1;
      pbVar7 = param_2;
      do {
        bVar14 = *pbVar7;
        if (bVar14 < *param_1) {
          *pbVar7 = *param_1;
          *param_1 = bVar14;
          if (1 < lVar6) {
            bVar12 = *pbVar9;
            if (lVar6 == 2) {
              uVar5 = 1;
              pbVar10 = pbVar9;
            }
            else {
              bVar13 = param_1[2];
              bVar4 = bVar13 <= bVar12;
              if (bVar12 <= bVar13) {
                bVar12 = bVar13;
              }
              pbVar10 = param_1 + 2;
              if (bVar4) {
                pbVar10 = pbVar9;
              }
              uVar5 = 1;
              if (!bVar4) {
                uVar5 = 2;
              }
            }
            pbVar16 = param_1;
            if (bVar14 <= bVar12) {
              do {
                while( true ) {
                  pbVar15 = pbVar10;
                  *pbVar16 = bVar12;
                  if ((long)(lVar6 - 2U >> 1) < (long)uVar5) goto LAB_00bef5f4;
                  uVar8 = uVar5 << 1 | 1;
                  uVar5 = uVar5 * 2 + 2;
                  pbVar1 = param_1 + uVar8;
                  pbVar16 = pbVar15;
                  if ((long)uVar5 < lVar6) break;
                  bVar12 = *pbVar1;
                  uVar5 = uVar8;
                  pbVar10 = pbVar1;
                  if (bVar12 < bVar14) goto LAB_00bef5f4;
                }
                bVar3 = *pbVar1;
                bVar13 = pbVar1[1];
                bVar12 = bVar3;
                if (bVar3 <= bVar13) {
                  bVar12 = bVar13;
                }
                pbVar10 = pbVar1 + 1;
                if (bVar13 <= bVar3) {
                  uVar5 = uVar8;
                  pbVar10 = pbVar1;
                }
              } while (bVar14 <= bVar12);
LAB_00bef5f4:
              *pbVar15 = bVar14;
            }
          }
        }
        pbVar7 = pbVar7 + 1;
        pbVar10 = param_3;
      } while (pbVar7 != param_3);
    }
    param_3 = pbVar10;
    if (1 < lVar6) {
      do {
        bVar14 = *param_1;
        uVar5 = 0;
        pbVar10 = param_1;
        do {
          uVar11 = uVar5 << 1 | 1;
          uVar8 = uVar5 * 2 + 2;
          pbVar9 = pbVar10 + uVar5 + 1;
          if ((long)uVar8 < lVar6) {
            bVar12 = pbVar10[uVar5 + 2];
            bVar3 = pbVar10[uVar5 + 1];
            bVar13 = bVar3;
            if (bVar3 <= bVar12) {
              bVar13 = bVar12;
            }
            pbVar7 = pbVar10 + uVar5 + 2;
            uVar5 = uVar8;
            if (bVar12 <= bVar3) {
              pbVar7 = pbVar9;
              uVar5 = uVar11;
            }
          }
          else {
            bVar13 = *pbVar9;
            pbVar7 = pbVar9;
            uVar5 = uVar11;
          }
          *pbVar10 = bVar13;
          pbVar10 = pbVar7;
        } while ((long)uVar5 <= (long)(lVar6 - 2U >> 1));
        param_2 = param_2 + -1;
        if (pbVar7 == param_2) {
          *pbVar7 = bVar14;
        }
        else {
          *pbVar7 = *param_2;
          *param_2 = bVar14;
          if (1 < (long)(pbVar7 + (1 - (long)param_1))) {
            uVar5 = (ulong)(pbVar7 + (-1 - (long)param_1)) >> 1;
            bVar14 = *pbVar7;
            bVar12 = param_1[uVar5];
            pbVar10 = param_1 + uVar5;
            if (bVar12 < bVar14) {
              do {
                pbVar9 = pbVar10;
                *pbVar7 = bVar12;
                if (uVar5 == 0) break;
                uVar5 = uVar5 - 1 >> 1;
                bVar12 = param_1[uVar5];
                pbVar7 = pbVar9;
                pbVar10 = param_1 + uVar5;
              } while (bVar12 < bVar14);
              *pbVar9 = bVar14;
            }
          }
        }
        bVar4 = 2 < lVar6;
        lVar6 = lVar6 + -1;
      } while (bVar4);
    }
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bef4dc"></a> `00bef4dc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bef4e0"></a> `00bef4e0` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bef4e4"></a> `00bef4e4` | `c0 0f 00 54` | b.eq 0x00bef6dc | `CONDITIONAL_JUMP`
<a id="insn-00bef4e8"></a> `00bef4e8` | `28 00 00 cb` | sub x8,x1,x0 | `FALL_THROUGH`
<a id="insn-00bef4ec"></a> `00bef4ec` | `09 09 00 f1` | subs x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef4f0"></a> `00bef4f0` | `0b 07 00 54` | b.lt 0x00bef5d0 | `CONDITIONAL_JUMP`
<a id="insn-00bef4f4"></a> `00bef4f4` | `2a fd 41 d3` | lsr x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bef4f8"></a> `00bef4f8` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-00bef4fc"></a> `00bef4fc` | `05 00 00 14` | b 0x00bef510 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef500"></a> `00bef500` | `ee 01 00 39` | strb w14,[x15] | `FALL_THROUGH`
<a id="insn-00bef504"></a> `00bef504` | `7f 01 00 f1` | cmp x11,#0x0 | `FALL_THROUGH`
<a id="insn-00bef508"></a> `00bef508` | `6b 05 00 d1` | sub x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bef50c"></a> `00bef50c` | `2d 06 00 54` | b.le 0x00bef5d0 | `CONDITIONAL_JUMP`
<a id="insn-00bef510"></a> `00bef510` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bef514"></a> `00bef514` | `8b ff ff 54` | b.lt 0x00bef504 | `CONDITIONAL_JUMP`
<a id="insn-00bef518"></a> `00bef518` | `6c f9 7f d3` | lsl x12,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bef51c"></a> `00bef51c` | `2d 00 80 52` | mov w13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef520"></a> `00bef520` | `6d f9 7f b3` | bfm x13,x11,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bef524"></a> `00bef524` | `8e 09 00 91` | add x14,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bef528"></a> `00bef528` | `df 01 08 eb` | cmp x14,x8 | `FALL_THROUGH`
<a id="insn-00bef52c"></a> `00bef52c` | `0c 00 0d 8b` | add x12,x0,x13 | `FALL_THROUGH`
<a id="insn-00bef530"></a> `00bef530` | `2a 01 00 54` | b.ge 0x00bef554 | `CONDITIONAL_JUMP`
<a id="insn-00bef534"></a> `00bef534` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bef538"></a> `00bef538` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bef53c"></a> `00bef53c` | `f1 1d 40 38` | ldrb w17,[x15, #0x1]! | `FALL_THROUGH`
<a id="insn-00bef540"></a> `00bef540` | `1f 02 11 6b` | cmp w16,w17 | `FALL_THROUGH`
<a id="insn-00bef544"></a> `00bef544` | `10 82 91 1a` | csel w16,w16,w17,hi | `FALL_THROUGH`
<a id="insn-00bef548"></a> `00bef548` | `ec 31 8c 9a` | csel x12,x15,x12,cc | `FALL_THROUGH`
<a id="insn-00bef54c"></a> `00bef54c` | `cd 31 8d 9a` | csel x13,x14,x13,cc | `FALL_THROUGH`
<a id="insn-00bef550"></a> `00bef550` | `02 00 00 14` | b 0x00bef558 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef554"></a> `00bef554` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bef558"></a> `00bef558` | `0f 00 0b 8b` | add x15,x0,x11 | `FALL_THROUGH`
<a id="insn-00bef55c"></a> `00bef55c` | `ee 01 40 39` | ldrb w14,[x15] | `FALL_THROUGH`
<a id="insn-00bef560"></a> `00bef560` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bef564"></a> `00bef564` | `62 01 00 54` | b.cs 0x00bef590 | `CONDITIONAL_JUMP`
<a id="insn-00bef568"></a> `00bef568` | `e7 ff ff 17` | b 0x00bef504 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef56c"></a> `00bef56c` | `e3 03 0c aa` | mov x3,x12 | `FALL_THROUGH`
<a id="insn-00bef570"></a> `00bef570` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bef574"></a> `00bef574` | `64 1c 40 38` | ldrb w4,[x3, #0x1]! | `FALL_THROUGH`
<a id="insn-00bef578"></a> `00bef578` | `1f 02 04 6b` | cmp w16,w4 | `FALL_THROUGH`
<a id="insn-00bef57c"></a> `00bef57c` | `10 82 84 1a` | csel w16,w16,w4,hi | `FALL_THROUGH`
<a id="insn-00bef580"></a> `00bef580` | `6c 30 8c 9a` | csel x12,x3,x12,cc | `FALL_THROUGH`
<a id="insn-00bef584"></a> `00bef584` | `ad 31 91 9a` | csel x13,x13,x17,cc | `FALL_THROUGH`
<a id="insn-00bef588"></a> `00bef588` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bef58c"></a> `00bef58c` | `a3 fb ff 54` | b.cc 0x00bef500 | `CONDITIONAL_JUMP`
<a id="insn-00bef590"></a> `00bef590` | `5f 01 0d eb` | cmp x10,x13 | `FALL_THROUGH`
<a id="insn-00bef594"></a> `00bef594` | `f0 01 00 39` | strb w16,[x15] | `FALL_THROUGH`
<a id="insn-00bef598"></a> `00bef598` | `ef 03 0c aa` | mov x15,x12 | `FALL_THROUGH`
<a id="insn-00bef59c"></a> `00bef59c` | `2b fb ff 54` | b.lt 0x00bef500 | `CONDITIONAL_JUMP`
<a id="insn-00bef5a0"></a> `00bef5a0` | `ac f9 7f d3` | lsl x12,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5a4"></a> `00bef5a4` | `31 00 80 52` | mov w17,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5a8"></a> `00bef5a8` | `b1 f9 7f b3` | bfm x17,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bef5ac"></a> `00bef5ac` | `8d 09 00 91` | add x13,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bef5b0"></a> `00bef5b0` | `bf 01 08 eb` | cmp x13,x8 | `FALL_THROUGH`
<a id="insn-00bef5b4"></a> `00bef5b4` | `0c 00 11 8b` | add x12,x0,x17 | `FALL_THROUGH`
<a id="insn-00bef5b8"></a> `00bef5b8` | `ab fd ff 54` | b.lt 0x00bef56c | `CONDITIONAL_JUMP`
<a id="insn-00bef5bc"></a> `00bef5bc` | `90 01 40 39` | ldrb w16,[x12] | `FALL_THROUGH`
<a id="insn-00bef5c0"></a> `00bef5c0` | `ed 03 11 aa` | mov x13,x17 | `FALL_THROUGH`
<a id="insn-00bef5c4"></a> `00bef5c4` | `1f 02 0e 6b` | cmp w16,w14 | `FALL_THROUGH`
<a id="insn-00bef5c8"></a> `00bef5c8` | `42 fe ff 54` | b.cs 0x00bef590 | `CONDITIONAL_JUMP`
<a id="insn-00bef5cc"></a> `00bef5cc` | `cd ff ff 17` | b 0x00bef500 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef5d0"></a> `00bef5d0` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-00bef5d4"></a> `00bef5d4` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bef5d8"></a> `00bef5d8` | `c0 07 00 54` | b.eq 0x00bef6d0 | `CONDITIONAL_JUMP`
<a id="insn-00bef5dc"></a> `00bef5dc` | `29 fd 41 d3` | lsr x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5e0"></a> `00bef5e0` | `0a 04 00 91` | add x10,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5e4"></a> `00bef5e4` | `0b 08 00 91` | add x11,x0,#0x2 | `FALL_THROUGH`
<a id="insn-00bef5e8"></a> `00bef5e8` | `2c 00 80 52` | mov w12,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5ec"></a> `00bef5ec` | `ed 03 01 aa` | mov x13,x1 | `FALL_THROUGH`
<a id="insn-00bef5f0"></a> `00bef5f0` | `05 00 00 14` | b 0x00bef604 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef5f4"></a> `00bef5f4` | `2e 02 00 39` | strb w14,[x17] | `FALL_THROUGH`
<a id="insn-00bef5f8"></a> `00bef5f8` | `ad 05 00 91` | add x13,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef5fc"></a> `00bef5fc` | `bf 01 02 eb` | cmp x13,x2 | `FALL_THROUGH`
<a id="insn-00bef600"></a> `00bef600` | `60 06 00 54` | b.eq 0x00bef6cc | `CONDITIONAL_JUMP`
<a id="insn-00bef604"></a> `00bef604` | `ae 01 40 39` | ldrb w14,[x13] | `FALL_THROUGH`
<a id="insn-00bef608"></a> `00bef608` | `0f 00 40 39` | ldrb w15,[x0] | `FALL_THROUGH`
<a id="insn-00bef60c"></a> `00bef60c` | `df 01 0f 6b` | cmp w14,w15 | `FALL_THROUGH`
<a id="insn-00bef610"></a> `00bef610` | `42 ff ff 54` | b.cs 0x00bef5f8 | `CONDITIONAL_JUMP`
<a id="insn-00bef614"></a> `00bef614` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef618"></a> `00bef618` | `af 01 00 39` | strb w15,[x13] | `FALL_THROUGH`
<a id="insn-00bef61c"></a> `00bef61c` | `0e 00 00 39` | strb w14,[x0] | `FALL_THROUGH`
<a id="insn-00bef620"></a> `00bef620` | `cb fe ff 54` | b.lt 0x00bef5f8 | `CONDITIONAL_JUMP`
<a id="insn-00bef624"></a> `00bef624` | `4f 01 40 39` | ldrb w15,[x10] | `FALL_THROUGH`
<a id="insn-00bef628"></a> `00bef628` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef62c"></a> `00bef62c` | `c1 00 00 54` | b.ne 0x00bef644 | `CONDITIONAL_JUMP`
<a id="insn-00bef630"></a> `00bef630` | `f0 03 0a aa` | mov x16,x10 | `FALL_THROUGH`
<a id="insn-00bef634"></a> `00bef634` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bef638"></a> `00bef638` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bef63c"></a> `00bef63c` | `e3 fd ff 54` | b.cc 0x00bef5f8 | `CONDITIONAL_JUMP`
<a id="insn-00bef640"></a> `00bef640` | `08 00 00 14` | b 0x00bef660 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef644"></a> `00bef644` | `70 01 40 39` | ldrb w16,[x11] | `FALL_THROUGH`
<a id="insn-00bef648"></a> `00bef648` | `ff 01 10 6b` | cmp w15,w16 | `FALL_THROUGH`
<a id="insn-00bef64c"></a> `00bef64c` | `ef 81 90 1a` | csel w15,w15,w16,hi | `FALL_THROUGH`
<a id="insn-00bef650"></a> `00bef650` | `70 31 8a 9a` | csel x16,x11,x10,cc | `FALL_THROUGH`
<a id="insn-00bef654"></a> `00bef654` | `83 25 8c 9a` | cinc x3,x12,cc | `FALL_THROUGH`
<a id="insn-00bef658"></a> `00bef658` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bef65c"></a> `00bef65c` | `e3 fc ff 54` | b.cc 0x00bef5f8 | `CONDITIONAL_JUMP`
<a id="insn-00bef660"></a> `00bef660` | `f1 03 00 aa` | mov x17,x0 | `FALL_THROUGH`
<a id="insn-00bef664"></a> `00bef664` | `0a 00 00 14` | b 0x00bef68c | `UNCONDITIONAL_JUMP`
<a id="insn-00bef668"></a> `00bef668` | `e5 03 10 aa` | mov x5,x16 | `FALL_THROUGH`
<a id="insn-00bef66c"></a> `00bef66c` | `0f 02 40 39` | ldrb w15,[x16] | `FALL_THROUGH`
<a id="insn-00bef670"></a> `00bef670` | `a6 1c 40 38` | ldrb w6,[x5, #0x1]! | `FALL_THROUGH`
<a id="insn-00bef674"></a> `00bef674` | `ff 01 06 6b` | cmp w15,w6 | `FALL_THROUGH`
<a id="insn-00bef678"></a> `00bef678` | `ef 81 86 1a` | csel w15,w15,w6,hi | `FALL_THROUGH`
<a id="insn-00bef67c"></a> `00bef67c` | `b0 30 90 9a` | csel x16,x5,x16,cc | `FALL_THROUGH`
<a id="insn-00bef680"></a> `00bef680` | `63 30 84 9a` | csel x3,x3,x4,cc | `FALL_THROUGH`
<a id="insn-00bef684"></a> `00bef684` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bef688"></a> `00bef688` | `63 fb ff 54` | b.cc 0x00bef5f4 | `CONDITIONAL_JUMP`
<a id="insn-00bef68c"></a> `00bef68c` | `3f 01 03 eb` | cmp x9,x3 | `FALL_THROUGH`
<a id="insn-00bef690"></a> `00bef690` | `2f 02 00 39` | strb w15,[x17] | `FALL_THROUGH`
<a id="insn-00bef694"></a> `00bef694` | `f1 03 10 aa` | mov x17,x16 | `FALL_THROUGH`
<a id="insn-00bef698"></a> `00bef698` | `eb fa ff 54` | b.lt 0x00bef5f4 | `CONDITIONAL_JUMP`
<a id="insn-00bef69c"></a> `00bef69c` | `6f f8 7f d3` | lsl x15,x3,#0x1 | `FALL_THROUGH`
<a id="insn-00bef6a0"></a> `00bef6a0` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00bef6a4"></a> `00bef6a4` | `64 f8 7f b3` | bfm x4,x3,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bef6a8"></a> `00bef6a8` | `e3 09 00 91` | add x3,x15,#0x2 | `FALL_THROUGH`
<a id="insn-00bef6ac"></a> `00bef6ac` | `7f 00 08 eb` | cmp x3,x8 | `FALL_THROUGH`
<a id="insn-00bef6b0"></a> `00bef6b0` | `10 00 04 8b` | add x16,x0,x4 | `FALL_THROUGH`
<a id="insn-00bef6b4"></a> `00bef6b4` | `ab fd ff 54` | b.lt 0x00bef668 | `CONDITIONAL_JUMP`
<a id="insn-00bef6b8"></a> `00bef6b8` | `0f 02 40 39` | ldrb w15,[x16] | `FALL_THROUGH`
<a id="insn-00bef6bc"></a> `00bef6bc` | `e3 03 04 aa` | mov x3,x4 | `FALL_THROUGH`
<a id="insn-00bef6c0"></a> `00bef6c0` | `ff 01 0e 6b` | cmp w15,w14 | `FALL_THROUGH`
<a id="insn-00bef6c4"></a> `00bef6c4` | `42 fe ff 54` | b.cs 0x00bef68c | `CONDITIONAL_JUMP`
<a id="insn-00bef6c8"></a> `00bef6c8` | `cb ff ff 17` | b 0x00bef5f4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef6cc"></a> `00bef6cc` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bef6d0"></a> `00bef6d0` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef6d4"></a> `00bef6d4` | `0a 01 00 54` | b.ge 0x00bef6f4 | `CONDITIONAL_JUMP`
<a id="insn-00bef6d8"></a> `00bef6d8` | `e2 03 03 aa` | mov x2,x3 | `FALL_THROUGH`
<a id="insn-00bef6dc"></a> `00bef6dc` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00bef6e0"></a> `00bef6e0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bef6e4"></a> `00bef6e4` | `2a 01 00 39` | strb w10,[x9] | `FALL_THROUGH`
<a id="insn-00bef6e8"></a> `00bef6e8` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef6ec"></a> `00bef6ec` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bef6f0"></a> `00bef6f0` | `4d ff ff 54` | b.le 0x00bef6d8 | `CONDITIONAL_JUMP`
<a id="insn-00bef6f4"></a> `00bef6f4` | `09 09 00 d1` | sub x9,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bef6f8"></a> `00bef6f8` | `0a 00 40 39` | ldrb w10,[x0] | `FALL_THROUGH`
<a id="insn-00bef6fc"></a> `00bef6fc` | `ed 03 1f aa` | mov x13,xzr | `FALL_THROUGH`
<a id="insn-00bef700"></a> `00bef700` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bef704"></a> `00bef704` | `ec 03 00 aa` | mov x12,x0 | `FALL_THROUGH`
<a id="insn-00bef708"></a> `00bef708` | `0b 00 00 14` | b 0x00bef734 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef70c"></a> `00bef70c` | `2d 2e 40 38` | ldrb w13,[x17, #0x2]! | `FALL_THROUGH`
<a id="insn-00bef710"></a> `00bef710` | `2f f2 5f 38` | ldurb w15,[x17, #-0x1] | `FALL_THROUGH`
<a id="insn-00bef714"></a> `00bef714` | `ff 01 0d 6b` | cmp w15,w13 | `FALL_THROUGH`
<a id="insn-00bef718"></a> `00bef718` | `ef 81 8d 1a` | csel w15,w15,w13,hi | `FALL_THROUGH`
<a id="insn-00bef71c"></a> `00bef71c` | `29 32 89 9a` | csel x9,x17,x9,cc | `FALL_THROUGH`
<a id="insn-00bef720"></a> `00bef720` | `0d 32 8e 9a` | csel x13,x16,x14,cc | `FALL_THROUGH`
<a id="insn-00bef724"></a> `00bef724` | `bf 01 0b eb` | cmp x13,x11 | `FALL_THROUGH`
<a id="insn-00bef728"></a> `00bef728` | `8f 01 00 39` | strb w15,[x12] | `FALL_THROUGH`
<a id="insn-00bef72c"></a> `00bef72c` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-00bef730"></a> `00bef730` | `8c 01 00 54` | b.gt 0x00bef760 | `CONDITIONAL_JUMP`
<a id="insn-00bef734"></a> `00bef734` | `a9 f9 7f d3` | lsl x9,x13,#0x1 | `FALL_THROUGH`
<a id="insn-00bef738"></a> `00bef738` | `2e 00 80 52` | mov w14,#0x1 | `FALL_THROUGH`
<a id="insn-00bef73c"></a> `00bef73c` | `91 01 0d 8b` | add x17,x12,x13 | `FALL_THROUGH`
<a id="insn-00bef740"></a> `00bef740` | `ae f9 7f b3` | bfm x14,x13,#0x3f,#0x3e | `FALL_THROUGH`
<a id="insn-00bef744"></a> `00bef744` | `30 09 00 91` | add x16,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bef748"></a> `00bef748` | `29 06 00 91` | add x9,x17,#0x1 | `FALL_THROUGH`
<a id="insn-00bef74c"></a> `00bef74c` | `1f 02 08 eb` | cmp x16,x8 | `FALL_THROUGH`
<a id="insn-00bef750"></a> `00bef750` | `eb fd ff 54` | b.lt 0x00bef70c | `CONDITIONAL_JUMP`
<a id="insn-00bef754"></a> `00bef754` | `2f 01 40 39` | ldrb w15,[x9] | `FALL_THROUGH`
<a id="insn-00bef758"></a> `00bef758` | `ed 03 0e aa` | mov x13,x14 | `FALL_THROUGH`
<a id="insn-00bef75c"></a> `00bef75c` | `f2 ff ff 17` | b 0x00bef724 | `UNCONDITIONAL_JUMP`
<a id="insn-00bef760"></a> `00bef760` | `21 04 00 d1` | sub x1,x1,#0x1 | `FALL_THROUGH`
<a id="insn-00bef764"></a> `00bef764` | `3f 01 01 eb` | cmp x9,x1 | `FALL_THROUGH`
<a id="insn-00bef768"></a> `00bef768` | `e0 fb ff 54` | b.eq 0x00bef6e4 | `CONDITIONAL_JUMP`
<a id="insn-00bef76c"></a> `00bef76c` | `2b 00 40 39` | ldrb w11,[x1] | `FALL_THROUGH`
<a id="insn-00bef770"></a> `00bef770` | `2c 01 00 cb` | sub x12,x9,x0 | `FALL_THROUGH`
<a id="insn-00bef774"></a> `00bef774` | `8c 05 00 91` | add x12,x12,#0x1 | `FALL_THROUGH`
<a id="insn-00bef778"></a> `00bef778` | `2b 01 00 39` | strb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bef77c"></a> `00bef77c` | `8b 09 00 f1` | subs x11,x12,#0x2 | `FALL_THROUGH`
<a id="insn-00bef780"></a> `00bef780` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00bef784"></a> `00bef784` | `2b fb ff 54` | b.lt 0x00bef6e8 | `CONDITIONAL_JUMP`
<a id="insn-00bef788"></a> `00bef788` | `6a fd 41 d3` | lsr x10,x11,#0x1 | `FALL_THROUGH`
<a id="insn-00bef78c"></a> `00bef78c` | `2b 01 40 39` | ldrb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bef790"></a> `00bef790` | `0c 00 0a 8b` | add x12,x0,x10 | `FALL_THROUGH`
<a id="insn-00bef794"></a> `00bef794` | `8d 01 40 39` | ldrb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bef798"></a> `00bef798` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00bef79c"></a> `00bef79c` | `62 fa ff 54` | b.cs 0x00bef6e8 | `CONDITIONAL_JUMP`
<a id="insn-00bef7a0"></a> `00bef7a0` | `ee 03 09 aa` | mov x14,x9 | `FALL_THROUGH`
<a id="insn-00bef7a4"></a> `00bef7a4` | `e9 03 0c aa` | mov x9,x12 | `FALL_THROUGH`
<a id="insn-00bef7a8"></a> `00bef7a8` | `cd 01 00 39` | strb w13,[x14] | `FALL_THROUGH`
<a id="insn-00bef7ac"></a> `00bef7ac` | `ea 00 00 b4` | cbz x10,0x00bef7c8 | `CONDITIONAL_JUMP`
<a id="insn-00bef7b0"></a> `00bef7b0` | `4a 05 00 d1` | sub x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bef7b4"></a> `00bef7b4` | `4a fd 41 d3` | lsr x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bef7b8"></a> `00bef7b8` | `0c 00 0a 8b` | add x12,x0,x10 | `FALL_THROUGH`
<a id="insn-00bef7bc"></a> `00bef7bc` | `8d 01 40 39` | ldrb w13,[x12] | `FALL_THROUGH`
<a id="insn-00bef7c0"></a> `00bef7c0` | `bf 01 0b 6b` | cmp w13,w11 | `FALL_THROUGH`
<a id="insn-00bef7c4"></a> `00bef7c4` | `e3 fe ff 54` | b.cc 0x00bef7a0 | `CONDITIONAL_JUMP`
<a id="insn-00bef7c8"></a> `00bef7c8` | `2b 01 00 39` | strb w11,[x9] | `FALL_THROUGH`
<a id="insn-00bef7cc"></a> `00bef7cc` | `c7 ff ff 17` | b 0x00bef6e8 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bef4dc`](#insn-00bef4dc) 範囲 `[['00bef4dc', '00bef4e7']]`
  - `CONDITIONAL_JUMP` [`00bef4e4`](#insn-00bef4e4) → [`00bef6dc`](#insn-00bef6dc)
  - `FALL_THROUGH` [`00bef4e4`](#insn-00bef4e4) → [`00bef4e8`](#insn-00bef4e8)
- ブロック [`00bef4e8`](#insn-00bef4e8) 範囲 `[['00bef4e8', '00bef4f3']]`
  - `CONDITIONAL_JUMP` [`00bef4f0`](#insn-00bef4f0) → [`00bef5d0`](#insn-00bef5d0)
  - `FALL_THROUGH` [`00bef4f0`](#insn-00bef4f0) → [`00bef4f4`](#insn-00bef4f4)
- ブロック [`00bef4f4`](#insn-00bef4f4) 範囲 `[['00bef4f4', '00bef4ff']]`
  - `UNCONDITIONAL_JUMP` [`00bef4fc`](#insn-00bef4fc) → [`00bef510`](#insn-00bef510)
- ブロック [`00bef500`](#insn-00bef500) 範囲 `[['00bef500', '00bef503']]`
  - `FALL_THROUGH` [`00bef500`](#insn-00bef500) → [`00bef504`](#insn-00bef504)
- ブロック [`00bef504`](#insn-00bef504) 範囲 `[['00bef504', '00bef50f']]`
  - `CONDITIONAL_JUMP` [`00bef50c`](#insn-00bef50c) → [`00bef5d0`](#insn-00bef5d0)
  - `FALL_THROUGH` [`00bef50c`](#insn-00bef50c) → [`00bef510`](#insn-00bef510)
- ブロック [`00bef510`](#insn-00bef510) 範囲 `[['00bef510', '00bef517']]`
  - `CONDITIONAL_JUMP` [`00bef514`](#insn-00bef514) → [`00bef504`](#insn-00bef504)
  - `FALL_THROUGH` [`00bef514`](#insn-00bef514) → [`00bef518`](#insn-00bef518)
- ブロック [`00bef518`](#insn-00bef518) 範囲 `[['00bef518', '00bef533']]`
  - `CONDITIONAL_JUMP` [`00bef530`](#insn-00bef530) → [`00bef554`](#insn-00bef554)
  - `FALL_THROUGH` [`00bef530`](#insn-00bef530) → [`00bef534`](#insn-00bef534)
- ブロック [`00bef534`](#insn-00bef534) 範囲 `[['00bef534', '00bef553']]`
  - `UNCONDITIONAL_JUMP` [`00bef550`](#insn-00bef550) → [`00bef558`](#insn-00bef558)
- ブロック [`00bef554`](#insn-00bef554) 範囲 `[['00bef554', '00bef557']]`
  - `FALL_THROUGH` [`00bef554`](#insn-00bef554) → [`00bef558`](#insn-00bef558)
- ブロック [`00bef558`](#insn-00bef558) 範囲 `[['00bef558', '00bef567']]`
  - `CONDITIONAL_JUMP` [`00bef564`](#insn-00bef564) → [`00bef590`](#insn-00bef590)
  - `FALL_THROUGH` [`00bef564`](#insn-00bef564) → [`00bef568`](#insn-00bef568)
- ブロック [`00bef568`](#insn-00bef568) 範囲 `[['00bef568', '00bef56b']]`
  - `UNCONDITIONAL_JUMP` [`00bef568`](#insn-00bef568) → [`00bef504`](#insn-00bef504)
- ブロック [`00bef56c`](#insn-00bef56c) 範囲 `[['00bef56c', '00bef58f']]`
  - `CONDITIONAL_JUMP` [`00bef58c`](#insn-00bef58c) → [`00bef500`](#insn-00bef500)
  - `FALL_THROUGH` [`00bef58c`](#insn-00bef58c) → [`00bef590`](#insn-00bef590)
- ブロック [`00bef590`](#insn-00bef590) 範囲 `[['00bef590', '00bef597']]`
  - `FALL_THROUGH` [`00bef594`](#insn-00bef594) → [`00bef598`](#insn-00bef598)
- ブロック [`00bef598`](#insn-00bef598) 範囲 `[['00bef598', '00bef59f']]`
  - `CONDITIONAL_JUMP` [`00bef59c`](#insn-00bef59c) → [`00bef500`](#insn-00bef500)
  - `FALL_THROUGH` [`00bef59c`](#insn-00bef59c) → [`00bef5a0`](#insn-00bef5a0)
- ブロック [`00bef5a0`](#insn-00bef5a0) 範囲 `[['00bef5a0', '00bef5bb']]`
  - `CONDITIONAL_JUMP` [`00bef5b8`](#insn-00bef5b8) → [`00bef56c`](#insn-00bef56c)
  - `FALL_THROUGH` [`00bef5b8`](#insn-00bef5b8) → [`00bef5bc`](#insn-00bef5bc)
- ブロック [`00bef5bc`](#insn-00bef5bc) 範囲 `[['00bef5bc', '00bef5cb']]`
  - `CONDITIONAL_JUMP` [`00bef5c8`](#insn-00bef5c8) → [`00bef590`](#insn-00bef590)
  - `FALL_THROUGH` [`00bef5c8`](#insn-00bef5c8) → [`00bef5cc`](#insn-00bef5cc)
- ブロック [`00bef5cc`](#insn-00bef5cc) 範囲 `[['00bef5cc', '00bef5cf']]`
  - `UNCONDITIONAL_JUMP` [`00bef5cc`](#insn-00bef5cc) → [`00bef500`](#insn-00bef500)
- ブロック [`00bef5d0`](#insn-00bef5d0) 範囲 `[['00bef5d0', '00bef5db']]`
  - `CONDITIONAL_JUMP` [`00bef5d8`](#insn-00bef5d8) → [`00bef6d0`](#insn-00bef6d0)
  - `FALL_THROUGH` [`00bef5d8`](#insn-00bef5d8) → [`00bef5dc`](#insn-00bef5dc)
- ブロック [`00bef5dc`](#insn-00bef5dc) 範囲 `[['00bef5dc', '00bef5f3']]`
  - `UNCONDITIONAL_JUMP` [`00bef5f0`](#insn-00bef5f0) → [`00bef604`](#insn-00bef604)
- ブロック [`00bef5f4`](#insn-00bef5f4) 範囲 `[['00bef5f4', '00bef5f7']]`
  - `FALL_THROUGH` [`00bef5f4`](#insn-00bef5f4) → [`00bef5f8`](#insn-00bef5f8)
- ブロック [`00bef5f8`](#insn-00bef5f8) 範囲 `[['00bef5f8', '00bef603']]`
  - `CONDITIONAL_JUMP` [`00bef600`](#insn-00bef600) → [`00bef6cc`](#insn-00bef6cc)
  - `FALL_THROUGH` [`00bef600`](#insn-00bef600) → [`00bef604`](#insn-00bef604)
- ブロック [`00bef604`](#insn-00bef604) 範囲 `[['00bef604', '00bef613']]`
  - `CONDITIONAL_JUMP` [`00bef610`](#insn-00bef610) → [`00bef5f8`](#insn-00bef5f8)
  - `FALL_THROUGH` [`00bef610`](#insn-00bef610) → [`00bef614`](#insn-00bef614)
- ブロック [`00bef614`](#insn-00bef614) 範囲 `[['00bef614', '00bef623']]`
  - `CONDITIONAL_JUMP` [`00bef620`](#insn-00bef620) → [`00bef5f8`](#insn-00bef5f8)
  - `FALL_THROUGH` [`00bef620`](#insn-00bef620) → [`00bef624`](#insn-00bef624)
- ブロック [`00bef624`](#insn-00bef624) 範囲 `[['00bef624', '00bef62f']]`
  - `CONDITIONAL_JUMP` [`00bef62c`](#insn-00bef62c) → [`00bef644`](#insn-00bef644)
  - `FALL_THROUGH` [`00bef62c`](#insn-00bef62c) → [`00bef630`](#insn-00bef630)
- ブロック [`00bef630`](#insn-00bef630) 範囲 `[['00bef630', '00bef63f']]`
  - `CONDITIONAL_JUMP` [`00bef63c`](#insn-00bef63c) → [`00bef5f8`](#insn-00bef5f8)
  - `FALL_THROUGH` [`00bef63c`](#insn-00bef63c) → [`00bef640`](#insn-00bef640)
- ブロック [`00bef640`](#insn-00bef640) 範囲 `[['00bef640', '00bef643']]`
  - `UNCONDITIONAL_JUMP` [`00bef640`](#insn-00bef640) → [`00bef660`](#insn-00bef660)
- ブロック [`00bef644`](#insn-00bef644) 範囲 `[['00bef644', '00bef65f']]`
  - `CONDITIONAL_JUMP` [`00bef65c`](#insn-00bef65c) → [`00bef5f8`](#insn-00bef5f8)
  - `FALL_THROUGH` [`00bef65c`](#insn-00bef65c) → [`00bef660`](#insn-00bef660)
- ブロック [`00bef660`](#insn-00bef660) 範囲 `[['00bef660', '00bef667']]`
  - `UNCONDITIONAL_JUMP` [`00bef664`](#insn-00bef664) → [`00bef68c`](#insn-00bef68c)
- ブロック [`00bef668`](#insn-00bef668) 範囲 `[['00bef668', '00bef68b']]`
  - `CONDITIONAL_JUMP` [`00bef688`](#insn-00bef688) → [`00bef5f4`](#insn-00bef5f4)
  - `FALL_THROUGH` [`00bef688`](#insn-00bef688) → [`00bef68c`](#insn-00bef68c)
- ブロック [`00bef68c`](#insn-00bef68c) 範囲 `[['00bef68c', '00bef69b']]`
  - `CONDITIONAL_JUMP` [`00bef698`](#insn-00bef698) → [`00bef5f4`](#insn-00bef5f4)
  - `FALL_THROUGH` [`00bef698`](#insn-00bef698) → [`00bef69c`](#insn-00bef69c)
- ブロック [`00bef69c`](#insn-00bef69c) 範囲 `[['00bef69c', '00bef6b7']]`
  - `CONDITIONAL_JUMP` [`00bef6b4`](#insn-00bef6b4) → [`00bef668`](#insn-00bef668)
  - `FALL_THROUGH` [`00bef6b4`](#insn-00bef6b4) → [`00bef6b8`](#insn-00bef6b8)
- ブロック [`00bef6b8`](#insn-00bef6b8) 範囲 `[['00bef6b8', '00bef6c7']]`
  - `CONDITIONAL_JUMP` [`00bef6c4`](#insn-00bef6c4) → [`00bef68c`](#insn-00bef68c)
  - `FALL_THROUGH` [`00bef6c4`](#insn-00bef6c4) → [`00bef6c8`](#insn-00bef6c8)
- ブロック [`00bef6c8`](#insn-00bef6c8) 範囲 `[['00bef6c8', '00bef6cb']]`
  - `UNCONDITIONAL_JUMP` [`00bef6c8`](#insn-00bef6c8) → [`00bef5f4`](#insn-00bef5f4)
- ブロック [`00bef6cc`](#insn-00bef6cc) 範囲 `[['00bef6cc', '00bef6cf']]`
  - `FALL_THROUGH` [`00bef6cc`](#insn-00bef6cc) → [`00bef6d0`](#insn-00bef6d0)
- ブロック [`00bef6d0`](#insn-00bef6d0) 範囲 `[['00bef6d0', '00bef6d7']]`
  - `CONDITIONAL_JUMP` [`00bef6d4`](#insn-00bef6d4) → [`00bef6f4`](#insn-00bef6f4)
  - `FALL_THROUGH` [`00bef6d4`](#insn-00bef6d4) → [`00bef6d8`](#insn-00bef6d8)
- ブロック [`00bef6d8`](#insn-00bef6d8) 範囲 `[['00bef6d8', '00bef6db']]`
  - `FALL_THROUGH` [`00bef6d8`](#insn-00bef6d8) → [`00bef6dc`](#insn-00bef6dc)
- ブロック [`00bef6dc`](#insn-00bef6dc) 範囲 `[['00bef6dc', '00bef6e3']]`
- ブロック [`00bef6e4`](#insn-00bef6e4) 範囲 `[['00bef6e4', '00bef6e7']]`
  - `FALL_THROUGH` [`00bef6e4`](#insn-00bef6e4) → [`00bef6e8`](#insn-00bef6e8)
- ブロック [`00bef6e8`](#insn-00bef6e8) 範囲 `[['00bef6e8', '00bef6f3']]`
  - `CONDITIONAL_JUMP` [`00bef6f0`](#insn-00bef6f0) → [`00bef6d8`](#insn-00bef6d8)
  - `FALL_THROUGH` [`00bef6f0`](#insn-00bef6f0) → [`00bef6f4`](#insn-00bef6f4)
- ブロック [`00bef6f4`](#insn-00bef6f4) 範囲 `[['00bef6f4', '00bef70b']]`
  - `UNCONDITIONAL_JUMP` [`00bef708`](#insn-00bef708) → [`00bef734`](#insn-00bef734)
- ブロック [`00bef70c`](#insn-00bef70c) 範囲 `[['00bef70c', '00bef723']]`
  - `FALL_THROUGH` [`00bef720`](#insn-00bef720) → [`00bef724`](#insn-00bef724)
- ブロック [`00bef724`](#insn-00bef724) 範囲 `[['00bef724', '00bef733']]`
  - `CONDITIONAL_JUMP` [`00bef730`](#insn-00bef730) → [`00bef760`](#insn-00bef760)
  - `FALL_THROUGH` [`00bef730`](#insn-00bef730) → [`00bef734`](#insn-00bef734)
- ブロック [`00bef734`](#insn-00bef734) 範囲 `[['00bef734', '00bef753']]`
  - `CONDITIONAL_JUMP` [`00bef750`](#insn-00bef750) → [`00bef70c`](#insn-00bef70c)
  - `FALL_THROUGH` [`00bef750`](#insn-00bef750) → [`00bef754`](#insn-00bef754)
- ブロック [`00bef754`](#insn-00bef754) 範囲 `[['00bef754', '00bef75f']]`
  - `UNCONDITIONAL_JUMP` [`00bef75c`](#insn-00bef75c) → [`00bef724`](#insn-00bef724)
- ブロック [`00bef760`](#insn-00bef760) 範囲 `[['00bef760', '00bef76b']]`
  - `CONDITIONAL_JUMP` [`00bef768`](#insn-00bef768) → [`00bef6e4`](#insn-00bef6e4)
  - `FALL_THROUGH` [`00bef768`](#insn-00bef768) → [`00bef76c`](#insn-00bef76c)
- ブロック [`00bef76c`](#insn-00bef76c) 範囲 `[['00bef76c', '00bef787']]`
  - `CONDITIONAL_JUMP` [`00bef784`](#insn-00bef784) → [`00bef6e8`](#insn-00bef6e8)
  - `FALL_THROUGH` [`00bef784`](#insn-00bef784) → [`00bef788`](#insn-00bef788)
- ブロック [`00bef788`](#insn-00bef788) 範囲 `[['00bef788', '00bef79f']]`
  - `CONDITIONAL_JUMP` [`00bef79c`](#insn-00bef79c) → [`00bef6e8`](#insn-00bef6e8)
  - `FALL_THROUGH` [`00bef79c`](#insn-00bef79c) → [`00bef7a0`](#insn-00bef7a0)
- ブロック [`00bef7a0`](#insn-00bef7a0) 範囲 `[['00bef7a0', '00bef7af']]`
  - `CONDITIONAL_JUMP` [`00bef7ac`](#insn-00bef7ac) → [`00bef7c8`](#insn-00bef7c8)
  - `FALL_THROUGH` [`00bef7ac`](#insn-00bef7ac) → [`00bef7b0`](#insn-00bef7b0)
- ブロック [`00bef7b0`](#insn-00bef7b0) 範囲 `[['00bef7b0', '00bef7c7']]`
  - `CONDITIONAL_JUMP` [`00bef7c4`](#insn-00bef7c4) → [`00bef7a0`](#insn-00bef7a0)
  - `FALL_THROUGH` [`00bef7c4`](#insn-00bef7c4) → [`00bef7c8`](#insn-00bef7c8)
- ブロック [`00bef7c8`](#insn-00bef7c8) 範囲 `[['00bef7c8', '00bef7cf']]`
  - `UNCONDITIONAL_JUMP` [`00bef7cc`](#insn-00bef7cc) → [`00bef6e8`](#insn-00bef6e8)

## 命令位置別の参照

- [`00bef4e4`](#insn-00bef4e4) → [`00bef6dc`](#insn-00bef6dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef4f0`](#insn-00bef4f0) → [`00bef5d0`](#insn-00bef5d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef4fc`](#insn-00bef4fc) → [`00bef510`](#insn-00bef510) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef50c`](#insn-00bef50c) → [`00bef5d0`](#insn-00bef5d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef514`](#insn-00bef514) → [`00bef504`](#insn-00bef504) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef530`](#insn-00bef530) → [`00bef554`](#insn-00bef554) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef550`](#insn-00bef550) → [`00bef558`](#insn-00bef558) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef564`](#insn-00bef564) → [`00bef590`](#insn-00bef590) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef568`](#insn-00bef568) → [`00bef504`](#insn-00bef504) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef58c`](#insn-00bef58c) → [`00bef500`](#insn-00bef500) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef59c`](#insn-00bef59c) → [`00bef500`](#insn-00bef500) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef5b8`](#insn-00bef5b8) → [`00bef56c`](#insn-00bef56c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef5c8`](#insn-00bef5c8) → [`00bef590`](#insn-00bef590) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef5cc`](#insn-00bef5cc) → [`00bef500`](#insn-00bef500) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef5d8`](#insn-00bef5d8) → [`00bef6d0`](#insn-00bef6d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef5f0`](#insn-00bef5f0) → [`00bef604`](#insn-00bef604) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef600`](#insn-00bef600) → [`00bef6cc`](#insn-00bef6cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef610`](#insn-00bef610) → [`00bef5f8`](#insn-00bef5f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef620`](#insn-00bef620) → [`00bef5f8`](#insn-00bef5f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef62c`](#insn-00bef62c) → [`00bef644`](#insn-00bef644) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef63c`](#insn-00bef63c) → [`00bef5f8`](#insn-00bef5f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef640`](#insn-00bef640) → [`00bef660`](#insn-00bef660) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef65c`](#insn-00bef65c) → [`00bef5f8`](#insn-00bef5f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef664`](#insn-00bef664) → [`00bef68c`](#insn-00bef68c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef688`](#insn-00bef688) → [`00bef5f4`](#insn-00bef5f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef698`](#insn-00bef698) → [`00bef5f4`](#insn-00bef5f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef6b4`](#insn-00bef6b4) → [`00bef668`](#insn-00bef668) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef6c4`](#insn-00bef6c4) → [`00bef68c`](#insn-00bef68c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef6c8`](#insn-00bef6c8) → [`00bef5f4`](#insn-00bef5f4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef6d4`](#insn-00bef6d4) → [`00bef6f4`](#insn-00bef6f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef6f0`](#insn-00bef6f0) → [`00bef6d8`](#insn-00bef6d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef708`](#insn-00bef708) → [`00bef734`](#insn-00bef734) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef730`](#insn-00bef730) → [`00bef760`](#insn-00bef760) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef750`](#insn-00bef750) → [`00bef70c`](#insn-00bef70c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef75c`](#insn-00bef75c) → [`00bef724`](#insn-00bef724) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef768`](#insn-00bef768) → [`00bef6e4`](#insn-00bef6e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef784`](#insn-00bef784) → [`00bef6e8`](#insn-00bef6e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef79c`](#insn-00bef79c) → [`00bef6e8`](#insn-00bef6e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef7ac`](#insn-00bef7ac) → [`00bef7c8`](#insn-00bef7c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef7c4`](#insn-00bef7c4) → [`00bef7a0`](#insn-00bef7a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bef7cc`](#insn-00bef7cc) → [`00bef6e8`](#insn-00bef6e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bef4e4`](#insn-00bef4e4)

~~~json
{
  "source": "00bef4e4",
  "target": "00bef6dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef4f0`](#insn-00bef4f0)

~~~json
{
  "source": "00bef4f0",
  "target": "00bef5d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef4fc`](#insn-00bef4fc)

~~~json
{
  "source": "00bef4fc",
  "target": "00bef510",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef50c`](#insn-00bef50c)

~~~json
{
  "source": "00bef50c",
  "target": "00bef5d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef514`](#insn-00bef514)

~~~json
{
  "source": "00bef514",
  "target": "00bef504",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef530`](#insn-00bef530)

~~~json
{
  "source": "00bef530",
  "target": "00bef554",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef550`](#insn-00bef550)

~~~json
{
  "source": "00bef550",
  "target": "00bef558",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef564`](#insn-00bef564)

~~~json
{
  "source": "00bef564",
  "target": "00bef590",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef568`](#insn-00bef568)

~~~json
{
  "source": "00bef568",
  "target": "00bef504",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef58c`](#insn-00bef58c)

~~~json
{
  "source": "00bef58c",
  "target": "00bef500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef59c`](#insn-00bef59c)

~~~json
{
  "source": "00bef59c",
  "target": "00bef500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef5b8`](#insn-00bef5b8)

~~~json
{
  "source": "00bef5b8",
  "target": "00bef56c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef5c8`](#insn-00bef5c8)

~~~json
{
  "source": "00bef5c8",
  "target": "00bef590",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef5cc`](#insn-00bef5cc)

~~~json
{
  "source": "00bef5cc",
  "target": "00bef500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef5d8`](#insn-00bef5d8)

~~~json
{
  "source": "00bef5d8",
  "target": "00bef6d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef5f0`](#insn-00bef5f0)

~~~json
{
  "source": "00bef5f0",
  "target": "00bef604",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef600`](#insn-00bef600)

~~~json
{
  "source": "00bef600",
  "target": "00bef6cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef610`](#insn-00bef610)

~~~json
{
  "source": "00bef610",
  "target": "00bef5f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef620`](#insn-00bef620)

~~~json
{
  "source": "00bef620",
  "target": "00bef5f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef62c`](#insn-00bef62c)

~~~json
{
  "source": "00bef62c",
  "target": "00bef644",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef63c`](#insn-00bef63c)

~~~json
{
  "source": "00bef63c",
  "target": "00bef5f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef640`](#insn-00bef640)

~~~json
{
  "source": "00bef640",
  "target": "00bef660",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef65c`](#insn-00bef65c)

~~~json
{
  "source": "00bef65c",
  "target": "00bef5f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef664`](#insn-00bef664)

~~~json
{
  "source": "00bef664",
  "target": "00bef68c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef688`](#insn-00bef688)

~~~json
{
  "source": "00bef688",
  "target": "00bef5f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef698`](#insn-00bef698)

~~~json
{
  "source": "00bef698",
  "target": "00bef5f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef6b4`](#insn-00bef6b4)

~~~json
{
  "source": "00bef6b4",
  "target": "00bef668",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef6c4`](#insn-00bef6c4)

~~~json
{
  "source": "00bef6c4",
  "target": "00bef68c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef6c8`](#insn-00bef6c8)

~~~json
{
  "source": "00bef6c8",
  "target": "00bef5f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef6d4`](#insn-00bef6d4)

~~~json
{
  "source": "00bef6d4",
  "target": "00bef6f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef6f0`](#insn-00bef6f0)

~~~json
{
  "source": "00bef6f0",
  "target": "00bef6d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef708`](#insn-00bef708)

~~~json
{
  "source": "00bef708",
  "target": "00bef734",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef730`](#insn-00bef730)

~~~json
{
  "source": "00bef730",
  "target": "00bef760",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef750`](#insn-00bef750)

~~~json
{
  "source": "00bef750",
  "target": "00bef70c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef75c`](#insn-00bef75c)

~~~json
{
  "source": "00bef75c",
  "target": "00bef724",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef768`](#insn-00bef768)

~~~json
{
  "source": "00bef768",
  "target": "00bef6e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef784`](#insn-00bef784)

~~~json
{
  "source": "00bef784",
  "target": "00bef6e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef79c`](#insn-00bef79c)

~~~json
{
  "source": "00bef79c",
  "target": "00bef6e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef7ac`](#insn-00bef7ac)

~~~json
{
  "source": "00bef7ac",
  "target": "00bef7c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef7c4`](#insn-00bef7c4)

~~~json
{
  "source": "00bef7c4",
  "target": "00bef7a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bef7cc`](#insn-00bef7cc)

~~~json
{
  "source": "00bef7cc",
  "target": "00bef6e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

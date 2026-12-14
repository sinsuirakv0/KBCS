# 00bb0bec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bad2b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad2b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-a4347b1246f0b35ed613fd9d75a565a3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb0bec",
  "name": "FUN_00bb0bec",
  "size": 2484,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "08b6e04a110c5bc8b1b54faf3e8e4eceb3ef00ae682c6eb1b007a69d43e0dcc1",
  "source_text_sha256": "08b6e04a110c5bc8b1b54faf3e8e4eceb3ef00ae682c6eb1b007a69d43e0dcc1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb0bec",
        "00bb159f"
      ]
    ],
    "bytes_sha256": "f13b9ed7e79858302da67c54f84a6cf1fb97669bb30c429809d7f8a73492aa53",
    "instruction_count": 621,
    "instruction_bytes": 2484,
    "body_bytes": 2484,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b877a8](../00b87/00b877a8.md)
- [00b87908](../00b87/00b87908.md)
- [00bb0bec](../00bb0/00bb0bec.md)

## 呼び出し先

- [00bb0bec](../00bb0/00bb0bec.md)
- [00bb15a0](../00bb1/00bb15a0.md)
- [00bb184c](../00bb1/00bb184c.md)
- [00bb1a54](../00bb1/00bb1a54.md)
- [00bb1d34](../00bb1/00bb1d34.md)
- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 27537 bytes

~~~c

void FUN_00bb0bec(undefined8 *param_1,undefined8 *param_2)

{
  ulong uVar1;
  ulong uVar2;
  size_t sVar3;
  byte bVar4;
  byte bVar5;
  undefined8 *puVar6;
  bool bVar7;
  int iVar8;
  int iVar9;
  ulong uVar10;
  long lVar11;
  byte *pbVar12;
  byte *pbVar13;
  byte *pbVar14;
  byte *pbVar15;
  undefined8 *puVar16;
  undefined8 *puVar17;
  undefined8 *puVar18;
  undefined8 *puVar19;
  byte *pbVar20;
  undefined8 *puVar21;
  ulong uVar22;
  long lVar23;
  long lVar24;
  
                    /* try { // try from 00bb0c04 to 00cb0c0f has its CatchHandler @ 00bb0d10 */
LAB_00bb0c14:
  puVar16 = param_2 + -1;
  puVar18 = param_1;
LAB_00bb0c28:
  param_1 = puVar18;
                    /* try { // try from 00bb0c28 to 00cb0c33 has its CatchHandler @ 00bb0d0c */
  lVar11 = (long)param_2 - (long)param_1;
  uVar10 = lVar11 >> 3;
                    /* try { // try from 00bb12c8 to 00cb12d3 has its CatchHandler @ 00bb13ac */
  switch(uVar10) {
  case 0:
  case 1:
    goto switchD_00bb12d4_caseD_0;
  case 2:
    pbVar15 = (byte *)param_2[-1];
    pbVar20 = (byte *)*param_1;
                    /* try { // try from 00bb12e8 to 00cb12f3 has its CatchHandler @ 00bb13a8 */
    bVar7 = *(ulong *)(pbVar20 + 0x80) <= *(ulong *)(pbVar15 + 0x80);
    if (*(ulong *)(pbVar15 + 0x80) == *(ulong *)(pbVar20 + 0x80)) {
      bVar4 = *pbVar20;
                    /* try { // try from 00bb12f4 to 00cb130f has its CatchHandler @ 00bb1448 */
      bVar5 = *pbVar15;
      uVar10 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar10 = *(ulong *)(pbVar20 + 8);
      }
                    /* try { // try from 00bb1310 to 00cb137f has its CatchHandler @ 00bb14cc */
      uVar22 = (ulong)(bVar5 >> 1);
      if ((bVar5 & 1) != 0) {
        uVar22 = *(ulong *)(pbVar15 + 8);
      }
      sVar3 = uVar10;
      if (uVar22 <= uVar10) {
        sVar3 = uVar22;
      }
      if (sVar3 != 0) {
        pbVar12 = *(byte **)(pbVar15 + 0x10);
        pbVar13 = *(byte **)(pbVar20 + 0x10);
        if ((bVar5 & 1) == 0) {
          pbVar12 = pbVar15 + 1;
        }
        if ((bVar4 & 1) == 0) {
          pbVar13 = pbVar20 + 1;
        }
        iVar8 = memcmp(pbVar12,pbVar13,sVar3);
        if (iVar8 != 0) {
          if (-1 < iVar8) {
            return;
          }
          goto LAB_00bb1578;
        }
      }
      bVar7 = uVar10 <= uVar22;
    }
    if (bVar7) {
      return;
    }
LAB_00bb1578:
    *param_1 = pbVar15;
    param_2[-1] = pbVar20;
    return;
  case 3:
    FUN_00bb15a0(param_1,param_1 + 1,puVar16);
    return;
  case 4:
    FUN_00bb184c(param_1,param_1 + 1,param_1 + 2,puVar16);
    return;
  case 5:
    FUN_00bb1a54(param_1,param_1 + 1,param_1 + 2,param_1 + 3,puVar16);
    return;
  default:
    if (0xf7 < lVar11) {
      uVar22 = uVar10;
      if ((long)uVar10 < 0) {
        uVar22 = uVar10 + 1;
      }
                    /* try { // try from 00bb0c58 to 00cb0c63 has its CatchHandler @ 00bb0d08 */
      puVar18 = (undefined8 *)((long)param_1 + (uVar22 & 0x3ffffffffffffffe) * 4);
      if (lVar11 < 0x1f39) {
                    /* try { // try from 00bb0ca4 to 00cb0cdb has its CatchHandler @ 00bb0d98 */
        iVar8 = FUN_00bb15a0(param_1,puVar18,puVar16);
      }
      else {
        uVar22 = uVar10 + 3;
        if (-1 < (long)uVar10) {
          uVar22 = uVar10;
        }
                    /* try { // try from 00bb0c78 to 00cb0c83 has its CatchHandler @ 00bb0d04 */
        lVar11 = (uVar22 & 0x7ffffffffffffffc) * 2;
                    /* try { // try from 00bb0c84 to 00cb0ca3 has its CatchHandler @ 00bb0d54 */
        iVar8 = FUN_00bb1a54(param_1,(long)param_1 + lVar11,puVar18,(long)puVar18 + lVar11,puVar16);
      }
      pbVar20 = (byte *)*param_1;
      pbVar15 = (byte *)*puVar18;
      uVar10 = *(ulong *)(pbVar20 + 0x80);
      uVar22 = *(ulong *)(pbVar15 + 0x80);
      puVar17 = puVar16;
      if (uVar10 == uVar22) {
        bVar4 = *pbVar15;
        bVar5 = *pbVar20;
                    /* try { // try from 00bb0cdc to 00cb0d9b has its CatchHandler @ 00bb0b18 */
        uVar2 = (ulong)(bVar4 >> 1);
        if ((bVar4 & 1) != 0) {
          uVar2 = *(ulong *)(pbVar15 + 8);
        }
        uVar1 = (ulong)(bVar5 >> 1);
        if ((bVar5 & 1) != 0) {
          uVar1 = *(ulong *)(pbVar20 + 8);
        }
        sVar3 = uVar2;
        if (uVar1 <= uVar2) {
          sVar3 = uVar1;
        }
        if (sVar3 != 0) {
          pbVar12 = *(byte **)(pbVar20 + 0x10);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0c78 with catch @ 00bb0d04
                        */
          pbVar13 = *(byte **)(pbVar15 + 0x10);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0c58 with catch @ 00bb0d08
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0c28 with catch @ 00bb0d0c
                        */
          if ((bVar5 & 1) == 0) {
            pbVar12 = pbVar20 + 1;
          }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0c04 with catch @ 00bb0d10
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0bd4 with catch @ 00bb0d14
                        */
          if ((bVar4 & 1) == 0) {
            pbVar13 = pbVar15 + 1;
          }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0bb4 with catch @ 00bb0d18
                        */
          iVar9 = memcmp(pbVar12,pbVar13,sVar3);
          if (iVar9 != 0) {
            if (-1 < iVar9) goto LAB_00bb0d3c;
            goto LAB_00bb0dec;
          }
        }
        if (uVar2 <= uVar1) goto LAB_00bb0d3c;
      }
      else if (uVar22 <= uVar10) {
LAB_00bb0d3c:
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0b84 with catch @ 00bb0d40
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0b60 with catch @ 00bb0d44
                        */
        if (param_1 != param_2 + -2) {
          puVar17 = param_2 + -2;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0c84 with catch @ 00bb0d54
                        */
          do {
            pbVar12 = (byte *)*puVar17;
            bVar7 = uVar22 <= *(ulong *)(pbVar12 + 0x80);
            if (*(ulong *)(pbVar12 + 0x80) == uVar22) {
              bVar4 = *pbVar15;
              bVar5 = *pbVar12;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0ca4 with catch @ 00bb0d98
                        */
              uVar2 = (ulong)(bVar4 >> 1);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0f60 with catch @ 00bb0d9c
                        */
              if ((bVar4 & 1) != 0) {
                uVar2 = *(ulong *)(pbVar15 + 8);
              }
              uVar1 = (ulong)(bVar5 >> 1);
              if ((bVar5 & 1) != 0) {
                uVar1 = *(ulong *)(pbVar12 + 8);
              }
              sVar3 = uVar2;
              if (uVar1 <= uVar2) {
                sVar3 = uVar1;
              }
              if (sVar3 == 0) {
LAB_00bb0d58:
                bVar7 = uVar2 <= uVar1;
                goto LAB_00bb0d60;
              }
              pbVar13 = *(byte **)(pbVar12 + 0x10);
              if ((bVar5 & 1) == 0) {
                pbVar13 = pbVar12 + 1;
              }
              pbVar14 = pbVar15 + 1;
              if ((bVar4 & 1) != 0) {
                pbVar14 = *(byte **)(pbVar15 + 0x10);
              }
              iVar9 = memcmp(pbVar13,pbVar14,sVar3);
              if (iVar9 == 0) goto LAB_00bb0d58;
              if (iVar9 < 0) goto LAB_00bb0ddc;
            }
            else {
LAB_00bb0d60:
              if (!bVar7) {
LAB_00bb0ddc:
                *param_1 = pbVar12;
                    /* try { // try from 00bb0de4 to 00cb0def has its CatchHandler @ 00bb0fc8 */
                *puVar17 = pbVar20;
                iVar8 = iVar8 + 1;
                goto LAB_00bb0dec;
              }
            }
            puVar17 = puVar17 + -1;
          } while (param_1 != puVar17);
        }
        pbVar15 = (byte *)*puVar16;
        puVar17 = param_1 + 1;
        if (uVar10 == *(ulong *)(pbVar15 + 0x80)) {
          bVar4 = *pbVar15;
          bVar5 = *pbVar20;
                    /* try { // try from 00bb0f60 to 00cb101f has its CatchHandler @ 00bb0d9c */
          uVar22 = (ulong)(bVar4 >> 1);
          if ((bVar4 & 1) != 0) {
            uVar22 = *(ulong *)(pbVar15 + 8);
          }
          uVar2 = (ulong)(bVar5 >> 1);
          if ((bVar5 & 1) != 0) {
            uVar2 = *(ulong *)(pbVar20 + 8);
          }
          sVar3 = uVar22;
          if (uVar2 <= uVar22) {
            sVar3 = uVar2;
          }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0efc with catch @ 00bb0f88
                        */
          if (sVar3 != 0) {
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0edc with catch @ 00bb0f8c
                        */
            pbVar12 = *(byte **)(pbVar20 + 0x10);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0eac with catch @ 00bb0f90
                        */
            pbVar13 = *(byte **)(pbVar15 + 0x10);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0e88 with catch @ 00bb0f94
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0e58 with catch @ 00bb0f98
                        */
            if ((bVar5 & 1) == 0) {
              pbVar12 = pbVar20 + 1;
            }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0e38 with catch @ 00bb0f9c
                        */
            if ((bVar4 & 1) == 0) {
              pbVar13 = pbVar15 + 1;
            }
            iVar8 = memcmp(pbVar12,pbVar13,sVar3);
            if (iVar8 != 0) {
              if (-1 < iVar8) goto LAB_00bb10d0;
              goto LAB_00bb1170;
            }
          }
          if (uVar22 <= uVar2) {
LAB_00bb10d0:
            if (puVar17 == puVar16) {
              return;
            }
                    /* try { // try from 00bb10e0 to 00cb10eb has its CatchHandler @ 00bb1420 */
            puVar17 = param_1 + 2;
            do {
              pbVar12 = (byte *)puVar17[-1];
              bVar7 = *(ulong *)(pbVar12 + 0x80) <= uVar10;
              if (uVar10 == *(ulong *)(pbVar12 + 0x80)) {
                    /* try { // try from 00bb110c to 00cb1117 has its CatchHandler @ 00bb1410 */
                bVar4 = *pbVar12;
                bVar5 = *pbVar20;
                uVar22 = (ulong)(bVar4 >> 1);
                if ((bVar4 & 1) != 0) {
                  uVar22 = *(ulong *)(pbVar12 + 8);
                }
                uVar2 = (ulong)(bVar5 >> 1);
                    /* try { // try from 00bb1130 to 00cb113b has its CatchHandler @ 00bb140c */
                if ((bVar5 & 1) != 0) {
                  uVar2 = *(ulong *)(pbVar20 + 8);
                }
                sVar3 = uVar22;
                if (uVar2 <= uVar22) {
                  sVar3 = uVar2;
                }
                if (sVar3 == 0) {
LAB_00bb10e8:
                  bVar7 = uVar22 <= uVar2;
                  goto LAB_00bb10ec;
                }
                    /* try { // try from 00bb1144 to 00cb1147 has its CatchHandler @ 00bb1494 */
                pbVar14 = *(byte **)(pbVar12 + 0x10);
                pbVar13 = pbVar20 + 1;
                if ((bVar5 & 1) != 0) {
                  pbVar13 = *(byte **)(pbVar20 + 0x10);
                }
                if ((bVar4 & 1) == 0) {
                  pbVar14 = pbVar12 + 1;
                }
                iVar8 = memcmp(pbVar13,pbVar14,sVar3);
                if (iVar8 == 0) goto LAB_00bb10e8;
                if (iVar8 < 0) goto LAB_00bb1164;
              }
              else {
LAB_00bb10ec:
                if (!bVar7) goto LAB_00bb1164;
              }
              puVar17 = puVar17 + 1;
              if (param_2 == puVar17) {
                return;
              }
            } while( true );
          }
        }
        else if (*(ulong *)(pbVar15 + 0x80) <= uVar10) goto LAB_00bb10d0;
        goto LAB_00bb1170;
      }
LAB_00bb0dec:
      puVar19 = param_1 + 1;
      puVar6 = puVar18;
      if (puVar19 < puVar17) {
LAB_00bb0e00:
        puVar18 = puVar6;
        pbVar15 = (byte *)*puVar18;
                    /* try { // try from 00bb0e08 to 00cb0e13 has its CatchHandler @ 00bb0fc4 */
        uVar10 = *(ulong *)(pbVar15 + 0x80);
        puVar21 = puVar19;
        do {
          pbVar20 = (byte *)*puVar21;
          if (*(ulong *)(pbVar20 + 0x80) == uVar10) {
            bVar4 = *pbVar15;
            bVar5 = *pbVar20;
                    /* try { // try from 00bb0e38 to 00cb0e43 has its CatchHandler @ 00bb0f9c */
            uVar22 = (ulong)(bVar4 >> 1);
            if ((bVar4 & 1) != 0) {
              uVar22 = *(ulong *)(pbVar15 + 8);
            }
            uVar2 = (ulong)(bVar5 >> 1);
            if ((bVar5 & 1) != 0) {
              uVar2 = *(ulong *)(pbVar20 + 8);
            }
            sVar3 = uVar22;
                    /* try { // try from 00bb0e58 to 00cb0e63 has its CatchHandler @ 00bb0f98 */
            if (uVar2 <= uVar22) {
              sVar3 = uVar2;
            }
            if (sVar3 != 0) {
              pbVar12 = *(byte **)(pbVar20 + 0x10);
              if ((bVar5 & 1) == 0) {
                pbVar12 = pbVar20 + 1;
              }
              pbVar13 = pbVar15 + 1;
              if ((bVar4 & 1) != 0) {
                pbVar13 = *(byte **)(pbVar15 + 0x10);
              }
              iVar9 = memcmp(pbVar12,pbVar13,sVar3);
              if (iVar9 != 0) {
                if (iVar9 < 0) goto LAB_00bb0e18;
                goto LAB_00bb0e98;
              }
            }
                    /* try { // try from 00bb0e88 to 00cb0e93 has its CatchHandler @ 00bb0f94 */
            if (uVar22 <= uVar2) goto LAB_00bb0e98;
          }
          else if (uVar10 <= *(ulong *)(pbVar20 + 0x80)) goto LAB_00bb0e98;
LAB_00bb0e18:
          puVar21 = puVar21 + 1;
        } while( true );
      }
      if (puVar19 != puVar18) goto LAB_00bb0fdc;
      goto LAB_00bb1060;
    }
    FUN_00bb15a0(param_1,param_1 + 1,param_1 + 2);
    if (param_1 + 3 == param_2) {
      return;
    }
    lVar11 = 0;
    puVar18 = param_1 + 3;
    puVar16 = param_1 + 2;
  }
LAB_00bb1390:
  puVar17 = puVar18;
  pbVar20 = (byte *)*puVar17;
  pbVar15 = (byte *)*puVar16;
  uVar10 = *(ulong *)(pbVar20 + 0x80);
                    /* catch() { ... } // from try @ 00bb12e8 with catch @ 00bb13a8 */
                    /* catch() { ... } // from try @ 00bb12c8 with catch @ 00bb13ac */
  if (uVar10 == *(ulong *)(pbVar15 + 0x80)) {
    bVar4 = *pbVar15;
    bVar5 = *pbVar20;
                    /* catch() { ... } // from try @ 00bb1290 with catch @ 00bb13bc */
                    /* catch() { ... } // from try @ 00bb126c with catch @ 00bb13c0 */
    uVar22 = (ulong)(bVar4 >> 1);
    if ((bVar4 & 1) != 0) {
      uVar22 = *(ulong *)(pbVar15 + 8);
    }
                    /* catch() { ... } // from try @ 00bb1240 with catch @ 00bb13d0 */
    uVar2 = (ulong)(bVar5 >> 1);
                    /* catch() { ... } // from try @ 00bb1220 with catch @ 00bb13d4 */
    if ((bVar5 & 1) != 0) {
      uVar2 = *(ulong *)(pbVar20 + 8);
    }
    sVar3 = uVar22;
    if (uVar2 <= uVar22) {
      sVar3 = uVar2;
    }
    if (sVar3 != 0) {
                    /* catch() { ... } // from try @ 00bb11d4 with catch @ 00bb13e4 */
      pbVar12 = *(byte **)(pbVar20 + 0x10);
                    /* catch() { ... } // from try @ 00bb11b0 with catch @ 00bb13e8 */
      pbVar13 = *(byte **)(pbVar15 + 0x10);
      if ((bVar5 & 1) == 0) {
        pbVar12 = pbVar20 + 1;
      }
                    /* catch() { ... } // from try @ 00bb1184 with catch @ 00bb13f8 */
      if ((bVar4 & 1) == 0) {
        pbVar13 = pbVar15 + 1;
      }
                    /* catch() { ... } // from try @ 00bb1164 with catch @ 00bb13fc */
      iVar8 = memcmp(pbVar12,pbVar13,sVar3);
      if (iVar8 != 0) {
        if (iVar8 < 0) goto LAB_00bb141c;
        goto LAB_00bb1380;
      }
    }
    if (uVar2 < uVar22) {
LAB_00bb141c:
                    /* catch() { ... } // from try @ 00bb10e0 with catch @ 00bb1420 */
      *puVar17 = pbVar15;
      puVar18 = puVar16;
                    /* catch() { ... } // from try @ 00bb10c0 with catch @ 00bb1424 */
      if (puVar16 != param_1) {
        lVar24 = lVar11;
                    /* catch() { ... } // from try @ 00bb1088 with catch @ 00bb1434 */
        do {
          pbVar15 = *(byte **)((long)param_1 + lVar24 + 8);
          puVar18 = puVar16;
          if (uVar10 == *(ulong *)(pbVar15 + 0x80)) {
            bVar4 = *pbVar15;
            bVar5 = *pbVar20;
            uVar22 = (ulong)(bVar4 >> 1);
            if ((bVar4 & 1) != 0) {
              uVar22 = *(ulong *)(pbVar15 + 8);
            }
            uVar2 = (ulong)(bVar5 >> 1);
            if ((bVar5 & 1) != 0) {
              uVar2 = *(ulong *)(pbVar20 + 8);
            }
            sVar3 = uVar22;
            if (uVar2 <= uVar22) {
              sVar3 = uVar2;
            }
                    /* catch() { ... } // from try @ 00bb109c with catch @ 00bb1494
                       catch() { ... } // from try @ 00bb1144 with catch @ 00bb1494
                       catch() { ... } // from try @ 00bb11e8 with catch @ 00bb1494
                       catch() { ... } // from try @ 00bb12a4 with catch @ 00bb1494 */
            if (sVar3 != 0) {
              pbVar13 = *(byte **)(pbVar15 + 0x10);
              pbVar12 = pbVar20 + 1;
              if ((bVar5 & 1) != 0) {
                pbVar12 = *(byte **)(pbVar20 + 0x10);
              }
              if ((bVar4 & 1) == 0) {
                pbVar13 = pbVar15 + 1;
              }
              iVar8 = memcmp(pbVar12,pbVar13,sVar3);
              if (iVar8 != 0) {
                if (iVar8 < 0) goto LAB_00bb143c;
                break;
              }
            }
                    /* catch() { ... } // from try @ 00bb1310 with catch @ 00bb14cc */
                    /* try { // try from 00bb14d0 to 00cb1587 has its CatchHandler @ 00bb14d0
                       catch() { ... } // from try @ 00bb14d0 with catch @ 00bb14d0
                       catch() { ... } // from try @ 00bb1794 with catch @ 00bb14d0
                       catch() { ... } // from try @ 00bb1a50 with catch @ 00bb14d0 */
            if (uVar22 <= uVar2) {
              puVar18 = (undefined8 *)((long)param_1 + lVar24 + 0x10);
              break;
            }
          }
          else {
                    /* catch() { ... } // from try @ 00bb1064 with catch @ 00bb1438 */
            if (*(ulong *)(pbVar15 + 0x80) <= uVar10) break;
          }
LAB_00bb143c:
          lVar23 = lVar24 + -8;
          puVar16 = puVar16 + -1;
                    /* catch() { ... } // from try @ 00bb12f4 with catch @ 00bb1448 */
          *(byte **)((long)param_1 + lVar24 + 0x10) = pbVar15;
          puVar18 = param_1;
          lVar24 = lVar23;
        } while (lVar23 != -0x10);
      }
      *puVar18 = pbVar20;
    }
  }
  else {
                    /* catch() { ... } // from try @ 00bb1130 with catch @ 00bb140c */
    if (uVar10 < *(ulong *)(pbVar15 + 0x80)) goto LAB_00bb141c;
  }
LAB_00bb1380:
                    /* try { // try from 00bb1380 to 00cb14cf has its CatchHandler @ 00bb1020 */
  lVar11 = lVar11 + 8;
  puVar18 = puVar17 + 1;
  puVar16 = puVar17;
  if (puVar17 + 1 == param_2) {
switchD_00bb12d4_caseD_0:
                    /* try { // try from 00bb1588 to 00cb1593 has its CatchHandler @ 00bb1c4c */
    return;
  }
  goto LAB_00bb1390;
  while (uVar10 <= *(ulong *)(pbVar12 + 0x80)) {
LAB_00bb0e98:
    puVar17 = puVar17 + -1;
    pbVar12 = (byte *)*puVar17;
    if (*(ulong *)(pbVar12 + 0x80) == uVar10) {
      bVar4 = *pbVar15;
                    /* try { // try from 00bb0eac to 00cb0eb7 has its CatchHandler @ 00bb0f90 */
      bVar5 = *pbVar12;
      uVar22 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar22 = *(ulong *)(pbVar15 + 8);
      }
      uVar2 = (ulong)(bVar5 >> 1);
      if ((bVar5 & 1) != 0) {
        uVar2 = *(ulong *)(pbVar12 + 8);
      }
      sVar3 = uVar22;
      if (uVar2 <= uVar22) {
        sVar3 = uVar2;
      }
      if (sVar3 != 0) {
                    /* try { // try from 00bb0edc to 00cb0ee7 has its CatchHandler @ 00bb0f8c */
        pbVar13 = *(byte **)(pbVar12 + 0x10);
        if ((bVar5 & 1) == 0) {
          pbVar13 = pbVar12 + 1;
        }
        pbVar14 = pbVar15 + 1;
        if ((bVar4 & 1) != 0) {
          pbVar14 = *(byte **)(pbVar15 + 0x10);
        }
        iVar9 = memcmp(pbVar13,pbVar14,sVar3);
        if (iVar9 != 0) {
                    /* try { // try from 00bb0efc to 00cb0f07 has its CatchHandler @ 00bb0f88 */
          if (iVar9 < 0) break;
          goto LAB_00bb0e98;
        }
      }
                    /* try { // try from 00bb0f08 to 00cb0f27 has its CatchHandler @ 00bb0fd8 */
      if (uVar2 < uVar22) break;
      goto LAB_00bb0e98;
    }
  }
  if (puVar21 <= puVar17) {
    puVar19 = puVar21 + 1;
    *puVar21 = pbVar12;
    iVar8 = iVar8 + 1;
                    /* try { // try from 00bb0f28 to 00cb0f5f has its CatchHandler @ 00bb101c */
    *puVar17 = pbVar20;
    puVar6 = puVar17;
    if (puVar18 != puVar21) {
      puVar6 = puVar18;
    }
    goto LAB_00bb0e00;
  }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0e08 with catch @ 00bb0fc4
                        */
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0de4 with catch @ 00bb0fc8
                        */
  puVar19 = puVar21;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0f08 with catch @ 00bb0fd8
                        */
  if (puVar21 == puVar18) goto LAB_00bb1060;
LAB_00bb0fdc:
  pbVar15 = (byte *)*puVar18;
  pbVar20 = (byte *)*puVar19;
  if (*(ulong *)(pbVar15 + 0x80) == *(ulong *)(pbVar20 + 0x80)) {
    bVar4 = *pbVar20;
    bVar5 = *pbVar15;
    uVar10 = (ulong)(bVar4 >> 1);
    if ((bVar4 & 1) != 0) {
      uVar10 = *(ulong *)(pbVar20 + 8);
    }
    uVar22 = (ulong)(bVar5 >> 1);
    if ((bVar5 & 1) != 0) {
      uVar22 = *(ulong *)(pbVar15 + 8);
    }
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0f28 with catch @ 00bb101c
                        */
    sVar3 = uVar10;
                    /* catch() { ... } // from try @ 00bb1380 with catch @ 00bb1020 */
    if (uVar22 <= uVar10) {
      sVar3 = uVar22;
    }
    if (sVar3 != 0) {
      pbVar12 = *(byte **)(pbVar15 + 0x10);
      pbVar13 = *(byte **)(pbVar20 + 0x10);
      if ((bVar5 & 1) == 0) {
        pbVar12 = pbVar15 + 1;
      }
      if ((bVar4 & 1) == 0) {
        pbVar13 = pbVar20 + 1;
      }
      iVar9 = memcmp(pbVar12,pbVar13,sVar3);
      if (iVar9 != 0) {
        if (-1 < iVar9) goto LAB_00bb1060;
        goto LAB_00bb1054;
      }
    }
                    /* try { // try from 00bb10c0 to 00cb10cb has its CatchHandler @ 00bb1424 */
    if (uVar10 <= uVar22) goto LAB_00bb1060;
  }
  else if (*(ulong *)(pbVar20 + 0x80) <= *(ulong *)(pbVar15 + 0x80)) goto LAB_00bb1060;
LAB_00bb1054:
  iVar8 = iVar8 + 1;
  *puVar19 = pbVar15;
  *puVar18 = pbVar20;
LAB_00bb1060:
  if (iVar8 == 0) {
                    /* try { // try from 00bb1064 to 00cb106f has its CatchHandler @ 00bb1438 */
    uVar10 = FUN_00bb1d34(param_1,puVar19);
    uVar22 = FUN_00bb1d34(puVar19 + 1,param_2);
    if ((uVar22 & 1) != 0) goto LAB_00bb12b4;
                    /* try { // try from 00bb1088 to 00cb1093 has its CatchHandler @ 00bb1434 */
    puVar18 = puVar19 + 1;
    if ((uVar10 & 1) != 0) goto LAB_00bb0c28;
  }
  if ((long)param_2 - (long)puVar19 <= (long)puVar19 - (long)param_1) {
                    /* try { // try from 00bb12a4 to 00cb12ab has its CatchHandler @ 00bb1494 */
    FUN_00bb0bec(puVar19 + 1,param_2);
    param_2 = puVar19;
    goto LAB_00bb0c14;
  }
                    /* try { // try from 00bb109c to 00cb10a3 has its CatchHandler @ 00bb1494 */
  FUN_00bb0bec(param_1,puVar19);
  puVar18 = puVar19 + 1;
  goto LAB_00bb0c28;
LAB_00bb12b4:
  param_2 = puVar19;
  if ((uVar10 & 1) != 0) {
    return;
  }
  goto LAB_00bb0c14;
LAB_00bb1164:
                    /* try { // try from 00bb1164 to 00cb116f has its CatchHandler @ 00bb13fc */
  puVar17[-1] = pbVar15;
  *puVar16 = pbVar12;
LAB_00bb1170:
  puVar19 = puVar16;
  if (puVar17 == puVar16) {
    return;
  }
LAB_00bb1180:
  pbVar15 = (byte *)*param_1;
                    /* try { // try from 00bb1184 to 00cb118f has its CatchHandler @ 00bb13f8 */
  uVar10 = *(ulong *)(pbVar15 + 0x80);
  puVar18 = puVar17;
  do {
    pbVar20 = (byte *)*puVar18;
    if (uVar10 == *(ulong *)(pbVar20 + 0x80)) {
      bVar4 = *pbVar20;
                    /* try { // try from 00bb11b0 to 00cb11bb has its CatchHandler @ 00bb13e8 */
      bVar5 = *pbVar15;
      uVar22 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar22 = *(ulong *)(pbVar20 + 8);
      }
      uVar2 = (ulong)(bVar5 >> 1);
      if ((bVar5 & 1) != 0) {
        uVar2 = *(ulong *)(pbVar15 + 8);
      }
      sVar3 = uVar22;
                    /* try { // try from 00bb11d4 to 00cb11df has its CatchHandler @ 00bb13e4 */
      if (uVar2 <= uVar22) {
        sVar3 = uVar2;
      }
      if (sVar3 != 0) {
        pbVar13 = *(byte **)(pbVar20 + 0x10);
        pbVar12 = pbVar15 + 1;
                    /* try { // try from 00bb11e8 to 00cb11ff has its CatchHandler @ 00bb1494 */
        if ((bVar5 & 1) != 0) {
          pbVar12 = *(byte **)(pbVar15 + 0x10);
        }
        if ((bVar4 & 1) == 0) {
          pbVar13 = pbVar20 + 1;
        }
        iVar8 = memcmp(pbVar12,pbVar13,sVar3);
        if (iVar8 != 0) {
          if (-1 < iVar8) goto LAB_00bb1194;
          break;
        }
      }
      if (uVar2 < uVar22) break;
    }
    else if (uVar10 < *(ulong *)(pbVar20 + 0x80)) break;
LAB_00bb1194:
    puVar18 = puVar18 + 1;
  } while( true );
  while (uVar10 < *(ulong *)(pbVar12 + 0x80)) {
LAB_00bb1214:
    puVar19 = puVar19 + -1;
    pbVar12 = (byte *)*puVar19;
                    /* try { // try from 00bb1220 to 00cb122b has its CatchHandler @ 00bb13d4 */
    if (uVar10 == *(ulong *)(pbVar12 + 0x80)) {
      bVar4 = *pbVar12;
      bVar5 = *pbVar15;
      uVar22 = (ulong)(bVar4 >> 1);
                    /* try { // try from 00bb1240 to 00cb124b has its CatchHandler @ 00bb13d0 */
      if ((bVar4 & 1) != 0) {
        uVar22 = *(ulong *)(pbVar12 + 8);
      }
      uVar2 = (ulong)(bVar5 >> 1);
      if ((bVar5 & 1) != 0) {
        uVar2 = *(ulong *)(pbVar15 + 8);
      }
      sVar3 = uVar22;
      if (uVar2 <= uVar22) {
        sVar3 = uVar2;
      }
      if (sVar3 != 0) {
        pbVar14 = *(byte **)(pbVar12 + 0x10);
        pbVar13 = pbVar15 + 1;
        if ((bVar5 & 1) != 0) {
          pbVar13 = *(byte **)(pbVar15 + 0x10);
        }
                    /* try { // try from 00bb126c to 00cb1277 has its CatchHandler @ 00bb13c0 */
        if ((bVar4 & 1) == 0) {
          pbVar14 = pbVar12 + 1;
        }
        iVar8 = memcmp(pbVar13,pbVar14,sVar3);
        if (iVar8 != 0) {
          if (-1 < iVar8) break;
          goto LAB_00bb1214;
        }
      }
      if (uVar22 <= uVar2) break;
      goto LAB_00bb1214;
    }
  }
  if (puVar19 <= puVar18) goto LAB_00bb0c28;
  puVar17 = puVar18 + 1;
                    /* try { // try from 00bb1290 to 00cb129b has its CatchHandler @ 00bb13bc */
  *puVar18 = pbVar12;
  *puVar19 = pbVar20;
  goto LAB_00bb1180;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb0bec"></a> `00bb0bec` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb0bf0"></a> `00bb0bf0` | `fc 6f 03 a9` | stp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0bf4"></a> `00bb0bf4` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb0bf8"></a> `00bb0bf8` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb0bfc"></a> `00bb0bfc` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb0c00"></a> `00bb0c00` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb0c04"></a> `00bb0c04` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0c08"></a> `00bb0c08` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bb0c0c"></a> `00bb0c0c` | `fc 03 01 aa` | mov x28,x1 | `FALL_THROUGH`
<a id="insn-00bb0c10"></a> `00bb0c10` | `fb 03 00 aa` | mov x27,x0 | `FALL_THROUGH`
<a id="insn-00bb0c14"></a> `00bb0c14` | `88 23 00 d1` | sub x8,x28,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0c18"></a> `00bb0c18` | `fc 23 01 a9` | stp x28,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0c1c"></a> `00bb0c1c` | `88 43 00 d1` | sub x8,x28,#0x10 | `FALL_THROUGH`
<a id="insn-00bb0c20"></a> `00bb0c20` | `f6 03 1b aa` | mov x22,x27 | `FALL_THROUGH`
<a id="insn-00bb0c24"></a> `00bb0c24` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0c28"></a> `00bb0c28` | `89 03 16 cb` | sub x9,x28,x22 | `FALL_THROUGH`
<a id="insn-00bb0c2c"></a> `00bb0c2c` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bb0c30"></a> `00bb0c30` | `fb 03 16 aa` | mov x27,x22 | `FALL_THROUGH`
<a id="insn-00bb0c34"></a> `00bb0c34` | `1f 15 00 f1` | cmp x8,#0x5 | `FALL_THROUGH`
<a id="insn-00bb0c38"></a> `00bb0c38` | `49 34 00 54` | b.ls 0x00bb12c0 | `CONDITIONAL_JUMP`
<a id="insn-00bb0c3c"></a> `00bb0c3c` | `3f dd 03 f1` | cmp x9,#0xf7 | `FALL_THROUGH`
<a id="insn-00bb0c40"></a> `00bb0c40` | `fb 13 00 f9` | str x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0c44"></a> `00bb0c44` | `4d 38 00 54` | b.le 0x00bb134c | `CONDITIONAL_JUMP`
<a id="insn-00bb0c48"></a> `00bb0c48` | `1f 01 00 f1` | cmp x8,#0x0 | `FALL_THROUGH`
<a id="insn-00bb0c4c"></a> `00bb0c4c` | `0a a5 88 9a` | cinc x10,x8,lt | `FALL_THROUGH`
<a id="insn-00bb0c50"></a> `00bb0c50` | `4a f5 7e d3` | lsl x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00bb0c54"></a> `00bb0c54` | `4a f1 7d 92` | and x10,x10,#-0x8 | `FALL_THROUGH`
<a id="insn-00bb0c58"></a> `00bb0c58` | `2b e7 83 52` | mov w11,#0x1f39 | `FALL_THROUGH`
<a id="insn-00bb0c5c"></a> `00bb0c5c` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-00bb0c60"></a> `00bb0c60` | `73 03 0a 8b` | add x19,x27,x10 | `FALL_THROUGH`
<a id="insn-00bb0c64"></a> `00bb0c64` | `ab 01 00 54` | b.lt 0x00bb0c98 | `CONDITIONAL_JUMP`
<a id="insn-00bb0c68"></a> `00bb0c68` | `09 0d 00 91` | add x9,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bb0c6c"></a> `00bb0c6c` | `1f 01 00 f1` | cmp x8,#0x0 | `FALL_THROUGH`
<a id="insn-00bb0c70"></a> `00bb0c70` | `28 b1 88 9a` | csel x8,x9,x8,lt | `FALL_THROUGH`
<a id="insn-00bb0c74"></a> `00bb0c74` | `e4 0f 40 f9` | ldr x4,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb0c78"></a> `00bb0c78` | `08 f9 7f d3` | lsl x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0c7c"></a> `00bb0c7c` | `08 f1 7d 92` | and x8,x8,#-0x8 | `FALL_THROUGH`
<a id="insn-00bb0c80"></a> `00bb0c80` | `61 03 08 8b` | add x1,x27,x8 | `FALL_THROUGH`
<a id="insn-00bb0c84"></a> `00bb0c84` | `63 02 08 8b` | add x3,x19,x8 | `FALL_THROUGH`
<a id="insn-00bb0c88"></a> `00bb0c88` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb0c8c"></a> `00bb0c8c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bb0c90"></a> `00bb0c90` | `71 03 00 94` | bl 0x00bb1a54 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0c94"></a> `00bb0c94` | `05 00 00 14` | b 0x00bb0ca8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0c98"></a> `00bb0c98` | `e2 0f 40 f9` | ldr x2,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb0c9c"></a> `00bb0c9c` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb0ca0"></a> `00bb0ca0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bb0ca4"></a> `00bb0ca4` | `3f 02 00 94` | bl 0x00bb15a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0ca8"></a> `00bb0ca8` | `78 03 40 f9` | ldr x24,[x27] | `FALL_THROUGH`
<a id="insn-00bb0cac"></a> `00bb0cac` | `75 02 40 f9` | ldr x21,[x19] | `FALL_THROUGH`
<a id="insn-00bb0cb0"></a> `00bb0cb0` | `fa 03 00 2a` | mov w26,w0 | `FALL_THROUGH`
<a id="insn-00bb0cb4"></a> `00bb0cb4` | `f7 03 13 aa` | mov x23,x19 | `FALL_THROUGH`
<a id="insn-00bb0cb8"></a> `00bb0cb8` | `08 43 40 f9` | ldr x8,[x24, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0cbc"></a> `00bb0cbc` | `b9 42 40 f9` | ldr x25,[x21, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0cc0"></a> `00bb0cc0` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-00bb0cc4"></a> `00bb0cc4` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bb0cc8"></a> `00bb0cc8` | `01 03 00 54` | b.ne 0x00bb0d28 | `CONDITIONAL_JUMP`
<a id="insn-00bb0ccc"></a> `00bb0ccc` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb0cd0"></a> `00bb0cd0` | `aa 06 40 f9` | ldr x10,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0cd4"></a> `00bb0cd4` | `09 03 40 39` | ldrb w9,[x24] | `FALL_THROUGH`
<a id="insn-00bb0cd8"></a> `00bb0cd8` | `0b 07 40 f9` | ldr x11,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0cdc"></a> `00bb0cdc` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ce0"></a> `00bb0ce0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ce4"></a> `00bb0ce4` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ce8"></a> `00bb0ce8` | `93 01 8a 9a` | csel x19,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0cec"></a> `00bb0cec` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0cf0"></a> `00bb0cf0` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0cf4"></a> `00bb0cf4` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-00bb0cf8"></a> `00bb0cf8` | `62 32 94 9a` | csel x2,x19,x20,cc | `FALL_THROUGH`
<a id="insn-00bb0cfc"></a> `00bb0cfc` | `c2 01 00 b4` | cbz x2,0x00bb0d34 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d00"></a> `00bb0d00` | `0a 0b 40 f9` | ldr x10,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0d04"></a> `00bb0d04` | `ab 0a 40 f9` | ldr x11,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0d08"></a> `00bb0d08` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d0c"></a> `00bb0d0c` | `40 15 98 9a` | csinc x0,x10,x24,ne | `FALL_THROUGH`
<a id="insn-00bb0d10"></a> `00bb0d10` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d14"></a> `00bb0d14` | `61 15 95 9a` | csinc x1,x11,x21,ne | `FALL_THROUGH`
<a id="insn-00bb0d18"></a> `00bb0d18` | `e2 af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0d1c"></a> `00bb0d1c` | `c0 00 00 34` | cbz w0,0x00bb0d34 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d20"></a> `00bb0d20` | `60 00 f8 37` | tbnz w0,#0x1f,0x00bb0d2c | `CONDITIONAL_JUMP`
<a id="insn-00bb0d24"></a> `00bb0d24` | `06 00 00 14` | b 0x00bb0d3c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0d28"></a> `00bb0d28` | `a2 00 00 54` | b.cs 0x00bb0d3c | `CONDITIONAL_JUMP`
<a id="insn-00bb0d2c"></a> `00bb0d2c` | `fc 0f 40 f9` | ldr x28,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb0d30"></a> `00bb0d30` | `2f 00 00 14` | b 0x00bb0dec | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0d34"></a> `00bb0d34` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bb0d38"></a> `00bb0d38` | `a3 ff ff 54` | b.cc 0x00bb0d2c | `CONDITIONAL_JUMP`
<a id="insn-00bb0d3c"></a> `00bb0d3c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d40"></a> `00bb0d40` | `fa 2b 00 b9` | str w26,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0d44"></a> `00bb0d44` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00bb0d48"></a> `00bb0d48` | `80 0f 00 54` | b.eq 0x00bb0f38 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d4c"></a> `00bb0d4c` | `fc 07 40 f9` | ldr x28,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d50"></a> `00bb0d50` | `ba 06 00 91` | add x26,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d54"></a> `00bb0d54` | `07 00 00 14` | b 0x00bb0d70 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0d58"></a> `00bb0d58` | `9f 02 1b eb` | cmp x20,x27 | `FALL_THROUGH`
<a id="insn-00bb0d5c"></a> `00bb0d5c` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0d60"></a> `00bb0d60` | `e3 03 00 54` | b.cc 0x00bb0ddc | `CONDITIONAL_JUMP`
<a id="insn-00bb0d64"></a> `00bb0d64` | `9c 23 00 d1` | sub x28,x28,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0d68"></a> `00bb0d68` | `7f 03 1c eb` | cmp x27,x28 | `FALL_THROUGH`
<a id="insn-00bb0d6c"></a> `00bb0d6c` | `60 0e 00 54` | b.eq 0x00bb0f38 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d70"></a> `00bb0d70` | `93 03 40 f9` | ldr x19,[x28] | `FALL_THROUGH`
<a id="insn-00bb0d74"></a> `00bb0d74` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0d78"></a> `00bb0d78` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bb0d7c"></a> `00bb0d7c` | `21 ff ff 54` | b.ne 0x00bb0d60 | `CONDITIONAL_JUMP`
<a id="insn-00bb0d80"></a> `00bb0d80` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb0d84"></a> `00bb0d84` | `aa 06 40 f9` | ldr x10,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d88"></a> `00bb0d88` | `69 02 40 39` | ldrb w9,[x19] | `FALL_THROUGH`
<a id="insn-00bb0d8c"></a> `00bb0d8c` | `6b 06 40 f9` | ldr x11,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0d90"></a> `00bb0d90` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d94"></a> `00bb0d94` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d98"></a> `00bb0d98` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0d9c"></a> `00bb0d9c` | `9b 01 8a 9a` | csel x27,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0da0"></a> `00bb0da0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0da4"></a> `00bb0da4` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0da8"></a> `00bb0da8` | `7f 03 14 eb` | cmp x27,x20 | `FALL_THROUGH`
<a id="insn-00bb0dac"></a> `00bb0dac` | `62 33 94 9a` | csel x2,x27,x20,cc | `FALL_THROUGH`
<a id="insn-00bb0db0"></a> `00bb0db0` | `42 fd ff b4` | cbz x2,0x00bb0d58 | `CONDITIONAL_JUMP`
<a id="insn-00bb0db4"></a> `00bb0db4` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0db8"></a> `00bb0db8` | `ab 0a 40 f9` | ldr x11,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0dbc"></a> `00bb0dbc` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0dc0"></a> `00bb0dc0` | `40 15 93 9a` | csinc x0,x10,x19,ne | `FALL_THROUGH`
<a id="insn-00bb0dc4"></a> `00bb0dc4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0dc8"></a> `00bb0dc8` | `41 03 8b 9a` | csel x1,x26,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0dcc"></a> `00bb0dcc` | `b5 af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0dd0"></a> `00bb0dd0` | `40 fc ff 34` | cbz w0,0x00bb0d58 | `CONDITIONAL_JUMP`
<a id="insn-00bb0dd4"></a> `00bb0dd4` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0dd8"></a> `00bb0dd8` | `60 fc ff 36` | tbz w0,#0x1f,0x00bb0d64 | `CONDITIONAL_JUMP`
<a id="insn-00bb0ddc"></a> `00bb0ddc` | `fa 2b 40 b9` | ldr w26,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0de0"></a> `00bb0de0` | `73 03 00 f9` | str x19,[x27] | `FALL_THROUGH`
<a id="insn-00bb0de4"></a> `00bb0de4` | `98 03 00 f9` | str x24,[x28] | `FALL_THROUGH`
<a id="insn-00bb0de8"></a> `00bb0de8` | `5a 07 00 11` | add w26,w26,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0dec"></a> `00bb0dec` | `78 23 00 91` | add x24,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0df0"></a> `00bb0df0` | `f9 03 17 aa` | mov x25,x23 | `FALL_THROUGH`
<a id="insn-00bb0df4"></a> `00bb0df4` | `1f 03 1c eb` | cmp x24,x28 | `FALL_THROUGH`
<a id="insn-00bb0df8"></a> `00bb0df8` | `e2 0d 00 54` | b.cs 0x00bb0fb4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0dfc"></a> `00bb0dfc` | `fa 2b 00 b9` | str w26,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0e00"></a> `00bb0e00` | `3b 03 40 f9` | ldr x27,[x25] | `FALL_THROUGH`
<a id="insn-00bb0e04"></a> `00bb0e04` | `f6 03 19 aa` | mov x22,x25 | `FALL_THROUGH`
<a id="insn-00bb0e08"></a> `00bb0e08` | `79 43 40 f9` | ldr x25,[x27, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0e0c"></a> `00bb0e0c` | `7a 07 00 91` | add x26,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e10"></a> `00bb0e10` | `03 00 00 14` | b 0x00bb0e1c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0e14"></a> `00bb0e14` | `22 04 00 54` | b.cs 0x00bb0e98 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e18"></a> `00bb0e18` | `18 23 00 91` | add x24,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0e1c"></a> `00bb0e1c` | `15 03 40 f9` | ldr x21,[x24] | `FALL_THROUGH`
<a id="insn-00bb0e20"></a> `00bb0e20` | `a8 42 40 f9` | ldr x8,[x21, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0e24"></a> `00bb0e24` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bb0e28"></a> `00bb0e28` | `61 ff ff 54` | b.ne 0x00bb0e14 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e2c"></a> `00bb0e2c` | `68 03 40 39` | ldrb w8,[x27] | `FALL_THROUGH`
<a id="insn-00bb0e30"></a> `00bb0e30` | `6a 07 40 f9` | ldr x10,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0e34"></a> `00bb0e34` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bb0e38"></a> `00bb0e38` | `ab 06 40 f9` | ldr x11,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0e3c"></a> `00bb0e3c` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e40"></a> `00bb0e40` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e44"></a> `00bb0e44` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e48"></a> `00bb0e48` | `93 01 8a 9a` | csel x19,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0e4c"></a> `00bb0e4c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e50"></a> `00bb0e50` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0e54"></a> `00bb0e54` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-00bb0e58"></a> `00bb0e58` | `62 32 94 9a` | csel x2,x19,x20,cc | `FALL_THROUGH`
<a id="insn-00bb0e5c"></a> `00bb0e5c` | `62 01 00 b4` | cbz x2,0x00bb0e88 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e60"></a> `00bb0e60` | `aa 0a 40 f9` | ldr x10,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0e64"></a> `00bb0e64` | `6b 0b 40 f9` | ldr x11,[x27, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0e68"></a> `00bb0e68` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e6c"></a> `00bb0e6c` | `40 15 95 9a` | csinc x0,x10,x21,ne | `FALL_THROUGH`
<a id="insn-00bb0e70"></a> `00bb0e70` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0e74"></a> `00bb0e74` | `41 03 8b 9a` | csel x1,x26,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0e78"></a> `00bb0e78` | `8a af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0e7c"></a> `00bb0e7c` | `60 00 00 34` | cbz w0,0x00bb0e88 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e80"></a> `00bb0e80` | `c0 fc ff 37` | tbnz w0,#0x1f,0x00bb0e18 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e84"></a> `00bb0e84` | `05 00 00 14` | b 0x00bb0e98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0e88"></a> `00bb0e88` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bb0e8c"></a> `00bb0e8c` | `63 fc ff 54` | b.cc 0x00bb0e18 | `CONDITIONAL_JUMP`
<a id="insn-00bb0e90"></a> `00bb0e90` | `02 00 00 14` | b 0x00bb0e98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0e94"></a> `00bb0e94` | `c3 03 00 54` | b.cc 0x00bb0f0c | `CONDITIONAL_JUMP`
<a id="insn-00bb0e98"></a> `00bb0e98` | `93 8f 5f f8` | ldr x19,[x28, #-0x8]! | `FALL_THROUGH`
<a id="insn-00bb0e9c"></a> `00bb0e9c` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0ea0"></a> `00bb0ea0` | `1f 01 19 eb` | cmp x8,x25 | `FALL_THROUGH`
<a id="insn-00bb0ea4"></a> `00bb0ea4` | `81 ff ff 54` | b.ne 0x00bb0e94 | `CONDITIONAL_JUMP`
<a id="insn-00bb0ea8"></a> `00bb0ea8` | `68 03 40 39` | ldrb w8,[x27] | `FALL_THROUGH`
<a id="insn-00bb0eac"></a> `00bb0eac` | `6a 07 40 f9` | ldr x10,[x27, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0eb0"></a> `00bb0eb0` | `69 02 40 39` | ldrb w9,[x19] | `FALL_THROUGH`
<a id="insn-00bb0eb4"></a> `00bb0eb4` | `6b 06 40 f9` | ldr x11,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0eb8"></a> `00bb0eb8` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ebc"></a> `00bb0ebc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ec0"></a> `00bb0ec0` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ec4"></a> `00bb0ec4` | `94 01 8a 9a` | csel x20,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0ec8"></a> `00bb0ec8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ecc"></a> `00bb0ecc` | `b7 01 8b 9a` | csel x23,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0ed0"></a> `00bb0ed0` | `9f 02 17 eb` | cmp x20,x23 | `FALL_THROUGH`
<a id="insn-00bb0ed4"></a> `00bb0ed4` | `82 32 97 9a` | csel x2,x20,x23,cc | `FALL_THROUGH`
<a id="insn-00bb0ed8"></a> `00bb0ed8` | `62 01 00 b4` | cbz x2,0x00bb0f04 | `CONDITIONAL_JUMP`
<a id="insn-00bb0edc"></a> `00bb0edc` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0ee0"></a> `00bb0ee0` | `6b 0b 40 f9` | ldr x11,[x27, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0ee4"></a> `00bb0ee4` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ee8"></a> `00bb0ee8` | `40 15 93 9a` | csinc x0,x10,x19,ne | `FALL_THROUGH`
<a id="insn-00bb0eec"></a> `00bb0eec` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0ef0"></a> `00bb0ef0` | `41 03 8b 9a` | csel x1,x26,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0ef4"></a> `00bb0ef4` | `6b af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0ef8"></a> `00bb0ef8` | `60 00 00 34` | cbz w0,0x00bb0f04 | `CONDITIONAL_JUMP`
<a id="insn-00bb0efc"></a> `00bb0efc` | `e0 fc ff 36` | tbz w0,#0x1f,0x00bb0e98 | `CONDITIONAL_JUMP`
<a id="insn-00bb0f00"></a> `00bb0f00` | `03 00 00 14` | b 0x00bb0f0c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0f04"></a> `00bb0f04` | `ff 02 14 eb` | cmp x23,x20 | `FALL_THROUGH`
<a id="insn-00bb0f08"></a> `00bb0f08` | `82 fc ff 54` | b.cs 0x00bb0e98 | `CONDITIONAL_JUMP`
<a id="insn-00bb0f0c"></a> `00bb0f0c` | `1f 03 1c eb` | cmp x24,x28 | `FALL_THROUGH`
<a id="insn-00bb0f10"></a> `00bb0f10` | `a8 05 00 54` | b.hi 0x00bb0fc4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0f14"></a> `00bb0f14` | `e8 2b 40 b9` | ldr w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0f18"></a> `00bb0f18` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-00bb0f1c"></a> `00bb0f1c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00bb0f20"></a> `00bb0f20` | `13 87 00 f8` | str x19,[x24], #0x8 | `FALL_THROUGH`
<a id="insn-00bb0f24"></a> `00bb0f24` | `08 05 00 11` | add w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f28"></a> `00bb0f28` | `95 03 00 f9` | str x21,[x28] | `FALL_THROUGH`
<a id="insn-00bb0f2c"></a> `00bb0f2c` | `e8 2b 00 b9` | str w8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0f30"></a> `00bb0f30` | `99 03 96 9a` | csel x25,x28,x22,eq | `FALL_THROUGH`
<a id="insn-00bb0f34"></a> `00bb0f34` | `b3 ff ff 17` | b 0x00bb0e00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0f38"></a> `00bb0f38` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb0f3c"></a> `00bb0f3c` | `fa 03 16 aa` | mov x26,x22 | `FALL_THROUGH`
<a id="insn-00bb0f40"></a> `00bb0f40` | `17 01 40 f9` | ldr x23,[x8] | `FALL_THROUGH`
<a id="insn-00bb0f44"></a> `00bb0f44` | `e8 42 40 f9` | ldr x8,[x23, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0f48"></a> `00bb0f48` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bb0f4c"></a> `00bb0f4c` | `76 23 00 91` | add x22,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0f50"></a> `00bb0f50` | `01 0b 00 54` | b.ne 0x00bb10b0 | `CONDITIONAL_JUMP`
<a id="insn-00bb0f54"></a> `00bb0f54` | `e8 02 40 39` | ldrb w8,[x23] | `FALL_THROUGH`
<a id="insn-00bb0f58"></a> `00bb0f58` | `ea 06 40 f9` | ldr x10,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0f5c"></a> `00bb0f5c` | `09 03 40 39` | ldrb w9,[x24] | `FALL_THROUGH`
<a id="insn-00bb0f60"></a> `00bb0f60` | `0b 07 40 f9` | ldr x11,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0f64"></a> `00bb0f64` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f68"></a> `00bb0f68` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f6c"></a> `00bb0f6c` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f70"></a> `00bb0f70` | `93 01 8a 9a` | csel x19,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb0f74"></a> `00bb0f74` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f78"></a> `00bb0f78` | `fc 0b 40 f9` | ldr x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0f7c"></a> `00bb0f7c` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb0f80"></a> `00bb0f80` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-00bb0f84"></a> `00bb0f84` | `62 32 94 9a` | csel x2,x19,x20,cc | `FALL_THROUGH`
<a id="insn-00bb0f88"></a> `00bb0f88` | `02 0a 00 b4` | cbz x2,0x00bb10c8 | `CONDITIONAL_JUMP`
<a id="insn-00bb0f8c"></a> `00bb0f8c` | `0a 0b 40 f9` | ldr x10,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0f90"></a> `00bb0f90` | `eb 0a 40 f9` | ldr x11,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0f94"></a> `00bb0f94` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0f98"></a> `00bb0f98` | `40 15 98 9a` | csinc x0,x10,x24,ne | `FALL_THROUGH`
<a id="insn-00bb0f9c"></a> `00bb0f9c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0fa0"></a> `00bb0fa0` | `61 15 97 9a` | csinc x1,x11,x23,ne | `FALL_THROUGH`
<a id="insn-00bb0fa4"></a> `00bb0fa4` | `3f af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0fa8"></a> `00bb0fa8` | `00 09 00 34` | cbz w0,0x00bb10c8 | `CONDITIONAL_JUMP`
<a id="insn-00bb0fac"></a> `00bb0fac` | `20 09 f8 36` | tbz w0,#0x1f,0x00bb10d0 | `CONDITIONAL_JUMP`
<a id="insn-00bb0fb0"></a> `00bb0fb0` | `70 00 00 14` | b 0x00bb1170 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0fb4"></a> `00bb0fb4` | `fc 0b 40 f9` | ldr x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0fb8"></a> `00bb0fb8` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00bb0fbc"></a> `00bb0fbc` | `01 01 00 54` | b.ne 0x00bb0fdc | `CONDITIONAL_JUMP`
<a id="insn-00bb0fc0"></a> `00bb0fc0` | `28 00 00 14` | b 0x00bb1060 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0fc4"></a> `00bb0fc4` | `fc 0b 40 f9` | ldr x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0fc8"></a> `00bb0fc8` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0fcc"></a> `00bb0fcc` | `fa 2b 40 b9` | ldr w26,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0fd0"></a> `00bb0fd0` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-00bb0fd4"></a> `00bb0fd4` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00bb0fd8"></a> `00bb0fd8` | `40 04 00 54` | b.eq 0x00bb1060 | `CONDITIONAL_JUMP`
<a id="insn-00bb0fdc"></a> `00bb0fdc` | `33 03 40 f9` | ldr x19,[x25] | `FALL_THROUGH`
<a id="insn-00bb0fe0"></a> `00bb0fe0` | `15 03 40 f9` | ldr x21,[x24] | `FALL_THROUGH`
<a id="insn-00bb0fe4"></a> `00bb0fe4` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0fe8"></a> `00bb0fe8` | `a9 42 40 f9` | ldr x9,[x21, #0x80] | `FALL_THROUGH`
<a id="insn-00bb0fec"></a> `00bb0fec` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb0ff0"></a> `00bb0ff0` | `01 03 00 54` | b.ne 0x00bb1050 | `CONDITIONAL_JUMP`
<a id="insn-00bb0ff4"></a> `00bb0ff4` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb0ff8"></a> `00bb0ff8` | `aa 06 40 f9` | ldr x10,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0ffc"></a> `00bb0ffc` | `69 02 40 39` | ldrb w9,[x19] | `FALL_THROUGH`
<a id="insn-00bb1000"></a> `00bb1000` | `6b 06 40 f9` | ldr x11,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1004"></a> `00bb1004` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1008"></a> `00bb1008` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb100c"></a> `00bb100c` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1010"></a> `00bb1010` | `94 01 8a 9a` | csel x20,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1014"></a> `00bb1014` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1018"></a> `00bb1018` | `b7 01 8b 9a` | csel x23,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb101c"></a> `00bb101c` | `9f 02 17 eb` | cmp x20,x23 | `FALL_THROUGH`
<a id="insn-00bb1020"></a> `00bb1020` | `82 32 97 9a` | csel x2,x20,x23,cc | `FALL_THROUGH`
<a id="insn-00bb1024"></a> `00bb1024` | `c2 04 00 b4` | cbz x2,0x00bb10bc | `CONDITIONAL_JUMP`
<a id="insn-00bb1028"></a> `00bb1028` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb102c"></a> `00bb102c` | `ab 0a 40 f9` | ldr x11,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb1030"></a> `00bb1030` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1034"></a> `00bb1034` | `40 15 93 9a` | csinc x0,x10,x19,ne | `FALL_THROUGH`
<a id="insn-00bb1038"></a> `00bb1038` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb103c"></a> `00bb103c` | `61 15 95 9a` | csinc x1,x11,x21,ne | `FALL_THROUGH`
<a id="insn-00bb1040"></a> `00bb1040` | `18 af 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1044"></a> `00bb1044` | `c0 03 00 34` | cbz w0,0x00bb10bc | `CONDITIONAL_JUMP`
<a id="insn-00bb1048"></a> `00bb1048` | `60 00 f8 37` | tbnz w0,#0x1f,0x00bb1054 | `CONDITIONAL_JUMP`
<a id="insn-00bb104c"></a> `00bb104c` | `05 00 00 14` | b 0x00bb1060 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1050"></a> `00bb1050` | `82 00 00 54` | b.cs 0x00bb1060 | `CONDITIONAL_JUMP`
<a id="insn-00bb1054"></a> `00bb1054` | `5a 07 00 11` | add w26,w26,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1058"></a> `00bb1058` | `13 03 00 f9` | str x19,[x24] | `FALL_THROUGH`
<a id="insn-00bb105c"></a> `00bb105c` | `35 03 00 f9` | str x21,[x25] | `FALL_THROUGH`
<a id="insn-00bb1060"></a> `00bb1060` | `7a 01 00 35` | cbnz w26,0x00bb108c | `CONDITIONAL_JUMP`
<a id="insn-00bb1064"></a> `00bb1064` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb1068"></a> `00bb1068` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bb106c"></a> `00bb106c` | `32 03 00 94` | bl 0x00bb1d34 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1070"></a> `00bb1070` | `16 23 00 91` | add x22,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1074"></a> `00bb1074` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bb1078"></a> `00bb1078` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bb107c"></a> `00bb107c` | `e1 03 1c aa` | mov x1,x28 | `FALL_THROUGH`
<a id="insn-00bb1080"></a> `00bb1080` | `2d 03 00 94` | bl 0x00bb1d34 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1084"></a> `00bb1084` | `80 11 00 37` | tbnz w0,#0x0,0x00bb12b4 | `CONDITIONAL_JUMP`
<a id="insn-00bb1088"></a> `00bb1088` | `17 dd 07 37` | tbnz w23,#0x0,0x00bb0c28 | `CONDITIONAL_JUMP`
<a id="insn-00bb108c"></a> `00bb108c` | `08 03 1b cb` | sub x8,x24,x27 | `FALL_THROUGH`
<a id="insn-00bb1090"></a> `00bb1090` | `89 03 18 cb` | sub x9,x28,x24 | `FALL_THROUGH`
<a id="insn-00bb1094"></a> `00bb1094` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb1098"></a> `00bb1098` | `4a 10 00 54` | b.ge 0x00bb12a0 | `CONDITIONAL_JUMP`
<a id="insn-00bb109c"></a> `00bb109c` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb10a0"></a> `00bb10a0` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bb10a4"></a> `00bb10a4` | `d2 fe ff 97` | bl 0x00bb0bec | `UNCONDITIONAL_CALL`
<a id="insn-00bb10a8"></a> `00bb10a8` | `16 23 00 91` | add x22,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00bb10ac"></a> `00bb10ac` | `df fe ff 17` | b 0x00bb0c28 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb10b0"></a> `00bb10b0` | `fc 0b 40 f9` | ldr x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb10b4"></a> `00bb10b4` | `e2 00 00 54` | b.cs 0x00bb10d0 | `CONDITIONAL_JUMP`
<a id="insn-00bb10b8"></a> `00bb10b8` | `2e 00 00 14` | b 0x00bb1170 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb10bc"></a> `00bb10bc` | `ff 02 14 eb` | cmp x23,x20 | `FALL_THROUGH`
<a id="insn-00bb10c0"></a> `00bb10c0` | `a3 fc ff 54` | b.cc 0x00bb1054 | `CONDITIONAL_JUMP`
<a id="insn-00bb10c4"></a> `00bb10c4` | `e7 ff ff 17` | b 0x00bb1060 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb10c8"></a> `00bb10c8` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bb10cc"></a> `00bb10cc` | `23 05 00 54` | b.cc 0x00bb1170 | `CONDITIONAL_JUMP`
<a id="insn-00bb10d0"></a> `00bb10d0` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb10d4"></a> `00bb10d4` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bb10d8"></a> `00bb10d8` | `40 25 00 54` | b.eq 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb10dc"></a> `00bb10dc` | `15 07 00 91` | add x21,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00bb10e0"></a> `00bb10e0` | `76 43 00 91` | add x22,x27,#0x10 | `FALL_THROUGH`
<a id="insn-00bb10e4"></a> `00bb10e4` | `06 00 00 14` | b 0x00bb10fc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb10e8"></a> `00bb10e8` | `9f 02 19 eb` | cmp x20,x25 | `FALL_THROUGH`
<a id="insn-00bb10ec"></a> `00bb10ec` | `c3 03 00 54` | b.cc 0x00bb1164 | `CONDITIONAL_JUMP`
<a id="insn-00bb10f0"></a> `00bb10f0` | `d6 22 00 91` | add x22,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00bb10f4"></a> `00bb10f4` | `9f 03 16 eb` | cmp x28,x22 | `FALL_THROUGH`
<a id="insn-00bb10f8"></a> `00bb10f8` | `40 24 00 54` | b.eq 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb10fc"></a> `00bb10fc` | `d3 82 5f f8` | ldur x19,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00bb1100"></a> `00bb1100` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb1104"></a> `00bb1104` | `5f 03 08 eb` | cmp x26,x8 | `FALL_THROUGH`
<a id="insn-00bb1108"></a> `00bb1108` | `21 ff ff 54` | b.ne 0x00bb10ec | `CONDITIONAL_JUMP`
<a id="insn-00bb110c"></a> `00bb110c` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb1110"></a> `00bb1110` | `6a 06 40 f9` | ldr x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1114"></a> `00bb1114` | `09 03 40 39` | ldrb w9,[x24] | `FALL_THROUGH`
<a id="insn-00bb1118"></a> `00bb1118` | `0b 07 40 f9` | ldr x11,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bb111c"></a> `00bb111c` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1120"></a> `00bb1120` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1124"></a> `00bb1124` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1128"></a> `00bb1128` | `99 01 8a 9a` | csel x25,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb112c"></a> `00bb112c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1130"></a> `00bb1130` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb1134"></a> `00bb1134` | `3f 03 14 eb` | cmp x25,x20 | `FALL_THROUGH`
<a id="insn-00bb1138"></a> `00bb1138` | `22 33 94 9a` | csel x2,x25,x20,cc | `FALL_THROUGH`
<a id="insn-00bb113c"></a> `00bb113c` | `62 fd ff b4` | cbz x2,0x00bb10e8 | `CONDITIONAL_JUMP`
<a id="insn-00bb1140"></a> `00bb1140` | `0a 0b 40 f9` | ldr x10,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bb1144"></a> `00bb1144` | `6b 0a 40 f9` | ldr x11,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb1148"></a> `00bb1148` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb114c"></a> `00bb114c` | `a0 02 8a 9a` | csel x0,x21,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1150"></a> `00bb1150` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1154"></a> `00bb1154` | `61 15 93 9a` | csinc x1,x11,x19,ne | `FALL_THROUGH`
<a id="insn-00bb1158"></a> `00bb1158` | `d2 ae 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb115c"></a> `00bb115c` | `60 fc ff 34` | cbz w0,0x00bb10e8 | `CONDITIONAL_JUMP`
<a id="insn-00bb1160"></a> `00bb1160` | `80 fc ff 36` | tbz w0,#0x1f,0x00bb10f0 | `CONDITIONAL_JUMP`
<a id="insn-00bb1164"></a> `00bb1164` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb1168"></a> `00bb1168` | `d7 82 1f f8` | stur x23,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00bb116c"></a> `00bb116c` | `13 01 00 f9` | str x19,[x8] | `FALL_THROUGH`
<a id="insn-00bb1170"></a> `00bb1170` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb1174"></a> `00bb1174` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bb1178"></a> `00bb1178` | `40 20 00 54` | b.eq 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb117c"></a> `00bb117c` | `f7 0f 40 f9` | ldr x23,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb1180"></a> `00bb1180` | `78 03 40 f9` | ldr x24,[x27] | `FALL_THROUGH`
<a id="insn-00bb1184"></a> `00bb1184` | `1b 43 40 f9` | ldr x27,[x24, #0x80] | `FALL_THROUGH`
<a id="insn-00bb1188"></a> `00bb1188` | `19 07 00 91` | add x25,x24,#0x1 | `FALL_THROUGH`
<a id="insn-00bb118c"></a> `00bb118c` | `03 00 00 14` | b 0x00bb1198 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1190"></a> `00bb1190` | `23 04 00 54` | b.cc 0x00bb1214 | `CONDITIONAL_JUMP`
<a id="insn-00bb1194"></a> `00bb1194` | `d6 22 00 91` | add x22,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1198"></a> `00bb1198` | `d5 02 40 f9` | ldr x21,[x22] | `FALL_THROUGH`
<a id="insn-00bb119c"></a> `00bb119c` | `a8 42 40 f9` | ldr x8,[x21, #0x80] | `FALL_THROUGH`
<a id="insn-00bb11a0"></a> `00bb11a0` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00bb11a4"></a> `00bb11a4` | `61 ff ff 54` | b.ne 0x00bb1190 | `CONDITIONAL_JUMP`
<a id="insn-00bb11a8"></a> `00bb11a8` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb11ac"></a> `00bb11ac` | `aa 06 40 f9` | ldr x10,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb11b0"></a> `00bb11b0` | `09 03 40 39` | ldrb w9,[x24] | `FALL_THROUGH`
<a id="insn-00bb11b4"></a> `00bb11b4` | `0b 07 40 f9` | ldr x11,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bb11b8"></a> `00bb11b8` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11bc"></a> `00bb11bc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11c0"></a> `00bb11c0` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11c4"></a> `00bb11c4` | `93 01 8a 9a` | csel x19,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb11c8"></a> `00bb11c8` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11cc"></a> `00bb11cc` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb11d0"></a> `00bb11d0` | `7f 02 14 eb` | cmp x19,x20 | `FALL_THROUGH`
<a id="insn-00bb11d4"></a> `00bb11d4` | `62 32 94 9a` | csel x2,x19,x20,cc | `FALL_THROUGH`
<a id="insn-00bb11d8"></a> `00bb11d8` | `62 01 00 b4` | cbz x2,0x00bb1204 | `CONDITIONAL_JUMP`
<a id="insn-00bb11dc"></a> `00bb11dc` | `0a 0b 40 f9` | ldr x10,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bb11e0"></a> `00bb11e0` | `ab 0a 40 f9` | ldr x11,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb11e4"></a> `00bb11e4` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11e8"></a> `00bb11e8` | `20 03 8a 9a` | csel x0,x25,x10,eq | `FALL_THROUGH`
<a id="insn-00bb11ec"></a> `00bb11ec` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb11f0"></a> `00bb11f0` | `61 15 95 9a` | csinc x1,x11,x21,ne | `FALL_THROUGH`
<a id="insn-00bb11f4"></a> `00bb11f4` | `ab ae 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb11f8"></a> `00bb11f8` | `60 00 00 34` | cbz w0,0x00bb1204 | `CONDITIONAL_JUMP`
<a id="insn-00bb11fc"></a> `00bb11fc` | `c0 fc ff 36` | tbz w0,#0x1f,0x00bb1194 | `CONDITIONAL_JUMP`
<a id="insn-00bb1200"></a> `00bb1200` | `05 00 00 14` | b 0x00bb1214 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1204"></a> `00bb1204` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00bb1208"></a> `00bb1208` | `62 fc ff 54` | b.cs 0x00bb1194 | `CONDITIONAL_JUMP`
<a id="insn-00bb120c"></a> `00bb120c` | `02 00 00 14` | b 0x00bb1214 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1210"></a> `00bb1210` | `c2 03 00 54` | b.cs 0x00bb1288 | `CONDITIONAL_JUMP`
<a id="insn-00bb1214"></a> `00bb1214` | `f3 8e 5f f8` | ldr x19,[x23, #-0x8]! | `FALL_THROUGH`
<a id="insn-00bb1218"></a> `00bb1218` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb121c"></a> `00bb121c` | `7f 03 08 eb` | cmp x27,x8 | `FALL_THROUGH`
<a id="insn-00bb1220"></a> `00bb1220` | `81 ff ff 54` | b.ne 0x00bb1210 | `CONDITIONAL_JUMP`
<a id="insn-00bb1224"></a> `00bb1224` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb1228"></a> `00bb1228` | `6a 06 40 f9` | ldr x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb122c"></a> `00bb122c` | `09 03 40 39` | ldrb w9,[x24] | `FALL_THROUGH`
<a id="insn-00bb1230"></a> `00bb1230` | `0b 07 40 f9` | ldr x11,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1234"></a> `00bb1234` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1238"></a> `00bb1238` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb123c"></a> `00bb123c` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1240"></a> `00bb1240` | `9a 01 8a 9a` | csel x26,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1244"></a> `00bb1244` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1248"></a> `00bb1248` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb124c"></a> `00bb124c` | `5f 03 14 eb` | cmp x26,x20 | `FALL_THROUGH`
<a id="insn-00bb1250"></a> `00bb1250` | `42 33 94 9a` | csel x2,x26,x20,cc | `FALL_THROUGH`
<a id="insn-00bb1254"></a> `00bb1254` | `62 01 00 b4` | cbz x2,0x00bb1280 | `CONDITIONAL_JUMP`
<a id="insn-00bb1258"></a> `00bb1258` | `0a 0b 40 f9` | ldr x10,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00bb125c"></a> `00bb125c` | `6b 0a 40 f9` | ldr x11,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb1260"></a> `00bb1260` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1264"></a> `00bb1264` | `20 03 8a 9a` | csel x0,x25,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1268"></a> `00bb1268` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb126c"></a> `00bb126c` | `61 15 93 9a` | csinc x1,x11,x19,ne | `FALL_THROUGH`
<a id="insn-00bb1270"></a> `00bb1270` | `8c ae 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1274"></a> `00bb1274` | `60 00 00 34` | cbz w0,0x00bb1280 | `CONDITIONAL_JUMP`
<a id="insn-00bb1278"></a> `00bb1278` | `e0 fc ff 37` | tbnz w0,#0x1f,0x00bb1214 | `CONDITIONAL_JUMP`
<a id="insn-00bb127c"></a> `00bb127c` | `03 00 00 14` | b 0x00bb1288 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1280"></a> `00bb1280` | `9f 02 1a eb` | cmp x20,x26 | `FALL_THROUGH`
<a id="insn-00bb1284"></a> `00bb1284` | `83 fc ff 54` | b.cc 0x00bb1214 | `CONDITIONAL_JUMP`
<a id="insn-00bb1288"></a> `00bb1288` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00bb128c"></a> `00bb128c` | `e2 cc ff 54` | b.cs 0x00bb0c28 | `CONDITIONAL_JUMP`
<a id="insn-00bb1290"></a> `00bb1290` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb1294"></a> `00bb1294` | `d3 86 00 f8` | str x19,[x22], #0x8 | `FALL_THROUGH`
<a id="insn-00bb1298"></a> `00bb1298` | `f5 02 00 f9` | str x21,[x23] | `FALL_THROUGH`
<a id="insn-00bb129c"></a> `00bb129c` | `b9 ff ff 17` | b 0x00bb1180 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb12a0"></a> `00bb12a0` | `00 23 00 91` | add x0,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00bb12a4"></a> `00bb12a4` | `e1 03 1c aa` | mov x1,x28 | `FALL_THROUGH`
<a id="insn-00bb12a8"></a> `00bb12a8` | `51 fe ff 97` | bl 0x00bb0bec | `UNCONDITIONAL_CALL`
<a id="insn-00bb12ac"></a> `00bb12ac` | `fc 03 18 aa` | mov x28,x24 | `FALL_THROUGH`
<a id="insn-00bb12b0"></a> `00bb12b0` | `59 fe ff 17` | b 0x00bb0c14 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb12b4"></a> `00bb12b4` | `fc 03 18 aa` | mov x28,x24 | `FALL_THROUGH`
<a id="insn-00bb12b8"></a> `00bb12b8` | `f7 ca 07 36` | tbz w23,#0x0,0x00bb0c14 | `CONDITIONAL_JUMP`
<a id="insn-00bb12bc"></a> `00bb12bc` | `b1 00 00 14` | b 0x00bb1580 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb12c0"></a> `00bb12c0` | `e9 ba ff d0` | adrp x9,0x30f000 | `FALL_THROUGH`
<a id="insn-00bb12c4"></a> `00bb12c4` | `29 61 1f 91` | add x9,x9,#0x7d8 | `FALL_THROUGH`
<a id="insn-00bb12c8"></a> `00bb12c8` | `8a 00 00 10` | adr x10,0xbb12d8 | `FALL_THROUGH`
<a id="insn-00bb12cc"></a> `00bb12cc` | `2b 69 68 38` | ldrb w11,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb12d0"></a> `00bb12d0` | `4a 09 0b 8b` | add x10,x10,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bb12d4"></a> `00bb12d4` | `40 01 1f d6` | br x10 | `COMPUTED_JUMP`
<a id="insn-00bb12d8"></a> `00bb12d8` | `93 83 5f f8` | ldur x19,[x28, #-0x8] | `FALL_THROUGH`
<a id="insn-00bb12dc"></a> `00bb12dc` | `75 03 40 f9` | ldr x21,[x27] | `FALL_THROUGH`
<a id="insn-00bb12e0"></a> `00bb12e0` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb12e4"></a> `00bb12e4` | `a9 42 40 f9` | ldr x9,[x21, #0x80] | `FALL_THROUGH`
<a id="insn-00bb12e8"></a> `00bb12e8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb12ec"></a> `00bb12ec` | `41 14 00 54` | b.ne 0x00bb1574 | `CONDITIONAL_JUMP`
<a id="insn-00bb12f0"></a> `00bb12f0` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bb12f4"></a> `00bb12f4` | `aa 06 40 f9` | ldr x10,[x21, #0x8] | `FALL_THROUGH`
<a id="insn-00bb12f8"></a> `00bb12f8` | `69 02 40 39` | ldrb w9,[x19] | `FALL_THROUGH`
<a id="insn-00bb12fc"></a> `00bb12fc` | `6b 06 40 f9` | ldr x11,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1300"></a> `00bb1300` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1304"></a> `00bb1304` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1308"></a> `00bb1308` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb130c"></a> `00bb130c` | `96 01 8a 9a` | csel x22,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1310"></a> `00bb1310` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1314"></a> `00bb1314` | `b4 01 8b 9a` | csel x20,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb1318"></a> `00bb1318` | `df 02 14 eb` | cmp x22,x20 | `FALL_THROUGH`
<a id="insn-00bb131c"></a> `00bb131c` | `c2 32 94 9a` | csel x2,x22,x20,cc | `FALL_THROUGH`
<a id="insn-00bb1320"></a> `00bb1320` | `82 12 00 b4` | cbz x2,0x00bb1570 | `CONDITIONAL_JUMP`
<a id="insn-00bb1324"></a> `00bb1324` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb1328"></a> `00bb1328` | `ab 0a 40 f9` | ldr x11,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bb132c"></a> `00bb132c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1330"></a> `00bb1330` | `40 15 93 9a` | csinc x0,x10,x19,ne | `FALL_THROUGH`
<a id="insn-00bb1334"></a> `00bb1334` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1338"></a> `00bb1338` | `61 15 95 9a` | csinc x1,x11,x21,ne | `FALL_THROUGH`
<a id="insn-00bb133c"></a> `00bb133c` | `59 ae 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1340"></a> `00bb1340` | `80 11 00 34` | cbz w0,0x00bb1570 | `CONDITIONAL_JUMP`
<a id="insn-00bb1344"></a> `00bb1344` | `a0 11 f8 37` | tbnz w0,#0x1f,0x00bb1578 | `CONDITIONAL_JUMP`
<a id="insn-00bb1348"></a> `00bb1348` | `8e 00 00 14` | b 0x00bb1580 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb134c"></a> `00bb134c` | `75 43 00 91` | add x21,x27,#0x10 | `FALL_THROUGH`
<a id="insn-00bb1350"></a> `00bb1350` | `61 23 00 91` | add x1,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1354"></a> `00bb1354` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb1358"></a> `00bb1358` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bb135c"></a> `00bb135c` | `91 00 00 94` | bl 0x00bb15a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1360"></a> `00bb1360` | `68 63 00 91` | add x8,x27,#0x18 | `FALL_THROUGH`
<a id="insn-00bb1364"></a> `00bb1364` | `1f 01 1c eb` | cmp x8,x28 | `FALL_THROUGH`
<a id="insn-00bb1368"></a> `00bb1368` | `c0 10 00 54` | b.eq 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb136c"></a> `00bb136c` | `f6 03 1f aa` | mov x22,xzr | `FALL_THROUGH`
<a id="insn-00bb1370"></a> `00bb1370` | `08 00 00 14` | b 0x00bb1390 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1374"></a> `00bb1374` | `f8 03 1b aa` | mov x24,x27 | `FALL_THROUGH`
<a id="insn-00bb1378"></a> `00bb1378` | `fc 0b 40 f9` | ldr x28,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb137c"></a> `00bb137c` | `17 03 00 f9` | str x23,[x24] | `FALL_THROUGH`
<a id="insn-00bb1380"></a> `00bb1380` | `a8 22 00 91` | add x8,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1384"></a> `00bb1384` | `1f 01 1c eb` | cmp x8,x28 | `FALL_THROUGH`
<a id="insn-00bb1388"></a> `00bb1388` | `d6 22 00 91` | add x22,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00bb138c"></a> `00bb138c` | `a0 0f 00 54` | b.eq 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb1390"></a> `00bb1390` | `f8 03 15 aa` | mov x24,x21 | `FALL_THROUGH`
<a id="insn-00bb1394"></a> `00bb1394` | `17 01 40 f9` | ldr x23,[x8] | `FALL_THROUGH`
<a id="insn-00bb1398"></a> `00bb1398` | `13 03 40 f9` | ldr x19,[x24] | `FALL_THROUGH`
<a id="insn-00bb139c"></a> `00bb139c` | `f5 03 08 aa` | mov x21,x8 | `FALL_THROUGH`
<a id="insn-00bb13a0"></a> `00bb13a0` | `f9 42 40 f9` | ldr x25,[x23, #0x80] | `FALL_THROUGH`
<a id="insn-00bb13a4"></a> `00bb13a4` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb13a8"></a> `00bb13a8` | `3f 03 08 eb` | cmp x25,x8 | `FALL_THROUGH`
<a id="insn-00bb13ac"></a> `00bb13ac` | `01 03 00 54` | b.ne 0x00bb140c | `CONDITIONAL_JUMP`
<a id="insn-00bb13b0"></a> `00bb13b0` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb13b4"></a> `00bb13b4` | `6a 06 40 f9` | ldr x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb13b8"></a> `00bb13b8` | `e9 02 40 39` | ldrb w9,[x23] | `FALL_THROUGH`
<a id="insn-00bb13bc"></a> `00bb13bc` | `eb 06 40 f9` | ldr x11,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00bb13c0"></a> `00bb13c0` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13c4"></a> `00bb13c4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13c8"></a> `00bb13c8` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13cc"></a> `00bb13cc` | `94 01 8a 9a` | csel x20,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb13d0"></a> `00bb13d0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13d4"></a> `00bb13d4` | `ba 01 8b 9a` | csel x26,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb13d8"></a> `00bb13d8` | `9f 02 1a eb` | cmp x20,x26 | `FALL_THROUGH`
<a id="insn-00bb13dc"></a> `00bb13dc` | `82 32 9a 9a` | csel x2,x20,x26,cc | `FALL_THROUGH`
<a id="insn-00bb13e0"></a> `00bb13e0` | `a2 01 00 b4` | cbz x2,0x00bb1414 | `CONDITIONAL_JUMP`
<a id="insn-00bb13e4"></a> `00bb13e4` | `ea 0a 40 f9` | ldr x10,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00bb13e8"></a> `00bb13e8` | `6b 0a 40 f9` | ldr x11,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb13ec"></a> `00bb13ec` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13f0"></a> `00bb13f0` | `40 15 97 9a` | csinc x0,x10,x23,ne | `FALL_THROUGH`
<a id="insn-00bb13f4"></a> `00bb13f4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb13f8"></a> `00bb13f8` | `61 15 93 9a` | csinc x1,x11,x19,ne | `FALL_THROUGH`
<a id="insn-00bb13fc"></a> `00bb13fc` | `29 ae 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb1400"></a> `00bb1400` | `a0 00 00 34` | cbz w0,0x00bb1414 | `CONDITIONAL_JUMP`
<a id="insn-00bb1404"></a> `00bb1404` | `e0 fb ff 36` | tbz w0,#0x1f,0x00bb1380 | `CONDITIONAL_JUMP`
<a id="insn-00bb1408"></a> `00bb1408` | `05 00 00 14` | b 0x00bb141c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb140c"></a> `00bb140c` | `a2 fb ff 54` | b.cs 0x00bb1380 | `CONDITIONAL_JUMP`
<a id="insn-00bb1410"></a> `00bb1410` | `03 00 00 14` | b 0x00bb141c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1414"></a> `00bb1414` | `5f 03 14 eb` | cmp x26,x20 | `FALL_THROUGH`
<a id="insn-00bb1418"></a> `00bb1418` | `42 fb ff 54` | b.cs 0x00bb1380 | `CONDITIONAL_JUMP`
<a id="insn-00bb141c"></a> `00bb141c` | `1f 03 1b eb` | cmp x24,x27 | `FALL_THROUGH`
<a id="insn-00bb1420"></a> `00bb1420` | `b3 02 00 f9` | str x19,[x21] | `FALL_THROUGH`
<a id="insn-00bb1424"></a> `00bb1424` | `c0 fa ff 54` | b.eq 0x00bb137c | `CONDITIONAL_JUMP`
<a id="insn-00bb1428"></a> `00bb1428` | `e8 06 00 91` | add x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bb142c"></a> `00bb142c` | `fa 03 16 aa` | mov x26,x22 | `FALL_THROUGH`
<a id="insn-00bb1430"></a> `00bb1430` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb1434"></a> `00bb1434` | `07 00 00 14` | b 0x00bb1450 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb1438"></a> `00bb1438` | `02 fa ff 54` | b.cs 0x00bb1378 | `CONDITIONAL_JUMP`
<a id="insn-00bb143c"></a> `00bb143c` | `5a 23 00 d1` | sub x26,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1440"></a> `00bb1440` | `18 23 00 d1` | sub x24,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1444"></a> `00bb1444` | `5f 43 00 b1` | cmn x26,#0x10 | `FALL_THROUGH`
<a id="insn-00bb1448"></a> `00bb1448` | `93 0b 00 f9` | str x19,[x28, #0x10] | `FALL_THROUGH`
<a id="insn-00bb144c"></a> `00bb144c` | `40 f9 ff 54` | b.eq 0x00bb1374 | `CONDITIONAL_JUMP`
<a id="insn-00bb1450"></a> `00bb1450` | `7c 03 1a 8b` | add x28,x27,x26 | `FALL_THROUGH`
<a id="insn-00bb1454"></a> `00bb1454` | `93 07 40 f9` | ldr x19,[x28, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1458"></a> `00bb1458` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb145c"></a> `00bb145c` | `3f 03 08 eb` | cmp x25,x8 | `FALL_THROUGH`
<a id="insn-00bb1460"></a> `00bb1460` | `c1 fe ff 54` | b.ne 0x00bb1438 | `CONDITIONAL_JUMP`
<a id="insn-00bb1464"></a> `00bb1464` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb1468"></a> `00bb1468` | `6a 06 40 f9` | ldr x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bb146c"></a> `00bb146c` | `e9 02 40 39` | ldrb w9,[x23] | `FALL_THROUGH`
<a id="insn-00bb1470"></a> `00bb1470` | `eb 06 40 f9` | ldr x11,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-00bb1474"></a> `00bb1474` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1478"></a> `00bb1478` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb147c"></a> `00bb147c` | `2d fd 41 d3` | lsr x13,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1480"></a> `00bb1480` | `94 01 8a 9a` | csel x20,x12,x10,eq | `FALL_THROUGH`
<a id="insn-00bb1484"></a> `00bb1484` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb1488"></a> `00bb1488` | `bb 01 8b 9a` | csel x27,x13,x11,eq | `FALL_THROUGH`
<a id="insn-00bb148c"></a> `00bb148c` | `9f 02 1b eb` | cmp x20,x27 | `FALL_THROUGH`
<a id="insn-00bb1490"></a> `00bb1490` | `82 32 9b 9a` | csel x2,x20,x27,cc | `FALL_THROUGH`
<a id="insn-00bb1494"></a> `00bb1494` | `a2 01 00 b4` | cbz x2,0x00bb14c8 | `CONDITIONAL_JUMP`
<a id="insn-00bb1498"></a> `00bb1498` | `ea 0a 40 f9` | ldr x10,[x23, #0x10] | `FALL_THROUGH`
<a id="insn-00bb149c"></a> `00bb149c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bb14a0"></a> `00bb14a0` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bb14a4"></a> `00bb14a4` | `6b 0a 40 f9` | ldr x11,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb14a8"></a> `00bb14a8` | `20 01 8a 9a` | csel x0,x9,x10,eq | `FALL_THROUGH`
<a id="insn-00bb14ac"></a> `00bb14ac` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb14b0"></a> `00bb14b0` | `61 15 93 9a` | csinc x1,x11,x19,ne | `FALL_THROUGH`
<a id="insn-00bb14b4"></a> `00bb14b4` | `fb ad 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb14b8"></a> `00bb14b8` | `80 00 00 34` | cbz w0,0x00bb14c8 | `CONDITIONAL_JUMP`
<a id="insn-00bb14bc"></a> `00bb14bc` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb14c0"></a> `00bb14c0` | `e0 fb ff 37` | tbnz w0,#0x1f,0x00bb143c | `CONDITIONAL_JUMP`
<a id="insn-00bb14c4"></a> `00bb14c4` | `ad ff ff 17` | b 0x00bb1378 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb14c8"></a> `00bb14c8` | `7f 03 14 eb` | cmp x27,x20 | `FALL_THROUGH`
<a id="insn-00bb14cc"></a> `00bb14cc` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb14d0"></a> `00bb14d0` | `63 fb ff 54` | b.cc 0x00bb143c | `CONDITIONAL_JUMP`
<a id="insn-00bb14d4"></a> `00bb14d4` | `68 03 1a 8b` | add x8,x27,x26 | `FALL_THROUGH`
<a id="insn-00bb14d8"></a> `00bb14d8` | `18 41 00 91` | add x24,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bb14dc"></a> `00bb14dc` | `a7 ff ff 17` | b 0x00bb1378 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb14e0"></a> `00bb14e0` | `61 23 00 91` | add x1,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb14e4"></a> `00bb14e4` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb14e8"></a> `00bb14e8` | `e2 0f 40 f9` | ldr x2,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb14ec"></a> `00bb14ec` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb14f0"></a> `00bb14f0` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb14f4"></a> `00bb14f4` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb14f8"></a> `00bb14f8` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb14fc"></a> `00bb14fc` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb1500"></a> `00bb1500` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb1504"></a> `00bb1504` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb1508"></a> `00bb1508` | `26 00 00 14` | b 0x00bb15a0 | `CALL_TERMINATOR`
<a id="insn-00bb150c"></a> `00bb150c` | `61 23 00 91` | add x1,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1510"></a> `00bb1510` | `62 43 00 91` | add x2,x27,#0x10 | `FALL_THROUGH`
<a id="insn-00bb1514"></a> `00bb1514` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb1518"></a> `00bb1518` | `e3 0f 40 f9` | ldr x3,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb151c"></a> `00bb151c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb1520"></a> `00bb1520` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb1524"></a> `00bb1524` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb1528"></a> `00bb1528` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb152c"></a> `00bb152c` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb1530"></a> `00bb1530` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb1534"></a> `00bb1534` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb1538"></a> `00bb1538` | `c5 00 00 14` | b 0x00bb184c | `CALL_TERMINATOR`
<a id="insn-00bb153c"></a> `00bb153c` | `61 23 00 91` | add x1,x27,#0x8 | `FALL_THROUGH`
<a id="insn-00bb1540"></a> `00bb1540` | `62 43 00 91` | add x2,x27,#0x10 | `FALL_THROUGH`
<a id="insn-00bb1544"></a> `00bb1544` | `63 63 00 91` | add x3,x27,#0x18 | `FALL_THROUGH`
<a id="insn-00bb1548"></a> `00bb1548` | `e0 03 1b aa` | mov x0,x27 | `FALL_THROUGH`
<a id="insn-00bb154c"></a> `00bb154c` | `e4 0f 40 f9` | ldr x4,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bb1550"></a> `00bb1550` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb1554"></a> `00bb1554` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb1558"></a> `00bb1558` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb155c"></a> `00bb155c` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb1560"></a> `00bb1560` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb1564"></a> `00bb1564` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb1568"></a> `00bb1568` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb156c"></a> `00bb156c` | `3a 01 00 14` | b 0x00bb1a54 | `CALL_TERMINATOR`
<a id="insn-00bb1570"></a> `00bb1570` | `9f 02 16 eb` | cmp x20,x22 | `FALL_THROUGH`
<a id="insn-00bb1574"></a> `00bb1574` | `62 00 00 54` | b.cs 0x00bb1580 | `CONDITIONAL_JUMP`
<a id="insn-00bb1578"></a> `00bb1578` | `73 03 00 f9` | str x19,[x27] | `FALL_THROUGH`
<a id="insn-00bb157c"></a> `00bb157c` | `95 83 1f f8` | stur x21,[x28, #-0x8] | `FALL_THROUGH`
<a id="insn-00bb1580"></a> `00bb1580` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00bb1584"></a> `00bb1584` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bb1588"></a> `00bb1588` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bb158c"></a> `00bb158c` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb1590"></a> `00bb1590` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb1594"></a> `00bb1594` | `fc 6f 43 a9` | ldp x28,x27,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb1598"></a> `00bb1598` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00bb159c"></a> `00bb159c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb0bec`](#insn-00bb0bec) 範囲 `[['00bb0bec', '00bb0c03']]`
  - `FALL_THROUGH` [`00bb0c00`](#insn-00bb0c00) → [`00bb0c04`](#insn-00bb0c04)
- ブロック [`00bb0c04`](#insn-00bb0c04) 範囲 `[['00bb0c04', '00bb0c13']]`
  - `FALL_THROUGH` [`00bb0c10`](#insn-00bb0c10) → [`00bb0c14`](#insn-00bb0c14)
- ブロック [`00bb0c14`](#insn-00bb0c14) 範囲 `[['00bb0c14', '00bb0c27']]`
  - `FALL_THROUGH` [`00bb0c24`](#insn-00bb0c24) → [`00bb0c28`](#insn-00bb0c28)
- ブロック [`00bb0c28`](#insn-00bb0c28) 範囲 `[['00bb0c28', '00bb0c3b']]`
  - `CONDITIONAL_JUMP` [`00bb0c38`](#insn-00bb0c38) → [`00bb12c0`](#insn-00bb12c0)
  - `FALL_THROUGH` [`00bb0c38`](#insn-00bb0c38) → [`00bb0c3c`](#insn-00bb0c3c)
- ブロック [`00bb0c3c`](#insn-00bb0c3c) 範囲 `[['00bb0c3c', '00bb0c47']]`
  - `CONDITIONAL_JUMP` [`00bb0c44`](#insn-00bb0c44) → [`00bb134c`](#insn-00bb134c)
  - `FALL_THROUGH` [`00bb0c44`](#insn-00bb0c44) → [`00bb0c48`](#insn-00bb0c48)
- ブロック [`00bb0c48`](#insn-00bb0c48) 範囲 `[['00bb0c48', '00bb0c57']]`
  - `FALL_THROUGH` [`00bb0c54`](#insn-00bb0c54) → [`00bb0c58`](#insn-00bb0c58)
- ブロック [`00bb0c58`](#insn-00bb0c58) 範囲 `[['00bb0c58', '00bb0c67']]`
  - `CONDITIONAL_JUMP` [`00bb0c64`](#insn-00bb0c64) → [`00bb0c98`](#insn-00bb0c98)
  - `FALL_THROUGH` [`00bb0c64`](#insn-00bb0c64) → [`00bb0c68`](#insn-00bb0c68)
- ブロック [`00bb0c68`](#insn-00bb0c68) 範囲 `[['00bb0c68', '00bb0c77']]`
  - `FALL_THROUGH` [`00bb0c74`](#insn-00bb0c74) → [`00bb0c78`](#insn-00bb0c78)
- ブロック [`00bb0c78`](#insn-00bb0c78) 範囲 `[['00bb0c78', '00bb0c83']]`
  - `FALL_THROUGH` [`00bb0c80`](#insn-00bb0c80) → [`00bb0c84`](#insn-00bb0c84)
- ブロック [`00bb0c84`](#insn-00bb0c84) 範囲 `[['00bb0c84', '00bb0c97']]`
  - `UNCONDITIONAL_JUMP` [`00bb0c94`](#insn-00bb0c94) → [`00bb0ca8`](#insn-00bb0ca8)
- ブロック [`00bb0c98`](#insn-00bb0c98) 範囲 `[['00bb0c98', '00bb0ca3']]`
  - `FALL_THROUGH` [`00bb0ca0`](#insn-00bb0ca0) → [`00bb0ca4`](#insn-00bb0ca4)
- ブロック [`00bb0ca4`](#insn-00bb0ca4) 範囲 `[['00bb0ca4', '00bb0ca7']]`
  - `FALL_THROUGH` [`00bb0ca4`](#insn-00bb0ca4) → [`00bb0ca8`](#insn-00bb0ca8)
- ブロック [`00bb0ca8`](#insn-00bb0ca8) 範囲 `[['00bb0ca8', '00bb0ccb']]`
  - `CONDITIONAL_JUMP` [`00bb0cc8`](#insn-00bb0cc8) → [`00bb0d28`](#insn-00bb0d28)
  - `FALL_THROUGH` [`00bb0cc8`](#insn-00bb0cc8) → [`00bb0ccc`](#insn-00bb0ccc)
- ブロック [`00bb0ccc`](#insn-00bb0ccc) 範囲 `[['00bb0ccc', '00bb0cdb']]`
  - `FALL_THROUGH` [`00bb0cd8`](#insn-00bb0cd8) → [`00bb0cdc`](#insn-00bb0cdc)
- ブロック [`00bb0cdc`](#insn-00bb0cdc) 範囲 `[['00bb0cdc', '00bb0cff']]`
  - `CONDITIONAL_JUMP` [`00bb0cfc`](#insn-00bb0cfc) → [`00bb0d34`](#insn-00bb0d34)
  - `FALL_THROUGH` [`00bb0cfc`](#insn-00bb0cfc) → [`00bb0d00`](#insn-00bb0d00)
- ブロック [`00bb0d00`](#insn-00bb0d00) 範囲 `[['00bb0d00', '00bb0d03']]`
  - `FALL_THROUGH` [`00bb0d00`](#insn-00bb0d00) → [`00bb0d04`](#insn-00bb0d04)
- ブロック [`00bb0d04`](#insn-00bb0d04) 範囲 `[['00bb0d04', '00bb0d07']]`
  - `FALL_THROUGH` [`00bb0d04`](#insn-00bb0d04) → [`00bb0d08`](#insn-00bb0d08)
- ブロック [`00bb0d08`](#insn-00bb0d08) 範囲 `[['00bb0d08', '00bb0d0b']]`
  - `FALL_THROUGH` [`00bb0d08`](#insn-00bb0d08) → [`00bb0d0c`](#insn-00bb0d0c)
- ブロック [`00bb0d0c`](#insn-00bb0d0c) 範囲 `[['00bb0d0c', '00bb0d0f']]`
  - `FALL_THROUGH` [`00bb0d0c`](#insn-00bb0d0c) → [`00bb0d10`](#insn-00bb0d10)
- ブロック [`00bb0d10`](#insn-00bb0d10) 範囲 `[['00bb0d10', '00bb0d13']]`
  - `FALL_THROUGH` [`00bb0d10`](#insn-00bb0d10) → [`00bb0d14`](#insn-00bb0d14)
- ブロック [`00bb0d14`](#insn-00bb0d14) 範囲 `[['00bb0d14', '00bb0d17']]`
  - `FALL_THROUGH` [`00bb0d14`](#insn-00bb0d14) → [`00bb0d18`](#insn-00bb0d18)
- ブロック [`00bb0d18`](#insn-00bb0d18) 範囲 `[['00bb0d18', '00bb0d1f']]`
  - `CONDITIONAL_JUMP` [`00bb0d1c`](#insn-00bb0d1c) → [`00bb0d34`](#insn-00bb0d34)
  - `FALL_THROUGH` [`00bb0d1c`](#insn-00bb0d1c) → [`00bb0d20`](#insn-00bb0d20)
- ブロック [`00bb0d20`](#insn-00bb0d20) 範囲 `[['00bb0d20', '00bb0d23']]`
  - `CONDITIONAL_JUMP` [`00bb0d20`](#insn-00bb0d20) → [`00bb0d2c`](#insn-00bb0d2c)
  - `FALL_THROUGH` [`00bb0d20`](#insn-00bb0d20) → [`00bb0d24`](#insn-00bb0d24)
- ブロック [`00bb0d24`](#insn-00bb0d24) 範囲 `[['00bb0d24', '00bb0d27']]`
  - `UNCONDITIONAL_JUMP` [`00bb0d24`](#insn-00bb0d24) → [`00bb0d3c`](#insn-00bb0d3c)
- ブロック [`00bb0d28`](#insn-00bb0d28) 範囲 `[['00bb0d28', '00bb0d2b']]`
  - `CONDITIONAL_JUMP` [`00bb0d28`](#insn-00bb0d28) → [`00bb0d3c`](#insn-00bb0d3c)
  - `FALL_THROUGH` [`00bb0d28`](#insn-00bb0d28) → [`00bb0d2c`](#insn-00bb0d2c)
- ブロック [`00bb0d2c`](#insn-00bb0d2c) 範囲 `[['00bb0d2c', '00bb0d33']]`
  - `UNCONDITIONAL_JUMP` [`00bb0d30`](#insn-00bb0d30) → [`00bb0dec`](#insn-00bb0dec)
- ブロック [`00bb0d34`](#insn-00bb0d34) 範囲 `[['00bb0d34', '00bb0d3b']]`
  - `CONDITIONAL_JUMP` [`00bb0d38`](#insn-00bb0d38) → [`00bb0d2c`](#insn-00bb0d2c)
  - `FALL_THROUGH` [`00bb0d38`](#insn-00bb0d38) → [`00bb0d3c`](#insn-00bb0d3c)
- ブロック [`00bb0d3c`](#insn-00bb0d3c) 範囲 `[['00bb0d3c', '00bb0d3f']]`
  - `FALL_THROUGH` [`00bb0d3c`](#insn-00bb0d3c) → [`00bb0d40`](#insn-00bb0d40)
- ブロック [`00bb0d40`](#insn-00bb0d40) 範囲 `[['00bb0d40', '00bb0d43']]`
  - `FALL_THROUGH` [`00bb0d40`](#insn-00bb0d40) → [`00bb0d44`](#insn-00bb0d44)
- ブロック [`00bb0d44`](#insn-00bb0d44) 範囲 `[['00bb0d44', '00bb0d4b']]`
  - `CONDITIONAL_JUMP` [`00bb0d48`](#insn-00bb0d48) → [`00bb0f38`](#insn-00bb0f38)
  - `FALL_THROUGH` [`00bb0d48`](#insn-00bb0d48) → [`00bb0d4c`](#insn-00bb0d4c)
- ブロック [`00bb0d4c`](#insn-00bb0d4c) 範囲 `[['00bb0d4c', '00bb0d53']]`
  - `FALL_THROUGH` [`00bb0d50`](#insn-00bb0d50) → [`00bb0d54`](#insn-00bb0d54)
- ブロック [`00bb0d54`](#insn-00bb0d54) 範囲 `[['00bb0d54', '00bb0d57']]`
  - `UNCONDITIONAL_JUMP` [`00bb0d54`](#insn-00bb0d54) → [`00bb0d70`](#insn-00bb0d70)
- ブロック [`00bb0d58`](#insn-00bb0d58) 範囲 `[['00bb0d58', '00bb0d5f']]`
  - `FALL_THROUGH` [`00bb0d5c`](#insn-00bb0d5c) → [`00bb0d60`](#insn-00bb0d60)
- ブロック [`00bb0d60`](#insn-00bb0d60) 範囲 `[['00bb0d60', '00bb0d63']]`
  - `CONDITIONAL_JUMP` [`00bb0d60`](#insn-00bb0d60) → [`00bb0ddc`](#insn-00bb0ddc)
  - `FALL_THROUGH` [`00bb0d60`](#insn-00bb0d60) → [`00bb0d64`](#insn-00bb0d64)
- ブロック [`00bb0d64`](#insn-00bb0d64) 範囲 `[['00bb0d64', '00bb0d6f']]`
  - `CONDITIONAL_JUMP` [`00bb0d6c`](#insn-00bb0d6c) → [`00bb0f38`](#insn-00bb0f38)
  - `FALL_THROUGH` [`00bb0d6c`](#insn-00bb0d6c) → [`00bb0d70`](#insn-00bb0d70)
- ブロック [`00bb0d70`](#insn-00bb0d70) 範囲 `[['00bb0d70', '00bb0d7f']]`
  - `CONDITIONAL_JUMP` [`00bb0d7c`](#insn-00bb0d7c) → [`00bb0d60`](#insn-00bb0d60)
  - `FALL_THROUGH` [`00bb0d7c`](#insn-00bb0d7c) → [`00bb0d80`](#insn-00bb0d80)
- ブロック [`00bb0d80`](#insn-00bb0d80) 範囲 `[['00bb0d80', '00bb0d97']]`
  - `FALL_THROUGH` [`00bb0d94`](#insn-00bb0d94) → [`00bb0d98`](#insn-00bb0d98)
- ブロック [`00bb0d98`](#insn-00bb0d98) 範囲 `[['00bb0d98', '00bb0d9b']]`
  - `FALL_THROUGH` [`00bb0d98`](#insn-00bb0d98) → [`00bb0d9c`](#insn-00bb0d9c)
- ブロック [`00bb0d9c`](#insn-00bb0d9c) 範囲 `[['00bb0d9c', '00bb0db3']]`
  - `CONDITIONAL_JUMP` [`00bb0db0`](#insn-00bb0db0) → [`00bb0d58`](#insn-00bb0d58)
  - `FALL_THROUGH` [`00bb0db0`](#insn-00bb0db0) → [`00bb0db4`](#insn-00bb0db4)
- ブロック [`00bb0db4`](#insn-00bb0db4) 範囲 `[['00bb0db4', '00bb0dd3']]`
  - `CONDITIONAL_JUMP` [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0d58`](#insn-00bb0d58)
  - `FALL_THROUGH` [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0dd4`](#insn-00bb0dd4)
- ブロック [`00bb0dd4`](#insn-00bb0dd4) 範囲 `[['00bb0dd4', '00bb0ddb']]`
  - `CONDITIONAL_JUMP` [`00bb0dd8`](#insn-00bb0dd8) → [`00bb0d64`](#insn-00bb0d64)
  - `FALL_THROUGH` [`00bb0dd8`](#insn-00bb0dd8) → [`00bb0ddc`](#insn-00bb0ddc)
- ブロック [`00bb0ddc`](#insn-00bb0ddc) 範囲 `[['00bb0ddc', '00bb0de3']]`
  - `FALL_THROUGH` [`00bb0de0`](#insn-00bb0de0) → [`00bb0de4`](#insn-00bb0de4)
- ブロック [`00bb0de4`](#insn-00bb0de4) 範囲 `[['00bb0de4', '00bb0deb']]`
  - `FALL_THROUGH` [`00bb0de8`](#insn-00bb0de8) → [`00bb0dec`](#insn-00bb0dec)
- ブロック [`00bb0dec`](#insn-00bb0dec) 範囲 `[['00bb0dec', '00bb0dfb']]`
  - `CONDITIONAL_JUMP` [`00bb0df8`](#insn-00bb0df8) → [`00bb0fb4`](#insn-00bb0fb4)
  - `FALL_THROUGH` [`00bb0df8`](#insn-00bb0df8) → [`00bb0dfc`](#insn-00bb0dfc)
- ブロック [`00bb0dfc`](#insn-00bb0dfc) 範囲 `[['00bb0dfc', '00bb0dff']]`
  - `FALL_THROUGH` [`00bb0dfc`](#insn-00bb0dfc) → [`00bb0e00`](#insn-00bb0e00)
- ブロック [`00bb0e00`](#insn-00bb0e00) 範囲 `[['00bb0e00', '00bb0e07']]`
  - `FALL_THROUGH` [`00bb0e04`](#insn-00bb0e04) → [`00bb0e08`](#insn-00bb0e08)
- ブロック [`00bb0e08`](#insn-00bb0e08) 範囲 `[['00bb0e08', '00bb0e13']]`
  - `UNCONDITIONAL_JUMP` [`00bb0e10`](#insn-00bb0e10) → [`00bb0e1c`](#insn-00bb0e1c)
- ブロック [`00bb0e14`](#insn-00bb0e14) 範囲 `[['00bb0e14', '00bb0e17']]`
  - `CONDITIONAL_JUMP` [`00bb0e14`](#insn-00bb0e14) → [`00bb0e98`](#insn-00bb0e98)
  - `FALL_THROUGH` [`00bb0e14`](#insn-00bb0e14) → [`00bb0e18`](#insn-00bb0e18)
- ブロック [`00bb0e18`](#insn-00bb0e18) 範囲 `[['00bb0e18', '00bb0e1b']]`
  - `FALL_THROUGH` [`00bb0e18`](#insn-00bb0e18) → [`00bb0e1c`](#insn-00bb0e1c)
- ブロック [`00bb0e1c`](#insn-00bb0e1c) 範囲 `[['00bb0e1c', '00bb0e2b']]`
  - `CONDITIONAL_JUMP` [`00bb0e28`](#insn-00bb0e28) → [`00bb0e14`](#insn-00bb0e14)
  - `FALL_THROUGH` [`00bb0e28`](#insn-00bb0e28) → [`00bb0e2c`](#insn-00bb0e2c)
- ブロック [`00bb0e2c`](#insn-00bb0e2c) 範囲 `[['00bb0e2c', '00bb0e37']]`
  - `FALL_THROUGH` [`00bb0e34`](#insn-00bb0e34) → [`00bb0e38`](#insn-00bb0e38)
- ブロック [`00bb0e38`](#insn-00bb0e38) 範囲 `[['00bb0e38', '00bb0e57']]`
  - `FALL_THROUGH` [`00bb0e54`](#insn-00bb0e54) → [`00bb0e58`](#insn-00bb0e58)
- ブロック [`00bb0e58`](#insn-00bb0e58) 範囲 `[['00bb0e58', '00bb0e5f']]`
  - `CONDITIONAL_JUMP` [`00bb0e5c`](#insn-00bb0e5c) → [`00bb0e88`](#insn-00bb0e88)
  - `FALL_THROUGH` [`00bb0e5c`](#insn-00bb0e5c) → [`00bb0e60`](#insn-00bb0e60)
- ブロック [`00bb0e60`](#insn-00bb0e60) 範囲 `[['00bb0e60', '00bb0e7f']]`
  - `CONDITIONAL_JUMP` [`00bb0e7c`](#insn-00bb0e7c) → [`00bb0e88`](#insn-00bb0e88)
  - `FALL_THROUGH` [`00bb0e7c`](#insn-00bb0e7c) → [`00bb0e80`](#insn-00bb0e80)
- ブロック [`00bb0e80`](#insn-00bb0e80) 範囲 `[['00bb0e80', '00bb0e83']]`
  - `CONDITIONAL_JUMP` [`00bb0e80`](#insn-00bb0e80) → [`00bb0e18`](#insn-00bb0e18)
  - `FALL_THROUGH` [`00bb0e80`](#insn-00bb0e80) → [`00bb0e84`](#insn-00bb0e84)
- ブロック [`00bb0e84`](#insn-00bb0e84) 範囲 `[['00bb0e84', '00bb0e87']]`
  - `UNCONDITIONAL_JUMP` [`00bb0e84`](#insn-00bb0e84) → [`00bb0e98`](#insn-00bb0e98)
- ブロック [`00bb0e88`](#insn-00bb0e88) 範囲 `[['00bb0e88', '00bb0e8f']]`
  - `CONDITIONAL_JUMP` [`00bb0e8c`](#insn-00bb0e8c) → [`00bb0e18`](#insn-00bb0e18)
  - `FALL_THROUGH` [`00bb0e8c`](#insn-00bb0e8c) → [`00bb0e90`](#insn-00bb0e90)
- ブロック [`00bb0e90`](#insn-00bb0e90) 範囲 `[['00bb0e90', '00bb0e93']]`
  - `UNCONDITIONAL_JUMP` [`00bb0e90`](#insn-00bb0e90) → [`00bb0e98`](#insn-00bb0e98)
- ブロック [`00bb0e94`](#insn-00bb0e94) 範囲 `[['00bb0e94', '00bb0e97']]`
  - `CONDITIONAL_JUMP` [`00bb0e94`](#insn-00bb0e94) → [`00bb0f0c`](#insn-00bb0f0c)
  - `FALL_THROUGH` [`00bb0e94`](#insn-00bb0e94) → [`00bb0e98`](#insn-00bb0e98)
- ブロック [`00bb0e98`](#insn-00bb0e98) 範囲 `[['00bb0e98', '00bb0ea7']]`
  - `CONDITIONAL_JUMP` [`00bb0ea4`](#insn-00bb0ea4) → [`00bb0e94`](#insn-00bb0e94)
  - `FALL_THROUGH` [`00bb0ea4`](#insn-00bb0ea4) → [`00bb0ea8`](#insn-00bb0ea8)
- ブロック [`00bb0ea8`](#insn-00bb0ea8) 範囲 `[['00bb0ea8', '00bb0eab']]`
  - `FALL_THROUGH` [`00bb0ea8`](#insn-00bb0ea8) → [`00bb0eac`](#insn-00bb0eac)
- ブロック [`00bb0eac`](#insn-00bb0eac) 範囲 `[['00bb0eac', '00bb0edb']]`
  - `CONDITIONAL_JUMP` [`00bb0ed8`](#insn-00bb0ed8) → [`00bb0f04`](#insn-00bb0f04)
  - `FALL_THROUGH` [`00bb0ed8`](#insn-00bb0ed8) → [`00bb0edc`](#insn-00bb0edc)
- ブロック [`00bb0edc`](#insn-00bb0edc) 範囲 `[['00bb0edc', '00bb0efb']]`
  - `CONDITIONAL_JUMP` [`00bb0ef8`](#insn-00bb0ef8) → [`00bb0f04`](#insn-00bb0f04)
  - `FALL_THROUGH` [`00bb0ef8`](#insn-00bb0ef8) → [`00bb0efc`](#insn-00bb0efc)
- ブロック [`00bb0efc`](#insn-00bb0efc) 範囲 `[['00bb0efc', '00bb0eff']]`
  - `CONDITIONAL_JUMP` [`00bb0efc`](#insn-00bb0efc) → [`00bb0e98`](#insn-00bb0e98)
  - `FALL_THROUGH` [`00bb0efc`](#insn-00bb0efc) → [`00bb0f00`](#insn-00bb0f00)
- ブロック [`00bb0f00`](#insn-00bb0f00) 範囲 `[['00bb0f00', '00bb0f03']]`
  - `UNCONDITIONAL_JUMP` [`00bb0f00`](#insn-00bb0f00) → [`00bb0f0c`](#insn-00bb0f0c)
- ブロック [`00bb0f04`](#insn-00bb0f04) 範囲 `[['00bb0f04', '00bb0f07']]`
  - `FALL_THROUGH` [`00bb0f04`](#insn-00bb0f04) → [`00bb0f08`](#insn-00bb0f08)
- ブロック [`00bb0f08`](#insn-00bb0f08) 範囲 `[['00bb0f08', '00bb0f0b']]`
  - `CONDITIONAL_JUMP` [`00bb0f08`](#insn-00bb0f08) → [`00bb0e98`](#insn-00bb0e98)
  - `FALL_THROUGH` [`00bb0f08`](#insn-00bb0f08) → [`00bb0f0c`](#insn-00bb0f0c)
- ブロック [`00bb0f0c`](#insn-00bb0f0c) 範囲 `[['00bb0f0c', '00bb0f13']]`
  - `CONDITIONAL_JUMP` [`00bb0f10`](#insn-00bb0f10) → [`00bb0fc4`](#insn-00bb0fc4)
  - `FALL_THROUGH` [`00bb0f10`](#insn-00bb0f10) → [`00bb0f14`](#insn-00bb0f14)
- ブロック [`00bb0f14`](#insn-00bb0f14) 範囲 `[['00bb0f14', '00bb0f27']]`
  - `FALL_THROUGH` [`00bb0f24`](#insn-00bb0f24) → [`00bb0f28`](#insn-00bb0f28)
- ブロック [`00bb0f28`](#insn-00bb0f28) 範囲 `[['00bb0f28', '00bb0f37']]`
  - `UNCONDITIONAL_JUMP` [`00bb0f34`](#insn-00bb0f34) → [`00bb0e00`](#insn-00bb0e00)
- ブロック [`00bb0f38`](#insn-00bb0f38) 範囲 `[['00bb0f38', '00bb0f53']]`
  - `CONDITIONAL_JUMP` [`00bb0f50`](#insn-00bb0f50) → [`00bb10b0`](#insn-00bb10b0)
  - `FALL_THROUGH` [`00bb0f50`](#insn-00bb0f50) → [`00bb0f54`](#insn-00bb0f54)
- ブロック [`00bb0f54`](#insn-00bb0f54) 範囲 `[['00bb0f54', '00bb0f5f']]`
  - `FALL_THROUGH` [`00bb0f5c`](#insn-00bb0f5c) → [`00bb0f60`](#insn-00bb0f60)
- ブロック [`00bb0f60`](#insn-00bb0f60) 範囲 `[['00bb0f60', '00bb0f87']]`
  - `FALL_THROUGH` [`00bb0f84`](#insn-00bb0f84) → [`00bb0f88`](#insn-00bb0f88)
- ブロック [`00bb0f88`](#insn-00bb0f88) 範囲 `[['00bb0f88', '00bb0f8b']]`
  - `CONDITIONAL_JUMP` [`00bb0f88`](#insn-00bb0f88) → [`00bb10c8`](#insn-00bb10c8)
  - `FALL_THROUGH` [`00bb0f88`](#insn-00bb0f88) → [`00bb0f8c`](#insn-00bb0f8c)
- ブロック [`00bb0f8c`](#insn-00bb0f8c) 範囲 `[['00bb0f8c', '00bb0f8f']]`
  - `FALL_THROUGH` [`00bb0f8c`](#insn-00bb0f8c) → [`00bb0f90`](#insn-00bb0f90)
- ブロック [`00bb0f90`](#insn-00bb0f90) 範囲 `[['00bb0f90', '00bb0f93']]`
  - `FALL_THROUGH` [`00bb0f90`](#insn-00bb0f90) → [`00bb0f94`](#insn-00bb0f94)
- ブロック [`00bb0f94`](#insn-00bb0f94) 範囲 `[['00bb0f94', '00bb0f97']]`
  - `FALL_THROUGH` [`00bb0f94`](#insn-00bb0f94) → [`00bb0f98`](#insn-00bb0f98)
- ブロック [`00bb0f98`](#insn-00bb0f98) 範囲 `[['00bb0f98', '00bb0f9b']]`
  - `FALL_THROUGH` [`00bb0f98`](#insn-00bb0f98) → [`00bb0f9c`](#insn-00bb0f9c)
- ブロック [`00bb0f9c`](#insn-00bb0f9c) 範囲 `[['00bb0f9c', '00bb0fab']]`
  - `CONDITIONAL_JUMP` [`00bb0fa8`](#insn-00bb0fa8) → [`00bb10c8`](#insn-00bb10c8)
  - `FALL_THROUGH` [`00bb0fa8`](#insn-00bb0fa8) → [`00bb0fac`](#insn-00bb0fac)
- ブロック [`00bb0fac`](#insn-00bb0fac) 範囲 `[['00bb0fac', '00bb0faf']]`
  - `CONDITIONAL_JUMP` [`00bb0fac`](#insn-00bb0fac) → [`00bb10d0`](#insn-00bb10d0)
  - `FALL_THROUGH` [`00bb0fac`](#insn-00bb0fac) → [`00bb0fb0`](#insn-00bb0fb0)
- ブロック [`00bb0fb0`](#insn-00bb0fb0) 範囲 `[['00bb0fb0', '00bb0fb3']]`
  - `UNCONDITIONAL_JUMP` [`00bb0fb0`](#insn-00bb0fb0) → [`00bb1170`](#insn-00bb1170)
- ブロック [`00bb0fb4`](#insn-00bb0fb4) 範囲 `[['00bb0fb4', '00bb0fbf']]`
  - `CONDITIONAL_JUMP` [`00bb0fbc`](#insn-00bb0fbc) → [`00bb0fdc`](#insn-00bb0fdc)
  - `FALL_THROUGH` [`00bb0fbc`](#insn-00bb0fbc) → [`00bb0fc0`](#insn-00bb0fc0)
- ブロック [`00bb0fc0`](#insn-00bb0fc0) 範囲 `[['00bb0fc0', '00bb0fc3']]`
  - `UNCONDITIONAL_JUMP` [`00bb0fc0`](#insn-00bb0fc0) → [`00bb1060`](#insn-00bb1060)
- ブロック [`00bb0fc4`](#insn-00bb0fc4) 範囲 `[['00bb0fc4', '00bb0fc7']]`
  - `FALL_THROUGH` [`00bb0fc4`](#insn-00bb0fc4) → [`00bb0fc8`](#insn-00bb0fc8)
- ブロック [`00bb0fc8`](#insn-00bb0fc8) 範囲 `[['00bb0fc8', '00bb0fd7']]`
  - `FALL_THROUGH` [`00bb0fd4`](#insn-00bb0fd4) → [`00bb0fd8`](#insn-00bb0fd8)
- ブロック [`00bb0fd8`](#insn-00bb0fd8) 範囲 `[['00bb0fd8', '00bb0fdb']]`
  - `CONDITIONAL_JUMP` [`00bb0fd8`](#insn-00bb0fd8) → [`00bb1060`](#insn-00bb1060)
  - `FALL_THROUGH` [`00bb0fd8`](#insn-00bb0fd8) → [`00bb0fdc`](#insn-00bb0fdc)
- ブロック [`00bb0fdc`](#insn-00bb0fdc) 範囲 `[['00bb0fdc', '00bb0ff3']]`
  - `CONDITIONAL_JUMP` [`00bb0ff0`](#insn-00bb0ff0) → [`00bb1050`](#insn-00bb1050)
  - `FALL_THROUGH` [`00bb0ff0`](#insn-00bb0ff0) → [`00bb0ff4`](#insn-00bb0ff4)
- ブロック [`00bb0ff4`](#insn-00bb0ff4) 範囲 `[['00bb0ff4', '00bb101b']]`
  - `FALL_THROUGH` [`00bb1018`](#insn-00bb1018) → [`00bb101c`](#insn-00bb101c)
- ブロック [`00bb101c`](#insn-00bb101c) 範囲 `[['00bb101c', '00bb101f']]`
  - `FALL_THROUGH` [`00bb101c`](#insn-00bb101c) → [`00bb1020`](#insn-00bb1020)
- ブロック [`00bb1020`](#insn-00bb1020) 範囲 `[['00bb1020', '00bb1027']]`
  - `CONDITIONAL_JUMP` [`00bb1024`](#insn-00bb1024) → [`00bb10bc`](#insn-00bb10bc)
  - `FALL_THROUGH` [`00bb1024`](#insn-00bb1024) → [`00bb1028`](#insn-00bb1028)
- ブロック [`00bb1028`](#insn-00bb1028) 範囲 `[['00bb1028', '00bb1047']]`
  - `CONDITIONAL_JUMP` [`00bb1044`](#insn-00bb1044) → [`00bb10bc`](#insn-00bb10bc)
  - `FALL_THROUGH` [`00bb1044`](#insn-00bb1044) → [`00bb1048`](#insn-00bb1048)
- ブロック [`00bb1048`](#insn-00bb1048) 範囲 `[['00bb1048', '00bb104b']]`
  - `CONDITIONAL_JUMP` [`00bb1048`](#insn-00bb1048) → [`00bb1054`](#insn-00bb1054)
  - `FALL_THROUGH` [`00bb1048`](#insn-00bb1048) → [`00bb104c`](#insn-00bb104c)
- ブロック [`00bb104c`](#insn-00bb104c) 範囲 `[['00bb104c', '00bb104f']]`
  - `UNCONDITIONAL_JUMP` [`00bb104c`](#insn-00bb104c) → [`00bb1060`](#insn-00bb1060)
- ブロック [`00bb1050`](#insn-00bb1050) 範囲 `[['00bb1050', '00bb1053']]`
  - `CONDITIONAL_JUMP` [`00bb1050`](#insn-00bb1050) → [`00bb1060`](#insn-00bb1060)
  - `FALL_THROUGH` [`00bb1050`](#insn-00bb1050) → [`00bb1054`](#insn-00bb1054)
- ブロック [`00bb1054`](#insn-00bb1054) 範囲 `[['00bb1054', '00bb105f']]`
  - `FALL_THROUGH` [`00bb105c`](#insn-00bb105c) → [`00bb1060`](#insn-00bb1060)
- ブロック [`00bb1060`](#insn-00bb1060) 範囲 `[['00bb1060', '00bb1063']]`
  - `CONDITIONAL_JUMP` [`00bb1060`](#insn-00bb1060) → [`00bb108c`](#insn-00bb108c)
  - `FALL_THROUGH` [`00bb1060`](#insn-00bb1060) → [`00bb1064`](#insn-00bb1064)
- ブロック [`00bb1064`](#insn-00bb1064) 範囲 `[['00bb1064', '00bb1087']]`
  - `CONDITIONAL_JUMP` [`00bb1084`](#insn-00bb1084) → [`00bb12b4`](#insn-00bb12b4)
  - `FALL_THROUGH` [`00bb1084`](#insn-00bb1084) → [`00bb1088`](#insn-00bb1088)
- ブロック [`00bb1088`](#insn-00bb1088) 範囲 `[['00bb1088', '00bb108b']]`
  - `CONDITIONAL_JUMP` [`00bb1088`](#insn-00bb1088) → [`00bb0c28`](#insn-00bb0c28)
  - `FALL_THROUGH` [`00bb1088`](#insn-00bb1088) → [`00bb108c`](#insn-00bb108c)
- ブロック [`00bb108c`](#insn-00bb108c) 範囲 `[['00bb108c', '00bb109b']]`
  - `CONDITIONAL_JUMP` [`00bb1098`](#insn-00bb1098) → [`00bb12a0`](#insn-00bb12a0)
  - `FALL_THROUGH` [`00bb1098`](#insn-00bb1098) → [`00bb109c`](#insn-00bb109c)
- ブロック [`00bb109c`](#insn-00bb109c) 範囲 `[['00bb109c', '00bb10af']]`
  - `UNCONDITIONAL_JUMP` [`00bb10ac`](#insn-00bb10ac) → [`00bb0c28`](#insn-00bb0c28)
- ブロック [`00bb10b0`](#insn-00bb10b0) 範囲 `[['00bb10b0', '00bb10b7']]`
  - `CONDITIONAL_JUMP` [`00bb10b4`](#insn-00bb10b4) → [`00bb10d0`](#insn-00bb10d0)
  - `FALL_THROUGH` [`00bb10b4`](#insn-00bb10b4) → [`00bb10b8`](#insn-00bb10b8)
- ブロック [`00bb10b8`](#insn-00bb10b8) 範囲 `[['00bb10b8', '00bb10bb']]`
  - `UNCONDITIONAL_JUMP` [`00bb10b8`](#insn-00bb10b8) → [`00bb1170`](#insn-00bb1170)
- ブロック [`00bb10bc`](#insn-00bb10bc) 範囲 `[['00bb10bc', '00bb10bf']]`
  - `FALL_THROUGH` [`00bb10bc`](#insn-00bb10bc) → [`00bb10c0`](#insn-00bb10c0)
- ブロック [`00bb10c0`](#insn-00bb10c0) 範囲 `[['00bb10c0', '00bb10c3']]`
  - `CONDITIONAL_JUMP` [`00bb10c0`](#insn-00bb10c0) → [`00bb1054`](#insn-00bb1054)
  - `FALL_THROUGH` [`00bb10c0`](#insn-00bb10c0) → [`00bb10c4`](#insn-00bb10c4)
- ブロック [`00bb10c4`](#insn-00bb10c4) 範囲 `[['00bb10c4', '00bb10c7']]`
  - `UNCONDITIONAL_JUMP` [`00bb10c4`](#insn-00bb10c4) → [`00bb1060`](#insn-00bb1060)
- ブロック [`00bb10c8`](#insn-00bb10c8) 範囲 `[['00bb10c8', '00bb10cf']]`
  - `CONDITIONAL_JUMP` [`00bb10cc`](#insn-00bb10cc) → [`00bb1170`](#insn-00bb1170)
  - `FALL_THROUGH` [`00bb10cc`](#insn-00bb10cc) → [`00bb10d0`](#insn-00bb10d0)
- ブロック [`00bb10d0`](#insn-00bb10d0) 範囲 `[['00bb10d0', '00bb10db']]`
  - `CONDITIONAL_JUMP` [`00bb10d8`](#insn-00bb10d8) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb10d8`](#insn-00bb10d8) → [`00bb10dc`](#insn-00bb10dc)
- ブロック [`00bb10dc`](#insn-00bb10dc) 範囲 `[['00bb10dc', '00bb10df']]`
  - `FALL_THROUGH` [`00bb10dc`](#insn-00bb10dc) → [`00bb10e0`](#insn-00bb10e0)
- ブロック [`00bb10e0`](#insn-00bb10e0) 範囲 `[['00bb10e0', '00bb10e7']]`
  - `UNCONDITIONAL_JUMP` [`00bb10e4`](#insn-00bb10e4) → [`00bb10fc`](#insn-00bb10fc)
- ブロック [`00bb10e8`](#insn-00bb10e8) 範囲 `[['00bb10e8', '00bb10eb']]`
  - `FALL_THROUGH` [`00bb10e8`](#insn-00bb10e8) → [`00bb10ec`](#insn-00bb10ec)
- ブロック [`00bb10ec`](#insn-00bb10ec) 範囲 `[['00bb10ec', '00bb10ef']]`
  - `CONDITIONAL_JUMP` [`00bb10ec`](#insn-00bb10ec) → [`00bb1164`](#insn-00bb1164)
  - `FALL_THROUGH` [`00bb10ec`](#insn-00bb10ec) → [`00bb10f0`](#insn-00bb10f0)
- ブロック [`00bb10f0`](#insn-00bb10f0) 範囲 `[['00bb10f0', '00bb10fb']]`
  - `CONDITIONAL_JUMP` [`00bb10f8`](#insn-00bb10f8) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb10f8`](#insn-00bb10f8) → [`00bb10fc`](#insn-00bb10fc)
- ブロック [`00bb10fc`](#insn-00bb10fc) 範囲 `[['00bb10fc', '00bb110b']]`
  - `CONDITIONAL_JUMP` [`00bb1108`](#insn-00bb1108) → [`00bb10ec`](#insn-00bb10ec)
  - `FALL_THROUGH` [`00bb1108`](#insn-00bb1108) → [`00bb110c`](#insn-00bb110c)
- ブロック [`00bb110c`](#insn-00bb110c) 範囲 `[['00bb110c', '00bb112f']]`
  - `FALL_THROUGH` [`00bb112c`](#insn-00bb112c) → [`00bb1130`](#insn-00bb1130)
- ブロック [`00bb1130`](#insn-00bb1130) 範囲 `[['00bb1130', '00bb113f']]`
  - `CONDITIONAL_JUMP` [`00bb113c`](#insn-00bb113c) → [`00bb10e8`](#insn-00bb10e8)
  - `FALL_THROUGH` [`00bb113c`](#insn-00bb113c) → [`00bb1140`](#insn-00bb1140)
- ブロック [`00bb1140`](#insn-00bb1140) 範囲 `[['00bb1140', '00bb1143']]`
  - `FALL_THROUGH` [`00bb1140`](#insn-00bb1140) → [`00bb1144`](#insn-00bb1144)
- ブロック [`00bb1144`](#insn-00bb1144) 範囲 `[['00bb1144', '00bb115f']]`
  - `CONDITIONAL_JUMP` [`00bb115c`](#insn-00bb115c) → [`00bb10e8`](#insn-00bb10e8)
  - `FALL_THROUGH` [`00bb115c`](#insn-00bb115c) → [`00bb1160`](#insn-00bb1160)
- ブロック [`00bb1160`](#insn-00bb1160) 範囲 `[['00bb1160', '00bb1163']]`
  - `CONDITIONAL_JUMP` [`00bb1160`](#insn-00bb1160) → [`00bb10f0`](#insn-00bb10f0)
  - `FALL_THROUGH` [`00bb1160`](#insn-00bb1160) → [`00bb1164`](#insn-00bb1164)
- ブロック [`00bb1164`](#insn-00bb1164) 範囲 `[['00bb1164', '00bb116f']]`
  - `FALL_THROUGH` [`00bb116c`](#insn-00bb116c) → [`00bb1170`](#insn-00bb1170)
- ブロック [`00bb1170`](#insn-00bb1170) 範囲 `[['00bb1170', '00bb117b']]`
  - `CONDITIONAL_JUMP` [`00bb1178`](#insn-00bb1178) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb1178`](#insn-00bb1178) → [`00bb117c`](#insn-00bb117c)
- ブロック [`00bb117c`](#insn-00bb117c) 範囲 `[['00bb117c', '00bb117f']]`
  - `FALL_THROUGH` [`00bb117c`](#insn-00bb117c) → [`00bb1180`](#insn-00bb1180)
- ブロック [`00bb1180`](#insn-00bb1180) 範囲 `[['00bb1180', '00bb1183']]`
  - `FALL_THROUGH` [`00bb1180`](#insn-00bb1180) → [`00bb1184`](#insn-00bb1184)
- ブロック [`00bb1184`](#insn-00bb1184) 範囲 `[['00bb1184', '00bb118f']]`
  - `UNCONDITIONAL_JUMP` [`00bb118c`](#insn-00bb118c) → [`00bb1198`](#insn-00bb1198)
- ブロック [`00bb1190`](#insn-00bb1190) 範囲 `[['00bb1190', '00bb1193']]`
  - `CONDITIONAL_JUMP` [`00bb1190`](#insn-00bb1190) → [`00bb1214`](#insn-00bb1214)
  - `FALL_THROUGH` [`00bb1190`](#insn-00bb1190) → [`00bb1194`](#insn-00bb1194)
- ブロック [`00bb1194`](#insn-00bb1194) 範囲 `[['00bb1194', '00bb1197']]`
  - `FALL_THROUGH` [`00bb1194`](#insn-00bb1194) → [`00bb1198`](#insn-00bb1198)
- ブロック [`00bb1198`](#insn-00bb1198) 範囲 `[['00bb1198', '00bb11a7']]`
  - `CONDITIONAL_JUMP` [`00bb11a4`](#insn-00bb11a4) → [`00bb1190`](#insn-00bb1190)
  - `FALL_THROUGH` [`00bb11a4`](#insn-00bb11a4) → [`00bb11a8`](#insn-00bb11a8)
- ブロック [`00bb11a8`](#insn-00bb11a8) 範囲 `[['00bb11a8', '00bb11af']]`
  - `FALL_THROUGH` [`00bb11ac`](#insn-00bb11ac) → [`00bb11b0`](#insn-00bb11b0)
- ブロック [`00bb11b0`](#insn-00bb11b0) 範囲 `[['00bb11b0', '00bb11d3']]`
  - `FALL_THROUGH` [`00bb11d0`](#insn-00bb11d0) → [`00bb11d4`](#insn-00bb11d4)
- ブロック [`00bb11d4`](#insn-00bb11d4) 範囲 `[['00bb11d4', '00bb11db']]`
  - `CONDITIONAL_JUMP` [`00bb11d8`](#insn-00bb11d8) → [`00bb1204`](#insn-00bb1204)
  - `FALL_THROUGH` [`00bb11d8`](#insn-00bb11d8) → [`00bb11dc`](#insn-00bb11dc)
- ブロック [`00bb11dc`](#insn-00bb11dc) 範囲 `[['00bb11dc', '00bb11e7']]`
  - `FALL_THROUGH` [`00bb11e4`](#insn-00bb11e4) → [`00bb11e8`](#insn-00bb11e8)
- ブロック [`00bb11e8`](#insn-00bb11e8) 範囲 `[['00bb11e8', '00bb11fb']]`
  - `CONDITIONAL_JUMP` [`00bb11f8`](#insn-00bb11f8) → [`00bb1204`](#insn-00bb1204)
  - `FALL_THROUGH` [`00bb11f8`](#insn-00bb11f8) → [`00bb11fc`](#insn-00bb11fc)
- ブロック [`00bb11fc`](#insn-00bb11fc) 範囲 `[['00bb11fc', '00bb11ff']]`
  - `CONDITIONAL_JUMP` [`00bb11fc`](#insn-00bb11fc) → [`00bb1194`](#insn-00bb1194)
  - `FALL_THROUGH` [`00bb11fc`](#insn-00bb11fc) → [`00bb1200`](#insn-00bb1200)
- ブロック [`00bb1200`](#insn-00bb1200) 範囲 `[['00bb1200', '00bb1203']]`
  - `UNCONDITIONAL_JUMP` [`00bb1200`](#insn-00bb1200) → [`00bb1214`](#insn-00bb1214)
- ブロック [`00bb1204`](#insn-00bb1204) 範囲 `[['00bb1204', '00bb120b']]`
  - `CONDITIONAL_JUMP` [`00bb1208`](#insn-00bb1208) → [`00bb1194`](#insn-00bb1194)
  - `FALL_THROUGH` [`00bb1208`](#insn-00bb1208) → [`00bb120c`](#insn-00bb120c)
- ブロック [`00bb120c`](#insn-00bb120c) 範囲 `[['00bb120c', '00bb120f']]`
  - `UNCONDITIONAL_JUMP` [`00bb120c`](#insn-00bb120c) → [`00bb1214`](#insn-00bb1214)
- ブロック [`00bb1210`](#insn-00bb1210) 範囲 `[['00bb1210', '00bb1213']]`
  - `CONDITIONAL_JUMP` [`00bb1210`](#insn-00bb1210) → [`00bb1288`](#insn-00bb1288)
  - `FALL_THROUGH` [`00bb1210`](#insn-00bb1210) → [`00bb1214`](#insn-00bb1214)
- ブロック [`00bb1214`](#insn-00bb1214) 範囲 `[['00bb1214', '00bb121f']]`
  - `FALL_THROUGH` [`00bb121c`](#insn-00bb121c) → [`00bb1220`](#insn-00bb1220)
- ブロック [`00bb1220`](#insn-00bb1220) 範囲 `[['00bb1220', '00bb1223']]`
  - `CONDITIONAL_JUMP` [`00bb1220`](#insn-00bb1220) → [`00bb1210`](#insn-00bb1210)
  - `FALL_THROUGH` [`00bb1220`](#insn-00bb1220) → [`00bb1224`](#insn-00bb1224)
- ブロック [`00bb1224`](#insn-00bb1224) 範囲 `[['00bb1224', '00bb123f']]`
  - `FALL_THROUGH` [`00bb123c`](#insn-00bb123c) → [`00bb1240`](#insn-00bb1240)
- ブロック [`00bb1240`](#insn-00bb1240) 範囲 `[['00bb1240', '00bb1257']]`
  - `CONDITIONAL_JUMP` [`00bb1254`](#insn-00bb1254) → [`00bb1280`](#insn-00bb1280)
  - `FALL_THROUGH` [`00bb1254`](#insn-00bb1254) → [`00bb1258`](#insn-00bb1258)
- ブロック [`00bb1258`](#insn-00bb1258) 範囲 `[['00bb1258', '00bb126b']]`
  - `FALL_THROUGH` [`00bb1268`](#insn-00bb1268) → [`00bb126c`](#insn-00bb126c)
- ブロック [`00bb126c`](#insn-00bb126c) 範囲 `[['00bb126c', '00bb1277']]`
  - `CONDITIONAL_JUMP` [`00bb1274`](#insn-00bb1274) → [`00bb1280`](#insn-00bb1280)
  - `FALL_THROUGH` [`00bb1274`](#insn-00bb1274) → [`00bb1278`](#insn-00bb1278)
- ブロック [`00bb1278`](#insn-00bb1278) 範囲 `[['00bb1278', '00bb127b']]`
  - `CONDITIONAL_JUMP` [`00bb1278`](#insn-00bb1278) → [`00bb1214`](#insn-00bb1214)
  - `FALL_THROUGH` [`00bb1278`](#insn-00bb1278) → [`00bb127c`](#insn-00bb127c)
- ブロック [`00bb127c`](#insn-00bb127c) 範囲 `[['00bb127c', '00bb127f']]`
  - `UNCONDITIONAL_JUMP` [`00bb127c`](#insn-00bb127c) → [`00bb1288`](#insn-00bb1288)
- ブロック [`00bb1280`](#insn-00bb1280) 範囲 `[['00bb1280', '00bb1287']]`
  - `CONDITIONAL_JUMP` [`00bb1284`](#insn-00bb1284) → [`00bb1214`](#insn-00bb1214)
  - `FALL_THROUGH` [`00bb1284`](#insn-00bb1284) → [`00bb1288`](#insn-00bb1288)
- ブロック [`00bb1288`](#insn-00bb1288) 範囲 `[['00bb1288', '00bb128f']]`
  - `CONDITIONAL_JUMP` [`00bb128c`](#insn-00bb128c) → [`00bb0c28`](#insn-00bb0c28)
  - `FALL_THROUGH` [`00bb128c`](#insn-00bb128c) → [`00bb1290`](#insn-00bb1290)
- ブロック [`00bb1290`](#insn-00bb1290) 範囲 `[['00bb1290', '00bb129f']]`
  - `UNCONDITIONAL_JUMP` [`00bb129c`](#insn-00bb129c) → [`00bb1180`](#insn-00bb1180)
- ブロック [`00bb12a0`](#insn-00bb12a0) 範囲 `[['00bb12a0', '00bb12a3']]`
  - `FALL_THROUGH` [`00bb12a0`](#insn-00bb12a0) → [`00bb12a4`](#insn-00bb12a4)
- ブロック [`00bb12a4`](#insn-00bb12a4) 範囲 `[['00bb12a4', '00bb12b3']]`
  - `UNCONDITIONAL_JUMP` [`00bb12b0`](#insn-00bb12b0) → [`00bb0c14`](#insn-00bb0c14)
- ブロック [`00bb12b4`](#insn-00bb12b4) 範囲 `[['00bb12b4', '00bb12bb']]`
  - `CONDITIONAL_JUMP` [`00bb12b8`](#insn-00bb12b8) → [`00bb0c14`](#insn-00bb0c14)
  - `FALL_THROUGH` [`00bb12b8`](#insn-00bb12b8) → [`00bb12bc`](#insn-00bb12bc)
- ブロック [`00bb12bc`](#insn-00bb12bc) 範囲 `[['00bb12bc', '00bb12bf']]`
  - `UNCONDITIONAL_JUMP` [`00bb12bc`](#insn-00bb12bc) → [`00bb1580`](#insn-00bb1580)
- ブロック [`00bb12c0`](#insn-00bb12c0) 範囲 `[['00bb12c0', '00bb12c7']]`
  - `FALL_THROUGH` [`00bb12c4`](#insn-00bb12c4) → [`00bb12c8`](#insn-00bb12c8)
- ブロック [`00bb12c8`](#insn-00bb12c8) 範囲 `[['00bb12c8', '00bb12d3']]`
  - `FALL_THROUGH` [`00bb12d0`](#insn-00bb12d0) → [`00bb12d4`](#insn-00bb12d4)
- ブロック [`00bb12d4`](#insn-00bb12d4) 範囲 `[['00bb12d4', '00bb12d7']]`
  - `COMPUTED_JUMP` [`00bb12d4`](#insn-00bb12d4) → [`00bb1580`](#insn-00bb1580)
  - `COMPUTED_JUMP` [`00bb12d4`](#insn-00bb12d4) → [`00bb12d8`](#insn-00bb12d8)
  - `COMPUTED_JUMP` [`00bb12d4`](#insn-00bb12d4) → [`00bb14e0`](#insn-00bb14e0)
  - `COMPUTED_JUMP` [`00bb12d4`](#insn-00bb12d4) → [`00bb150c`](#insn-00bb150c)
  - `COMPUTED_JUMP` [`00bb12d4`](#insn-00bb12d4) → [`00bb153c`](#insn-00bb153c)
- ブロック [`00bb12d8`](#insn-00bb12d8) 範囲 `[['00bb12d8', '00bb12e7']]`
  - `FALL_THROUGH` [`00bb12e4`](#insn-00bb12e4) → [`00bb12e8`](#insn-00bb12e8)
- ブロック [`00bb12e8`](#insn-00bb12e8) 範囲 `[['00bb12e8', '00bb12ef']]`
  - `CONDITIONAL_JUMP` [`00bb12ec`](#insn-00bb12ec) → [`00bb1574`](#insn-00bb1574)
  - `FALL_THROUGH` [`00bb12ec`](#insn-00bb12ec) → [`00bb12f0`](#insn-00bb12f0)
- ブロック [`00bb12f0`](#insn-00bb12f0) 範囲 `[['00bb12f0', '00bb12f3']]`
  - `FALL_THROUGH` [`00bb12f0`](#insn-00bb12f0) → [`00bb12f4`](#insn-00bb12f4)
- ブロック [`00bb12f4`](#insn-00bb12f4) 範囲 `[['00bb12f4', '00bb130f']]`
  - `FALL_THROUGH` [`00bb130c`](#insn-00bb130c) → [`00bb1310`](#insn-00bb1310)
- ブロック [`00bb1310`](#insn-00bb1310) 範囲 `[['00bb1310', '00bb1323']]`
  - `CONDITIONAL_JUMP` [`00bb1320`](#insn-00bb1320) → [`00bb1570`](#insn-00bb1570)
  - `FALL_THROUGH` [`00bb1320`](#insn-00bb1320) → [`00bb1324`](#insn-00bb1324)
- ブロック [`00bb1324`](#insn-00bb1324) 範囲 `[['00bb1324', '00bb1343']]`
  - `CONDITIONAL_JUMP` [`00bb1340`](#insn-00bb1340) → [`00bb1570`](#insn-00bb1570)
  - `FALL_THROUGH` [`00bb1340`](#insn-00bb1340) → [`00bb1344`](#insn-00bb1344)
- ブロック [`00bb1344`](#insn-00bb1344) 範囲 `[['00bb1344', '00bb1347']]`
  - `CONDITIONAL_JUMP` [`00bb1344`](#insn-00bb1344) → [`00bb1578`](#insn-00bb1578)
  - `FALL_THROUGH` [`00bb1344`](#insn-00bb1344) → [`00bb1348`](#insn-00bb1348)
- ブロック [`00bb1348`](#insn-00bb1348) 範囲 `[['00bb1348', '00bb134b']]`
  - `UNCONDITIONAL_JUMP` [`00bb1348`](#insn-00bb1348) → [`00bb1580`](#insn-00bb1580)
- ブロック [`00bb134c`](#insn-00bb134c) 範囲 `[['00bb134c', '00bb136b']]`
  - `CONDITIONAL_JUMP` [`00bb1368`](#insn-00bb1368) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb1368`](#insn-00bb1368) → [`00bb136c`](#insn-00bb136c)
- ブロック [`00bb136c`](#insn-00bb136c) 範囲 `[['00bb136c', '00bb1373']]`
  - `UNCONDITIONAL_JUMP` [`00bb1370`](#insn-00bb1370) → [`00bb1390`](#insn-00bb1390)
- ブロック [`00bb1374`](#insn-00bb1374) 範囲 `[['00bb1374', '00bb1377']]`
  - `FALL_THROUGH` [`00bb1374`](#insn-00bb1374) → [`00bb1378`](#insn-00bb1378)
- ブロック [`00bb1378`](#insn-00bb1378) 範囲 `[['00bb1378', '00bb137b']]`
  - `FALL_THROUGH` [`00bb1378`](#insn-00bb1378) → [`00bb137c`](#insn-00bb137c)
- ブロック [`00bb137c`](#insn-00bb137c) 範囲 `[['00bb137c', '00bb137f']]`
  - `FALL_THROUGH` [`00bb137c`](#insn-00bb137c) → [`00bb1380`](#insn-00bb1380)
- ブロック [`00bb1380`](#insn-00bb1380) 範囲 `[['00bb1380', '00bb138f']]`
  - `CONDITIONAL_JUMP` [`00bb138c`](#insn-00bb138c) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb138c`](#insn-00bb138c) → [`00bb1390`](#insn-00bb1390)
- ブロック [`00bb1390`](#insn-00bb1390) 範囲 `[['00bb1390', '00bb13a7']]`
  - `FALL_THROUGH` [`00bb13a4`](#insn-00bb13a4) → [`00bb13a8`](#insn-00bb13a8)
- ブロック [`00bb13a8`](#insn-00bb13a8) 範囲 `[['00bb13a8', '00bb13ab']]`
  - `FALL_THROUGH` [`00bb13a8`](#insn-00bb13a8) → [`00bb13ac`](#insn-00bb13ac)
- ブロック [`00bb13ac`](#insn-00bb13ac) 範囲 `[['00bb13ac', '00bb13af']]`
  - `CONDITIONAL_JUMP` [`00bb13ac`](#insn-00bb13ac) → [`00bb140c`](#insn-00bb140c)
  - `FALL_THROUGH` [`00bb13ac`](#insn-00bb13ac) → [`00bb13b0`](#insn-00bb13b0)
- ブロック [`00bb13b0`](#insn-00bb13b0) 範囲 `[['00bb13b0', '00bb13bb']]`
  - `FALL_THROUGH` [`00bb13b8`](#insn-00bb13b8) → [`00bb13bc`](#insn-00bb13bc)
- ブロック [`00bb13bc`](#insn-00bb13bc) 範囲 `[['00bb13bc', '00bb13bf']]`
  - `FALL_THROUGH` [`00bb13bc`](#insn-00bb13bc) → [`00bb13c0`](#insn-00bb13c0)
- ブロック [`00bb13c0`](#insn-00bb13c0) 範囲 `[['00bb13c0', '00bb13cf']]`
  - `FALL_THROUGH` [`00bb13cc`](#insn-00bb13cc) → [`00bb13d0`](#insn-00bb13d0)
- ブロック [`00bb13d0`](#insn-00bb13d0) 範囲 `[['00bb13d0', '00bb13d3']]`
  - `FALL_THROUGH` [`00bb13d0`](#insn-00bb13d0) → [`00bb13d4`](#insn-00bb13d4)
- ブロック [`00bb13d4`](#insn-00bb13d4) 範囲 `[['00bb13d4', '00bb13e3']]`
  - `CONDITIONAL_JUMP` [`00bb13e0`](#insn-00bb13e0) → [`00bb1414`](#insn-00bb1414)
  - `FALL_THROUGH` [`00bb13e0`](#insn-00bb13e0) → [`00bb13e4`](#insn-00bb13e4)
- ブロック [`00bb13e4`](#insn-00bb13e4) 範囲 `[['00bb13e4', '00bb13e7']]`
  - `FALL_THROUGH` [`00bb13e4`](#insn-00bb13e4) → [`00bb13e8`](#insn-00bb13e8)
- ブロック [`00bb13e8`](#insn-00bb13e8) 範囲 `[['00bb13e8', '00bb13f7']]`
  - `FALL_THROUGH` [`00bb13f4`](#insn-00bb13f4) → [`00bb13f8`](#insn-00bb13f8)
- ブロック [`00bb13f8`](#insn-00bb13f8) 範囲 `[['00bb13f8', '00bb13fb']]`
  - `FALL_THROUGH` [`00bb13f8`](#insn-00bb13f8) → [`00bb13fc`](#insn-00bb13fc)
- ブロック [`00bb13fc`](#insn-00bb13fc) 範囲 `[['00bb13fc', '00bb1403']]`
  - `CONDITIONAL_JUMP` [`00bb1400`](#insn-00bb1400) → [`00bb1414`](#insn-00bb1414)
  - `FALL_THROUGH` [`00bb1400`](#insn-00bb1400) → [`00bb1404`](#insn-00bb1404)
- ブロック [`00bb1404`](#insn-00bb1404) 範囲 `[['00bb1404', '00bb1407']]`
  - `CONDITIONAL_JUMP` [`00bb1404`](#insn-00bb1404) → [`00bb1380`](#insn-00bb1380)
  - `FALL_THROUGH` [`00bb1404`](#insn-00bb1404) → [`00bb1408`](#insn-00bb1408)
- ブロック [`00bb1408`](#insn-00bb1408) 範囲 `[['00bb1408', '00bb140b']]`
  - `UNCONDITIONAL_JUMP` [`00bb1408`](#insn-00bb1408) → [`00bb141c`](#insn-00bb141c)
- ブロック [`00bb140c`](#insn-00bb140c) 範囲 `[['00bb140c', '00bb140f']]`
  - `CONDITIONAL_JUMP` [`00bb140c`](#insn-00bb140c) → [`00bb1380`](#insn-00bb1380)
  - `FALL_THROUGH` [`00bb140c`](#insn-00bb140c) → [`00bb1410`](#insn-00bb1410)
- ブロック [`00bb1410`](#insn-00bb1410) 範囲 `[['00bb1410', '00bb1413']]`
  - `UNCONDITIONAL_JUMP` [`00bb1410`](#insn-00bb1410) → [`00bb141c`](#insn-00bb141c)
- ブロック [`00bb1414`](#insn-00bb1414) 範囲 `[['00bb1414', '00bb141b']]`
  - `CONDITIONAL_JUMP` [`00bb1418`](#insn-00bb1418) → [`00bb1380`](#insn-00bb1380)
  - `FALL_THROUGH` [`00bb1418`](#insn-00bb1418) → [`00bb141c`](#insn-00bb141c)
- ブロック [`00bb141c`](#insn-00bb141c) 範囲 `[['00bb141c', '00bb141f']]`
  - `FALL_THROUGH` [`00bb141c`](#insn-00bb141c) → [`00bb1420`](#insn-00bb1420)
- ブロック [`00bb1420`](#insn-00bb1420) 範囲 `[['00bb1420', '00bb1423']]`
  - `FALL_THROUGH` [`00bb1420`](#insn-00bb1420) → [`00bb1424`](#insn-00bb1424)
- ブロック [`00bb1424`](#insn-00bb1424) 範囲 `[['00bb1424', '00bb1427']]`
  - `CONDITIONAL_JUMP` [`00bb1424`](#insn-00bb1424) → [`00bb137c`](#insn-00bb137c)
  - `FALL_THROUGH` [`00bb1424`](#insn-00bb1424) → [`00bb1428`](#insn-00bb1428)
- ブロック [`00bb1428`](#insn-00bb1428) 範囲 `[['00bb1428', '00bb1433']]`
  - `FALL_THROUGH` [`00bb1430`](#insn-00bb1430) → [`00bb1434`](#insn-00bb1434)
- ブロック [`00bb1434`](#insn-00bb1434) 範囲 `[['00bb1434', '00bb1437']]`
  - `UNCONDITIONAL_JUMP` [`00bb1434`](#insn-00bb1434) → [`00bb1450`](#insn-00bb1450)
- ブロック [`00bb1438`](#insn-00bb1438) 範囲 `[['00bb1438', '00bb143b']]`
  - `CONDITIONAL_JUMP` [`00bb1438`](#insn-00bb1438) → [`00bb1378`](#insn-00bb1378)
  - `FALL_THROUGH` [`00bb1438`](#insn-00bb1438) → [`00bb143c`](#insn-00bb143c)
- ブロック [`00bb143c`](#insn-00bb143c) 範囲 `[['00bb143c', '00bb1447']]`
  - `FALL_THROUGH` [`00bb1444`](#insn-00bb1444) → [`00bb1448`](#insn-00bb1448)
- ブロック [`00bb1448`](#insn-00bb1448) 範囲 `[['00bb1448', '00bb144f']]`
  - `CONDITIONAL_JUMP` [`00bb144c`](#insn-00bb144c) → [`00bb1374`](#insn-00bb1374)
  - `FALL_THROUGH` [`00bb144c`](#insn-00bb144c) → [`00bb1450`](#insn-00bb1450)
- ブロック [`00bb1450`](#insn-00bb1450) 範囲 `[['00bb1450', '00bb1463']]`
  - `CONDITIONAL_JUMP` [`00bb1460`](#insn-00bb1460) → [`00bb1438`](#insn-00bb1438)
  - `FALL_THROUGH` [`00bb1460`](#insn-00bb1460) → [`00bb1464`](#insn-00bb1464)
- ブロック [`00bb1464`](#insn-00bb1464) 範囲 `[['00bb1464', '00bb1493']]`
  - `FALL_THROUGH` [`00bb1490`](#insn-00bb1490) → [`00bb1494`](#insn-00bb1494)
- ブロック [`00bb1494`](#insn-00bb1494) 範囲 `[['00bb1494', '00bb1497']]`
  - `CONDITIONAL_JUMP` [`00bb1494`](#insn-00bb1494) → [`00bb14c8`](#insn-00bb14c8)
  - `FALL_THROUGH` [`00bb1494`](#insn-00bb1494) → [`00bb1498`](#insn-00bb1498)
- ブロック [`00bb1498`](#insn-00bb1498) 範囲 `[['00bb1498', '00bb14bb']]`
  - `CONDITIONAL_JUMP` [`00bb14b8`](#insn-00bb14b8) → [`00bb14c8`](#insn-00bb14c8)
  - `FALL_THROUGH` [`00bb14b8`](#insn-00bb14b8) → [`00bb14bc`](#insn-00bb14bc)
- ブロック [`00bb14bc`](#insn-00bb14bc) 範囲 `[['00bb14bc', '00bb14c3']]`
  - `CONDITIONAL_JUMP` [`00bb14c0`](#insn-00bb14c0) → [`00bb143c`](#insn-00bb143c)
  - `FALL_THROUGH` [`00bb14c0`](#insn-00bb14c0) → [`00bb14c4`](#insn-00bb14c4)
- ブロック [`00bb14c4`](#insn-00bb14c4) 範囲 `[['00bb14c4', '00bb14c7']]`
  - `UNCONDITIONAL_JUMP` [`00bb14c4`](#insn-00bb14c4) → [`00bb1378`](#insn-00bb1378)
- ブロック [`00bb14c8`](#insn-00bb14c8) 範囲 `[['00bb14c8', '00bb14cb']]`
  - `FALL_THROUGH` [`00bb14c8`](#insn-00bb14c8) → [`00bb14cc`](#insn-00bb14cc)
- ブロック [`00bb14cc`](#insn-00bb14cc) 範囲 `[['00bb14cc', '00bb14cf']]`
  - `FALL_THROUGH` [`00bb14cc`](#insn-00bb14cc) → [`00bb14d0`](#insn-00bb14d0)
- ブロック [`00bb14d0`](#insn-00bb14d0) 範囲 `[['00bb14d0', '00bb14d3']]`
  - `CONDITIONAL_JUMP` [`00bb14d0`](#insn-00bb14d0) → [`00bb143c`](#insn-00bb143c)
  - `FALL_THROUGH` [`00bb14d0`](#insn-00bb14d0) → [`00bb14d4`](#insn-00bb14d4)
- ブロック [`00bb14d4`](#insn-00bb14d4) 範囲 `[['00bb14d4', '00bb14df']]`
  - `UNCONDITIONAL_JUMP` [`00bb14dc`](#insn-00bb14dc) → [`00bb1378`](#insn-00bb1378)
- ブロック [`00bb14e0`](#insn-00bb14e0) 範囲 `[['00bb14e0', '00bb150b']]`
- ブロック [`00bb150c`](#insn-00bb150c) 範囲 `[['00bb150c', '00bb153b']]`
- ブロック [`00bb153c`](#insn-00bb153c) 範囲 `[['00bb153c', '00bb156f']]`
- ブロック [`00bb1570`](#insn-00bb1570) 範囲 `[['00bb1570', '00bb1573']]`
  - `FALL_THROUGH` [`00bb1570`](#insn-00bb1570) → [`00bb1574`](#insn-00bb1574)
- ブロック [`00bb1574`](#insn-00bb1574) 範囲 `[['00bb1574', '00bb1577']]`
  - `CONDITIONAL_JUMP` [`00bb1574`](#insn-00bb1574) → [`00bb1580`](#insn-00bb1580)
  - `FALL_THROUGH` [`00bb1574`](#insn-00bb1574) → [`00bb1578`](#insn-00bb1578)
- ブロック [`00bb1578`](#insn-00bb1578) 範囲 `[['00bb1578', '00bb157f']]`
  - `FALL_THROUGH` [`00bb157c`](#insn-00bb157c) → [`00bb1580`](#insn-00bb1580)
- ブロック [`00bb1580`](#insn-00bb1580) 範囲 `[['00bb1580', '00bb1587']]`
  - `FALL_THROUGH` [`00bb1584`](#insn-00bb1584) → [`00bb1588`](#insn-00bb1588)
- ブロック [`00bb1588`](#insn-00bb1588) 範囲 `[['00bb1588', '00bb159f']]`

## 命令位置別の参照

- [`00bb0bf0`](#insn-00bb0bf0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bf4`](#insn-00bb0bf4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bf8`](#insn-00bb0bf8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bfc`](#insn-00bb0bfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c00`](#insn-00bb0c00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c04`](#insn-00bb0c04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c18`](#insn-00bb0c18) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c24`](#insn-00bb0c24) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c38`](#insn-00bb0c38) → [`00bb12c0`](#insn-00bb12c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c40`](#insn-00bb0c40) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c44`](#insn-00bb0c44) → [`00bb134c`](#insn-00bb134c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c64`](#insn-00bb0c64) → [`00bb0c98`](#insn-00bb0c98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c74`](#insn-00bb0c74) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c90`](#insn-00bb0c90) → [`00bb1a54`](../00bb1/00bb1a54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb1a54` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c94`](#insn-00bb0c94) → [`00bb0ca8`](#insn-00bb0ca8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0c98`](#insn-00bb0c98) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ca4`](#insn-00bb0ca4) → [`00bb15a0`](../00bb1/00bb15a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb15a0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0cc8`](#insn-00bb0cc8) → [`00bb0d28`](#insn-00bb0d28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0cfc`](#insn-00bb0cfc) → [`00bb0d34`](#insn-00bb0d34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d18`](#insn-00bb0d18) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d1c`](#insn-00bb0d1c) → [`00bb0d34`](#insn-00bb0d34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d20`](#insn-00bb0d20) → [`00bb0d2c`](#insn-00bb0d2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d24`](#insn-00bb0d24) → [`00bb0d3c`](#insn-00bb0d3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d28`](#insn-00bb0d28) → [`00bb0d3c`](#insn-00bb0d3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d2c`](#insn-00bb0d2c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d30`](#insn-00bb0d30) → [`00bb0dec`](#insn-00bb0dec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d38`](#insn-00bb0d38) → [`00bb0d2c`](#insn-00bb0d2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d3c`](#insn-00bb0d3c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d40`](#insn-00bb0d40) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d48`](#insn-00bb0d48) → [`00bb0f38`](#insn-00bb0f38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d4c`](#insn-00bb0d4c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d54`](#insn-00bb0d54) → [`00bb0d70`](#insn-00bb0d70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d5c`](#insn-00bb0d5c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d60`](#insn-00bb0d60) → [`00bb0ddc`](#insn-00bb0ddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d6c`](#insn-00bb0d6c) → [`00bb0f38`](#insn-00bb0f38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0d7c`](#insn-00bb0d7c) → [`00bb0d60`](#insn-00bb0d60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0db0`](#insn-00bb0db0) → [`00bb0d58`](#insn-00bb0d58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dcc`](#insn-00bb0dcc) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd0`](#insn-00bb0dd0) → [`00bb0d58`](#insn-00bb0d58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd4`](#insn-00bb0dd4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dd8`](#insn-00bb0dd8) → [`00bb0d64`](#insn-00bb0d64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ddc`](#insn-00bb0ddc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0df8`](#insn-00bb0df8) → [`00bb0fb4`](#insn-00bb0fb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0dfc`](#insn-00bb0dfc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e10`](#insn-00bb0e10) → [`00bb0e1c`](#insn-00bb0e1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e14`](#insn-00bb0e14) → [`00bb0e98`](#insn-00bb0e98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e28`](#insn-00bb0e28) → [`00bb0e14`](#insn-00bb0e14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e5c`](#insn-00bb0e5c) → [`00bb0e88`](#insn-00bb0e88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e78`](#insn-00bb0e78) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e7c`](#insn-00bb0e7c) → [`00bb0e88`](#insn-00bb0e88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e80`](#insn-00bb0e80) → [`00bb0e18`](#insn-00bb0e18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e84`](#insn-00bb0e84) → [`00bb0e98`](#insn-00bb0e98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e8c`](#insn-00bb0e8c) → [`00bb0e18`](#insn-00bb0e18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e90`](#insn-00bb0e90) → [`00bb0e98`](#insn-00bb0e98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0e94`](#insn-00bb0e94) → [`00bb0f0c`](#insn-00bb0f0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ea4`](#insn-00bb0ea4) → [`00bb0e94`](#insn-00bb0e94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ed8`](#insn-00bb0ed8) → [`00bb0f04`](#insn-00bb0f04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ef4`](#insn-00bb0ef4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ef8`](#insn-00bb0ef8) → [`00bb0f04`](#insn-00bb0f04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0efc`](#insn-00bb0efc) → [`00bb0e98`](#insn-00bb0e98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f00`](#insn-00bb0f00) → [`00bb0f0c`](#insn-00bb0f0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f08`](#insn-00bb0f08) → [`00bb0e98`](#insn-00bb0e98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f10`](#insn-00bb0f10) → [`00bb0fc4`](#insn-00bb0fc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f14`](#insn-00bb0f14) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f2c`](#insn-00bb0f2c) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f34`](#insn-00bb0f34) → [`00bb0e00`](#insn-00bb0e00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f38`](#insn-00bb0f38) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f50`](#insn-00bb0f50) → [`00bb10b0`](#insn-00bb10b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f78`](#insn-00bb0f78) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0f88`](#insn-00bb0f88) → [`00bb10c8`](#insn-00bb10c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fa4`](#insn-00bb0fa4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fa8`](#insn-00bb0fa8) → [`00bb10c8`](#insn-00bb10c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fac`](#insn-00bb0fac) → [`00bb10d0`](#insn-00bb10d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fb0`](#insn-00bb0fb0) → [`00bb1170`](#insn-00bb1170) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fb4`](#insn-00bb0fb4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fbc`](#insn-00bb0fbc) → [`00bb0fdc`](#insn-00bb0fdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fc0`](#insn-00bb0fc0) → [`00bb1060`](#insn-00bb1060) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fc4`](#insn-00bb0fc4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fc8`](#insn-00bb0fc8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fcc`](#insn-00bb0fcc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0fd8`](#insn-00bb0fd8) → [`00bb1060`](#insn-00bb1060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ff0`](#insn-00bb0ff0) → [`00bb1050`](#insn-00bb1050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1024`](#insn-00bb1024) → [`00bb10bc`](#insn-00bb10bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1040`](#insn-00bb1040) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1044`](#insn-00bb1044) → [`00bb10bc`](#insn-00bb10bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1048`](#insn-00bb1048) → [`00bb1054`](#insn-00bb1054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb104c`](#insn-00bb104c) → [`00bb1060`](#insn-00bb1060) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1050`](#insn-00bb1050) → [`00bb1060`](#insn-00bb1060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1060`](#insn-00bb1060) → [`00bb108c`](#insn-00bb108c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb106c`](#insn-00bb106c) → [`00bb1d34`](../00bb1/00bb1d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb1d34` · 推定シンボル `None` · 推定型 `None`
- [`00bb1080`](#insn-00bb1080) → [`00bb1d34`](../00bb1/00bb1d34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb1d34` · 推定シンボル `None` · 推定型 `None`
- [`00bb1084`](#insn-00bb1084) → [`00bb12b4`](#insn-00bb12b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1088`](#insn-00bb1088) → [`00bb0c28`](#insn-00bb0c28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1098`](#insn-00bb1098) → [`00bb12a0`](#insn-00bb12a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10a4`](#insn-00bb10a4) → [`00bb0bec`](#insn-00bb0bec) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb0bec` · 推定シンボル `None` · 推定型 `None`
- [`00bb10ac`](#insn-00bb10ac) → [`00bb0c28`](#insn-00bb0c28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10b0`](#insn-00bb10b0) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10b4`](#insn-00bb10b4) → [`00bb10d0`](#insn-00bb10d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10b8`](#insn-00bb10b8) → [`00bb1170`](#insn-00bb1170) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10c0`](#insn-00bb10c0) → [`00bb1054`](#insn-00bb1054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10c4`](#insn-00bb10c4) → [`00bb1060`](#insn-00bb1060) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10cc`](#insn-00bb10cc) → [`00bb1170`](#insn-00bb1170) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10d0`](#insn-00bb10d0) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10d8`](#insn-00bb10d8) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb10e4`](#insn-00bb10e4) → [`00bb10fc`](#insn-00bb10fc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10ec`](#insn-00bb10ec) → [`00bb1164`](#insn-00bb1164) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb10f8`](#insn-00bb10f8) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb1108`](#insn-00bb1108) → [`00bb10ec`](#insn-00bb10ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb113c`](#insn-00bb113c) → [`00bb10e8`](#insn-00bb10e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1158`](#insn-00bb1158) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb115c`](#insn-00bb115c) → [`00bb10e8`](#insn-00bb10e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1160`](#insn-00bb1160) → [`00bb10f0`](#insn-00bb10f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1164`](#insn-00bb1164) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1170`](#insn-00bb1170) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1178`](#insn-00bb1178) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb117c`](#insn-00bb117c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb118c`](#insn-00bb118c) → [`00bb1198`](#insn-00bb1198) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1190`](#insn-00bb1190) → [`00bb1214`](#insn-00bb1214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb11a4`](#insn-00bb11a4) → [`00bb1190`](#insn-00bb1190) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb11d8`](#insn-00bb11d8) → [`00bb1204`](#insn-00bb1204) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb11f4`](#insn-00bb11f4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb11f8`](#insn-00bb11f8) → [`00bb1204`](#insn-00bb1204) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb11fc`](#insn-00bb11fc) → [`00bb1194`](#insn-00bb1194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1200`](#insn-00bb1200) → [`00bb1214`](#insn-00bb1214) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1208`](#insn-00bb1208) → [`00bb1194`](#insn-00bb1194) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb120c`](#insn-00bb120c) → [`00bb1214`](#insn-00bb1214) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1210`](#insn-00bb1210) → [`00bb1288`](#insn-00bb1288) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1220`](#insn-00bb1220) → [`00bb1210`](#insn-00bb1210) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1254`](#insn-00bb1254) → [`00bb1280`](#insn-00bb1280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1270`](#insn-00bb1270) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1274`](#insn-00bb1274) → [`00bb1280`](#insn-00bb1280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1278`](#insn-00bb1278) → [`00bb1214`](#insn-00bb1214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb127c`](#insn-00bb127c) → [`00bb1288`](#insn-00bb1288) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1284`](#insn-00bb1284) → [`00bb1214`](#insn-00bb1214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb128c`](#insn-00bb128c) → [`00bb0c28`](#insn-00bb0c28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1290`](#insn-00bb1290) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb129c`](#insn-00bb129c) → [`00bb1180`](#insn-00bb1180) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb12a8`](#insn-00bb12a8) → [`00bb0bec`](#insn-00bb0bec) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb0bec` · 推定シンボル `None` · 推定型 `None`
- [`00bb12b0`](#insn-00bb12b0) → [`00bb0c14`](#insn-00bb0c14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb12b8`](#insn-00bb12b8) → [`00bb0c14`](#insn-00bb0c14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb12bc`](#insn-00bb12bc) → [`00bb1580`](#insn-00bb1580) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb12cc`](#insn-00bb12cc) → `0030f7d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::switchdataD_0030f7d8` · 推定型 `byte`
- [`00bb12d4`](#insn-00bb12d4) → [`00bb1580`](#insn-00bb1580) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb12d4`](#insn-00bb12d4) → [`00bb12d8`](#insn-00bb12d8) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_2` · 推定型 `None`
- [`00bb12d4`](#insn-00bb12d4) → [`00bb14e0`](#insn-00bb14e0) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_3` · 推定型 `None`
- [`00bb12d4`](#insn-00bb12d4) → [`00bb150c`](#insn-00bb150c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_4` · 推定型 `None`
- [`00bb12d4`](#insn-00bb12d4) → [`00bb153c`](#insn-00bb153c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_5` · 推定型 `None`
- [`00bb12ec`](#insn-00bb12ec) → [`00bb1574`](#insn-00bb1574) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1320`](#insn-00bb1320) → [`00bb1570`](#insn-00bb1570) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb133c`](#insn-00bb133c) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1340`](#insn-00bb1340) → [`00bb1570`](#insn-00bb1570) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1344`](#insn-00bb1344) → [`00bb1578`](#insn-00bb1578) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1348`](#insn-00bb1348) → [`00bb1580`](#insn-00bb1580) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb135c`](#insn-00bb135c) → [`00bb15a0`](../00bb1/00bb15a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb15a0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1368`](#insn-00bb1368) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb1370`](#insn-00bb1370) → [`00bb1390`](#insn-00bb1390) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1378`](#insn-00bb1378) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb138c`](#insn-00bb138c) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb13ac`](#insn-00bb13ac) → [`00bb140c`](#insn-00bb140c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb13e0`](#insn-00bb13e0) → [`00bb1414`](#insn-00bb1414) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb13fc`](#insn-00bb13fc) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1400`](#insn-00bb1400) → [`00bb1414`](#insn-00bb1414) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1404`](#insn-00bb1404) → [`00bb1380`](#insn-00bb1380) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1408`](#insn-00bb1408) → [`00bb141c`](#insn-00bb141c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb140c`](#insn-00bb140c) → [`00bb1380`](#insn-00bb1380) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1410`](#insn-00bb1410) → [`00bb141c`](#insn-00bb141c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1418`](#insn-00bb1418) → [`00bb1380`](#insn-00bb1380) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1424`](#insn-00bb1424) → [`00bb137c`](#insn-00bb137c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1430`](#insn-00bb1430) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1434`](#insn-00bb1434) → [`00bb1450`](#insn-00bb1450) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1438`](#insn-00bb1438) → [`00bb1378`](#insn-00bb1378) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb144c`](#insn-00bb144c) → [`00bb1374`](#insn-00bb1374) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1460`](#insn-00bb1460) → [`00bb1438`](#insn-00bb1438) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1494`](#insn-00bb1494) → [`00bb14c8`](#insn-00bb14c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14a0`](#insn-00bb14a0) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14b4`](#insn-00bb14b4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb14b8`](#insn-00bb14b8) → [`00bb14c8`](#insn-00bb14c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14bc`](#insn-00bb14bc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14c0`](#insn-00bb14c0) → [`00bb143c`](#insn-00bb143c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14c4`](#insn-00bb14c4) → [`00bb1378`](#insn-00bb1378) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14cc`](#insn-00bb14cc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14d0`](#insn-00bb14d0) → [`00bb143c`](#insn-00bb143c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14dc`](#insn-00bb14dc) → [`00bb1378`](#insn-00bb1378) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14e8`](#insn-00bb14e8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14ec`](#insn-00bb14ec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14f0`](#insn-00bb14f0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14f4`](#insn-00bb14f4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14f8`](#insn-00bb14f8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb14fc`](#insn-00bb14fc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1500`](#insn-00bb1500) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1508`](#insn-00bb1508) → [`00bb15a0`](../00bb1/00bb15a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb15a0` · 推定シンボル `None` · 推定型 `None`
- [`00bb1518`](#insn-00bb1518) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb151c`](#insn-00bb151c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1520`](#insn-00bb1520) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1524`](#insn-00bb1524) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1528`](#insn-00bb1528) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb152c`](#insn-00bb152c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1530`](#insn-00bb1530) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1538`](#insn-00bb1538) → [`00bb184c`](../00bb1/00bb184c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb184c` · 推定シンボル `None` · 推定型 `None`
- [`00bb154c`](#insn-00bb154c) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1550`](#insn-00bb1550) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1554`](#insn-00bb1554) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1558`](#insn-00bb1558) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb155c`](#insn-00bb155c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1560`](#insn-00bb1560) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1564`](#insn-00bb1564) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb156c`](#insn-00bb156c) → [`00bb1a54`](../00bb1/00bb1a54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb1a54` · 推定シンボル `None` · 推定型 `None`
- [`00bb1574`](#insn-00bb1574) → [`00bb1580`](#insn-00bb1580) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bb12d4::caseD_0` · 推定型 `None`
- [`00bb1580`](#insn-00bb1580) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1584`](#insn-00bb1584) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1588`](#insn-00bb1588) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb158c`](#insn-00bb158c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1590`](#insn-00bb1590) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb1594`](#insn-00bb1594) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb0bf0`](#insn-00bb0bf0)

~~~json
{
  "source": "00bb0bf0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bf4`](#insn-00bb0bf4)

~~~json
{
  "source": "00bb0bf4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bf8`](#insn-00bb0bf8)

~~~json
{
  "source": "00bb0bf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bfc`](#insn-00bb0bfc)

~~~json
{
  "source": "00bb0bfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c00`](#insn-00bb0c00)

~~~json
{
  "source": "00bb0c00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c04`](#insn-00bb0c04)

~~~json
{
  "source": "00bb0c04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c18`](#insn-00bb0c18)

~~~json
{
  "source": "00bb0c18",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c24`](#insn-00bb0c24)

~~~json
{
  "source": "00bb0c24",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c38`](#insn-00bb0c38)

~~~json
{
  "source": "00bb0c38",
  "target": "00bb12c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c40`](#insn-00bb0c40)

~~~json
{
  "source": "00bb0c40",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c44`](#insn-00bb0c44)

~~~json
{
  "source": "00bb0c44",
  "target": "00bb134c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c64`](#insn-00bb0c64)

~~~json
{
  "source": "00bb0c64",
  "target": "00bb0c98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c74`](#insn-00bb0c74)

~~~json
{
  "source": "00bb0c74",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c90`](#insn-00bb0c90)

~~~json
{
  "source": "00bb0c90",
  "target": "00bb1a54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0c94`](#insn-00bb0c94)

~~~json
{
  "source": "00bb0c94",
  "target": "00bb0ca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0c98`](#insn-00bb0c98)

~~~json
{
  "source": "00bb0c98",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ca4`](#insn-00bb0ca4)

~~~json
{
  "source": "00bb0ca4",
  "target": "00bb15a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0cc8`](#insn-00bb0cc8)

~~~json
{
  "source": "00bb0cc8",
  "target": "00bb0d28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0cfc`](#insn-00bb0cfc)

~~~json
{
  "source": "00bb0cfc",
  "target": "00bb0d34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d18`](#insn-00bb0d18)

~~~json
{
  "source": "00bb0d18",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0d1c`](#insn-00bb0d1c)

~~~json
{
  "source": "00bb0d1c",
  "target": "00bb0d34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d20`](#insn-00bb0d20)

~~~json
{
  "source": "00bb0d20",
  "target": "00bb0d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d24`](#insn-00bb0d24)

~~~json
{
  "source": "00bb0d24",
  "target": "00bb0d3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d28`](#insn-00bb0d28)

~~~json
{
  "source": "00bb0d28",
  "target": "00bb0d3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d2c`](#insn-00bb0d2c)

~~~json
{
  "source": "00bb0d2c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d30`](#insn-00bb0d30)

~~~json
{
  "source": "00bb0d30",
  "target": "00bb0dec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d38`](#insn-00bb0d38)

~~~json
{
  "source": "00bb0d38",
  "target": "00bb0d2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d3c`](#insn-00bb0d3c)

~~~json
{
  "source": "00bb0d3c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d40`](#insn-00bb0d40)

~~~json
{
  "source": "00bb0d40",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d48`](#insn-00bb0d48)

~~~json
{
  "source": "00bb0d48",
  "target": "00bb0f38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d4c`](#insn-00bb0d4c)

~~~json
{
  "source": "00bb0d4c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d54`](#insn-00bb0d54)

~~~json
{
  "source": "00bb0d54",
  "target": "00bb0d70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d5c`](#insn-00bb0d5c)

~~~json
{
  "source": "00bb0d5c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d60`](#insn-00bb0d60)

~~~json
{
  "source": "00bb0d60",
  "target": "00bb0ddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d6c`](#insn-00bb0d6c)

~~~json
{
  "source": "00bb0d6c",
  "target": "00bb0f38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0d7c`](#insn-00bb0d7c)

~~~json
{
  "source": "00bb0d7c",
  "target": "00bb0d60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0db0`](#insn-00bb0db0)

~~~json
{
  "source": "00bb0db0",
  "target": "00bb0d58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dcc`](#insn-00bb0dcc)

~~~json
{
  "source": "00bb0dcc",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0dd0`](#insn-00bb0dd0)

~~~json
{
  "source": "00bb0dd0",
  "target": "00bb0d58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dd4`](#insn-00bb0dd4)

~~~json
{
  "source": "00bb0dd4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dd8`](#insn-00bb0dd8)

~~~json
{
  "source": "00bb0dd8",
  "target": "00bb0d64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ddc`](#insn-00bb0ddc)

~~~json
{
  "source": "00bb0ddc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0df8`](#insn-00bb0df8)

~~~json
{
  "source": "00bb0df8",
  "target": "00bb0fb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0dfc`](#insn-00bb0dfc)

~~~json
{
  "source": "00bb0dfc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e10`](#insn-00bb0e10)

~~~json
{
  "source": "00bb0e10",
  "target": "00bb0e1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e14`](#insn-00bb0e14)

~~~json
{
  "source": "00bb0e14",
  "target": "00bb0e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e28`](#insn-00bb0e28)

~~~json
{
  "source": "00bb0e28",
  "target": "00bb0e14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e5c`](#insn-00bb0e5c)

~~~json
{
  "source": "00bb0e5c",
  "target": "00bb0e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e78`](#insn-00bb0e78)

~~~json
{
  "source": "00bb0e78",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0e7c`](#insn-00bb0e7c)

~~~json
{
  "source": "00bb0e7c",
  "target": "00bb0e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e80`](#insn-00bb0e80)

~~~json
{
  "source": "00bb0e80",
  "target": "00bb0e18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e84`](#insn-00bb0e84)

~~~json
{
  "source": "00bb0e84",
  "target": "00bb0e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e8c`](#insn-00bb0e8c)

~~~json
{
  "source": "00bb0e8c",
  "target": "00bb0e18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e90`](#insn-00bb0e90)

~~~json
{
  "source": "00bb0e90",
  "target": "00bb0e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0e94`](#insn-00bb0e94)

~~~json
{
  "source": "00bb0e94",
  "target": "00bb0f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ea4`](#insn-00bb0ea4)

~~~json
{
  "source": "00bb0ea4",
  "target": "00bb0e94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ed8`](#insn-00bb0ed8)

~~~json
{
  "source": "00bb0ed8",
  "target": "00bb0f04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ef4`](#insn-00bb0ef4)

~~~json
{
  "source": "00bb0ef4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0ef8`](#insn-00bb0ef8)

~~~json
{
  "source": "00bb0ef8",
  "target": "00bb0f04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0efc`](#insn-00bb0efc)

~~~json
{
  "source": "00bb0efc",
  "target": "00bb0e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f00`](#insn-00bb0f00)

~~~json
{
  "source": "00bb0f00",
  "target": "00bb0f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f08`](#insn-00bb0f08)

~~~json
{
  "source": "00bb0f08",
  "target": "00bb0e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f10`](#insn-00bb0f10)

~~~json
{
  "source": "00bb0f10",
  "target": "00bb0fc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f14`](#insn-00bb0f14)

~~~json
{
  "source": "00bb0f14",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f2c`](#insn-00bb0f2c)

~~~json
{
  "source": "00bb0f2c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f34`](#insn-00bb0f34)

~~~json
{
  "source": "00bb0f34",
  "target": "00bb0e00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f38`](#insn-00bb0f38)

~~~json
{
  "source": "00bb0f38",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f50`](#insn-00bb0f50)

~~~json
{
  "source": "00bb0f50",
  "target": "00bb10b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f78`](#insn-00bb0f78)

~~~json
{
  "source": "00bb0f78",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0f88`](#insn-00bb0f88)

~~~json
{
  "source": "00bb0f88",
  "target": "00bb10c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fa4`](#insn-00bb0fa4)

~~~json
{
  "source": "00bb0fa4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0fa8`](#insn-00bb0fa8)

~~~json
{
  "source": "00bb0fa8",
  "target": "00bb10c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fac`](#insn-00bb0fac)

~~~json
{
  "source": "00bb0fac",
  "target": "00bb10d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fb0`](#insn-00bb0fb0)

~~~json
{
  "source": "00bb0fb0",
  "target": "00bb1170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fb4`](#insn-00bb0fb4)

~~~json
{
  "source": "00bb0fb4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fbc`](#insn-00bb0fbc)

~~~json
{
  "source": "00bb0fbc",
  "target": "00bb0fdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fc0`](#insn-00bb0fc0)

~~~json
{
  "source": "00bb0fc0",
  "target": "00bb1060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fc4`](#insn-00bb0fc4)

~~~json
{
  "source": "00bb0fc4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fc8`](#insn-00bb0fc8)

~~~json
{
  "source": "00bb0fc8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fcc`](#insn-00bb0fcc)

~~~json
{
  "source": "00bb0fcc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0fd8`](#insn-00bb0fd8)

~~~json
{
  "source": "00bb0fd8",
  "target": "00bb1060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ff0`](#insn-00bb0ff0)

~~~json
{
  "source": "00bb0ff0",
  "target": "00bb1050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1024`](#insn-00bb1024)

~~~json
{
  "source": "00bb1024",
  "target": "00bb10bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1040`](#insn-00bb1040)

~~~json
{
  "source": "00bb1040",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1044`](#insn-00bb1044)

~~~json
{
  "source": "00bb1044",
  "target": "00bb10bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1048`](#insn-00bb1048)

~~~json
{
  "source": "00bb1048",
  "target": "00bb1054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb104c`](#insn-00bb104c)

~~~json
{
  "source": "00bb104c",
  "target": "00bb1060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1050`](#insn-00bb1050)

~~~json
{
  "source": "00bb1050",
  "target": "00bb1060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1060`](#insn-00bb1060)

~~~json
{
  "source": "00bb1060",
  "target": "00bb108c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb106c`](#insn-00bb106c)

~~~json
{
  "source": "00bb106c",
  "target": "00bb1d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1080`](#insn-00bb1080)

~~~json
{
  "source": "00bb1080",
  "target": "00bb1d34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1084`](#insn-00bb1084)

~~~json
{
  "source": "00bb1084",
  "target": "00bb12b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1088`](#insn-00bb1088)

~~~json
{
  "source": "00bb1088",
  "target": "00bb0c28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1098`](#insn-00bb1098)

~~~json
{
  "source": "00bb1098",
  "target": "00bb12a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10a4`](#insn-00bb10a4)

~~~json
{
  "source": "00bb10a4",
  "target": "00bb0bec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb10ac`](#insn-00bb10ac)

~~~json
{
  "source": "00bb10ac",
  "target": "00bb0c28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10b0`](#insn-00bb10b0)

~~~json
{
  "source": "00bb10b0",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10b4`](#insn-00bb10b4)

~~~json
{
  "source": "00bb10b4",
  "target": "00bb10d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10b8`](#insn-00bb10b8)

~~~json
{
  "source": "00bb10b8",
  "target": "00bb1170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10c0`](#insn-00bb10c0)

~~~json
{
  "source": "00bb10c0",
  "target": "00bb1054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10c4`](#insn-00bb10c4)

~~~json
{
  "source": "00bb10c4",
  "target": "00bb1060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10cc`](#insn-00bb10cc)

~~~json
{
  "source": "00bb10cc",
  "target": "00bb1170",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10d0`](#insn-00bb10d0)

~~~json
{
  "source": "00bb10d0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10d8`](#insn-00bb10d8)

~~~json
{
  "source": "00bb10d8",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10e4`](#insn-00bb10e4)

~~~json
{
  "source": "00bb10e4",
  "target": "00bb10fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10ec`](#insn-00bb10ec)

~~~json
{
  "source": "00bb10ec",
  "target": "00bb1164",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb10f8`](#insn-00bb10f8)

~~~json
{
  "source": "00bb10f8",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1108`](#insn-00bb1108)

~~~json
{
  "source": "00bb1108",
  "target": "00bb10ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb113c`](#insn-00bb113c)

~~~json
{
  "source": "00bb113c",
  "target": "00bb10e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1158`](#insn-00bb1158)

~~~json
{
  "source": "00bb1158",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb115c`](#insn-00bb115c)

~~~json
{
  "source": "00bb115c",
  "target": "00bb10e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1160`](#insn-00bb1160)

~~~json
{
  "source": "00bb1160",
  "target": "00bb10f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1164`](#insn-00bb1164)

~~~json
{
  "source": "00bb1164",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1170`](#insn-00bb1170)

~~~json
{
  "source": "00bb1170",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1178`](#insn-00bb1178)

~~~json
{
  "source": "00bb1178",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb117c`](#insn-00bb117c)

~~~json
{
  "source": "00bb117c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb118c`](#insn-00bb118c)

~~~json
{
  "source": "00bb118c",
  "target": "00bb1198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1190`](#insn-00bb1190)

~~~json
{
  "source": "00bb1190",
  "target": "00bb1214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb11a4`](#insn-00bb11a4)

~~~json
{
  "source": "00bb11a4",
  "target": "00bb1190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb11d8`](#insn-00bb11d8)

~~~json
{
  "source": "00bb11d8",
  "target": "00bb1204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb11f4`](#insn-00bb11f4)

~~~json
{
  "source": "00bb11f4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb11f8`](#insn-00bb11f8)

~~~json
{
  "source": "00bb11f8",
  "target": "00bb1204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb11fc`](#insn-00bb11fc)

~~~json
{
  "source": "00bb11fc",
  "target": "00bb1194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1200`](#insn-00bb1200)

~~~json
{
  "source": "00bb1200",
  "target": "00bb1214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1208`](#insn-00bb1208)

~~~json
{
  "source": "00bb1208",
  "target": "00bb1194",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb120c`](#insn-00bb120c)

~~~json
{
  "source": "00bb120c",
  "target": "00bb1214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1210`](#insn-00bb1210)

~~~json
{
  "source": "00bb1210",
  "target": "00bb1288",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1220`](#insn-00bb1220)

~~~json
{
  "source": "00bb1220",
  "target": "00bb1210",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1254`](#insn-00bb1254)

~~~json
{
  "source": "00bb1254",
  "target": "00bb1280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1270`](#insn-00bb1270)

~~~json
{
  "source": "00bb1270",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1274`](#insn-00bb1274)

~~~json
{
  "source": "00bb1274",
  "target": "00bb1280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1278`](#insn-00bb1278)

~~~json
{
  "source": "00bb1278",
  "target": "00bb1214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb127c`](#insn-00bb127c)

~~~json
{
  "source": "00bb127c",
  "target": "00bb1288",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1284`](#insn-00bb1284)

~~~json
{
  "source": "00bb1284",
  "target": "00bb1214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb128c`](#insn-00bb128c)

~~~json
{
  "source": "00bb128c",
  "target": "00bb0c28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1290`](#insn-00bb1290)

~~~json
{
  "source": "00bb1290",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb129c`](#insn-00bb129c)

~~~json
{
  "source": "00bb129c",
  "target": "00bb1180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12a8`](#insn-00bb12a8)

~~~json
{
  "source": "00bb12a8",
  "target": "00bb0bec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb12b0`](#insn-00bb12b0)

~~~json
{
  "source": "00bb12b0",
  "target": "00bb0c14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12b8`](#insn-00bb12b8)

~~~json
{
  "source": "00bb12b8",
  "target": "00bb0c14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12bc`](#insn-00bb12bc)

~~~json
{
  "source": "00bb12bc",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12cc`](#insn-00bb12cc)

~~~json
{
  "source": "00bb12cc",
  "target": "0030f7d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0030f7d8",
  "offset": 0,
  "size": 1,
  "datatype": "byte",
  "bytes": "aa",
  "capture_start": "0030f7d8",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bb12d4`](#insn-00bb12d4)

~~~json
{
  "source": "00bb12d4",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12d4`](#insn-00bb12d4)

~~~json
{
  "source": "00bb12d4",
  "target": "00bb12d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12d4`](#insn-00bb12d4)

~~~json
{
  "source": "00bb12d4",
  "target": "00bb14e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12d4`](#insn-00bb12d4)

~~~json
{
  "source": "00bb12d4",
  "target": "00bb150c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12d4`](#insn-00bb12d4)

~~~json
{
  "source": "00bb12d4",
  "target": "00bb153c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb12ec`](#insn-00bb12ec)

~~~json
{
  "source": "00bb12ec",
  "target": "00bb1574",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1320`](#insn-00bb1320)

~~~json
{
  "source": "00bb1320",
  "target": "00bb1570",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb133c`](#insn-00bb133c)

~~~json
{
  "source": "00bb133c",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1340`](#insn-00bb1340)

~~~json
{
  "source": "00bb1340",
  "target": "00bb1570",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1344`](#insn-00bb1344)

~~~json
{
  "source": "00bb1344",
  "target": "00bb1578",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1348`](#insn-00bb1348)

~~~json
{
  "source": "00bb1348",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb135c`](#insn-00bb135c)

~~~json
{
  "source": "00bb135c",
  "target": "00bb15a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1368`](#insn-00bb1368)

~~~json
{
  "source": "00bb1368",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1370`](#insn-00bb1370)

~~~json
{
  "source": "00bb1370",
  "target": "00bb1390",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1378`](#insn-00bb1378)

~~~json
{
  "source": "00bb1378",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb138c`](#insn-00bb138c)

~~~json
{
  "source": "00bb138c",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb13ac`](#insn-00bb13ac)

~~~json
{
  "source": "00bb13ac",
  "target": "00bb140c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb13e0`](#insn-00bb13e0)

~~~json
{
  "source": "00bb13e0",
  "target": "00bb1414",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb13fc`](#insn-00bb13fc)

~~~json
{
  "source": "00bb13fc",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1400`](#insn-00bb1400)

~~~json
{
  "source": "00bb1400",
  "target": "00bb1414",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1404`](#insn-00bb1404)

~~~json
{
  "source": "00bb1404",
  "target": "00bb1380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1408`](#insn-00bb1408)

~~~json
{
  "source": "00bb1408",
  "target": "00bb141c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb140c`](#insn-00bb140c)

~~~json
{
  "source": "00bb140c",
  "target": "00bb1380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1410`](#insn-00bb1410)

~~~json
{
  "source": "00bb1410",
  "target": "00bb141c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1418`](#insn-00bb1418)

~~~json
{
  "source": "00bb1418",
  "target": "00bb1380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1424`](#insn-00bb1424)

~~~json
{
  "source": "00bb1424",
  "target": "00bb137c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1430`](#insn-00bb1430)

~~~json
{
  "source": "00bb1430",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1434`](#insn-00bb1434)

~~~json
{
  "source": "00bb1434",
  "target": "00bb1450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1438`](#insn-00bb1438)

~~~json
{
  "source": "00bb1438",
  "target": "00bb1378",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb144c`](#insn-00bb144c)

~~~json
{
  "source": "00bb144c",
  "target": "00bb1374",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1460`](#insn-00bb1460)

~~~json
{
  "source": "00bb1460",
  "target": "00bb1438",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1494`](#insn-00bb1494)

~~~json
{
  "source": "00bb1494",
  "target": "00bb14c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14a0`](#insn-00bb14a0)

~~~json
{
  "source": "00bb14a0",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14b4`](#insn-00bb14b4)

~~~json
{
  "source": "00bb14b4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb14b8`](#insn-00bb14b8)

~~~json
{
  "source": "00bb14b8",
  "target": "00bb14c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14bc`](#insn-00bb14bc)

~~~json
{
  "source": "00bb14bc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14c0`](#insn-00bb14c0)

~~~json
{
  "source": "00bb14c0",
  "target": "00bb143c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14c4`](#insn-00bb14c4)

~~~json
{
  "source": "00bb14c4",
  "target": "00bb1378",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14cc`](#insn-00bb14cc)

~~~json
{
  "source": "00bb14cc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14d0`](#insn-00bb14d0)

~~~json
{
  "source": "00bb14d0",
  "target": "00bb143c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14dc`](#insn-00bb14dc)

~~~json
{
  "source": "00bb14dc",
  "target": "00bb1378",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14e8`](#insn-00bb14e8)

~~~json
{
  "source": "00bb14e8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14ec`](#insn-00bb14ec)

~~~json
{
  "source": "00bb14ec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14f0`](#insn-00bb14f0)

~~~json
{
  "source": "00bb14f0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14f4`](#insn-00bb14f4)

~~~json
{
  "source": "00bb14f4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14f8`](#insn-00bb14f8)

~~~json
{
  "source": "00bb14f8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb14fc`](#insn-00bb14fc)

~~~json
{
  "source": "00bb14fc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1500`](#insn-00bb1500)

~~~json
{
  "source": "00bb1500",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1508`](#insn-00bb1508)

~~~json
{
  "source": "00bb1508",
  "target": "00bb15a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1518`](#insn-00bb1518)

~~~json
{
  "source": "00bb1518",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb151c`](#insn-00bb151c)

~~~json
{
  "source": "00bb151c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1520`](#insn-00bb1520)

~~~json
{
  "source": "00bb1520",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1524`](#insn-00bb1524)

~~~json
{
  "source": "00bb1524",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1528`](#insn-00bb1528)

~~~json
{
  "source": "00bb1528",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb152c`](#insn-00bb152c)

~~~json
{
  "source": "00bb152c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1530`](#insn-00bb1530)

~~~json
{
  "source": "00bb1530",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1538`](#insn-00bb1538)

~~~json
{
  "source": "00bb1538",
  "target": "00bb184c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb154c`](#insn-00bb154c)

~~~json
{
  "source": "00bb154c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1550`](#insn-00bb1550)

~~~json
{
  "source": "00bb1550",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1554`](#insn-00bb1554)

~~~json
{
  "source": "00bb1554",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1558`](#insn-00bb1558)

~~~json
{
  "source": "00bb1558",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb155c`](#insn-00bb155c)

~~~json
{
  "source": "00bb155c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1560`](#insn-00bb1560)

~~~json
{
  "source": "00bb1560",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1564`](#insn-00bb1564)

~~~json
{
  "source": "00bb1564",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb156c`](#insn-00bb156c)

~~~json
{
  "source": "00bb156c",
  "target": "00bb1a54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb1574`](#insn-00bb1574)

~~~json
{
  "source": "00bb1574",
  "target": "00bb1580",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1580`](#insn-00bb1580)

~~~json
{
  "source": "00bb1580",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1584`](#insn-00bb1584)

~~~json
{
  "source": "00bb1584",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1588`](#insn-00bb1588)

~~~json
{
  "source": "00bb1588",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb158c`](#insn-00bb158c)

~~~json
{
  "source": "00bb158c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1590`](#insn-00bb1590)

~~~json
{
  "source": "00bb1590",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb1594`](#insn-00bb1594)

~~~json
{
  "source": "00bb1594",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

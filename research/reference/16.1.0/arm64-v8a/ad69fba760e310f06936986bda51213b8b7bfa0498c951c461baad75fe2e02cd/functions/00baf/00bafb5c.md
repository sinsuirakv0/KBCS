# 00bafb5c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bac220`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-afd6819bd45ad7409ec2d39297f1ecb9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bafb5c",
  "name": "FUN_00bafb5c",
  "size": 2332,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "461c54fa17b12ce782b55278527b890a32805d8364d3ead577cf85d2318dfeef",
  "source_text_sha256": "461c54fa17b12ce782b55278527b890a32805d8364d3ead577cf85d2318dfeef",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bafb5c",
        "00bb0477"
      ]
    ],
    "bytes_sha256": "7da8ccb0a4178ce3e9ef6a141c8caeda8aa9525fc49534de31b66fc60e1801c9",
    "instruction_count": 583,
    "instruction_bytes": 2332,
    "body_bytes": 2332,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b84a8c](../00b84/00b84a8c.md)
- [00b84e68](../00b84/00b84e68.md)

## 呼び出し先

- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5d200](../00c5d/00c5d200.md)
- [00c5d210](../00c5d/00c5d210.md)
- [00c60e00](../00c60/00c60e00.md)
- [00c60e10](../00c60/00c60e10.md)
- [00c61da0](../00c61/00c61da0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 24873 bytes

~~~c

void FUN_00bafb5c(byte **param_1,byte **param_2,long param_3)

{
  byte *pbVar1;
  long lVar2;
  bool bVar3;
  ulong uVar4;
  longlong lVar5;
  int iVar6;
  byte *pbVar7;
  long lVar8;
  byte bVar9;
  byte bVar10;
  ushort uVar11;
  ushort uVar12;
  uint uVar13;
  uint uVar14;
  byte *pbVar15;
  float fVar16;
  double dVar17;
  float fVar18;
  double dVar19;
  byte *local_40;
  long local_38;
  
  lVar2 = tpidr_el0;
  local_38 = *(long *)(lVar2 + 0x28);
  switch(*(undefined4 *)(param_3 + 0xa0)) {
  case 0:
                    /* try { // try from 00bafba8 to 00cafbb7 has its CatchHandler @ 00baff8c */
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafbb8 to 00cafbcb has its CatchHandler @ 00baff88 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar13 = (uint)*pbVar15;
      if (*pbVar15 != 0) {
        lVar8 = 1;
        do {
          if (uVar13 - 0x30 < 10) goto LAB_00baff8c;
          uVar13 = (uint)pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (uVar13 != 0);
      }
LAB_00baffbc:
                    /* catch() { ... } // from try @ 00bafac0 with catch @ 00baffc4 */
                    /* catch() { ... } // from try @ 00bafe34 with catch @ 00baffc8 */
      iVar6 = 10;
      goto LAB_00baffd0;
    }
    goto LAB_00bafe0c;
  case 1:
                    /* try { // try from 00bafe08 to 00cafe13 has its CatchHandler @ 00baffd8 */
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      bVar9 = *pbVar15;
      if (bVar9 != 0) {
        lVar8 = 1;
        do {
          uVar13 = (uint)bVar9;
          if (uVar13 - 0x30 < 10) goto LAB_00baff8c;
                    /* try { // try from 00baff7c to 00caff87 has its CatchHandler @ 00bb0824 */
          bVar9 = pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (bVar9 != 0);
      }
      goto LAB_00baffbc;
    }
    goto LAB_00bafe0c;
  case 2:
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafd94 to 00cafd9f has its CatchHandler @ 00bb0014 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      bVar9 = *pbVar15;
      if (bVar9 != 0) {
        lVar8 = 1;
        do {
          uVar13 = (uint)bVar9;
                    /* try { // try from 00bafdb8 to 00cafdc3 has its CatchHandler @ 00bb0010 */
          if (uVar13 - 0x30 < 10) goto LAB_00baff8c;
          bVar9 = pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (bVar9 != 0);
      }
      goto LAB_00baffbc;
    }
    goto LAB_00bafe0c;
  case 3:
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafed8 to 00caff47 has its CatchHandler @ 00bb0654 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar13 = (uint)*pbVar15;
      if (*pbVar15 != 0) {
        lVar8 = 1;
        do {
          if (uVar13 - 0x30 < 10) {
                    /* catch() { ... } // from try @ 00baf1b4 with catch @ 00bb010c */
                    /* catch() { ... } // from try @ 00baf130 with catch @ 00bb0110 */
            if ((uVar13 == 0x30) && ((pbVar15[lVar8] & 0xdf) == 0x58)) {
                    /* catch() { ... } // from try @ 00baf770 with catch @ 00bb0128 */
              iVar6 = 0x10;
                    /* catch() { ... } // from try @ 00baf750 with catch @ 00bb012c */
              goto LAB_00bb0148;
            }
            break;
          }
          uVar13 = (uint)pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (uVar13 != 0);
      }
                    /* catch() { ... } // from try @ 00baf464 with catch @ 00bb013c */
                    /* catch() { ... } // from try @ 00baf448 with catch @ 00bb0140 */
      iVar6 = 10;
LAB_00bb0148:
      local_40 = pbVar15;
                    /* catch() { ... } // from try @ 00baea84 with catch @ 00bb0150 */
      lVar5 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                        *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
                    /* catch() { ... } // from try @ 00baea64 with catch @ 00bb0154 */
      bVar9 = 0;
                    /* catch() { ... } // from try @ 00bae76c with catch @ 00bb0164 */
                    /* catch() { ... } // from try @ 00bae74c with catch @ 00bb0168 */
      if ((local_40 != pbVar15) && (*local_40 == 0)) {
        if (lVar5 < 0x80) {
          bVar9 = (byte)lVar5;
          if (lVar5 < -0x7f) {
            bVar9 = 0x80;
          }
        }
        else {
                    /* catch() { ... } // from try @ 00baf724 with catch @ 00bb0178 */
          bVar9 = 0x7f;
                    /* catch() { ... } // from try @ 00baf700 with catch @ 00bb017c */
        }
      }
    }
    else {
      bVar9 = 0;
    }
    bVar10 = bVar9;
    if (param_1 != (byte **)0x0) {
      bVar10 = *(byte *)param_1;
    }
                    /* catch() { ... } // from try @ 00bae548 with catch @ 00bb03e4 */
    if (param_2 != (byte **)0x0) {
                    /* catch() { ... } // from try @ 00baf520 with catch @ 00bb03e8 */
      bVar9 = *(byte *)param_2;
    }
                    /* catch() { ... } // from try @ 00baf218 with catch @ 00bb03ec */
                    /* catch() { ... } // from try @ 00baf178 with catch @ 00bb03f0 */
                    /* catch() { ... } // from try @ 00baf0f0 with catch @ 00bb03f4 */
    bVar3 = (char)bVar10 < (char)bVar9;
    break;
  case 4:
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafc78 to 00cafc83 has its CatchHandler @ 00bb00d0 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      bVar9 = *pbVar15;
      if (bVar9 != 0) {
                    /* try { // try from 00bafc8c to 00cafc8f has its CatchHandler @ 00bb00b0 */
        lVar8 = 1;
        do {
          uVar13 = (uint)bVar9;
          if (uVar13 - 0x30 < 10) goto LAB_00baff8c;
          bVar9 = pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (bVar9 != 0);
      }
      goto LAB_00baffbc;
    }
LAB_00bafe0c:
    uVar13 = 0;
joined_r0x00bb0004:
    uVar14 = uVar13;
    if (param_1 != (byte **)0x0) {
      uVar14 = (uint)*(byte *)param_1;
    }
    if (param_2 != (byte **)0x0) {
                    /* catch() { ... } // from try @ 00bafdb8 with catch @ 00bb0010 */
      uVar13 = (uint)*(byte *)param_2;
    }
                    /* catch() { ... } // from try @ 00bafd94 with catch @ 00bb0014 */
    bVar3 = (uVar13 & 0xff) <= (uVar14 & 0xff);
LAB_00bb001c:
    bVar3 = !bVar3;
    break;
  case 5:
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* catch() { ... } // from try @ 00bafd1c with catch @ 00bb0050 */
      pbVar15 = (byte *)(param_3 + 0xc1);
                    /* catch() { ... } // from try @ 00bafcf8 with catch @ 00bb0054 */
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar13 = (uint)*pbVar15;
      if (*pbVar15 != 0) {
        lVar8 = 1;
        do {
                    /* catch() { ... } // from try @ 00baf9b0 with catch @ 00bb0064 */
          if (uVar13 - 0x30 < 10) {
                    /* catch() { ... } // from try @ 00baf660 with catch @ 00bb0228 */
                    /* catch() { ... } // from try @ 00baf634 with catch @ 00bb0238 */
                    /* catch() { ... } // from try @ 00baf358 with catch @ 00bb023c */
            if ((uVar13 == 0x30) && ((pbVar15[lVar8] & 0xdf) == 0x58)) {
                    /* catch() { ... } // from try @ 00baf32c with catch @ 00bb024c */
              iVar6 = 0x10;
                    /* catch() { ... } // from try @ 00bae97c with catch @ 00bb0250 */
              goto LAB_00bb026c;
            }
            break;
          }
                    /* catch() { ... } // from try @ 00baf984 with catch @ 00bb0074 */
          uVar13 = (uint)pbVar15[lVar8];
                    /* catch() { ... } // from try @ 00baf960 with catch @ 00bb0078 */
          lVar8 = lVar8 + 1;
        } while (uVar13 != 0);
      }
                    /* catch() { ... } // from try @ 00bae950 with catch @ 00bb0260 */
                    /* catch() { ... } // from try @ 00bae664 with catch @ 00bb0264 */
      iVar6 = 10;
LAB_00bb026c:
      local_40 = pbVar15;
                    /* catch() { ... } // from try @ 00bae638 with catch @ 00bb0274 */
      lVar5 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                        *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
                    /* catch() { ... } // from try @ 00baf614 with catch @ 00bb0278 */
      uVar11 = 0;
                    /* catch() { ... } // from try @ 00baf5e8 with catch @ 00bb0288 */
                    /* catch() { ... } // from try @ 00baf30c with catch @ 00bb028c */
      if ((local_40 != pbVar15) && (*local_40 == 0)) {
        if (lVar5 < 0x8000) {
                    /* catch() { ... } // from try @ 00bae83c with catch @ 00bb03fc */
                    /* catch() { ... } // from try @ 00bae524 with catch @ 00bb0400 */
                    /* catch() { ... } // from try @ 00bafeb8 with catch @ 00bb0404 */
          uVar11 = (ushort)lVar5;
          if (lVar5 < -0x7fff) {
            uVar11 = 0x8000;
          }
        }
        else {
                    /* catch() { ... } // from try @ 00baf2e0 with catch @ 00bb029c */
          uVar11 = 0x7fff;
                    /* catch() { ... } // from try @ 00bae930 with catch @ 00bb02a0 */
        }
      }
    }
    else {
      uVar11 = 0;
    }
    uVar12 = uVar11;
    if (param_1 != (byte **)0x0) {
      uVar12 = *(ushort *)param_1;
    }
    if (param_2 != (byte **)0x0) {
      uVar11 = *(ushort *)param_2;
    }
    bVar3 = (short)uVar12 < (short)uVar11;
    break;
  case 6:
                    /* try { // try from 00bafe34 to 00cafe3f has its CatchHandler @ 00baffc8 */
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* catch() { ... } // from try @ 00bafccc with catch @ 00bb0088 */
                    /* catch() { ... } // from try @ 00bafcac with catch @ 00bb008c */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar13 = (uint)*pbVar15;
                    /* catch() { ... } // from try @ 00baf934 with catch @ 00bb009c */
      if (*pbVar15 != 0) {
                    /* catch() { ... } // from try @ 00baf914 with catch @ 00bb00a0 */
        lVar8 = 1;
        do {
                    /* catch() { ... } // from try @ 00bafc8c with catch @ 00bb00b0 */
          if (uVar13 - 0x30 < 10) {
                    /* catch() { ... } // from try @ 00bae904 with catch @ 00bb02b0 */
                    /* catch() { ... } // from try @ 00bae618 with catch @ 00bb02b4 */
            if ((uVar13 == 0x30) && ((pbVar15[lVar8] & 0xdf) == 0x58)) {
                    /* catch() { ... } // from try @ 00bae5ec with catch @ 00bb02c4 */
                    /* catch() { ... } // from try @ 00baf5c4 with catch @ 00bb02c8 */
              iVar6 = 0x10;
              goto LAB_00bb02ec;
            }
            break;
          }
          uVar13 = (uint)pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (uVar13 != 0);
      }
                    /* catch() { ... } // from try @ 00baf2bc with catch @ 00bb02d8 */
                    /* catch() { ... } // from try @ 00bae8e0 with catch @ 00bb02e8 */
      iVar6 = 10;
LAB_00bb02ec:
      local_40 = pbVar15;
      uVar4 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                        *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
                    /* catch() { ... } // from try @ 00bae5c8 with catch @ 00bb02f8 */
      uVar13 = 0;
                    /* catch() { ... } // from try @ 00baf598 with catch @ 00bb0308 */
                    /* catch() { ... } // from try @ 00baf578 with catch @ 00bb030c */
      if (((local_40 != pbVar15) && (*local_40 == 0)) && (uVar13 = (uint)uVar4, 0xfffe < uVar4)) {
        uVar13 = 0xffff;
      }
    }
    else {
      uVar13 = 0;
    }
                    /* catch() { ... } // from try @ 00baf270 with catch @ 00bb0320 */
    uVar14 = uVar13;
    if (param_1 != (byte **)0x0) {
      uVar14 = (uint)*(ushort *)param_1;
    }
    if (param_2 != (byte **)0x0) {
      uVar13 = (uint)*(ushort *)param_2;
    }
                    /* catch() { ... } // from try @ 00bae8b4 with catch @ 00bb0330 */
                    /* catch() { ... } // from try @ 00bae894 with catch @ 00bb0334 */
    bVar3 = (uVar13 & 0xffff) <= (uVar14 & 0xffff);
    goto LAB_00bb001c;
  case 7:
                    /* try { // try from 00bafde4 to 00cafdef has its CatchHandler @ 00baffdc */
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar13 = (uint)*pbVar15;
      if (*pbVar15 != 0) {
        lVar8 = 1;
        do {
          if (uVar13 - 0x30 < 10) {
                    /* catch() { ... } // from try @ 00baf41c with catch @ 00bb018c */
                    /* catch() { ... } // from try @ 00baf3f8 with catch @ 00bb0190 */
            if ((uVar13 == 0x30) && ((pbVar15[lVar8] & 0xdf) == 0x58)) {
                    /* catch() { ... } // from try @ 00baea38 with catch @ 00bb01a0 */
                    /* catch() { ... } // from try @ 00baea14 with catch @ 00bb01a4 */
              iVar6 = 0x10;
              goto LAB_00bb01c8;
            }
            break;
          }
          uVar13 = (uint)pbVar15[lVar8];
          lVar8 = lVar8 + 1;
        } while (uVar13 != 0);
      }
                    /* catch() { ... } // from try @ 00bae720 with catch @ 00bb01b4 */
                    /* catch() { ... } // from try @ 00bae6fc with catch @ 00bb01b8 */
      iVar6 = 10;
LAB_00bb01c8:
                    /* catch() { ... } // from try @ 00baf6d4 with catch @ 00bb01c8 */
      local_40 = pbVar15;
                    /* catch() { ... } // from try @ 00baf6b0 with catch @ 00bb01cc */
      lVar5 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                        *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
      fVar18 = 0.0;
                    /* catch() { ... } // from try @ 00baf3cc with catch @ 00bb01dc */
                    /* catch() { ... } // from try @ 00baf3a8 with catch @ 00bb01e0 */
                    /* catch() { ... } // from try @ 00bae9e8 with catch @ 00bb01f0 */
                    /* catch() { ... } // from try @ 00bae9cc with catch @ 00bb01f4 */
                    /* catch() { ... } // from try @ 00bae6d0 with catch @ 00bb0204 */
      if ((((local_40 != pbVar15) && (*local_40 == 0)) && (fVar18 = NAN, lVar5 < 0x80000000)) &&
         (fVar18 = (float)lVar5, lVar5 < -0x7fffffff)) {
        fVar18 = -0.0;
      }
    }
    else {
      fVar18 = 0.0;
    }
    fVar16 = fVar18;
    if (param_1 != (byte **)0x0) {
      fVar16 = *(float *)param_1;
    }
    if (param_2 != (byte **)0x0) {
                    /* catch() { ... } // from try @ 00baf684 with catch @ 00bb0218 */
      fVar18 = *(float *)param_2;
    }
                    /* catch() { ... } // from try @ 00baf37c with catch @ 00bb021c */
                    /* catch() { ... } // from try @ 00bae9a0 with catch @ 00bb0220 */
    bVar3 = (int)fVar16 < (int)fVar18;
                    /* catch() { ... } // from try @ 00bae688 with catch @ 00bb0224 */
    break;
  case 8:
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* catch() { ... } // from try @ 00bafc78 with catch @ 00bb00d0 */
      pbVar15 = (byte *)(param_3 + 0xc1);
                    /* catch() { ... } // from try @ 00bafc54 with catch @ 00bb00d4 */
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
                    /* catch() { ... } // from try @ 00baf8f4 with catch @ 00bb00d8 */
      uVar13 = (uint)*pbVar15;
      if (*pbVar15 != 0) {
        lVar8 = 1;
        do {
          if (uVar13 - 0x30 < 10) {
                    /* catch() { ... } // from try @ 00bae59c with catch @ 00bb0344 */
                    /* catch() { ... } // from try @ 00bae57c with catch @ 00bb0348 */
            if ((uVar13 == 0x30) && ((pbVar15[lVar8] & 0xdf) == 0x58)) {
                    /* catch() { ... } // from try @ 00baf558 with catch @ 00bb0358 */
              iVar6 = 0x10;
              goto LAB_00bb0380;
            }
            break;
          }
          uVar13 = (uint)pbVar15[lVar8];
                    /* catch() { ... } // from try @ 00baf8e0 with catch @ 00bb00f8 */
          lVar8 = lVar8 + 1;
                    /* catch() { ... } // from try @ 00baf8bc with catch @ 00bb00fc */
        } while (uVar13 != 0);
      }
                    /* catch() { ... } // from try @ 00baf544 with catch @ 00bb0378 */
                    /* catch() { ... } // from try @ 00baf250 with catch @ 00bb037c */
      iVar6 = 10;
LAB_00bb0380:
      local_40 = pbVar15;
      uVar4 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                        *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
      fVar18 = 0.0;
                    /* catch() { ... } // from try @ 00baf23c with catch @ 00bb039c */
                    /* catch() { ... } // from try @ 00bae874 with catch @ 00bb03a0 */
      if (((local_40 != pbVar15) && (*local_40 == 0)) && (fVar18 = (float)uVar4, 0xfffffffe < uVar4)
         ) {
        fVar18 = -NAN;
      }
    }
    else {
      fVar18 = 0.0;
                    /* try { // try from 00bafe58 to 00cafe63 has its CatchHandler @ 00baffac */
    }
    fVar16 = fVar18;
    if (param_1 != (byte **)0x0) {
      fVar16 = *(float *)param_1;
    }
    if (param_2 != (byte **)0x0) {
                    /* catch() { ... } // from try @ 00bae860 with catch @ 00bb03c0 */
      fVar18 = *(float *)param_2;
    }
                    /* catch() { ... } // from try @ 00bae55c with catch @ 00bb03c4 */
    bVar3 = (uint)fVar18 <= (uint)fVar16;
    goto LAB_00bb001c;
  case 9:
    local_40 = (byte *)0x0;
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafccc to 00cafcd7 has its CatchHandler @ 00bb0088 */
      lVar8 = param_3 + 0xc1;
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        lVar8 = *(long *)(param_3 + 0xd0);
      }
      _ZN11flatbuffers19StringToIntegerImplIlEEbPT_PKcib(&local_40,lVar8,0,1);
    }
    if (param_1 == (byte **)0x0) {
      param_1 = &local_40;
    }
    if (param_2 == (byte **)0x0) {
      param_2 = &local_40;
    }
                    /* try { // try from 00bafcf8 to 00cafd03 has its CatchHandler @ 00bb0054 */
    bVar3 = (long)*param_1 < (long)*param_2;
    break;
  case 10:
    local_40 = (byte *)0x0;
    if ((param_1 == (byte **)0x0) || (param_2 == (byte **)0x0)) {
      pbVar15 = (byte *)(param_3 + 0xc1);
                    /* try { // try from 00bafe84 to 00cafe8f has its CatchHandler @ 00baff9c */
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      uVar4 = _ZN11flatbuffers19StringToIntegerImplImEEbPT_PKcib(&local_40,pbVar15,0,1);
      if ((local_40 != (byte *)0x0) && ((uVar4 & 1) != 0)) {
        uVar13 = (uint)*pbVar15;
        pbVar7 = pbVar15;
        if (*pbVar15 != 0) {
          do {
                    /* try { // try from 00bafeb8 to 00cafed7 has its CatchHandler @ 00bb0404 */
            if (uVar13 - 0x30 < 10) break;
            pbVar7 = pbVar7 + 1;
            uVar13 = (uint)*pbVar7;
          } while (uVar13 != 0);
        }
        pbVar1 = pbVar7 + -1;
        if (pbVar7 <= pbVar15) {
          pbVar1 = pbVar7;
        }
        if (*pbVar1 == 0x2d) {
          local_40 = (byte *)0xffffffffffffffff;
        }
      }
    }
    if (param_1 == (byte **)0x0) {
      param_1 = &local_40;
    }
    if (param_2 == (byte **)0x0) {
      param_2 = &local_40;
    }
    bVar3 = *param_2 <= *param_1;
                    /* catch() { ... } // from try @ 00bafc0c with catch @ 00bb0470 */
    goto LAB_00bb001c;
  case 0xb:
    if ((param_1 == (byte **)0x0) || (fVar18 = 0.0, param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafc0c to 00cafc27 has its CatchHandler @ 00bb0470 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      local_40 = pbVar15;
      fVar16 = strtof((char *)pbVar15,(char **)&local_40);
      fVar18 = 0.0;
      if (((local_40 != pbVar15) && (*local_40 == 0)) && (fVar18 = fVar16, NAN(fVar16))) {
        fVar18 = NAN;
      }
    }
    fVar16 = fVar18;
    if (param_1 != (byte **)0x0) {
                    /* try { // try from 00bafc54 to 00cafc5f has its CatchHandler @ 00bb00d4 */
      fVar16 = *(float *)param_1;
    }
    if (param_2 != (byte **)0x0) {
      fVar18 = *(float *)param_2;
    }
    bVar3 = fVar16 < fVar18;
    break;
  case 0xc:
    if ((param_1 == (byte **)0x0) || (dVar19 = 0.0, param_2 == (byte **)0x0)) {
                    /* try { // try from 00bafd1c to 00cafd27 has its CatchHandler @ 00bb0050 */
      pbVar15 = (byte *)(param_3 + 0xc1);
      if ((*(byte *)(param_3 + 0xc0) & 1) != 0) {
        pbVar15 = *(byte **)(param_3 + 0xd0);
      }
      local_40 = pbVar15;
      dVar17 = strtod((char *)pbVar15,(char **)&local_40);
      dVar19 = 0.0;
                    /* try { // try from 00bafd48 to 00cafd53 has its CatchHandler @ 00bb0040 */
      if (((local_40 != pbVar15) && (*local_40 == 0)) && (dVar19 = dVar17, NAN(dVar17))) {
        dVar19 = NAN;
      }
    }
                    /* try { // try from 00bafd68 to 00cafd73 has its CatchHandler @ 00bb0024 */
    dVar17 = dVar19;
    if (param_1 != (byte **)0x0) {
      dVar17 = (double)*param_1;
    }
    if (param_2 != (byte **)0x0) {
      dVar19 = (double)*param_2;
    }
    bVar3 = false;
    if (!NAN(dVar17) && !NAN(dVar19)) {
      bVar3 = dVar17 < dVar19;
    }
    break;
  default:
    bVar3 = false;
  }
                    /* catch() { ... } // from try @ 00bafd68 with catch @ 00bb0024 */
                    /* catch() { ... } // from try @ 00bafa20 with catch @ 00bb0028 */
                    /* catch() { ... } // from try @ 00baf9fc with catch @ 00bb002c */
  if (*(long *)(lVar2 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
                    /* catch() { ... } // from try @ 00baf874 with catch @ 00bb0474 */
    __stack_chk_fail(bVar3);
  }
                    /* catch() { ... } // from try @ 00baf9d0 with catch @ 00bb003c */
                    /* catch() { ... } // from try @ 00bafd48 with catch @ 00bb0040 */
  return;
LAB_00baff8c:
                    /* catch() { ... } // from try @ 00bafba8 with catch @ 00baff8c */
                    /* catch() { ... } // from try @ 00baf820 with catch @ 00baff90 */
                    /* catch() { ... } // from try @ 00baf810 with catch @ 00baff94 */
                    /* catch() { ... } // from try @ 00bafeac with catch @ 00baff98 */
                    /* catch() { ... } // from try @ 00bafe84 with catch @ 00baff9c */
  if ((uVar13 != 0x30) || ((pbVar15[lVar8] & 0xdf) != 0x58)) goto LAB_00baffbc;
                    /* catch() { ... } // from try @ 00bafe58 with catch @ 00baffac */
                    /* catch() { ... } // from try @ 00bafb08 with catch @ 00baffb0 */
  iVar6 = 0x10;
                    /* catch() { ... } // from try @ 00bafaec with catch @ 00baffb4 */
LAB_00baffd0:
  local_40 = pbVar15;
                    /* catch() { ... } // from try @ 00bafe08 with catch @ 00baffd8 */
  uVar4 = strtoll_l((char *)pbVar15,(char **)&local_40,iVar6,
                    *(__locale_t *)PTR__ZN11flatbuffers13ClassicLocale9instance_E_00ca0880);
                    /* catch() { ... } // from try @ 00bafde4 with catch @ 00baffdc */
  uVar13 = 0;
                    /* catch() { ... } // from try @ 00bafa9c with catch @ 00baffec */
                    /* catch() { ... } // from try @ 00bafa70 with catch @ 00bafffc */
  if (((local_40 != pbVar15) && (*local_40 == 0)) && (uVar13 = (uint)uVar4, 0xfe < uVar4)) {
    uVar13 = 0xff;
  }
  goto joined_r0x00bb0004;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bafb5c"></a> `00bafb5c` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bafb60"></a> `00bafb60` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bafb64"></a> `00bafb64` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bafb68"></a> `00bafb68` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bafb6c"></a> `00bafb6c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bafb70"></a> `00bafb70` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bafb74"></a> `00bafb74` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bafb78"></a> `00bafb78` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bafb7c"></a> `00bafb7c` | `48 a0 40 b9` | ldr w8,[x2, #0xa0] | `FALL_THROUGH`
<a id="insn-00bafb80"></a> `00bafb80` | `1f 31 00 71` | cmp w8,#0xc | `FALL_THROUGH`
<a id="insn-00bafb84"></a> `00bafb84` | `c8 13 00 54` | b.hi 0x00bafdfc | `CONDITIONAL_JUMP`
<a id="insn-00bafb88"></a> `00bafb88` | `09 bb ff 90` | adrp x9,0x30f000 | `FALL_THROUGH`
<a id="insn-00bafb8c"></a> `00bafb8c` | `29 2d 1f 91` | add x9,x9,#0x7cb | `FALL_THROUGH`
<a id="insn-00bafb90"></a> `00bafb90` | `ca 00 00 10` | adr x10,0xbafba8 | `FALL_THROUGH`
<a id="insn-00bafb94"></a> `00bafb94` | `2b 69 68 38` | ldrb w11,[x9, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bafb98"></a> `00bafb98` | `4a 09 0b 8b` | add x10,x10,x11, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00bafb9c"></a> `00bafb9c` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bafba0"></a> `00bafba0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bafba4"></a> `00bafba4` | `40 01 1f d6` | br x10 | `COMPUTED_JUMP`
<a id="insn-00bafba8"></a> `00bafba8` | `54 00 00 b4` | cbz x20,0x00bafbb0 | `CONDITIONAL_JUMP`
<a id="insn-00bafbac"></a> `00bafbac` | `13 13 00 b5` | cbnz x19,0x00bafe0c | `CONDITIONAL_JUMP`
<a id="insn-00bafbb0"></a> `00bafbb0` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafbb4"></a> `00bafbb4` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafbb8"></a> `00bafbb8` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafbbc"></a> `00bafbbc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafbc0"></a> `00bafbc0` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafbc4"></a> `00bafbc4` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bafbc8"></a> `00bafbc8` | `a9 1f 00 34` | cbz w9,0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00bafbcc"></a> `00bafbcc` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafbd0"></a> `00bafbd0` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bafbd4"></a> `00bafbd4` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bafbd8"></a> `00bafbd8` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bafbdc"></a> `00bafbdc` | `83 1d 00 54` | b.cc 0x00baff8c | `CONDITIONAL_JUMP`
<a id="insn-00bafbe0"></a> `00bafbe0` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bafbe4"></a> `00bafbe4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafbe8"></a> `00bafbe8` | `49 ff ff 35` | cbnz w9,0x00bafbd0 | `CONDITIONAL_JUMP`
<a id="insn-00bafbec"></a> `00bafbec` | `f4 00 00 14` | b 0x00baffbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bafbf0"></a> `00bafbf0` | `74 00 00 b4` | cbz x20,0x00bafbfc | `CONDITIONAL_JUMP`
<a id="insn-00bafbf4"></a> `00bafbf4` | `e1 03 27 1e` | fmov s1,wzr | `FALL_THROUGH`
<a id="insn-00bafbf8"></a> `00bafbf8` | `b3 02 00 b5` | cbnz x19,0x00bafc4c | `CONDITIONAL_JUMP`
<a id="insn-00bafbfc"></a> `00bafbfc` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafc00"></a> `00bafc00` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafc04"></a> `00bafc04` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafc08"></a> `00bafc08` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bafc0c"></a> `00bafc0c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafc10"></a> `00bafc10` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafc14"></a> `00bafc14` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bafc18"></a> `00bafc18` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bafc1c"></a> `00bafc1c` | `79 b5 02 94` | bl 0x00c5d200 | `UNCONDITIONAL_CALL`
<a id="insn-00bafc20"></a> `00bafc20` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bafc24"></a> `00bafc24` | `e1 03 27 1e` | fmov s1,wzr | `FALL_THROUGH`
<a id="insn-00bafc28"></a> `00bafc28` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00bafc2c"></a> `00bafc2c` | `00 01 00 54` | b.eq 0x00bafc4c | `CONDITIONAL_JUMP`
<a id="insn-00bafc30"></a> `00bafc30` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bafc34"></a> `00bafc34` | `c8 00 00 35` | cbnz w8,0x00bafc4c | `CONDITIONAL_JUMP`
<a id="insn-00bafc38"></a> `00bafc38` | `00 20 20 1e` | fcmp s0,s0 | `FALL_THROUGH`
<a id="insn-00bafc3c"></a> `00bafc3c` | `01 1c a0 4e` | mov v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-00bafc40"></a> `00bafc40` | `67 00 00 54` | b.vc 0x00bafc4c | `CONDITIONAL_JUMP`
<a id="insn-00bafc44"></a> `00bafc44` | `08 f8 af 52` | mov w8,#0x7fc00000 | `FALL_THROUGH`
<a id="insn-00bafc48"></a> `00bafc48` | `01 01 27 1e` | fmov s1,w8 | `FALL_THROUGH`
<a id="insn-00bafc4c"></a> `00bafc4c` | `20 1c a1 4e` | mov v0.16B,v1.16B | `FALL_THROUGH`
<a id="insn-00bafc50"></a> `00bafc50` | `54 00 00 b4` | cbz x20,0x00bafc58 | `CONDITIONAL_JUMP`
<a id="insn-00bafc54"></a> `00bafc54` | `80 02 40 bd` | ldr s0,[x20] | `FALL_THROUGH`
<a id="insn-00bafc58"></a> `00bafc58` | `53 00 00 b4` | cbz x19,0x00bafc60 | `CONDITIONAL_JUMP`
<a id="insn-00bafc5c"></a> `00bafc5c` | `61 02 40 bd` | ldr s1,[x19] | `FALL_THROUGH`
<a id="insn-00bafc60"></a> `00bafc60` | `00 20 21 1e` | fcmp s0,s1 | `FALL_THROUGH`
<a id="insn-00bafc64"></a> `00bafc64` | `46 00 00 14` | b 0x00bafd7c | `UNCONDITIONAL_JUMP`
<a id="insn-00bafc68"></a> `00bafc68` | `54 00 00 b4` | cbz x20,0x00bafc70 | `CONDITIONAL_JUMP`
<a id="insn-00bafc6c"></a> `00bafc6c` | `13 0d 00 b5` | cbnz x19,0x00bafe0c | `CONDITIONAL_JUMP`
<a id="insn-00bafc70"></a> `00bafc70` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafc74"></a> `00bafc74` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafc78"></a> `00bafc78` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafc7c"></a> `00bafc7c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafc80"></a> `00bafc80` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafc84"></a> `00bafc84` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bafc88"></a> `00bafc88` | `a9 19 00 34` | cbz w9,0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00bafc8c"></a> `00bafc8c` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafc90"></a> `00bafc90` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bafc94"></a> `00bafc94` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bafc98"></a> `00bafc98` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bafc9c"></a> `00bafc9c` | `83 17 00 54` | b.cc 0x00baff8c | `CONDITIONAL_JUMP`
<a id="insn-00bafca0"></a> `00bafca0` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bafca4"></a> `00bafca4` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafca8"></a> `00bafca8` | `49 ff ff 35` | cbnz w9,0x00bafc90 | `CONDITIONAL_JUMP`
<a id="insn-00bafcac"></a> `00bafcac` | `c4 00 00 14` | b 0x00baffbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bafcb0"></a> `00bafcb0` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00bafcb4"></a> `00bafcb4` | `54 00 00 b4` | cbz x20,0x00bafcbc | `CONDITIONAL_JUMP`
<a id="insn-00bafcb8"></a> `00bafcb8` | `53 01 00 b5` | cbnz x19,0x00bafce0 | `CONDITIONAL_JUMP`
<a id="insn-00bafcbc"></a> `00bafcbc` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafcc0"></a> `00bafcc0` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafcc4"></a> `00bafcc4` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafcc8"></a> `00bafcc8` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bafccc"></a> `00bafccc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafcd0"></a> `00bafcd0` | `41 01 89 9a` | csel x1,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafcd4"></a> `00bafcd4` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bafcd8"></a> `00bafcd8` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bafcdc"></a> `00bafcdc` | `49 c4 02 94` | bl 0x00c60e00 | `UNCONDITIONAL_CALL`
<a id="insn-00bafce0"></a> `00bafce0` | `9f 02 00 f1` | cmp x20,#0x0 | `FALL_THROUGH`
<a id="insn-00bafce4"></a> `00bafce4` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bafce8"></a> `00bafce8` | `89 12 88 9a` | csel x9,x20,x8,ne | `FALL_THROUGH`
<a id="insn-00bafcec"></a> `00bafcec` | `7f 02 00 f1` | cmp x19,#0x0 | `FALL_THROUGH`
<a id="insn-00bafcf0"></a> `00bafcf0` | `68 12 88 9a` | csel x8,x19,x8,ne | `FALL_THROUGH`
<a id="insn-00bafcf4"></a> `00bafcf4` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00bafcf8"></a> `00bafcf8` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bafcfc"></a> `00bafcfc` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bafd00"></a> `00bafd00` | `e0 a7 9f 1a` | cset w0,lt | `FALL_THROUGH`
<a id="insn-00bafd04"></a> `00bafd04` | `c7 00 00 14` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafd08"></a> `00bafd08` | `74 00 00 b4` | cbz x20,0x00bafd14 | `CONDITIONAL_JUMP`
<a id="insn-00bafd0c"></a> `00bafd0c` | `e1 03 67 9e` | fmov d1,xzr | `FALL_THROUGH`
<a id="insn-00bafd10"></a> `00bafd10` | `b3 02 00 b5` | cbnz x19,0x00bafd64 | `CONDITIONAL_JUMP`
<a id="insn-00bafd14"></a> `00bafd14` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafd18"></a> `00bafd18` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafd1c"></a> `00bafd1c` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafd20"></a> `00bafd20` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bafd24"></a> `00bafd24` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafd28"></a> `00bafd28` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafd2c"></a> `00bafd2c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bafd30"></a> `00bafd30` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bafd34"></a> `00bafd34` | `37 b5 02 94` | bl 0x00c5d210 | `UNCONDITIONAL_CALL`
<a id="insn-00bafd38"></a> `00bafd38` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bafd3c"></a> `00bafd3c` | `e1 03 67 9e` | fmov d1,xzr | `FALL_THROUGH`
<a id="insn-00bafd40"></a> `00bafd40` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00bafd44"></a> `00bafd44` | `00 01 00 54` | b.eq 0x00bafd64 | `CONDITIONAL_JUMP`
<a id="insn-00bafd48"></a> `00bafd48` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bafd4c"></a> `00bafd4c` | `c8 00 00 35` | cbnz w8,0x00bafd64 | `CONDITIONAL_JUMP`
<a id="insn-00bafd50"></a> `00bafd50` | `00 20 60 1e` | fcmp d0,d0 | `FALL_THROUGH`
<a id="insn-00bafd54"></a> `00bafd54` | `01 1c a0 4e` | mov v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-00bafd58"></a> `00bafd58` | `67 00 00 54` | b.vc 0x00bafd64 | `CONDITIONAL_JUMP`
<a id="insn-00bafd5c"></a> `00bafd5c` | `08 ff ef d2` | mov x8,#0x7ff8000000000000 | `FALL_THROUGH`
<a id="insn-00bafd60"></a> `00bafd60` | `01 01 67 9e` | fmov d1,x8 | `FALL_THROUGH`
<a id="insn-00bafd64"></a> `00bafd64` | `20 1c a1 4e` | mov v0.16B,v1.16B | `FALL_THROUGH`
<a id="insn-00bafd68"></a> `00bafd68` | `54 00 00 b4` | cbz x20,0x00bafd70 | `CONDITIONAL_JUMP`
<a id="insn-00bafd6c"></a> `00bafd6c` | `80 02 40 fd` | ldr d0,[x20] | `FALL_THROUGH`
<a id="insn-00bafd70"></a> `00bafd70` | `53 00 00 b4` | cbz x19,0x00bafd78 | `CONDITIONAL_JUMP`
<a id="insn-00bafd74"></a> `00bafd74` | `61 02 40 fd` | ldr d1,[x19] | `FALL_THROUGH`
<a id="insn-00bafd78"></a> `00bafd78` | `00 20 61 1e` | fcmp d0,d1 | `FALL_THROUGH`
<a id="insn-00bafd7c"></a> `00bafd7c` | `e0 57 9f 1a` | cset w0,mi | `FALL_THROUGH`
<a id="insn-00bafd80"></a> `00bafd80` | `a8 00 00 14` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafd84"></a> `00bafd84` | `54 00 00 b4` | cbz x20,0x00bafd8c | `CONDITIONAL_JUMP`
<a id="insn-00bafd88"></a> `00bafd88` | `33 04 00 b5` | cbnz x19,0x00bafe0c | `CONDITIONAL_JUMP`
<a id="insn-00bafd8c"></a> `00bafd8c` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafd90"></a> `00bafd90` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafd94"></a> `00bafd94` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafd98"></a> `00bafd98` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafd9c"></a> `00bafd9c` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafda0"></a> `00bafda0` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bafda4"></a> `00bafda4` | `c9 10 00 34` | cbz w9,0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00bafda8"></a> `00bafda8` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafdac"></a> `00bafdac` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bafdb0"></a> `00bafdb0` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bafdb4"></a> `00bafdb4` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bafdb8"></a> `00bafdb8` | `a3 0e 00 54` | b.cc 0x00baff8c | `CONDITIONAL_JUMP`
<a id="insn-00bafdbc"></a> `00bafdbc` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bafdc0"></a> `00bafdc0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafdc4"></a> `00bafdc4` | `49 ff ff 35` | cbnz w9,0x00bafdac | `CONDITIONAL_JUMP`
<a id="insn-00bafdc8"></a> `00bafdc8` | `7d 00 00 14` | b 0x00baffbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bafdcc"></a> `00bafdcc` | `14 08 00 b4` | cbz x20,0x00bafecc | `CONDITIONAL_JUMP`
<a id="insn-00bafdd0"></a> `00bafdd0` | `f3 07 00 b4` | cbz x19,0x00bafecc | `CONDITIONAL_JUMP`
<a id="insn-00bafdd4"></a> `00bafdd4` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafdd8"></a> `00bafdd8` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafddc"></a> `00bafddc` | `34 30 00 b5` | cbnz x20,0x00bb03e0 | `CONDITIONAL_JUMP`
<a id="insn-00bafde0"></a> `00bafde0` | `81 01 00 14` | b 0x00bb03e4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafde4"></a> `00bafde4` | `54 09 00 b4` | cbz x20,0x00baff0c | `CONDITIONAL_JUMP`
<a id="insn-00bafde8"></a> `00bafde8` | `33 09 00 b4` | cbz x19,0x00baff0c | `CONDITIONAL_JUMP`
<a id="insn-00bafdec"></a> `00bafdec` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafdf0"></a> `00bafdf0` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafdf4"></a> `00bafdf4` | `f4 20 00 b5` | cbnz x20,0x00bb0210 | `CONDITIONAL_JUMP`
<a id="insn-00bafdf8"></a> `00bafdf8` | `07 01 00 14` | b 0x00bb0214 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafdfc"></a> `00bafdfc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bafe00"></a> `00bafe00` | `88 00 00 14` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe04"></a> `00bafe04` | `54 0a 00 b4` | cbz x20,0x00baff4c | `CONDITIONAL_JUMP`
<a id="insn-00bafe08"></a> `00bafe08` | `33 0a 00 b4` | cbz x19,0x00baff4c | `CONDITIONAL_JUMP`
<a id="insn-00bafe0c"></a> `00bafe0c` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafe10"></a> `00bafe10` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafe14"></a> `00bafe14` | `b4 0f 00 b5` | cbnz x20,0x00bb0008 | `CONDITIONAL_JUMP`
<a id="insn-00bafe18"></a> `00bafe18` | `7d 00 00 14` | b 0x00bb000c | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe1c"></a> `00bafe1c` | `54 11 00 b4` | cbz x20,0x00bb0044 | `CONDITIONAL_JUMP`
<a id="insn-00bafe20"></a> `00bafe20` | `33 11 00 b4` | cbz x19,0x00bb0044 | `CONDITIONAL_JUMP`
<a id="insn-00bafe24"></a> `00bafe24` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafe28"></a> `00bafe28` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafe2c"></a> `00bafe2c` | `34 2f 00 b5` | cbnz x20,0x00bb0410 | `CONDITIONAL_JUMP`
<a id="insn-00bafe30"></a> `00bafe30` | `79 01 00 14` | b 0x00bb0414 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe34"></a> `00bafe34` | `94 12 00 b4` | cbz x20,0x00bb0084 | `CONDITIONAL_JUMP`
<a id="insn-00bafe38"></a> `00bafe38` | `73 12 00 b4` | cbz x19,0x00bb0084 | `CONDITIONAL_JUMP`
<a id="insn-00bafe3c"></a> `00bafe3c` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafe40"></a> `00bafe40` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafe44"></a> `00bafe44` | `14 27 00 b5` | cbnz x20,0x00bb0324 | `CONDITIONAL_JUMP`
<a id="insn-00bafe48"></a> `00bafe48` | `38 01 00 14` | b 0x00bb0328 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe4c"></a> `00bafe4c` | `d4 13 00 b4` | cbz x20,0x00bb00c4 | `CONDITIONAL_JUMP`
<a id="insn-00bafe50"></a> `00bafe50` | `b3 13 00 b4` | cbz x19,0x00bb00c4 | `CONDITIONAL_JUMP`
<a id="insn-00bafe54"></a> `00bafe54` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bafe58"></a> `00bafe58` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bafe5c"></a> `00bafe5c` | `f4 2a 00 b5` | cbnz x20,0x00bb03b8 | `CONDITIONAL_JUMP`
<a id="insn-00bafe60"></a> `00bafe60` | `57 01 00 14` | b 0x00bb03bc | `UNCONDITIONAL_JUMP`
<a id="insn-00bafe64"></a> `00bafe64` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-00bafe68"></a> `00bafe68` | `54 00 00 b4` | cbz x20,0x00bafe70 | `CONDITIONAL_JUMP`
<a id="insn-00bafe6c"></a> `00bafe6c` | `33 2f 00 b5` | cbnz x19,0x00bb0450 | `CONDITIONAL_JUMP`
<a id="insn-00bafe70"></a> `00bafe70` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafe74"></a> `00bafe74` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafe78"></a> `00bafe78` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafe7c"></a> `00bafe7c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bafe80"></a> `00bafe80` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe84"></a> `00bafe84` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafe88"></a> `00bafe88` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bafe8c"></a> `00bafe8c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bafe90"></a> `00bafe90` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00bafe94"></a> `00bafe94` | `df c3 02 94` | bl 0x00c60e10 | `UNCONDITIONAL_CALL`
<a id="insn-00bafe98"></a> `00bafe98` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bafe9c"></a> `00bafe9c` | `a8 2d 00 b4` | cbz x8,0x00bb0450 | `CONDITIONAL_JUMP`
<a id="insn-00bafea0"></a> `00bafea0` | `80 2d 00 36` | tbz w0,#0x0,0x00bb0450 | `CONDITIONAL_JUMP`
<a id="insn-00bafea4"></a> `00bafea4` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bafea8"></a> `00bafea8` | `29 2c 00 34` | cbz w9,0x00bb042c | `CONDITIONAL_JUMP`
<a id="insn-00bafeac"></a> `00bafeac` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00bafeb0"></a> `00bafeb0` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bafeb4"></a> `00bafeb4` | `29 c1 00 51` | sub w9,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bafeb8"></a> `00bafeb8` | `3f 29 00 71` | cmp w9,#0xa | `FALL_THROUGH`
<a id="insn-00bafebc"></a> `00bafebc` | `a3 2b 00 54` | b.cc 0x00bb0430 | `CONDITIONAL_JUMP`
<a id="insn-00bafec0"></a> `00bafec0` | `09 1d 40 38` | ldrb w9,[x8, #0x1]! | `FALL_THROUGH`
<a id="insn-00bafec4"></a> `00bafec4` | `69 ff ff 35` | cbnz w9,0x00bafeb0 | `CONDITIONAL_JUMP`
<a id="insn-00bafec8"></a> `00bafec8` | `5a 01 00 14` | b 0x00bb0430 | `UNCONDITIONAL_JUMP`
<a id="insn-00bafecc"></a> `00bafecc` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bafed0"></a> `00bafed0` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bafed4"></a> `00bafed4` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bafed8"></a> `00bafed8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafedc"></a> `00bafedc` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bafee0"></a> `00bafee0` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bafee4"></a> `00bafee4` | `89 12 00 34` | cbz w9,0x00bb0134 | `CONDITIONAL_JUMP`
<a id="insn-00bafee8"></a> `00bafee8` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bafeec"></a> `00bafeec` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bafef0"></a> `00bafef0` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bafef4"></a> `00bafef4` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bafef8"></a> `00bafef8` | `63 10 00 54` | b.cc 0x00bb0104 | `CONDITIONAL_JUMP`
<a id="insn-00bafefc"></a> `00bafefc` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00baff00"></a> `00baff00` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff04"></a> `00baff04` | `49 ff ff 35` | cbnz w9,0x00bafeec | `CONDITIONAL_JUMP`
<a id="insn-00baff08"></a> `00baff08` | `8b 00 00 14` | b 0x00bb0134 | `UNCONDITIONAL_JUMP`
<a id="insn-00baff0c"></a> `00baff0c` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00baff10"></a> `00baff10` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00baff14"></a> `00baff14` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00baff18"></a> `00baff18` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff1c"></a> `00baff1c` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00baff20"></a> `00baff20` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00baff24"></a> `00baff24` | `89 14 00 34` | cbz w9,0x00bb01b4 | `CONDITIONAL_JUMP`
<a id="insn-00baff28"></a> `00baff28` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff2c"></a> `00baff2c` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00baff30"></a> `00baff30` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00baff34"></a> `00baff34` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00baff38"></a> `00baff38` | `63 12 00 54` | b.cc 0x00bb0184 | `CONDITIONAL_JUMP`
<a id="insn-00baff3c"></a> `00baff3c` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00baff40"></a> `00baff40` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff44"></a> `00baff44` | `49 ff ff 35` | cbnz w9,0x00baff2c | `CONDITIONAL_JUMP`
<a id="insn-00baff48"></a> `00baff48` | `9b 00 00 14` | b 0x00bb01b4 | `UNCONDITIONAL_JUMP`
<a id="insn-00baff4c"></a> `00baff4c` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00baff50"></a> `00baff50` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00baff54"></a> `00baff54` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00baff58"></a> `00baff58` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff5c"></a> `00baff5c` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00baff60"></a> `00baff60` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00baff64"></a> `00baff64` | `c9 02 00 34` | cbz w9,0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00baff68"></a> `00baff68` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff6c"></a> `00baff6c` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00baff70"></a> `00baff70` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00baff74"></a> `00baff74` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00baff78"></a> `00baff78` | `a3 00 00 54` | b.cc 0x00baff8c | `CONDITIONAL_JUMP`
<a id="insn-00baff7c"></a> `00baff7c` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00baff80"></a> `00baff80` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00baff84"></a> `00baff84` | `49 ff ff 35` | cbnz w9,0x00baff6c | `CONDITIONAL_JUMP`
<a id="insn-00baff88"></a> `00baff88` | `0d 00 00 14` | b 0x00baffbc | `UNCONDITIONAL_JUMP`
<a id="insn-00baff8c"></a> `00baff8c` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00baff90"></a> `00baff90` | `61 01 00 54` | b.ne 0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00baff94"></a> `00baff94` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00baff98"></a> `00baff98` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00baff9c"></a> `00baff9c` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00baffa0"></a> `00baffa0` | `e1 00 00 54` | b.ne 0x00baffbc | `CONDITIONAL_JUMP`
<a id="insn-00baffa4"></a> `00baffa4` | `88 07 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00baffa8"></a> `00baffa8` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00baffac"></a> `00baffac` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00baffb0"></a> `00baffb0` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00baffb4"></a> `00baffb4` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00baffb8"></a> `00baffb8` | `06 00 00 14` | b 0x00baffd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00baffbc"></a> `00baffbc` | `88 07 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00baffc0"></a> `00baffc0` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00baffc4"></a> `00baffc4` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00baffc8"></a> `00baffc8` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00baffcc"></a> `00baffcc` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00baffd0"></a> `00baffd0` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00baffd4"></a> `00baffd4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00baffd8"></a> `00baffd8` | `72 c7 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00baffdc"></a> `00baffdc` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00baffe0"></a> `00baffe0` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00baffe4"></a> `00baffe4` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00baffe8"></a> `00baffe8` | `c0 00 00 54` | b.eq 0x00bb0000 | `CONDITIONAL_JUMP`
<a id="insn-00baffec"></a> `00baffec` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bafff0"></a> `00bafff0` | `89 00 00 35` | cbnz w9,0x00bb0000 | `CONDITIONAL_JUMP`
<a id="insn-00bafff4"></a> `00bafff4` | `1f fc 03 f1` | cmp x0,#0xff | `FALL_THROUGH`
<a id="insn-00bafff8"></a> `00bafff8` | `e8 1f 80 52` | mov w8,#0xff | `FALL_THROUGH`
<a id="insn-00bafffc"></a> `00bafffc` | `08 30 88 1a` | csel w8,w0,w8,cc | `FALL_THROUGH`
<a id="insn-00bb0000"></a> `00bb0000` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb0004"></a> `00bb0004` | `54 00 00 b4` | cbz x20,0x00bb000c | `CONDITIONAL_JUMP`
<a id="insn-00bb0008"></a> `00bb0008` | `89 02 40 39` | ldrb w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb000c"></a> `00bb000c` | `53 00 00 b4` | cbz x19,0x00bb0014 | `CONDITIONAL_JUMP`
<a id="insn-00bb0010"></a> `00bb0010` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb0014"></a> `00bb0014` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bb0018"></a> `00bb0018` | `3f 01 28 6b` | cmp w9,w8, UXTB  | `FALL_THROUGH`
<a id="insn-00bb001c"></a> `00bb001c` | `e0 27 9f 1a` | cset w0,cc | `FALL_THROUGH`
<a id="insn-00bb0020"></a> `00bb0020` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00bb0024"></a> `00bb0024` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0028"></a> `00bb0028` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb002c"></a> `00bb002c` | `41 22 00 54` | b.ne 0x00bb0474 | `CONDITIONAL_JUMP`
<a id="insn-00bb0030"></a> `00bb0030` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0034"></a> `00bb0034` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0038"></a> `00bb0038` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb003c"></a> `00bb003c` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bb0040"></a> `00bb0040` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bb0044"></a> `00bb0044` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bb0048"></a> `00bb0048` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bb004c"></a> `00bb004c` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bb0050"></a> `00bb0050` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0054"></a> `00bb0054` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bb0058"></a> `00bb0058` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bb005c"></a> `00bb005c` | `e9 0f 00 34` | cbz w9,0x00bb0258 | `CONDITIONAL_JUMP`
<a id="insn-00bb0060"></a> `00bb0060` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0064"></a> `00bb0064` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bb0068"></a> `00bb0068` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb006c"></a> `00bb006c` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bb0070"></a> `00bb0070` | `c3 0d 00 54` | b.cc 0x00bb0228 | `CONDITIONAL_JUMP`
<a id="insn-00bb0074"></a> `00bb0074` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb0078"></a> `00bb0078` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb007c"></a> `00bb007c` | `49 ff ff 35` | cbnz w9,0x00bb0064 | `CONDITIONAL_JUMP`
<a id="insn-00bb0080"></a> `00bb0080` | `76 00 00 14` | b 0x00bb0258 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0084"></a> `00bb0084` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bb0088"></a> `00bb0088` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bb008c"></a> `00bb008c` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bb0090"></a> `00bb0090` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0094"></a> `00bb0094` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bb0098"></a> `00bb0098` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bb009c"></a> `00bb009c` | `e9 11 00 34` | cbz w9,0x00bb02d8 | `CONDITIONAL_JUMP`
<a id="insn-00bb00a0"></a> `00bb00a0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb00a4"></a> `00bb00a4` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bb00a8"></a> `00bb00a8` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb00ac"></a> `00bb00ac` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bb00b0"></a> `00bb00b0` | `c3 0f 00 54` | b.cc 0x00bb02a8 | `CONDITIONAL_JUMP`
<a id="insn-00bb00b4"></a> `00bb00b4` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb00b8"></a> `00bb00b8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb00bc"></a> `00bb00bc` | `49 ff ff 35` | cbnz w9,0x00bb00a4 | `CONDITIONAL_JUMP`
<a id="insn-00bb00c0"></a> `00bb00c0` | `86 00 00 14` | b 0x00bb02d8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb00c4"></a> `00bb00c4` | `48 00 43 39` | ldrb w8,[x2, #0xc0] | `FALL_THROUGH`
<a id="insn-00bb00c8"></a> `00bb00c8` | `49 68 40 f9` | ldr x9,[x2, #0xd0] | `FALL_THROUGH`
<a id="insn-00bb00cc"></a> `00bb00cc` | `4a 04 03 91` | add x10,x2,#0xc1 | `FALL_THROUGH`
<a id="insn-00bb00d0"></a> `00bb00d0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb00d4"></a> `00bb00d4` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-00bb00d8"></a> `00bb00d8` | `a9 02 40 39` | ldrb w9,[x21] | `FALL_THROUGH`
<a id="insn-00bb00dc"></a> `00bb00dc` | `89 14 00 34` | cbz w9,0x00bb036c | `CONDITIONAL_JUMP`
<a id="insn-00bb00e0"></a> `00bb00e0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb00e4"></a> `00bb00e4` | `29 1d 00 12` | and w9,w9,#0xff | `FALL_THROUGH`
<a id="insn-00bb00e8"></a> `00bb00e8` | `2a c1 00 51` | sub w10,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb00ec"></a> `00bb00ec` | `5f 29 00 71` | cmp w10,#0xa | `FALL_THROUGH`
<a id="insn-00bb00f0"></a> `00bb00f0` | `63 12 00 54` | b.cc 0x00bb033c | `CONDITIONAL_JUMP`
<a id="insn-00bb00f4"></a> `00bb00f4` | `a9 6a 68 38` | ldrb w9,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb00f8"></a> `00bb00f8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb00fc"></a> `00bb00fc` | `49 ff ff 35` | cbnz w9,0x00bb00e4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0100"></a> `00bb0100` | `9b 00 00 14` | b 0x00bb036c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0104"></a> `00bb0104` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb0108"></a> `00bb0108` | `61 01 00 54` | b.ne 0x00bb0134 | `CONDITIONAL_JUMP`
<a id="insn-00bb010c"></a> `00bb010c` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb0110"></a> `00bb0110` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00bb0114"></a> `00bb0114` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00bb0118"></a> `00bb0118` | `e1 00 00 54` | b.ne 0x00bb0134 | `CONDITIONAL_JUMP`
<a id="insn-00bb011c"></a> `00bb011c` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb0120"></a> `00bb0120` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb0124"></a> `00bb0124` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb0128"></a> `00bb0128` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00bb012c"></a> `00bb012c` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0130"></a> `00bb0130` | `06 00 00 14` | b 0x00bb0148 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0134"></a> `00bb0134` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb0138"></a> `00bb0138` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb013c"></a> `00bb013c` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0140"></a> `00bb0140` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb0144"></a> `00bb0144` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00bb0148"></a> `00bb0148` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bb014c"></a> `00bb014c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb0150"></a> `00bb0150` | `14 c7 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0154"></a> `00bb0154` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bb0158"></a> `00bb0158` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bb015c"></a> `00bb015c` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00bb0160"></a> `00bb0160` | `c0 13 00 54` | b.eq 0x00bb03d8 | `CONDITIONAL_JUMP`
<a id="insn-00bb0164"></a> `00bb0164` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bb0168"></a> `00bb0168` | `89 13 00 35` | cbnz w9,0x00bb03d8 | `CONDITIONAL_JUMP`
<a id="insn-00bb016c"></a> `00bb016c` | `1f fc 01 f1` | cmp x0,#0x7f | `FALL_THROUGH`
<a id="insn-00bb0170"></a> `00bb0170` | `ed 12 00 54` | b.le 0x00bb03cc | `CONDITIONAL_JUMP`
<a id="insn-00bb0174"></a> `00bb0174` | `e8 0f 80 52` | mov w8,#0x7f | `FALL_THROUGH`
<a id="insn-00bb0178"></a> `00bb0178` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb017c"></a> `00bb017c` | `34 13 00 b5` | cbnz x20,0x00bb03e0 | `CONDITIONAL_JUMP`
<a id="insn-00bb0180"></a> `00bb0180` | `99 00 00 14` | b 0x00bb03e4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0184"></a> `00bb0184` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb0188"></a> `00bb0188` | `61 01 00 54` | b.ne 0x00bb01b4 | `CONDITIONAL_JUMP`
<a id="insn-00bb018c"></a> `00bb018c` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb0190"></a> `00bb0190` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00bb0194"></a> `00bb0194` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00bb0198"></a> `00bb0198` | `e1 00 00 54` | b.ne 0x00bb01b4 | `CONDITIONAL_JUMP`
<a id="insn-00bb019c"></a> `00bb019c` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb01a0"></a> `00bb01a0` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb01a4"></a> `00bb01a4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb01a8"></a> `00bb01a8` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00bb01ac"></a> `00bb01ac` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb01b0"></a> `00bb01b0` | `06 00 00 14` | b 0x00bb01c8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb01b4"></a> `00bb01b4` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb01b8"></a> `00bb01b8` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb01bc"></a> `00bb01bc` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb01c0"></a> `00bb01c0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb01c4"></a> `00bb01c4` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00bb01c8"></a> `00bb01c8` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bb01cc"></a> `00bb01cc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb01d0"></a> `00bb01d0` | `f4 c6 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb01d4"></a> `00bb01d4` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bb01d8"></a> `00bb01d8` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bb01dc"></a> `00bb01dc` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00bb01e0"></a> `00bb01e0` | `40 01 00 54` | b.eq 0x00bb0208 | `CONDITIONAL_JUMP`
<a id="insn-00bb01e4"></a> `00bb01e4` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bb01e8"></a> `00bb01e8` | `09 01 00 35` | cbnz w9,0x00bb0208 | `CONDITIONAL_JUMP`
<a id="insn-00bb01ec"></a> `00bb01ec` | `08 00 b0 12` | mov w8,#0x7fffffff | `FALL_THROUGH`
<a id="insn-00bb01f0"></a> `00bb01f0` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bb01f4"></a> `00bb01f4` | `ac 00 00 54` | b.gt 0x00bb0208 | `CONDITIONAL_JUMP`
<a id="insn-00bb01f8"></a> `00bb01f8` | `e8 83 61 b2` | orr x8,xzr,#-0x80000000 | `FALL_THROUGH`
<a id="insn-00bb01fc"></a> `00bb01fc` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bb0200"></a> `00bb0200` | `08 00 b0 52` | mov w8,#0x80000000 | `FALL_THROUGH`
<a id="insn-00bb0204"></a> `00bb0204` | `08 c0 88 1a` | csel w8,w0,w8,gt | `FALL_THROUGH`
<a id="insn-00bb0208"></a> `00bb0208` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb020c"></a> `00bb020c` | `54 00 00 b4` | cbz x20,0x00bb0214 | `CONDITIONAL_JUMP`
<a id="insn-00bb0210"></a> `00bb0210` | `89 02 40 b9` | ldr w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb0214"></a> `00bb0214` | `53 00 00 b4` | cbz x19,0x00bb021c | `CONDITIONAL_JUMP`
<a id="insn-00bb0218"></a> `00bb0218` | `68 02 40 b9` | ldr w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb021c"></a> `00bb021c` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bb0220"></a> `00bb0220` | `e0 a7 9f 1a` | cset w0,lt | `FALL_THROUGH`
<a id="insn-00bb0224"></a> `00bb0224` | `7f ff ff 17` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0228"></a> `00bb0228` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb022c"></a> `00bb022c` | `61 01 00 54` | b.ne 0x00bb0258 | `CONDITIONAL_JUMP`
<a id="insn-00bb0230"></a> `00bb0230` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb0234"></a> `00bb0234` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00bb0238"></a> `00bb0238` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00bb023c"></a> `00bb023c` | `e1 00 00 54` | b.ne 0x00bb0258 | `CONDITIONAL_JUMP`
<a id="insn-00bb0240"></a> `00bb0240` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb0244"></a> `00bb0244` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb0248"></a> `00bb0248` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb024c"></a> `00bb024c` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00bb0250"></a> `00bb0250` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0254"></a> `00bb0254` | `06 00 00 14` | b 0x00bb026c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0258"></a> `00bb0258` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb025c"></a> `00bb025c` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb0260"></a> `00bb0260` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0264"></a> `00bb0264` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb0268"></a> `00bb0268` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00bb026c"></a> `00bb026c` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bb0270"></a> `00bb0270` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb0274"></a> `00bb0274` | `cb c6 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0278"></a> `00bb0278` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bb027c"></a> `00bb027c` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bb0280"></a> `00bb0280` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00bb0284"></a> `00bb0284` | `20 0c 00 54` | b.eq 0x00bb0408 | `CONDITIONAL_JUMP`
<a id="insn-00bb0288"></a> `00bb0288` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bb028c"></a> `00bb028c` | `e9 0b 00 35` | cbnz w9,0x00bb0408 | `CONDITIONAL_JUMP`
<a id="insn-00bb0290"></a> `00bb0290` | `1f 20 40 f1` | cmp x0,#0x8, LSL #12 | `FALL_THROUGH`
<a id="insn-00bb0294"></a> `00bb0294` | `4b 0b 00 54` | b.lt 0x00bb03fc | `CONDITIONAL_JUMP`
<a id="insn-00bb0298"></a> `00bb0298` | `e8 ff 8f 52` | mov w8,#0x7fff | `FALL_THROUGH`
<a id="insn-00bb029c"></a> `00bb029c` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb02a0"></a> `00bb02a0` | `94 0b 00 b5` | cbnz x20,0x00bb0410 | `CONDITIONAL_JUMP`
<a id="insn-00bb02a4"></a> `00bb02a4` | `5c 00 00 14` | b 0x00bb0414 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb02a8"></a> `00bb02a8` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb02ac"></a> `00bb02ac` | `61 01 00 54` | b.ne 0x00bb02d8 | `CONDITIONAL_JUMP`
<a id="insn-00bb02b0"></a> `00bb02b0` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb02b4"></a> `00bb02b4` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00bb02b8"></a> `00bb02b8` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00bb02bc"></a> `00bb02bc` | `e1 00 00 54` | b.ne 0x00bb02d8 | `CONDITIONAL_JUMP`
<a id="insn-00bb02c0"></a> `00bb02c0` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb02c4"></a> `00bb02c4` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb02c8"></a> `00bb02c8` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb02cc"></a> `00bb02cc` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00bb02d0"></a> `00bb02d0` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb02d4"></a> `00bb02d4` | `06 00 00 14` | b 0x00bb02ec | `UNCONDITIONAL_JUMP`
<a id="insn-00bb02d8"></a> `00bb02d8` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb02dc"></a> `00bb02dc` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb02e0"></a> `00bb02e0` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb02e4"></a> `00bb02e4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb02e8"></a> `00bb02e8` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00bb02ec"></a> `00bb02ec` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bb02f0"></a> `00bb02f0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb02f4"></a> `00bb02f4` | `ab c6 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb02f8"></a> `00bb02f8` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bb02fc"></a> `00bb02fc` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bb0300"></a> `00bb0300` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00bb0304"></a> `00bb0304` | `c0 00 00 54` | b.eq 0x00bb031c | `CONDITIONAL_JUMP`
<a id="insn-00bb0308"></a> `00bb0308` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bb030c"></a> `00bb030c` | `89 00 00 35` | cbnz w9,0x00bb031c | `CONDITIONAL_JUMP`
<a id="insn-00bb0310"></a> `00bb0310` | `e8 ff 9f 52` | mov w8,#0xffff | `FALL_THROUGH`
<a id="insn-00bb0314"></a> `00bb0314` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bb0318"></a> `00bb0318` | `08 30 88 1a` | csel w8,w0,w8,cc | `FALL_THROUGH`
<a id="insn-00bb031c"></a> `00bb031c` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb0320"></a> `00bb0320` | `54 00 00 b4` | cbz x20,0x00bb0328 | `CONDITIONAL_JUMP`
<a id="insn-00bb0324"></a> `00bb0324` | `89 02 40 79` | ldrh w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb0328"></a> `00bb0328` | `53 00 00 b4` | cbz x19,0x00bb0330 | `CONDITIONAL_JUMP`
<a id="insn-00bb032c"></a> `00bb032c` | `68 02 40 79` | ldrh w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb0330"></a> `00bb0330` | `29 3d 00 12` | and w9,w9,#0xffff | `FALL_THROUGH`
<a id="insn-00bb0334"></a> `00bb0334` | `3f 21 28 6b` | cmp w9,w8, UXTH  | `FALL_THROUGH`
<a id="insn-00bb0338"></a> `00bb0338` | `39 ff ff 17` | b 0x00bb001c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb033c"></a> `00bb033c` | `3f c1 00 71` | cmp w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bb0340"></a> `00bb0340` | `61 01 00 54` | b.ne 0x00bb036c | `CONDITIONAL_JUMP`
<a id="insn-00bb0344"></a> `00bb0344` | `a8 6a 68 38` | ldrb w8,[x21, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00bb0348"></a> `00bb0348` | `08 79 1a 12` | and w8,w8,#0xffffffdf | `FALL_THROUGH`
<a id="insn-00bb034c"></a> `00bb034c` | `1f 61 01 71` | cmp w8,#0x58 | `FALL_THROUGH`
<a id="insn-00bb0350"></a> `00bb0350` | `e1 00 00 54` | b.ne 0x00bb036c | `CONDITIONAL_JUMP`
<a id="insn-00bb0354"></a> `00bb0354` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb0358"></a> `00bb0358` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb035c"></a> `00bb035c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb0360"></a> `00bb0360` | `02 02 80 52` | mov w2,#0x10 | `FALL_THROUGH`
<a id="insn-00bb0364"></a> `00bb0364` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0368"></a> `00bb0368` | `06 00 00 14` | b 0x00bb0380 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb036c"></a> `00bb036c` | `88 07 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bb0370"></a> `00bb0370` | `08 41 44 f9` | ldr x8,[x8, #0x880] | `FALL_THROUGH`
<a id="insn-00bb0374"></a> `00bb0374` | `f5 03 00 f9` | str x21,[sp] | `FALL_THROUGH`
<a id="insn-00bb0378"></a> `00bb0378` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb037c"></a> `00bb037c` | `42 01 80 52` | mov w2,#0xa | `FALL_THROUGH`
<a id="insn-00bb0380"></a> `00bb0380` | `03 01 40 f9` | ldr x3,[x8] | `FALL_THROUGH`
<a id="insn-00bb0384"></a> `00bb0384` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb0388"></a> `00bb0388` | `86 c6 02 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb038c"></a> `00bb038c` | `e9 03 40 f9` | ldr x9,[sp] | `FALL_THROUGH`
<a id="insn-00bb0390"></a> `00bb0390` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bb0394"></a> `00bb0394` | `3f 01 15 eb` | cmp x9,x21 | `FALL_THROUGH`
<a id="insn-00bb0398"></a> `00bb0398` | `c0 00 00 54` | b.eq 0x00bb03b0 | `CONDITIONAL_JUMP`
<a id="insn-00bb039c"></a> `00bb039c` | `29 01 40 39` | ldrb w9,[x9] | `FALL_THROUGH`
<a id="insn-00bb03a0"></a> `00bb03a0` | `89 00 00 35` | cbnz w9,0x00bb03b0 | `CONDITIONAL_JUMP`
<a id="insn-00bb03a4"></a> `00bb03a4` | `08 00 80 12` | mov w8,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bb03a8"></a> `00bb03a8` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00bb03ac"></a> `00bb03ac` | `08 30 9f 5a` | csinv w8,w0,wzr,cc | `FALL_THROUGH`
<a id="insn-00bb03b0"></a> `00bb03b0` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb03b4"></a> `00bb03b4` | `54 00 00 b4` | cbz x20,0x00bb03bc | `CONDITIONAL_JUMP`
<a id="insn-00bb03b8"></a> `00bb03b8` | `89 02 40 b9` | ldr w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb03bc"></a> `00bb03bc` | `53 00 00 b4` | cbz x19,0x00bb03c4 | `CONDITIONAL_JUMP`
<a id="insn-00bb03c0"></a> `00bb03c0` | `68 02 40 b9` | ldr w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb03c4"></a> `00bb03c4` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bb03c8"></a> `00bb03c8` | `15 ff ff 17` | b 0x00bb001c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb03cc"></a> `00bb03cc` | `1f 00 02 b1` | cmn x0,#0x80 | `FALL_THROUGH`
<a id="insn-00bb03d0"></a> `00bb03d0` | `e8 0f 80 12` | mov w8,#0xffffff80 | `FALL_THROUGH`
<a id="insn-00bb03d4"></a> `00bb03d4` | `08 c0 88 1a` | csel w8,w0,w8,gt | `FALL_THROUGH`
<a id="insn-00bb03d8"></a> `00bb03d8` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb03dc"></a> `00bb03dc` | `54 00 00 b4` | cbz x20,0x00bb03e4 | `CONDITIONAL_JUMP`
<a id="insn-00bb03e0"></a> `00bb03e0` | `89 02 40 39` | ldrb w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb03e4"></a> `00bb03e4` | `53 00 00 b4` | cbz x19,0x00bb03ec | `CONDITIONAL_JUMP`
<a id="insn-00bb03e8"></a> `00bb03e8` | `68 02 40 39` | ldrb w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb03ec"></a> `00bb03ec` | `29 1d 00 13` | sxtb w9,w9 | `FALL_THROUGH`
<a id="insn-00bb03f0"></a> `00bb03f0` | `3f 81 28 6b` | cmp w9,w8, SXTB  | `FALL_THROUGH`
<a id="insn-00bb03f4"></a> `00bb03f4` | `e0 a7 9f 1a` | cset w0,lt | `FALL_THROUGH`
<a id="insn-00bb03f8"></a> `00bb03f8` | `0a ff ff 17` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb03fc"></a> `00bb03fc` | `1f 20 40 b1` | cmn x0,#0x8, LSL #12 | `FALL_THROUGH`
<a id="insn-00bb0400"></a> `00bb0400` | `e8 ff 8f 12` | mov w8,#0xffff8000 | `FALL_THROUGH`
<a id="insn-00bb0404"></a> `00bb0404` | `08 c0 88 1a` | csel w8,w0,w8,gt | `FALL_THROUGH`
<a id="insn-00bb0408"></a> `00bb0408` | `e9 03 08 2a` | mov w9,w8 | `FALL_THROUGH`
<a id="insn-00bb040c"></a> `00bb040c` | `54 00 00 b4` | cbz x20,0x00bb0414 | `CONDITIONAL_JUMP`
<a id="insn-00bb0410"></a> `00bb0410` | `89 02 40 79` | ldrh w9,[x20] | `FALL_THROUGH`
<a id="insn-00bb0414"></a> `00bb0414` | `53 00 00 b4` | cbz x19,0x00bb041c | `CONDITIONAL_JUMP`
<a id="insn-00bb0418"></a> `00bb0418` | `68 02 40 79` | ldrh w8,[x19] | `FALL_THROUGH`
<a id="insn-00bb041c"></a> `00bb041c` | `29 3d 00 13` | sxth w9,w9 | `FALL_THROUGH`
<a id="insn-00bb0420"></a> `00bb0420` | `3f a1 28 6b` | cmp w9,w8, SXTH  | `FALL_THROUGH`
<a id="insn-00bb0424"></a> `00bb0424` | `e0 a7 9f 1a` | cset w0,lt | `FALL_THROUGH`
<a id="insn-00bb0428"></a> `00bb0428` | `fe fe ff 17` | b 0x00bb0020 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb042c"></a> `00bb042c` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00bb0430"></a> `00bb0430` | `09 05 00 d1` | sub x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0434"></a> `00bb0434` | `1f 01 15 eb` | cmp x8,x21 | `FALL_THROUGH`
<a id="insn-00bb0438"></a> `00bb0438` | `28 81 88 9a` | csel x8,x9,x8,hi | `FALL_THROUGH`
<a id="insn-00bb043c"></a> `00bb043c` | `08 01 40 39` | ldrb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bb0440"></a> `00bb0440` | `1f b5 00 71` | cmp w8,#0x2d | `FALL_THROUGH`
<a id="insn-00bb0444"></a> `00bb0444` | `61 00 00 54` | b.ne 0x00bb0450 | `CONDITIONAL_JUMP`
<a id="insn-00bb0448"></a> `00bb0448` | `08 00 80 92` | mov x8,#-0x1 | `FALL_THROUGH`
<a id="insn-00bb044c"></a> `00bb044c` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00bb0450"></a> `00bb0450` | `9f 02 00 f1` | cmp x20,#0x0 | `FALL_THROUGH`
<a id="insn-00bb0454"></a> `00bb0454` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bb0458"></a> `00bb0458` | `89 12 88 9a` | csel x9,x20,x8,ne | `FALL_THROUGH`
<a id="insn-00bb045c"></a> `00bb045c` | `7f 02 00 f1` | cmp x19,#0x0 | `FALL_THROUGH`
<a id="insn-00bb0460"></a> `00bb0460` | `68 12 88 9a` | csel x8,x19,x8,ne | `FALL_THROUGH`
<a id="insn-00bb0464"></a> `00bb0464` | `29 01 40 f9` | ldr x9,[x9] | `FALL_THROUGH`
<a id="insn-00bb0468"></a> `00bb0468` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00bb046c"></a> `00bb046c` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bb0470"></a> `00bb0470` | `eb fe ff 17` | b 0x00bb001c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0474"></a> `00bb0474` | `af b1 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bafb5c`](#insn-00bafb5c) 範囲 `[['00bafb5c', '00bafb87']]`
  - `CONDITIONAL_JUMP` [`00bafb84`](#insn-00bafb84) → [`00bafdfc`](#insn-00bafdfc)
  - `FALL_THROUGH` [`00bafb84`](#insn-00bafb84) → [`00bafb88`](#insn-00bafb88)
- ブロック [`00bafb88`](#insn-00bafb88) 範囲 `[['00bafb88', '00bafba3']]`
  - `FALL_THROUGH` [`00bafba0`](#insn-00bafba0) → [`00bafba4`](#insn-00bafba4)
- ブロック [`00bafba4`](#insn-00bafba4) 範囲 `[['00bafba4', '00bafba7']]`
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafba8`](#insn-00bafba8)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafe04`](#insn-00bafe04)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafd84`](#insn-00bafd84)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafdcc`](#insn-00bafdcc)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafc68`](#insn-00bafc68)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafe1c`](#insn-00bafe1c)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafe34`](#insn-00bafe34)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafde4`](#insn-00bafde4)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafe4c`](#insn-00bafe4c)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafcb0`](#insn-00bafcb0)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafe64`](#insn-00bafe64)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafbf0`](#insn-00bafbf0)
  - `COMPUTED_JUMP` [`00bafba4`](#insn-00bafba4) → [`00bafd08`](#insn-00bafd08)
- ブロック [`00bafba8`](#insn-00bafba8) 範囲 `[['00bafba8', '00bafbab']]`
  - `CONDITIONAL_JUMP` [`00bafba8`](#insn-00bafba8) → [`00bafbb0`](#insn-00bafbb0)
  - `FALL_THROUGH` [`00bafba8`](#insn-00bafba8) → [`00bafbac`](#insn-00bafbac)
- ブロック [`00bafbac`](#insn-00bafbac) 範囲 `[['00bafbac', '00bafbaf']]`
  - `CONDITIONAL_JUMP` [`00bafbac`](#insn-00bafbac) → [`00bafe0c`](#insn-00bafe0c)
  - `FALL_THROUGH` [`00bafbac`](#insn-00bafbac) → [`00bafbb0`](#insn-00bafbb0)
- ブロック [`00bafbb0`](#insn-00bafbb0) 範囲 `[['00bafbb0', '00bafbb7']]`
  - `FALL_THROUGH` [`00bafbb4`](#insn-00bafbb4) → [`00bafbb8`](#insn-00bafbb8)
- ブロック [`00bafbb8`](#insn-00bafbb8) 範囲 `[['00bafbb8', '00bafbcb']]`
  - `CONDITIONAL_JUMP` [`00bafbc8`](#insn-00bafbc8) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00bafbc8`](#insn-00bafbc8) → [`00bafbcc`](#insn-00bafbcc)
- ブロック [`00bafbcc`](#insn-00bafbcc) 範囲 `[['00bafbcc', '00bafbcf']]`
  - `FALL_THROUGH` [`00bafbcc`](#insn-00bafbcc) → [`00bafbd0`](#insn-00bafbd0)
- ブロック [`00bafbd0`](#insn-00bafbd0) 範囲 `[['00bafbd0', '00bafbdf']]`
  - `CONDITIONAL_JUMP` [`00bafbdc`](#insn-00bafbdc) → [`00baff8c`](#insn-00baff8c)
  - `FALL_THROUGH` [`00bafbdc`](#insn-00bafbdc) → [`00bafbe0`](#insn-00bafbe0)
- ブロック [`00bafbe0`](#insn-00bafbe0) 範囲 `[['00bafbe0', '00bafbeb']]`
  - `CONDITIONAL_JUMP` [`00bafbe8`](#insn-00bafbe8) → [`00bafbd0`](#insn-00bafbd0)
  - `FALL_THROUGH` [`00bafbe8`](#insn-00bafbe8) → [`00bafbec`](#insn-00bafbec)
- ブロック [`00bafbec`](#insn-00bafbec) 範囲 `[['00bafbec', '00bafbef']]`
  - `UNCONDITIONAL_JUMP` [`00bafbec`](#insn-00bafbec) → [`00baffbc`](#insn-00baffbc)
- ブロック [`00bafbf0`](#insn-00bafbf0) 範囲 `[['00bafbf0', '00bafbf3']]`
  - `CONDITIONAL_JUMP` [`00bafbf0`](#insn-00bafbf0) → [`00bafbfc`](#insn-00bafbfc)
  - `FALL_THROUGH` [`00bafbf0`](#insn-00bafbf0) → [`00bafbf4`](#insn-00bafbf4)
- ブロック [`00bafbf4`](#insn-00bafbf4) 範囲 `[['00bafbf4', '00bafbfb']]`
  - `CONDITIONAL_JUMP` [`00bafbf8`](#insn-00bafbf8) → [`00bafc4c`](#insn-00bafc4c)
  - `FALL_THROUGH` [`00bafbf8`](#insn-00bafbf8) → [`00bafbfc`](#insn-00bafbfc)
- ブロック [`00bafbfc`](#insn-00bafbfc) 範囲 `[['00bafbfc', '00bafc0b']]`
  - `FALL_THROUGH` [`00bafc08`](#insn-00bafc08) → [`00bafc0c`](#insn-00bafc0c)
- ブロック [`00bafc0c`](#insn-00bafc0c) 範囲 `[['00bafc0c', '00bafc2f']]`
  - `CONDITIONAL_JUMP` [`00bafc2c`](#insn-00bafc2c) → [`00bafc4c`](#insn-00bafc4c)
  - `FALL_THROUGH` [`00bafc2c`](#insn-00bafc2c) → [`00bafc30`](#insn-00bafc30)
- ブロック [`00bafc30`](#insn-00bafc30) 範囲 `[['00bafc30', '00bafc37']]`
  - `CONDITIONAL_JUMP` [`00bafc34`](#insn-00bafc34) → [`00bafc4c`](#insn-00bafc4c)
  - `FALL_THROUGH` [`00bafc34`](#insn-00bafc34) → [`00bafc38`](#insn-00bafc38)
- ブロック [`00bafc38`](#insn-00bafc38) 範囲 `[['00bafc38', '00bafc43']]`
  - `CONDITIONAL_JUMP` [`00bafc40`](#insn-00bafc40) → [`00bafc4c`](#insn-00bafc4c)
  - `FALL_THROUGH` [`00bafc40`](#insn-00bafc40) → [`00bafc44`](#insn-00bafc44)
- ブロック [`00bafc44`](#insn-00bafc44) 範囲 `[['00bafc44', '00bafc4b']]`
  - `FALL_THROUGH` [`00bafc48`](#insn-00bafc48) → [`00bafc4c`](#insn-00bafc4c)
- ブロック [`00bafc4c`](#insn-00bafc4c) 範囲 `[['00bafc4c', '00bafc53']]`
  - `CONDITIONAL_JUMP` [`00bafc50`](#insn-00bafc50) → [`00bafc58`](#insn-00bafc58)
  - `FALL_THROUGH` [`00bafc50`](#insn-00bafc50) → [`00bafc54`](#insn-00bafc54)
- ブロック [`00bafc54`](#insn-00bafc54) 範囲 `[['00bafc54', '00bafc57']]`
  - `FALL_THROUGH` [`00bafc54`](#insn-00bafc54) → [`00bafc58`](#insn-00bafc58)
- ブロック [`00bafc58`](#insn-00bafc58) 範囲 `[['00bafc58', '00bafc5b']]`
  - `CONDITIONAL_JUMP` [`00bafc58`](#insn-00bafc58) → [`00bafc60`](#insn-00bafc60)
  - `FALL_THROUGH` [`00bafc58`](#insn-00bafc58) → [`00bafc5c`](#insn-00bafc5c)
- ブロック [`00bafc5c`](#insn-00bafc5c) 範囲 `[['00bafc5c', '00bafc5f']]`
  - `FALL_THROUGH` [`00bafc5c`](#insn-00bafc5c) → [`00bafc60`](#insn-00bafc60)
- ブロック [`00bafc60`](#insn-00bafc60) 範囲 `[['00bafc60', '00bafc67']]`
  - `UNCONDITIONAL_JUMP` [`00bafc64`](#insn-00bafc64) → [`00bafd7c`](#insn-00bafd7c)
- ブロック [`00bafc68`](#insn-00bafc68) 範囲 `[['00bafc68', '00bafc6b']]`
  - `CONDITIONAL_JUMP` [`00bafc68`](#insn-00bafc68) → [`00bafc70`](#insn-00bafc70)
  - `FALL_THROUGH` [`00bafc68`](#insn-00bafc68) → [`00bafc6c`](#insn-00bafc6c)
- ブロック [`00bafc6c`](#insn-00bafc6c) 範囲 `[['00bafc6c', '00bafc6f']]`
  - `CONDITIONAL_JUMP` [`00bafc6c`](#insn-00bafc6c) → [`00bafe0c`](#insn-00bafe0c)
  - `FALL_THROUGH` [`00bafc6c`](#insn-00bafc6c) → [`00bafc70`](#insn-00bafc70)
- ブロック [`00bafc70`](#insn-00bafc70) 範囲 `[['00bafc70', '00bafc77']]`
  - `FALL_THROUGH` [`00bafc74`](#insn-00bafc74) → [`00bafc78`](#insn-00bafc78)
- ブロック [`00bafc78`](#insn-00bafc78) 範囲 `[['00bafc78', '00bafc8b']]`
  - `CONDITIONAL_JUMP` [`00bafc88`](#insn-00bafc88) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00bafc88`](#insn-00bafc88) → [`00bafc8c`](#insn-00bafc8c)
- ブロック [`00bafc8c`](#insn-00bafc8c) 範囲 `[['00bafc8c', '00bafc8f']]`
  - `FALL_THROUGH` [`00bafc8c`](#insn-00bafc8c) → [`00bafc90`](#insn-00bafc90)
- ブロック [`00bafc90`](#insn-00bafc90) 範囲 `[['00bafc90', '00bafc9f']]`
  - `CONDITIONAL_JUMP` [`00bafc9c`](#insn-00bafc9c) → [`00baff8c`](#insn-00baff8c)
  - `FALL_THROUGH` [`00bafc9c`](#insn-00bafc9c) → [`00bafca0`](#insn-00bafca0)
- ブロック [`00bafca0`](#insn-00bafca0) 範囲 `[['00bafca0', '00bafcab']]`
  - `CONDITIONAL_JUMP` [`00bafca8`](#insn-00bafca8) → [`00bafc90`](#insn-00bafc90)
  - `FALL_THROUGH` [`00bafca8`](#insn-00bafca8) → [`00bafcac`](#insn-00bafcac)
- ブロック [`00bafcac`](#insn-00bafcac) 範囲 `[['00bafcac', '00bafcaf']]`
  - `UNCONDITIONAL_JUMP` [`00bafcac`](#insn-00bafcac) → [`00baffbc`](#insn-00baffbc)
- ブロック [`00bafcb0`](#insn-00bafcb0) 範囲 `[['00bafcb0', '00bafcb7']]`
  - `CONDITIONAL_JUMP` [`00bafcb4`](#insn-00bafcb4) → [`00bafcbc`](#insn-00bafcbc)
  - `FALL_THROUGH` [`00bafcb4`](#insn-00bafcb4) → [`00bafcb8`](#insn-00bafcb8)
- ブロック [`00bafcb8`](#insn-00bafcb8) 範囲 `[['00bafcb8', '00bafcbb']]`
  - `CONDITIONAL_JUMP` [`00bafcb8`](#insn-00bafcb8) → [`00bafce0`](#insn-00bafce0)
  - `FALL_THROUGH` [`00bafcb8`](#insn-00bafcb8) → [`00bafcbc`](#insn-00bafcbc)
- ブロック [`00bafcbc`](#insn-00bafcbc) 範囲 `[['00bafcbc', '00bafccb']]`
  - `FALL_THROUGH` [`00bafcc8`](#insn-00bafcc8) → [`00bafccc`](#insn-00bafccc)
- ブロック [`00bafccc`](#insn-00bafccc) 範囲 `[['00bafccc', '00bafcdf']]`
  - `FALL_THROUGH` [`00bafcdc`](#insn-00bafcdc) → [`00bafce0`](#insn-00bafce0)
- ブロック [`00bafce0`](#insn-00bafce0) 範囲 `[['00bafce0', '00bafcf7']]`
  - `FALL_THROUGH` [`00bafcf4`](#insn-00bafcf4) → [`00bafcf8`](#insn-00bafcf8)
- ブロック [`00bafcf8`](#insn-00bafcf8) 範囲 `[['00bafcf8', '00bafd07']]`
  - `UNCONDITIONAL_JUMP` [`00bafd04`](#insn-00bafd04) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bafd08`](#insn-00bafd08) 範囲 `[['00bafd08', '00bafd0b']]`
  - `CONDITIONAL_JUMP` [`00bafd08`](#insn-00bafd08) → [`00bafd14`](#insn-00bafd14)
  - `FALL_THROUGH` [`00bafd08`](#insn-00bafd08) → [`00bafd0c`](#insn-00bafd0c)
- ブロック [`00bafd0c`](#insn-00bafd0c) 範囲 `[['00bafd0c', '00bafd13']]`
  - `CONDITIONAL_JUMP` [`00bafd10`](#insn-00bafd10) → [`00bafd64`](#insn-00bafd64)
  - `FALL_THROUGH` [`00bafd10`](#insn-00bafd10) → [`00bafd14`](#insn-00bafd14)
- ブロック [`00bafd14`](#insn-00bafd14) 範囲 `[['00bafd14', '00bafd1b']]`
  - `FALL_THROUGH` [`00bafd18`](#insn-00bafd18) → [`00bafd1c`](#insn-00bafd1c)
- ブロック [`00bafd1c`](#insn-00bafd1c) 範囲 `[['00bafd1c', '00bafd47']]`
  - `CONDITIONAL_JUMP` [`00bafd44`](#insn-00bafd44) → [`00bafd64`](#insn-00bafd64)
  - `FALL_THROUGH` [`00bafd44`](#insn-00bafd44) → [`00bafd48`](#insn-00bafd48)
- ブロック [`00bafd48`](#insn-00bafd48) 範囲 `[['00bafd48', '00bafd4f']]`
  - `CONDITIONAL_JUMP` [`00bafd4c`](#insn-00bafd4c) → [`00bafd64`](#insn-00bafd64)
  - `FALL_THROUGH` [`00bafd4c`](#insn-00bafd4c) → [`00bafd50`](#insn-00bafd50)
- ブロック [`00bafd50`](#insn-00bafd50) 範囲 `[['00bafd50', '00bafd5b']]`
  - `CONDITIONAL_JUMP` [`00bafd58`](#insn-00bafd58) → [`00bafd64`](#insn-00bafd64)
  - `FALL_THROUGH` [`00bafd58`](#insn-00bafd58) → [`00bafd5c`](#insn-00bafd5c)
- ブロック [`00bafd5c`](#insn-00bafd5c) 範囲 `[['00bafd5c', '00bafd63']]`
  - `FALL_THROUGH` [`00bafd60`](#insn-00bafd60) → [`00bafd64`](#insn-00bafd64)
- ブロック [`00bafd64`](#insn-00bafd64) 範囲 `[['00bafd64', '00bafd67']]`
  - `FALL_THROUGH` [`00bafd64`](#insn-00bafd64) → [`00bafd68`](#insn-00bafd68)
- ブロック [`00bafd68`](#insn-00bafd68) 範囲 `[['00bafd68', '00bafd6b']]`
  - `CONDITIONAL_JUMP` [`00bafd68`](#insn-00bafd68) → [`00bafd70`](#insn-00bafd70)
  - `FALL_THROUGH` [`00bafd68`](#insn-00bafd68) → [`00bafd6c`](#insn-00bafd6c)
- ブロック [`00bafd6c`](#insn-00bafd6c) 範囲 `[['00bafd6c', '00bafd6f']]`
  - `FALL_THROUGH` [`00bafd6c`](#insn-00bafd6c) → [`00bafd70`](#insn-00bafd70)
- ブロック [`00bafd70`](#insn-00bafd70) 範囲 `[['00bafd70', '00bafd73']]`
  - `CONDITIONAL_JUMP` [`00bafd70`](#insn-00bafd70) → [`00bafd78`](#insn-00bafd78)
  - `FALL_THROUGH` [`00bafd70`](#insn-00bafd70) → [`00bafd74`](#insn-00bafd74)
- ブロック [`00bafd74`](#insn-00bafd74) 範囲 `[['00bafd74', '00bafd77']]`
  - `FALL_THROUGH` [`00bafd74`](#insn-00bafd74) → [`00bafd78`](#insn-00bafd78)
- ブロック [`00bafd78`](#insn-00bafd78) 範囲 `[['00bafd78', '00bafd7b']]`
  - `FALL_THROUGH` [`00bafd78`](#insn-00bafd78) → [`00bafd7c`](#insn-00bafd7c)
- ブロック [`00bafd7c`](#insn-00bafd7c) 範囲 `[['00bafd7c', '00bafd83']]`
  - `UNCONDITIONAL_JUMP` [`00bafd80`](#insn-00bafd80) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bafd84`](#insn-00bafd84) 範囲 `[['00bafd84', '00bafd87']]`
  - `CONDITIONAL_JUMP` [`00bafd84`](#insn-00bafd84) → [`00bafd8c`](#insn-00bafd8c)
  - `FALL_THROUGH` [`00bafd84`](#insn-00bafd84) → [`00bafd88`](#insn-00bafd88)
- ブロック [`00bafd88`](#insn-00bafd88) 範囲 `[['00bafd88', '00bafd8b']]`
  - `CONDITIONAL_JUMP` [`00bafd88`](#insn-00bafd88) → [`00bafe0c`](#insn-00bafe0c)
  - `FALL_THROUGH` [`00bafd88`](#insn-00bafd88) → [`00bafd8c`](#insn-00bafd8c)
- ブロック [`00bafd8c`](#insn-00bafd8c) 範囲 `[['00bafd8c', '00bafd93']]`
  - `FALL_THROUGH` [`00bafd90`](#insn-00bafd90) → [`00bafd94`](#insn-00bafd94)
- ブロック [`00bafd94`](#insn-00bafd94) 範囲 `[['00bafd94', '00bafda7']]`
  - `CONDITIONAL_JUMP` [`00bafda4`](#insn-00bafda4) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00bafda4`](#insn-00bafda4) → [`00bafda8`](#insn-00bafda8)
- ブロック [`00bafda8`](#insn-00bafda8) 範囲 `[['00bafda8', '00bafdab']]`
  - `FALL_THROUGH` [`00bafda8`](#insn-00bafda8) → [`00bafdac`](#insn-00bafdac)
- ブロック [`00bafdac`](#insn-00bafdac) 範囲 `[['00bafdac', '00bafdb7']]`
  - `FALL_THROUGH` [`00bafdb4`](#insn-00bafdb4) → [`00bafdb8`](#insn-00bafdb8)
- ブロック [`00bafdb8`](#insn-00bafdb8) 範囲 `[['00bafdb8', '00bafdbb']]`
  - `CONDITIONAL_JUMP` [`00bafdb8`](#insn-00bafdb8) → [`00baff8c`](#insn-00baff8c)
  - `FALL_THROUGH` [`00bafdb8`](#insn-00bafdb8) → [`00bafdbc`](#insn-00bafdbc)
- ブロック [`00bafdbc`](#insn-00bafdbc) 範囲 `[['00bafdbc', '00bafdc7']]`
  - `CONDITIONAL_JUMP` [`00bafdc4`](#insn-00bafdc4) → [`00bafdac`](#insn-00bafdac)
  - `FALL_THROUGH` [`00bafdc4`](#insn-00bafdc4) → [`00bafdc8`](#insn-00bafdc8)
- ブロック [`00bafdc8`](#insn-00bafdc8) 範囲 `[['00bafdc8', '00bafdcb']]`
  - `UNCONDITIONAL_JUMP` [`00bafdc8`](#insn-00bafdc8) → [`00baffbc`](#insn-00baffbc)
- ブロック [`00bafdcc`](#insn-00bafdcc) 範囲 `[['00bafdcc', '00bafdcf']]`
  - `CONDITIONAL_JUMP` [`00bafdcc`](#insn-00bafdcc) → [`00bafecc`](#insn-00bafecc)
  - `FALL_THROUGH` [`00bafdcc`](#insn-00bafdcc) → [`00bafdd0`](#insn-00bafdd0)
- ブロック [`00bafdd0`](#insn-00bafdd0) 範囲 `[['00bafdd0', '00bafdd3']]`
  - `CONDITIONAL_JUMP` [`00bafdd0`](#insn-00bafdd0) → [`00bafecc`](#insn-00bafecc)
  - `FALL_THROUGH` [`00bafdd0`](#insn-00bafdd0) → [`00bafdd4`](#insn-00bafdd4)
- ブロック [`00bafdd4`](#insn-00bafdd4) 範囲 `[['00bafdd4', '00bafddf']]`
  - `CONDITIONAL_JUMP` [`00bafddc`](#insn-00bafddc) → [`00bb03e0`](#insn-00bb03e0)
  - `FALL_THROUGH` [`00bafddc`](#insn-00bafddc) → [`00bafde0`](#insn-00bafde0)
- ブロック [`00bafde0`](#insn-00bafde0) 範囲 `[['00bafde0', '00bafde3']]`
  - `UNCONDITIONAL_JUMP` [`00bafde0`](#insn-00bafde0) → [`00bb03e4`](#insn-00bb03e4)
- ブロック [`00bafde4`](#insn-00bafde4) 範囲 `[['00bafde4', '00bafde7']]`
  - `CONDITIONAL_JUMP` [`00bafde4`](#insn-00bafde4) → [`00baff0c`](#insn-00baff0c)
  - `FALL_THROUGH` [`00bafde4`](#insn-00bafde4) → [`00bafde8`](#insn-00bafde8)
- ブロック [`00bafde8`](#insn-00bafde8) 範囲 `[['00bafde8', '00bafdeb']]`
  - `CONDITIONAL_JUMP` [`00bafde8`](#insn-00bafde8) → [`00baff0c`](#insn-00baff0c)
  - `FALL_THROUGH` [`00bafde8`](#insn-00bafde8) → [`00bafdec`](#insn-00bafdec)
- ブロック [`00bafdec`](#insn-00bafdec) 範囲 `[['00bafdec', '00bafdf7']]`
  - `CONDITIONAL_JUMP` [`00bafdf4`](#insn-00bafdf4) → [`00bb0210`](#insn-00bb0210)
  - `FALL_THROUGH` [`00bafdf4`](#insn-00bafdf4) → [`00bafdf8`](#insn-00bafdf8)
- ブロック [`00bafdf8`](#insn-00bafdf8) 範囲 `[['00bafdf8', '00bafdfb']]`
  - `UNCONDITIONAL_JUMP` [`00bafdf8`](#insn-00bafdf8) → [`00bb0214`](#insn-00bb0214)
- ブロック [`00bafdfc`](#insn-00bafdfc) 範囲 `[['00bafdfc', '00bafe03']]`
  - `UNCONDITIONAL_JUMP` [`00bafe00`](#insn-00bafe00) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bafe04`](#insn-00bafe04) 範囲 `[['00bafe04', '00bafe07']]`
  - `CONDITIONAL_JUMP` [`00bafe04`](#insn-00bafe04) → [`00baff4c`](#insn-00baff4c)
  - `FALL_THROUGH` [`00bafe04`](#insn-00bafe04) → [`00bafe08`](#insn-00bafe08)
- ブロック [`00bafe08`](#insn-00bafe08) 範囲 `[['00bafe08', '00bafe0b']]`
  - `CONDITIONAL_JUMP` [`00bafe08`](#insn-00bafe08) → [`00baff4c`](#insn-00baff4c)
  - `FALL_THROUGH` [`00bafe08`](#insn-00bafe08) → [`00bafe0c`](#insn-00bafe0c)
- ブロック [`00bafe0c`](#insn-00bafe0c) 範囲 `[['00bafe0c', '00bafe17']]`
  - `CONDITIONAL_JUMP` [`00bafe14`](#insn-00bafe14) → [`00bb0008`](#insn-00bb0008)
  - `FALL_THROUGH` [`00bafe14`](#insn-00bafe14) → [`00bafe18`](#insn-00bafe18)
- ブロック [`00bafe18`](#insn-00bafe18) 範囲 `[['00bafe18', '00bafe1b']]`
  - `UNCONDITIONAL_JUMP` [`00bafe18`](#insn-00bafe18) → [`00bb000c`](#insn-00bb000c)
- ブロック [`00bafe1c`](#insn-00bafe1c) 範囲 `[['00bafe1c', '00bafe1f']]`
  - `CONDITIONAL_JUMP` [`00bafe1c`](#insn-00bafe1c) → [`00bb0044`](#insn-00bb0044)
  - `FALL_THROUGH` [`00bafe1c`](#insn-00bafe1c) → [`00bafe20`](#insn-00bafe20)
- ブロック [`00bafe20`](#insn-00bafe20) 範囲 `[['00bafe20', '00bafe23']]`
  - `CONDITIONAL_JUMP` [`00bafe20`](#insn-00bafe20) → [`00bb0044`](#insn-00bb0044)
  - `FALL_THROUGH` [`00bafe20`](#insn-00bafe20) → [`00bafe24`](#insn-00bafe24)
- ブロック [`00bafe24`](#insn-00bafe24) 範囲 `[['00bafe24', '00bafe2f']]`
  - `CONDITIONAL_JUMP` [`00bafe2c`](#insn-00bafe2c) → [`00bb0410`](#insn-00bb0410)
  - `FALL_THROUGH` [`00bafe2c`](#insn-00bafe2c) → [`00bafe30`](#insn-00bafe30)
- ブロック [`00bafe30`](#insn-00bafe30) 範囲 `[['00bafe30', '00bafe33']]`
  - `UNCONDITIONAL_JUMP` [`00bafe30`](#insn-00bafe30) → [`00bb0414`](#insn-00bb0414)
- ブロック [`00bafe34`](#insn-00bafe34) 範囲 `[['00bafe34', '00bafe37']]`
  - `CONDITIONAL_JUMP` [`00bafe34`](#insn-00bafe34) → [`00bb0084`](#insn-00bb0084)
  - `FALL_THROUGH` [`00bafe34`](#insn-00bafe34) → [`00bafe38`](#insn-00bafe38)
- ブロック [`00bafe38`](#insn-00bafe38) 範囲 `[['00bafe38', '00bafe3b']]`
  - `CONDITIONAL_JUMP` [`00bafe38`](#insn-00bafe38) → [`00bb0084`](#insn-00bb0084)
  - `FALL_THROUGH` [`00bafe38`](#insn-00bafe38) → [`00bafe3c`](#insn-00bafe3c)
- ブロック [`00bafe3c`](#insn-00bafe3c) 範囲 `[['00bafe3c', '00bafe47']]`
  - `CONDITIONAL_JUMP` [`00bafe44`](#insn-00bafe44) → [`00bb0324`](#insn-00bb0324)
  - `FALL_THROUGH` [`00bafe44`](#insn-00bafe44) → [`00bafe48`](#insn-00bafe48)
- ブロック [`00bafe48`](#insn-00bafe48) 範囲 `[['00bafe48', '00bafe4b']]`
  - `UNCONDITIONAL_JUMP` [`00bafe48`](#insn-00bafe48) → [`00bb0328`](#insn-00bb0328)
- ブロック [`00bafe4c`](#insn-00bafe4c) 範囲 `[['00bafe4c', '00bafe4f']]`
  - `CONDITIONAL_JUMP` [`00bafe4c`](#insn-00bafe4c) → [`00bb00c4`](#insn-00bb00c4)
  - `FALL_THROUGH` [`00bafe4c`](#insn-00bafe4c) → [`00bafe50`](#insn-00bafe50)
- ブロック [`00bafe50`](#insn-00bafe50) 範囲 `[['00bafe50', '00bafe53']]`
  - `CONDITIONAL_JUMP` [`00bafe50`](#insn-00bafe50) → [`00bb00c4`](#insn-00bb00c4)
  - `FALL_THROUGH` [`00bafe50`](#insn-00bafe50) → [`00bafe54`](#insn-00bafe54)
- ブロック [`00bafe54`](#insn-00bafe54) 範囲 `[['00bafe54', '00bafe57']]`
  - `FALL_THROUGH` [`00bafe54`](#insn-00bafe54) → [`00bafe58`](#insn-00bafe58)
- ブロック [`00bafe58`](#insn-00bafe58) 範囲 `[['00bafe58', '00bafe5f']]`
  - `CONDITIONAL_JUMP` [`00bafe5c`](#insn-00bafe5c) → [`00bb03b8`](#insn-00bb03b8)
  - `FALL_THROUGH` [`00bafe5c`](#insn-00bafe5c) → [`00bafe60`](#insn-00bafe60)
- ブロック [`00bafe60`](#insn-00bafe60) 範囲 `[['00bafe60', '00bafe63']]`
  - `UNCONDITIONAL_JUMP` [`00bafe60`](#insn-00bafe60) → [`00bb03bc`](#insn-00bb03bc)
- ブロック [`00bafe64`](#insn-00bafe64) 範囲 `[['00bafe64', '00bafe6b']]`
  - `CONDITIONAL_JUMP` [`00bafe68`](#insn-00bafe68) → [`00bafe70`](#insn-00bafe70)
  - `FALL_THROUGH` [`00bafe68`](#insn-00bafe68) → [`00bafe6c`](#insn-00bafe6c)
- ブロック [`00bafe6c`](#insn-00bafe6c) 範囲 `[['00bafe6c', '00bafe6f']]`
  - `CONDITIONAL_JUMP` [`00bafe6c`](#insn-00bafe6c) → [`00bb0450`](#insn-00bb0450)
  - `FALL_THROUGH` [`00bafe6c`](#insn-00bafe6c) → [`00bafe70`](#insn-00bafe70)
- ブロック [`00bafe70`](#insn-00bafe70) 範囲 `[['00bafe70', '00bafe83']]`
  - `FALL_THROUGH` [`00bafe80`](#insn-00bafe80) → [`00bafe84`](#insn-00bafe84)
- ブロック [`00bafe84`](#insn-00bafe84) 範囲 `[['00bafe84', '00bafe9f']]`
  - `CONDITIONAL_JUMP` [`00bafe9c`](#insn-00bafe9c) → [`00bb0450`](#insn-00bb0450)
  - `FALL_THROUGH` [`00bafe9c`](#insn-00bafe9c) → [`00bafea0`](#insn-00bafea0)
- ブロック [`00bafea0`](#insn-00bafea0) 範囲 `[['00bafea0', '00bafea3']]`
  - `CONDITIONAL_JUMP` [`00bafea0`](#insn-00bafea0) → [`00bb0450`](#insn-00bb0450)
  - `FALL_THROUGH` [`00bafea0`](#insn-00bafea0) → [`00bafea4`](#insn-00bafea4)
- ブロック [`00bafea4`](#insn-00bafea4) 範囲 `[['00bafea4', '00bafeab']]`
  - `CONDITIONAL_JUMP` [`00bafea8`](#insn-00bafea8) → [`00bb042c`](#insn-00bb042c)
  - `FALL_THROUGH` [`00bafea8`](#insn-00bafea8) → [`00bafeac`](#insn-00bafeac)
- ブロック [`00bafeac`](#insn-00bafeac) 範囲 `[['00bafeac', '00bafeaf']]`
  - `FALL_THROUGH` [`00bafeac`](#insn-00bafeac) → [`00bafeb0`](#insn-00bafeb0)
- ブロック [`00bafeb0`](#insn-00bafeb0) 範囲 `[['00bafeb0', '00bafeb7']]`
  - `FALL_THROUGH` [`00bafeb4`](#insn-00bafeb4) → [`00bafeb8`](#insn-00bafeb8)
- ブロック [`00bafeb8`](#insn-00bafeb8) 範囲 `[['00bafeb8', '00bafebf']]`
  - `CONDITIONAL_JUMP` [`00bafebc`](#insn-00bafebc) → [`00bb0430`](#insn-00bb0430)
  - `FALL_THROUGH` [`00bafebc`](#insn-00bafebc) → [`00bafec0`](#insn-00bafec0)
- ブロック [`00bafec0`](#insn-00bafec0) 範囲 `[['00bafec0', '00bafec7']]`
  - `CONDITIONAL_JUMP` [`00bafec4`](#insn-00bafec4) → [`00bafeb0`](#insn-00bafeb0)
  - `FALL_THROUGH` [`00bafec4`](#insn-00bafec4) → [`00bafec8`](#insn-00bafec8)
- ブロック [`00bafec8`](#insn-00bafec8) 範囲 `[['00bafec8', '00bafecb']]`
  - `UNCONDITIONAL_JUMP` [`00bafec8`](#insn-00bafec8) → [`00bb0430`](#insn-00bb0430)
- ブロック [`00bafecc`](#insn-00bafecc) 範囲 `[['00bafecc', '00bafed7']]`
  - `FALL_THROUGH` [`00bafed4`](#insn-00bafed4) → [`00bafed8`](#insn-00bafed8)
- ブロック [`00bafed8`](#insn-00bafed8) 範囲 `[['00bafed8', '00bafee7']]`
  - `CONDITIONAL_JUMP` [`00bafee4`](#insn-00bafee4) → [`00bb0134`](#insn-00bb0134)
  - `FALL_THROUGH` [`00bafee4`](#insn-00bafee4) → [`00bafee8`](#insn-00bafee8)
- ブロック [`00bafee8`](#insn-00bafee8) 範囲 `[['00bafee8', '00bafeeb']]`
  - `FALL_THROUGH` [`00bafee8`](#insn-00bafee8) → [`00bafeec`](#insn-00bafeec)
- ブロック [`00bafeec`](#insn-00bafeec) 範囲 `[['00bafeec', '00bafefb']]`
  - `CONDITIONAL_JUMP` [`00bafef8`](#insn-00bafef8) → [`00bb0104`](#insn-00bb0104)
  - `FALL_THROUGH` [`00bafef8`](#insn-00bafef8) → [`00bafefc`](#insn-00bafefc)
- ブロック [`00bafefc`](#insn-00bafefc) 範囲 `[['00bafefc', '00baff07']]`
  - `CONDITIONAL_JUMP` [`00baff04`](#insn-00baff04) → [`00bafeec`](#insn-00bafeec)
  - `FALL_THROUGH` [`00baff04`](#insn-00baff04) → [`00baff08`](#insn-00baff08)
- ブロック [`00baff08`](#insn-00baff08) 範囲 `[['00baff08', '00baff0b']]`
  - `UNCONDITIONAL_JUMP` [`00baff08`](#insn-00baff08) → [`00bb0134`](#insn-00bb0134)
- ブロック [`00baff0c`](#insn-00baff0c) 範囲 `[['00baff0c', '00baff27']]`
  - `CONDITIONAL_JUMP` [`00baff24`](#insn-00baff24) → [`00bb01b4`](#insn-00bb01b4)
  - `FALL_THROUGH` [`00baff24`](#insn-00baff24) → [`00baff28`](#insn-00baff28)
- ブロック [`00baff28`](#insn-00baff28) 範囲 `[['00baff28', '00baff2b']]`
  - `FALL_THROUGH` [`00baff28`](#insn-00baff28) → [`00baff2c`](#insn-00baff2c)
- ブロック [`00baff2c`](#insn-00baff2c) 範囲 `[['00baff2c', '00baff3b']]`
  - `CONDITIONAL_JUMP` [`00baff38`](#insn-00baff38) → [`00bb0184`](#insn-00bb0184)
  - `FALL_THROUGH` [`00baff38`](#insn-00baff38) → [`00baff3c`](#insn-00baff3c)
- ブロック [`00baff3c`](#insn-00baff3c) 範囲 `[['00baff3c', '00baff47']]`
  - `CONDITIONAL_JUMP` [`00baff44`](#insn-00baff44) → [`00baff2c`](#insn-00baff2c)
  - `FALL_THROUGH` [`00baff44`](#insn-00baff44) → [`00baff48`](#insn-00baff48)
- ブロック [`00baff48`](#insn-00baff48) 範囲 `[['00baff48', '00baff4b']]`
  - `UNCONDITIONAL_JUMP` [`00baff48`](#insn-00baff48) → [`00bb01b4`](#insn-00bb01b4)
- ブロック [`00baff4c`](#insn-00baff4c) 範囲 `[['00baff4c', '00baff67']]`
  - `CONDITIONAL_JUMP` [`00baff64`](#insn-00baff64) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00baff64`](#insn-00baff64) → [`00baff68`](#insn-00baff68)
- ブロック [`00baff68`](#insn-00baff68) 範囲 `[['00baff68', '00baff6b']]`
  - `FALL_THROUGH` [`00baff68`](#insn-00baff68) → [`00baff6c`](#insn-00baff6c)
- ブロック [`00baff6c`](#insn-00baff6c) 範囲 `[['00baff6c', '00baff7b']]`
  - `CONDITIONAL_JUMP` [`00baff78`](#insn-00baff78) → [`00baff8c`](#insn-00baff8c)
  - `FALL_THROUGH` [`00baff78`](#insn-00baff78) → [`00baff7c`](#insn-00baff7c)
- ブロック [`00baff7c`](#insn-00baff7c) 範囲 `[['00baff7c', '00baff87']]`
  - `CONDITIONAL_JUMP` [`00baff84`](#insn-00baff84) → [`00baff6c`](#insn-00baff6c)
  - `FALL_THROUGH` [`00baff84`](#insn-00baff84) → [`00baff88`](#insn-00baff88)
- ブロック [`00baff88`](#insn-00baff88) 範囲 `[['00baff88', '00baff8b']]`
  - `UNCONDITIONAL_JUMP` [`00baff88`](#insn-00baff88) → [`00baffbc`](#insn-00baffbc)
- ブロック [`00baff8c`](#insn-00baff8c) 範囲 `[['00baff8c', '00baff8f']]`
  - `FALL_THROUGH` [`00baff8c`](#insn-00baff8c) → [`00baff90`](#insn-00baff90)
- ブロック [`00baff90`](#insn-00baff90) 範囲 `[['00baff90', '00baff93']]`
  - `CONDITIONAL_JUMP` [`00baff90`](#insn-00baff90) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00baff90`](#insn-00baff90) → [`00baff94`](#insn-00baff94)
- ブロック [`00baff94`](#insn-00baff94) 範囲 `[['00baff94', '00baff97']]`
  - `FALL_THROUGH` [`00baff94`](#insn-00baff94) → [`00baff98`](#insn-00baff98)
- ブロック [`00baff98`](#insn-00baff98) 範囲 `[['00baff98', '00baff9b']]`
  - `FALL_THROUGH` [`00baff98`](#insn-00baff98) → [`00baff9c`](#insn-00baff9c)
- ブロック [`00baff9c`](#insn-00baff9c) 範囲 `[['00baff9c', '00baffa3']]`
  - `CONDITIONAL_JUMP` [`00baffa0`](#insn-00baffa0) → [`00baffbc`](#insn-00baffbc)
  - `FALL_THROUGH` [`00baffa0`](#insn-00baffa0) → [`00baffa4`](#insn-00baffa4)
- ブロック [`00baffa4`](#insn-00baffa4) 範囲 `[['00baffa4', '00baffab']]`
  - `FALL_THROUGH` [`00baffa8`](#insn-00baffa8) → [`00baffac`](#insn-00baffac)
- ブロック [`00baffac`](#insn-00baffac) 範囲 `[['00baffac', '00baffaf']]`
  - `FALL_THROUGH` [`00baffac`](#insn-00baffac) → [`00baffb0`](#insn-00baffb0)
- ブロック [`00baffb0`](#insn-00baffb0) 範囲 `[['00baffb0', '00baffb3']]`
  - `FALL_THROUGH` [`00baffb0`](#insn-00baffb0) → [`00baffb4`](#insn-00baffb4)
- ブロック [`00baffb4`](#insn-00baffb4) 範囲 `[['00baffb4', '00baffbb']]`
  - `UNCONDITIONAL_JUMP` [`00baffb8`](#insn-00baffb8) → [`00baffd0`](#insn-00baffd0)
- ブロック [`00baffbc`](#insn-00baffbc) 範囲 `[['00baffbc', '00baffc3']]`
  - `FALL_THROUGH` [`00baffc0`](#insn-00baffc0) → [`00baffc4`](#insn-00baffc4)
- ブロック [`00baffc4`](#insn-00baffc4) 範囲 `[['00baffc4', '00baffc7']]`
  - `FALL_THROUGH` [`00baffc4`](#insn-00baffc4) → [`00baffc8`](#insn-00baffc8)
- ブロック [`00baffc8`](#insn-00baffc8) 範囲 `[['00baffc8', '00baffcf']]`
  - `FALL_THROUGH` [`00baffcc`](#insn-00baffcc) → [`00baffd0`](#insn-00baffd0)
- ブロック [`00baffd0`](#insn-00baffd0) 範囲 `[['00baffd0', '00baffd7']]`
  - `FALL_THROUGH` [`00baffd4`](#insn-00baffd4) → [`00baffd8`](#insn-00baffd8)
- ブロック [`00baffd8`](#insn-00baffd8) 範囲 `[['00baffd8', '00baffdb']]`
  - `FALL_THROUGH` [`00baffd8`](#insn-00baffd8) → [`00baffdc`](#insn-00baffdc)
- ブロック [`00baffdc`](#insn-00baffdc) 範囲 `[['00baffdc', '00baffeb']]`
  - `CONDITIONAL_JUMP` [`00baffe8`](#insn-00baffe8) → [`00bb0000`](#insn-00bb0000)
  - `FALL_THROUGH` [`00baffe8`](#insn-00baffe8) → [`00baffec`](#insn-00baffec)
- ブロック [`00baffec`](#insn-00baffec) 範囲 `[['00baffec', '00bafff3']]`
  - `CONDITIONAL_JUMP` [`00bafff0`](#insn-00bafff0) → [`00bb0000`](#insn-00bb0000)
  - `FALL_THROUGH` [`00bafff0`](#insn-00bafff0) → [`00bafff4`](#insn-00bafff4)
- ブロック [`00bafff4`](#insn-00bafff4) 範囲 `[['00bafff4', '00bafffb']]`
  - `FALL_THROUGH` [`00bafff8`](#insn-00bafff8) → [`00bafffc`](#insn-00bafffc)
- ブロック [`00bafffc`](#insn-00bafffc) 範囲 `[['00bafffc', '00baffff']]`
  - `FALL_THROUGH` [`00bafffc`](#insn-00bafffc) → [`00bb0000`](#insn-00bb0000)
- ブロック [`00bb0000`](#insn-00bb0000) 範囲 `[['00bb0000', '00bb0007']]`
  - `CONDITIONAL_JUMP` [`00bb0004`](#insn-00bb0004) → [`00bb000c`](#insn-00bb000c)
  - `FALL_THROUGH` [`00bb0004`](#insn-00bb0004) → [`00bb0008`](#insn-00bb0008)
- ブロック [`00bb0008`](#insn-00bb0008) 範囲 `[['00bb0008', '00bb000b']]`
  - `FALL_THROUGH` [`00bb0008`](#insn-00bb0008) → [`00bb000c`](#insn-00bb000c)
- ブロック [`00bb000c`](#insn-00bb000c) 範囲 `[['00bb000c', '00bb000f']]`
  - `CONDITIONAL_JUMP` [`00bb000c`](#insn-00bb000c) → [`00bb0014`](#insn-00bb0014)
  - `FALL_THROUGH` [`00bb000c`](#insn-00bb000c) → [`00bb0010`](#insn-00bb0010)
- ブロック [`00bb0010`](#insn-00bb0010) 範囲 `[['00bb0010', '00bb0013']]`
  - `FALL_THROUGH` [`00bb0010`](#insn-00bb0010) → [`00bb0014`](#insn-00bb0014)
- ブロック [`00bb0014`](#insn-00bb0014) 範囲 `[['00bb0014', '00bb001b']]`
  - `FALL_THROUGH` [`00bb0018`](#insn-00bb0018) → [`00bb001c`](#insn-00bb001c)
- ブロック [`00bb001c`](#insn-00bb001c) 範囲 `[['00bb001c', '00bb001f']]`
  - `FALL_THROUGH` [`00bb001c`](#insn-00bb001c) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bb0020`](#insn-00bb0020) 範囲 `[['00bb0020', '00bb0023']]`
  - `FALL_THROUGH` [`00bb0020`](#insn-00bb0020) → [`00bb0024`](#insn-00bb0024)
- ブロック [`00bb0024`](#insn-00bb0024) 範囲 `[['00bb0024', '00bb0027']]`
  - `FALL_THROUGH` [`00bb0024`](#insn-00bb0024) → [`00bb0028`](#insn-00bb0028)
- ブロック [`00bb0028`](#insn-00bb0028) 範囲 `[['00bb0028', '00bb002b']]`
  - `FALL_THROUGH` [`00bb0028`](#insn-00bb0028) → [`00bb002c`](#insn-00bb002c)
- ブロック [`00bb002c`](#insn-00bb002c) 範囲 `[['00bb002c', '00bb002f']]`
  - `CONDITIONAL_JUMP` [`00bb002c`](#insn-00bb002c) → [`00bb0474`](#insn-00bb0474)
  - `FALL_THROUGH` [`00bb002c`](#insn-00bb002c) → [`00bb0030`](#insn-00bb0030)
- ブロック [`00bb0030`](#insn-00bb0030) 範囲 `[['00bb0030', '00bb003b']]`
  - `FALL_THROUGH` [`00bb0038`](#insn-00bb0038) → [`00bb003c`](#insn-00bb003c)
- ブロック [`00bb003c`](#insn-00bb003c) 範囲 `[['00bb003c', '00bb003f']]`
  - `FALL_THROUGH` [`00bb003c`](#insn-00bb003c) → [`00bb0040`](#insn-00bb0040)
- ブロック [`00bb0040`](#insn-00bb0040) 範囲 `[['00bb0040', '00bb0043']]`
- ブロック [`00bb0044`](#insn-00bb0044) 範囲 `[['00bb0044', '00bb004f']]`
  - `FALL_THROUGH` [`00bb004c`](#insn-00bb004c) → [`00bb0050`](#insn-00bb0050)
- ブロック [`00bb0050`](#insn-00bb0050) 範囲 `[['00bb0050', '00bb0053']]`
  - `FALL_THROUGH` [`00bb0050`](#insn-00bb0050) → [`00bb0054`](#insn-00bb0054)
- ブロック [`00bb0054`](#insn-00bb0054) 範囲 `[['00bb0054', '00bb005f']]`
  - `CONDITIONAL_JUMP` [`00bb005c`](#insn-00bb005c) → [`00bb0258`](#insn-00bb0258)
  - `FALL_THROUGH` [`00bb005c`](#insn-00bb005c) → [`00bb0060`](#insn-00bb0060)
- ブロック [`00bb0060`](#insn-00bb0060) 範囲 `[['00bb0060', '00bb0063']]`
  - `FALL_THROUGH` [`00bb0060`](#insn-00bb0060) → [`00bb0064`](#insn-00bb0064)
- ブロック [`00bb0064`](#insn-00bb0064) 範囲 `[['00bb0064', '00bb0073']]`
  - `CONDITIONAL_JUMP` [`00bb0070`](#insn-00bb0070) → [`00bb0228`](#insn-00bb0228)
  - `FALL_THROUGH` [`00bb0070`](#insn-00bb0070) → [`00bb0074`](#insn-00bb0074)
- ブロック [`00bb0074`](#insn-00bb0074) 範囲 `[['00bb0074', '00bb0077']]`
  - `FALL_THROUGH` [`00bb0074`](#insn-00bb0074) → [`00bb0078`](#insn-00bb0078)
- ブロック [`00bb0078`](#insn-00bb0078) 範囲 `[['00bb0078', '00bb007f']]`
  - `CONDITIONAL_JUMP` [`00bb007c`](#insn-00bb007c) → [`00bb0064`](#insn-00bb0064)
  - `FALL_THROUGH` [`00bb007c`](#insn-00bb007c) → [`00bb0080`](#insn-00bb0080)
- ブロック [`00bb0080`](#insn-00bb0080) 範囲 `[['00bb0080', '00bb0083']]`
  - `UNCONDITIONAL_JUMP` [`00bb0080`](#insn-00bb0080) → [`00bb0258`](#insn-00bb0258)
- ブロック [`00bb0084`](#insn-00bb0084) 範囲 `[['00bb0084', '00bb0087']]`
  - `FALL_THROUGH` [`00bb0084`](#insn-00bb0084) → [`00bb0088`](#insn-00bb0088)
- ブロック [`00bb0088`](#insn-00bb0088) 範囲 `[['00bb0088', '00bb008b']]`
  - `FALL_THROUGH` [`00bb0088`](#insn-00bb0088) → [`00bb008c`](#insn-00bb008c)
- ブロック [`00bb008c`](#insn-00bb008c) 範囲 `[['00bb008c', '00bb009b']]`
  - `FALL_THROUGH` [`00bb0098`](#insn-00bb0098) → [`00bb009c`](#insn-00bb009c)
- ブロック [`00bb009c`](#insn-00bb009c) 範囲 `[['00bb009c', '00bb009f']]`
  - `CONDITIONAL_JUMP` [`00bb009c`](#insn-00bb009c) → [`00bb02d8`](#insn-00bb02d8)
  - `FALL_THROUGH` [`00bb009c`](#insn-00bb009c) → [`00bb00a0`](#insn-00bb00a0)
- ブロック [`00bb00a0`](#insn-00bb00a0) 範囲 `[['00bb00a0', '00bb00a3']]`
  - `FALL_THROUGH` [`00bb00a0`](#insn-00bb00a0) → [`00bb00a4`](#insn-00bb00a4)
- ブロック [`00bb00a4`](#insn-00bb00a4) 範囲 `[['00bb00a4', '00bb00af']]`
  - `FALL_THROUGH` [`00bb00ac`](#insn-00bb00ac) → [`00bb00b0`](#insn-00bb00b0)
- ブロック [`00bb00b0`](#insn-00bb00b0) 範囲 `[['00bb00b0', '00bb00b3']]`
  - `CONDITIONAL_JUMP` [`00bb00b0`](#insn-00bb00b0) → [`00bb02a8`](#insn-00bb02a8)
  - `FALL_THROUGH` [`00bb00b0`](#insn-00bb00b0) → [`00bb00b4`](#insn-00bb00b4)
- ブロック [`00bb00b4`](#insn-00bb00b4) 範囲 `[['00bb00b4', '00bb00bf']]`
  - `CONDITIONAL_JUMP` [`00bb00bc`](#insn-00bb00bc) → [`00bb00a4`](#insn-00bb00a4)
  - `FALL_THROUGH` [`00bb00bc`](#insn-00bb00bc) → [`00bb00c0`](#insn-00bb00c0)
- ブロック [`00bb00c0`](#insn-00bb00c0) 範囲 `[['00bb00c0', '00bb00c3']]`
  - `UNCONDITIONAL_JUMP` [`00bb00c0`](#insn-00bb00c0) → [`00bb02d8`](#insn-00bb02d8)
- ブロック [`00bb00c4`](#insn-00bb00c4) 範囲 `[['00bb00c4', '00bb00cf']]`
  - `FALL_THROUGH` [`00bb00cc`](#insn-00bb00cc) → [`00bb00d0`](#insn-00bb00d0)
- ブロック [`00bb00d0`](#insn-00bb00d0) 範囲 `[['00bb00d0', '00bb00d3']]`
  - `FALL_THROUGH` [`00bb00d0`](#insn-00bb00d0) → [`00bb00d4`](#insn-00bb00d4)
- ブロック [`00bb00d4`](#insn-00bb00d4) 範囲 `[['00bb00d4', '00bb00d7']]`
  - `FALL_THROUGH` [`00bb00d4`](#insn-00bb00d4) → [`00bb00d8`](#insn-00bb00d8)
- ブロック [`00bb00d8`](#insn-00bb00d8) 範囲 `[['00bb00d8', '00bb00df']]`
  - `CONDITIONAL_JUMP` [`00bb00dc`](#insn-00bb00dc) → [`00bb036c`](#insn-00bb036c)
  - `FALL_THROUGH` [`00bb00dc`](#insn-00bb00dc) → [`00bb00e0`](#insn-00bb00e0)
- ブロック [`00bb00e0`](#insn-00bb00e0) 範囲 `[['00bb00e0', '00bb00e3']]`
  - `FALL_THROUGH` [`00bb00e0`](#insn-00bb00e0) → [`00bb00e4`](#insn-00bb00e4)
- ブロック [`00bb00e4`](#insn-00bb00e4) 範囲 `[['00bb00e4', '00bb00f3']]`
  - `CONDITIONAL_JUMP` [`00bb00f0`](#insn-00bb00f0) → [`00bb033c`](#insn-00bb033c)
  - `FALL_THROUGH` [`00bb00f0`](#insn-00bb00f0) → [`00bb00f4`](#insn-00bb00f4)
- ブロック [`00bb00f4`](#insn-00bb00f4) 範囲 `[['00bb00f4', '00bb00f7']]`
  - `FALL_THROUGH` [`00bb00f4`](#insn-00bb00f4) → [`00bb00f8`](#insn-00bb00f8)
- ブロック [`00bb00f8`](#insn-00bb00f8) 範囲 `[['00bb00f8', '00bb00fb']]`
  - `FALL_THROUGH` [`00bb00f8`](#insn-00bb00f8) → [`00bb00fc`](#insn-00bb00fc)
- ブロック [`00bb00fc`](#insn-00bb00fc) 範囲 `[['00bb00fc', '00bb00ff']]`
  - `CONDITIONAL_JUMP` [`00bb00fc`](#insn-00bb00fc) → [`00bb00e4`](#insn-00bb00e4)
  - `FALL_THROUGH` [`00bb00fc`](#insn-00bb00fc) → [`00bb0100`](#insn-00bb0100)
- ブロック [`00bb0100`](#insn-00bb0100) 範囲 `[['00bb0100', '00bb0103']]`
  - `UNCONDITIONAL_JUMP` [`00bb0100`](#insn-00bb0100) → [`00bb036c`](#insn-00bb036c)
- ブロック [`00bb0104`](#insn-00bb0104) 範囲 `[['00bb0104', '00bb010b']]`
  - `CONDITIONAL_JUMP` [`00bb0108`](#insn-00bb0108) → [`00bb0134`](#insn-00bb0134)
  - `FALL_THROUGH` [`00bb0108`](#insn-00bb0108) → [`00bb010c`](#insn-00bb010c)
- ブロック [`00bb010c`](#insn-00bb010c) 範囲 `[['00bb010c', '00bb010f']]`
  - `FALL_THROUGH` [`00bb010c`](#insn-00bb010c) → [`00bb0110`](#insn-00bb0110)
- ブロック [`00bb0110`](#insn-00bb0110) 範囲 `[['00bb0110', '00bb011b']]`
  - `CONDITIONAL_JUMP` [`00bb0118`](#insn-00bb0118) → [`00bb0134`](#insn-00bb0134)
  - `FALL_THROUGH` [`00bb0118`](#insn-00bb0118) → [`00bb011c`](#insn-00bb011c)
- ブロック [`00bb011c`](#insn-00bb011c) 範囲 `[['00bb011c', '00bb0127']]`
  - `FALL_THROUGH` [`00bb0124`](#insn-00bb0124) → [`00bb0128`](#insn-00bb0128)
- ブロック [`00bb0128`](#insn-00bb0128) 範囲 `[['00bb0128', '00bb012b']]`
  - `FALL_THROUGH` [`00bb0128`](#insn-00bb0128) → [`00bb012c`](#insn-00bb012c)
- ブロック [`00bb012c`](#insn-00bb012c) 範囲 `[['00bb012c', '00bb0133']]`
  - `UNCONDITIONAL_JUMP` [`00bb0130`](#insn-00bb0130) → [`00bb0148`](#insn-00bb0148)
- ブロック [`00bb0134`](#insn-00bb0134) 範囲 `[['00bb0134', '00bb013b']]`
  - `FALL_THROUGH` [`00bb0138`](#insn-00bb0138) → [`00bb013c`](#insn-00bb013c)
- ブロック [`00bb013c`](#insn-00bb013c) 範囲 `[['00bb013c', '00bb013f']]`
  - `FALL_THROUGH` [`00bb013c`](#insn-00bb013c) → [`00bb0140`](#insn-00bb0140)
- ブロック [`00bb0140`](#insn-00bb0140) 範囲 `[['00bb0140', '00bb0147']]`
  - `FALL_THROUGH` [`00bb0144`](#insn-00bb0144) → [`00bb0148`](#insn-00bb0148)
- ブロック [`00bb0148`](#insn-00bb0148) 範囲 `[['00bb0148', '00bb014f']]`
  - `FALL_THROUGH` [`00bb014c`](#insn-00bb014c) → [`00bb0150`](#insn-00bb0150)
- ブロック [`00bb0150`](#insn-00bb0150) 範囲 `[['00bb0150', '00bb0153']]`
  - `FALL_THROUGH` [`00bb0150`](#insn-00bb0150) → [`00bb0154`](#insn-00bb0154)
- ブロック [`00bb0154`](#insn-00bb0154) 範囲 `[['00bb0154', '00bb0163']]`
  - `CONDITIONAL_JUMP` [`00bb0160`](#insn-00bb0160) → [`00bb03d8`](#insn-00bb03d8)
  - `FALL_THROUGH` [`00bb0160`](#insn-00bb0160) → [`00bb0164`](#insn-00bb0164)
- ブロック [`00bb0164`](#insn-00bb0164) 範囲 `[['00bb0164', '00bb0167']]`
  - `FALL_THROUGH` [`00bb0164`](#insn-00bb0164) → [`00bb0168`](#insn-00bb0168)
- ブロック [`00bb0168`](#insn-00bb0168) 範囲 `[['00bb0168', '00bb016b']]`
  - `CONDITIONAL_JUMP` [`00bb0168`](#insn-00bb0168) → [`00bb03d8`](#insn-00bb03d8)
  - `FALL_THROUGH` [`00bb0168`](#insn-00bb0168) → [`00bb016c`](#insn-00bb016c)
- ブロック [`00bb016c`](#insn-00bb016c) 範囲 `[['00bb016c', '00bb0173']]`
  - `CONDITIONAL_JUMP` [`00bb0170`](#insn-00bb0170) → [`00bb03cc`](#insn-00bb03cc)
  - `FALL_THROUGH` [`00bb0170`](#insn-00bb0170) → [`00bb0174`](#insn-00bb0174)
- ブロック [`00bb0174`](#insn-00bb0174) 範囲 `[['00bb0174', '00bb0177']]`
  - `FALL_THROUGH` [`00bb0174`](#insn-00bb0174) → [`00bb0178`](#insn-00bb0178)
- ブロック [`00bb0178`](#insn-00bb0178) 範囲 `[['00bb0178', '00bb017b']]`
  - `FALL_THROUGH` [`00bb0178`](#insn-00bb0178) → [`00bb017c`](#insn-00bb017c)
- ブロック [`00bb017c`](#insn-00bb017c) 範囲 `[['00bb017c', '00bb017f']]`
  - `CONDITIONAL_JUMP` [`00bb017c`](#insn-00bb017c) → [`00bb03e0`](#insn-00bb03e0)
  - `FALL_THROUGH` [`00bb017c`](#insn-00bb017c) → [`00bb0180`](#insn-00bb0180)
- ブロック [`00bb0180`](#insn-00bb0180) 範囲 `[['00bb0180', '00bb0183']]`
  - `UNCONDITIONAL_JUMP` [`00bb0180`](#insn-00bb0180) → [`00bb03e4`](#insn-00bb03e4)
- ブロック [`00bb0184`](#insn-00bb0184) 範囲 `[['00bb0184', '00bb018b']]`
  - `CONDITIONAL_JUMP` [`00bb0188`](#insn-00bb0188) → [`00bb01b4`](#insn-00bb01b4)
  - `FALL_THROUGH` [`00bb0188`](#insn-00bb0188) → [`00bb018c`](#insn-00bb018c)
- ブロック [`00bb018c`](#insn-00bb018c) 範囲 `[['00bb018c', '00bb018f']]`
  - `FALL_THROUGH` [`00bb018c`](#insn-00bb018c) → [`00bb0190`](#insn-00bb0190)
- ブロック [`00bb0190`](#insn-00bb0190) 範囲 `[['00bb0190', '00bb019b']]`
  - `CONDITIONAL_JUMP` [`00bb0198`](#insn-00bb0198) → [`00bb01b4`](#insn-00bb01b4)
  - `FALL_THROUGH` [`00bb0198`](#insn-00bb0198) → [`00bb019c`](#insn-00bb019c)
- ブロック [`00bb019c`](#insn-00bb019c) 範囲 `[['00bb019c', '00bb019f']]`
  - `FALL_THROUGH` [`00bb019c`](#insn-00bb019c) → [`00bb01a0`](#insn-00bb01a0)
- ブロック [`00bb01a0`](#insn-00bb01a0) 範囲 `[['00bb01a0', '00bb01a3']]`
  - `FALL_THROUGH` [`00bb01a0`](#insn-00bb01a0) → [`00bb01a4`](#insn-00bb01a4)
- ブロック [`00bb01a4`](#insn-00bb01a4) 範囲 `[['00bb01a4', '00bb01b3']]`
  - `UNCONDITIONAL_JUMP` [`00bb01b0`](#insn-00bb01b0) → [`00bb01c8`](#insn-00bb01c8)
- ブロック [`00bb01b4`](#insn-00bb01b4) 範囲 `[['00bb01b4', '00bb01b7']]`
  - `FALL_THROUGH` [`00bb01b4`](#insn-00bb01b4) → [`00bb01b8`](#insn-00bb01b8)
- ブロック [`00bb01b8`](#insn-00bb01b8) 範囲 `[['00bb01b8', '00bb01c7']]`
  - `FALL_THROUGH` [`00bb01c4`](#insn-00bb01c4) → [`00bb01c8`](#insn-00bb01c8)
- ブロック [`00bb01c8`](#insn-00bb01c8) 範囲 `[['00bb01c8', '00bb01cb']]`
  - `FALL_THROUGH` [`00bb01c8`](#insn-00bb01c8) → [`00bb01cc`](#insn-00bb01cc)
- ブロック [`00bb01cc`](#insn-00bb01cc) 範囲 `[['00bb01cc', '00bb01db']]`
  - `FALL_THROUGH` [`00bb01d8`](#insn-00bb01d8) → [`00bb01dc`](#insn-00bb01dc)
- ブロック [`00bb01dc`](#insn-00bb01dc) 範囲 `[['00bb01dc', '00bb01df']]`
  - `FALL_THROUGH` [`00bb01dc`](#insn-00bb01dc) → [`00bb01e0`](#insn-00bb01e0)
- ブロック [`00bb01e0`](#insn-00bb01e0) 範囲 `[['00bb01e0', '00bb01e3']]`
  - `CONDITIONAL_JUMP` [`00bb01e0`](#insn-00bb01e0) → [`00bb0208`](#insn-00bb0208)
  - `FALL_THROUGH` [`00bb01e0`](#insn-00bb01e0) → [`00bb01e4`](#insn-00bb01e4)
- ブロック [`00bb01e4`](#insn-00bb01e4) 範囲 `[['00bb01e4', '00bb01eb']]`
  - `CONDITIONAL_JUMP` [`00bb01e8`](#insn-00bb01e8) → [`00bb0208`](#insn-00bb0208)
  - `FALL_THROUGH` [`00bb01e8`](#insn-00bb01e8) → [`00bb01ec`](#insn-00bb01ec)
- ブロック [`00bb01ec`](#insn-00bb01ec) 範囲 `[['00bb01ec', '00bb01ef']]`
  - `FALL_THROUGH` [`00bb01ec`](#insn-00bb01ec) → [`00bb01f0`](#insn-00bb01f0)
- ブロック [`00bb01f0`](#insn-00bb01f0) 範囲 `[['00bb01f0', '00bb01f3']]`
  - `FALL_THROUGH` [`00bb01f0`](#insn-00bb01f0) → [`00bb01f4`](#insn-00bb01f4)
- ブロック [`00bb01f4`](#insn-00bb01f4) 範囲 `[['00bb01f4', '00bb01f7']]`
  - `CONDITIONAL_JUMP` [`00bb01f4`](#insn-00bb01f4) → [`00bb0208`](#insn-00bb0208)
  - `FALL_THROUGH` [`00bb01f4`](#insn-00bb01f4) → [`00bb01f8`](#insn-00bb01f8)
- ブロック [`00bb01f8`](#insn-00bb01f8) 範囲 `[['00bb01f8', '00bb0203']]`
  - `FALL_THROUGH` [`00bb0200`](#insn-00bb0200) → [`00bb0204`](#insn-00bb0204)
- ブロック [`00bb0204`](#insn-00bb0204) 範囲 `[['00bb0204', '00bb0207']]`
  - `FALL_THROUGH` [`00bb0204`](#insn-00bb0204) → [`00bb0208`](#insn-00bb0208)
- ブロック [`00bb0208`](#insn-00bb0208) 範囲 `[['00bb0208', '00bb020f']]`
  - `CONDITIONAL_JUMP` [`00bb020c`](#insn-00bb020c) → [`00bb0214`](#insn-00bb0214)
  - `FALL_THROUGH` [`00bb020c`](#insn-00bb020c) → [`00bb0210`](#insn-00bb0210)
- ブロック [`00bb0210`](#insn-00bb0210) 範囲 `[['00bb0210', '00bb0213']]`
  - `FALL_THROUGH` [`00bb0210`](#insn-00bb0210) → [`00bb0214`](#insn-00bb0214)
- ブロック [`00bb0214`](#insn-00bb0214) 範囲 `[['00bb0214', '00bb0217']]`
  - `CONDITIONAL_JUMP` [`00bb0214`](#insn-00bb0214) → [`00bb021c`](#insn-00bb021c)
  - `FALL_THROUGH` [`00bb0214`](#insn-00bb0214) → [`00bb0218`](#insn-00bb0218)
- ブロック [`00bb0218`](#insn-00bb0218) 範囲 `[['00bb0218', '00bb021b']]`
  - `FALL_THROUGH` [`00bb0218`](#insn-00bb0218) → [`00bb021c`](#insn-00bb021c)
- ブロック [`00bb021c`](#insn-00bb021c) 範囲 `[['00bb021c', '00bb021f']]`
  - `FALL_THROUGH` [`00bb021c`](#insn-00bb021c) → [`00bb0220`](#insn-00bb0220)
- ブロック [`00bb0220`](#insn-00bb0220) 範囲 `[['00bb0220', '00bb0223']]`
  - `FALL_THROUGH` [`00bb0220`](#insn-00bb0220) → [`00bb0224`](#insn-00bb0224)
- ブロック [`00bb0224`](#insn-00bb0224) 範囲 `[['00bb0224', '00bb0227']]`
  - `UNCONDITIONAL_JUMP` [`00bb0224`](#insn-00bb0224) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bb0228`](#insn-00bb0228) 範囲 `[['00bb0228', '00bb022f']]`
  - `CONDITIONAL_JUMP` [`00bb022c`](#insn-00bb022c) → [`00bb0258`](#insn-00bb0258)
  - `FALL_THROUGH` [`00bb022c`](#insn-00bb022c) → [`00bb0230`](#insn-00bb0230)
- ブロック [`00bb0230`](#insn-00bb0230) 範囲 `[['00bb0230', '00bb0237']]`
  - `FALL_THROUGH` [`00bb0234`](#insn-00bb0234) → [`00bb0238`](#insn-00bb0238)
- ブロック [`00bb0238`](#insn-00bb0238) 範囲 `[['00bb0238', '00bb023b']]`
  - `FALL_THROUGH` [`00bb0238`](#insn-00bb0238) → [`00bb023c`](#insn-00bb023c)
- ブロック [`00bb023c`](#insn-00bb023c) 範囲 `[['00bb023c', '00bb023f']]`
  - `CONDITIONAL_JUMP` [`00bb023c`](#insn-00bb023c) → [`00bb0258`](#insn-00bb0258)
  - `FALL_THROUGH` [`00bb023c`](#insn-00bb023c) → [`00bb0240`](#insn-00bb0240)
- ブロック [`00bb0240`](#insn-00bb0240) 範囲 `[['00bb0240', '00bb024b']]`
  - `FALL_THROUGH` [`00bb0248`](#insn-00bb0248) → [`00bb024c`](#insn-00bb024c)
- ブロック [`00bb024c`](#insn-00bb024c) 範囲 `[['00bb024c', '00bb024f']]`
  - `FALL_THROUGH` [`00bb024c`](#insn-00bb024c) → [`00bb0250`](#insn-00bb0250)
- ブロック [`00bb0250`](#insn-00bb0250) 範囲 `[['00bb0250', '00bb0257']]`
  - `UNCONDITIONAL_JUMP` [`00bb0254`](#insn-00bb0254) → [`00bb026c`](#insn-00bb026c)
- ブロック [`00bb0258`](#insn-00bb0258) 範囲 `[['00bb0258', '00bb025f']]`
  - `FALL_THROUGH` [`00bb025c`](#insn-00bb025c) → [`00bb0260`](#insn-00bb0260)
- ブロック [`00bb0260`](#insn-00bb0260) 範囲 `[['00bb0260', '00bb0263']]`
  - `FALL_THROUGH` [`00bb0260`](#insn-00bb0260) → [`00bb0264`](#insn-00bb0264)
- ブロック [`00bb0264`](#insn-00bb0264) 範囲 `[['00bb0264', '00bb026b']]`
  - `FALL_THROUGH` [`00bb0268`](#insn-00bb0268) → [`00bb026c`](#insn-00bb026c)
- ブロック [`00bb026c`](#insn-00bb026c) 範囲 `[['00bb026c', '00bb0273']]`
  - `FALL_THROUGH` [`00bb0270`](#insn-00bb0270) → [`00bb0274`](#insn-00bb0274)
- ブロック [`00bb0274`](#insn-00bb0274) 範囲 `[['00bb0274', '00bb0277']]`
  - `FALL_THROUGH` [`00bb0274`](#insn-00bb0274) → [`00bb0278`](#insn-00bb0278)
- ブロック [`00bb0278`](#insn-00bb0278) 範囲 `[['00bb0278', '00bb0287']]`
  - `CONDITIONAL_JUMP` [`00bb0284`](#insn-00bb0284) → [`00bb0408`](#insn-00bb0408)
  - `FALL_THROUGH` [`00bb0284`](#insn-00bb0284) → [`00bb0288`](#insn-00bb0288)
- ブロック [`00bb0288`](#insn-00bb0288) 範囲 `[['00bb0288', '00bb028b']]`
  - `FALL_THROUGH` [`00bb0288`](#insn-00bb0288) → [`00bb028c`](#insn-00bb028c)
- ブロック [`00bb028c`](#insn-00bb028c) 範囲 `[['00bb028c', '00bb028f']]`
  - `CONDITIONAL_JUMP` [`00bb028c`](#insn-00bb028c) → [`00bb0408`](#insn-00bb0408)
  - `FALL_THROUGH` [`00bb028c`](#insn-00bb028c) → [`00bb0290`](#insn-00bb0290)
- ブロック [`00bb0290`](#insn-00bb0290) 範囲 `[['00bb0290', '00bb0297']]`
  - `CONDITIONAL_JUMP` [`00bb0294`](#insn-00bb0294) → [`00bb03fc`](#insn-00bb03fc)
  - `FALL_THROUGH` [`00bb0294`](#insn-00bb0294) → [`00bb0298`](#insn-00bb0298)
- ブロック [`00bb0298`](#insn-00bb0298) 範囲 `[['00bb0298', '00bb029b']]`
  - `FALL_THROUGH` [`00bb0298`](#insn-00bb0298) → [`00bb029c`](#insn-00bb029c)
- ブロック [`00bb029c`](#insn-00bb029c) 範囲 `[['00bb029c', '00bb029f']]`
  - `FALL_THROUGH` [`00bb029c`](#insn-00bb029c) → [`00bb02a0`](#insn-00bb02a0)
- ブロック [`00bb02a0`](#insn-00bb02a0) 範囲 `[['00bb02a0', '00bb02a3']]`
  - `CONDITIONAL_JUMP` [`00bb02a0`](#insn-00bb02a0) → [`00bb0410`](#insn-00bb0410)
  - `FALL_THROUGH` [`00bb02a0`](#insn-00bb02a0) → [`00bb02a4`](#insn-00bb02a4)
- ブロック [`00bb02a4`](#insn-00bb02a4) 範囲 `[['00bb02a4', '00bb02a7']]`
  - `UNCONDITIONAL_JUMP` [`00bb02a4`](#insn-00bb02a4) → [`00bb0414`](#insn-00bb0414)
- ブロック [`00bb02a8`](#insn-00bb02a8) 範囲 `[['00bb02a8', '00bb02af']]`
  - `CONDITIONAL_JUMP` [`00bb02ac`](#insn-00bb02ac) → [`00bb02d8`](#insn-00bb02d8)
  - `FALL_THROUGH` [`00bb02ac`](#insn-00bb02ac) → [`00bb02b0`](#insn-00bb02b0)
- ブロック [`00bb02b0`](#insn-00bb02b0) 範囲 `[['00bb02b0', '00bb02b3']]`
  - `FALL_THROUGH` [`00bb02b0`](#insn-00bb02b0) → [`00bb02b4`](#insn-00bb02b4)
- ブロック [`00bb02b4`](#insn-00bb02b4) 範囲 `[['00bb02b4', '00bb02bf']]`
  - `CONDITIONAL_JUMP` [`00bb02bc`](#insn-00bb02bc) → [`00bb02d8`](#insn-00bb02d8)
  - `FALL_THROUGH` [`00bb02bc`](#insn-00bb02bc) → [`00bb02c0`](#insn-00bb02c0)
- ブロック [`00bb02c0`](#insn-00bb02c0) 範囲 `[['00bb02c0', '00bb02c3']]`
  - `FALL_THROUGH` [`00bb02c0`](#insn-00bb02c0) → [`00bb02c4`](#insn-00bb02c4)
- ブロック [`00bb02c4`](#insn-00bb02c4) 範囲 `[['00bb02c4', '00bb02c7']]`
  - `FALL_THROUGH` [`00bb02c4`](#insn-00bb02c4) → [`00bb02c8`](#insn-00bb02c8)
- ブロック [`00bb02c8`](#insn-00bb02c8) 範囲 `[['00bb02c8', '00bb02d7']]`
  - `UNCONDITIONAL_JUMP` [`00bb02d4`](#insn-00bb02d4) → [`00bb02ec`](#insn-00bb02ec)
- ブロック [`00bb02d8`](#insn-00bb02d8) 範囲 `[['00bb02d8', '00bb02e7']]`
  - `FALL_THROUGH` [`00bb02e4`](#insn-00bb02e4) → [`00bb02e8`](#insn-00bb02e8)
- ブロック [`00bb02e8`](#insn-00bb02e8) 範囲 `[['00bb02e8', '00bb02eb']]`
  - `FALL_THROUGH` [`00bb02e8`](#insn-00bb02e8) → [`00bb02ec`](#insn-00bb02ec)
- ブロック [`00bb02ec`](#insn-00bb02ec) 範囲 `[['00bb02ec', '00bb02f7']]`
  - `FALL_THROUGH` [`00bb02f4`](#insn-00bb02f4) → [`00bb02f8`](#insn-00bb02f8)
- ブロック [`00bb02f8`](#insn-00bb02f8) 範囲 `[['00bb02f8', '00bb0307']]`
  - `CONDITIONAL_JUMP` [`00bb0304`](#insn-00bb0304) → [`00bb031c`](#insn-00bb031c)
  - `FALL_THROUGH` [`00bb0304`](#insn-00bb0304) → [`00bb0308`](#insn-00bb0308)
- ブロック [`00bb0308`](#insn-00bb0308) 範囲 `[['00bb0308', '00bb030b']]`
  - `FALL_THROUGH` [`00bb0308`](#insn-00bb0308) → [`00bb030c`](#insn-00bb030c)
- ブロック [`00bb030c`](#insn-00bb030c) 範囲 `[['00bb030c', '00bb030f']]`
  - `CONDITIONAL_JUMP` [`00bb030c`](#insn-00bb030c) → [`00bb031c`](#insn-00bb031c)
  - `FALL_THROUGH` [`00bb030c`](#insn-00bb030c) → [`00bb0310`](#insn-00bb0310)
- ブロック [`00bb0310`](#insn-00bb0310) 範囲 `[['00bb0310', '00bb031b']]`
  - `FALL_THROUGH` [`00bb0318`](#insn-00bb0318) → [`00bb031c`](#insn-00bb031c)
- ブロック [`00bb031c`](#insn-00bb031c) 範囲 `[['00bb031c', '00bb031f']]`
  - `FALL_THROUGH` [`00bb031c`](#insn-00bb031c) → [`00bb0320`](#insn-00bb0320)
- ブロック [`00bb0320`](#insn-00bb0320) 範囲 `[['00bb0320', '00bb0323']]`
  - `CONDITIONAL_JUMP` [`00bb0320`](#insn-00bb0320) → [`00bb0328`](#insn-00bb0328)
  - `FALL_THROUGH` [`00bb0320`](#insn-00bb0320) → [`00bb0324`](#insn-00bb0324)
- ブロック [`00bb0324`](#insn-00bb0324) 範囲 `[['00bb0324', '00bb0327']]`
  - `FALL_THROUGH` [`00bb0324`](#insn-00bb0324) → [`00bb0328`](#insn-00bb0328)
- ブロック [`00bb0328`](#insn-00bb0328) 範囲 `[['00bb0328', '00bb032b']]`
  - `CONDITIONAL_JUMP` [`00bb0328`](#insn-00bb0328) → [`00bb0330`](#insn-00bb0330)
  - `FALL_THROUGH` [`00bb0328`](#insn-00bb0328) → [`00bb032c`](#insn-00bb032c)
- ブロック [`00bb032c`](#insn-00bb032c) 範囲 `[['00bb032c', '00bb032f']]`
  - `FALL_THROUGH` [`00bb032c`](#insn-00bb032c) → [`00bb0330`](#insn-00bb0330)
- ブロック [`00bb0330`](#insn-00bb0330) 範囲 `[['00bb0330', '00bb0333']]`
  - `FALL_THROUGH` [`00bb0330`](#insn-00bb0330) → [`00bb0334`](#insn-00bb0334)
- ブロック [`00bb0334`](#insn-00bb0334) 範囲 `[['00bb0334', '00bb033b']]`
  - `UNCONDITIONAL_JUMP` [`00bb0338`](#insn-00bb0338) → [`00bb001c`](#insn-00bb001c)
- ブロック [`00bb033c`](#insn-00bb033c) 範囲 `[['00bb033c', '00bb0343']]`
  - `CONDITIONAL_JUMP` [`00bb0340`](#insn-00bb0340) → [`00bb036c`](#insn-00bb036c)
  - `FALL_THROUGH` [`00bb0340`](#insn-00bb0340) → [`00bb0344`](#insn-00bb0344)
- ブロック [`00bb0344`](#insn-00bb0344) 範囲 `[['00bb0344', '00bb0347']]`
  - `FALL_THROUGH` [`00bb0344`](#insn-00bb0344) → [`00bb0348`](#insn-00bb0348)
- ブロック [`00bb0348`](#insn-00bb0348) 範囲 `[['00bb0348', '00bb0353']]`
  - `CONDITIONAL_JUMP` [`00bb0350`](#insn-00bb0350) → [`00bb036c`](#insn-00bb036c)
  - `FALL_THROUGH` [`00bb0350`](#insn-00bb0350) → [`00bb0354`](#insn-00bb0354)
- ブロック [`00bb0354`](#insn-00bb0354) 範囲 `[['00bb0354', '00bb0357']]`
  - `FALL_THROUGH` [`00bb0354`](#insn-00bb0354) → [`00bb0358`](#insn-00bb0358)
- ブロック [`00bb0358`](#insn-00bb0358) 範囲 `[['00bb0358', '00bb036b']]`
  - `UNCONDITIONAL_JUMP` [`00bb0368`](#insn-00bb0368) → [`00bb0380`](#insn-00bb0380)
- ブロック [`00bb036c`](#insn-00bb036c) 範囲 `[['00bb036c', '00bb0377']]`
  - `FALL_THROUGH` [`00bb0374`](#insn-00bb0374) → [`00bb0378`](#insn-00bb0378)
- ブロック [`00bb0378`](#insn-00bb0378) 範囲 `[['00bb0378', '00bb037b']]`
  - `FALL_THROUGH` [`00bb0378`](#insn-00bb0378) → [`00bb037c`](#insn-00bb037c)
- ブロック [`00bb037c`](#insn-00bb037c) 範囲 `[['00bb037c', '00bb037f']]`
  - `FALL_THROUGH` [`00bb037c`](#insn-00bb037c) → [`00bb0380`](#insn-00bb0380)
- ブロック [`00bb0380`](#insn-00bb0380) 範囲 `[['00bb0380', '00bb039b']]`
  - `CONDITIONAL_JUMP` [`00bb0398`](#insn-00bb0398) → [`00bb03b0`](#insn-00bb03b0)
  - `FALL_THROUGH` [`00bb0398`](#insn-00bb0398) → [`00bb039c`](#insn-00bb039c)
- ブロック [`00bb039c`](#insn-00bb039c) 範囲 `[['00bb039c', '00bb039f']]`
  - `FALL_THROUGH` [`00bb039c`](#insn-00bb039c) → [`00bb03a0`](#insn-00bb03a0)
- ブロック [`00bb03a0`](#insn-00bb03a0) 範囲 `[['00bb03a0', '00bb03a3']]`
  - `CONDITIONAL_JUMP` [`00bb03a0`](#insn-00bb03a0) → [`00bb03b0`](#insn-00bb03b0)
  - `FALL_THROUGH` [`00bb03a0`](#insn-00bb03a0) → [`00bb03a4`](#insn-00bb03a4)
- ブロック [`00bb03a4`](#insn-00bb03a4) 範囲 `[['00bb03a4', '00bb03af']]`
  - `FALL_THROUGH` [`00bb03ac`](#insn-00bb03ac) → [`00bb03b0`](#insn-00bb03b0)
- ブロック [`00bb03b0`](#insn-00bb03b0) 範囲 `[['00bb03b0', '00bb03b7']]`
  - `CONDITIONAL_JUMP` [`00bb03b4`](#insn-00bb03b4) → [`00bb03bc`](#insn-00bb03bc)
  - `FALL_THROUGH` [`00bb03b4`](#insn-00bb03b4) → [`00bb03b8`](#insn-00bb03b8)
- ブロック [`00bb03b8`](#insn-00bb03b8) 範囲 `[['00bb03b8', '00bb03bb']]`
  - `FALL_THROUGH` [`00bb03b8`](#insn-00bb03b8) → [`00bb03bc`](#insn-00bb03bc)
- ブロック [`00bb03bc`](#insn-00bb03bc) 範囲 `[['00bb03bc', '00bb03bf']]`
  - `CONDITIONAL_JUMP` [`00bb03bc`](#insn-00bb03bc) → [`00bb03c4`](#insn-00bb03c4)
  - `FALL_THROUGH` [`00bb03bc`](#insn-00bb03bc) → [`00bb03c0`](#insn-00bb03c0)
- ブロック [`00bb03c0`](#insn-00bb03c0) 範囲 `[['00bb03c0', '00bb03c3']]`
  - `FALL_THROUGH` [`00bb03c0`](#insn-00bb03c0) → [`00bb03c4`](#insn-00bb03c4)
- ブロック [`00bb03c4`](#insn-00bb03c4) 範囲 `[['00bb03c4', '00bb03cb']]`
  - `UNCONDITIONAL_JUMP` [`00bb03c8`](#insn-00bb03c8) → [`00bb001c`](#insn-00bb001c)
- ブロック [`00bb03cc`](#insn-00bb03cc) 範囲 `[['00bb03cc', '00bb03d7']]`
  - `FALL_THROUGH` [`00bb03d4`](#insn-00bb03d4) → [`00bb03d8`](#insn-00bb03d8)
- ブロック [`00bb03d8`](#insn-00bb03d8) 範囲 `[['00bb03d8', '00bb03df']]`
  - `CONDITIONAL_JUMP` [`00bb03dc`](#insn-00bb03dc) → [`00bb03e4`](#insn-00bb03e4)
  - `FALL_THROUGH` [`00bb03dc`](#insn-00bb03dc) → [`00bb03e0`](#insn-00bb03e0)
- ブロック [`00bb03e0`](#insn-00bb03e0) 範囲 `[['00bb03e0', '00bb03e3']]`
  - `FALL_THROUGH` [`00bb03e0`](#insn-00bb03e0) → [`00bb03e4`](#insn-00bb03e4)
- ブロック [`00bb03e4`](#insn-00bb03e4) 範囲 `[['00bb03e4', '00bb03e7']]`
  - `CONDITIONAL_JUMP` [`00bb03e4`](#insn-00bb03e4) → [`00bb03ec`](#insn-00bb03ec)
  - `FALL_THROUGH` [`00bb03e4`](#insn-00bb03e4) → [`00bb03e8`](#insn-00bb03e8)
- ブロック [`00bb03e8`](#insn-00bb03e8) 範囲 `[['00bb03e8', '00bb03eb']]`
  - `FALL_THROUGH` [`00bb03e8`](#insn-00bb03e8) → [`00bb03ec`](#insn-00bb03ec)
- ブロック [`00bb03ec`](#insn-00bb03ec) 範囲 `[['00bb03ec', '00bb03ef']]`
  - `FALL_THROUGH` [`00bb03ec`](#insn-00bb03ec) → [`00bb03f0`](#insn-00bb03f0)
- ブロック [`00bb03f0`](#insn-00bb03f0) 範囲 `[['00bb03f0', '00bb03f3']]`
  - `FALL_THROUGH` [`00bb03f0`](#insn-00bb03f0) → [`00bb03f4`](#insn-00bb03f4)
- ブロック [`00bb03f4`](#insn-00bb03f4) 範囲 `[['00bb03f4', '00bb03fb']]`
  - `UNCONDITIONAL_JUMP` [`00bb03f8`](#insn-00bb03f8) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bb03fc`](#insn-00bb03fc) 範囲 `[['00bb03fc', '00bb03ff']]`
  - `FALL_THROUGH` [`00bb03fc`](#insn-00bb03fc) → [`00bb0400`](#insn-00bb0400)
- ブロック [`00bb0400`](#insn-00bb0400) 範囲 `[['00bb0400', '00bb0403']]`
  - `FALL_THROUGH` [`00bb0400`](#insn-00bb0400) → [`00bb0404`](#insn-00bb0404)
- ブロック [`00bb0404`](#insn-00bb0404) 範囲 `[['00bb0404', '00bb0407']]`
  - `FALL_THROUGH` [`00bb0404`](#insn-00bb0404) → [`00bb0408`](#insn-00bb0408)
- ブロック [`00bb0408`](#insn-00bb0408) 範囲 `[['00bb0408', '00bb040f']]`
  - `CONDITIONAL_JUMP` [`00bb040c`](#insn-00bb040c) → [`00bb0414`](#insn-00bb0414)
  - `FALL_THROUGH` [`00bb040c`](#insn-00bb040c) → [`00bb0410`](#insn-00bb0410)
- ブロック [`00bb0410`](#insn-00bb0410) 範囲 `[['00bb0410', '00bb0413']]`
  - `FALL_THROUGH` [`00bb0410`](#insn-00bb0410) → [`00bb0414`](#insn-00bb0414)
- ブロック [`00bb0414`](#insn-00bb0414) 範囲 `[['00bb0414', '00bb0417']]`
  - `CONDITIONAL_JUMP` [`00bb0414`](#insn-00bb0414) → [`00bb041c`](#insn-00bb041c)
  - `FALL_THROUGH` [`00bb0414`](#insn-00bb0414) → [`00bb0418`](#insn-00bb0418)
- ブロック [`00bb0418`](#insn-00bb0418) 範囲 `[['00bb0418', '00bb041b']]`
  - `FALL_THROUGH` [`00bb0418`](#insn-00bb0418) → [`00bb041c`](#insn-00bb041c)
- ブロック [`00bb041c`](#insn-00bb041c) 範囲 `[['00bb041c', '00bb042b']]`
  - `UNCONDITIONAL_JUMP` [`00bb0428`](#insn-00bb0428) → [`00bb0020`](#insn-00bb0020)
- ブロック [`00bb042c`](#insn-00bb042c) 範囲 `[['00bb042c', '00bb042f']]`
  - `FALL_THROUGH` [`00bb042c`](#insn-00bb042c) → [`00bb0430`](#insn-00bb0430)
- ブロック [`00bb0430`](#insn-00bb0430) 範囲 `[['00bb0430', '00bb0447']]`
  - `CONDITIONAL_JUMP` [`00bb0444`](#insn-00bb0444) → [`00bb0450`](#insn-00bb0450)
  - `FALL_THROUGH` [`00bb0444`](#insn-00bb0444) → [`00bb0448`](#insn-00bb0448)
- ブロック [`00bb0448`](#insn-00bb0448) 範囲 `[['00bb0448', '00bb044f']]`
  - `FALL_THROUGH` [`00bb044c`](#insn-00bb044c) → [`00bb0450`](#insn-00bb0450)
- ブロック [`00bb0450`](#insn-00bb0450) 範囲 `[['00bb0450', '00bb046f']]`
  - `FALL_THROUGH` [`00bb046c`](#insn-00bb046c) → [`00bb0470`](#insn-00bb0470)
- ブロック [`00bb0470`](#insn-00bb0470) 範囲 `[['00bb0470', '00bb0473']]`
  - `UNCONDITIONAL_JUMP` [`00bb0470`](#insn-00bb0470) → [`00bb001c`](#insn-00bb001c)
- ブロック [`00bb0474`](#insn-00bb0474) 範囲 `[['00bb0474', '00bb0477']]`

## 命令位置別の参照

- [`00bafb60`](#insn-00bafb60) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb64`](#insn-00bafb64) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb68`](#insn-00bafb68) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb78`](#insn-00bafb78) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafb84`](#insn-00bafb84) → [`00bafdfc`](#insn-00bafdfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `switchD_00bafba4::default` · 推定型 `None`
- [`00bafb94`](#insn-00bafb94) → `0030f7cb`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::switchdataD_0030f7cb` · 推定型 `byte`
- [`00bafba4`](#insn-00bafba4) → [`00bafba8`](#insn-00bafba8) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_0` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafe04`](#insn-00bafe04) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_1` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafd84`](#insn-00bafd84) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_2` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafdcc`](#insn-00bafdcc) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_3` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafc68`](#insn-00bafc68) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_4` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafe1c`](#insn-00bafe1c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_5` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafe34`](#insn-00bafe34) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_6` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafde4`](#insn-00bafde4) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_7` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafe4c`](#insn-00bafe4c) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_8` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafcb0`](#insn-00bafcb0) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_9` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafe64`](#insn-00bafe64) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_a` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafbf0`](#insn-00bafbf0) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_b` · 推定型 `None`
- [`00bafba4`](#insn-00bafba4) → [`00bafd08`](#insn-00bafd08) · `COMPUTED_JUMP` · `ANALYSIS` · 関数 `None` · 推定シンボル `switchD_00bafba4::caseD_c` · 推定型 `None`
- [`00bafba8`](#insn-00bafba8) → [`00bafbb0`](#insn-00bafbb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbac`](#insn-00bafbac) → [`00bafe0c`](#insn-00bafe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbc8`](#insn-00bafbc8) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbdc`](#insn-00bafbdc) → [`00baff8c`](#insn-00baff8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbe8`](#insn-00bafbe8) → [`00bafbd0`](#insn-00bafbd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbec`](#insn-00bafbec) → [`00baffbc`](#insn-00baffbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbf0`](#insn-00bafbf0) → [`00bafbfc`](#insn-00bafbfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafbf8`](#insn-00bafbf8) → [`00bafc4c`](#insn-00bafc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc18`](#insn-00bafc18) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc1c`](#insn-00bafc1c) → [`00c5d200`](../00c5d/00c5d200.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d200` · 推定シンボル `None` · 推定型 `None`
- [`00bafc20`](#insn-00bafc20) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc2c`](#insn-00bafc2c) → [`00bafc4c`](#insn-00bafc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc34`](#insn-00bafc34) → [`00bafc4c`](#insn-00bafc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc40`](#insn-00bafc40) → [`00bafc4c`](#insn-00bafc4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc50`](#insn-00bafc50) → [`00bafc58`](#insn-00bafc58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc58`](#insn-00bafc58) → [`00bafc60`](#insn-00bafc60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc64`](#insn-00bafc64) → [`00bafd7c`](#insn-00bafd7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc68`](#insn-00bafc68) → [`00bafc70`](#insn-00bafc70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc6c`](#insn-00bafc6c) → [`00bafe0c`](#insn-00bafe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc88`](#insn-00bafc88) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafc9c`](#insn-00bafc9c) → [`00baff8c`](#insn-00baff8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafca8`](#insn-00bafca8) → [`00bafc90`](#insn-00bafc90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcac`](#insn-00bafcac) → [`00baffbc`](#insn-00baffbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcb0`](#insn-00bafcb0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcb4`](#insn-00bafcb4) → [`00bafcbc`](#insn-00bafcbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcb8`](#insn-00bafcb8) → [`00bafce0`](#insn-00bafce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcdc`](#insn-00bafcdc) → [`00c60e00`](../00c60/00c60e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60e00` · 推定シンボル `None` · 推定型 `None`
- [`00bafcf4`](#insn-00bafcf4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafcf8`](#insn-00bafcf8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd04`](#insn-00bafd04) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd08`](#insn-00bafd08) → [`00bafd14`](#insn-00bafd14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd10`](#insn-00bafd10) → [`00bafd64`](#insn-00bafd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd30`](#insn-00bafd30) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd34`](#insn-00bafd34) → [`00c5d210`](../00c5d/00c5d210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d210` · 推定シンボル `None` · 推定型 `None`
- [`00bafd38`](#insn-00bafd38) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd44`](#insn-00bafd44) → [`00bafd64`](#insn-00bafd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd4c`](#insn-00bafd4c) → [`00bafd64`](#insn-00bafd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd58`](#insn-00bafd58) → [`00bafd64`](#insn-00bafd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd68`](#insn-00bafd68) → [`00bafd70`](#insn-00bafd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd70`](#insn-00bafd70) → [`00bafd78`](#insn-00bafd78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd80`](#insn-00bafd80) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd84`](#insn-00bafd84) → [`00bafd8c`](#insn-00bafd8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafd88`](#insn-00bafd88) → [`00bafe0c`](#insn-00bafe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafda4`](#insn-00bafda4) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdb8`](#insn-00bafdb8) → [`00baff8c`](#insn-00baff8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdc4`](#insn-00bafdc4) → [`00bafdac`](#insn-00bafdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdc8`](#insn-00bafdc8) → [`00baffbc`](#insn-00baffbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdcc`](#insn-00bafdcc) → [`00bafecc`](#insn-00bafecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdd0`](#insn-00bafdd0) → [`00bafecc`](#insn-00bafecc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafddc`](#insn-00bafddc) → [`00bb03e0`](#insn-00bb03e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafde0`](#insn-00bafde0) → [`00bb03e4`](#insn-00bb03e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafde4`](#insn-00bafde4) → [`00baff0c`](#insn-00baff0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafde8`](#insn-00bafde8) → [`00baff0c`](#insn-00baff0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdf4`](#insn-00bafdf4) → [`00bb0210`](#insn-00bb0210) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafdf8`](#insn-00bafdf8) → [`00bb0214`](#insn-00bb0214) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe00`](#insn-00bafe00) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe04`](#insn-00bafe04) → [`00baff4c`](#insn-00baff4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe08`](#insn-00bafe08) → [`00baff4c`](#insn-00baff4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe14`](#insn-00bafe14) → [`00bb0008`](#insn-00bb0008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe18`](#insn-00bafe18) → [`00bb000c`](#insn-00bb000c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe1c`](#insn-00bafe1c) → [`00bb0044`](#insn-00bb0044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe20`](#insn-00bafe20) → [`00bb0044`](#insn-00bb0044) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe2c`](#insn-00bafe2c) → [`00bb0410`](#insn-00bb0410) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe30`](#insn-00bafe30) → [`00bb0414`](#insn-00bb0414) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe34`](#insn-00bafe34) → [`00bb0084`](#insn-00bb0084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe38`](#insn-00bafe38) → [`00bb0084`](#insn-00bb0084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe44`](#insn-00bafe44) → [`00bb0324`](#insn-00bb0324) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe48`](#insn-00bafe48) → [`00bb0328`](#insn-00bb0328) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe4c`](#insn-00bafe4c) → [`00bb00c4`](#insn-00bb00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe50`](#insn-00bafe50) → [`00bb00c4`](#insn-00bb00c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe5c`](#insn-00bafe5c) → [`00bb03b8`](#insn-00bb03b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe60`](#insn-00bafe60) → [`00bb03bc`](#insn-00bb03bc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe64`](#insn-00bafe64) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe68`](#insn-00bafe68) → [`00bafe70`](#insn-00bafe70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe6c`](#insn-00bafe6c) → [`00bb0450`](#insn-00bb0450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe94`](#insn-00bafe94) → [`00c60e10`](../00c60/00c60e10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60e10` · 推定シンボル `None` · 推定型 `None`
- [`00bafe98`](#insn-00bafe98) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafe9c`](#insn-00bafe9c) → [`00bb0450`](#insn-00bb0450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafea0`](#insn-00bafea0) → [`00bb0450`](#insn-00bb0450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafea8`](#insn-00bafea8) → [`00bb042c`](#insn-00bb042c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafebc`](#insn-00bafebc) → [`00bb0430`](#insn-00bb0430) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafec4`](#insn-00bafec4) → [`00bafeb0`](#insn-00bafeb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafec8`](#insn-00bafec8) → [`00bb0430`](#insn-00bb0430) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafee4`](#insn-00bafee4) → [`00bb0134`](#insn-00bb0134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafef8`](#insn-00bafef8) → [`00bb0104`](#insn-00bb0104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff04`](#insn-00baff04) → [`00bafeec`](#insn-00bafeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff08`](#insn-00baff08) → [`00bb0134`](#insn-00bb0134) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff24`](#insn-00baff24) → [`00bb01b4`](#insn-00bb01b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff38`](#insn-00baff38) → [`00bb0184`](#insn-00bb0184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff44`](#insn-00baff44) → [`00baff2c`](#insn-00baff2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff48`](#insn-00baff48) → [`00bb01b4`](#insn-00bb01b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff64`](#insn-00baff64) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff78`](#insn-00baff78) → [`00baff8c`](#insn-00baff8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff84`](#insn-00baff84) → [`00baff6c`](#insn-00baff6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff88`](#insn-00baff88) → [`00baffbc`](#insn-00baffbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baff90`](#insn-00baff90) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffa0`](#insn-00baffa0) → [`00baffbc`](#insn-00baffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffa8`](#insn-00baffa8) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00baffb4`](#insn-00baffb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffb8`](#insn-00baffb8) → [`00baffd0`](#insn-00baffd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffc0`](#insn-00baffc0) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00baffc4`](#insn-00baffc4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffd0`](#insn-00baffd0) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00baffd8`](#insn-00baffd8) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00baffdc`](#insn-00baffdc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baffe8`](#insn-00baffe8) → [`00bb0000`](#insn-00bb0000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bafff0`](#insn-00bafff0) → [`00bb0000`](#insn-00bb0000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0004`](#insn-00bb0004) → [`00bb000c`](#insn-00bb000c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb000c`](#insn-00bb000c) → [`00bb0014`](#insn-00bb0014) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0024`](#insn-00bb0024) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb002c`](#insn-00bb002c) → [`00bb0474`](#insn-00bb0474) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0030`](#insn-00bb0030) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0034`](#insn-00bb0034) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0038`](#insn-00bb0038) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb005c`](#insn-00bb005c) → [`00bb0258`](#insn-00bb0258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0070`](#insn-00bb0070) → [`00bb0228`](#insn-00bb0228) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb007c`](#insn-00bb007c) → [`00bb0064`](#insn-00bb0064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0080`](#insn-00bb0080) → [`00bb0258`](#insn-00bb0258) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb009c`](#insn-00bb009c) → [`00bb02d8`](#insn-00bb02d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00b0`](#insn-00bb00b0) → [`00bb02a8`](#insn-00bb02a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00bc`](#insn-00bb00bc) → [`00bb00a4`](#insn-00bb00a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00c0`](#insn-00bb00c0) → [`00bb02d8`](#insn-00bb02d8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00dc`](#insn-00bb00dc) → [`00bb036c`](#insn-00bb036c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00f0`](#insn-00bb00f0) → [`00bb033c`](#insn-00bb033c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb00fc`](#insn-00bb00fc) → [`00bb00e4`](#insn-00bb00e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0100`](#insn-00bb0100) → [`00bb036c`](#insn-00bb036c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0108`](#insn-00bb0108) → [`00bb0134`](#insn-00bb0134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0118`](#insn-00bb0118) → [`00bb0134`](#insn-00bb0134) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0120`](#insn-00bb0120) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb012c`](#insn-00bb012c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0130`](#insn-00bb0130) → [`00bb0148`](#insn-00bb0148) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0138`](#insn-00bb0138) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb013c`](#insn-00bb013c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0148`](#insn-00bb0148) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00bb0150`](#insn-00bb0150) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0154`](#insn-00bb0154) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0160`](#insn-00bb0160) → [`00bb03d8`](#insn-00bb03d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0168`](#insn-00bb0168) → [`00bb03d8`](#insn-00bb03d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0170`](#insn-00bb0170) → [`00bb03cc`](#insn-00bb03cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb017c`](#insn-00bb017c) → [`00bb03e0`](#insn-00bb03e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0180`](#insn-00bb0180) → [`00bb03e4`](#insn-00bb03e4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0188`](#insn-00bb0188) → [`00bb01b4`](#insn-00bb01b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0198`](#insn-00bb0198) → [`00bb01b4`](#insn-00bb01b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01a0`](#insn-00bb01a0) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb01ac`](#insn-00bb01ac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01b0`](#insn-00bb01b0) → [`00bb01c8`](#insn-00bb01c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01b8`](#insn-00bb01b8) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb01bc`](#insn-00bb01bc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01c8`](#insn-00bb01c8) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00bb01d0`](#insn-00bb01d0) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00bb01d4`](#insn-00bb01d4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01e0`](#insn-00bb01e0) → [`00bb0208`](#insn-00bb0208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01e8`](#insn-00bb01e8) → [`00bb0208`](#insn-00bb0208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb01f4`](#insn-00bb01f4) → [`00bb0208`](#insn-00bb0208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb020c`](#insn-00bb020c) → [`00bb0214`](#insn-00bb0214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0214`](#insn-00bb0214) → [`00bb021c`](#insn-00bb021c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0224`](#insn-00bb0224) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb022c`](#insn-00bb022c) → [`00bb0258`](#insn-00bb0258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb023c`](#insn-00bb023c) → [`00bb0258`](#insn-00bb0258) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0244`](#insn-00bb0244) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb0250`](#insn-00bb0250) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0254`](#insn-00bb0254) → [`00bb026c`](#insn-00bb026c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb025c`](#insn-00bb025c) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb0260`](#insn-00bb0260) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb026c`](#insn-00bb026c) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00bb0274`](#insn-00bb0274) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0278`](#insn-00bb0278) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0284`](#insn-00bb0284) → [`00bb0408`](#insn-00bb0408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb028c`](#insn-00bb028c) → [`00bb0408`](#insn-00bb0408) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0294`](#insn-00bb0294) → [`00bb03fc`](#insn-00bb03fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02a0`](#insn-00bb02a0) → [`00bb0410`](#insn-00bb0410) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02a4`](#insn-00bb02a4) → [`00bb0414`](#insn-00bb0414) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02ac`](#insn-00bb02ac) → [`00bb02d8`](#insn-00bb02d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02bc`](#insn-00bb02bc) → [`00bb02d8`](#insn-00bb02d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02c4`](#insn-00bb02c4) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb02d0`](#insn-00bb02d0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02d4`](#insn-00bb02d4) → [`00bb02ec`](#insn-00bb02ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02dc`](#insn-00bb02dc) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb02e0`](#insn-00bb02e0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb02ec`](#insn-00bb02ec) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00bb02f4`](#insn-00bb02f4) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00bb02f8`](#insn-00bb02f8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0304`](#insn-00bb0304) → [`00bb031c`](#insn-00bb031c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb030c`](#insn-00bb030c) → [`00bb031c`](#insn-00bb031c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0320`](#insn-00bb0320) → [`00bb0328`](#insn-00bb0328) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0328`](#insn-00bb0328) → [`00bb0330`](#insn-00bb0330) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0338`](#insn-00bb0338) → [`00bb001c`](#insn-00bb001c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0340`](#insn-00bb0340) → [`00bb036c`](#insn-00bb036c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0350`](#insn-00bb0350) → [`00bb036c`](#insn-00bb036c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0358`](#insn-00bb0358) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb0364`](#insn-00bb0364) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0368`](#insn-00bb0368) → [`00bb0380`](#insn-00bb0380) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0370`](#insn-00bb0370) → `00ca0880`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bb0374`](#insn-00bb0374) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0380`](#insn-00bb0380) → `01156390`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN11flatbuffers13ClassicLocale9instance_E` · 推定型 `undefined8`
- [`00bb0388`](#insn-00bb0388) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00bb038c`](#insn-00bb038c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0398`](#insn-00bb0398) → [`00bb03b0`](#insn-00bb03b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03a0`](#insn-00bb03a0) → [`00bb03b0`](#insn-00bb03b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03b4`](#insn-00bb03b4) → [`00bb03bc`](#insn-00bb03bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03bc`](#insn-00bb03bc) → [`00bb03c4`](#insn-00bb03c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03c8`](#insn-00bb03c8) → [`00bb001c`](#insn-00bb001c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03dc`](#insn-00bb03dc) → [`00bb03e4`](#insn-00bb03e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03e4`](#insn-00bb03e4) → [`00bb03ec`](#insn-00bb03ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb03f8`](#insn-00bb03f8) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb040c`](#insn-00bb040c) → [`00bb0414`](#insn-00bb0414) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0414`](#insn-00bb0414) → [`00bb041c`](#insn-00bb041c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0428`](#insn-00bb0428) → [`00bb0020`](#insn-00bb0020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0444`](#insn-00bb0444) → [`00bb0450`](#insn-00bb0450) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb044c`](#insn-00bb044c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0464`](#insn-00bb0464) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0468`](#insn-00bb0468) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0470`](#insn-00bb0470) → [`00bb001c`](#insn-00bb001c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0474`](#insn-00bb0474) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bafb60`](#insn-00bafb60)

~~~json
{
  "source": "00bafb60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb64`](#insn-00bafb64)

~~~json
{
  "source": "00bafb64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb68`](#insn-00bafb68)

~~~json
{
  "source": "00bafb68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb78`](#insn-00bafb78)

~~~json
{
  "source": "00bafb78",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb84`](#insn-00bafb84)

~~~json
{
  "source": "00bafb84",
  "target": "00bafdfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafb94`](#insn-00bafb94)

~~~json
{
  "source": "00bafb94",
  "target": "0030f7cb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0030f7cb",
  "offset": 0,
  "size": 1,
  "datatype": "byte",
  "bytes": "00",
  "capture_start": "0030f7cb",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafba8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafe04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafc68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafe1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafe34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafcb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafe64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba4`](#insn-00bafba4)

~~~json
{
  "source": "00bafba4",
  "target": "00bafd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafba8`](#insn-00bafba8)

~~~json
{
  "source": "00bafba8",
  "target": "00bafbb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbac`](#insn-00bafbac)

~~~json
{
  "source": "00bafbac",
  "target": "00bafe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbc8`](#insn-00bafbc8)

~~~json
{
  "source": "00bafbc8",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbdc`](#insn-00bafbdc)

~~~json
{
  "source": "00bafbdc",
  "target": "00baff8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbe8`](#insn-00bafbe8)

~~~json
{
  "source": "00bafbe8",
  "target": "00bafbd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbec`](#insn-00bafbec)

~~~json
{
  "source": "00bafbec",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbf0`](#insn-00bafbf0)

~~~json
{
  "source": "00bafbf0",
  "target": "00bafbfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafbf8`](#insn-00bafbf8)

~~~json
{
  "source": "00bafbf8",
  "target": "00bafc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc18`](#insn-00bafc18)

~~~json
{
  "source": "00bafc18",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc1c`](#insn-00bafc1c)

~~~json
{
  "source": "00bafc1c",
  "target": "00c5d200",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafc20`](#insn-00bafc20)

~~~json
{
  "source": "00bafc20",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc2c`](#insn-00bafc2c)

~~~json
{
  "source": "00bafc2c",
  "target": "00bafc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc34`](#insn-00bafc34)

~~~json
{
  "source": "00bafc34",
  "target": "00bafc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc40`](#insn-00bafc40)

~~~json
{
  "source": "00bafc40",
  "target": "00bafc4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc50`](#insn-00bafc50)

~~~json
{
  "source": "00bafc50",
  "target": "00bafc58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc58`](#insn-00bafc58)

~~~json
{
  "source": "00bafc58",
  "target": "00bafc60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc64`](#insn-00bafc64)

~~~json
{
  "source": "00bafc64",
  "target": "00bafd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc68`](#insn-00bafc68)

~~~json
{
  "source": "00bafc68",
  "target": "00bafc70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc6c`](#insn-00bafc6c)

~~~json
{
  "source": "00bafc6c",
  "target": "00bafe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc88`](#insn-00bafc88)

~~~json
{
  "source": "00bafc88",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafc9c`](#insn-00bafc9c)

~~~json
{
  "source": "00bafc9c",
  "target": "00baff8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafca8`](#insn-00bafca8)

~~~json
{
  "source": "00bafca8",
  "target": "00bafc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcac`](#insn-00bafcac)

~~~json
{
  "source": "00bafcac",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcb0`](#insn-00bafcb0)

~~~json
{
  "source": "00bafcb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcb4`](#insn-00bafcb4)

~~~json
{
  "source": "00bafcb4",
  "target": "00bafcbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcb8`](#insn-00bafcb8)

~~~json
{
  "source": "00bafcb8",
  "target": "00bafce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcdc`](#insn-00bafcdc)

~~~json
{
  "source": "00bafcdc",
  "target": "00c60e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafcf4`](#insn-00bafcf4)

~~~json
{
  "source": "00bafcf4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafcf8`](#insn-00bafcf8)

~~~json
{
  "source": "00bafcf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd04`](#insn-00bafd04)

~~~json
{
  "source": "00bafd04",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd08`](#insn-00bafd08)

~~~json
{
  "source": "00bafd08",
  "target": "00bafd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd10`](#insn-00bafd10)

~~~json
{
  "source": "00bafd10",
  "target": "00bafd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd30`](#insn-00bafd30)

~~~json
{
  "source": "00bafd30",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd34`](#insn-00bafd34)

~~~json
{
  "source": "00bafd34",
  "target": "00c5d210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafd38`](#insn-00bafd38)

~~~json
{
  "source": "00bafd38",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd44`](#insn-00bafd44)

~~~json
{
  "source": "00bafd44",
  "target": "00bafd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd4c`](#insn-00bafd4c)

~~~json
{
  "source": "00bafd4c",
  "target": "00bafd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd58`](#insn-00bafd58)

~~~json
{
  "source": "00bafd58",
  "target": "00bafd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd68`](#insn-00bafd68)

~~~json
{
  "source": "00bafd68",
  "target": "00bafd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd70`](#insn-00bafd70)

~~~json
{
  "source": "00bafd70",
  "target": "00bafd78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd80`](#insn-00bafd80)

~~~json
{
  "source": "00bafd80",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd84`](#insn-00bafd84)

~~~json
{
  "source": "00bafd84",
  "target": "00bafd8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafd88`](#insn-00bafd88)

~~~json
{
  "source": "00bafd88",
  "target": "00bafe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafda4`](#insn-00bafda4)

~~~json
{
  "source": "00bafda4",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdb8`](#insn-00bafdb8)

~~~json
{
  "source": "00bafdb8",
  "target": "00baff8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdc4`](#insn-00bafdc4)

~~~json
{
  "source": "00bafdc4",
  "target": "00bafdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdc8`](#insn-00bafdc8)

~~~json
{
  "source": "00bafdc8",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdcc`](#insn-00bafdcc)

~~~json
{
  "source": "00bafdcc",
  "target": "00bafecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdd0`](#insn-00bafdd0)

~~~json
{
  "source": "00bafdd0",
  "target": "00bafecc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafddc`](#insn-00bafddc)

~~~json
{
  "source": "00bafddc",
  "target": "00bb03e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafde0`](#insn-00bafde0)

~~~json
{
  "source": "00bafde0",
  "target": "00bb03e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafde4`](#insn-00bafde4)

~~~json
{
  "source": "00bafde4",
  "target": "00baff0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafde8`](#insn-00bafde8)

~~~json
{
  "source": "00bafde8",
  "target": "00baff0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdf4`](#insn-00bafdf4)

~~~json
{
  "source": "00bafdf4",
  "target": "00bb0210",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafdf8`](#insn-00bafdf8)

~~~json
{
  "source": "00bafdf8",
  "target": "00bb0214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe00`](#insn-00bafe00)

~~~json
{
  "source": "00bafe00",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe04`](#insn-00bafe04)

~~~json
{
  "source": "00bafe04",
  "target": "00baff4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe08`](#insn-00bafe08)

~~~json
{
  "source": "00bafe08",
  "target": "00baff4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe14`](#insn-00bafe14)

~~~json
{
  "source": "00bafe14",
  "target": "00bb0008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe18`](#insn-00bafe18)

~~~json
{
  "source": "00bafe18",
  "target": "00bb000c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe1c`](#insn-00bafe1c)

~~~json
{
  "source": "00bafe1c",
  "target": "00bb0044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe20`](#insn-00bafe20)

~~~json
{
  "source": "00bafe20",
  "target": "00bb0044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe2c`](#insn-00bafe2c)

~~~json
{
  "source": "00bafe2c",
  "target": "00bb0410",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe30`](#insn-00bafe30)

~~~json
{
  "source": "00bafe30",
  "target": "00bb0414",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe34`](#insn-00bafe34)

~~~json
{
  "source": "00bafe34",
  "target": "00bb0084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe38`](#insn-00bafe38)

~~~json
{
  "source": "00bafe38",
  "target": "00bb0084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe44`](#insn-00bafe44)

~~~json
{
  "source": "00bafe44",
  "target": "00bb0324",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe48`](#insn-00bafe48)

~~~json
{
  "source": "00bafe48",
  "target": "00bb0328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe4c`](#insn-00bafe4c)

~~~json
{
  "source": "00bafe4c",
  "target": "00bb00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe50`](#insn-00bafe50)

~~~json
{
  "source": "00bafe50",
  "target": "00bb00c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe5c`](#insn-00bafe5c)

~~~json
{
  "source": "00bafe5c",
  "target": "00bb03b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe60`](#insn-00bafe60)

~~~json
{
  "source": "00bafe60",
  "target": "00bb03bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe64`](#insn-00bafe64)

~~~json
{
  "source": "00bafe64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe68`](#insn-00bafe68)

~~~json
{
  "source": "00bafe68",
  "target": "00bafe70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe6c`](#insn-00bafe6c)

~~~json
{
  "source": "00bafe6c",
  "target": "00bb0450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe94`](#insn-00bafe94)

~~~json
{
  "source": "00bafe94",
  "target": "00c60e10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bafe98`](#insn-00bafe98)

~~~json
{
  "source": "00bafe98",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafe9c`](#insn-00bafe9c)

~~~json
{
  "source": "00bafe9c",
  "target": "00bb0450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafea0`](#insn-00bafea0)

~~~json
{
  "source": "00bafea0",
  "target": "00bb0450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafea8`](#insn-00bafea8)

~~~json
{
  "source": "00bafea8",
  "target": "00bb042c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafebc`](#insn-00bafebc)

~~~json
{
  "source": "00bafebc",
  "target": "00bb0430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafec4`](#insn-00bafec4)

~~~json
{
  "source": "00bafec4",
  "target": "00bafeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafec8`](#insn-00bafec8)

~~~json
{
  "source": "00bafec8",
  "target": "00bb0430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafee4`](#insn-00bafee4)

~~~json
{
  "source": "00bafee4",
  "target": "00bb0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafef8`](#insn-00bafef8)

~~~json
{
  "source": "00bafef8",
  "target": "00bb0104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff04`](#insn-00baff04)

~~~json
{
  "source": "00baff04",
  "target": "00bafeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff08`](#insn-00baff08)

~~~json
{
  "source": "00baff08",
  "target": "00bb0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff24`](#insn-00baff24)

~~~json
{
  "source": "00baff24",
  "target": "00bb01b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff38`](#insn-00baff38)

~~~json
{
  "source": "00baff38",
  "target": "00bb0184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff44`](#insn-00baff44)

~~~json
{
  "source": "00baff44",
  "target": "00baff2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff48`](#insn-00baff48)

~~~json
{
  "source": "00baff48",
  "target": "00bb01b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff64`](#insn-00baff64)

~~~json
{
  "source": "00baff64",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff78`](#insn-00baff78)

~~~json
{
  "source": "00baff78",
  "target": "00baff8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff84`](#insn-00baff84)

~~~json
{
  "source": "00baff84",
  "target": "00baff6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff88`](#insn-00baff88)

~~~json
{
  "source": "00baff88",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baff90`](#insn-00baff90)

~~~json
{
  "source": "00baff90",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffa0`](#insn-00baffa0)

~~~json
{
  "source": "00baffa0",
  "target": "00baffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffa8`](#insn-00baffa8)

~~~json
{
  "source": "00baffa8",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00baffb4`](#insn-00baffb4)

~~~json
{
  "source": "00baffb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffb8`](#insn-00baffb8)

~~~json
{
  "source": "00baffb8",
  "target": "00baffd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffc0`](#insn-00baffc0)

~~~json
{
  "source": "00baffc0",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00baffc4`](#insn-00baffc4)

~~~json
{
  "source": "00baffc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffd0`](#insn-00baffd0)

~~~json
{
  "source": "00baffd0",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00baffd8`](#insn-00baffd8)

~~~json
{
  "source": "00baffd8",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baffdc`](#insn-00baffdc)

~~~json
{
  "source": "00baffdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baffe8`](#insn-00baffe8)

~~~json
{
  "source": "00baffe8",
  "target": "00bb0000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bafff0`](#insn-00bafff0)

~~~json
{
  "source": "00bafff0",
  "target": "00bb0000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0004`](#insn-00bb0004)

~~~json
{
  "source": "00bb0004",
  "target": "00bb000c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb000c`](#insn-00bb000c)

~~~json
{
  "source": "00bb000c",
  "target": "00bb0014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0024`](#insn-00bb0024)

~~~json
{
  "source": "00bb0024",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb002c`](#insn-00bb002c)

~~~json
{
  "source": "00bb002c",
  "target": "00bb0474",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0030`](#insn-00bb0030)

~~~json
{
  "source": "00bb0030",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0034`](#insn-00bb0034)

~~~json
{
  "source": "00bb0034",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0038`](#insn-00bb0038)

~~~json
{
  "source": "00bb0038",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb005c`](#insn-00bb005c)

~~~json
{
  "source": "00bb005c",
  "target": "00bb0258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0070`](#insn-00bb0070)

~~~json
{
  "source": "00bb0070",
  "target": "00bb0228",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb007c`](#insn-00bb007c)

~~~json
{
  "source": "00bb007c",
  "target": "00bb0064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0080`](#insn-00bb0080)

~~~json
{
  "source": "00bb0080",
  "target": "00bb0258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb009c`](#insn-00bb009c)

~~~json
{
  "source": "00bb009c",
  "target": "00bb02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00b0`](#insn-00bb00b0)

~~~json
{
  "source": "00bb00b0",
  "target": "00bb02a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00bc`](#insn-00bb00bc)

~~~json
{
  "source": "00bb00bc",
  "target": "00bb00a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00c0`](#insn-00bb00c0)

~~~json
{
  "source": "00bb00c0",
  "target": "00bb02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00dc`](#insn-00bb00dc)

~~~json
{
  "source": "00bb00dc",
  "target": "00bb036c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00f0`](#insn-00bb00f0)

~~~json
{
  "source": "00bb00f0",
  "target": "00bb033c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb00fc`](#insn-00bb00fc)

~~~json
{
  "source": "00bb00fc",
  "target": "00bb00e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0100`](#insn-00bb0100)

~~~json
{
  "source": "00bb0100",
  "target": "00bb036c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0108`](#insn-00bb0108)

~~~json
{
  "source": "00bb0108",
  "target": "00bb0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0118`](#insn-00bb0118)

~~~json
{
  "source": "00bb0118",
  "target": "00bb0134",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0120`](#insn-00bb0120)

~~~json
{
  "source": "00bb0120",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb012c`](#insn-00bb012c)

~~~json
{
  "source": "00bb012c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0130`](#insn-00bb0130)

~~~json
{
  "source": "00bb0130",
  "target": "00bb0148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0138`](#insn-00bb0138)

~~~json
{
  "source": "00bb0138",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb013c`](#insn-00bb013c)

~~~json
{
  "source": "00bb013c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0148`](#insn-00bb0148)

~~~json
{
  "source": "00bb0148",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb0150`](#insn-00bb0150)

~~~json
{
  "source": "00bb0150",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0154`](#insn-00bb0154)

~~~json
{
  "source": "00bb0154",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0160`](#insn-00bb0160)

~~~json
{
  "source": "00bb0160",
  "target": "00bb03d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0168`](#insn-00bb0168)

~~~json
{
  "source": "00bb0168",
  "target": "00bb03d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0170`](#insn-00bb0170)

~~~json
{
  "source": "00bb0170",
  "target": "00bb03cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb017c`](#insn-00bb017c)

~~~json
{
  "source": "00bb017c",
  "target": "00bb03e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0180`](#insn-00bb0180)

~~~json
{
  "source": "00bb0180",
  "target": "00bb03e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0188`](#insn-00bb0188)

~~~json
{
  "source": "00bb0188",
  "target": "00bb01b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0198`](#insn-00bb0198)

~~~json
{
  "source": "00bb0198",
  "target": "00bb01b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01a0`](#insn-00bb01a0)

~~~json
{
  "source": "00bb01a0",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb01ac`](#insn-00bb01ac)

~~~json
{
  "source": "00bb01ac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01b0`](#insn-00bb01b0)

~~~json
{
  "source": "00bb01b0",
  "target": "00bb01c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01b8`](#insn-00bb01b8)

~~~json
{
  "source": "00bb01b8",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb01bc`](#insn-00bb01bc)

~~~json
{
  "source": "00bb01bc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01c8`](#insn-00bb01c8)

~~~json
{
  "source": "00bb01c8",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb01d0`](#insn-00bb01d0)

~~~json
{
  "source": "00bb01d0",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb01d4`](#insn-00bb01d4)

~~~json
{
  "source": "00bb01d4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01e0`](#insn-00bb01e0)

~~~json
{
  "source": "00bb01e0",
  "target": "00bb0208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01e8`](#insn-00bb01e8)

~~~json
{
  "source": "00bb01e8",
  "target": "00bb0208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb01f4`](#insn-00bb01f4)

~~~json
{
  "source": "00bb01f4",
  "target": "00bb0208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb020c`](#insn-00bb020c)

~~~json
{
  "source": "00bb020c",
  "target": "00bb0214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0214`](#insn-00bb0214)

~~~json
{
  "source": "00bb0214",
  "target": "00bb021c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0224`](#insn-00bb0224)

~~~json
{
  "source": "00bb0224",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb022c`](#insn-00bb022c)

~~~json
{
  "source": "00bb022c",
  "target": "00bb0258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb023c`](#insn-00bb023c)

~~~json
{
  "source": "00bb023c",
  "target": "00bb0258",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0244`](#insn-00bb0244)

~~~json
{
  "source": "00bb0244",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb0250`](#insn-00bb0250)

~~~json
{
  "source": "00bb0250",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0254`](#insn-00bb0254)

~~~json
{
  "source": "00bb0254",
  "target": "00bb026c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb025c`](#insn-00bb025c)

~~~json
{
  "source": "00bb025c",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb0260`](#insn-00bb0260)

~~~json
{
  "source": "00bb0260",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb026c`](#insn-00bb026c)

~~~json
{
  "source": "00bb026c",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb0274`](#insn-00bb0274)

~~~json
{
  "source": "00bb0274",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0278`](#insn-00bb0278)

~~~json
{
  "source": "00bb0278",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0284`](#insn-00bb0284)

~~~json
{
  "source": "00bb0284",
  "target": "00bb0408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb028c`](#insn-00bb028c)

~~~json
{
  "source": "00bb028c",
  "target": "00bb0408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0294`](#insn-00bb0294)

~~~json
{
  "source": "00bb0294",
  "target": "00bb03fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02a0`](#insn-00bb02a0)

~~~json
{
  "source": "00bb02a0",
  "target": "00bb0410",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02a4`](#insn-00bb02a4)

~~~json
{
  "source": "00bb02a4",
  "target": "00bb0414",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02ac`](#insn-00bb02ac)

~~~json
{
  "source": "00bb02ac",
  "target": "00bb02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02bc`](#insn-00bb02bc)

~~~json
{
  "source": "00bb02bc",
  "target": "00bb02d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02c4`](#insn-00bb02c4)

~~~json
{
  "source": "00bb02c4",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb02d0`](#insn-00bb02d0)

~~~json
{
  "source": "00bb02d0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02d4`](#insn-00bb02d4)

~~~json
{
  "source": "00bb02d4",
  "target": "00bb02ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02dc`](#insn-00bb02dc)

~~~json
{
  "source": "00bb02dc",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb02e0`](#insn-00bb02e0)

~~~json
{
  "source": "00bb02e0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb02ec`](#insn-00bb02ec)

~~~json
{
  "source": "00bb02ec",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb02f4`](#insn-00bb02f4)

~~~json
{
  "source": "00bb02f4",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb02f8`](#insn-00bb02f8)

~~~json
{
  "source": "00bb02f8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0304`](#insn-00bb0304)

~~~json
{
  "source": "00bb0304",
  "target": "00bb031c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb030c`](#insn-00bb030c)

~~~json
{
  "source": "00bb030c",
  "target": "00bb031c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0320`](#insn-00bb0320)

~~~json
{
  "source": "00bb0320",
  "target": "00bb0328",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0328`](#insn-00bb0328)

~~~json
{
  "source": "00bb0328",
  "target": "00bb0330",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0338`](#insn-00bb0338)

~~~json
{
  "source": "00bb0338",
  "target": "00bb001c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0340`](#insn-00bb0340)

~~~json
{
  "source": "00bb0340",
  "target": "00bb036c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0350`](#insn-00bb0350)

~~~json
{
  "source": "00bb0350",
  "target": "00bb036c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0358`](#insn-00bb0358)

~~~json
{
  "source": "00bb0358",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb0364`](#insn-00bb0364)

~~~json
{
  "source": "00bb0364",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0368`](#insn-00bb0368)

~~~json
{
  "source": "00bb0368",
  "target": "00bb0380",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0370`](#insn-00bb0370)

~~~json
{
  "source": "00bb0370",
  "target": "00ca0880",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0880",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bb0374`](#insn-00bb0374)

~~~json
{
  "source": "00bb0374",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0380`](#insn-00bb0380)

~~~json
{
  "source": "00bb0380",
  "target": "01156390",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156390",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bb0388`](#insn-00bb0388)

~~~json
{
  "source": "00bb0388",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb038c`](#insn-00bb038c)

~~~json
{
  "source": "00bb038c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0398`](#insn-00bb0398)

~~~json
{
  "source": "00bb0398",
  "target": "00bb03b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03a0`](#insn-00bb03a0)

~~~json
{
  "source": "00bb03a0",
  "target": "00bb03b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03b4`](#insn-00bb03b4)

~~~json
{
  "source": "00bb03b4",
  "target": "00bb03bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03bc`](#insn-00bb03bc)

~~~json
{
  "source": "00bb03bc",
  "target": "00bb03c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03c8`](#insn-00bb03c8)

~~~json
{
  "source": "00bb03c8",
  "target": "00bb001c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03dc`](#insn-00bb03dc)

~~~json
{
  "source": "00bb03dc",
  "target": "00bb03e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03e4`](#insn-00bb03e4)

~~~json
{
  "source": "00bb03e4",
  "target": "00bb03ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb03f8`](#insn-00bb03f8)

~~~json
{
  "source": "00bb03f8",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb040c`](#insn-00bb040c)

~~~json
{
  "source": "00bb040c",
  "target": "00bb0414",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0414`](#insn-00bb0414)

~~~json
{
  "source": "00bb0414",
  "target": "00bb041c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0428`](#insn-00bb0428)

~~~json
{
  "source": "00bb0428",
  "target": "00bb0020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0444`](#insn-00bb0444)

~~~json
{
  "source": "00bb0444",
  "target": "00bb0450",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb044c`](#insn-00bb044c)

~~~json
{
  "source": "00bb044c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0464`](#insn-00bb0464)

~~~json
{
  "source": "00bb0464",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0468`](#insn-00bb0468)

~~~json
{
  "source": "00bb0468",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0470`](#insn-00bb0470)

~~~json
{
  "source": "00bb0470",
  "target": "00bb001c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0474`](#insn-00bb0474)

~~~json
{
  "source": "00bb0474",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00abcec8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ab9b8c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-b9e94b292914325ad26bb02da42b0203)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abcec8",
  "name": "FUN_00abcec8",
  "size": 2012,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e451d8be4e4f61f74686ea56e1248876d1156a945a51dfb8a4b3e7b2cbf61f66",
  "source_text_sha256": "e451d8be4e4f61f74686ea56e1248876d1156a945a51dfb8a4b3e7b2cbf61f66",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abcec8",
        "00abd69f"
      ],
      [
        "00abd760",
        "00abd763"
      ]
    ],
    "bytes_sha256": "17e4116294f5eadd482802fa590d8a6c574d2522c0ffdccdbf1d4c7ac2144939",
    "instruction_count": 503,
    "instruction_bytes": 2012,
    "body_bytes": 2012,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b2dba4](../00b2d/00b2dba4.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [0044a494](../0044a/0044a494.md)
- [00472de0](../00472/00472de0.md)
- [00486d60](../00486/00486d60.md)
- [00489ebc](../00489/00489ebc.md)
- [00489edc](../00489/00489edc.md)
- [0048a3c0](../0048a/0048a3c0.md)
- [0048abf8](../0048a/0048abf8.md)
- [00495f38](../00495/00495f38.md)
- [00854db4](../00854/00854db4.md)
- [00abdbdc](../00abd/00abdbdc.md)
- [00abddd4](../00abd/00abddd4.md)
- [00b15d1c](../00b15/00b15d1c.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cbf0](../00c5c/00c5cbf0.md)
- [00c5cc00](../00c5c/00c5cc00.md)
- [00c5cc10](../00c5c/00c5cc10.md)
- [00c5cc50](../00c5c/00c5cc50.md)

## 関連文字列（未確認候補）

~~~text
"treasureData0.csv"
"treasureData1.csv"
"treasureData2_%d.csv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 15762 bytes

~~~c

uint FUN_00abcec8(long param_1)

{
  ulong uVar1;
  undefined4 *puVar2;
  long lVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  undefined8 uVar8;
  undefined8 uVar9;
  undefined *puVar10;
  undefined4 *puVar11;
  bool bVar12;
  uint uVar13;
  undefined4 uVar14;
  int iVar15;
  undefined4 *puVar16;
  void *__dest;
  ulong uVar17;
  ulong uVar18;
  char *pcVar19;
  char *pcVar20;
  ulong uVar21;
  long lVar22;
  uint uVar23;
  void *pvVar24;
  undefined4 *puVar25;
  long lVar26;
  undefined4 *local_210;
  undefined4 *local_208;
  undefined4 *local_200;
  byte local_1f8 [8];
  undefined4 *local_1f0;
  undefined4 *puStack_1e8;
  undefined8 local_1e0;
  undefined5 local_1d8;
  undefined3 uStack_1d3;
  undefined5 uStack_1d0;
  undefined **local_1c8;
  void *local_1c0;
  void *local_1b8;
  byte local_1a8;
  void *local_198;
  long local_180;
  undefined *local_178 [8];
  byte local_138;
  void *local_128;
  undefined1 auStack_110 [160];
  long local_70;
  
  lVar3 = tpidr_el0;
                    /* try { // try from 00abcef4 to 00bbcefb has its CatchHandler @ 00abcf84 */
  local_70 = *(long *)(lVar3 + 0x28);
                    /* try { // try from 00abcefc to 00bbcfff has its CatchHandler @ 00abcd88 */
  FUN_0048a3c0(&local_1c8);
  local_1c8 = &PTR_FUN_00c69988;
  FUN_00854db4();
  FUN_00486d60(local_1f8,PTR_DAT_00ca0660 + 0x18);
  FUN_00854db4();
  uVar13 = FUN_00495f38(local_1f8,PTR_DAT_00ca0670);
  if ((local_1f8[0] & 1) != 0) {
    _ZdlPv(puStack_1e8);
  }
  if ((uVar13 & 1) == 0) {
    lVar22 = FUN_00854db4();
    *(undefined4 *)(lVar22 + 0x341c) = 0x1f;
  }
  else {
    uVar17 = 0;
    pcVar20 = (char *)((ulong)&local_210 | 1);
    pcVar19 = (char *)((ulong)local_1f8 | 1);
    do {
      uVar9 = s_treasureData2__d_csv_002c2702._8_8_;
      uVar8 = s_treasureData2__d_csv_002c2702._0_8_;
      uVar7 = s_treasureData0_csv_002a589b._8_8_;
      uVar6 = s_treasureData0_csv_002a589b._0_8_;
      uVar5 = s_treasureData1_csv_002a1635._8_8_;
      uVar4 = s_treasureData1_csv_002a1635._0_8_;
      if (uVar17 < 3) {
        local_1f8[0] = 0x22;
                    /* catch() { ... } // from try @ 00abcec4 with catch @ 00abcfbc */
        puStack_1e8._0_3_ = (uint3)(ushort)puStack_1e8;
                    /* catch() { ... } // from try @ 00abce54 with catch @ 00abcfc0 */
        pcVar19[0x10] = 'v';
        *(undefined8 *)(pcVar19 + 8) = uVar7;
        *(undefined8 *)pcVar19 = uVar6;
                    /* catch() { ... } // from try @ 00abce34 with catch @ 00abcfd8 */
        FUN_00b15d1c(&local_1c8,local_1f8,0,0);
LAB_00abcfdc:
        puVar16 = puStack_1e8;
        if ((local_1f8[0] & 1) != 0) {
LAB_00abcfe8:
          _ZdlPv(puVar16);
        }
LAB_00abcfec:
        iVar15 = 0xb;
        local_210 = (undefined4 *)0x0;
        local_208 = (undefined4 *)0x0;
        local_200 = (undefined4 *)0x0;
        do {
          local_1f0 = (undefined4 *)0x0;
          puStack_1e8 = (undefined4 *)0x0;
          local_1e0 = 0;
          if (local_208 < local_200) {
            *(undefined8 *)(local_208 + 2) = 0;
            *(undefined8 *)(local_208 + 4) = 0;
                    /* try { // try from 00abd000 to 00bbd147 has its CatchHandler @ 00abd000
                       catch() { ... } // from try @ 00abd000 with catch @ 00abd000
                       catch() { ... } // from try @ 00abd208 with catch @ 00abd000
                       catch() { ... } // from try @ 00abd25c with catch @ 00abd000
                       catch() { ... } // from try @ 00abd400 with catch @ 00abd000
                       catch() { ... } // from try @ 00abd454 with catch @ 00abd000 */
            *(undefined8 *)(local_208 + 6) = 0;
            *(undefined8 *)(local_208 + 4) = 0;
            *(undefined8 *)(local_208 + 2) = 0;
            local_1f0 = (undefined4 *)0x0;
            puStack_1e8 = (undefined4 *)0x0;
            *(undefined8 *)(local_208 + 6) = 0;
            local_1e0 = 0;
            *(ulong *)(local_208 + 8) = CONCAT35(uStack_1d3,local_1d8);
            *(ulong *)((long)local_208 + 0x25) = CONCAT53(uStack_1d0,uStack_1d3);
            local_208 = local_208 + 0xc;
          }
          else {
            local_208 = (undefined4 *)FUN_00abdbdc(&local_210,local_1f8);
            if (local_1f0 != (undefined4 *)0x0) {
              puStack_1e8 = local_1f0;
              _ZdlPv(local_1f0);
            }
          }
          iVar15 = iVar15 + -1;
        } while (iVar15 != 0);
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        *local_210 = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0xc] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x18] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x24] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x30] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x3c] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x48] = uVar14;
        FUN_00489ebc(&local_1c8);
                    /* try { // try from 00abd148 to 00bbd153 has its CatchHandler @ 00abd578 */
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x54] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x60] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x6c] = uVar14;
                    /* try { // try from 00abd194 to 00bbd19b has its CatchHandler @ 00abd65c */
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        lVar22 = 0;
        local_210[0x78] = uVar14;
        do {
                    /* try { // try from 00abd1c8 to 00bbd1db has its CatchHandler @ 00abd61c */
          FUN_00489ebc(&local_1c8);
          uVar23 = 0;
          do {
            puVar11 = local_210;
                    /* try { // try from 00abd208 to 00bbd24f has its CatchHandler @ 00abd000 */
            uVar14 = FUN_00489edc(&local_1c8,uVar23);
            puVar16 = *(undefined4 **)(puVar11 + lVar22 * 0xc + 4);
            if (puVar16 < *(undefined4 **)(puVar11 + lVar22 * 0xc + 6)) {
              puVar25 = puVar16 + 1;
              *puVar16 = uVar14;
            }
            else {
              pvVar24 = *(void **)(puVar11 + lVar22 * 0xc + 2);
              lVar26 = (long)puVar16 - (long)pvVar24 >> 2;
              uVar1 = lVar26 + 1;
              if (uVar1 >> 0x3e != 0) {
                if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
                  FUN_00472de0(puVar11 + lVar22 * 0xc + 2);
                }
                goto LAB_00abd760;
              }
              uVar18 = (long)*(undefined4 **)(puVar11 + lVar22 * 0xc + 6) - (long)pvVar24;
              uVar21 = (long)uVar18 >> 1;
              if (uVar21 <= uVar1) {
                uVar21 = uVar1;
              }
                    /* try { // try from 00abd250 to 00bbd25b has its CatchHandler @ 00abd5bc */
              if (0x7ffffffffffffffb < uVar18) {
                uVar21 = 0x3fffffffffffffff;
              }
              if (uVar21 == 0) {
                __dest = (void *)0x0;
              }
              else {
                    /* try { // try from 00abd25c to 00bbd327 has its CatchHandler @ 00abd000 */
                if (uVar21 >> 0x3e != 0) {
                  if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* WARNING: Subroutine does not return */
                    /* try { // try from 00abd69c to 00bbd757 has its CatchHandler @ 00abd69c
                       catch() { ... } // from try @ 00abd69c with catch @ 00abd69c
                       catch() { ... } // from try @ 00abd7d0 with catch @ 00abd69c
                       catch() { ... } // from try @ 00abd838 with catch @ 00abd69c */
                    FUN_00443460();
                  }
                  goto LAB_00abd760;
                }
                __dest = (void *)_Znwm(uVar21 << 2);
              }
              puVar2 = (undefined4 *)((long)__dest + lVar26 * 4);
              puVar25 = puVar2 + 1;
              *puVar2 = uVar14;
              memcpy(__dest,pvVar24,(long)puVar16 - (long)pvVar24);
              *(void **)(puVar11 + lVar22 * 0xc + 2) = __dest;
              *(undefined4 **)(puVar11 + lVar22 * 0xc + 4) = puVar25;
              *(void **)(puVar11 + lVar22 * 0xc + 6) = (void *)((long)__dest + uVar21 * 4);
              if (pvVar24 != (void *)0x0) {
                _ZdlPv(pvVar24);
              }
            }
            *(undefined4 **)(puVar11 + lVar22 * 0xc + 4) = puVar25;
                    /* try { // try from 00abd1f0 to 00bbd207 has its CatchHandler @ 00abd634 */
            bVar12 = uVar23 < 7;
            uVar23 = uVar23 + 1;
          } while (*(int *)(*(long *)(local_210 + lVar22 * 0xc + 4) + -4) != -1 && bVar12);
          lVar22 = lVar22 + 1;
                    /* try { // try from 00abd1c0 to 00bbd1c7 has its CatchHandler @ 00abd5b8 */
        } while (lVar22 != 0xb);
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[8] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x14] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x20] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x2c] = uVar14;
                    /* try { // try from 00abd328 to 00bbd32f has its CatchHandler @ 00abd574 */
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x38] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x44] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x50] = uVar14;
        FUN_00489ebc(&local_1c8);
                    /* try { // try from 00abd38c to 00bbd393 has its CatchHandler @ 00abd590 */
        uVar14 = FUN_00489edc(&local_1c8,0);
                    /* try { // try from 00abd394 to 00bbd39b has its CatchHandler @ 00abd5cc */
        local_210[0x5c] = uVar14;
        FUN_00489ebc(&local_1c8);
                    /* try { // try from 00abd3a4 to 00bbd3af has its CatchHandler @ 00abd58c */
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x68] = uVar14;
        FUN_00489ebc(&local_1c8);
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x74] = uVar14;
                    /* try { // try from 00abd3d0 to 00bbd3db has its CatchHandler @ 00abd5d0 */
        FUN_00489ebc(&local_1c8);
                    /* try { // try from 00abd3dc to 00bbd3ff has its CatchHandler @ 00abd5e0 */
        uVar14 = FUN_00489edc(&local_1c8,0);
        local_210[0x80] = uVar14;
        lVar22 = 0;
        do {
          FUN_00489ebc(&local_1c8);
                    /* try { // try from 00abd400 to 00bbd447 has its CatchHandler @ 00abd000 */
          uVar14 = FUN_00489edc(&local_1c8,0);
          *(undefined4 *)((long)local_210 + lVar22 + 0x28) = uVar14;
          uVar14 = FUN_00489edc(&local_1c8,1);
          *(undefined4 *)((long)local_210 + lVar22 + 0x24) = uVar14;
          iVar15 = FUN_00489edc(&local_1c8,2);
          lVar26 = lVar22 + 0x30;
                    /* try { // try from 00abd448 to 00bbd453 has its CatchHandler @ 00abd5a0 */
          *(bool *)((long)local_210 + lVar22 + 0x2c) = iVar15 != 0;
          lVar22 = lVar26;
        } while (lVar26 != 0x210);
                    /* try { // try from 00abd454 to 00bbd69b has its CatchHandler @ 00abd000 */
        if ((undefined4 **)(param_1 + uVar17 * 0x18) != &local_210) {
          FUN_00abddd4();
        }
        FUN_0048abf8(&local_1c8);
        puVar11 = local_210;
        puVar16 = local_208;
        if (local_210 != (undefined4 *)0x0) {
          for (; puVar16 != puVar11; puVar16 = puVar16 + -0xc) {
            pvVar24 = *(void **)(puVar16 + -10);
            if (pvVar24 != (void *)0x0) {
              *(void **)(puVar16 + -8) = pvVar24;
              _ZdlPv(pvVar24);
            }
          }
          local_208 = puVar11;
          _ZdlPv(local_210);
        }
      }
      else if (uVar17 != 3) {
        if (uVar17 < 7) {
          puStack_1e8._0_3_ = (uint3)(ushort)puStack_1e8;
          local_1f8[0] = 0x22;
          pcVar19[0x10] = 'v';
          *(undefined8 *)(pcVar19 + 8) = uVar5;
          *(undefined8 *)pcVar19 = uVar4;
          FUN_00b15d1c(&local_1c8,local_1f8,0,0);
          goto LAB_00abcfdc;
        }
        local_210 = (undefined4 *)CONCAT71(local_210._1_7_,0x28);
        local_200._0_6_ = (uint6)(uint5)local_200;
        pcVar20[0x10] = '.';
        pcVar20[0x11] = 'c';
        pcVar20[0x12] = 's';
        pcVar20[0x13] = 'v';
        *(undefined8 *)(pcVar20 + 8) = uVar9;
        *(undefined8 *)pcVar20 = uVar8;
        FUN_0044a494(local_1f8,&local_210,0,(int)uVar17 + -7);
        FUN_00b15d1c(&local_1c8,local_1f8,0,0);
                    /* catch() { ... } // from try @ 00abd328 with catch @ 00abd574 */
                    /* catch() { ... } // from try @ 00abd148 with catch @ 00abd578 */
        if ((local_1f8[0] & 1) != 0) {
          _ZdlPv(puStack_1e8);
        }
        puVar16 = local_200;
        if (((ulong)local_210 & 1) != 0) goto LAB_00abcfe8;
        goto LAB_00abcfec;
      }
      uVar17 = uVar17 + 1;
    } while (uVar17 != 10);
  }
                    /* catch() { ... } // from try @ 00abd448 with catch @ 00abd5a0 */
  puVar10 = 
  PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08;
                    /* catch() { ... } // from try @ 00abd1c0 with catch @ 00abd5b8 */
  local_180 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08
  ;
                    /* catch() { ... } // from try @ 00abd250 with catch @ 00abd5bc */
  local_1c8 = (undefined **)(PTR_DAT_00c9fc00 + 0x10);
                    /* catch() { ... } // from try @ 00abd394 with catch @ 00abd5cc */
                    /* catch() { ... } // from try @ 00abd3d0 with catch @ 00abd5d0 */
  *(undefined8 *)((long)&local_180 + *(long *)(local_180 + -0x18)) =
       *(undefined8 *)
        (PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08 +
        0x18);
                    /* catch() { ... } // from try @ 00abd3dc with catch @ 00abd5e0 */
  local_178[0] = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc10
                 + 0x10;
  if ((local_138 & 1) != 0) {
    _ZdlPv(local_128);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_178);
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_180,puVar10 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_110);
  if ((local_1a8 & 1) != 0) {
                    /* catch() { ... } // from try @ 00abd1c8 with catch @ 00abd61c */
    _ZdlPv(local_198);
  }
  if (local_1c0 != (void *)0x0) {
    local_1b8 = local_1c0;
    _ZdlPv(local_1c0);
  }
                    /* catch() { ... } // from try @ 00abd1f0 with catch @ 00abd634 */
  if (*(long *)(lVar3 + 0x28) == local_70) {
                    /* catch() { ... } // from try @ 00abd194 with catch @ 00abd65c */
    return uVar13 & 1;
  }
LAB_00abd760:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abcec8"></a> `00abcec8` | `fd 7b ba a9` | stp x29,x30,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00abcecc"></a> `00abcecc` | `fc 6f 01 a9` | stp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abced0"></a> `00abced0` | `fa 67 02 a9` | stp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abced4"></a> `00abced4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abced8"></a> `00abced8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abcedc"></a> `00abcedc` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abcee0"></a> `00abcee0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abcee4"></a> `00abcee4` | `ff 83 07 d1` | sub sp,sp,#0x1e0 | `FALL_THROUGH`
<a id="insn-00abcee8"></a> `00abcee8` | `e0 13 00 f9` | str x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abceec"></a> `00abceec` | `48 d0 3b d5` | mrs x8,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abcef0"></a> `00abcef0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abcef4"></a> `00abcef4` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abcef8"></a> `00abcef8` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abcefc"></a> `00abcefc` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abcf00"></a> `00abcf00` | `30 35 e7 97` | bl 0x0048a3c0 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf04"></a> `00abcf04` | `68 0d 00 b0` | adrp x8,0xc69000 | `FALL_THROUGH`
<a id="insn-00abcf08"></a> `00abcf08` | `08 21 26 91` | add x8,x8,#0x988 | `FALL_THROUGH`
<a id="insn-00abcf0c"></a> `00abcf0c` | `e8 3f 00 f9` | str x8,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00abcf10"></a> `00abcf10` | `a9 5f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf14"></a> `00abcf14` | `29 0f 00 90` | adrp x9,0xca0000 | `FALL_THROUGH`
<a id="insn-00abcf18"></a> `00abcf18` | `e8 23 01 91` | add x8,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abcf1c"></a> `00abcf1c` | `29 31 43 f9` | ldr x9,[x9, #0x660] | `FALL_THROUGH`
<a id="insn-00abcf20"></a> `00abcf20` | `20 61 00 91` | add x0,x9,#0x18 | `FALL_THROUGH`
<a id="insn-00abcf24"></a> `00abcf24` | `8f 27 e7 97` | bl 0x00486d60 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf28"></a> `00abcf28` | `a3 5f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf2c"></a> `00abcf2c` | `21 0f 00 90` | adrp x1,0xca0000 | `FALL_THROUGH`
<a id="insn-00abcf30"></a> `00abcf30` | `e0 23 01 91` | add x0,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abcf34"></a> `00abcf34` | `21 38 43 f9` | ldr x1,[x1, #0x670] | `FALL_THROUGH`
<a id="insn-00abcf38"></a> `00abcf38` | `00 64 e7 97` | bl 0x00495f38 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf3c"></a> `00abcf3c` | `e8 23 41 39` | ldrb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abcf40"></a> `00abcf40` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00abcf44"></a> `00abcf44` | `68 00 00 36` | tbz w8,#0x0,0x00abcf50 | `CONDITIONAL_JUMP`
<a id="insn-00abcf48"></a> `00abcf48` | `e0 2f 40 f9` | ldr x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abcf4c"></a> `00abcf4c` | `ed 7e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf50"></a> `00abcf50` | `f3 07 00 b9` | str w19,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00abcf54"></a> `00abcf54` | `13 32 00 36` | tbz w19,#0x0,0x00abd594 | `CONDITIONAL_JUMP`
<a id="insn-00abcf58"></a> `00abcf58` | `e9 c3 00 91` | add x9,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abcf5c"></a> `00abcf5c` | `f4 23 01 91` | add x20,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abcf60"></a> `00abcf60` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00abcf64"></a> `00abcf64` | `2a 01 40 b2` | orr x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00abcf68"></a> `00abcf68` | `89 02 40 b2` | orr x9,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00abcf6c"></a> `00abcf6c` | `19 06 80 52` | mov w25,#0x30 | `FALL_THROUGH`
<a id="insn-00abcf70"></a> `00abcf70` | `ea 27 01 a9` | stp x10,x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abcf74"></a> `00abcf74` | `08 00 00 14` | b 0x00abcf94 | `UNCONDITIONAL_JUMP`
<a id="insn-00abcf78"></a> `00abcf78` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abcf7c"></a> `00abcf7c` | `f3 1f 00 f9` | str x19,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abcf80"></a> `00abcf80` | `e0 7e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abcf84"></a> `00abcf84` | `e8 17 40 f9` | ldr x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abcf88"></a> `00abcf88` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abcf8c"></a> `00abcf8c` | `1f 29 00 f1` | cmp x8,#0xa | `FALL_THROUGH`
<a id="insn-00abcf90"></a> `00abcf90` | `80 30 00 54` | b.eq 0x00abd5a0 | `CONDITIONAL_JUMP`
<a id="insn-00abcf94"></a> `00abcf94` | `1f 09 00 f1` | cmp x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abcf98"></a> `00abcf98` | `a8 29 00 54` | b.hi 0x00abd4cc | `CONDITIONAL_JUMP`
<a id="insn-00abcf9c"></a> `00abcf9c` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abcfa0"></a> `00abcfa0` | `48 04 80 52` | mov w8,#0x22 | `FALL_THROUGH`
<a id="insn-00abcfa4"></a> `00abcfa4` | `c9 0e 80 52` | mov w9,#0x76 | `FALL_THROUGH`
<a id="insn-00abcfa8"></a> `00abcfa8` | `e8 23 01 39` | strb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abcfac"></a> `00abcfac` | `48 bf ff b0` | adrp x8,0x2a5000 | `FALL_THROUGH`
<a id="insn-00abcfb0"></a> `00abcfb0` | `08 6d 22 91` | add x8,x8,#0x89b | `FALL_THROUGH`
<a id="insn-00abcfb4"></a> `00abcfb4` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00abcfb8"></a> `00abcfb8` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abcfbc"></a> `00abcfbc` | `ff 6b 01 39` | strb wzr,[sp, #0x5a] | `FALL_THROUGH`
<a id="insn-00abcfc0"></a> `00abcfc0` | `09 41 00 39` | strb w9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abcfc4"></a> `00abcfc4` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-00abcfc8"></a> `00abcfc8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abcfcc"></a> `00abcfcc` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abcfd0"></a> `00abcfd0` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abcfd4"></a> `00abcfd4` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abcfd8"></a> `00abcfd8` | `51 63 01 94` | bl 0x00b15d1c | `UNCONDITIONAL_CALL`
<a id="insn-00abcfdc"></a> `00abcfdc` | `e8 23 41 39` | ldrb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abcfe0"></a> `00abcfe0` | `68 00 00 36` | tbz w8,#0x0,0x00abcfec | `CONDITIONAL_JUMP`
<a id="insn-00abcfe4"></a> `00abcfe4` | `e0 2f 40 f9` | ldr x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abcfe8"></a> `00abcfe8` | `c6 7e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abcfec"></a> `00abcfec` | `73 01 80 52` | mov w19,#0xb | `FALL_THROUGH`
<a id="insn-00abcff0"></a> `00abcff0` | `ff 7f 03 a9` | stp xzr,xzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abcff4"></a> `00abcff4` | `ff 23 00 f9` | str xzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abcff8"></a> `00abcff8` | `11 00 00 14` | b 0x00abd03c | `UNCONDITIONAL_JUMP`
<a id="insn-00abcffc"></a> `00abcffc` | `1f fd 00 a9` | stp xzr,xzr,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abd000"></a> `00abd000` | `1f 0d 00 f9` | str xzr,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00abd004"></a> `00abd004` | `e0 03 c5 3c` | ldur q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abd008"></a> `00abd008` | `00 81 80 3c` | stur q0,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00abd00c"></a> `00abd00c` | `e9 33 40 f9` | ldr x9,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abd010"></a> `00abd010` | `9f fe 00 a9` | stp xzr,xzr,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00abd014"></a> `00abd014` | `09 0d 00 f9` | str x9,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00abd018"></a> `00abd018` | `89 02 42 f8` | ldur x9,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00abd01c"></a> `00abd01c` | `8a 52 42 f8` | ldur x10,[x20, #0x25] | `FALL_THROUGH`
<a id="insn-00abd020"></a> `00abd020` | `9f 82 01 f8` | stur xzr,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00abd024"></a> `00abd024` | `09 11 00 f9` | str x9,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00abd028"></a> `00abd028` | `09 c1 00 91` | add x9,x8,#0x30 | `FALL_THROUGH`
<a id="insn-00abd02c"></a> `00abd02c` | `0a 51 02 f8` | stur x10,[x8, #0x25] | `FALL_THROUGH`
<a id="insn-00abd030"></a> `00abd030` | `e9 1f 00 f9` | str x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abd034"></a> `00abd034` | `73 06 00 71` | subs w19,w19,#0x1 | `FALL_THROUGH`
<a id="insn-00abd038"></a> `00abd038` | `00 02 00 54` | b.eq 0x00abd078 | `CONDITIONAL_JUMP`
<a id="insn-00abd03c"></a> `00abd03c` | `e8 a7 43 a9` | ldp x8,x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abd040"></a> `00abd040` | `9f fe 00 a9` | stp xzr,xzr,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00abd044"></a> `00abd044` | `9f 82 01 f8` | stur xzr,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00abd048"></a> `00abd048` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abd04c"></a> `00abd04c` | `83 fd ff 54` | b.cc 0x00abcffc | `CONDITIONAL_JUMP`
<a id="insn-00abd050"></a> `00abd050` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abd054"></a> `00abd054` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abd058"></a> `00abd058` | `e1 02 00 94` | bl 0x00abdbdc | `UNCONDITIONAL_CALL`
<a id="insn-00abd05c"></a> `00abd05c` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00abd060"></a> `00abd060` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abd064"></a> `00abd064` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abd068"></a> `00abd068` | `60 fe ff b4` | cbz x0,0x00abd034 | `CONDITIONAL_JUMP`
<a id="insn-00abd06c"></a> `00abd06c` | `e0 2f 00 f9` | str x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abd070"></a> `00abd070` | `a4 7e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd074"></a> `00abd074` | `f0 ff ff 17` | b 0x00abd034 | `UNCONDITIONAL_JUMP`
<a id="insn-00abd078"></a> `00abd078` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd07c"></a> `00abd07c` | `90 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd080"></a> `00abd080` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd084"></a> `00abd084` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd088"></a> `00abd088` | `95 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd08c"></a> `00abd08c` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd090"></a> `00abd090` | `00 01 00 b9` | str w0,[x8] | `FALL_THROUGH`
<a id="insn-00abd094"></a> `00abd094` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd098"></a> `00abd098` | `89 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd09c"></a> `00abd09c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0a0"></a> `00abd0a0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd0a4"></a> `00abd0a4` | `8e 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0a8"></a> `00abd0a8` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd0ac"></a> `00abd0ac` | `00 31 00 b9` | str w0,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00abd0b0"></a> `00abd0b0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0b4"></a> `00abd0b4` | `82 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0b8"></a> `00abd0b8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0bc"></a> `00abd0bc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd0c0"></a> `00abd0c0` | `87 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0c4"></a> `00abd0c4` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd0c8"></a> `00abd0c8` | `00 61 00 b9` | str w0,[x8, #0x60] | `FALL_THROUGH`
<a id="insn-00abd0cc"></a> `00abd0cc` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0d0"></a> `00abd0d0` | `7b 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0d4"></a> `00abd0d4` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0d8"></a> `00abd0d8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd0dc"></a> `00abd0dc` | `80 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0e0"></a> `00abd0e0` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd0e4"></a> `00abd0e4` | `00 91 00 b9` | str w0,[x8, #0x90] | `FALL_THROUGH`
<a id="insn-00abd0e8"></a> `00abd0e8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0ec"></a> `00abd0ec` | `74 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0f0"></a> `00abd0f0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd0f4"></a> `00abd0f4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd0f8"></a> `00abd0f8` | `79 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd0fc"></a> `00abd0fc` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd100"></a> `00abd100` | `00 c1 00 b9` | str w0,[x8, #0xc0] | `FALL_THROUGH`
<a id="insn-00abd104"></a> `00abd104` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd108"></a> `00abd108` | `6d 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd10c"></a> `00abd10c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd110"></a> `00abd110` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd114"></a> `00abd114` | `72 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd118"></a> `00abd118` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd11c"></a> `00abd11c` | `00 f1 00 b9` | str w0,[x8, #0xf0] | `FALL_THROUGH`
<a id="insn-00abd120"></a> `00abd120` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd124"></a> `00abd124` | `66 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd128"></a> `00abd128` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd12c"></a> `00abd12c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd130"></a> `00abd130` | `6b 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd134"></a> `00abd134` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd138"></a> `00abd138` | `00 21 01 b9` | str w0,[x8, #0x120] | `FALL_THROUGH`
<a id="insn-00abd13c"></a> `00abd13c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd140"></a> `00abd140` | `5f 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd144"></a> `00abd144` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd148"></a> `00abd148` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd14c"></a> `00abd14c` | `64 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd150"></a> `00abd150` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd154"></a> `00abd154` | `00 51 01 b9` | str w0,[x8, #0x150] | `FALL_THROUGH`
<a id="insn-00abd158"></a> `00abd158` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd15c"></a> `00abd15c` | `58 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd160"></a> `00abd160` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd164"></a> `00abd164` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd168"></a> `00abd168` | `5d 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd16c"></a> `00abd16c` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd170"></a> `00abd170` | `00 81 01 b9` | str w0,[x8, #0x180] | `FALL_THROUGH`
<a id="insn-00abd174"></a> `00abd174` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd178"></a> `00abd178` | `51 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd17c"></a> `00abd17c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd180"></a> `00abd180` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd184"></a> `00abd184` | `56 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd188"></a> `00abd188` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd18c"></a> `00abd18c` | `00 b1 01 b9` | str w0,[x8, #0x1b0] | `FALL_THROUGH`
<a id="insn-00abd190"></a> `00abd190` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd194"></a> `00abd194` | `4a 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd198"></a> `00abd198` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd19c"></a> `00abd19c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd1a0"></a> `00abd1a0` | `4f 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd1a4"></a> `00abd1a4` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd1a8"></a> `00abd1a8` | `f3 03 1f aa` | mov x19,xzr | `FALL_THROUGH`
<a id="insn-00abd1ac"></a> `00abd1ac` | `00 e1 01 b9` | str w0,[x8, #0x1e0] | `FALL_THROUGH`
<a id="insn-00abd1b0"></a> `00abd1b0` | `05 00 00 14` | b 0x00abd1c4 | `UNCONDITIONAL_JUMP`
<a id="insn-00abd1b4"></a> `00abd1b4` | `73 06 00 91` | add x19,x19,#0x1 | `FALL_THROUGH`
<a id="insn-00abd1b8"></a> `00abd1b8` | `f4 23 01 91` | add x20,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abd1bc"></a> `00abd1bc` | `7f 2e 00 f1` | cmp x19,#0xb | `FALL_THROUGH`
<a id="insn-00abd1c0"></a> `00abd1c0` | `c0 07 00 54` | b.eq 0x00abd2b8 | `CONDITIONAL_JUMP`
<a id="insn-00abd1c4"></a> `00abd1c4` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd1c8"></a> `00abd1c8` | `3d 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd1cc"></a> `00abd1cc` | `f6 1b 40 f9` | ldr x22,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd1d0"></a> `00abd1d0` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00abd1d4"></a> `00abd1d4` | `0c 00 00 14` | b 0x00abd204 | `UNCONDITIONAL_JUMP`
<a id="insn-00abd1d8"></a> `00abd1d8` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abd1dc"></a> `00abd1dc` | `5c 03 01 f8` | stur x28,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00abd1e0"></a> `00abd1e0` | `f6 1b 40 f9` | ldr x22,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd1e4"></a> `00abd1e4` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00abd1e8"></a> `00abd1e8` | `68 5a 19 9b` | madd x8,x19,x25,x22 | `FALL_THROUGH`
<a id="insn-00abd1ec"></a> `00abd1ec` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abd1f0"></a> `00abd1f0` | `08 c1 5f b8` | ldur w8,[x8, #-0x4] | `FALL_THROUGH`
<a id="insn-00abd1f4"></a> `00abd1f4` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00abd1f8"></a> `00abd1f8` | `a2 1a 47 7a` | ccmp w21,#0x7,#0x2,ne | `FALL_THROUGH`
<a id="insn-00abd1fc"></a> `00abd1fc` | `b5 06 00 11` | add w21,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00abd200"></a> `00abd200` | `a2 fd ff 54` | b.cs 0x00abd1b4 | `CONDITIONAL_JUMP`
<a id="insn-00abd204"></a> `00abd204` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd208"></a> `00abd208` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00abd20c"></a> `00abd20c` | `34 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd210"></a> `00abd210` | `7a 5a 19 9b` | madd x26,x19,x25,x22 | `FALL_THROUGH`
<a id="insn-00abd214"></a> `00abd214` | `5c 23 41 a9` | ldp x28,x8,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00abd218"></a> `00abd218` | `9f 03 08 eb` | cmp x28,x8 | `FALL_THROUGH`
<a id="insn-00abd21c"></a> `00abd21c` | `e3 fd ff 54` | b.cc 0x00abd1d8 | `CONDITIONAL_JUMP`
<a id="insn-00abd220"></a> `00abd220` | `56 83 40 f8` | ldur x22,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00abd224"></a> `00abd224` | `97 03 16 cb` | sub x23,x28,x22 | `FALL_THROUGH`
<a id="insn-00abd228"></a> `00abd228` | `fc fe 42 93` | asr x28,x23,#0x2 | `FALL_THROUGH`
<a id="insn-00abd22c"></a> `00abd22c` | `89 07 00 91` | add x9,x28,#0x1 | `FALL_THROUGH`
<a id="insn-00abd230"></a> `00abd230` | `2a fd 7e d3` | lsr x10,x9,#0x3e | `FALL_THROUGH`
<a id="insn-00abd234"></a> `00abd234` | `ca 21 00 b5` | cbnz x10,0x00abd66c | `CONDITIONAL_JUMP`
<a id="insn-00abd238"></a> `00abd238` | `08 01 16 cb` | sub x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00abd23c"></a> `00abd23c` | `0a fd 41 93` | asr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abd240"></a> `00abd240` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00abd244"></a> `00abd244` | `49 81 89 9a` | csel x9,x10,x9,hi | `FALL_THROUGH`
<a id="insn-00abd248"></a> `00abd248` | `ea f3 7e b2` | orr x10,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-00abd24c"></a> `00abd24c` | `1f 01 0a eb` | cmp x8,x10 | `FALL_THROUGH`
<a id="insn-00abd250"></a> `00abd250` | `08 00 f8 92` | mov x8,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-00abd254"></a> `00abd254` | `3b 31 88 9a` | csel x27,x9,x8,cc | `FALL_THROUGH`
<a id="insn-00abd258"></a> `00abd258` | `5b 01 00 b4` | cbz x27,0x00abd280 | `CONDITIONAL_JUMP`
<a id="insn-00abd25c"></a> `00abd25c` | `68 ff 7e d3` | lsr x8,x27,#0x3e | `FALL_THROUGH`
<a id="insn-00abd260"></a> `00abd260` | `48 21 00 b5` | cbnz x8,0x00abd688 | `CONDITIONAL_JUMP`
<a id="insn-00abd264"></a> `00abd264` | `68 f7 7e d3` | lsl x8,x27,#0x2 | `FALL_THROUGH`
<a id="insn-00abd268"></a> `00abd268` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00abd26c"></a> `00abd26c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00abd270"></a> `00abd270` | `1c 7e 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abd274"></a> `00abd274` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00abd278"></a> `00abd278` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00abd27c"></a> `00abd27c` | `02 00 00 14` | b 0x00abd284 | `UNCONDITIONAL_JUMP`
<a id="insn-00abd280"></a> `00abd280` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00abd284"></a> `00abd284` | `1c 0b 1c 8b` | add x28,x24,x28, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abd288"></a> `00abd288` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00abd28c"></a> `00abd28c` | `e2 03 17 aa` | mov x2,x23 | `FALL_THROUGH`
<a id="insn-00abd290"></a> `00abd290` | `14 0b 1b 8b` | add x20,x24,x27, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00abd294"></a> `00abd294` | `80 47 00 b8` | str w0,[x28], #0x4 | `FALL_THROUGH`
<a id="insn-00abd298"></a> `00abd298` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abd29c"></a> `00abd29c` | `6d 7e 06 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00abd2a0"></a> `00abd2a0` | `58 f3 00 a9` | stp x24,x28,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00abd2a4"></a> `00abd2a4` | `54 83 01 f8` | stur x20,[x26, #0x18] | `FALL_THROUGH`
<a id="insn-00abd2a8"></a> `00abd2a8` | `b6 f9 ff b4` | cbz x22,0x00abd1dc | `CONDITIONAL_JUMP`
<a id="insn-00abd2ac"></a> `00abd2ac` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abd2b0"></a> `00abd2b0` | `14 7e 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd2b4"></a> `00abd2b4` | `ca ff ff 17` | b 0x00abd1dc | `UNCONDITIONAL_JUMP`
<a id="insn-00abd2b8"></a> `00abd2b8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2bc"></a> `00abd2bc` | `00 33 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd2c0"></a> `00abd2c0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2c4"></a> `00abd2c4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd2c8"></a> `00abd2c8` | `05 33 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd2cc"></a> `00abd2cc` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd2d0"></a> `00abd2d0` | `00 21 00 b9` | str w0,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00abd2d4"></a> `00abd2d4` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2d8"></a> `00abd2d8` | `f9 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd2dc"></a> `00abd2dc` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2e0"></a> `00abd2e0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd2e4"></a> `00abd2e4` | `fe 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd2e8"></a> `00abd2e8` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd2ec"></a> `00abd2ec` | `00 51 00 b9` | str w0,[x8, #0x50] | `FALL_THROUGH`
<a id="insn-00abd2f0"></a> `00abd2f0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2f4"></a> `00abd2f4` | `f2 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd2f8"></a> `00abd2f8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd2fc"></a> `00abd2fc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd300"></a> `00abd300` | `f7 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd304"></a> `00abd304` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd308"></a> `00abd308` | `00 81 00 b9` | str w0,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00abd30c"></a> `00abd30c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd310"></a> `00abd310` | `eb 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd314"></a> `00abd314` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd318"></a> `00abd318` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd31c"></a> `00abd31c` | `f0 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd320"></a> `00abd320` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd324"></a> `00abd324` | `00 b1 00 b9` | str w0,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00abd328"></a> `00abd328` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd32c"></a> `00abd32c` | `e4 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd330"></a> `00abd330` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd334"></a> `00abd334` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd338"></a> `00abd338` | `e9 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd33c"></a> `00abd33c` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd340"></a> `00abd340` | `00 e1 00 b9` | str w0,[x8, #0xe0] | `FALL_THROUGH`
<a id="insn-00abd344"></a> `00abd344` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd348"></a> `00abd348` | `dd 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd34c"></a> `00abd34c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd350"></a> `00abd350` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd354"></a> `00abd354` | `e2 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd358"></a> `00abd358` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd35c"></a> `00abd35c` | `00 11 01 b9` | str w0,[x8, #0x110] | `FALL_THROUGH`
<a id="insn-00abd360"></a> `00abd360` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd364"></a> `00abd364` | `d6 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd368"></a> `00abd368` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd36c"></a> `00abd36c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd370"></a> `00abd370` | `db 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd374"></a> `00abd374` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd378"></a> `00abd378` | `00 41 01 b9` | str w0,[x8, #0x140] | `FALL_THROUGH`
<a id="insn-00abd37c"></a> `00abd37c` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd380"></a> `00abd380` | `cf 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd384"></a> `00abd384` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd388"></a> `00abd388` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd38c"></a> `00abd38c` | `d4 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd390"></a> `00abd390` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd394"></a> `00abd394` | `00 71 01 b9` | str w0,[x8, #0x170] | `FALL_THROUGH`
<a id="insn-00abd398"></a> `00abd398` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd39c"></a> `00abd39c` | `c8 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3a0"></a> `00abd3a0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3a4"></a> `00abd3a4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd3a8"></a> `00abd3a8` | `cd 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3ac"></a> `00abd3ac` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd3b0"></a> `00abd3b0` | `00 a1 01 b9` | str w0,[x8, #0x1a0] | `FALL_THROUGH`
<a id="insn-00abd3b4"></a> `00abd3b4` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3b8"></a> `00abd3b8` | `c1 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3bc"></a> `00abd3bc` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3c0"></a> `00abd3c0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd3c4"></a> `00abd3c4` | `c6 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3c8"></a> `00abd3c8` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd3cc"></a> `00abd3cc` | `00 d1 01 b9` | str w0,[x8, #0x1d0] | `FALL_THROUGH`
<a id="insn-00abd3d0"></a> `00abd3d0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3d4"></a> `00abd3d4` | `ba 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3d8"></a> `00abd3d8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3dc"></a> `00abd3dc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd3e0"></a> `00abd3e0` | `bf 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3e4"></a> `00abd3e4` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd3e8"></a> `00abd3e8` | `f3 03 1f aa` | mov x19,xzr | `FALL_THROUGH`
<a id="insn-00abd3ec"></a> `00abd3ec` | `00 01 02 b9` | str w0,[x8, #0x200] | `FALL_THROUGH`
<a id="insn-00abd3f0"></a> `00abd3f0` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3f4"></a> `00abd3f4` | `b2 32 e7 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00abd3f8"></a> `00abd3f8` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd3fc"></a> `00abd3fc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00abd400"></a> `00abd400` | `b7 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd404"></a> `00abd404` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd408"></a> `00abd408` | `08 01 13 8b` | add x8,x8,x19 | `FALL_THROUGH`
<a id="insn-00abd40c"></a> `00abd40c` | `00 29 00 b9` | str w0,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abd410"></a> `00abd410` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd414"></a> `00abd414` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00abd418"></a> `00abd418` | `b1 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd41c"></a> `00abd41c` | `e8 1b 40 f9` | ldr x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd420"></a> `00abd420` | `08 01 13 8b` | add x8,x8,x19 | `FALL_THROUGH`
<a id="insn-00abd424"></a> `00abd424` | `00 25 00 b9` | str w0,[x8, #0x24] | `FALL_THROUGH`
<a id="insn-00abd428"></a> `00abd428` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd42c"></a> `00abd42c` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-00abd430"></a> `00abd430` | `ab 32 e7 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00abd434"></a> `00abd434` | `e1 1b 40 f9` | ldr x1,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd438"></a> `00abd438` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00abd43c"></a> `00abd43c` | `e9 07 9f 1a` | cset w9,ne | `FALL_THROUGH`
<a id="insn-00abd440"></a> `00abd440` | `28 00 13 8b` | add x8,x1,x19 | `FALL_THROUGH`
<a id="insn-00abd444"></a> `00abd444` | `73 c2 00 91` | add x19,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00abd448"></a> `00abd448` | `7f 42 08 f1` | cmp x19,#0x210 | `FALL_THROUGH`
<a id="insn-00abd44c"></a> `00abd44c` | `09 b1 00 39` | strb w9,[x8, #0x2c] | `FALL_THROUGH`
<a id="insn-00abd450"></a> `00abd450` | `01 fd ff 54` | b.ne 0x00abd3f0 | `CONDITIONAL_JUMP`
<a id="insn-00abd454"></a> `00abd454` | `e8 27 42 a9` | ldp x8,x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abd458"></a> `00abd458` | `0a 03 80 52` | mov w10,#0x18 | `FALL_THROUGH`
<a id="insn-00abd45c"></a> `00abd45c` | `20 21 0a 9b` | madd x0,x9,x10,x8 | `FALL_THROUGH`
<a id="insn-00abd460"></a> `00abd460` | `e8 c3 00 91` | add x8,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abd464"></a> `00abd464` | `1f 00 08 eb` | cmp x0,x8 | `FALL_THROUGH`
<a id="insn-00abd468"></a> `00abd468` | `00 01 00 54` | b.eq 0x00abd488 | `CONDITIONAL_JUMP`
<a id="insn-00abd46c"></a> `00abd46c` | `e2 1f 40 f9` | ldr x2,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abd470"></a> `00abd470` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abd474"></a> `00abd474` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00abd478"></a> `00abd478` | `48 00 01 cb` | sub x8,x2,x1 | `FALL_THROUGH`
<a id="insn-00abd47c"></a> `00abd47c` | `08 fd 44 93` | asr x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abd480"></a> `00abd480` | `03 7d 09 9b` | mul x3,x8,x9 | `FALL_THROUGH`
<a id="insn-00abd484"></a> `00abd484` | `54 02 00 94` | bl 0x00abddd4 | `UNCONDITIONAL_CALL`
<a id="insn-00abd488"></a> `00abd488` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd48c"></a> `00abd48c` | `db 35 e7 97` | bl 0x0048abf8 | `UNCONDITIONAL_CALL`
<a id="insn-00abd490"></a> `00abd490` | `f3 1b 40 f9` | ldr x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd494"></a> `00abd494` | `93 d7 ff b4` | cbz x19,0x00abcf84 | `CONDITIONAL_JUMP`
<a id="insn-00abd498"></a> `00abd498` | `f5 1f 40 f9` | ldr x21,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00abd49c"></a> `00abd49c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abd4a0"></a> `00abd4a0` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00abd4a4"></a> `00abd4a4` | `a1 00 00 54` | b.ne 0x00abd4b8 | `CONDITIONAL_JUMP`
<a id="insn-00abd4a8"></a> `00abd4a8` | `b5 fe ff 17` | b 0x00abcf7c | `UNCONDITIONAL_JUMP`
<a id="insn-00abd4ac"></a> `00abd4ac` | `b5 c2 00 d1` | sub x21,x21,#0x30 | `FALL_THROUGH`
<a id="insn-00abd4b0"></a> `00abd4b0` | `bf 02 13 eb` | cmp x21,x19 | `FALL_THROUGH`
<a id="insn-00abd4b4"></a> `00abd4b4` | `20 d6 ff 54` | b.eq 0x00abcf78 | `CONDITIONAL_JUMP`
<a id="insn-00abd4b8"></a> `00abd4b8` | `a0 82 5d f8` | ldur x0,[x21, #-0x28] | `FALL_THROUGH`
<a id="insn-00abd4bc"></a> `00abd4bc` | `80 ff ff b4` | cbz x0,0x00abd4ac | `CONDITIONAL_JUMP`
<a id="insn-00abd4c0"></a> `00abd4c0` | `a0 02 1e f8` | stur x0,[x21, #-0x20] | `FALL_THROUGH`
<a id="insn-00abd4c4"></a> `00abd4c4` | `8f 7d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd4c8"></a> `00abd4c8` | `f9 ff ff 17` | b 0x00abd4ac | `UNCONDITIONAL_JUMP`
<a id="insn-00abd4cc"></a> `00abd4cc` | `1f 0d 00 f1` | cmp x8,#0x3 | `FALL_THROUGH`
<a id="insn-00abd4d0"></a> `00abd4d0` | `c0 d5 ff 54` | b.eq 0x00abcf88 | `CONDITIONAL_JUMP`
<a id="insn-00abd4d4"></a> `00abd4d4` | `1f 19 00 f1` | cmp x8,#0x6 | `FALL_THROUGH`
<a id="insn-00abd4d8"></a> `00abd4d8` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abd4dc"></a> `00abd4dc` | `28 02 00 54` | b.hi 0x00abd520 | `CONDITIONAL_JUMP`
<a id="insn-00abd4e0"></a> `00abd4e0` | `48 04 80 52` | mov w8,#0x22 | `FALL_THROUGH`
<a id="insn-00abd4e4"></a> `00abd4e4` | `c9 0e 80 52` | mov w9,#0x76 | `FALL_THROUGH`
<a id="insn-00abd4e8"></a> `00abd4e8` | `ff 6b 01 39` | strb wzr,[sp, #0x5a] | `FALL_THROUGH`
<a id="insn-00abd4ec"></a> `00abd4ec` | `e8 23 01 39` | strb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abd4f0"></a> `00abd4f0` | `28 bf ff 90` | adrp x8,0x2a1000 | `FALL_THROUGH`
<a id="insn-00abd4f4"></a> `00abd4f4` | `08 d5 18 91` | add x8,x8,#0x635 | `FALL_THROUGH`
<a id="insn-00abd4f8"></a> `00abd4f8` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00abd4fc"></a> `00abd4fc` | `e8 0f 40 f9` | ldr x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00abd500"></a> `00abd500` | `09 41 00 39` | strb w9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00abd504"></a> `00abd504` | `00 01 80 3d` | str q0,[x8] | `FALL_THROUGH`
<a id="insn-00abd508"></a> `00abd508` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd50c"></a> `00abd50c` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abd510"></a> `00abd510` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abd514"></a> `00abd514` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abd518"></a> `00abd518` | `01 62 01 94` | bl 0x00b15d1c | `UNCONDITIONAL_CALL`
<a id="insn-00abd51c"></a> `00abd51c` | `b0 fe ff 17` | b 0x00abcfdc | `UNCONDITIONAL_JUMP`
<a id="insn-00abd520"></a> `00abd520` | `09 05 80 52` | mov w9,#0x28 | `FALL_THROUGH`
<a id="insn-00abd524"></a> `00abd524` | `ca 65 8c 52` | mov w10,#0x632e | `FALL_THROUGH`
<a id="insn-00abd528"></a> `00abd528` | `02 1d 00 51` | sub w2,w8,#0x7 | `FALL_THROUGH`
<a id="insn-00abd52c"></a> `00abd52c` | `e9 c3 00 39` | strb w9,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd530"></a> `00abd530` | `29 c0 ff b0` | adrp x9,0x2c2000 | `FALL_THROUGH`
<a id="insn-00abd534"></a> `00abd534` | `29 09 1c 91` | add x9,x9,#0x702 | `FALL_THROUGH`
<a id="insn-00abd538"></a> `00abd538` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abd53c"></a> `00abd53c` | `e9 0b 40 f9` | ldr x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abd540"></a> `00abd540` | `6a ce ae 72` | movk w10,#0x7673, LSL #16 | `FALL_THROUGH`
<a id="insn-00abd544"></a> `00abd544` | `ff 17 01 39` | strb wzr,[sp, #0x45] | `FALL_THROUGH`
<a id="insn-00abd548"></a> `00abd548` | `2a 11 00 b9` | str w10,[x9, #0x10] | `FALL_THROUGH`
<a id="insn-00abd54c"></a> `00abd54c` | `20 01 80 3d` | str q0,[x9] | `FALL_THROUGH`
<a id="insn-00abd550"></a> `00abd550` | `e8 23 01 91` | add x8,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abd554"></a> `00abd554` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00abd558"></a> `00abd558` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00abd55c"></a> `00abd55c` | `ce 33 e6 97` | bl 0x0044a494 | `UNCONDITIONAL_CALL`
<a id="insn-00abd560"></a> `00abd560` | `e0 e3 01 91` | add x0,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd564"></a> `00abd564` | `e1 23 01 91` | add x1,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00abd568"></a> `00abd568` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00abd56c"></a> `00abd56c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00abd570"></a> `00abd570` | `eb 61 01 94` | bl 0x00b15d1c | `UNCONDITIONAL_CALL`
<a id="insn-00abd574"></a> `00abd574` | `e8 23 41 39` | ldrb w8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abd578"></a> `00abd578` | `68 00 00 36` | tbz w8,#0x0,0x00abd584 | `CONDITIONAL_JUMP`
<a id="insn-00abd57c"></a> `00abd57c` | `e0 2f 40 f9` | ldr x0,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00abd580"></a> `00abd580` | `60 7d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd584"></a> `00abd584` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd588"></a> `00abd588` | `28 d3 07 36` | tbz w8,#0x0,0x00abcfec | `CONDITIONAL_JUMP`
<a id="insn-00abd58c"></a> `00abd58c` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abd590"></a> `00abd590` | `96 fe ff 17` | b 0x00abcfe8 | `UNCONDITIONAL_JUMP`
<a id="insn-00abd594"></a> `00abd594` | `08 5e f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00abd598"></a> `00abd598` | `e8 03 80 52` | mov w8,#0x1f | `FALL_THROUGH`
<a id="insn-00abd59c"></a> `00abd59c` | `08 1c 34 b9` | str w8,[x0, #0x341c] | `FALL_THROUGH`
<a id="insn-00abd5a0"></a> `00abd5a0` | `08 0f 00 d0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00abd5a4"></a> `00abd5a4` | `15 0f 00 d0` | adrp x21,0xc9f000 | `FALL_THROUGH`
<a id="insn-00abd5a8"></a> `00abd5a8` | `f3 e3 01 91` | add x19,sp,#0x78 | `FALL_THROUGH`
<a id="insn-00abd5ac"></a> `00abd5ac` | `08 01 46 f9` | ldr x8,[x8, #0xc00] | `FALL_THROUGH`
<a id="insn-00abd5b0"></a> `00abd5b0` | `b5 06 46 f9` | ldr x21,[x21, #0xc08] | `FALL_THROUGH`
<a id="insn-00abd5b4"></a> `00abd5b4` | `74 22 01 91` | add x20,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00abd5b8"></a> `00abd5b8` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-00abd5bc"></a> `00abd5bc` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abd5c0"></a> `00abd5c0` | `e8 3f 00 f9` | str x8,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00abd5c4"></a> `00abd5c4` | `e9 63 00 f9` | str x9,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00abd5c8"></a> `00abd5c8` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00abd5cc"></a> `00abd5cc` | `a9 0e 40 f9` | ldr x9,[x21, #0x18] | `FALL_THROUGH`
<a id="insn-00abd5d0"></a> `00abd5d0` | `89 6a 28 f8` | str x9,[x20, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00abd5d4"></a> `00abd5d4` | `08 0f 00 d0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00abd5d8"></a> `00abd5d8` | `08 09 46 f9` | ldr x8,[x8, #0xc10] | `FALL_THROUGH`
<a id="insn-00abd5dc"></a> `00abd5dc` | `e9 23 44 39` | ldrb w9,[sp, #0x108] | `FALL_THROUGH`
<a id="insn-00abd5e0"></a> `00abd5e0` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00abd5e4"></a> `00abd5e4` | `e8 67 00 f9` | str x8,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00abd5e8"></a> `00abd5e8` | `69 00 00 36` | tbz w9,#0x0,0x00abd5f4 | `CONDITIONAL_JUMP`
<a id="insn-00abd5ec"></a> `00abd5ec` | `e0 8f 40 f9` | ldr x0,[sp, #0x118] | `FALL_THROUGH`
<a id="insn-00abd5f0"></a> `00abd5f0` | `44 7d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd5f4"></a> `00abd5f4` | `60 42 01 91` | add x0,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00abd5f8"></a> `00abd5f8` | `7e 7d 06 94` | bl 0x00c5cbf0 | `UNCONDITIONAL_CALL`
<a id="insn-00abd5fc"></a> `00abd5fc` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00abd600"></a> `00abd600` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abd604"></a> `00abd604` | `7f 7d 06 94` | bl 0x00c5cc00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd608"></a> `00abd608` | `60 e2 02 91` | add x0,x19,#0xb8 | `FALL_THROUGH`
<a id="insn-00abd60c"></a> `00abd60c` | `81 7d 06 94` | bl 0x00c5cc10 | `UNCONDITIONAL_CALL`
<a id="insn-00abd610"></a> `00abd610` | `e8 63 42 39` | ldrb w8,[sp, #0x98] | `FALL_THROUGH`
<a id="insn-00abd614"></a> `00abd614` | `f3 07 40 b9` | ldr w19,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00abd618"></a> `00abd618` | `68 00 00 36` | tbz w8,#0x0,0x00abd624 | `CONDITIONAL_JUMP`
<a id="insn-00abd61c"></a> `00abd61c` | `e0 57 40 f9` | ldr x0,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00abd620"></a> `00abd620` | `38 7d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd624"></a> `00abd624` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abd628"></a> `00abd628` | `60 00 00 b4` | cbz x0,0x00abd634 | `CONDITIONAL_JUMP`
<a id="insn-00abd62c"></a> `00abd62c` | `e0 47 00 f9` | str x0,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00abd630"></a> `00abd630` | `34 7d 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abd634"></a> `00abd634` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abd638"></a> `00abd638` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abd63c"></a> `00abd63c` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abd640"></a> `00abd640` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abd644"></a> `00abd644` | `e1 08 00 54` | b.ne 0x00abd760 | `CONDITIONAL_JUMP`
<a id="insn-00abd648"></a> `00abd648` | `60 02 00 12` | and w0,w19,#0x1 | `FALL_THROUGH`
<a id="insn-00abd64c"></a> `00abd64c` | `ff 83 07 91` | add sp,sp,#0x1e0 | `FALL_THROUGH`
<a id="insn-00abd650"></a> `00abd650` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abd654"></a> `00abd654` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abd658"></a> `00abd658` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abd65c"></a> `00abd65c` | `fa 67 42 a9` | ldp x26,x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abd660"></a> `00abd660` | `fc 6f 41 a9` | ldp x28,x27,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abd664"></a> `00abd664` | `fd 7b c6 a8` | ldp x29,x30,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00abd668"></a> `00abd668` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abd66c"></a> `00abd66c` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abd670"></a> `00abd670` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abd674"></a> `00abd674` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abd678"></a> `00abd678` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abd67c"></a> `00abd67c` | `21 07 00 54` | b.ne 0x00abd760 | `CONDITIONAL_JUMP`
<a id="insn-00abd680"></a> `00abd680` | `40 23 00 91` | add x0,x26,#0x8 | `FALL_THROUGH`
<a id="insn-00abd684"></a> `00abd684` | `d7 d5 e6 97` | bl 0x00472de0 | `CALL_TERMINATOR`
<a id="insn-00abd688"></a> `00abd688` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abd68c"></a> `00abd68c` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00abd690"></a> `00abd690` | `a9 03 5f f8` | ldur x9,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00abd694"></a> `00abd694` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abd698"></a> `00abd698` | `41 06 00 54` | b.ne 0x00abd760 | `CONDITIONAL_JUMP`
<a id="insn-00abd69c"></a> `00abd69c` | `71 17 e6 97` | bl 0x00443460 | `CALL_TERMINATOR`
<a id="insn-00abd760"></a> `00abd760` | `f4 7c 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abcec8`](#insn-00abcec8) 範囲 `[['00abcec8', '00abcef3']]`
  - `FALL_THROUGH` [`00abcef0`](#insn-00abcef0) → [`00abcef4`](#insn-00abcef4)
- ブロック [`00abcef4`](#insn-00abcef4) 範囲 `[['00abcef4', '00abcefb']]`
  - `FALL_THROUGH` [`00abcef8`](#insn-00abcef8) → [`00abcefc`](#insn-00abcefc)
- ブロック [`00abcefc`](#insn-00abcefc) 範囲 `[['00abcefc', '00abcf47']]`
  - `CONDITIONAL_JUMP` [`00abcf44`](#insn-00abcf44) → [`00abcf50`](#insn-00abcf50)
  - `FALL_THROUGH` [`00abcf44`](#insn-00abcf44) → [`00abcf48`](#insn-00abcf48)
- ブロック [`00abcf48`](#insn-00abcf48) 範囲 `[['00abcf48', '00abcf4f']]`
  - `FALL_THROUGH` [`00abcf4c`](#insn-00abcf4c) → [`00abcf50`](#insn-00abcf50)
- ブロック [`00abcf50`](#insn-00abcf50) 範囲 `[['00abcf50', '00abcf57']]`
  - `CONDITIONAL_JUMP` [`00abcf54`](#insn-00abcf54) → [`00abd594`](#insn-00abd594)
  - `FALL_THROUGH` [`00abcf54`](#insn-00abcf54) → [`00abcf58`](#insn-00abcf58)
- ブロック [`00abcf58`](#insn-00abcf58) 範囲 `[['00abcf58', '00abcf77']]`
  - `UNCONDITIONAL_JUMP` [`00abcf74`](#insn-00abcf74) → [`00abcf94`](#insn-00abcf94)
- ブロック [`00abcf78`](#insn-00abcf78) 範囲 `[['00abcf78', '00abcf7b']]`
  - `FALL_THROUGH` [`00abcf78`](#insn-00abcf78) → [`00abcf7c`](#insn-00abcf7c)
- ブロック [`00abcf7c`](#insn-00abcf7c) 範囲 `[['00abcf7c', '00abcf83']]`
  - `FALL_THROUGH` [`00abcf80`](#insn-00abcf80) → [`00abcf84`](#insn-00abcf84)
- ブロック [`00abcf84`](#insn-00abcf84) 範囲 `[['00abcf84', '00abcf87']]`
  - `FALL_THROUGH` [`00abcf84`](#insn-00abcf84) → [`00abcf88`](#insn-00abcf88)
- ブロック [`00abcf88`](#insn-00abcf88) 範囲 `[['00abcf88', '00abcf93']]`
  - `CONDITIONAL_JUMP` [`00abcf90`](#insn-00abcf90) → [`00abd5a0`](#insn-00abd5a0)
  - `FALL_THROUGH` [`00abcf90`](#insn-00abcf90) → [`00abcf94`](#insn-00abcf94)
- ブロック [`00abcf94`](#insn-00abcf94) 範囲 `[['00abcf94', '00abcf9b']]`
  - `CONDITIONAL_JUMP` [`00abcf98`](#insn-00abcf98) → [`00abd4cc`](#insn-00abd4cc)
  - `FALL_THROUGH` [`00abcf98`](#insn-00abcf98) → [`00abcf9c`](#insn-00abcf9c)
- ブロック [`00abcf9c`](#insn-00abcf9c) 範囲 `[['00abcf9c', '00abcfbb']]`
  - `FALL_THROUGH` [`00abcfb8`](#insn-00abcfb8) → [`00abcfbc`](#insn-00abcfbc)
- ブロック [`00abcfbc`](#insn-00abcfbc) 範囲 `[['00abcfbc', '00abcfbf']]`
  - `FALL_THROUGH` [`00abcfbc`](#insn-00abcfbc) → [`00abcfc0`](#insn-00abcfc0)
- ブロック [`00abcfc0`](#insn-00abcfc0) 範囲 `[['00abcfc0', '00abcfd7']]`
  - `FALL_THROUGH` [`00abcfd4`](#insn-00abcfd4) → [`00abcfd8`](#insn-00abcfd8)
- ブロック [`00abcfd8`](#insn-00abcfd8) 範囲 `[['00abcfd8', '00abcfdb']]`
  - `FALL_THROUGH` [`00abcfd8`](#insn-00abcfd8) → [`00abcfdc`](#insn-00abcfdc)
- ブロック [`00abcfdc`](#insn-00abcfdc) 範囲 `[['00abcfdc', '00abcfe3']]`
  - `CONDITIONAL_JUMP` [`00abcfe0`](#insn-00abcfe0) → [`00abcfec`](#insn-00abcfec)
  - `FALL_THROUGH` [`00abcfe0`](#insn-00abcfe0) → [`00abcfe4`](#insn-00abcfe4)
- ブロック [`00abcfe4`](#insn-00abcfe4) 範囲 `[['00abcfe4', '00abcfe7']]`
  - `FALL_THROUGH` [`00abcfe4`](#insn-00abcfe4) → [`00abcfe8`](#insn-00abcfe8)
- ブロック [`00abcfe8`](#insn-00abcfe8) 範囲 `[['00abcfe8', '00abcfeb']]`
  - `FALL_THROUGH` [`00abcfe8`](#insn-00abcfe8) → [`00abcfec`](#insn-00abcfec)
- ブロック [`00abcfec`](#insn-00abcfec) 範囲 `[['00abcfec', '00abcffb']]`
  - `UNCONDITIONAL_JUMP` [`00abcff8`](#insn-00abcff8) → [`00abd03c`](#insn-00abd03c)
- ブロック [`00abcffc`](#insn-00abcffc) 範囲 `[['00abcffc', '00abcfff']]`
  - `FALL_THROUGH` [`00abcffc`](#insn-00abcffc) → [`00abd000`](#insn-00abd000)
- ブロック [`00abd000`](#insn-00abd000) 範囲 `[['00abd000', '00abd033']]`
  - `FALL_THROUGH` [`00abd030`](#insn-00abd030) → [`00abd034`](#insn-00abd034)
- ブロック [`00abd034`](#insn-00abd034) 範囲 `[['00abd034', '00abd03b']]`
  - `CONDITIONAL_JUMP` [`00abd038`](#insn-00abd038) → [`00abd078`](#insn-00abd078)
  - `FALL_THROUGH` [`00abd038`](#insn-00abd038) → [`00abd03c`](#insn-00abd03c)
- ブロック [`00abd03c`](#insn-00abd03c) 範囲 `[['00abd03c', '00abd04f']]`
  - `CONDITIONAL_JUMP` [`00abd04c`](#insn-00abd04c) → [`00abcffc`](#insn-00abcffc)
  - `FALL_THROUGH` [`00abd04c`](#insn-00abd04c) → [`00abd050`](#insn-00abd050)
- ブロック [`00abd050`](#insn-00abd050) 範囲 `[['00abd050', '00abd06b']]`
  - `CONDITIONAL_JUMP` [`00abd068`](#insn-00abd068) → [`00abd034`](#insn-00abd034)
  - `FALL_THROUGH` [`00abd068`](#insn-00abd068) → [`00abd06c`](#insn-00abd06c)
- ブロック [`00abd06c`](#insn-00abd06c) 範囲 `[['00abd06c', '00abd077']]`
  - `UNCONDITIONAL_JUMP` [`00abd074`](#insn-00abd074) → [`00abd034`](#insn-00abd034)
- ブロック [`00abd078`](#insn-00abd078) 範囲 `[['00abd078', '00abd147']]`
  - `FALL_THROUGH` [`00abd144`](#insn-00abd144) → [`00abd148`](#insn-00abd148)
- ブロック [`00abd148`](#insn-00abd148) 範囲 `[['00abd148', '00abd193']]`
  - `FALL_THROUGH` [`00abd190`](#insn-00abd190) → [`00abd194`](#insn-00abd194)
- ブロック [`00abd194`](#insn-00abd194) 範囲 `[['00abd194', '00abd1b3']]`
  - `UNCONDITIONAL_JUMP` [`00abd1b0`](#insn-00abd1b0) → [`00abd1c4`](#insn-00abd1c4)
- ブロック [`00abd1b4`](#insn-00abd1b4) 範囲 `[['00abd1b4', '00abd1bf']]`
  - `FALL_THROUGH` [`00abd1bc`](#insn-00abd1bc) → [`00abd1c0`](#insn-00abd1c0)
- ブロック [`00abd1c0`](#insn-00abd1c0) 範囲 `[['00abd1c0', '00abd1c3']]`
  - `CONDITIONAL_JUMP` [`00abd1c0`](#insn-00abd1c0) → [`00abd2b8`](#insn-00abd2b8)
  - `FALL_THROUGH` [`00abd1c0`](#insn-00abd1c0) → [`00abd1c4`](#insn-00abd1c4)
- ブロック [`00abd1c4`](#insn-00abd1c4) 範囲 `[['00abd1c4', '00abd1c7']]`
  - `FALL_THROUGH` [`00abd1c4`](#insn-00abd1c4) → [`00abd1c8`](#insn-00abd1c8)
- ブロック [`00abd1c8`](#insn-00abd1c8) 範囲 `[['00abd1c8', '00abd1d7']]`
  - `UNCONDITIONAL_JUMP` [`00abd1d4`](#insn-00abd1d4) → [`00abd204`](#insn-00abd204)
- ブロック [`00abd1d8`](#insn-00abd1d8) 範囲 `[['00abd1d8', '00abd1db']]`
  - `FALL_THROUGH` [`00abd1d8`](#insn-00abd1d8) → [`00abd1dc`](#insn-00abd1dc)
- ブロック [`00abd1dc`](#insn-00abd1dc) 範囲 `[['00abd1dc', '00abd1ef']]`
  - `FALL_THROUGH` [`00abd1ec`](#insn-00abd1ec) → [`00abd1f0`](#insn-00abd1f0)
- ブロック [`00abd1f0`](#insn-00abd1f0) 範囲 `[['00abd1f0', '00abd203']]`
  - `CONDITIONAL_JUMP` [`00abd200`](#insn-00abd200) → [`00abd1b4`](#insn-00abd1b4)
  - `FALL_THROUGH` [`00abd200`](#insn-00abd200) → [`00abd204`](#insn-00abd204)
- ブロック [`00abd204`](#insn-00abd204) 範囲 `[['00abd204', '00abd207']]`
  - `FALL_THROUGH` [`00abd204`](#insn-00abd204) → [`00abd208`](#insn-00abd208)
- ブロック [`00abd208`](#insn-00abd208) 範囲 `[['00abd208', '00abd21f']]`
  - `CONDITIONAL_JUMP` [`00abd21c`](#insn-00abd21c) → [`00abd1d8`](#insn-00abd1d8)
  - `FALL_THROUGH` [`00abd21c`](#insn-00abd21c) → [`00abd220`](#insn-00abd220)
- ブロック [`00abd220`](#insn-00abd220) 範囲 `[['00abd220', '00abd237']]`
  - `CONDITIONAL_JUMP` [`00abd234`](#insn-00abd234) → [`00abd66c`](#insn-00abd66c)
  - `FALL_THROUGH` [`00abd234`](#insn-00abd234) → [`00abd238`](#insn-00abd238)
- ブロック [`00abd238`](#insn-00abd238) 範囲 `[['00abd238', '00abd24f']]`
  - `FALL_THROUGH` [`00abd24c`](#insn-00abd24c) → [`00abd250`](#insn-00abd250)
- ブロック [`00abd250`](#insn-00abd250) 範囲 `[['00abd250', '00abd25b']]`
  - `CONDITIONAL_JUMP` [`00abd258`](#insn-00abd258) → [`00abd280`](#insn-00abd280)
  - `FALL_THROUGH` [`00abd258`](#insn-00abd258) → [`00abd25c`](#insn-00abd25c)
- ブロック [`00abd25c`](#insn-00abd25c) 範囲 `[['00abd25c', '00abd263']]`
  - `CONDITIONAL_JUMP` [`00abd260`](#insn-00abd260) → [`00abd688`](#insn-00abd688)
  - `FALL_THROUGH` [`00abd260`](#insn-00abd260) → [`00abd264`](#insn-00abd264)
- ブロック [`00abd264`](#insn-00abd264) 範囲 `[['00abd264', '00abd27f']]`
  - `UNCONDITIONAL_JUMP` [`00abd27c`](#insn-00abd27c) → [`00abd284`](#insn-00abd284)
- ブロック [`00abd280`](#insn-00abd280) 範囲 `[['00abd280', '00abd283']]`
  - `FALL_THROUGH` [`00abd280`](#insn-00abd280) → [`00abd284`](#insn-00abd284)
- ブロック [`00abd284`](#insn-00abd284) 範囲 `[['00abd284', '00abd2ab']]`
  - `CONDITIONAL_JUMP` [`00abd2a8`](#insn-00abd2a8) → [`00abd1dc`](#insn-00abd1dc)
  - `FALL_THROUGH` [`00abd2a8`](#insn-00abd2a8) → [`00abd2ac`](#insn-00abd2ac)
- ブロック [`00abd2ac`](#insn-00abd2ac) 範囲 `[['00abd2ac', '00abd2b7']]`
  - `UNCONDITIONAL_JUMP` [`00abd2b4`](#insn-00abd2b4) → [`00abd1dc`](#insn-00abd1dc)
- ブロック [`00abd2b8`](#insn-00abd2b8) 範囲 `[['00abd2b8', '00abd327']]`
  - `FALL_THROUGH` [`00abd324`](#insn-00abd324) → [`00abd328`](#insn-00abd328)
- ブロック [`00abd328`](#insn-00abd328) 範囲 `[['00abd328', '00abd38b']]`
  - `FALL_THROUGH` [`00abd388`](#insn-00abd388) → [`00abd38c`](#insn-00abd38c)
- ブロック [`00abd38c`](#insn-00abd38c) 範囲 `[['00abd38c', '00abd393']]`
  - `FALL_THROUGH` [`00abd390`](#insn-00abd390) → [`00abd394`](#insn-00abd394)
- ブロック [`00abd394`](#insn-00abd394) 範囲 `[['00abd394', '00abd3a3']]`
  - `FALL_THROUGH` [`00abd3a0`](#insn-00abd3a0) → [`00abd3a4`](#insn-00abd3a4)
- ブロック [`00abd3a4`](#insn-00abd3a4) 範囲 `[['00abd3a4', '00abd3cf']]`
  - `FALL_THROUGH` [`00abd3cc`](#insn-00abd3cc) → [`00abd3d0`](#insn-00abd3d0)
- ブロック [`00abd3d0`](#insn-00abd3d0) 範囲 `[['00abd3d0', '00abd3db']]`
  - `FALL_THROUGH` [`00abd3d8`](#insn-00abd3d8) → [`00abd3dc`](#insn-00abd3dc)
- ブロック [`00abd3dc`](#insn-00abd3dc) 範囲 `[['00abd3dc', '00abd3ef']]`
  - `FALL_THROUGH` [`00abd3ec`](#insn-00abd3ec) → [`00abd3f0`](#insn-00abd3f0)
- ブロック [`00abd3f0`](#insn-00abd3f0) 範囲 `[['00abd3f0', '00abd3ff']]`
  - `FALL_THROUGH` [`00abd3fc`](#insn-00abd3fc) → [`00abd400`](#insn-00abd400)
- ブロック [`00abd400`](#insn-00abd400) 範囲 `[['00abd400', '00abd447']]`
  - `FALL_THROUGH` [`00abd444`](#insn-00abd444) → [`00abd448`](#insn-00abd448)
- ブロック [`00abd448`](#insn-00abd448) 範囲 `[['00abd448', '00abd453']]`
  - `CONDITIONAL_JUMP` [`00abd450`](#insn-00abd450) → [`00abd3f0`](#insn-00abd3f0)
  - `FALL_THROUGH` [`00abd450`](#insn-00abd450) → [`00abd454`](#insn-00abd454)
- ブロック [`00abd454`](#insn-00abd454) 範囲 `[['00abd454', '00abd46b']]`
  - `CONDITIONAL_JUMP` [`00abd468`](#insn-00abd468) → [`00abd488`](#insn-00abd488)
  - `FALL_THROUGH` [`00abd468`](#insn-00abd468) → [`00abd46c`](#insn-00abd46c)
- ブロック [`00abd46c`](#insn-00abd46c) 範囲 `[['00abd46c', '00abd487']]`
  - `FALL_THROUGH` [`00abd484`](#insn-00abd484) → [`00abd488`](#insn-00abd488)
- ブロック [`00abd488`](#insn-00abd488) 範囲 `[['00abd488', '00abd497']]`
  - `CONDITIONAL_JUMP` [`00abd494`](#insn-00abd494) → [`00abcf84`](#insn-00abcf84)
  - `FALL_THROUGH` [`00abd494`](#insn-00abd494) → [`00abd498`](#insn-00abd498)
- ブロック [`00abd498`](#insn-00abd498) 範囲 `[['00abd498', '00abd4a7']]`
  - `CONDITIONAL_JUMP` [`00abd4a4`](#insn-00abd4a4) → [`00abd4b8`](#insn-00abd4b8)
  - `FALL_THROUGH` [`00abd4a4`](#insn-00abd4a4) → [`00abd4a8`](#insn-00abd4a8)
- ブロック [`00abd4a8`](#insn-00abd4a8) 範囲 `[['00abd4a8', '00abd4ab']]`
  - `UNCONDITIONAL_JUMP` [`00abd4a8`](#insn-00abd4a8) → [`00abcf7c`](#insn-00abcf7c)
- ブロック [`00abd4ac`](#insn-00abd4ac) 範囲 `[['00abd4ac', '00abd4b7']]`
  - `CONDITIONAL_JUMP` [`00abd4b4`](#insn-00abd4b4) → [`00abcf78`](#insn-00abcf78)
  - `FALL_THROUGH` [`00abd4b4`](#insn-00abd4b4) → [`00abd4b8`](#insn-00abd4b8)
- ブロック [`00abd4b8`](#insn-00abd4b8) 範囲 `[['00abd4b8', '00abd4bf']]`
  - `CONDITIONAL_JUMP` [`00abd4bc`](#insn-00abd4bc) → [`00abd4ac`](#insn-00abd4ac)
  - `FALL_THROUGH` [`00abd4bc`](#insn-00abd4bc) → [`00abd4c0`](#insn-00abd4c0)
- ブロック [`00abd4c0`](#insn-00abd4c0) 範囲 `[['00abd4c0', '00abd4cb']]`
  - `UNCONDITIONAL_JUMP` [`00abd4c8`](#insn-00abd4c8) → [`00abd4ac`](#insn-00abd4ac)
- ブロック [`00abd4cc`](#insn-00abd4cc) 範囲 `[['00abd4cc', '00abd4d3']]`
  - `CONDITIONAL_JUMP` [`00abd4d0`](#insn-00abd4d0) → [`00abcf88`](#insn-00abcf88)
  - `FALL_THROUGH` [`00abd4d0`](#insn-00abd4d0) → [`00abd4d4`](#insn-00abd4d4)
- ブロック [`00abd4d4`](#insn-00abd4d4) 範囲 `[['00abd4d4', '00abd4df']]`
  - `CONDITIONAL_JUMP` [`00abd4dc`](#insn-00abd4dc) → [`00abd520`](#insn-00abd520)
  - `FALL_THROUGH` [`00abd4dc`](#insn-00abd4dc) → [`00abd4e0`](#insn-00abd4e0)
- ブロック [`00abd4e0`](#insn-00abd4e0) 範囲 `[['00abd4e0', '00abd51f']]`
  - `UNCONDITIONAL_JUMP` [`00abd51c`](#insn-00abd51c) → [`00abcfdc`](#insn-00abcfdc)
- ブロック [`00abd520`](#insn-00abd520) 範囲 `[['00abd520', '00abd573']]`
  - `FALL_THROUGH` [`00abd570`](#insn-00abd570) → [`00abd574`](#insn-00abd574)
- ブロック [`00abd574`](#insn-00abd574) 範囲 `[['00abd574', '00abd577']]`
  - `FALL_THROUGH` [`00abd574`](#insn-00abd574) → [`00abd578`](#insn-00abd578)
- ブロック [`00abd578`](#insn-00abd578) 範囲 `[['00abd578', '00abd57b']]`
  - `CONDITIONAL_JUMP` [`00abd578`](#insn-00abd578) → [`00abd584`](#insn-00abd584)
  - `FALL_THROUGH` [`00abd578`](#insn-00abd578) → [`00abd57c`](#insn-00abd57c)
- ブロック [`00abd57c`](#insn-00abd57c) 範囲 `[['00abd57c', '00abd583']]`
  - `FALL_THROUGH` [`00abd580`](#insn-00abd580) → [`00abd584`](#insn-00abd584)
- ブロック [`00abd584`](#insn-00abd584) 範囲 `[['00abd584', '00abd58b']]`
  - `CONDITIONAL_JUMP` [`00abd588`](#insn-00abd588) → [`00abcfec`](#insn-00abcfec)
  - `FALL_THROUGH` [`00abd588`](#insn-00abd588) → [`00abd58c`](#insn-00abd58c)
- ブロック [`00abd58c`](#insn-00abd58c) 範囲 `[['00abd58c', '00abd58f']]`
  - `FALL_THROUGH` [`00abd58c`](#insn-00abd58c) → [`00abd590`](#insn-00abd590)
- ブロック [`00abd590`](#insn-00abd590) 範囲 `[['00abd590', '00abd593']]`
  - `UNCONDITIONAL_JUMP` [`00abd590`](#insn-00abd590) → [`00abcfe8`](#insn-00abcfe8)
- ブロック [`00abd594`](#insn-00abd594) 範囲 `[['00abd594', '00abd59f']]`
  - `FALL_THROUGH` [`00abd59c`](#insn-00abd59c) → [`00abd5a0`](#insn-00abd5a0)
- ブロック [`00abd5a0`](#insn-00abd5a0) 範囲 `[['00abd5a0', '00abd5b7']]`
  - `FALL_THROUGH` [`00abd5b4`](#insn-00abd5b4) → [`00abd5b8`](#insn-00abd5b8)
- ブロック [`00abd5b8`](#insn-00abd5b8) 範囲 `[['00abd5b8', '00abd5bb']]`
  - `FALL_THROUGH` [`00abd5b8`](#insn-00abd5b8) → [`00abd5bc`](#insn-00abd5bc)
- ブロック [`00abd5bc`](#insn-00abd5bc) 範囲 `[['00abd5bc', '00abd5cb']]`
  - `FALL_THROUGH` [`00abd5c8`](#insn-00abd5c8) → [`00abd5cc`](#insn-00abd5cc)
- ブロック [`00abd5cc`](#insn-00abd5cc) 範囲 `[['00abd5cc', '00abd5cf']]`
  - `FALL_THROUGH` [`00abd5cc`](#insn-00abd5cc) → [`00abd5d0`](#insn-00abd5d0)
- ブロック [`00abd5d0`](#insn-00abd5d0) 範囲 `[['00abd5d0', '00abd5df']]`
  - `FALL_THROUGH` [`00abd5dc`](#insn-00abd5dc) → [`00abd5e0`](#insn-00abd5e0)
- ブロック [`00abd5e0`](#insn-00abd5e0) 範囲 `[['00abd5e0', '00abd5eb']]`
  - `CONDITIONAL_JUMP` [`00abd5e8`](#insn-00abd5e8) → [`00abd5f4`](#insn-00abd5f4)
  - `FALL_THROUGH` [`00abd5e8`](#insn-00abd5e8) → [`00abd5ec`](#insn-00abd5ec)
- ブロック [`00abd5ec`](#insn-00abd5ec) 範囲 `[['00abd5ec', '00abd5f3']]`
  - `FALL_THROUGH` [`00abd5f0`](#insn-00abd5f0) → [`00abd5f4`](#insn-00abd5f4)
- ブロック [`00abd5f4`](#insn-00abd5f4) 範囲 `[['00abd5f4', '00abd61b']]`
  - `CONDITIONAL_JUMP` [`00abd618`](#insn-00abd618) → [`00abd624`](#insn-00abd624)
  - `FALL_THROUGH` [`00abd618`](#insn-00abd618) → [`00abd61c`](#insn-00abd61c)
- ブロック [`00abd61c`](#insn-00abd61c) 範囲 `[['00abd61c', '00abd623']]`
  - `FALL_THROUGH` [`00abd620`](#insn-00abd620) → [`00abd624`](#insn-00abd624)
- ブロック [`00abd624`](#insn-00abd624) 範囲 `[['00abd624', '00abd62b']]`
  - `CONDITIONAL_JUMP` [`00abd628`](#insn-00abd628) → [`00abd634`](#insn-00abd634)
  - `FALL_THROUGH` [`00abd628`](#insn-00abd628) → [`00abd62c`](#insn-00abd62c)
- ブロック [`00abd62c`](#insn-00abd62c) 範囲 `[['00abd62c', '00abd633']]`
  - `FALL_THROUGH` [`00abd630`](#insn-00abd630) → [`00abd634`](#insn-00abd634)
- ブロック [`00abd634`](#insn-00abd634) 範囲 `[['00abd634', '00abd647']]`
  - `CONDITIONAL_JUMP` [`00abd644`](#insn-00abd644) → [`00abd760`](#insn-00abd760)
  - `FALL_THROUGH` [`00abd644`](#insn-00abd644) → [`00abd648`](#insn-00abd648)
- ブロック [`00abd648`](#insn-00abd648) 範囲 `[['00abd648', '00abd65b']]`
  - `FALL_THROUGH` [`00abd658`](#insn-00abd658) → [`00abd65c`](#insn-00abd65c)
- ブロック [`00abd65c`](#insn-00abd65c) 範囲 `[['00abd65c', '00abd66b']]`
- ブロック [`00abd66c`](#insn-00abd66c) 範囲 `[['00abd66c', '00abd67f']]`
  - `CONDITIONAL_JUMP` [`00abd67c`](#insn-00abd67c) → [`00abd760`](#insn-00abd760)
  - `FALL_THROUGH` [`00abd67c`](#insn-00abd67c) → [`00abd680`](#insn-00abd680)
- ブロック [`00abd680`](#insn-00abd680) 範囲 `[['00abd680', '00abd687']]`
- ブロック [`00abd688`](#insn-00abd688) 範囲 `[['00abd688', '00abd69b']]`
  - `CONDITIONAL_JUMP` [`00abd698`](#insn-00abd698) → [`00abd760`](#insn-00abd760)
  - `FALL_THROUGH` [`00abd698`](#insn-00abd698) → [`00abd69c`](#insn-00abd69c)
- ブロック [`00abd69c`](#insn-00abd69c) 範囲 `[['00abd69c', '00abd69f']]`
- ブロック [`00abd760`](#insn-00abd760) 範囲 `[['00abd760', '00abd763']]`

## 命令位置別の参照

- [`00abcec8`](#insn-00abcec8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcecc`](#insn-00abcecc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abced0`](#insn-00abced0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abced4`](#insn-00abced4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abced8`](#insn-00abced8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcedc`](#insn-00abcedc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcee8`](#insn-00abcee8) → `Stack[-0x220]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcef4`](#insn-00abcef4) → `Stack[-0x238]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcefc`](#insn-00abcefc) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf00`](#insn-00abcf00) → [`0048a3c0`](../0048a/0048a3c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a3c0` · 推定シンボル `None` · 推定型 `None`
- [`00abcf0c`](#insn-00abcf0c) → `00c69988`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abcf0c`](#insn-00abcf0c) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf10`](#insn-00abcf10) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abcf1c`](#insn-00abcf1c) → `00ca0660`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abcf20`](#insn-00abcf20) → `01151aa0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00abcf24`](#insn-00abcf24) → [`00486d60`](../00486/00486d60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00486d60` · 推定シンボル `None` · 推定型 `None`
- [`00abcf28`](#insn-00abcf28) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abcf34`](#insn-00abcf34) → `00ca0670`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abcf34`](#insn-00abcf34) → `01152dd0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00abcf38`](#insn-00abcf38) → [`00495f38`](../00495/00495f38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00495f38` · 推定シンボル `None` · 推定型 `None`
- [`00abcf3c`](#insn-00abcf3c) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf44`](#insn-00abcf44) → [`00abcf50`](#insn-00abcf50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf48`](#insn-00abcf48) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf4c`](#insn-00abcf4c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abcf50`](#insn-00abcf50) → `Stack[-0x23c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf54`](#insn-00abcf54) → [`00abd594`](#insn-00abd594) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf70`](#insn-00abcf70) → `Stack[-0x230]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf74`](#insn-00abcf74) → [`00abcf94`](#insn-00abcf94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf78`](#insn-00abcf78) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf7c`](#insn-00abcf7c) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf80`](#insn-00abcf80) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abcf84`](#insn-00abcf84) → `Stack[-0x218]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf90`](#insn-00abcf90) → [`00abd5a0`](#insn-00abd5a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf98`](#insn-00abcf98) → [`00abd4cc`](#insn-00abd4cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcf9c`](#insn-00abcf9c) → `Stack[-0x218]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfa8`](#insn-00abcfa8) → `Stack[-0x1f8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfb4`](#insn-00abcfb4) → `002a589b`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abcfb8`](#insn-00abcfb8) → `Stack[-0x228]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfbc`](#insn-00abcfbc) → `Stack[-0x1e6]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfd8`](#insn-00abcfd8) → [`00b15d1c`](../00b15/00b15d1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b15d1c` · 推定シンボル `None` · 推定型 `None`
- [`00abcfdc`](#insn-00abcfdc) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfe0`](#insn-00abcfe0) → [`00abcfec`](#insn-00abcfec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfe4`](#insn-00abcfe4) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcfe8`](#insn-00abcfe8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abcff0`](#insn-00abcff0) → `Stack[-0x210]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcff4`](#insn-00abcff4) → `Stack[-0x200]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abcff8`](#insn-00abcff8) → [`00abd03c`](#insn-00abd03c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd004`](#insn-00abd004) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd00c`](#insn-00abd00c) → `Stack[-0x1e0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd010`](#insn-00abd010) → `Stack[-0x1f0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd018`](#insn-00abd018) → `Stack[-0x1d8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd01c`](#insn-00abd01c) → `Stack[-0x1d3]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd020`](#insn-00abd020) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd030`](#insn-00abd030) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd038`](#insn-00abd038) → [`00abd078`](#insn-00abd078) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd03c`](#insn-00abd03c) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd040`](#insn-00abd040) → `Stack[-0x1f0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd044`](#insn-00abd044) → `Stack[-0x1e0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd04c`](#insn-00abd04c) → [`00abcffc`](#insn-00abcffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd058`](#insn-00abd058) → [`00abdbdc`](../00abd/00abdbdc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abdbdc` · 推定シンボル `None` · 推定型 `None`
- [`00abd060`](#insn-00abd060) → `Stack[-0x1f0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd064`](#insn-00abd064) → `Stack[-0x208]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd068`](#insn-00abd068) → [`00abd034`](#insn-00abd034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd06c`](#insn-00abd06c) → `Stack[-0x1e8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd070`](#insn-00abd070) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd074`](#insn-00abd074) → [`00abd034`](#insn-00abd034) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd07c`](#insn-00abd07c) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd088`](#insn-00abd088) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd08c`](#insn-00abd08c) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd098`](#insn-00abd098) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0a4`](#insn-00abd0a4) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0a8`](#insn-00abd0a8) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd0b4`](#insn-00abd0b4) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0c0`](#insn-00abd0c0) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0c4`](#insn-00abd0c4) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd0d0`](#insn-00abd0d0) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0dc`](#insn-00abd0dc) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0e0`](#insn-00abd0e0) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd0ec`](#insn-00abd0ec) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0f8`](#insn-00abd0f8) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd0fc`](#insn-00abd0fc) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd108`](#insn-00abd108) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd114`](#insn-00abd114) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd118`](#insn-00abd118) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd124`](#insn-00abd124) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd130`](#insn-00abd130) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd134`](#insn-00abd134) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd140`](#insn-00abd140) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd14c`](#insn-00abd14c) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd150`](#insn-00abd150) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd15c`](#insn-00abd15c) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd168`](#insn-00abd168) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd16c`](#insn-00abd16c) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd178`](#insn-00abd178) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd184`](#insn-00abd184) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd188`](#insn-00abd188) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd194`](#insn-00abd194) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd1a0`](#insn-00abd1a0) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd1a4`](#insn-00abd1a4) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd1b0`](#insn-00abd1b0) → [`00abd1c4`](#insn-00abd1c4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd1c0`](#insn-00abd1c0) → [`00abd2b8`](#insn-00abd2b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd1c8`](#insn-00abd1c8) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd1cc`](#insn-00abd1cc) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd1d4`](#insn-00abd1d4) → [`00abd204`](#insn-00abd204) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd1e0`](#insn-00abd1e0) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd200`](#insn-00abd200) → [`00abd1b4`](#insn-00abd1b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd20c`](#insn-00abd20c) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd21c`](#insn-00abd21c) → [`00abd1d8`](#insn-00abd1d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd234`](#insn-00abd234) → [`00abd66c`](#insn-00abd66c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd258`](#insn-00abd258) → [`00abd280`](#insn-00abd280) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd260`](#insn-00abd260) → [`00abd688`](#insn-00abd688) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd270`](#insn-00abd270) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abd27c`](#insn-00abd27c) → [`00abd284`](#insn-00abd284) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd29c`](#insn-00abd29c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00abd2a8`](#insn-00abd2a8) → [`00abd1dc`](#insn-00abd1dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd2b0`](#insn-00abd2b0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd2b4`](#insn-00abd2b4) → [`00abd1dc`](#insn-00abd1dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd2bc`](#insn-00abd2bc) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd2c8`](#insn-00abd2c8) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd2cc`](#insn-00abd2cc) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd2d8`](#insn-00abd2d8) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd2e4`](#insn-00abd2e4) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd2e8`](#insn-00abd2e8) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd2f4`](#insn-00abd2f4) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd300`](#insn-00abd300) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd304`](#insn-00abd304) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd310`](#insn-00abd310) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd31c`](#insn-00abd31c) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd320`](#insn-00abd320) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd32c`](#insn-00abd32c) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd338`](#insn-00abd338) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd33c`](#insn-00abd33c) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd348`](#insn-00abd348) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd354`](#insn-00abd354) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd358`](#insn-00abd358) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd364`](#insn-00abd364) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd370`](#insn-00abd370) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd374`](#insn-00abd374) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd380`](#insn-00abd380) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd38c`](#insn-00abd38c) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd390`](#insn-00abd390) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd39c`](#insn-00abd39c) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3a8`](#insn-00abd3a8) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3ac`](#insn-00abd3ac) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd3b8`](#insn-00abd3b8) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3c4`](#insn-00abd3c4) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3c8`](#insn-00abd3c8) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd3d4`](#insn-00abd3d4) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3e0`](#insn-00abd3e0) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd3e4`](#insn-00abd3e4) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd3f4`](#insn-00abd3f4) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00abd400`](#insn-00abd400) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd404`](#insn-00abd404) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd418`](#insn-00abd418) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd41c`](#insn-00abd41c) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd430`](#insn-00abd430) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00abd434`](#insn-00abd434) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd450`](#insn-00abd450) → [`00abd3f0`](#insn-00abd3f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd454`](#insn-00abd454) → `Stack[-0x220]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd468`](#insn-00abd468) → [`00abd488`](#insn-00abd488) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd46c`](#insn-00abd46c) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd484`](#insn-00abd484) → [`00abddd4`](../00abd/00abddd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abddd4` · 推定シンボル `None` · 推定型 `None`
- [`00abd48c`](#insn-00abd48c) → [`0048abf8`](../0048a/0048abf8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048abf8` · 推定シンボル `None` · 推定型 `None`
- [`00abd490`](#insn-00abd490) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd494`](#insn-00abd494) → [`00abcf84`](#insn-00abcf84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd498`](#insn-00abd498) → `Stack[-0x208]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4a4`](#insn-00abd4a4) → [`00abd4b8`](#insn-00abd4b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4a8`](#insn-00abd4a8) → [`00abcf7c`](#insn-00abcf7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4b4`](#insn-00abd4b4) → [`00abcf78`](#insn-00abcf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4bc`](#insn-00abd4bc) → [`00abd4ac`](#insn-00abd4ac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4c4`](#insn-00abd4c4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd4c8`](#insn-00abd4c8) → [`00abd4ac`](#insn-00abd4ac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4d0`](#insn-00abd4d0) → [`00abcf88`](#insn-00abcf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4d8`](#insn-00abd4d8) → `Stack[-0x218]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4dc`](#insn-00abd4dc) → [`00abd520`](#insn-00abd520) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4e8`](#insn-00abd4e8) → `Stack[-0x1e6]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4ec`](#insn-00abd4ec) → `Stack[-0x1f8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd4f8`](#insn-00abd4f8) → `002a1635`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abd4fc`](#insn-00abd4fc) → `Stack[-0x228]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd518`](#insn-00abd518) → [`00b15d1c`](../00b15/00b15d1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b15d1c` · 推定シンボル `None` · 推定型 `None`
- [`00abd51c`](#insn-00abd51c) → [`00abcfdc`](#insn-00abcfdc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd52c`](#insn-00abd52c) → `Stack[-0x210]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd538`](#insn-00abd538) → `002c2702`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abd53c`](#insn-00abd53c) → `Stack[-0x230]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd544`](#insn-00abd544) → `Stack[-0x1fb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd55c`](#insn-00abd55c) → [`0044a494`](../0044a/0044a494.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0044a494` · 推定シンボル `None` · 推定型 `None`
- [`00abd570`](#insn-00abd570) → [`00b15d1c`](../00b15/00b15d1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b15d1c` · 推定シンボル `None` · 推定型 `None`
- [`00abd574`](#insn-00abd574) → `Stack[-0x1f8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd578`](#insn-00abd578) → [`00abd584`](#insn-00abd584) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd57c`](#insn-00abd57c) → `Stack[-0x1e8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd580`](#insn-00abd580) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd584`](#insn-00abd584) → `Stack[-0x210]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd588`](#insn-00abd588) → [`00abcfec`](#insn-00abcfec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd58c`](#insn-00abd58c) → `Stack[-0x200]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd590`](#insn-00abd590) → [`00abcfe8`](#insn-00abcfe8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd594`](#insn-00abd594) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00abd5ac`](#insn-00abd5ac) → `00c9fc00`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abd5b0`](#insn-00abd5b0) → `00c9fc08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abd5b8`](#insn-00abd5b8) → `00c98250`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`00abd5c0`](#insn-00abd5c0) → `00c6a468`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00abd5c0`](#insn-00abd5c0) → `Stack[-0x1c8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5c4`](#insn-00abd5c4) → `00c96060`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abd5c4`](#insn-00abd5c4) → `Stack[-0x180]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5c8`](#insn-00abd5c8) → `00c96048`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`00abd5cc`](#insn-00abd5cc) → `00c98268`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`00abd5d0`](#insn-00abd5d0) → `00c96088`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abd5d8`](#insn-00abd5d8) → `00c9fc10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abd5dc`](#insn-00abd5dc) → `Stack[-0x138]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5e4`](#insn-00abd5e4) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00abd5e4`](#insn-00abd5e4) → `Stack[-0x178]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5e8`](#insn-00abd5e8) → [`00abd5f4`](#insn-00abd5f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5ec`](#insn-00abd5ec) → `Stack[-0x128]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd5f0`](#insn-00abd5f0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd5f8`](#insn-00abd5f8) → [`00c5cbf0`](../00c5c/00c5cbf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbf0` · 推定シンボル `None` · 推定型 `None`
- [`00abd5fc`](#insn-00abd5fc) → `00c98258`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`00abd604`](#insn-00abd604) → [`00c5cc00`](../00c5c/00c5cc00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc00` · 推定シンボル `None` · 推定型 `None`
- [`00abd60c`](#insn-00abd60c) → [`00c5cc10`](../00c5c/00c5cc10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc10` · 推定シンボル `None` · 推定型 `None`
- [`00abd610`](#insn-00abd610) → `Stack[-0x1a8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd614`](#insn-00abd614) → `Stack[-0x23c]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd618`](#insn-00abd618) → [`00abd624`](#insn-00abd624) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd61c`](#insn-00abd61c) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd620`](#insn-00abd620) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd624`](#insn-00abd624) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd628`](#insn-00abd628) → [`00abd634`](#insn-00abd634) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd62c`](#insn-00abd62c) → `Stack[-0x1b8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd630`](#insn-00abd630) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abd634`](#insn-00abd634) → `Stack[-0x238]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd63c`](#insn-00abd63c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd644`](#insn-00abd644) → [`00abd760`](#insn-00abd760) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd650`](#insn-00abd650) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd654`](#insn-00abd654) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd658`](#insn-00abd658) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd65c`](#insn-00abd65c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd660`](#insn-00abd660) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd664`](#insn-00abd664) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd66c`](#insn-00abd66c) → `Stack[-0x238]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd674`](#insn-00abd674) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd67c`](#insn-00abd67c) → [`00abd760`](#insn-00abd760) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd684`](#insn-00abd684) → [`00472de0`](../00472/00472de0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472de0` · 推定シンボル `None` · 推定型 `None`
- [`00abd688`](#insn-00abd688) → `Stack[-0x238]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd690`](#insn-00abd690) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd698`](#insn-00abd698) → [`00abd760`](#insn-00abd760) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abd69c`](#insn-00abd69c) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`
- [`00abd760`](#insn-00abd760) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abcec8`](#insn-00abcec8)

~~~json
{
  "source": "00abcec8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcecc`](#insn-00abcecc)

~~~json
{
  "source": "00abcecc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abced0`](#insn-00abced0)

~~~json
{
  "source": "00abced0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abced4`](#insn-00abced4)

~~~json
{
  "source": "00abced4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abced8`](#insn-00abced8)

~~~json
{
  "source": "00abced8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcedc`](#insn-00abcedc)

~~~json
{
  "source": "00abcedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcee8`](#insn-00abcee8)

~~~json
{
  "source": "00abcee8",
  "target": "Stack[-0x220]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcef4`](#insn-00abcef4)

~~~json
{
  "source": "00abcef4",
  "target": "Stack[-0x238]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcefc`](#insn-00abcefc)

~~~json
{
  "source": "00abcefc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf00`](#insn-00abcf00)

~~~json
{
  "source": "00abcf00",
  "target": "0048a3c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf0c`](#insn-00abcf0c)

~~~json
{
  "source": "00abcf0c",
  "target": "00c69988",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c69988",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abcf0c`](#insn-00abcf0c)

~~~json
{
  "source": "00abcf0c",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf10`](#insn-00abcf10)

~~~json
{
  "source": "00abcf10",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf1c`](#insn-00abcf1c)

~~~json
{
  "source": "00abcf1c",
  "target": "00ca0660",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0660",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abcf20`](#insn-00abcf20)

~~~json
{
  "source": "00abcf20",
  "target": "01151aa0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01151aa0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abcf24`](#insn-00abcf24)

~~~json
{
  "source": "00abcf24",
  "target": "00486d60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf28`](#insn-00abcf28)

~~~json
{
  "source": "00abcf28",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf34`](#insn-00abcf34)

~~~json
{
  "source": "00abcf34",
  "target": "00ca0670",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0670",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abcf34`](#insn-00abcf34)

~~~json
{
  "source": "00abcf34",
  "target": "01152dd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01152dd0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abcf38`](#insn-00abcf38)

~~~json
{
  "source": "00abcf38",
  "target": "00495f38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf3c`](#insn-00abcf3c)

~~~json
{
  "source": "00abcf3c",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf44`](#insn-00abcf44)

~~~json
{
  "source": "00abcf44",
  "target": "00abcf50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf48`](#insn-00abcf48)

~~~json
{
  "source": "00abcf48",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf4c`](#insn-00abcf4c)

~~~json
{
  "source": "00abcf4c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf50`](#insn-00abcf50)

~~~json
{
  "source": "00abcf50",
  "target": "Stack[-0x23c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf54`](#insn-00abcf54)

~~~json
{
  "source": "00abcf54",
  "target": "00abd594",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf70`](#insn-00abcf70)

~~~json
{
  "source": "00abcf70",
  "target": "Stack[-0x230]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf74`](#insn-00abcf74)

~~~json
{
  "source": "00abcf74",
  "target": "00abcf94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf78`](#insn-00abcf78)

~~~json
{
  "source": "00abcf78",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf7c`](#insn-00abcf7c)

~~~json
{
  "source": "00abcf7c",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf80`](#insn-00abcf80)

~~~json
{
  "source": "00abcf80",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcf84`](#insn-00abcf84)

~~~json
{
  "source": "00abcf84",
  "target": "Stack[-0x218]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf90`](#insn-00abcf90)

~~~json
{
  "source": "00abcf90",
  "target": "00abd5a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf98`](#insn-00abcf98)

~~~json
{
  "source": "00abcf98",
  "target": "00abd4cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcf9c`](#insn-00abcf9c)

~~~json
{
  "source": "00abcf9c",
  "target": "Stack[-0x218]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfa8`](#insn-00abcfa8)

~~~json
{
  "source": "00abcfa8",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfb4`](#insn-00abcfb4)

~~~json
{
  "source": "00abcfb4",
  "target": "002a589b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a589b",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "747265617375726544617461302e63737600",
  "capture_start": "002a589b",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abcfb8`](#insn-00abcfb8)

~~~json
{
  "source": "00abcfb8",
  "target": "Stack[-0x228]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfbc`](#insn-00abcfbc)

~~~json
{
  "source": "00abcfbc",
  "target": "Stack[-0x1e6]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfd8`](#insn-00abcfd8)

~~~json
{
  "source": "00abcfd8",
  "target": "00b15d1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcfdc`](#insn-00abcfdc)

~~~json
{
  "source": "00abcfdc",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfe0`](#insn-00abcfe0)

~~~json
{
  "source": "00abcfe0",
  "target": "00abcfec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfe4`](#insn-00abcfe4)

~~~json
{
  "source": "00abcfe4",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcfe8`](#insn-00abcfe8)

~~~json
{
  "source": "00abcfe8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abcff0`](#insn-00abcff0)

~~~json
{
  "source": "00abcff0",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcff4`](#insn-00abcff4)

~~~json
{
  "source": "00abcff4",
  "target": "Stack[-0x200]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abcff8`](#insn-00abcff8)

~~~json
{
  "source": "00abcff8",
  "target": "00abd03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd004`](#insn-00abd004)

~~~json
{
  "source": "00abd004",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd00c`](#insn-00abd00c)

~~~json
{
  "source": "00abd00c",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd010`](#insn-00abd010)

~~~json
{
  "source": "00abd010",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd018`](#insn-00abd018)

~~~json
{
  "source": "00abd018",
  "target": "Stack[-0x1d8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd01c`](#insn-00abd01c)

~~~json
{
  "source": "00abd01c",
  "target": "Stack[-0x1d3]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd020`](#insn-00abd020)

~~~json
{
  "source": "00abd020",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd030`](#insn-00abd030)

~~~json
{
  "source": "00abd030",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd038`](#insn-00abd038)

~~~json
{
  "source": "00abd038",
  "target": "00abd078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd03c`](#insn-00abd03c)

~~~json
{
  "source": "00abd03c",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd040`](#insn-00abd040)

~~~json
{
  "source": "00abd040",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd044`](#insn-00abd044)

~~~json
{
  "source": "00abd044",
  "target": "Stack[-0x1e0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd04c`](#insn-00abd04c)

~~~json
{
  "source": "00abd04c",
  "target": "00abcffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd058`](#insn-00abd058)

~~~json
{
  "source": "00abd058",
  "target": "00abdbdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd060`](#insn-00abd060)

~~~json
{
  "source": "00abd060",
  "target": "Stack[-0x1f0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd064`](#insn-00abd064)

~~~json
{
  "source": "00abd064",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd068`](#insn-00abd068)

~~~json
{
  "source": "00abd068",
  "target": "00abd034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd06c`](#insn-00abd06c)

~~~json
{
  "source": "00abd06c",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd070`](#insn-00abd070)

~~~json
{
  "source": "00abd070",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd074`](#insn-00abd074)

~~~json
{
  "source": "00abd074",
  "target": "00abd034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd07c`](#insn-00abd07c)

~~~json
{
  "source": "00abd07c",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd088`](#insn-00abd088)

~~~json
{
  "source": "00abd088",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd08c`](#insn-00abd08c)

~~~json
{
  "source": "00abd08c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd098`](#insn-00abd098)

~~~json
{
  "source": "00abd098",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0a4`](#insn-00abd0a4)

~~~json
{
  "source": "00abd0a4",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0a8`](#insn-00abd0a8)

~~~json
{
  "source": "00abd0a8",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd0b4`](#insn-00abd0b4)

~~~json
{
  "source": "00abd0b4",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0c0`](#insn-00abd0c0)

~~~json
{
  "source": "00abd0c0",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0c4`](#insn-00abd0c4)

~~~json
{
  "source": "00abd0c4",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd0d0`](#insn-00abd0d0)

~~~json
{
  "source": "00abd0d0",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0dc`](#insn-00abd0dc)

~~~json
{
  "source": "00abd0dc",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0e0`](#insn-00abd0e0)

~~~json
{
  "source": "00abd0e0",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd0ec`](#insn-00abd0ec)

~~~json
{
  "source": "00abd0ec",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0f8`](#insn-00abd0f8)

~~~json
{
  "source": "00abd0f8",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd0fc`](#insn-00abd0fc)

~~~json
{
  "source": "00abd0fc",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd108`](#insn-00abd108)

~~~json
{
  "source": "00abd108",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd114`](#insn-00abd114)

~~~json
{
  "source": "00abd114",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd118`](#insn-00abd118)

~~~json
{
  "source": "00abd118",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd124`](#insn-00abd124)

~~~json
{
  "source": "00abd124",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd130`](#insn-00abd130)

~~~json
{
  "source": "00abd130",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd134`](#insn-00abd134)

~~~json
{
  "source": "00abd134",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd140`](#insn-00abd140)

~~~json
{
  "source": "00abd140",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd14c`](#insn-00abd14c)

~~~json
{
  "source": "00abd14c",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd150`](#insn-00abd150)

~~~json
{
  "source": "00abd150",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd15c`](#insn-00abd15c)

~~~json
{
  "source": "00abd15c",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd168`](#insn-00abd168)

~~~json
{
  "source": "00abd168",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd16c`](#insn-00abd16c)

~~~json
{
  "source": "00abd16c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd178`](#insn-00abd178)

~~~json
{
  "source": "00abd178",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd184`](#insn-00abd184)

~~~json
{
  "source": "00abd184",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd188`](#insn-00abd188)

~~~json
{
  "source": "00abd188",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd194`](#insn-00abd194)

~~~json
{
  "source": "00abd194",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd1a0`](#insn-00abd1a0)

~~~json
{
  "source": "00abd1a0",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd1a4`](#insn-00abd1a4)

~~~json
{
  "source": "00abd1a4",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd1b0`](#insn-00abd1b0)

~~~json
{
  "source": "00abd1b0",
  "target": "00abd1c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd1c0`](#insn-00abd1c0)

~~~json
{
  "source": "00abd1c0",
  "target": "00abd2b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd1c8`](#insn-00abd1c8)

~~~json
{
  "source": "00abd1c8",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd1cc`](#insn-00abd1cc)

~~~json
{
  "source": "00abd1cc",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd1d4`](#insn-00abd1d4)

~~~json
{
  "source": "00abd1d4",
  "target": "00abd204",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd1e0`](#insn-00abd1e0)

~~~json
{
  "source": "00abd1e0",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd200`](#insn-00abd200)

~~~json
{
  "source": "00abd200",
  "target": "00abd1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd20c`](#insn-00abd20c)

~~~json
{
  "source": "00abd20c",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd21c`](#insn-00abd21c)

~~~json
{
  "source": "00abd21c",
  "target": "00abd1d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd234`](#insn-00abd234)

~~~json
{
  "source": "00abd234",
  "target": "00abd66c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd258`](#insn-00abd258)

~~~json
{
  "source": "00abd258",
  "target": "00abd280",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd260`](#insn-00abd260)

~~~json
{
  "source": "00abd260",
  "target": "00abd688",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd270`](#insn-00abd270)

~~~json
{
  "source": "00abd270",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd27c`](#insn-00abd27c)

~~~json
{
  "source": "00abd27c",
  "target": "00abd284",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd29c`](#insn-00abd29c)

~~~json
{
  "source": "00abd29c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2a8`](#insn-00abd2a8)

~~~json
{
  "source": "00abd2a8",
  "target": "00abd1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd2b0`](#insn-00abd2b0)

~~~json
{
  "source": "00abd2b0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2b4`](#insn-00abd2b4)

~~~json
{
  "source": "00abd2b4",
  "target": "00abd1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd2bc`](#insn-00abd2bc)

~~~json
{
  "source": "00abd2bc",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2c8`](#insn-00abd2c8)

~~~json
{
  "source": "00abd2c8",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2cc`](#insn-00abd2cc)

~~~json
{
  "source": "00abd2cc",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd2d8`](#insn-00abd2d8)

~~~json
{
  "source": "00abd2d8",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2e4`](#insn-00abd2e4)

~~~json
{
  "source": "00abd2e4",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd2e8`](#insn-00abd2e8)

~~~json
{
  "source": "00abd2e8",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd2f4`](#insn-00abd2f4)

~~~json
{
  "source": "00abd2f4",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd300`](#insn-00abd300)

~~~json
{
  "source": "00abd300",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd304`](#insn-00abd304)

~~~json
{
  "source": "00abd304",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd310`](#insn-00abd310)

~~~json
{
  "source": "00abd310",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd31c`](#insn-00abd31c)

~~~json
{
  "source": "00abd31c",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd320`](#insn-00abd320)

~~~json
{
  "source": "00abd320",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd32c`](#insn-00abd32c)

~~~json
{
  "source": "00abd32c",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd338`](#insn-00abd338)

~~~json
{
  "source": "00abd338",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd33c`](#insn-00abd33c)

~~~json
{
  "source": "00abd33c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd348`](#insn-00abd348)

~~~json
{
  "source": "00abd348",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd354`](#insn-00abd354)

~~~json
{
  "source": "00abd354",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd358`](#insn-00abd358)

~~~json
{
  "source": "00abd358",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd364`](#insn-00abd364)

~~~json
{
  "source": "00abd364",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd370`](#insn-00abd370)

~~~json
{
  "source": "00abd370",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd374`](#insn-00abd374)

~~~json
{
  "source": "00abd374",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd380`](#insn-00abd380)

~~~json
{
  "source": "00abd380",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd38c`](#insn-00abd38c)

~~~json
{
  "source": "00abd38c",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd390`](#insn-00abd390)

~~~json
{
  "source": "00abd390",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd39c`](#insn-00abd39c)

~~~json
{
  "source": "00abd39c",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3a8`](#insn-00abd3a8)

~~~json
{
  "source": "00abd3a8",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3ac`](#insn-00abd3ac)

~~~json
{
  "source": "00abd3ac",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd3b8`](#insn-00abd3b8)

~~~json
{
  "source": "00abd3b8",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3c4`](#insn-00abd3c4)

~~~json
{
  "source": "00abd3c4",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3c8`](#insn-00abd3c8)

~~~json
{
  "source": "00abd3c8",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd3d4`](#insn-00abd3d4)

~~~json
{
  "source": "00abd3d4",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3e0`](#insn-00abd3e0)

~~~json
{
  "source": "00abd3e0",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd3e4`](#insn-00abd3e4)

~~~json
{
  "source": "00abd3e4",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd3f4`](#insn-00abd3f4)

~~~json
{
  "source": "00abd3f4",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd400`](#insn-00abd400)

~~~json
{
  "source": "00abd400",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd404`](#insn-00abd404)

~~~json
{
  "source": "00abd404",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd418`](#insn-00abd418)

~~~json
{
  "source": "00abd418",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd41c`](#insn-00abd41c)

~~~json
{
  "source": "00abd41c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd430`](#insn-00abd430)

~~~json
{
  "source": "00abd430",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd434`](#insn-00abd434)

~~~json
{
  "source": "00abd434",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd450`](#insn-00abd450)

~~~json
{
  "source": "00abd450",
  "target": "00abd3f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd454`](#insn-00abd454)

~~~json
{
  "source": "00abd454",
  "target": "Stack[-0x220]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd468`](#insn-00abd468)

~~~json
{
  "source": "00abd468",
  "target": "00abd488",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd46c`](#insn-00abd46c)

~~~json
{
  "source": "00abd46c",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd484`](#insn-00abd484)

~~~json
{
  "source": "00abd484",
  "target": "00abddd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd48c`](#insn-00abd48c)

~~~json
{
  "source": "00abd48c",
  "target": "0048abf8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd490`](#insn-00abd490)

~~~json
{
  "source": "00abd490",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd494`](#insn-00abd494)

~~~json
{
  "source": "00abd494",
  "target": "00abcf84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd498`](#insn-00abd498)

~~~json
{
  "source": "00abd498",
  "target": "Stack[-0x208]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4a4`](#insn-00abd4a4)

~~~json
{
  "source": "00abd4a4",
  "target": "00abd4b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4a8`](#insn-00abd4a8)

~~~json
{
  "source": "00abd4a8",
  "target": "00abcf7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4b4`](#insn-00abd4b4)

~~~json
{
  "source": "00abd4b4",
  "target": "00abcf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4bc`](#insn-00abd4bc)

~~~json
{
  "source": "00abd4bc",
  "target": "00abd4ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4c4`](#insn-00abd4c4)

~~~json
{
  "source": "00abd4c4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd4c8`](#insn-00abd4c8)

~~~json
{
  "source": "00abd4c8",
  "target": "00abd4ac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4d0`](#insn-00abd4d0)

~~~json
{
  "source": "00abd4d0",
  "target": "00abcf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4d8`](#insn-00abd4d8)

~~~json
{
  "source": "00abd4d8",
  "target": "Stack[-0x218]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4dc`](#insn-00abd4dc)

~~~json
{
  "source": "00abd4dc",
  "target": "00abd520",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4e8`](#insn-00abd4e8)

~~~json
{
  "source": "00abd4e8",
  "target": "Stack[-0x1e6]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4ec`](#insn-00abd4ec)

~~~json
{
  "source": "00abd4ec",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd4f8`](#insn-00abd4f8)

~~~json
{
  "source": "00abd4f8",
  "target": "002a1635",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1635",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "747265617375726544617461312e63737600",
  "capture_start": "002a1635",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abd4fc`](#insn-00abd4fc)

~~~json
{
  "source": "00abd4fc",
  "target": "Stack[-0x228]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd518`](#insn-00abd518)

~~~json
{
  "source": "00abd518",
  "target": "00b15d1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd51c`](#insn-00abd51c)

~~~json
{
  "source": "00abd51c",
  "target": "00abcfdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd52c`](#insn-00abd52c)

~~~json
{
  "source": "00abd52c",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd538`](#insn-00abd538)

~~~json
{
  "source": "00abd538",
  "target": "002c2702",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c2702",
  "offset": 0,
  "size": 21,
  "datatype": "string",
  "bytes": "747265617375726544617461325f25642e63737600",
  "capture_start": "002c2702",
  "capture_bytes": 21,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abd53c`](#insn-00abd53c)

~~~json
{
  "source": "00abd53c",
  "target": "Stack[-0x230]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd544`](#insn-00abd544)

~~~json
{
  "source": "00abd544",
  "target": "Stack[-0x1fb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd55c`](#insn-00abd55c)

~~~json
{
  "source": "00abd55c",
  "target": "0044a494",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd570`](#insn-00abd570)

~~~json
{
  "source": "00abd570",
  "target": "00b15d1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd574`](#insn-00abd574)

~~~json
{
  "source": "00abd574",
  "target": "Stack[-0x1f8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd578`](#insn-00abd578)

~~~json
{
  "source": "00abd578",
  "target": "00abd584",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd57c`](#insn-00abd57c)

~~~json
{
  "source": "00abd57c",
  "target": "Stack[-0x1e8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd580`](#insn-00abd580)

~~~json
{
  "source": "00abd580",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd584`](#insn-00abd584)

~~~json
{
  "source": "00abd584",
  "target": "Stack[-0x210]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd588`](#insn-00abd588)

~~~json
{
  "source": "00abd588",
  "target": "00abcfec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd58c`](#insn-00abd58c)

~~~json
{
  "source": "00abd58c",
  "target": "Stack[-0x200]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd590`](#insn-00abd590)

~~~json
{
  "source": "00abd590",
  "target": "00abcfe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd594`](#insn-00abd594)

~~~json
{
  "source": "00abd594",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd5ac`](#insn-00abd5ac)

~~~json
{
  "source": "00abd5ac",
  "target": "00c9fc00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc00",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5b0`](#insn-00abd5b0)

~~~json
{
  "source": "00abd5b0",
  "target": "00c9fc08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5b8`](#insn-00abd5b8)

~~~json
{
  "source": "00abd5b8",
  "target": "00c98250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98250",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5c0`](#insn-00abd5c0)

~~~json
{
  "source": "00abd5c0",
  "target": "00c6a468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6a468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5c0`](#insn-00abd5c0)

~~~json
{
  "source": "00abd5c0",
  "target": "Stack[-0x1c8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5c4`](#insn-00abd5c4)

~~~json
{
  "source": "00abd5c4",
  "target": "00c96060",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96060",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5c4`](#insn-00abd5c4)

~~~json
{
  "source": "00abd5c4",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5c8`](#insn-00abd5c8)

~~~json
{
  "source": "00abd5c8",
  "target": "00c96048",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96048",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "7000000000000000",
  "capture_start": "00c96048",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00abd5cc`](#insn-00abd5cc)

~~~json
{
  "source": "00abd5cc",
  "target": "00c98268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98268",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x40)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5d0`](#insn-00abd5d0)

~~~json
{
  "source": "00abd5d0",
  "target": "00c96088",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96088",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5d8`](#insn-00abd5d8)

~~~json
{
  "source": "00abd5d8",
  "target": "00c9fc10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd5dc`](#insn-00abd5dc)

~~~json
{
  "source": "00abd5dc",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5e4`](#insn-00abd5e4)

~~~json
{
  "source": "00abd5e4",
  "target": "00c95c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c48",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00abd5e4`](#insn-00abd5e4)

~~~json
{
  "source": "00abd5e4",
  "target": "Stack[-0x178]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5e8`](#insn-00abd5e8)

~~~json
{
  "source": "00abd5e8",
  "target": "00abd5f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5ec`](#insn-00abd5ec)

~~~json
{
  "source": "00abd5ec",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd5f0`](#insn-00abd5f0)

~~~json
{
  "source": "00abd5f0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd5f8`](#insn-00abd5f8)

~~~json
{
  "source": "00abd5f8",
  "target": "00c5cbf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd5fc`](#insn-00abd5fc)

~~~json
{
  "source": "00abd5fc",
  "target": "00c98258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98258",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00abd604`](#insn-00abd604)

~~~json
{
  "source": "00abd604",
  "target": "00c5cc00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd60c`](#insn-00abd60c)

~~~json
{
  "source": "00abd60c",
  "target": "00c5cc10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd610`](#insn-00abd610)

~~~json
{
  "source": "00abd610",
  "target": "Stack[-0x1a8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd614`](#insn-00abd614)

~~~json
{
  "source": "00abd614",
  "target": "Stack[-0x23c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd618`](#insn-00abd618)

~~~json
{
  "source": "00abd618",
  "target": "00abd624",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd61c`](#insn-00abd61c)

~~~json
{
  "source": "00abd61c",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd620`](#insn-00abd620)

~~~json
{
  "source": "00abd620",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd624`](#insn-00abd624)

~~~json
{
  "source": "00abd624",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd628`](#insn-00abd628)

~~~json
{
  "source": "00abd628",
  "target": "00abd634",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd62c`](#insn-00abd62c)

~~~json
{
  "source": "00abd62c",
  "target": "Stack[-0x1b8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd630`](#insn-00abd630)

~~~json
{
  "source": "00abd630",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd634`](#insn-00abd634)

~~~json
{
  "source": "00abd634",
  "target": "Stack[-0x238]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd63c`](#insn-00abd63c)

~~~json
{
  "source": "00abd63c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd644`](#insn-00abd644)

~~~json
{
  "source": "00abd644",
  "target": "00abd760",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd650`](#insn-00abd650)

~~~json
{
  "source": "00abd650",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd654`](#insn-00abd654)

~~~json
{
  "source": "00abd654",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd658`](#insn-00abd658)

~~~json
{
  "source": "00abd658",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd65c`](#insn-00abd65c)

~~~json
{
  "source": "00abd65c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd660`](#insn-00abd660)

~~~json
{
  "source": "00abd660",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd664`](#insn-00abd664)

~~~json
{
  "source": "00abd664",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd66c`](#insn-00abd66c)

~~~json
{
  "source": "00abd66c",
  "target": "Stack[-0x238]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd674`](#insn-00abd674)

~~~json
{
  "source": "00abd674",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd67c`](#insn-00abd67c)

~~~json
{
  "source": "00abd67c",
  "target": "00abd760",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd684`](#insn-00abd684)

~~~json
{
  "source": "00abd684",
  "target": "00472de0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd688`](#insn-00abd688)

~~~json
{
  "source": "00abd688",
  "target": "Stack[-0x238]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd690`](#insn-00abd690)

~~~json
{
  "source": "00abd690",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd698`](#insn-00abd698)

~~~json
{
  "source": "00abd698",
  "target": "00abd760",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abd69c`](#insn-00abd69c)

~~~json
{
  "source": "00abd69c",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abd760`](#insn-00abd760)

~~~json
{
  "source": "00abd760",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

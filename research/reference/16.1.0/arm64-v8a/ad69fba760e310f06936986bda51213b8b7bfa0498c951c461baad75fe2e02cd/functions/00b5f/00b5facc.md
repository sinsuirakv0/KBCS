# 00b5facc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b5c190`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c190.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0014.md#compare-aee8da2289b601c2829791c3c0576e7e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5facc",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDataENS_14default_deleteISB_EEEEEENS_19__map_value_compareIS7_SF_NS_4lessIS7_EELb1EEENS5_ISF_EEE4findIS7_EENS_15__tree_iteratorISF_PNS_11__tree_nodeISF_PvEElEERKT_",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "30b4d56dd2baa567b6d4ffb40457b9a50db9a65cbca4c3281361e6deb812d347",
  "source_text_sha256": "30b4d56dd2baa567b6d4ffb40457b9a50db9a65cbca4c3281361e6deb812d347",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5facc",
        "00b5fbdf"
      ]
    ],
    "bytes_sha256": "e779b8c57a600052a23000619ba1a70a0e4db3c93dce618d9a9a978684e068e0",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c60460](../00c60/00c60460.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3515 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDataENS_14default_deleteISB_EEEEEENS_19__map_value_compareIS7_SF_NS_4lessIS7_EELb1EEENS5_ISF_EEE4findIS7_EENS_15__tree_iteratorISF_PNS_11__tree_nodeISF_PvEElEERKT_
                 (long param_1,byte *param_2)

{
  ulong uVar1;
  size_t sVar2;
  ulong uVar3;
  byte *__s2;
  byte bVar4;
  uint uVar5;
  int iVar6;
  void *pvVar7;
  long *plVar8;
  long *plVar9;
  long *plVar10;
  
                    /* try { // try from 00b5fae4 to 00c5fae7 has its CatchHandler @ 00b62274 */
  plVar8 = (long *)(param_1 + 8);
  plVar10 = (long *)*plVar8;
  if (plVar10 != (long *)0x0) {
                    /* try { // try from 00b5faec to 00c5faef has its CatchHandler @ 00b60b54 */
                    /* try { // try from 00b5faf0 to 00c5fb03 has its CatchHandler @ 00b60b50 */
    uVar3 = *(ulong *)(param_2 + 8);
    __s2 = *(byte **)(param_2 + 0x10);
    plVar9 = plVar8;
    if ((*param_2 & 1) == 0) {
      __s2 = param_2 + 1;
      uVar3 = (ulong)(*param_2 >> 1);
    }
    do {
      bVar4 = *(byte *)(plVar10 + 4);
                    /* try { // try from 00b5fb38 to 00c5fb43 has its CatchHandler @ 00b60b20 */
      uVar1 = (ulong)(bVar4 >> 1);
                    /* try { // try from 00b5fb44 to 00c5fb53 has its CatchHandler @ 00b60b10 */
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar10[5];
      }
      sVar2 = uVar3;
      if (uVar1 <= uVar3) {
        sVar2 = uVar1;
      }
      if (sVar2 == 0) {
LAB_00b5fb0c:
        uVar5 = (uint)(uVar3 < uVar1);
                    /* try { // try from 00b5fb18 to 00c5fb23 has its CatchHandler @ 00b60b44 */
        if (uVar1 < uVar3) {
          uVar5 = 0xffffffff;
        }
      }
      else {
        pvVar7 = (void *)plVar10[6];
                    /* try { // try from 00b5fb58 to 00c5fb67 has its CatchHandler @ 00b60b00 */
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar10 + 0x21);
        }
        uVar5 = memcmp(pvVar7,__s2,sVar2);
                    /* try { // try from 00b5fb68 to 00c5fb73 has its CatchHandler @ 00b60af0 */
        if (uVar5 == 0) goto LAB_00b5fb0c;
      }
                    /* try { // try from 00b5fb24 to 00c5fb37 has its CatchHandler @ 00b60b30 */
      if ((int)uVar5 >= 0) {
        plVar9 = plVar10;
      }
      plVar10 = (long *)plVar10[(int)uVar5 < 0];
    } while (plVar10 != (long *)0x0);
                    /* try { // try from 00b5fb74 to 00c5fb87 has its CatchHandler @ 00b60a90 */
    if (plVar9 != plVar8) {
      bVar4 = *(byte *)(plVar9 + 4);
                    /* try { // try from 00b5fb88 to 00c5fb93 has its CatchHandler @ 00b60a70 */
      uVar1 = (ulong)(bVar4 >> 1);
      if ((bVar4 & 1) != 0) {
        uVar1 = plVar9[5];
      }
      sVar2 = uVar1;
                    /* try { // try from 00b5fb94 to 00c5fbab has its CatchHandler @ 00b60a14 */
      if (uVar3 <= uVar1) {
        sVar2 = uVar3;
      }
      if (sVar2 != 0) {
        pvVar7 = (void *)plVar9[6];
        if ((bVar4 & 1) == 0) {
          pvVar7 = (void *)((long)plVar9 + 0x21);
        }
                    /* try { // try from 00b5fbac to 00c62a8f has its CatchHandler @ 00b57298 */
        iVar6 = memcmp(__s2,pvVar7,sVar2);
        if (iVar6 != 0) {
          if (iVar6 < 0) {
            return plVar8;
          }
          return plVar9;
        }
      }
      if (uVar1 <= uVar3) {
        return plVar9;
      }
    }
  }
  return plVar8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b5facc"></a> `00b5facc` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00b5fad0"></a> `00b5fad0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5fad4"></a> `00b5fad4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5fad8"></a> `00b5fad8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5fadc"></a> `00b5fadc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00b5fae0"></a> `00b5fae0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b5fae4"></a> `00b5fae4` | `77 8e 40 f8` | ldr x23,[x19, #0x8]! | `FALL_THROUGH`
<a id="insn-00b5fae8"></a> `00b5fae8` | `f7 06 00 b4` | cbz x23,0x00b5fbc4 | `CONDITIONAL_JUMP`
<a id="insn-00b5faec"></a> `00b5faec` | `28 00 40 39` | ldrb w8,[x1] | `FALL_THROUGH`
<a id="insn-00b5faf0"></a> `00b5faf0` | `29 a8 40 a9` | ldp x9,x10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00b5faf4"></a> `00b5faf4` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00b5faf8"></a> `00b5faf8` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fafc"></a> `00b5fafc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb00"></a> `00b5fb00` | `76 01 89 9a` | csel x22,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00b5fb04"></a> `00b5fb04` | `55 15 81 9a` | csinc x21,x10,x1,ne | `FALL_THROUGH`
<a id="insn-00b5fb08"></a> `00b5fb08` | `0a 00 00 14` | b 0x00b5fb30 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5fb0c"></a> `00b5fb0c` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00b5fb10"></a> `00b5fb10` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-00b5fb14"></a> `00b5fb14` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00b5fb18"></a> `00b5fb18` | `00 21 9f 5a` | csinv w0,w8,wzr,cs | `FALL_THROUGH`
<a id="insn-00b5fb1c"></a> `00b5fb1c` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00b5fb20"></a> `00b5fb20` | `e8 a7 9f 1a` | cset w8,lt | `FALL_THROUGH`
<a id="insn-00b5fb24"></a> `00b5fb24` | `94 b2 97 9a` | csel x20,x20,x23,lt | `FALL_THROUGH`
<a id="insn-00b5fb28"></a> `00b5fb28` | `f7 5a 68 f8` | ldr x23,[x23, w8, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00b5fb2c"></a> `00b5fb2c` | `37 02 00 b4` | cbz x23,0x00b5fb70 | `CONDITIONAL_JUMP`
<a id="insn-00b5fb30"></a> `00b5fb30` | `e8 03 17 aa` | mov x8,x23 | `FALL_THROUGH`
<a id="insn-00b5fb34"></a> `00b5fb34` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b5fb38"></a> `00b5fb38` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00b5fb3c"></a> `00b5fb3c` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb40"></a> `00b5fb40` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb44"></a> `00b5fb44` | `78 01 8a 9a` | csel x24,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00b5fb48"></a> `00b5fb48` | `df 02 18 eb` | cmp x22,x24 | `FALL_THROUGH`
<a id="insn-00b5fb4c"></a> `00b5fb4c` | `c2 32 98 9a` | csel x2,x22,x24,cc | `FALL_THROUGH`
<a id="insn-00b5fb50"></a> `00b5fb50` | `e2 fd ff b4` | cbz x2,0x00b5fb0c | `CONDITIONAL_JUMP`
<a id="insn-00b5fb54"></a> `00b5fb54` | `ea 1a 40 f9` | ldr x10,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00b5fb58"></a> `00b5fb58` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb5c"></a> `00b5fb5c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b5fb60"></a> `00b5fb60` | `40 15 88 9a` | csinc x0,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00b5fb64"></a> `00b5fb64` | `4f f4 03 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5fb68"></a> `00b5fb68` | `a0 fd ff 35` | cbnz w0,0x00b5fb1c | `CONDITIONAL_JUMP`
<a id="insn-00b5fb6c"></a> `00b5fb6c` | `e8 ff ff 17` | b 0x00b5fb0c | `UNCONDITIONAL_JUMP`
<a id="insn-00b5fb70"></a> `00b5fb70` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-00b5fb74"></a> `00b5fb74` | `80 02 00 54` | b.eq 0x00b5fbc4 | `CONDITIONAL_JUMP`
<a id="insn-00b5fb78"></a> `00b5fb78` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00b5fb7c"></a> `00b5fb7c` | `09 0d 42 38` | ldrb w9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b5fb80"></a> `00b5fb80` | `0a 05 40 f9` | ldr x10,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00b5fb84"></a> `00b5fb84` | `2b fd 41 d3` | lsr x11,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb88"></a> `00b5fb88` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fb8c"></a> `00b5fb8c` | `77 01 8a 9a` | csel x23,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00b5fb90"></a> `00b5fb90` | `ff 02 16 eb` | cmp x23,x22 | `FALL_THROUGH`
<a id="insn-00b5fb94"></a> `00b5fb94` | `e2 32 96 9a` | csel x2,x23,x22,cc | `FALL_THROUGH`
<a id="insn-00b5fb98"></a> `00b5fb98` | `22 01 00 b4` | cbz x2,0x00b5fbbc | `CONDITIONAL_JUMP`
<a id="insn-00b5fb9c"></a> `00b5fb9c` | `8a 1a 40 f9` | ldr x10,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b5fba0"></a> `00b5fba0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5fba4"></a> `00b5fba4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b5fba8"></a> `00b5fba8` | `41 15 88 9a` | csinc x1,x10,x8,ne | `FALL_THROUGH`
<a id="insn-00b5fbac"></a> `00b5fbac` | `3d f4 03 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5fbb0"></a> `00b5fbb0` | `60 00 00 34` | cbz w0,0x00b5fbbc | `CONDITIONAL_JUMP`
<a id="insn-00b5fbb4"></a> `00b5fbb4` | `80 00 f8 37` | tbnz w0,#0x1f,0x00b5fbc4 | `CONDITIONAL_JUMP`
<a id="insn-00b5fbb8"></a> `00b5fbb8` | `04 00 00 14` | b 0x00b5fbc8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b5fbbc"></a> `00b5fbbc` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00b5fbc0"></a> `00b5fbc0` | `42 00 00 54` | b.cs 0x00b5fbc8 | `CONDITIONAL_JUMP`
<a id="insn-00b5fbc4"></a> `00b5fbc4` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00b5fbc8"></a> `00b5fbc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b5fbcc"></a> `00b5fbcc` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5fbd0"></a> `00b5fbd0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5fbd4"></a> `00b5fbd4` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5fbd8"></a> `00b5fbd8` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00b5fbdc"></a> `00b5fbdc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5facc`](#insn-00b5facc) 範囲 `[['00b5facc', '00b5fae3']]`
  - `FALL_THROUGH` [`00b5fae0`](#insn-00b5fae0) → [`00b5fae4`](#insn-00b5fae4)
- ブロック [`00b5fae4`](#insn-00b5fae4) 範囲 `[['00b5fae4', '00b5faeb']]`
  - `CONDITIONAL_JUMP` [`00b5fae8`](#insn-00b5fae8) → [`00b5fbc4`](#insn-00b5fbc4)
  - `FALL_THROUGH` [`00b5fae8`](#insn-00b5fae8) → [`00b5faec`](#insn-00b5faec)
- ブロック [`00b5faec`](#insn-00b5faec) 範囲 `[['00b5faec', '00b5faef']]`
  - `FALL_THROUGH` [`00b5faec`](#insn-00b5faec) → [`00b5faf0`](#insn-00b5faf0)
- ブロック [`00b5faf0`](#insn-00b5faf0) 範囲 `[['00b5faf0', '00b5fb07']]`
  - `FALL_THROUGH` [`00b5fb04`](#insn-00b5fb04) → [`00b5fb08`](#insn-00b5fb08)
- ブロック [`00b5fb08`](#insn-00b5fb08) 範囲 `[['00b5fb08', '00b5fb0b']]`
  - `UNCONDITIONAL_JUMP` [`00b5fb08`](#insn-00b5fb08) → [`00b5fb30`](#insn-00b5fb30)
- ブロック [`00b5fb0c`](#insn-00b5fb0c) 範囲 `[['00b5fb0c', '00b5fb17']]`
  - `FALL_THROUGH` [`00b5fb14`](#insn-00b5fb14) → [`00b5fb18`](#insn-00b5fb18)
- ブロック [`00b5fb18`](#insn-00b5fb18) 範囲 `[['00b5fb18', '00b5fb1b']]`
  - `FALL_THROUGH` [`00b5fb18`](#insn-00b5fb18) → [`00b5fb1c`](#insn-00b5fb1c)
- ブロック [`00b5fb1c`](#insn-00b5fb1c) 範囲 `[['00b5fb1c', '00b5fb23']]`
  - `FALL_THROUGH` [`00b5fb20`](#insn-00b5fb20) → [`00b5fb24`](#insn-00b5fb24)
- ブロック [`00b5fb24`](#insn-00b5fb24) 範囲 `[['00b5fb24', '00b5fb2f']]`
  - `CONDITIONAL_JUMP` [`00b5fb2c`](#insn-00b5fb2c) → [`00b5fb70`](#insn-00b5fb70)
  - `FALL_THROUGH` [`00b5fb2c`](#insn-00b5fb2c) → [`00b5fb30`](#insn-00b5fb30)
- ブロック [`00b5fb30`](#insn-00b5fb30) 範囲 `[['00b5fb30', '00b5fb37']]`
  - `FALL_THROUGH` [`00b5fb34`](#insn-00b5fb34) → [`00b5fb38`](#insn-00b5fb38)
- ブロック [`00b5fb38`](#insn-00b5fb38) 範囲 `[['00b5fb38', '00b5fb43']]`
  - `FALL_THROUGH` [`00b5fb40`](#insn-00b5fb40) → [`00b5fb44`](#insn-00b5fb44)
- ブロック [`00b5fb44`](#insn-00b5fb44) 範囲 `[['00b5fb44', '00b5fb53']]`
  - `CONDITIONAL_JUMP` [`00b5fb50`](#insn-00b5fb50) → [`00b5fb0c`](#insn-00b5fb0c)
  - `FALL_THROUGH` [`00b5fb50`](#insn-00b5fb50) → [`00b5fb54`](#insn-00b5fb54)
- ブロック [`00b5fb54`](#insn-00b5fb54) 範囲 `[['00b5fb54', '00b5fb57']]`
  - `FALL_THROUGH` [`00b5fb54`](#insn-00b5fb54) → [`00b5fb58`](#insn-00b5fb58)
- ブロック [`00b5fb58`](#insn-00b5fb58) 範囲 `[['00b5fb58', '00b5fb67']]`
  - `FALL_THROUGH` [`00b5fb64`](#insn-00b5fb64) → [`00b5fb68`](#insn-00b5fb68)
- ブロック [`00b5fb68`](#insn-00b5fb68) 範囲 `[['00b5fb68', '00b5fb6b']]`
  - `CONDITIONAL_JUMP` [`00b5fb68`](#insn-00b5fb68) → [`00b5fb1c`](#insn-00b5fb1c)
  - `FALL_THROUGH` [`00b5fb68`](#insn-00b5fb68) → [`00b5fb6c`](#insn-00b5fb6c)
- ブロック [`00b5fb6c`](#insn-00b5fb6c) 範囲 `[['00b5fb6c', '00b5fb6f']]`
  - `UNCONDITIONAL_JUMP` [`00b5fb6c`](#insn-00b5fb6c) → [`00b5fb0c`](#insn-00b5fb0c)
- ブロック [`00b5fb70`](#insn-00b5fb70) 範囲 `[['00b5fb70', '00b5fb73']]`
  - `FALL_THROUGH` [`00b5fb70`](#insn-00b5fb70) → [`00b5fb74`](#insn-00b5fb74)
- ブロック [`00b5fb74`](#insn-00b5fb74) 範囲 `[['00b5fb74', '00b5fb77']]`
  - `CONDITIONAL_JUMP` [`00b5fb74`](#insn-00b5fb74) → [`00b5fbc4`](#insn-00b5fbc4)
  - `FALL_THROUGH` [`00b5fb74`](#insn-00b5fb74) → [`00b5fb78`](#insn-00b5fb78)
- ブロック [`00b5fb78`](#insn-00b5fb78) 範囲 `[['00b5fb78', '00b5fb87']]`
  - `FALL_THROUGH` [`00b5fb84`](#insn-00b5fb84) → [`00b5fb88`](#insn-00b5fb88)
- ブロック [`00b5fb88`](#insn-00b5fb88) 範囲 `[['00b5fb88', '00b5fb93']]`
  - `FALL_THROUGH` [`00b5fb90`](#insn-00b5fb90) → [`00b5fb94`](#insn-00b5fb94)
- ブロック [`00b5fb94`](#insn-00b5fb94) 範囲 `[['00b5fb94', '00b5fb9b']]`
  - `CONDITIONAL_JUMP` [`00b5fb98`](#insn-00b5fb98) → [`00b5fbbc`](#insn-00b5fbbc)
  - `FALL_THROUGH` [`00b5fb98`](#insn-00b5fb98) → [`00b5fb9c`](#insn-00b5fb9c)
- ブロック [`00b5fb9c`](#insn-00b5fb9c) 範囲 `[['00b5fb9c', '00b5fbab']]`
  - `FALL_THROUGH` [`00b5fba8`](#insn-00b5fba8) → [`00b5fbac`](#insn-00b5fbac)
- ブロック [`00b5fbac`](#insn-00b5fbac) 範囲 `[['00b5fbac', '00b5fbb3']]`
  - `CONDITIONAL_JUMP` [`00b5fbb0`](#insn-00b5fbb0) → [`00b5fbbc`](#insn-00b5fbbc)
  - `FALL_THROUGH` [`00b5fbb0`](#insn-00b5fbb0) → [`00b5fbb4`](#insn-00b5fbb4)
- ブロック [`00b5fbb4`](#insn-00b5fbb4) 範囲 `[['00b5fbb4', '00b5fbb7']]`
  - `CONDITIONAL_JUMP` [`00b5fbb4`](#insn-00b5fbb4) → [`00b5fbc4`](#insn-00b5fbc4)
  - `FALL_THROUGH` [`00b5fbb4`](#insn-00b5fbb4) → [`00b5fbb8`](#insn-00b5fbb8)
- ブロック [`00b5fbb8`](#insn-00b5fbb8) 範囲 `[['00b5fbb8', '00b5fbbb']]`
  - `UNCONDITIONAL_JUMP` [`00b5fbb8`](#insn-00b5fbb8) → [`00b5fbc8`](#insn-00b5fbc8)
- ブロック [`00b5fbbc`](#insn-00b5fbbc) 範囲 `[['00b5fbbc', '00b5fbc3']]`
  - `CONDITIONAL_JUMP` [`00b5fbc0`](#insn-00b5fbc0) → [`00b5fbc8`](#insn-00b5fbc8)
  - `FALL_THROUGH` [`00b5fbc0`](#insn-00b5fbc0) → [`00b5fbc4`](#insn-00b5fbc4)
- ブロック [`00b5fbc4`](#insn-00b5fbc4) 範囲 `[['00b5fbc4', '00b5fbc7']]`
  - `FALL_THROUGH` [`00b5fbc4`](#insn-00b5fbc4) → [`00b5fbc8`](#insn-00b5fbc8)
- ブロック [`00b5fbc8`](#insn-00b5fbc8) 範囲 `[['00b5fbc8', '00b5fbdf']]`

## 命令位置別の参照

- [`00b5facc`](#insn-00b5facc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fad0`](#insn-00b5fad0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fad4`](#insn-00b5fad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fad8`](#insn-00b5fad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fae8`](#insn-00b5fae8) → [`00b5fbc4`](#insn-00b5fbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb08`](#insn-00b5fb08) → [`00b5fb30`](#insn-00b5fb30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb2c`](#insn-00b5fb2c) → [`00b5fb70`](#insn-00b5fb70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb50`](#insn-00b5fb50) → [`00b5fb0c`](#insn-00b5fb0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb64`](#insn-00b5fb64) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb68`](#insn-00b5fb68) → [`00b5fb1c`](#insn-00b5fb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb6c`](#insn-00b5fb6c) → [`00b5fb0c`](#insn-00b5fb0c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb74`](#insn-00b5fb74) → [`00b5fbc4`](#insn-00b5fbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fb98`](#insn-00b5fb98) → [`00b5fbbc`](#insn-00b5fbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbac`](#insn-00b5fbac) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbb0`](#insn-00b5fbb0) → [`00b5fbbc`](#insn-00b5fbbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbb4`](#insn-00b5fbb4) → [`00b5fbc4`](#insn-00b5fbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbb8`](#insn-00b5fbb8) → [`00b5fbc8`](#insn-00b5fbc8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbc0`](#insn-00b5fbc0) → [`00b5fbc8`](#insn-00b5fbc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbcc`](#insn-00b5fbcc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbd0`](#insn-00b5fbd0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5fbd4`](#insn-00b5fbd4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5facc`](#insn-00b5facc)

~~~json
{
  "source": "00b5facc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fad0`](#insn-00b5fad0)

~~~json
{
  "source": "00b5fad0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fad4`](#insn-00b5fad4)

~~~json
{
  "source": "00b5fad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fad8`](#insn-00b5fad8)

~~~json
{
  "source": "00b5fad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fae8`](#insn-00b5fae8)

~~~json
{
  "source": "00b5fae8",
  "target": "00b5fbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb08`](#insn-00b5fb08)

~~~json
{
  "source": "00b5fb08",
  "target": "00b5fb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb2c`](#insn-00b5fb2c)

~~~json
{
  "source": "00b5fb2c",
  "target": "00b5fb70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb50`](#insn-00b5fb50)

~~~json
{
  "source": "00b5fb50",
  "target": "00b5fb0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb64`](#insn-00b5fb64)

~~~json
{
  "source": "00b5fb64",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5fb68`](#insn-00b5fb68)

~~~json
{
  "source": "00b5fb68",
  "target": "00b5fb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb6c`](#insn-00b5fb6c)

~~~json
{
  "source": "00b5fb6c",
  "target": "00b5fb0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb74`](#insn-00b5fb74)

~~~json
{
  "source": "00b5fb74",
  "target": "00b5fbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fb98`](#insn-00b5fb98)

~~~json
{
  "source": "00b5fb98",
  "target": "00b5fbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbac`](#insn-00b5fbac)

~~~json
{
  "source": "00b5fbac",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5fbb0`](#insn-00b5fbb0)

~~~json
{
  "source": "00b5fbb0",
  "target": "00b5fbbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbb4`](#insn-00b5fbb4)

~~~json
{
  "source": "00b5fbb4",
  "target": "00b5fbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbb8`](#insn-00b5fbb8)

~~~json
{
  "source": "00b5fbb8",
  "target": "00b5fbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbc0`](#insn-00b5fbc0)

~~~json
{
  "source": "00b5fbc0",
  "target": "00b5fbc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbcc`](#insn-00b5fbcc)

~~~json
{
  "source": "00b5fbcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbd0`](#insn-00b5fbd0)

~~~json
{
  "source": "00b5fbd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5fbd4`](#insn-00b5fbd4)

~~~json
{
  "source": "00b5fbd4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

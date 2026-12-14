# 00badce8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00baa3ac`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-b8cc95bceceeca3de932156844b1e8a3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00badce8",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_",
  "size": 288,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1cdcfc894414ba7a7609e5da440db224a4a4cf91ffb33f82cf651a255899d21a",
  "source_text_sha256": "1cdcfc894414ba7a7609e5da440db224a4a4cf91ffb33f82cf651a255899d21a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00badce8",
        "00bade07"
      ]
    ],
    "bytes_sha256": "ecd65e34865ce8e836a99d8270bbd949bd2bc9a000a44964eae80e8cbcbcdb8a",
    "instruction_count": 72,
    "instruction_bytes": 288,
    "body_bytes": 288,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61b90](../00c61/00c61b90.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2291 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_
                 (long param_1,undefined8 *param_2,byte *param_3)

{
  ulong uVar1;
  size_t __n;
  void *__s2;
  ulong uVar2;
  byte *__s1;
  byte bVar3;
  int iVar4;
  long *plVar5;
  long *plVar6;
  long *plVar7;
  void *__s1_00;
  
  plVar5 = (long *)(param_1 + 8);
  plVar6 = (long *)*plVar5;
  if (plVar6 == (long *)0x0) {
    *param_2 = plVar5;
    return plVar5;
  }
  uVar2 = *(ulong *)(param_3 + 8);
  __s1 = *(byte **)(param_3 + 0x10);
  plVar5 = (long *)(param_1 + 8);
  if ((*param_3 & 1) == 0) {
    __s1 = param_3 + 1;
    uVar2 = (ulong)(*param_3 >> 1);
  }
  do {
    while( true ) {
      plVar7 = plVar6;
      bVar3 = *(byte *)(plVar7 + 4);
      uVar1 = (ulong)(bVar3 >> 1);
      if ((bVar3 & 1) != 0) {
        uVar1 = plVar7[5];
      }
      __n = uVar1;
      if (uVar2 <= uVar1) {
        __n = uVar2;
      }
      if (__n == 0) break;
      __s1_00 = (void *)plVar7[6];
      __s2 = __s1_00;
      if ((bVar3 & 1) == 0) {
        __s2 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1,__s2,__n);
      if (iVar4 == 0) break;
      if (iVar4 < 0) goto LAB_00badd9c;
LAB_00baddb4:
      if ((bVar3 & 1) == 0) {
        __s1_00 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1_00,__s1,__n);
      if (iVar4 == 0) goto LAB_00badd34;
      if (-1 < iVar4) goto LAB_00baddd0;
LAB_00badd3c:
      plVar5 = plVar7 + 1;
      plVar6 = (long *)*plVar5;
      if ((long *)*plVar5 == (long *)0x0) {
LAB_00baddd0:
        *param_2 = plVar7;
        return plVar5;
      }
    }
                    /* try { // try from 00badd98 to 00cadda3 has its CatchHandler @ 00bb07a4 */
    if (uVar1 <= uVar2) {
      if (__n != 0) {
        __s1_00 = (void *)plVar7[6];
        goto LAB_00baddb4;
      }
LAB_00badd34:
      if (uVar2 <= uVar1) goto LAB_00baddd0;
      goto LAB_00badd3c;
    }
LAB_00badd9c:
    plVar5 = plVar7;
    plVar6 = (long *)*plVar7;
    if ((long *)*plVar7 == (long *)0x0) {
      *param_2 = plVar7;
      return plVar7;
    }
  } while( true );
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00badce8"></a> `00badce8` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00badcec"></a> `00badcec` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00badcf0"></a> `00badcf0` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00badcf4"></a> `00badcf4` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00badcf8"></a> `00badcf8` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00badcfc"></a> `00badcfc` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00badd00"></a> `00badd00` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00badd04"></a> `00badd04` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00badd08"></a> `00badd08` | `97 8e 40 f8` | ldr x23,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00badd0c"></a> `00badd0c` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00badd10"></a> `00badd10` | `57 06 00 b4` | cbz x23,0x00baddd8 | `CONDITIONAL_JUMP`
<a id="insn-00badd14"></a> `00badd14` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00badd18"></a> `00badd18` | `49 a8 40 a9` | ldp x9,x10,[x2, #0x8] | `FALL_THROUGH`
<a id="insn-00badd1c"></a> `00badd1c` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00badd20"></a> `00badd20` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00badd24"></a> `00badd24` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00badd28"></a> `00badd28` | `78 01 89 9a` | csel x24,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00badd2c"></a> `00badd2c` | `55 15 82 9a` | csinc x21,x10,x2,ne | `FALL_THROUGH`
<a id="insn-00badd30"></a> `00badd30` | `07 00 00 14` | b 0x00badd4c | `UNCONDITIONAL_JUMP`
<a id="insn-00badd34"></a> `00badd34` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00badd38"></a> `00badd38` | `c2 04 00 54` | b.cs 0x00baddd0 | `CONDITIONAL_JUMP`
<a id="insn-00badd3c"></a> `00badd3c` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00badd40"></a> `00badd40` | `88 8e 40 f8` | ldr x8,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00badd44"></a> `00badd44` | `68 04 00 b4` | cbz x8,0x00baddd0 | `CONDITIONAL_JUMP`
<a id="insn-00badd48"></a> `00badd48` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00badd4c"></a> `00badd4c` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00badd50"></a> `00badd50` | `5b 0f 42 38` | ldrb w27,[x26, #0x20]! | `FALL_THROUGH`
<a id="insn-00badd54"></a> `00badd54` | `48 07 40 f9` | ldr x8,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00badd58"></a> `00badd58` | `69 ff 41 d3` | lsr x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00badd5c"></a> `00badd5c` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00badd60"></a> `00badd60` | `39 01 88 9a` | csel x25,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00badd64"></a> `00badd64` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00badd68"></a> `00badd68` | `36 33 98 9a` | csel x22,x25,x24,cc | `FALL_THROUGH`
<a id="insn-00badd6c"></a> `00badd6c` | `56 01 00 b4` | cbz x22,0x00badd94 | `CONDITIONAL_JUMP`
<a id="insn-00badd70"></a> `00badd70` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00badd74"></a> `00badd74` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00badd78"></a> `00badd78` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00badd7c"></a> `00badd7c` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00badd80"></a> `00badd80` | `81 17 9a 9a` | csinc x1,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00badd84"></a> `00badd84` | `c7 bb 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00badd88"></a> `00badd88` | `60 00 00 34` | cbz w0,0x00badd94 | `CONDITIONAL_JUMP`
<a id="insn-00badd8c"></a> `00badd8c` | `80 00 f8 37` | tbnz w0,#0x1f,0x00badd9c | `CONDITIONAL_JUMP`
<a id="insn-00badd90"></a> `00badd90` | `09 00 00 14` | b 0x00baddb4 | `UNCONDITIONAL_JUMP`
<a id="insn-00badd94"></a> `00badd94` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00badd98"></a> `00badd98` | `a2 00 00 54` | b.cs 0x00baddac | `CONDITIONAL_JUMP`
<a id="insn-00badd9c"></a> `00badd9c` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00badda0"></a> `00badda0` | `08 02 00 b4` | cbz x8,0x00badde0 | `CONDITIONAL_JUMP`
<a id="insn-00badda4"></a> `00badda4` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00badda8"></a> `00badda8` | `e8 ff ff 17` | b 0x00badd48 | `UNCONDITIONAL_JUMP`
<a id="insn-00baddac"></a> `00baddac` | `56 fc ff b4` | cbz x22,0x00badd34 | `CONDITIONAL_JUMP`
<a id="insn-00baddb0"></a> `00baddb0` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00baddb4"></a> `00baddb4` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00baddb8"></a> `00baddb8` | `80 17 9a 9a` | csinc x0,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00baddbc"></a> `00baddbc` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00baddc0"></a> `00baddc0` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00baddc4"></a> `00baddc4` | `b7 bb 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00baddc8"></a> `00baddc8` | `60 fb ff 34` | cbz w0,0x00badd34 | `CONDITIONAL_JUMP`
<a id="insn-00baddcc"></a> `00baddcc` | `80 fb ff 37` | tbnz w0,#0x1f,0x00badd3c | `CONDITIONAL_JUMP`
<a id="insn-00baddd0"></a> `00baddd0` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00baddd4"></a> `00baddd4` | `05 00 00 14` | b 0x00badde8 | `UNCONDITIONAL_JUMP`
<a id="insn-00baddd8"></a> `00baddd8` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00badddc"></a> `00badddc` | `03 00 00 14` | b 0x00badde8 | `UNCONDITIONAL_JUMP`
<a id="insn-00badde0"></a> `00badde0` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00badde4"></a> `00badde4` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00badde8"></a> `00badde8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00baddec"></a> `00baddec` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00baddf0"></a> `00baddf0` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00baddf4"></a> `00baddf4` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00baddf8"></a> `00baddf8` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00baddfc"></a> `00baddfc` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bade00"></a> `00bade00` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00bade04"></a> `00bade04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00badce8`](#insn-00badce8) 範囲 `[['00badce8', '00badd13']]`
  - `CONDITIONAL_JUMP` [`00badd10`](#insn-00badd10) → [`00baddd8`](#insn-00baddd8)
  - `FALL_THROUGH` [`00badd10`](#insn-00badd10) → [`00badd14`](#insn-00badd14)
- ブロック [`00badd14`](#insn-00badd14) 範囲 `[['00badd14', '00badd33']]`
  - `UNCONDITIONAL_JUMP` [`00badd30`](#insn-00badd30) → [`00badd4c`](#insn-00badd4c)
- ブロック [`00badd34`](#insn-00badd34) 範囲 `[['00badd34', '00badd3b']]`
  - `CONDITIONAL_JUMP` [`00badd38`](#insn-00badd38) → [`00baddd0`](#insn-00baddd0)
  - `FALL_THROUGH` [`00badd38`](#insn-00badd38) → [`00badd3c`](#insn-00badd3c)
- ブロック [`00badd3c`](#insn-00badd3c) 範囲 `[['00badd3c', '00badd47']]`
  - `CONDITIONAL_JUMP` [`00badd44`](#insn-00badd44) → [`00baddd0`](#insn-00baddd0)
  - `FALL_THROUGH` [`00badd44`](#insn-00badd44) → [`00badd48`](#insn-00badd48)
- ブロック [`00badd48`](#insn-00badd48) 範囲 `[['00badd48', '00badd4b']]`
  - `FALL_THROUGH` [`00badd48`](#insn-00badd48) → [`00badd4c`](#insn-00badd4c)
- ブロック [`00badd4c`](#insn-00badd4c) 範囲 `[['00badd4c', '00badd6f']]`
  - `CONDITIONAL_JUMP` [`00badd6c`](#insn-00badd6c) → [`00badd94`](#insn-00badd94)
  - `FALL_THROUGH` [`00badd6c`](#insn-00badd6c) → [`00badd70`](#insn-00badd70)
- ブロック [`00badd70`](#insn-00badd70) 範囲 `[['00badd70', '00badd8b']]`
  - `CONDITIONAL_JUMP` [`00badd88`](#insn-00badd88) → [`00badd94`](#insn-00badd94)
  - `FALL_THROUGH` [`00badd88`](#insn-00badd88) → [`00badd8c`](#insn-00badd8c)
- ブロック [`00badd8c`](#insn-00badd8c) 範囲 `[['00badd8c', '00badd8f']]`
  - `CONDITIONAL_JUMP` [`00badd8c`](#insn-00badd8c) → [`00badd9c`](#insn-00badd9c)
  - `FALL_THROUGH` [`00badd8c`](#insn-00badd8c) → [`00badd90`](#insn-00badd90)
- ブロック [`00badd90`](#insn-00badd90) 範囲 `[['00badd90', '00badd93']]`
  - `UNCONDITIONAL_JUMP` [`00badd90`](#insn-00badd90) → [`00baddb4`](#insn-00baddb4)
- ブロック [`00badd94`](#insn-00badd94) 範囲 `[['00badd94', '00badd97']]`
  - `FALL_THROUGH` [`00badd94`](#insn-00badd94) → [`00badd98`](#insn-00badd98)
- ブロック [`00badd98`](#insn-00badd98) 範囲 `[['00badd98', '00badd9b']]`
  - `CONDITIONAL_JUMP` [`00badd98`](#insn-00badd98) → [`00baddac`](#insn-00baddac)
  - `FALL_THROUGH` [`00badd98`](#insn-00badd98) → [`00badd9c`](#insn-00badd9c)
- ブロック [`00badd9c`](#insn-00badd9c) 範囲 `[['00badd9c', '00badda3']]`
  - `CONDITIONAL_JUMP` [`00badda0`](#insn-00badda0) → [`00badde0`](#insn-00badde0)
  - `FALL_THROUGH` [`00badda0`](#insn-00badda0) → [`00badda4`](#insn-00badda4)
- ブロック [`00badda4`](#insn-00badda4) 範囲 `[['00badda4', '00baddab']]`
  - `UNCONDITIONAL_JUMP` [`00badda8`](#insn-00badda8) → [`00badd48`](#insn-00badd48)
- ブロック [`00baddac`](#insn-00baddac) 範囲 `[['00baddac', '00baddaf']]`
  - `CONDITIONAL_JUMP` [`00baddac`](#insn-00baddac) → [`00badd34`](#insn-00badd34)
  - `FALL_THROUGH` [`00baddac`](#insn-00baddac) → [`00baddb0`](#insn-00baddb0)
- ブロック [`00baddb0`](#insn-00baddb0) 範囲 `[['00baddb0', '00baddb3']]`
  - `FALL_THROUGH` [`00baddb0`](#insn-00baddb0) → [`00baddb4`](#insn-00baddb4)
- ブロック [`00baddb4`](#insn-00baddb4) 範囲 `[['00baddb4', '00baddcb']]`
  - `CONDITIONAL_JUMP` [`00baddc8`](#insn-00baddc8) → [`00badd34`](#insn-00badd34)
  - `FALL_THROUGH` [`00baddc8`](#insn-00baddc8) → [`00baddcc`](#insn-00baddcc)
- ブロック [`00baddcc`](#insn-00baddcc) 範囲 `[['00baddcc', '00baddcf']]`
  - `CONDITIONAL_JUMP` [`00baddcc`](#insn-00baddcc) → [`00badd3c`](#insn-00badd3c)
  - `FALL_THROUGH` [`00baddcc`](#insn-00baddcc) → [`00baddd0`](#insn-00baddd0)
- ブロック [`00baddd0`](#insn-00baddd0) 範囲 `[['00baddd0', '00baddd7']]`
  - `UNCONDITIONAL_JUMP` [`00baddd4`](#insn-00baddd4) → [`00badde8`](#insn-00badde8)
- ブロック [`00baddd8`](#insn-00baddd8) 範囲 `[['00baddd8', '00badddf']]`
  - `UNCONDITIONAL_JUMP` [`00badddc`](#insn-00badddc) → [`00badde8`](#insn-00badde8)
- ブロック [`00badde0`](#insn-00badde0) 範囲 `[['00badde0', '00badde7']]`
  - `FALL_THROUGH` [`00badde4`](#insn-00badde4) → [`00badde8`](#insn-00badde8)
- ブロック [`00badde8`](#insn-00badde8) 範囲 `[['00badde8', '00bade07']]`

## 命令位置別の参照

- [`00badce8`](#insn-00badce8) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcec`](#insn-00badcec) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcf0`](#insn-00badcf0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcf4`](#insn-00badcf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcf8`](#insn-00badcf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badcfc`](#insn-00badcfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd10`](#insn-00badd10) → [`00baddd8`](#insn-00baddd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd30`](#insn-00badd30) → [`00badd4c`](#insn-00badd4c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd38`](#insn-00badd38) → [`00baddd0`](#insn-00baddd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd44`](#insn-00badd44) → [`00baddd0`](#insn-00baddd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd6c`](#insn-00badd6c) → [`00badd94`](#insn-00badd94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd84`](#insn-00badd84) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00badd88`](#insn-00badd88) → [`00badd94`](#insn-00badd94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd8c`](#insn-00badd8c) → [`00badd9c`](#insn-00badd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd90`](#insn-00badd90) → [`00baddb4`](#insn-00baddb4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badd98`](#insn-00badd98) → [`00baddac`](#insn-00baddac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badda0`](#insn-00badda0) → [`00badde0`](#insn-00badde0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badda8`](#insn-00badda8) → [`00badd48`](#insn-00badd48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddac`](#insn-00baddac) → [`00badd34`](#insn-00badd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddc4`](#insn-00baddc4) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00baddc8`](#insn-00baddc8) → [`00badd34`](#insn-00badd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddcc`](#insn-00baddcc) → [`00badd3c`](#insn-00badd3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddd4`](#insn-00baddd4) → [`00badde8`](#insn-00badde8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00badddc`](#insn-00badddc) → [`00badde8`](#insn-00badde8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddec`](#insn-00baddec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddf0`](#insn-00baddf0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddf4`](#insn-00baddf4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddf8`](#insn-00baddf8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00baddfc`](#insn-00baddfc) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00badce8`](#insn-00badce8)

~~~json
{
  "source": "00badce8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcec`](#insn-00badcec)

~~~json
{
  "source": "00badcec",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcf0`](#insn-00badcf0)

~~~json
{
  "source": "00badcf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcf4`](#insn-00badcf4)

~~~json
{
  "source": "00badcf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcf8`](#insn-00badcf8)

~~~json
{
  "source": "00badcf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badcfc`](#insn-00badcfc)

~~~json
{
  "source": "00badcfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd10`](#insn-00badd10)

~~~json
{
  "source": "00badd10",
  "target": "00baddd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd30`](#insn-00badd30)

~~~json
{
  "source": "00badd30",
  "target": "00badd4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd38`](#insn-00badd38)

~~~json
{
  "source": "00badd38",
  "target": "00baddd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd44`](#insn-00badd44)

~~~json
{
  "source": "00badd44",
  "target": "00baddd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd6c`](#insn-00badd6c)

~~~json
{
  "source": "00badd6c",
  "target": "00badd94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd84`](#insn-00badd84)

~~~json
{
  "source": "00badd84",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00badd88`](#insn-00badd88)

~~~json
{
  "source": "00badd88",
  "target": "00badd94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd8c`](#insn-00badd8c)

~~~json
{
  "source": "00badd8c",
  "target": "00badd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd90`](#insn-00badd90)

~~~json
{
  "source": "00badd90",
  "target": "00baddb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badd98`](#insn-00badd98)

~~~json
{
  "source": "00badd98",
  "target": "00baddac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badda0`](#insn-00badda0)

~~~json
{
  "source": "00badda0",
  "target": "00badde0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badda8`](#insn-00badda8)

~~~json
{
  "source": "00badda8",
  "target": "00badd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddac`](#insn-00baddac)

~~~json
{
  "source": "00baddac",
  "target": "00badd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddc4`](#insn-00baddc4)

~~~json
{
  "source": "00baddc4",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00baddc8`](#insn-00baddc8)

~~~json
{
  "source": "00baddc8",
  "target": "00badd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddcc`](#insn-00baddcc)

~~~json
{
  "source": "00baddcc",
  "target": "00badd3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddd4`](#insn-00baddd4)

~~~json
{
  "source": "00baddd4",
  "target": "00badde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00badddc`](#insn-00badddc)

~~~json
{
  "source": "00badddc",
  "target": "00badde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddec`](#insn-00baddec)

~~~json
{
  "source": "00baddec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddf0`](#insn-00baddf0)

~~~json
{
  "source": "00baddf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddf4`](#insn-00baddf4)

~~~json
{
  "source": "00baddf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddf8`](#insn-00baddf8)

~~~json
{
  "source": "00baddf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00baddfc`](#insn-00baddfc)

~~~json
{
  "source": "00baddfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bb0acc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bad190`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad190.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-8ea74358b88ca9caddb98f1f732c4873)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb0acc",
  "name": "_ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_",
  "size": 288,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "effde1b89b3b5bf67fa66eafdf32ceeb6df7144c368ec6476040f1643b984739",
  "source_text_sha256": "effde1b89b3b5bf67fa66eafdf32ceeb6df7144c368ec6476040f1643b984739",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb0acc",
        "00bb0beb"
      ]
    ],
    "bytes_sha256": "89c42582bcb0383d222aea5e82ed1ca6ae62ff9c6d959e2b22b9737c7f81b161",
    "instruction_count": 72,
    "instruction_bytes": 288,
    "body_bytes": 288,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61bd0](../00c61/00c61bd0.md)

## 呼び出し先

- [00c5cca0](../00c5c/00c5cca0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2839 bytes

~~~c

long * _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE12__find_equalIS7_EERPNS_16__tree_node_baseIPvEERPNS_15__tree_end_nodeISM_EERKT_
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
  
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0a00 with catch @ 00bb0ad0
                        */
  plVar5 = (long *)(param_1 + 8);
  plVar6 = (long *)*plVar5;
  if (plVar6 == (long *)0x0) {
    *param_2 = plVar5;
                    /* try { // try from 00bb0bd4 to 00cb0bdf has its CatchHandler @ 00bb0d14 */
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
                    /* try { // try from 00bb0b60 to 00cb0b6b has its CatchHandler @ 00bb0d44 */
      if ((bVar3 & 1) == 0) {
        __s2 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1,__s2,__n);
      if (iVar4 == 0) break;
      if (iVar4 < 0) goto LAB_00bb0b80;
LAB_00bb0b98:
      if ((bVar3 & 1) == 0) {
        __s1_00 = (void *)((long)plVar7 + 0x21);
      }
      iVar4 = memcmp(__s1_00,__s1,__n);
      if (iVar4 == 0) goto LAB_00bb0b18;
      if (-1 < iVar4) goto LAB_00bb0bb4;
LAB_00bb0b20:
      plVar5 = plVar7 + 1;
      plVar6 = (long *)*plVar5;
      if ((long *)*plVar5 == (long *)0x0) {
LAB_00bb0bb4:
                    /* try { // try from 00bb0bb4 to 00cb0bbf has its CatchHandler @ 00bb0d18 */
        *param_2 = plVar7;
        return plVar5;
      }
    }
    if (uVar1 <= uVar2) {
      if (__n != 0) {
        __s1_00 = (void *)plVar7[6];
        goto LAB_00bb0b98;
      }
LAB_00bb0b18:
                    /* catch(type#1 @ 00000000) { ... } // from try @ 00bb0cdc with catch @ 00bb0b18
                        */
      if (uVar2 <= uVar1) goto LAB_00bb0bb4;
      goto LAB_00bb0b20;
    }
LAB_00bb0b80:
                    /* try { // try from 00bb0b84 to 00cb0b8f has its CatchHandler @ 00bb0d40 */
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
<a id="insn-00bb0acc"></a> `00bb0acc` | `fc 6f ba a9` | stp x28,x27,[sp, #-0x60]! | `FALL_THROUGH`
<a id="insn-00bb0ad0"></a> `00bb0ad0` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0ad4"></a> `00bb0ad4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0ad8"></a> `00bb0ad8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0adc"></a> `00bb0adc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb0ae0"></a> `00bb0ae0` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb0ae4"></a> `00bb0ae4` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bb0ae8"></a> `00bb0ae8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bb0aec"></a> `00bb0aec` | `97 8e 40 f8` | ldr x23,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00bb0af0"></a> `00bb0af0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bb0af4"></a> `00bb0af4` | `57 06 00 b4` | cbz x23,0x00bb0bbc | `CONDITIONAL_JUMP`
<a id="insn-00bb0af8"></a> `00bb0af8` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00bb0afc"></a> `00bb0afc` | `49 a8 40 a9` | ldp x9,x10,[x2, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0b00"></a> `00bb0b00` | `14 20 00 91` | add x20,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bb0b04"></a> `00bb0b04` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b08"></a> `00bb0b08` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b0c"></a> `00bb0b0c` | `78 01 89 9a` | csel x24,x11,x9,eq | `FALL_THROUGH`
<a id="insn-00bb0b10"></a> `00bb0b10` | `55 15 82 9a` | csinc x21,x10,x2,ne | `FALL_THROUGH`
<a id="insn-00bb0b14"></a> `00bb0b14` | `07 00 00 14` | b 0x00bb0b30 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0b18"></a> `00bb0b18` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00bb0b1c"></a> `00bb0b1c` | `c2 04 00 54` | b.cs 0x00bb0bb4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b20"></a> `00bb0b20` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bb0b24"></a> `00bb0b24` | `88 8e 40 f8` | ldr x8,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-00bb0b28"></a> `00bb0b28` | `68 04 00 b4` | cbz x8,0x00bb0bb4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b2c"></a> `00bb0b2c` | `f7 03 08 aa` | mov x23,x8 | `FALL_THROUGH`
<a id="insn-00bb0b30"></a> `00bb0b30` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00bb0b34"></a> `00bb0b34` | `5b 0f 42 38` | ldrb w27,[x26, #0x20]! | `FALL_THROUGH`
<a id="insn-00bb0b38"></a> `00bb0b38` | `48 07 40 f9` | ldr x8,[x26, #0x8] | `FALL_THROUGH`
<a id="insn-00bb0b3c"></a> `00bb0b3c` | `69 ff 41 d3` | lsr x9,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b40"></a> `00bb0b40` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b44"></a> `00bb0b44` | `39 01 88 9a` | csel x25,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00bb0b48"></a> `00bb0b48` | `3f 03 18 eb` | cmp x25,x24 | `FALL_THROUGH`
<a id="insn-00bb0b4c"></a> `00bb0b4c` | `36 33 98 9a` | csel x22,x25,x24,cc | `FALL_THROUGH`
<a id="insn-00bb0b50"></a> `00bb0b50` | `56 01 00 b4` | cbz x22,0x00bb0b78 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b54"></a> `00bb0b54` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0b58"></a> `00bb0b58` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b5c"></a> `00bb0b5c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bb0b60"></a> `00bb0b60` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bb0b64"></a> `00bb0b64` | `81 17 9a 9a` | csinc x1,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00bb0b68"></a> `00bb0b68` | `4e b0 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0b6c"></a> `00bb0b6c` | `60 00 00 34` | cbz w0,0x00bb0b78 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b70"></a> `00bb0b70` | `80 00 f8 37` | tbnz w0,#0x1f,0x00bb0b80 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b74"></a> `00bb0b74` | `09 00 00 14` | b 0x00bb0b98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0b78"></a> `00bb0b78` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00bb0b7c"></a> `00bb0b7c` | `a2 00 00 54` | b.cs 0x00bb0b90 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b80"></a> `00bb0b80` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bb0b84"></a> `00bb0b84` | `08 02 00 b4` | cbz x8,0x00bb0bc4 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b88"></a> `00bb0b88` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bb0b8c"></a> `00bb0b8c` | `e8 ff ff 17` | b 0x00bb0b2c | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0b90"></a> `00bb0b90` | `56 fc ff b4` | cbz x22,0x00bb0b18 | `CONDITIONAL_JUMP`
<a id="insn-00bb0b94"></a> `00bb0b94` | `fc 1a 40 f9` | ldr x28,[x23, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0b98"></a> `00bb0b98` | `7f 03 00 72` | tst w27,#0x1 | `FALL_THROUGH`
<a id="insn-00bb0b9c"></a> `00bb0b9c` | `80 17 9a 9a` | csinc x0,x28,x26,ne | `FALL_THROUGH`
<a id="insn-00bb0ba0"></a> `00bb0ba0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bb0ba4"></a> `00bb0ba4` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bb0ba8"></a> `00bb0ba8` | `3e b0 02 94` | bl 0x00c5cca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb0bac"></a> `00bb0bac` | `60 fb ff 34` | cbz w0,0x00bb0b18 | `CONDITIONAL_JUMP`
<a id="insn-00bb0bb0"></a> `00bb0bb0` | `80 fb ff 37` | tbnz w0,#0x1f,0x00bb0b20 | `CONDITIONAL_JUMP`
<a id="insn-00bb0bb4"></a> `00bb0bb4` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00bb0bb8"></a> `00bb0bb8` | `05 00 00 14` | b 0x00bb0bcc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0bbc"></a> `00bb0bbc` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00bb0bc0"></a> `00bb0bc0` | `03 00 00 14` | b 0x00bb0bcc | `UNCONDITIONAL_JUMP`
<a id="insn-00bb0bc4"></a> `00bb0bc4` | `77 02 00 f9` | str x23,[x19] | `FALL_THROUGH`
<a id="insn-00bb0bc8"></a> `00bb0bc8` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-00bb0bcc"></a> `00bb0bcc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bb0bd0"></a> `00bb0bd0` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bb0bd4"></a> `00bb0bd4` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb0bd8"></a> `00bb0bd8` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb0bdc"></a> `00bb0bdc` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb0be0"></a> `00bb0be0` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb0be4"></a> `00bb0be4` | `fc 6f c6 a8` | ldp x28,x27,[sp], #0x60 | `FALL_THROUGH`
<a id="insn-00bb0be8"></a> `00bb0be8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb0acc`](#insn-00bb0acc) 範囲 `[['00bb0acc', '00bb0acf']]`
  - `FALL_THROUGH` [`00bb0acc`](#insn-00bb0acc) → [`00bb0ad0`](#insn-00bb0ad0)
- ブロック [`00bb0ad0`](#insn-00bb0ad0) 範囲 `[['00bb0ad0', '00bb0af7']]`
  - `CONDITIONAL_JUMP` [`00bb0af4`](#insn-00bb0af4) → [`00bb0bbc`](#insn-00bb0bbc)
  - `FALL_THROUGH` [`00bb0af4`](#insn-00bb0af4) → [`00bb0af8`](#insn-00bb0af8)
- ブロック [`00bb0af8`](#insn-00bb0af8) 範囲 `[['00bb0af8', '00bb0b13']]`
  - `FALL_THROUGH` [`00bb0b10`](#insn-00bb0b10) → [`00bb0b14`](#insn-00bb0b14)
- ブロック [`00bb0b14`](#insn-00bb0b14) 範囲 `[['00bb0b14', '00bb0b17']]`
  - `UNCONDITIONAL_JUMP` [`00bb0b14`](#insn-00bb0b14) → [`00bb0b30`](#insn-00bb0b30)
- ブロック [`00bb0b18`](#insn-00bb0b18) 範囲 `[['00bb0b18', '00bb0b1f']]`
  - `CONDITIONAL_JUMP` [`00bb0b1c`](#insn-00bb0b1c) → [`00bb0bb4`](#insn-00bb0bb4)
  - `FALL_THROUGH` [`00bb0b1c`](#insn-00bb0b1c) → [`00bb0b20`](#insn-00bb0b20)
- ブロック [`00bb0b20`](#insn-00bb0b20) 範囲 `[['00bb0b20', '00bb0b2b']]`
  - `CONDITIONAL_JUMP` [`00bb0b28`](#insn-00bb0b28) → [`00bb0bb4`](#insn-00bb0bb4)
  - `FALL_THROUGH` [`00bb0b28`](#insn-00bb0b28) → [`00bb0b2c`](#insn-00bb0b2c)
- ブロック [`00bb0b2c`](#insn-00bb0b2c) 範囲 `[['00bb0b2c', '00bb0b2f']]`
  - `FALL_THROUGH` [`00bb0b2c`](#insn-00bb0b2c) → [`00bb0b30`](#insn-00bb0b30)
- ブロック [`00bb0b30`](#insn-00bb0b30) 範囲 `[['00bb0b30', '00bb0b53']]`
  - `CONDITIONAL_JUMP` [`00bb0b50`](#insn-00bb0b50) → [`00bb0b78`](#insn-00bb0b78)
  - `FALL_THROUGH` [`00bb0b50`](#insn-00bb0b50) → [`00bb0b54`](#insn-00bb0b54)
- ブロック [`00bb0b54`](#insn-00bb0b54) 範囲 `[['00bb0b54', '00bb0b5f']]`
  - `FALL_THROUGH` [`00bb0b5c`](#insn-00bb0b5c) → [`00bb0b60`](#insn-00bb0b60)
- ブロック [`00bb0b60`](#insn-00bb0b60) 範囲 `[['00bb0b60', '00bb0b6f']]`
  - `CONDITIONAL_JUMP` [`00bb0b6c`](#insn-00bb0b6c) → [`00bb0b78`](#insn-00bb0b78)
  - `FALL_THROUGH` [`00bb0b6c`](#insn-00bb0b6c) → [`00bb0b70`](#insn-00bb0b70)
- ブロック [`00bb0b70`](#insn-00bb0b70) 範囲 `[['00bb0b70', '00bb0b73']]`
  - `CONDITIONAL_JUMP` [`00bb0b70`](#insn-00bb0b70) → [`00bb0b80`](#insn-00bb0b80)
  - `FALL_THROUGH` [`00bb0b70`](#insn-00bb0b70) → [`00bb0b74`](#insn-00bb0b74)
- ブロック [`00bb0b74`](#insn-00bb0b74) 範囲 `[['00bb0b74', '00bb0b77']]`
  - `UNCONDITIONAL_JUMP` [`00bb0b74`](#insn-00bb0b74) → [`00bb0b98`](#insn-00bb0b98)
- ブロック [`00bb0b78`](#insn-00bb0b78) 範囲 `[['00bb0b78', '00bb0b7f']]`
  - `CONDITIONAL_JUMP` [`00bb0b7c`](#insn-00bb0b7c) → [`00bb0b90`](#insn-00bb0b90)
  - `FALL_THROUGH` [`00bb0b7c`](#insn-00bb0b7c) → [`00bb0b80`](#insn-00bb0b80)
- ブロック [`00bb0b80`](#insn-00bb0b80) 範囲 `[['00bb0b80', '00bb0b83']]`
  - `FALL_THROUGH` [`00bb0b80`](#insn-00bb0b80) → [`00bb0b84`](#insn-00bb0b84)
- ブロック [`00bb0b84`](#insn-00bb0b84) 範囲 `[['00bb0b84', '00bb0b87']]`
  - `CONDITIONAL_JUMP` [`00bb0b84`](#insn-00bb0b84) → [`00bb0bc4`](#insn-00bb0bc4)
  - `FALL_THROUGH` [`00bb0b84`](#insn-00bb0b84) → [`00bb0b88`](#insn-00bb0b88)
- ブロック [`00bb0b88`](#insn-00bb0b88) 範囲 `[['00bb0b88', '00bb0b8f']]`
  - `UNCONDITIONAL_JUMP` [`00bb0b8c`](#insn-00bb0b8c) → [`00bb0b2c`](#insn-00bb0b2c)
- ブロック [`00bb0b90`](#insn-00bb0b90) 範囲 `[['00bb0b90', '00bb0b93']]`
  - `CONDITIONAL_JUMP` [`00bb0b90`](#insn-00bb0b90) → [`00bb0b18`](#insn-00bb0b18)
  - `FALL_THROUGH` [`00bb0b90`](#insn-00bb0b90) → [`00bb0b94`](#insn-00bb0b94)
- ブロック [`00bb0b94`](#insn-00bb0b94) 範囲 `[['00bb0b94', '00bb0b97']]`
  - `FALL_THROUGH` [`00bb0b94`](#insn-00bb0b94) → [`00bb0b98`](#insn-00bb0b98)
- ブロック [`00bb0b98`](#insn-00bb0b98) 範囲 `[['00bb0b98', '00bb0baf']]`
  - `CONDITIONAL_JUMP` [`00bb0bac`](#insn-00bb0bac) → [`00bb0b18`](#insn-00bb0b18)
  - `FALL_THROUGH` [`00bb0bac`](#insn-00bb0bac) → [`00bb0bb0`](#insn-00bb0bb0)
- ブロック [`00bb0bb0`](#insn-00bb0bb0) 範囲 `[['00bb0bb0', '00bb0bb3']]`
  - `CONDITIONAL_JUMP` [`00bb0bb0`](#insn-00bb0bb0) → [`00bb0b20`](#insn-00bb0b20)
  - `FALL_THROUGH` [`00bb0bb0`](#insn-00bb0bb0) → [`00bb0bb4`](#insn-00bb0bb4)
- ブロック [`00bb0bb4`](#insn-00bb0bb4) 範囲 `[['00bb0bb4', '00bb0bbb']]`
  - `UNCONDITIONAL_JUMP` [`00bb0bb8`](#insn-00bb0bb8) → [`00bb0bcc`](#insn-00bb0bcc)
- ブロック [`00bb0bbc`](#insn-00bb0bbc) 範囲 `[['00bb0bbc', '00bb0bc3']]`
  - `UNCONDITIONAL_JUMP` [`00bb0bc0`](#insn-00bb0bc0) → [`00bb0bcc`](#insn-00bb0bcc)
- ブロック [`00bb0bc4`](#insn-00bb0bc4) 範囲 `[['00bb0bc4', '00bb0bcb']]`
  - `FALL_THROUGH` [`00bb0bc8`](#insn-00bb0bc8) → [`00bb0bcc`](#insn-00bb0bcc)
- ブロック [`00bb0bcc`](#insn-00bb0bcc) 範囲 `[['00bb0bcc', '00bb0bd3']]`
  - `FALL_THROUGH` [`00bb0bd0`](#insn-00bb0bd0) → [`00bb0bd4`](#insn-00bb0bd4)
- ブロック [`00bb0bd4`](#insn-00bb0bd4) 範囲 `[['00bb0bd4', '00bb0beb']]`

## 命令位置別の参照

- [`00bb0acc`](#insn-00bb0acc) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ad0`](#insn-00bb0ad0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ad4`](#insn-00bb0ad4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ad8`](#insn-00bb0ad8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0adc`](#insn-00bb0adc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ae0`](#insn-00bb0ae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0af4`](#insn-00bb0af4) → [`00bb0bbc`](#insn-00bb0bbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b14`](#insn-00bb0b14) → [`00bb0b30`](#insn-00bb0b30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b1c`](#insn-00bb0b1c) → [`00bb0bb4`](#insn-00bb0bb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b28`](#insn-00bb0b28) → [`00bb0bb4`](#insn-00bb0bb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b50`](#insn-00bb0b50) → [`00bb0b78`](#insn-00bb0b78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b68`](#insn-00bb0b68) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b6c`](#insn-00bb0b6c) → [`00bb0b78`](#insn-00bb0b78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b70`](#insn-00bb0b70) → [`00bb0b80`](#insn-00bb0b80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b74`](#insn-00bb0b74) → [`00bb0b98`](#insn-00bb0b98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b7c`](#insn-00bb0b7c) → [`00bb0b90`](#insn-00bb0b90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b84`](#insn-00bb0b84) → [`00bb0bc4`](#insn-00bb0bc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b8c`](#insn-00bb0b8c) → [`00bb0b2c`](#insn-00bb0b2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0b90`](#insn-00bb0b90) → [`00bb0b18`](#insn-00bb0b18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0ba8`](#insn-00bb0ba8) → [`00c5cca0`](../00c5c/00c5cca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cca0` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bac`](#insn-00bb0bac) → [`00bb0b18`](#insn-00bb0b18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bb0`](#insn-00bb0bb0) → [`00bb0b20`](#insn-00bb0b20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bb8`](#insn-00bb0bb8) → [`00bb0bcc`](#insn-00bb0bcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bc0`](#insn-00bb0bc0) → [`00bb0bcc`](#insn-00bb0bcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bd0`](#insn-00bb0bd0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bd4`](#insn-00bb0bd4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bd8`](#insn-00bb0bd8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0bdc`](#insn-00bb0bdc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb0be0`](#insn-00bb0be0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb0acc`](#insn-00bb0acc)

~~~json
{
  "source": "00bb0acc",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ad0`](#insn-00bb0ad0)

~~~json
{
  "source": "00bb0ad0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ad4`](#insn-00bb0ad4)

~~~json
{
  "source": "00bb0ad4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ad8`](#insn-00bb0ad8)

~~~json
{
  "source": "00bb0ad8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0adc`](#insn-00bb0adc)

~~~json
{
  "source": "00bb0adc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ae0`](#insn-00bb0ae0)

~~~json
{
  "source": "00bb0ae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0af4`](#insn-00bb0af4)

~~~json
{
  "source": "00bb0af4",
  "target": "00bb0bbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b14`](#insn-00bb0b14)

~~~json
{
  "source": "00bb0b14",
  "target": "00bb0b30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b1c`](#insn-00bb0b1c)

~~~json
{
  "source": "00bb0b1c",
  "target": "00bb0bb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b28`](#insn-00bb0b28)

~~~json
{
  "source": "00bb0b28",
  "target": "00bb0bb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b50`](#insn-00bb0b50)

~~~json
{
  "source": "00bb0b50",
  "target": "00bb0b78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b68`](#insn-00bb0b68)

~~~json
{
  "source": "00bb0b68",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0b6c`](#insn-00bb0b6c)

~~~json
{
  "source": "00bb0b6c",
  "target": "00bb0b78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b70`](#insn-00bb0b70)

~~~json
{
  "source": "00bb0b70",
  "target": "00bb0b80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b74`](#insn-00bb0b74)

~~~json
{
  "source": "00bb0b74",
  "target": "00bb0b98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b7c`](#insn-00bb0b7c)

~~~json
{
  "source": "00bb0b7c",
  "target": "00bb0b90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b84`](#insn-00bb0b84)

~~~json
{
  "source": "00bb0b84",
  "target": "00bb0bc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b8c`](#insn-00bb0b8c)

~~~json
{
  "source": "00bb0b8c",
  "target": "00bb0b2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0b90`](#insn-00bb0b90)

~~~json
{
  "source": "00bb0b90",
  "target": "00bb0b18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0ba8`](#insn-00bb0ba8)

~~~json
{
  "source": "00bb0ba8",
  "target": "00c5cca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb0bac`](#insn-00bb0bac)

~~~json
{
  "source": "00bb0bac",
  "target": "00bb0b18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bb0`](#insn-00bb0bb0)

~~~json
{
  "source": "00bb0bb0",
  "target": "00bb0b20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bb8`](#insn-00bb0bb8)

~~~json
{
  "source": "00bb0bb8",
  "target": "00bb0bcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bc0`](#insn-00bb0bc0)

~~~json
{
  "source": "00bb0bc0",
  "target": "00bb0bcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bd0`](#insn-00bb0bd0)

~~~json
{
  "source": "00bb0bd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bd4`](#insn-00bb0bd4)

~~~json
{
  "source": "00bb0bd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bd8`](#insn-00bb0bd8)

~~~json
{
  "source": "00bb0bd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0bdc`](#insn-00bb0bdc)

~~~json
{
  "source": "00bb0bdc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb0be0`](#insn-00bb0be0)

~~~json
{
  "source": "00bb0be0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

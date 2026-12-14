# 00b8aefc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b875c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0069.md#compare-547aa150e79912525db4c5185a7903d8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b8aefc",
  "name": "FUN_00b8aefc",
  "size": 312,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "877481d73b5240e8f1b764fe343785878f9497a19e55b32472a94c7934dacd8a",
  "source_text_sha256": "877481d73b5240e8f1b764fe343785878f9497a19e55b32472a94c7934dacd8a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b8aefc",
        "00b8b033"
      ]
    ],
    "bytes_sha256": "5a538aec5cb275f7a6ead68b37cf2ae189a2fabe2ac044452111ed5f24f7d7c1",
    "instruction_count": 78,
    "instruction_bytes": 312,
    "body_bytes": 312,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f580](../00c5f/00c5f580.md)
- [00c616c0](../00c61/00c616c0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2179 bytes

~~~c

void FUN_00b8aefc(long param_1,long param_2)

{
  long lVar1;
  int iVar2;
  int iVar3;
  long lVar4;
  char *pcVar5;
  ulong local_50 [2];
  void *local_40;
  long local_38;
  
                    /* try { // try from 00b8af04 to 00c8af2b has its CatchHandler @ 00b8af70 */
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
                    /* try { // try from 00b8af2c to 00c8af87 has its CatchHandler @ 00b8ae50 */
  local_50[1] = 0;
  local_40 = (void *)0x0;
  local_50[0] = 0x646904;
  lVar4 = _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
                    (param_1 + 0x48,local_50);
  if (param_1 + 0x50 == lVar4) {
    lVar4 = 0;
  }
  else {
    lVar4 = *(long *)(lVar4 + 0x38);
  }
  if ((*(byte *)(lVar4 + 0x20) & 1) == 0) {
                    /* catch() { ... } // from try @ 00b8af04 with catch @ 00b8af70 */
    pcVar5 = (char *)(lVar4 + 0x21);
                    /* catch() { ... } // from try @ 00b8ae68 with catch @ 00b8af74 */
  }
  else {
    pcVar5 = *(char **)(lVar4 + 0x30);
  }
  iVar2 = atoi(pcVar5);
  if ((local_50[0] & 1) != 0) {
    _ZdlPv(local_40);
  }
  local_50[1] = 0;
  local_40 = (void *)0x0;
  local_50[0] = 0x646904;
  lVar4 = _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
                    (param_2 + 0x48,local_50);
  if (param_2 + 0x50 == lVar4) {
    lVar4 = 0;
  }
  else {
    lVar4 = *(long *)(lVar4 + 0x38);
  }
  if ((*(byte *)(lVar4 + 0x20) & 1) == 0) {
    pcVar5 = (char *)(lVar4 + 0x21);
  }
  else {
    pcVar5 = *(char **)(lVar4 + 0x30);
  }
  iVar3 = atoi(pcVar5);
  if ((local_50[0] & 1) != 0) {
    _ZdlPv(local_40);
  }
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(iVar2 < iVar3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b8aefc"></a> `00b8aefc` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00b8af00"></a> `00b8af00` | `f5 13 00 f9` | str x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b8af04"></a> `00b8af04` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b8af08"></a> `00b8af08` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8af0c"></a> `00b8af0c` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00b8af10"></a> `00b8af10` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b8af14"></a> `00b8af14` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b8af18"></a> `00b8af18` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00b8af1c"></a> `00b8af1c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b8af20"></a> `00b8af20` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00b8af24"></a> `00b8af24` | `2a 8d 8c 52` | mov w10,#0x6469 | `FALL_THROUGH`
<a id="insn-00b8af28"></a> `00b8af28` | `00 20 01 91` | add x0,x0,#0x48 | `FALL_THROUGH`
<a id="insn-00b8af2c"></a> `00b8af2c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00b8af30"></a> `00b8af30` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8af34"></a> `00b8af34` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00b8af38"></a> `00b8af38` | `ff 0b 00 f9` | str xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8af3c"></a> `00b8af3c` | `e9 03 00 39` | strb w9,[sp] | `FALL_THROUGH`
<a id="insn-00b8af40"></a> `00b8af40` | `ea 13 00 78` | sturh w10,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00b8af44"></a> `00b8af44` | `ff 0f 00 39` | strb wzr,[sp, #0x3] | `FALL_THROUGH`
<a id="insn-00b8af48"></a> `00b8af48` | `de 59 03 94` | bl 0x00c616c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8af4c"></a> `00b8af4c` | `88 42 01 91` | add x8,x20,#0x50 | `FALL_THROUGH`
<a id="insn-00b8af50"></a> `00b8af50` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-00b8af54"></a> `00b8af54` | `60 00 00 54` | b.eq 0x00b8af60 | `CONDITIONAL_JUMP`
<a id="insn-00b8af58"></a> `00b8af58` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00b8af5c"></a> `00b8af5c` | `02 00 00 14` | b 0x00b8af64 | `UNCONDITIONAL_JUMP`
<a id="insn-00b8af60"></a> `00b8af60` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00b8af64"></a> `00b8af64` | `e9 03 08 aa` | mov x9,x8 | `FALL_THROUGH`
<a id="insn-00b8af68"></a> `00b8af68` | `2a 0d 42 38` | ldrb w10,[x9, #0x20]! | `FALL_THROUGH`
<a id="insn-00b8af6c"></a> `00b8af6c` | `6a 00 00 37` | tbnz w10,#0x0,0x00b8af78 | `CONDITIONAL_JUMP`
<a id="insn-00b8af70"></a> `00b8af70` | `20 05 00 91` | add x0,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b8af74"></a> `00b8af74` | `02 00 00 14` | b 0x00b8af7c | `UNCONDITIONAL_JUMP`
<a id="insn-00b8af78"></a> `00b8af78` | `00 19 40 f9` | ldr x0,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00b8af7c"></a> `00b8af7c` | `81 51 03 94` | bl 0x00c5f580 | `UNCONDITIONAL_CALL`
<a id="insn-00b8af80"></a> `00b8af80` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b8af84"></a> `00b8af84` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00b8af88"></a> `00b8af88` | `68 00 00 36` | tbz w8,#0x0,0x00b8af94 | `CONDITIONAL_JUMP`
<a id="insn-00b8af8c"></a> `00b8af8c` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8af90"></a> `00b8af90` | `dc 46 03 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b8af94"></a> `00b8af94` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00b8af98"></a> `00b8af98` | `29 8d 8c 52` | mov w9,#0x6469 | `FALL_THROUGH`
<a id="insn-00b8af9c"></a> `00b8af9c` | `60 22 01 91` | add x0,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00b8afa0"></a> `00b8afa0` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00b8afa4"></a> `00b8afa4` | `ff 7f 00 a9` | stp xzr,xzr,[sp] | `FALL_THROUGH`
<a id="insn-00b8afa8"></a> `00b8afa8` | `ff 0b 00 f9` | str xzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8afac"></a> `00b8afac` | `ff 0f 00 39` | strb wzr,[sp, #0x3] | `FALL_THROUGH`
<a id="insn-00b8afb0"></a> `00b8afb0` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b8afb4"></a> `00b8afb4` | `e9 13 00 78` | sturh w9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00b8afb8"></a> `00b8afb8` | `c2 59 03 94` | bl 0x00c616c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8afbc"></a> `00b8afbc` | `68 42 01 91` | add x8,x19,#0x50 | `FALL_THROUGH`
<a id="insn-00b8afc0"></a> `00b8afc0` | `1f 01 00 eb` | cmp x8,x0 | `FALL_THROUGH`
<a id="insn-00b8afc4"></a> `00b8afc4` | `60 00 00 54` | b.eq 0x00b8afd0 | `CONDITIONAL_JUMP`
<a id="insn-00b8afc8"></a> `00b8afc8` | `08 1c 40 f9` | ldr x8,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00b8afcc"></a> `00b8afcc` | `02 00 00 14` | b 0x00b8afd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b8afd0"></a> `00b8afd0` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00b8afd4"></a> `00b8afd4` | `e9 03 08 aa` | mov x9,x8 | `FALL_THROUGH`
<a id="insn-00b8afd8"></a> `00b8afd8` | `2a 0d 42 38` | ldrb w10,[x9, #0x20]! | `FALL_THROUGH`
<a id="insn-00b8afdc"></a> `00b8afdc` | `6a 00 00 37` | tbnz w10,#0x0,0x00b8afe8 | `CONDITIONAL_JUMP`
<a id="insn-00b8afe0"></a> `00b8afe0` | `20 05 00 91` | add x0,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b8afe4"></a> `00b8afe4` | `02 00 00 14` | b 0x00b8afec | `UNCONDITIONAL_JUMP`
<a id="insn-00b8afe8"></a> `00b8afe8` | `00 19 40 f9` | ldr x0,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00b8afec"></a> `00b8afec` | `65 51 03 94` | bl 0x00c5f580 | `UNCONDITIONAL_CALL`
<a id="insn-00b8aff0"></a> `00b8aff0` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b8aff4"></a> `00b8aff4` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00b8aff8"></a> `00b8aff8` | `68 00 00 36` | tbz w8,#0x0,0x00b8b004 | `CONDITIONAL_JUMP`
<a id="insn-00b8affc"></a> `00b8affc` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8b000"></a> `00b8b000` | `c0 46 03 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b8b004"></a> `00b8b004` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b8b008"></a> `00b8b008` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8b00c"></a> `00b8b00c` | `9f 02 13 6b` | cmp w20,w19 | `FALL_THROUGH`
<a id="insn-00b8b010"></a> `00b8b010` | `e0 a7 9f 1a` | cset w0,lt | `FALL_THROUGH`
<a id="insn-00b8b014"></a> `00b8b014` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b8b018"></a> `00b8b018` | `c1 00 00 54` | b.ne 0x00b8b030 | `CONDITIONAL_JUMP`
<a id="insn-00b8b01c"></a> `00b8b01c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8b020"></a> `00b8b020` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b8b024"></a> `00b8b024` | `f5 13 40 f9` | ldr x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b8b028"></a> `00b8b028` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00b8b02c"></a> `00b8b02c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b8b030"></a> `00b8b030` | `c0 46 03 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b8aefc`](#insn-00b8aefc) 範囲 `[['00b8aefc', '00b8af03']]`
  - `FALL_THROUGH` [`00b8af00`](#insn-00b8af00) → [`00b8af04`](#insn-00b8af04)
- ブロック [`00b8af04`](#insn-00b8af04) 範囲 `[['00b8af04', '00b8af2b']]`
  - `FALL_THROUGH` [`00b8af28`](#insn-00b8af28) → [`00b8af2c`](#insn-00b8af2c)
- ブロック [`00b8af2c`](#insn-00b8af2c) 範囲 `[['00b8af2c', '00b8af57']]`
  - `CONDITIONAL_JUMP` [`00b8af54`](#insn-00b8af54) → [`00b8af60`](#insn-00b8af60)
  - `FALL_THROUGH` [`00b8af54`](#insn-00b8af54) → [`00b8af58`](#insn-00b8af58)
- ブロック [`00b8af58`](#insn-00b8af58) 範囲 `[['00b8af58', '00b8af5f']]`
  - `UNCONDITIONAL_JUMP` [`00b8af5c`](#insn-00b8af5c) → [`00b8af64`](#insn-00b8af64)
- ブロック [`00b8af60`](#insn-00b8af60) 範囲 `[['00b8af60', '00b8af63']]`
  - `FALL_THROUGH` [`00b8af60`](#insn-00b8af60) → [`00b8af64`](#insn-00b8af64)
- ブロック [`00b8af64`](#insn-00b8af64) 範囲 `[['00b8af64', '00b8af6f']]`
  - `CONDITIONAL_JUMP` [`00b8af6c`](#insn-00b8af6c) → [`00b8af78`](#insn-00b8af78)
  - `FALL_THROUGH` [`00b8af6c`](#insn-00b8af6c) → [`00b8af70`](#insn-00b8af70)
- ブロック [`00b8af70`](#insn-00b8af70) 範囲 `[['00b8af70', '00b8af73']]`
  - `FALL_THROUGH` [`00b8af70`](#insn-00b8af70) → [`00b8af74`](#insn-00b8af74)
- ブロック [`00b8af74`](#insn-00b8af74) 範囲 `[['00b8af74', '00b8af77']]`
  - `UNCONDITIONAL_JUMP` [`00b8af74`](#insn-00b8af74) → [`00b8af7c`](#insn-00b8af7c)
- ブロック [`00b8af78`](#insn-00b8af78) 範囲 `[['00b8af78', '00b8af7b']]`
  - `FALL_THROUGH` [`00b8af78`](#insn-00b8af78) → [`00b8af7c`](#insn-00b8af7c)
- ブロック [`00b8af7c`](#insn-00b8af7c) 範囲 `[['00b8af7c', '00b8af8b']]`
  - `CONDITIONAL_JUMP` [`00b8af88`](#insn-00b8af88) → [`00b8af94`](#insn-00b8af94)
  - `FALL_THROUGH` [`00b8af88`](#insn-00b8af88) → [`00b8af8c`](#insn-00b8af8c)
- ブロック [`00b8af8c`](#insn-00b8af8c) 範囲 `[['00b8af8c', '00b8af93']]`
  - `FALL_THROUGH` [`00b8af90`](#insn-00b8af90) → [`00b8af94`](#insn-00b8af94)
- ブロック [`00b8af94`](#insn-00b8af94) 範囲 `[['00b8af94', '00b8afc7']]`
  - `CONDITIONAL_JUMP` [`00b8afc4`](#insn-00b8afc4) → [`00b8afd0`](#insn-00b8afd0)
  - `FALL_THROUGH` [`00b8afc4`](#insn-00b8afc4) → [`00b8afc8`](#insn-00b8afc8)
- ブロック [`00b8afc8`](#insn-00b8afc8) 範囲 `[['00b8afc8', '00b8afcf']]`
  - `UNCONDITIONAL_JUMP` [`00b8afcc`](#insn-00b8afcc) → [`00b8afd4`](#insn-00b8afd4)
- ブロック [`00b8afd0`](#insn-00b8afd0) 範囲 `[['00b8afd0', '00b8afd3']]`
  - `FALL_THROUGH` [`00b8afd0`](#insn-00b8afd0) → [`00b8afd4`](#insn-00b8afd4)
- ブロック [`00b8afd4`](#insn-00b8afd4) 範囲 `[['00b8afd4', '00b8afdf']]`
  - `CONDITIONAL_JUMP` [`00b8afdc`](#insn-00b8afdc) → [`00b8afe8`](#insn-00b8afe8)
  - `FALL_THROUGH` [`00b8afdc`](#insn-00b8afdc) → [`00b8afe0`](#insn-00b8afe0)
- ブロック [`00b8afe0`](#insn-00b8afe0) 範囲 `[['00b8afe0', '00b8afe7']]`
  - `UNCONDITIONAL_JUMP` [`00b8afe4`](#insn-00b8afe4) → [`00b8afec`](#insn-00b8afec)
- ブロック [`00b8afe8`](#insn-00b8afe8) 範囲 `[['00b8afe8', '00b8afeb']]`
  - `FALL_THROUGH` [`00b8afe8`](#insn-00b8afe8) → [`00b8afec`](#insn-00b8afec)
- ブロック [`00b8afec`](#insn-00b8afec) 範囲 `[['00b8afec', '00b8affb']]`
  - `CONDITIONAL_JUMP` [`00b8aff8`](#insn-00b8aff8) → [`00b8b004`](#insn-00b8b004)
  - `FALL_THROUGH` [`00b8aff8`](#insn-00b8aff8) → [`00b8affc`](#insn-00b8affc)
- ブロック [`00b8affc`](#insn-00b8affc) 範囲 `[['00b8affc', '00b8b003']]`
  - `FALL_THROUGH` [`00b8b000`](#insn-00b8b000) → [`00b8b004`](#insn-00b8b004)
- ブロック [`00b8b004`](#insn-00b8b004) 範囲 `[['00b8b004', '00b8b01b']]`
  - `CONDITIONAL_JUMP` [`00b8b018`](#insn-00b8b018) → [`00b8b030`](#insn-00b8b030)
  - `FALL_THROUGH` [`00b8b018`](#insn-00b8b018) → [`00b8b01c`](#insn-00b8b01c)
- ブロック [`00b8b01c`](#insn-00b8b01c) 範囲 `[['00b8b01c', '00b8b02f']]`
- ブロック [`00b8b030`](#insn-00b8b030) 範囲 `[['00b8b030', '00b8b033']]`

## 命令位置別の参照

- [`00b8af00`](#insn-00b8af00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af04`](#insn-00b8af04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af08`](#insn-00b8af08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af30`](#insn-00b8af30) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af34`](#insn-00b8af34) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af38`](#insn-00b8af38) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af3c`](#insn-00b8af3c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af40`](#insn-00b8af40) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af44`](#insn-00b8af44) → `Stack[-0x4d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af48`](#insn-00b8af48) → [`00c616c0`](../00c61/00c616c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c616c0` · 推定シンボル `None` · 推定型 `None`
- [`00b8af54`](#insn-00b8af54) → [`00b8af60`](#insn-00b8af60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af5c`](#insn-00b8af5c) → [`00b8af64`](#insn-00b8af64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af6c`](#insn-00b8af6c) → [`00b8af78`](#insn-00b8af78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af74`](#insn-00b8af74) → [`00b8af7c`](#insn-00b8af7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af7c`](#insn-00b8af7c) → [`00c5f580`](../00c5f/00c5f580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f580` · 推定シンボル `None` · 推定型 `None`
- [`00b8af80`](#insn-00b8af80) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af88`](#insn-00b8af88) → [`00b8af94`](#insn-00b8af94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af8c`](#insn-00b8af8c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8af90`](#insn-00b8af90) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b8afa4`](#insn-00b8afa4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afa8`](#insn-00b8afa8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afac`](#insn-00b8afac) → `Stack[-0x4d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afb0`](#insn-00b8afb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afb4`](#insn-00b8afb4) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afb8`](#insn-00b8afb8) → [`00c616c0`](../00c61/00c616c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c616c0` · 推定シンボル `None` · 推定型 `None`
- [`00b8afc4`](#insn-00b8afc4) → [`00b8afd0`](#insn-00b8afd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afcc`](#insn-00b8afcc) → [`00b8afd4`](#insn-00b8afd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afdc`](#insn-00b8afdc) → [`00b8afe8`](#insn-00b8afe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afe4`](#insn-00b8afe4) → [`00b8afec`](#insn-00b8afec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8afec`](#insn-00b8afec) → [`00c5f580`](../00c5f/00c5f580.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f580` · 推定シンボル `None` · 推定型 `None`
- [`00b8aff0`](#insn-00b8aff0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8aff8`](#insn-00b8aff8) → [`00b8b004`](#insn-00b8b004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8affc`](#insn-00b8affc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b000`](#insn-00b8b000) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b8b008`](#insn-00b8b008) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b018`](#insn-00b8b018) → [`00b8b030`](#insn-00b8b030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b01c`](#insn-00b8b01c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b020`](#insn-00b8b020) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b024`](#insn-00b8b024) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8b030`](#insn-00b8b030) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b8af00`](#insn-00b8af00)

~~~json
{
  "source": "00b8af00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af04`](#insn-00b8af04)

~~~json
{
  "source": "00b8af04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af08`](#insn-00b8af08)

~~~json
{
  "source": "00b8af08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af30`](#insn-00b8af30)

~~~json
{
  "source": "00b8af30",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af34`](#insn-00b8af34)

~~~json
{
  "source": "00b8af34",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af38`](#insn-00b8af38)

~~~json
{
  "source": "00b8af38",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af3c`](#insn-00b8af3c)

~~~json
{
  "source": "00b8af3c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af40`](#insn-00b8af40)

~~~json
{
  "source": "00b8af40",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af44`](#insn-00b8af44)

~~~json
{
  "source": "00b8af44",
  "target": "Stack[-0x4d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af48`](#insn-00b8af48)

~~~json
{
  "source": "00b8af48",
  "target": "00c616c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8af54`](#insn-00b8af54)

~~~json
{
  "source": "00b8af54",
  "target": "00b8af60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af5c`](#insn-00b8af5c)

~~~json
{
  "source": "00b8af5c",
  "target": "00b8af64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af6c`](#insn-00b8af6c)

~~~json
{
  "source": "00b8af6c",
  "target": "00b8af78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af74`](#insn-00b8af74)

~~~json
{
  "source": "00b8af74",
  "target": "00b8af7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af7c`](#insn-00b8af7c)

~~~json
{
  "source": "00b8af7c",
  "target": "00c5f580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8af80`](#insn-00b8af80)

~~~json
{
  "source": "00b8af80",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af88`](#insn-00b8af88)

~~~json
{
  "source": "00b8af88",
  "target": "00b8af94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af8c`](#insn-00b8af8c)

~~~json
{
  "source": "00b8af8c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8af90`](#insn-00b8af90)

~~~json
{
  "source": "00b8af90",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8afa4`](#insn-00b8afa4)

~~~json
{
  "source": "00b8afa4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afa8`](#insn-00b8afa8)

~~~json
{
  "source": "00b8afa8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afac`](#insn-00b8afac)

~~~json
{
  "source": "00b8afac",
  "target": "Stack[-0x4d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afb0`](#insn-00b8afb0)

~~~json
{
  "source": "00b8afb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afb4`](#insn-00b8afb4)

~~~json
{
  "source": "00b8afb4",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afb8`](#insn-00b8afb8)

~~~json
{
  "source": "00b8afb8",
  "target": "00c616c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8afc4`](#insn-00b8afc4)

~~~json
{
  "source": "00b8afc4",
  "target": "00b8afd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afcc`](#insn-00b8afcc)

~~~json
{
  "source": "00b8afcc",
  "target": "00b8afd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afdc`](#insn-00b8afdc)

~~~json
{
  "source": "00b8afdc",
  "target": "00b8afe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afe4`](#insn-00b8afe4)

~~~json
{
  "source": "00b8afe4",
  "target": "00b8afec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8afec`](#insn-00b8afec)

~~~json
{
  "source": "00b8afec",
  "target": "00c5f580",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8aff0`](#insn-00b8aff0)

~~~json
{
  "source": "00b8aff0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8aff8`](#insn-00b8aff8)

~~~json
{
  "source": "00b8aff8",
  "target": "00b8b004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8affc`](#insn-00b8affc)

~~~json
{
  "source": "00b8affc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b000`](#insn-00b8b000)

~~~json
{
  "source": "00b8b000",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8b008`](#insn-00b8b008)

~~~json
{
  "source": "00b8b008",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b018`](#insn-00b8b018)

~~~json
{
  "source": "00b8b018",
  "target": "00b8b030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b01c`](#insn-00b8b01c)

~~~json
{
  "source": "00b8b01c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b020`](#insn-00b8b020)

~~~json
{
  "source": "00b8b020",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b024`](#insn-00b8b024)

~~~json
{
  "source": "00b8b024",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8b030`](#insn-00b8b030)

~~~json
{
  "source": "00b8b030",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

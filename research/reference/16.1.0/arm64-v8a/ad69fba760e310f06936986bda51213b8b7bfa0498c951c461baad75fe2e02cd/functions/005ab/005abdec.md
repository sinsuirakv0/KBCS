# 005abdec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005a9bbc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0022.md#compare-b8ccb210fd05200fb04c8a4fd0e3624f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005abdec",
  "name": "FUN_005abdec",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0e0769995ccd8308bcbcb7f3ef03357a978489e474af9fe3542adc42b68e9e3b",
  "source_text_sha256": "0e0769995ccd8308bcbcb7f3ef03357a978489e474af9fe3542adc42b68e9e3b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005abdec",
        "005abf17"
      ],
      [
        "005abf54",
        "005abf57"
      ]
    ],
    "bytes_sha256": "66139daeb67abe2b03ee2efcf21e21a9df66ddc1015c9e83eb4265aa1d54a3a5",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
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
- [00c5cba0](../00c5c/00c5cba0.md)
- [00c5cbb0](../00c5c/00c5cbb0.md)
- [00c5cbc0](../00c5c/00c5cbc0.md)
- [00c5cbd0](../00c5c/00c5cbd0.md)

## 関連文字列（未確認候補）

~~~text
"/countries/"
"/v2/rankings/"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2410 bytes

~~~c

void FUN_005abdec(undefined8 *param_1,long param_2)

{
  ulong uVar1;
  long lVar2;
  long lVar3;
  ulong *puVar4;
  undefined8 *puVar5;
  undefined8 uVar6;
  undefined8 uVar7;
  undefined8 uVar8;
  byte local_88 [16];
  void *local_78;
  ulong local_70;
  ulong uStack_68;
  void *local_60;
  ulong local_50;
  ulong uStack_48;
  void *local_40;
  long local_38;
  
                    /* try { // try from 005abdf8 to 006abe03 has its CatchHandler @ 005ac564 */
  lVar2 = tpidr_el0;
  local_38 = *(long *)(lVar2 + 0x28);
  _ZNSt6__ndk19to_stringEi(local_88,*(undefined4 *)(param_2 + 0x38));
  puVar4 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
                              (local_88,0,"/v2/rankings/");
  local_60 = (void *)puVar4[2];
  uStack_68 = puVar4[1];
  local_70 = *puVar4;
  puVar4[1] = 0;
  puVar4[2] = 0;
  *puVar4 = 0;
                    /* try { // try from 005abe50 to 006abe5b has its CatchHandler @ 005ac598 */
  puVar4 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                              (&local_70,"/countries/");
  local_40 = (void *)puVar4[2];
  uStack_48 = puVar4[1];
  local_50 = *puVar4;
  puVar4[1] = 0;
  puVar4[2] = 0;
  *puVar4 = 0;
                    /* try { // try from 005abe74 to 006abe7f has its CatchHandler @ 005ac588 */
  uVar1 = (ulong)(*(byte *)(param_2 + 0x40) >> 1);
  lVar3 = param_2 + 0x41;
                    /* try { // try from 005abe88 to 006abeab has its CatchHandler @ 005ac584 */
  if ((*(byte *)(param_2 + 0x40) & 1) != 0) {
    uVar1 = *(ulong *)(param_2 + 0x48);
    lVar3 = *(long *)(param_2 + 0x50);
  }
  puVar5 = (undefined8 *)
           _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
                     (&local_50,lVar3,uVar1);
  uVar6 = puVar5[2];
  uVar8 = puVar5[1];
  uVar7 = *puVar5;
  *puVar5 = 0;
  puVar5[1] = 0;
  puVar5[2] = 0;
  param_1[1] = uVar8;
  *param_1 = uVar7;
  param_1[2] = uVar6;
  if ((local_50 & 1) != 0) {
    _ZdlPv(local_40);
  }
  if ((local_70 & 1) != 0) {
                    /* try { // try from 005abf04 to 006abf0f has its CatchHandler @ 005ac568 */
    _ZdlPv(local_60);
  }
  if ((local_88[0] & 1) != 0) {
    _ZdlPv(local_78);
  }
  if (*(long *)(lVar2 + 0x28) != local_38) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005abdec"></a> `005abdec` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-005abdf0"></a> `005abdf0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005abdf4"></a> `005abdf4` | `f5 3b 00 f9` | str x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005abdf8"></a> `005abdf8` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-005abdfc"></a> `005abdfc` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-005abe00"></a> `005abe00` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005abe04"></a> `005abe04` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005abe08"></a> `005abe08` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-005abe0c"></a> `005abe0c` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-005abe10"></a> `005abe10` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005abe14"></a> `005abe14` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005abe18"></a> `005abe18` | `00 38 40 b9` | ldr w0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005abe1c"></a> `005abe1c` | `61 c3 1a 94` | bl 0x00c5cba0 | `UNCONDITIONAL_CALL`
<a id="insn-005abe20"></a> `005abe20` | `22 e8 ff d0` | adrp x2,0x2b1000 | `FALL_THROUGH`
<a id="insn-005abe24"></a> `005abe24` | `42 b4 28 91` | add x2,x2,#0xa2d | `FALL_THROUGH`
<a id="insn-005abe28"></a> `005abe28` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005abe2c"></a> `005abe2c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-005abe30"></a> `005abe30` | `60 c3 1a 94` | bl 0x00c5cbb0 | `UNCONDITIONAL_CALL`
<a id="insn-005abe34"></a> `005abe34` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005abe38"></a> `005abe38` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-005abe3c"></a> `005abe3c` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005abe40"></a> `005abe40` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005abe44"></a> `005abe44` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005abe48"></a> `005abe48` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-005abe4c"></a> `005abe4c` | `c1 e7 ff f0` | adrp x1,0x2a6000 | `FALL_THROUGH`
<a id="insn-005abe50"></a> `005abe50` | `21 c0 0e 91` | add x1,x1,#0x3b0 | `FALL_THROUGH`
<a id="insn-005abe54"></a> `005abe54` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005abe58"></a> `005abe58` | `5a c3 1a 94` | bl 0x00c5cbc0 | `UNCONDITIONAL_CALL`
<a id="insn-005abe5c"></a> `005abe5c` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005abe60"></a> `005abe60` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-005abe64"></a> `005abe64` | `a8 03 1f f8` | stur x8,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-005abe68"></a> `005abe68` | `a0 03 9e 3c` | stur q0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-005abe6c"></a> `005abe6c` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005abe70"></a> `005abe70` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-005abe74"></a> `005abe74` | `88 02 41 39` | ldrb w8,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-005abe78"></a> `005abe78` | `8a a6 44 a9` | ldp x10,x9,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-005abe7c"></a> `005abe7c` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005abe80"></a> `005abe80` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-005abe84"></a> `005abe84` | `88 06 01 91` | add x8,x20,#0x41 | `FALL_THROUGH`
<a id="insn-005abe88"></a> `005abe88` | `01 01 89 9a` | csel x1,x8,x9,eq | `FALL_THROUGH`
<a id="insn-005abe8c"></a> `005abe8c` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-005abe90"></a> `005abe90` | `a0 83 00 d1` | sub x0,x29,#0x20 | `FALL_THROUGH`
<a id="insn-005abe94"></a> `005abe94` | `4f c3 1a 94` | bl 0x00c5cbd0 | `UNCONDITIONAL_CALL`
<a id="insn-005abe98"></a> `005abe98` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005abe9c"></a> `005abe9c` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-005abea0"></a> `005abea0` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-005abea4"></a> `005abea4` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005abea8"></a> `005abea8` | `a9 03 5e 38` | ldurb w9,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-005abeac"></a> `005abeac` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-005abeb0"></a> `005abeb0` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-005abeb4"></a> `005abeb4` | `09 02 00 37` | tbnz w9,#0x0,0x005abef4 | `CONDITIONAL_JUMP`
<a id="insn-005abeb8"></a> `005abeb8` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005abebc"></a> `005abebc` | `48 02 00 37` | tbnz w8,#0x0,0x005abf04 | `CONDITIONAL_JUMP`
<a id="insn-005abec0"></a> `005abec0` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005abec4"></a> `005abec4` | `68 00 00 36` | tbz w8,#0x0,0x005abed0 | `CONDITIONAL_JUMP`
<a id="insn-005abec8"></a> `005abec8` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005abecc"></a> `005abecc` | `0d c3 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005abed0"></a> `005abed0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-005abed4"></a> `005abed4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005abed8"></a> `005abed8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005abedc"></a> `005abedc` | `c1 03 00 54` | b.ne 0x005abf54 | `CONDITIONAL_JUMP`
<a id="insn-005abee0"></a> `005abee0` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-005abee4"></a> `005abee4` | `f5 3b 40 f9` | ldr x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-005abee8"></a> `005abee8` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005abeec"></a> `005abeec` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-005abef0"></a> `005abef0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005abef4"></a> `005abef4` | `a0 03 5f f8` | ldur x0,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-005abef8"></a> `005abef8` | `02 c3 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005abefc"></a> `005abefc` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005abf00"></a> `005abf00` | `08 fe 07 36` | tbz w8,#0x0,0x005abec0 | `CONDITIONAL_JUMP`
<a id="insn-005abf04"></a> `005abf04` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005abf08"></a> `005abf08` | `fe c2 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005abf0c"></a> `005abf0c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005abf10"></a> `005abf10` | `c8 fd 07 37` | tbnz w8,#0x0,0x005abec8 | `CONDITIONAL_JUMP`
<a id="insn-005abf14"></a> `005abf14` | `ef ff ff 17` | b 0x005abed0 | `UNCONDITIONAL_JUMP`
<a id="insn-005abf54"></a> `005abf54` | `f7 c2 1a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005abdec`](#insn-005abdec) 範囲 `[['005abdec', '005abdf7']]`
  - `FALL_THROUGH` [`005abdf4`](#insn-005abdf4) → [`005abdf8`](#insn-005abdf8)
- ブロック [`005abdf8`](#insn-005abdf8) 範囲 `[['005abdf8', '005abe4f']]`
  - `FALL_THROUGH` [`005abe4c`](#insn-005abe4c) → [`005abe50`](#insn-005abe50)
- ブロック [`005abe50`](#insn-005abe50) 範囲 `[['005abe50', '005abe73']]`
  - `FALL_THROUGH` [`005abe70`](#insn-005abe70) → [`005abe74`](#insn-005abe74)
- ブロック [`005abe74`](#insn-005abe74) 範囲 `[['005abe74', '005abe87']]`
  - `FALL_THROUGH` [`005abe84`](#insn-005abe84) → [`005abe88`](#insn-005abe88)
- ブロック [`005abe88`](#insn-005abe88) 範囲 `[['005abe88', '005abeb7']]`
  - `CONDITIONAL_JUMP` [`005abeb4`](#insn-005abeb4) → [`005abef4`](#insn-005abef4)
  - `FALL_THROUGH` [`005abeb4`](#insn-005abeb4) → [`005abeb8`](#insn-005abeb8)
- ブロック [`005abeb8`](#insn-005abeb8) 範囲 `[['005abeb8', '005abebf']]`
  - `CONDITIONAL_JUMP` [`005abebc`](#insn-005abebc) → [`005abf04`](#insn-005abf04)
  - `FALL_THROUGH` [`005abebc`](#insn-005abebc) → [`005abec0`](#insn-005abec0)
- ブロック [`005abec0`](#insn-005abec0) 範囲 `[['005abec0', '005abec3']]`
  - `FALL_THROUGH` [`005abec0`](#insn-005abec0) → [`005abec4`](#insn-005abec4)
- ブロック [`005abec4`](#insn-005abec4) 範囲 `[['005abec4', '005abec7']]`
  - `CONDITIONAL_JUMP` [`005abec4`](#insn-005abec4) → [`005abed0`](#insn-005abed0)
  - `FALL_THROUGH` [`005abec4`](#insn-005abec4) → [`005abec8`](#insn-005abec8)
- ブロック [`005abec8`](#insn-005abec8) 範囲 `[['005abec8', '005abecf']]`
  - `FALL_THROUGH` [`005abecc`](#insn-005abecc) → [`005abed0`](#insn-005abed0)
- ブロック [`005abed0`](#insn-005abed0) 範囲 `[['005abed0', '005abedf']]`
  - `CONDITIONAL_JUMP` [`005abedc`](#insn-005abedc) → [`005abf54`](#insn-005abf54)
  - `FALL_THROUGH` [`005abedc`](#insn-005abedc) → [`005abee0`](#insn-005abee0)
- ブロック [`005abee0`](#insn-005abee0) 範囲 `[['005abee0', '005abef3']]`
- ブロック [`005abef4`](#insn-005abef4) 範囲 `[['005abef4', '005abf03']]`
  - `CONDITIONAL_JUMP` [`005abf00`](#insn-005abf00) → [`005abec0`](#insn-005abec0)
  - `FALL_THROUGH` [`005abf00`](#insn-005abf00) → [`005abf04`](#insn-005abf04)
- ブロック [`005abf04`](#insn-005abf04) 範囲 `[['005abf04', '005abf13']]`
  - `CONDITIONAL_JUMP` [`005abf10`](#insn-005abf10) → [`005abec8`](#insn-005abec8)
  - `FALL_THROUGH` [`005abf10`](#insn-005abf10) → [`005abf14`](#insn-005abf14)
- ブロック [`005abf14`](#insn-005abf14) 範囲 `[['005abf14', '005abf17']]`
  - `UNCONDITIONAL_JUMP` [`005abf14`](#insn-005abf14) → [`005abed0`](#insn-005abed0)
- ブロック [`005abf54`](#insn-005abf54) 範囲 `[['005abf54', '005abf57']]`

## 命令位置別の参照

- [`005abdf0`](#insn-005abdf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abdf4`](#insn-005abdf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abdf8`](#insn-005abdf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe14`](#insn-005abe14) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe1c`](#insn-005abe1c) → [`00c5cba0`](../00c5c/00c5cba0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cba0` · 推定シンボル `None` · 推定型 `None`
- [`005abe24`](#insn-005abe24) → `002b1a2d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005abe30`](#insn-005abe30) → [`00c5cbb0`](../00c5c/00c5cbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbb0` · 推定シンボル `None` · 推定型 `None`
- [`005abe3c`](#insn-005abe3c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe40`](#insn-005abe40) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe50`](#insn-005abe50) → `002a63b0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005abe58`](#insn-005abe58) → [`00c5cbc0`](../00c5c/00c5cbc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbc0` · 推定シンボル `None` · 推定型 `None`
- [`005abe64`](#insn-005abe64) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe68`](#insn-005abe68) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abe94`](#insn-005abe94) → [`00c5cbd0`](../00c5c/00c5cbd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbd0` · 推定シンボル `None` · 推定型 `None`
- [`005abea8`](#insn-005abea8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abeb4`](#insn-005abeb4) → [`005abef4`](#insn-005abef4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abeb8`](#insn-005abeb8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abebc`](#insn-005abebc) → [`005abf04`](#insn-005abf04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abec0`](#insn-005abec0) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abec4`](#insn-005abec4) → [`005abed0`](#insn-005abed0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abec8`](#insn-005abec8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abecc`](#insn-005abecc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005abed4`](#insn-005abed4) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abedc`](#insn-005abedc) → [`005abf54`](#insn-005abf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abee0`](#insn-005abee0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abee4`](#insn-005abee4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abee8`](#insn-005abee8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abef4`](#insn-005abef4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abef8`](#insn-005abef8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005abefc`](#insn-005abefc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf00`](#insn-005abf00) → [`005abec0`](#insn-005abec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf04`](#insn-005abf04) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf08`](#insn-005abf08) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005abf0c`](#insn-005abf0c) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf10`](#insn-005abf10) → [`005abec8`](#insn-005abec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf14`](#insn-005abf14) → [`005abed0`](#insn-005abed0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005abf54`](#insn-005abf54) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005abdf0`](#insn-005abdf0)

~~~json
{
  "source": "005abdf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abdf4`](#insn-005abdf4)

~~~json
{
  "source": "005abdf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abdf8`](#insn-005abdf8)

~~~json
{
  "source": "005abdf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe14`](#insn-005abe14)

~~~json
{
  "source": "005abe14",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe1c`](#insn-005abe1c)

~~~json
{
  "source": "005abe1c",
  "target": "00c5cba0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abe24`](#insn-005abe24)

~~~json
{
  "source": "005abe24",
  "target": "002b1a2d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b1a2d",
  "offset": 0,
  "size": 14,
  "datatype": "string",
  "bytes": "2f76322f72616e6b696e67732f00",
  "capture_start": "002b1a2d",
  "capture_bytes": 14,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005abe30`](#insn-005abe30)

~~~json
{
  "source": "005abe30",
  "target": "00c5cbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abe3c`](#insn-005abe3c)

~~~json
{
  "source": "005abe3c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe40`](#insn-005abe40)

~~~json
{
  "source": "005abe40",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe50`](#insn-005abe50)

~~~json
{
  "source": "005abe50",
  "target": "002a63b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a63b0",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "2f636f756e74726965732f00",
  "capture_start": "002a63b0",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005abe58`](#insn-005abe58)

~~~json
{
  "source": "005abe58",
  "target": "00c5cbc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abe64`](#insn-005abe64)

~~~json
{
  "source": "005abe64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe68`](#insn-005abe68)

~~~json
{
  "source": "005abe68",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abe94`](#insn-005abe94)

~~~json
{
  "source": "005abe94",
  "target": "00c5cbd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abea8`](#insn-005abea8)

~~~json
{
  "source": "005abea8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abeb4`](#insn-005abeb4)

~~~json
{
  "source": "005abeb4",
  "target": "005abef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abeb8`](#insn-005abeb8)

~~~json
{
  "source": "005abeb8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abebc`](#insn-005abebc)

~~~json
{
  "source": "005abebc",
  "target": "005abf04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abec0`](#insn-005abec0)

~~~json
{
  "source": "005abec0",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abec4`](#insn-005abec4)

~~~json
{
  "source": "005abec4",
  "target": "005abed0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abec8`](#insn-005abec8)

~~~json
{
  "source": "005abec8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abecc`](#insn-005abecc)

~~~json
{
  "source": "005abecc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abed4`](#insn-005abed4)

~~~json
{
  "source": "005abed4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abedc`](#insn-005abedc)

~~~json
{
  "source": "005abedc",
  "target": "005abf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abee0`](#insn-005abee0)

~~~json
{
  "source": "005abee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abee4`](#insn-005abee4)

~~~json
{
  "source": "005abee4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abee8`](#insn-005abee8)

~~~json
{
  "source": "005abee8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abef4`](#insn-005abef4)

~~~json
{
  "source": "005abef4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abef8`](#insn-005abef8)

~~~json
{
  "source": "005abef8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abefc`](#insn-005abefc)

~~~json
{
  "source": "005abefc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf00`](#insn-005abf00)

~~~json
{
  "source": "005abf00",
  "target": "005abec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf04`](#insn-005abf04)

~~~json
{
  "source": "005abf04",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf08`](#insn-005abf08)

~~~json
{
  "source": "005abf08",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005abf0c`](#insn-005abf0c)

~~~json
{
  "source": "005abf0c",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf10`](#insn-005abf10)

~~~json
{
  "source": "005abf10",
  "target": "005abec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf14`](#insn-005abf14)

~~~json
{
  "source": "005abf14",
  "target": "005abed0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005abf54`](#insn-005abf54)

~~~json
{
  "source": "005abf54",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

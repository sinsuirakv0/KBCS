# 005aabac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005a897c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0022.md#compare-2831d74fcd7817c6da8093f6c16f6629)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005aabac",
  "name": "FUN_005aabac",
  "size": 196,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5c3983dd9c3a7ad8249a9ad8256109b4e5a9cbf27ed2cbb050b9fa0c59a85715",
  "source_text_sha256": "5c3983dd9c3a7ad8249a9ad8256109b4e5a9cbf27ed2cbb050b9fa0c59a85715",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005aabac",
        "005aac6b"
      ],
      [
        "005aacb0",
        "005aacb3"
      ]
    ],
    "bytes_sha256": "b24311d5e22d2833c0bc768d9552b20861f4941e36d30af09d2d95d9dc375107",
    "instruction_count": 49,
    "instruction_bytes": 196,
    "body_bytes": 196,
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
- [00c5cbb0](../00c5c/00c5cbb0.md)
- [00c5cbc0](../00c5c/00c5cbc0.md)
- [00c5ce20](../00c5c/00c5ce20.md)

## 関連文字列（未確認候補）

~~~text
"/choice"
"/v2/questions/"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1683 bytes

~~~c

void FUN_005aabac(undefined8 *param_1,long param_2)

{
  long lVar1;
  ulong *puVar2;
  undefined8 *puVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  byte local_58 [16];
  void *local_48;
  ulong local_40;
  ulong uStack_38;
  void *local_30;
  long local_28;
  
  lVar1 = tpidr_el0;
                    /* try { // try from 005aabc4 to 006aabc7 has its CatchHandler @ 005aae20 */
                    /* try { // try from 005aabc8 to 006aac27 has its CatchHandler @ 005aa940 */
  local_28 = *(long *)(lVar1 + 0x28);
  _ZNSt6__ndk19to_stringEl(local_58,*(undefined8 *)(param_2 + 0x38));
  puVar2 = (ulong *)_ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
                              (local_58,0,"/v2/questions/");
  local_30 = (void *)puVar2[2];
  uStack_38 = puVar2[1];
  local_40 = *puVar2;
  puVar2[1] = 0;
  puVar2[2] = 0;
  *puVar2 = 0;
  puVar3 = (undefined8 *)
           _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
                     (&local_40,"/choice");
  uVar4 = puVar3[2];
  uVar6 = puVar3[1];
  uVar5 = *puVar3;
  *puVar3 = 0;
  puVar3[1] = 0;
  puVar3[2] = 0;
                    /* try { // try from 005aac28 to 006aac33 has its CatchHandler @ 005aae10 */
  param_1[1] = uVar6;
  *param_1 = uVar5;
  param_1[2] = uVar4;
  if ((local_40 & 1) != 0) {
                    /* try { // try from 005aac34 to 006aac77 has its CatchHandler @ 005aa940 */
    _ZdlPv(local_30);
  }
  if ((local_58[0] & 1) != 0) {
    _ZdlPv(local_48);
  }
  if (*(long *)(lVar1 + 0x28) == local_28) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005aabac"></a> `005aabac` | `ff 83 01 d1` | sub sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-005aabb0"></a> `005aabb0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aabb4"></a> `005aabb4` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005aabb8"></a> `005aabb8` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-005aabbc"></a> `005aabbc` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005aabc0"></a> `005aabc0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-005aabc4"></a> `005aabc4` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005aabc8"></a> `005aabc8` | `89 16 40 f9` | ldr x9,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-005aabcc"></a> `005aabcc` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005aabd0"></a> `005aabd0` | `00 1c 40 f9` | ldr x0,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-005aabd4"></a> `005aabd4` | `93 c8 1a 94` | bl 0x00c5ce20 | `UNCONDITIONAL_CALL`
<a id="insn-005aabd8"></a> `005aabd8` | `a2 e8 ff d0` | adrp x2,0x2c0000 | `FALL_THROUGH`
<a id="insn-005aabdc"></a> `005aabdc` | `42 20 35 91` | add x2,x2,#0xd48 | `FALL_THROUGH`
<a id="insn-005aabe0"></a> `005aabe0` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-005aabe4"></a> `005aabe4` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-005aabe8"></a> `005aabe8` | `f2 c7 1a 94` | bl 0x00c5cbb0 | `UNCONDITIONAL_CALL`
<a id="insn-005aabec"></a> `005aabec` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005aabf0"></a> `005aabf0` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-005aabf4"></a> `005aabf4` | `e8 1b 00 f9` | str x8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aabf8"></a> `005aabf8` | `e0 0b 80 3d` | str q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005aabfc"></a> `005aabfc` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005aac00"></a> `005aac00` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-005aac04"></a> `005aac04` | `81 e8 ff f0` | adrp x1,0x2bd000 | `FALL_THROUGH`
<a id="insn-005aac08"></a> `005aac08` | `21 a8 14 91` | add x1,x1,#0x52a | `FALL_THROUGH`
<a id="insn-005aac0c"></a> `005aac0c` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-005aac10"></a> `005aac10` | `ec c7 1a 94` | bl 0x00c5cbc0 | `UNCONDITIONAL_CALL`
<a id="insn-005aac14"></a> `005aac14` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005aac18"></a> `005aac18` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-005aac1c"></a> `005aac1c` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-005aac20"></a> `005aac20` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005aac24"></a> `005aac24` | `e9 83 40 39` | ldrb w9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005aac28"></a> `005aac28` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-005aac2c"></a> `005aac2c` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-005aac30"></a> `005aac30` | `69 00 00 36` | tbz w9,#0x0,0x005aac3c | `CONDITIONAL_JUMP`
<a id="insn-005aac34"></a> `005aac34` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005aac38"></a> `005aac38` | `b2 c7 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005aac3c"></a> `005aac3c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005aac40"></a> `005aac40` | `68 00 00 36` | tbz w8,#0x0,0x005aac4c | `CONDITIONAL_JUMP`
<a id="insn-005aac44"></a> `005aac44` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-005aac48"></a> `005aac48` | `ae c7 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005aac4c"></a> `005aac4c` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-005aac50"></a> `005aac50` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-005aac54"></a> `005aac54` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005aac58"></a> `005aac58` | `c1 02 00 54` | b.ne 0x005aacb0 | `CONDITIONAL_JUMP`
<a id="insn-005aac5c"></a> `005aac5c` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005aac60"></a> `005aac60` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005aac64"></a> `005aac64` | `ff 83 01 91` | add sp,sp,#0x60 | `FALL_THROUGH`
<a id="insn-005aac68"></a> `005aac68` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005aacb0"></a> `005aacb0` | `a0 c7 1a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005aabac`](#insn-005aabac) 範囲 `[['005aabac', '005aabc3']]`
  - `FALL_THROUGH` [`005aabc0`](#insn-005aabc0) → [`005aabc4`](#insn-005aabc4)
- ブロック [`005aabc4`](#insn-005aabc4) 範囲 `[['005aabc4', '005aabc7']]`
  - `FALL_THROUGH` [`005aabc4`](#insn-005aabc4) → [`005aabc8`](#insn-005aabc8)
- ブロック [`005aabc8`](#insn-005aabc8) 範囲 `[['005aabc8', '005aac27']]`
  - `FALL_THROUGH` [`005aac24`](#insn-005aac24) → [`005aac28`](#insn-005aac28)
- ブロック [`005aac28`](#insn-005aac28) 範囲 `[['005aac28', '005aac33']]`
  - `CONDITIONAL_JUMP` [`005aac30`](#insn-005aac30) → [`005aac3c`](#insn-005aac3c)
  - `FALL_THROUGH` [`005aac30`](#insn-005aac30) → [`005aac34`](#insn-005aac34)
- ブロック [`005aac34`](#insn-005aac34) 範囲 `[['005aac34', '005aac3b']]`
  - `FALL_THROUGH` [`005aac38`](#insn-005aac38) → [`005aac3c`](#insn-005aac3c)
- ブロック [`005aac3c`](#insn-005aac3c) 範囲 `[['005aac3c', '005aac43']]`
  - `CONDITIONAL_JUMP` [`005aac40`](#insn-005aac40) → [`005aac4c`](#insn-005aac4c)
  - `FALL_THROUGH` [`005aac40`](#insn-005aac40) → [`005aac44`](#insn-005aac44)
- ブロック [`005aac44`](#insn-005aac44) 範囲 `[['005aac44', '005aac4b']]`
  - `FALL_THROUGH` [`005aac48`](#insn-005aac48) → [`005aac4c`](#insn-005aac4c)
- ブロック [`005aac4c`](#insn-005aac4c) 範囲 `[['005aac4c', '005aac5b']]`
  - `CONDITIONAL_JUMP` [`005aac58`](#insn-005aac58) → [`005aacb0`](#insn-005aacb0)
  - `FALL_THROUGH` [`005aac58`](#insn-005aac58) → [`005aac5c`](#insn-005aac5c)
- ブロック [`005aac5c`](#insn-005aac5c) 範囲 `[['005aac5c', '005aac6b']]`
- ブロック [`005aacb0`](#insn-005aacb0) 範囲 `[['005aacb0', '005aacb3']]`

## 命令位置別の参照

- [`005aabb0`](#insn-005aabb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabb4`](#insn-005aabb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabcc`](#insn-005aabcc) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabd4`](#insn-005aabd4) → [`00c5ce20`](../00c5c/00c5ce20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ce20` · 推定シンボル `None` · 推定型 `None`
- [`005aabdc`](#insn-005aabdc) → `002c0d48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aabe8`](#insn-005aabe8) → [`00c5cbb0`](../00c5c/00c5cbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbb0` · 推定シンボル `None` · 推定型 `None`
- [`005aabf4`](#insn-005aabf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aabf8`](#insn-005aabf8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac08`](#insn-005aac08) → `002bd52a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`005aac10`](#insn-005aac10) → [`00c5cbc0`](../00c5c/00c5cbc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbc0` · 推定シンボル `None` · 推定型 `None`
- [`005aac24`](#insn-005aac24) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac30`](#insn-005aac30) → [`005aac3c`](#insn-005aac3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac34`](#insn-005aac34) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac38`](#insn-005aac38) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005aac3c`](#insn-005aac3c) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac40`](#insn-005aac40) → [`005aac4c`](#insn-005aac4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac44`](#insn-005aac44) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac48`](#insn-005aac48) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005aac50`](#insn-005aac50) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac58`](#insn-005aac58) → [`005aacb0`](#insn-005aacb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac5c`](#insn-005aac5c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aac60`](#insn-005aac60) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005aacb0`](#insn-005aacb0) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005aabb0`](#insn-005aabb0)

~~~json
{
  "source": "005aabb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabb4`](#insn-005aabb4)

~~~json
{
  "source": "005aabb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabcc`](#insn-005aabcc)

~~~json
{
  "source": "005aabcc",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabd4`](#insn-005aabd4)

~~~json
{
  "source": "005aabd4",
  "target": "00c5ce20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aabdc`](#insn-005aabdc)

~~~json
{
  "source": "005aabdc",
  "target": "002c0d48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c0d48",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "2f76322f7175657374696f6e732f00",
  "capture_start": "002c0d48",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aabe8`](#insn-005aabe8)

~~~json
{
  "source": "005aabe8",
  "target": "00c5cbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aabf4`](#insn-005aabf4)

~~~json
{
  "source": "005aabf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aabf8`](#insn-005aabf8)

~~~json
{
  "source": "005aabf8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac08`](#insn-005aac08)

~~~json
{
  "source": "005aac08",
  "target": "002bd52a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bd52a",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "2f63686f69636500",
  "capture_start": "002bd52a",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`005aac10`](#insn-005aac10)

~~~json
{
  "source": "005aac10",
  "target": "00c5cbc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac24`](#insn-005aac24)

~~~json
{
  "source": "005aac24",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac30`](#insn-005aac30)

~~~json
{
  "source": "005aac30",
  "target": "005aac3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac34`](#insn-005aac34)

~~~json
{
  "source": "005aac34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac38`](#insn-005aac38)

~~~json
{
  "source": "005aac38",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac3c`](#insn-005aac3c)

~~~json
{
  "source": "005aac3c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac40`](#insn-005aac40)

~~~json
{
  "source": "005aac40",
  "target": "005aac4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac44`](#insn-005aac44)

~~~json
{
  "source": "005aac44",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac48`](#insn-005aac48)

~~~json
{
  "source": "005aac48",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005aac50`](#insn-005aac50)

~~~json
{
  "source": "005aac50",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac58`](#insn-005aac58)

~~~json
{
  "source": "005aac58",
  "target": "005aacb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac5c`](#insn-005aac5c)

~~~json
{
  "source": "005aac5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aac60`](#insn-005aac60)

~~~json
{
  "source": "005aac60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005aacb0`](#insn-005aacb0)

~~~json
{
  "source": "005aacb0",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

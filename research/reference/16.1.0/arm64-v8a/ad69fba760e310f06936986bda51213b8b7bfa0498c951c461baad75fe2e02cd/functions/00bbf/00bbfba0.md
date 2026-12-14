# 00bbfba0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bbc264`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-9232c368f59c96dba3db6349aeccf375)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbfba0",
  "name": "FUN_00bbfba0",
  "size": 216,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "97abb28109726352189c3bab01880dadec77b76f3efbc4c504bc5e2adf850d96",
  "source_text_sha256": "97abb28109726352189c3bab01880dadec77b76f3efbc4c504bc5e2adf850d96",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbfba0",
        "00bbfc77"
      ]
    ],
    "bytes_sha256": "bf45f52df0ecafc4970831f4077a042619afabbb6fae9d8abc75468315f2fd4d",
    "instruction_count": 54,
    "instruction_bytes": 216,
    "body_bytes": 216,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bbf278](../00bbf/00bbf278.md)
- [00bbf9f4](../00bbf/00bbf9f4.md)

## 呼び出し先

- [0087ef10](../0087e/0087ef10.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c62210](../00c62/00c62210.md)

## 関連文字列（未確認候補）

~~~text
"Messaging not initialized."
"internal::IsInitialized()"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1430 bytes

~~~c

void FUN_00bbfba0(void)

{
  long lVar1;
  undefined8 *puVar2;
  undefined1 auStack_80 [24];
  undefined1 auStack_68 [40];
  long *local_40;
  undefined1 auStack_38 [16];
  long local_28;
  
  lVar1 = tpidr_el0;
  local_28 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 00bbfd9c with catch @ 00bbfbc0 */
  if (DAT_01156510 == 0) {
    _ZN8firebase8LogErrorEPKcz("internal::IsInitialized()");
    _ZN8firebase9LogAssertEPKcz("Messaging not initialized.");
  }
  else {
    _ZN8firebase9messaging8GetTokenEv(auStack_68);
    _ZN8firebase5Mutex7AcquireEv(auStack_68);
    if (local_40 != (long *)0x0) {
      puVar2 = (undefined8 *)_Znwm(0x10);
      *puVar2 = FUN_00bc1fe8;
      puVar2[1] = 0;
      (**(code **)(*local_40 + 0x40))
                (auStack_80,local_40,auStack_38,
                 PTR__ZN8firebase6detail33TypedCompletionCallbackTrampolineINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvRKNS_10FutureBaseEPv_00ca0960
                 ,puVar2,
                 PTR__ZN8firebase6detail33DeleteTypedCompletionCallbackDataINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv_00ca0958
                 ,1);
    }
    _ZN8firebase5Mutex7ReleaseEv(auStack_68);
    FUN_0087ef10(auStack_68);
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
<a id="insn-00bbfba0"></a> `00bbfba0` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bbfba4"></a> `00bbfba4` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbfba8"></a> `00bbfba8` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbfbac"></a> `00bbfbac` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bbfbb0"></a> `00bbfbb0` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbfbb4"></a> `00bbfbb4` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bbfbb8"></a> `00bbfbb8` | `a8 83 1e f8` | stur x8,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbfbbc"></a> `00bbfbbc` | `a8 2c 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfbc0"></a> `00bbfbc0` | `08 89 42 f9` | ldr x8,[x8, #0x510] | `FALL_THROUGH`
<a id="insn-00bbfbc4"></a> `00bbfbc4` | `c8 03 00 b4` | cbz x8,0x00bbfc3c | `CONDITIONAL_JUMP`
<a id="insn-00bbfbc8"></a> `00bbfbc8` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbfbcc"></a> `00bbfbcc` | `91 89 02 94` | bl 0x00c62210 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfbd0"></a> `00bbfbd0` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbfbd4"></a> `00bbfbd4` | `9f 7e 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfbd8"></a> `00bbfbd8` | `f3 23 40 f9` | ldr x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbfbdc"></a> `00bbfbdc` | `73 02 00 b4` | cbz x19,0x00bbfc28 | `CONDITIONAL_JUMP`
<a id="insn-00bbfbe0"></a> `00bbfbe0` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfbe4"></a> `00bbfbe4` | `bf 73 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfbe8"></a> `00bbfbe8` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bbfbec"></a> `00bbfbec` | `e8 1f 01 10` | adr x8,0xbc1fe8 | `FALL_THROUGH`
<a id="insn-00bbfbf0"></a> `00bbfbf0` | `08 7c 00 a9` | stp x8,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bbfbf4"></a> `00bbfbf4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bbfbf8"></a> `00bbfbf8` | `e3 03 00 aa` | mov x3,x0 | `FALL_THROUGH`
<a id="insn-00bbfbfc"></a> `00bbfbfc` | `09 21 40 f9` | ldr x9,[x8, #0x40] | `FALL_THROUGH`
<a id="insn-00bbfc00"></a> `00bbfc00` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbfc04"></a> `00bbfc04` | `01 c1 00 91` | add x1,x8,#0x30 | `FALL_THROUGH`
<a id="insn-00bbfc08"></a> `00bbfc08` | `02 07 00 b0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bbfc0c"></a> `00bbfc0c` | `04 07 00 b0` | adrp x4,0xca0000 | `FALL_THROUGH`
<a id="insn-00bbfc10"></a> `00bbfc10` | `42 b0 44 f9` | ldr x2,[x2, #0x960] | `FALL_THROUGH`
<a id="insn-00bbfc14"></a> `00bbfc14` | `84 ac 44 f9` | ldr x4,[x4, #0x958] | `FALL_THROUGH`
<a id="insn-00bbfc18"></a> `00bbfc18` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00bbfc1c"></a> `00bbfc1c` | `25 00 80 52` | mov w5,#0x1 | `FALL_THROUGH`
<a id="insn-00bbfc20"></a> `00bbfc20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbfc24"></a> `00bbfc24` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00bbfc28"></a> `00bbfc28` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbfc2c"></a> `00bbfc2c` | `8d 7e 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfc30"></a> `00bbfc30` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bbfc34"></a> `00bbfc34` | `b7 fc f2 97` | bl 0x0087ef10 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfc38"></a> `00bbfc38` | `07 00 00 14` | b 0x00bbfc54 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfc3c"></a> `00bbfc3c` | `20 b7 ff 90` | adrp x0,0x2a3000 | `FALL_THROUGH`
<a id="insn-00bbfc40"></a> `00bbfc40` | `00 9c 15 91` | add x0,x0,#0x567 | `FALL_THROUGH`
<a id="insn-00bbfc44"></a> `00bbfc44` | `2b 7f 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfc48"></a> `00bbfc48` | `80 b7 ff d0` | adrp x0,0x2b1000 | `FALL_THROUGH`
<a id="insn-00bbfc4c"></a> `00bbfc4c` | `00 78 10 91` | add x0,x0,#0x41e | `FALL_THROUGH`
<a id="insn-00bbfc50"></a> `00bbfc50` | `00 80 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfc54"></a> `00bbfc54` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00bbfc58"></a> `00bbfc58` | `a9 83 5e f8` | ldur x9,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbfc5c"></a> `00bbfc5c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbfc60"></a> `00bbfc60` | `a1 00 00 54` | b.ne 0x00bbfc74 | `CONDITIONAL_JUMP`
<a id="insn-00bbfc64"></a> `00bbfc64` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bbfc68"></a> `00bbfc68` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbfc6c"></a> `00bbfc6c` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bbfc70"></a> `00bbfc70` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbfc74"></a> `00bbfc74` | `af 73 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbfba0`](#insn-00bbfba0) 範囲 `[['00bbfba0', '00bbfbbf']]`
  - `FALL_THROUGH` [`00bbfbbc`](#insn-00bbfbbc) → [`00bbfbc0`](#insn-00bbfbc0)
- ブロック [`00bbfbc0`](#insn-00bbfbc0) 範囲 `[['00bbfbc0', '00bbfbc7']]`
  - `CONDITIONAL_JUMP` [`00bbfbc4`](#insn-00bbfbc4) → [`00bbfc3c`](#insn-00bbfc3c)
  - `FALL_THROUGH` [`00bbfbc4`](#insn-00bbfbc4) → [`00bbfbc8`](#insn-00bbfbc8)
- ブロック [`00bbfbc8`](#insn-00bbfbc8) 範囲 `[['00bbfbc8', '00bbfbdf']]`
  - `CONDITIONAL_JUMP` [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfc28`](#insn-00bbfc28)
  - `FALL_THROUGH` [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfbe0`](#insn-00bbfbe0)
- ブロック [`00bbfbe0`](#insn-00bbfbe0) 範囲 `[['00bbfbe0', '00bbfc27']]`
  - `FALL_THROUGH` [`00bbfc24`](#insn-00bbfc24) → [`00bbfc28`](#insn-00bbfc28)
- ブロック [`00bbfc28`](#insn-00bbfc28) 範囲 `[['00bbfc28', '00bbfc3b']]`
  - `UNCONDITIONAL_JUMP` [`00bbfc38`](#insn-00bbfc38) → [`00bbfc54`](#insn-00bbfc54)
- ブロック [`00bbfc3c`](#insn-00bbfc3c) 範囲 `[['00bbfc3c', '00bbfc53']]`
  - `FALL_THROUGH` [`00bbfc50`](#insn-00bbfc50) → [`00bbfc54`](#insn-00bbfc54)
- ブロック [`00bbfc54`](#insn-00bbfc54) 範囲 `[['00bbfc54', '00bbfc63']]`
  - `CONDITIONAL_JUMP` [`00bbfc60`](#insn-00bbfc60) → [`00bbfc74`](#insn-00bbfc74)
  - `FALL_THROUGH` [`00bbfc60`](#insn-00bbfc60) → [`00bbfc64`](#insn-00bbfc64)
- ブロック [`00bbfc64`](#insn-00bbfc64) 範囲 `[['00bbfc64', '00bbfc73']]`
- ブロック [`00bbfc74`](#insn-00bbfc74) 範囲 `[['00bbfc74', '00bbfc77']]`

## 命令位置別の参照

- [`00bbfba4`](#insn-00bbfba4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfba8`](#insn-00bbfba8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbb8`](#insn-00bbfbb8) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbc0`](#insn-00bbfbc0) → `01156510`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfbc4`](#insn-00bbfbc4) → [`00bbfc3c`](#insn-00bbfc3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbcc`](#insn-00bbfbcc) → [`00c62210`](../00c62/00c62210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62210` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbd4`](#insn-00bbfbd4) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbd8`](#insn-00bbfbd8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbdc`](#insn-00bbfbdc) → [`00bbfc28`](#insn-00bbfc28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbe4`](#insn-00bbfbe4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfbf0`](#insn-00bbfbf0) → [`00bc1fe8`](../00bc1/00bc1fe8.md) · `DATA` · `ANALYSIS` · 関数 `00bc1fe8` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc10`](#insn-00bbfc10) → `00ca0960`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbfc10`](#insn-00bbfc10) → [`00bc1fc4`](../00bc1/00bc1fc4.md) · `PARAM` · `ANALYSIS` · 関数 `00bc1fc4` · 推定シンボル `_ZN8firebase6detail33TypedCompletionCallbackTrampolineINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvRKNS_10FutureBaseEPv` · 推定型 `None`
- [`00bbfc14`](#insn-00bbfc14) → `00ca0958`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbfc14`](#insn-00bbfc14) → [`00bc1fdc`](../00bc1/00bc1fdc.md) · `PARAM` · `ANALYSIS` · 関数 `00bc1fdc` · 推定シンボル `_ZN8firebase6detail33DeleteTypedCompletionCallbackDataINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv` · 推定型 `None`
- [`00bbfc2c`](#insn-00bbfc2c) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc34`](#insn-00bbfc34) → [`0087ef10`](../0087e/0087ef10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0087ef10` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc38`](#insn-00bbfc38) → [`00bbfc54`](#insn-00bbfc54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc40`](#insn-00bbfc40) → `002a3567`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbfc44`](#insn-00bbfc44) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc4c`](#insn-00bbfc4c) → `002b141e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbfc50`](#insn-00bbfc50) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc58`](#insn-00bbfc58) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc60`](#insn-00bbfc60) → [`00bbfc74`](#insn-00bbfc74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc64`](#insn-00bbfc64) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc68`](#insn-00bbfc68) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfc74`](#insn-00bbfc74) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbfba4`](#insn-00bbfba4)

~~~json
{
  "source": "00bbfba4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfba8`](#insn-00bbfba8)

~~~json
{
  "source": "00bbfba8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbb8`](#insn-00bbfbb8)

~~~json
{
  "source": "00bbfbb8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbc0`](#insn-00bbfbc0)

~~~json
{
  "source": "00bbfbc0",
  "target": "01156510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156510",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfbc4`](#insn-00bbfbc4)

~~~json
{
  "source": "00bbfbc4",
  "target": "00bbfc3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbcc`](#insn-00bbfbcc)

~~~json
{
  "source": "00bbfbcc",
  "target": "00c62210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfbd4`](#insn-00bbfbd4)

~~~json
{
  "source": "00bbfbd4",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfbd8`](#insn-00bbfbd8)

~~~json
{
  "source": "00bbfbd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbdc`](#insn-00bbfbdc)

~~~json
{
  "source": "00bbfbdc",
  "target": "00bbfc28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfbe4`](#insn-00bbfbe4)

~~~json
{
  "source": "00bbfbe4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfbf0`](#insn-00bbfbf0)

~~~json
{
  "source": "00bbfbf0",
  "target": "00bc1fe8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc10`](#insn-00bbfc10)

~~~json
{
  "source": "00bbfc10",
  "target": "00ca0960",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0960",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbfc10`](#insn-00bbfc10)

~~~json
{
  "source": "00bbfc10",
  "target": "00bc1fc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc14`](#insn-00bbfc14)

~~~json
{
  "source": "00bbfc14",
  "target": "00ca0958",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0958",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbfc14`](#insn-00bbfc14)

~~~json
{
  "source": "00bbfc14",
  "target": "00bc1fdc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc2c`](#insn-00bbfc2c)

~~~json
{
  "source": "00bbfc2c",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc34`](#insn-00bbfc34)

~~~json
{
  "source": "00bbfc34",
  "target": "0087ef10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc38`](#insn-00bbfc38)

~~~json
{
  "source": "00bbfc38",
  "target": "00bbfc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfc40`](#insn-00bbfc40)

~~~json
{
  "source": "00bbfc40",
  "target": "002a3567",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3567",
  "offset": 0,
  "size": 26,
  "datatype": "string",
  "bytes": "696e7465726e616c3a3a4973496e697469616c697a6564282900",
  "capture_start": "002a3567",
  "capture_bytes": 26,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbfc44`](#insn-00bbfc44)

~~~json
{
  "source": "00bbfc44",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc4c`](#insn-00bbfc4c)

~~~json
{
  "source": "00bbfc4c",
  "target": "002b141e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b141e",
  "offset": 0,
  "size": 27,
  "datatype": "string",
  "bytes": "4d6573736167696e67206e6f7420696e697469616c697a65642e00",
  "capture_start": "002b141e",
  "capture_bytes": 27,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbfc50`](#insn-00bbfc50)

~~~json
{
  "source": "00bbfc50",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfc58`](#insn-00bbfc58)

~~~json
{
  "source": "00bbfc58",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfc60`](#insn-00bbfc60)

~~~json
{
  "source": "00bbfc60",
  "target": "00bbfc74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfc64`](#insn-00bbfc64)

~~~json
{
  "source": "00bbfc64",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfc68`](#insn-00bbfc68)

~~~json
{
  "source": "00bbfc68",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfc74`](#insn-00bbfc74)

~~~json
{
  "source": "00bbfc74",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

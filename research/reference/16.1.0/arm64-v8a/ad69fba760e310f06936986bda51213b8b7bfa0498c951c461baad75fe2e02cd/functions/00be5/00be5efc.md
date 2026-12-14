# 00be5efc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00be25c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0078.md#compare-cda925742112245018c3655a589e6044)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be5efc",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvSC_iSE_RKT0_",
  "size": 264,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7f8f33e75a4df07998d8c6a5cae37db2ac24e14d400b31d7bea06c4982719e30",
  "source_text_sha256": "7f8f33e75a4df07998d8c6a5cae37db2ac24e14d400b31d7bea06c4982719e30",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be5efc",
        "00be6003"
      ]
    ],
    "bytes_sha256": "576ed21510fcd5385dcf3be54654303b13958c9f6473cdf2ce0a5ec19a182997",
    "instruction_count": 66,
    "instruction_bytes": 264,
    "body_bytes": 264,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c62ae0](../00c62/00c62ae0.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5fa80](../00c5f/00c5fa80.md)
- [00c5faa0](../00c5f/00c5faa0.md)
- [00c5fab0](../00c5f/00c5fab0.md)
- [00c5fac0](../00c5f/00c5fac0.md)
- [00c5fad0](../00c5f/00c5fad0.md)
- [00c5fae0](../00c5f/00c5fae0.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcc0](../00c5f/00c5fcc0.md)

## 関連文字列（未確認候補）

~~~text
"GetFutureStatus(handle) == kFutureStatusPending"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1909 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvSC_iSE_RKT0_
               (long *param_1,undefined8 *param_2,undefined4 param_3,undefined8 param_4)

{
  int iVar1;
  long lVar2;
  ulong uVar3;
  
  _ZN8firebase5Mutex7AcquireEv(param_1 + 1);
  lVar2 = _ZN8firebase26ReferenceCountedFutureImpl17BackingFromHandleEm(param_1,*param_2);
  if (lVar2 == 0) {
    _ZN8firebase5Mutex7ReleaseEv(param_1 + 1);
    return;
  }
                    /* try { // try from 00be5f4c to 00ce5f83 has its CatchHandler @ 00bee8ec */
  iVar1 = (**(code **)(*param_1 + 0x20))(param_1,param_2);
  if (iVar1 != 1) {
    _ZN8firebase9LogAssertEPKcz("GetFutureStatus(handle) == kFutureStatusPending");
  }
  _ZN8firebase26ReferenceCountedFutureImpl15SetBackingErrorEPNS_17FutureBackingDataEiPKc
            (param_1,lVar2,param_3,param_4);
                    /* try { // try from 00be5f84 to 00ce5fc7 has its CatchHandler @ 00be58c8 */
  _ZN8firebase26ReferenceCountedFutureImpl11BackingDataEPNS_17FutureBackingDataE(param_1,lVar2);
  _ZN8firebase26ReferenceCountedFutureImpl14CompleteHandleERKNS_12FutureHandleE(param_1,param_2);
  _ZN8firebase26ReferenceCountedFutureImpl13CompleteProxyEPNS_17FutureBackingDataE(param_1,lVar2);
  _ZN8firebase26ReferenceCountedFutureImpl27ReleaseMutexAndRunCallbacksERKNS_12FutureHandleE
            (param_1,param_2);
  uVar3 = _ZNK8firebase26ReferenceCountedFutureImpl11is_orphanedEv(param_1);
  if ((uVar3 & 1) != 0) {
                    /* try { // try from 00be5fc8 to 00ce5fd7 has its CatchHandler @ 00bee8a8 */
                    /* WARNING: Could not recover jumptable at 0x00be5fd4. Too many branches */
                    /* WARNING: Treating indirect jump as call */
    (**(code **)(*param_1 + 8))(param_1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be5efc"></a> `00be5efc` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00be5f00"></a> `00be5f00` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be5f04"></a> `00be5f04` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be5f08"></a> `00be5f08` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00be5f0c"></a> `00be5f0c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00be5f10"></a> `00be5f10` | `18 20 00 91` | add x24,x0,#0x8 | `FALL_THROUGH`
<a id="insn-00be5f14"></a> `00be5f14` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00be5f18"></a> `00be5f18` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00be5f1c"></a> `00be5f1c` | `f5 03 03 aa` | mov x21,x3 | `FALL_THROUGH`
<a id="insn-00be5f20"></a> `00be5f20` | `f7 03 02 2a` | mov w23,w2 | `FALL_THROUGH`
<a id="insn-00be5f24"></a> `00be5f24` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00be5f28"></a> `00be5f28` | `ca e5 01 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f2c"></a> `00be5f2c` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00be5f30"></a> `00be5f30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f34"></a> `00be5f34` | `e7 e6 01 94` | bl 0x00c5fad0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f38"></a> `00be5f38` | `00 05 00 b4` | cbz x0,0x00be5fd8 | `CONDITIONAL_JUMP`
<a id="insn-00be5f3c"></a> `00be5f3c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be5f40"></a> `00be5f40` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00be5f44"></a> `00be5f44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f48"></a> `00be5f48` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00be5f4c"></a> `00be5f4c` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00be5f50"></a> `00be5f50` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be5f54"></a> `00be5f54` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00be5f58"></a> `00be5f58` | `80 00 00 54` | b.eq 0x00be5f68 | `CONDITIONAL_JUMP`
<a id="insn-00be5f5c"></a> `00be5f5c` | `00 b6 ff d0` | adrp x0,0x2a7000 | `FALL_THROUGH`
<a id="insn-00be5f60"></a> `00be5f60` | `00 4c 36 91` | add x0,x0,#0xd93 | `FALL_THROUGH`
<a id="insn-00be5f64"></a> `00be5f64` | `3b e7 01 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f68"></a> `00be5f68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f6c"></a> `00be5f6c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00be5f70"></a> `00be5f70` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00be5f74"></a> `00be5f74` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00be5f78"></a> `00be5f78` | `d2 e6 01 94` | bl 0x00c5fac0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f7c"></a> `00be5f7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f80"></a> `00be5f80` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00be5f84"></a> `00be5f84` | `bf e6 01 94` | bl 0x00c5fa80 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f88"></a> `00be5f88` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f8c"></a> `00be5f8c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00be5f90"></a> `00be5f90` | `c8 e6 01 94` | bl 0x00c5fab0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5f94"></a> `00be5f94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5f98"></a> `00be5f98` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00be5f9c"></a> `00be5f9c` | `c1 e6 01 94` | bl 0x00c5faa0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5fa0"></a> `00be5fa0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5fa4"></a> `00be5fa4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00be5fa8"></a> `00be5fa8` | `ce e6 01 94` | bl 0x00c5fae0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5fac"></a> `00be5fac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5fb0"></a> `00be5fb0` | `44 e7 01 94` | bl 0x00c5fcc0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5fb4"></a> `00be5fb4` | `e0 01 00 36` | tbz w0,#0x0,0x00be5ff0 | `CONDITIONAL_JUMP`
<a id="insn-00be5fb8"></a> `00be5fb8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be5fbc"></a> `00be5fbc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5fc0"></a> `00be5fc0` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00be5fc4"></a> `00be5fc4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be5fc8"></a> `00be5fc8` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00be5fcc"></a> `00be5fcc` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be5fd0"></a> `00be5fd0` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00be5fd4"></a> `00be5fd4` | `20 00 1f d6` | br x1 | `COMPUTED_JUMP`
<a id="insn-00be5fd8"></a> `00be5fd8` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00be5fdc"></a> `00be5fdc` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be5fe0"></a> `00be5fe0` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be5fe4"></a> `00be5fe4` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00be5fe8"></a> `00be5fe8` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00be5fec"></a> `00be5fec` | `9d e5 01 14` | b 0x00c5f660 | `CALL_TERMINATOR`
<a id="insn-00be5ff0"></a> `00be5ff0` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00be5ff4"></a> `00be5ff4` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be5ff8"></a> `00be5ff8` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be5ffc"></a> `00be5ffc` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00be6000"></a> `00be6000` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be5efc`](#insn-00be5efc) 範囲 `[['00be5efc', '00be5f3b']]`
  - `CONDITIONAL_JUMP` [`00be5f38`](#insn-00be5f38) → [`00be5fd8`](#insn-00be5fd8)
  - `FALL_THROUGH` [`00be5f38`](#insn-00be5f38) → [`00be5f3c`](#insn-00be5f3c)
- ブロック [`00be5f3c`](#insn-00be5f3c) 範囲 `[['00be5f3c', '00be5f4b']]`
  - `FALL_THROUGH` [`00be5f48`](#insn-00be5f48) → [`00be5f4c`](#insn-00be5f4c)
- ブロック [`00be5f4c`](#insn-00be5f4c) 範囲 `[['00be5f4c', '00be5f5b']]`
  - `CONDITIONAL_JUMP` [`00be5f58`](#insn-00be5f58) → [`00be5f68`](#insn-00be5f68)
  - `FALL_THROUGH` [`00be5f58`](#insn-00be5f58) → [`00be5f5c`](#insn-00be5f5c)
- ブロック [`00be5f5c`](#insn-00be5f5c) 範囲 `[['00be5f5c', '00be5f67']]`
  - `FALL_THROUGH` [`00be5f64`](#insn-00be5f64) → [`00be5f68`](#insn-00be5f68)
- ブロック [`00be5f68`](#insn-00be5f68) 範囲 `[['00be5f68', '00be5f83']]`
  - `FALL_THROUGH` [`00be5f80`](#insn-00be5f80) → [`00be5f84`](#insn-00be5f84)
- ブロック [`00be5f84`](#insn-00be5f84) 範囲 `[['00be5f84', '00be5fb7']]`
  - `CONDITIONAL_JUMP` [`00be5fb4`](#insn-00be5fb4) → [`00be5ff0`](#insn-00be5ff0)
  - `FALL_THROUGH` [`00be5fb4`](#insn-00be5fb4) → [`00be5fb8`](#insn-00be5fb8)
- ブロック [`00be5fb8`](#insn-00be5fb8) 範囲 `[['00be5fb8', '00be5fc7']]`
  - `FALL_THROUGH` [`00be5fc4`](#insn-00be5fc4) → [`00be5fc8`](#insn-00be5fc8)
- ブロック [`00be5fc8`](#insn-00be5fc8) 範囲 `[['00be5fc8', '00be5fd7']]`
- ブロック [`00be5fd8`](#insn-00be5fd8) 範囲 `[['00be5fd8', '00be5fef']]`
- ブロック [`00be5ff0`](#insn-00be5ff0) 範囲 `[['00be5ff0', '00be6003']]`

## 命令位置別の参照

- [`00be5efc`](#insn-00be5efc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f00`](#insn-00be5f00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f04`](#insn-00be5f04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f08`](#insn-00be5f08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f28`](#insn-00be5f28) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00be5f34`](#insn-00be5f34) → [`00c5fad0`](../00c5f/00c5fad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fad0` · 推定シンボル `None` · 推定型 `None`
- [`00be5f38`](#insn-00be5f38) → [`00be5fd8`](#insn-00be5fd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f58`](#insn-00be5f58) → [`00be5f68`](#insn-00be5f68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5f60`](#insn-00be5f60) → `002a7d93`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00be5f64`](#insn-00be5f64) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00be5f78`](#insn-00be5f78) → [`00c5fac0`](../00c5f/00c5fac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fac0` · 推定シンボル `None` · 推定型 `None`
- [`00be5f84`](#insn-00be5f84) → [`00c5fa80`](../00c5f/00c5fa80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa80` · 推定シンボル `None` · 推定型 `None`
- [`00be5f90`](#insn-00be5f90) → [`00c5fab0`](../00c5f/00c5fab0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fab0` · 推定シンボル `None` · 推定型 `None`
- [`00be5f9c`](#insn-00be5f9c) → [`00c5faa0`](../00c5f/00c5faa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5faa0` · 推定シンボル `None` · 推定型 `None`
- [`00be5fa8`](#insn-00be5fa8) → [`00c5fae0`](../00c5f/00c5fae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fae0` · 推定シンボル `None` · 推定型 `None`
- [`00be5fb0`](#insn-00be5fb0) → [`00c5fcc0`](../00c5f/00c5fcc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcc0` · 推定シンボル `None` · 推定型 `None`
- [`00be5fb4`](#insn-00be5fb4) → [`00be5ff0`](#insn-00be5ff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fc0`](#insn-00be5fc0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fc4`](#insn-00be5fc4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fcc`](#insn-00be5fcc) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fd8`](#insn-00be5fd8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fdc`](#insn-00be5fdc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fe0`](#insn-00be5fe0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5fec`](#insn-00be5fec) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00be5ff0`](#insn-00be5ff0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5ff4`](#insn-00be5ff4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5ff8`](#insn-00be5ff8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be5efc`](#insn-00be5efc)

~~~json
{
  "source": "00be5efc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f00`](#insn-00be5f00)

~~~json
{
  "source": "00be5f00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f04`](#insn-00be5f04)

~~~json
{
  "source": "00be5f04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f08`](#insn-00be5f08)

~~~json
{
  "source": "00be5f08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f28`](#insn-00be5f28)

~~~json
{
  "source": "00be5f28",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f34`](#insn-00be5f34)

~~~json
{
  "source": "00be5f34",
  "target": "00c5fad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f38`](#insn-00be5f38)

~~~json
{
  "source": "00be5f38",
  "target": "00be5fd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f58`](#insn-00be5f58)

~~~json
{
  "source": "00be5f58",
  "target": "00be5f68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5f60`](#insn-00be5f60)

~~~json
{
  "source": "00be5f60",
  "target": "002a7d93",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7d93",
  "offset": 0,
  "size": 48,
  "datatype": "string",
  "bytes": "4765744675747572655374617475732868616e646c6529203d3d206b46757475",
  "capture_start": "002a7d93",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00be5f64`](#insn-00be5f64)

~~~json
{
  "source": "00be5f64",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f78`](#insn-00be5f78)

~~~json
{
  "source": "00be5f78",
  "target": "00c5fac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f84`](#insn-00be5f84)

~~~json
{
  "source": "00be5f84",
  "target": "00c5fa80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f90`](#insn-00be5f90)

~~~json
{
  "source": "00be5f90",
  "target": "00c5fab0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5f9c`](#insn-00be5f9c)

~~~json
{
  "source": "00be5f9c",
  "target": "00c5faa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5fa8`](#insn-00be5fa8)

~~~json
{
  "source": "00be5fa8",
  "target": "00c5fae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5fb0`](#insn-00be5fb0)

~~~json
{
  "source": "00be5fb0",
  "target": "00c5fcc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5fb4`](#insn-00be5fb4)

~~~json
{
  "source": "00be5fb4",
  "target": "00be5ff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fc0`](#insn-00be5fc0)

~~~json
{
  "source": "00be5fc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fc4`](#insn-00be5fc4)

~~~json
{
  "source": "00be5fc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fcc`](#insn-00be5fcc)

~~~json
{
  "source": "00be5fcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fd8`](#insn-00be5fd8)

~~~json
{
  "source": "00be5fd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fdc`](#insn-00be5fdc)

~~~json
{
  "source": "00be5fdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fe0`](#insn-00be5fe0)

~~~json
{
  "source": "00be5fe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5fec`](#insn-00be5fec)

~~~json
{
  "source": "00be5fec",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5ff0`](#insn-00be5ff0)

~~~json
{
  "source": "00be5ff0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5ff4`](#insn-00be5ff4)

~~~json
{
  "source": "00be5ff4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5ff8`](#insn-00be5ff8)

~~~json
{
  "source": "00be5ff8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

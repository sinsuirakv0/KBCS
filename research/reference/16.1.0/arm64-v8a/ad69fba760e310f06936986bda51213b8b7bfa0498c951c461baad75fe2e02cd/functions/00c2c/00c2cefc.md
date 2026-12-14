# 00c2cefc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c295c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c295c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-ebaa14875ad067ebc6fb6d827bac42e0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2cefc",
  "name": "_ZNSt6__ndk17codecvtIwc9mbstate_tEC1EPKcm",
  "size": 204,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cba0763915ddcec7ab2dcd3a20322b711f677b58d1016b20896d79776d3f1d70",
  "source_text_sha256": "cba0763915ddcec7ab2dcd3a20322b711f677b58d1016b20896d79776d3f1d70",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2cefc",
        "00c2cfa3"
      ],
      [
        "00c2cfa8",
        "00c2cfbb"
      ],
      [
        "00c2cfc4",
        "00c2cfd3"
      ]
    ],
    "bytes_sha256": "8985628d8f606e255847bb8e778e309fc05fedb593b8fcf8da54f103ef3ae3d0",
    "instruction_count": 51,
    "instruction_bytes": 204,
    "body_bytes": 204,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c634b0](../00c63/00c634b0.md)

## 呼び出し先

- [00440378](../00440/00440378.md)
- [00c2a584](../00c2a/00c2a584.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cf50](../00c5c/00c5cf50.md)
- [00c61e70](../00c61/00c61e70.md)
- [00c62c00](../00c62/00c62c00.md)

## 関連文字列（未確認候補）

~~~text
"codecvt_byname<wchar_t, char, mbstate_t>::codecvt_byname failed to construct for "
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2480 bytes

~~~c

void _ZNSt6__ndk17codecvtIwc9mbstate_tEC1EPKcm(long *param_1,char *param_2,long param_3)

{
  undefined1 *puVar1;
  __locale_t p_Var2;
  undefined8 uVar3;
  byte local_50 [16];
  void *local_40;
  byte local_38;
  undefined1 auStack_37 [15];
  undefined1 *local_28;
  
                    /* catch() { ... } // from try @ 00c249f8 with catch @ 00c2cf00 */
                    /* catch() { ... } // from try @ 00c2bfd8 with catch @ 00c2cf08 */
                    /* catch() { ... } // from try @ 00c2b8d8 with catch @ 00c2cf0c */
                    /* catch() { ... } // from try @ 00c2b8a4 with catch @ 00c2cf24 */
                    /* catch() { ... } // from try @ 00c2b884 with catch @ 00c2cf28 */
  *param_1 = (long)(PTR__ZTVNSt6__ndk17codecvtIwc9mbstate_tEE_00ca0e30 + 0x10);
  param_1[1] = param_3 + -1;
                    /* catch() { ... } // from try @ 00c2b76c with catch @ 00c2cf30 */
  p_Var2 = newlocale(0x1fbf,param_2,(__locale_t)0x0);
  param_1[2] = (long)p_Var2;
  if (p_Var2 != (__locale_t)0x0) {
                    /* catch() { ... } // from try @ 00c2b718 with catch @ 00c2cf44 */
                    /* catch() { ... } // from try @ 00c2b5e4 with catch @ 00c2cf4c */
                    /* catch() { ... } // from try @ 00c2b3e0 with catch @ 00c2cf50 */
    return;
  }
  FUN_00440378(local_50,param_2);
                    /* catch() { ... } // from try @ 00c2b3cc with catch @ 00c2cf68 */
  FUN_00c2a584(&local_38,
               "codecvt_byname<wchar_t, char, mbstate_t>::codecvt_byname failed to construct for ",
               local_50);
                    /* catch() { ... } // from try @ 00c2b3c0 with catch @ 00c2cf7c */
  puVar1 = local_28;
                    /* catch() { ... } // from try @ 00c2b20c with catch @ 00c2cf84 */
  if ((local_38 & 1) == 0) {
    puVar1 = auStack_37;
  }
  uVar3 = _ZNSt6__ndk121__throw_runtime_errorEPKc(puVar1);
  if ((local_38 & 1) != 0) {
                    /* catch() { ... } // from try @ 00c2b1fc with catch @ 00c2cf9c */
    _ZdlPv(local_28);
  }
  if ((local_50[0] & 1) != 0) {
                    /* catch() { ... } // from try @ 00c2b1f0 with catch @ 00c2cfb0 */
    _ZdlPv(local_40);
                    /* catch() { ... } // from try @ 00c2b0d4 with catch @ 00c2cfb8 */
  }
  _ZNSt6__ndk119__shared_weak_countD1Ev(param_1);
                    /* WARNING: Subroutine does not return */
                    /* catch() { ... } // from try @ 00c2b0c4 with catch @ 00c2cfd0 */
  FUN_00c58bac(uVar3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2cefc"></a> `00c2cefc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c2cf00"></a> `00c2cf00` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00c2cf04"></a> `00c2cf04` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c2cf08"></a> `00c2cf08` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c2cf0c"></a> `00c2cf0c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c2cf10"></a> `00c2cf10` | `a8 03 00 90` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00c2cf14"></a> `00c2cf14` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00c2cf18"></a> `00c2cf18` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c2cf1c"></a> `00c2cf1c` | `08 19 47 f9` | ldr x8,[x8, #0xe30] | `FALL_THROUGH`
<a id="insn-00c2cf20"></a> `00c2cf20` | `49 04 00 d1` | sub x9,x2,#0x1 | `FALL_THROUGH`
<a id="insn-00c2cf24"></a> `00c2cf24` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00c2cf28"></a> `00c2cf28` | `08 24 00 a9` | stp x8,x9,[x0] | `FALL_THROUGH`
<a id="insn-00c2cf2c"></a> `00c2cf2c` | `e0 f7 83 52` | mov w0,#0x1fbf | `FALL_THROUGH`
<a id="insn-00c2cf30"></a> `00c2cf30` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00c2cf34"></a> `00c2cf34` | `cf d3 00 94` | bl 0x00c61e70 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cf38"></a> `00c2cf38` | `60 0a 00 f9` | str x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c2cf3c"></a> `00c2cf3c` | `c0 00 00 b4` | cbz x0,0x00c2cf54 | `CONDITIONAL_JUMP`
<a id="insn-00c2cf40"></a> `00c2cf40` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c2cf44"></a> `00c2cf44` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c2cf48"></a> `00c2cf48` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00c2cf4c"></a> `00c2cf4c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c2cf50"></a> `00c2cf50` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c2cf54"></a> `00c2cf54` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00c2cf58"></a> `00c2cf58` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00c2cf5c"></a> `00c2cf5c` | `07 4d e0 97` | bl 0x00440378 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cf60"></a> `00c2cf60` | `00 b4 ff b0` | adrp x0,0x2ad000 | `FALL_THROUGH`
<a id="insn-00c2cf64"></a> `00c2cf64` | `00 c4 04 91` | add x0,x0,#0x131 | `FALL_THROUGH`
<a id="insn-00c2cf68"></a> `00c2cf68` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00c2cf6c"></a> `00c2cf6c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00c2cf70"></a> `00c2cf70` | `f4 63 00 91` | add x20,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00c2cf74"></a> `00c2cf74` | `84 f5 ff 97` | bl 0x00c2a584 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cf78"></a> `00c2cf78` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2cf7c"></a> `00c2cf7c` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c2cf80"></a> `00c2cf80` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c2cf84"></a> `00c2cf84` | `20 15 94 9a` | csinc x0,x9,x20,ne | `FALL_THROUGH`
<a id="insn-00c2cf88"></a> `00c2cf88` | `1e d7 00 94` | bl 0x00c62c00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cf8c"></a> `00c2cf8c` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2cf90"></a> `00c2cf90` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00c2cf94"></a> `00c2cf94` | `a8 00 00 36` | tbz w8,#0x0,0x00c2cfa8 | `CONDITIONAL_JUMP`
<a id="insn-00c2cf98"></a> `00c2cf98` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c2cf9c"></a> `00c2cf9c` | `d9 be 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cfa0"></a> `00c2cfa0` | `02 00 00 14` | b 0x00c2cfa8 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2cfa8"></a> `00c2cfa8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00c2cfac"></a> `00c2cfac` | `c8 00 00 36` | tbz w8,#0x0,0x00c2cfc4 | `CONDITIONAL_JUMP`
<a id="insn-00c2cfb0"></a> `00c2cfb0` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2cfb4"></a> `00c2cfb4` | `d3 be 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cfb8"></a> `00c2cfb8` | `03 00 00 14` | b 0x00c2cfc4 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2cfc4"></a> `00c2cfc4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c2cfc8"></a> `00c2cfc8` | `e2 bf 00 94` | bl 0x00c5cf50 | `UNCONDITIONAL_CALL`
<a id="insn-00c2cfcc"></a> `00c2cfcc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c2cfd0"></a> `00c2cfd0` | `f7 ae 00 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2cefc`](#insn-00c2cefc) 範囲 `[['00c2cefc', '00c2ceff']]`
  - `FALL_THROUGH` [`00c2cefc`](#insn-00c2cefc) → [`00c2cf00`](#insn-00c2cf00)
- ブロック [`00c2cf00`](#insn-00c2cf00) 範囲 `[['00c2cf00', '00c2cf07']]`
  - `FALL_THROUGH` [`00c2cf04`](#insn-00c2cf04) → [`00c2cf08`](#insn-00c2cf08)
- ブロック [`00c2cf08`](#insn-00c2cf08) 範囲 `[['00c2cf08', '00c2cf0b']]`
  - `FALL_THROUGH` [`00c2cf08`](#insn-00c2cf08) → [`00c2cf0c`](#insn-00c2cf0c)
- ブロック [`00c2cf0c`](#insn-00c2cf0c) 範囲 `[['00c2cf0c', '00c2cf23']]`
  - `FALL_THROUGH` [`00c2cf20`](#insn-00c2cf20) → [`00c2cf24`](#insn-00c2cf24)
- ブロック [`00c2cf24`](#insn-00c2cf24) 範囲 `[['00c2cf24', '00c2cf27']]`
  - `FALL_THROUGH` [`00c2cf24`](#insn-00c2cf24) → [`00c2cf28`](#insn-00c2cf28)
- ブロック [`00c2cf28`](#insn-00c2cf28) 範囲 `[['00c2cf28', '00c2cf2f']]`
  - `FALL_THROUGH` [`00c2cf2c`](#insn-00c2cf2c) → [`00c2cf30`](#insn-00c2cf30)
- ブロック [`00c2cf30`](#insn-00c2cf30) 範囲 `[['00c2cf30', '00c2cf3f']]`
  - `CONDITIONAL_JUMP` [`00c2cf3c`](#insn-00c2cf3c) → [`00c2cf54`](#insn-00c2cf54)
  - `FALL_THROUGH` [`00c2cf3c`](#insn-00c2cf3c) → [`00c2cf40`](#insn-00c2cf40)
- ブロック [`00c2cf40`](#insn-00c2cf40) 範囲 `[['00c2cf40', '00c2cf43']]`
  - `FALL_THROUGH` [`00c2cf40`](#insn-00c2cf40) → [`00c2cf44`](#insn-00c2cf44)
- ブロック [`00c2cf44`](#insn-00c2cf44) 範囲 `[['00c2cf44', '00c2cf4b']]`
  - `FALL_THROUGH` [`00c2cf48`](#insn-00c2cf48) → [`00c2cf4c`](#insn-00c2cf4c)
- ブロック [`00c2cf4c`](#insn-00c2cf4c) 範囲 `[['00c2cf4c', '00c2cf4f']]`
  - `FALL_THROUGH` [`00c2cf4c`](#insn-00c2cf4c) → [`00c2cf50`](#insn-00c2cf50)
- ブロック [`00c2cf50`](#insn-00c2cf50) 範囲 `[['00c2cf50', '00c2cf53']]`
- ブロック [`00c2cf54`](#insn-00c2cf54) 範囲 `[['00c2cf54', '00c2cf67']]`
  - `FALL_THROUGH` [`00c2cf64`](#insn-00c2cf64) → [`00c2cf68`](#insn-00c2cf68)
- ブロック [`00c2cf68`](#insn-00c2cf68) 範囲 `[['00c2cf68', '00c2cf7b']]`
  - `FALL_THROUGH` [`00c2cf78`](#insn-00c2cf78) → [`00c2cf7c`](#insn-00c2cf7c)
- ブロック [`00c2cf7c`](#insn-00c2cf7c) 範囲 `[['00c2cf7c', '00c2cf83']]`
  - `FALL_THROUGH` [`00c2cf80`](#insn-00c2cf80) → [`00c2cf84`](#insn-00c2cf84)
- ブロック [`00c2cf84`](#insn-00c2cf84) 範囲 `[['00c2cf84', '00c2cf97']]`
  - `CONDITIONAL_JUMP` [`00c2cf94`](#insn-00c2cf94) → [`00c2cfa8`](#insn-00c2cfa8)
  - `FALL_THROUGH` [`00c2cf94`](#insn-00c2cf94) → [`00c2cf98`](#insn-00c2cf98)
- ブロック [`00c2cf98`](#insn-00c2cf98) 範囲 `[['00c2cf98', '00c2cf9b']]`
  - `FALL_THROUGH` [`00c2cf98`](#insn-00c2cf98) → [`00c2cf9c`](#insn-00c2cf9c)
- ブロック [`00c2cf9c`](#insn-00c2cf9c) 範囲 `[['00c2cf9c', '00c2cfa3']]`
  - `UNCONDITIONAL_JUMP` [`00c2cfa0`](#insn-00c2cfa0) → [`00c2cfa8`](#insn-00c2cfa8)
- ブロック [`00c2cfa8`](#insn-00c2cfa8) 範囲 `[['00c2cfa8', '00c2cfaf']]`
  - `CONDITIONAL_JUMP` [`00c2cfac`](#insn-00c2cfac) → [`00c2cfc4`](#insn-00c2cfc4)
  - `FALL_THROUGH` [`00c2cfac`](#insn-00c2cfac) → [`00c2cfb0`](#insn-00c2cfb0)
- ブロック [`00c2cfb0`](#insn-00c2cfb0) 範囲 `[['00c2cfb0', '00c2cfb7']]`
  - `FALL_THROUGH` [`00c2cfb4`](#insn-00c2cfb4) → [`00c2cfb8`](#insn-00c2cfb8)
- ブロック [`00c2cfb8`](#insn-00c2cfb8) 範囲 `[['00c2cfb8', '00c2cfbb']]`
  - `UNCONDITIONAL_JUMP` [`00c2cfb8`](#insn-00c2cfb8) → [`00c2cfc4`](#insn-00c2cfc4)
- ブロック [`00c2cfc4`](#insn-00c2cfc4) 範囲 `[['00c2cfc4', '00c2cfcf']]`
  - `FALL_THROUGH` [`00c2cfcc`](#insn-00c2cfcc) → [`00c2cfd0`](#insn-00c2cfd0)
- ブロック [`00c2cfd0`](#insn-00c2cfd0) 範囲 `[['00c2cfd0', '00c2cfd3']]`

## 命令位置別の参照

- [`00c2cf04`](#insn-00c2cf04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf08`](#insn-00c2cf08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf1c`](#insn-00c2cf1c) → `00ca0e30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c2cf28`](#insn-00c2cf28) → `00c98910`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[96]`
- [`00c2cf34`](#insn-00c2cf34) → [`00c61e70`](../00c61/00c61e70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e70` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf3c`](#insn-00c2cf3c) → [`00c2cf54`](#insn-00c2cf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf40`](#insn-00c2cf40) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf44`](#insn-00c2cf44) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf5c`](#insn-00c2cf5c) → [`00440378`](../00440/00440378.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00440378` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf64`](#insn-00c2cf64) → `002ad131`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00c2cf74`](#insn-00c2cf74) → [`00c2a584`](../00c2a/00c2a584.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c2a584` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf78`](#insn-00c2cf78) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf7c`](#insn-00c2cf7c) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf88`](#insn-00c2cf88) → [`00c62c00`](../00c62/00c62c00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62c00` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf8c`](#insn-00c2cf8c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf94`](#insn-00c2cf94) → [`00c2cfa8`](#insn-00c2cfa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf98`](#insn-00c2cf98) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cf9c`](#insn-00c2cf9c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfa0`](#insn-00c2cfa0) → [`00c2cfa8`](#insn-00c2cfa8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfa8`](#insn-00c2cfa8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfac`](#insn-00c2cfac) → [`00c2cfc4`](#insn-00c2cfc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfb0`](#insn-00c2cfb0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfb4`](#insn-00c2cfb4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfb8`](#insn-00c2cfb8) → [`00c2cfc4`](#insn-00c2cfc4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfc8`](#insn-00c2cfc8) → [`00c5cf50`](../00c5c/00c5cf50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf50` · 推定シンボル `None` · 推定型 `None`
- [`00c2cfd0`](#insn-00c2cfd0) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2cf04`](#insn-00c2cf04)

~~~json
{
  "source": "00c2cf04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf08`](#insn-00c2cf08)

~~~json
{
  "source": "00c2cf08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf1c`](#insn-00c2cf1c)

~~~json
{
  "source": "00c2cf1c",
  "target": "00ca0e30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0e30",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c2cf28`](#insn-00c2cf28)

~~~json
{
  "source": "00c2cf28",
  "target": "00c98910",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98900",
  "offset": 16,
  "size": 96,
  "datatype": "undefined1[96]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00c2cf34`](#insn-00c2cf34)

~~~json
{
  "source": "00c2cf34",
  "target": "00c61e70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cf3c`](#insn-00c2cf3c)

~~~json
{
  "source": "00c2cf3c",
  "target": "00c2cf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf40`](#insn-00c2cf40)

~~~json
{
  "source": "00c2cf40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf44`](#insn-00c2cf44)

~~~json
{
  "source": "00c2cf44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf5c`](#insn-00c2cf5c)

~~~json
{
  "source": "00c2cf5c",
  "target": "00440378",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cf64`](#insn-00c2cf64)

~~~json
{
  "source": "00c2cf64",
  "target": "002ad131",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad131",
  "offset": 0,
  "size": 82,
  "datatype": "string",
  "bytes": "636f64656376745f62796e616d653c77636861725f742c20636861722c206d62",
  "capture_start": "002ad131",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c2cf74`](#insn-00c2cf74)

~~~json
{
  "source": "00c2cf74",
  "target": "00c2a584",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cf78`](#insn-00c2cf78)

~~~json
{
  "source": "00c2cf78",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf7c`](#insn-00c2cf7c)

~~~json
{
  "source": "00c2cf7c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf88`](#insn-00c2cf88)

~~~json
{
  "source": "00c2cf88",
  "target": "00c62c00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cf8c`](#insn-00c2cf8c)

~~~json
{
  "source": "00c2cf8c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf94`](#insn-00c2cf94)

~~~json
{
  "source": "00c2cf94",
  "target": "00c2cfa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf98`](#insn-00c2cf98)

~~~json
{
  "source": "00c2cf98",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cf9c`](#insn-00c2cf9c)

~~~json
{
  "source": "00c2cf9c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cfa0`](#insn-00c2cfa0)

~~~json
{
  "source": "00c2cfa0",
  "target": "00c2cfa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cfa8`](#insn-00c2cfa8)

~~~json
{
  "source": "00c2cfa8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cfac`](#insn-00c2cfac)

~~~json
{
  "source": "00c2cfac",
  "target": "00c2cfc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cfb0`](#insn-00c2cfb0)

~~~json
{
  "source": "00c2cfb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cfb4`](#insn-00c2cfb4)

~~~json
{
  "source": "00c2cfb4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cfb8`](#insn-00c2cfb8)

~~~json
{
  "source": "00c2cfb8",
  "target": "00c2cfc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2cfc8`](#insn-00c2cfc8)

~~~json
{
  "source": "00c2cfc8",
  "target": "00c5cf50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2cfd0`](#insn-00c2cfd0)

~~~json
{
  "source": "00c2cfd0",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

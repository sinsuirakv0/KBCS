# 00bdffc0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdc684`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-cc63340d81b4235937552b2c0f3f3ea1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdffc0",
  "name": "_ZN8firebase4auth20JniAuthPhoneListener16nativeOnCodeSentEP7_JNIEnvP8_jobjectlP8_jstringS5_",
  "size": 252,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "aae28758a83194c44f0eb2ef3213053022b21d76b72f36e6b8df7031720bccfd",
  "source_text_sha256": "aae28758a83194c44f0eb2ef3213053022b21d76b72f36e6b8df7031720bccfd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdffc0",
        "00be00bb"
      ]
    ],
    "bytes_sha256": "7f50712f0a65085c008ad62bb273a1955b2c9ee3b88eb09830a2aa9737052f75",
    "instruction_count": 63,
    "instruction_bytes": 252,
    "body_bytes": 252,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5feb0](../00c5f/00c5feb0.md)
- [00c5ffe0](../00c5f/00c5ffe0.md)
- [00c62a90](../00c62/00c62a90.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1266 bytes

~~~c

void _ZN8firebase4auth20JniAuthPhoneListener16nativeOnCodeSentEP7_JNIEnvP8_jobjectlP8_jstringS5_
               (undefined8 param_1,undefined8 param_2,long *param_3,undefined8 param_4,
               undefined8 param_5)

{
  long lVar1;
  long *__ptr;
  long lVar2;
  long *plVar3;
  byte local_68 [16];
  void *local_58;
  long *local_50;
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  local_50 = (long *)_Znwm(8);
  *local_50 = 0;
  _ZN8firebase4auth23ForceResendingTokenData6SetRefEP8_jobject(local_50,param_5);
  _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(local_68,param_1,param_4);
  (**(code **)(*param_3 + 0x20))(param_3,local_68,&local_50);
  if ((local_68[0] & 1) != 0) {
    _ZdlPv(local_58);
  }
  __ptr = local_50;
  if (local_50 != (long *)0x0) {
    if (*local_50 != 0) {
      lVar2 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar2 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar2);
      (**(code **)(*plVar3 + 0xb0))(plVar3,*__ptr);
    }
    _ZdlPv(__ptr);
  }
  if (*(long *)(lVar1 + 0x28) == local_48) {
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
<a id="insn-00bdffc0"></a> `00bdffc0` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bdffc4"></a> `00bdffc4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdffc8"></a> `00bdffc8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdffcc"></a> `00bdffcc` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bdffd0"></a> `00bdffd0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bdffd4"></a> `00bdffd4` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bdffd8"></a> `00bdffd8` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bdffdc"></a> `00bdffdc` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00bdffe0"></a> `00bdffe0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdffe4"></a> `00bdffe4` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-00bdffe8"></a> `00bdffe8` | `f7 03 04 aa` | mov x23,x4 | `FALL_THROUGH`
<a id="insn-00bdffec"></a> `00bdffec` | `f5 03 03 aa` | mov x21,x3 | `FALL_THROUGH`
<a id="insn-00bdfff0"></a> `00bdfff0` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bdfff4"></a> `00bdfff4` | `e8 17 00 f9` | str x8,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bdfff8"></a> `00bdfff8` | `ba f2 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdfffc"></a> `00bdfffc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00be0000"></a> `00be0000` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00be0004"></a> `00be0004` | `e0 13 00 f9` | str x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be0008"></a> `00be0008` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00be000c"></a> `00be000c` | `a1 0a 02 94` | bl 0x00c62a90 | `UNCONDITIONAL_CALL`
<a id="insn-00be0010"></a> `00be0010` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00be0014"></a> `00be0014` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00be0018"></a> `00be0018` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00be001c"></a> `00be001c` | `f1 ff 01 94` | bl 0x00c5ffe0 | `UNCONDITIONAL_CALL`
<a id="insn-00be0020"></a> `00be0020` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be0024"></a> `00be0024` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00be0028"></a> `00be0028` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00be002c"></a> `00be002c` | `e2 83 00 91` | add x2,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00be0030"></a> `00be0030` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be0034"></a> `00be0034` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be0038"></a> `00be0038` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00be003c"></a> `00be003c` | `68 00 00 36` | tbz w8,#0x0,0x00be0048 | `CONDITIONAL_JUMP`
<a id="insn-00be0040"></a> `00be0040` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00be0044"></a> `00be0044` | `af f2 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00be0048"></a> `00be0048` | `f3 13 40 f9` | ldr x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be004c"></a> `00be004c` | `33 02 00 b4` | cbz x19,0x00be0090 | `CONDITIONAL_JUMP`
<a id="insn-00be0050"></a> `00be0050` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be0054"></a> `00be0054` | `a8 01 00 b4` | cbz x8,0x00be0088 | `CONDITIONAL_JUMP`
<a id="insn-00be0058"></a> `00be0058` | `96 ff 01 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be005c"></a> `00be005c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00be0060"></a> `00be0060` | `80 00 00 b5` | cbnz x0,0x00be0070 | `CONDITIONAL_JUMP`
<a id="insn-00be0064"></a> `00be0064` | `80 b6 ff f0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00be0068"></a> `00be0068` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00be006c"></a> `00be006c` | `f9 fe 01 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00be0070"></a> `00be0070` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be0074"></a> `00be0074` | `17 ff 01 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00be0078"></a> `00be0078` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00be007c"></a> `00be007c` | `61 02 40 f9` | ldr x1,[x19] | `FALL_THROUGH`
<a id="insn-00be0080"></a> `00be0080` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be0084"></a> `00be0084` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be0088"></a> `00be0088` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be008c"></a> `00be008c` | `9d f2 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00be0090"></a> `00be0090` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00be0094"></a> `00be0094` | `e9 17 40 f9` | ldr x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00be0098"></a> `00be0098` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00be009c"></a> `00be009c` | `e1 00 00 54` | b.ne 0x00be00b8 | `CONDITIONAL_JUMP`
<a id="insn-00be00a0"></a> `00be00a0` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00be00a4"></a> `00be00a4` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00be00a8"></a> `00be00a8` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00be00ac"></a> `00be00ac` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00be00b0"></a> `00be00b0` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00be00b4"></a> `00be00b4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00be00b8"></a> `00be00b8` | `9e f2 01 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdffc0`](#insn-00bdffc0) 範囲 `[['00bdffc0', '00be003f']]`
  - `CONDITIONAL_JUMP` [`00be003c`](#insn-00be003c) → [`00be0048`](#insn-00be0048)
  - `FALL_THROUGH` [`00be003c`](#insn-00be003c) → [`00be0040`](#insn-00be0040)
- ブロック [`00be0040`](#insn-00be0040) 範囲 `[['00be0040', '00be0047']]`
  - `FALL_THROUGH` [`00be0044`](#insn-00be0044) → [`00be0048`](#insn-00be0048)
- ブロック [`00be0048`](#insn-00be0048) 範囲 `[['00be0048', '00be004f']]`
  - `CONDITIONAL_JUMP` [`00be004c`](#insn-00be004c) → [`00be0090`](#insn-00be0090)
  - `FALL_THROUGH` [`00be004c`](#insn-00be004c) → [`00be0050`](#insn-00be0050)
- ブロック [`00be0050`](#insn-00be0050) 範囲 `[['00be0050', '00be0057']]`
  - `CONDITIONAL_JUMP` [`00be0054`](#insn-00be0054) → [`00be0088`](#insn-00be0088)
  - `FALL_THROUGH` [`00be0054`](#insn-00be0054) → [`00be0058`](#insn-00be0058)
- ブロック [`00be0058`](#insn-00be0058) 範囲 `[['00be0058', '00be0063']]`
  - `CONDITIONAL_JUMP` [`00be0060`](#insn-00be0060) → [`00be0070`](#insn-00be0070)
  - `FALL_THROUGH` [`00be0060`](#insn-00be0060) → [`00be0064`](#insn-00be0064)
- ブロック [`00be0064`](#insn-00be0064) 範囲 `[['00be0064', '00be006f']]`
  - `FALL_THROUGH` [`00be006c`](#insn-00be006c) → [`00be0070`](#insn-00be0070)
- ブロック [`00be0070`](#insn-00be0070) 範囲 `[['00be0070', '00be0087']]`
  - `FALL_THROUGH` [`00be0084`](#insn-00be0084) → [`00be0088`](#insn-00be0088)
- ブロック [`00be0088`](#insn-00be0088) 範囲 `[['00be0088', '00be008f']]`
  - `FALL_THROUGH` [`00be008c`](#insn-00be008c) → [`00be0090`](#insn-00be0090)
- ブロック [`00be0090`](#insn-00be0090) 範囲 `[['00be0090', '00be009f']]`
  - `CONDITIONAL_JUMP` [`00be009c`](#insn-00be009c) → [`00be00b8`](#insn-00be00b8)
  - `FALL_THROUGH` [`00be009c`](#insn-00be009c) → [`00be00a0`](#insn-00be00a0)
- ブロック [`00be00a0`](#insn-00be00a0) 範囲 `[['00be00a0', '00be00b7']]`
- ブロック [`00be00b8`](#insn-00be00b8) 範囲 `[['00be00b8', '00be00bb']]`

## 命令位置別の参照

- [`00bdffc4`](#insn-00bdffc4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdffc8`](#insn-00bdffc8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdffcc`](#insn-00bdffcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdffd0`](#insn-00bdffd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfff4`](#insn-00bdfff4) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdfff8`](#insn-00bdfff8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00be0004`](#insn-00be0004) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be000c`](#insn-00be000c) → [`00c62a90`](../00c62/00c62a90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62a90` · 推定シンボル `None` · 推定型 `None`
- [`00be001c`](#insn-00be001c) → [`00c5ffe0`](../00c5f/00c5ffe0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ffe0` · 推定シンボル `None` · 推定型 `None`
- [`00be0038`](#insn-00be0038) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be003c`](#insn-00be003c) → [`00be0048`](#insn-00be0048) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be0040`](#insn-00be0040) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be0044`](#insn-00be0044) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00be0048`](#insn-00be0048) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be004c`](#insn-00be004c) → [`00be0090`](#insn-00be0090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be0054`](#insn-00be0054) → [`00be0088`](#insn-00be0088) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be0058`](#insn-00be0058) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00be0060`](#insn-00be0060) → [`00be0070`](#insn-00be0070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be0068`](#insn-00be0068) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00be006c`](#insn-00be006c) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00be0074`](#insn-00be0074) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00be008c`](#insn-00be008c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00be0094`](#insn-00be0094) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be009c`](#insn-00be009c) → [`00be00b8`](#insn-00be00b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be00a0`](#insn-00be00a0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be00a4`](#insn-00be00a4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be00a8`](#insn-00be00a8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be00ac`](#insn-00be00ac) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be00b8`](#insn-00be00b8) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdffc4`](#insn-00bdffc4)

~~~json
{
  "source": "00bdffc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdffc8`](#insn-00bdffc8)

~~~json
{
  "source": "00bdffc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdffcc`](#insn-00bdffcc)

~~~json
{
  "source": "00bdffcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdffd0`](#insn-00bdffd0)

~~~json
{
  "source": "00bdffd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfff4`](#insn-00bdfff4)

~~~json
{
  "source": "00bdfff4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdfff8`](#insn-00bdfff8)

~~~json
{
  "source": "00bdfff8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0004`](#insn-00be0004)

~~~json
{
  "source": "00be0004",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be000c`](#insn-00be000c)

~~~json
{
  "source": "00be000c",
  "target": "00c62a90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be001c`](#insn-00be001c)

~~~json
{
  "source": "00be001c",
  "target": "00c5ffe0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0038`](#insn-00be0038)

~~~json
{
  "source": "00be0038",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be003c`](#insn-00be003c)

~~~json
{
  "source": "00be003c",
  "target": "00be0048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be0040`](#insn-00be0040)

~~~json
{
  "source": "00be0040",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be0044`](#insn-00be0044)

~~~json
{
  "source": "00be0044",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0048`](#insn-00be0048)

~~~json
{
  "source": "00be0048",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be004c`](#insn-00be004c)

~~~json
{
  "source": "00be004c",
  "target": "00be0090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be0054`](#insn-00be0054)

~~~json
{
  "source": "00be0054",
  "target": "00be0088",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be0058`](#insn-00be0058)

~~~json
{
  "source": "00be0058",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0060`](#insn-00be0060)

~~~json
{
  "source": "00be0060",
  "target": "00be0070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be0068`](#insn-00be0068)

~~~json
{
  "source": "00be0068",
  "target": "002b32cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b32cc",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b32cc",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00be006c`](#insn-00be006c)

~~~json
{
  "source": "00be006c",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0074`](#insn-00be0074)

~~~json
{
  "source": "00be0074",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be008c`](#insn-00be008c)

~~~json
{
  "source": "00be008c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be0094`](#insn-00be0094)

~~~json
{
  "source": "00be0094",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be009c`](#insn-00be009c)

~~~json
{
  "source": "00be009c",
  "target": "00be00b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be00a0`](#insn-00be00a0)

~~~json
{
  "source": "00be00a0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be00a4`](#insn-00be00a4)

~~~json
{
  "source": "00be00a4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be00a8`](#insn-00be00a8)

~~~json
{
  "source": "00be00a8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be00ac`](#insn-00be00ac)

~~~json
{
  "source": "00be00ac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be00b8`](#insn-00be00b8)

~~~json
{
  "source": "00be00b8",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 004edfac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004ebd7c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebd7c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0002.md#compare-0124fe386fc093cbbd1a8fa188aba425)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004edfac",
  "name": "FUN_004edfac",
  "size": 280,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "85ed1e9b8a1037bcf64c4485679bedd82e2388a27dfb3f9be613d31f32311d1b",
  "source_text_sha256": "85ed1e9b8a1037bcf64c4485679bedd82e2388a27dfb3f9be613d31f32311d1b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004edfac",
        "004ee0bf"
      ],
      [
        "004ee0f8",
        "004ee0fb"
      ]
    ],
    "bytes_sha256": "b20d396c99b1c0082d8a7a5b43f82366416ac2df31e1dfd8ebe487f600c01216",
    "instruction_count": 70,
    "instruction_bytes": 280,
    "body_bytes": 280,
    "indirect": 3,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [004b5aa8](../004b5/004b5aa8.md)
- [00542a8c](../00542/00542a8c.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5d2b0](../00c5d/00c5d2b0.md)
- [0115a058](../0115a/0115a058.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1225 bytes

~~~c

void FUN_004edfac(long *param_1,long *param_2,undefined8 param_3,undefined8 param_4,
                 undefined8 param_5,undefined8 param_6,undefined8 param_7)

{
  long lVar1;
  void *pvVar2;
  void *pvVar3;
  ulong uVar4;
  ulong uVar5;
  long *plVar6;
  void *local_70;
  void *local_68;
  long local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  (**(code **)(*param_2 + 0x18))(&local_70);
  pvVar3 = local_68;
  pvVar2 = local_70;
  plVar6 = (long *)param_2[1];
  FUN_004b5aa8(param_1,param_5);
  uVar4 = (**(code **)(*plVar6 + 0x18))
                    (plVar6,*param_1,param_1[1] - *param_1,pvVar2,(long)pvVar3 - (long)pvVar2,
                     param_6,param_7,0,0);
  uVar5 = param_1[1] - *param_1;
  if (uVar4 < uVar5 || uVar4 - uVar5 == 0) {
    if (uVar4 < uVar5) {
      param_1[1] = *param_1 + uVar4;
    }
  }
  else {
    FUN_00542a8c(param_1,uVar4 - uVar5);
  }
  if (local_70 != (void *)0x0) {
    local_68 = local_70;
    (*(code *)PTR_memset_00c6c388)(local_70,0,local_60 - (long)local_70);
    free(local_70);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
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
<a id="insn-004edfac"></a> `004edfac` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004edfb0"></a> `004edfb0` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004edfb4"></a> `004edfb4` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004edfb8"></a> `004edfb8` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004edfbc"></a> `004edfbc` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004edfc0"></a> `004edfc0` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004edfc4"></a> `004edfc4` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-004edfc8"></a> `004edfc8` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004edfcc"></a> `004edfcc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004edfd0"></a> `004edfd0` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-004edfd4"></a> `004edfd4` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004edfd8"></a> `004edfd8` | `f4 03 05 aa` | mov x20,x5 | `FALL_THROUGH`
<a id="insn-004edfdc"></a> `004edfdc` | `f5 03 04 aa` | mov x21,x4 | `FALL_THROUGH`
<a id="insn-004edfe0"></a> `004edfe0` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-004edfe4"></a> `004edfe4` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-004edfe8"></a> `004edfe8` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004edfec"></a> `004edfec` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-004edff0"></a> `004edff0` | `29 0d 40 f9` | ldr x9,[x9, #0x18] | `FALL_THROUGH`
<a id="insn-004edff4"></a> `004edff4` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004edff8"></a> `004edff8` | `d7 06 40 f9` | ldr x23,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-004edffc"></a> `004edffc` | `f6 6b 41 a9` | ldp x22,x26,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ee000"></a> `004ee000` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ee004"></a> `004ee004` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-004ee008"></a> `004ee008` | `a8 1e ff 97` | bl 0x004b5aa8 | `UNCONDITIONAL_CALL`
<a id="insn-004ee00c"></a> `004ee00c` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-004ee010"></a> `004ee010` | `61 26 40 a9` | ldp x1,x9,[x19] | `FALL_THROUGH`
<a id="insn-004ee014"></a> `004ee014` | `44 03 16 cb` | sub x4,x26,x22 | `FALL_THROUGH`
<a id="insn-004ee018"></a> `004ee018` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-004ee01c"></a> `004ee01c` | `22 01 01 cb` | sub x2,x9,x1 | `FALL_THROUGH`
<a id="insn-004ee020"></a> `004ee020` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-004ee024"></a> `004ee024` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-004ee028"></a> `004ee028` | `e5 03 15 aa` | mov x5,x21 | `FALL_THROUGH`
<a id="insn-004ee02c"></a> `004ee02c` | `e6 03 14 aa` | mov x6,x20 | `FALL_THROUGH`
<a id="insn-004ee030"></a> `004ee030` | `e7 03 1f aa` | mov x7,xzr | `FALL_THROUGH`
<a id="insn-004ee034"></a> `004ee034` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-004ee038"></a> `004ee038` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004ee03c"></a> `004ee03c` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004ee040"></a> `004ee040` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004ee044"></a> `004ee044` | `01 00 09 eb` | subs x1,x0,x9 | `FALL_THROUGH`
<a id="insn-004ee048"></a> `004ee048` | `89 00 00 54` | b.ls 0x004ee058 | `CONDITIONAL_JUMP`
<a id="insn-004ee04c"></a> `004ee04c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ee050"></a> `004ee050` | `8f 52 01 94` | bl 0x00542a8c | `UNCONDITIONAL_CALL`
<a id="insn-004ee054"></a> `004ee054` | `04 00 00 14` | b 0x004ee064 | `UNCONDITIONAL_JUMP`
<a id="insn-004ee058"></a> `004ee058` | `62 00 00 54` | b.cs 0x004ee064 | `CONDITIONAL_JUMP`
<a id="insn-004ee05c"></a> `004ee05c` | `08 01 00 8b` | add x8,x8,x0 | `FALL_THROUGH`
<a id="insn-004ee060"></a> `004ee060` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004ee064"></a> `004ee064` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ee068"></a> `004ee068` | `73 01 00 b4` | cbz x19,0x004ee094 | `CONDITIONAL_JUMP`
<a id="insn-004ee06c"></a> `004ee06c` | `f3 0f 00 f9` | str x19,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-004ee070"></a> `004ee070` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ee074"></a> `004ee074` | `e9 3b 00 d0` | adrp x9,0xc6c000 | `FALL_THROUGH`
<a id="insn-004ee078"></a> `004ee078` | `29 c5 41 f9` | ldr x9,[x9, #0x388] | `FALL_THROUGH`
<a id="insn-004ee07c"></a> `004ee07c` | `02 01 13 cb` | sub x2,x8,x19 | `FALL_THROUGH`
<a id="insn-004ee080"></a> `004ee080` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ee084"></a> `004ee084` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-004ee088"></a> `004ee088` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004ee08c"></a> `004ee08c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ee090"></a> `004ee090` | `88 bc 1d 94` | bl 0x00c5d2b0 | `UNCONDITIONAL_CALL`
<a id="insn-004ee094"></a> `004ee094` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004ee098"></a> `004ee098` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004ee09c"></a> `004ee09c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004ee0a0"></a> `004ee0a0` | `c1 02 00 54` | b.ne 0x004ee0f8 | `CONDITIONAL_JUMP`
<a id="insn-004ee0a4"></a> `004ee0a4` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-004ee0a8"></a> `004ee0a8` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004ee0ac"></a> `004ee0ac` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004ee0b0"></a> `004ee0b0` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004ee0b4"></a> `004ee0b4` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004ee0b8"></a> `004ee0b8` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-004ee0bc"></a> `004ee0bc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004ee0f8"></a> `004ee0f8` | `8e ba 1d 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004edfac`](#insn-004edfac) 範囲 `[['004edfac', '004ee04b']]`
  - `CONDITIONAL_JUMP` [`004ee048`](#insn-004ee048) → [`004ee058`](#insn-004ee058)
  - `FALL_THROUGH` [`004ee048`](#insn-004ee048) → [`004ee04c`](#insn-004ee04c)
- ブロック [`004ee04c`](#insn-004ee04c) 範囲 `[['004ee04c', '004ee057']]`
  - `UNCONDITIONAL_JUMP` [`004ee054`](#insn-004ee054) → [`004ee064`](#insn-004ee064)
- ブロック [`004ee058`](#insn-004ee058) 範囲 `[['004ee058', '004ee05b']]`
  - `CONDITIONAL_JUMP` [`004ee058`](#insn-004ee058) → [`004ee064`](#insn-004ee064)
  - `FALL_THROUGH` [`004ee058`](#insn-004ee058) → [`004ee05c`](#insn-004ee05c)
- ブロック [`004ee05c`](#insn-004ee05c) 範囲 `[['004ee05c', '004ee063']]`
  - `FALL_THROUGH` [`004ee060`](#insn-004ee060) → [`004ee064`](#insn-004ee064)
- ブロック [`004ee064`](#insn-004ee064) 範囲 `[['004ee064', '004ee06b']]`
  - `CONDITIONAL_JUMP` [`004ee068`](#insn-004ee068) → [`004ee094`](#insn-004ee094)
  - `FALL_THROUGH` [`004ee068`](#insn-004ee068) → [`004ee06c`](#insn-004ee06c)
- ブロック [`004ee06c`](#insn-004ee06c) 範囲 `[['004ee06c', '004ee093']]`
  - `FALL_THROUGH` [`004ee090`](#insn-004ee090) → [`004ee094`](#insn-004ee094)
- ブロック [`004ee094`](#insn-004ee094) 範囲 `[['004ee094', '004ee0a3']]`
  - `CONDITIONAL_JUMP` [`004ee0a0`](#insn-004ee0a0) → [`004ee0f8`](#insn-004ee0f8)
  - `FALL_THROUGH` [`004ee0a0`](#insn-004ee0a0) → [`004ee0a4`](#insn-004ee0a4)
- ブロック [`004ee0a4`](#insn-004ee0a4) 範囲 `[['004ee0a4', '004ee0bf']]`
- ブロック [`004ee0f8`](#insn-004ee0f8) 範囲 `[['004ee0f8', '004ee0fb']]`

## 命令位置別の参照

- [`004edfb0`](#insn-004edfb0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edfb4`](#insn-004edfb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edfb8`](#insn-004edfb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edfbc`](#insn-004edfbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edfc0`](#insn-004edfc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edfe8`](#insn-004edfe8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004edffc`](#insn-004edffc) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee008`](#insn-004ee008) → [`004b5aa8`](../004b5/004b5aa8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004b5aa8` · 推定シンボル `None` · 推定型 `None`
- [`004ee034`](#insn-004ee034) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee048`](#insn-004ee048) → [`004ee058`](#insn-004ee058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee050`](#insn-004ee050) → [`00542a8c`](../00542/00542a8c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00542a8c` · 推定シンボル `None` · 推定型 `None`
- [`004ee054`](#insn-004ee054) → [`004ee064`](#insn-004ee064) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee058`](#insn-004ee058) → [`004ee064`](#insn-004ee064) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee064`](#insn-004ee064) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee068`](#insn-004ee068) → [`004ee094`](#insn-004ee094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee06c`](#insn-004ee06c) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee070`](#insn-004ee070) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee078`](#insn-004ee078) → `00c6c388`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004ee088`](#insn-004ee088) → [`0115a058`](../0115a/0115a058.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0115a058` · 推定シンボル `None` · 推定型 `None`
- [`004ee090`](#insn-004ee090) → [`00c5d2b0`](../00c5d/00c5d2b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d2b0` · 推定シンボル `None` · 推定型 `None`
- [`004ee098`](#insn-004ee098) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0a0`](#insn-004ee0a0) → [`004ee0f8`](#insn-004ee0f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0a4`](#insn-004ee0a4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0a8`](#insn-004ee0a8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0ac`](#insn-004ee0ac) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0b0`](#insn-004ee0b0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0b4`](#insn-004ee0b4) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ee0f8`](#insn-004ee0f8) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004edfb0`](#insn-004edfb0)

~~~json
{
  "source": "004edfb0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edfb4`](#insn-004edfb4)

~~~json
{
  "source": "004edfb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edfb8`](#insn-004edfb8)

~~~json
{
  "source": "004edfb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edfbc`](#insn-004edfbc)

~~~json
{
  "source": "004edfbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edfc0`](#insn-004edfc0)

~~~json
{
  "source": "004edfc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edfe8`](#insn-004edfe8)

~~~json
{
  "source": "004edfe8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004edffc`](#insn-004edffc)

~~~json
{
  "source": "004edffc",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee008`](#insn-004ee008)

~~~json
{
  "source": "004ee008",
  "target": "004b5aa8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ee034`](#insn-004ee034)

~~~json
{
  "source": "004ee034",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee048`](#insn-004ee048)

~~~json
{
  "source": "004ee048",
  "target": "004ee058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee050`](#insn-004ee050)

~~~json
{
  "source": "004ee050",
  "target": "00542a8c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ee054`](#insn-004ee054)

~~~json
{
  "source": "004ee054",
  "target": "004ee064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee058`](#insn-004ee058)

~~~json
{
  "source": "004ee058",
  "target": "004ee064",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee064`](#insn-004ee064)

~~~json
{
  "source": "004ee064",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee068`](#insn-004ee068)

~~~json
{
  "source": "004ee068",
  "target": "004ee094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee06c`](#insn-004ee06c)

~~~json
{
  "source": "004ee06c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee070`](#insn-004ee070)

~~~json
{
  "source": "004ee070",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee078`](#insn-004ee078)

~~~json
{
  "source": "004ee078",
  "target": "00c6c388",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6c388",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ee088`](#insn-004ee088)

~~~json
{
  "source": "004ee088",
  "target": "0115a058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ee090`](#insn-004ee090)

~~~json
{
  "source": "004ee090",
  "target": "00c5d2b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ee098`](#insn-004ee098)

~~~json
{
  "source": "004ee098",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0a0`](#insn-004ee0a0)

~~~json
{
  "source": "004ee0a0",
  "target": "004ee0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0a4`](#insn-004ee0a4)

~~~json
{
  "source": "004ee0a4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0a8`](#insn-004ee0a8)

~~~json
{
  "source": "004ee0a8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0ac`](#insn-004ee0ac)

~~~json
{
  "source": "004ee0ac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0b0`](#insn-004ee0b0)

~~~json
{
  "source": "004ee0b0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0b4`](#insn-004ee0b4)

~~~json
{
  "source": "004ee0b4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ee0f8`](#insn-004ee0f8)

~~~json
{
  "source": "004ee0f8",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

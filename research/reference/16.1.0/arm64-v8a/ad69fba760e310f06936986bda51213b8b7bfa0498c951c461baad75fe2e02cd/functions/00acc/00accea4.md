# 00accea4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ac9b44`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9b44.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-259e8b6288cc0686c128c85c82d4669c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00accea4",
  "name": "FUN_00accea4",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e5e6e458fa8147ed73f5eedb68ea0da16f29139035d019c81332f8c0a0d961ee",
  "source_text_sha256": "e5e6e458fa8147ed73f5eedb68ea0da16f29139035d019c81332f8c0a0d961ee",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00accea4",
        "00accf9f"
      ],
      [
        "00accfec",
        "00accfef"
      ]
    ],
    "bytes_sha256": "e14a9164214d351263287689740927ac01574168b3f8c02d5a27f346a7c6b85f",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00830080](../00830/00830080.md)
- [00830544](../00830/00830544.md)
- [008c73a8](../008c7/008c73a8.md)

## 呼び出し先

- [0046ef64](../0046e/0046ef64.md)
- [00655928](../00655/00655928.md)
- [0065592c](../00655/0065592c.md)
- [00854db4](../00854/00854db4.md)
- [00accff0](../00acc/00accff0.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1190 bytes

~~~c

void FUN_00accea4(long param_1,int param_2)

{
  long lVar1;
  int iVar2;
  undefined ***pppuVar3;
  long lVar4;
  undefined **local_80 [4];
  long *local_60;
  long local_48;
  
  pppuVar3 = local_80;
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  *(undefined8 *)(param_1 + 0x60) = 0;
  *(bool *)(param_1 + 0x3c) = 1 < param_2;
  *(int *)(param_1 + 0x5c) = param_2;
  *(undefined8 *)(param_1 + 0x4c) = 0;
  if (*(char *)(param_1 + 0x3d) != '\0') {
    FUN_00854db4();
    iVar2 = FUN_0046ef64();
    if (iVar2 < 0) {
      iVar2 = iVar2 + 1;
    }
    local_80[0] = &PTR_FUN_00c78488;
    local_60 = (long *)local_80;
    FUN_00accff0((float)(iVar2 >> 1),0x42700000,0x44160000,param_1,param_2,
                 (undefined8 *)(param_1 + 0x60),10,local_80);
    if ((undefined ***)local_60 == local_80) {
      lVar4 = 0x20;
    }
    else {
      if (local_60 == (long *)0x0) goto LAB_00accf78;
      lVar4 = 0x28;
      pppuVar3 = (undefined ***)local_60;
    }
    (**(code **)((long)*pppuVar3 + lVar4))();
  }
LAB_00accf78:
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
<a id="insn-00accea4"></a> `00accea4` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00accea8"></a> `00accea8` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acceac"></a> `00acceac` | `f7 2b 00 f9` | str x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acceb0"></a> `00acceb0` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acceb4"></a> `00acceb4` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acceb8"></a> `00acceb8` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00accebc"></a> `00accebc` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00accec0"></a> `00accec0` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00accec4"></a> `00accec4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00accec8"></a> `00accec8` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00accecc"></a> `00accecc` | `3f 04 00 71` | cmp w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acced0"></a> `00acced0` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acced4"></a> `00acced4` | `e8 d7 9f 1a` | cset w8,gt | `FALL_THROUGH`
<a id="insn-00acced8"></a> `00acced8` | `a0 0e 06 fc` | str d0,[x21, #0x60]! | `FALL_THROUGH`
<a id="insn-00accedc"></a> `00accedc` | `a8 c2 1d 38` | sturb w8,[x21, #-0x24] | `FALL_THROUGH`
<a id="insn-00accee0"></a> `00accee0` | `a8 d2 5d 38` | ldurb w8,[x21, #-0x23] | `FALL_THROUGH`
<a id="insn-00accee4"></a> `00accee4` | `a1 c2 1f b8` | stur w1,[x21, #-0x4] | `FALL_THROUGH`
<a id="insn-00accee8"></a> `00accee8` | `a0 c2 1e fc` | stur d0,[x21, #-0x14] | `FALL_THROUGH`
<a id="insn-00acceec"></a> `00acceec` | `68 04 00 34` | cbz w8,0x00accf78 | `CONDITIONAL_JUMP`
<a id="insn-00accef0"></a> `00accef0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00accef4"></a> `00accef4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00accef8"></a> `00accef8` | `af 1f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00accefc"></a> `00accefc` | `1a 88 e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00accf00"></a> `00accf00` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00accf04"></a> `00accf04` | `f7 03 00 91` | mov x23,sp | `FALL_THROUGH`
<a id="insn-00accf08"></a> `00accf08` | `08 a4 80 1a` | cinc w8,w0,lt | `FALL_THROUGH`
<a id="insn-00accf0c"></a> `00accf0c` | `f7 13 00 f9` | str x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00accf10"></a> `00accf10` | `08 7d 01 13` | asr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00accf14"></a> `00accf14` | `00 01 22 1e` | scvtf s0,w8 | `FALL_THROUGH`
<a id="insn-00accf18"></a> `00accf18` | `68 0d 00 90` | adrp x8,0xc78000 | `FALL_THROUGH`
<a id="insn-00accf1c"></a> `00accf1c` | `08 21 12 91` | add x8,x8,#0x488 | `FALL_THROUGH`
<a id="insn-00accf20"></a> `00accf20` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00accf24"></a> `00accf24` | `08 4e a8 52` | mov w8,#0x42700000 | `FALL_THROUGH`
<a id="insn-00accf28"></a> `00accf28` | `c9 82 a8 52` | mov w9,#0x44160000 | `FALL_THROUGH`
<a id="insn-00accf2c"></a> `00accf2c` | `e4 03 00 91` | mov x4,sp | `FALL_THROUGH`
<a id="insn-00accf30"></a> `00accf30` | `01 01 27 1e` | fmov s1,w8 | `FALL_THROUGH`
<a id="insn-00accf34"></a> `00accf34` | `22 01 27 1e` | fmov s2,w9 | `FALL_THROUGH`
<a id="insn-00accf38"></a> `00accf38` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00accf3c"></a> `00accf3c` | `e1 03 13 2a` | mov w1,w19 | `FALL_THROUGH`
<a id="insn-00accf40"></a> `00accf40` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00accf44"></a> `00accf44` | `43 01 80 52` | mov w3,#0xa | `FALL_THROUGH`
<a id="insn-00accf48"></a> `00accf48` | `2a 00 00 94` | bl 0x00accff0 | `UNCONDITIONAL_CALL`
<a id="insn-00accf4c"></a> `00accf4c` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00accf50"></a> `00accf50` | `1f 00 17 eb` | cmp x0,x23 | `FALL_THROUGH`
<a id="insn-00accf54"></a> `00accf54` | `80 00 00 54` | b.eq 0x00accf64 | `CONDITIONAL_JUMP`
<a id="insn-00accf58"></a> `00accf58` | `00 01 00 b4` | cbz x0,0x00accf78 | `CONDITIONAL_JUMP`
<a id="insn-00accf5c"></a> `00accf5c` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00accf60"></a> `00accf60` | `03 00 00 14` | b 0x00accf6c | `UNCONDITIONAL_JUMP`
<a id="insn-00accf64"></a> `00accf64` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00accf68"></a> `00accf68` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00accf6c"></a> `00accf6c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00accf70"></a> `00accf70` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00accf74"></a> `00accf74` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00accf78"></a> `00accf78` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00accf7c"></a> `00accf7c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00accf80"></a> `00accf80` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00accf84"></a> `00accf84` | `41 03 00 54` | b.ne 0x00accfec | `CONDITIONAL_JUMP`
<a id="insn-00accf88"></a> `00accf88` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00accf8c"></a> `00accf8c` | `f7 2b 40 f9` | ldr x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00accf90"></a> `00accf90` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00accf94"></a> `00accf94` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00accf98"></a> `00accf98` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00accf9c"></a> `00accf9c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00accfec"></a> `00accfec` | `d1 3e 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00accea4`](#insn-00accea4) 範囲 `[['00accea4', '00acceef']]`
  - `CONDITIONAL_JUMP` [`00acceec`](#insn-00acceec) → [`00accf78`](#insn-00accf78)
  - `FALL_THROUGH` [`00acceec`](#insn-00acceec) → [`00accef0`](#insn-00accef0)
- ブロック [`00accef0`](#insn-00accef0) 範囲 `[['00accef0', '00accf57']]`
  - `CONDITIONAL_JUMP` [`00accf54`](#insn-00accf54) → [`00accf64`](#insn-00accf64)
  - `FALL_THROUGH` [`00accf54`](#insn-00accf54) → [`00accf58`](#insn-00accf58)
- ブロック [`00accf58`](#insn-00accf58) 範囲 `[['00accf58', '00accf5b']]`
  - `CONDITIONAL_JUMP` [`00accf58`](#insn-00accf58) → [`00accf78`](#insn-00accf78)
  - `FALL_THROUGH` [`00accf58`](#insn-00accf58) → [`00accf5c`](#insn-00accf5c)
- ブロック [`00accf5c`](#insn-00accf5c) 範囲 `[['00accf5c', '00accf63']]`
  - `UNCONDITIONAL_JUMP` [`00accf60`](#insn-00accf60) → [`00accf6c`](#insn-00accf6c)
- ブロック [`00accf64`](#insn-00accf64) 範囲 `[['00accf64', '00accf6b']]`
  - `FALL_THROUGH` [`00accf68`](#insn-00accf68) → [`00accf6c`](#insn-00accf6c)
- ブロック [`00accf6c`](#insn-00accf6c) 範囲 `[['00accf6c', '00accf77']]`
  - `FALL_THROUGH` [`00accf74`](#insn-00accf74) → [`00accf78`](#insn-00accf78)
- ブロック [`00accf78`](#insn-00accf78) 範囲 `[['00accf78', '00accf87']]`
  - `CONDITIONAL_JUMP` [`00accf84`](#insn-00accf84) → [`00accfec`](#insn-00accfec)
  - `FALL_THROUGH` [`00accf84`](#insn-00accf84) → [`00accf88`](#insn-00accf88)
- ブロック [`00accf88`](#insn-00accf88) 範囲 `[['00accf88', '00accf9f']]`
- ブロック [`00accfec`](#insn-00accfec) 範囲 `[['00accfec', '00accfef']]`

## 命令位置別の参照

- [`00accea8`](#insn-00accea8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acceac`](#insn-00acceac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acceb0`](#insn-00acceb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acceb4`](#insn-00acceb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acced0`](#insn-00acced0) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acceec`](#insn-00acceec) → [`00accf78`](#insn-00accf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accef8`](#insn-00accef8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00accefc`](#insn-00accefc) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00accf0c`](#insn-00accf0c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf20`](#insn-00accf20) → `00c78488`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00accf20`](#insn-00accf20) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf48`](#insn-00accf48) → [`00accff0`](00accff0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00accff0` · 推定シンボル `None` · 推定型 `None`
- [`00accf4c`](#insn-00accf4c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf54`](#insn-00accf54) → [`00accf64`](#insn-00accf64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf58`](#insn-00accf58) → [`00accf78`](#insn-00accf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf60`](#insn-00accf60) → [`00accf6c`](#insn-00accf6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf6c`](#insn-00accf6c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf70`](#insn-00accf70) → `00c784a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00accf70`](#insn-00accf70) → `00c784b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00accf74`](#insn-00accf74) → [`00655928`](../00655/00655928.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00655928` · 推定シンボル `None` · 推定型 `None`
- [`00accf74`](#insn-00accf74) → [`0065592c`](../00655/0065592c.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0065592c` · 推定シンボル `None` · 推定型 `None`
- [`00accf7c`](#insn-00accf7c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf84`](#insn-00accf84) → [`00accfec`](#insn-00accfec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf88`](#insn-00accf88) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf8c`](#insn-00accf8c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf90`](#insn-00accf90) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accf94`](#insn-00accf94) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accfec`](#insn-00accfec) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00accea8`](#insn-00accea8)

~~~json
{
  "source": "00accea8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acceac`](#insn-00acceac)

~~~json
{
  "source": "00acceac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acceb0`](#insn-00acceb0)

~~~json
{
  "source": "00acceb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acceb4`](#insn-00acceb4)

~~~json
{
  "source": "00acceb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acced0`](#insn-00acced0)

~~~json
{
  "source": "00acced0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acceec`](#insn-00acceec)

~~~json
{
  "source": "00acceec",
  "target": "00accf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accef8`](#insn-00accef8)

~~~json
{
  "source": "00accef8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accefc`](#insn-00accefc)

~~~json
{
  "source": "00accefc",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accf0c`](#insn-00accf0c)

~~~json
{
  "source": "00accf0c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf20`](#insn-00accf20)

~~~json
{
  "source": "00accf20",
  "target": "00c78488",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c78488",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00accf20`](#insn-00accf20)

~~~json
{
  "source": "00accf20",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf48`](#insn-00accf48)

~~~json
{
  "source": "00accf48",
  "target": "00accff0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accf4c`](#insn-00accf4c)

~~~json
{
  "source": "00accf4c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf54`](#insn-00accf54)

~~~json
{
  "source": "00accf54",
  "target": "00accf64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf58`](#insn-00accf58)

~~~json
{
  "source": "00accf58",
  "target": "00accf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf60`](#insn-00accf60)

~~~json
{
  "source": "00accf60",
  "target": "00accf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf6c`](#insn-00accf6c)

~~~json
{
  "source": "00accf6c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf70`](#insn-00accf70)

~~~json
{
  "source": "00accf70",
  "target": "00c784a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c784a8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00accf70`](#insn-00accf70)

~~~json
{
  "source": "00accf70",
  "target": "00c784b0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c784b0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00accf74`](#insn-00accf74)

~~~json
{
  "source": "00accf74",
  "target": "00655928",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accf74`](#insn-00accf74)

~~~json
{
  "source": "00accf74",
  "target": "0065592c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accf7c`](#insn-00accf7c)

~~~json
{
  "source": "00accf7c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf84`](#insn-00accf84)

~~~json
{
  "source": "00accf84",
  "target": "00accfec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf88`](#insn-00accf88)

~~~json
{
  "source": "00accf88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf8c`](#insn-00accf8c)

~~~json
{
  "source": "00accf8c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf90`](#insn-00accf90)

~~~json
{
  "source": "00accf90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accf94`](#insn-00accf94)

~~~json
{
  "source": "00accf94",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accfec`](#insn-00accfec)

~~~json
{
  "source": "00accfec",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

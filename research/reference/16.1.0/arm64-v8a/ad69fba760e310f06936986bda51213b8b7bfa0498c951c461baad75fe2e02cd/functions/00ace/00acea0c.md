# 00acea0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00acb6ac`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acb6ac.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-fa2846f0e412d6c5a55b04d6eb0f48fe)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acea0c",
  "name": "FUN_00acea0c",
  "size": 360,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "df8809a466006d6ed71d6ceabb905f9bc7c5930c600098855b6f045e90a35826",
  "source_text_sha256": "df8809a466006d6ed71d6ceabb905f9bc7c5930c600098855b6f045e90a35826",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acea0c",
        "00aceb73"
      ]
    ],
    "bytes_sha256": "cd210484b2fe5eca8b8cb901f876e2acf78548d0a38ca20f73c9b2f766ee49b8",
    "instruction_count": 90,
    "instruction_bytes": 360,
    "body_bytes": 360,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078c478](../0078c/0078c478.md)
- [00833398](../00833/00833398.md)
- [008cf190](../008cf/008cf190.md)
- [00902b74](../00902/00902b74.md)
- [00a42a7c](../00a42/00a42a7c.md)
- [00ac50c0](../00ac5/00ac50c0.md)

## 呼び出し先

- [00469e00](../00469/00469e00.md)
- [0046b528](../0046b/0046b528.md)
- [0046c1a4](../0046c/0046c1a4.md)
- [0046d4ac](../0046d/0046d4ac.md)
- [0046ef64](../0046e/0046ef64.md)
- [0048c4ec](../0048c/0048c4ec.md)
- [00854db4](../00854/00854db4.md)
- [008ba8e8](../008ba/008ba8e8.md)
- [008bb514](../008bb/008bb514.md)
- [00b40ae4](../00b40/00b40ae4.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1174 bytes

~~~c

void FUN_00acea0c(long param_1,undefined8 param_2,undefined8 param_3)

{
  long lVar1;
  int iVar2;
  undefined4 uVar3;
  undefined8 uVar4;
  long lVar5;
  undefined8 uVar6;
  undefined1 auStack_6c [20];
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  uVar4 = FUN_00469e00();
  FUN_00854db4();
  iVar2 = FUN_0046ef64();
  lVar5 = FUN_0048c4ec(param_3,0xb);
  iVar2 = iVar2 - *(int *)(lVar5 + 8);
  FUN_0046b528(uVar4,param_3,iVar2,0,0xb);
  FUN_0046b528(uVar4,param_3,iVar2 + -100,0x11,10);
  if ((*(int *)(param_1 + 0xc) == -1) || (*(char *)(param_1 + 0x14) != '\0')) {
    FUN_0046c1a4(uVar4,param_2,iVar2 + -0x25,8,0x3e,0x24,0x17);
  }
  else {
    lVar5 = FUN_00854db4();
    uVar6 = FUN_008bb514(lVar5 + 0x2f40,*(undefined4 *)(param_1 + 0xc));
    FUN_008ba8e8(uVar6,0,0);
  }
  FUN_00854db4();
  iVar2 = FUN_0046ef64();
  lVar5 = FUN_00854db4();
  uVar3 = FUN_00b40ae4(lVar5 + 0xc5f8);
  FUN_0046d4ac(auStack_6c,(float)(iVar2 + -6),0x40c00000,0xbf800000,uVar4,param_3,0,uVar3,0,0,2,0);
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
<a id="insn-00acea0c"></a> `00acea0c` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00acea10"></a> `00acea10` | `e8 13 00 fd` | str d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acea14"></a> `00acea14` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acea18"></a> `00acea18` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acea1c"></a> `00acea1c` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acea20"></a> `00acea20` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acea24"></a> `00acea24` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00acea28"></a> `00acea28` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acea2c"></a> `00acea2c` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00acea30"></a> `00acea30` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-00acea34"></a> `00acea34` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00acea38"></a> `00acea38` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00acea3c"></a> `00acea3c` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00acea40"></a> `00acea40` | `f0 6c e6 97` | bl 0x00469e00 | `UNCONDITIONAL_CALL`
<a id="insn-00acea44"></a> `00acea44` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00acea48"></a> `00acea48` | `db 18 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acea4c"></a> `00acea4c` | `46 81 e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acea50"></a> `00acea50` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00acea54"></a> `00acea54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acea58"></a> `00acea58` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00acea5c"></a> `00acea5c` | `a4 f6 e6 97` | bl 0x0048c4ec | `UNCONDITIONAL_CALL`
<a id="insn-00acea60"></a> `00acea60` | `08 08 40 b9` | ldr w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00acea64"></a> `00acea64` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acea68"></a> `00acea68` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acea6c"></a> `00acea6c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acea70"></a> `00acea70` | `64 01 80 52` | mov w4,#0xb | `FALL_THROUGH`
<a id="insn-00acea74"></a> `00acea74` | `f7 02 08 4b` | sub w23,w23,w8 | `FALL_THROUGH`
<a id="insn-00acea78"></a> `00acea78` | `e2 03 17 2a` | mov w2,w23 | `FALL_THROUGH`
<a id="insn-00acea7c"></a> `00acea7c` | `ab 72 e6 97` | bl 0x0046b528 | `UNCONDITIONAL_CALL`
<a id="insn-00acea80"></a> `00acea80` | `e2 92 01 51` | sub w2,w23,#0x64 | `FALL_THROUGH`
<a id="insn-00acea84"></a> `00acea84` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acea88"></a> `00acea88` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acea8c"></a> `00acea8c` | `23 02 80 52` | mov w3,#0x11 | `FALL_THROUGH`
<a id="insn-00acea90"></a> `00acea90` | `44 01 80 52` | mov w4,#0xa | `FALL_THROUGH`
<a id="insn-00acea94"></a> `00acea94` | `a5 72 e6 97` | bl 0x0046b528 | `UNCONDITIONAL_CALL`
<a id="insn-00acea98"></a> `00acea98` | `a8 0e 40 b9` | ldr w8,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-00acea9c"></a> `00acea9c` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00aceaa0"></a> `00aceaa0` | `80 01 00 54` | b.eq 0x00acead0 | `CONDITIONAL_JUMP`
<a id="insn-00aceaa4"></a> `00aceaa4` | `a8 52 40 39` | ldrb w8,[x21, #0x14] | `FALL_THROUGH`
<a id="insn-00aceaa8"></a> `00aceaa8` | `48 01 00 35` | cbnz w8,0x00acead0 | `CONDITIONAL_JUMP`
<a id="insn-00aceaac"></a> `00aceaac` | `c2 18 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceab0"></a> `00aceab0` | `a1 0e 40 b9` | ldr w1,[x21, #0xc] | `FALL_THROUGH`
<a id="insn-00aceab4"></a> `00aceab4` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00aceab8"></a> `00aceab8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00aceabc"></a> `00aceabc` | `96 b2 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00aceac0"></a> `00aceac0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aceac4"></a> `00aceac4` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aceac8"></a> `00aceac8` | `88 af f7 97` | bl 0x008ba8e8 | `UNCONDITIONAL_CALL`
<a id="insn-00aceacc"></a> `00aceacc` | `09 00 00 14` | b 0x00aceaf0 | `UNCONDITIONAL_JUMP`
<a id="insn-00acead0"></a> `00acead0` | `e2 96 00 51` | sub w2,w23,#0x25 | `FALL_THROUGH`
<a id="insn-00acead4"></a> `00acead4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00acead8"></a> `00acead8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00aceadc"></a> `00aceadc` | `03 01 80 52` | mov w3,#0x8 | `FALL_THROUGH`
<a id="insn-00aceae0"></a> `00aceae0` | `c4 07 80 52` | mov w4,#0x3e | `FALL_THROUGH`
<a id="insn-00aceae4"></a> `00aceae4` | `85 04 80 52` | mov w5,#0x24 | `FALL_THROUGH`
<a id="insn-00aceae8"></a> `00aceae8` | `e6 02 80 52` | mov w6,#0x17 | `FALL_THROUGH`
<a id="insn-00aceaec"></a> `00aceaec` | `ae 75 e6 97` | bl 0x0046c1a4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceaf0"></a> `00aceaf0` | `b1 18 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceaf4"></a> `00aceaf4` | `1c 81 e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00aceaf8"></a> `00aceaf8` | `08 18 00 51` | sub w8,w0,#0x6 | `FALL_THROUGH`
<a id="insn-00aceafc"></a> `00aceafc` | `08 01 22 1e` | scvtf s8,w8 | `FALL_THROUGH`
<a id="insn-00aceb00"></a> `00aceb00` | `ad 18 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceb04"></a> `00aceb04` | `08 bf 98 52` | mov w8,#0xc5f8 | `FALL_THROUGH`
<a id="insn-00aceb08"></a> `00aceb08` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00aceb0c"></a> `00aceb0c` | `f6 c7 01 94` | bl 0x00b40ae4 | `UNCONDITIONAL_CALL`
<a id="insn-00aceb10"></a> `00aceb10` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-00aceb14"></a> `00aceb14` | `01 10 23 1e` | fmov s1,0x40c00000 | `FALL_THROUGH`
<a id="insn-00aceb18"></a> `00aceb18` | `e3 03 00 2a` | mov w3,w0 | `FALL_THROUGH`
<a id="insn-00aceb1c"></a> `00aceb1c` | `02 10 3e 1e` | fmov s2,0xbf800000 | `FALL_THROUGH`
<a id="insn-00aceb20"></a> `00aceb20` | `e8 13 00 91` | add x8,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00aceb24"></a> `00aceb24` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00aceb28"></a> `00aceb28` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aceb2c"></a> `00aceb2c` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00aceb30"></a> `00aceb30` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00aceb34"></a> `00aceb34` | `e5 03 1f 2a` | mov w5,wzr | `FALL_THROUGH`
<a id="insn-00aceb38"></a> `00aceb38` | `46 00 80 52` | mov w6,#0x2 | `FALL_THROUGH`
<a id="insn-00aceb3c"></a> `00aceb3c` | `e7 03 1f 2a` | mov w7,wzr | `FALL_THROUGH`
<a id="insn-00aceb40"></a> `00aceb40` | `5b 7a e6 97` | bl 0x0046d4ac | `UNCONDITIONAL_CALL`
<a id="insn-00aceb44"></a> `00aceb44` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-00aceb48"></a> `00aceb48` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00aceb4c"></a> `00aceb4c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aceb50"></a> `00aceb50` | `01 01 00 54` | b.ne 0x00aceb70 | `CONDITIONAL_JUMP`
<a id="insn-00aceb54"></a> `00aceb54` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00aceb58"></a> `00aceb58` | `e8 13 40 fd` | ldr d8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aceb5c"></a> `00aceb5c` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aceb60"></a> `00aceb60` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aceb64"></a> `00aceb64` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aceb68"></a> `00aceb68` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00aceb6c"></a> `00aceb6c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aceb70"></a> `00aceb70` | `f0 37 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acea0c`](#insn-00acea0c) 範囲 `[['00acea0c', '00aceaa3']]`
  - `CONDITIONAL_JUMP` [`00aceaa0`](#insn-00aceaa0) → [`00acead0`](#insn-00acead0)
  - `FALL_THROUGH` [`00aceaa0`](#insn-00aceaa0) → [`00aceaa4`](#insn-00aceaa4)
- ブロック [`00aceaa4`](#insn-00aceaa4) 範囲 `[['00aceaa4', '00aceaab']]`
  - `CONDITIONAL_JUMP` [`00aceaa8`](#insn-00aceaa8) → [`00acead0`](#insn-00acead0)
  - `FALL_THROUGH` [`00aceaa8`](#insn-00aceaa8) → [`00aceaac`](#insn-00aceaac)
- ブロック [`00aceaac`](#insn-00aceaac) 範囲 `[['00aceaac', '00aceacf']]`
  - `UNCONDITIONAL_JUMP` [`00aceacc`](#insn-00aceacc) → [`00aceaf0`](#insn-00aceaf0)
- ブロック [`00acead0`](#insn-00acead0) 範囲 `[['00acead0', '00aceaef']]`
  - `FALL_THROUGH` [`00aceaec`](#insn-00aceaec) → [`00aceaf0`](#insn-00aceaf0)
- ブロック [`00aceaf0`](#insn-00aceaf0) 範囲 `[['00aceaf0', '00aceb53']]`
  - `CONDITIONAL_JUMP` [`00aceb50`](#insn-00aceb50) → [`00aceb70`](#insn-00aceb70)
  - `FALL_THROUGH` [`00aceb50`](#insn-00aceb50) → [`00aceb54`](#insn-00aceb54)
- ブロック [`00aceb54`](#insn-00aceb54) 範囲 `[['00aceb54', '00aceb6f']]`
- ブロック [`00aceb70`](#insn-00aceb70) 範囲 `[['00aceb70', '00aceb73']]`

## 命令位置別の参照

- [`00acea10`](#insn-00acea10) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea14`](#insn-00acea14) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea18`](#insn-00acea18) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea1c`](#insn-00acea1c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea20`](#insn-00acea20) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea3c`](#insn-00acea3c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acea40`](#insn-00acea40) → [`00469e00`](../00469/00469e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469e00` · 推定シンボル `None` · 推定型 `None`
- [`00acea48`](#insn-00acea48) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acea4c`](#insn-00acea4c) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acea5c`](#insn-00acea5c) → [`0048c4ec`](../0048c/0048c4ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048c4ec` · 推定シンボル `None` · 推定型 `None`
- [`00acea7c`](#insn-00acea7c) → [`0046b528`](../0046b/0046b528.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046b528` · 推定シンボル `None` · 推定型 `None`
- [`00acea94`](#insn-00acea94) → [`0046b528`](../0046b/0046b528.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046b528` · 推定シンボル `None` · 推定型 `None`
- [`00aceaa0`](#insn-00aceaa0) → [`00acead0`](#insn-00acead0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceaa8`](#insn-00aceaa8) → [`00acead0`](#insn-00acead0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceaac`](#insn-00aceaac) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aceabc`](#insn-00aceabc) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00aceac8`](#insn-00aceac8) → [`008ba8e8`](../008ba/008ba8e8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba8e8` · 推定シンボル `None` · 推定型 `None`
- [`00aceacc`](#insn-00aceacc) → [`00aceaf0`](#insn-00aceaf0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceaec`](#insn-00aceaec) → [`0046c1a4`](../0046c/0046c1a4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046c1a4` · 推定シンボル `None` · 推定型 `None`
- [`00aceaf0`](#insn-00aceaf0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aceaf4`](#insn-00aceaf4) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00aceb00`](#insn-00aceb00) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aceb0c`](#insn-00aceb0c) → [`00b40ae4`](../00b40/00b40ae4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b40ae4` · 推定シンボル `None` · 推定型 `None`
- [`00aceb40`](#insn-00aceb40) → [`0046d4ac`](../0046d/0046d4ac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046d4ac` · 推定シンボル `None` · 推定型 `None`
- [`00aceb48`](#insn-00aceb48) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb50`](#insn-00aceb50) → [`00aceb70`](#insn-00aceb70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb54`](#insn-00aceb54) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb58`](#insn-00aceb58) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb5c`](#insn-00aceb5c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb60`](#insn-00aceb60) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb64`](#insn-00aceb64) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceb70`](#insn-00aceb70) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acea10`](#insn-00acea10)

~~~json
{
  "source": "00acea10",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea14`](#insn-00acea14)

~~~json
{
  "source": "00acea14",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea18`](#insn-00acea18)

~~~json
{
  "source": "00acea18",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea1c`](#insn-00acea1c)

~~~json
{
  "source": "00acea1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea20`](#insn-00acea20)

~~~json
{
  "source": "00acea20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea3c`](#insn-00acea3c)

~~~json
{
  "source": "00acea3c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acea40`](#insn-00acea40)

~~~json
{
  "source": "00acea40",
  "target": "00469e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acea48`](#insn-00acea48)

~~~json
{
  "source": "00acea48",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acea4c`](#insn-00acea4c)

~~~json
{
  "source": "00acea4c",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acea5c`](#insn-00acea5c)

~~~json
{
  "source": "00acea5c",
  "target": "0048c4ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acea7c`](#insn-00acea7c)

~~~json
{
  "source": "00acea7c",
  "target": "0046b528",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acea94`](#insn-00acea94)

~~~json
{
  "source": "00acea94",
  "target": "0046b528",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceaa0`](#insn-00aceaa0)

~~~json
{
  "source": "00aceaa0",
  "target": "00acead0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceaa8`](#insn-00aceaa8)

~~~json
{
  "source": "00aceaa8",
  "target": "00acead0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceaac`](#insn-00aceaac)

~~~json
{
  "source": "00aceaac",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceabc`](#insn-00aceabc)

~~~json
{
  "source": "00aceabc",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceac8`](#insn-00aceac8)

~~~json
{
  "source": "00aceac8",
  "target": "008ba8e8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceacc`](#insn-00aceacc)

~~~json
{
  "source": "00aceacc",
  "target": "00aceaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceaec`](#insn-00aceaec)

~~~json
{
  "source": "00aceaec",
  "target": "0046c1a4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceaf0`](#insn-00aceaf0)

~~~json
{
  "source": "00aceaf0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceaf4`](#insn-00aceaf4)

~~~json
{
  "source": "00aceaf4",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceb00`](#insn-00aceb00)

~~~json
{
  "source": "00aceb00",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceb0c`](#insn-00aceb0c)

~~~json
{
  "source": "00aceb0c",
  "target": "00b40ae4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceb40`](#insn-00aceb40)

~~~json
{
  "source": "00aceb40",
  "target": "0046d4ac",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aceb48`](#insn-00aceb48)

~~~json
{
  "source": "00aceb48",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb50`](#insn-00aceb50)

~~~json
{
  "source": "00aceb50",
  "target": "00aceb70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb54`](#insn-00aceb54)

~~~json
{
  "source": "00aceb54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb58`](#insn-00aceb58)

~~~json
{
  "source": "00aceb58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb5c`](#insn-00aceb5c)

~~~json
{
  "source": "00aceb5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb60`](#insn-00aceb60)

~~~json
{
  "source": "00aceb60",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb64`](#insn-00aceb64)

~~~json
{
  "source": "00aceb64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceb70`](#insn-00aceb70)

~~~json
{
  "source": "00aceb70",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

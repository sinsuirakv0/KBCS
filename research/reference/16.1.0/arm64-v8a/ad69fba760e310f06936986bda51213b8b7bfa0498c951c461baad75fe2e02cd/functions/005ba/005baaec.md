# 005baaec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005b88c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md) · 移動量 `+0x222c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0023.md#compare-0e2277a36526f4f6fef2624184a9f674)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005baaec",
  "name": "FUN_005baaec",
  "size": 308,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "91464fcb32113983866a3bc36c2f79963d573a44e0a23c8b8467dc6e36ffe33a",
  "source_text_sha256": "91464fcb32113983866a3bc36c2f79963d573a44e0a23c8b8467dc6e36ffe33a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005baaec",
        "005bac1b"
      ],
      [
        "005bac60",
        "005bac63"
      ]
    ],
    "bytes_sha256": "a7d517a2613d08c501181ec5f73d101578b827549e3d74b6e105b249413a9895",
    "instruction_count": 77,
    "instruction_bytes": 308,
    "body_bytes": 308,
    "indirect": 2,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [005b664c](../005b6/005b664c.md)

## 呼び出し先

- [0059a470](../0059a/0059a470.md)
- [005b9968](../005b9/005b9968.md)
- [00c58920](../00c58/00c58920.md)
- [00c58950](../00c58/00c58950.md)
- [00c5cad0](../00c5c/00c5cad0.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1984 bytes

~~~c

void FUN_005baaec(long *param_1,undefined8 param_2,undefined8 *param_3)

{
  long *plVar1;
  long lVar2;
  long *plVar3;
  long *plVar4;
  long lVar5;
  long *local_50;
  long local_48;
  
  lVar2 = tpidr_el0;
  local_48 = *(long *)(lVar2 + 0x28);
                    /* try { // try from 005bab1c to 006bab27 has its CatchHandler @ 005baccc */
  plVar4 = (long *)_Znwm(0xb0);
                    /* try { // try from 005bab28 to 006bab47 has its CatchHandler @ 005bacd4 */
  *plVar4 = (long)&PTR_FUN_00c75210;
  local_50 = (long *)*param_3;
  *param_3 = 0;
  plVar1 = plVar4 + 4;
  plVar4[2] = 0;
  plVar4[1] = 0;
                    /* try { // try from 005bab54 to 006bab63 has its CatchHandler @ 005baccc */
  FUN_0059a470(plVar1,&local_50);
  plVar3 = local_50;
  local_50 = (long *)0x0;
  if (plVar3 != (long *)0x0) {
    (**(code **)(*plVar3 + 8))();
  }
  lVar5 = plVar4[6];
  *param_1 = (long)plVar1;
  param_1[1] = (long)plVar4;
  if (lVar5 == 0) {
    FUN_00c58920(1,plVar4 + 1);
    FUN_00c58920(1,plVar4 + 2);
    plVar4[5] = (long)plVar1;
    plVar4[6] = (long)plVar4;
  }
  else {
                    /* try { // try from 005bab84 to 006bab93 has its CatchHandler @ 005bacc8 */
    if (*(long *)(lVar5 + 8) != -1) goto LAB_005babf4;
    FUN_00c58920(1,plVar4 + 1);
    FUN_00c58920(1,plVar4 + 2);
    plVar4[5] = (long)plVar1;
    plVar4[6] = (long)plVar4;
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(lVar5);
  }
  lVar5 = FUN_00c58950(0xffffffffffffffff,plVar4 + 1);
  if (lVar5 == 0) {
                    /* try { // try from 005babe8 to 006babf3 has its CatchHandler @ 005bacc4 */
    (**(code **)(*plVar4 + 0x10))(plVar4);
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar4);
  }
LAB_005babf4:
                    /* try { // try from 005babf4 to 006bac43 has its CatchHandler @ 005baae0 */
  if (*(long *)(lVar2 + 0x28) == local_48) {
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
<a id="insn-005baaec"></a> `005baaec` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-005baaf0"></a> `005baaf0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005baaf4"></a> `005baaf4` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005baaf8"></a> `005baaf8` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005baafc"></a> `005baafc` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005bab00"></a> `005bab00` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-005bab04"></a> `005bab04` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005bab08"></a> `005bab08` | `f6 03 08 aa` | mov x22,x8 | `FALL_THROUGH`
<a id="insn-005bab0c"></a> `005bab0c` | `00 16 80 52` | mov w0,#0xb0 | `FALL_THROUGH`
<a id="insn-005bab10"></a> `005bab10` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005bab14"></a> `005bab14` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-005bab18"></a> `005bab18` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005bab1c"></a> `005bab1c` | `f1 87 1a 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-005bab20"></a> `005bab20` | `c8 35 00 f0` | adrp x8,0xc75000 | `FALL_THROUGH`
<a id="insn-005bab24"></a> `005bab24` | `08 41 08 91` | add x8,x8,#0x210 | `FALL_THROUGH`
<a id="insn-005bab28"></a> `005bab28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005bab2c"></a> `005bab2c` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-005bab30"></a> `005bab30` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-005bab34"></a> `005bab34` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-005bab38"></a> `005bab38` | `bf 02 00 f9` | str xzr,[x21] | `FALL_THROUGH`
<a id="insn-005bab3c"></a> `005bab3c` | `15 80 00 91` | add x21,x0,#0x20 | `FALL_THROUGH`
<a id="insn-005bab40"></a> `005bab40` | `1f 08 00 f9` | str xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-005bab44"></a> `005bab44` | `9f 8e 00 f8` | str xzr,[x20, #0x8]! | `FALL_THROUGH`
<a id="insn-005bab48"></a> `005bab48` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-005bab4c"></a> `005bab4c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-005bab50"></a> `005bab50` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-005bab54"></a> `005bab54` | `47 7e ff 97` | bl 0x0059a470 | `UNCONDITIONAL_CALL`
<a id="insn-005bab58"></a> `005bab58` | `e0 03 40 f9` | ldr x0,[sp] | `FALL_THROUGH`
<a id="insn-005bab5c"></a> `005bab5c` | `ff 03 00 f9` | str xzr,[sp] | `FALL_THROUGH`
<a id="insn-005bab60"></a> `005bab60` | `80 00 00 b4` | cbz x0,0x005bab70 | `CONDITIONAL_JUMP`
<a id="insn-005bab64"></a> `005bab64` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-005bab68"></a> `005bab68` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-005bab6c"></a> `005bab6c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005bab70"></a> `005bab70` | `77 1a 40 f9` | ldr x23,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-005bab74"></a> `005bab74` | `d5 4e 00 a9` | stp x21,x19,[x22] | `FALL_THROUGH`
<a id="insn-005bab78"></a> `005bab78` | `d7 01 00 b4` | cbz x23,0x005babb0 | `CONDITIONAL_JUMP`
<a id="insn-005bab7c"></a> `005bab7c` | `e8 06 40 f9` | ldr x8,[x23, #0x8] | `FALL_THROUGH`
<a id="insn-005bab80"></a> `005bab80` | `1f 05 00 b1` | cmn x8,#0x1 | `FALL_THROUGH`
<a id="insn-005bab84"></a> `005bab84` | `81 03 00 54` | b.ne 0x005babf4 | `CONDITIONAL_JUMP`
<a id="insn-005bab88"></a> `005bab88` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-005bab8c"></a> `005bab8c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-005bab90"></a> `005bab90` | `64 77 1a 94` | bl 0x00c58920 | `UNCONDITIONAL_CALL`
<a id="insn-005bab94"></a> `005bab94` | `61 42 00 91` | add x1,x19,#0x10 | `FALL_THROUGH`
<a id="insn-005bab98"></a> `005bab98` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-005bab9c"></a> `005bab9c` | `61 77 1a 94` | bl 0x00c58920 | `UNCONDITIONAL_CALL`
<a id="insn-005baba0"></a> `005baba0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-005baba4"></a> `005baba4` | `75 ce 02 a9` | stp x21,x19,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-005baba8"></a> `005baba8` | `ca 87 1a 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-005babac"></a> `005babac` | `08 00 00 14` | b 0x005babcc | `UNCONDITIONAL_JUMP`
<a id="insn-005babb0"></a> `005babb0` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-005babb4"></a> `005babb4` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-005babb8"></a> `005babb8` | `5a 77 1a 94` | bl 0x00c58920 | `UNCONDITIONAL_CALL`
<a id="insn-005babbc"></a> `005babbc` | `61 42 00 91` | add x1,x19,#0x10 | `FALL_THROUGH`
<a id="insn-005babc0"></a> `005babc0` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-005babc4"></a> `005babc4` | `57 77 1a 94` | bl 0x00c58920 | `UNCONDITIONAL_CALL`
<a id="insn-005babc8"></a> `005babc8` | `75 ce 02 a9` | stp x21,x19,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-005babcc"></a> `005babcc` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-005babd0"></a> `005babd0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-005babd4"></a> `005babd4` | `5f 77 1a 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-005babd8"></a> `005babd8` | `e0 00 00 b5` | cbnz x0,0x005babf4 | `CONDITIONAL_JUMP`
<a id="insn-005babdc"></a> `005babdc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-005babe0"></a> `005babe0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-005babe4"></a> `005babe4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-005babe8"></a> `005babe8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-005babec"></a> `005babec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-005babf0"></a> `005babf0` | `b8 87 1a 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-005babf4"></a> `005babf4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005babf8"></a> `005babf8` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005babfc"></a> `005babfc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005bac00"></a> `005bac00` | `01 03 00 54` | b.ne 0x005bac60 | `CONDITIONAL_JUMP`
<a id="insn-005bac04"></a> `005bac04` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005bac08"></a> `005bac08` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005bac0c"></a> `005bac0c` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005bac10"></a> `005bac10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005bac14"></a> `005bac14` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-005bac18"></a> `005bac18` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005bac60"></a> `005bac60` | `b4 87 1a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005baaec`](#insn-005baaec) 範囲 `[['005baaec', '005bab1b']]`
  - `FALL_THROUGH` [`005bab18`](#insn-005bab18) → [`005bab1c`](#insn-005bab1c)
- ブロック [`005bab1c`](#insn-005bab1c) 範囲 `[['005bab1c', '005bab27']]`
  - `FALL_THROUGH` [`005bab24`](#insn-005bab24) → [`005bab28`](#insn-005bab28)
- ブロック [`005bab28`](#insn-005bab28) 範囲 `[['005bab28', '005bab53']]`
  - `FALL_THROUGH` [`005bab50`](#insn-005bab50) → [`005bab54`](#insn-005bab54)
- ブロック [`005bab54`](#insn-005bab54) 範囲 `[['005bab54', '005bab63']]`
  - `CONDITIONAL_JUMP` [`005bab60`](#insn-005bab60) → [`005bab70`](#insn-005bab70)
  - `FALL_THROUGH` [`005bab60`](#insn-005bab60) → [`005bab64`](#insn-005bab64)
- ブロック [`005bab64`](#insn-005bab64) 範囲 `[['005bab64', '005bab6f']]`
  - `FALL_THROUGH` [`005bab6c`](#insn-005bab6c) → [`005bab70`](#insn-005bab70)
- ブロック [`005bab70`](#insn-005bab70) 範囲 `[['005bab70', '005bab7b']]`
  - `CONDITIONAL_JUMP` [`005bab78`](#insn-005bab78) → [`005babb0`](#insn-005babb0)
  - `FALL_THROUGH` [`005bab78`](#insn-005bab78) → [`005bab7c`](#insn-005bab7c)
- ブロック [`005bab7c`](#insn-005bab7c) 範囲 `[['005bab7c', '005bab83']]`
  - `FALL_THROUGH` [`005bab80`](#insn-005bab80) → [`005bab84`](#insn-005bab84)
- ブロック [`005bab84`](#insn-005bab84) 範囲 `[['005bab84', '005bab87']]`
  - `CONDITIONAL_JUMP` [`005bab84`](#insn-005bab84) → [`005babf4`](#insn-005babf4)
  - `FALL_THROUGH` [`005bab84`](#insn-005bab84) → [`005bab88`](#insn-005bab88)
- ブロック [`005bab88`](#insn-005bab88) 範囲 `[['005bab88', '005babaf']]`
  - `UNCONDITIONAL_JUMP` [`005babac`](#insn-005babac) → [`005babcc`](#insn-005babcc)
- ブロック [`005babb0`](#insn-005babb0) 範囲 `[['005babb0', '005babcb']]`
  - `FALL_THROUGH` [`005babc8`](#insn-005babc8) → [`005babcc`](#insn-005babcc)
- ブロック [`005babcc`](#insn-005babcc) 範囲 `[['005babcc', '005babdb']]`
  - `CONDITIONAL_JUMP` [`005babd8`](#insn-005babd8) → [`005babf4`](#insn-005babf4)
  - `FALL_THROUGH` [`005babd8`](#insn-005babd8) → [`005babdc`](#insn-005babdc)
- ブロック [`005babdc`](#insn-005babdc) 範囲 `[['005babdc', '005babe7']]`
  - `FALL_THROUGH` [`005babe4`](#insn-005babe4) → [`005babe8`](#insn-005babe8)
- ブロック [`005babe8`](#insn-005babe8) 範囲 `[['005babe8', '005babf3']]`
  - `FALL_THROUGH` [`005babf0`](#insn-005babf0) → [`005babf4`](#insn-005babf4)
- ブロック [`005babf4`](#insn-005babf4) 範囲 `[['005babf4', '005bac03']]`
  - `CONDITIONAL_JUMP` [`005bac00`](#insn-005bac00) → [`005bac60`](#insn-005bac60)
  - `FALL_THROUGH` [`005bac00`](#insn-005bac00) → [`005bac04`](#insn-005bac04)
- ブロック [`005bac04`](#insn-005bac04) 範囲 `[['005bac04', '005bac1b']]`
- ブロック [`005bac60`](#insn-005bac60) 範囲 `[['005bac60', '005bac63']]`

## 命令位置別の参照

- [`005baaf0`](#insn-005baaf0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005baaf4`](#insn-005baaf4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005baaf8`](#insn-005baaf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005baafc`](#insn-005baafc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab18`](#insn-005bab18) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab1c`](#insn-005bab1c) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`005bab2c`](#insn-005bab2c) → `00c75210`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`005bab48`](#insn-005bab48) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab54`](#insn-005bab54) → [`0059a470`](../0059a/0059a470.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0059a470` · 推定シンボル `None` · 推定型 `None`
- [`005bab58`](#insn-005bab58) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab5c`](#insn-005bab5c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab60`](#insn-005bab60) → [`005bab70`](#insn-005bab70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab78`](#insn-005bab78) → [`005babb0`](#insn-005babb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab84`](#insn-005bab84) → [`005babf4`](#insn-005babf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bab90`](#insn-005bab90) → [`00c58920`](../00c58/00c58920.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58920` · 推定シンボル `None` · 推定型 `None`
- [`005bab9c`](#insn-005bab9c) → [`00c58920`](../00c58/00c58920.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58920` · 推定シンボル `None` · 推定型 `None`
- [`005baba8`](#insn-005baba8) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`005babac`](#insn-005babac) → [`005babcc`](#insn-005babcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005babb8`](#insn-005babb8) → [`00c58920`](../00c58/00c58920.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58920` · 推定シンボル `None` · 推定型 `None`
- [`005babc4`](#insn-005babc4) → [`00c58920`](../00c58/00c58920.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58920` · 推定シンボル `None` · 推定型 `None`
- [`005babd4`](#insn-005babd4) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`005babd8`](#insn-005babd8) → [`005babf4`](#insn-005babf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005babe4`](#insn-005babe4) → `00c75220`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`005babe8`](#insn-005babe8) → [`005b9968`](../005b9/005b9968.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `005b9968` · 推定シンボル `None` · 推定型 `None`
- [`005babf0`](#insn-005babf0) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`005babf8`](#insn-005babf8) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac00`](#insn-005bac00) → [`005bac60`](#insn-005bac60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac04`](#insn-005bac04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac08`](#insn-005bac08) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac0c`](#insn-005bac0c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac10`](#insn-005bac10) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005bac60`](#insn-005bac60) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005baaf0`](#insn-005baaf0)

~~~json
{
  "source": "005baaf0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005baaf4`](#insn-005baaf4)

~~~json
{
  "source": "005baaf4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005baaf8`](#insn-005baaf8)

~~~json
{
  "source": "005baaf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005baafc`](#insn-005baafc)

~~~json
{
  "source": "005baafc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab18`](#insn-005bab18)

~~~json
{
  "source": "005bab18",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab1c`](#insn-005bab1c)

~~~json
{
  "source": "005bab1c",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005bab2c`](#insn-005bab2c)

~~~json
{
  "source": "005bab2c",
  "target": "00c75210",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c75210",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005bab48`](#insn-005bab48)

~~~json
{
  "source": "005bab48",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab54`](#insn-005bab54)

~~~json
{
  "source": "005bab54",
  "target": "0059a470",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005bab58`](#insn-005bab58)

~~~json
{
  "source": "005bab58",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab5c`](#insn-005bab5c)

~~~json
{
  "source": "005bab5c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab60`](#insn-005bab60)

~~~json
{
  "source": "005bab60",
  "target": "005bab70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab78`](#insn-005bab78)

~~~json
{
  "source": "005bab78",
  "target": "005babb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab84`](#insn-005bab84)

~~~json
{
  "source": "005bab84",
  "target": "005babf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bab90`](#insn-005bab90)

~~~json
{
  "source": "005bab90",
  "target": "00c58920",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005bab9c`](#insn-005bab9c)

~~~json
{
  "source": "005bab9c",
  "target": "00c58920",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005baba8`](#insn-005baba8)

~~~json
{
  "source": "005baba8",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babac`](#insn-005babac)

~~~json
{
  "source": "005babac",
  "target": "005babcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005babb8`](#insn-005babb8)

~~~json
{
  "source": "005babb8",
  "target": "00c58920",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babc4`](#insn-005babc4)

~~~json
{
  "source": "005babc4",
  "target": "00c58920",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babd4`](#insn-005babd4)

~~~json
{
  "source": "005babd4",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babd8`](#insn-005babd8)

~~~json
{
  "source": "005babd8",
  "target": "005babf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005babe4`](#insn-005babe4)

~~~json
{
  "source": "005babe4",
  "target": "00c75220",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c75220",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`005babe8`](#insn-005babe8)

~~~json
{
  "source": "005babe8",
  "target": "005b9968",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babf0`](#insn-005babf0)

~~~json
{
  "source": "005babf0",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005babf8`](#insn-005babf8)

~~~json
{
  "source": "005babf8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac00`](#insn-005bac00)

~~~json
{
  "source": "005bac00",
  "target": "005bac60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac04`](#insn-005bac04)

~~~json
{
  "source": "005bac04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac08`](#insn-005bac08)

~~~json
{
  "source": "005bac08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac0c`](#insn-005bac0c)

~~~json
{
  "source": "005bac0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac10`](#insn-005bac10)

~~~json
{
  "source": "005bac10",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005bac60`](#insn-005bac60)

~~~json
{
  "source": "005bac60",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

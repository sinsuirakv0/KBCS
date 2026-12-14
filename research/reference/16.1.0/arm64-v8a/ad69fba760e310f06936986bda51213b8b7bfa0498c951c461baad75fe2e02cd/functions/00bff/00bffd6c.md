# 00bffd6c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc430`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-ec4b0c14411402efc01ff64234218ac0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffd6c",
  "name": "_ZNSt6__ndk18ios_base5iwordEi",
  "size": 276,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a8f2028b2614fe3db98ff713d17c296fca0b36e8180be25f96df5fba98c97850",
  "source_text_sha256": "a8f2028b2614fe3db98ff713d17c296fca0b36e8180be25f96df5fba98c97850",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffd6c",
        "00bffe7f"
      ]
    ],
    "bytes_sha256": "0f98a3ac408f85f4f5a7d96df02065e4f2e293f95d2b1ce7d642b56b0fe852da",
    "instruction_count": 69,
    "instruction_bytes": 276,
    "body_bytes": 276,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c00194](../00c00/00c00194.md)
- [00c5cce0](../00c5c/00c5cce0.md)
- [00c5ecf0](../00c5e/00c5ecf0.md)

## 関連文字列（未確認候補）

~~~text
"ios_base::clear"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1570 bytes

~~~c

undefined8 * _ZNSt6__ndk18ios_base5iwordEi(long param_1,int param_2)

{
  ulong uVar1;
  void *pvVar2;
  void *pvVar3;
  void *__s;
  uint uVar4;
  void *pvVar5;
  ulong uVar6;
  ulong uVar7;
  
  uVar1 = (long)param_2 + 1;
  if (*(ulong *)(param_1 + 0x68) < uVar1) {
    uVar6 = *(ulong *)(param_1 + 0x68) * 2;
    if (uVar6 < uVar1 || uVar6 - uVar1 == 0) {
      uVar6 = uVar1;
    }
    if (0xffffffffffffffe < uVar1) {
      uVar6 = 0x1fffffffffffffff;
    }
    pvVar5 = realloc(*(void **)(param_1 + 0x58),uVar6 * 8);
    if (pvVar5 == (void *)0x0) {
      uVar4 = *(uint *)(param_1 + 0x20) | 1;
      *(uint *)(param_1 + 0x20) = uVar4;
      if ((*(uint *)(param_1 + 0x24) & uVar4) == 0) {
        DAT_01157550 = 0;
        return &DAT_01157550;
      }
                    /* WARNING: Subroutine does not return */
      FUN_00c00194("ios_base::clear");
    }
    uVar7 = *(ulong *)(param_1 + 0x60);
    *(void **)(param_1 + 0x58) = pvVar5;
    if ((long)uVar7 < (long)uVar6) {
      pvVar3 = (void *)(uVar6 * 8 + (long)pvVar5);
      __s = (void *)((long)pvVar5 + uVar7 * 8);
      pvVar2 = (void *)((long)__s + 8);
      if (pvVar2 <= pvVar3) {
        pvVar2 = pvVar3;
      }
      memset(__s,0,((long)pvVar2 + uVar7 * -8 + ~(ulong)pvVar5 & 0xfffffffffffffff8) + 8);
    }
    *(ulong *)(param_1 + 0x68) = uVar6;
  }
  else {
    pvVar5 = *(void **)(param_1 + 0x58);
    uVar7 = *(ulong *)(param_1 + 0x60);
  }
  if (uVar7 <= uVar1) {
    uVar7 = uVar1;
  }
  *(ulong *)(param_1 + 0x60) = uVar7;
  return (undefined8 *)((long)pvVar5 + (long)param_2 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffd6c"></a> `00bffd6c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffd70"></a> `00bffd70` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bffd74"></a> `00bffd74` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffd78"></a> `00bffd78` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bffd7c"></a> `00bffd7c` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bffd80"></a> `00bffd80` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffd84"></a> `00bffd84` | `35 7c 40 93` | sxtw x21,w1 | `FALL_THROUGH`
<a id="insn-00bffd88"></a> `00bffd88` | `08 34 40 f9` | ldr x8,[x0, #0x68] | `FALL_THROUGH`
<a id="insn-00bffd8c"></a> `00bffd8c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bffd90"></a> `00bffd90` | `b6 06 00 91` | add x22,x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bffd94"></a> `00bffd94` | `df 02 08 eb` | cmp x22,x8 | `FALL_THROUGH`
<a id="insn-00bffd98"></a> `00bffd98` | `69 04 00 54` | b.ls 0x00bffe24 | `CONDITIONAL_JUMP`
<a id="insn-00bffd9c"></a> `00bffd9c` | `08 f9 7f d3` | lsl x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bffda0"></a> `00bffda0` | `09 00 fe 92` | mov x9,#0xfffffffffffffff | `FALL_THROUGH`
<a id="insn-00bffda4"></a> `00bffda4` | `60 2e 40 f9` | ldr x0,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bffda8"></a> `00bffda8` | `1f 01 16 eb` | cmp x8,x22 | `FALL_THROUGH`
<a id="insn-00bffdac"></a> `00bffdac` | `08 81 96 9a` | csel x8,x8,x22,hi | `FALL_THROUGH`
<a id="insn-00bffdb0"></a> `00bffdb0` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-00bffdb4"></a> `00bffdb4` | `09 00 fc 92` | mov x9,#0x1fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bffdb8"></a> `00bffdb8` | `17 31 89 9a` | csel x23,x8,x9,cc | `FALL_THROUGH`
<a id="insn-00bffdbc"></a> `00bffdbc` | `f4 f2 7d d3` | lsl x20,x23,#0x3 | `FALL_THROUGH`
<a id="insn-00bffdc0"></a> `00bffdc0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bffdc4"></a> `00bffdc4` | `cb 7b 01 94` | bl 0x00c5ecf0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffdc8"></a> `00bffdc8` | `40 04 00 b4` | cbz x0,0x00bffe50 | `CONDITIONAL_JUMP`
<a id="insn-00bffdcc"></a> `00bffdcc` | `78 32 40 f9` | ldr x24,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00bffdd0"></a> `00bffdd0` | `60 2e 00 f9` | str x0,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bffdd4"></a> `00bffdd4` | `1f 03 17 eb` | cmp x24,x23 | `FALL_THROUGH`
<a id="insn-00bffdd8"></a> `00bffdd8` | `2a 02 00 54` | b.ge 0x00bffe1c | `CONDITIONAL_JUMP`
<a id="insn-00bffddc"></a> `00bffddc` | `09 f3 7d d3` | lsl x9,x24,#0x3 | `FALL_THROUGH`
<a id="insn-00bffde0"></a> `00bffde0` | `8b 02 00 8b` | add x11,x20,x0 | `FALL_THROUGH`
<a id="insn-00bffde4"></a> `00bffde4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bffde8"></a> `00bffde8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00bffdec"></a> `00bffdec` | `08 00 09 8b` | add x8,x0,x9 | `FALL_THROUGH`
<a id="insn-00bffdf0"></a> `00bffdf0` | `0a 21 00 91` | add x10,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bffdf4"></a> `00bffdf4` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bffdf8"></a> `00bffdf8` | `4a 81 8b 9a` | csel x10,x10,x11,hi | `FALL_THROUGH`
<a id="insn-00bffdfc"></a> `00bffdfc` | `eb 03 20 aa` | mvn x11,x0 | `FALL_THROUGH`
<a id="insn-00bffe00"></a> `00bffe00` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bffe04"></a> `00bffe04` | `4a 01 0b 8b` | add x10,x10,x11 | `FALL_THROUGH`
<a id="insn-00bffe08"></a> `00bffe08` | `49 01 09 cb` | sub x9,x10,x9 | `FALL_THROUGH`
<a id="insn-00bffe0c"></a> `00bffe0c` | `29 f1 7d 92` | and x9,x9,#-0x8 | `FALL_THROUGH`
<a id="insn-00bffe10"></a> `00bffe10` | `22 21 00 91` | add x2,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bffe14"></a> `00bffe14` | `b3 73 01 94` | bl 0x00c5cce0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffe18"></a> `00bffe18` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bffe1c"></a> `00bffe1c` | `77 36 00 f9` | str x23,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00bffe20"></a> `00bffe20` | `02 00 00 14` | b 0x00bffe28 | `UNCONDITIONAL_JUMP`
<a id="insn-00bffe24"></a> `00bffe24` | `60 e2 45 a9` | ldp x0,x24,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bffe28"></a> `00bffe28` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00bffe2c"></a> `00bffe2c` | `00 0c 15 8b` | add x0,x0,x21, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bffe30"></a> `00bffe30` | `08 83 96 9a` | csel x8,x24,x22,hi | `FALL_THROUGH`
<a id="insn-00bffe34"></a> `00bffe34` | `68 32 00 f9` | str x8,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00bffe38"></a> `00bffe38` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bffe3c"></a> `00bffe3c` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bffe40"></a> `00bffe40` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffe44"></a> `00bffe44` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bffe48"></a> `00bffe48` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffe4c"></a> `00bffe4c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bffe50"></a> `00bffe50` | `68 26 44 29` | ldp w8,w9,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bffe54"></a> `00bffe54` | `08 01 00 32` | orr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bffe58"></a> `00bffe58` | `3f 01 08 6a` | tst w9,w8 | `FALL_THROUGH`
<a id="insn-00bffe5c"></a> `00bffe5c` | `68 22 00 b9` | str w8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bffe60"></a> `00bffe60` | `a1 00 00 54` | b.ne 0x00bffe74 | `CONDITIONAL_JUMP`
<a id="insn-00bffe64"></a> `00bffe64` | `c0 2a 00 90` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bffe68"></a> `00bffe68` | `00 40 15 91` | add x0,x0,#0x550 | `FALL_THROUGH`
<a id="insn-00bffe6c"></a> `00bffe6c` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00bffe70"></a> `00bffe70` | `f2 ff ff 17` | b 0x00bffe38 | `UNCONDITIONAL_JUMP`
<a id="insn-00bffe74"></a> `00bffe74` | `40 b5 ff b0` | adrp x0,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bffe78"></a> `00bffe78` | `00 94 07 91` | add x0,x0,#0x1e5 | `FALL_THROUGH`
<a id="insn-00bffe7c"></a> `00bffe7c` | `c6 00 00 94` | bl 0x00c00194 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffd6c`](#insn-00bffd6c) 範囲 `[['00bffd6c', '00bffd9b']]`
  - `CONDITIONAL_JUMP` [`00bffd98`](#insn-00bffd98) → [`00bffe24`](#insn-00bffe24)
  - `FALL_THROUGH` [`00bffd98`](#insn-00bffd98) → [`00bffd9c`](#insn-00bffd9c)
- ブロック [`00bffd9c`](#insn-00bffd9c) 範囲 `[['00bffd9c', '00bffdcb']]`
  - `CONDITIONAL_JUMP` [`00bffdc8`](#insn-00bffdc8) → [`00bffe50`](#insn-00bffe50)
  - `FALL_THROUGH` [`00bffdc8`](#insn-00bffdc8) → [`00bffdcc`](#insn-00bffdcc)
- ブロック [`00bffdcc`](#insn-00bffdcc) 範囲 `[['00bffdcc', '00bffddb']]`
  - `CONDITIONAL_JUMP` [`00bffdd8`](#insn-00bffdd8) → [`00bffe1c`](#insn-00bffe1c)
  - `FALL_THROUGH` [`00bffdd8`](#insn-00bffdd8) → [`00bffddc`](#insn-00bffddc)
- ブロック [`00bffddc`](#insn-00bffddc) 範囲 `[['00bffddc', '00bffe1b']]`
  - `FALL_THROUGH` [`00bffe18`](#insn-00bffe18) → [`00bffe1c`](#insn-00bffe1c)
- ブロック [`00bffe1c`](#insn-00bffe1c) 範囲 `[['00bffe1c', '00bffe23']]`
  - `UNCONDITIONAL_JUMP` [`00bffe20`](#insn-00bffe20) → [`00bffe28`](#insn-00bffe28)
- ブロック [`00bffe24`](#insn-00bffe24) 範囲 `[['00bffe24', '00bffe27']]`
  - `FALL_THROUGH` [`00bffe24`](#insn-00bffe24) → [`00bffe28`](#insn-00bffe28)
- ブロック [`00bffe28`](#insn-00bffe28) 範囲 `[['00bffe28', '00bffe37']]`
  - `FALL_THROUGH` [`00bffe34`](#insn-00bffe34) → [`00bffe38`](#insn-00bffe38)
- ブロック [`00bffe38`](#insn-00bffe38) 範囲 `[['00bffe38', '00bffe4f']]`
- ブロック [`00bffe50`](#insn-00bffe50) 範囲 `[['00bffe50', '00bffe63']]`
  - `CONDITIONAL_JUMP` [`00bffe60`](#insn-00bffe60) → [`00bffe74`](#insn-00bffe74)
  - `FALL_THROUGH` [`00bffe60`](#insn-00bffe60) → [`00bffe64`](#insn-00bffe64)
- ブロック [`00bffe64`](#insn-00bffe64) 範囲 `[['00bffe64', '00bffe73']]`
  - `UNCONDITIONAL_JUMP` [`00bffe70`](#insn-00bffe70) → [`00bffe38`](#insn-00bffe38)
- ブロック [`00bffe74`](#insn-00bffe74) 範囲 `[['00bffe74', '00bffe7f']]`

## 命令位置別の参照

- [`00bffd70`](#insn-00bffd70) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd74`](#insn-00bffd74) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd78`](#insn-00bffd78) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd7c`](#insn-00bffd7c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffd98`](#insn-00bffd98) → [`00bffe24`](#insn-00bffe24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffdc4`](#insn-00bffdc4) → [`00c5ecf0`](../00c5e/00c5ecf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ecf0` · 推定シンボル `None` · 推定型 `None`
- [`00bffdc8`](#insn-00bffdc8) → [`00bffe50`](#insn-00bffe50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffdd8`](#insn-00bffdd8) → [`00bffe1c`](#insn-00bffe1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe14`](#insn-00bffe14) → [`00c5cce0`](../00c5c/00c5cce0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cce0` · 推定シンボル `None` · 推定型 `None`
- [`00bffe20`](#insn-00bffe20) → [`00bffe28`](#insn-00bffe28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe38`](#insn-00bffe38) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe3c`](#insn-00bffe3c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe40`](#insn-00bffe40) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe44`](#insn-00bffe44) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe60`](#insn-00bffe60) → [`00bffe74`](#insn-00bffe74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe68`](#insn-00bffe68) → `01157550`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bffe6c`](#insn-00bffe6c) → `01157550`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bffe70`](#insn-00bffe70) → [`00bffe38`](#insn-00bffe38) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffe78`](#insn-00bffe78) → `002a81e5`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bffe7c`](#insn-00bffe7c) → [`00c00194`](../00c00/00c00194.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c00194` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffd70`](#insn-00bffd70)

~~~json
{
  "source": "00bffd70",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd74`](#insn-00bffd74)

~~~json
{
  "source": "00bffd74",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd78`](#insn-00bffd78)

~~~json
{
  "source": "00bffd78",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd7c`](#insn-00bffd7c)

~~~json
{
  "source": "00bffd7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffd98`](#insn-00bffd98)

~~~json
{
  "source": "00bffd98",
  "target": "00bffe24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffdc4`](#insn-00bffdc4)

~~~json
{
  "source": "00bffdc4",
  "target": "00c5ecf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffdc8`](#insn-00bffdc8)

~~~json
{
  "source": "00bffdc8",
  "target": "00bffe50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffdd8`](#insn-00bffdd8)

~~~json
{
  "source": "00bffdd8",
  "target": "00bffe1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe14`](#insn-00bffe14)

~~~json
{
  "source": "00bffe14",
  "target": "00c5cce0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffe20`](#insn-00bffe20)

~~~json
{
  "source": "00bffe20",
  "target": "00bffe28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe38`](#insn-00bffe38)

~~~json
{
  "source": "00bffe38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe3c`](#insn-00bffe3c)

~~~json
{
  "source": "00bffe3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe40`](#insn-00bffe40)

~~~json
{
  "source": "00bffe40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe44`](#insn-00bffe44)

~~~json
{
  "source": "00bffe44",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe60`](#insn-00bffe60)

~~~json
{
  "source": "00bffe60",
  "target": "00bffe74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe68`](#insn-00bffe68)

~~~json
{
  "source": "00bffe68",
  "target": "01157550",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157550",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffe6c`](#insn-00bffe6c)

~~~json
{
  "source": "00bffe6c",
  "target": "01157550",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157550",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffe70`](#insn-00bffe70)

~~~json
{
  "source": "00bffe70",
  "target": "00bffe38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffe78`](#insn-00bffe78)

~~~json
{
  "source": "00bffe78",
  "target": "002a81e5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81e5",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "696f735f626173653a3a636c65617200",
  "capture_start": "002a81e5",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bffe7c`](#insn-00bffe7c)

~~~json
{
  "source": "00bffe7c",
  "target": "00c00194",
  "target_space": "ram",
  "resolution": "function"
}
~~~

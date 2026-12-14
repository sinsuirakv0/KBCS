# 00c3adbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c37480`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0083.md#compare-66c09ac1b1728888fa9a580472a02c83)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3adbc",
  "name": "FUN_00c3adbc",
  "size": 272,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ae26867e08648b3eecdb9d4938d48d66b79adea3aa8350772c93f55ac81f58f5",
  "source_text_sha256": "ae26867e08648b3eecdb9d4938d48d66b79adea3aa8350772c93f55ac81f58f5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3adbc",
        "00c3aecb"
      ]
    ],
    "bytes_sha256": "d7073dd65e1cab067844b3ba3f40bfc5e996b5dc0cca965d1d9a6e740939bc3d",
    "instruction_count": 68,
    "instruction_bytes": 272,
    "body_bytes": 272,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c0cbdc](../00c0c/00c0cbdc.md)
- [00c100bc](../00c10/00c100bc.md)

## 呼び出し先

- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)
- [00c5cd10](../00c5c/00c5cd10.md)
- [00c61da0](../00c61/00c61da0.md)
- [00c61e70](../00c61/00c61e70.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1001 bytes

~~~c

longlong FUN_00c3adbc(char *param_1,char *param_2,undefined4 *param_3,int param_4)

{
  int iVar1;
  int iVar2;
  int *piVar3;
  longlong lVar4;
  char *local_38;
  
  if (param_1 != param_2) {
    piVar3 = (int *)__errno();
    iVar1 = *piVar3;
    *piVar3 = 0;
    if (((DAT_01157e50 & 1) == 0) && (iVar2 = __cxa_guard_acquire(&DAT_01157e50), iVar2 != 0)) {
      DAT_01157e48 = newlocale(0x1fbf,"C",(__locale_t)0x0);
      __cxa_guard_release(&DAT_01157e50);
    }
    lVar4 = strtoll_l(param_1,&local_38,param_4,DAT_01157e48);
    if (*piVar3 == 0) {
      *piVar3 = iVar1;
      if (local_38 == param_2) {
        return lVar4;
      }
    }
    else if (local_38 == param_2) {
      if (*piVar3 != 0x22) {
        return lVar4;
      }
                    /* try { // try from 00c3ae44 to 00d3ae57 has its CatchHandler @ 00c3af24 */
      *param_3 = 4;
      if (0 < lVar4) {
        return 0x7fffffffffffffff;
      }
      return -0x8000000000000000;
    }
  }
  *param_3 = 4;
  return 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3adbc"></a> `00c3adbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3adc0"></a> `00c3adc0` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00c3adc4"></a> `00c3adc4` | `f9 0b 00 f9` | str x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3adc8"></a> `00c3adc8` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3adcc"></a> `00c3adcc` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3add0"></a> `00c3add0` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3add4"></a> `00c3add4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3add8"></a> `00c3add8` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00c3addc"></a> `00c3addc` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00c3ade0"></a> `00c3ade0` | `60 04 00 54` | b.eq 0x00c3ae6c | `CONDITIONAL_JUMP`
<a id="insn-00c3ade4"></a> `00c3ade4` | `f6 03 03 2a` | mov w22,w3 | `FALL_THROUGH`
<a id="insn-00c3ade8"></a> `00c3ade8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00c3adec"></a> `00c3adec` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00c3adf0"></a> `00c3adf0` | `c8 87 00 94` | bl 0x00c5cd10 | `UNCONDITIONAL_CALL`
<a id="insn-00c3adf4"></a> `00c3adf4` | `18 00 40 b9` | ldr w24,[x0] | `FALL_THROUGH`
<a id="insn-00c3adf8"></a> `00c3adf8` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00c3adfc"></a> `00c3adfc` | `e8 28 00 b0` | adrp x8,0x1157000 | `FALL_THROUGH`
<a id="insn-00c3ae00"></a> `00c3ae00` | `08 41 39 91` | add x8,x8,#0xe50 | `FALL_THROUGH`
<a id="insn-00c3ae04"></a> `00c3ae04` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00c3ae08"></a> `00c3ae08` | `f9 28 00 b0` | adrp x25,0x1157000 | `FALL_THROUGH`
<a id="insn-00c3ae0c"></a> `00c3ae0c` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00c3ae10"></a> `00c3ae10` | `28 04 00 36` | tbz w8,#0x0,0x00c3ae94 | `CONDITIONAL_JUMP`
<a id="insn-00c3ae14"></a> `00c3ae14` | `23 27 47 f9` | ldr x3,[x25, #0xe48] | `FALL_THROUGH`
<a id="insn-00c3ae18"></a> `00c3ae18` | `a1 63 00 91` | add x1,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00c3ae1c"></a> `00c3ae1c` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00c3ae20"></a> `00c3ae20` | `e2 03 16 2a` | mov w2,w22 | `FALL_THROUGH`
<a id="insn-00c3ae24"></a> `00c3ae24` | `df 9b 00 94` | bl 0x00c61da0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3ae28"></a> `00c3ae28` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00c3ae2c"></a> `00c3ae2c` | `88 01 00 34` | cbz w8,0x00c3ae5c | `CONDITIONAL_JUMP`
<a id="insn-00c3ae30"></a> `00c3ae30` | `a9 0f 40 f9` | ldr x9,[x29, #0x18] | `FALL_THROUGH`
<a id="insn-00c3ae34"></a> `00c3ae34` | `3f 01 14 eb` | cmp x9,x20 | `FALL_THROUGH`
<a id="insn-00c3ae38"></a> `00c3ae38` | `a1 01 00 54` | b.ne 0x00c3ae6c | `CONDITIONAL_JUMP`
<a id="insn-00c3ae3c"></a> `00c3ae3c` | `1f 89 00 71` | cmp w8,#0x22 | `FALL_THROUGH`
<a id="insn-00c3ae40"></a> `00c3ae40` | `c1 01 00 54` | b.ne 0x00c3ae78 | `CONDITIONAL_JUMP`
<a id="insn-00c3ae44"></a> `00c3ae44` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00c3ae48"></a> `00c3ae48` | `1f 00 00 f1` | cmp x0,#0x0 | `FALL_THROUGH`
<a id="insn-00c3ae4c"></a> `00c3ae4c` | `09 00 f0 92` | mov x9,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00c3ae50"></a> `00c3ae50` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-00c3ae54"></a> `00c3ae54` | `20 c1 89 da` | cinv x0,x9,le | `FALL_THROUGH`
<a id="insn-00c3ae58"></a> `00c3ae58` | `08 00 00 14` | b 0x00c3ae78 | `UNCONDITIONAL_JUMP`
<a id="insn-00c3ae5c"></a> `00c3ae5c` | `a8 0f 40 f9` | ldr x8,[x29, #0x18] | `FALL_THROUGH`
<a id="insn-00c3ae60"></a> `00c3ae60` | `b8 02 00 b9` | str w24,[x21] | `FALL_THROUGH`
<a id="insn-00c3ae64"></a> `00c3ae64` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00c3ae68"></a> `00c3ae68` | `80 00 00 54` | b.eq 0x00c3ae78 | `CONDITIONAL_JUMP`
<a id="insn-00c3ae6c"></a> `00c3ae6c` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00c3ae70"></a> `00c3ae70` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00c3ae74"></a> `00c3ae74` | `68 02 00 b9` | str w8,[x19] | `FALL_THROUGH`
<a id="insn-00c3ae78"></a> `00c3ae78` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3ae7c"></a> `00c3ae7c` | `f9 0b 40 f9` | ldr x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3ae80"></a> `00c3ae80` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3ae84"></a> `00c3ae84` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3ae88"></a> `00c3ae88` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00c3ae8c"></a> `00c3ae8c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3ae90"></a> `00c3ae90` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c3ae94"></a> `00c3ae94` | `e0 28 00 b0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00c3ae98"></a> `00c3ae98` | `00 40 39 91` | add x0,x0,#0xe50 | `FALL_THROUGH`
<a id="insn-00c3ae9c"></a> `00c3ae9c` | `01 87 00 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3aea0"></a> `00c3aea0` | `a0 fb ff 34` | cbz w0,0x00c3ae14 | `CONDITIONAL_JUMP`
<a id="insn-00c3aea4"></a> `00c3aea4` | `e1 b3 ff 90` | adrp x1,0x2b6000 | `FALL_THROUGH`
<a id="insn-00c3aea8"></a> `00c3aea8` | `21 30 3d 91` | add x1,x1,#0xf4c | `FALL_THROUGH`
<a id="insn-00c3aeac"></a> `00c3aeac` | `e0 f7 83 52` | mov w0,#0x1fbf | `FALL_THROUGH`
<a id="insn-00c3aeb0"></a> `00c3aeb0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00c3aeb4"></a> `00c3aeb4` | `ef 9b 00 94` | bl 0x00c61e70 | `UNCONDITIONAL_CALL`
<a id="insn-00c3aeb8"></a> `00c3aeb8` | `20 27 07 f9` | str x0,[x25, #0xe48] | `FALL_THROUGH`
<a id="insn-00c3aebc"></a> `00c3aebc` | `e0 28 00 b0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00c3aec0"></a> `00c3aec0` | `00 40 39 91` | add x0,x0,#0xe50 | `FALL_THROUGH`
<a id="insn-00c3aec4"></a> `00c3aec4` | `ff 86 00 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3aec8"></a> `00c3aec8` | `d3 ff ff 17` | b 0x00c3ae14 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00c3adbc`](#insn-00c3adbc) 範囲 `[['00c3adbc', '00c3ade3']]`
  - `CONDITIONAL_JUMP` [`00c3ade0`](#insn-00c3ade0) → [`00c3ae6c`](#insn-00c3ae6c)
  - `FALL_THROUGH` [`00c3ade0`](#insn-00c3ade0) → [`00c3ade4`](#insn-00c3ade4)
- ブロック [`00c3ade4`](#insn-00c3ade4) 範囲 `[['00c3ade4', '00c3ae13']]`
  - `CONDITIONAL_JUMP` [`00c3ae10`](#insn-00c3ae10) → [`00c3ae94`](#insn-00c3ae94)
  - `FALL_THROUGH` [`00c3ae10`](#insn-00c3ae10) → [`00c3ae14`](#insn-00c3ae14)
- ブロック [`00c3ae14`](#insn-00c3ae14) 範囲 `[['00c3ae14', '00c3ae2f']]`
  - `CONDITIONAL_JUMP` [`00c3ae2c`](#insn-00c3ae2c) → [`00c3ae5c`](#insn-00c3ae5c)
  - `FALL_THROUGH` [`00c3ae2c`](#insn-00c3ae2c) → [`00c3ae30`](#insn-00c3ae30)
- ブロック [`00c3ae30`](#insn-00c3ae30) 範囲 `[['00c3ae30', '00c3ae3b']]`
  - `CONDITIONAL_JUMP` [`00c3ae38`](#insn-00c3ae38) → [`00c3ae6c`](#insn-00c3ae6c)
  - `FALL_THROUGH` [`00c3ae38`](#insn-00c3ae38) → [`00c3ae3c`](#insn-00c3ae3c)
- ブロック [`00c3ae3c`](#insn-00c3ae3c) 範囲 `[['00c3ae3c', '00c3ae43']]`
  - `CONDITIONAL_JUMP` [`00c3ae40`](#insn-00c3ae40) → [`00c3ae78`](#insn-00c3ae78)
  - `FALL_THROUGH` [`00c3ae40`](#insn-00c3ae40) → [`00c3ae44`](#insn-00c3ae44)
- ブロック [`00c3ae44`](#insn-00c3ae44) 範囲 `[['00c3ae44', '00c3ae57']]`
  - `FALL_THROUGH` [`00c3ae54`](#insn-00c3ae54) → [`00c3ae58`](#insn-00c3ae58)
- ブロック [`00c3ae58`](#insn-00c3ae58) 範囲 `[['00c3ae58', '00c3ae5b']]`
  - `UNCONDITIONAL_JUMP` [`00c3ae58`](#insn-00c3ae58) → [`00c3ae78`](#insn-00c3ae78)
- ブロック [`00c3ae5c`](#insn-00c3ae5c) 範囲 `[['00c3ae5c', '00c3ae6b']]`
  - `CONDITIONAL_JUMP` [`00c3ae68`](#insn-00c3ae68) → [`00c3ae78`](#insn-00c3ae78)
  - `FALL_THROUGH` [`00c3ae68`](#insn-00c3ae68) → [`00c3ae6c`](#insn-00c3ae6c)
- ブロック [`00c3ae6c`](#insn-00c3ae6c) 範囲 `[['00c3ae6c', '00c3ae77']]`
  - `FALL_THROUGH` [`00c3ae74`](#insn-00c3ae74) → [`00c3ae78`](#insn-00c3ae78)
- ブロック [`00c3ae78`](#insn-00c3ae78) 範囲 `[['00c3ae78', '00c3ae93']]`
- ブロック [`00c3ae94`](#insn-00c3ae94) 範囲 `[['00c3ae94', '00c3aea3']]`
  - `CONDITIONAL_JUMP` [`00c3aea0`](#insn-00c3aea0) → [`00c3ae14`](#insn-00c3ae14)
  - `FALL_THROUGH` [`00c3aea0`](#insn-00c3aea0) → [`00c3aea4`](#insn-00c3aea4)
- ブロック [`00c3aea4`](#insn-00c3aea4) 範囲 `[['00c3aea4', '00c3aecb']]`
  - `UNCONDITIONAL_JUMP` [`00c3aec8`](#insn-00c3aec8) → [`00c3ae14`](#insn-00c3ae14)

## 命令位置別の参照

- [`00c3adc0`](#insn-00c3adc0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3adc4`](#insn-00c3adc4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3adc8`](#insn-00c3adc8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3adcc`](#insn-00c3adcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3add0`](#insn-00c3add0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ade0`](#insn-00c3ade0) → [`00c3ae6c`](#insn-00c3ae6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3adf0`](#insn-00c3adf0) → [`00c5cd10`](../00c5c/00c5cd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd10` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae0c`](#insn-00c3ae0c) → `01157e50`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c3ae10`](#insn-00c3ae10) → [`00c3ae94`](#insn-00c3ae94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae14`](#insn-00c3ae14) → `01157e48`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c3ae24`](#insn-00c3ae24) → [`00c61da0`](../00c61/00c61da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61da0` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae2c`](#insn-00c3ae2c) → [`00c3ae5c`](#insn-00c3ae5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae30`](#insn-00c3ae30) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae38`](#insn-00c3ae38) → [`00c3ae6c`](#insn-00c3ae6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae40`](#insn-00c3ae40) → [`00c3ae78`](#insn-00c3ae78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae58`](#insn-00c3ae58) → [`00c3ae78`](#insn-00c3ae78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae5c`](#insn-00c3ae5c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae68`](#insn-00c3ae68) → [`00c3ae78`](#insn-00c3ae78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae78`](#insn-00c3ae78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae7c`](#insn-00c3ae7c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae80`](#insn-00c3ae80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae84`](#insn-00c3ae84) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae88`](#insn-00c3ae88) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ae98`](#insn-00c3ae98) → `01157e50`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c3ae9c`](#insn-00c3ae9c) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`00c3aea0`](#insn-00c3aea0) → [`00c3ae14`](#insn-00c3ae14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3aea8`](#insn-00c3aea8) → `002b6f4c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3aeb4`](#insn-00c3aeb4) → [`00c61e70`](../00c61/00c61e70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e70` · 推定シンボル `None` · 推定型 `None`
- [`00c3aeb8`](#insn-00c3aeb8) → `01157e48`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c3aec0`](#insn-00c3aec0) → `01157e50`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c3aec4`](#insn-00c3aec4) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`00c3aec8`](#insn-00c3aec8) → [`00c3ae14`](#insn-00c3ae14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3adc0`](#insn-00c3adc0)

~~~json
{
  "source": "00c3adc0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3adc4`](#insn-00c3adc4)

~~~json
{
  "source": "00c3adc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3adc8`](#insn-00c3adc8)

~~~json
{
  "source": "00c3adc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3adcc`](#insn-00c3adcc)

~~~json
{
  "source": "00c3adcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3add0`](#insn-00c3add0)

~~~json
{
  "source": "00c3add0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ade0`](#insn-00c3ade0)

~~~json
{
  "source": "00c3ade0",
  "target": "00c3ae6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3adf0`](#insn-00c3adf0)

~~~json
{
  "source": "00c3adf0",
  "target": "00c5cd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3ae0c`](#insn-00c3ae0c)

~~~json
{
  "source": "00c3ae0c",
  "target": "01157e50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157e50",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3ae10`](#insn-00c3ae10)

~~~json
{
  "source": "00c3ae10",
  "target": "00c3ae94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae14`](#insn-00c3ae14)

~~~json
{
  "source": "00c3ae14",
  "target": "01157e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3ae24`](#insn-00c3ae24)

~~~json
{
  "source": "00c3ae24",
  "target": "00c61da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3ae2c`](#insn-00c3ae2c)

~~~json
{
  "source": "00c3ae2c",
  "target": "00c3ae5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae30`](#insn-00c3ae30)

~~~json
{
  "source": "00c3ae30",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae38`](#insn-00c3ae38)

~~~json
{
  "source": "00c3ae38",
  "target": "00c3ae6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae40`](#insn-00c3ae40)

~~~json
{
  "source": "00c3ae40",
  "target": "00c3ae78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae58`](#insn-00c3ae58)

~~~json
{
  "source": "00c3ae58",
  "target": "00c3ae78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae5c`](#insn-00c3ae5c)

~~~json
{
  "source": "00c3ae5c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae68`](#insn-00c3ae68)

~~~json
{
  "source": "00c3ae68",
  "target": "00c3ae78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae78`](#insn-00c3ae78)

~~~json
{
  "source": "00c3ae78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae7c`](#insn-00c3ae7c)

~~~json
{
  "source": "00c3ae7c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae80`](#insn-00c3ae80)

~~~json
{
  "source": "00c3ae80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae84`](#insn-00c3ae84)

~~~json
{
  "source": "00c3ae84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae88`](#insn-00c3ae88)

~~~json
{
  "source": "00c3ae88",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ae98`](#insn-00c3ae98)

~~~json
{
  "source": "00c3ae98",
  "target": "01157e50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157e50",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3ae9c`](#insn-00c3ae9c)

~~~json
{
  "source": "00c3ae9c",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3aea0`](#insn-00c3aea0)

~~~json
{
  "source": "00c3aea0",
  "target": "00c3ae14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3aea8`](#insn-00c3aea8)

~~~json
{
  "source": "00c3aea8",
  "target": "002b6f4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3aeb4`](#insn-00c3aeb4)

~~~json
{
  "source": "00c3aeb4",
  "target": "00c61e70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3aeb8`](#insn-00c3aeb8)

~~~json
{
  "source": "00c3aeb8",
  "target": "01157e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3aec0`](#insn-00c3aec0)

~~~json
{
  "source": "00c3aec0",
  "target": "01157e50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157e50",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3aec4`](#insn-00c3aec4)

~~~json
{
  "source": "00c3aec4",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3aec8`](#insn-00c3aec8)

~~~json
{
  "source": "00c3aec8",
  "target": "00c3ae14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

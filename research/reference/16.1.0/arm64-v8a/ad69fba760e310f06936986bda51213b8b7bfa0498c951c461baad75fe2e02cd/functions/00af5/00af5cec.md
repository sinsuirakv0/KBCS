# 00af5cec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0132.md#review-cdbe8a2ab4d29a0a8abf3dc7fcef8320)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af5cec",
  "name": "FUN_00af5cec",
  "size": 240,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "48511e6d93a971eb423c523c3b55265de3dfa6e7e32cc14aeb9c344eabb2a642",
  "source_text_sha256": "48511e6d93a971eb423c523c3b55265de3dfa6e7e32cc14aeb9c344eabb2a642",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af5cec",
        "00af5ddb"
      ]
    ],
    "bytes_sha256": "3497843ffd688be03d2314ab4dfe8a52ac37baff3778cdc1ffa3d76d5b789936",
    "instruction_count": 60,
    "instruction_bytes": 240,
    "body_bytes": 240,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [00854db4](../00854/00854db4.md)
- [008bccc4](../008bc/008bccc4.md)
- [00ad4a54](../00ad4/00ad4a54.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1033 bytes

~~~c

void FUN_00af5cec(undefined8 param_1,undefined8 *param_2,int *param_3,int *param_4)

{
  int iVar1;
  int iVar2;
  undefined8 uVar3;
  long lVar4;
  undefined8 uVar5;
  
  iVar1 = *param_3;
  iVar2 = *param_4;
  if ((iVar1 == 2) && (iVar2 != -1)) {
    uVar5 = *param_2;
    uVar3 = FUN_0047d294();
    FUN_0047f374(uVar3,0xb,0);
    FUN_008bccc4(uVar5);
    return;
  }
  if ((iVar1 == 5) && (iVar2 != -1)) {
    if (iVar2 == 1) {
      lVar4 = FUN_00854db4();
      *(undefined1 *)(lVar4 + 0x33ac) = 1;
      lVar4 = FUN_00854db4();
      BYTE_ARRAY_0035cf15[lVar4 + 0x1c] = 1;
      lVar4 = FUN_00854db4();
      *(undefined4 *)(lVar4 + 0x33a0) = 3;
    }
    else if (iVar2 == 0) {
      lVar4 = FUN_00854db4();
      *(undefined1 *)(lVar4 + 0x33ac) = 0;
      lVar4 = FUN_00854db4();
      *(undefined1 *)(lVar4 + 0x33ad) = 1;
      FUN_00854db4();
      FUN_00ad4a54();
      return;
    }
  }
  else if ((iVar1 == 3) && (iVar2 != -1)) {
    uVar3 = FUN_0047d294();
    FUN_0047f374(uVar3,0xf,0);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af5cec"></a> `00af5cec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af5cf0"></a> `00af5cf0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af5cf4"></a> `00af5cf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af5cf8"></a> `00af5cf8` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-00af5cfc"></a> `00af5cfc` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-00af5d00"></a> `00af5d00` | `3f 09 00 71` | cmp w9,#0x2 | `FALL_THROUGH`
<a id="insn-00af5d04"></a> `00af5d04` | `81 01 00 54` | b.ne 0x00af5d34 | `CONDITIONAL_JUMP`
<a id="insn-00af5d08"></a> `00af5d08` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00af5d0c"></a> `00af5d0c` | `40 01 00 54` | b.eq 0x00af5d34 | `CONDITIONAL_JUMP`
<a id="insn-00af5d10"></a> `00af5d10` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-00af5d14"></a> `00af5d14` | `60 1d e6 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d18"></a> `00af5d18` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00af5d1c"></a> `00af5d1c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00af5d20"></a> `00af5d20` | `95 25 e6 97` | bl 0x0047f374 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d24"></a> `00af5d24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af5d28"></a> `00af5d28` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af5d2c"></a> `00af5d2c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af5d30"></a> `00af5d30` | `e5 1b f7 17` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-00af5d34"></a> `00af5d34` | `3f 15 00 71` | cmp w9,#0x5 | `FALL_THROUGH`
<a id="insn-00af5d38"></a> `00af5d38` | `21 02 00 54` | b.ne 0x00af5d7c | `CONDITIONAL_JUMP`
<a id="insn-00af5d3c"></a> `00af5d3c` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00af5d40"></a> `00af5d40` | `e0 01 00 54` | b.eq 0x00af5d7c | `CONDITIONAL_JUMP`
<a id="insn-00af5d44"></a> `00af5d44` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-00af5d48"></a> `00af5d48` | `e0 02 00 54` | b.eq 0x00af5da4 | `CONDITIONAL_JUMP`
<a id="insn-00af5d4c"></a> `00af5d4c` | `28 04 00 35` | cbnz w8,0x00af5dd0 | `CONDITIONAL_JUMP`
<a id="insn-00af5d50"></a> `00af5d50` | `19 7c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d54"></a> `00af5d54` | `88 75 86 52` | mov w8,#0x33ac | `FALL_THROUGH`
<a id="insn-00af5d58"></a> `00af5d58` | `1f 68 28 38` | strb wzr,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00af5d5c"></a> `00af5d5c` | `16 7c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d60"></a> `00af5d60` | `a8 75 86 52` | mov w8,#0x33ad | `FALL_THROUGH`
<a id="insn-00af5d64"></a> `00af5d64` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00af5d68"></a> `00af5d68` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00af5d6c"></a> `00af5d6c` | `12 7c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d70"></a> `00af5d70` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af5d74"></a> `00af5d74` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af5d78"></a> `00af5d78` | `37 7b ff 17` | b 0x00ad4a54 | `CALL_TERMINATOR`
<a id="insn-00af5d7c"></a> `00af5d7c` | `3f 0d 00 71` | cmp w9,#0x3 | `FALL_THROUGH`
<a id="insn-00af5d80"></a> `00af5d80` | `81 02 00 54` | b.ne 0x00af5dd0 | `CONDITIONAL_JUMP`
<a id="insn-00af5d84"></a> `00af5d84` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00af5d88"></a> `00af5d88` | `40 02 00 54` | b.eq 0x00af5dd0 | `CONDITIONAL_JUMP`
<a id="insn-00af5d8c"></a> `00af5d8c` | `42 1d e6 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00af5d90"></a> `00af5d90` | `e1 01 80 52` | mov w1,#0xf | `FALL_THROUGH`
<a id="insn-00af5d94"></a> `00af5d94` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00af5d98"></a> `00af5d98` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af5d9c"></a> `00af5d9c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af5da0"></a> `00af5da0` | `75 25 e6 17` | b 0x0047f374 | `CALL_TERMINATOR`
<a id="insn-00af5da4"></a> `00af5da4` | `04 7c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5da8"></a> `00af5da8` | `88 75 86 52` | mov w8,#0x33ac | `FALL_THROUGH`
<a id="insn-00af5dac"></a> `00af5dac` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-00af5db0"></a> `00af5db0` | `13 68 28 38` | strb w19,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00af5db4"></a> `00af5db4` | `00 7c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5db8"></a> `00af5db8` | `28 e6 99 52` | mov w8,#0xcf31 | `FALL_THROUGH`
<a id="insn-00af5dbc"></a> `00af5dbc` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00af5dc0"></a> `00af5dc0` | `13 68 28 38` | strb w19,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00af5dc4"></a> `00af5dc4` | `fc 7b f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af5dc8"></a> `00af5dc8` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00af5dcc"></a> `00af5dcc` | `08 a0 33 b9` | str w8,[x0, #0x33a0] | `FALL_THROUGH`
<a id="insn-00af5dd0"></a> `00af5dd0` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af5dd4"></a> `00af5dd4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af5dd8"></a> `00af5dd8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af5cec`](#insn-00af5cec) 範囲 `[['00af5cec', '00af5d07']]`
  - `CONDITIONAL_JUMP` [`00af5d04`](#insn-00af5d04) → [`00af5d34`](#insn-00af5d34)
  - `FALL_THROUGH` [`00af5d04`](#insn-00af5d04) → [`00af5d08`](#insn-00af5d08)
- ブロック [`00af5d08`](#insn-00af5d08) 範囲 `[['00af5d08', '00af5d0f']]`
  - `CONDITIONAL_JUMP` [`00af5d0c`](#insn-00af5d0c) → [`00af5d34`](#insn-00af5d34)
  - `FALL_THROUGH` [`00af5d0c`](#insn-00af5d0c) → [`00af5d10`](#insn-00af5d10)
- ブロック [`00af5d10`](#insn-00af5d10) 範囲 `[['00af5d10', '00af5d33']]`
- ブロック [`00af5d34`](#insn-00af5d34) 範囲 `[['00af5d34', '00af5d3b']]`
  - `CONDITIONAL_JUMP` [`00af5d38`](#insn-00af5d38) → [`00af5d7c`](#insn-00af5d7c)
  - `FALL_THROUGH` [`00af5d38`](#insn-00af5d38) → [`00af5d3c`](#insn-00af5d3c)
- ブロック [`00af5d3c`](#insn-00af5d3c) 範囲 `[['00af5d3c', '00af5d43']]`
  - `CONDITIONAL_JUMP` [`00af5d40`](#insn-00af5d40) → [`00af5d7c`](#insn-00af5d7c)
  - `FALL_THROUGH` [`00af5d40`](#insn-00af5d40) → [`00af5d44`](#insn-00af5d44)
- ブロック [`00af5d44`](#insn-00af5d44) 範囲 `[['00af5d44', '00af5d4b']]`
  - `CONDITIONAL_JUMP` [`00af5d48`](#insn-00af5d48) → [`00af5da4`](#insn-00af5da4)
  - `FALL_THROUGH` [`00af5d48`](#insn-00af5d48) → [`00af5d4c`](#insn-00af5d4c)
- ブロック [`00af5d4c`](#insn-00af5d4c) 範囲 `[['00af5d4c', '00af5d4f']]`
  - `CONDITIONAL_JUMP` [`00af5d4c`](#insn-00af5d4c) → [`00af5dd0`](#insn-00af5dd0)
  - `FALL_THROUGH` [`00af5d4c`](#insn-00af5d4c) → [`00af5d50`](#insn-00af5d50)
- ブロック [`00af5d50`](#insn-00af5d50) 範囲 `[['00af5d50', '00af5d7b']]`
- ブロック [`00af5d7c`](#insn-00af5d7c) 範囲 `[['00af5d7c', '00af5d83']]`
  - `CONDITIONAL_JUMP` [`00af5d80`](#insn-00af5d80) → [`00af5dd0`](#insn-00af5dd0)
  - `FALL_THROUGH` [`00af5d80`](#insn-00af5d80) → [`00af5d84`](#insn-00af5d84)
- ブロック [`00af5d84`](#insn-00af5d84) 範囲 `[['00af5d84', '00af5d8b']]`
  - `CONDITIONAL_JUMP` [`00af5d88`](#insn-00af5d88) → [`00af5dd0`](#insn-00af5dd0)
  - `FALL_THROUGH` [`00af5d88`](#insn-00af5d88) → [`00af5d8c`](#insn-00af5d8c)
- ブロック [`00af5d8c`](#insn-00af5d8c) 範囲 `[['00af5d8c', '00af5da3']]`
- ブロック [`00af5da4`](#insn-00af5da4) 範囲 `[['00af5da4', '00af5dcf']]`
  - `FALL_THROUGH` [`00af5dcc`](#insn-00af5dcc) → [`00af5dd0`](#insn-00af5dd0)
- ブロック [`00af5dd0`](#insn-00af5dd0) 範囲 `[['00af5dd0', '00af5ddb']]`

## 命令位置別の参照

- [`00af5cec`](#insn-00af5cec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5cf0`](#insn-00af5cf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d04`](#insn-00af5d04) → [`00af5d34`](#insn-00af5d34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d0c`](#insn-00af5d0c) → [`00af5d34`](#insn-00af5d34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d14`](#insn-00af5d14) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00af5d20`](#insn-00af5d20) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`00af5d28`](#insn-00af5d28) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d2c`](#insn-00af5d2c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d30`](#insn-00af5d30) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`
- [`00af5d38`](#insn-00af5d38) → [`00af5d7c`](#insn-00af5d7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d40`](#insn-00af5d40) → [`00af5d7c`](#insn-00af5d7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d48`](#insn-00af5d48) → [`00af5da4`](#insn-00af5da4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d4c`](#insn-00af5d4c) → [`00af5dd0`](#insn-00af5dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d50`](#insn-00af5d50) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5d5c`](#insn-00af5d5c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5d6c`](#insn-00af5d6c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5d70`](#insn-00af5d70) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d74`](#insn-00af5d74) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d78`](#insn-00af5d78) → [`00ad4a54`](../00ad4/00ad4a54.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ad4a54` · 推定シンボル `None` · 推定型 `None`
- [`00af5d80`](#insn-00af5d80) → [`00af5dd0`](#insn-00af5dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d88`](#insn-00af5d88) → [`00af5dd0`](#insn-00af5dd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d8c`](#insn-00af5d8c) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00af5d98`](#insn-00af5d98) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5d9c`](#insn-00af5d9c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5da0`](#insn-00af5da0) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`00af5da4`](#insn-00af5da4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5db4`](#insn-00af5db4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5dc0`](#insn-00af5dc0) → `0035cf31`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00af5dc4`](#insn-00af5dc4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af5dd0`](#insn-00af5dd0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af5dd4`](#insn-00af5dd4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af5cec`](#insn-00af5cec)

~~~json
{
  "source": "00af5cec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5cf0`](#insn-00af5cf0)

~~~json
{
  "source": "00af5cf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d04`](#insn-00af5d04)

~~~json
{
  "source": "00af5d04",
  "target": "00af5d34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d0c`](#insn-00af5d0c)

~~~json
{
  "source": "00af5d0c",
  "target": "00af5d34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d14`](#insn-00af5d14)

~~~json
{
  "source": "00af5d14",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d20`](#insn-00af5d20)

~~~json
{
  "source": "00af5d20",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d28`](#insn-00af5d28)

~~~json
{
  "source": "00af5d28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d2c`](#insn-00af5d2c)

~~~json
{
  "source": "00af5d2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d30`](#insn-00af5d30)

~~~json
{
  "source": "00af5d30",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d38`](#insn-00af5d38)

~~~json
{
  "source": "00af5d38",
  "target": "00af5d7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d40`](#insn-00af5d40)

~~~json
{
  "source": "00af5d40",
  "target": "00af5d7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d48`](#insn-00af5d48)

~~~json
{
  "source": "00af5d48",
  "target": "00af5da4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d4c`](#insn-00af5d4c)

~~~json
{
  "source": "00af5d4c",
  "target": "00af5dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d50`](#insn-00af5d50)

~~~json
{
  "source": "00af5d50",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d5c`](#insn-00af5d5c)

~~~json
{
  "source": "00af5d5c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d6c`](#insn-00af5d6c)

~~~json
{
  "source": "00af5d6c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d70`](#insn-00af5d70)

~~~json
{
  "source": "00af5d70",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d74`](#insn-00af5d74)

~~~json
{
  "source": "00af5d74",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d78`](#insn-00af5d78)

~~~json
{
  "source": "00af5d78",
  "target": "00ad4a54",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d80`](#insn-00af5d80)

~~~json
{
  "source": "00af5d80",
  "target": "00af5dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d88`](#insn-00af5d88)

~~~json
{
  "source": "00af5d88",
  "target": "00af5dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d8c`](#insn-00af5d8c)

~~~json
{
  "source": "00af5d8c",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5d98`](#insn-00af5d98)

~~~json
{
  "source": "00af5d98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5d9c`](#insn-00af5d9c)

~~~json
{
  "source": "00af5d9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5da0`](#insn-00af5da0)

~~~json
{
  "source": "00af5da0",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5da4`](#insn-00af5da4)

~~~json
{
  "source": "00af5da4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5db4`](#insn-00af5db4)

~~~json
{
  "source": "00af5db4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5dc0`](#insn-00af5dc0)

~~~json
{
  "source": "00af5dc0",
  "target": "0035cf31",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035cf15",
  "offset": 28,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e50500c1d309302940495089e0a9d0c0a02fc0c1f50500e00d3d4d5dedd44",
  "capture_start": "0035cf15",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00af5dc4`](#insn-00af5dc4)

~~~json
{
  "source": "00af5dc4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af5dd0`](#insn-00af5dd0)

~~~json
{
  "source": "00af5dd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af5dd4`](#insn-00af5dd4)

~~~json
{
  "source": "00af5dd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

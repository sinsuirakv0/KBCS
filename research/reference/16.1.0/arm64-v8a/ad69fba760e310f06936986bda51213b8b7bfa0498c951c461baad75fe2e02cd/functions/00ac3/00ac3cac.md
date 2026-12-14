# 00ac3cac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ac0970`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac0/00ac0970.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-8320548ca0d18b97d98824946a2851e9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ac3cac",
  "name": "FUN_00ac3cac",
  "size": 236,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "89cf4678e029a4306b019379a5bb49e0a9d00c631508231598d6db2205c64558",
  "source_text_sha256": "89cf4678e029a4306b019379a5bb49e0a9d00c631508231598d6db2205c64558",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ac3cac",
        "00ac3d97"
      ]
    ],
    "bytes_sha256": "bde0e9135dbc71ef58283c58cdff3b41864806f2f4c29500c06f5047183ac63e",
    "instruction_count": 59,
    "instruction_bytes": 236,
    "body_bytes": 236,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00775df8](../00775/00775df8.md)
- [008186ec](../00818/008186ec.md)

## 呼び出し先

- [00444ed0](../00444/00444ed0.md)
- [00854db4](../00854/00854db4.md)
- [00b43060](../00b43/00b43060.md)

## 関連文字列（未確認候補）

~~~text
"map::at:  key not found"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1825 bytes

~~~c

bool FUN_00ac3cac(long *param_1)

{
  ulong uVar1;
  long lVar2;
  ulong uVar3;
  ulong uVar4;
  long *plVar5;
  long *plVar6;
  long *plVar7;
  
                    /* try { // try from 00ac3cb4 to 00bc3cd7 has its CatchHandler @ 00ac4644 */
  lVar2 = FUN_00854db4();
  uVar3 = FUN_00b43060(lVar2 + 0x2358,0x4c);
  if ((uVar3 & 1) != 0) {
                    /* try { // try from 00ac3cd8 to 00bc3dbf has its CatchHandler @ 00ac3b78 */
    if (*(char *)((long)param_1 + 0x6c) == '\0') {
      return true;
    }
    if (param_1[1] - *param_1 != 0) {
      uVar4 = param_1[1] - *param_1 >> 3;
      plVar5 = (long *)param_1[10];
      uVar3 = 0;
      plVar6 = plVar5;
      uVar1 = uVar4;
      if (uVar4 < 2) {
        uVar1 = 1;
      }
joined_r0x00ac3d18:
      for (; plVar6 != (long *)0x0; plVar6 = (long *)*plVar6) {
        if ((long)*(int *)((long)plVar6 + 0x1c) <= (long)uVar3) {
          plVar7 = plVar5;
          if ((long)uVar3 <= (long)*(int *)((long)plVar6 + 0x1c)) {
            do {
              if ((long)uVar3 < (long)*(int *)((long)plVar7 + 0x1c)) {
                plVar7 = (long *)*plVar7;
              }
              else {
                if ((long)uVar3 <= (long)*(int *)((long)plVar7 + 0x1c)) goto LAB_00ac3d00;
                plVar7 = (long *)plVar7[1];
              }
              if (plVar7 == (long *)0x0) {
                    /* WARNING: Subroutine does not return */
                FUN_00444ed0("map::at:  key not found");
              }
            } while( true );
          }
          plVar6 = plVar6 + 1;
        }
      }
      goto LAB_00ac3d0c;
    }
  }
  return false;
LAB_00ac3d00:
  if ((int)plVar7[4] == 1) {
    return true;
  }
LAB_00ac3d0c:
  uVar3 = uVar3 + 1;
  plVar6 = plVar5;
  if (uVar3 == uVar1) {
    return uVar3 < uVar4;
  }
  goto joined_r0x00ac3d18;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ac3cac"></a> `00ac3cac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00ac3cb0"></a> `00ac3cb0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac3cb4"></a> `00ac3cb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ac3cb8"></a> `00ac3cb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ac3cbc"></a> `00ac3cbc` | `3e 44 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00ac3cc0"></a> `00ac3cc0` | `08 6b 84 52` | mov w8,#0x2358 | `FALL_THROUGH`
<a id="insn-00ac3cc4"></a> `00ac3cc4` | `81 09 80 52` | mov w1,#0x4c | `FALL_THROUGH`
<a id="insn-00ac3cc8"></a> `00ac3cc8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00ac3ccc"></a> `00ac3ccc` | `e5 fc 01 94` | bl 0x00b43060 | `UNCONDITIONAL_CALL`
<a id="insn-00ac3cd0"></a> `00ac3cd0` | `20 05 00 36` | tbz w0,#0x0,0x00ac3d74 | `CONDITIONAL_JUMP`
<a id="insn-00ac3cd4"></a> `00ac3cd4` | `68 b2 41 39` | ldrb w8,[x19, #0x6c] | `FALL_THROUGH`
<a id="insn-00ac3cd8"></a> `00ac3cd8` | `28 05 00 34` | cbz w8,0x00ac3d7c | `CONDITIONAL_JUMP`
<a id="insn-00ac3cdc"></a> `00ac3cdc` | `69 22 40 a9` | ldp x9,x8,[x19] | `FALL_THROUGH`
<a id="insn-00ac3ce0"></a> `00ac3ce0` | `09 01 09 eb` | subs x9,x8,x9 | `FALL_THROUGH`
<a id="insn-00ac3ce4"></a> `00ac3ce4` | `80 04 00 54` | b.eq 0x00ac3d74 | `CONDITIONAL_JUMP`
<a id="insn-00ac3ce8"></a> `00ac3ce8` | `29 fd 43 93` | asr x9,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00ac3cec"></a> `00ac3cec` | `6a 2a 40 f9` | ldr x10,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00ac3cf0"></a> `00ac3cf0` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00ac3cf4"></a> `00ac3cf4` | `3f 05 00 f1` | cmp x9,#0x1 | `FALL_THROUGH`
<a id="insn-00ac3cf8"></a> `00ac3cf8` | `2b 85 9f 9a` | csinc x11,x9,xzr,hi | `FALL_THROUGH`
<a id="insn-00ac3cfc"></a> `00ac3cfc` | `07 00 00 14` | b 0x00ac3d18 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac3d00"></a> `00ac3d00` | `8c 21 40 b9` | ldr w12,[x12, #0x20] | `FALL_THROUGH`
<a id="insn-00ac3d04"></a> `00ac3d04` | `9f 05 00 71` | cmp w12,#0x1 | `FALL_THROUGH`
<a id="insn-00ac3d08"></a> `00ac3d08` | `a0 03 00 54` | b.eq 0x00ac3d7c | `CONDITIONAL_JUMP`
<a id="insn-00ac3d0c"></a> `00ac3d0c` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ac3d10"></a> `00ac3d10` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00ac3d14"></a> `00ac3d14` | `80 03 00 54` | b.eq 0x00ac3d84 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d18"></a> `00ac3d18` | `aa ff ff b4` | cbz x10,0x00ac3d0c | `CONDITIONAL_JUMP`
<a id="insn-00ac3d1c"></a> `00ac3d1c` | `ec 03 0a aa` | mov x12,x10 | `FALL_THROUGH`
<a id="insn-00ac3d20"></a> `00ac3d20` | `04 00 00 14` | b 0x00ac3d30 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac3d24"></a> `00ac3d24` | `8c 21 00 91` | add x12,x12,#0x8 | `FALL_THROUGH`
<a id="insn-00ac3d28"></a> `00ac3d28` | `8c 01 40 f9` | ldr x12,[x12] | `FALL_THROUGH`
<a id="insn-00ac3d2c"></a> `00ac3d2c` | `0c ff ff b4` | cbz x12,0x00ac3d0c | `CONDITIONAL_JUMP`
<a id="insn-00ac3d30"></a> `00ac3d30` | `8d 1d 80 b9` | ldrsw x13,[x12, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac3d34"></a> `00ac3d34` | `1f 01 0d eb` | cmp x8,x13 | `FALL_THROUGH`
<a id="insn-00ac3d38"></a> `00ac3d38` | `8b ff ff 54` | b.lt 0x00ac3d28 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d3c"></a> `00ac3d3c` | `4c ff ff 54` | b.gt 0x00ac3d24 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d40"></a> `00ac3d40` | `ec 03 0a aa` | mov x12,x10 | `FALL_THROUGH`
<a id="insn-00ac3d44"></a> `00ac3d44` | `03 00 00 14` | b 0x00ac3d50 | `UNCONDITIONAL_JUMP`
<a id="insn-00ac3d48"></a> `00ac3d48` | `8c 01 40 f9` | ldr x12,[x12] | `FALL_THROUGH`
<a id="insn-00ac3d4c"></a> `00ac3d4c` | `ec 00 00 b4` | cbz x12,0x00ac3d68 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d50"></a> `00ac3d50` | `8d 1d 80 b9` | ldrsw x13,[x12, #0x1c] | `FALL_THROUGH`
<a id="insn-00ac3d54"></a> `00ac3d54` | `1f 01 0d eb` | cmp x8,x13 | `FALL_THROUGH`
<a id="insn-00ac3d58"></a> `00ac3d58` | `8b ff ff 54` | b.lt 0x00ac3d48 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d5c"></a> `00ac3d5c` | `2d fd ff 54` | b.le 0x00ac3d00 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d60"></a> `00ac3d60` | `8c 05 40 f9` | ldr x12,[x12, #0x8] | `FALL_THROUGH`
<a id="insn-00ac3d64"></a> `00ac3d64` | `6c ff ff b5` | cbnz x12,0x00ac3d50 | `CONDITIONAL_JUMP`
<a id="insn-00ac3d68"></a> `00ac3d68` | `e0 be ff b0` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00ac3d6c"></a> `00ac3d6c` | `00 c0 38 91` | add x0,x0,#0xe30 | `FALL_THROUGH`
<a id="insn-00ac3d70"></a> `00ac3d70` | `58 04 e6 97` | bl 0x00444ed0 | `CALL_TERMINATOR`
<a id="insn-00ac3d74"></a> `00ac3d74` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00ac3d78"></a> `00ac3d78` | `05 00 00 14` | b 0x00ac3d8c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac3d7c"></a> `00ac3d7c` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ac3d80"></a> `00ac3d80` | `03 00 00 14` | b 0x00ac3d8c | `UNCONDITIONAL_JUMP`
<a id="insn-00ac3d84"></a> `00ac3d84` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00ac3d88"></a> `00ac3d88` | `e0 97 9f 1a` | cset w0,hi | `FALL_THROUGH`
<a id="insn-00ac3d8c"></a> `00ac3d8c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ac3d90"></a> `00ac3d90` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00ac3d94"></a> `00ac3d94` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ac3cac`](#insn-00ac3cac) 範囲 `[['00ac3cac', '00ac3cb3']]`
  - `FALL_THROUGH` [`00ac3cb0`](#insn-00ac3cb0) → [`00ac3cb4`](#insn-00ac3cb4)
- ブロック [`00ac3cb4`](#insn-00ac3cb4) 範囲 `[['00ac3cb4', '00ac3cd3']]`
  - `CONDITIONAL_JUMP` [`00ac3cd0`](#insn-00ac3cd0) → [`00ac3d74`](#insn-00ac3d74)
  - `FALL_THROUGH` [`00ac3cd0`](#insn-00ac3cd0) → [`00ac3cd4`](#insn-00ac3cd4)
- ブロック [`00ac3cd4`](#insn-00ac3cd4) 範囲 `[['00ac3cd4', '00ac3cd7']]`
  - `FALL_THROUGH` [`00ac3cd4`](#insn-00ac3cd4) → [`00ac3cd8`](#insn-00ac3cd8)
- ブロック [`00ac3cd8`](#insn-00ac3cd8) 範囲 `[['00ac3cd8', '00ac3cdb']]`
  - `CONDITIONAL_JUMP` [`00ac3cd8`](#insn-00ac3cd8) → [`00ac3d7c`](#insn-00ac3d7c)
  - `FALL_THROUGH` [`00ac3cd8`](#insn-00ac3cd8) → [`00ac3cdc`](#insn-00ac3cdc)
- ブロック [`00ac3cdc`](#insn-00ac3cdc) 範囲 `[['00ac3cdc', '00ac3ce7']]`
  - `CONDITIONAL_JUMP` [`00ac3ce4`](#insn-00ac3ce4) → [`00ac3d74`](#insn-00ac3d74)
  - `FALL_THROUGH` [`00ac3ce4`](#insn-00ac3ce4) → [`00ac3ce8`](#insn-00ac3ce8)
- ブロック [`00ac3ce8`](#insn-00ac3ce8) 範囲 `[['00ac3ce8', '00ac3cff']]`
  - `UNCONDITIONAL_JUMP` [`00ac3cfc`](#insn-00ac3cfc) → [`00ac3d18`](#insn-00ac3d18)
- ブロック [`00ac3d00`](#insn-00ac3d00) 範囲 `[['00ac3d00', '00ac3d0b']]`
  - `CONDITIONAL_JUMP` [`00ac3d08`](#insn-00ac3d08) → [`00ac3d7c`](#insn-00ac3d7c)
  - `FALL_THROUGH` [`00ac3d08`](#insn-00ac3d08) → [`00ac3d0c`](#insn-00ac3d0c)
- ブロック [`00ac3d0c`](#insn-00ac3d0c) 範囲 `[['00ac3d0c', '00ac3d17']]`
  - `CONDITIONAL_JUMP` [`00ac3d14`](#insn-00ac3d14) → [`00ac3d84`](#insn-00ac3d84)
  - `FALL_THROUGH` [`00ac3d14`](#insn-00ac3d14) → [`00ac3d18`](#insn-00ac3d18)
- ブロック [`00ac3d18`](#insn-00ac3d18) 範囲 `[['00ac3d18', '00ac3d1b']]`
  - `CONDITIONAL_JUMP` [`00ac3d18`](#insn-00ac3d18) → [`00ac3d0c`](#insn-00ac3d0c)
  - `FALL_THROUGH` [`00ac3d18`](#insn-00ac3d18) → [`00ac3d1c`](#insn-00ac3d1c)
- ブロック [`00ac3d1c`](#insn-00ac3d1c) 範囲 `[['00ac3d1c', '00ac3d23']]`
  - `UNCONDITIONAL_JUMP` [`00ac3d20`](#insn-00ac3d20) → [`00ac3d30`](#insn-00ac3d30)
- ブロック [`00ac3d24`](#insn-00ac3d24) 範囲 `[['00ac3d24', '00ac3d27']]`
  - `FALL_THROUGH` [`00ac3d24`](#insn-00ac3d24) → [`00ac3d28`](#insn-00ac3d28)
- ブロック [`00ac3d28`](#insn-00ac3d28) 範囲 `[['00ac3d28', '00ac3d2f']]`
  - `CONDITIONAL_JUMP` [`00ac3d2c`](#insn-00ac3d2c) → [`00ac3d0c`](#insn-00ac3d0c)
  - `FALL_THROUGH` [`00ac3d2c`](#insn-00ac3d2c) → [`00ac3d30`](#insn-00ac3d30)
- ブロック [`00ac3d30`](#insn-00ac3d30) 範囲 `[['00ac3d30', '00ac3d3b']]`
  - `CONDITIONAL_JUMP` [`00ac3d38`](#insn-00ac3d38) → [`00ac3d28`](#insn-00ac3d28)
  - `FALL_THROUGH` [`00ac3d38`](#insn-00ac3d38) → [`00ac3d3c`](#insn-00ac3d3c)
- ブロック [`00ac3d3c`](#insn-00ac3d3c) 範囲 `[['00ac3d3c', '00ac3d3f']]`
  - `CONDITIONAL_JUMP` [`00ac3d3c`](#insn-00ac3d3c) → [`00ac3d24`](#insn-00ac3d24)
  - `FALL_THROUGH` [`00ac3d3c`](#insn-00ac3d3c) → [`00ac3d40`](#insn-00ac3d40)
- ブロック [`00ac3d40`](#insn-00ac3d40) 範囲 `[['00ac3d40', '00ac3d47']]`
  - `UNCONDITIONAL_JUMP` [`00ac3d44`](#insn-00ac3d44) → [`00ac3d50`](#insn-00ac3d50)
- ブロック [`00ac3d48`](#insn-00ac3d48) 範囲 `[['00ac3d48', '00ac3d4f']]`
  - `CONDITIONAL_JUMP` [`00ac3d4c`](#insn-00ac3d4c) → [`00ac3d68`](#insn-00ac3d68)
  - `FALL_THROUGH` [`00ac3d4c`](#insn-00ac3d4c) → [`00ac3d50`](#insn-00ac3d50)
- ブロック [`00ac3d50`](#insn-00ac3d50) 範囲 `[['00ac3d50', '00ac3d5b']]`
  - `CONDITIONAL_JUMP` [`00ac3d58`](#insn-00ac3d58) → [`00ac3d48`](#insn-00ac3d48)
  - `FALL_THROUGH` [`00ac3d58`](#insn-00ac3d58) → [`00ac3d5c`](#insn-00ac3d5c)
- ブロック [`00ac3d5c`](#insn-00ac3d5c) 範囲 `[['00ac3d5c', '00ac3d5f']]`
  - `CONDITIONAL_JUMP` [`00ac3d5c`](#insn-00ac3d5c) → [`00ac3d00`](#insn-00ac3d00)
  - `FALL_THROUGH` [`00ac3d5c`](#insn-00ac3d5c) → [`00ac3d60`](#insn-00ac3d60)
- ブロック [`00ac3d60`](#insn-00ac3d60) 範囲 `[['00ac3d60', '00ac3d67']]`
  - `CONDITIONAL_JUMP` [`00ac3d64`](#insn-00ac3d64) → [`00ac3d50`](#insn-00ac3d50)
  - `FALL_THROUGH` [`00ac3d64`](#insn-00ac3d64) → [`00ac3d68`](#insn-00ac3d68)
- ブロック [`00ac3d68`](#insn-00ac3d68) 範囲 `[['00ac3d68', '00ac3d73']]`
- ブロック [`00ac3d74`](#insn-00ac3d74) 範囲 `[['00ac3d74', '00ac3d7b']]`
  - `UNCONDITIONAL_JUMP` [`00ac3d78`](#insn-00ac3d78) → [`00ac3d8c`](#insn-00ac3d8c)
- ブロック [`00ac3d7c`](#insn-00ac3d7c) 範囲 `[['00ac3d7c', '00ac3d83']]`
  - `UNCONDITIONAL_JUMP` [`00ac3d80`](#insn-00ac3d80) → [`00ac3d8c`](#insn-00ac3d8c)
- ブロック [`00ac3d84`](#insn-00ac3d84) 範囲 `[['00ac3d84', '00ac3d8b']]`
  - `FALL_THROUGH` [`00ac3d88`](#insn-00ac3d88) → [`00ac3d8c`](#insn-00ac3d8c)
- ブロック [`00ac3d8c`](#insn-00ac3d8c) 範囲 `[['00ac3d8c', '00ac3d97']]`

## 命令位置別の参照

- [`00ac3cac`](#insn-00ac3cac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3cb0`](#insn-00ac3cb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3cbc`](#insn-00ac3cbc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00ac3ccc`](#insn-00ac3ccc) → [`00b43060`](../00b43/00b43060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b43060` · 推定シンボル `None` · 推定型 `None`
- [`00ac3cd0`](#insn-00ac3cd0) → [`00ac3d74`](#insn-00ac3d74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3cd8`](#insn-00ac3cd8) → [`00ac3d7c`](#insn-00ac3d7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3ce4`](#insn-00ac3ce4) → [`00ac3d74`](#insn-00ac3d74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3cfc`](#insn-00ac3cfc) → [`00ac3d18`](#insn-00ac3d18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d08`](#insn-00ac3d08) → [`00ac3d7c`](#insn-00ac3d7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d14`](#insn-00ac3d14) → [`00ac3d84`](#insn-00ac3d84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d18`](#insn-00ac3d18) → [`00ac3d0c`](#insn-00ac3d0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d20`](#insn-00ac3d20) → [`00ac3d30`](#insn-00ac3d30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d2c`](#insn-00ac3d2c) → [`00ac3d0c`](#insn-00ac3d0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d38`](#insn-00ac3d38) → [`00ac3d28`](#insn-00ac3d28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d3c`](#insn-00ac3d3c) → [`00ac3d24`](#insn-00ac3d24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d44`](#insn-00ac3d44) → [`00ac3d50`](#insn-00ac3d50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d4c`](#insn-00ac3d4c) → [`00ac3d68`](#insn-00ac3d68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d58`](#insn-00ac3d58) → [`00ac3d48`](#insn-00ac3d48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d5c`](#insn-00ac3d5c) → [`00ac3d00`](#insn-00ac3d00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d64`](#insn-00ac3d64) → [`00ac3d50`](#insn-00ac3d50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d6c`](#insn-00ac3d6c) → `002a0e30`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00ac3d70`](#insn-00ac3d70) → [`00444ed0`](../00444/00444ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00444ed0` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d78`](#insn-00ac3d78) → [`00ac3d8c`](#insn-00ac3d8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d80`](#insn-00ac3d80) → [`00ac3d8c`](#insn-00ac3d8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d8c`](#insn-00ac3d8c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ac3d90`](#insn-00ac3d90) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ac3cac`](#insn-00ac3cac)

~~~json
{
  "source": "00ac3cac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3cb0`](#insn-00ac3cb0)

~~~json
{
  "source": "00ac3cb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3cbc`](#insn-00ac3cbc)

~~~json
{
  "source": "00ac3cbc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac3ccc`](#insn-00ac3ccc)

~~~json
{
  "source": "00ac3ccc",
  "target": "00b43060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac3cd0`](#insn-00ac3cd0)

~~~json
{
  "source": "00ac3cd0",
  "target": "00ac3d74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3cd8`](#insn-00ac3cd8)

~~~json
{
  "source": "00ac3cd8",
  "target": "00ac3d7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3ce4`](#insn-00ac3ce4)

~~~json
{
  "source": "00ac3ce4",
  "target": "00ac3d74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3cfc`](#insn-00ac3cfc)

~~~json
{
  "source": "00ac3cfc",
  "target": "00ac3d18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d08`](#insn-00ac3d08)

~~~json
{
  "source": "00ac3d08",
  "target": "00ac3d7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d14`](#insn-00ac3d14)

~~~json
{
  "source": "00ac3d14",
  "target": "00ac3d84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d18`](#insn-00ac3d18)

~~~json
{
  "source": "00ac3d18",
  "target": "00ac3d0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d20`](#insn-00ac3d20)

~~~json
{
  "source": "00ac3d20",
  "target": "00ac3d30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d2c`](#insn-00ac3d2c)

~~~json
{
  "source": "00ac3d2c",
  "target": "00ac3d0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d38`](#insn-00ac3d38)

~~~json
{
  "source": "00ac3d38",
  "target": "00ac3d28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d3c`](#insn-00ac3d3c)

~~~json
{
  "source": "00ac3d3c",
  "target": "00ac3d24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d44`](#insn-00ac3d44)

~~~json
{
  "source": "00ac3d44",
  "target": "00ac3d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d4c`](#insn-00ac3d4c)

~~~json
{
  "source": "00ac3d4c",
  "target": "00ac3d68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d58`](#insn-00ac3d58)

~~~json
{
  "source": "00ac3d58",
  "target": "00ac3d48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d5c`](#insn-00ac3d5c)

~~~json
{
  "source": "00ac3d5c",
  "target": "00ac3d00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d64`](#insn-00ac3d64)

~~~json
{
  "source": "00ac3d64",
  "target": "00ac3d50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d6c`](#insn-00ac3d6c)

~~~json
{
  "source": "00ac3d6c",
  "target": "002a0e30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0e30",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "6d61703a3a61743a20206b6579206e6f7420666f756e6400",
  "capture_start": "002a0e30",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ac3d70`](#insn-00ac3d70)

~~~json
{
  "source": "00ac3d70",
  "target": "00444ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ac3d78`](#insn-00ac3d78)

~~~json
{
  "source": "00ac3d78",
  "target": "00ac3d8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d80`](#insn-00ac3d80)

~~~json
{
  "source": "00ac3d80",
  "target": "00ac3d8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d8c`](#insn-00ac3d8c)

~~~json
{
  "source": "00ac3d8c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ac3d90`](#insn-00ac3d90)

~~~json
{
  "source": "00ac3d90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

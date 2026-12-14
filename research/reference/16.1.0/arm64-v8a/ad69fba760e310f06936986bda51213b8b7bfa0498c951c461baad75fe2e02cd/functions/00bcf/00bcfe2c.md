# 00bcfe2c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcc4f0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc4f0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-4a26d18c1080dc5a6d5e383608a12d73)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcfe2c",
  "name": "_ZN8firebase4auth4Auth23RemoveAuthStateListenerEPNS0_17AuthStateListenerE",
  "size": 272,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "79b382f6532fef9030a514e56e0f4d2d3f83a0ad1e5bb26993ffbfadff0c32b5",
  "source_text_sha256": "79b382f6532fef9030a514e56e0f4d2d3f83a0ad1e5bb26993ffbfadff0c32b5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcfe2c",
        "00bcff3b"
      ]
    ],
    "bytes_sha256": "2b0272ac0a07102fcdf04909cf7fe27c0b7b7184825800c10c659bc7a93911b2",
    "instruction_count": 68,
    "instruction_bytes": 272,
    "body_bytes": 272,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c626c0](../00c62/00c626c0.md)

## 呼び出し先

- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1656 bytes

~~~c

void _ZN8firebase4auth4Auth23RemoveAuthStateListenerEPNS0_17AuthStateListenerE
               (long *param_1,long param_2)

{
  long *plVar1;
  long *plVar2;
  long *plVar3;
  long lVar4;
  
  lVar4 = *param_1;
  if (lVar4 != 0) {
    _ZN8firebase5Mutex7AcquireEv(lVar4 + 0x268);
    plVar3 = *(long **)(lVar4 + 0x230);
    plVar2 = *(long **)(lVar4 + 0x238);
                    /* try { // try from 00bcfe64 to 00ccfeeb has its CatchHandler @ 00bcffd0 */
    if (plVar2 != plVar3) {
      if (*plVar3 != param_2) {
        do {
          if (plVar2 + -1 == plVar3) goto LAB_00bcfec0;
          plVar1 = plVar3 + 1;
          plVar3 = plVar3 + 1;
        } while (*plVar1 != param_2);
      }
      if (plVar3 != plVar2) {
        if (plVar2 + -1 != plVar3) {
          *plVar3 = plVar2[-1];
          plVar2 = *(long **)(lVar4 + 0x238);
        }
        *(long **)(lVar4 + 0x238) = plVar2 + -1;
      }
    }
LAB_00bcfec0:
    plVar3 = *(long **)(param_2 + 8);
    plVar2 = *(long **)(param_2 + 0x10);
    if (plVar2 != plVar3) {
      if ((long *)*plVar3 != param_1) {
        do {
          if (plVar2 + -1 == plVar3) goto LAB_00bcff24;
          plVar1 = plVar3 + 1;
                    /* try { // try from 00bcfeec to 00cd009f has its CatchHandler @ 00bcfd10 */
          plVar3 = plVar3 + 1;
        } while ((long *)*plVar1 != param_1);
      }
      if (plVar3 != plVar2) {
        if (plVar2 + -1 != plVar3) {
          *plVar3 = plVar2[-1];
          plVar2 = *(long **)(param_2 + 0x10);
        }
        *(long **)(param_2 + 0x10) = plVar2 + -1;
      }
    }
LAB_00bcff24:
    _ZN8firebase5Mutex7ReleaseEv(lVar4 + 0x268);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcfe2c"></a> `00bcfe2c` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bcfe30"></a> `00bcfe30` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcfe34"></a> `00bcfe34` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcfe38"></a> `00bcfe38` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bcfe3c"></a> `00bcfe3c` | `16 00 40 f9` | ldr x22,[x0] | `FALL_THROUGH`
<a id="insn-00bcfe40"></a> `00bcfe40` | `76 07 00 b4` | cbz x22,0x00bcff2c | `CONDITIONAL_JUMP`
<a id="insn-00bcfe44"></a> `00bcfe44` | `d4 a2 09 91` | add x20,x22,#0x268 | `FALL_THROUGH`
<a id="insn-00bcfe48"></a> `00bcfe48` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bcfe4c"></a> `00bcfe4c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcfe50"></a> `00bcfe50` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bcfe54"></a> `00bcfe54` | `ff 3d 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfe58"></a> `00bcfe58` | `c9 1a 41 f9` | ldr x9,[x22, #0x230] | `FALL_THROUGH`
<a id="insn-00bcfe5c"></a> `00bcfe5c` | `c8 1e 41 f9` | ldr x8,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00bcfe60"></a> `00bcfe60` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcfe64"></a> `00bcfe64` | `e0 02 00 54` | b.eq 0x00bcfec0 | `CONDITIONAL_JUMP`
<a id="insn-00bcfe68"></a> `00bcfe68` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00bcfe6c"></a> `00bcfe6c` | `5f 01 13 eb` | cmp x10,x19 | `FALL_THROUGH`
<a id="insn-00bcfe70"></a> `00bcfe70` | `40 01 00 54` | b.eq 0x00bcfe98 | `CONDITIONAL_JUMP`
<a id="insn-00bcfe74"></a> `00bcfe74` | `0a 21 00 d1` | sub x10,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfe78"></a> `00bcfe78` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00bcfe7c"></a> `00bcfe7c` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bcfe80"></a> `00bcfe80` | `00 02 00 54` | b.eq 0x00bcfec0 | `CONDITIONAL_JUMP`
<a id="insn-00bcfe84"></a> `00bcfe84` | `6c 05 40 f9` | ldr x12,[x11, #0x8] | `FALL_THROUGH`
<a id="insn-00bcfe88"></a> `00bcfe88` | `69 21 00 91` | add x9,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfe8c"></a> `00bcfe8c` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00bcfe90"></a> `00bcfe90` | `9f 01 13 eb` | cmp x12,x19 | `FALL_THROUGH`
<a id="insn-00bcfe94"></a> `00bcfe94` | `41 ff ff 54` | b.ne 0x00bcfe7c | `CONDITIONAL_JUMP`
<a id="insn-00bcfe98"></a> `00bcfe98` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bcfe9c"></a> `00bcfe9c` | `20 01 00 54` | b.eq 0x00bcfec0 | `CONDITIONAL_JUMP`
<a id="insn-00bcfea0"></a> `00bcfea0` | `0a 21 00 d1` | sub x10,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfea4"></a> `00bcfea4` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00bcfea8"></a> `00bcfea8` | `80 00 00 54` | b.eq 0x00bcfeb8 | `CONDITIONAL_JUMP`
<a id="insn-00bcfeac"></a> `00bcfeac` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bcfeb0"></a> `00bcfeb0` | `28 01 00 f9` | str x8,[x9] | `FALL_THROUGH`
<a id="insn-00bcfeb4"></a> `00bcfeb4` | `c8 1e 41 f9` | ldr x8,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00bcfeb8"></a> `00bcfeb8` | `08 21 00 d1` | sub x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfebc"></a> `00bcfebc` | `c8 1e 01 f9` | str x8,[x22, #0x238] | `FALL_THROUGH`
<a id="insn-00bcfec0"></a> `00bcfec0` | `69 a2 40 a9` | ldp x9,x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcfec4"></a> `00bcfec4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bcfec8"></a> `00bcfec8` | `e0 02 00 54` | b.eq 0x00bcff24 | `CONDITIONAL_JUMP`
<a id="insn-00bcfecc"></a> `00bcfecc` | `2a 01 40 f9` | ldr x10,[x9] | `FALL_THROUGH`
<a id="insn-00bcfed0"></a> `00bcfed0` | `5f 01 15 eb` | cmp x10,x21 | `FALL_THROUGH`
<a id="insn-00bcfed4"></a> `00bcfed4` | `40 01 00 54` | b.eq 0x00bcfefc | `CONDITIONAL_JUMP`
<a id="insn-00bcfed8"></a> `00bcfed8` | `0a 21 00 d1` | sub x10,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfedc"></a> `00bcfedc` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00bcfee0"></a> `00bcfee0` | `5f 01 0b eb` | cmp x10,x11 | `FALL_THROUGH`
<a id="insn-00bcfee4"></a> `00bcfee4` | `00 02 00 54` | b.eq 0x00bcff24 | `CONDITIONAL_JUMP`
<a id="insn-00bcfee8"></a> `00bcfee8` | `6c 05 40 f9` | ldr x12,[x11, #0x8] | `FALL_THROUGH`
<a id="insn-00bcfeec"></a> `00bcfeec` | `69 21 00 91` | add x9,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bcfef0"></a> `00bcfef0` | `eb 03 09 aa` | mov x11,x9 | `FALL_THROUGH`
<a id="insn-00bcfef4"></a> `00bcfef4` | `9f 01 15 eb` | cmp x12,x21 | `FALL_THROUGH`
<a id="insn-00bcfef8"></a> `00bcfef8` | `41 ff ff 54` | b.ne 0x00bcfee0 | `CONDITIONAL_JUMP`
<a id="insn-00bcfefc"></a> `00bcfefc` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bcff00"></a> `00bcff00` | `20 01 00 54` | b.eq 0x00bcff24 | `CONDITIONAL_JUMP`
<a id="insn-00bcff04"></a> `00bcff04` | `0a 21 00 d1` | sub x10,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcff08"></a> `00bcff08` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00bcff0c"></a> `00bcff0c` | `80 00 00 54` | b.eq 0x00bcff1c | `CONDITIONAL_JUMP`
<a id="insn-00bcff10"></a> `00bcff10` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bcff14"></a> `00bcff14` | `28 01 00 f9` | str x8,[x9] | `FALL_THROUGH`
<a id="insn-00bcff18"></a> `00bcff18` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bcff1c"></a> `00bcff1c` | `08 21 00 d1` | sub x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bcff20"></a> `00bcff20` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bcff24"></a> `00bcff24` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bcff28"></a> `00bcff28` | `ce 3d 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bcff2c"></a> `00bcff2c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcff30"></a> `00bcff30` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcff34"></a> `00bcff34` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bcff38"></a> `00bcff38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcfe2c`](#insn-00bcfe2c) 範囲 `[['00bcfe2c', '00bcfe43']]`
  - `CONDITIONAL_JUMP` [`00bcfe40`](#insn-00bcfe40) → [`00bcff2c`](#insn-00bcff2c)
  - `FALL_THROUGH` [`00bcfe40`](#insn-00bcfe40) → [`00bcfe44`](#insn-00bcfe44)
- ブロック [`00bcfe44`](#insn-00bcfe44) 範囲 `[['00bcfe44', '00bcfe63']]`
  - `FALL_THROUGH` [`00bcfe60`](#insn-00bcfe60) → [`00bcfe64`](#insn-00bcfe64)
- ブロック [`00bcfe64`](#insn-00bcfe64) 範囲 `[['00bcfe64', '00bcfe67']]`
  - `CONDITIONAL_JUMP` [`00bcfe64`](#insn-00bcfe64) → [`00bcfec0`](#insn-00bcfec0)
  - `FALL_THROUGH` [`00bcfe64`](#insn-00bcfe64) → [`00bcfe68`](#insn-00bcfe68)
- ブロック [`00bcfe68`](#insn-00bcfe68) 範囲 `[['00bcfe68', '00bcfe73']]`
  - `CONDITIONAL_JUMP` [`00bcfe70`](#insn-00bcfe70) → [`00bcfe98`](#insn-00bcfe98)
  - `FALL_THROUGH` [`00bcfe70`](#insn-00bcfe70) → [`00bcfe74`](#insn-00bcfe74)
- ブロック [`00bcfe74`](#insn-00bcfe74) 範囲 `[['00bcfe74', '00bcfe7b']]`
  - `FALL_THROUGH` [`00bcfe78`](#insn-00bcfe78) → [`00bcfe7c`](#insn-00bcfe7c)
- ブロック [`00bcfe7c`](#insn-00bcfe7c) 範囲 `[['00bcfe7c', '00bcfe83']]`
  - `CONDITIONAL_JUMP` [`00bcfe80`](#insn-00bcfe80) → [`00bcfec0`](#insn-00bcfec0)
  - `FALL_THROUGH` [`00bcfe80`](#insn-00bcfe80) → [`00bcfe84`](#insn-00bcfe84)
- ブロック [`00bcfe84`](#insn-00bcfe84) 範囲 `[['00bcfe84', '00bcfe97']]`
  - `CONDITIONAL_JUMP` [`00bcfe94`](#insn-00bcfe94) → [`00bcfe7c`](#insn-00bcfe7c)
  - `FALL_THROUGH` [`00bcfe94`](#insn-00bcfe94) → [`00bcfe98`](#insn-00bcfe98)
- ブロック [`00bcfe98`](#insn-00bcfe98) 範囲 `[['00bcfe98', '00bcfe9f']]`
  - `CONDITIONAL_JUMP` [`00bcfe9c`](#insn-00bcfe9c) → [`00bcfec0`](#insn-00bcfec0)
  - `FALL_THROUGH` [`00bcfe9c`](#insn-00bcfe9c) → [`00bcfea0`](#insn-00bcfea0)
- ブロック [`00bcfea0`](#insn-00bcfea0) 範囲 `[['00bcfea0', '00bcfeab']]`
  - `CONDITIONAL_JUMP` [`00bcfea8`](#insn-00bcfea8) → [`00bcfeb8`](#insn-00bcfeb8)
  - `FALL_THROUGH` [`00bcfea8`](#insn-00bcfea8) → [`00bcfeac`](#insn-00bcfeac)
- ブロック [`00bcfeac`](#insn-00bcfeac) 範囲 `[['00bcfeac', '00bcfeb7']]`
  - `FALL_THROUGH` [`00bcfeb4`](#insn-00bcfeb4) → [`00bcfeb8`](#insn-00bcfeb8)
- ブロック [`00bcfeb8`](#insn-00bcfeb8) 範囲 `[['00bcfeb8', '00bcfebf']]`
  - `FALL_THROUGH` [`00bcfebc`](#insn-00bcfebc) → [`00bcfec0`](#insn-00bcfec0)
- ブロック [`00bcfec0`](#insn-00bcfec0) 範囲 `[['00bcfec0', '00bcfecb']]`
  - `CONDITIONAL_JUMP` [`00bcfec8`](#insn-00bcfec8) → [`00bcff24`](#insn-00bcff24)
  - `FALL_THROUGH` [`00bcfec8`](#insn-00bcfec8) → [`00bcfecc`](#insn-00bcfecc)
- ブロック [`00bcfecc`](#insn-00bcfecc) 範囲 `[['00bcfecc', '00bcfed7']]`
  - `CONDITIONAL_JUMP` [`00bcfed4`](#insn-00bcfed4) → [`00bcfefc`](#insn-00bcfefc)
  - `FALL_THROUGH` [`00bcfed4`](#insn-00bcfed4) → [`00bcfed8`](#insn-00bcfed8)
- ブロック [`00bcfed8`](#insn-00bcfed8) 範囲 `[['00bcfed8', '00bcfedf']]`
  - `FALL_THROUGH` [`00bcfedc`](#insn-00bcfedc) → [`00bcfee0`](#insn-00bcfee0)
- ブロック [`00bcfee0`](#insn-00bcfee0) 範囲 `[['00bcfee0', '00bcfee7']]`
  - `CONDITIONAL_JUMP` [`00bcfee4`](#insn-00bcfee4) → [`00bcff24`](#insn-00bcff24)
  - `FALL_THROUGH` [`00bcfee4`](#insn-00bcfee4) → [`00bcfee8`](#insn-00bcfee8)
- ブロック [`00bcfee8`](#insn-00bcfee8) 範囲 `[['00bcfee8', '00bcfeeb']]`
  - `FALL_THROUGH` [`00bcfee8`](#insn-00bcfee8) → [`00bcfeec`](#insn-00bcfeec)
- ブロック [`00bcfeec`](#insn-00bcfeec) 範囲 `[['00bcfeec', '00bcfefb']]`
  - `CONDITIONAL_JUMP` [`00bcfef8`](#insn-00bcfef8) → [`00bcfee0`](#insn-00bcfee0)
  - `FALL_THROUGH` [`00bcfef8`](#insn-00bcfef8) → [`00bcfefc`](#insn-00bcfefc)
- ブロック [`00bcfefc`](#insn-00bcfefc) 範囲 `[['00bcfefc', '00bcff03']]`
  - `CONDITIONAL_JUMP` [`00bcff00`](#insn-00bcff00) → [`00bcff24`](#insn-00bcff24)
  - `FALL_THROUGH` [`00bcff00`](#insn-00bcff00) → [`00bcff04`](#insn-00bcff04)
- ブロック [`00bcff04`](#insn-00bcff04) 範囲 `[['00bcff04', '00bcff0f']]`
  - `CONDITIONAL_JUMP` [`00bcff0c`](#insn-00bcff0c) → [`00bcff1c`](#insn-00bcff1c)
  - `FALL_THROUGH` [`00bcff0c`](#insn-00bcff0c) → [`00bcff10`](#insn-00bcff10)
- ブロック [`00bcff10`](#insn-00bcff10) 範囲 `[['00bcff10', '00bcff1b']]`
  - `FALL_THROUGH` [`00bcff18`](#insn-00bcff18) → [`00bcff1c`](#insn-00bcff1c)
- ブロック [`00bcff1c`](#insn-00bcff1c) 範囲 `[['00bcff1c', '00bcff23']]`
  - `FALL_THROUGH` [`00bcff20`](#insn-00bcff20) → [`00bcff24`](#insn-00bcff24)
- ブロック [`00bcff24`](#insn-00bcff24) 範囲 `[['00bcff24', '00bcff2b']]`
  - `FALL_THROUGH` [`00bcff28`](#insn-00bcff28) → [`00bcff2c`](#insn-00bcff2c)
- ブロック [`00bcff2c`](#insn-00bcff2c) 範囲 `[['00bcff2c', '00bcff3b']]`

## 命令位置別の参照

- [`00bcfe2c`](#insn-00bcfe2c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe30`](#insn-00bcfe30) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe34`](#insn-00bcfe34) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe40`](#insn-00bcfe40) → [`00bcff2c`](#insn-00bcff2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe54`](#insn-00bcfe54) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe64`](#insn-00bcfe64) → [`00bcfec0`](#insn-00bcfec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe70`](#insn-00bcfe70) → [`00bcfe98`](#insn-00bcfe98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe80`](#insn-00bcfe80) → [`00bcfec0`](#insn-00bcfec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe94`](#insn-00bcfe94) → [`00bcfe7c`](#insn-00bcfe7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfe9c`](#insn-00bcfe9c) → [`00bcfec0`](#insn-00bcfec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfea8`](#insn-00bcfea8) → [`00bcfeb8`](#insn-00bcfeb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfec8`](#insn-00bcfec8) → [`00bcff24`](#insn-00bcff24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfed4`](#insn-00bcfed4) → [`00bcfefc`](#insn-00bcfefc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfee4`](#insn-00bcfee4) → [`00bcff24`](#insn-00bcff24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfef8`](#insn-00bcfef8) → [`00bcfee0`](#insn-00bcfee0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcff00`](#insn-00bcff00) → [`00bcff24`](#insn-00bcff24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcff0c`](#insn-00bcff0c) → [`00bcff1c`](#insn-00bcff1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcff28`](#insn-00bcff28) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bcff2c`](#insn-00bcff2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcff30`](#insn-00bcff30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcfe2c`](#insn-00bcfe2c)

~~~json
{
  "source": "00bcfe2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe30`](#insn-00bcfe30)

~~~json
{
  "source": "00bcfe30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe34`](#insn-00bcfe34)

~~~json
{
  "source": "00bcfe34",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe40`](#insn-00bcfe40)

~~~json
{
  "source": "00bcfe40",
  "target": "00bcff2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe54`](#insn-00bcfe54)

~~~json
{
  "source": "00bcfe54",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfe64`](#insn-00bcfe64)

~~~json
{
  "source": "00bcfe64",
  "target": "00bcfec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe70`](#insn-00bcfe70)

~~~json
{
  "source": "00bcfe70",
  "target": "00bcfe98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe80`](#insn-00bcfe80)

~~~json
{
  "source": "00bcfe80",
  "target": "00bcfec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe94`](#insn-00bcfe94)

~~~json
{
  "source": "00bcfe94",
  "target": "00bcfe7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfe9c`](#insn-00bcfe9c)

~~~json
{
  "source": "00bcfe9c",
  "target": "00bcfec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfea8`](#insn-00bcfea8)

~~~json
{
  "source": "00bcfea8",
  "target": "00bcfeb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfec8`](#insn-00bcfec8)

~~~json
{
  "source": "00bcfec8",
  "target": "00bcff24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfed4`](#insn-00bcfed4)

~~~json
{
  "source": "00bcfed4",
  "target": "00bcfefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfee4`](#insn-00bcfee4)

~~~json
{
  "source": "00bcfee4",
  "target": "00bcff24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfef8`](#insn-00bcfef8)

~~~json
{
  "source": "00bcfef8",
  "target": "00bcfee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcff00`](#insn-00bcff00)

~~~json
{
  "source": "00bcff00",
  "target": "00bcff24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcff0c`](#insn-00bcff0c)

~~~json
{
  "source": "00bcff0c",
  "target": "00bcff1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcff28`](#insn-00bcff28)

~~~json
{
  "source": "00bcff28",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcff2c`](#insn-00bcff2c)

~~~json
{
  "source": "00bcff2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcff30`](#insn-00bcff30)

~~~json
{
  "source": "00bcff30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

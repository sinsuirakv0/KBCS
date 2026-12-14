# 00bfadb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf747c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf747c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-56aab99bb6d26545305fa28f2cc96b72)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfadb8",
  "name": "_ZNSt6__ndk19to_stringEi",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "31ab32ebfa0ce72f444dde354736a2dcca922ddb22f80c626ca39430b8222f9b",
  "source_text_sha256": "31ab32ebfa0ce72f444dde354736a2dcca922ddb22f80c626ca39430b8222f9b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfadb8",
        "00bfaedf"
      ]
    ],
    "bytes_sha256": "b9709ec5179329dd00950af6fd1659d2c10bfd26ce8c3b865d8ae31d12d3ffb7",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cba0](../00c5c/00c5cba0.md)

## 呼び出し先

- [0043dd04](../0043d/0043dd04.md)
- [00bfcea8](../00bfc/00bfcea8.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1353 bytes

~~~c

void _ZNSt6__ndk19to_stringEi(ulong *param_1,uint param_2)

{
  ulong uVar1;
  uint uVar2;
  undefined1 *puVar3;
  undefined1 *puVar4;
  ulong __n;
  undefined1 local_3c [11];
  undefined1 uStack_31;
  
  puVar3 = local_3c;
  puVar4 = &uStack_31;
  if ((int)param_2 < 0) {
    puVar3 = (undefined1 *)((ulong)puVar3 | 1);
    param_2 = -param_2;
    local_3c[0] = 0x2d;
  }
  if ((9 < (long)puVar4 - (long)puVar3) ||
     (uVar2 = (uint)((0x20 - (int)LZCOUNT(param_2 | 1)) * 0x4d1) >> 0xc,
     (long)(ulong)((uVar2 - (param_2 < *(uint *)(&DAT_00311dd0 + (ulong)uVar2 * 4))) + 1) <=
     (long)puVar4 - (long)puVar3)) {
    puVar4 = (undefined1 *)FUN_00bfcea8();
  }
  __n = (long)puVar4 - (long)local_3c;
  if (__n < 0xfffffffffffffff8) {
    if (__n < 0x17) {
      puVar3 = (undefined1 *)((long)param_1 + 1);
      *(char *)param_1 = (char)((int)__n << 1);
    }
    else {
      uVar1 = (__n & 0xfffffffffffffff8) + 8;
      if ((__n | 7) != 0x17) {
        uVar1 = __n | 7;
      }
      puVar3 = (undefined1 *)_Znwm(uVar1 + 1);
      param_1[1] = __n;
      param_1[2] = (ulong)puVar3;
      *param_1 = uVar1 + 1 | 1;
    }
    if (local_3c != puVar4) {
      memcpy(puVar3,local_3c,__n);
      puVar3 = puVar3 + __n;
    }
    *puVar3 = 0;
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0043dd04(param_1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfadb8"></a> `00bfadb8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfadbc"></a> `00bfadbc` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfadc0"></a> `00bfadc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfadc4"></a> `00bfadc4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfadc8"></a> `00bfadc8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfadcc"></a> `00bfadcc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfadd0"></a> `00bfadd0` | `e1 03 00 2a` | mov w1,w0 | `FALL_THROUGH`
<a id="insn-00bfadd4"></a> `00bfadd4` | `e0 13 00 91` | add x0,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00bfadd8"></a> `00bfadd8` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bfaddc"></a> `00bfaddc` | `14 2c 00 91` | add x20,x0,#0xb | `FALL_THROUGH`
<a id="insn-00bfade0"></a> `00bfade0` | `a1 00 f8 36` | tbz w1,#0x1f,0x00bfadf4 | `CONDITIONAL_JUMP`
<a id="insn-00bfade4"></a> `00bfade4` | `a8 05 80 52` | mov w8,#0x2d | `FALL_THROUGH`
<a id="insn-00bfade8"></a> `00bfade8` | `00 00 40 b2` | orr x0,x0,#0x1 | `FALL_THROUGH`
<a id="insn-00bfadec"></a> `00bfadec` | `e1 03 01 4b` | neg w1,w1 | `FALL_THROUGH`
<a id="insn-00bfadf0"></a> `00bfadf0` | `e8 13 00 39` | strb w8,[sp, #0x4] | `FALL_THROUGH`
<a id="insn-00bfadf4"></a> `00bfadf4` | `88 02 00 cb` | sub x8,x20,x0 | `FALL_THROUGH`
<a id="insn-00bfadf8"></a> `00bfadf8` | `1f 25 00 f1` | cmp x8,#0x9 | `FALL_THROUGH`
<a id="insn-00bfadfc"></a> `00bfadfc` | `2c 02 00 54` | b.gt 0x00bfae40 | `CONDITIONAL_JUMP`
<a id="insn-00bfae00"></a> `00bfae00` | `29 00 00 32` | orr w9,w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae04"></a> `00bfae04` | `0a 04 80 52` | mov w10,#0x20 | `FALL_THROUGH`
<a id="insn-00bfae08"></a> `00bfae08` | `29 11 c0 5a` | clz w9,w9 | `FALL_THROUGH`
<a id="insn-00bfae0c"></a> `00bfae0c` | `49 01 09 4b` | sub w9,w10,w9 | `FALL_THROUGH`
<a id="insn-00bfae10"></a> `00bfae10` | `2a 9a 80 52` | mov w10,#0x4d1 | `FALL_THROUGH`
<a id="insn-00bfae14"></a> `00bfae14` | `29 7d 0a 1b` | mul w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfae18"></a> `00bfae18` | `aa b8 ff f0` | adrp x10,0x311000 | `FALL_THROUGH`
<a id="insn-00bfae1c"></a> `00bfae1c` | `4a 41 37 91` | add x10,x10,#0xdd0 | `FALL_THROUGH`
<a id="insn-00bfae20"></a> `00bfae20` | `29 7d 0c 53` | lsr w9,w9,#0xc | `FALL_THROUGH`
<a id="insn-00bfae24"></a> `00bfae24` | `4a 59 69 b8` | ldr w10,[x10, w9, UXTW #0x2] | `FALL_THROUGH`
<a id="insn-00bfae28"></a> `00bfae28` | `5f 01 01 6b` | cmp w10,w1 | `FALL_THROUGH`
<a id="insn-00bfae2c"></a> `00bfae2c` | `ea 97 9f 1a` | cset w10,hi | `FALL_THROUGH`
<a id="insn-00bfae30"></a> `00bfae30` | `29 01 0a 4b` | sub w9,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfae34"></a> `00bfae34` | `29 05 00 11` | add w9,w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae38"></a> `00bfae38` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bfae3c"></a> `00bfae3c` | `6b 00 00 54` | b.lt 0x00bfae48 | `CONDITIONAL_JUMP`
<a id="insn-00bfae40"></a> `00bfae40` | `1a 08 00 94` | bl 0x00bfcea8 | `UNCONDITIONAL_CALL`
<a id="insn-00bfae44"></a> `00bfae44` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfae48"></a> `00bfae48` | `e8 13 00 91` | add x8,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00bfae4c"></a> `00bfae4c` | `95 02 08 cb` | sub x21,x20,x8 | `FALL_THROUGH`
<a id="insn-00bfae50"></a> `00bfae50` | `bf 22 00 b1` | cmn x21,#0x8 | `FALL_THROUGH`
<a id="insn-00bfae54"></a> `00bfae54` | `22 04 00 54` | b.cs 0x00bfaed8 | `CONDITIONAL_JUMP`
<a id="insn-00bfae58"></a> `00bfae58` | `bf 5a 00 f1` | cmp x21,#0x16 | `FALL_THROUGH`
<a id="insn-00bfae5c"></a> `00bfae5c` | `88 00 00 54` | b.hi 0x00bfae6c | `CONDITIONAL_JUMP`
<a id="insn-00bfae60"></a> `00bfae60` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae64"></a> `00bfae64` | `68 16 00 38` | strb w8,[x19], #0x1 | `FALL_THROUGH`
<a id="insn-00bfae68"></a> `00bfae68` | `0d 00 00 14` | b 0x00bfae9c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfae6c"></a> `00bfae6c` | `a8 f2 7d 92` | and x8,x21,#-0x8 | `FALL_THROUGH`
<a id="insn-00bfae70"></a> `00bfae70` | `a9 0a 40 b2` | orr x9,x21,#0x7 | `FALL_THROUGH`
<a id="insn-00bfae74"></a> `00bfae74` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfae78"></a> `00bfae78` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bfae7c"></a> `00bfae7c` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bfae80"></a> `00bfae80` | `16 05 00 91` | add x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae84"></a> `00bfae84` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bfae88"></a> `00bfae88` | `16 87 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfae8c"></a> `00bfae8c` | `c8 02 40 b2` | orr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00bfae90"></a> `00bfae90` | `75 82 00 a9` | stp x21,x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfae94"></a> `00bfae94` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfae98"></a> `00bfae98` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfae9c"></a> `00bfae9c` | `e8 13 00 91` | add x8,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00bfaea0"></a> `00bfaea0` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00bfaea4"></a> `00bfaea4` | `c0 00 00 54` | b.eq 0x00bfaebc | `CONDITIONAL_JUMP`
<a id="insn-00bfaea8"></a> `00bfaea8` | `e1 13 00 91` | add x1,sp,#0x4 | `FALL_THROUGH`
<a id="insn-00bfaeac"></a> `00bfaeac` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaeb0"></a> `00bfaeb0` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bfaeb4"></a> `00bfaeb4` | `67 87 01 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaeb8"></a> `00bfaeb8` | `73 02 15 8b` | add x19,x19,x21 | `FALL_THROUGH`
<a id="insn-00bfaebc"></a> `00bfaebc` | `7f 02 00 39` | strb wzr,[x19] | `FALL_THROUGH`
<a id="insn-00bfaec0"></a> `00bfaec0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfaec4"></a> `00bfaec4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfaec8"></a> `00bfaec8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaecc"></a> `00bfaecc` | `ff 03 01 91` | add sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfaed0"></a> `00bfaed0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaed4"></a> `00bfaed4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfaed8"></a> `00bfaed8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfaedc"></a> `00bfaedc` | `8a 0b e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfadb8`](#insn-00bfadb8) 範囲 `[['00bfadb8', '00bfade3']]`
  - `CONDITIONAL_JUMP` [`00bfade0`](#insn-00bfade0) → [`00bfadf4`](#insn-00bfadf4)
  - `FALL_THROUGH` [`00bfade0`](#insn-00bfade0) → [`00bfade4`](#insn-00bfade4)
- ブロック [`00bfade4`](#insn-00bfade4) 範囲 `[['00bfade4', '00bfadf3']]`
  - `FALL_THROUGH` [`00bfadf0`](#insn-00bfadf0) → [`00bfadf4`](#insn-00bfadf4)
- ブロック [`00bfadf4`](#insn-00bfadf4) 範囲 `[['00bfadf4', '00bfadff']]`
  - `CONDITIONAL_JUMP` [`00bfadfc`](#insn-00bfadfc) → [`00bfae40`](#insn-00bfae40)
  - `FALL_THROUGH` [`00bfadfc`](#insn-00bfadfc) → [`00bfae00`](#insn-00bfae00)
- ブロック [`00bfae00`](#insn-00bfae00) 範囲 `[['00bfae00', '00bfae3f']]`
  - `CONDITIONAL_JUMP` [`00bfae3c`](#insn-00bfae3c) → [`00bfae48`](#insn-00bfae48)
  - `FALL_THROUGH` [`00bfae3c`](#insn-00bfae3c) → [`00bfae40`](#insn-00bfae40)
- ブロック [`00bfae40`](#insn-00bfae40) 範囲 `[['00bfae40', '00bfae47']]`
  - `FALL_THROUGH` [`00bfae44`](#insn-00bfae44) → [`00bfae48`](#insn-00bfae48)
- ブロック [`00bfae48`](#insn-00bfae48) 範囲 `[['00bfae48', '00bfae57']]`
  - `CONDITIONAL_JUMP` [`00bfae54`](#insn-00bfae54) → [`00bfaed8`](#insn-00bfaed8)
  - `FALL_THROUGH` [`00bfae54`](#insn-00bfae54) → [`00bfae58`](#insn-00bfae58)
- ブロック [`00bfae58`](#insn-00bfae58) 範囲 `[['00bfae58', '00bfae5f']]`
  - `CONDITIONAL_JUMP` [`00bfae5c`](#insn-00bfae5c) → [`00bfae6c`](#insn-00bfae6c)
  - `FALL_THROUGH` [`00bfae5c`](#insn-00bfae5c) → [`00bfae60`](#insn-00bfae60)
- ブロック [`00bfae60`](#insn-00bfae60) 範囲 `[['00bfae60', '00bfae6b']]`
  - `UNCONDITIONAL_JUMP` [`00bfae68`](#insn-00bfae68) → [`00bfae9c`](#insn-00bfae9c)
- ブロック [`00bfae6c`](#insn-00bfae6c) 範囲 `[['00bfae6c', '00bfae9b']]`
  - `FALL_THROUGH` [`00bfae98`](#insn-00bfae98) → [`00bfae9c`](#insn-00bfae9c)
- ブロック [`00bfae9c`](#insn-00bfae9c) 範囲 `[['00bfae9c', '00bfaea7']]`
  - `CONDITIONAL_JUMP` [`00bfaea4`](#insn-00bfaea4) → [`00bfaebc`](#insn-00bfaebc)
  - `FALL_THROUGH` [`00bfaea4`](#insn-00bfaea4) → [`00bfaea8`](#insn-00bfaea8)
- ブロック [`00bfaea8`](#insn-00bfaea8) 範囲 `[['00bfaea8', '00bfaebb']]`
  - `FALL_THROUGH` [`00bfaeb8`](#insn-00bfaeb8) → [`00bfaebc`](#insn-00bfaebc)
- ブロック [`00bfaebc`](#insn-00bfaebc) 範囲 `[['00bfaebc', '00bfaed7']]`
- ブロック [`00bfaed8`](#insn-00bfaed8) 範囲 `[['00bfaed8', '00bfaedf']]`

## 命令位置別の参照

- [`00bfadc0`](#insn-00bfadc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadc4`](#insn-00bfadc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadc8`](#insn-00bfadc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfade0`](#insn-00bfade0) → [`00bfadf4`](#insn-00bfadf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadf0`](#insn-00bfadf0) → `Stack[-0x3c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadfc`](#insn-00bfadfc) → [`00bfae40`](#insn-00bfae40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae24`](#insn-00bfae24) → `00311dd0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae3c`](#insn-00bfae3c) → [`00bfae48`](#insn-00bfae48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae40`](#insn-00bfae40) → [`00bfcea8`](../00bfc/00bfcea8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfcea8` · 推定シンボル `None` · 推定型 `None`
- [`00bfae54`](#insn-00bfae54) → [`00bfaed8`](#insn-00bfaed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae5c`](#insn-00bfae5c) → [`00bfae6c`](#insn-00bfae6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae68`](#insn-00bfae68) → [`00bfae9c`](#insn-00bfae9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfae88`](#insn-00bfae88) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bfaea4`](#insn-00bfaea4) → [`00bfaebc`](#insn-00bfaebc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaeb4`](#insn-00bfaeb4) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bfaec0`](#insn-00bfaec0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaec4`](#insn-00bfaec4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaec8`](#insn-00bfaec8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaedc`](#insn-00bfaedc) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfadc0`](#insn-00bfadc0)

~~~json
{
  "source": "00bfadc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadc4`](#insn-00bfadc4)

~~~json
{
  "source": "00bfadc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadc8`](#insn-00bfadc8)

~~~json
{
  "source": "00bfadc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfade0`](#insn-00bfade0)

~~~json
{
  "source": "00bfade0",
  "target": "00bfadf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadf0`](#insn-00bfadf0)

~~~json
{
  "source": "00bfadf0",
  "target": "Stack[-0x3c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadfc`](#insn-00bfadfc)

~~~json
{
  "source": "00bfadfc",
  "target": "00bfae40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae24`](#insn-00bfae24)

~~~json
{
  "source": "00bfae24",
  "target": "00311dd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae3c`](#insn-00bfae3c)

~~~json
{
  "source": "00bfae3c",
  "target": "00bfae48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae40`](#insn-00bfae40)

~~~json
{
  "source": "00bfae40",
  "target": "00bfcea8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfae54`](#insn-00bfae54)

~~~json
{
  "source": "00bfae54",
  "target": "00bfaed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae5c`](#insn-00bfae5c)

~~~json
{
  "source": "00bfae5c",
  "target": "00bfae6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae68`](#insn-00bfae68)

~~~json
{
  "source": "00bfae68",
  "target": "00bfae9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfae88`](#insn-00bfae88)

~~~json
{
  "source": "00bfae88",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaea4`](#insn-00bfaea4)

~~~json
{
  "source": "00bfaea4",
  "target": "00bfaebc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaeb4`](#insn-00bfaeb4)

~~~json
{
  "source": "00bfaeb4",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaec0`](#insn-00bfaec0)

~~~json
{
  "source": "00bfaec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaec4`](#insn-00bfaec4)

~~~json
{
  "source": "00bfaec4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaec8`](#insn-00bfaec8)

~~~json
{
  "source": "00bfaec8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaedc`](#insn-00bfaedc)

~~~json
{
  "source": "00bfaedc",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

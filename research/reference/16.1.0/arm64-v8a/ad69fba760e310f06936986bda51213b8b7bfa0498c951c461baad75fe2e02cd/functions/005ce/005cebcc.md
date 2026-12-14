# 005cebcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0082.md#review-64f61dd1c86610eb4f03219c3b69d8bd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005cebcc",
  "name": "FUN_005cebcc",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "954b7e68953a024918e1e6a40091759dd21dbd1ed6fb66fe010f19c05412541b",
  "source_text_sha256": "954b7e68953a024918e1e6a40091759dd21dbd1ed6fb66fe010f19c05412541b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005cebcc",
        "005ceccb"
      ]
    ],
    "bytes_sha256": "3e768665b9720d54bbebce11f62e12609d110e9d2617fad31ab75c8f0e3b8aa1",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005dd764](../005dd/005dd764.md)
- [005de80c](../005de/005de80c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [008baa5c](../008ba/008baa5c.md)
- [008bb514](../008bb/008bb514.md)
- [008c6478](../008c6/008c6478.md)
- [008c6e24](../008c6/008c6e24.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1652 bytes

~~~c

void FUN_005cebcc(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  ulong uVar3;
  
  *(undefined1 *)(param_1 + 0x32f) = 0;
  lVar1 = FUN_00854db4();
                    /* try { // try from 005cebe8 to 006cec5b has its CatchHandler @ 005cebe8
                       catch() { ... } // from try @ 005cebe8 with catch @ 005cebe8
                       catch() { ... } // from try @ 005cecac with catch @ 005cebe8 */
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,1);
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,0);
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,2);
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,5);
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,7);
  FUN_008baa5c(uVar2,0);
                    /* try { // try from 005cec5c to 006cec6b has its CatchHandler @ 005cecd0 */
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,4);
                    /* try { // try from 005cec70 to 006cecab has its CatchHandler @ 005cecac */
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008bb514(lVar1 + 0x2f40,6);
  FUN_008baa5c(uVar2,0);
  lVar1 = FUN_00854db4();
  uVar3 = FUN_008c6e24(lVar1 + 0x478af0,7);
  if ((uVar3 & 1) != 0) {
    lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 005cec70 with catch @ 005cecac
                       try { // try from 005cecac to 006cecfb has its CatchHandler @ 005cebe8 */
    (&DAT_0047902c)[lVar1] = 1;
  }
  lVar1 = FUN_00854db4();
  FUN_008c6478(lVar1 + 0x478af0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005cebcc"></a> `005cebcc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-005cebd0"></a> `005cebd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005cebd4"></a> `005cebd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-005cebd8"></a> `005cebd8` | `1f bc 0c 39` | strb wzr,[x0, #0x32f] | `FALL_THROUGH`
<a id="insn-005cebdc"></a> `005cebdc` | `76 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cebe0"></a> `005cebe0` | `14 e8 85 52` | mov w20,#0x2f40 | `FALL_THROUGH`
<a id="insn-005cebe4"></a> `005cebe4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-005cebe8"></a> `005cebe8` | `33 00 80 52` | mov w19,#0x1 | `FALL_THROUGH`
<a id="insn-005cebec"></a> `005cebec` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cebf0"></a> `005cebf0` | `49 b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cebf4"></a> `005cebf4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cebf8"></a> `005cebf8` | `99 af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cebfc"></a> `005cebfc` | `6e 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec00"></a> `005cec00` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec04"></a> `005cec04` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec08"></a> `005cec08` | `43 b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec0c"></a> `005cec0c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec10"></a> `005cec10` | `93 af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec14"></a> `005cec14` | `68 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec18"></a> `005cec18` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec1c"></a> `005cec1c` | `41 00 80 52` | mov w1,#0x2 | `FALL_THROUGH`
<a id="insn-005cec20"></a> `005cec20` | `3d b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec24"></a> `005cec24` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec28"></a> `005cec28` | `8d af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec2c"></a> `005cec2c` | `62 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec30"></a> `005cec30` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec34"></a> `005cec34` | `a1 00 80 52` | mov w1,#0x5 | `FALL_THROUGH`
<a id="insn-005cec38"></a> `005cec38` | `37 b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec3c"></a> `005cec3c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec40"></a> `005cec40` | `87 af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec44"></a> `005cec44` | `5c 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec48"></a> `005cec48` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec4c"></a> `005cec4c` | `e1 00 80 52` | mov w1,#0x7 | `FALL_THROUGH`
<a id="insn-005cec50"></a> `005cec50` | `31 b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec54"></a> `005cec54` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec58"></a> `005cec58` | `81 af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec5c"></a> `005cec5c` | `56 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec60"></a> `005cec60` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec64"></a> `005cec64` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-005cec68"></a> `005cec68` | `2b b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec6c"></a> `005cec6c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec70"></a> `005cec70` | `7b af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec74"></a> `005cec74` | `50 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec78"></a> `005cec78` | `00 00 14 8b` | add x0,x0,x20 | `FALL_THROUGH`
<a id="insn-005cec7c"></a> `005cec7c` | `c1 00 80 52` | mov w1,#0x6 | `FALL_THROUGH`
<a id="insn-005cec80"></a> `005cec80` | `25 b2 0b 94` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-005cec84"></a> `005cec84` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-005cec88"></a> `005cec88` | `75 af 0b 94` | bl 0x008baa5c | `UNCONDITIONAL_CALL`
<a id="insn-005cec8c"></a> `005cec8c` | `4a 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cec90"></a> `005cec90` | `08 e0 51 91` | add x8,x0,#0x478, LSL #12 | `FALL_THROUGH`
<a id="insn-005cec94"></a> `005cec94` | `e1 00 80 52` | mov w1,#0x7 | `FALL_THROUGH`
<a id="insn-005cec98"></a> `005cec98` | `00 c1 2b 91` | add x0,x8,#0xaf0 | `FALL_THROUGH`
<a id="insn-005cec9c"></a> `005cec9c` | `62 e0 0b 94` | bl 0x008c6e24 | `UNCONDITIONAL_CALL`
<a id="insn-005ceca0"></a> `005ceca0` | `a0 00 00 36` | tbz w0,#0x0,0x005cecb4 | `CONDITIONAL_JUMP`
<a id="insn-005ceca4"></a> `005ceca4` | `44 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005ceca8"></a> `005ceca8` | `88 05 92 52` | mov w8,#0x902c | `FALL_THROUGH`
<a id="insn-005cecac"></a> `005cecac` | `e8 08 a0 72` | movk w8,#0x47, LSL #16 | `FALL_THROUGH`
<a id="insn-005cecb0"></a> `005cecb0` | `13 68 28 38` | strb w19,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-005cecb4"></a> `005cecb4` | `40 18 0a 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-005cecb8"></a> `005cecb8` | `08 e0 51 91` | add x8,x0,#0x478, LSL #12 | `FALL_THROUGH`
<a id="insn-005cecbc"></a> `005cecbc` | `00 c1 2b 91` | add x0,x8,#0xaf0 | `FALL_THROUGH`
<a id="insn-005cecc0"></a> `005cecc0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005cecc4"></a> `005cecc4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-005cecc8"></a> `005cecc8` | `ec dd 0b 14` | b 0x008c6478 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005cebcc`](#insn-005cebcc) 範囲 `[['005cebcc', '005cebe7']]`
  - `FALL_THROUGH` [`005cebe4`](#insn-005cebe4) → [`005cebe8`](#insn-005cebe8)
- ブロック [`005cebe8`](#insn-005cebe8) 範囲 `[['005cebe8', '005cec5b']]`
  - `FALL_THROUGH` [`005cec58`](#insn-005cec58) → [`005cec5c`](#insn-005cec5c)
- ブロック [`005cec5c`](#insn-005cec5c) 範囲 `[['005cec5c', '005cec6f']]`
  - `FALL_THROUGH` [`005cec6c`](#insn-005cec6c) → [`005cec70`](#insn-005cec70)
- ブロック [`005cec70`](#insn-005cec70) 範囲 `[['005cec70', '005ceca3']]`
  - `CONDITIONAL_JUMP` [`005ceca0`](#insn-005ceca0) → [`005cecb4`](#insn-005cecb4)
  - `FALL_THROUGH` [`005ceca0`](#insn-005ceca0) → [`005ceca4`](#insn-005ceca4)
- ブロック [`005ceca4`](#insn-005ceca4) 範囲 `[['005ceca4', '005cecab']]`
  - `FALL_THROUGH` [`005ceca8`](#insn-005ceca8) → [`005cecac`](#insn-005cecac)
- ブロック [`005cecac`](#insn-005cecac) 範囲 `[['005cecac', '005cecb3']]`
  - `FALL_THROUGH` [`005cecb0`](#insn-005cecb0) → [`005cecb4`](#insn-005cecb4)
- ブロック [`005cecb4`](#insn-005cecb4) 範囲 `[['005cecb4', '005ceccb']]`

## 命令位置別の参照

- [`005cebcc`](#insn-005cebcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cebd0`](#insn-005cebd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cebdc`](#insn-005cebdc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cebf0`](#insn-005cebf0) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cebf8`](#insn-005cebf8) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cebfc`](#insn-005cebfc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec08`](#insn-005cec08) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec10`](#insn-005cec10) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec14`](#insn-005cec14) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec20`](#insn-005cec20) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec28`](#insn-005cec28) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec2c`](#insn-005cec2c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec38`](#insn-005cec38) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec40`](#insn-005cec40) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec44`](#insn-005cec44) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec50`](#insn-005cec50) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec58`](#insn-005cec58) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec5c`](#insn-005cec5c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec68`](#insn-005cec68) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec70`](#insn-005cec70) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec74`](#insn-005cec74) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec80`](#insn-005cec80) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`005cec88`](#insn-005cec88) → [`008baa5c`](../008ba/008baa5c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa5c` · 推定シンボル `None` · 推定型 `None`
- [`005cec8c`](#insn-005cec8c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cec9c`](#insn-005cec9c) → [`008c6e24`](../008c6/008c6e24.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008c6e24` · 推定シンボル `None` · 推定型 `None`
- [`005ceca0`](#insn-005ceca0) → [`005cecb4`](#insn-005cecb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ceca4`](#insn-005ceca4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cecb0`](#insn-005cecb0) → `0047902c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cecb4`](#insn-005cecb4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`005cecc0`](#insn-005cecc0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cecc4`](#insn-005cecc4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cecc8`](#insn-005cecc8) → [`008c6478`](../008c6/008c6478.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008c6478` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005cebcc`](#insn-005cebcc)

~~~json
{
  "source": "005cebcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cebd0`](#insn-005cebd0)

~~~json
{
  "source": "005cebd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cebdc`](#insn-005cebdc)

~~~json
{
  "source": "005cebdc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cebf0`](#insn-005cebf0)

~~~json
{
  "source": "005cebf0",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cebf8`](#insn-005cebf8)

~~~json
{
  "source": "005cebf8",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cebfc`](#insn-005cebfc)

~~~json
{
  "source": "005cebfc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec08`](#insn-005cec08)

~~~json
{
  "source": "005cec08",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec10`](#insn-005cec10)

~~~json
{
  "source": "005cec10",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec14`](#insn-005cec14)

~~~json
{
  "source": "005cec14",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec20`](#insn-005cec20)

~~~json
{
  "source": "005cec20",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec28`](#insn-005cec28)

~~~json
{
  "source": "005cec28",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec2c`](#insn-005cec2c)

~~~json
{
  "source": "005cec2c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec38`](#insn-005cec38)

~~~json
{
  "source": "005cec38",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec40`](#insn-005cec40)

~~~json
{
  "source": "005cec40",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec44`](#insn-005cec44)

~~~json
{
  "source": "005cec44",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec50`](#insn-005cec50)

~~~json
{
  "source": "005cec50",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec58`](#insn-005cec58)

~~~json
{
  "source": "005cec58",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec5c`](#insn-005cec5c)

~~~json
{
  "source": "005cec5c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec68`](#insn-005cec68)

~~~json
{
  "source": "005cec68",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec70`](#insn-005cec70)

~~~json
{
  "source": "005cec70",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec74`](#insn-005cec74)

~~~json
{
  "source": "005cec74",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec80`](#insn-005cec80)

~~~json
{
  "source": "005cec80",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec88`](#insn-005cec88)

~~~json
{
  "source": "005cec88",
  "target": "008baa5c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec8c`](#insn-005cec8c)

~~~json
{
  "source": "005cec8c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cec9c`](#insn-005cec9c)

~~~json
{
  "source": "005cec9c",
  "target": "008c6e24",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005ceca0`](#insn-005ceca0)

~~~json
{
  "source": "005ceca0",
  "target": "005cecb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ceca4`](#insn-005ceca4)

~~~json
{
  "source": "005ceca4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cecb0`](#insn-005cecb0)

~~~json
{
  "source": "005cecb0",
  "target": "0047902c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cecb4`](#insn-005cecb4)

~~~json
{
  "source": "005cecb4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cecc0`](#insn-005cecc0)

~~~json
{
  "source": "005cecc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cecc4`](#insn-005cecc4)

~~~json
{
  "source": "005cecc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cecc8`](#insn-005cecc8)

~~~json
{
  "source": "005cecc8",
  "target": "008c6478",
  "target_space": "ram",
  "resolution": "function"
}
~~~

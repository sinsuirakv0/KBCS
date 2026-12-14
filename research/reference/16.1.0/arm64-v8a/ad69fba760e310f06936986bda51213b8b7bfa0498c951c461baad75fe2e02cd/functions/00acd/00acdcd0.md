# 00acdcd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aca970`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca970.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-75a8344ef3d6350889d9dfcf3723ff8f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acdcd0",
  "name": "FUN_00acdcd0",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0b9525201eb0dd4946659951abf69137ec1964dcfc966090bf7c059fec0f3511",
  "source_text_sha256": "0b9525201eb0dd4946659951abf69137ec1964dcfc966090bf7c059fec0f3511",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acdcd0",
        "00acddc3"
      ]
    ],
    "bytes_sha256": "6635e2c65af5b6f88188142ee3d2c4b98761372561f7d49ca737e862594c9f10",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0083c2a0](../0083c/0083c2a0.md)
- [008c33a0](../008c3/008c33a0.md)
- [008d65f0](../008d6/008d65f0.md)
- [008dc258](../008dc/008dc258.md)
- [008dd750](../008dd/008dd750.md)
- [00901030](../00901/00901030.md)
- [00a41370](../00a41/00a41370.md)
- [00ac3ad4](../00ac3/00ac3ad4.md)
- [00accb08](../00acc/00accb08.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [008baa64](../008ba/008baa64.md)
- [008bb514](../008bb/008bb514.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1670 bytes

~~~c

void FUN_00acdcd0(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  
                    /* try { // try from 00acdcd8 to 00bcdcdf has its CatchHandler @ 00acdfc4 */
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 4));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
                    /* try { // try from 00acdcfc to 00bcdd03 has its CatchHandler @ 00ace000 */
                    /* try { // try from 00acdd04 to 00bcdd43 has its CatchHandler @ 00acd86c */
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 4));
    FUN_008baa64(uVar2,1);
  }
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 8));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 8));
                    /* try { // try from 00acdd44 to 00bcdd73 has its CatchHandler @ 00ace008 */
    FUN_008baa64(uVar2,1);
  }
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0xc));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0xc));
    FUN_008baa64(uVar2,1);
  }
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0x10));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
                    /* try { // try from 00acdda0 to 00bcdda7 has its CatchHandler @ 00acdfe8 */
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0x10));
                    /* try { // try from 00acdda8 to 00bcddcb has its CatchHandler @ 00acd86c */
    FUN_008baa64(uVar2,1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acdcd0"></a> `00acdcd0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00acdcd4"></a> `00acdcd4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdcd8"></a> `00acdcd8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acdcdc"></a> `00acdcdc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acdce0"></a> `00acdce0` | `35 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdce4"></a> `00acdce4` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acdce8"></a> `00acdce8` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdcec"></a> `00acdcec` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdcf0"></a> `00acdcf0` | `09 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdcf4"></a> `00acdcf4` | `00 01 00 b4` | cbz x0,0x00acdd14 | `CONDITIONAL_JUMP`
<a id="insn-00acdcf8"></a> `00acdcf8` | `2f 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdcfc"></a> `00acdcfc` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acdd00"></a> `00acdd00` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd04"></a> `00acdd04` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd08"></a> `00acdd08` | `03 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd0c"></a> `00acdd0c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acdd10"></a> `00acdd10` | `55 b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd14"></a> `00acdd14` | `28 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd18"></a> `00acdd18` | `61 0a 40 b9` | ldr w1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00acdd1c"></a> `00acdd1c` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd20"></a> `00acdd20` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd24"></a> `00acdd24` | `fc b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd28"></a> `00acdd28` | `00 01 00 b4` | cbz x0,0x00acdd48 | `CONDITIONAL_JUMP`
<a id="insn-00acdd2c"></a> `00acdd2c` | `22 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd30"></a> `00acdd30` | `61 0a 40 b9` | ldr w1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00acdd34"></a> `00acdd34` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd38"></a> `00acdd38` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd3c"></a> `00acdd3c` | `f6 b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd40"></a> `00acdd40` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acdd44"></a> `00acdd44` | `48 b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd48"></a> `00acdd48` | `1b 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd4c"></a> `00acdd4c` | `61 0e 40 b9` | ldr w1,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-00acdd50"></a> `00acdd50` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd54"></a> `00acdd54` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd58"></a> `00acdd58` | `ef b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd5c"></a> `00acdd5c` | `00 01 00 b4` | cbz x0,0x00acdd7c | `CONDITIONAL_JUMP`
<a id="insn-00acdd60"></a> `00acdd60` | `15 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd64"></a> `00acdd64` | `61 0e 40 b9` | ldr w1,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-00acdd68"></a> `00acdd68` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd6c"></a> `00acdd6c` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd70"></a> `00acdd70` | `e9 b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd74"></a> `00acdd74` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acdd78"></a> `00acdd78` | `3b b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd7c"></a> `00acdd7c` | `0e 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd80"></a> `00acdd80` | `61 12 40 b9` | ldr w1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00acdd84"></a> `00acdd84` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdd88"></a> `00acdd88` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdd8c"></a> `00acdd8c` | `e2 b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd90"></a> `00acdd90` | `40 01 00 b4` | cbz x0,0x00acddb8 | `CONDITIONAL_JUMP`
<a id="insn-00acdd94"></a> `00acdd94` | `08 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdd98"></a> `00acdd98` | `61 12 40 b9` | ldr w1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00acdd9c"></a> `00acdd9c` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdda0"></a> `00acdda0` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdda4"></a> `00acdda4` | `dc b5 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdda8"></a> `00acdda8` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00acddac"></a> `00acddac` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acddb0"></a> `00acddb0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acddb4"></a> `00acddb4` | `2c b3 f7 17` | b 0x008baa64 | `CALL_TERMINATOR`
<a id="insn-00acddb8"></a> `00acddb8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acddbc"></a> `00acddbc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acddc0"></a> `00acddc0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acdcd0`](#insn-00acdcd0) 範囲 `[['00acdcd0', '00acdcd7']]`
  - `FALL_THROUGH` [`00acdcd4`](#insn-00acdcd4) → [`00acdcd8`](#insn-00acdcd8)
- ブロック [`00acdcd8`](#insn-00acdcd8) 範囲 `[['00acdcd8', '00acdcf7']]`
  - `CONDITIONAL_JUMP` [`00acdcf4`](#insn-00acdcf4) → [`00acdd14`](#insn-00acdd14)
  - `FALL_THROUGH` [`00acdcf4`](#insn-00acdcf4) → [`00acdcf8`](#insn-00acdcf8)
- ブロック [`00acdcf8`](#insn-00acdcf8) 範囲 `[['00acdcf8', '00acdcfb']]`
  - `FALL_THROUGH` [`00acdcf8`](#insn-00acdcf8) → [`00acdcfc`](#insn-00acdcfc)
- ブロック [`00acdcfc`](#insn-00acdcfc) 範囲 `[['00acdcfc', '00acdd03']]`
  - `FALL_THROUGH` [`00acdd00`](#insn-00acdd00) → [`00acdd04`](#insn-00acdd04)
- ブロック [`00acdd04`](#insn-00acdd04) 範囲 `[['00acdd04', '00acdd13']]`
  - `FALL_THROUGH` [`00acdd10`](#insn-00acdd10) → [`00acdd14`](#insn-00acdd14)
- ブロック [`00acdd14`](#insn-00acdd14) 範囲 `[['00acdd14', '00acdd2b']]`
  - `CONDITIONAL_JUMP` [`00acdd28`](#insn-00acdd28) → [`00acdd48`](#insn-00acdd48)
  - `FALL_THROUGH` [`00acdd28`](#insn-00acdd28) → [`00acdd2c`](#insn-00acdd2c)
- ブロック [`00acdd2c`](#insn-00acdd2c) 範囲 `[['00acdd2c', '00acdd43']]`
  - `FALL_THROUGH` [`00acdd40`](#insn-00acdd40) → [`00acdd44`](#insn-00acdd44)
- ブロック [`00acdd44`](#insn-00acdd44) 範囲 `[['00acdd44', '00acdd47']]`
  - `FALL_THROUGH` [`00acdd44`](#insn-00acdd44) → [`00acdd48`](#insn-00acdd48)
- ブロック [`00acdd48`](#insn-00acdd48) 範囲 `[['00acdd48', '00acdd5f']]`
  - `CONDITIONAL_JUMP` [`00acdd5c`](#insn-00acdd5c) → [`00acdd7c`](#insn-00acdd7c)
  - `FALL_THROUGH` [`00acdd5c`](#insn-00acdd5c) → [`00acdd60`](#insn-00acdd60)
- ブロック [`00acdd60`](#insn-00acdd60) 範囲 `[['00acdd60', '00acdd7b']]`
  - `FALL_THROUGH` [`00acdd78`](#insn-00acdd78) → [`00acdd7c`](#insn-00acdd7c)
- ブロック [`00acdd7c`](#insn-00acdd7c) 範囲 `[['00acdd7c', '00acdd93']]`
  - `CONDITIONAL_JUMP` [`00acdd90`](#insn-00acdd90) → [`00acddb8`](#insn-00acddb8)
  - `FALL_THROUGH` [`00acdd90`](#insn-00acdd90) → [`00acdd94`](#insn-00acdd94)
- ブロック [`00acdd94`](#insn-00acdd94) 範囲 `[['00acdd94', '00acdd9f']]`
  - `FALL_THROUGH` [`00acdd9c`](#insn-00acdd9c) → [`00acdda0`](#insn-00acdda0)
- ブロック [`00acdda0`](#insn-00acdda0) 範囲 `[['00acdda0', '00acdda7']]`
  - `FALL_THROUGH` [`00acdda4`](#insn-00acdda4) → [`00acdda8`](#insn-00acdda8)
- ブロック [`00acdda8`](#insn-00acdda8) 範囲 `[['00acdda8', '00acddb7']]`
- ブロック [`00acddb8`](#insn-00acddb8) 範囲 `[['00acddb8', '00acddc3']]`

## 命令位置別の参照

- [`00acdcd0`](#insn-00acdcd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdcd4`](#insn-00acdcd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdce0`](#insn-00acdce0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdcf0`](#insn-00acdcf0) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdcf4`](#insn-00acdcf4) → [`00acdd14`](#insn-00acdd14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdcf8`](#insn-00acdcf8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd08`](#insn-00acdd08) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd10`](#insn-00acdd10) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdd14`](#insn-00acdd14) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd24`](#insn-00acdd24) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd28`](#insn-00acdd28) → [`00acdd48`](#insn-00acdd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdd2c`](#insn-00acdd2c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd3c`](#insn-00acdd3c) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd44`](#insn-00acdd44) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdd48`](#insn-00acdd48) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd58`](#insn-00acdd58) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd5c`](#insn-00acdd5c) → [`00acdd7c`](#insn-00acdd7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdd60`](#insn-00acdd60) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd70`](#insn-00acdd70) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd78`](#insn-00acdd78) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdd7c`](#insn-00acdd7c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdd8c`](#insn-00acdd8c) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdd90`](#insn-00acdd90) → [`00acddb8`](#insn-00acddb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdd94`](#insn-00acdd94) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdda4`](#insn-00acdda4) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acddac`](#insn-00acddac) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddb0`](#insn-00acddb0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddb4`](#insn-00acddb4) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acddb8`](#insn-00acddb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acddbc`](#insn-00acddbc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acdcd0`](#insn-00acdcd0)

~~~json
{
  "source": "00acdcd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdcd4`](#insn-00acdcd4)

~~~json
{
  "source": "00acdcd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdce0`](#insn-00acdce0)

~~~json
{
  "source": "00acdce0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdcf0`](#insn-00acdcf0)

~~~json
{
  "source": "00acdcf0",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdcf4`](#insn-00acdcf4)

~~~json
{
  "source": "00acdcf4",
  "target": "00acdd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdcf8`](#insn-00acdcf8)

~~~json
{
  "source": "00acdcf8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd08`](#insn-00acdd08)

~~~json
{
  "source": "00acdd08",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd10`](#insn-00acdd10)

~~~json
{
  "source": "00acdd10",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd14`](#insn-00acdd14)

~~~json
{
  "source": "00acdd14",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd24`](#insn-00acdd24)

~~~json
{
  "source": "00acdd24",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd28`](#insn-00acdd28)

~~~json
{
  "source": "00acdd28",
  "target": "00acdd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdd2c`](#insn-00acdd2c)

~~~json
{
  "source": "00acdd2c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd3c`](#insn-00acdd3c)

~~~json
{
  "source": "00acdd3c",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd44`](#insn-00acdd44)

~~~json
{
  "source": "00acdd44",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd48`](#insn-00acdd48)

~~~json
{
  "source": "00acdd48",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd58`](#insn-00acdd58)

~~~json
{
  "source": "00acdd58",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd5c`](#insn-00acdd5c)

~~~json
{
  "source": "00acdd5c",
  "target": "00acdd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdd60`](#insn-00acdd60)

~~~json
{
  "source": "00acdd60",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd70`](#insn-00acdd70)

~~~json
{
  "source": "00acdd70",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd78`](#insn-00acdd78)

~~~json
{
  "source": "00acdd78",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd7c`](#insn-00acdd7c)

~~~json
{
  "source": "00acdd7c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd8c`](#insn-00acdd8c)

~~~json
{
  "source": "00acdd8c",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdd90`](#insn-00acdd90)

~~~json
{
  "source": "00acdd90",
  "target": "00acddb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdd94`](#insn-00acdd94)

~~~json
{
  "source": "00acdd94",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdda4`](#insn-00acdda4)

~~~json
{
  "source": "00acdda4",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acddac`](#insn-00acddac)

~~~json
{
  "source": "00acddac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddb0`](#insn-00acddb0)

~~~json
{
  "source": "00acddb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddb4`](#insn-00acddb4)

~~~json
{
  "source": "00acddb4",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acddb8`](#insn-00acddb8)

~~~json
{
  "source": "00acddb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acddbc`](#insn-00acddbc)

~~~json
{
  "source": "00acddbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

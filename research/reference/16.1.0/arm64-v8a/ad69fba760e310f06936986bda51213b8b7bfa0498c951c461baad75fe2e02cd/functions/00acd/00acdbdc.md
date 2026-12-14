# 00acdbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aca87c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca87c.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-badee48ec40bf733b1d468661d78d7f8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acdbdc",
  "name": "FUN_00acdbdc",
  "size": 244,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2e037c9ff855d89c1d92d60044b1ae0d7705b0acc48950224fd0c722a39c4161",
  "source_text_sha256": "2e037c9ff855d89c1d92d60044b1ae0d7705b0acc48950224fd0c722a39c4161",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acdbdc",
        "00acdccf"
      ]
    ],
    "bytes_sha256": "9bba8ad93be9c19c4b14d64c875fed0c0e97081ebf578942d823e3a130608c80",
    "instruction_count": 61,
    "instruction_bytes": 244,
    "body_bytes": 244,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007905d0](../00790/007905d0.md)
- [00790918](../00790/00790918.md)
- [00832954](../00832/00832954.md)
- [008c6408](../008c6/008c6408.md)
- [00901030](../00901/00901030.md)
- [00905110](../00905/00905110.md)
- [00a41370](../00a41/00a41370.md)
- [00a452e8](../00a45/00a452e8.md)
- [00ac3ad4](../00ac3/00ac3ad4.md)
- [00accb08](../00acc/00accb08.md)
- [00acf21c](../00acf/00acf21c.md)
- [00acf310](../00acf/00acf310.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [008baa64](../008ba/008baa64.md)
- [008bb514](../008bb/008bb514.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1379 bytes

~~~c

void FUN_00acdbdc(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 4));
  if (lVar1 != 0) {
                    /* try { // try from 00acdc04 to 00bcdc17 has its CatchHandler @ 00acdfa8 */
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 4));
                    /* try { // try from 00acdc1c to 00bcdc4f has its CatchHandler @ 00acdfc8 */
    FUN_008baa64(uVar2,0);
  }
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 8));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 8));
    FUN_008baa64(uVar2,0);
  }
  lVar1 = FUN_00854db4();
                    /* try { // try from 00acdc58 to 00bcdc5f has its CatchHandler @ 00acdfe0 */
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0xc));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0xc));
    FUN_008baa64(uVar2,0);
  }
  lVar1 = FUN_00854db4();
  lVar1 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0x10));
  if (lVar1 != 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008bb514(lVar1 + 0x2f40,*(undefined4 *)(param_1 + 0x10));
    FUN_008baa64(uVar2,0);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acdbdc"></a> `00acdbdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00acdbe0"></a> `00acdbe0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdbe4"></a> `00acdbe4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acdbe8"></a> `00acdbe8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acdbec"></a> `00acdbec` | `72 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdbf0"></a> `00acdbf0` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acdbf4"></a> `00acdbf4` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdbf8"></a> `00acdbf8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdbfc"></a> `00acdbfc` | `46 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc00"></a> `00acdc00` | `00 01 00 b4` | cbz x0,0x00acdc20 | `CONDITIONAL_JUMP`
<a id="insn-00acdc04"></a> `00acdc04` | `6c 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc08"></a> `00acdc08` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-00acdc0c"></a> `00acdc0c` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc10"></a> `00acdc10` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc14"></a> `00acdc14` | `40 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc18"></a> `00acdc18` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdc1c"></a> `00acdc1c` | `92 b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc20"></a> `00acdc20` | `65 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc24"></a> `00acdc24` | `61 0a 40 b9` | ldr w1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00acdc28"></a> `00acdc28` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc2c"></a> `00acdc2c` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc30"></a> `00acdc30` | `39 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc34"></a> `00acdc34` | `00 01 00 b4` | cbz x0,0x00acdc54 | `CONDITIONAL_JUMP`
<a id="insn-00acdc38"></a> `00acdc38` | `5f 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc3c"></a> `00acdc3c` | `61 0a 40 b9` | ldr w1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00acdc40"></a> `00acdc40` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc44"></a> `00acdc44` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc48"></a> `00acdc48` | `33 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc4c"></a> `00acdc4c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdc50"></a> `00acdc50` | `85 b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc54"></a> `00acdc54` | `58 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc58"></a> `00acdc58` | `61 0e 40 b9` | ldr w1,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-00acdc5c"></a> `00acdc5c` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc60"></a> `00acdc60` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc64"></a> `00acdc64` | `2c b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc68"></a> `00acdc68` | `00 01 00 b4` | cbz x0,0x00acdc88 | `CONDITIONAL_JUMP`
<a id="insn-00acdc6c"></a> `00acdc6c` | `52 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc70"></a> `00acdc70` | `61 0e 40 b9` | ldr w1,[x19, #0xc] | `FALL_THROUGH`
<a id="insn-00acdc74"></a> `00acdc74` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc78"></a> `00acdc78` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc7c"></a> `00acdc7c` | `26 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc80"></a> `00acdc80` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdc84"></a> `00acdc84` | `78 b3 f7 97` | bl 0x008baa64 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc88"></a> `00acdc88` | `4b 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc8c"></a> `00acdc8c` | `61 12 40 b9` | ldr w1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00acdc90"></a> `00acdc90` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdc94"></a> `00acdc94` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdc98"></a> `00acdc98` | `1f b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdc9c"></a> `00acdc9c` | `40 01 00 b4` | cbz x0,0x00acdcc4 | `CONDITIONAL_JUMP`
<a id="insn-00acdca0"></a> `00acdca0` | `45 1c f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acdca4"></a> `00acdca4` | `61 12 40 b9` | ldr w1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00acdca8"></a> `00acdca8` | `08 e8 85 52` | mov w8,#0x2f40 | `FALL_THROUGH`
<a id="insn-00acdcac"></a> `00acdcac` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00acdcb0"></a> `00acdcb0` | `19 b6 f7 97` | bl 0x008bb514 | `UNCONDITIONAL_CALL`
<a id="insn-00acdcb4"></a> `00acdcb4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acdcb8"></a> `00acdcb8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdcbc"></a> `00acdcbc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acdcc0"></a> `00acdcc0` | `69 b3 f7 17` | b 0x008baa64 | `CALL_TERMINATOR`
<a id="insn-00acdcc4"></a> `00acdcc4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acdcc8"></a> `00acdcc8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acdccc"></a> `00acdccc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acdbdc`](#insn-00acdbdc) 範囲 `[['00acdbdc', '00acdc03']]`
  - `CONDITIONAL_JUMP` [`00acdc00`](#insn-00acdc00) → [`00acdc20`](#insn-00acdc20)
  - `FALL_THROUGH` [`00acdc00`](#insn-00acdc00) → [`00acdc04`](#insn-00acdc04)
- ブロック [`00acdc04`](#insn-00acdc04) 範囲 `[['00acdc04', '00acdc1b']]`
  - `FALL_THROUGH` [`00acdc18`](#insn-00acdc18) → [`00acdc1c`](#insn-00acdc1c)
- ブロック [`00acdc1c`](#insn-00acdc1c) 範囲 `[['00acdc1c', '00acdc1f']]`
  - `FALL_THROUGH` [`00acdc1c`](#insn-00acdc1c) → [`00acdc20`](#insn-00acdc20)
- ブロック [`00acdc20`](#insn-00acdc20) 範囲 `[['00acdc20', '00acdc37']]`
  - `CONDITIONAL_JUMP` [`00acdc34`](#insn-00acdc34) → [`00acdc54`](#insn-00acdc54)
  - `FALL_THROUGH` [`00acdc34`](#insn-00acdc34) → [`00acdc38`](#insn-00acdc38)
- ブロック [`00acdc38`](#insn-00acdc38) 範囲 `[['00acdc38', '00acdc53']]`
  - `FALL_THROUGH` [`00acdc50`](#insn-00acdc50) → [`00acdc54`](#insn-00acdc54)
- ブロック [`00acdc54`](#insn-00acdc54) 範囲 `[['00acdc54', '00acdc57']]`
  - `FALL_THROUGH` [`00acdc54`](#insn-00acdc54) → [`00acdc58`](#insn-00acdc58)
- ブロック [`00acdc58`](#insn-00acdc58) 範囲 `[['00acdc58', '00acdc6b']]`
  - `CONDITIONAL_JUMP` [`00acdc68`](#insn-00acdc68) → [`00acdc88`](#insn-00acdc88)
  - `FALL_THROUGH` [`00acdc68`](#insn-00acdc68) → [`00acdc6c`](#insn-00acdc6c)
- ブロック [`00acdc6c`](#insn-00acdc6c) 範囲 `[['00acdc6c', '00acdc87']]`
  - `FALL_THROUGH` [`00acdc84`](#insn-00acdc84) → [`00acdc88`](#insn-00acdc88)
- ブロック [`00acdc88`](#insn-00acdc88) 範囲 `[['00acdc88', '00acdc9f']]`
  - `CONDITIONAL_JUMP` [`00acdc9c`](#insn-00acdc9c) → [`00acdcc4`](#insn-00acdcc4)
  - `FALL_THROUGH` [`00acdc9c`](#insn-00acdc9c) → [`00acdca0`](#insn-00acdca0)
- ブロック [`00acdca0`](#insn-00acdca0) 範囲 `[['00acdca0', '00acdcc3']]`
- ブロック [`00acdcc4`](#insn-00acdcc4) 範囲 `[['00acdcc4', '00acdccf']]`

## 命令位置別の参照

- [`00acdbdc`](#insn-00acdbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdbe0`](#insn-00acdbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdbec`](#insn-00acdbec) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdbfc`](#insn-00acdbfc) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc00`](#insn-00acdc00) → [`00acdc20`](#insn-00acdc20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdc04`](#insn-00acdc04) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc14`](#insn-00acdc14) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc1c`](#insn-00acdc1c) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdc20`](#insn-00acdc20) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc30`](#insn-00acdc30) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc34`](#insn-00acdc34) → [`00acdc54`](#insn-00acdc54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdc38`](#insn-00acdc38) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc48`](#insn-00acdc48) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc50`](#insn-00acdc50) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdc54`](#insn-00acdc54) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc64`](#insn-00acdc64) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc68`](#insn-00acdc68) → [`00acdc88`](#insn-00acdc88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdc6c`](#insn-00acdc6c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc7c`](#insn-00acdc7c) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc84`](#insn-00acdc84) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdc88`](#insn-00acdc88) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdc98`](#insn-00acdc98) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdc9c`](#insn-00acdc9c) → [`00acdcc4`](#insn-00acdcc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdca0`](#insn-00acdca0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acdcb0`](#insn-00acdcb0) → [`008bb514`](../008bb/008bb514.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bb514` · 推定シンボル `None` · 推定型 `None`
- [`00acdcb8`](#insn-00acdcb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdcbc`](#insn-00acdcbc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdcc0`](#insn-00acdcc0) → [`008baa64`](../008ba/008baa64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008baa64` · 推定シンボル `None` · 推定型 `None`
- [`00acdcc4`](#insn-00acdcc4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acdcc8`](#insn-00acdcc8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acdbdc`](#insn-00acdbdc)

~~~json
{
  "source": "00acdbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdbe0`](#insn-00acdbe0)

~~~json
{
  "source": "00acdbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdbec`](#insn-00acdbec)

~~~json
{
  "source": "00acdbec",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdbfc`](#insn-00acdbfc)

~~~json
{
  "source": "00acdbfc",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc00`](#insn-00acdc00)

~~~json
{
  "source": "00acdc00",
  "target": "00acdc20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdc04`](#insn-00acdc04)

~~~json
{
  "source": "00acdc04",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc14`](#insn-00acdc14)

~~~json
{
  "source": "00acdc14",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc1c`](#insn-00acdc1c)

~~~json
{
  "source": "00acdc1c",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc20`](#insn-00acdc20)

~~~json
{
  "source": "00acdc20",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc30`](#insn-00acdc30)

~~~json
{
  "source": "00acdc30",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc34`](#insn-00acdc34)

~~~json
{
  "source": "00acdc34",
  "target": "00acdc54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdc38`](#insn-00acdc38)

~~~json
{
  "source": "00acdc38",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc48`](#insn-00acdc48)

~~~json
{
  "source": "00acdc48",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc50`](#insn-00acdc50)

~~~json
{
  "source": "00acdc50",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc54`](#insn-00acdc54)

~~~json
{
  "source": "00acdc54",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc64`](#insn-00acdc64)

~~~json
{
  "source": "00acdc64",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc68`](#insn-00acdc68)

~~~json
{
  "source": "00acdc68",
  "target": "00acdc88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdc6c`](#insn-00acdc6c)

~~~json
{
  "source": "00acdc6c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc7c`](#insn-00acdc7c)

~~~json
{
  "source": "00acdc7c",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc84`](#insn-00acdc84)

~~~json
{
  "source": "00acdc84",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc88`](#insn-00acdc88)

~~~json
{
  "source": "00acdc88",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc98`](#insn-00acdc98)

~~~json
{
  "source": "00acdc98",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdc9c`](#insn-00acdc9c)

~~~json
{
  "source": "00acdc9c",
  "target": "00acdcc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdca0`](#insn-00acdca0)

~~~json
{
  "source": "00acdca0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdcb0`](#insn-00acdcb0)

~~~json
{
  "source": "00acdcb0",
  "target": "008bb514",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdcb8`](#insn-00acdcb8)

~~~json
{
  "source": "00acdcb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdcbc`](#insn-00acdcbc)

~~~json
{
  "source": "00acdcbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdcc0`](#insn-00acdcc0)

~~~json
{
  "source": "00acdcc0",
  "target": "008baa64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acdcc4`](#insn-00acdcc4)

~~~json
{
  "source": "00acdcc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acdcc8`](#insn-00acdcc8)

~~~json
{
  "source": "00acdcc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

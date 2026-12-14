# 00afbed8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-ac80f806854b70ff658093e8bfafc79a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbed8",
  "name": "FUN_00afbed8",
  "size": 216,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bf36d43c9a182e2b3d16deb6e0ef4a209745b7921b37a59aa7762ffeb8ab1123",
  "source_text_sha256": "bf36d43c9a182e2b3d16deb6e0ef4a209745b7921b37a59aa7762ffeb8ab1123",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbed8",
        "00afbfaf"
      ]
    ],
    "bytes_sha256": "37a76ce84d0b074c401fb6e7d08a9f8f22f0a69e87a8d5f396dfe6262573fa2a",
    "instruction_count": 54,
    "instruction_bytes": 216,
    "body_bytes": 216,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00709e54](../00709/00709e54.md)
- [00715954](../00715/00715954.md)
- [00716830](../00716/00716830.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1101 bytes

~~~c

bool FUN_00afbed8(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* try { // try from 00afbef4 to 00bfbef7 has its CatchHandler @ 00afbfa8 */
  if (0 < (int)param_3) {
                    /* try { // try from 00afbef8 to 00bfbfd7 has its CatchHandler @ 00afbdf4 */
    lVar1 = FUN_00854db4();
    if (*(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 +
                 (long)*(int *)(&DAT_0030b964 + (ulong)param_3 * 4) * 4 + 0x8bfc0) != 0) {
      lVar1 = FUN_00854db4();
      if (*(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 +
                   (long)(int)(&DAT_0030b970)[param_3] * 4 + 0x8bfc0) == 0) {
        param_3 = 0xffffffff;
      }
      goto LAB_00afbf98;
    }
  }
  lVar1 = FUN_00854db4();
  param_3 = -(uint)(*(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c110) == 0)
  ;
LAB_00afbf98:
                    /* catch() { ... } // from try @ 00afbef4 with catch @ 00afbfa8 */
                    /* catch() { ... } // from try @ 00afbe7c with catch @ 00afbfac */
  return param_3 != 0xffffffff;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbed8"></a> `00afbed8` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbedc"></a> `00afbedc` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbee0"></a> `00afbee0` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbee4"></a> `00afbee4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbee8"></a> `00afbee8` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00afbeec"></a> `00afbeec` | `5f 00 00 71` | cmp w2,#0x0 | `FALL_THROUGH`
<a id="insn-00afbef0"></a> `00afbef0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbef4"></a> `00afbef4` | `cd 03 00 54` | b.le 0x00afbf6c | `CONDITIONAL_JUMP`
<a id="insn-00afbef8"></a> `00afbef8` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afbefc"></a> `00afbefc` | `ae 63 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbf00"></a> `00afbf00` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbf04"></a> `00afbf04` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afbf08"></a> `00afbf08` | `89 c0 ff 90` | adrp x9,0x30b000 | `FALL_THROUGH`
<a id="insn-00afbf0c"></a> `00afbf0c` | `29 91 25 91` | add x9,x9,#0x964 | `FALL_THROUGH`
<a id="insn-00afbf10"></a> `00afbf10` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbf14"></a> `00afbf14` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afbf18"></a> `00afbf18` | `29 59 b3 b8` | ldrsw x9,[x9, w19, UXTW #0x2] | `FALL_THROUGH`
<a id="insn-00afbf1c"></a> `00afbf1c` | `08 29 15 8b` | add x8,x8,x21, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbf20"></a> `00afbf20` | `08 09 09 8b` | add x8,x8,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00afbf24"></a> `00afbf24` | `09 f8 97 52` | mov w9,#0xbfc0 | `FALL_THROUGH`
<a id="insn-00afbf28"></a> `00afbf28` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbf2c"></a> `00afbf2c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbf30"></a> `00afbf30` | `28 02 00 34` | cbz w8,0x00afbf74 | `CONDITIONAL_JUMP`
<a id="insn-00afbf34"></a> `00afbf34` | `a0 63 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbf38"></a> `00afbf38` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbf3c"></a> `00afbf3c` | `89 c0 ff 90` | adrp x9,0x30b000 | `FALL_THROUGH`
<a id="insn-00afbf40"></a> `00afbf40` | `29 c1 25 91` | add x9,x9,#0x970 | `FALL_THROUGH`
<a id="insn-00afbf44"></a> `00afbf44` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbf48"></a> `00afbf48` | `29 59 b3 b8` | ldrsw x9,[x9, w19, UXTW #0x2] | `FALL_THROUGH`
<a id="insn-00afbf4c"></a> `00afbf4c` | `08 29 15 8b` | add x8,x8,x21, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbf50"></a> `00afbf50` | `08 09 09 8b` | add x8,x8,x9, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00afbf54"></a> `00afbf54` | `09 f8 97 52` | mov w9,#0xbfc0 | `FALL_THROUGH`
<a id="insn-00afbf58"></a> `00afbf58` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbf5c"></a> `00afbf5c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbf60"></a> `00afbf60` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbf64"></a> `00afbf64` | `68 12 9f 5a` | csinv w8,w19,wzr,ne | `FALL_THROUGH`
<a id="insn-00afbf68"></a> `00afbf68` | `0c 00 00 14` | b 0x00afbf98 | `UNCONDITIONAL_JUMP`
<a id="insn-00afbf6c"></a> `00afbf6c` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afbf70"></a> `00afbf70` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afbf74"></a> `00afbf74` | `90 63 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbf78"></a> `00afbf78` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbf7c"></a> `00afbf7c` | `09 22 98 52` | mov w9,#0xc110 | `FALL_THROUGH`
<a id="insn-00afbf80"></a> `00afbf80` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbf84"></a> `00afbf84` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbf88"></a> `00afbf88` | `08 29 15 8b` | add x8,x8,x21, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbf8c"></a> `00afbf8c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbf90"></a> `00afbf90` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbf94"></a> `00afbf94` | `e8 13 9f 5a` | csetm w8,eq | `FALL_THROUGH`
<a id="insn-00afbf98"></a> `00afbf98` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-00afbf9c"></a> `00afbf9c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afbfa0"></a> `00afbfa0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbfa4"></a> `00afbfa4` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbfa8"></a> `00afbfa8` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afbfac"></a> `00afbfac` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbed8`](#insn-00afbed8) 範囲 `[['00afbed8', '00afbef3']]`
  - `FALL_THROUGH` [`00afbef0`](#insn-00afbef0) → [`00afbef4`](#insn-00afbef4)
- ブロック [`00afbef4`](#insn-00afbef4) 範囲 `[['00afbef4', '00afbef7']]`
  - `CONDITIONAL_JUMP` [`00afbef4`](#insn-00afbef4) → [`00afbf6c`](#insn-00afbf6c)
  - `FALL_THROUGH` [`00afbef4`](#insn-00afbef4) → [`00afbef8`](#insn-00afbef8)
- ブロック [`00afbef8`](#insn-00afbef8) 範囲 `[['00afbef8', '00afbf33']]`
  - `CONDITIONAL_JUMP` [`00afbf30`](#insn-00afbf30) → [`00afbf74`](#insn-00afbf74)
  - `FALL_THROUGH` [`00afbf30`](#insn-00afbf30) → [`00afbf34`](#insn-00afbf34)
- ブロック [`00afbf34`](#insn-00afbf34) 範囲 `[['00afbf34', '00afbf6b']]`
  - `UNCONDITIONAL_JUMP` [`00afbf68`](#insn-00afbf68) → [`00afbf98`](#insn-00afbf98)
- ブロック [`00afbf6c`](#insn-00afbf6c) 範囲 `[['00afbf6c', '00afbf73']]`
  - `FALL_THROUGH` [`00afbf70`](#insn-00afbf70) → [`00afbf74`](#insn-00afbf74)
- ブロック [`00afbf74`](#insn-00afbf74) 範囲 `[['00afbf74', '00afbf97']]`
  - `FALL_THROUGH` [`00afbf94`](#insn-00afbf94) → [`00afbf98`](#insn-00afbf98)
- ブロック [`00afbf98`](#insn-00afbf98) 範囲 `[['00afbf98', '00afbfa7']]`
  - `FALL_THROUGH` [`00afbfa4`](#insn-00afbfa4) → [`00afbfa8`](#insn-00afbfa8)
- ブロック [`00afbfa8`](#insn-00afbfa8) 範囲 `[['00afbfa8', '00afbfab']]`
  - `FALL_THROUGH` [`00afbfa8`](#insn-00afbfa8) → [`00afbfac`](#insn-00afbfac)
- ブロック [`00afbfac`](#insn-00afbfac) 範囲 `[['00afbfac', '00afbfaf']]`

## 命令位置別の参照

- [`00afbed8`](#insn-00afbed8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbedc`](#insn-00afbedc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbee0`](#insn-00afbee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbef4`](#insn-00afbef4) → [`00afbf6c`](#insn-00afbf6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbefc`](#insn-00afbefc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbf18`](#insn-00afbf18) → `0030b964`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbf30`](#insn-00afbf30) → [`00afbf74`](#insn-00afbf74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbf34`](#insn-00afbf34) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbf48`](#insn-00afbf48) → `0030b970`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00afbf68`](#insn-00afbf68) → [`00afbf98`](#insn-00afbf98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbf74`](#insn-00afbf74) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbfa0`](#insn-00afbfa0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfa4`](#insn-00afbfa4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfa8`](#insn-00afbfa8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbed8`](#insn-00afbed8)

~~~json
{
  "source": "00afbed8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbedc`](#insn-00afbedc)

~~~json
{
  "source": "00afbedc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbee0`](#insn-00afbee0)

~~~json
{
  "source": "00afbee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbef4`](#insn-00afbef4)

~~~json
{
  "source": "00afbef4",
  "target": "00afbf6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbefc`](#insn-00afbefc)

~~~json
{
  "source": "00afbefc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbf18`](#insn-00afbf18)

~~~json
{
  "source": "00afbf18",
  "target": "0030b964",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbf30`](#insn-00afbf30)

~~~json
{
  "source": "00afbf30",
  "target": "00afbf74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbf34`](#insn-00afbf34)

~~~json
{
  "source": "00afbf34",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbf48`](#insn-00afbf48)

~~~json
{
  "source": "00afbf48",
  "target": "0030b970",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0030b970",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "bytes": "54000000",
  "capture_start": "0030b970",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00afbf68`](#insn-00afbf68)

~~~json
{
  "source": "00afbf68",
  "target": "00afbf98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbf74`](#insn-00afbf74)

~~~json
{
  "source": "00afbf74",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbfa0`](#insn-00afbfa0)

~~~json
{
  "source": "00afbfa0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfa4`](#insn-00afbfa4)

~~~json
{
  "source": "00afbfa4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfa8`](#insn-00afbfa8)

~~~json
{
  "source": "00afbfa8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afebf0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-52553fe321e86f391cac0fc79d306a05)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afebf0",
  "name": "FUN_00afebf0",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "313c0d5b5cd2bff19066f0127b792e5f73d29eddea5ed344cb02d7e9a8d10a24",
  "source_text_sha256": "313c0d5b5cd2bff19066f0127b792e5f73d29eddea5ed344cb02d7e9a8d10a24",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afebf0",
        "00afec3b"
      ]
    ],
    "bytes_sha256": "0a424e66f13b9a067e39e7d19b6721ee061427069126e7137c2825c89cdfb169",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 314 bytes

~~~c

void FUN_00afebf0(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c1d0) = param_3;
                    /* try { // try from 00afec38 to 00bfec4b has its CatchHandler @ 00afefa4 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afebf0"></a> `00afebf0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afebf4"></a> `00afebf4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afebf8"></a> `00afebf8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afebfc"></a> `00afebfc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afec00"></a> `00afec00` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afec04"></a> `00afec04` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afec08"></a> `00afec08` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afec0c"></a> `00afec0c` | `6a 58 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afec10"></a> `00afec10` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afec14"></a> `00afec14` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afec18"></a> `00afec18` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afec1c"></a> `00afec1c` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afec20"></a> `00afec20` | `09 3a 98 52` | mov w9,#0xc1d0 | `FALL_THROUGH`
<a id="insn-00afec24"></a> `00afec24` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afec28"></a> `00afec28` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afec2c"></a> `00afec2c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afec30"></a> `00afec30` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afec34"></a> `00afec34` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afec38"></a> `00afec38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afebf0`](#insn-00afebf0) 範囲 `[['00afebf0', '00afec37']]`
  - `FALL_THROUGH` [`00afec34`](#insn-00afec34) → [`00afec38`](#insn-00afec38)
- ブロック [`00afec38`](#insn-00afec38) 範囲 `[['00afec38', '00afec3b']]`

## 命令位置別の参照

- [`00afebf0`](#insn-00afebf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afebf4`](#insn-00afebf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afebf8`](#insn-00afebf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afec0c`](#insn-00afec0c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afec2c`](#insn-00afec2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afec30`](#insn-00afec30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afec34`](#insn-00afec34) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afebf0`](#insn-00afebf0)

~~~json
{
  "source": "00afebf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afebf4`](#insn-00afebf4)

~~~json
{
  "source": "00afebf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afebf8`](#insn-00afebf8)

~~~json
{
  "source": "00afebf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afec0c`](#insn-00afec0c)

~~~json
{
  "source": "00afec0c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afec2c`](#insn-00afec2c)

~~~json
{
  "source": "00afec2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afec30`](#insn-00afec30)

~~~json
{
  "source": "00afec30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afec34`](#insn-00afec34)

~~~json
{
  "source": "00afec34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

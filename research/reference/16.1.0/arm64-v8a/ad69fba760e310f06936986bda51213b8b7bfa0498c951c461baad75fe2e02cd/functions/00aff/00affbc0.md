# 00affbc0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-3cfc9fe4572c2b677f7ac43297bc9ffc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affbc0",
  "name": "FUN_00affbc0",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ce1588fe07bc7a099b754cfb2a64c1c98acef52e0ef2bef2d123d1e9252917e9",
  "source_text_sha256": "ce1588fe07bc7a099b754cfb2a64c1c98acef52e0ef2bef2d123d1e9252917e9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affbc0",
        "00affc0b"
      ]
    ],
    "bytes_sha256": "b8fb29a4b7e3d1ae72e60a0953382415558b120842d62371e697f2912d832d72",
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
- [00a5642c](../00a56/00a5642c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 314 bytes

~~~c

void FUN_00affbc0(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00affbe0 to 00bffc37 has its CatchHandler @ 00b00e44 */
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c260) = param_3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affbc0"></a> `00affbc0` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00affbc4"></a> `00affbc4` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affbc8"></a> `00affbc8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affbcc"></a> `00affbcc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affbd0"></a> `00affbd0` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00affbd4"></a> `00affbd4` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00affbd8"></a> `00affbd8` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00affbdc"></a> `00affbdc` | `76 54 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affbe0"></a> `00affbe0` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affbe4"></a> `00affbe4` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00affbe8"></a> `00affbe8` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00affbec"></a> `00affbec` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00affbf0"></a> `00affbf0` | `09 4c 98 52` | mov w9,#0xc260 | `FALL_THROUGH`
<a id="insn-00affbf4"></a> `00affbf4` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affbf8"></a> `00affbf8` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affbfc"></a> `00affbfc` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00affc00"></a> `00affc00` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affc04"></a> `00affc04` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00affc08"></a> `00affc08` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affbc0`](#insn-00affbc0) 範囲 `[['00affbc0', '00affbdf']]`
  - `FALL_THROUGH` [`00affbdc`](#insn-00affbdc) → [`00affbe0`](#insn-00affbe0)
- ブロック [`00affbe0`](#insn-00affbe0) 範囲 `[['00affbe0', '00affc0b']]`

## 命令位置別の参照

- [`00affbc0`](#insn-00affbc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affbc4`](#insn-00affbc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affbc8`](#insn-00affbc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affbdc`](#insn-00affbdc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affbfc`](#insn-00affbfc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affc00`](#insn-00affc00) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affc04`](#insn-00affc04) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affbc0`](#insn-00affbc0)

~~~json
{
  "source": "00affbc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affbc4`](#insn-00affbc4)

~~~json
{
  "source": "00affbc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affbc8`](#insn-00affbc8)

~~~json
{
  "source": "00affbc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affbdc`](#insn-00affbdc)

~~~json
{
  "source": "00affbdc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affbfc`](#insn-00affbfc)

~~~json
{
  "source": "00affbfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affc00`](#insn-00affc00)

~~~json
{
  "source": "00affc00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affc04`](#insn-00affc04)

~~~json
{
  "source": "00affc04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 009cbbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0123.md#review-40aa795a1062106c23c5355b679b4e76)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009cbbdc",
  "name": "FUN_009cbbdc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e5017a6e5d511d32c8449fad708600e0ef4433d1a80c8dc7281f70828ec97ba6",
  "source_text_sha256": "e5017a6e5d511d32c8449fad708600e0ef4433d1a80c8dc7281f70828ec97ba6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009cbbdc",
        "009cbc1b"
      ]
    ],
    "bytes_sha256": "90c2012b92f9e6579e31464f5f591e49580af7f6b6d4b63f8685e50a46f288fa",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0098995c](../00989/0098995c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 217 bytes

~~~c

void FUN_009cbbdc(long param_1)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(bool *)(param_1 + 0x98) =
       *(char *)((long)&DWORD_0036294c + lVar1 + 2) == '\0' && *(int *)(param_1 + 0x30) != -1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009cbbdc"></a> `009cbbdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-009cbbe0"></a> `009cbbe0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009cbbe4"></a> `009cbbe4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009cbbe8"></a> `009cbbe8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-009cbbec"></a> `009cbbec` | `72 24 fa 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-009cbbf0"></a> `009cbbf0` | `c8 29 85 52` | mov w8,#0x294e | `FALL_THROUGH`
<a id="insn-009cbbf4"></a> `009cbbf4` | `69 32 40 b9` | ldr w9,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-009cbbf8"></a> `009cbbf8` | `c8 06 a0 72` | movk w8,#0x36, LSL #16 | `FALL_THROUGH`
<a id="insn-009cbbfc"></a> `009cbbfc` | `08 68 68 38` | ldrb w8,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-009cbc00"></a> `009cbc00` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-009cbc04"></a> `009cbc04` | `24 09 41 3a` | ccmn w9,#0x1,#0x4,eq | `FALL_THROUGH`
<a id="insn-009cbc08"></a> `009cbc08` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-009cbc0c"></a> `009cbc0c` | `68 62 02 39` | strb w8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-009cbc10"></a> `009cbc10` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009cbc14"></a> `009cbc14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-009cbc18"></a> `009cbc18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009cbbdc`](#insn-009cbbdc) 範囲 `[['009cbbdc', '009cbc1b']]`

## 命令位置別の参照

- [`009cbbdc`](#insn-009cbbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009cbbe0`](#insn-009cbbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009cbbec`](#insn-009cbbec) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`009cbbfc`](#insn-009cbbfc) → `0036294e`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`009cbc10`](#insn-009cbc10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009cbc14`](#insn-009cbc14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009cbbdc`](#insn-009cbbdc)

~~~json
{
  "source": "009cbbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009cbbe0`](#insn-009cbbe0)

~~~json
{
  "source": "009cbbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009cbbec`](#insn-009cbbec)

~~~json
{
  "source": "009cbbec",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009cbbfc`](#insn-009cbbfc)

~~~json
{
  "source": "009cbbfc",
  "target": "0036294e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0036294c",
  "offset": 2,
  "size": 4,
  "datatype": "dword",
  "bytes": "ccd90100",
  "capture_start": "0036294c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`009cbc10`](#insn-009cbc10)

~~~json
{
  "source": "009cbc10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009cbc14`](#insn-009cbc14)

~~~json
{
  "source": "009cbc14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

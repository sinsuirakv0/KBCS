# 00bdcbcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9290`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-80e909a0f43949f5d0acb24f0966c474)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcbcc",
  "name": "_ZN8firebase4auth8user_idp10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "67b13543371e6e831f4463e15e70f73871bf461340de8ffd3ea3835bd04232c7",
  "source_text_sha256": "67b13543371e6e831f4463e15e70f73871bf461340de8ffd3ea3835bd04232c7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcbcc",
        "00bdcc07"
      ]
    ],
    "bytes_sha256": "abe7dad829fb176bac2a7ccacd7e2f6c527e33e74a877583b4739119bac6a08f",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fc50](../00c5f/00c5fc50.md)

## 関連文字列（未確認候補）

~~~text
"field < kFieldCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 231 bytes

~~~c

undefined8 _ZN8firebase4auth8user_idp10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_01156e58 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcbcc"></a> `00bdcbcc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcbd0"></a> `00bdcbd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcbd4"></a> `00bdcbd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcbd8"></a> `00bdcbd8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdcbdc"></a> `00bdcbdc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcbe0"></a> `00bdcbe0` | `8b 00 00 54` | b.lt 0x00bdcbf0 | `CONDITIONAL_JUMP`
<a id="insn-00bdcbe4"></a> `00bdcbe4` | `60 b6 ff d0` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdcbe8"></a> `00bdcbe8` | `00 b8 07 91` | add x0,x0,#0x1ee | `FALL_THROUGH`
<a id="insn-00bdcbec"></a> `00bdcbec` | `19 0c 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcbf0"></a> `00bdcbf0` | `c8 2b 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcbf4"></a> `00bdcbf4` | `08 61 39 91` | add x8,x8,#0xe58 | `FALL_THROUGH`
<a id="insn-00bdcbf8"></a> `00bdcbf8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdcbfc"></a> `00bdcbfc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcc00"></a> `00bdcc00` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcc04"></a> `00bdcc04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcbcc`](#insn-00bdcbcc) 範囲 `[['00bdcbcc', '00bdcbe3']]`
  - `CONDITIONAL_JUMP` [`00bdcbe0`](#insn-00bdcbe0) → [`00bdcbf0`](#insn-00bdcbf0)
  - `FALL_THROUGH` [`00bdcbe0`](#insn-00bdcbe0) → [`00bdcbe4`](#insn-00bdcbe4)
- ブロック [`00bdcbe4`](#insn-00bdcbe4) 範囲 `[['00bdcbe4', '00bdcbef']]`
  - `FALL_THROUGH` [`00bdcbec`](#insn-00bdcbec) → [`00bdcbf0`](#insn-00bdcbf0)
- ブロック [`00bdcbf0`](#insn-00bdcbf0) 範囲 `[['00bdcbf0', '00bdcc07']]`

## 命令位置別の参照

- [`00bdcbcc`](#insn-00bdcbcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbd0`](#insn-00bdcbd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbe0`](#insn-00bdcbe0) → [`00bdcbf0`](#insn-00bdcbf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbe8`](#insn-00bdcbe8) → `002aa1ee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcbec`](#insn-00bdcbec) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbf8`](#insn-00bdcbf8) → `01156e58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbfc`](#insn-00bdcbfc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcbcc`](#insn-00bdcbcc)

~~~json
{
  "source": "00bdcbcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbd0`](#insn-00bdcbd0)

~~~json
{
  "source": "00bdcbd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbe0`](#insn-00bdcbe0)

~~~json
{
  "source": "00bdcbe0",
  "target": "00bdcbf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbe8`](#insn-00bdcbe8)

~~~json
{
  "source": "00bdcbe8",
  "target": "002aa1ee",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa1ee",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6669656c64203c206b4669656c64436f756e7400",
  "capture_start": "002aa1ee",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdcbec`](#insn-00bdcbec)

~~~json
{
  "source": "00bdcbec",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcbf8`](#insn-00bdcbf8)

~~~json
{
  "source": "00bdcbf8",
  "target": "01156e58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbfc`](#insn-00bdcbfc)

~~~json
{
  "source": "00bdcbfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

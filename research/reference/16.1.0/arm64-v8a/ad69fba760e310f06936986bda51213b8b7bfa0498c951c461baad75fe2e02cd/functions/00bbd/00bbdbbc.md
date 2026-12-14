# 00bbdbbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba280`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-cac34e6f4e3c0f3d003da44b3b5fe0ef)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdbbc",
  "name": "_ZN8firebase9messaging18firebase_messaging10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "67ba927f3879a59c734a99f6303351be2902116dd1ad76c0abc9e443855c6104",
  "source_text_sha256": "67ba927f3879a59c734a99f6303351be2902116dd1ad76c0abc9e443855c6104",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdbbc",
        "00bbdbf7"
      ]
    ],
    "bytes_sha256": "89f0c1aa4577d72fdf1b550d47645326c7289b4b586460369d5f898932f238e8",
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

## 疑似コード / UTF-8 247 bytes

~~~c

undefined8 _ZN8firebase9messaging18firebase_messaging10GetFieldIdENS1_5FieldE(uint param_1)

{
  if (0 < (int)param_1) {
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
  return *(undefined8 *)(&DAT_011564c0 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdbbc"></a> `00bbdbbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbdbc0"></a> `00bbdbc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdbc4"></a> `00bbdbc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdbc8"></a> `00bbdbc8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bbdbcc"></a> `00bbdbcc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bbdbd0"></a> `00bbdbd0` | `8b 00 00 54` | b.lt 0x00bbdbe0 | `CONDITIONAL_JUMP`
<a id="insn-00bbdbd4"></a> `00bbdbd4` | `60 b7 ff b0` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bbdbd8"></a> `00bbdbd8` | `00 b8 07 91` | add x0,x0,#0x1ee | `FALL_THROUGH`
<a id="insn-00bbdbdc"></a> `00bbdbdc` | `1d 88 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdbe0"></a> `00bbdbe0` | `c8 2c 00 b0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdbe4"></a> `00bbdbe4` | `08 01 13 91` | add x8,x8,#0x4c0 | `FALL_THROUGH`
<a id="insn-00bbdbe8"></a> `00bbdbe8` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bbdbec"></a> `00bbdbec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdbf0"></a> `00bbdbf0` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbdbf4"></a> `00bbdbf4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdbbc`](#insn-00bbdbbc) 範囲 `[['00bbdbbc', '00bbdbd3']]`
  - `CONDITIONAL_JUMP` [`00bbdbd0`](#insn-00bbdbd0) → [`00bbdbe0`](#insn-00bbdbe0)
  - `FALL_THROUGH` [`00bbdbd0`](#insn-00bbdbd0) → [`00bbdbd4`](#insn-00bbdbd4)
- ブロック [`00bbdbd4`](#insn-00bbdbd4) 範囲 `[['00bbdbd4', '00bbdbdf']]`
  - `FALL_THROUGH` [`00bbdbdc`](#insn-00bbdbdc) → [`00bbdbe0`](#insn-00bbdbe0)
- ブロック [`00bbdbe0`](#insn-00bbdbe0) 範囲 `[['00bbdbe0', '00bbdbf7']]`

## 命令位置別の参照

- [`00bbdbbc`](#insn-00bbdbbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbc0`](#insn-00bbdbc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbd0`](#insn-00bbdbd0) → [`00bbdbe0`](#insn-00bbdbe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbd8`](#insn-00bbdbd8) → `002aa1ee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdbdc`](#insn-00bbdbdc) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbe8`](#insn-00bbdbe8) → `011564c0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdbec`](#insn-00bbdbec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdbbc`](#insn-00bbdbbc)

~~~json
{
  "source": "00bbdbbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbc0`](#insn-00bbdbc0)

~~~json
{
  "source": "00bbdbc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbd0`](#insn-00bbdbd0)

~~~json
{
  "source": "00bbdbd0",
  "target": "00bbdbe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbd8`](#insn-00bbdbd8)

~~~json
{
  "source": "00bbdbd8",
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
- 参照命令 [`00bbdbdc`](#insn-00bbdbdc)

~~~json
{
  "source": "00bbdbdc",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdbe8`](#insn-00bbdbe8)

~~~json
{
  "source": "00bbdbe8",
  "target": "011564c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdbec`](#insn-00bbdbec)

~~~json
{
  "source": "00bbdbec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

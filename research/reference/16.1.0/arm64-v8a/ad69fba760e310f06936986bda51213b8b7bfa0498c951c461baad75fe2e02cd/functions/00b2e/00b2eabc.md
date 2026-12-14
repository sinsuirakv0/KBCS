# 00b2eabc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b2b180`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b180.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0060.md#compare-0444f637062be3fbb51ec8cd04ca46af)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b2eabc",
  "name": "FUN_00b2eabc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ae27a22abc8290aa7a72f6b71ca9ac3dece60a67bc84ed5b160b3fc396cedec3",
  "source_text_sha256": "ae27a22abc8290aa7a72f6b71ca9ac3dece60a67bc84ed5b160b3fc396cedec3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b2eabc",
        "00b2eacf"
      ]
    ],
    "bytes_sha256": "797cf46651f73c94052a0c656fbd00d99e3868024a4322893e49b4192bd8b9b0",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b2e928](../00b2e/00b2e928.md)

## 呼び出し先

- [0043dd18](../0043d/0043dd18.md)

## 関連文字列（未確認候補）

~~~text
"vector"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 119 bytes

~~~c

void FUN_00b2eabc(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_0043dd18("vector");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b2eabc"></a> `00b2eabc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00b2eac0"></a> `00b2eac0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b2eac4"></a> `00b2eac4` | `40 bc ff d0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00b2eac8"></a> `00b2eac8` | `00 70 34 91` | add x0,x0,#0xd1c | `FALL_THROUGH`
<a id="insn-00b2eacc"></a> `00b2eacc` | `93 3c e4 97` | bl 0x0043dd18 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b2eabc`](#insn-00b2eabc) 範囲 `[['00b2eabc', '00b2eacf']]`

## 命令位置別の参照

- [`00b2eabc`](#insn-00b2eabc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b2eac8`](#insn-00b2eac8) → `002b8d1c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b2eacc`](#insn-00b2eacc) → [`0043dd18`](../0043d/0043dd18.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd18` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b2eabc`](#insn-00b2eabc)

~~~json
{
  "source": "00b2eabc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b2eac8`](#insn-00b2eac8)

~~~json
{
  "source": "00b2eac8",
  "target": "002b8d1c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8d1c",
  "offset": 0,
  "size": 7,
  "datatype": "string",
  "bytes": "766563746f7200",
  "capture_start": "002b8d1c",
  "capture_bytes": 7,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b2eacc`](#insn-00b2eacc)

~~~json
{
  "source": "00b2eacc",
  "target": "0043dd18",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00abdd6c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abaa30`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-774ab4de4641fb5b7108846115ae8b26)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abdd6c",
  "name": "FUN_00abdd6c",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f4bd7014a4adcf1164ddb9e034f9f3892c748181e100a9217d2ebfdc5dc40d79",
  "source_text_sha256": "f4bd7014a4adcf1164ddb9e034f9f3892c748181e100a9217d2ebfdc5dc40d79",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abdd6c",
        "00abdd7f"
      ]
    ],
    "bytes_sha256": "80e07243de83f5c06feb3d364400e857e3f9cff9d271de2c754abf3c327b1729",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00abdbdc](../00abd/00abdbdc.md)
- [00abddd4](../00abd/00abddd4.md)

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

void FUN_00abdd6c(void)

{
                    /* WARNING: Subroutine does not return */
  FUN_0043dd18("vector");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abdd6c"></a> `00abdd6c` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00abdd70"></a> `00abdd70` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abdd74"></a> `00abdd74` | `c0 bf ff f0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abdd78"></a> `00abdd78` | `00 70 34 91` | add x0,x0,#0xd1c | `FALL_THROUGH`
<a id="insn-00abdd7c"></a> `00abdd7c` | `e7 ff e5 97` | bl 0x0043dd18 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abdd6c`](#insn-00abdd6c) 範囲 `[['00abdd6c', '00abdd7f']]`

## 命令位置別の参照

- [`00abdd6c`](#insn-00abdd6c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdd78`](#insn-00abdd78) → `002b8d1c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abdd7c`](#insn-00abdd7c) → [`0043dd18`](../0043d/0043dd18.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd18` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abdd6c`](#insn-00abdd6c)

~~~json
{
  "source": "00abdd6c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdd78`](#insn-00abdd78)

~~~json
{
  "source": "00abdd78",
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
- 参照命令 [`00abdd7c`](#insn-00abdd7c)

~~~json
{
  "source": "00abdd7c",
  "target": "0043dd18",
  "target_space": "ram",
  "resolution": "function"
}
~~~

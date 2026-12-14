# 00bffab8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0141.md#review-6a7843122e4e5663e6206238ffbeae95)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffab8",
  "name": "FUN_00bffab8",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9f414de4b0854fb4d48fa3ccf27db1f51b6efae79b5b7322e602e116ff5872ce",
  "source_text_sha256": "9f414de4b0854fb4d48fa3ccf27db1f51b6efae79b5b7322e602e116ff5872ce",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffab8",
        "00bffac7"
      ]
    ],
    "bytes_sha256": "298b7f5315c6374553635df8979aa6528855c216ba748b3223a23b079f3ec93e",
    "instruction_count": 4,
    "instruction_bytes": 16,
    "body_bytes": 16,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

## 関連文字列（未確認候補）

~~~text
"iostream"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 54 bytes

~~~c

char * FUN_00bffab8(void)

{
  return "iostream";
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffab8"></a> `00bffab8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bffabc"></a> `00bffabc` | `c0 b5 ff f0` | adrp x0,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bffac0"></a> `00bffac0` | `00 c0 2b 91` | add x0,x0,#0xaf0 | `FALL_THROUGH`
<a id="insn-00bffac4"></a> `00bffac4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffab8`](#insn-00bffab8) 範囲 `[['00bffab8', '00bffac7']]`

## 命令位置別の参照

- [`00bffac0`](#insn-00bffac0) → `002baaf0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffac0`](#insn-00bffac0)

~~~json
{
  "source": "00bffac0",
  "target": "002baaf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baaf0",
  "offset": 0,
  "size": 9,
  "datatype": "string",
  "bytes": "696f73747265616d00",
  "capture_start": "002baaf0",
  "capture_bytes": 9,
  "capture_state": "complete_static_bytes"
}
~~~

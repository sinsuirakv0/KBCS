# 00c2bcdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c283a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c283a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/detail_skipped-0006.md#compare-4e195fd6b8ae3ec9667d8f51c536375f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2bcdc",
  "name": "_ZNKSt6__ndk15ctypeIcE9do_narrowEcc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "71d3977656ac025ef513f3e4d5fd7a0f31757e10d17e4683fe0e3f322015c756",
  "source_text_sha256": "71d3977656ac025ef513f3e4d5fd7a0f31757e10d17e4683fe0e3f322015c756",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2bcdc",
        "00c2bcef"
      ]
    ],
    "bytes_sha256": "f8318691a262e27b67e4b7f9a9db6a417b6582e13b89195f6e0006c1eeb5565e",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 282 bytes

~~~c

undefined4
_ZNKSt6__ndk15ctypeIcE9do_narrowEcc(undefined8 param_1,undefined4 param_2,undefined4 param_3)

{
                    /* try { // try from 00c2bce0 to 00d2bd57 has its CatchHandler @ 00c2d8bc */
  if (-1 < (char)param_2) {
    param_3 = param_2;
  }
  return param_3;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2bcdc"></a> `00c2bcdc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c2bce0"></a> `00c2bce0` | `28 1c 00 13` | sxtb w8,w1 | `FALL_THROUGH`
<a id="insn-00c2bce4"></a> `00c2bce4` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00c2bce8"></a> `00c2bce8` | `40 b0 81 1a` | csel w0,w2,w1,lt | `FALL_THROUGH`
<a id="insn-00c2bcec"></a> `00c2bcec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2bcdc`](#insn-00c2bcdc) 範囲 `[['00c2bcdc', '00c2bcdf']]`
  - `FALL_THROUGH` [`00c2bcdc`](#insn-00c2bcdc) → [`00c2bce0`](#insn-00c2bce0)
- ブロック [`00c2bce0`](#insn-00c2bce0) 範囲 `[['00c2bce0', '00c2bcef']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


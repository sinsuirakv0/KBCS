# 00c1bdec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c184b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c184b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0081.md#compare-fd35abc6e92f89b5189fac99f85d4033)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c1bdec",
  "name": "_ZNKSt6__ndk110moneypunctIcLb0EE16do_thousands_sepEv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f9a9b7d590fb712e58747c4db1be7dbe488482d113953094c03b34498b1ae370",
  "source_text_sha256": "f9a9b7d590fb712e58747c4db1be7dbe488482d113953094c03b34498b1ae370",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c1bdec",
        "00c1bdf7"
      ]
    ],
    "bytes_sha256": "2cfba958b14e215f321f69d98c8007a0612625e0073c98911230073def1d263d",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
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

## 疑似コード / UTF-8 189 bytes

~~~c

undefined8 _ZNKSt6__ndk110moneypunctIcLb0EE16do_thousands_sepEv(void)

{
                    /* try { // try from 00c1bdf0 to 00d1bdfb has its CatchHandler @ 00c1f8b0 */
  return 0xff;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c1bdec"></a> `00c1bdec` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c1bdf0"></a> `00c1bdf0` | `e0 1f 80 52` | mov w0,#0xff | `FALL_THROUGH`
<a id="insn-00c1bdf4"></a> `00c1bdf4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c1bdec`](#insn-00c1bdec) 範囲 `[['00c1bdec', '00c1bdef']]`
  - `FALL_THROUGH` [`00c1bdec`](#insn-00c1bdec) → [`00c1bdf0`](#insn-00c1bdf0)
- ブロック [`00c1bdf0`](#insn-00c1bdf0) 範囲 `[['00c1bdf0', '00c1bdf7']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


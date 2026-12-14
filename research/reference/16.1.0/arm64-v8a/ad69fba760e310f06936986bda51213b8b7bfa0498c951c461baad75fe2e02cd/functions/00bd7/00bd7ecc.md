# 00bd7ecc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd4590`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4590.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-a19f733ebf9cdaedc7476495207a3fa8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7ecc",
  "name": "_ZN8firebase4auth27too_many_requests_exception8GetClassEv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "904b6daaa922d4f8aeb04297b1a42511881068bfa58d2c551688b13f8423c3ec",
  "source_text_sha256": "904b6daaa922d4f8aeb04297b1a42511881068bfa58d2c551688b13f8423c3ec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7ecc",
        "00bd7ed7"
      ]
    ],
    "bytes_sha256": "a94191f257e002da0010cd68c31c5142dd8fe9dc67c55b736a371a22d24bed81",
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

## 疑似コード / UTF-8 105 bytes

~~~c

undefined8 _ZN8firebase4auth27too_many_requests_exception8GetClassEv(void)

{
  return DAT_01156bb8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7ecc"></a> `00bd7ecc` | `e8 2b 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7ed0"></a> `00bd7ed0` | `00 dd 45 f9` | ldr x0,[x8, #0xbb8] | `FALL_THROUGH`
<a id="insn-00bd7ed4"></a> `00bd7ed4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7ecc`](#insn-00bd7ecc) 範囲 `[['00bd7ecc', '00bd7ed7']]`

## 命令位置別の参照

- [`00bd7ed0`](#insn-00bd7ed0) → `01156bb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7ed0`](#insn-00bd7ed0)

~~~json
{
  "source": "00bd7ed0",
  "target": "01156bb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156bb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~

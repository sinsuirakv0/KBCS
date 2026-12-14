# 008aafdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0112.md#review-647f62186c115af40585185030193b5e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008aafdc",
  "name": "FUN_008aafdc",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "538feff1a395be970e1b765ea6c772356cd658e06ad968fc4bedff6922f29d44",
  "source_text_sha256": "538feff1a395be970e1b765ea6c772356cd658e06ad968fc4bedff6922f29d44",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008aafdc",
        "008aafeb"
      ]
    ],
    "bytes_sha256": "589160e040e0322624fceb0814f898c45df63fae54a3d14d3c8ae592b3875781",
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

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 204 bytes

~~~c

void FUN_008aafdc(undefined8 param_1,undefined8 *param_2)

{
  *param_2 = &PTR_FUN_00c87d50;
                    /* try { // try from 008aafe8 to 009aafef has its CatchHandler @ 008ab5b0 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008aafdc"></a> `008aafdc` | `e8 1e 00 b0` | adrp x8,0xc87000 | `FALL_THROUGH`
<a id="insn-008aafe0"></a> `008aafe0` | `08 41 35 91` | add x8,x8,#0xd50 | `FALL_THROUGH`
<a id="insn-008aafe4"></a> `008aafe4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-008aafe8"></a> `008aafe8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008aafdc`](#insn-008aafdc) 範囲 `[['008aafdc', '008aafe7']]`
  - `FALL_THROUGH` [`008aafe4`](#insn-008aafe4) → [`008aafe8`](#insn-008aafe8)
- ブロック [`008aafe8`](#insn-008aafe8) 範囲 `[['008aafe8', '008aafeb']]`

## 命令位置別の参照

- [`008aafe4`](#insn-008aafe4) → `00c87d50`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008aafe4`](#insn-008aafe4)

~~~json
{
  "source": "008aafe4",
  "target": "00c87d50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c87d50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~

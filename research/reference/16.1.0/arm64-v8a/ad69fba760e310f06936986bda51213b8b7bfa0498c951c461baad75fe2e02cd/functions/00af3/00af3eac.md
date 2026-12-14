# 00af3eac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0131.md#review-5dec95c5781b5b8aebbfeb1e0e83e600)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af3eac",
  "name": "FUN_00af3eac",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "73e1c7648f322c7221c534e44839724e7a87f74e07b928901b1c4005d4cc38df",
  "source_text_sha256": "73e1c7648f322c7221c534e44839724e7a87f74e07b928901b1c4005d4cc38df",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af3eac",
        "00af3eb7"
      ]
    ],
    "bytes_sha256": "a63af6461362654ae35f1e1e3a55eabfa5136b5b3657a2d7f50b5e7aa9965c2c",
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

## 疑似コード / UTF-8 218 bytes

~~~c

pointer_____offset_0x10___ * FUN_00af3eac(void)

{
                    /* try { // try from 00af3eb4 to 00bf3ebb has its CatchHandler @ 00af4214 */
  return &PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c932a8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af3eac"></a> `00af3eac` | `00 0d 00 90` | adrp x0,0xc93000 | `FALL_THROUGH`
<a id="insn-00af3eb0"></a> `00af3eb0` | `00 a0 0a 91` | add x0,x0,#0x2a8 | `FALL_THROUGH`
<a id="insn-00af3eb4"></a> `00af3eb4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af3eac`](#insn-00af3eac) 範囲 `[['00af3eac', '00af3eb3']]`
  - `FALL_THROUGH` [`00af3eb0`](#insn-00af3eb0) → [`00af3eb4`](#insn-00af3eb4)
- ブロック [`00af3eb4`](#insn-00af3eb4) 範囲 `[['00af3eb4', '00af3eb7']]`

## 命令位置別の参照

- [`00af3eb0`](#insn-00af3eb0) → `00c932a8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af3eb0`](#insn-00af3eb0)

~~~json
{
  "source": "00af3eb0",
  "target": "00c932a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c932a8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~

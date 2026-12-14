# 00af6edc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0132.md#review-62a325a0fd816636e56eba0eb4b4be09)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af6edc",
  "name": "FUN_00af6edc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0d9bb160664c2ae08971a777b44d9c2aeef26410c7117a494f6b420754fd0b5a",
  "source_text_sha256": "0d9bb160664c2ae08971a777b44d9c2aeef26410c7117a494f6b420754fd0b5a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af6edc",
        "00af6ee3"
      ]
    ],
    "bytes_sha256": "d693213f5de8c39d428d4ed37b2d3547c1640ed6eae05316c46b65358727f308",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f58fc](../005f5/005f58fc.md)
- [005f6344](../005f6/005f6344.md)
- [0070a408](../0070a/0070a408.md)

## 呼び出し先

- [00af8d9c](../00af8/00af8d9c.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 82 bytes

~~~c

void FUN_00af6edc(undefined8 param_1)

{
  FUN_00af8d9c(param_1,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af6edc"></a> `00af6edc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af6ee0"></a> `00af6ee0` | `af 07 00 14` | b 0x00af8d9c | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af6edc`](#insn-00af6edc) 範囲 `[['00af6edc', '00af6ee3']]`

## 命令位置別の参照

- [`00af6ee0`](#insn-00af6ee0) → [`00af8d9c`](../00af8/00af8d9c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00af8d9c` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af6ee0`](#insn-00af6ee0)

~~~json
{
  "source": "00af6ee0",
  "target": "00af8d9c",
  "target_space": "ram",
  "resolution": "function"
}
~~~

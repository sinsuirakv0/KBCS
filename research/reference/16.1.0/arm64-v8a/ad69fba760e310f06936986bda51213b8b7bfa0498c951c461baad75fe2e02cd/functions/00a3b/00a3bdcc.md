# 00a3bdcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a38c24`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a38/00a38c24.md) · 移動量 `+0x31a8`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0056.md#compare-d568f1b2196d9b347c6d73cea562de3d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a3bdcc",
  "name": "FUN_00a3bdcc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cf0795dbb7b142b6d73f369723903ed8ed80e5c8c4b3d121450f1d66dc2c5904",
  "source_text_sha256": "cf0795dbb7b142b6d73f369723903ed8ed80e5c8c4b3d121450f1d66dc2c5904",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a3bdcc",
        "00a3bdd3"
      ]
    ],
    "bytes_sha256": "17cc0856ec0ddb478c5e4fd6857de6e98d688e40671b7869cf46922cedcb98b0",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0062e508](../0062e/0062e508.md)
- [00727988](../00727/00727988.md)
- [00735228](../00735/00735228.md)
- [00747cf4](../00747/00747cf4.md)
- [0075dec0](../0075d/0075dec0.md)
- [0075fc58](../0075f/0075fc58.md)
- [00761080](../00761/00761080.md)
- [007669d0](../00766/007669d0.md)
- [0083d344](../0083d/0083d344.md)
- [00873e50](../00873/00873e50.md)
- [009ada9c](../009ad/009ada9c.md)
- [009b1954](../009b1/009b1954.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 87 bytes

~~~c

undefined4 FUN_00a3bdcc(long param_1)

{
  return *(undefined4 *)(param_1 + 0x5c);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a3bdcc"></a> `00a3bdcc` | `00 5c 40 b9` | ldr w0,[x0, #0x5c] | `FALL_THROUGH`
<a id="insn-00a3bdd0"></a> `00a3bdd0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a3bdcc`](#insn-00a3bdcc) 範囲 `[['00a3bdcc', '00a3bdd3']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


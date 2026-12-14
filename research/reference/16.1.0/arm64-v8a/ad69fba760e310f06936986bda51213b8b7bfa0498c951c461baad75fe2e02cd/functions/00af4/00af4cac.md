# 00af4cac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00af1980`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af1980.md) · 移動量 `+0x332c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0018.md#compare-b90a0a4221f27ffe4198e94695050e0f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af4cac",
  "name": "_ZdlPv",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9a5cd6d475e97f68e573477f67e495e60af718f148c9a6124883f533bd46463b",
  "source_text_sha256": "9a5cd6d475e97f68e573477f67e495e60af718f148c9a6124883f533bd46463b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af4cac",
        "00af4caf"
      ]
    ],
    "bytes_sha256": "d9281f30872230f03686a4145f33539ac0b45118a7e0bc06bc2951e5ce538546",
    "instruction_count": 1,
    "instruction_bytes": 4,
    "body_bytes": 4,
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

## 疑似コード / UTF-8 253 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _ZdlPv(void *__ptr)

{
                    /* try { // try from 00af4cac to 00bf4cb7 has its CatchHandler @ 00af5118 */
  (*(code *)PTR__ZdlPv_00ca0f68)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af4cac"></a> `00af4cac` | `95 9f 05 14` | b 0x00c5cb00 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00af4cac`](#insn-00af4cac) 範囲 `[['00af4cac', '00af4caf']]`
  - `UNCONDITIONAL_JUMP` [`00af4cac`](#insn-00af4cac) → [`00c5cb00`](../00c5c/00c5cb00.md)

## 命令位置別の参照

- [`00af4cac`](#insn-00af4cac) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af4cac`](#insn-00af4cac)

~~~json
{
  "source": "00af4cac",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 007adbbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007ab960`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab960.md) · 移動量 `+0x225c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0009.md#compare-233f3d637b3258676ebfe5016c288093)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007adbbc",
  "name": "FUN_007adbbc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5525d1108668967428b21d4ba1b4a2c20da6973188edccc286d8b38812dda6ba",
  "source_text_sha256": "5525d1108668967428b21d4ba1b4a2c20da6973188edccc286d8b38812dda6ba",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007adbbc",
        "007adbc3"
      ]
    ],
    "bytes_sha256": "cc67f2f7a051c5bd40faa3b4b290902ba8415f219c2c0333fc740319d296630f",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a2f824](../00a2f/00a2f824.md)

## 呼び出し先

- [007b4394](../007b4/007b4394.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 82 bytes

~~~c

void FUN_007adbbc(undefined8 *param_1)

{
  FUN_007b4394(*param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007adbbc"></a> `007adbbc` | `00 00 40 f9` | ldr x0,[x0] | `FALL_THROUGH`
<a id="insn-007adbc0"></a> `007adbc0` | `f5 19 00 14` | b 0x007b4394 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007adbbc`](#insn-007adbbc) 範囲 `[['007adbbc', '007adbc3']]`

## 命令位置別の参照

- [`007adbc0`](#insn-007adbc0) → [`007b4394`](../007b4/007b4394.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `007b4394` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007adbc0`](#insn-007adbc0)

~~~json
{
  "source": "007adbc0",
  "target": "007b4394",
  "target_space": "ram",
  "resolution": "function"
}
~~~

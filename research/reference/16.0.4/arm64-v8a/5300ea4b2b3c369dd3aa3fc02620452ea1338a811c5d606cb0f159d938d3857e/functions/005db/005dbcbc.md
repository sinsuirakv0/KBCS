# 005dbcbc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `005dbcac`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005db/005dbcac.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/0-1/machine_only_observed-0004.md#compare-eefad9469bcb9488c10916af092bab7b)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版 v16.1.0**
  - 採用 · [関数詳細 `005ddee8`](../../../../../16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005dd/005ddee8.md) · 移動量 `+0x222c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0004.md#compare-628766111ccbd2d60f33bd1f4002f5b2)
  - [v16.1.0の関数一覧](../../../../../16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/README.md)

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005dbcbc",
  "name": "_ZdlPv",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c08683a008aef9df5e3543be74eb56de0e2f8a62d80db669b7f2cc0e4aa2a6cd",
  "source_text_sha256": "c08683a008aef9df5e3543be74eb56de0e2f8a62d80db669b7f2cc0e4aa2a6cd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005dbcbc",
        "005dbcbf"
      ]
    ],
    "bytes_sha256": "eec4cb3d5478ac4c4fa5fd0ab509486d7e1514b5fd8c32a19f3817f42007cace",
    "instruction_count": 1,
    "instruction_bytes": 4,
    "body_bytes": 4,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005c92fc](../005c9/005c92fc.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 156 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _ZdlPv(void *__ptr)

{
  (*(code *)PTR__ZdlPv_00c9d248)();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005dbcbc"></a> `005dbcbc` | `49 f5 19 14` | b 0x00c591e0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`005dbcbc`](#insn-005dbcbc) 範囲 `[['005dbcbc', '005dbcbf']]`
  - `UNCONDITIONAL_JUMP` [`005dbcbc`](#insn-005dbcbc) → [`00c591e0`](../00c59/00c591e0.md)

## 命令位置別の参照

- [`005dbcbc`](#insn-005dbcbc) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005dbcbc`](#insn-005dbcbc)

~~~json
{
  "source": "005dbcbc",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

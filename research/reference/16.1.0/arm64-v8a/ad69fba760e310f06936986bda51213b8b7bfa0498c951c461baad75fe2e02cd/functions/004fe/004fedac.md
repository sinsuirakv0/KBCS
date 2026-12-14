# 004fedac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004fcb7c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb7c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0002.md#compare-d40ee5b827da9b13419d5e7b5aab798b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004fedac",
  "name": "_ZN5Botan2OS14get_process_idEv",
  "size": 4,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "38e6b7a37c5f5f095855c9a29bf6024463345ec245f6dcae0d6dbf91fbdbcce3",
  "source_text_sha256": "38e6b7a37c5f5f095855c9a29bf6024463345ec245f6dcae0d6dbf91fbdbcce3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004fedac",
        "004fedaf"
      ]
    ],
    "bytes_sha256": "8564110a65bb74dc0b42081e1b0f90d54d985c529aca2c70268efcc244da2c7a",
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

## 疑似コード / UTF-8 210 bytes

~~~c

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

__pid_t _ZN5Botan2OS14get_process_idEv(void)

{
  __pid_t _Var1;
  
  _Var1 = (*(code *)PTR_getpid_00ca1c58)();
  return _Var1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004fedac"></a> `004fedac` | `cd 7d 1d 14` | b 0x00c5e4e0 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`004fedac`](#insn-004fedac) 範囲 `[['004fedac', '004fedaf']]`
  - `UNCONDITIONAL_JUMP` [`004fedac`](#insn-004fedac) → [`00c5e4e0`](../00c5e/00c5e4e0.md)

## 命令位置別の参照

- [`004fedac`](#insn-004fedac) → [`00c5e4e0`](../00c5e/00c5e4e0.md) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `00c5e4e0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004fedac`](#insn-004fedac)

~~~json
{
  "source": "004fedac",
  "target": "00c5e4e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bffc0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc2d0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0020.md#compare-b5beca9373f6a5905e6527ae511f67ed)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffc0c",
  "name": "_ZNSt6__ndk18ios_base7failureD1Ev",
  "size": 8,
  "external": 0,
  "thunk": 1,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bddde2b3a31e6a66e527464789f8cd933fc2d9b261dd2402ee020c404f73572b",
  "source_text_sha256": "bddde2b3a31e6a66e527464789f8cd933fc2d9b261dd2402ee020c404f73572b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffc0c",
        "00bffc13"
      ]
    ],
    "bytes_sha256": "e56f39f89c38401150ecb0627dde8e31eee0dc9fa17e56b5d1227b095fc7302b",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62f10](../00c62/00c62f10.md)

## 呼び出し先

- [00c62dc0](../00c62/00c62dc0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 98 bytes

~~~c

void _ZNSt6__ndk18ios_base7failureD1Ev(void)

{
  _ZNSt6__ndk112system_errorD1Ev();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffc0c"></a> `00bffc0c` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bffc10"></a> `00bffc10` | `6c 8c 01 14` | b 0x00c62dc0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffc0c`](#insn-00bffc0c) 範囲 `[['00bffc0c', '00bffc13']]`

## 命令位置別の参照

- [`00bffc10`](#insn-00bffc10) → [`00c62dc0`](../00c62/00c62dc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62dc0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffc10`](#insn-00bffc10)

~~~json
{
  "source": "00bffc10",
  "target": "00c62dc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

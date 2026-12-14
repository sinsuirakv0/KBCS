# 00bbbce4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb83a8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83a8.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0020.md#compare-e53ab9326c9e13b1a796b7756f46268b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbce4",
  "name": "_ZN8firebase9messaging16PollableListener22OnRegistrationReceivedEPKc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "899e77da38512ab69d51a721a8b84e280828d898b0fbf947951c3f12a7bcbfeb",
  "source_text_sha256": "899e77da38512ab69d51a721a8b84e280828d898b0fbf947951c3f12a7bcbfeb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbce4",
        "00bbbceb"
      ]
    ],
    "bytes_sha256": "714b67861084002e9f1cc1144e3047b5dd7513e4af52588507d341ff01e0004c",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c61fa0](../00c61/00c61fa0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 224 bytes

~~~c

void _ZN8firebase9messaging16PollableListener22OnRegistrationReceivedEPKc(long param_1)

{
  _ZN8firebase9messaging20PollableListenerImpl22OnRegistrationReceivedEPKc
            (*(undefined8 *)(param_1 + 8));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbce4"></a> `00bbbce4` | `00 04 40 f9` | ldr x0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bbbce8"></a> `00bbbce8` | `ae 98 02 14` | b 0x00c61fa0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbce4`](#insn-00bbbce4) 範囲 `[['00bbbce4', '00bbbceb']]`

## 命令位置別の参照

- [`00bbbce8`](#insn-00bbbce8) → [`00c61fa0`](../00c61/00c61fa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61fa0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbce8`](#insn-00bbbce8)

~~~json
{
  "source": "00bbbce8",
  "target": "00c61fa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

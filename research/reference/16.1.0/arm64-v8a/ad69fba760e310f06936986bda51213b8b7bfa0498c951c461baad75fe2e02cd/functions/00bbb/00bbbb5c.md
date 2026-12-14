# 00bbbb5c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb8220`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8220.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0020.md#compare-2df1f4f6569cf40a592b51f0923b1d9b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbb5c",
  "name": "_ZN8firebase9messaging16PollableListener9OnMessageERKNS0_7MessageE",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5c42aefa12720d4403731c16955ccabd0534a0c63cf4f81576c93b64a2558809",
  "source_text_sha256": "5c42aefa12720d4403731c16955ccabd0534a0c63cf4f81576c93b64a2558809",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbb5c",
        "00bbbb63"
      ]
    ],
    "bytes_sha256": "ba48343ee1ebf0bd844d8e2724fb37f8f8ac744e9f901a7cb1ac044f9fa2fc8e",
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

- [00c61fc0](../00c61/00c61fc0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 220 bytes

~~~c

void _ZN8firebase9messaging16PollableListener9OnMessageERKNS0_7MessageE(long param_1)

{
  _ZN8firebase9messaging20PollableListenerImpl9OnMessageERKNS0_7MessageE
            (*(undefined8 *)(param_1 + 8));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbb5c"></a> `00bbbb5c` | `00 04 40 f9` | ldr x0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bbbb60"></a> `00bbbb60` | `18 99 02 14` | b 0x00c61fc0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbb5c`](#insn-00bbbb5c) 範囲 `[['00bbbb5c', '00bbbb63']]`

## 命令位置別の参照

- [`00bbbb60`](#insn-00bbbb60) → [`00c61fc0`](../00c61/00c61fc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61fc0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbb60`](#insn-00bbbb60)

~~~json
{
  "source": "00bbbb60",
  "target": "00c61fc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

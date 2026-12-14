# 00c0bbac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c08270`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08270.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/detail_skipped-0006.md#compare-2af31ee5a8183ccd6ce1233297d033aa)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0bbac",
  "name": "FUN_00c0bbac",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c5a31a0059f8b495f6791840f6f5d3669e2754dcad87aec84381c9032e925dae",
  "source_text_sha256": "c5a31a0059f8b495f6791840f6f5d3669e2754dcad87aec84381c9032e925dae",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0bbac",
        "00c0bbb7"
      ]
    ],
    "bytes_sha256": "bf733e8e66bc4f6db85d718f484a142c0dd07629b5d02855c81302a812230a46",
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

- [00c0bce0](../00c0b/00c0bce0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 82 bytes

~~~c

void FUN_00c0bbac(undefined8 param_1)

{
  FUN_00c0bce0(param_1,1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0bbac"></a> `00c0bbac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c0bbb0"></a> `00c0bbb0` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00c0bbb4"></a> `00c0bbb4` | `4b 00 00 14` | b 0x00c0bce0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c0bbac`](#insn-00c0bbac) 範囲 `[['00c0bbac', '00c0bbb7']]`

## 命令位置別の参照

- [`00c0bbb4`](#insn-00c0bbb4) → [`00c0bce0`](00c0bce0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c0bce0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0bbb4`](#insn-00c0bbb4)

~~~json
{
  "source": "00c0bbb4",
  "target": "00c0bce0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

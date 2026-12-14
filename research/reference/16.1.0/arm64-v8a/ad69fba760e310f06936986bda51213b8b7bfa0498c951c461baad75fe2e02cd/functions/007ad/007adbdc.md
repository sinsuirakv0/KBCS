# 007adbdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0100.md#review-645233b2b97dc0e2a51c5550d79f8f50)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007adbdc",
  "name": "FUN_007adbdc",
  "size": 20,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4759a5c3ca21e8318580fd88123c9953a2055936c83d7b04337b98f7c4cde0a8",
  "source_text_sha256": "4759a5c3ca21e8318580fd88123c9953a2055936c83d7b04337b98f7c4cde0a8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007adbdc",
        "007adbef"
      ]
    ],
    "bytes_sha256": "9221e26261d634579685f188767d1b525e3f85e88307425796d9ead280ade2e7",
    "instruction_count": 5,
    "instruction_bytes": 20,
    "body_bytes": 20,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00851e40](../00851/00851e40.md)
- [008552c8](../00855/008552c8.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 150 bytes

~~~c

void FUN_007adbdc(undefined8 *param_1)

{
  if ((undefined2 *)*param_1 != (undefined2 *)0x0) {
    *(undefined2 *)*param_1 = 0x100;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007adbdc"></a> `007adbdc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-007adbe0"></a> `007adbe0` | `68 00 00 b4` | cbz x8,0x007adbec | `CONDITIONAL_JUMP`
<a id="insn-007adbe4"></a> `007adbe4` | `09 20 80 52` | mov w9,#0x100 | `FALL_THROUGH`
<a id="insn-007adbe8"></a> `007adbe8` | `09 01 00 79` | strh w9,[x8] | `FALL_THROUGH`
<a id="insn-007adbec"></a> `007adbec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007adbdc`](#insn-007adbdc) 範囲 `[['007adbdc', '007adbe3']]`
  - `CONDITIONAL_JUMP` [`007adbe0`](#insn-007adbe0) → [`007adbec`](#insn-007adbec)
  - `FALL_THROUGH` [`007adbe0`](#insn-007adbe0) → [`007adbe4`](#insn-007adbe4)
- ブロック [`007adbe4`](#insn-007adbe4) 範囲 `[['007adbe4', '007adbeb']]`
  - `FALL_THROUGH` [`007adbe8`](#insn-007adbe8) → [`007adbec`](#insn-007adbec)
- ブロック [`007adbec`](#insn-007adbec) 範囲 `[['007adbec', '007adbef']]`

## 命令位置別の参照

- [`007adbe0`](#insn-007adbe0) → [`007adbec`](#insn-007adbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007adbe0`](#insn-007adbe0)

~~~json
{
  "source": "007adbe0",
  "target": "007adbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

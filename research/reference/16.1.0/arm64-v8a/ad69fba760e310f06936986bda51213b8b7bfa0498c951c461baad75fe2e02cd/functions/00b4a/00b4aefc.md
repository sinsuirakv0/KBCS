# 00b4aefc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b475c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0005.md#compare-49d9afbc52cbf3dc798d93ddc0c56e0b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4aefc",
  "name": "_ZN8firebase4util10uribuilder8GetClassEv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dab021d198ec5623b91161fb8d5723aaa57b063558a4d9ce70d72337798fe0bb",
  "source_text_sha256": "dab021d198ec5623b91161fb8d5723aaa57b063558a4d9ce70d72337798fe0bb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4aefc",
        "00b4af07"
      ]
    ],
    "bytes_sha256": "5e9474d093d47cbba536a8f3f7d39f5329e824fd0e68ef98dc9ee35cbd1a0cb3",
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

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 88 bytes

~~~c

undefined8 _ZN8firebase4util10uribuilder8GetClassEv(void)

{
  return DAT_011558a8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4aefc"></a> `00b4aefc` | `48 30 00 f0` | adrp x8,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4af00"></a> `00b4af00` | `00 55 44 f9` | ldr x0,[x8, #0x8a8] | `FALL_THROUGH`
<a id="insn-00b4af04"></a> `00b4af04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4aefc`](#insn-00b4aefc) 範囲 `[['00b4aefc', '00b4af07']]`

## 命令位置別の参照

- [`00b4af00`](#insn-00b4af00) → `011558a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4af00`](#insn-00b4af00)

~~~json
{
  "source": "00b4af00",
  "target": "011558a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011558a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~

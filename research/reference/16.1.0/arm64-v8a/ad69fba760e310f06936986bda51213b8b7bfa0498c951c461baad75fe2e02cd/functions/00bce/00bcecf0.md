# 00bcecf0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb3b4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb3b4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-09a4d739d51a1398afff4191fe6216c1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcecf0",
  "name": "_ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1Ev",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0c5d9b9953f2097e83e587f5e0c017f733e4ac74956b961394832d3a1bf0a375",
  "source_text_sha256": "0c5d9b9953f2097e83e587f5e0c017f733e4ac74956b961394832d3a1bf0a375",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcecf0",
        "00bced07"
      ]
    ],
    "bytes_sha256": "320fa97ffbe0c06927b77c3df39c5e3de0c08042aef28ef3ae03056f60dbdcd2",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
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

## 疑似コード / UTF-8 289 bytes

~~~c

void _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1Ev(long *param_1)

{
  undefined *puVar1;
  
  puVar1 = PTR__ZTVN8firebase13remote_config32ConfigUpdateListenerRegistrationE_00ca0978;
  param_1[1] = 0;
  param_1[2] = 0;
  *param_1 = (long)(puVar1 + 0x10);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcecf0"></a> `00bcecf0` | `88 06 00 d0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcecf4"></a> `00bcecf4` | `08 bd 44 f9` | ldr x8,[x8, #0x978] | `FALL_THROUGH`
<a id="insn-00bcecf8"></a> `00bcecf8` | `1f fc 00 a9` | stp xzr,xzr,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcecfc"></a> `00bcecfc` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bced00"></a> `00bced00` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00bced04"></a> `00bced04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcecf0`](#insn-00bcecf0) 範囲 `[['00bcecf0', '00bced07']]`

## 命令位置別の参照

- [`00bcecf4`](#insn-00bcecf4) → `00ca0978`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bced00`](#insn-00bced00) → `00c968f8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[32]`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcecf4`](#insn-00bcecf4)

~~~json
{
  "source": "00bcecf4",
  "target": "00ca0978",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0978",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bced00`](#insn-00bced00)

~~~json
{
  "source": "00bced00",
  "target": "00c968f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c968e8",
  "offset": 16,
  "size": 32,
  "datatype": "undefined1[32]",
  "capture_state": "contains_relocation"
}
~~~

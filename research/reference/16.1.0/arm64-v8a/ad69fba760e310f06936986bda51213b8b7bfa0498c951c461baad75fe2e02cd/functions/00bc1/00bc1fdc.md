# 00bc1fdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bbe6a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0020.md#compare-022e9fa4b783e89dee0223ffbe65142a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc1fdc",
  "name": "_ZN8firebase6detail33DeleteTypedCompletionCallbackDataINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "af4c738e07f05ff93c3516b490cd8d3a96907f23850c96a2586dd928df8e478c",
  "source_text_sha256": "af4c738e07f05ff93c3516b490cd8d3a96907f23850c96a2586dd928df8e478c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc1fdc",
        "00bc1fe7"
      ]
    ],
    "bytes_sha256": "d67f58faea2eca5590d0aeee37814df5a1d0a7bbf0c910c0b3e62f50e99e2c7e",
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

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 250 bytes

~~~c

void _ZN8firebase6detail33DeleteTypedCompletionCallbackDataINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv
               (void *param_1)

{
  if (param_1 != (void *)0x0) {
    _ZdlPv(param_1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc1fdc"></a> `00bc1fdc` | `40 00 00 b4` | cbz x0,0x00bc1fe4 | `CONDITIONAL_JUMP`
<a id="insn-00bc1fe0"></a> `00bc1fe0` | `c8 6a 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-00bc1fe4"></a> `00bc1fe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc1fdc`](#insn-00bc1fdc) 範囲 `[['00bc1fdc', '00bc1fdf']]`
  - `CONDITIONAL_JUMP` [`00bc1fdc`](#insn-00bc1fdc) → [`00bc1fe4`](#insn-00bc1fe4)
  - `FALL_THROUGH` [`00bc1fdc`](#insn-00bc1fdc) → [`00bc1fe0`](#insn-00bc1fe0)
- ブロック [`00bc1fe0`](#insn-00bc1fe0) 範囲 `[['00bc1fe0', '00bc1fe3']]`
- ブロック [`00bc1fe4`](#insn-00bc1fe4) 範囲 `[['00bc1fe4', '00bc1fe7']]`

## 命令位置別の参照

- [`00bc1fdc`](#insn-00bc1fdc) → [`00bc1fe4`](#insn-00bc1fe4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc1fe0`](#insn-00bc1fe0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc1fdc`](#insn-00bc1fdc)

~~~json
{
  "source": "00bc1fdc",
  "target": "00bc1fe4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc1fe0`](#insn-00bc1fe0)

~~~json
{
  "source": "00bc1fe0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

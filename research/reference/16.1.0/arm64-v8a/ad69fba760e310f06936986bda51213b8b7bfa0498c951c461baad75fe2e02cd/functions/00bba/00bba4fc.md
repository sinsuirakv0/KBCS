# 00bba4fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb6bc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6bc0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-15b1a57def00ec3033c5989b80eec32b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba4fc",
  "name": "_ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED0Ev",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4ca3654ca2fae17a9a90c454e04a02edb57f5d866020ce84ae485904bb34e0dc",
  "source_text_sha256": "4ca3654ca2fae17a9a90c454e04a02edb57f5d866020ce84ae485904bb34e0dc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba4fc",
        "00bba51f"
      ]
    ],
    "bytes_sha256": "42841f00c2999644fa0c3776bae139258054303cccaa1c6943e5740972a68757",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c61e00](../00c61/00c61e00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 268 bytes

~~~c

void _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED0Ev(void *param_1)

{
  _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED2Ev();
                    /* try { // try from 00bba510 to 00cba5cb has its CatchHandler @ 00bb9324 */
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bba4fc"></a> `00bba4fc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba500"></a> `00bba500` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba504"></a> `00bba504` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba508"></a> `00bba508` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bba50c"></a> `00bba50c` | `3d 9e 02 94` | bl 0x00c61e00 | `UNCONDITIONAL_CALL`
<a id="insn-00bba510"></a> `00bba510` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba514"></a> `00bba514` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bba518"></a> `00bba518` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba51c"></a> `00bba51c` | `79 89 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba4fc`](#insn-00bba4fc) 範囲 `[['00bba4fc', '00bba50f']]`
  - `FALL_THROUGH` [`00bba50c`](#insn-00bba50c) → [`00bba510`](#insn-00bba510)
- ブロック [`00bba510`](#insn-00bba510) 範囲 `[['00bba510', '00bba51f']]`

## 命令位置別の参照

- [`00bba4fc`](#insn-00bba4fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba500`](#insn-00bba500) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba50c`](#insn-00bba50c) → [`00c61e00`](../00c61/00c61e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e00` · 推定シンボル `None` · 推定型 `None`
- [`00bba510`](#insn-00bba510) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba51c`](#insn-00bba51c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba4fc`](#insn-00bba4fc)

~~~json
{
  "source": "00bba4fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba500`](#insn-00bba500)

~~~json
{
  "source": "00bba500",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba50c`](#insn-00bba50c)

~~~json
{
  "source": "00bba50c",
  "target": "00c61e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba510`](#insn-00bba510)

~~~json
{
  "source": "00bba510",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba51c`](#insn-00bba51c)

~~~json
{
  "source": "00bba51c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

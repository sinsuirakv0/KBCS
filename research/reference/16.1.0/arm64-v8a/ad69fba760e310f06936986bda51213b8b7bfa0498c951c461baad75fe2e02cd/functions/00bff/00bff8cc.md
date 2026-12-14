# 00bff8cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfbf90`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-e683a6d1df5f90f5fbcfa31de27d437e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bff8cc",
  "name": "FUN_00bff8cc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "be68542e8946779cc278bb1e6a67432f85e800671d118fc9bc1d2b030a58c150",
  "source_text_sha256": "be68542e8946779cc278bb1e6a67432f85e800671d118fc9bc1d2b030a58c150",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bff8cc",
        "00bff903"
      ]
    ],
    "bytes_sha256": "f1c0c54f5f90384225c7d8fe8fb4d2b287f39f5abe4e448f2621a838492b190a",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cda0](../00c5c/00c5cda0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 160 bytes

~~~c

void FUN_00bff8cc(void *param_1)

{
  if (param_1 != (void *)0x0) {
    _ZNSt6__ndk115__thread_structD1Ev();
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
<a id="insn-00bff8cc"></a> `00bff8cc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bff8d0"></a> `00bff8d0` | `80 01 00 b4` | cbz x0,0x00bff900 | `CONDITIONAL_JUMP`
<a id="insn-00bff8d4"></a> `00bff8d4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bff8d8"></a> `00bff8d8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bff8dc"></a> `00bff8dc` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff8e0"></a> `00bff8e0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bff8e4"></a> `00bff8e4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bff8e8"></a> `00bff8e8` | `2e 75 01 94` | bl 0x00c5cda0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff8ec"></a> `00bff8ec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bff8f0"></a> `00bff8f0` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff8f4"></a> `00bff8f4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bff8f8"></a> `00bff8f8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff8fc"></a> `00bff8fc` | `81 74 01 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-00bff900"></a> `00bff900` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bff8cc`](#insn-00bff8cc) 範囲 `[['00bff8cc', '00bff8d3']]`
  - `CONDITIONAL_JUMP` [`00bff8d0`](#insn-00bff8d0) → [`00bff900`](#insn-00bff900)
  - `FALL_THROUGH` [`00bff8d0`](#insn-00bff8d0) → [`00bff8d4`](#insn-00bff8d4)
- ブロック [`00bff8d4`](#insn-00bff8d4) 範囲 `[['00bff8d4', '00bff8ff']]`
- ブロック [`00bff900`](#insn-00bff900) 範囲 `[['00bff900', '00bff903']]`

## 命令位置別の参照

- [`00bff8d0`](#insn-00bff8d0) → [`00bff900`](#insn-00bff900) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff8d8`](#insn-00bff8d8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff8dc`](#insn-00bff8dc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff8e8`](#insn-00bff8e8) → [`00c5cda0`](../00c5c/00c5cda0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cda0` · 推定シンボル `None` · 推定型 `None`
- [`00bff8f0`](#insn-00bff8f0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff8f4`](#insn-00bff8f4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff8fc`](#insn-00bff8fc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bff8d0`](#insn-00bff8d0)

~~~json
{
  "source": "00bff8d0",
  "target": "00bff900",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff8d8`](#insn-00bff8d8)

~~~json
{
  "source": "00bff8d8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff8dc`](#insn-00bff8dc)

~~~json
{
  "source": "00bff8dc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff8e8`](#insn-00bff8e8)

~~~json
{
  "source": "00bff8e8",
  "target": "00c5cda0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff8f0`](#insn-00bff8f0)

~~~json
{
  "source": "00bff8f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff8f4`](#insn-00bff8f4)

~~~json
{
  "source": "00bff8f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff8fc`](#insn-00bff8fc)

~~~json
{
  "source": "00bff8fc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

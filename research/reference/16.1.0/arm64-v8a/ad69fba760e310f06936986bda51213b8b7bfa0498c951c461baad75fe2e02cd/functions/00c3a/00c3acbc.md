# 00c3acbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c37380`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0083.md#compare-a5be2b97c54cc3ed95c9fc3ef7e9b6bf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3acbc",
  "name": "FUN_00c3acbc",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3a5ab67c3931f15e3e786bf44727d5b921c0ff0f6c88d1fd0a9c414ddcf50a1b",
  "source_text_sha256": "3a5ab67c3931f15e3e786bf44727d5b921c0ff0f6c88d1fd0a9c414ddcf50a1b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3acbc",
        "00c3ad03"
      ]
    ],
    "bytes_sha256": "27e72c0c14f3238cd9cfc4dc4f6bd3779e873136bfde51982a3880706daa15d0",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c61e20](../00c61/00c61e20.md)
- [00c63650](../00c63/00c63650.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 333 bytes

~~~c

void FUN_00c3acbc(long *param_1)

{
  *param_1 = (long)(PTR__ZTVNSt6__ndk112ctype_bynameIwEE_00ca0e28 + 0x10);
  freelocale((__locale_t)param_1[2]);
  _ZNSt6__ndk116__narrow_to_utf8ILm16EED1Ev(param_1);
                    /* try { // try from 00c3acf0 to 00d3ad03 has its CatchHandler @ 00c3ad74 */
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3acbc"></a> `00c3acbc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3acc0"></a> `00c3acc0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00c3acc4"></a> `00c3acc4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3acc8"></a> `00c3acc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3accc"></a> `00c3accc` | `28 03 00 d0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00c3acd0"></a> `00c3acd0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c3acd4"></a> `00c3acd4` | `08 15 47 f9` | ldr x8,[x8, #0xe28] | `FALL_THROUGH`
<a id="insn-00c3acd8"></a> `00c3acd8` | `00 08 40 f9` | ldr x0,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00c3acdc"></a> `00c3acdc` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00c3ace0"></a> `00c3ace0` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3ace4"></a> `00c3ace4` | `4f 9c 00 94` | bl 0x00c61e20 | `UNCONDITIONAL_CALL`
<a id="insn-00c3ace8"></a> `00c3ace8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c3acec"></a> `00c3acec` | `59 a2 00 94` | bl 0x00c63650 | `UNCONDITIONAL_CALL`
<a id="insn-00c3acf0"></a> `00c3acf0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c3acf4"></a> `00c3acf4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3acf8"></a> `00c3acf8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00c3acfc"></a> `00c3acfc` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3ad00"></a> `00c3ad00` | `80 87 00 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c3acbc`](#insn-00c3acbc) 範囲 `[['00c3acbc', '00c3acef']]`
  - `FALL_THROUGH` [`00c3acec`](#insn-00c3acec) → [`00c3acf0`](#insn-00c3acf0)
- ブロック [`00c3acf0`](#insn-00c3acf0) 範囲 `[['00c3acf0', '00c3ad03']]`

## 命令位置別の参照

- [`00c3acc0`](#insn-00c3acc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3acc4`](#insn-00c3acc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3acd4`](#insn-00c3acd4) → `00ca0e28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c3ace0`](#insn-00c3ace0) → `00c98888`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[136]`
- [`00c3ace4`](#insn-00c3ace4) → [`00c61e20`](../00c61/00c61e20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e20` · 推定シンボル `None` · 推定型 `None`
- [`00c3acec`](#insn-00c3acec) → [`00c63650`](../00c63/00c63650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63650` · 推定シンボル `None` · 推定型 `None`
- [`00c3acf4`](#insn-00c3acf4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3acf8`](#insn-00c3acf8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ad00`](#insn-00c3ad00) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3acc0`](#insn-00c3acc0)

~~~json
{
  "source": "00c3acc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3acc4`](#insn-00c3acc4)

~~~json
{
  "source": "00c3acc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3acd4`](#insn-00c3acd4)

~~~json
{
  "source": "00c3acd4",
  "target": "00ca0e28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0e28",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c3ace0`](#insn-00c3ace0)

~~~json
{
  "source": "00c3ace0",
  "target": "00c98888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98878",
  "offset": 16,
  "size": 136,
  "datatype": "undefined1[136]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00c3ace4`](#insn-00c3ace4)

~~~json
{
  "source": "00c3ace4",
  "target": "00c61e20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3acec`](#insn-00c3acec)

~~~json
{
  "source": "00c3acec",
  "target": "00c63650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3acf4`](#insn-00c3acf4)

~~~json
{
  "source": "00c3acf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3acf8`](#insn-00c3acf8)

~~~json
{
  "source": "00c3acf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ad00`](#insn-00c3ad00)

~~~json
{
  "source": "00c3ad00",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

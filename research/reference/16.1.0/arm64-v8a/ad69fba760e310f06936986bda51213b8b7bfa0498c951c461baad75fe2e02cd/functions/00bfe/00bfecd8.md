# 00bfecd8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb39c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-c647ff263cd696b5c724ee4db6f1ef81)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfecd8",
  "name": "FUN_00bfecd8",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "09dd8c8db43b125935114d65e1cdafd996a24d306f75c93a4cfa9c1caacefaaa",
  "source_text_sha256": "09dd8c8db43b125935114d65e1cdafd996a24d306f75c93a4cfa9c1caacefaaa",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfecd8",
        "00bfed33"
      ]
    ],
    "bytes_sha256": "d6c71d058938e8cd46d23acab5509f1cbefb7cb04fe55b0b3ee8406b17139f01",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cab0](../00c5c/00c5cab0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cd20](../00c5c/00c5cd20.md)
- [00c5cf40](../00c5c/00c5cf40.md)
- [00c5cf50](../00c5c/00c5cf50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 329 bytes

~~~c

void FUN_00bfecd8(long *param_1)

{
  *param_1 = (long)(PTR__ZTVNSt6__ndk117__assoc_sub_stateE_00c9fca0 + 0x10);
  _ZNSt6__ndk118condition_variableD2Ev(param_1 + 8);
  _ZNSt6__ndk15mutexD1Ev(param_1 + 3);
  _ZNSt13exception_ptrD1Ev(param_1 + 2);
  _ZNSt6__ndk119__shared_weak_countD1Ev(param_1);
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfecd8"></a> `00bfecd8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfecdc"></a> `00bfecdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfece0"></a> `00bfece0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfece4"></a> `00bfece4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfece8"></a> `00bfece8` | `08 05 00 b0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bfecec"></a> `00bfecec` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfecf0"></a> `00bfecf0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfecf4"></a> `00bfecf4` | `08 51 46 f9` | ldr x8,[x8, #0xca0] | `FALL_THROUGH`
<a id="insn-00bfecf8"></a> `00bfecf8` | `00 00 01 91` | add x0,x0,#0x40 | `FALL_THROUGH`
<a id="insn-00bfecfc"></a> `00bfecfc` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfed00"></a> `00bfed00` | `88 06 01 f8` | str x8,[x20], #0x10 | `FALL_THROUGH`
<a id="insn-00bfed04"></a> `00bfed04` | `07 78 01 94` | bl 0x00c5cd20 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed08"></a> `00bfed08` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfed0c"></a> `00bfed0c` | `69 77 01 94` | bl 0x00c5cab0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed10"></a> `00bfed10` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfed14"></a> `00bfed14` | `8b 78 01 94` | bl 0x00c5cf40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed18"></a> `00bfed18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfed1c"></a> `00bfed1c` | `8d 78 01 94` | bl 0x00c5cf50 | `UNCONDITIONAL_CALL`
<a id="insn-00bfed20"></a> `00bfed20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfed24"></a> `00bfed24` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfed28"></a> `00bfed28` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfed2c"></a> `00bfed2c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfed30"></a> `00bfed30` | `74 77 01 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfecd8`](#insn-00bfecd8) 範囲 `[['00bfecd8', '00bfed33']]`

## 命令位置別の参照

- [`00bfecdc`](#insn-00bfecdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfece0`](#insn-00bfece0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfecf4`](#insn-00bfecf4) → `00c9fca0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfed00`](#insn-00bfed00) → `00c97d28`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[48]`
- [`00bfed04`](#insn-00bfed04) → [`00c5cd20`](../00c5c/00c5cd20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd20` · 推定シンボル `None` · 推定型 `None`
- [`00bfed0c`](#insn-00bfed0c) → [`00c5cab0`](../00c5c/00c5cab0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cab0` · 推定シンボル `None` · 推定型 `None`
- [`00bfed14`](#insn-00bfed14) → [`00c5cf40`](../00c5c/00c5cf40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf40` · 推定シンボル `None` · 推定型 `None`
- [`00bfed1c`](#insn-00bfed1c) → [`00c5cf50`](../00c5c/00c5cf50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cf50` · 推定シンボル `None` · 推定型 `None`
- [`00bfed24`](#insn-00bfed24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed28`](#insn-00bfed28) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfed30`](#insn-00bfed30) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfecdc`](#insn-00bfecdc)

~~~json
{
  "source": "00bfecdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfece0`](#insn-00bfece0)

~~~json
{
  "source": "00bfece0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfecf4`](#insn-00bfecf4)

~~~json
{
  "source": "00bfecf4",
  "target": "00c9fca0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fca0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfed00`](#insn-00bfed00)

~~~json
{
  "source": "00bfed00",
  "target": "00c97d28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97d18",
  "offset": 16,
  "size": 48,
  "datatype": "undefined1[48]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bfed04`](#insn-00bfed04)

~~~json
{
  "source": "00bfed04",
  "target": "00c5cd20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed0c`](#insn-00bfed0c)

~~~json
{
  "source": "00bfed0c",
  "target": "00c5cab0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed14`](#insn-00bfed14)

~~~json
{
  "source": "00bfed14",
  "target": "00c5cf40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed1c`](#insn-00bfed1c)

~~~json
{
  "source": "00bfed1c",
  "target": "00c5cf50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfed24`](#insn-00bfed24)

~~~json
{
  "source": "00bfed24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed28`](#insn-00bfed28)

~~~json
{
  "source": "00bfed28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfed30`](#insn-00bfed30)

~~~json
{
  "source": "00bfed30",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

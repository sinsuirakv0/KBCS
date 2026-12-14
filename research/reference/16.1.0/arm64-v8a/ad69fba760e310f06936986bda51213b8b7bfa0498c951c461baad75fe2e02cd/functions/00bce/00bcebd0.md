# 00bcebd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb294`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb294.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-2ed6b3faebc64601a7e040311018d68f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcebd0",
  "name": "FUN_00bcebd0",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7d0e5e586a27771c983a2982d1ed813b97f78c57005ce2fbd89b63f39f35a1fb",
  "source_text_sha256": "7d0e5e586a27771c983a2982d1ed813b97f78c57005ce2fbd89b63f39f35a1fb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcebd0",
        "00bcec07"
      ]
    ],
    "bytes_sha256": "76c3db073496a56b16294b368e9b3faf8f03789990fde17fb815cb6234b9b6ed",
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

- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 187 bytes

~~~c

void FUN_00bcebd0(long param_1)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c96878;
  puVar1[1] = *(undefined8 *)(param_1 + 8);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcebd0"></a> `00bcebd0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcebd4"></a> `00bcebd4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcebd8"></a> `00bcebd8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcebdc"></a> `00bcebdc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcebe0"></a> `00bcebe0` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00bcebe4"></a> `00bcebe4` | `bf 37 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcebe8"></a> `00bcebe8` | `48 06 00 90` | adrp x8,0xc96000 | `FALL_THROUGH`
<a id="insn-00bcebec"></a> `00bcebec` | `08 e1 21 91` | add x8,x8,#0x878 | `FALL_THROUGH`
<a id="insn-00bcebf0"></a> `00bcebf0` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcebf4"></a> `00bcebf4` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bcebf8"></a> `00bcebf8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcebfc"></a> `00bcebfc` | `08 04 00 f9` | str x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcec00"></a> `00bcec00` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcec04"></a> `00bcec04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcebd0`](#insn-00bcebd0) 範囲 `[['00bcebd0', '00bcec07']]`

## 命令位置別の参照

- [`00bcebd0`](#insn-00bcebd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcebd4`](#insn-00bcebd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcebe4`](#insn-00bcebe4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bcebf0`](#insn-00bcebf0) → `00c96878`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00bcebf8`](#insn-00bcebf8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcebd0`](#insn-00bcebd0)

~~~json
{
  "source": "00bcebd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcebd4`](#insn-00bcebd4)

~~~json
{
  "source": "00bcebd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcebe4`](#insn-00bcebe4)

~~~json
{
  "source": "00bcebe4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcebf0`](#insn-00bcebf0)

~~~json
{
  "source": "00bcebf0",
  "target": "00c96878",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96878",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcebf8`](#insn-00bcebf8)

~~~json
{
  "source": "00bcebf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

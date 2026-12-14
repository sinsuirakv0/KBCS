# 007ffdfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007fd77c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd77c.md) · 移動量 `+0x2680`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0039.md#compare-3f7bdf9c6f46d2bba0be85322025a365)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007ffdfc",
  "name": "FUN_007ffdfc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6052405ae8d951f3c509594feb88197808f4a127ca178aca59700df1ab51d923",
  "source_text_sha256": "6052405ae8d951f3c509594feb88197808f4a127ca178aca59700df1ab51d923",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007ffdfc",
        "007ffe1f"
      ]
    ],
    "bytes_sha256": "97ad75817ebc9ff448a4011e14a679cf66e3dd4608cd9a66c4f08ddc9d0daa4b",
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

- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 135 bytes

~~~c

void FUN_007ffdfc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c82080;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007ffdfc"></a> `007ffdfc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-007ffe00"></a> `007ffe00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007ffe04"></a> `007ffe04` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-007ffe08"></a> `007ffe08` | `36 73 11 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-007ffe0c"></a> `007ffe0c` | `08 24 00 f0` | adrp x8,0xc82000 | `FALL_THROUGH`
<a id="insn-007ffe10"></a> `007ffe10` | `08 01 02 91` | add x8,x8,#0x80 | `FALL_THROUGH`
<a id="insn-007ffe14"></a> `007ffe14` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-007ffe18"></a> `007ffe18` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-007ffe1c"></a> `007ffe1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007ffdfc`](#insn-007ffdfc) 範囲 `[['007ffdfc', '007ffe1f']]`

## 命令位置別の参照

- [`007ffdfc`](#insn-007ffdfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffe08`](#insn-007ffe08) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`007ffe14`](#insn-007ffe14) → `00c82080`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`007ffe18`](#insn-007ffe18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007ffdfc`](#insn-007ffdfc)

~~~json
{
  "source": "007ffdfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffe08`](#insn-007ffe08)

~~~json
{
  "source": "007ffe08",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ffe14`](#insn-007ffe14)

~~~json
{
  "source": "007ffe14",
  "target": "00c82080",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c82080",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`007ffe18`](#insn-007ffe18)

~~~json
{
  "source": "007ffe18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

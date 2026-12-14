# 00bf4fec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf16b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0017.md#compare-562e19cb4680907a0867b47d6e4b2de2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf4fec",
  "name": "FUN_00bf4fec",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cfaa727b13bb87306c014520237105b786424b4c6008311df6375d881b1a80aa",
  "source_text_sha256": "cfaa727b13bb87306c014520237105b786424b4c6008311df6375d881b1a80aa",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf4fec",
        "00bf5023"
      ]
    ],
    "bytes_sha256": "2340c852bce0463b642559bd92af7bd2624cc9575e52d296c697b6dab147ceae",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bf4f98](../00bf4/00bf4f98.md)

## 呼び出し先

- [00c5f520](../00c5f/00c5f520.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 147 bytes

~~~c

void FUN_00bf4fec(long *param_1)

{
  _ZNSt13runtime_errorC1EPKc();
  *param_1 = (long)(PTR__ZTVSt14overflow_error_00ca0ad8 + 0x10);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf4fec"></a> `00bf4fec` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf4ff0"></a> `00bf4ff0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bf4ff4"></a> `00bf4ff4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf4ff8"></a> `00bf4ff8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf4ffc"></a> `00bf4ffc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf5000"></a> `00bf5000` | `48 a9 01 94` | bl 0x00c5f520 | `UNCONDITIONAL_CALL`
<a id="insn-00bf5004"></a> `00bf5004` | `48 05 00 f0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bf5008"></a> `00bf5008` | `08 6d 45 f9` | ldr x8,[x8, #0xad8] | `FALL_THROUGH`
<a id="insn-00bf500c"></a> `00bf500c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bf5010"></a> `00bf5010` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bf5014"></a> `00bf5014` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf5018"></a> `00bf5018` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bf501c"></a> `00bf501c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf5020"></a> `00bf5020` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf4fec`](#insn-00bf4fec) 範囲 `[['00bf4fec', '00bf5023']]`

## 命令位置別の参照

- [`00bf4ff0`](#insn-00bf4ff0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf4ff4`](#insn-00bf4ff4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5000`](#insn-00bf5000) → [`00c5f520`](../00c5f/00c5f520.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f520` · 推定シンボル `None` · 推定型 `None`
- [`00bf5008`](#insn-00bf5008) → `00ca0ad8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bf5010`](#insn-00bf5010) → `00c9b8e8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`00bf5014`](#insn-00bf5014) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf5018`](#insn-00bf5018) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf4ff0`](#insn-00bf4ff0)

~~~json
{
  "source": "00bf4ff0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf4ff4`](#insn-00bf4ff4)

~~~json
{
  "source": "00bf4ff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5000`](#insn-00bf5000)

~~~json
{
  "source": "00bf5000",
  "target": "00c5f520",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf5008`](#insn-00bf5008)

~~~json
{
  "source": "00bf5008",
  "target": "00ca0ad8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0ad8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bf5010`](#insn-00bf5010)

~~~json
{
  "source": "00bf5010",
  "target": "00c9b8e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9b8d8",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bf5014`](#insn-00bf5014)

~~~json
{
  "source": "00bf5014",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf5018`](#insn-00bf5018)

~~~json
{
  "source": "00bf5018",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

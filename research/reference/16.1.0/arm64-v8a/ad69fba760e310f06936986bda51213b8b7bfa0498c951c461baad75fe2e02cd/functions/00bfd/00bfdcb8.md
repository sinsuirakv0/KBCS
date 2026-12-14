# 00bfdcb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa37c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa37c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-e9596c704b8f91d9589453deaa493c5c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdcb8",
  "name": "_ZNSt6__ndk120__throw_system_errorEiPKc",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2517582dd385eee5582574f540dddb289f25f0e789def409faf71400562e9715",
  "source_text_sha256": "2517582dd385eee5582574f540dddb289f25f0e789def409faf71400562e9715",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdcb8",
        "00bfdcd7"
      ]
    ],
    "bytes_sha256": "90404c83b382969be9fceaf47d632dbd3816e9f50d7a914762fe3a09c248efad",
    "instruction_count": 8,
    "instruction_bytes": 32,
    "body_bytes": 32,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cd70](../00c5c/00c5cd70.md)

## 呼び出し先

- [00bfdcd8](../00bfd/00bfdcd8.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 204 bytes

~~~c

void _ZNSt6__ndk120__throw_system_errorEiPKc(undefined4 param_1,undefined8 param_2)

{
                    /* WARNING: Subroutine does not return */
  FUN_00bfdcd8(param_1,&PTR_PTR_00ca9840,param_2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdcb8"></a> `00bfdcb8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdcbc"></a> `00bfdcbc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfdcc0"></a> `00bfdcc0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfdcc4"></a> `00bfdcc4` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bfdcc8"></a> `00bfdcc8` | `e0 03 00 2a` | mov w0,w0 | `FALL_THROUGH`
<a id="insn-00bfdccc"></a> `00bfdccc` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bfdcd0"></a> `00bfdcd0` | `81 db 55 10` | adr x1,0xca9840 | `FALL_THROUGH`
<a id="insn-00bfdcd4"></a> `00bfdcd4` | `01 00 00 94` | bl 0x00bfdcd8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdcb8`](#insn-00bfdcb8) 範囲 `[['00bfdcb8', '00bfdcd7']]`

## 命令位置別の参照

- [`00bfdcbc`](#insn-00bfdcbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdcd0`](#insn-00bfdcd0) → `00ca9840`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdcd4`](#insn-00bfdcd4) → [`00bfdcd8`](00bfdcd8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfdcd8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdcbc`](#insn-00bfdcbc)

~~~json
{
  "source": "00bfdcbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdcd0`](#insn-00bfdcd0)

~~~json
{
  "source": "00bfdcd0",
  "target": "00ca9840",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9840",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdcd4`](#insn-00bfdcd4)

~~~json
{
  "source": "00bfdcd4",
  "target": "00bfdcd8",
  "target_space": "ram",
  "resolution": "function"
}
~~~

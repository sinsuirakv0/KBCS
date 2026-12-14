# 00bffb8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc250`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc250.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-35d7b770ea09cf885fcf842e62fa142d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffb8c",
  "name": "_ZNSt6__ndk18ios_base7failureC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_10error_codeE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "809d2602cec21c6ae9d12099c078199ca40c0f7cb3334e485b47c73a9614c9d4",
  "source_text_sha256": "809d2602cec21c6ae9d12099c078199ca40c0f7cb3334e485b47c73a9614c9d4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffb8c",
        "00bffbcb"
      ]
    ],
    "bytes_sha256": "382427c91ebaac7c37c5c577d745a12302fc6022c43b9cdc566009ede3d8cedf",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c62da0](../00c62/00c62da0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 437 bytes

~~~c

void _ZNSt6__ndk18ios_base7failureC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_10error_codeE
               (long *param_1,undefined8 param_2,undefined8 *param_3)

{
  _ZNSt6__ndk112system_errorC2ENS_10error_codeERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
            (param_1,*param_3,param_3[1],param_2);
  *param_1 = (long)(PTR__ZTVNSt6__ndk18ios_base7failureE_00ca0b38 + 0x10);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffb8c"></a> `00bffb8c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffb90"></a> `00bffb90` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bffb94"></a> `00bffb94` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffb98"></a> `00bffb98` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffb9c"></a> `00bffb9c` | `e3 03 01 aa` | mov x3,x1 | `FALL_THROUGH`
<a id="insn-00bffba0"></a> `00bffba0` | `41 08 40 a9` | ldp x1,x2,[x2] | `FALL_THROUGH`
<a id="insn-00bffba4"></a> `00bffba4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bffba8"></a> `00bffba8` | `7e 8c 01 94` | bl 0x00c62da0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffbac"></a> `00bffbac` | `08 05 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bffbb0"></a> `00bffbb0` | `08 9d 45 f9` | ldr x8,[x8, #0xb38] | `FALL_THROUGH`
<a id="insn-00bffbb4"></a> `00bffbb4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bffbb8"></a> `00bffbb8` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bffbbc"></a> `00bffbbc` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffbc0"></a> `00bffbc0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bffbc4"></a> `00bffbc4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffbc8"></a> `00bffbc8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffb8c`](#insn-00bffb8c) 範囲 `[['00bffb8c', '00bffbcb']]`

## 命令位置別の参照

- [`00bffb90`](#insn-00bffb90) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb94`](#insn-00bffb94) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffba8`](#insn-00bffba8) → [`00c62da0`](../00c62/00c62da0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62da0` · 推定シンボル `None` · 推定型 `None`
- [`00bffbb0`](#insn-00bffbb0) → `00ca0b38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffbb8`](#insn-00bffbb8) → `00c97dd0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`00bffbbc`](#insn-00bffbbc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffbc0`](#insn-00bffbc0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffb90`](#insn-00bffb90)

~~~json
{
  "source": "00bffb90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb94`](#insn-00bffb94)

~~~json
{
  "source": "00bffb94",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffba8`](#insn-00bffba8)

~~~json
{
  "source": "00bffba8",
  "target": "00c62da0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffbb0`](#insn-00bffbb0)

~~~json
{
  "source": "00bffbb0",
  "target": "00ca0b38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffbb8`](#insn-00bffbb8)

~~~json
{
  "source": "00bffbb8",
  "target": "00c97dd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97dc0",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bffbbc`](#insn-00bffbbc)

~~~json
{
  "source": "00bffbbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffbc0`](#insn-00bffbc0)

~~~json
{
  "source": "00bffbc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

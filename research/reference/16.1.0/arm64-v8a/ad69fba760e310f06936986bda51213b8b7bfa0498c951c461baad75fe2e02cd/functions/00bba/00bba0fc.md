# 00bba0fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb67c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-399d37fe7a51494e95c4318b00f0b9b1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bba0fc",
  "name": "FUN_00bba0fc",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "89fead0ad43eb03cd2cf0922d27c32ec4648bf0c94e9eb0cc5faf73e51209a56",
  "source_text_sha256": "89fead0ad43eb03cd2cf0922d27c32ec4648bf0c94e9eb0cc5faf73e51209a56",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bba0fc",
        "00bba137"
      ]
    ],
    "bytes_sha256": "8b231bed6e03d4e900b1fab9cd86b3f5a753a97141c11ae723535e8aa0c49cd0",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c61d30](../00c61/00c61d30.md)
- [00c61e00](../00c61/00c61e00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 503 bytes

~~~c

void FUN_00bba0fc(long *param_1)

{
  undefined *puVar1;
  
  puVar1 = PTR__ZTVNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEEE_00ca0080 + 0x40;
  *param_1 = (long)(PTR__ZTVNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEEE_00ca0080 + 0x18);
                    /* try { // try from 00bba120 to 00cba123 has its CatchHandler @ 00bbabe0 */
  param_1[0x17] = (long)puVar1;
  _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED2Ev(param_1 + 2);
  _ZNSt6__ndk18ios_baseD1Ev(param_1 + 0x17);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bba0fc"></a> `00bba0fc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bba100"></a> `00bba100` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba104"></a> `00bba104` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bba108"></a> `00bba108` | `28 07 00 d0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bba10c"></a> `00bba10c` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bba110"></a> `00bba110` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bba114"></a> `00bba114` | `09 61 00 91` | add x9,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00bba118"></a> `00bba118` | `08 01 01 91` | add x8,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bba11c"></a> `00bba11c` | `09 04 01 f8` | str x9,[x0], #0x10 | `FALL_THROUGH`
<a id="insn-00bba120"></a> `00bba120` | `68 8e 0b f8` | str x8,[x19, #0xb8]! | `FALL_THROUGH`
<a id="insn-00bba124"></a> `00bba124` | `37 9f 02 94` | bl 0x00c61e00 | `UNCONDITIONAL_CALL`
<a id="insn-00bba128"></a> `00bba128` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bba12c"></a> `00bba12c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bba130"></a> `00bba130` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bba134"></a> `00bba134` | `ff 9e 02 14` | b 0x00c61d30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bba0fc`](#insn-00bba0fc) 範囲 `[['00bba0fc', '00bba11f']]`
  - `FALL_THROUGH` [`00bba11c`](#insn-00bba11c) → [`00bba120`](#insn-00bba120)
- ブロック [`00bba120`](#insn-00bba120) 範囲 `[['00bba120', '00bba137']]`

## 命令位置別の参照

- [`00bba0fc`](#insn-00bba0fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba100`](#insn-00bba100) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba10c`](#insn-00bba10c) → `00ca0080`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bba11c`](#insn-00bba11c) → `00c95f10`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bba120`](#insn-00bba120) → `00c95f38`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bba124`](#insn-00bba124) → [`00c61e00`](../00c61/00c61e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61e00` · 推定シンボル `None` · 推定型 `None`
- [`00bba128`](#insn-00bba128) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bba134`](#insn-00bba134) → [`00c61d30`](../00c61/00c61d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61d30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bba0fc`](#insn-00bba0fc)

~~~json
{
  "source": "00bba0fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba100`](#insn-00bba100)

~~~json
{
  "source": "00bba100",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba10c`](#insn-00bba10c)

~~~json
{
  "source": "00bba10c",
  "target": "00ca0080",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0080",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bba11c`](#insn-00bba11c)

~~~json
{
  "source": "00bba11c",
  "target": "00c95f10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95f10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bba120`](#insn-00bba120)

~~~json
{
  "source": "00bba120",
  "target": "00c95f38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95f38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bba124`](#insn-00bba124)

~~~json
{
  "source": "00bba124",
  "target": "00c61e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bba128`](#insn-00bba128)

~~~json
{
  "source": "00bba128",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bba134`](#insn-00bba134)

~~~json
{
  "source": "00bba134",
  "target": "00c61d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

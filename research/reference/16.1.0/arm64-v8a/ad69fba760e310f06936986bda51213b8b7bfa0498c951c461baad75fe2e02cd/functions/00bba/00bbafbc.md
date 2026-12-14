# 00bbafbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb7680`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7680.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-cd2fdda66073872281369b30fa3d34db)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbafbc",
  "name": "FUN_00bbafbc",
  "size": 116,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "828007f37ec324ca8dc7031033c7196181d4688ec980a5e3985c7785b02fc30d",
  "source_text_sha256": "828007f37ec324ca8dc7031033c7196181d4688ec980a5e3985c7785b02fc30d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbafbc",
        "00bbb02f"
      ]
    ],
    "bytes_sha256": "83fb9baac42190e965dfe0ffc71f7ae81bcd48584b5afe19274e2caef7e149c0",
    "instruction_count": 29,
    "instruction_bytes": 116,
    "body_bytes": 116,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cee0](../00c5c/00c5cee0.md)
- [00c61d30](../00c61/00c61d30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1123 bytes

~~~c

void FUN_00bbafbc(long *param_1)

{
  undefined *puVar1;
  undefined *puVar2;
  
  puVar2 = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc10;
  puVar1 = PTR__ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fcd8
           + 0x18;
  param_1[0xe] = (long)(
                       PTR__ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fcd8
                       + 0x40);
  *param_1 = (long)puVar1;
  param_1[1] = (long)(puVar2 + 0x10);
  if ((*(byte *)(param_1 + 9) & 1) != 0) {
                    /* try { // try from 00bbaffc to 00cbb00b has its CatchHandler @ 00bbc248 */
    _ZdlPv((void *)param_1[0xb]);
  }
                    /* try { // try from 00bbb00c to 00cbb017 has its CatchHandler @ 00bbc230 */
  param_1[1] = (long)(PTR__ZTVNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEE_00ca0898 + 0x10);
  _ZNSt6__ndk16localeD1Ev(param_1 + 2);
                    /* try { // try from 00bbb018 to 00cbc277 has its CatchHandler @ 00bbad64 */
  _ZNSt6__ndk18ios_baseD1Ev(param_1 + 0xe);
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbafbc"></a> `00bbafbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbafc0"></a> `00bbafc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbafc4"></a> `00bbafc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbafc8"></a> `00bbafc8` | `28 07 00 b0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bbafcc"></a> `00bbafcc` | `08 6d 46 f9` | ldr x8,[x8, #0xcd8] | `FALL_THROUGH`
<a id="insn-00bbafd0"></a> `00bbafd0` | `29 07 00 b0` | adrp x9,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bbafd4"></a> `00bbafd4` | `29 09 46 f9` | ldr x9,[x9, #0xc10] | `FALL_THROUGH`
<a id="insn-00bbafd8"></a> `00bbafd8` | `0a 20 41 39` | ldrb w10,[x0, #0x48] | `FALL_THROUGH`
<a id="insn-00bbafdc"></a> `00bbafdc` | `0b 61 00 91` | add x11,x8,#0x18 | `FALL_THROUGH`
<a id="insn-00bbafe0"></a> `00bbafe0` | `08 01 01 91` | add x8,x8,#0x40 | `FALL_THROUGH`
<a id="insn-00bbafe4"></a> `00bbafe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbafe8"></a> `00bbafe8` | `08 38 00 f9` | str x8,[x0, #0x70] | `FALL_THROUGH`
<a id="insn-00bbafec"></a> `00bbafec` | `28 41 00 91` | add x8,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bbaff0"></a> `00bbaff0` | `0b 20 00 a9` | stp x11,x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbaff4"></a> `00bbaff4` | `6a 00 00 36` | tbz w10,#0x0,0x00bbb000 | `CONDITIONAL_JUMP`
<a id="insn-00bbaff8"></a> `00bbaff8` | `60 2e 40 f9` | ldr x0,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bbaffc"></a> `00bbaffc` | `c1 86 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb000"></a> `00bbb000` | `28 07 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bbb004"></a> `00bbb004` | `08 4d 44 f9` | ldr x8,[x8, #0x898] | `FALL_THROUGH`
<a id="insn-00bbb008"></a> `00bbb008` | `60 42 00 91` | add x0,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb00c"></a> `00bbb00c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb010"></a> `00bbb010` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbb014"></a> `00bbb014` | `b3 87 02 94` | bl 0x00c5cee0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb018"></a> `00bbb018` | `60 c2 01 91` | add x0,x19,#0x70 | `FALL_THROUGH`
<a id="insn-00bbb01c"></a> `00bbb01c` | `45 9b 02 94` | bl 0x00c61d30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb020"></a> `00bbb020` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbb024"></a> `00bbb024` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbb028"></a> `00bbb028` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbb02c"></a> `00bbb02c` | `b5 86 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbafbc`](#insn-00bbafbc) 範囲 `[['00bbafbc', '00bbaff7']]`
  - `CONDITIONAL_JUMP` [`00bbaff4`](#insn-00bbaff4) → [`00bbb000`](#insn-00bbb000)
  - `FALL_THROUGH` [`00bbaff4`](#insn-00bbaff4) → [`00bbaff8`](#insn-00bbaff8)
- ブロック [`00bbaff8`](#insn-00bbaff8) 範囲 `[['00bbaff8', '00bbaffb']]`
  - `FALL_THROUGH` [`00bbaff8`](#insn-00bbaff8) → [`00bbaffc`](#insn-00bbaffc)
- ブロック [`00bbaffc`](#insn-00bbaffc) 範囲 `[['00bbaffc', '00bbafff']]`
  - `FALL_THROUGH` [`00bbaffc`](#insn-00bbaffc) → [`00bbb000`](#insn-00bbb000)
- ブロック [`00bbb000`](#insn-00bbb000) 範囲 `[['00bbb000', '00bbb00b']]`
  - `FALL_THROUGH` [`00bbb008`](#insn-00bbb008) → [`00bbb00c`](#insn-00bbb00c)
- ブロック [`00bbb00c`](#insn-00bbb00c) 範囲 `[['00bbb00c', '00bbb017']]`
  - `FALL_THROUGH` [`00bbb014`](#insn-00bbb014) → [`00bbb018`](#insn-00bbb018)
- ブロック [`00bbb018`](#insn-00bbb018) 範囲 `[['00bbb018', '00bbb02f']]`

## 命令位置別の参照

- [`00bbafbc`](#insn-00bbafbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbafc0`](#insn-00bbafc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbafcc`](#insn-00bbafcc) → `00c9fcd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbafd4`](#insn-00bbafd4) → `00c9fc10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbafe8`](#insn-00bbafe8) → `00c96088`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbaff0`](#insn-00bbaff0) → `00c96060`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbaff0`](#insn-00bbaff0) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00bbaff4`](#insn-00bbaff4) → [`00bbb000`](#insn-00bbb000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaffc`](#insn-00bbaffc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbb004`](#insn-00bbb004) → `00ca0898`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb010`](#insn-00bbb010) → `00c95d00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00bbb014`](#insn-00bbb014) → [`00c5cee0`](../00c5c/00c5cee0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cee0` · 推定シンボル `None` · 推定型 `None`
- [`00bbb01c`](#insn-00bbb01c) → [`00c61d30`](../00c61/00c61d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61d30` · 推定シンボル `None` · 推定型 `None`
- [`00bbb020`](#insn-00bbb020) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbb02c`](#insn-00bbb02c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbafbc`](#insn-00bbafbc)

~~~json
{
  "source": "00bbafbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbafc0`](#insn-00bbafc0)

~~~json
{
  "source": "00bbafc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbafcc`](#insn-00bbafcc)

~~~json
{
  "source": "00bbafcc",
  "target": "00c9fcd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fcd8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbafd4`](#insn-00bbafd4)

~~~json
{
  "source": "00bbafd4",
  "target": "00c9fc10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbafe8`](#insn-00bbafe8)

~~~json
{
  "source": "00bbafe8",
  "target": "00c96088",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96088",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbaff0`](#insn-00bbaff0)

~~~json
{
  "source": "00bbaff0",
  "target": "00c96060",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96060",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbaff0`](#insn-00bbaff0)

~~~json
{
  "source": "00bbaff0",
  "target": "00c95c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c48",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bbaff4`](#insn-00bbaff4)

~~~json
{
  "source": "00bbaff4",
  "target": "00bbb000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaffc`](#insn-00bbaffc)

~~~json
{
  "source": "00bbaffc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb004`](#insn-00bbb004)

~~~json
{
  "source": "00bbb004",
  "target": "00ca0898",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0898",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbb010`](#insn-00bbb010)

~~~json
{
  "source": "00bbb010",
  "target": "00c95d00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95cf0",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bbb014`](#insn-00bbb014)

~~~json
{
  "source": "00bbb014",
  "target": "00c5cee0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb01c`](#insn-00bbb01c)

~~~json
{
  "source": "00bbb01c",
  "target": "00c61d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb020`](#insn-00bbb020)

~~~json
{
  "source": "00bbb020",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbb02c`](#insn-00bbb02c)

~~~json
{
  "source": "00bbb02c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bbb0ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb7770`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7770.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-ff777ee4efdaef428bf984b807133e4e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbb0ac",
  "name": "FUN_00bbb0ac",
  "size": 132,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8f4e97e6bca67a4032de52277f13d6000cb1eac327d56e066258665950a551fe",
  "source_text_sha256": "8f4e97e6bca67a4032de52277f13d6000cb1eac327d56e066258665950a551fe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbb0ac",
        "00bbb12f"
      ]
    ],
    "bytes_sha256": "3e23b5a17693848719fc0ebd049af3c3cd66e500e4684935e27399978ffd0daf",
    "instruction_count": 33,
    "instruction_bytes": 132,
    "body_bytes": 132,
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

## 疑似コード / UTF-8 894 bytes

~~~c

void FUN_00bbb0ac(long *param_1)

{
  undefined *puVar1;
  
  param_1 = (long *)((long)param_1 + *(long *)(*param_1 + -0x18));
  puVar1 = PTR__ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fcd8
           + 0x40;
  *param_1 = (long)(
                   PTR__ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fcd8
                   + 0x18);
  param_1[0xe] = (long)puVar1;
  param_1[1] = (long)(
                     PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc10
                     + 0x10);
  if ((*(byte *)(param_1 + 9) & 1) != 0) {
    _ZdlPv((void *)param_1[0xb]);
  }
  param_1[1] = (long)(PTR__ZTVNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEE_00ca0898 + 0x10);
  _ZNSt6__ndk16localeD1Ev(param_1 + 2);
  _ZNSt6__ndk18ios_baseD1Ev(param_1 + 0xe);
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbb0ac"></a> `00bbb0ac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbb0b0"></a> `00bbb0b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbb0b4"></a> `00bbb0b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb0b8"></a> `00bbb0b8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbb0bc"></a> `00bbb0bc` | `29 07 00 90` | adrp x9,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bbb0c0"></a> `00bbb0c0` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbb0c4"></a> `00bbb0c4` | `29 6d 46 f9` | ldr x9,[x9, #0xcd8] | `FALL_THROUGH`
<a id="insn-00bbb0c8"></a> `00bbb0c8` | `13 00 08 8b` | add x19,x0,x8 | `FALL_THROUGH`
<a id="insn-00bbb0cc"></a> `00bbb0cc` | `2a 61 00 91` | add x10,x9,#0x18 | `FALL_THROUGH`
<a id="insn-00bbb0d0"></a> `00bbb0d0` | `28 01 01 91` | add x8,x9,#0x40 | `FALL_THROUGH`
<a id="insn-00bbb0d4"></a> `00bbb0d4` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-00bbb0d8"></a> `00bbb0d8` | `6a 02 00 f9` | str x10,[x19] | `FALL_THROUGH`
<a id="insn-00bbb0dc"></a> `00bbb0dc` | `88 0e 07 f8` | str x8,[x20, #0x70]! | `FALL_THROUGH`
<a id="insn-00bbb0e0"></a> `00bbb0e0` | `29 07 00 90` | adrp x9,0xc9f000 | `FALL_THROUGH`
<a id="insn-00bbb0e4"></a> `00bbb0e4` | `68 22 41 39` | ldrb w8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00bbb0e8"></a> `00bbb0e8` | `29 09 46 f9` | ldr x9,[x9, #0xc10] | `FALL_THROUGH`
<a id="insn-00bbb0ec"></a> `00bbb0ec` | `29 41 00 91` | add x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb0f0"></a> `00bbb0f0` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbb0f4"></a> `00bbb0f4` | `68 00 00 36` | tbz w8,#0x0,0x00bbb100 | `CONDITIONAL_JUMP`
<a id="insn-00bbb0f8"></a> `00bbb0f8` | `60 2e 40 f9` | ldr x0,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bbb0fc"></a> `00bbb0fc` | `81 86 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb100"></a> `00bbb100` | `28 07 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bbb104"></a> `00bbb104` | `08 4d 44 f9` | ldr x8,[x8, #0x898] | `FALL_THROUGH`
<a id="insn-00bbb108"></a> `00bbb108` | `60 42 00 91` | add x0,x19,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb10c"></a> `00bbb10c` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bbb110"></a> `00bbb110` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbb114"></a> `00bbb114` | `73 87 02 94` | bl 0x00c5cee0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb118"></a> `00bbb118` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbb11c"></a> `00bbb11c` | `05 9b 02 94` | bl 0x00c61d30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbb120"></a> `00bbb120` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbb124"></a> `00bbb124` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbb128"></a> `00bbb128` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbb12c"></a> `00bbb12c` | `75 86 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbb0ac`](#insn-00bbb0ac) 範囲 `[['00bbb0ac', '00bbb0f7']]`
  - `CONDITIONAL_JUMP` [`00bbb0f4`](#insn-00bbb0f4) → [`00bbb100`](#insn-00bbb100)
  - `FALL_THROUGH` [`00bbb0f4`](#insn-00bbb0f4) → [`00bbb0f8`](#insn-00bbb0f8)
- ブロック [`00bbb0f8`](#insn-00bbb0f8) 範囲 `[['00bbb0f8', '00bbb0ff']]`
  - `FALL_THROUGH` [`00bbb0fc`](#insn-00bbb0fc) → [`00bbb100`](#insn-00bbb100)
- ブロック [`00bbb100`](#insn-00bbb100) 範囲 `[['00bbb100', '00bbb12f']]`

## 命令位置別の参照

- [`00bbb0ac`](#insn-00bbb0ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbb0b0`](#insn-00bbb0b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbb0c4`](#insn-00bbb0c4) → `00c9fcd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb0d8`](#insn-00bbb0d8) → `00c96060`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb0dc`](#insn-00bbb0dc) → `00c96088`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb0e8`](#insn-00bbb0e8) → `00c9fc10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb0f0`](#insn-00bbb0f0) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00bbb0f4`](#insn-00bbb0f4) → [`00bbb100`](#insn-00bbb100) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbb0fc`](#insn-00bbb0fc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbb104`](#insn-00bbb104) → `00ca0898`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbb110`](#insn-00bbb110) → `00c95d00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00bbb114`](#insn-00bbb114) → [`00c5cee0`](../00c5c/00c5cee0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cee0` · 推定シンボル `None` · 推定型 `None`
- [`00bbb11c`](#insn-00bbb11c) → [`00c61d30`](../00c61/00c61d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61d30` · 推定シンボル `None` · 推定型 `None`
- [`00bbb120`](#insn-00bbb120) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbb12c`](#insn-00bbb12c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbb0ac`](#insn-00bbb0ac)

~~~json
{
  "source": "00bbb0ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbb0b0`](#insn-00bbb0b0)

~~~json
{
  "source": "00bbb0b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbb0c4`](#insn-00bbb0c4)

~~~json
{
  "source": "00bbb0c4",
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
- 参照命令 [`00bbb0d8`](#insn-00bbb0d8)

~~~json
{
  "source": "00bbb0d8",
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
- 参照命令 [`00bbb0dc`](#insn-00bbb0dc)

~~~json
{
  "source": "00bbb0dc",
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
- 参照命令 [`00bbb0e8`](#insn-00bbb0e8)

~~~json
{
  "source": "00bbb0e8",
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
- 参照命令 [`00bbb0f0`](#insn-00bbb0f0)

~~~json
{
  "source": "00bbb0f0",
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
- 参照命令 [`00bbb0f4`](#insn-00bbb0f4)

~~~json
{
  "source": "00bbb0f4",
  "target": "00bbb100",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbb0fc`](#insn-00bbb0fc)

~~~json
{
  "source": "00bbb0fc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb104`](#insn-00bbb104)

~~~json
{
  "source": "00bbb104",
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
- 参照命令 [`00bbb110`](#insn-00bbb110)

~~~json
{
  "source": "00bbb110",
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
- 参照命令 [`00bbb114`](#insn-00bbb114)

~~~json
{
  "source": "00bbb114",
  "target": "00c5cee0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb11c`](#insn-00bbb11c)

~~~json
{
  "source": "00bbb11c",
  "target": "00c61d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbb120`](#insn-00bbb120)

~~~json
{
  "source": "00bbb120",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbb12c`](#insn-00bbb12c)

~~~json
{
  "source": "00bbb12c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

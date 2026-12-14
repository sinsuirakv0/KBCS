# 00bdb7ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd7e70`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-03da9b7afba9b4d2e3521d31d41af430)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdb7ac",
  "name": "_ZN8firebase4auth8timeunit13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9fae058e9904eaf47db35f90421906cc770b2ce341edae226f56bc33578a3cb2",
  "source_text_sha256": "9fae058e9904eaf47db35f90421906cc770b2ce341edae226f56bc33578a3cb2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdb7ac",
        "00bdb81b"
      ]
    ],
    "bytes_sha256": "dc89c015198115c8a5a83304ccacdc65802e4230700f8a83003a7b651b18a790",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb40](../00c5f/00c5fb40.md)
- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%java/util/concurrent/TimeUnit"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 645 bytes

~~~c

void _ZN8firebase4auth8timeunit13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156d08 == 0) {
    DAT_01156d08 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"java/util/concurrent/TimeUnit",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156d08,&PTR_s_MILLISECONDS_00c972c8,1,&DAT_01156d20,
             "java/util/concurrent/TimeUnit");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdb7ac"></a> `00bdb7ac` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdb7b0"></a> `00bdb7b0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb7b4"></a> `00bdb7b4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdb7b8"></a> `00bdb7b8` | `d4 2b 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdb7bc"></a> `00bdb7bc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdb7c0"></a> `00bdb7c0` | `81 86 46 f9` | ldr x1,[x20, #0xd08] | `FALL_THROUGH`
<a id="insn-00bdb7c4"></a> `00bdb7c4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdb7c8"></a> `00bdb7c8` | `41 01 00 b5` | cbnz x1,0x00bdb7f0 | `CONDITIONAL_JUMP`
<a id="insn-00bdb7cc"></a> `00bdb7cc` | `c3 b6 ff b0` | adrp x3,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdb7d0"></a> `00bdb7d0` | `63 60 15 91` | add x3,x3,#0x558 | `FALL_THROUGH`
<a id="insn-00bdb7d4"></a> `00bdb7d4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdb7d8"></a> `00bdb7d8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdb7dc"></a> `00bdb7dc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdb7e0"></a> `00bdb7e0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdb7e4"></a> `00bdb7e4` | `df 10 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb7e8"></a> `00bdb7e8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdb7ec"></a> `00bdb7ec` | `80 86 06 f9` | str x0,[x20, #0xd08] | `FALL_THROUGH`
<a id="insn-00bdb7f0"></a> `00bdb7f0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb7f4"></a> `00bdb7f4` | `e2 05 00 90` | adrp x2,0xc97000 | `FALL_THROUGH`
<a id="insn-00bdb7f8"></a> `00bdb7f8` | `c4 2b 00 f0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdb7fc"></a> `00bdb7fc` | `c5 b6 ff b0` | adrp x5,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdb800"></a> `00bdb800` | `42 20 0b 91` | add x2,x2,#0x2c8 | `FALL_THROUGH`
<a id="insn-00bdb804"></a> `00bdb804` | `84 80 34 91` | add x4,x4,#0xd20 | `FALL_THROUGH`
<a id="insn-00bdb808"></a> `00bdb808` | `a5 60 15 91` | add x5,x5,#0x558 | `FALL_THROUGH`
<a id="insn-00bdb80c"></a> `00bdb80c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdb810"></a> `00bdb810` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdb814"></a> `00bdb814` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdb818"></a> `00bdb818` | `ca 10 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdb7ac`](#insn-00bdb7ac) 範囲 `[['00bdb7ac', '00bdb7cb']]`
  - `CONDITIONAL_JUMP` [`00bdb7c8`](#insn-00bdb7c8) → [`00bdb7f0`](#insn-00bdb7f0)
  - `FALL_THROUGH` [`00bdb7c8`](#insn-00bdb7c8) → [`00bdb7cc`](#insn-00bdb7cc)
- ブロック [`00bdb7cc`](#insn-00bdb7cc) 範囲 `[['00bdb7cc', '00bdb7ef']]`
  - `FALL_THROUGH` [`00bdb7ec`](#insn-00bdb7ec) → [`00bdb7f0`](#insn-00bdb7f0)
- ブロック [`00bdb7f0`](#insn-00bdb7f0) 範囲 `[['00bdb7f0', '00bdb81b']]`

## 命令位置別の参照

- [`00bdb7ac`](#insn-00bdb7ac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb7b0`](#insn-00bdb7b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb7c0`](#insn-00bdb7c0) → `01156d08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb7c8`](#insn-00bdb7c8) → [`00bdb7f0`](#insn-00bdb7f0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb7d0`](#insn-00bdb7d0) → `002b4558`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb7e4`](#insn-00bdb7e4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdb7ec`](#insn-00bdb7ec) → `01156d08`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb7f0`](#insn-00bdb7f0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb800`](#insn-00bdb800) → `00c972c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdb804`](#insn-00bdb804) → `01156d20`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb808`](#insn-00bdb808) → `002b4558`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdb818`](#insn-00bdb818) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdb7ac`](#insn-00bdb7ac)

~~~json
{
  "source": "00bdb7ac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb7b0`](#insn-00bdb7b0)

~~~json
{
  "source": "00bdb7b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb7c0`](#insn-00bdb7c0)

~~~json
{
  "source": "00bdb7c0",
  "target": "01156d08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb7c8`](#insn-00bdb7c8)

~~~json
{
  "source": "00bdb7c8",
  "target": "00bdb7f0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb7d0`](#insn-00bdb7d0)

~~~json
{
  "source": "00bdb7d0",
  "target": "002b4558",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4554",
  "offset": 4,
  "size": 34,
  "datatype": "string",
  "bytes": "255047256a6176612f7574696c2f636f6e63757272656e742f54696d65556e69",
  "capture_start": "002b4554",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdb7e4`](#insn-00bdb7e4)

~~~json
{
  "source": "00bdb7e4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb7ec`](#insn-00bdb7ec)

~~~json
{
  "source": "00bdb7ec",
  "target": "01156d08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb7f0`](#insn-00bdb7f0)

~~~json
{
  "source": "00bdb7f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb800`](#insn-00bdb800)

~~~json
{
  "source": "00bdb800",
  "target": "00c972c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c972c8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdb804`](#insn-00bdb804)

~~~json
{
  "source": "00bdb804",
  "target": "01156d20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d20",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb808`](#insn-00bdb808)

~~~json
{
  "source": "00bdb808",
  "target": "002b4558",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4554",
  "offset": 4,
  "size": 34,
  "datatype": "string",
  "bytes": "255047256a6176612f7574696c2f636f6e63757272656e742f54696d65556e69",
  "capture_start": "002b4554",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdb818`](#insn-00bdb818)

~~~json
{
  "source": "00bdb818",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

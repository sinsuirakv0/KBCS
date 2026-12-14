# 00b4dfcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4a690`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-5ba59272e3a6927d18a7842755043a83)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4dfcc",
  "name": "_ZN8firebase4util16content_resolver14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b5fac8c250cc7913745590a90c7f27bce6db74abe9212fa94562ea88dacdc581",
  "source_text_sha256": "b5fac8c250cc7913745590a90c7f27bce6db74abe9212fa94562ea88dacdc581",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4dfcc",
        "00b4e03b"
      ]
    ],
    "bytes_sha256": "5b41e4a488a50df7439ede0d880869db51df96dfd928d1311ac3b3f6123b35c9",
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

- [00c5fb60](../00c5f/00c5fb60.md)
- [00c5fb80](../00c5f/00c5fb80.md)

## 関連文字列（未確認候補）

~~~text
"android/content/ContentResolver"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 774 bytes

~~~c

void _ZN8firebase4util16content_resolver14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01155b30 == 0) {
    DAT_01155b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"android/content/ContentResolver",0);
  }
                    /* try { // try from 00b4e018 to 00c4e023 has its CatchHandler @ 00b534d4 */
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01155b30,&PTR_s_openAssetFileDescriptor_00c94cb8,2,&DAT_01155b40,
             "android/content/ContentResolver");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4dfcc"></a> `00b4dfcc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4dfd0"></a> `00b4dfd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4dfd4"></a> `00b4dfd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4dfd8"></a> `00b4dfd8` | `54 30 00 90` | adrp x20,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4dfdc"></a> `00b4dfdc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00b4dfe0"></a> `00b4dfe0` | `81 9a 45 f9` | ldr x1,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4dfe4"></a> `00b4dfe4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b4dfe8"></a> `00b4dfe8` | `41 01 00 b5` | cbnz x1,0x00b4e010 | `CONDITIONAL_JUMP`
<a id="insn-00b4dfec"></a> `00b4dfec` | `03 bb ff d0` | adrp x3,0x2af000 | `FALL_THROUGH`
<a id="insn-00b4dff0"></a> `00b4dff0` | `63 98 3f 91` | add x3,x3,#0xfe6 | `FALL_THROUGH`
<a id="insn-00b4dff4"></a> `00b4dff4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4dff8"></a> `00b4dff8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00b4dffc"></a> `00b4dffc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4e000"></a> `00b4e000` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4e004"></a> `00b4e004` | `d7 46 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4e008"></a> `00b4e008` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00b4e00c"></a> `00b4e00c` | `80 9a 05 f9` | str x0,[x20, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4e010"></a> `00b4e010` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4e014"></a> `00b4e014` | `22 0a 00 d0` | adrp x2,0xc94000 | `FALL_THROUGH`
<a id="insn-00b4e018"></a> `00b4e018` | `24 30 00 f0` | adrp x4,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4e01c"></a> `00b4e01c` | `05 bb ff b0` | adrp x5,0x2af000 | `FALL_THROUGH`
<a id="insn-00b4e020"></a> `00b4e020` | `42 e0 32 91` | add x2,x2,#0xcb8 | `FALL_THROUGH`
<a id="insn-00b4e024"></a> `00b4e024` | `84 00 2d 91` | add x4,x4,#0xb40 | `FALL_THROUGH`
<a id="insn-00b4e028"></a> `00b4e028` | `a5 98 3f 91` | add x5,x5,#0xfe6 | `FALL_THROUGH`
<a id="insn-00b4e02c"></a> `00b4e02c` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00b4e030"></a> `00b4e030` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b4e034"></a> `00b4e034` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4e038"></a> `00b4e038` | `d2 46 04 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4dfcc`](#insn-00b4dfcc) 範囲 `[['00b4dfcc', '00b4dfeb']]`
  - `CONDITIONAL_JUMP` [`00b4dfe8`](#insn-00b4dfe8) → [`00b4e010`](#insn-00b4e010)
  - `FALL_THROUGH` [`00b4dfe8`](#insn-00b4dfe8) → [`00b4dfec`](#insn-00b4dfec)
- ブロック [`00b4dfec`](#insn-00b4dfec) 範囲 `[['00b4dfec', '00b4e00f']]`
  - `FALL_THROUGH` [`00b4e00c`](#insn-00b4e00c) → [`00b4e010`](#insn-00b4e010)
- ブロック [`00b4e010`](#insn-00b4e010) 範囲 `[['00b4e010', '00b4e017']]`
  - `FALL_THROUGH` [`00b4e014`](#insn-00b4e014) → [`00b4e018`](#insn-00b4e018)
- ブロック [`00b4e018`](#insn-00b4e018) 範囲 `[['00b4e018', '00b4e03b']]`

## 命令位置別の参照

- [`00b4dfcc`](#insn-00b4dfcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dfd0`](#insn-00b4dfd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dfe0`](#insn-00b4dfe0) → `01155b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4dfe8`](#insn-00b4dfe8) → [`00b4e010`](#insn-00b4e010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4dff0`](#insn-00b4dff0) → `002affe6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4e004`](#insn-00b4e004) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4e00c`](#insn-00b4e00c) → `01155b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4e010`](#insn-00b4e010) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4e020`](#insn-00b4e020) → `00c94cb8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00b4e024`](#insn-00b4e024) → `01155b40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4e028`](#insn-00b4e028) → `002affe6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4e038`](#insn-00b4e038) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4dfcc`](#insn-00b4dfcc)

~~~json
{
  "source": "00b4dfcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dfd0`](#insn-00b4dfd0)

~~~json
{
  "source": "00b4dfd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dfe0`](#insn-00b4dfe0)

~~~json
{
  "source": "00b4dfe0",
  "target": "01155b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4dfe8`](#insn-00b4dfe8)

~~~json
{
  "source": "00b4dfe8",
  "target": "00b4e010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4dff0`](#insn-00b4dff0)

~~~json
{
  "source": "00b4dff0",
  "target": "002affe6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002affe6",
  "offset": 0,
  "size": 32,
  "datatype": "string",
  "bytes": "616e64726f69642f636f6e74656e742f436f6e74656e745265736f6c76657200",
  "capture_start": "002affe6",
  "capture_bytes": 32,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4e004`](#insn-00b4e004)

~~~json
{
  "source": "00b4e004",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4e00c`](#insn-00b4e00c)

~~~json
{
  "source": "00b4e00c",
  "target": "01155b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4e010`](#insn-00b4e010)

~~~json
{
  "source": "00b4e010",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4e020`](#insn-00b4e020)

~~~json
{
  "source": "00b4e020",
  "target": "00c94cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c94cb8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00b4e024`](#insn-00b4e024)

~~~json
{
  "source": "00b4e024",
  "target": "01155b40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4e028`](#insn-00b4e028)

~~~json
{
  "source": "00b4e028",
  "target": "002affe6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002affe6",
  "offset": 0,
  "size": 32,
  "datatype": "string",
  "bytes": "616e64726f69642f636f6e74656e742f436f6e74656e745265736f6c76657200",
  "capture_start": "002affe6",
  "capture_bytes": 32,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4e038`](#insn-00b4e038)

~~~json
{
  "source": "00b4e038",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

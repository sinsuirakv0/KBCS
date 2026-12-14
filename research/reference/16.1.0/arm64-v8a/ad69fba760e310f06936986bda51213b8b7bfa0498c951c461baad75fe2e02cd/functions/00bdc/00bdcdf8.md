# 00bdcdf8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd94bc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-f00eab332ff328934bccb39a454d1923)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcdf8",
  "name": "_ZN8firebase4auth8jniphone14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4c2da7acaed02719f18ca7e50702b25c6884bc41d31f89b892d5665dbc489dd4",
  "source_text_sha256": "4c2da7acaed02719f18ca7e50702b25c6884bc41d31f89b892d5665dbc489dd4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcdf8",
        "00bdce67"
      ]
    ],
    "bytes_sha256": "5d6dc99b6b8d2a10a7afa4463c5d958550b30c5cfb82736ca103f538f16c0629",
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
"com/google/firebase/auth/internal/cpp/JniAuthPhoneListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 833 bytes

~~~c

void _ZN8firebase4auth8jniphone14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156e60 == 0) {
    DAT_01156e60 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniAuthPhoneListener",0);
  }
                    /* try { // try from 00bdce64 to 00cdce73 has its CatchHandler @ 00be35dc */
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01156e60,&PTR_s_<init>_00c974d8,2,&DAT_01156e70,
             "com/google/firebase/auth/internal/cpp/JniAuthPhoneListener");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcdf8"></a> `00bdcdf8` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcdfc"></a> `00bdcdfc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdce00"></a> `00bdce00` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdce04"></a> `00bdce04` | `d4 2b 00 d0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdce08"></a> `00bdce08` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdce0c"></a> `00bdce0c` | `81 32 47 f9` | ldr x1,[x20, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdce10"></a> `00bdce10` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdce14"></a> `00bdce14` | `41 01 00 b5` | cbnz x1,0x00bdce3c | `CONDITIONAL_JUMP`
<a id="insn-00bdce18"></a> `00bdce18` | `a3 b6 ff f0` | adrp x3,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdce1c"></a> `00bdce1c` | `63 ac 12 91` | add x3,x3,#0x4ab | `FALL_THROUGH`
<a id="insn-00bdce20"></a> `00bdce20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdce24"></a> `00bdce24` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdce28"></a> `00bdce28` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdce2c"></a> `00bdce2c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdce30"></a> `00bdce30` | `4c 0b 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdce34"></a> `00bdce34` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdce38"></a> `00bdce38` | `80 32 07 f9` | str x0,[x20, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdce3c"></a> `00bdce3c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdce40"></a> `00bdce40` | `c2 05 00 f0` | adrp x2,0xc97000 | `FALL_THROUGH`
<a id="insn-00bdce44"></a> `00bdce44` | `c4 2b 00 d0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdce48"></a> `00bdce48` | `a5 b6 ff f0` | adrp x5,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdce4c"></a> `00bdce4c` | `42 60 13 91` | add x2,x2,#0x4d8 | `FALL_THROUGH`
<a id="insn-00bdce50"></a> `00bdce50` | `84 c0 39 91` | add x4,x4,#0xe70 | `FALL_THROUGH`
<a id="insn-00bdce54"></a> `00bdce54` | `a5 ac 12 91` | add x5,x5,#0x4ab | `FALL_THROUGH`
<a id="insn-00bdce58"></a> `00bdce58` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00bdce5c"></a> `00bdce5c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdce60"></a> `00bdce60` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdce64"></a> `00bdce64` | `47 0b 02 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcdf8`](#insn-00bdcdf8) 範囲 `[['00bdcdf8', '00bdce17']]`
  - `CONDITIONAL_JUMP` [`00bdce14`](#insn-00bdce14) → [`00bdce3c`](#insn-00bdce3c)
  - `FALL_THROUGH` [`00bdce14`](#insn-00bdce14) → [`00bdce18`](#insn-00bdce18)
- ブロック [`00bdce18`](#insn-00bdce18) 範囲 `[['00bdce18', '00bdce3b']]`
  - `FALL_THROUGH` [`00bdce38`](#insn-00bdce38) → [`00bdce3c`](#insn-00bdce3c)
- ブロック [`00bdce3c`](#insn-00bdce3c) 範囲 `[['00bdce3c', '00bdce63']]`
  - `FALL_THROUGH` [`00bdce60`](#insn-00bdce60) → [`00bdce64`](#insn-00bdce64)
- ブロック [`00bdce64`](#insn-00bdce64) 範囲 `[['00bdce64', '00bdce67']]`

## 命令位置別の参照

- [`00bdcdf8`](#insn-00bdcdf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcdfc`](#insn-00bdcdfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdce0c`](#insn-00bdce0c) → `01156e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdce14`](#insn-00bdce14) → [`00bdce3c`](#insn-00bdce3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdce1c`](#insn-00bdce1c) → `002b34ab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdce30`](#insn-00bdce30) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdce38`](#insn-00bdce38) → `01156e60`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdce3c`](#insn-00bdce3c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdce4c`](#insn-00bdce4c) → `00c974d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdce50`](#insn-00bdce50) → `01156e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdce54`](#insn-00bdce54) → `002b34ab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdce64`](#insn-00bdce64) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcdf8`](#insn-00bdcdf8)

~~~json
{
  "source": "00bdcdf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcdfc`](#insn-00bdcdfc)

~~~json
{
  "source": "00bdcdfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdce0c`](#insn-00bdce0c)

~~~json
{
  "source": "00bdce0c",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdce14`](#insn-00bdce14)

~~~json
{
  "source": "00bdce14",
  "target": "00bdce3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdce1c`](#insn-00bdce1c)

~~~json
{
  "source": "00bdce1c",
  "target": "002b34ab",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b34ab",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b34ab",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdce30`](#insn-00bdce30)

~~~json
{
  "source": "00bdce30",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdce38`](#insn-00bdce38)

~~~json
{
  "source": "00bdce38",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdce3c`](#insn-00bdce3c)

~~~json
{
  "source": "00bdce3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdce4c`](#insn-00bdce4c)

~~~json
{
  "source": "00bdce4c",
  "target": "00c974d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c974d8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdce50`](#insn-00bdce50)

~~~json
{
  "source": "00bdce50",
  "target": "01156e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdce54`](#insn-00bdce54)

~~~json
{
  "source": "00bdce54",
  "target": "002b34ab",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b34ab",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b34ab",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdce64`](#insn-00bdce64)

~~~json
{
  "source": "00bdce64",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

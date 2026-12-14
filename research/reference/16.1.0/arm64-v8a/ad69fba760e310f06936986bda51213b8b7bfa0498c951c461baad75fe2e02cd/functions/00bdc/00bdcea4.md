# 00bdcea4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9568`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-9cbfd88b033f4357a6e3460ab95e22e7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcea4",
  "name": "_ZN8firebase4auth8jniphone13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fc42e461231cee75674dcb644cf260a7db33fdf72c39475da43da2b3fa38be14",
  "source_text_sha256": "fc42e461231cee75674dcb644cf260a7db33fdf72c39475da43da2b3fa38be14",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcea4",
        "00bdcf13"
      ]
    ],
    "bytes_sha256": "c1928a2cbef868c58855b6f6d4e5a1d2beb29eb8db375f54d125cc54e22fbea8",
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
"com/google/firebase/auth/internal/cpp/JniAuthPhoneListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 913 bytes

~~~c

void _ZN8firebase4auth8jniphone13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156e60 == 0) {
    DAT_01156e60 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniAuthPhoneListener",0);
                    /* try { // try from 00bdcee4 to 00cdcee7 has its CatchHandler @ 00be3578 */
  }
                    /* try { // try from 00bdcf00 to 00cdcf23 has its CatchHandler @ 00be3594 */
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156e60,&DAT_00311698,1,&DAT_01156e80,
             "com/google/firebase/auth/internal/cpp/JniAuthPhoneListener");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcea4"></a> `00bdcea4` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcea8"></a> `00bdcea8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdceac"></a> `00bdceac` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdceb0"></a> `00bdceb0` | `d4 2b 00 d0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdceb4"></a> `00bdceb4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdceb8"></a> `00bdceb8` | `81 32 47 f9` | ldr x1,[x20, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdcebc"></a> `00bdcebc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdcec0"></a> `00bdcec0` | `41 01 00 b5` | cbnz x1,0x00bdcee8 | `CONDITIONAL_JUMP`
<a id="insn-00bdcec4"></a> `00bdcec4` | `a3 b6 ff f0` | adrp x3,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdcec8"></a> `00bdcec8` | `63 ac 12 91` | add x3,x3,#0x4ab | `FALL_THROUGH`
<a id="insn-00bdcecc"></a> `00bdcecc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdced0"></a> `00bdced0` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdced4"></a> `00bdced4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdced8"></a> `00bdced8` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdcedc"></a> `00bdcedc` | `21 0b 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcee0"></a> `00bdcee0` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdcee4"></a> `00bdcee4` | `80 32 07 f9` | str x0,[x20, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdcee8"></a> `00bdcee8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdceec"></a> `00bdceec` | `a2 b9 ff b0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdcef0"></a> `00bdcef0` | `c4 2b 00 d0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcef4"></a> `00bdcef4` | `a5 b6 ff f0` | adrp x5,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdcef8"></a> `00bdcef8` | `42 60 1a 91` | add x2,x2,#0x698 | `FALL_THROUGH`
<a id="insn-00bdcefc"></a> `00bdcefc` | `84 00 3a 91` | add x4,x4,#0xe80 | `FALL_THROUGH`
<a id="insn-00bdcf00"></a> `00bdcf00` | `a5 ac 12 91` | add x5,x5,#0x4ab | `FALL_THROUGH`
<a id="insn-00bdcf04"></a> `00bdcf04` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcf08"></a> `00bdcf08` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcf0c"></a> `00bdcf0c` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcf10"></a> `00bdcf10` | `0c 0b 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcea4`](#insn-00bdcea4) 範囲 `[['00bdcea4', '00bdcec3']]`
  - `CONDITIONAL_JUMP` [`00bdcec0`](#insn-00bdcec0) → [`00bdcee8`](#insn-00bdcee8)
  - `FALL_THROUGH` [`00bdcec0`](#insn-00bdcec0) → [`00bdcec4`](#insn-00bdcec4)
- ブロック [`00bdcec4`](#insn-00bdcec4) 範囲 `[['00bdcec4', '00bdcee3']]`
  - `FALL_THROUGH` [`00bdcee0`](#insn-00bdcee0) → [`00bdcee4`](#insn-00bdcee4)
- ブロック [`00bdcee4`](#insn-00bdcee4) 範囲 `[['00bdcee4', '00bdcee7']]`
  - `FALL_THROUGH` [`00bdcee4`](#insn-00bdcee4) → [`00bdcee8`](#insn-00bdcee8)
- ブロック [`00bdcee8`](#insn-00bdcee8) 範囲 `[['00bdcee8', '00bdceff']]`
  - `FALL_THROUGH` [`00bdcefc`](#insn-00bdcefc) → [`00bdcf00`](#insn-00bdcf00)
- ブロック [`00bdcf00`](#insn-00bdcf00) 範囲 `[['00bdcf00', '00bdcf13']]`

## 命令位置別の参照

- [`00bdcea4`](#insn-00bdcea4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcea8`](#insn-00bdcea8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdceb8`](#insn-00bdceb8) → `01156e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcec0`](#insn-00bdcec0) → [`00bdcee8`](#insn-00bdcee8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcec8`](#insn-00bdcec8) → `002b34ab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcedc`](#insn-00bdcedc) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdcee4`](#insn-00bdcee4) → `01156e60`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcee8`](#insn-00bdcee8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcef8`](#insn-00bdcef8) → `00311698`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcefc`](#insn-00bdcefc) → `01156e80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcf00`](#insn-00bdcf00) → `002b34ab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcf10`](#insn-00bdcf10) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcea4`](#insn-00bdcea4)

~~~json
{
  "source": "00bdcea4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcea8`](#insn-00bdcea8)

~~~json
{
  "source": "00bdcea8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdceb8`](#insn-00bdceb8)

~~~json
{
  "source": "00bdceb8",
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
- 参照命令 [`00bdcec0`](#insn-00bdcec0)

~~~json
{
  "source": "00bdcec0",
  "target": "00bdcee8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcec8`](#insn-00bdcec8)

~~~json
{
  "source": "00bdcec8",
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
- 参照命令 [`00bdcedc`](#insn-00bdcedc)

~~~json
{
  "source": "00bdcedc",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcee4`](#insn-00bdcee4)

~~~json
{
  "source": "00bdcee4",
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
- 参照命令 [`00bdcee8`](#insn-00bdcee8)

~~~json
{
  "source": "00bdcee8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcef8`](#insn-00bdcef8)

~~~json
{
  "source": "00bdcef8",
  "target": "00311698",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcefc`](#insn-00bdcefc)

~~~json
{
  "source": "00bdcefc",
  "target": "01156e80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcf00`](#insn-00bdcf00)

~~~json
{
  "source": "00bdcf00",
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
- 参照命令 [`00bdcf10`](#insn-00bdcf10)

~~~json
{
  "source": "00bdcf10",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

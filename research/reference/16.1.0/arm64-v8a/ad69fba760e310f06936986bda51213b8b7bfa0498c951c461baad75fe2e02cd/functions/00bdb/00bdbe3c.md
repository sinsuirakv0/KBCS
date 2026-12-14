# 00bdbe3c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8500`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-3b7dc81027b286b0d2fe67365fd45c9b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbe3c",
  "name": "_ZN8firebase4auth17phoneauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "297624a3fcd4fae73b54bca3d71e2e803ea618f67f839f9ada523cf6ef2211a8",
  "source_text_sha256": "297624a3fcd4fae73b54bca3d71e2e803ea618f67f839f9ada523cf6ef2211a8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbe3c",
        "00bdbeab"
      ]
    ],
    "bytes_sha256": "c6ba0412f4ab971fea54c189d56df18520d9e1dbc7a31e1f351584e4b95ec210",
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
"%PG%com/google/firebase/auth/PhoneAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 666 bytes

~~~c

void _ZN8firebase4auth17phoneauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156d80 == 0) {
    DAT_01156d80 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PhoneAuthProvider",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156d80,&DAT_00311620,1,&DAT_01156da8,
             "com/google/firebase/auth/PhoneAuthProvider");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbe3c"></a> `00bdbe3c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbe40"></a> `00bdbe40` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbe44"></a> `00bdbe44` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbe48"></a> `00bdbe48` | `d4 2b 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbe4c"></a> `00bdbe4c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdbe50"></a> `00bdbe50` | `81 c2 46 f9` | ldr x1,[x20, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbe54"></a> `00bdbe54` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdbe58"></a> `00bdbe58` | `41 01 00 b5` | cbnz x1,0x00bdbe80 | `CONDITIONAL_JUMP`
<a id="insn-00bdbe5c"></a> `00bdbe5c` | `23 b6 ff f0` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdbe60"></a> `00bdbe60` | `63 f0 26 91` | add x3,x3,#0x9bc | `FALL_THROUGH`
<a id="insn-00bdbe64"></a> `00bdbe64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbe68"></a> `00bdbe68` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdbe6c"></a> `00bdbe6c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdbe70"></a> `00bdbe70` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdbe74"></a> `00bdbe74` | `3b 0f 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbe78"></a> `00bdbe78` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdbe7c"></a> `00bdbe7c` | `80 c2 06 f9` | str x0,[x20, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbe80"></a> `00bdbe80` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbe84"></a> `00bdbe84` | `a2 b9 ff d0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdbe88"></a> `00bdbe88` | `c4 2b 00 f0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbe8c"></a> `00bdbe8c` | `25 b6 ff f0` | adrp x5,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdbe90"></a> `00bdbe90` | `42 80 18 91` | add x2,x2,#0x620 | `FALL_THROUGH`
<a id="insn-00bdbe94"></a> `00bdbe94` | `84 a0 36 91` | add x4,x4,#0xda8 | `FALL_THROUGH`
<a id="insn-00bdbe98"></a> `00bdbe98` | `a5 f0 26 91` | add x5,x5,#0x9bc | `FALL_THROUGH`
<a id="insn-00bdbe9c"></a> `00bdbe9c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbea0"></a> `00bdbea0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbea4"></a> `00bdbea4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbea8"></a> `00bdbea8` | `26 0f 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbe3c`](#insn-00bdbe3c) 範囲 `[['00bdbe3c', '00bdbe5b']]`
  - `CONDITIONAL_JUMP` [`00bdbe58`](#insn-00bdbe58) → [`00bdbe80`](#insn-00bdbe80)
  - `FALL_THROUGH` [`00bdbe58`](#insn-00bdbe58) → [`00bdbe5c`](#insn-00bdbe5c)
- ブロック [`00bdbe5c`](#insn-00bdbe5c) 範囲 `[['00bdbe5c', '00bdbe7f']]`
  - `FALL_THROUGH` [`00bdbe7c`](#insn-00bdbe7c) → [`00bdbe80`](#insn-00bdbe80)
- ブロック [`00bdbe80`](#insn-00bdbe80) 範囲 `[['00bdbe80', '00bdbeab']]`

## 命令位置別の参照

- [`00bdbe3c`](#insn-00bdbe3c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe40`](#insn-00bdbe40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe50`](#insn-00bdbe50) → `01156d80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbe58`](#insn-00bdbe58) → [`00bdbe80`](#insn-00bdbe80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe60`](#insn-00bdbe60) → `002a29bc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbe74`](#insn-00bdbe74) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe7c`](#insn-00bdbe7c) → `01156d80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbe80`](#insn-00bdbe80) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe90`](#insn-00bdbe90) → `00311620`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe94`](#insn-00bdbe94) → `01156da8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbe98`](#insn-00bdbe98) → `002a29bc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbea8`](#insn-00bdbea8) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbe3c`](#insn-00bdbe3c)

~~~json
{
  "source": "00bdbe3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe40`](#insn-00bdbe40)

~~~json
{
  "source": "00bdbe40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe50`](#insn-00bdbe50)

~~~json
{
  "source": "00bdbe50",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbe58`](#insn-00bdbe58)

~~~json
{
  "source": "00bdbe58",
  "target": "00bdbe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe60`](#insn-00bdbe60)

~~~json
{
  "source": "00bdbe60",
  "target": "002a29bc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a29b8",
  "offset": 4,
  "size": 47,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a29b8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbe74`](#insn-00bdbe74)

~~~json
{
  "source": "00bdbe74",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbe7c`](#insn-00bdbe7c)

~~~json
{
  "source": "00bdbe7c",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbe80`](#insn-00bdbe80)

~~~json
{
  "source": "00bdbe80",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe90`](#insn-00bdbe90)

~~~json
{
  "source": "00bdbe90",
  "target": "00311620",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe94`](#insn-00bdbe94)

~~~json
{
  "source": "00bdbe94",
  "target": "01156da8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbe98`](#insn-00bdbe98)

~~~json
{
  "source": "00bdbe98",
  "target": "002a29bc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a29b8",
  "offset": 4,
  "size": 47,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a29b8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbea8`](#insn-00bdbea8)

~~~json
{
  "source": "00bdbea8",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

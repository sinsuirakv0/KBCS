# 00bdcb5c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9220`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-3321f59e8b3bf07f694b45fda13c51ca)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcb5c",
  "name": "_ZN8firebase4auth8user_idp13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e208976c578be529f6b7047a3df83b31a15afe2b29a60018331e198096c3ff04",
  "source_text_sha256": "e208976c578be529f6b7047a3df83b31a15afe2b29a60018331e198096c3ff04",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcb5c",
        "00bdcbcb"
      ]
    ],
    "bytes_sha256": "a3e5713c306cc0717328a40c3b8585b63850ec32adcd9d83e652304e58a4d0ba",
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
"%PG%com/google/firebase/auth/FirebaseUser"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 646 bytes

~~~c

void _ZN8firebase4auth8user_idp13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156e38 == 0) {
    DAT_01156e38 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseUser",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156e38,&DAT_00311680,1,&DAT_01156e58,
             "com/google/firebase/auth/FirebaseUser");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcb5c"></a> `00bdcb5c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcb60"></a> `00bdcb60` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcb64"></a> `00bdcb64` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcb68"></a> `00bdcb68` | `d4 2b 00 d0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcb6c"></a> `00bdcb6c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdcb70"></a> `00bdcb70` | `81 1e 47 f9` | ldr x1,[x20, #0xe38] | `FALL_THROUGH`
<a id="insn-00bdcb74"></a> `00bdcb74` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdcb78"></a> `00bdcb78` | `41 01 00 b5` | cbnz x1,0x00bdcba0 | `CONDITIONAL_JUMP`
<a id="insn-00bdcb7c"></a> `00bdcb7c` | `63 b6 ff d0` | adrp x3,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdcb80"></a> `00bdcb80` | `63 5c 15 91` | add x3,x3,#0x557 | `FALL_THROUGH`
<a id="insn-00bdcb84"></a> `00bdcb84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcb88"></a> `00bdcb88` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdcb8c"></a> `00bdcb8c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdcb90"></a> `00bdcb90` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdcb94"></a> `00bdcb94` | `f3 0b 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcb98"></a> `00bdcb98` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdcb9c"></a> `00bdcb9c` | `80 1e 07 f9` | str x0,[x20, #0xe38] | `FALL_THROUGH`
<a id="insn-00bdcba0"></a> `00bdcba0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcba4"></a> `00bdcba4` | `a2 b9 ff b0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdcba8"></a> `00bdcba8` | `c4 2b 00 d0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcbac"></a> `00bdcbac` | `65 b6 ff d0` | adrp x5,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdcbb0"></a> `00bdcbb0` | `42 00 1a 91` | add x2,x2,#0x680 | `FALL_THROUGH`
<a id="insn-00bdcbb4"></a> `00bdcbb4` | `84 60 39 91` | add x4,x4,#0xe58 | `FALL_THROUGH`
<a id="insn-00bdcbb8"></a> `00bdcbb8` | `a5 5c 15 91` | add x5,x5,#0x557 | `FALL_THROUGH`
<a id="insn-00bdcbbc"></a> `00bdcbbc` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdcbc0"></a> `00bdcbc0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcbc4"></a> `00bdcbc4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcbc8"></a> `00bdcbc8` | `de 0b 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcb5c`](#insn-00bdcb5c) 範囲 `[['00bdcb5c', '00bdcb7b']]`
  - `CONDITIONAL_JUMP` [`00bdcb78`](#insn-00bdcb78) → [`00bdcba0`](#insn-00bdcba0)
  - `FALL_THROUGH` [`00bdcb78`](#insn-00bdcb78) → [`00bdcb7c`](#insn-00bdcb7c)
- ブロック [`00bdcb7c`](#insn-00bdcb7c) 範囲 `[['00bdcb7c', '00bdcb9f']]`
  - `FALL_THROUGH` [`00bdcb9c`](#insn-00bdcb9c) → [`00bdcba0`](#insn-00bdcba0)
- ブロック [`00bdcba0`](#insn-00bdcba0) 範囲 `[['00bdcba0', '00bdcbcb']]`

## 命令位置別の参照

- [`00bdcb5c`](#insn-00bdcb5c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb60`](#insn-00bdcb60) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb70`](#insn-00bdcb70) → `01156e38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcb78`](#insn-00bdcb78) → [`00bdcba0`](#insn-00bdcba0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb80`](#insn-00bdcb80) → `002aa557`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcb94`](#insn-00bdcb94) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb9c`](#insn-00bdcb9c) → `01156e38`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcba0`](#insn-00bdcba0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb0`](#insn-00bdcbb0) → `00311680`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb4`](#insn-00bdcbb4) → `01156e58`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcbb8`](#insn-00bdcbb8) → `002aa557`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcbc8`](#insn-00bdcbc8) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcb5c`](#insn-00bdcb5c)

~~~json
{
  "source": "00bdcb5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb60`](#insn-00bdcb60)

~~~json
{
  "source": "00bdcb60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb70`](#insn-00bdcb70)

~~~json
{
  "source": "00bdcb70",
  "target": "01156e38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcb78`](#insn-00bdcb78)

~~~json
{
  "source": "00bdcb78",
  "target": "00bdcba0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb80`](#insn-00bdcb80)

~~~json
{
  "source": "00bdcb80",
  "target": "002aa557",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa553",
  "offset": 4,
  "size": 42,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002aa553",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdcb94`](#insn-00bdcb94)

~~~json
{
  "source": "00bdcb94",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcb9c`](#insn-00bdcb9c)

~~~json
{
  "source": "00bdcb9c",
  "target": "01156e38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcba0`](#insn-00bdcba0)

~~~json
{
  "source": "00bdcba0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb0`](#insn-00bdcbb0)

~~~json
{
  "source": "00bdcbb0",
  "target": "00311680",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb4`](#insn-00bdcbb4)

~~~json
{
  "source": "00bdcbb4",
  "target": "01156e58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcbb8`](#insn-00bdcbb8)

~~~json
{
  "source": "00bdcbb8",
  "target": "002aa557",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa553",
  "offset": 4,
  "size": 42,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002aa553",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdcbc8`](#insn-00bdcbc8)

~~~json
{
  "source": "00bdcbc8",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

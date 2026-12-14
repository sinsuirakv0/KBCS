# 00bc6ccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc3390`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-b43ad9ddc584a4e161438e0b82b9433c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc6ccc",
  "name": "_ZN8firebase13remote_config8internal12config_value14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "89aa9c705ce66268b17493aeff770e93e0e2eaf25d659fbc493cfae4582cad79",
  "source_text_sha256": "89aa9c705ce66268b17493aeff770e93e0e2eaf25d659fbc493cfae4582cad79",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc6ccc",
        "00bc6d3b"
      ]
    ],
    "bytes_sha256": "d08ab775a2090a39acde412c09be87d572e2614b56781ec93e3f9da5c339bc7d",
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
"%PG%com/google/firebase/remoteconfig/FirebaseRemoteConfigValue"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 954 bytes

~~~c

void _ZN8firebase13remote_config8internal12config_value14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011566d0 == 0) {
    DAT_011566d0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/remoteconfig/FirebaseRemoteConfigValue",0);
  }
                    /* try { // try from 00bc6d14 to 00cc6d2b has its CatchHandler @ 00bc7558 */
                    /* try { // try from 00bc6d2c to 00cc6e27 has its CatchHandler @ 00bc6900 */
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_011566d0,&PTR_s_asLong_00c965f8,6,&DAT_011566e0,
             "com/google/firebase/remoteconfig/FirebaseRemoteConfigValue");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc6ccc"></a> `00bc6ccc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc6cd0"></a> `00bc6cd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc6cd4"></a> `00bc6cd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc6cd8"></a> `00bc6cd8` | `94 2c 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc6cdc"></a> `00bc6cdc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bc6ce0"></a> `00bc6ce0` | `81 6a 43 f9` | ldr x1,[x20, #0x6d0] | `FALL_THROUGH`
<a id="insn-00bc6ce4"></a> `00bc6ce4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bc6ce8"></a> `00bc6ce8` | `41 01 00 b5` | cbnz x1,0x00bc6d10 | `CONDITIONAL_JUMP`
<a id="insn-00bc6cec"></a> `00bc6cec` | `e3 b7 ff 90` | adrp x3,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bc6cf0"></a> `00bc6cf0` | `63 fc 27 91` | add x3,x3,#0x9ff | `FALL_THROUGH`
<a id="insn-00bc6cf4"></a> `00bc6cf4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc6cf8"></a> `00bc6cf8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bc6cfc"></a> `00bc6cfc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bc6d00"></a> `00bc6d00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bc6d04"></a> `00bc6d04` | `97 63 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bc6d08"></a> `00bc6d08` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bc6d0c"></a> `00bc6d0c` | `80 6a 03 f9` | str x0,[x20, #0x6d0] | `FALL_THROUGH`
<a id="insn-00bc6d10"></a> `00bc6d10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc6d14"></a> `00bc6d14` | `82 06 00 90` | adrp x2,0xc96000 | `FALL_THROUGH`
<a id="insn-00bc6d18"></a> `00bc6d18` | `84 2c 00 90` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc6d1c"></a> `00bc6d1c` | `e5 b7 ff 90` | adrp x5,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bc6d20"></a> `00bc6d20` | `42 e0 17 91` | add x2,x2,#0x5f8 | `FALL_THROUGH`
<a id="insn-00bc6d24"></a> `00bc6d24` | `84 80 1b 91` | add x4,x4,#0x6e0 | `FALL_THROUGH`
<a id="insn-00bc6d28"></a> `00bc6d28` | `a5 fc 27 91` | add x5,x5,#0x9ff | `FALL_THROUGH`
<a id="insn-00bc6d2c"></a> `00bc6d2c` | `c3 00 80 52` | mov w3,#0x6 | `FALL_THROUGH`
<a id="insn-00bc6d30"></a> `00bc6d30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bc6d34"></a> `00bc6d34` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc6d38"></a> `00bc6d38` | `92 63 02 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc6ccc`](#insn-00bc6ccc) 範囲 `[['00bc6ccc', '00bc6ceb']]`
  - `CONDITIONAL_JUMP` [`00bc6ce8`](#insn-00bc6ce8) → [`00bc6d10`](#insn-00bc6d10)
  - `FALL_THROUGH` [`00bc6ce8`](#insn-00bc6ce8) → [`00bc6cec`](#insn-00bc6cec)
- ブロック [`00bc6cec`](#insn-00bc6cec) 範囲 `[['00bc6cec', '00bc6d0f']]`
  - `FALL_THROUGH` [`00bc6d0c`](#insn-00bc6d0c) → [`00bc6d10`](#insn-00bc6d10)
- ブロック [`00bc6d10`](#insn-00bc6d10) 範囲 `[['00bc6d10', '00bc6d13']]`
  - `FALL_THROUGH` [`00bc6d10`](#insn-00bc6d10) → [`00bc6d14`](#insn-00bc6d14)
- ブロック [`00bc6d14`](#insn-00bc6d14) 範囲 `[['00bc6d14', '00bc6d2b']]`
  - `FALL_THROUGH` [`00bc6d28`](#insn-00bc6d28) → [`00bc6d2c`](#insn-00bc6d2c)
- ブロック [`00bc6d2c`](#insn-00bc6d2c) 範囲 `[['00bc6d2c', '00bc6d3b']]`

## 命令位置別の参照

- [`00bc6ccc`](#insn-00bc6ccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6cd0`](#insn-00bc6cd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6ce0`](#insn-00bc6ce0) → `011566d0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc6ce8`](#insn-00bc6ce8) → [`00bc6d10`](#insn-00bc6d10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6cf0`](#insn-00bc6cf0) → `002c29ff`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc6d04`](#insn-00bc6d04) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bc6d0c`](#insn-00bc6d0c) → `011566d0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc6d10`](#insn-00bc6d10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6d20`](#insn-00bc6d20) → `00c965f8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bc6d24`](#insn-00bc6d24) → `011566e0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc6d28`](#insn-00bc6d28) → `002c29ff`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc6d38`](#insn-00bc6d38) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc6ccc`](#insn-00bc6ccc)

~~~json
{
  "source": "00bc6ccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6cd0`](#insn-00bc6cd0)

~~~json
{
  "source": "00bc6cd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6ce0`](#insn-00bc6ce0)

~~~json
{
  "source": "00bc6ce0",
  "target": "011566d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc6ce8`](#insn-00bc6ce8)

~~~json
{
  "source": "00bc6ce8",
  "target": "00bc6d10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6cf0`](#insn-00bc6cf0)

~~~json
{
  "source": "00bc6cf0",
  "target": "002c29ff",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c29fb",
  "offset": 4,
  "size": 63,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002c29fb",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc6d04`](#insn-00bc6d04)

~~~json
{
  "source": "00bc6d04",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc6d0c`](#insn-00bc6d0c)

~~~json
{
  "source": "00bc6d0c",
  "target": "011566d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc6d10`](#insn-00bc6d10)

~~~json
{
  "source": "00bc6d10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6d20`](#insn-00bc6d20)

~~~json
{
  "source": "00bc6d20",
  "target": "00c965f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c965f8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bc6d24`](#insn-00bc6d24)

~~~json
{
  "source": "00bc6d24",
  "target": "011566e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566e0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc6d28`](#insn-00bc6d28)

~~~json
{
  "source": "00bc6d28",
  "target": "002c29ff",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c29fb",
  "offset": 4,
  "size": 63,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002c29fb",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc6d38`](#insn-00bc6d38)

~~~json
{
  "source": "00bc6d38",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

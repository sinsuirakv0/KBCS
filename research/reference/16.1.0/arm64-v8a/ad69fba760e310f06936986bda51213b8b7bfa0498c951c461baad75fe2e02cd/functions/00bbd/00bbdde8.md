# 00bbdde8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba4ac`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-a18694b2c4f8cc39ff2b5f3601cc5c1c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdde8",
  "name": "_ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fd7f3bee2037f746d82b1d2083871500ca8a7ca37c1f8d9035aa04337c8f9061",
  "source_text_sha256": "fd7f3bee2037f746d82b1d2083871500ca8a7ca37c1f8d9035aa04337c8f9061",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdde8",
        "00bbde57"
      ]
    ],
    "bytes_sha256": "74bb2b60b8076d106b862848554f19433378ee48ce3e6fcf42a15591246fda47",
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
"%PG%com/google/firebase/messaging/cpp/RegistrationIntentService"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 763 bytes

~~~c

void _ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011564c8 == 0) {
    DAT_011564c8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/messaging/cpp/RegistrationIntentService",0);
  }
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_011564c8,&PTR_s_<init>_00c96418,1,&DAT_011564d8,
             "com/google/firebase/messaging/cpp/RegistrationIntentService");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdde8"></a> `00bbdde8` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbddec"></a> `00bbddec` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbddf0"></a> `00bbddf0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbddf4"></a> `00bbddf4` | `d4 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbddf8"></a> `00bbddf8` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bbddfc"></a> `00bbddfc` | `81 66 42 f9` | ldr x1,[x20, #0x4c8] | `FALL_THROUGH`
<a id="insn-00bbde00"></a> `00bbde00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbde04"></a> `00bbde04` | `41 01 00 b5` | cbnz x1,0x00bbde2c | `CONDITIONAL_JUMP`
<a id="insn-00bbde08"></a> `00bbde08` | `e3 b7 ff b0` | adrp x3,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bbde0c"></a> `00bbde0c` | `63 48 22 91` | add x3,x3,#0x892 | `FALL_THROUGH`
<a id="insn-00bbde10"></a> `00bbde10` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbde14"></a> `00bbde14` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bbde18"></a> `00bbde18` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbde1c"></a> `00bbde1c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bbde20"></a> `00bbde20` | `50 87 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbde24"></a> `00bbde24` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bbde28"></a> `00bbde28` | `80 66 02 f9` | str x0,[x20, #0x4c8] | `FALL_THROUGH`
<a id="insn-00bbde2c"></a> `00bbde2c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbde30"></a> `00bbde30` | `c2 06 00 b0` | adrp x2,0xc96000 | `FALL_THROUGH`
<a id="insn-00bbde34"></a> `00bbde34` | `c4 2c 00 b0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbde38"></a> `00bbde38` | `e5 b7 ff b0` | adrp x5,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bbde3c"></a> `00bbde3c` | `42 60 10 91` | add x2,x2,#0x418 | `FALL_THROUGH`
<a id="insn-00bbde40"></a> `00bbde40` | `84 60 13 91` | add x4,x4,#0x4d8 | `FALL_THROUGH`
<a id="insn-00bbde44"></a> `00bbde44` | `a5 48 22 91` | add x5,x5,#0x892 | `FALL_THROUGH`
<a id="insn-00bbde48"></a> `00bbde48` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bbde4c"></a> `00bbde4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbde50"></a> `00bbde50` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbde54"></a> `00bbde54` | `4b 87 02 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdde8`](#insn-00bbdde8) 範囲 `[['00bbdde8', '00bbde07']]`
  - `CONDITIONAL_JUMP` [`00bbde04`](#insn-00bbde04) → [`00bbde2c`](#insn-00bbde2c)
  - `FALL_THROUGH` [`00bbde04`](#insn-00bbde04) → [`00bbde08`](#insn-00bbde08)
- ブロック [`00bbde08`](#insn-00bbde08) 範囲 `[['00bbde08', '00bbde2b']]`
  - `FALL_THROUGH` [`00bbde28`](#insn-00bbde28) → [`00bbde2c`](#insn-00bbde2c)
- ブロック [`00bbde2c`](#insn-00bbde2c) 範囲 `[['00bbde2c', '00bbde57']]`

## 命令位置別の参照

- [`00bbdde8`](#insn-00bbdde8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddec`](#insn-00bbddec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbddfc`](#insn-00bbddfc) → `011564c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbde04`](#insn-00bbde04) → [`00bbde2c`](#insn-00bbde2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde0c`](#insn-00bbde0c) → `002ba892`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbde20`](#insn-00bbde20) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbde28`](#insn-00bbde28) → `011564c8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbde2c`](#insn-00bbde2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde3c`](#insn-00bbde3c) → `00c96418`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbde40`](#insn-00bbde40) → `011564d8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbde44`](#insn-00bbde44) → `002ba892`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbde54`](#insn-00bbde54) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdde8`](#insn-00bbdde8)

~~~json
{
  "source": "00bbdde8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddec`](#insn-00bbddec)

~~~json
{
  "source": "00bbddec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbddfc`](#insn-00bbddfc)

~~~json
{
  "source": "00bbddfc",
  "target": "011564c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbde04`](#insn-00bbde04)

~~~json
{
  "source": "00bbde04",
  "target": "00bbde2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde0c`](#insn-00bbde0c)

~~~json
{
  "source": "00bbde0c",
  "target": "002ba892",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ba88e",
  "offset": 4,
  "size": 64,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002ba88e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbde20`](#insn-00bbde20)

~~~json
{
  "source": "00bbde20",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbde28`](#insn-00bbde28)

~~~json
{
  "source": "00bbde28",
  "target": "011564c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbde2c`](#insn-00bbde2c)

~~~json
{
  "source": "00bbde2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde3c`](#insn-00bbde3c)

~~~json
{
  "source": "00bbde3c",
  "target": "00c96418",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96418",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbde40`](#insn-00bbde40)

~~~json
{
  "source": "00bbde40",
  "target": "011564d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbde44`](#insn-00bbde44)

~~~json
{
  "source": "00bbde44",
  "target": "002ba892",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ba88e",
  "offset": 4,
  "size": 64,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002ba88e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbde54`](#insn-00bbde54)

~~~json
{
  "source": "00bbde54",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

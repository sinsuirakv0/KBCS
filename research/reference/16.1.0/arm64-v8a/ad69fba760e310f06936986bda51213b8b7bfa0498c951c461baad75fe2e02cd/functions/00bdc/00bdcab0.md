# 00bdcab0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9174`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-b9a8459f58bb2fd38d57c22056e35916)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcab0",
  "name": "_ZN8firebase4auth8user_idp14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cd41ff4e42e68eccd4ab647525f7b3207b0202871e2e2ccf2420283de3eee289",
  "source_text_sha256": "cd41ff4e42e68eccd4ab647525f7b3207b0202871e2e2ccf2420283de3eee289",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcab0",
        "00bdcb1f"
      ]
    ],
    "bytes_sha256": "58974b79d9ed23c41188878adc283b7281c12abc60319fa0f7274677ff38d0bf",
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
"%PG%com/google/firebase/auth/FirebaseUser"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 786 bytes

~~~c

void _ZN8firebase4auth8user_idp14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* try { // try from 00bdcab0 to 00cdcc8f has its CatchHandler @ 00bdb560 */
  if (DAT_01156e38 == 0) {
    DAT_01156e38 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseUser",0);
  }
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01156e38,&PTR_s_startActivityForLinkWithProvider_00c974a8,2,&DAT_01156e48,
             "com/google/firebase/auth/FirebaseUser");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcab0"></a> `00bdcab0` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcab4"></a> `00bdcab4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcab8"></a> `00bdcab8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcabc"></a> `00bdcabc` | `d4 2b 00 d0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcac0"></a> `00bdcac0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdcac4"></a> `00bdcac4` | `81 1e 47 f9` | ldr x1,[x20, #0xe38] | `FALL_THROUGH`
<a id="insn-00bdcac8"></a> `00bdcac8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdcacc"></a> `00bdcacc` | `41 01 00 b5` | cbnz x1,0x00bdcaf4 | `CONDITIONAL_JUMP`
<a id="insn-00bdcad0"></a> `00bdcad0` | `63 b6 ff d0` | adrp x3,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdcad4"></a> `00bdcad4` | `63 5c 15 91` | add x3,x3,#0x557 | `FALL_THROUGH`
<a id="insn-00bdcad8"></a> `00bdcad8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcadc"></a> `00bdcadc` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdcae0"></a> `00bdcae0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdcae4"></a> `00bdcae4` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdcae8"></a> `00bdcae8` | `1e 0c 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcaec"></a> `00bdcaec` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdcaf0"></a> `00bdcaf0` | `80 1e 07 f9` | str x0,[x20, #0xe38] | `FALL_THROUGH`
<a id="insn-00bdcaf4"></a> `00bdcaf4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcaf8"></a> `00bdcaf8` | `c2 05 00 f0` | adrp x2,0xc97000 | `FALL_THROUGH`
<a id="insn-00bdcafc"></a> `00bdcafc` | `c4 2b 00 d0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcb00"></a> `00bdcb00` | `65 b6 ff d0` | adrp x5,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdcb04"></a> `00bdcb04` | `42 a0 12 91` | add x2,x2,#0x4a8 | `FALL_THROUGH`
<a id="insn-00bdcb08"></a> `00bdcb08` | `84 20 39 91` | add x4,x4,#0xe48 | `FALL_THROUGH`
<a id="insn-00bdcb0c"></a> `00bdcb0c` | `a5 5c 15 91` | add x5,x5,#0x557 | `FALL_THROUGH`
<a id="insn-00bdcb10"></a> `00bdcb10` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00bdcb14"></a> `00bdcb14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcb18"></a> `00bdcb18` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcb1c"></a> `00bdcb1c` | `19 0c 02 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcab0`](#insn-00bdcab0) 範囲 `[['00bdcab0', '00bdcacf']]`
  - `CONDITIONAL_JUMP` [`00bdcacc`](#insn-00bdcacc) → [`00bdcaf4`](#insn-00bdcaf4)
  - `FALL_THROUGH` [`00bdcacc`](#insn-00bdcacc) → [`00bdcad0`](#insn-00bdcad0)
- ブロック [`00bdcad0`](#insn-00bdcad0) 範囲 `[['00bdcad0', '00bdcaf3']]`
  - `FALL_THROUGH` [`00bdcaf0`](#insn-00bdcaf0) → [`00bdcaf4`](#insn-00bdcaf4)
- ブロック [`00bdcaf4`](#insn-00bdcaf4) 範囲 `[['00bdcaf4', '00bdcb1f']]`

## 命令位置別の参照

- [`00bdcab0`](#insn-00bdcab0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcab4`](#insn-00bdcab4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcac4`](#insn-00bdcac4) → `01156e38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcacc`](#insn-00bdcacc) → [`00bdcaf4`](#insn-00bdcaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcad4`](#insn-00bdcad4) → `002aa557`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcae8`](#insn-00bdcae8) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdcaf0`](#insn-00bdcaf0) → `01156e38`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcaf4`](#insn-00bdcaf4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcb04`](#insn-00bdcb04) → `00c974a8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bdcb08`](#insn-00bdcb08) → `01156e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcb0c`](#insn-00bdcb0c) → `002aa557`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcb1c`](#insn-00bdcb1c) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcab0`](#insn-00bdcab0)

~~~json
{
  "source": "00bdcab0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcab4`](#insn-00bdcab4)

~~~json
{
  "source": "00bdcab4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcac4`](#insn-00bdcac4)

~~~json
{
  "source": "00bdcac4",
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
- 参照命令 [`00bdcacc`](#insn-00bdcacc)

~~~json
{
  "source": "00bdcacc",
  "target": "00bdcaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcad4`](#insn-00bdcad4)

~~~json
{
  "source": "00bdcad4",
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
- 参照命令 [`00bdcae8`](#insn-00bdcae8)

~~~json
{
  "source": "00bdcae8",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcaf0`](#insn-00bdcaf0)

~~~json
{
  "source": "00bdcaf0",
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
- 参照命令 [`00bdcaf4`](#insn-00bdcaf4)

~~~json
{
  "source": "00bdcaf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcb04`](#insn-00bdcb04)

~~~json
{
  "source": "00bdcb04",
  "target": "00c974a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c974a8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bdcb08`](#insn-00bdcb08)

~~~json
{
  "source": "00bdcb08",
  "target": "01156e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcb0c`](#insn-00bdcb0c)

~~~json
{
  "source": "00bdcb0c",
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
- 参照命令 [`00bdcb1c`](#insn-00bdcb1c)

~~~json
{
  "source": "00bdcb1c",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

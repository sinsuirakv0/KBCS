# 00bbdaa0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba164`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba164.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-9bf1e0cf541f7df74cfc8ed8286f734b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdaa0",
  "name": "_ZN8firebase9messaging18firebase_messaging14CacheMethodIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fa4431d695716749fed9cf2e61f9f3637c84abf030986936ae0953f648ecd157",
  "source_text_sha256": "fa4431d695716749fed9cf2e61f9f3637c84abf030986936ae0953f648ecd157",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdaa0",
        "00bbdb0f"
      ]
    ],
    "bytes_sha256": "6d026c2913c9b943d5ade473e238a307ff8fa80e58a2b7f49d63f89887d13fbf",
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
"%PG%com/google/firebase/messaging/FirebaseMessaging"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 717 bytes

~~~c

void _ZN8firebase9messaging18firebase_messaging14CacheMethodIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156458 == 0) {
    DAT_01156458 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/messaging/FirebaseMessaging",0)
    ;
  }
  _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc
            (param_1,DAT_01156458,&PTR_s_isAutoInitEnabled_00c96310,0xb,&DAT_01156468,
             "com/google/firebase/messaging/FirebaseMessaging");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdaa0"></a> `00bbdaa0` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbdaa4"></a> `00bbdaa4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdaa8"></a> `00bbdaa8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdaac"></a> `00bbdaac` | `d4 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdab0"></a> `00bbdab0` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bbdab4"></a> `00bbdab4` | `81 2e 42 f9` | ldr x1,[x20, #0x458] | `FALL_THROUGH`
<a id="insn-00bbdab8"></a> `00bbdab8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbdabc"></a> `00bbdabc` | `41 01 00 b5` | cbnz x1,0x00bbdae4 | `CONDITIONAL_JUMP`
<a id="insn-00bbdac0"></a> `00bbdac0` | `e3 b7 ff d0` | adrp x3,0x2bb000 | `FALL_THROUGH`
<a id="insn-00bbdac4"></a> `00bbdac4` | `63 60 2e 91` | add x3,x3,#0xb98 | `FALL_THROUGH`
<a id="insn-00bbdac8"></a> `00bbdac8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdacc"></a> `00bbdacc` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bbdad0"></a> `00bbdad0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbdad4"></a> `00bbdad4` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bbdad8"></a> `00bbdad8` | `22 88 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdadc"></a> `00bbdadc` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bbdae0"></a> `00bbdae0` | `80 2e 02 f9` | str x0,[x20, #0x458] | `FALL_THROUGH`
<a id="insn-00bbdae4"></a> `00bbdae4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdae8"></a> `00bbdae8` | `c2 06 00 b0` | adrp x2,0xc96000 | `FALL_THROUGH`
<a id="insn-00bbdaec"></a> `00bbdaec` | `c4 2c 00 b0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdaf0"></a> `00bbdaf0` | `e5 b7 ff d0` | adrp x5,0x2bb000 | `FALL_THROUGH`
<a id="insn-00bbdaf4"></a> `00bbdaf4` | `42 40 0c 91` | add x2,x2,#0x310 | `FALL_THROUGH`
<a id="insn-00bbdaf8"></a> `00bbdaf8` | `84 a0 11 91` | add x4,x4,#0x468 | `FALL_THROUGH`
<a id="insn-00bbdafc"></a> `00bbdafc` | `a5 60 2e 91` | add x5,x5,#0xb98 | `FALL_THROUGH`
<a id="insn-00bbdb00"></a> `00bbdb00` | `63 01 80 52` | mov w3,#0xb | `FALL_THROUGH`
<a id="insn-00bbdb04"></a> `00bbdb04` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbdb08"></a> `00bbdb08` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbdb0c"></a> `00bbdb0c` | `1d 88 02 14` | b 0x00c5fb80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdaa0`](#insn-00bbdaa0) 範囲 `[['00bbdaa0', '00bbdabf']]`
  - `CONDITIONAL_JUMP` [`00bbdabc`](#insn-00bbdabc) → [`00bbdae4`](#insn-00bbdae4)
  - `FALL_THROUGH` [`00bbdabc`](#insn-00bbdabc) → [`00bbdac0`](#insn-00bbdac0)
- ブロック [`00bbdac0`](#insn-00bbdac0) 範囲 `[['00bbdac0', '00bbdae3']]`
  - `FALL_THROUGH` [`00bbdae0`](#insn-00bbdae0) → [`00bbdae4`](#insn-00bbdae4)
- ブロック [`00bbdae4`](#insn-00bbdae4) 範囲 `[['00bbdae4', '00bbdb0f']]`

## 命令位置別の参照

- [`00bbdaa0`](#insn-00bbdaa0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdaa4`](#insn-00bbdaa4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdab4`](#insn-00bbdab4) → `01156458`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdabc`](#insn-00bbdabc) → [`00bbdae4`](#insn-00bbdae4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdac4`](#insn-00bbdac4) → `002bbb98`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdad8`](#insn-00bbdad8) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbdae0`](#insn-00bbdae0) → `01156458`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdae4`](#insn-00bbdae4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdaf4`](#insn-00bbdaf4) → `00c96310`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbdaf8`](#insn-00bbdaf8) → `01156468`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdafc`](#insn-00bbdafc) → `002bbb98`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdb0c`](#insn-00bbdb0c) → [`00c5fb80`](../00c5f/00c5fb80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdaa0`](#insn-00bbdaa0)

~~~json
{
  "source": "00bbdaa0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdaa4`](#insn-00bbdaa4)

~~~json
{
  "source": "00bbdaa4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdab4`](#insn-00bbdab4)

~~~json
{
  "source": "00bbdab4",
  "target": "01156458",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156458",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdabc`](#insn-00bbdabc)

~~~json
{
  "source": "00bbdabc",
  "target": "00bbdae4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdac4`](#insn-00bbdac4)

~~~json
{
  "source": "00bbdac4",
  "target": "002bbb98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bbb94",
  "offset": 4,
  "size": 52,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002bbb94",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbdad8`](#insn-00bbdad8)

~~~json
{
  "source": "00bbdad8",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdae0`](#insn-00bbdae0)

~~~json
{
  "source": "00bbdae0",
  "target": "01156458",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156458",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdae4`](#insn-00bbdae4)

~~~json
{
  "source": "00bbdae4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdaf4`](#insn-00bbdaf4)

~~~json
{
  "source": "00bbdaf4",
  "target": "00c96310",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96310",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbdaf8`](#insn-00bbdaf8)

~~~json
{
  "source": "00bbdaf8",
  "target": "01156468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdafc`](#insn-00bbdafc)

~~~json
{
  "source": "00bbdafc",
  "target": "002bbb98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bbb94",
  "offset": 4,
  "size": 52,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f6d6573736167696e",
  "capture_start": "002bbb94",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbdb0c`](#insn-00bbdb0c)

~~~json
{
  "source": "00bbdb0c",
  "target": "00c5fb80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

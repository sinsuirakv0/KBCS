# 00bbdcbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba380`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-ffb658052be285c591533d1b0dd03597)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdcbc",
  "name": "_ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "64287f4b66bd1566f920035bbf71dc38bdb4a7f01652b77c4586715be574e343",
  "source_text_sha256": "64287f4b66bd1566f920035bbf71dc38bdb4a7f01652b77c4586715be574e343",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdcbc",
        "00bbdcff"
      ]
    ],
    "bytes_sha256": "f508c92f237cbdc9ab6f093b2b52b65135e854b78969fe914ae3497c81ccae9d",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/messaging/cpp/RegistrationIntentService"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 519 bytes

~~~c

long _ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011564c8 == 0) {
    DAT_011564c8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/messaging/cpp/RegistrationIntentService",0);
  }
  return DAT_011564c8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdcbc"></a> `00bbdcbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbdcc0"></a> `00bbdcc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdcc4"></a> `00bbdcc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdcc8"></a> `00bbdcc8` | `d3 2c 00 b0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdccc"></a> `00bbdccc` | `68 66 42 f9` | ldr x8,[x19, #0x4c8] | `FALL_THROUGH`
<a id="insn-00bbdcd0"></a> `00bbdcd0` | `08 01 00 b5` | cbnz x8,0x00bbdcf0 | `CONDITIONAL_JUMP`
<a id="insn-00bbdcd4"></a> `00bbdcd4` | `e3 b7 ff b0` | adrp x3,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bbdcd8"></a> `00bbdcd8` | `63 48 22 91` | add x3,x3,#0x892 | `FALL_THROUGH`
<a id="insn-00bbdcdc"></a> `00bbdcdc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbdce0"></a> `00bbdce0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bbdce4"></a> `00bbdce4` | `9f 87 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdce8"></a> `00bbdce8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bbdcec"></a> `00bbdcec` | `60 66 02 f9` | str x0,[x19, #0x4c8] | `FALL_THROUGH`
<a id="insn-00bbdcf0"></a> `00bbdcf0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdcf4"></a> `00bbdcf4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bbdcf8"></a> `00bbdcf8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbdcfc"></a> `00bbdcfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdcbc`](#insn-00bbdcbc) 範囲 `[['00bbdcbc', '00bbdcd3']]`
  - `CONDITIONAL_JUMP` [`00bbdcd0`](#insn-00bbdcd0) → [`00bbdcf0`](#insn-00bbdcf0)
  - `FALL_THROUGH` [`00bbdcd0`](#insn-00bbdcd0) → [`00bbdcd4`](#insn-00bbdcd4)
- ブロック [`00bbdcd4`](#insn-00bbdcd4) 範囲 `[['00bbdcd4', '00bbdcef']]`
  - `FALL_THROUGH` [`00bbdcec`](#insn-00bbdcec) → [`00bbdcf0`](#insn-00bbdcf0)
- ブロック [`00bbdcf0`](#insn-00bbdcf0) 範囲 `[['00bbdcf0', '00bbdcff']]`

## 命令位置別の参照

- [`00bbdcbc`](#insn-00bbdcbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcc0`](#insn-00bbdcc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdccc`](#insn-00bbdccc) → `011564c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdcd0`](#insn-00bbdcd0) → [`00bbdcf0`](#insn-00bbdcf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcd8`](#insn-00bbdcd8) → `002ba892`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdce4`](#insn-00bbdce4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbdcec`](#insn-00bbdcec) → `011564c8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdcf0`](#insn-00bbdcf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdcbc`](#insn-00bbdcbc)

~~~json
{
  "source": "00bbdcbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcc0`](#insn-00bbdcc0)

~~~json
{
  "source": "00bbdcc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdccc`](#insn-00bbdccc)

~~~json
{
  "source": "00bbdccc",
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
- 参照命令 [`00bbdcd0`](#insn-00bbdcd0)

~~~json
{
  "source": "00bbdcd0",
  "target": "00bbdcf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdcd8`](#insn-00bbdcd8)

~~~json
{
  "source": "00bbdcd8",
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
- 参照命令 [`00bbdce4`](#insn-00bbdce4)

~~~json
{
  "source": "00bbdce4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdcec`](#insn-00bbdcec)

~~~json
{
  "source": "00bbdcec",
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
- 参照命令 [`00bbdcf0`](#insn-00bbdcf0)

~~~json
{
  "source": "00bbdcf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

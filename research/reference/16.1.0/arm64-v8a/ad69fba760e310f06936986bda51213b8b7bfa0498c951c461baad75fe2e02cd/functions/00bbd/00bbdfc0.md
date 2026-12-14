# 00bbdfc0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba684`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-61f658c21cf529de97e8f5b55ef4f43d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbdfc0",
  "name": "_ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f685e9815ec740097371d0a64da3ca838b51f0f06908aab82db266d81950dc2a",
  "source_text_sha256": "f685e9815ec740097371d0a64da3ca838b51f0f06908aab82db266d81950dc2a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbdfc0",
        "00bbe003"
      ]
    ],
    "bytes_sha256": "f090169a774a8d75075f02c8986809c5952ff9e79be6cd3c9a8939abc2598ff2",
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
"%PG%java/lang/IllegalArgumentException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 805 bytes

~~~c

long _ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
                    /* try { // try from 00bbdfc0 to 00cbdfd3 has its CatchHandler @ 00bbe04c */
  if (DAT_011564e8 == 0) {
                    /* try { // try from 00bbdfdc to 00cbdfef has its CatchHandler @ 00bbe044 */
    DAT_011564e8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"java/lang/IllegalArgumentException",param_3);
                    /* try { // try from 00bbdff0 to 00cbe053 has its CatchHandler @ 00bbddd4 */
  }
  return DAT_011564e8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbdfc0"></a> `00bbdfc0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbdfc4"></a> `00bbdfc4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdfc8"></a> `00bbdfc8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbdfcc"></a> `00bbdfcc` | `d3 2c 00 b0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbdfd0"></a> `00bbdfd0` | `68 76 42 f9` | ldr x8,[x19, #0x4e8] | `FALL_THROUGH`
<a id="insn-00bbdfd4"></a> `00bbdfd4` | `08 01 00 b5` | cbnz x8,0x00bbdff4 | `CONDITIONAL_JUMP`
<a id="insn-00bbdfd8"></a> `00bbdfd8` | `43 b7 ff 90` | adrp x3,0x2a5000 | `FALL_THROUGH`
<a id="insn-00bbdfdc"></a> `00bbdfdc` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bbdfe0"></a> `00bbdfe0` | `63 88 2e 91` | add x3,x3,#0xba2 | `FALL_THROUGH`
<a id="insn-00bbdfe4"></a> `00bbdfe4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbdfe8"></a> `00bbdfe8` | `de 86 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbdfec"></a> `00bbdfec` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bbdff0"></a> `00bbdff0` | `60 76 02 f9` | str x0,[x19, #0x4e8] | `FALL_THROUGH`
<a id="insn-00bbdff4"></a> `00bbdff4` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbdff8"></a> `00bbdff8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bbdffc"></a> `00bbdffc` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbe000"></a> `00bbe000` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbdfc0`](#insn-00bbdfc0) 範囲 `[['00bbdfc0', '00bbdfd7']]`
  - `CONDITIONAL_JUMP` [`00bbdfd4`](#insn-00bbdfd4) → [`00bbdff4`](#insn-00bbdff4)
  - `FALL_THROUGH` [`00bbdfd4`](#insn-00bbdfd4) → [`00bbdfd8`](#insn-00bbdfd8)
- ブロック [`00bbdfd8`](#insn-00bbdfd8) 範囲 `[['00bbdfd8', '00bbdfdb']]`
  - `FALL_THROUGH` [`00bbdfd8`](#insn-00bbdfd8) → [`00bbdfdc`](#insn-00bbdfdc)
- ブロック [`00bbdfdc`](#insn-00bbdfdc) 範囲 `[['00bbdfdc', '00bbdfef']]`
  - `FALL_THROUGH` [`00bbdfec`](#insn-00bbdfec) → [`00bbdff0`](#insn-00bbdff0)
- ブロック [`00bbdff0`](#insn-00bbdff0) 範囲 `[['00bbdff0', '00bbdff3']]`
  - `FALL_THROUGH` [`00bbdff0`](#insn-00bbdff0) → [`00bbdff4`](#insn-00bbdff4)
- ブロック [`00bbdff4`](#insn-00bbdff4) 範囲 `[['00bbdff4', '00bbe003']]`

## 命令位置別の参照

- [`00bbdfc0`](#insn-00bbdfc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfc4`](#insn-00bbdfc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfd0`](#insn-00bbdfd0) → `011564e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdfd4`](#insn-00bbdfd4) → [`00bbdff4`](#insn-00bbdff4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbdfe0`](#insn-00bbdfe0) → `002a5ba2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbdfe8`](#insn-00bbdfe8) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbdff0`](#insn-00bbdff0) → `011564e8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbdff4`](#insn-00bbdff4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbdfc0`](#insn-00bbdfc0)

~~~json
{
  "source": "00bbdfc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfc4`](#insn-00bbdfc4)

~~~json
{
  "source": "00bbdfc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfd0`](#insn-00bbdfd0)

~~~json
{
  "source": "00bbdfd0",
  "target": "011564e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdfd4`](#insn-00bbdfd4)

~~~json
{
  "source": "00bbdfd4",
  "target": "00bbdff4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbdfe0`](#insn-00bbdfe0)

~~~json
{
  "source": "00bbdfe0",
  "target": "002a5ba2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5b9e",
  "offset": 4,
  "size": 39,
  "datatype": "string",
  "bytes": "255047256a6176612f6c616e672f496c6c6567616c417267756d656e74457863",
  "capture_start": "002a5b9e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbdfe8`](#insn-00bbdfe8)

~~~json
{
  "source": "00bbdfe8",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbdff0`](#insn-00bbdff0)

~~~json
{
  "source": "00bbdff0",
  "target": "011564e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbdff4`](#insn-00bbdff4)

~~~json
{
  "source": "00bbdff4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

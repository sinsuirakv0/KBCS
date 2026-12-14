# 00bdcfd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9694`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-cbcb5a2ff9ccd8acefd9947893898042)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcfd0",
  "name": "_ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4389994e42a42c9e57b36f51c1ad0edd10afc42c39b48569a07097b1ccc0d05e",
  "source_text_sha256": "4389994e42a42c9e57b36f51c1ad0edd10afc42c39b48569a07097b1ccc0d05e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcfd0",
        "00bdd013"
      ]
    ],
    "bytes_sha256": "d28aa76c4e995e1a7b4376560b5e9eff0d61e08352e7ccde0dd5cefa9078f37b",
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
"%PG%com/google/firebase/auth/PhoneAuthCredential"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 636 bytes

~~~c

long _ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01156e88 == 0) {
    DAT_01156e88 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PhoneAuthCredential",
                              param_3);
                    /* try { // try from 00bdcffc to 00cdd017 has its CatchHandler @ 00be363c */
  }
  return DAT_01156e88;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcfd0"></a> `00bdcfd0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdcfd4"></a> `00bdcfd4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcfd8"></a> `00bdcfd8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdcfdc"></a> `00bdcfdc` | `d3 2b 00 d0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcfe0"></a> `00bdcfe0` | `68 46 47 f9` | ldr x8,[x19, #0xe88] | `FALL_THROUGH`
<a id="insn-00bdcfe4"></a> `00bdcfe4` | `08 01 00 b5` | cbnz x8,0x00bdd004 | `CONDITIONAL_JUMP`
<a id="insn-00bdcfe8"></a> `00bdcfe8` | `c3 b6 ff d0` | adrp x3,0x2b6000 | `FALL_THROUGH`
<a id="insn-00bdcfec"></a> `00bdcfec` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bdcff0"></a> `00bdcff0` | `63 f0 2a 91` | add x3,x3,#0xabc | `FALL_THROUGH`
<a id="insn-00bdcff4"></a> `00bdcff4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdcff8"></a> `00bdcff8` | `da 0a 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcffc"></a> `00bdcffc` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdd000"></a> `00bdd000` | `60 46 07 f9` | str x0,[x19, #0xe88] | `FALL_THROUGH`
<a id="insn-00bdd004"></a> `00bdd004` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdd008"></a> `00bdd008` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdd00c"></a> `00bdd00c` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdd010"></a> `00bdd010` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcfd0`](#insn-00bdcfd0) 範囲 `[['00bdcfd0', '00bdcfe7']]`
  - `CONDITIONAL_JUMP` [`00bdcfe4`](#insn-00bdcfe4) → [`00bdd004`](#insn-00bdd004)
  - `FALL_THROUGH` [`00bdcfe4`](#insn-00bdcfe4) → [`00bdcfe8`](#insn-00bdcfe8)
- ブロック [`00bdcfe8`](#insn-00bdcfe8) 範囲 `[['00bdcfe8', '00bdcffb']]`
  - `FALL_THROUGH` [`00bdcff8`](#insn-00bdcff8) → [`00bdcffc`](#insn-00bdcffc)
- ブロック [`00bdcffc`](#insn-00bdcffc) 範囲 `[['00bdcffc', '00bdd003']]`
  - `FALL_THROUGH` [`00bdd000`](#insn-00bdd000) → [`00bdd004`](#insn-00bdd004)
- ブロック [`00bdd004`](#insn-00bdd004) 範囲 `[['00bdd004', '00bdd013']]`

## 命令位置別の参照

- [`00bdcfd0`](#insn-00bdcfd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcfd4`](#insn-00bdcfd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcfe0`](#insn-00bdcfe0) → `01156e88`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcfe4`](#insn-00bdcfe4) → [`00bdd004`](#insn-00bdd004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcff0`](#insn-00bdcff0) → `002b6abc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdcff8`](#insn-00bdcff8) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdd000`](#insn-00bdd000) → `01156e88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdd004`](#insn-00bdd004) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcfd0`](#insn-00bdcfd0)

~~~json
{
  "source": "00bdcfd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcfd4`](#insn-00bdcfd4)

~~~json
{
  "source": "00bdcfd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcfe0`](#insn-00bdcfe0)

~~~json
{
  "source": "00bdcfe0",
  "target": "01156e88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcfe4`](#insn-00bdcfe4)

~~~json
{
  "source": "00bdcfe4",
  "target": "00bdd004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcff0`](#insn-00bdcff0)

~~~json
{
  "source": "00bdcff0",
  "target": "002b6abc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6ab8",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002b6ab8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdcff8`](#insn-00bdcff8)

~~~json
{
  "source": "00bdcff8",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdd000`](#insn-00bdd000)

~~~json
{
  "source": "00bdd000",
  "target": "01156e88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdd004`](#insn-00bdd004)

~~~json
{
  "source": "00bdd004",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

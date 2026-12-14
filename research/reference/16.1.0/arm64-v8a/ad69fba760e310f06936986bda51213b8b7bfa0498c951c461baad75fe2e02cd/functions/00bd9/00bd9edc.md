# 00bd9edc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd65a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-4df2c73b7e2b3bfdd5ab982058639146)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd9edc",
  "name": "_ZN8firebase4auth9emailcred10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dab84552d707049dfc45fee1c5d88baa522e001f538d1f24c32c9586b060c568",
  "source_text_sha256": "dab84552d707049dfc45fee1c5d88baa522e001f538d1f24c32c9586b060c568",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd9edc",
        "00bd9f1f"
      ]
    ],
    "bytes_sha256": "6b49c106c7c9ea9c517126dd817f2ee81afd5756b917cd0df9a5a0dc994ecf92",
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
"%PG%com/google/firebase/auth/EmailAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 544 bytes

~~~c

long _ZN8firebase4auth9emailcred10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156c18 == 0) {
                    /* try { // try from 00bd9efc to 00cd9f03 has its CatchHandler @ 00bdace8 */
    DAT_01156c18 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/EmailAuthProvider",0);
  }
  return DAT_01156c18;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd9edc"></a> `00bd9edc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd9ee0"></a> `00bd9ee0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd9ee4"></a> `00bd9ee4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd9ee8"></a> `00bd9ee8` | `f3 2b 00 b0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd9eec"></a> `00bd9eec` | `68 0e 46 f9` | ldr x8,[x19, #0xc18] | `FALL_THROUGH`
<a id="insn-00bd9ef0"></a> `00bd9ef0` | `08 01 00 b5` | cbnz x8,0x00bd9f10 | `CONDITIONAL_JUMP`
<a id="insn-00bd9ef4"></a> `00bd9ef4` | `a3 b6 ff 90` | adrp x3,0x2ad000 | `FALL_THROUGH`
<a id="insn-00bd9ef8"></a> `00bd9ef8` | `63 64 01 91` | add x3,x3,#0x59 | `FALL_THROUGH`
<a id="insn-00bd9efc"></a> `00bd9efc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd9f00"></a> `00bd9f00` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bd9f04"></a> `00bd9f04` | `17 17 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bd9f08"></a> `00bd9f08` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd9f0c"></a> `00bd9f0c` | `60 0e 06 f9` | str x0,[x19, #0xc18] | `FALL_THROUGH`
<a id="insn-00bd9f10"></a> `00bd9f10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd9f14"></a> `00bd9f14` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd9f18"></a> `00bd9f18` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd9f1c"></a> `00bd9f1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd9edc`](#insn-00bd9edc) 範囲 `[['00bd9edc', '00bd9ef3']]`
  - `CONDITIONAL_JUMP` [`00bd9ef0`](#insn-00bd9ef0) → [`00bd9f10`](#insn-00bd9f10)
  - `FALL_THROUGH` [`00bd9ef0`](#insn-00bd9ef0) → [`00bd9ef4`](#insn-00bd9ef4)
- ブロック [`00bd9ef4`](#insn-00bd9ef4) 範囲 `[['00bd9ef4', '00bd9efb']]`
  - `FALL_THROUGH` [`00bd9ef8`](#insn-00bd9ef8) → [`00bd9efc`](#insn-00bd9efc)
- ブロック [`00bd9efc`](#insn-00bd9efc) 範囲 `[['00bd9efc', '00bd9f0f']]`
  - `FALL_THROUGH` [`00bd9f0c`](#insn-00bd9f0c) → [`00bd9f10`](#insn-00bd9f10)
- ブロック [`00bd9f10`](#insn-00bd9f10) 範囲 `[['00bd9f10', '00bd9f1f']]`

## 命令位置別の参照

- [`00bd9edc`](#insn-00bd9edc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9ee0`](#insn-00bd9ee0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9eec`](#insn-00bd9eec) → `01156c18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd9ef0`](#insn-00bd9ef0) → [`00bd9f10`](#insn-00bd9f10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd9ef8`](#insn-00bd9ef8) → `002ad059`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd9f04`](#insn-00bd9f04) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bd9f0c`](#insn-00bd9f0c) → `01156c18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd9f10`](#insn-00bd9f10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd9edc`](#insn-00bd9edc)

~~~json
{
  "source": "00bd9edc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9ee0`](#insn-00bd9ee0)

~~~json
{
  "source": "00bd9ee0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9eec`](#insn-00bd9eec)

~~~json
{
  "source": "00bd9eec",
  "target": "01156c18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd9ef0`](#insn-00bd9ef0)

~~~json
{
  "source": "00bd9ef0",
  "target": "00bd9f10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd9ef8`](#insn-00bd9ef8)

~~~json
{
  "source": "00bd9ef8",
  "target": "002ad059",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad055",
  "offset": 4,
  "size": 47,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f456d61",
  "capture_start": "002ad055",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd9f04`](#insn-00bd9f04)

~~~json
{
  "source": "00bd9f04",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd9f0c`](#insn-00bd9f0c)

~~~json
{
  "source": "00bd9f0c",
  "target": "01156c18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd9f10`](#insn-00bd9f10)

~~~json
{
  "source": "00bd9f10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bdcccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd9390`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-727871eeb7bc37af264f566b9e6d46dd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcccc",
  "name": "_ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "18f74a2216b7fa04affc2b43690cd2b8baf9b9a053a6350aabd3507425d67af1",
  "source_text_sha256": "18f74a2216b7fa04affc2b43690cd2b8baf9b9a053a6350aabd3507425d67af1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcccc",
        "00bdcd0f"
      ]
    ],
    "bytes_sha256": "6cec0b01f764a184aba969d1625d164a27acf472b43e176c441c7a4a50b5d0e4",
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
"com/google/firebase/auth/internal/cpp/JniAuthPhoneListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 687 bytes

~~~c

long _ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156e60 == 0) {
    DAT_01156e60 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/internal/cpp/JniAuthPhoneListener",0);
                    /* try { // try from 00bdccfc to 00cdcd07 has its CatchHandler @ 00be3640 */
  }
                    /* try { // try from 00bdcd08 to 00cdce63 has its CatchHandler @ 00bdb560 */
  return DAT_01156e60;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdcccc"></a> `00bdcccc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdccd0"></a> `00bdccd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdccd4"></a> `00bdccd4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdccd8"></a> `00bdccd8` | `d3 2b 00 d0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdccdc"></a> `00bdccdc` | `68 32 47 f9` | ldr x8,[x19, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdcce0"></a> `00bdcce0` | `08 01 00 b5` | cbnz x8,0x00bdcd00 | `CONDITIONAL_JUMP`
<a id="insn-00bdcce4"></a> `00bdcce4` | `a3 b6 ff f0` | adrp x3,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdcce8"></a> `00bdcce8` | `63 ac 12 91` | add x3,x3,#0x4ab | `FALL_THROUGH`
<a id="insn-00bdccec"></a> `00bdccec` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdccf0"></a> `00bdccf0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdccf4"></a> `00bdccf4` | `9b 0b 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdccf8"></a> `00bdccf8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdccfc"></a> `00bdccfc` | `60 32 07 f9` | str x0,[x19, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdcd00"></a> `00bdcd00` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcd04"></a> `00bdcd04` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdcd08"></a> `00bdcd08` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdcd0c"></a> `00bdcd0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcccc`](#insn-00bdcccc) 範囲 `[['00bdcccc', '00bdcce3']]`
  - `CONDITIONAL_JUMP` [`00bdcce0`](#insn-00bdcce0) → [`00bdcd00`](#insn-00bdcd00)
  - `FALL_THROUGH` [`00bdcce0`](#insn-00bdcce0) → [`00bdcce4`](#insn-00bdcce4)
- ブロック [`00bdcce4`](#insn-00bdcce4) 範囲 `[['00bdcce4', '00bdccfb']]`
  - `FALL_THROUGH` [`00bdccf8`](#insn-00bdccf8) → [`00bdccfc`](#insn-00bdccfc)
- ブロック [`00bdccfc`](#insn-00bdccfc) 範囲 `[['00bdccfc', '00bdccff']]`
  - `FALL_THROUGH` [`00bdccfc`](#insn-00bdccfc) → [`00bdcd00`](#insn-00bdcd00)
- ブロック [`00bdcd00`](#insn-00bdcd00) 範囲 `[['00bdcd00', '00bdcd07']]`
  - `FALL_THROUGH` [`00bdcd04`](#insn-00bdcd04) → [`00bdcd08`](#insn-00bdcd08)
- ブロック [`00bdcd08`](#insn-00bdcd08) 範囲 `[['00bdcd08', '00bdcd0f']]`

## 命令位置別の参照

- [`00bdcccc`](#insn-00bdcccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdccd0`](#insn-00bdccd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdccdc`](#insn-00bdccdc) → `01156e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcce0`](#insn-00bdcce0) → [`00bdcd00`](#insn-00bdcd00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcce8`](#insn-00bdcce8) → `002b34ab`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdccf4`](#insn-00bdccf4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdccfc`](#insn-00bdccfc) → `01156e60`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcd00`](#insn-00bdcd00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcccc`](#insn-00bdcccc)

~~~json
{
  "source": "00bdcccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdccd0`](#insn-00bdccd0)

~~~json
{
  "source": "00bdccd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdccdc`](#insn-00bdccdc)

~~~json
{
  "source": "00bdccdc",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcce0`](#insn-00bdcce0)

~~~json
{
  "source": "00bdcce0",
  "target": "00bdcd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcce8`](#insn-00bdcce8)

~~~json
{
  "source": "00bdcce8",
  "target": "002b34ab",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b34ab",
  "offset": 0,
  "size": 59,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f617574682f696e7465726e61",
  "capture_start": "002b34ab",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdccf4`](#insn-00bdccf4)

~~~json
{
  "source": "00bdccf4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdccfc`](#insn-00bdccfc)

~~~json
{
  "source": "00bdccfc",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcd00`](#insn-00bdcd00)

~~~json
{
  "source": "00bdcd00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

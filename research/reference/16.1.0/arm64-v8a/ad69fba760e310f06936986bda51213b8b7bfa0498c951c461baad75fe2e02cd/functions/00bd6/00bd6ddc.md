# 00bd6ddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd34a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-d5e5673f901b5ddc9afa0a8d78520e6e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd6ddc",
  "name": "_ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f7dda1449380fd30f09ea701ca9a6ac93dcc1f3a12b19a2d357a9aa74e8e7bb0",
  "source_text_sha256": "f7dda1449380fd30f09ea701ca9a6ac93dcc1f3a12b19a2d357a9aa74e8e7bb0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd6ddc",
        "00bd6e1f"
      ]
    ],
    "bytes_sha256": "c405034daa5a0556aca0acd653e978a349c42f597026452aae76995a8feafe8b",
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
"%PG%com/google/firebase/auth/FirebaseAuthRecentLoginRequiredException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 607 bytes

~~~c

long _ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01156b18 == 0) {
    DAT_01156b18 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/FirebaseAuthRecentLoginRequiredException",
                              param_3);
  }
  return DAT_01156b18;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd6ddc"></a> `00bd6ddc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd6de0"></a> `00bd6de0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6de4"></a> `00bd6de4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd6de8"></a> `00bd6de8` | `13 2c 00 90` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd6dec"></a> `00bd6dec` | `68 8e 45 f9` | ldr x8,[x19, #0xb18] | `FALL_THROUGH`
<a id="insn-00bd6df0"></a> `00bd6df0` | `08 01 00 b5` | cbnz x8,0x00bd6e10 | `CONDITIONAL_JUMP`
<a id="insn-00bd6df4"></a> `00bd6df4` | `23 b7 ff d0` | adrp x3,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bd6df8"></a> `00bd6df8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bd6dfc"></a> `00bd6dfc` | `63 e8 38 91` | add x3,x3,#0xe3a | `FALL_THROUGH`
<a id="insn-00bd6e00"></a> `00bd6e00` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd6e04"></a> `00bd6e04` | `57 23 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bd6e08"></a> `00bd6e08` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd6e0c"></a> `00bd6e0c` | `60 8e 05 f9` | str x0,[x19, #0xb18] | `FALL_THROUGH`
<a id="insn-00bd6e10"></a> `00bd6e10` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd6e14"></a> `00bd6e14` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd6e18"></a> `00bd6e18` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd6e1c"></a> `00bd6e1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd6ddc`](#insn-00bd6ddc) 範囲 `[['00bd6ddc', '00bd6df3']]`
  - `CONDITIONAL_JUMP` [`00bd6df0`](#insn-00bd6df0) → [`00bd6e10`](#insn-00bd6e10)
  - `FALL_THROUGH` [`00bd6df0`](#insn-00bd6df0) → [`00bd6df4`](#insn-00bd6df4)
- ブロック [`00bd6df4`](#insn-00bd6df4) 範囲 `[['00bd6df4', '00bd6e0f']]`
  - `FALL_THROUGH` [`00bd6e0c`](#insn-00bd6e0c) → [`00bd6e10`](#insn-00bd6e10)
- ブロック [`00bd6e10`](#insn-00bd6e10) 範囲 `[['00bd6e10', '00bd6e1f']]`

## 命令位置別の参照

- [`00bd6ddc`](#insn-00bd6ddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6de0`](#insn-00bd6de0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6dec`](#insn-00bd6dec) → `01156b18`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6df0`](#insn-00bd6df0) → [`00bd6e10`](#insn-00bd6e10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd6dfc`](#insn-00bd6dfc) → `002bce3a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd6e04`](#insn-00bd6e04) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bd6e0c`](#insn-00bd6e0c) → `01156b18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd6e10`](#insn-00bd6e10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd6ddc`](#insn-00bd6ddc)

~~~json
{
  "source": "00bd6ddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6de0`](#insn-00bd6de0)

~~~json
{
  "source": "00bd6de0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6dec`](#insn-00bd6dec)

~~~json
{
  "source": "00bd6dec",
  "target": "01156b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6df0`](#insn-00bd6df0)

~~~json
{
  "source": "00bd6df0",
  "target": "00bd6e10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd6dfc`](#insn-00bd6dfc)

~~~json
{
  "source": "00bd6dfc",
  "target": "002bce3a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bce36",
  "offset": 4,
  "size": 70,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002bce36",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd6e04`](#insn-00bd6e04)

~~~json
{
  "source": "00bd6e04",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd6e0c`](#insn-00bd6e0c)

~~~json
{
  "source": "00bd6e0c",
  "target": "01156b18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd6e10`](#insn-00bd6e10)

~~~json
{
  "source": "00bd6e10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

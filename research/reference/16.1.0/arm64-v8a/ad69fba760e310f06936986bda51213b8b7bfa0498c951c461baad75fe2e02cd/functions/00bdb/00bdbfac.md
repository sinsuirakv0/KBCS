# 00bdbfac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8670`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-f255b1a706c449825def27a3fc30b18d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbfac",
  "name": "_ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ffcb75ec98781c4367fcdc679bfdcde6f6cadc66b4ae4af11dea8368bc645858",
  "source_text_sha256": "ffcb75ec98781c4367fcdc679bfdcde6f6cadc66b4ae4af11dea8368bc645858",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbfac",
        "00bdbfef"
      ]
    ],
    "bytes_sha256": "5fd1779628294fb35433e1580d65fe5d1fb61c6449d6c2c9a85bd28865c39a44",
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
"%PG%com/google/firebase/auth/OAuthProvider$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 464 bytes

~~~c

long _ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156db0 == 0) {
    DAT_01156db0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/OAuthProvider$Builder",0);
  }
  return DAT_01156db0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbfac"></a> `00bdbfac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbfb0"></a> `00bdbfb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbfb4"></a> `00bdbfb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbfb8"></a> `00bdbfb8` | `d3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbfbc"></a> `00bdbfbc` | `68 da 46 f9` | ldr x8,[x19, #0xdb0] | `FALL_THROUGH`
<a id="insn-00bdbfc0"></a> `00bdbfc0` | `08 01 00 b5` | cbnz x8,0x00bdbfe0 | `CONDITIONAL_JUMP`
<a id="insn-00bdbfc4"></a> `00bdbfc4` | `23 b7 ff d0` | adrp x3,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bdbfc8"></a> `00bdbfc8` | `63 c0 29 91` | add x3,x3,#0xa70 | `FALL_THROUGH`
<a id="insn-00bdbfcc"></a> `00bdbfcc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdbfd0"></a> `00bdbfd0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdbfd4"></a> `00bdbfd4` | `e3 0e 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbfd8"></a> `00bdbfd8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdbfdc"></a> `00bdbfdc` | `60 da 06 f9` | str x0,[x19, #0xdb0] | `FALL_THROUGH`
<a id="insn-00bdbfe0"></a> `00bdbfe0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbfe4"></a> `00bdbfe4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdbfe8"></a> `00bdbfe8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbfec"></a> `00bdbfec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbfac`](#insn-00bdbfac) 範囲 `[['00bdbfac', '00bdbfc3']]`
  - `CONDITIONAL_JUMP` [`00bdbfc0`](#insn-00bdbfc0) → [`00bdbfe0`](#insn-00bdbfe0)
  - `FALL_THROUGH` [`00bdbfc0`](#insn-00bdbfc0) → [`00bdbfc4`](#insn-00bdbfc4)
- ブロック [`00bdbfc4`](#insn-00bdbfc4) 範囲 `[['00bdbfc4', '00bdbfdf']]`
  - `FALL_THROUGH` [`00bdbfdc`](#insn-00bdbfdc) → [`00bdbfe0`](#insn-00bdbfe0)
- ブロック [`00bdbfe0`](#insn-00bdbfe0) 範囲 `[['00bdbfe0', '00bdbfef']]`

## 命令位置別の参照

- [`00bdbfac`](#insn-00bdbfac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbfb0`](#insn-00bdbfb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbfbc`](#insn-00bdbfbc) → `01156db0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbfc0`](#insn-00bdbfc0) → [`00bdbfe0`](#insn-00bdbfe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbfc8`](#insn-00bdbfc8) → `002c1a70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbfd4`](#insn-00bdbfd4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbfdc`](#insn-00bdbfdc) → `01156db0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbfe0`](#insn-00bdbfe0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbfac`](#insn-00bdbfac)

~~~json
{
  "source": "00bdbfac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbfb0`](#insn-00bdbfb0)

~~~json
{
  "source": "00bdbfb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbfbc`](#insn-00bdbfbc)

~~~json
{
  "source": "00bdbfbc",
  "target": "01156db0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156db0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbfc0`](#insn-00bdbfc0)

~~~json
{
  "source": "00bdbfc0",
  "target": "00bdbfe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbfc8`](#insn-00bdbfc8)

~~~json
{
  "source": "00bdbfc8",
  "target": "002c1a70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1a6c",
  "offset": 4,
  "size": 51,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f4f4175",
  "capture_start": "002c1a6c",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbfd4`](#insn-00bdbfd4)

~~~json
{
  "source": "00bdbfd4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbfdc`](#insn-00bdbfdc)

~~~json
{
  "source": "00bdbfdc",
  "target": "01156db0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156db0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbfe0`](#insn-00bdbfe0)

~~~json
{
  "source": "00bdbfe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

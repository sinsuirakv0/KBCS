# 00bc7ecc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc4590`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-cdf184109b251dec7f19abe2398e62fa)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc7ecc",
  "name": "_ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allocatorISA_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "497e9fe8fc97918dd847dd9f64aeff9e4253ae78d598d08bce33548c99c673c8",
  "source_text_sha256": "497e9fe8fc97918dd847dd9f64aeff9e4253ae78d598d08bce33548c99c673c8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc7ecc",
        "00bc7f0b"
      ]
    ],
    "bytes_sha256": "87c8bdae144152e1079149ec25129a45b3eb00c92aefcbb84fce9b6ca4687a49",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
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
"%PG%com/google/firebase/remoteconfig/internal/cpp/JniConfigUpdateListener"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 465 bytes

~~~c

long _ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allocatorISA_EEEE
               (void)

{
  if (DAT_01156808 == 0) {
    DAT_01156808 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156808;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc7ecc"></a> `00bc7ecc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc7ed0"></a> `00bc7ed0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc7ed4"></a> `00bc7ed4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc7ed8"></a> `00bc7ed8` | `73 2c 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc7edc"></a> `00bc7edc` | `68 06 44 f9` | ldr x8,[x19, #0x808] | `FALL_THROUGH`
<a id="insn-00bc7ee0"></a> `00bc7ee0` | `e8 00 00 b5` | cbnz x8,0x00bc7efc | `CONDITIONAL_JUMP`
<a id="insn-00bc7ee4"></a> `00bc7ee4` | `83 b7 ff 90` | adrp x3,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bc7ee8"></a> `00bc7ee8` | `63 b8 30 91` | add x3,x3,#0xc2e | `FALL_THROUGH`
<a id="insn-00bc7eec"></a> `00bc7eec` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bc7ef0"></a> `00bc7ef0` | `1c 5f 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bc7ef4"></a> `00bc7ef4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bc7ef8"></a> `00bc7ef8` | `60 06 04 f9` | str x0,[x19, #0x808] | `FALL_THROUGH`
<a id="insn-00bc7efc"></a> `00bc7efc` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc7f00"></a> `00bc7f00` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bc7f04"></a> `00bc7f04` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc7f08"></a> `00bc7f08` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc7ecc`](#insn-00bc7ecc) 範囲 `[['00bc7ecc', '00bc7ee3']]`
  - `CONDITIONAL_JUMP` [`00bc7ee0`](#insn-00bc7ee0) → [`00bc7efc`](#insn-00bc7efc)
  - `FALL_THROUGH` [`00bc7ee0`](#insn-00bc7ee0) → [`00bc7ee4`](#insn-00bc7ee4)
- ブロック [`00bc7ee4`](#insn-00bc7ee4) 範囲 `[['00bc7ee4', '00bc7efb']]`
  - `FALL_THROUGH` [`00bc7ef8`](#insn-00bc7ef8) → [`00bc7efc`](#insn-00bc7efc)
- ブロック [`00bc7efc`](#insn-00bc7efc) 範囲 `[['00bc7efc', '00bc7f0b']]`

## 命令位置別の参照

- [`00bc7ecc`](#insn-00bc7ecc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc7ed0`](#insn-00bc7ed0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc7edc`](#insn-00bc7edc) → `01156808`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc7ee0`](#insn-00bc7ee0) → [`00bc7efc`](#insn-00bc7efc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc7ee8`](#insn-00bc7ee8) → `002b7c2e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc7ef0`](#insn-00bc7ef0) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bc7ef8`](#insn-00bc7ef8) → `01156808`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc7efc`](#insn-00bc7efc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc7ecc`](#insn-00bc7ecc)

~~~json
{
  "source": "00bc7ecc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc7ed0`](#insn-00bc7ed0)

~~~json
{
  "source": "00bc7ed0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc7edc`](#insn-00bc7edc)

~~~json
{
  "source": "00bc7edc",
  "target": "01156808",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156808",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc7ee0`](#insn-00bc7ee0)

~~~json
{
  "source": "00bc7ee0",
  "target": "00bc7efc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc7ee8`](#insn-00bc7ee8)

~~~json
{
  "source": "00bc7ee8",
  "target": "002b7c2e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7c2a",
  "offset": 4,
  "size": 74,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002b7c2a",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc7ef0`](#insn-00bc7ef0)

~~~json
{
  "source": "00bc7ef0",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc7ef8`](#insn-00bc7ef8)

~~~json
{
  "source": "00bc7ef8",
  "target": "01156808",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156808",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc7efc`](#insn-00bc7efc)

~~~json
{
  "source": "00bc7efc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

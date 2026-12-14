# 00bdbba0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8264`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-183cc4c47c0ef5571b9cc95b8efe0ad4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbba0",
  "name": "_ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4b0b65e5589ce96858b34aa7c9cc6ebfcc2eaab9022bc481e0f208c33f693121",
  "source_text_sha256": "4b0b65e5589ce96858b34aa7c9cc6ebfcc2eaab9022bc481e0f208c33f693121",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbba0",
        "00bdbbdf"
      ]
    ],
    "bytes_sha256": "0ab3e9878f30c91301e34b4aeb8dded0bdbc1bb7a5967ac27f0d9388e00cc785",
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
"%PG%com/google/firebase/auth/PhoneAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 464 bytes

~~~c

long _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01156d80 == 0) {
    DAT_01156d80 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156d80;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbba0"></a> `00bdbba0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbba4"></a> `00bdbba4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbba8"></a> `00bdbba8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbbac"></a> `00bdbbac` | `d3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbbb0"></a> `00bdbbb0` | `68 c2 46 f9` | ldr x8,[x19, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbbb4"></a> `00bdbbb4` | `e8 00 00 b5` | cbnz x8,0x00bdbbd0 | `CONDITIONAL_JUMP`
<a id="insn-00bdbbb8"></a> `00bdbbb8` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bdbbbc"></a> `00bdbbbc` | `23 b6 ff f0` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdbbc0"></a> `00bdbbc0` | `63 f0 26 91` | add x3,x3,#0x9bc | `FALL_THROUGH`
<a id="insn-00bdbbc4"></a> `00bdbbc4` | `e7 0f 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbbc8"></a> `00bdbbc8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdbbcc"></a> `00bdbbcc` | `60 c2 06 f9` | str x0,[x19, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbbd0"></a> `00bdbbd0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbbd4"></a> `00bdbbd4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdbbd8"></a> `00bdbbd8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbbdc"></a> `00bdbbdc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbba0`](#insn-00bdbba0) 範囲 `[['00bdbba0', '00bdbbb7']]`
  - `CONDITIONAL_JUMP` [`00bdbbb4`](#insn-00bdbbb4) → [`00bdbbd0`](#insn-00bdbbd0)
  - `FALL_THROUGH` [`00bdbbb4`](#insn-00bdbbb4) → [`00bdbbb8`](#insn-00bdbbb8)
- ブロック [`00bdbbb8`](#insn-00bdbbb8) 範囲 `[['00bdbbb8', '00bdbbcf']]`
  - `FALL_THROUGH` [`00bdbbcc`](#insn-00bdbbcc) → [`00bdbbd0`](#insn-00bdbbd0)
- ブロック [`00bdbbd0`](#insn-00bdbbd0) 範囲 `[['00bdbbd0', '00bdbbdf']]`

## 命令位置別の参照

- [`00bdbba0`](#insn-00bdbba0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbba4`](#insn-00bdbba4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbb0`](#insn-00bdbbb0) → `01156d80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbbb4`](#insn-00bdbbb4) → [`00bdbbd0`](#insn-00bdbbd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbc0`](#insn-00bdbbc0) → `002a29bc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbbc4`](#insn-00bdbbc4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbcc`](#insn-00bdbbcc) → `01156d80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbbd0`](#insn-00bdbbd0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbba0`](#insn-00bdbba0)

~~~json
{
  "source": "00bdbba0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbba4`](#insn-00bdbba4)

~~~json
{
  "source": "00bdbba4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbb0`](#insn-00bdbbb0)

~~~json
{
  "source": "00bdbbb0",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbbb4`](#insn-00bdbbb4)

~~~json
{
  "source": "00bdbbb4",
  "target": "00bdbbd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbc0`](#insn-00bdbbc0)

~~~json
{
  "source": "00bdbbc0",
  "target": "002a29bc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a29b8",
  "offset": 4,
  "size": 47,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a29b8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbbc4`](#insn-00bdbbc4)

~~~json
{
  "source": "00bdbbc4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbbcc`](#insn-00bdbbcc)

~~~json
{
  "source": "00bdbbcc",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbbd0`](#insn-00bdbbd0)

~~~json
{
  "source": "00bdbbd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

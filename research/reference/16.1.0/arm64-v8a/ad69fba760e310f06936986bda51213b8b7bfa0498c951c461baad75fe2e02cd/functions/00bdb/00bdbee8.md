# 00bdbee8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd85ac`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-3a8594caa8e90292e74fe92eb5384297)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbee8",
  "name": "_ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e8b47ecc76fc768c0471c19c2f2d4217b58ab3643fa2fbdcf2208562e3ee03a3",
  "source_text_sha256": "e8b47ecc76fc768c0471c19c2f2d4217b58ab3643fa2fbdcf2208562e3ee03a3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbee8",
        "00bdbf27"
      ]
    ],
    "bytes_sha256": "3b3fca08a3c8893d7022d5a3a4eadf931a779c78762ded6bbf46b7bc06c44efa",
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
"%PG%com/google/firebase/auth/OAuthProvider$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 468 bytes

~~~c

long _ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_01156db0 == 0) {
    DAT_01156db0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156db0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbee8"></a> `00bdbee8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbeec"></a> `00bdbeec` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbef0"></a> `00bdbef0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbef4"></a> `00bdbef4` | `d3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbef8"></a> `00bdbef8` | `68 da 46 f9` | ldr x8,[x19, #0xdb0] | `FALL_THROUGH`
<a id="insn-00bdbefc"></a> `00bdbefc` | `e8 00 00 b5` | cbnz x8,0x00bdbf18 | `CONDITIONAL_JUMP`
<a id="insn-00bdbf00"></a> `00bdbf00` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bdbf04"></a> `00bdbf04` | `23 b7 ff d0` | adrp x3,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bdbf08"></a> `00bdbf08` | `63 c0 29 91` | add x3,x3,#0xa70 | `FALL_THROUGH`
<a id="insn-00bdbf0c"></a> `00bdbf0c` | `15 0f 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbf10"></a> `00bdbf10` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdbf14"></a> `00bdbf14` | `60 da 06 f9` | str x0,[x19, #0xdb0] | `FALL_THROUGH`
<a id="insn-00bdbf18"></a> `00bdbf18` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbf1c"></a> `00bdbf1c` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdbf20"></a> `00bdbf20` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbf24"></a> `00bdbf24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbee8`](#insn-00bdbee8) 範囲 `[['00bdbee8', '00bdbeff']]`
  - `CONDITIONAL_JUMP` [`00bdbefc`](#insn-00bdbefc) → [`00bdbf18`](#insn-00bdbf18)
  - `FALL_THROUGH` [`00bdbefc`](#insn-00bdbefc) → [`00bdbf00`](#insn-00bdbf00)
- ブロック [`00bdbf00`](#insn-00bdbf00) 範囲 `[['00bdbf00', '00bdbf17']]`
  - `FALL_THROUGH` [`00bdbf14`](#insn-00bdbf14) → [`00bdbf18`](#insn-00bdbf18)
- ブロック [`00bdbf18`](#insn-00bdbf18) 範囲 `[['00bdbf18', '00bdbf27']]`

## 命令位置別の参照

- [`00bdbee8`](#insn-00bdbee8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbeec`](#insn-00bdbeec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbef8`](#insn-00bdbef8) → `01156db0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbefc`](#insn-00bdbefc) → [`00bdbf18`](#insn-00bdbf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf08`](#insn-00bdbf08) → `002c1a70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbf0c`](#insn-00bdbf0c) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbf14`](#insn-00bdbf14) → `01156db0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbf18`](#insn-00bdbf18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbee8`](#insn-00bdbee8)

~~~json
{
  "source": "00bdbee8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbeec`](#insn-00bdbeec)

~~~json
{
  "source": "00bdbeec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbef8`](#insn-00bdbef8)

~~~json
{
  "source": "00bdbef8",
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
- 参照命令 [`00bdbefc`](#insn-00bdbefc)

~~~json
{
  "source": "00bdbefc",
  "target": "00bdbf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbf08`](#insn-00bdbf08)

~~~json
{
  "source": "00bdbf08",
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
- 参照命令 [`00bdbf0c`](#insn-00bdbf0c)

~~~json
{
  "source": "00bdbf0c",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbf14`](#insn-00bdbf14)

~~~json
{
  "source": "00bdbf14",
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
- 参照命令 [`00bdbf18`](#insn-00bdbf18)

~~~json
{
  "source": "00bdbf18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

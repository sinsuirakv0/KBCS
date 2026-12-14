# 00bc6adc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc31a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-7a009bca52649e8c2f1fb5e1929242d7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc6adc",
  "name": "_ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allocatorISA_EEEENS_4util16ClassRequirementE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e8d09476ab4c72139e33248027b4979908726bd77383a20ce3783333734c3f16",
  "source_text_sha256": "e8d09476ab4c72139e33248027b4979908726bd77383a20ce3783333734c3f16",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc6adc",
        "00bc6b1b"
      ]
    ],
    "bytes_sha256": "44303648c3b4e2754964ebf1951937e5268b30e6bd0c1161e4c2592d018e3743",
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
"%PG%com/google/firebase/remoteconfig/FirebaseRemoteConfigValue"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 672 bytes

~~~c

long _ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allocatorISA_EEEENS_4util16ClassRequirementE
               (void)

{
  if (DAT_011566d0 == 0) {
                    /* try { // try from 00bc6af4 to 00cc6b0b has its CatchHandler @ 00bc7560 */
    DAT_011566d0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
                    /* try { // try from 00bc6b0c to 00cc6c03 has its CatchHandler @ 00bc6900 */
  return DAT_011566d0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc6adc"></a> `00bc6adc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bc6ae0"></a> `00bc6ae0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc6ae4"></a> `00bc6ae4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bc6ae8"></a> `00bc6ae8` | `93 2c 00 90` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc6aec"></a> `00bc6aec` | `68 6a 43 f9` | ldr x8,[x19, #0x6d0] | `FALL_THROUGH`
<a id="insn-00bc6af0"></a> `00bc6af0` | `e8 00 00 b5` | cbnz x8,0x00bc6b0c | `CONDITIONAL_JUMP`
<a id="insn-00bc6af4"></a> `00bc6af4` | `e4 03 03 2a` | mov w4,w3 | `FALL_THROUGH`
<a id="insn-00bc6af8"></a> `00bc6af8` | `e3 b7 ff 90` | adrp x3,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bc6afc"></a> `00bc6afc` | `63 fc 27 91` | add x3,x3,#0x9ff | `FALL_THROUGH`
<a id="insn-00bc6b00"></a> `00bc6b00` | `18 64 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bc6b04"></a> `00bc6b04` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bc6b08"></a> `00bc6b08` | `60 6a 03 f9` | str x0,[x19, #0x6d0] | `FALL_THROUGH`
<a id="insn-00bc6b0c"></a> `00bc6b0c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc6b10"></a> `00bc6b10` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bc6b14"></a> `00bc6b14` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bc6b18"></a> `00bc6b18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc6adc`](#insn-00bc6adc) 範囲 `[['00bc6adc', '00bc6af3']]`
  - `CONDITIONAL_JUMP` [`00bc6af0`](#insn-00bc6af0) → [`00bc6b0c`](#insn-00bc6b0c)
  - `FALL_THROUGH` [`00bc6af0`](#insn-00bc6af0) → [`00bc6af4`](#insn-00bc6af4)
- ブロック [`00bc6af4`](#insn-00bc6af4) 範囲 `[['00bc6af4', '00bc6b0b']]`
  - `FALL_THROUGH` [`00bc6b08`](#insn-00bc6b08) → [`00bc6b0c`](#insn-00bc6b0c)
- ブロック [`00bc6b0c`](#insn-00bc6b0c) 範囲 `[['00bc6b0c', '00bc6b1b']]`

## 命令位置別の参照

- [`00bc6adc`](#insn-00bc6adc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6ae0`](#insn-00bc6ae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6aec`](#insn-00bc6aec) → `011566d0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc6af0`](#insn-00bc6af0) → [`00bc6b0c`](#insn-00bc6b0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc6afc`](#insn-00bc6afc) → `002c29ff`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc6b00`](#insn-00bc6b00) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bc6b08`](#insn-00bc6b08) → `011566d0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc6b0c`](#insn-00bc6b0c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc6adc`](#insn-00bc6adc)

~~~json
{
  "source": "00bc6adc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6ae0`](#insn-00bc6ae0)

~~~json
{
  "source": "00bc6ae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6aec`](#insn-00bc6aec)

~~~json
{
  "source": "00bc6aec",
  "target": "011566d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc6af0`](#insn-00bc6af0)

~~~json
{
  "source": "00bc6af0",
  "target": "00bc6b0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc6afc`](#insn-00bc6afc)

~~~json
{
  "source": "00bc6afc",
  "target": "002c29ff",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c29fb",
  "offset": 4,
  "size": 63,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f72656d6f7465636f",
  "capture_start": "002c29fb",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bc6b00`](#insn-00bc6b00)

~~~json
{
  "source": "00bc6b00",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc6b08`](#insn-00bc6b08)

~~~json
{
  "source": "00bc6b08",
  "target": "011566d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011566d0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc6b0c`](#insn-00bc6b0c)

~~~json
{
  "source": "00bc6b0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

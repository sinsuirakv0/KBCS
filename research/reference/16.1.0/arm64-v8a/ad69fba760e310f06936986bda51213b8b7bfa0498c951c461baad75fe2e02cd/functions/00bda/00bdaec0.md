# 00bdaec0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd7584`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-94477b50f3bbc2bb2213dce7c4e8d054)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdaec0",
  "name": "_ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f8e4a341e9e568cc9d31484cdefbdeda6f8b93be39584bf0b5bf64a5afdf263c",
  "source_text_sha256": "f8e4a341e9e568cc9d31484cdefbdeda6f8b93be39584bf0b5bf64a5afdf263c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdaec0",
        "00bdaeff"
      ]
    ],
    "bytes_sha256": "5e163d0910720a9f4d1561603eee27dae17136daa935412d7595c1fb9f0c4975",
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
"%PG%com/google/firebase/auth/TwitterAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 518 bytes

~~~c

long _ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
                    /* catch() { ... } // from try @ 00bd8c80 with catch @ 00bdaec8 */
  if (DAT_01156cb8 == 0) {
    DAT_01156cb8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156cb8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdaec0"></a> `00bdaec0` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdaec4"></a> `00bdaec4` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaec8"></a> `00bdaec8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdaecc"></a> `00bdaecc` | `f3 2b 00 90` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdaed0"></a> `00bdaed0` | `68 5e 46 f9` | ldr x8,[x19, #0xcb8] | `FALL_THROUGH`
<a id="insn-00bdaed4"></a> `00bdaed4` | `e8 00 00 b5` | cbnz x8,0x00bdaef0 | `CONDITIONAL_JUMP`
<a id="insn-00bdaed8"></a> `00bdaed8` | `43 b6 ff 90` | adrp x3,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdaedc"></a> `00bdaedc` | `63 2c 26 91` | add x3,x3,#0x98b | `FALL_THROUGH`
<a id="insn-00bdaee0"></a> `00bdaee0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdaee4"></a> `00bdaee4` | `1f 13 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaee8"></a> `00bdaee8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdaeec"></a> `00bdaeec` | `60 5e 06 f9` | str x0,[x19, #0xcb8] | `FALL_THROUGH`
<a id="insn-00bdaef0"></a> `00bdaef0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaef4"></a> `00bdaef4` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdaef8"></a> `00bdaef8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdaefc"></a> `00bdaefc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdaec0`](#insn-00bdaec0) 範囲 `[['00bdaec0', '00bdaec7']]`
  - `FALL_THROUGH` [`00bdaec4`](#insn-00bdaec4) → [`00bdaec8`](#insn-00bdaec8)
- ブロック [`00bdaec8`](#insn-00bdaec8) 範囲 `[['00bdaec8', '00bdaed7']]`
  - `CONDITIONAL_JUMP` [`00bdaed4`](#insn-00bdaed4) → [`00bdaef0`](#insn-00bdaef0)
  - `FALL_THROUGH` [`00bdaed4`](#insn-00bdaed4) → [`00bdaed8`](#insn-00bdaed8)
- ブロック [`00bdaed8`](#insn-00bdaed8) 範囲 `[['00bdaed8', '00bdaeef']]`
  - `FALL_THROUGH` [`00bdaeec`](#insn-00bdaeec) → [`00bdaef0`](#insn-00bdaef0)
- ブロック [`00bdaef0`](#insn-00bdaef0) 範囲 `[['00bdaef0', '00bdaeff']]`

## 命令位置別の参照

- [`00bdaec0`](#insn-00bdaec0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaec4`](#insn-00bdaec4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaed0`](#insn-00bdaed0) → `01156cb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaed4`](#insn-00bdaed4) → [`00bdaef0`](#insn-00bdaef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaedc`](#insn-00bdaedc) → `002a298b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaee4`](#insn-00bdaee4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdaeec`](#insn-00bdaeec) → `01156cb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaef0`](#insn-00bdaef0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdaec0`](#insn-00bdaec0)

~~~json
{
  "source": "00bdaec0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaec4`](#insn-00bdaec4)

~~~json
{
  "source": "00bdaec4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaed0`](#insn-00bdaed0)

~~~json
{
  "source": "00bdaed0",
  "target": "01156cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156cb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaed4`](#insn-00bdaed4)

~~~json
{
  "source": "00bdaed4",
  "target": "00bdaef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaedc`](#insn-00bdaedc)

~~~json
{
  "source": "00bdaedc",
  "target": "002a298b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2987",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f547769",
  "capture_start": "002a2987",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdaee4`](#insn-00bdaee4)

~~~json
{
  "source": "00bdaee4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaeec`](#insn-00bdaeec)

~~~json
{
  "source": "00bdaeec",
  "target": "01156cb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156cb8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaef0`](#insn-00bdaef0)

~~~json
{
  "source": "00bdaef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

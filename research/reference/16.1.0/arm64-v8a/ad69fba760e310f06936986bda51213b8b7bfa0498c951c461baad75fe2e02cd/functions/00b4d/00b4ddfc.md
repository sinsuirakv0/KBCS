# 00b4ddfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4a4c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-1e1d0f445735ea4d34e82c8ef32d3711)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4ddfc",
  "name": "_ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4c862185a82ded6d0b85ce6e44407d0543c635c53d13e8ccb750b0c9948f4ba6",
  "source_text_sha256": "4c862185a82ded6d0b85ce6e44407d0543c635c53d13e8ccb750b0c9948f4ba6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4ddfc",
        "00b4de3f"
      ]
    ],
    "bytes_sha256": "bb6af8708002c8d9de465db3fc9c3065ad15db83f55b4cff83a0e0cb72d0045b",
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
"android/content/ContentResolver"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 589 bytes

~~~c

long _ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
                    /* try { // try from 00b4de08 to 00c4de5f has its CatchHandler @ 00b534d4 */
  if (DAT_01155b30 == 0) {
    DAT_01155b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"android/content/ContentResolver",param_3);
  }
  return DAT_01155b30;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4ddfc"></a> `00b4ddfc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4de00"></a> `00b4de00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4de04"></a> `00b4de04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4de08"></a> `00b4de08` | `53 30 00 90` | adrp x19,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4de0c"></a> `00b4de0c` | `68 9a 45 f9` | ldr x8,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4de10"></a> `00b4de10` | `08 01 00 b5` | cbnz x8,0x00b4de30 | `CONDITIONAL_JUMP`
<a id="insn-00b4de14"></a> `00b4de14` | `03 bb ff d0` | adrp x3,0x2af000 | `FALL_THROUGH`
<a id="insn-00b4de18"></a> `00b4de18` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00b4de1c"></a> `00b4de1c` | `63 98 3f 91` | add x3,x3,#0xfe6 | `FALL_THROUGH`
<a id="insn-00b4de20"></a> `00b4de20` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4de24"></a> `00b4de24` | `4f 47 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4de28"></a> `00b4de28` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4de2c"></a> `00b4de2c` | `60 9a 05 f9` | str x0,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4de30"></a> `00b4de30` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4de34"></a> `00b4de34` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4de38"></a> `00b4de38` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4de3c"></a> `00b4de3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4ddfc`](#insn-00b4ddfc) 範囲 `[['00b4ddfc', '00b4de07']]`
  - `FALL_THROUGH` [`00b4de04`](#insn-00b4de04) → [`00b4de08`](#insn-00b4de08)
- ブロック [`00b4de08`](#insn-00b4de08) 範囲 `[['00b4de08', '00b4de13']]`
  - `CONDITIONAL_JUMP` [`00b4de10`](#insn-00b4de10) → [`00b4de30`](#insn-00b4de30)
  - `FALL_THROUGH` [`00b4de10`](#insn-00b4de10) → [`00b4de14`](#insn-00b4de14)
- ブロック [`00b4de14`](#insn-00b4de14) 範囲 `[['00b4de14', '00b4de2f']]`
  - `FALL_THROUGH` [`00b4de2c`](#insn-00b4de2c) → [`00b4de30`](#insn-00b4de30)
- ブロック [`00b4de30`](#insn-00b4de30) 範囲 `[['00b4de30', '00b4de3f']]`

## 命令位置別の参照

- [`00b4ddfc`](#insn-00b4ddfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4de00`](#insn-00b4de00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4de0c`](#insn-00b4de0c) → `01155b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4de10`](#insn-00b4de10) → [`00b4de30`](#insn-00b4de30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4de1c`](#insn-00b4de1c) → `002affe6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4de24`](#insn-00b4de24) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4de2c`](#insn-00b4de2c) → `01155b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4de30`](#insn-00b4de30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4ddfc`](#insn-00b4ddfc)

~~~json
{
  "source": "00b4ddfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4de00`](#insn-00b4de00)

~~~json
{
  "source": "00b4de00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4de0c`](#insn-00b4de0c)

~~~json
{
  "source": "00b4de0c",
  "target": "01155b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4de10`](#insn-00b4de10)

~~~json
{
  "source": "00b4de10",
  "target": "00b4de30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4de1c`](#insn-00b4de1c)

~~~json
{
  "source": "00b4de1c",
  "target": "002affe6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002affe6",
  "offset": 0,
  "size": 32,
  "datatype": "string",
  "bytes": "616e64726f69642f636f6e74656e742f436f6e74656e745265736f6c76657200",
  "capture_start": "002affe6",
  "capture_bytes": 32,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4de24`](#insn-00b4de24)

~~~json
{
  "source": "00b4de24",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4de2c`](#insn-00b4de2c)

~~~json
{
  "source": "00b4de2c",
  "target": "01155b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155b30",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4de30`](#insn-00b4de30)

~~~json
{
  "source": "00b4de30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

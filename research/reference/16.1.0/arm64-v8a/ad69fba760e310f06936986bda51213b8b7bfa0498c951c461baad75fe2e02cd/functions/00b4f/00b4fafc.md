# 00b4fafc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4c1c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0065.md#compare-837d41a728e5b64ab275283456ec4e06)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4fafc",
  "name": "_ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d1f8f2fbc73a0a161ab1b1549b82c2b8be3fa824f4ffe6571f06d7122286886e",
  "source_text_sha256": "d1f8f2fbc73a0a161ab1b1549b82c2b8be3fa824f4ffe6571f06d7122286886e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4fafc",
        "00b4fb3b"
      ]
    ],
    "bytes_sha256": "7d0afbfe223f2577ddf0dd3af976b0c43f9275eda334f6141861ae08c69e1e60",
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
"java/util/HashMap"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 427 bytes

~~~c

long _ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
  if (DAT_01155cc0 == 0) {
    DAT_01155cc0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01155cc0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4fafc"></a> `00b4fafc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4fb00"></a> `00b4fb00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4fb04"></a> `00b4fb04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4fb08"></a> `00b4fb08` | `33 30 00 d0` | adrp x19,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4fb0c"></a> `00b4fb0c` | `68 62 46 f9` | ldr x8,[x19, #0xcc0] | `FALL_THROUGH`
<a id="insn-00b4fb10"></a> `00b4fb10` | `e8 00 00 b5` | cbnz x8,0x00b4fb2c | `CONDITIONAL_JUMP`
<a id="insn-00b4fb14"></a> `00b4fb14` | `c3 ba ff 90` | adrp x3,0x2a7000 | `FALL_THROUGH`
<a id="insn-00b4fb18"></a> `00b4fb18` | `63 54 12 91` | add x3,x3,#0x495 | `FALL_THROUGH`
<a id="insn-00b4fb1c"></a> `00b4fb1c` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4fb20"></a> `00b4fb20` | `10 40 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4fb24"></a> `00b4fb24` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4fb28"></a> `00b4fb28` | `60 62 06 f9` | str x0,[x19, #0xcc0] | `FALL_THROUGH`
<a id="insn-00b4fb2c"></a> `00b4fb2c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4fb30"></a> `00b4fb30` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4fb34"></a> `00b4fb34` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4fb38"></a> `00b4fb38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4fafc`](#insn-00b4fafc) 範囲 `[['00b4fafc', '00b4fb13']]`
  - `CONDITIONAL_JUMP` [`00b4fb10`](#insn-00b4fb10) → [`00b4fb2c`](#insn-00b4fb2c)
  - `FALL_THROUGH` [`00b4fb10`](#insn-00b4fb10) → [`00b4fb14`](#insn-00b4fb14)
- ブロック [`00b4fb14`](#insn-00b4fb14) 範囲 `[['00b4fb14', '00b4fb2b']]`
  - `FALL_THROUGH` [`00b4fb28`](#insn-00b4fb28) → [`00b4fb2c`](#insn-00b4fb2c)
- ブロック [`00b4fb2c`](#insn-00b4fb2c) 範囲 `[['00b4fb2c', '00b4fb3b']]`

## 命令位置別の参照

- [`00b4fafc`](#insn-00b4fafc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4fb00`](#insn-00b4fb00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4fb0c`](#insn-00b4fb0c) → `01155cc0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4fb10`](#insn-00b4fb10) → [`00b4fb2c`](#insn-00b4fb2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4fb18`](#insn-00b4fb18) → `002a7495`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4fb20`](#insn-00b4fb20) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4fb28`](#insn-00b4fb28) → `01155cc0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4fb2c`](#insn-00b4fb2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4fafc`](#insn-00b4fafc)

~~~json
{
  "source": "00b4fafc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4fb00`](#insn-00b4fb00)

~~~json
{
  "source": "00b4fb00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4fb0c`](#insn-00b4fb0c)

~~~json
{
  "source": "00b4fb0c",
  "target": "01155cc0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155cc0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4fb10`](#insn-00b4fb10)

~~~json
{
  "source": "00b4fb10",
  "target": "00b4fb2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4fb18`](#insn-00b4fb18)

~~~json
{
  "source": "00b4fb18",
  "target": "002a7495",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7495",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "6a6176612f7574696c2f486173684d617000",
  "capture_start": "002a7495",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b4fb20`](#insn-00b4fb20)

~~~json
{
  "source": "00b4fb20",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4fb28`](#insn-00b4fb28)

~~~json
{
  "source": "00b4fb28",
  "target": "01155cc0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155cc0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4fb2c`](#insn-00b4fb2c)

~~~json
{
  "source": "00b4fb2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

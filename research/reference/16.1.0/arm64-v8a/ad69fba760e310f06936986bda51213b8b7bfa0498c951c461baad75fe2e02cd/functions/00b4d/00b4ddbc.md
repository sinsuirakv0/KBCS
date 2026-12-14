# 00b4ddbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b4a480`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0064.md#compare-696330b5a8f6c6e836df7dddad816579)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4ddbc",
  "name": "_ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "06ef14db781285864acf46136f35914ead93dee8104d4f4bdb6a18d2709b97a0",
  "source_text_sha256": "06ef14db781285864acf46136f35914ead93dee8104d4f4bdb6a18d2709b97a0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4ddbc",
        "00b4ddfb"
      ]
    ],
    "bytes_sha256": "37e6cb53f58c481f3a24b406a394d52be5a667577f46b97e6567b04dedcb0b6a",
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
"android/content/ContentResolver"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 436 bytes

~~~c

long _ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
  if (DAT_01155b30 == 0) {
    DAT_01155b30 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01155b30;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4ddbc"></a> `00b4ddbc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4ddc0"></a> `00b4ddc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ddc4"></a> `00b4ddc4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4ddc8"></a> `00b4ddc8` | `53 30 00 90` | adrp x19,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4ddcc"></a> `00b4ddcc` | `68 9a 45 f9` | ldr x8,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4ddd0"></a> `00b4ddd0` | `e8 00 00 b5` | cbnz x8,0x00b4ddec | `CONDITIONAL_JUMP`
<a id="insn-00b4ddd4"></a> `00b4ddd4` | `03 bb ff d0` | adrp x3,0x2af000 | `FALL_THROUGH`
<a id="insn-00b4ddd8"></a> `00b4ddd8` | `63 98 3f 91` | add x3,x3,#0xfe6 | `FALL_THROUGH`
<a id="insn-00b4dddc"></a> `00b4dddc` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00b4dde0"></a> `00b4dde0` | `60 47 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4dde4"></a> `00b4dde4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4dde8"></a> `00b4dde8` | `60 9a 05 f9` | str x0,[x19, #0xb30] | `FALL_THROUGH`
<a id="insn-00b4ddec"></a> `00b4ddec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ddf0"></a> `00b4ddf0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4ddf4"></a> `00b4ddf4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4ddf8"></a> `00b4ddf8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4ddbc`](#insn-00b4ddbc) 範囲 `[['00b4ddbc', '00b4ddd3']]`
  - `CONDITIONAL_JUMP` [`00b4ddd0`](#insn-00b4ddd0) → [`00b4ddec`](#insn-00b4ddec)
  - `FALL_THROUGH` [`00b4ddd0`](#insn-00b4ddd0) → [`00b4ddd4`](#insn-00b4ddd4)
- ブロック [`00b4ddd4`](#insn-00b4ddd4) 範囲 `[['00b4ddd4', '00b4ddeb']]`
  - `FALL_THROUGH` [`00b4dde8`](#insn-00b4dde8) → [`00b4ddec`](#insn-00b4ddec)
- ブロック [`00b4ddec`](#insn-00b4ddec) 範囲 `[['00b4ddec', '00b4ddfb']]`

## 命令位置別の参照

- [`00b4ddbc`](#insn-00b4ddbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ddc0`](#insn-00b4ddc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ddcc`](#insn-00b4ddcc) → `01155b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ddd0`](#insn-00b4ddd0) → [`00b4ddec`](#insn-00b4ddec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4ddd8`](#insn-00b4ddd8) → `002affe6`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4dde0`](#insn-00b4dde0) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4dde8`](#insn-00b4dde8) → `01155b30`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ddec`](#insn-00b4ddec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4ddbc`](#insn-00b4ddbc)

~~~json
{
  "source": "00b4ddbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ddc0`](#insn-00b4ddc0)

~~~json
{
  "source": "00b4ddc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ddcc`](#insn-00b4ddcc)

~~~json
{
  "source": "00b4ddcc",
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
- 参照命令 [`00b4ddd0`](#insn-00b4ddd0)

~~~json
{
  "source": "00b4ddd0",
  "target": "00b4ddec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4ddd8`](#insn-00b4ddd8)

~~~json
{
  "source": "00b4ddd8",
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
- 参照命令 [`00b4dde0`](#insn-00b4dde0)

~~~json
{
  "source": "00b4dde0",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4dde8`](#insn-00b4dde8)

~~~json
{
  "source": "00b4dde8",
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
- 参照命令 [`00b4ddec`](#insn-00b4ddec)

~~~json
{
  "source": "00b4ddec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

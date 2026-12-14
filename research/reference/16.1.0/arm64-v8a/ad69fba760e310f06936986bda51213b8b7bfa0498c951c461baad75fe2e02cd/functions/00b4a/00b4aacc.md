# 00b4aacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b47190`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47190.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0063.md#compare-36ff9e9d03220336ceef96258a4f9f2c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b4aacc",
  "name": "_ZN8firebase4util3log10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7052a1bb22f7dc82b1fad6eab013453f32d46f187125b6061396875a1e20d48c",
  "source_text_sha256": "7052a1bb22f7dc82b1fad6eab013453f32d46f187125b6061396875a1e20d48c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b4aacc",
        "00b4ab0f"
      ]
    ],
    "bytes_sha256": "c4414b1b1e15c029ad67522af67d92f3968e9098f00bca4713f30d9258cfd0ed",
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
"com/google/firebase/app/internal/cpp/Log"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 487 bytes

~~~c

long _ZN8firebase4util3log10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01155888 == 0) {
    DAT_01155888 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/app/internal/cpp/Log",param_3);
  }
  return DAT_01155888;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b4aacc"></a> `00b4aacc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b4aad0"></a> `00b4aad0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4aad4"></a> `00b4aad4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b4aad8"></a> `00b4aad8` | `53 30 00 f0` | adrp x19,0x1155000 | `FALL_THROUGH`
<a id="insn-00b4aadc"></a> `00b4aadc` | `68 46 44 f9` | ldr x8,[x19, #0x888] | `FALL_THROUGH`
<a id="insn-00b4aae0"></a> `00b4aae0` | `08 01 00 b5` | cbnz x8,0x00b4ab00 | `CONDITIONAL_JUMP`
<a id="insn-00b4aae4"></a> `00b4aae4` | `83 bb ff d0` | adrp x3,0x2bc000 | `FALL_THROUGH`
<a id="insn-00b4aae8"></a> `00b4aae8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00b4aaec"></a> `00b4aaec` | `63 c4 2a 91` | add x3,x3,#0xab1 | `FALL_THROUGH`
<a id="insn-00b4aaf0"></a> `00b4aaf0` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00b4aaf4"></a> `00b4aaf4` | `1b 54 04 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00b4aaf8"></a> `00b4aaf8` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00b4aafc"></a> `00b4aafc` | `60 46 04 f9` | str x0,[x19, #0x888] | `FALL_THROUGH`
<a id="insn-00b4ab00"></a> `00b4ab00` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b4ab04"></a> `00b4ab04` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00b4ab08"></a> `00b4ab08` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b4ab0c"></a> `00b4ab0c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b4aacc`](#insn-00b4aacc) 範囲 `[['00b4aacc', '00b4aae3']]`
  - `CONDITIONAL_JUMP` [`00b4aae0`](#insn-00b4aae0) → [`00b4ab00`](#insn-00b4ab00)
  - `FALL_THROUGH` [`00b4aae0`](#insn-00b4aae0) → [`00b4aae4`](#insn-00b4aae4)
- ブロック [`00b4aae4`](#insn-00b4aae4) 範囲 `[['00b4aae4', '00b4aaff']]`
  - `FALL_THROUGH` [`00b4aafc`](#insn-00b4aafc) → [`00b4ab00`](#insn-00b4ab00)
- ブロック [`00b4ab00`](#insn-00b4ab00) 範囲 `[['00b4ab00', '00b4ab0f']]`

## 命令位置別の参照

- [`00b4aacc`](#insn-00b4aacc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4aad0`](#insn-00b4aad0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4aadc`](#insn-00b4aadc) → `01155888`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4aae0`](#insn-00b4aae0) → [`00b4ab00`](#insn-00b4ab00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b4aaec`](#insn-00b4aaec) → `002bcab1`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b4aaf4`](#insn-00b4aaf4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00b4aafc`](#insn-00b4aafc) → `01155888`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b4ab00`](#insn-00b4ab00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b4aacc`](#insn-00b4aacc)

~~~json
{
  "source": "00b4aacc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4aad0`](#insn-00b4aad0)

~~~json
{
  "source": "00b4aad0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4aadc`](#insn-00b4aadc)

~~~json
{
  "source": "00b4aadc",
  "target": "01155888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4aae0`](#insn-00b4aae0)

~~~json
{
  "source": "00b4aae0",
  "target": "00b4ab00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b4aaec`](#insn-00b4aaec)

~~~json
{
  "source": "00b4aaec",
  "target": "002bcab1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcab1",
  "offset": 0,
  "size": 41,
  "datatype": "string",
  "bytes": "636f6d2f676f6f676c652f66697265626173652f6170702f696e7465726e616c",
  "capture_start": "002bcab1",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b4aaf4`](#insn-00b4aaf4)

~~~json
{
  "source": "00b4aaf4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b4aafc`](#insn-00b4aafc)

~~~json
{
  "source": "00b4aafc",
  "target": "01155888",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01155888",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b4ab00`](#insn-00b4ab00)

~~~json
{
  "source": "00b4ab00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

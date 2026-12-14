# 00bd0fdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcd6a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0074.md#compare-9f114322ff896714bad113df80cba2d4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd0fdc",
  "name": "_ZN8firebase4auth4auth10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "36cdfa73b5dd45d1d0a70ec7780ec0b453966aaf249a6ef139bbc0e8a6a69bc7",
  "source_text_sha256": "36cdfa73b5dd45d1d0a70ec7780ec0b453966aaf249a6ef139bbc0e8a6a69bc7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd0fdc",
        "00bd101f"
      ]
    ],
    "bytes_sha256": "f7f9678fc5d41654bd78f8d3a11165b63ba4ef443aaf42c4987990277e2140ba",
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
"%PG%com/google/firebase/auth/FirebaseAuth"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 489 bytes

~~~c

long _ZN8firebase4auth4auth10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_011568d8 == 0) {
    DAT_011568d8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FirebaseAuth",param_3);
  }
  return DAT_011568d8;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd0fdc"></a> `00bd0fdc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd0fe0"></a> `00bd0fe0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd0fe4"></a> `00bd0fe4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd0fe8"></a> `00bd0fe8` | `33 2c 00 d0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd0fec"></a> `00bd0fec` | `68 6e 44 f9` | ldr x8,[x19, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bd0ff0"></a> `00bd0ff0` | `08 01 00 b5` | cbnz x8,0x00bd1010 | `CONDITIONAL_JUMP`
<a id="insn-00bd0ff4"></a> `00bd0ff4` | `e3 b6 ff 90` | adrp x3,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bd0ff8"></a> `00bd0ff8` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bd0ffc"></a> `00bd0ffc` | `63 88 3a 91` | add x3,x3,#0xea2 | `FALL_THROUGH`
<a id="insn-00bd1000"></a> `00bd1000` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd1004"></a> `00bd1004` | `d7 3a 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1008"></a> `00bd1008` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd100c"></a> `00bd100c` | `60 6e 04 f9` | str x0,[x19, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bd1010"></a> `00bd1010` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1014"></a> `00bd1014` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd1018"></a> `00bd1018` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd101c"></a> `00bd101c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd0fdc`](#insn-00bd0fdc) 範囲 `[['00bd0fdc', '00bd0ff3']]`
  - `CONDITIONAL_JUMP` [`00bd0ff0`](#insn-00bd0ff0) → [`00bd1010`](#insn-00bd1010)
  - `FALL_THROUGH` [`00bd0ff0`](#insn-00bd0ff0) → [`00bd0ff4`](#insn-00bd0ff4)
- ブロック [`00bd0ff4`](#insn-00bd0ff4) 範囲 `[['00bd0ff4', '00bd100f']]`
  - `FALL_THROUGH` [`00bd100c`](#insn-00bd100c) → [`00bd1010`](#insn-00bd1010)
- ブロック [`00bd1010`](#insn-00bd1010) 範囲 `[['00bd1010', '00bd101f']]`

## 命令位置別の参照

- [`00bd0fdc`](#insn-00bd0fdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0fe0`](#insn-00bd0fe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0fec`](#insn-00bd0fec) → `011568d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd0ff0`](#insn-00bd0ff0) → [`00bd1010`](#insn-00bd1010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd0ffc`](#insn-00bd0ffc) → `002acea2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd1004`](#insn-00bd1004) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bd100c`](#insn-00bd100c) → `011568d8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1010`](#insn-00bd1010) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd0fdc`](#insn-00bd0fdc)

~~~json
{
  "source": "00bd0fdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0fe0`](#insn-00bd0fe0)

~~~json
{
  "source": "00bd0fe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0fec`](#insn-00bd0fec)

~~~json
{
  "source": "00bd0fec",
  "target": "011568d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd0ff0`](#insn-00bd0ff0)

~~~json
{
  "source": "00bd0ff0",
  "target": "00bd1010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd0ffc`](#insn-00bd0ffc)

~~~json
{
  "source": "00bd0ffc",
  "target": "002acea2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ace9e",
  "offset": 4,
  "size": 42,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466972",
  "capture_start": "002ace9e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd1004`](#insn-00bd1004)

~~~json
{
  "source": "00bd1004",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd100c`](#insn-00bd100c)

~~~json
{
  "source": "00bd100c",
  "target": "011568d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1010`](#insn-00bd1010)

~~~json
{
  "source": "00bd1010",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

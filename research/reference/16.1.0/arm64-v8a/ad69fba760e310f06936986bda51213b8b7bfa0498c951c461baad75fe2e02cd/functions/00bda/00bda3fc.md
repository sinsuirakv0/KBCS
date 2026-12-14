# 00bda3fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd6ac0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-e568a87464ae59804a5e4a2b2519b523)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bda3fc",
  "name": "_ZN8firebase4auth12facebookcred13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e2058e466750e5d2dae1901f41c314421d89600b4017448759ef4bd58d7acd58",
  "source_text_sha256": "e2058e466750e5d2dae1901f41c314421d89600b4017448759ef4bd58d7acd58",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bda3fc",
        "00bda46b"
      ]
    ],
    "bytes_sha256": "990c13350fe3063dd26a9ffdae71cb826f18c1ca2ae60dad5d7e8f8619839bf5",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb40](../00c5f/00c5fb40.md)
- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/auth/FacebookAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 764 bytes

~~~c

void _ZN8firebase4auth12facebookcred13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156c38 == 0) {
    DAT_01156c38 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/FacebookAuthProvider",0);
  }
                    /* try { // try from 00bda44c to 00cda46b has its CatchHandler @ 00bdaf4c */
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156c38,&DAT_00311578,1,&DAT_01156c50,
             "com/google/firebase/auth/FacebookAuthProvider");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bda3fc"></a> `00bda3fc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bda400"></a> `00bda400` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bda404"></a> `00bda404` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bda408"></a> `00bda408` | `f4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bda40c"></a> `00bda40c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bda410"></a> `00bda410` | `81 1e 46 f9` | ldr x1,[x20, #0xc38] | `FALL_THROUGH`
<a id="insn-00bda414"></a> `00bda414` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bda418"></a> `00bda418` | `41 01 00 b5` | cbnz x1,0x00bda440 | `CONDITIONAL_JUMP`
<a id="insn-00bda41c"></a> `00bda41c` | `23 b7 ff 90` | adrp x3,0x2be000 | `FALL_THROUGH`
<a id="insn-00bda420"></a> `00bda420` | `63 c4 08 91` | add x3,x3,#0x231 | `FALL_THROUGH`
<a id="insn-00bda424"></a> `00bda424` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bda428"></a> `00bda428` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bda42c"></a> `00bda42c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bda430"></a> `00bda430` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bda434"></a> `00bda434` | `cb 15 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bda438"></a> `00bda438` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bda43c"></a> `00bda43c` | `80 1e 06 f9` | str x0,[x20, #0xc38] | `FALL_THROUGH`
<a id="insn-00bda440"></a> `00bda440` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bda444"></a> `00bda444` | `a2 b9 ff f0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bda448"></a> `00bda448` | `e4 2b 00 90` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bda44c"></a> `00bda44c` | `25 b7 ff 90` | adrp x5,0x2be000 | `FALL_THROUGH`
<a id="insn-00bda450"></a> `00bda450` | `42 e0 15 91` | add x2,x2,#0x578 | `FALL_THROUGH`
<a id="insn-00bda454"></a> `00bda454` | `84 40 31 91` | add x4,x4,#0xc50 | `FALL_THROUGH`
<a id="insn-00bda458"></a> `00bda458` | `a5 c4 08 91` | add x5,x5,#0x231 | `FALL_THROUGH`
<a id="insn-00bda45c"></a> `00bda45c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bda460"></a> `00bda460` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bda464"></a> `00bda464` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bda468"></a> `00bda468` | `b6 15 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bda3fc`](#insn-00bda3fc) 範囲 `[['00bda3fc', '00bda41b']]`
  - `CONDITIONAL_JUMP` [`00bda418`](#insn-00bda418) → [`00bda440`](#insn-00bda440)
  - `FALL_THROUGH` [`00bda418`](#insn-00bda418) → [`00bda41c`](#insn-00bda41c)
- ブロック [`00bda41c`](#insn-00bda41c) 範囲 `[['00bda41c', '00bda43f']]`
  - `FALL_THROUGH` [`00bda43c`](#insn-00bda43c) → [`00bda440`](#insn-00bda440)
- ブロック [`00bda440`](#insn-00bda440) 範囲 `[['00bda440', '00bda44b']]`
  - `FALL_THROUGH` [`00bda448`](#insn-00bda448) → [`00bda44c`](#insn-00bda44c)
- ブロック [`00bda44c`](#insn-00bda44c) 範囲 `[['00bda44c', '00bda46b']]`

## 命令位置別の参照

- [`00bda3fc`](#insn-00bda3fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda400`](#insn-00bda400) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda410`](#insn-00bda410) → `01156c38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bda418`](#insn-00bda418) → [`00bda440`](#insn-00bda440) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda420`](#insn-00bda420) → `002be231`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bda434`](#insn-00bda434) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bda43c`](#insn-00bda43c) → `01156c38`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bda440`](#insn-00bda440) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda450`](#insn-00bda450) → `00311578`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda454`](#insn-00bda454) → `01156c50`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda458`](#insn-00bda458) → `002be231`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bda468`](#insn-00bda468) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bda3fc`](#insn-00bda3fc)

~~~json
{
  "source": "00bda3fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda400`](#insn-00bda400)

~~~json
{
  "source": "00bda400",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda410`](#insn-00bda410)

~~~json
{
  "source": "00bda410",
  "target": "01156c38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bda418`](#insn-00bda418)

~~~json
{
  "source": "00bda418",
  "target": "00bda440",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda420`](#insn-00bda420)

~~~json
{
  "source": "00bda420",
  "target": "002be231",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be22d",
  "offset": 4,
  "size": 50,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466163",
  "capture_start": "002be22d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bda434`](#insn-00bda434)

~~~json
{
  "source": "00bda434",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bda43c`](#insn-00bda43c)

~~~json
{
  "source": "00bda43c",
  "target": "01156c38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c38",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bda440`](#insn-00bda440)

~~~json
{
  "source": "00bda440",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda450`](#insn-00bda450)

~~~json
{
  "source": "00bda450",
  "target": "00311578",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda454`](#insn-00bda454)

~~~json
{
  "source": "00bda454",
  "target": "01156c50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda458`](#insn-00bda458)

~~~json
{
  "source": "00bda458",
  "target": "002be231",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002be22d",
  "offset": 4,
  "size": 50,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f466163",
  "capture_start": "002be22d",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bda468`](#insn-00bda468)

~~~json
{
  "source": "00bda468",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

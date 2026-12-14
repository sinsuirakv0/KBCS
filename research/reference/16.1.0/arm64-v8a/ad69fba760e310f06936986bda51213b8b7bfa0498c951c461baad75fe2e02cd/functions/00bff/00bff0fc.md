# 00bff0fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb7c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-9186e051d89dcfa9ff3329de779d52c1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bff0fc",
  "name": "_ZNSt6__ndk121recursive_timed_mutexD1Ev",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f146dda18efd3a4c6f248475ebc93775163bb9847d8a0969c4aff79a05d2a02",
  "source_text_sha256": "0f146dda18efd3a4c6f248475ebc93775163bb9847d8a0969c4aff79a05d2a02",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bff0fc",
        "00bff147"
      ]
    ],
    "bytes_sha256": "2e0c95923e66b76cce0701eb6be4054a0ed13a6b88a5304bdea5bf56187e8226",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cab0](../00c5c/00c5cab0.md)
- [00c5cd20](../00c5c/00c5cd20.md)
- [00c5cd70](../00c5c/00c5cd70.md)
- [00c602f0](../00c60/00c602f0.md)
- [00c60300](../00c60/00c60300.md)

## 関連文字列（未確認候補）

~~~text
"mutex lock failed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 428 bytes

~~~c

void _ZNSt6__ndk121recursive_timed_mutexD1Ev(pthread_mutex_t *param_1)

{
  int iVar1;
  
  iVar1 = pthread_mutex_lock(param_1);
  if (iVar1 == 0) {
    pthread_mutex_unlock(param_1);
    _ZNSt6__ndk118condition_variableD2Ev(param_1 + 1);
    _ZNSt6__ndk15mutexD1Ev(param_1);
    return;
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(iVar1,"mutex lock failed");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bff0fc"></a> `00bff0fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bff100"></a> `00bff100` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bff104"></a> `00bff104` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff108"></a> `00bff108` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bff10c"></a> `00bff10c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bff110"></a> `00bff110` | `78 84 01 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bff114"></a> `00bff114` | `40 01 00 35` | cbnz w0,0x00bff13c | `CONDITIONAL_JUMP`
<a id="insn-00bff118"></a> `00bff118` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bff11c"></a> `00bff11c` | `79 84 01 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00bff120"></a> `00bff120` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00bff124"></a> `00bff124` | `ff 76 01 94` | bl 0x00c5cd20 | `UNCONDITIONAL_CALL`
<a id="insn-00bff128"></a> `00bff128` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bff12c"></a> `00bff12c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bff130"></a> `00bff130` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bff134"></a> `00bff134` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bff138"></a> `00bff138` | `5e 76 01 14` | b 0x00c5cab0 | `CALL_TERMINATOR`
<a id="insn-00bff13c"></a> `00bff13c` | `81 b5 ff f0` | adrp x1,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bff140"></a> `00bff140` | `21 40 11 91` | add x1,x1,#0x450 | `FALL_THROUGH`
<a id="insn-00bff144"></a> `00bff144` | `0b 77 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bff0fc`](#insn-00bff0fc) 範囲 `[['00bff0fc', '00bff117']]`
  - `CONDITIONAL_JUMP` [`00bff114`](#insn-00bff114) → [`00bff13c`](#insn-00bff13c)
  - `FALL_THROUGH` [`00bff114`](#insn-00bff114) → [`00bff118`](#insn-00bff118)
- ブロック [`00bff118`](#insn-00bff118) 範囲 `[['00bff118', '00bff13b']]`
- ブロック [`00bff13c`](#insn-00bff13c) 範囲 `[['00bff13c', '00bff147']]`

## 命令位置別の参照

- [`00bff100`](#insn-00bff100) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff104`](#insn-00bff104) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff110`](#insn-00bff110) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00bff114`](#insn-00bff114) → [`00bff13c`](#insn-00bff13c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff11c`](#insn-00bff11c) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00bff124`](#insn-00bff124) → [`00c5cd20`](../00c5c/00c5cd20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd20` · 推定シンボル `None` · 推定型 `None`
- [`00bff12c`](#insn-00bff12c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff130`](#insn-00bff130) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bff138`](#insn-00bff138) → [`00c5cab0`](../00c5c/00c5cab0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cab0` · 推定シンボル `None` · 推定型 `None`
- [`00bff140`](#insn-00bff140) → `002b2450`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bff144`](#insn-00bff144) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bff100`](#insn-00bff100)

~~~json
{
  "source": "00bff100",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff104`](#insn-00bff104)

~~~json
{
  "source": "00bff104",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff110`](#insn-00bff110)

~~~json
{
  "source": "00bff110",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff114`](#insn-00bff114)

~~~json
{
  "source": "00bff114",
  "target": "00bff13c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff11c`](#insn-00bff11c)

~~~json
{
  "source": "00bff11c",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff124`](#insn-00bff124)

~~~json
{
  "source": "00bff124",
  "target": "00c5cd20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff12c`](#insn-00bff12c)

~~~json
{
  "source": "00bff12c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff130`](#insn-00bff130)

~~~json
{
  "source": "00bff130",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bff138`](#insn-00bff138)

~~~json
{
  "source": "00bff138",
  "target": "00c5cab0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bff140`](#insn-00bff140)

~~~json
{
  "source": "00bff140",
  "target": "002b2450",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b2450",
  "offset": 0,
  "size": 18,
  "datatype": "string",
  "bytes": "6d75746578206c6f636b206661696c656400",
  "capture_start": "002b2450",
  "capture_bytes": 18,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bff144`](#insn-00bff144)

~~~json
{
  "source": "00bff144",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

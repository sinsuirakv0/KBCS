# 00bfeeb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb57c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-75eaf5433d09e62e506336bee8b03a70)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfeeb8",
  "name": "_ZNSt6__ndk115recursive_mutex4lockEv",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4129edb729216795516c88cbe1aa29e370438ebeb683d5aca9f03a6bf9a19835",
  "source_text_sha256": "4129edb729216795516c88cbe1aa29e370438ebeb683d5aca9f03a6bf9a19835",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfeeb8",
        "00bfeee3"
      ]
    ],
    "bytes_sha256": "10bbab7e548fdc5e78a4064f244d27ed0ba40455e316aa3ca0a356b6244fbb56",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5ed30](../00c5e/00c5ed30.md)

## 呼び出し先

- [00c5cd70](../00c5c/00c5cd70.md)
- [00c602f0](../00c60/00c602f0.md)

## 関連文字列（未確認候補）

~~~text
"recursive_mutex lock failed"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 308 bytes

~~~c

void _ZNSt6__ndk115recursive_mutex4lockEv(pthread_mutex_t *param_1)

{
  int iVar1;
  
  iVar1 = pthread_mutex_lock(param_1);
  if (iVar1 == 0) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  _ZNSt6__ndk120__throw_system_errorEiPKc(iVar1,"recursive_mutex lock failed");
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfeeb8"></a> `00bfeeb8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfeebc"></a> `00bfeebc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfeec0"></a> `00bfeec0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfeec4"></a> `00bfeec4` | `0b 85 01 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfeec8"></a> `00bfeec8` | `80 00 00 35` | cbnz w0,0x00bfeed8 | `CONDITIONAL_JUMP`
<a id="insn-00bfeecc"></a> `00bfeecc` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfeed0"></a> `00bfeed0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfeed4"></a> `00bfeed4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfeed8"></a> `00bfeed8` | `41 b5 ff d0` | adrp x1,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bfeedc"></a> `00bfeedc` | `21 24 07 91` | add x1,x1,#0x1c9 | `FALL_THROUGH`
<a id="insn-00bfeee0"></a> `00bfeee0` | `a4 77 01 94` | bl 0x00c5cd70 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfeeb8`](#insn-00bfeeb8) 範囲 `[['00bfeeb8', '00bfeecb']]`
  - `CONDITIONAL_JUMP` [`00bfeec8`](#insn-00bfeec8) → [`00bfeed8`](#insn-00bfeed8)
  - `FALL_THROUGH` [`00bfeec8`](#insn-00bfeec8) → [`00bfeecc`](#insn-00bfeecc)
- ブロック [`00bfeecc`](#insn-00bfeecc) 範囲 `[['00bfeecc', '00bfeed7']]`
- ブロック [`00bfeed8`](#insn-00bfeed8) 範囲 `[['00bfeed8', '00bfeee3']]`

## 命令位置別の参照

- [`00bfeebc`](#insn-00bfeebc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeec4`](#insn-00bfeec4) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00bfeec8`](#insn-00bfeec8) → [`00bfeed8`](#insn-00bfeed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeecc`](#insn-00bfeecc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeedc`](#insn-00bfeedc) → `002a81c9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfeee0`](#insn-00bfeee0) → [`00c5cd70`](../00c5c/00c5cd70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd70` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfeebc`](#insn-00bfeebc)

~~~json
{
  "source": "00bfeebc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeec4`](#insn-00bfeec4)

~~~json
{
  "source": "00bfeec4",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfeec8`](#insn-00bfeec8)

~~~json
{
  "source": "00bfeec8",
  "target": "00bfeed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeecc`](#insn-00bfeecc)

~~~json
{
  "source": "00bfeecc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeedc`](#insn-00bfeedc)

~~~json
{
  "source": "00bfeedc",
  "target": "002a81c9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81c9",
  "offset": 0,
  "size": 28,
  "datatype": "string",
  "bytes": "7265637572736976655f6d75746578206c6f636b206661696c656400",
  "capture_start": "002a81c9",
  "capture_bytes": 28,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfeee0`](#insn-00bfeee0)

~~~json
{
  "source": "00bfeee0",
  "target": "00c5cd70",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 004caacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004c889c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0006.md#compare-c552cce0e990b7f6d157a2141a5f11f0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004caacc",
  "name": "_ZN5Botan4Pipe11process_msgEPKhm",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7e34e7155004b63bc67e71ec0903aa3b29a43ce441e045067c3282a1fb062781",
  "source_text_sha256": "7e34e7155004b63bc67e71ec0903aa3b29a43ce441e045067c3282a1fb062781",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004caacc",
        "004cab0f"
      ]
    ],
    "bytes_sha256": "b165837852578803c3a81b7421c6ad3de9d52acfc3e95aeb3747056d8d0e8702",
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

- [00c5dca0](../00c5d/00c5dca0.md)
- [00c5dcb0](../00c5d/00c5dcb0.md)
- [00c5dcc0](../00c5d/00c5dcc0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 236 bytes

~~~c

void _ZN5Botan4Pipe11process_msgEPKhm(undefined8 param_1,undefined8 param_2,undefined8 param_3)

{
  _ZN5Botan4Pipe9start_msgEv();
  _ZN5Botan4Pipe5writeEPKhm(param_1,param_2,param_3);
  _ZN5Botan4Pipe7end_msgEv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004caacc"></a> `004caacc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-004caad0"></a> `004caad0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004caad4"></a> `004caad4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004caad8"></a> `004caad8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004caadc"></a> `004caadc` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-004caae0"></a> `004caae0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-004caae4"></a> `004caae4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-004caae8"></a> `004caae8` | `6e 4c 1e 94` | bl 0x00c5dca0 | `UNCONDITIONAL_CALL`
<a id="insn-004caaec"></a> `004caaec` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004caaf0"></a> `004caaf0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-004caaf4"></a> `004caaf4` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-004caaf8"></a> `004caaf8` | `6e 4c 1e 94` | bl 0x00c5dcb0 | `UNCONDITIONAL_CALL`
<a id="insn-004caafc"></a> `004caafc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004cab00"></a> `004cab00` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cab04"></a> `004cab04` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cab08"></a> `004cab08` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-004cab0c"></a> `004cab0c` | `6d 4c 1e 14` | b 0x00c5dcc0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004caacc`](#insn-004caacc) 範囲 `[['004caacc', '004cab0f']]`

## 命令位置別の参照

- [`004caacc`](#insn-004caacc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004caad0`](#insn-004caad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004caad4`](#insn-004caad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004caae8`](#insn-004caae8) → [`00c5dca0`](../00c5d/00c5dca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dca0` · 推定シンボル `None` · 推定型 `None`
- [`004caaf8`](#insn-004caaf8) → [`00c5dcb0`](../00c5d/00c5dcb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dcb0` · 推定シンボル `None` · 推定型 `None`
- [`004cab00`](#insn-004cab00) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cab04`](#insn-004cab04) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cab08`](#insn-004cab08) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cab0c`](#insn-004cab0c) → [`00c5dcc0`](../00c5d/00c5dcc0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5dcc0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004caacc`](#insn-004caacc)

~~~json
{
  "source": "004caacc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004caad0`](#insn-004caad0)

~~~json
{
  "source": "004caad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004caad4`](#insn-004caad4)

~~~json
{
  "source": "004caad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004caae8`](#insn-004caae8)

~~~json
{
  "source": "004caae8",
  "target": "00c5dca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004caaf8`](#insn-004caaf8)

~~~json
{
  "source": "004caaf8",
  "target": "00c5dcb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cab00`](#insn-004cab00)

~~~json
{
  "source": "004cab00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cab04`](#insn-004cab04)

~~~json
{
  "source": "004cab04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cab08`](#insn-004cab08)

~~~json
{
  "source": "004cab08",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cab0c`](#insn-004cab0c)

~~~json
{
  "source": "004cab0c",
  "target": "00c5dcc0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

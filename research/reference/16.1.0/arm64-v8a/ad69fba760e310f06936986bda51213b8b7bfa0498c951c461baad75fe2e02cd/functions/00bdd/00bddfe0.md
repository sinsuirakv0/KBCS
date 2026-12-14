# 00bddfe0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bda6a4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-176c8f7fae782270ef17b39c74b2a3d8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bddfe0",
  "name": "_ZNK8firebase4auth10Credential8providerEv",
  "size": 132,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7f5f004c0ce9d35261684f5c6d3b7115dcc6f7acc0d62e1de7911cea979e61b5",
  "source_text_sha256": "7f5f004c0ce9d35261684f5c6d3b7115dcc6f7acc0d62e1de7911cea979e61b5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bddfe0",
        "00bde063"
      ]
    ],
    "bytes_sha256": "d3f9e6d2f23daaf030b41e2b968fb3d4718e6f9b0ddeb565c80453c007dadafc",
    "instruction_count": 33,
    "instruction_bytes": 132,
    "body_bytes": 132,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5feb0](../00c5f/00c5feb0.md)
- [00c5ffe0](../00c5f/00c5ffe0.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 558 bytes

~~~c

void _ZNK8firebase4auth10Credential8providerEv(undefined8 *param_1,long *param_2)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  
  lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
  if (lVar1 == 0) {
    _ZN8firebase9LogAssertEPKcz("app != nullptr");
  }
  uVar2 = _ZNK8firebase3App9GetJNIEnvEv(lVar1);
  if (*param_2 != 0) {
    uVar3 = FUN_00499dd4(uVar2,*param_2,DAT_01156c08);
    _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject(param_1,uVar2,uVar3);
    return;
  }
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bddfe0"></a> `00bddfe0` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bddfe4"></a> `00bddfe4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bddfe8"></a> `00bddfe8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bddfec"></a> `00bddfec` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bddff0"></a> `00bddff0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bddff4"></a> `00bddff4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bddff8"></a> `00bddff8` | `ae 07 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bddffc"></a> `00bddffc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bde000"></a> `00bde000` | `80 00 00 b5` | cbnz x0,0x00bde010 | `CONDITIONAL_JUMP`
<a id="insn-00bde004"></a> `00bde004` | `a0 b6 ff b0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bde008"></a> `00bde008` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bde00c"></a> `00bde00c` | `11 07 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bde010"></a> `00bde010` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bde014"></a> `00bde014` | `2f 07 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bde018"></a> `00bde018` | `81 02 40 f9` | ldr x1,[x20] | `FALL_THROUGH`
<a id="insn-00bde01c"></a> `00bde01c` | `81 01 00 b4` | cbz x1,0x00bde04c | `CONDITIONAL_JUMP`
<a id="insn-00bde020"></a> `00bde020` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bde024"></a> `00bde024` | `02 05 46 f9` | ldr x2,[x8, #0xc08] | `FALL_THROUGH`
<a id="insn-00bde028"></a> `00bde028` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bde02c"></a> `00bde02c` | `6a ef e2 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bde030"></a> `00bde030` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bde034"></a> `00bde034` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-00bde038"></a> `00bde038` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bde03c"></a> `00bde03c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde040"></a> `00bde040` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde044"></a> `00bde044` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bde048"></a> `00bde048` | `e6 07 02 14` | b 0x00c5ffe0 | `CALL_TERMINATOR`
<a id="insn-00bde04c"></a> `00bde04c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bde050"></a> `00bde050` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bde054"></a> `00bde054` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bde058"></a> `00bde058` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bde05c"></a> `00bde05c` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bde060"></a> `00bde060` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bddfe0`](#insn-00bddfe0) 範囲 `[['00bddfe0', '00bde003']]`
  - `CONDITIONAL_JUMP` [`00bde000`](#insn-00bde000) → [`00bde010`](#insn-00bde010)
  - `FALL_THROUGH` [`00bde000`](#insn-00bde000) → [`00bde004`](#insn-00bde004)
- ブロック [`00bde004`](#insn-00bde004) 範囲 `[['00bde004', '00bde00f']]`
  - `FALL_THROUGH` [`00bde00c`](#insn-00bde00c) → [`00bde010`](#insn-00bde010)
- ブロック [`00bde010`](#insn-00bde010) 範囲 `[['00bde010', '00bde01f']]`
  - `CONDITIONAL_JUMP` [`00bde01c`](#insn-00bde01c) → [`00bde04c`](#insn-00bde04c)
  - `FALL_THROUGH` [`00bde01c`](#insn-00bde01c) → [`00bde020`](#insn-00bde020)
- ブロック [`00bde020`](#insn-00bde020) 範囲 `[['00bde020', '00bde04b']]`
- ブロック [`00bde04c`](#insn-00bde04c) 範囲 `[['00bde04c', '00bde063']]`

## 命令位置別の参照

- [`00bddfe0`](#insn-00bddfe0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddfe4`](#insn-00bddfe4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddfe8`](#insn-00bddfe8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bddff8`](#insn-00bddff8) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bde000`](#insn-00bde000) → [`00bde010`](#insn-00bde010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde008`](#insn-00bde008) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bde00c`](#insn-00bde00c) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bde014`](#insn-00bde014) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bde01c`](#insn-00bde01c) → [`00bde04c`](#insn-00bde04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde024`](#insn-00bde024) → `01156c08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bde02c`](#insn-00bde02c) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bde03c`](#insn-00bde03c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde040`](#insn-00bde040) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde048`](#insn-00bde048) → [`00c5ffe0`](../00c5f/00c5ffe0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ffe0` · 推定シンボル `None` · 推定型 `None`
- [`00bde054`](#insn-00bde054) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bde058`](#insn-00bde058) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bddfe0`](#insn-00bddfe0)

~~~json
{
  "source": "00bddfe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddfe4`](#insn-00bddfe4)

~~~json
{
  "source": "00bddfe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddfe8`](#insn-00bddfe8)

~~~json
{
  "source": "00bddfe8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bddff8`](#insn-00bddff8)

~~~json
{
  "source": "00bddff8",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde000`](#insn-00bde000)

~~~json
{
  "source": "00bde000",
  "target": "00bde010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde008`](#insn-00bde008)

~~~json
{
  "source": "00bde008",
  "target": "002b32cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b32cc",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b32cc",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bde00c`](#insn-00bde00c)

~~~json
{
  "source": "00bde00c",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde014`](#insn-00bde014)

~~~json
{
  "source": "00bde014",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde01c`](#insn-00bde01c)

~~~json
{
  "source": "00bde01c",
  "target": "00bde04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde024`](#insn-00bde024)

~~~json
{
  "source": "00bde024",
  "target": "01156c08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bde02c`](#insn-00bde02c)

~~~json
{
  "source": "00bde02c",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde03c`](#insn-00bde03c)

~~~json
{
  "source": "00bde03c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde040`](#insn-00bde040)

~~~json
{
  "source": "00bde040",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde048`](#insn-00bde048)

~~~json
{
  "source": "00bde048",
  "target": "00c5ffe0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bde054`](#insn-00bde054)

~~~json
{
  "source": "00bde054",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bde058`](#insn-00bde058)

~~~json
{
  "source": "00bde058",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

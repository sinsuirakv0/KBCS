# 00a8afec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a87c94`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c94.md) · 移動量 `+0x3358`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0022.md#compare-5788f2ac63ab4ba047e62b0539916b1f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a8afec",
  "name": "FUN_00a8afec",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b02be3ffecf1408d4e10c7d1ad32192097161aec15ea6a4a3bea856d8bb4afed",
  "source_text_sha256": "b02be3ffecf1408d4e10c7d1ad32192097161aec15ea6a4a3bea856d8bb4afed",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a8afec",
        "00a8b067"
      ]
    ],
    "bytes_sha256": "107637a45982b3c3c207473b1f34a5c96e25558fab40f6dfb67029c82491a8f4",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a0b29c](../00a0b/00a0b29c.md)

## 呼び出し先

- [00482ce4](../00482/00482ce4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 609 bytes

~~~c

void FUN_00a8afec(long param_1,undefined8 param_2)

{
  undefined8 uVar1;
  double dVar2;
  
  uVar1 = FUN_00482ce4(param_2);
  *(undefined8 *)(param_1 + 0xc0) = uVar1;
  uVar1 = FUN_00482ce4(param_2);
  *(undefined8 *)(param_1 + 0x30) = uVar1;
  dVar2 = (double)FUN_00482ce4(param_2);
  if (0.0 < dVar2) {
    *(double *)(param_1 + 0x40) = *(double *)(param_1 + 0x40) - dVar2;
  }
  uVar1 = FUN_00482ce4(param_2);
  *(undefined8 *)(param_1 + 0xb8) = uVar1;
  dVar2 = (double)FUN_00482ce4(param_2);
  if (0.0 < dVar2) {
    *(double *)(param_1 + 0x60) = *(double *)(param_1 + 0x60) - dVar2;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a8afec"></a> `00a8afec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00a8aff0"></a> `00a8aff0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8aff4"></a> `00a8aff4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a8aff8"></a> `00a8aff8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a8affc"></a> `00a8affc` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00a8b000"></a> `00a8b000` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00a8b004"></a> `00a8b004` | `38 df e7 97` | bl 0x00482ce4 | `UNCONDITIONAL_CALL`
<a id="insn-00a8b008"></a> `00a8b008` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a8b00c"></a> `00a8b00c` | `60 62 00 fd` | str d0,[x19, #0xc0] | `FALL_THROUGH`
<a id="insn-00a8b010"></a> `00a8b010` | `35 df e7 97` | bl 0x00482ce4 | `UNCONDITIONAL_CALL`
<a id="insn-00a8b014"></a> `00a8b014` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a8b018"></a> `00a8b018` | `60 1a 00 fd` | str d0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00a8b01c"></a> `00a8b01c` | `32 df e7 97` | bl 0x00482ce4 | `UNCONDITIONAL_CALL`
<a id="insn-00a8b020"></a> `00a8b020` | `08 20 60 1e` | fcmp d0,#0.0 | `FALL_THROUGH`
<a id="insn-00a8b024"></a> `00a8b024` | `8d 00 00 54` | b.le 0x00a8b034 | `CONDITIONAL_JUMP`
<a id="insn-00a8b028"></a> `00a8b028` | `61 22 40 fd` | ldr d1,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00a8b02c"></a> `00a8b02c` | `20 38 60 1e` | fsub d0,d1,d0 | `FALL_THROUGH`
<a id="insn-00a8b030"></a> `00a8b030` | `60 22 00 fd` | str d0,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00a8b034"></a> `00a8b034` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a8b038"></a> `00a8b038` | `2b df e7 97` | bl 0x00482ce4 | `UNCONDITIONAL_CALL`
<a id="insn-00a8b03c"></a> `00a8b03c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a8b040"></a> `00a8b040` | `60 5e 00 fd` | str d0,[x19, #0xb8] | `FALL_THROUGH`
<a id="insn-00a8b044"></a> `00a8b044` | `28 df e7 97` | bl 0x00482ce4 | `UNCONDITIONAL_CALL`
<a id="insn-00a8b048"></a> `00a8b048` | `08 20 60 1e` | fcmp d0,#0.0 | `FALL_THROUGH`
<a id="insn-00a8b04c"></a> `00a8b04c` | `8d 00 00 54` | b.le 0x00a8b05c | `CONDITIONAL_JUMP`
<a id="insn-00a8b050"></a> `00a8b050` | `61 32 40 fd` | ldr d1,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00a8b054"></a> `00a8b054` | `20 38 60 1e` | fsub d0,d1,d0 | `FALL_THROUGH`
<a id="insn-00a8b058"></a> `00a8b058` | `60 32 00 fd` | str d0,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00a8b05c"></a> `00a8b05c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8b060"></a> `00a8b060` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a8b064"></a> `00a8b064` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a8afec`](#insn-00a8afec) 範囲 `[['00a8afec', '00a8b027']]`
  - `CONDITIONAL_JUMP` [`00a8b024`](#insn-00a8b024) → [`00a8b034`](#insn-00a8b034)
  - `FALL_THROUGH` [`00a8b024`](#insn-00a8b024) → [`00a8b028`](#insn-00a8b028)
- ブロック [`00a8b028`](#insn-00a8b028) 範囲 `[['00a8b028', '00a8b033']]`
  - `FALL_THROUGH` [`00a8b030`](#insn-00a8b030) → [`00a8b034`](#insn-00a8b034)
- ブロック [`00a8b034`](#insn-00a8b034) 範囲 `[['00a8b034', '00a8b04f']]`
  - `CONDITIONAL_JUMP` [`00a8b04c`](#insn-00a8b04c) → [`00a8b05c`](#insn-00a8b05c)
  - `FALL_THROUGH` [`00a8b04c`](#insn-00a8b04c) → [`00a8b050`](#insn-00a8b050)
- ブロック [`00a8b050`](#insn-00a8b050) 範囲 `[['00a8b050', '00a8b05b']]`
  - `FALL_THROUGH` [`00a8b058`](#insn-00a8b058) → [`00a8b05c`](#insn-00a8b05c)
- ブロック [`00a8b05c`](#insn-00a8b05c) 範囲 `[['00a8b05c', '00a8b067']]`

## 命令位置別の参照

- [`00a8afec`](#insn-00a8afec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8aff0`](#insn-00a8aff0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8b004`](#insn-00a8b004) → [`00482ce4`](../00482/00482ce4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00482ce4` · 推定シンボル `None` · 推定型 `None`
- [`00a8b010`](#insn-00a8b010) → [`00482ce4`](../00482/00482ce4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00482ce4` · 推定シンボル `None` · 推定型 `None`
- [`00a8b01c`](#insn-00a8b01c) → [`00482ce4`](../00482/00482ce4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00482ce4` · 推定シンボル `None` · 推定型 `None`
- [`00a8b024`](#insn-00a8b024) → [`00a8b034`](#insn-00a8b034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8b038`](#insn-00a8b038) → [`00482ce4`](../00482/00482ce4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00482ce4` · 推定シンボル `None` · 推定型 `None`
- [`00a8b044`](#insn-00a8b044) → [`00482ce4`](../00482/00482ce4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00482ce4` · 推定シンボル `None` · 推定型 `None`
- [`00a8b04c`](#insn-00a8b04c) → [`00a8b05c`](#insn-00a8b05c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8b05c`](#insn-00a8b05c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8b060`](#insn-00a8b060) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a8afec`](#insn-00a8afec)

~~~json
{
  "source": "00a8afec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8aff0`](#insn-00a8aff0)

~~~json
{
  "source": "00a8aff0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8b004`](#insn-00a8b004)

~~~json
{
  "source": "00a8b004",
  "target": "00482ce4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8b010`](#insn-00a8b010)

~~~json
{
  "source": "00a8b010",
  "target": "00482ce4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8b01c`](#insn-00a8b01c)

~~~json
{
  "source": "00a8b01c",
  "target": "00482ce4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8b024`](#insn-00a8b024)

~~~json
{
  "source": "00a8b024",
  "target": "00a8b034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8b038`](#insn-00a8b038)

~~~json
{
  "source": "00a8b038",
  "target": "00482ce4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8b044`](#insn-00a8b044)

~~~json
{
  "source": "00a8b044",
  "target": "00482ce4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8b04c`](#insn-00a8b04c)

~~~json
{
  "source": "00a8b04c",
  "target": "00a8b05c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8b05c`](#insn-00a8b05c)

~~~json
{
  "source": "00a8b05c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8b060`](#insn-00a8b060)

~~~json
{
  "source": "00a8b060",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

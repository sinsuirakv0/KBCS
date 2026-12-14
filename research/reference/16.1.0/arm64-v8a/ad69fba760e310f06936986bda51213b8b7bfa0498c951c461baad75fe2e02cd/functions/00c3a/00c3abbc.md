# 00c3abbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c37280`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37280.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-2e8402ee01139997c8c60ff2c4445e98)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3abbc",
  "name": "FUN_00c3abbc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "16e693355e6e55ef69068930e6bef19fe2a9694bb82f608fab69b863150390b6",
  "source_text_sha256": "16e693355e6e55ef69068930e6bef19fe2a9694bb82f608fab69b863150390b6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3abbc",
        "00c3ac07"
      ]
    ],
    "bytes_sha256": "3bd765add578ed62ec00eba200683aa3dcf5d896c0012c07e46f562f4050a8da",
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

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 177 bytes

~~~c

void FUN_00c3abbc(void)

{
  if ((DAT_011588e8 & 1) != 0) {
    _ZdlPv(DAT_011588f8);
  }
  if ((DAT_011588d0 & 1) == 0) {
    return;
  }
  _ZdlPv(DAT_011588e0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3abbc"></a> `00c3abbc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c3abc0"></a> `00c3abc0` | `e8 28 00 d0` | adrp x8,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3abc4"></a> `00c3abc4` | `08 a1 63 39` | ldrb w8,[x8, #0x8e8] | `FALL_THROUGH`
<a id="insn-00c3abc8"></a> `00c3abc8` | `28 01 00 36` | tbz w8,#0x0,0x00c3abec | `CONDITIONAL_JUMP`
<a id="insn-00c3abcc"></a> `00c3abcc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3abd0"></a> `00c3abd0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00c3abd4"></a> `00c3abd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3abd8"></a> `00c3abd8` | `e8 28 00 d0` | adrp x8,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3abdc"></a> `00c3abdc` | `00 7d 44 f9` | ldr x0,[x8, #0x8f8] | `FALL_THROUGH`
<a id="insn-00c3abe0"></a> `00c3abe0` | `c8 87 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c3abe4"></a> `00c3abe4` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00c3abe8"></a> `00c3abe8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3abec"></a> `00c3abec` | `e8 28 00 d0` | adrp x8,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3abf0"></a> `00c3abf0` | `08 41 63 39` | ldrb w8,[x8, #0x8d0] | `FALL_THROUGH`
<a id="insn-00c3abf4"></a> `00c3abf4` | `48 00 00 37` | tbnz w8,#0x0,0x00c3abfc | `CONDITIONAL_JUMP`
<a id="insn-00c3abf8"></a> `00c3abf8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c3abfc"></a> `00c3abfc` | `e8 28 00 d0` | adrp x8,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3ac00"></a> `00c3ac00` | `00 71 44 f9` | ldr x0,[x8, #0x8e0] | `FALL_THROUGH`
<a id="insn-00c3ac04"></a> `00c3ac04` | `bf 87 00 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c3abbc`](#insn-00c3abbc) 範囲 `[['00c3abbc', '00c3abcb']]`
  - `CONDITIONAL_JUMP` [`00c3abc8`](#insn-00c3abc8) → [`00c3abec`](#insn-00c3abec)
  - `FALL_THROUGH` [`00c3abc8`](#insn-00c3abc8) → [`00c3abcc`](#insn-00c3abcc)
- ブロック [`00c3abcc`](#insn-00c3abcc) 範囲 `[['00c3abcc', '00c3abeb']]`
  - `FALL_THROUGH` [`00c3abe8`](#insn-00c3abe8) → [`00c3abec`](#insn-00c3abec)
- ブロック [`00c3abec`](#insn-00c3abec) 範囲 `[['00c3abec', '00c3abf7']]`
  - `CONDITIONAL_JUMP` [`00c3abf4`](#insn-00c3abf4) → [`00c3abfc`](#insn-00c3abfc)
  - `FALL_THROUGH` [`00c3abf4`](#insn-00c3abf4) → [`00c3abf8`](#insn-00c3abf8)
- ブロック [`00c3abf8`](#insn-00c3abf8) 範囲 `[['00c3abf8', '00c3abfb']]`
- ブロック [`00c3abfc`](#insn-00c3abfc) 範囲 `[['00c3abfc', '00c3ac07']]`

## 命令位置別の参照

- [`00c3abc4`](#insn-00c3abc4) → `011588e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c3abc8`](#insn-00c3abc8) → [`00c3abec`](#insn-00c3abec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3abd0`](#insn-00c3abd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3abdc`](#insn-00c3abdc) → `011588f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c3abe0`](#insn-00c3abe0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c3abe4`](#insn-00c3abe4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3abf0`](#insn-00c3abf0) → `011588d0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00c3abf4`](#insn-00c3abf4) → [`00c3abfc`](#insn-00c3abfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3ac00`](#insn-00c3ac00) → `011588e0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00c3ac04`](#insn-00c3ac04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3abc4`](#insn-00c3abc4)

~~~json
{
  "source": "00c3abc4",
  "target": "011588e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011588e8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3abc8`](#insn-00c3abc8)

~~~json
{
  "source": "00c3abc8",
  "target": "00c3abec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3abd0`](#insn-00c3abd0)

~~~json
{
  "source": "00c3abd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3abdc`](#insn-00c3abdc)

~~~json
{
  "source": "00c3abdc",
  "target": "011588f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011588f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3abe0`](#insn-00c3abe0)

~~~json
{
  "source": "00c3abe0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3abe4`](#insn-00c3abe4)

~~~json
{
  "source": "00c3abe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3abf0`](#insn-00c3abf0)

~~~json
{
  "source": "00c3abf0",
  "target": "011588d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011588d0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3abf4`](#insn-00c3abf4)

~~~json
{
  "source": "00c3abf4",
  "target": "00c3abfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3ac00`](#insn-00c3ac00)

~~~json
{
  "source": "00c3ac00",
  "target": "011588e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011588e0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c3ac04`](#insn-00c3ac04)

~~~json
{
  "source": "00c3ac04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

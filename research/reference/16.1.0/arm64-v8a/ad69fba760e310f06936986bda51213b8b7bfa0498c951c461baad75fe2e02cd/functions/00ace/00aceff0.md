# 00aceff0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00acbc90`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbc90.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0004.md#compare-2ae35f4a114814eaa758d5364c73294e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aceff0",
  "name": "FUN_00aceff0",
  "size": 144,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b65751b9d17aad320d0db21fdcfbbad46da07436a17b9cdbc579d3bc7f3d29d9",
  "source_text_sha256": "b65751b9d17aad320d0db21fdcfbbad46da07436a17b9cdbc579d3bc7f3d29d9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aceff0",
        "00acf07f"
      ]
    ],
    "bytes_sha256": "19fcdc9aa26a3da6dd1fd520817b90774ead9e81811d9fdf791c1da243d2c9dc",
    "instruction_count": 36,
    "instruction_bytes": 144,
    "body_bytes": 144,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078c478](../0078c/0078c478.md)
- [00833398](../00833/00833398.md)
- [00902b74](../00902/00902b74.md)
- [00a42a7c](../00a42/00a42a7c.md)
- [00ac50c0](../00ac5/00ac50c0.md)

## 呼び出し先

- [00469e00](../00469/00469e00.md)
- [0046a0cc](../0046a/0046a0cc.md)
- [0046a4f4](../0046a/0046a4f4.md)
- [0046ef64](../0046e/0046ef64.md)
- [0046f024](../0046f/0046f024.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 512 bytes

~~~c

void FUN_00aceff0(long param_1)

{
  int iVar1;
  undefined4 uVar2;
  undefined4 uVar3;
  undefined8 uVar4;
  long lVar5;
  
  if (*(char *)(param_1 + 0x94) != '\0') {
    uVar4 = FUN_00469e00();
    FUN_0046a0cc(uVar4,0,0,0,*(int *)(param_1 + 0x90) * 0x14);
    lVar5 = FUN_00854db4();
    iVar1 = *(int *)((long)&DWORD_0035def8 + lVar5);
    FUN_00854db4();
    uVar2 = FUN_0046ef64();
    FUN_00854db4();
    uVar3 = FUN_0046f024();
    FUN_0046a4f4(uVar4,0,-iVar1,uVar2,uVar3);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aceff0"></a> `00aceff0` | `08 50 42 39` | ldrb w8,[x0, #0x94] | `FALL_THROUGH`
<a id="insn-00aceff4"></a> `00aceff4` | `48 04 00 34` | cbz w8,0x00acf07c | `CONDITIONAL_JUMP`
<a id="insn-00aceff8"></a> `00aceff8` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00aceffc"></a> `00aceffc` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acf000"></a> `00acf000` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acf004"></a> `00acf004` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acf008"></a> `00acf008` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acf00c"></a> `00acf00c` | `7d 6b e6 97` | bl 0x00469e00 | `UNCONDITIONAL_CALL`
<a id="insn-00acf010"></a> `00acf010` | `68 92 40 b9` | ldr w8,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00acf014"></a> `00acf014` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acf018"></a> `00acf018` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00acf01c"></a> `00acf01c` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00acf020"></a> `00acf020` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acf024"></a> `00acf024` | `08 09 08 0b` | add w8,w8,w8, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00acf028"></a> `00acf028` | `04 75 1e 53` | lsl w4,w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acf02c"></a> `00acf02c` | `28 6c e6 97` | bl 0x0046a0cc | `UNCONDITIONAL_CALL`
<a id="insn-00acf030"></a> `00acf030` | `61 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acf034"></a> `00acf034` | `08 df 9b 52` | mov w8,#0xdef8 | `FALL_THROUGH`
<a id="insn-00acf038"></a> `00acf038` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00acf03c"></a> `00acf03c` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00acf040"></a> `00acf040` | `f4 03 08 4b` | neg w20,w8 | `FALL_THROUGH`
<a id="insn-00acf044"></a> `00acf044` | `5c 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acf048"></a> `00acf048` | `c7 7f e6 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-00acf04c"></a> `00acf04c` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00acf050"></a> `00acf050` | `59 17 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acf054"></a> `00acf054` | `f4 7f e6 97` | bl 0x0046f024 | `UNCONDITIONAL_CALL`
<a id="insn-00acf058"></a> `00acf058` | `e4 03 00 2a` | mov w4,w0 | `FALL_THROUGH`
<a id="insn-00acf05c"></a> `00acf05c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acf060"></a> `00acf060` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00acf064"></a> `00acf064` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00acf068"></a> `00acf068` | `e3 03 15 2a` | mov w3,w21 | `FALL_THROUGH`
<a id="insn-00acf06c"></a> `00acf06c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acf070"></a> `00acf070` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acf074"></a> `00acf074` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00acf078"></a> `00acf078` | `1f 6d e6 17` | b 0x0046a4f4 | `CALL_TERMINATOR`
<a id="insn-00acf07c"></a> `00acf07c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aceff0`](#insn-00aceff0) 範囲 `[['00aceff0', '00aceff7']]`
  - `CONDITIONAL_JUMP` [`00aceff4`](#insn-00aceff4) → [`00acf07c`](#insn-00acf07c)
  - `FALL_THROUGH` [`00aceff4`](#insn-00aceff4) → [`00aceff8`](#insn-00aceff8)
- ブロック [`00aceff8`](#insn-00aceff8) 範囲 `[['00aceff8', '00acf07b']]`
- ブロック [`00acf07c`](#insn-00acf07c) 範囲 `[['00acf07c', '00acf07f']]`

## 命令位置別の参照

- [`00aceff4`](#insn-00aceff4) → [`00acf07c`](#insn-00acf07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceff8`](#insn-00aceff8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aceffc`](#insn-00aceffc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf000`](#insn-00acf000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf00c`](#insn-00acf00c) → [`00469e00`](../00469/00469e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00469e00` · 推定シンボル `None` · 推定型 `None`
- [`00acf02c`](#insn-00acf02c) → [`0046a0cc`](../0046a/0046a0cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a0cc` · 推定シンボル `None` · 推定型 `None`
- [`00acf030`](#insn-00acf030) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acf03c`](#insn-00acf03c) → `0035def8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00acf044`](#insn-00acf044) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acf048`](#insn-00acf048) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`00acf050`](#insn-00acf050) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acf054`](#insn-00acf054) → [`0046f024`](../0046f/0046f024.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046f024` · 推定シンボル `None` · 推定型 `None`
- [`00acf06c`](#insn-00acf06c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf070`](#insn-00acf070) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf074`](#insn-00acf074) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf078`](#insn-00acf078) → [`0046a4f4`](../0046a/0046a4f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046a4f4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aceff4`](#insn-00aceff4)

~~~json
{
  "source": "00aceff4",
  "target": "00acf07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceff8`](#insn-00aceff8)

~~~json
{
  "source": "00aceff8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aceffc`](#insn-00aceffc)

~~~json
{
  "source": "00aceffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf000`](#insn-00acf000)

~~~json
{
  "source": "00acf000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf00c`](#insn-00acf00c)

~~~json
{
  "source": "00acf00c",
  "target": "00469e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf02c`](#insn-00acf02c)

~~~json
{
  "source": "00acf02c",
  "target": "0046a0cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf030`](#insn-00acf030)

~~~json
{
  "source": "00acf030",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf03c`](#insn-00acf03c)

~~~json
{
  "source": "00acf03c",
  "target": "0035def8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035def8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "788f0100",
  "capture_start": "0035def8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00acf044`](#insn-00acf044)

~~~json
{
  "source": "00acf044",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf048`](#insn-00acf048)

~~~json
{
  "source": "00acf048",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf050`](#insn-00acf050)

~~~json
{
  "source": "00acf050",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf054`](#insn-00acf054)

~~~json
{
  "source": "00acf054",
  "target": "0046f024",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf06c`](#insn-00acf06c)

~~~json
{
  "source": "00acf06c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf070`](#insn-00acf070)

~~~json
{
  "source": "00acf070",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf074`](#insn-00acf074)

~~~json
{
  "source": "00acf074",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf078`](#insn-00acf078)

~~~json
{
  "source": "00acf078",
  "target": "0046a4f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~

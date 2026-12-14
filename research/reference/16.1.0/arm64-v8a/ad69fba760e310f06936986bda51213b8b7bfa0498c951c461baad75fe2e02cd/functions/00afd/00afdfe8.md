# 00afdfe8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-dae9a0f02e50f9baa0e0765244b4c1ac)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afdfe8",
  "name": "FUN_00afdfe8",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6e32071999e26f337cc28370b5e1cbfc12a2bc7cdcf2c476812b1172f100765c",
  "source_text_sha256": "6e32071999e26f337cc28370b5e1cbfc12a2bc7cdcf2c476812b1172f100765c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afdfe8",
        "00afe057"
      ]
    ],
    "bytes_sha256": "6897323ba7bcef4a9d89b21d80ab0c58531f1e822a0fa245aae5ed1c333f91e2",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00710fe8](../00710/00710fe8.md)
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afdfe8(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c080) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afdfe8"></a> `00afdfe8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afdfec"></a> `00afdfec` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afdff0"></a> `00afdff0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afdff4"></a> `00afdff4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afdff8"></a> `00afdff8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afdffc"></a> `00afdffc` | `6e 5b f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afe000"></a> `00afe000` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afe004"></a> `00afe004` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afe008"></a> `00afe008` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afe00c"></a> `00afe00c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afe010"></a> `00afe010` | `8a ae eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afe014"></a> `00afe014` | `60 00 00 37` | tbnz w0,#0x0,0x00afe020 | `CONDITIONAL_JUMP`
<a id="insn-00afe018"></a> `00afe018` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afe01c"></a> `00afe01c` | `0c 00 00 14` | b 0x00afe04c | `UNCONDITIONAL_JUMP`
<a id="insn-00afe020"></a> `00afe020` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afe024"></a> `00afe024` | `64 5b f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afe028"></a> `00afe028` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afe02c"></a> `00afe02c` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afe030"></a> `00afe030` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afe034"></a> `00afe034` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afe038"></a> `00afe038` | `09 10 98 52` | mov w9,#0xc080 | `FALL_THROUGH`
<a id="insn-00afe03c"></a> `00afe03c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afe040"></a> `00afe040` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afe044"></a> `00afe044` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afe048"></a> `00afe048` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afe04c"></a> `00afe04c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afe050"></a> `00afe050` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afe054"></a> `00afe054` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afdfe8`](#insn-00afdfe8) 範囲 `[['00afdfe8', '00afe017']]`
  - `CONDITIONAL_JUMP` [`00afe014`](#insn-00afe014) → [`00afe020`](#insn-00afe020)
  - `FALL_THROUGH` [`00afe014`](#insn-00afe014) → [`00afe018`](#insn-00afe018)
- ブロック [`00afe018`](#insn-00afe018) 範囲 `[['00afe018', '00afe01f']]`
  - `UNCONDITIONAL_JUMP` [`00afe01c`](#insn-00afe01c) → [`00afe04c`](#insn-00afe04c)
- ブロック [`00afe020`](#insn-00afe020) 範囲 `[['00afe020', '00afe04b']]`
  - `FALL_THROUGH` [`00afe048`](#insn-00afe048) → [`00afe04c`](#insn-00afe04c)
- ブロック [`00afe04c`](#insn-00afe04c) 範囲 `[['00afe04c', '00afe057']]`

## 命令位置別の参照

- [`00afdfe8`](#insn-00afdfe8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdfec`](#insn-00afdfec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afdffc`](#insn-00afdffc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afe010`](#insn-00afe010) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afe014`](#insn-00afe014) → [`00afe020`](#insn-00afe020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afe01c`](#insn-00afe01c) → [`00afe04c`](#insn-00afe04c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afe024`](#insn-00afe024) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afe04c`](#insn-00afe04c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afe050`](#insn-00afe050) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afdfe8`](#insn-00afdfe8)

~~~json
{
  "source": "00afdfe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdfec`](#insn-00afdfec)

~~~json
{
  "source": "00afdfec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afdffc`](#insn-00afdffc)

~~~json
{
  "source": "00afdffc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afe010`](#insn-00afe010)

~~~json
{
  "source": "00afe010",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afe014`](#insn-00afe014)

~~~json
{
  "source": "00afe014",
  "target": "00afe020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afe01c`](#insn-00afe01c)

~~~json
{
  "source": "00afe01c",
  "target": "00afe04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afe024`](#insn-00afe024)

~~~json
{
  "source": "00afe024",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afe04c`](#insn-00afe04c)

~~~json
{
  "source": "00afe04c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afe050`](#insn-00afe050)

~~~json
{
  "source": "00afe050",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

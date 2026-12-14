# 00afefe8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-63c9b0eeb3267d7c4c90505bf9ba9672)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afefe8",
  "name": "FUN_00afefe8",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6be4ff8ca79798993baf04056e1f25f429ed213cabf5fc97941e7e44334cc311",
  "source_text_sha256": "6be4ff8ca79798993baf04056e1f25f429ed213cabf5fc97941e7e44334cc311",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afefe8",
        "00aff04f"
      ]
    ],
    "bytes_sha256": "3e544b091743c96496d0f48123f1bee360915048795af470eba4f36fcc405230",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1164 bytes

~~~c

undefined4 FUN_00afefe8(int param_1,int param_2)

{
  undefined4 uVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    uVar1 = 0;
  }
  else {
    lVar2 = FUN_00854db4();
    uVar1 = *(undefined4 *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c304);
  }
                    /* try { // try from 00aff048 to 00bff0e3 has its CatchHandler @ 00aff048
                       catch() { ... } // from try @ 00aff048 with catch @ 00aff048
                       catch() { ... } // from try @ 00aff0fc with catch @ 00aff048
                       catch() { ... } // from try @ 00aff1bc with catch @ 00aff048
                       catch() { ... } // from try @ 00aff280 with catch @ 00aff048
                       catch() { ... } // from try @ 00aff41c with catch @ 00aff048
                       catch() { ... } // from try @ 00aff46c with catch @ 00aff048
                       catch() { ... } // from try @ 00aff518 with catch @ 00aff048
                       catch() { ... } // from try @ 00aff5fc with catch @ 00aff048 */
  return uVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afefe8"></a> `00afefe8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afefec"></a> `00afefec` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afeff0"></a> `00afeff0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afeff4"></a> `00afeff4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afeff8"></a> `00afeff8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afeffc"></a> `00afeffc` | `6e 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff000"></a> `00aff000` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00aff004"></a> `00aff004` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00aff008"></a> `00aff008` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff00c"></a> `00aff00c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00aff010"></a> `00aff010` | `8a aa eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00aff014"></a> `00aff014` | `60 00 00 37` | tbnz w0,#0x0,0x00aff020 | `CONDITIONAL_JUMP`
<a id="insn-00aff018"></a> `00aff018` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00aff01c"></a> `00aff01c` | `0a 00 00 14` | b 0x00aff044 | `UNCONDITIONAL_JUMP`
<a id="insn-00aff020"></a> `00aff020` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00aff024"></a> `00aff024` | `64 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff028"></a> `00aff028` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00aff02c"></a> `00aff02c` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00aff030"></a> `00aff030` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff034"></a> `00aff034` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00aff038"></a> `00aff038` | `89 60 98 52` | mov w9,#0xc304 | `FALL_THROUGH`
<a id="insn-00aff03c"></a> `00aff03c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00aff040"></a> `00aff040` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aff044"></a> `00aff044` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff048"></a> `00aff048` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aff04c"></a> `00aff04c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afefe8`](#insn-00afefe8) 範囲 `[['00afefe8', '00aff017']]`
  - `CONDITIONAL_JUMP` [`00aff014`](#insn-00aff014) → [`00aff020`](#insn-00aff020)
  - `FALL_THROUGH` [`00aff014`](#insn-00aff014) → [`00aff018`](#insn-00aff018)
- ブロック [`00aff018`](#insn-00aff018) 範囲 `[['00aff018', '00aff01f']]`
  - `UNCONDITIONAL_JUMP` [`00aff01c`](#insn-00aff01c) → [`00aff044`](#insn-00aff044)
- ブロック [`00aff020`](#insn-00aff020) 範囲 `[['00aff020', '00aff043']]`
  - `FALL_THROUGH` [`00aff040`](#insn-00aff040) → [`00aff044`](#insn-00aff044)
- ブロック [`00aff044`](#insn-00aff044) 範囲 `[['00aff044', '00aff047']]`
  - `FALL_THROUGH` [`00aff044`](#insn-00aff044) → [`00aff048`](#insn-00aff048)
- ブロック [`00aff048`](#insn-00aff048) 範囲 `[['00aff048', '00aff04f']]`

## 命令位置別の参照

- [`00afefe8`](#insn-00afefe8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afefec`](#insn-00afefec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeffc`](#insn-00afeffc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff010`](#insn-00aff010) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00aff014`](#insn-00aff014) → [`00aff020`](#insn-00aff020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff01c`](#insn-00aff01c) → [`00aff044`](#insn-00aff044) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff024`](#insn-00aff024) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff044`](#insn-00aff044) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff048`](#insn-00aff048) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afefe8`](#insn-00afefe8)

~~~json
{
  "source": "00afefe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afefec`](#insn-00afefec)

~~~json
{
  "source": "00afefec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeffc`](#insn-00afeffc)

~~~json
{
  "source": "00afeffc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff010`](#insn-00aff010)

~~~json
{
  "source": "00aff010",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff014`](#insn-00aff014)

~~~json
{
  "source": "00aff014",
  "target": "00aff020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff01c`](#insn-00aff01c)

~~~json
{
  "source": "00aff01c",
  "target": "00aff044",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff024`](#insn-00aff024)

~~~json
{
  "source": "00aff024",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff044`](#insn-00aff044)

~~~json
{
  "source": "00aff044",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff048`](#insn-00aff048)

~~~json
{
  "source": "00aff048",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

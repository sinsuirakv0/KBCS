# 00afb2fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-aa73a830a56a530f18e94ba6250afee7)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afb2fc",
  "name": "FUN_00afb2fc",
  "size": 124,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "655333c7907ef068dc398cb83fd80e50de1068c649db67637569904c6a27d499",
  "source_text_sha256": "655333c7907ef068dc398cb83fd80e50de1068c649db67637569904c6a27d499",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afb2fc",
        "00afb377"
      ]
    ],
    "bytes_sha256": "e0b22e1d5d8961705cf2b25582a11a0566579916a915117f49f5da23cda419a1",
    "instruction_count": 31,
    "instruction_bytes": 124,
    "body_bytes": 124,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 427 bytes

~~~c

void FUN_00afb2fc(int param_1,int param_2,uint param_3)

{
  long lVar1;
  ulong uVar2;
  
  lVar1 = FUN_00854db4();
  uVar2 = FUN_005e9a38(lVar1 + (long)param_1 * 0x1f0 + 0x2770);
  lVar1 = FUN_00854db4();
  lVar1 = lVar1 + 0x8bfc0 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400;
  if ((uVar2 & 1) == 0) {
    *(uint *)(lVar1 + 0xac) = param_3 & 1;
  }
  else {
    *(uint *)(lVar1 + 0x128) = param_3 & 1;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afb2fc"></a> `00afb2fc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afb300"></a> `00afb300` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb304"></a> `00afb304` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afb308"></a> `00afb308` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afb30c"></a> `00afb30c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afb310"></a> `00afb310` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afb314"></a> `00afb314` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afb318"></a> `00afb318` | `a7 66 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afb31c"></a> `00afb31c` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afb320"></a> `00afb320` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afb324"></a> `00afb324` | `b6 7e 40 93` | sxtw x22,w21 | `FALL_THROUGH`
<a id="insn-00afb328"></a> `00afb328` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb32c"></a> `00afb32c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afb330"></a> `00afb330` | `c2 b9 eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afb334"></a> `00afb334` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afb338"></a> `00afb338` | `73 02 00 12` | and w19,w19,#0x1 | `FALL_THROUGH`
<a id="insn-00afb33c"></a> `00afb33c` | `9e 66 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afb340"></a> `00afb340` | `09 2c 42 91` | add x9,x0,#0x8b, LSL #12 | `FALL_THROUGH`
<a id="insn-00afb344"></a> `00afb344` | `0a 80 99 52` | mov w10,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afb348"></a> `00afb348` | `88 7e 40 93` | sxtw x8,w20 | `FALL_THROUGH`
<a id="insn-00afb34c"></a> `00afb34c` | `29 01 3f 91` | add x9,x9,#0xfc0 | `FALL_THROUGH`
<a id="insn-00afb350"></a> `00afb350` | `c9 26 2a 9b` | smaddl x9,w22,w10,x9 | `FALL_THROUGH`
<a id="insn-00afb354"></a> `00afb354` | `28 29 08 8b` | add x8,x9,x8, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afb358"></a> `00afb358` | `75 00 00 37` | tbnz w21,#0x0,0x00afb364 | `CONDITIONAL_JUMP`
<a id="insn-00afb35c"></a> `00afb35c` | `13 ad 00 b9` | str w19,[x8, #0xac] | `FALL_THROUGH`
<a id="insn-00afb360"></a> `00afb360` | `02 00 00 14` | b 0x00afb368 | `UNCONDITIONAL_JUMP`
<a id="insn-00afb364"></a> `00afb364` | `13 29 01 b9` | str w19,[x8, #0x128] | `FALL_THROUGH`
<a id="insn-00afb368"></a> `00afb368` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afb36c"></a> `00afb36c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb370"></a> `00afb370` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afb374"></a> `00afb374` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afb2fc`](#insn-00afb2fc) 範囲 `[['00afb2fc', '00afb35b']]`
  - `CONDITIONAL_JUMP` [`00afb358`](#insn-00afb358) → [`00afb364`](#insn-00afb364)
  - `FALL_THROUGH` [`00afb358`](#insn-00afb358) → [`00afb35c`](#insn-00afb35c)
- ブロック [`00afb35c`](#insn-00afb35c) 範囲 `[['00afb35c', '00afb363']]`
  - `UNCONDITIONAL_JUMP` [`00afb360`](#insn-00afb360) → [`00afb368`](#insn-00afb368)
- ブロック [`00afb364`](#insn-00afb364) 範囲 `[['00afb364', '00afb367']]`
  - `FALL_THROUGH` [`00afb364`](#insn-00afb364) → [`00afb368`](#insn-00afb368)
- ブロック [`00afb368`](#insn-00afb368) 範囲 `[['00afb368', '00afb377']]`

## 命令位置別の参照

- [`00afb2fc`](#insn-00afb2fc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb300`](#insn-00afb300) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb304`](#insn-00afb304) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb318`](#insn-00afb318) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afb330`](#insn-00afb330) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afb33c`](#insn-00afb33c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afb358`](#insn-00afb358) → [`00afb364`](#insn-00afb364) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb360`](#insn-00afb360) → [`00afb368`](#insn-00afb368) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb368`](#insn-00afb368) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb36c`](#insn-00afb36c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb370`](#insn-00afb370) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afb2fc`](#insn-00afb2fc)

~~~json
{
  "source": "00afb2fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb300`](#insn-00afb300)

~~~json
{
  "source": "00afb300",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb304`](#insn-00afb304)

~~~json
{
  "source": "00afb304",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb318`](#insn-00afb318)

~~~json
{
  "source": "00afb318",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb330`](#insn-00afb330)

~~~json
{
  "source": "00afb330",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb33c`](#insn-00afb33c)

~~~json
{
  "source": "00afb33c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb358`](#insn-00afb358)

~~~json
{
  "source": "00afb358",
  "target": "00afb364",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb360`](#insn-00afb360)

~~~json
{
  "source": "00afb360",
  "target": "00afb368",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb368`](#insn-00afb368)

~~~json
{
  "source": "00afb368",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb36c`](#insn-00afb36c)

~~~json
{
  "source": "00afb36c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb370`](#insn-00afb370)

~~~json
{
  "source": "00afb370",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afadac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-3b56fc50c45bf667824f9d91dc3e2599)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afadac",
  "name": "FUN_00afadac",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "504629acb6f625bb33045b437ae71cf661769e963c3cecb61ce307ececf25081",
  "source_text_sha256": "504629acb6f625bb33045b437ae71cf661769e963c3cecb61ce307ececf25081",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afadac",
        "00afae1b"
      ]
    ],
    "bytes_sha256": "21aa5deb5eeaaa87e54da7263e2115236ebec0f4a6bae0f4de9e85cc8827b1b9",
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
- [00712668](../00712/00712668.md)
- [00713fec](../00713/00713fec.md)
- [00719344](../00719/00719344.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afadac(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c074) != 0;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afadac"></a> `00afadac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afadb0"></a> `00afadb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afadb4"></a> `00afadb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afadb8"></a> `00afadb8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afadbc"></a> `00afadbc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afadc0"></a> `00afadc0` | `fd 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afadc4"></a> `00afadc4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afadc8"></a> `00afadc8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afadcc"></a> `00afadcc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afadd0"></a> `00afadd0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afadd4"></a> `00afadd4` | `19 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afadd8"></a> `00afadd8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afae0c | `CONDITIONAL_JUMP`
<a id="insn-00afaddc"></a> `00afaddc` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afade0"></a> `00afade0` | `f5 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afade4"></a> `00afade4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afade8"></a> `00afade8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afadec"></a> `00afadec` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afadf0"></a> `00afadf0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afadf4"></a> `00afadf4` | `89 0e 98 52` | mov w9,#0xc074 | `FALL_THROUGH`
<a id="insn-00afadf8"></a> `00afadf8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afadfc"></a> `00afadfc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afae00"></a> `00afae00` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afae04"></a> `00afae04` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afae08"></a> `00afae08` | `02 00 00 14` | b 0x00afae10 | `UNCONDITIONAL_JUMP`
<a id="insn-00afae0c"></a> `00afae0c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afae10"></a> `00afae10` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afae14"></a> `00afae14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afae18"></a> `00afae18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afadac`](#insn-00afadac) 範囲 `[['00afadac', '00afaddb']]`
  - `CONDITIONAL_JUMP` [`00afadd8`](#insn-00afadd8) → [`00afae0c`](#insn-00afae0c)
  - `FALL_THROUGH` [`00afadd8`](#insn-00afadd8) → [`00afaddc`](#insn-00afaddc)
- ブロック [`00afaddc`](#insn-00afaddc) 範囲 `[['00afaddc', '00afae0b']]`
  - `UNCONDITIONAL_JUMP` [`00afae08`](#insn-00afae08) → [`00afae10`](#insn-00afae10)
- ブロック [`00afae0c`](#insn-00afae0c) 範囲 `[['00afae0c', '00afae0f']]`
  - `FALL_THROUGH` [`00afae0c`](#insn-00afae0c) → [`00afae10`](#insn-00afae10)
- ブロック [`00afae10`](#insn-00afae10) 範囲 `[['00afae10', '00afae1b']]`

## 命令位置別の参照

- [`00afadac`](#insn-00afadac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afadb0`](#insn-00afadb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afadc0`](#insn-00afadc0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afadd4`](#insn-00afadd4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afadd8`](#insn-00afadd8) → [`00afae0c`](#insn-00afae0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afade0`](#insn-00afade0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afae08`](#insn-00afae08) → [`00afae10`](#insn-00afae10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae10`](#insn-00afae10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae14`](#insn-00afae14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afadac`](#insn-00afadac)

~~~json
{
  "source": "00afadac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afadb0`](#insn-00afadb0)

~~~json
{
  "source": "00afadb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afadc0`](#insn-00afadc0)

~~~json
{
  "source": "00afadc0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afadd4`](#insn-00afadd4)

~~~json
{
  "source": "00afadd4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afadd8`](#insn-00afadd8)

~~~json
{
  "source": "00afadd8",
  "target": "00afae0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afade0`](#insn-00afade0)

~~~json
{
  "source": "00afade0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afae08`](#insn-00afae08)

~~~json
{
  "source": "00afae08",
  "target": "00afae10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae10`](#insn-00afae10)

~~~json
{
  "source": "00afae10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae14`](#insn-00afae14)

~~~json
{
  "source": "00afae14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

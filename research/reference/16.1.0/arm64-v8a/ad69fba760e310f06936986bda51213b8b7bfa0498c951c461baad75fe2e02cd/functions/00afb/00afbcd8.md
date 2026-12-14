# 00afbcd8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-6ce7a37318053e279ee2ccd0adf3b14b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbcd8",
  "name": "FUN_00afbcd8",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cf8acfb209e93ef712f5fcc3ffb0619a6a17b295ce91bb9a8f2490be260d2709",
  "source_text_sha256": "cf8acfb209e93ef712f5fcc3ffb0619a6a17b295ce91bb9a8f2490be260d2709",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbcd8",
        "00afbd47"
      ]
    ],
    "bytes_sha256": "fc3177f7d54450e5dc580e9be72c0ac0bc3aac3147e652db2caf61633a1c9153",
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

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afbcd8(int param_1,int param_2)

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
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c0a8) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbcd8"></a> `00afbcd8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afbcdc"></a> `00afbcdc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbce0"></a> `00afbce0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbce4"></a> `00afbce4` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbce8"></a> `00afbce8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbcec"></a> `00afbcec` | `32 64 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbcf0"></a> `00afbcf0` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afbcf4"></a> `00afbcf4` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afbcf8"></a> `00afbcf8` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbcfc"></a> `00afbcfc` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afbd00"></a> `00afbd00` | `4e b7 eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afbd04"></a> `00afbd04` | `60 00 00 37` | tbnz w0,#0x0,0x00afbd10 | `CONDITIONAL_JUMP`
<a id="insn-00afbd08"></a> `00afbd08` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afbd0c"></a> `00afbd0c` | `0c 00 00 14` | b 0x00afbd3c | `UNCONDITIONAL_JUMP`
<a id="insn-00afbd10"></a> `00afbd10` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afbd14"></a> `00afbd14` | `28 64 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbd18"></a> `00afbd18` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbd1c"></a> `00afbd1c` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afbd20"></a> `00afbd20` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbd24"></a> `00afbd24` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbd28"></a> `00afbd28` | `09 15 98 52` | mov w9,#0xc0a8 | `FALL_THROUGH`
<a id="insn-00afbd2c"></a> `00afbd2c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbd30"></a> `00afbd30` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbd34"></a> `00afbd34` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbd38"></a> `00afbd38` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afbd3c"></a> `00afbd3c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbd40"></a> `00afbd40` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afbd44"></a> `00afbd44` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbcd8`](#insn-00afbcd8) 範囲 `[['00afbcd8', '00afbd07']]`
  - `CONDITIONAL_JUMP` [`00afbd04`](#insn-00afbd04) → [`00afbd10`](#insn-00afbd10)
  - `FALL_THROUGH` [`00afbd04`](#insn-00afbd04) → [`00afbd08`](#insn-00afbd08)
- ブロック [`00afbd08`](#insn-00afbd08) 範囲 `[['00afbd08', '00afbd0f']]`
  - `UNCONDITIONAL_JUMP` [`00afbd0c`](#insn-00afbd0c) → [`00afbd3c`](#insn-00afbd3c)
- ブロック [`00afbd10`](#insn-00afbd10) 範囲 `[['00afbd10', '00afbd3b']]`
  - `FALL_THROUGH` [`00afbd38`](#insn-00afbd38) → [`00afbd3c`](#insn-00afbd3c)
- ブロック [`00afbd3c`](#insn-00afbd3c) 範囲 `[['00afbd3c', '00afbd47']]`

## 命令位置別の参照

- [`00afbcd8`](#insn-00afbcd8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbcdc`](#insn-00afbcdc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbcec`](#insn-00afbcec) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbd00`](#insn-00afbd00) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afbd04`](#insn-00afbd04) → [`00afbd10`](#insn-00afbd10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd0c`](#insn-00afbd0c) → [`00afbd3c`](#insn-00afbd3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd14`](#insn-00afbd14) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbd3c`](#insn-00afbd3c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbd40`](#insn-00afbd40) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbcd8`](#insn-00afbcd8)

~~~json
{
  "source": "00afbcd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbcdc`](#insn-00afbcdc)

~~~json
{
  "source": "00afbcdc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbcec`](#insn-00afbcec)

~~~json
{
  "source": "00afbcec",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbd00`](#insn-00afbd00)

~~~json
{
  "source": "00afbd00",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbd04`](#insn-00afbd04)

~~~json
{
  "source": "00afbd04",
  "target": "00afbd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd0c`](#insn-00afbd0c)

~~~json
{
  "source": "00afbd0c",
  "target": "00afbd3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd14`](#insn-00afbd14)

~~~json
{
  "source": "00afbd14",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbd3c`](#insn-00afbd3c)

~~~json
{
  "source": "00afbd3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbd40`](#insn-00afbd40)

~~~json
{
  "source": "00afbd40",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afbbf8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-90f7f5e025c82cb5bfb2af5ff9497c26)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbbf8",
  "name": "FUN_00afbbf8",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a46d8de773e6ad9e64a40cdac3e1eb5387653b2facb42e42cccaf59ea5b02aa2",
  "source_text_sha256": "a46d8de773e6ad9e64a40cdac3e1eb5387653b2facb42e42cccaf59ea5b02aa2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbbf8",
        "00afbc67"
      ]
    ],
    "bytes_sha256": "416fa46cb28f378da33992f0c976911b6bf002cfc4b652c53db695b357e5e6f5",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00702fd4](../00702/00702fd4.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afbbf8(int param_1,int param_2)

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
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c0a4) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbbf8"></a> `00afbbf8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afbbfc"></a> `00afbbfc` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbc00"></a> `00afbc00` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbc04"></a> `00afbc04` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbc08"></a> `00afbc08` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbc0c"></a> `00afbc0c` | `6a 64 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbc10"></a> `00afbc10` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afbc14"></a> `00afbc14` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afbc18"></a> `00afbc18` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbc1c"></a> `00afbc1c` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afbc20"></a> `00afbc20` | `86 b7 eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afbc24"></a> `00afbc24` | `60 00 00 37` | tbnz w0,#0x0,0x00afbc30 | `CONDITIONAL_JUMP`
<a id="insn-00afbc28"></a> `00afbc28` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afbc2c"></a> `00afbc2c` | `0c 00 00 14` | b 0x00afbc5c | `UNCONDITIONAL_JUMP`
<a id="insn-00afbc30"></a> `00afbc30` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afbc34"></a> `00afbc34` | `60 64 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbc38"></a> `00afbc38` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbc3c"></a> `00afbc3c` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afbc40"></a> `00afbc40` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbc44"></a> `00afbc44` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbc48"></a> `00afbc48` | `89 14 98 52` | mov w9,#0xc0a4 | `FALL_THROUGH`
<a id="insn-00afbc4c"></a> `00afbc4c` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbc50"></a> `00afbc50` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbc54"></a> `00afbc54` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afbc58"></a> `00afbc58` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afbc5c"></a> `00afbc5c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbc60"></a> `00afbc60` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afbc64"></a> `00afbc64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbbf8`](#insn-00afbbf8) 範囲 `[['00afbbf8', '00afbc27']]`
  - `CONDITIONAL_JUMP` [`00afbc24`](#insn-00afbc24) → [`00afbc30`](#insn-00afbc30)
  - `FALL_THROUGH` [`00afbc24`](#insn-00afbc24) → [`00afbc28`](#insn-00afbc28)
- ブロック [`00afbc28`](#insn-00afbc28) 範囲 `[['00afbc28', '00afbc2f']]`
  - `UNCONDITIONAL_JUMP` [`00afbc2c`](#insn-00afbc2c) → [`00afbc5c`](#insn-00afbc5c)
- ブロック [`00afbc30`](#insn-00afbc30) 範囲 `[['00afbc30', '00afbc5b']]`
  - `FALL_THROUGH` [`00afbc58`](#insn-00afbc58) → [`00afbc5c`](#insn-00afbc5c)
- ブロック [`00afbc5c`](#insn-00afbc5c) 範囲 `[['00afbc5c', '00afbc67']]`

## 命令位置別の参照

- [`00afbbf8`](#insn-00afbbf8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbbfc`](#insn-00afbbfc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbc0c`](#insn-00afbc0c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbc20`](#insn-00afbc20) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afbc24`](#insn-00afbc24) → [`00afbc30`](#insn-00afbc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbc2c`](#insn-00afbc2c) → [`00afbc5c`](#insn-00afbc5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbc34`](#insn-00afbc34) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbc5c`](#insn-00afbc5c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbc60`](#insn-00afbc60) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbbf8`](#insn-00afbbf8)

~~~json
{
  "source": "00afbbf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbbfc`](#insn-00afbbfc)

~~~json
{
  "source": "00afbbfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbc0c`](#insn-00afbc0c)

~~~json
{
  "source": "00afbc0c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbc20`](#insn-00afbc20)

~~~json
{
  "source": "00afbc20",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbc24`](#insn-00afbc24)

~~~json
{
  "source": "00afbc24",
  "target": "00afbc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbc2c`](#insn-00afbc2c)

~~~json
{
  "source": "00afbc2c",
  "target": "00afbc5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbc34`](#insn-00afbc34)

~~~json
{
  "source": "00afbc34",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbc5c`](#insn-00afbc5c)

~~~json
{
  "source": "00afbc5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbc60`](#insn-00afbc60)

~~~json
{
  "source": "00afbc60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

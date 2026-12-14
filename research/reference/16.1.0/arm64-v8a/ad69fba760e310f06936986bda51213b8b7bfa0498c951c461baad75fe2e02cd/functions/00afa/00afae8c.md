# 00afae8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-a747ad83a9e0b3001c291bfea926a9d1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afae8c",
  "name": "FUN_00afae8c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "66173036780ab8fb40bbba19817ce87aa25d7c4b5e86237323669099b6e2aa7e",
  "source_text_sha256": "66173036780ab8fb40bbba19817ce87aa25d7c4b5e86237323669099b6e2aa7e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afae8c",
        "00afaefb"
      ]
    ],
    "bytes_sha256": "4d09bdf31f32be6cdc3a8a05d56bca4a8ff617003d7f8a7c70eccf06daff6929",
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

bool FUN_00afae8c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c078) != 0;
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
<a id="insn-00afae8c"></a> `00afae8c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afae90"></a> `00afae90` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afae94"></a> `00afae94` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afae98"></a> `00afae98` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afae9c"></a> `00afae9c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afaea0"></a> `00afaea0` | `c5 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaea4"></a> `00afaea4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afaea8"></a> `00afaea8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afaeac"></a> `00afaeac` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaeb0"></a> `00afaeb0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afaeb4"></a> `00afaeb4` | `e1 ba eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afaeb8"></a> `00afaeb8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afaeec | `CONDITIONAL_JUMP`
<a id="insn-00afaebc"></a> `00afaebc` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afaec0"></a> `00afaec0` | `bd 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaec4"></a> `00afaec4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afaec8"></a> `00afaec8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afaecc"></a> `00afaecc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaed0"></a> `00afaed0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afaed4"></a> `00afaed4` | `09 0f 98 52` | mov w9,#0xc078 | `FALL_THROUGH`
<a id="insn-00afaed8"></a> `00afaed8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afaedc"></a> `00afaedc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afaee0"></a> `00afaee0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afaee4"></a> `00afaee4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afaee8"></a> `00afaee8` | `02 00 00 14` | b 0x00afaef0 | `UNCONDITIONAL_JUMP`
<a id="insn-00afaeec"></a> `00afaeec` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afaef0"></a> `00afaef0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaef4"></a> `00afaef4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afaef8"></a> `00afaef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afae8c`](#insn-00afae8c) 範囲 `[['00afae8c', '00afaebb']]`
  - `CONDITIONAL_JUMP` [`00afaeb8`](#insn-00afaeb8) → [`00afaeec`](#insn-00afaeec)
  - `FALL_THROUGH` [`00afaeb8`](#insn-00afaeb8) → [`00afaebc`](#insn-00afaebc)
- ブロック [`00afaebc`](#insn-00afaebc) 範囲 `[['00afaebc', '00afaeeb']]`
  - `UNCONDITIONAL_JUMP` [`00afaee8`](#insn-00afaee8) → [`00afaef0`](#insn-00afaef0)
- ブロック [`00afaeec`](#insn-00afaeec) 範囲 `[['00afaeec', '00afaeef']]`
  - `FALL_THROUGH` [`00afaeec`](#insn-00afaeec) → [`00afaef0`](#insn-00afaef0)
- ブロック [`00afaef0`](#insn-00afaef0) 範囲 `[['00afaef0', '00afaefb']]`

## 命令位置別の参照

- [`00afae8c`](#insn-00afae8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae90`](#insn-00afae90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaea0`](#insn-00afaea0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaeb4`](#insn-00afaeb4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afaeb8`](#insn-00afaeb8) → [`00afaeec`](#insn-00afaeec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaec0`](#insn-00afaec0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaee8`](#insn-00afaee8) → [`00afaef0`](#insn-00afaef0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaef0`](#insn-00afaef0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaef4`](#insn-00afaef4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afae8c`](#insn-00afae8c)

~~~json
{
  "source": "00afae8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae90`](#insn-00afae90)

~~~json
{
  "source": "00afae90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaea0`](#insn-00afaea0)

~~~json
{
  "source": "00afaea0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaeb4`](#insn-00afaeb4)

~~~json
{
  "source": "00afaeb4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaeb8`](#insn-00afaeb8)

~~~json
{
  "source": "00afaeb8",
  "target": "00afaeec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaec0`](#insn-00afaec0)

~~~json
{
  "source": "00afaec0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaee8`](#insn-00afaee8)

~~~json
{
  "source": "00afaee8",
  "target": "00afaef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaef0`](#insn-00afaef0)

~~~json
{
  "source": "00afaef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaef4`](#insn-00afaef4)

~~~json
{
  "source": "00afaef4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

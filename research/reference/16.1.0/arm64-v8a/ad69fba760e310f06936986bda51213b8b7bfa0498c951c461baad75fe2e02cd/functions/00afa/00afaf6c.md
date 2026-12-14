# 00afaf6c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-a300235deb53cb48c499f65a78631968)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaf6c",
  "name": "FUN_00afaf6c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a6b0cf74cf89293186b56c90970b44ebdaf4efcdcdbe9307ca508a7c9ab9ec51",
  "source_text_sha256": "a6b0cf74cf89293186b56c90970b44ebdaf4efcdcdbe9307ca508a7c9ab9ec51",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaf6c",
        "00afafdb"
      ]
    ],
    "bytes_sha256": "2c14e1c00f8e7e12c046c0029bffa77c10b93919380891e0c61fd602b594a2f3",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fdaa8](../005fd/005fdaa8.md)
- [005fdfa4](../005fd/005fdfa4.md)
- [00702fd4](../00702/00702fd4.md)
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

bool FUN_00afaf6c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c07c) != 0;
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
<a id="insn-00afaf6c"></a> `00afaf6c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afaf70"></a> `00afaf70` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaf74"></a> `00afaf74` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afaf78"></a> `00afaf78` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afaf7c"></a> `00afaf7c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afaf80"></a> `00afaf80` | `8d 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaf84"></a> `00afaf84` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afaf88"></a> `00afaf88` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afaf8c"></a> `00afaf8c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaf90"></a> `00afaf90` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afaf94"></a> `00afaf94` | `a9 ba eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afaf98"></a> `00afaf98` | `a0 01 00 37` | tbnz w0,#0x0,0x00afafcc | `CONDITIONAL_JUMP`
<a id="insn-00afaf9c"></a> `00afaf9c` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afafa0"></a> `00afafa0` | `85 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afafa4"></a> `00afafa4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afafa8"></a> `00afafa8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afafac"></a> `00afafac` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afafb0"></a> `00afafb0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afafb4"></a> `00afafb4` | `89 0f 98 52` | mov w9,#0xc07c | `FALL_THROUGH`
<a id="insn-00afafb8"></a> `00afafb8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afafbc"></a> `00afafbc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afafc0"></a> `00afafc0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afafc4"></a> `00afafc4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afafc8"></a> `00afafc8` | `02 00 00 14` | b 0x00afafd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00afafcc"></a> `00afafcc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afafd0"></a> `00afafd0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afafd4"></a> `00afafd4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afafd8"></a> `00afafd8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaf6c`](#insn-00afaf6c) 範囲 `[['00afaf6c', '00afaf9b']]`
  - `CONDITIONAL_JUMP` [`00afaf98`](#insn-00afaf98) → [`00afafcc`](#insn-00afafcc)
  - `FALL_THROUGH` [`00afaf98`](#insn-00afaf98) → [`00afaf9c`](#insn-00afaf9c)
- ブロック [`00afaf9c`](#insn-00afaf9c) 範囲 `[['00afaf9c', '00afafcb']]`
  - `UNCONDITIONAL_JUMP` [`00afafc8`](#insn-00afafc8) → [`00afafd0`](#insn-00afafd0)
- ブロック [`00afafcc`](#insn-00afafcc) 範囲 `[['00afafcc', '00afafcf']]`
  - `FALL_THROUGH` [`00afafcc`](#insn-00afafcc) → [`00afafd0`](#insn-00afafd0)
- ブロック [`00afafd0`](#insn-00afafd0) 範囲 `[['00afafd0', '00afafdb']]`

## 命令位置別の参照

- [`00afaf6c`](#insn-00afaf6c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf70`](#insn-00afaf70) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf80`](#insn-00afaf80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaf94`](#insn-00afaf94) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afaf98`](#insn-00afaf98) → [`00afafcc`](#insn-00afafcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afafa0`](#insn-00afafa0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afafc8`](#insn-00afafc8) → [`00afafd0`](#insn-00afafd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afafd0`](#insn-00afafd0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afafd4`](#insn-00afafd4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaf6c`](#insn-00afaf6c)

~~~json
{
  "source": "00afaf6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf70`](#insn-00afaf70)

~~~json
{
  "source": "00afaf70",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf80`](#insn-00afaf80)

~~~json
{
  "source": "00afaf80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaf94`](#insn-00afaf94)

~~~json
{
  "source": "00afaf94",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaf98`](#insn-00afaf98)

~~~json
{
  "source": "00afaf98",
  "target": "00afafcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afafa0`](#insn-00afafa0)

~~~json
{
  "source": "00afafa0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afafc8`](#insn-00afafc8)

~~~json
{
  "source": "00afafc8",
  "target": "00afafd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afafd0`](#insn-00afafd0)

~~~json
{
  "source": "00afafd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afafd4`](#insn-00afafd4)

~~~json
{
  "source": "00afafd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

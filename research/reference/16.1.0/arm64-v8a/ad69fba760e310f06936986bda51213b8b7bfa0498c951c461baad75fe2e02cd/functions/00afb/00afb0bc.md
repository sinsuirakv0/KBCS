# 00afb0bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-a8a8827d16524064ab908cb6ebe97e62)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afb0bc",
  "name": "FUN_00afb0bc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "52f546f9faa4f5563ac7d3b15763cecabd24bdb05be0c0a0c961e40611a95e9d",
  "source_text_sha256": "52f546f9faa4f5563ac7d3b15763cecabd24bdb05be0c0a0c961e40611a95e9d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afb0bc",
        "00afb12b"
      ]
    ],
    "bytes_sha256": "04f388b90ebdf5a8ab94ab06fac5248ca2aa3aabe43d93d61057f919bb67815c",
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
- [00afa240](../00afa/00afa240.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afb0bc(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c208) != 0;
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
<a id="insn-00afb0bc"></a> `00afb0bc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afb0c0"></a> `00afb0c0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb0c4"></a> `00afb0c4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afb0c8"></a> `00afb0c8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afb0cc"></a> `00afb0cc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afb0d0"></a> `00afb0d0` | `39 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afb0d4"></a> `00afb0d4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afb0d8"></a> `00afb0d8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afb0dc"></a> `00afb0dc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb0e0"></a> `00afb0e0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afb0e4"></a> `00afb0e4` | `55 ba eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afb0e8"></a> `00afb0e8` | `a0 01 00 37` | tbnz w0,#0x0,0x00afb11c | `CONDITIONAL_JUMP`
<a id="insn-00afb0ec"></a> `00afb0ec` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afb0f0"></a> `00afb0f0` | `31 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afb0f4"></a> `00afb0f4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afb0f8"></a> `00afb0f8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afb0fc"></a> `00afb0fc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afb100"></a> `00afb100` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afb104"></a> `00afb104` | `09 41 98 52` | mov w9,#0xc208 | `FALL_THROUGH`
<a id="insn-00afb108"></a> `00afb108` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afb10c"></a> `00afb10c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afb110"></a> `00afb110` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afb114"></a> `00afb114` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afb118"></a> `00afb118` | `02 00 00 14` | b 0x00afb120 | `UNCONDITIONAL_JUMP`
<a id="insn-00afb11c"></a> `00afb11c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afb120"></a> `00afb120` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afb124"></a> `00afb124` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afb128"></a> `00afb128` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afb0bc`](#insn-00afb0bc) 範囲 `[['00afb0bc', '00afb0eb']]`
  - `CONDITIONAL_JUMP` [`00afb0e8`](#insn-00afb0e8) → [`00afb11c`](#insn-00afb11c)
  - `FALL_THROUGH` [`00afb0e8`](#insn-00afb0e8) → [`00afb0ec`](#insn-00afb0ec)
- ブロック [`00afb0ec`](#insn-00afb0ec) 範囲 `[['00afb0ec', '00afb11b']]`
  - `UNCONDITIONAL_JUMP` [`00afb118`](#insn-00afb118) → [`00afb120`](#insn-00afb120)
- ブロック [`00afb11c`](#insn-00afb11c) 範囲 `[['00afb11c', '00afb11f']]`
  - `FALL_THROUGH` [`00afb11c`](#insn-00afb11c) → [`00afb120`](#insn-00afb120)
- ブロック [`00afb120`](#insn-00afb120) 範囲 `[['00afb120', '00afb12b']]`

## 命令位置別の参照

- [`00afb0bc`](#insn-00afb0bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb0c0`](#insn-00afb0c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb0d0`](#insn-00afb0d0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afb0e4`](#insn-00afb0e4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afb0e8`](#insn-00afb0e8) → [`00afb11c`](#insn-00afb11c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb0f0`](#insn-00afb0f0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afb118`](#insn-00afb118) → [`00afb120`](#insn-00afb120) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb120`](#insn-00afb120) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afb124`](#insn-00afb124) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afb0bc`](#insn-00afb0bc)

~~~json
{
  "source": "00afb0bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb0c0`](#insn-00afb0c0)

~~~json
{
  "source": "00afb0c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb0d0`](#insn-00afb0d0)

~~~json
{
  "source": "00afb0d0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb0e4`](#insn-00afb0e4)

~~~json
{
  "source": "00afb0e4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb0e8`](#insn-00afb0e8)

~~~json
{
  "source": "00afb0e8",
  "target": "00afb11c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb0f0`](#insn-00afb0f0)

~~~json
{
  "source": "00afb0f0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afb118`](#insn-00afb118)

~~~json
{
  "source": "00afb118",
  "target": "00afb120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb120`](#insn-00afb120)

~~~json
{
  "source": "00afb120",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afb124`](#insn-00afb124)

~~~json
{
  "source": "00afb124",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

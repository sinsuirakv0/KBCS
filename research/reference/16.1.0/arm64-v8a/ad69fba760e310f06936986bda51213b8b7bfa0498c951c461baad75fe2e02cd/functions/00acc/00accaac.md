# 00accaac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-ef81623d8b90e83483fee428269dbcdb)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00accaac",
  "name": "FUN_00accaac",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2498d711e7727209d67e786e72610d43446550b945363ed81cefd1d9fc7d00ed",
  "source_text_sha256": "2498d711e7727209d67e786e72610d43446550b945363ed81cefd1d9fc7d00ed",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00accaac",
        "00accb07"
      ]
    ],
    "bytes_sha256": "131eba70fd5295b5818b0ded4c4b5e69d8408c696cd38116e2421f17a0715eb2",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00830544](../00830/00830544.md)
- [00832954](../00832/00832954.md)
- [008c98f0](../008c9/008c98f0.md)
- [008cef80](../008ce/008cef80.md)
- [00901030](../00901/00901030.md)
- [00a41370](../00a41/00a41370.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 320 bytes

~~~c

bool FUN_00accaac(void)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  if ((BYTE_ARRAY_0035cf15[lVar1 + 0xf] & 1) == 0) {
    lVar1 = FUN_00854db4();
    if (*(int *)((long)&DWORD_0035e4a0 + lVar1) == 0) {
      lVar1 = FUN_00854db4();
      return BYTE_ARRAY_0035cf15[lVar1 + 0x10] == 0;
    }
  }
  return false;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00accaac"></a> `00accaac` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00accab0"></a> `00accab0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00accab4"></a> `00accab4` | `c0 20 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00accab8"></a> `00accab8` | `88 e4 99 52` | mov w8,#0xcf24 | `FALL_THROUGH`
<a id="insn-00accabc"></a> `00accabc` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00accac0"></a> `00accac0` | `08 68 68 38` | ldrb w8,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00accac4"></a> `00accac4` | `c8 00 00 37` | tbnz w8,#0x0,0x00accadc | `CONDITIONAL_JUMP`
<a id="insn-00accac8"></a> `00accac8` | `bb 20 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00accacc"></a> `00accacc` | `08 94 9c 52` | mov w8,#0xe4a0 | `FALL_THROUGH`
<a id="insn-00accad0"></a> `00accad0` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00accad4"></a> `00accad4` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00accad8"></a> `00accad8` | `88 00 00 34` | cbz w8,0x00accae8 | `CONDITIONAL_JUMP`
<a id="insn-00accadc"></a> `00accadc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00accae0"></a> `00accae0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00accae4"></a> `00accae4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00accae8"></a> `00accae8` | `b3 20 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00accaec"></a> `00accaec` | `a8 e4 99 52` | mov w8,#0xcf25 | `FALL_THROUGH`
<a id="insn-00accaf0"></a> `00accaf0` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00accaf4"></a> `00accaf4` | `08 68 68 38` | ldrb w8,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00accaf8"></a> `00accaf8` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00accafc"></a> `00accafc` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00accb00"></a> `00accb00` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00accb04"></a> `00accb04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00accaac`](#insn-00accaac) 範囲 `[['00accaac', '00accac7']]`
  - `CONDITIONAL_JUMP` [`00accac4`](#insn-00accac4) → [`00accadc`](#insn-00accadc)
  - `FALL_THROUGH` [`00accac4`](#insn-00accac4) → [`00accac8`](#insn-00accac8)
- ブロック [`00accac8`](#insn-00accac8) 範囲 `[['00accac8', '00accadb']]`
  - `CONDITIONAL_JUMP` [`00accad8`](#insn-00accad8) → [`00accae8`](#insn-00accae8)
  - `FALL_THROUGH` [`00accad8`](#insn-00accad8) → [`00accadc`](#insn-00accadc)
- ブロック [`00accadc`](#insn-00accadc) 範囲 `[['00accadc', '00accae7']]`
- ブロック [`00accae8`](#insn-00accae8) 範囲 `[['00accae8', '00accb07']]`

## 命令位置別の参照

- [`00accaac`](#insn-00accaac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accab4`](#insn-00accab4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00accac0`](#insn-00accac0) → `0035cf24`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00accac4`](#insn-00accac4) → [`00accadc`](#insn-00accadc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accac8`](#insn-00accac8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00accad4`](#insn-00accad4) → `0035e4a0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00accad8`](#insn-00accad8) → [`00accae8`](#insn-00accae8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accae0`](#insn-00accae0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00accae8`](#insn-00accae8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00accaf4`](#insn-00accaf4) → `0035cf25`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00accb00`](#insn-00accb00) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00accaac`](#insn-00accaac)

~~~json
{
  "source": "00accaac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accab4`](#insn-00accab4)

~~~json
{
  "source": "00accab4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accac0`](#insn-00accac0)

~~~json
{
  "source": "00accac0",
  "target": "0035cf24",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035cf15",
  "offset": 15,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e50500c1d309302940495089e0a9d0c0a02fc0c1f50500e00d3d4d5dedd44",
  "capture_start": "0035cf15",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00accac4`](#insn-00accac4)

~~~json
{
  "source": "00accac4",
  "target": "00accadc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accac8`](#insn-00accac8)

~~~json
{
  "source": "00accac8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accad4`](#insn-00accad4)

~~~json
{
  "source": "00accad4",
  "target": "0035e4a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e4a0",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "20950100",
  "capture_start": "0035e4a0",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00accad8`](#insn-00accad8)

~~~json
{
  "source": "00accad8",
  "target": "00accae8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accae0`](#insn-00accae0)

~~~json
{
  "source": "00accae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00accae8`](#insn-00accae8)

~~~json
{
  "source": "00accae8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00accaf4`](#insn-00accaf4)

~~~json
{
  "source": "00accaf4",
  "target": "0035cf25",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035cf15",
  "offset": 16,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e50500c1d309302940495089e0a9d0c0a02fc0c1f50500e00d3d4d5dedd44",
  "capture_start": "0035cf15",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00accb00`](#insn-00accb00)

~~~json
{
  "source": "00accb00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

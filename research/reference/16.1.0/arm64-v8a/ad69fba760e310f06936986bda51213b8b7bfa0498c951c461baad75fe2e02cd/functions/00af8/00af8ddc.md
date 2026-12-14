# 00af8ddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0133.md#review-9699f279e804c29d181171a06dedef77)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af8ddc",
  "name": "FUN_00af8ddc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e24680f90d5d80a00a30d90a642673ec59d63343d98bace74a64fe407b9ad25a",
  "source_text_sha256": "e24680f90d5d80a00a30d90a642673ec59d63343d98bace74a64fe407b9ad25a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af8ddc",
        "00af8e27"
      ]
    ],
    "bytes_sha256": "49c49abbea09bd9a6ba09463f5c42616aa695db3fb765c42daf9d1dd42ac3b5c",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)
- [00af6ee4](../00af6/00af6ee4.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 217 bytes

~~~c

void FUN_00af8ddc(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8bfd0) = param_3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af8ddc"></a> `00af8ddc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00af8de0"></a> `00af8de0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af8de4"></a> `00af8de4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af8de8"></a> `00af8de8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af8dec"></a> `00af8dec` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00af8df0"></a> `00af8df0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00af8df4"></a> `00af8df4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00af8df8"></a> `00af8df8` | `ef 6f f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8dfc"></a> `00af8dfc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af8e00"></a> `00af8e00` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00af8e04"></a> `00af8e04` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00af8e08"></a> `00af8e08` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00af8e0c"></a> `00af8e0c` | `09 fa 97 52` | mov w9,#0xbfd0 | `FALL_THROUGH`
<a id="insn-00af8e10"></a> `00af8e10` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8e14"></a> `00af8e14` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8e18"></a> `00af8e18` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af8e1c"></a> `00af8e1c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af8e20"></a> `00af8e20` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00af8e24"></a> `00af8e24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af8ddc`](#insn-00af8ddc) 範囲 `[['00af8ddc', '00af8e27']]`

## 命令位置別の参照

- [`00af8ddc`](#insn-00af8ddc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8de0`](#insn-00af8de0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8de4`](#insn-00af8de4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8df8`](#insn-00af8df8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8e18`](#insn-00af8e18) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8e1c`](#insn-00af8e1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8e20`](#insn-00af8e20) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af8ddc`](#insn-00af8ddc)

~~~json
{
  "source": "00af8ddc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8de0`](#insn-00af8de0)

~~~json
{
  "source": "00af8de0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8de4`](#insn-00af8de4)

~~~json
{
  "source": "00af8de4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8df8`](#insn-00af8df8)

~~~json
{
  "source": "00af8df8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8e18`](#insn-00af8e18)

~~~json
{
  "source": "00af8e18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8e1c`](#insn-00af8e1c)

~~~json
{
  "source": "00af8e1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8e20`](#insn-00af8e20)

~~~json
{
  "source": "00af8e20",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

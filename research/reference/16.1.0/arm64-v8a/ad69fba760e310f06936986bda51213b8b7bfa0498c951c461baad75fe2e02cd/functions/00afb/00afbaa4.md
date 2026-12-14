# 00afbaa4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-a7712ccf6bb4f4e2bb1c8176a61ff90d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbaa4",
  "name": "FUN_00afbaa4",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "49908259d07ac51d458a7a02fb81b885253e3c5e31f5ee9a705a1b1755dc132a",
  "source_text_sha256": "49908259d07ac51d458a7a02fb81b885253e3c5e31f5ee9a705a1b1755dc132a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbaa4",
        "00afbae3"
      ]
    ],
    "bytes_sha256": "453305d13b58d980e2f3663d2b3c6351e8be916278f00dc67663bfc1d666a669",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00715954](../00715/00715954.md)
- [00716830](../00716/00716830.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 288 bytes

~~~c

undefined4 FUN_00afbaa4(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afbacc to 00bfbae7 has its CatchHandler @ 00afbd9c */
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c05c);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbaa4"></a> `00afbaa4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afbaa8"></a> `00afbaa8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbaac"></a> `00afbaac` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbab0"></a> `00afbab0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afbab4"></a> `00afbab4` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afbab8"></a> `00afbab8` | `bf 64 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbabc"></a> `00afbabc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbac0"></a> `00afbac0` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afbac4"></a> `00afbac4` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbac8"></a> `00afbac8` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbacc"></a> `00afbacc` | `89 0b 98 52` | mov w9,#0xc05c | `FALL_THROUGH`
<a id="insn-00afbad0"></a> `00afbad0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbad4"></a> `00afbad4` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbad8"></a> `00afbad8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbadc"></a> `00afbadc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afbae0"></a> `00afbae0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbaa4`](#insn-00afbaa4) 範囲 `[['00afbaa4', '00afbacb']]`
  - `FALL_THROUGH` [`00afbac8`](#insn-00afbac8) → [`00afbacc`](#insn-00afbacc)
- ブロック [`00afbacc`](#insn-00afbacc) 範囲 `[['00afbacc', '00afbae3']]`

## 命令位置別の参照

- [`00afbaa4`](#insn-00afbaa4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbaa8`](#insn-00afbaa8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbab8`](#insn-00afbab8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbad8`](#insn-00afbad8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbadc`](#insn-00afbadc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbaa4`](#insn-00afbaa4)

~~~json
{
  "source": "00afbaa4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbaa8`](#insn-00afbaa8)

~~~json
{
  "source": "00afbaa8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbab8`](#insn-00afbab8)

~~~json
{
  "source": "00afbab8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbad8`](#insn-00afbad8)

~~~json
{
  "source": "00afbad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbadc`](#insn-00afbadc)

~~~json
{
  "source": "00afbadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

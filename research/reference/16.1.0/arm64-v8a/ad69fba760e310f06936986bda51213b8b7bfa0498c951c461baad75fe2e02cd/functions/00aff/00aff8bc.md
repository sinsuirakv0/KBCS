# 00aff8bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-3e1afc552af5c9dfd41b68d02c653562)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aff8bc",
  "name": "FUN_00aff8bc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5c5eec6c12a4dd453dd8c7c558fc6c5f6d4024e1bfd33548a22dfdf3067574a0",
  "source_text_sha256": "5c5eec6c12a4dd453dd8c7c558fc6c5f6d4024e1bfd33548a22dfdf3067574a0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aff8bc",
        "00aff8fb"
      ]
    ],
    "bytes_sha256": "4c3670fd80e64a2604d49acbfe82800397d767565d21d4d28566a192fb05bbfc",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fdfa4](../005fd/005fdfa4.md)
- [00702fd4](../00702/00702fd4.md)
- [00710fe8](../00710/00710fe8.md)
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1884 bytes

~~~c

undefined4 FUN_00aff8bc(int param_1,int param_2)

{
  long lVar1;
  
                    /* try { // try from 00aff8cc to 00bff9a7 has its CatchHandler @ 00aff8cc
                       catch() { ... } // from try @ 00aff8cc with catch @ 00aff8cc
                       catch() { ... } // from try @ 00aff9d0 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affa28 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affaac with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affb88 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affd94 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affe68 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00affeb4 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b000ac with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00374 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00500 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b005dc with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00728 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00808 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00950 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00a1c with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00bd0 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00ca4 with catch @ 00aff8cc
                       catch() { ... } // from try @ 00b00df4 with catch @ 00aff8cc */
  lVar1 = FUN_00854db4();
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c1c8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aff8bc"></a> `00aff8bc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aff8c0"></a> `00aff8c0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff8c4"></a> `00aff8c4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aff8c8"></a> `00aff8c8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00aff8cc"></a> `00aff8cc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00aff8d0"></a> `00aff8d0` | `39 55 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff8d4"></a> `00aff8d4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00aff8d8"></a> `00aff8d8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00aff8dc"></a> `00aff8dc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff8e0"></a> `00aff8e0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00aff8e4"></a> `00aff8e4` | `09 39 98 52` | mov w9,#0xc1c8 | `FALL_THROUGH`
<a id="insn-00aff8e8"></a> `00aff8e8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00aff8ec"></a> `00aff8ec` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aff8f0"></a> `00aff8f0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff8f4"></a> `00aff8f4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aff8f8"></a> `00aff8f8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aff8bc`](#insn-00aff8bc) 範囲 `[['00aff8bc', '00aff8cb']]`
  - `FALL_THROUGH` [`00aff8c8`](#insn-00aff8c8) → [`00aff8cc`](#insn-00aff8cc)
- ブロック [`00aff8cc`](#insn-00aff8cc) 範囲 `[['00aff8cc', '00aff8fb']]`

## 命令位置別の参照

- [`00aff8bc`](#insn-00aff8bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff8c0`](#insn-00aff8c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff8d0`](#insn-00aff8d0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff8f0`](#insn-00aff8f0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff8f4`](#insn-00aff8f4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aff8bc`](#insn-00aff8bc)

~~~json
{
  "source": "00aff8bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff8c0`](#insn-00aff8c0)

~~~json
{
  "source": "00aff8c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff8d0`](#insn-00aff8d0)

~~~json
{
  "source": "00aff8d0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff8f0`](#insn-00aff8f0)

~~~json
{
  "source": "00aff8f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff8f4`](#insn-00aff8f4)

~~~json
{
  "source": "00aff8f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

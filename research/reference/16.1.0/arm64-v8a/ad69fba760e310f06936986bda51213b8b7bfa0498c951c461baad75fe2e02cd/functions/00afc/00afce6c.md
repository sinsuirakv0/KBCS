# 00afce6c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-d9d3adda23be92786ec80c8661d91e3e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afce6c",
  "name": "FUN_00afce6c",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a173790b27c28035a4d65cb9f29fb85cb5659a716ed66e952ccfe332b3928774",
  "source_text_sha256": "a173790b27c28035a4d65cb9f29fb85cb5659a716ed66e952ccfe332b3928774",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afce6c",
        "00afceb7"
      ]
    ],
    "bytes_sha256": "9cd8837b241f7434512a10279e13f2160be3e4ea1c90ff9b43a18eb0cfa1b860",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00717554](../00717/00717554.md)
- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 306 bytes

~~~c

void FUN_00afce6c(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* try { // try from 00afce70 to 00bfcec3 has its CatchHandler @ 00afca8c */
  lVar1 = FUN_00854db4();
  *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c37c) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afce6c"></a> `00afce6c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afce70"></a> `00afce70` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afce74"></a> `00afce74` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afce78"></a> `00afce78` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afce7c"></a> `00afce7c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afce80"></a> `00afce80` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afce84"></a> `00afce84` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00afce88"></a> `00afce88` | `cb 5f f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afce8c"></a> `00afce8c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afce90"></a> `00afce90` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afce94"></a> `00afce94` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afce98"></a> `00afce98` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afce9c"></a> `00afce9c` | `89 6f 98 52` | mov w9,#0xc37c | `FALL_THROUGH`
<a id="insn-00afcea0"></a> `00afcea0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afcea4"></a> `00afcea4` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcea8"></a> `00afcea8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afceac"></a> `00afceac` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afceb0"></a> `00afceb0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afceb4"></a> `00afceb4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afce6c`](#insn-00afce6c) 範囲 `[['00afce6c', '00afce6f']]`
  - `FALL_THROUGH` [`00afce6c`](#insn-00afce6c) → [`00afce70`](#insn-00afce70)
- ブロック [`00afce70`](#insn-00afce70) 範囲 `[['00afce70', '00afceb7']]`

## 命令位置別の参照

- [`00afce6c`](#insn-00afce6c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afce70`](#insn-00afce70) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afce74`](#insn-00afce74) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afce88`](#insn-00afce88) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afcea8`](#insn-00afcea8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afceac`](#insn-00afceac) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afceb0`](#insn-00afceb0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afce6c`](#insn-00afce6c)

~~~json
{
  "source": "00afce6c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afce70`](#insn-00afce70)

~~~json
{
  "source": "00afce70",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afce74`](#insn-00afce74)

~~~json
{
  "source": "00afce74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afce88`](#insn-00afce88)

~~~json
{
  "source": "00afce88",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afcea8`](#insn-00afcea8)

~~~json
{
  "source": "00afcea8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afceac`](#insn-00afceac)

~~~json
{
  "source": "00afceac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afceb0`](#insn-00afceb0)

~~~json
{
  "source": "00afceb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

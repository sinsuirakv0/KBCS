# 00afbfb0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-31ba2bbaf84e9c2f2780785f913d74eb)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbfb0",
  "name": "FUN_00afbfb0",
  "size": 104,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dca3902407c1771a7bdcaa49612ed2ea7c4bf77226a8fd04bc668687b2aaee2a",
  "source_text_sha256": "dca3902407c1771a7bdcaa49612ed2ea7c4bf77226a8fd04bc668687b2aaee2a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbfb0",
        "00afc017"
      ]
    ],
    "bytes_sha256": "5743ea51fb43691295f80777313a4a342d54f5dca58dbed69bba804d50ba428c",
    "instruction_count": 26,
    "instruction_bytes": 104,
    "body_bytes": 104,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 340 bytes

~~~c

void FUN_00afbfb0(int param_1,int param_2,int param_3,uint param_4)

{
  long lVar1;
  
  if (param_3 != 0) {
    lVar1 = FUN_00854db4();
    *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 +
              (long)*(int *)((long)&DAT_002c4c40 + (long)param_3 * 4 + 4) * 4 + 0x8bfc0) =
         param_4 & 1;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbfb0"></a> `00afbfb0` | `22 03 00 34` | cbz w2,0x00afc014 | `CONDITIONAL_JUMP`
<a id="insn-00afbfb4"></a> `00afbfb4` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbfb8"></a> `00afbfb8` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbfbc"></a> `00afbfbc` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbfc0"></a> `00afbfc0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbfc4"></a> `00afbfc4` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afbfc8"></a> `00afbfc8` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afbfcc"></a> `00afbfcc` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afbfd0"></a> `00afbfd0` | `76 00 00 12` | and w22,w3,#0x1 | `FALL_THROUGH`
<a id="insn-00afbfd4"></a> `00afbfd4` | `78 63 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbfd8"></a> `00afbfd8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbfdc"></a> `00afbfdc` | `4a be ff b0` | adrp x10,0x2c4000 | `FALL_THROUGH`
<a id="insn-00afbfe0"></a> `00afbfe0` | `4a 21 31 91` | add x10,x10,#0xc48 | `FALL_THROUGH`
<a id="insn-00afbfe4"></a> `00afbfe4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbfe8"></a> `00afbfe8` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afbfec"></a> `00afbfec` | `4a c9 33 8b` | add x10,x10,w19, SXTW  #0x2 | `FALL_THROUGH`
<a id="insn-00afbff0"></a> `00afbff0` | `4a c1 9f b8` | ldursw x10,[x10, #-0x4] | `FALL_THROUGH`
<a id="insn-00afbff4"></a> `00afbff4` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbff8"></a> `00afbff8` | `09 f8 97 52` | mov w9,#0xbfc0 | `FALL_THROUGH`
<a id="insn-00afbffc"></a> `00afbffc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afc000"></a> `00afc000` | `08 09 0a 8b` | add x8,x8,x10, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00afc004"></a> `00afc004` | `16 69 29 b8` | str w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afc008"></a> `00afc008` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afc00c"></a> `00afc00c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afc010"></a> `00afc010` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afc014"></a> `00afc014` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbfb0`](#insn-00afbfb0) 範囲 `[['00afbfb0', '00afbfb3']]`
  - `CONDITIONAL_JUMP` [`00afbfb0`](#insn-00afbfb0) → [`00afc014`](#insn-00afc014)
  - `FALL_THROUGH` [`00afbfb0`](#insn-00afbfb0) → [`00afbfb4`](#insn-00afbfb4)
- ブロック [`00afbfb4`](#insn-00afbfb4) 範囲 `[['00afbfb4', '00afc013']]`
  - `FALL_THROUGH` [`00afc010`](#insn-00afc010) → [`00afc014`](#insn-00afc014)
- ブロック [`00afc014`](#insn-00afc014) 範囲 `[['00afc014', '00afc017']]`

## 命令位置別の参照

- [`00afbfb0`](#insn-00afbfb0) → [`00afc014`](#insn-00afc014) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfb4`](#insn-00afbfb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfb8`](#insn-00afbfb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfbc`](#insn-00afbfbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbfd4`](#insn-00afbfd4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbff0`](#insn-00afbff0) → `002c4c44`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00afc008`](#insn-00afc008) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afc00c`](#insn-00afc00c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afc010`](#insn-00afc010) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbfb0`](#insn-00afbfb0)

~~~json
{
  "source": "00afbfb0",
  "target": "00afc014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfb4`](#insn-00afbfb4)

~~~json
{
  "source": "00afbfb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfb8`](#insn-00afbfb8)

~~~json
{
  "source": "00afbfb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfbc`](#insn-00afbfbc)

~~~json
{
  "source": "00afbfbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbfd4`](#insn-00afbfd4)

~~~json
{
  "source": "00afbfd4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbff0`](#insn-00afbff0)

~~~json
{
  "source": "00afbff0",
  "target": "002c4c44",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c4c40",
  "offset": 4,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "cdcccccccccc2c40",
  "capture_start": "002c4c40",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00afc008`](#insn-00afc008)

~~~json
{
  "source": "00afc008",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afc00c`](#insn-00afc00c)

~~~json
{
  "source": "00afc00c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afc010`](#insn-00afc010)

~~~json
{
  "source": "00afc010",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

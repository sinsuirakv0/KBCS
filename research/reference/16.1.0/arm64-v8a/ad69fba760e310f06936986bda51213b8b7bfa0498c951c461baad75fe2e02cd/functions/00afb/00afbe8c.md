# 00afbe8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-e9011a6d74b40c9453ab6eb46f34c8be)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afbe8c",
  "name": "FUN_00afbe8c",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2cf74693eb470ca831e8ef45f801ffbeeeea3f53de3f6cb991e4ddb3684655f6",
  "source_text_sha256": "2cf74693eb470ca831e8ef45f801ffbeeeea3f53de3f6cb991e4ddb3684655f6",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afbe8c",
        "00afbed7"
      ]
    ],
    "bytes_sha256": "be531c4c6d1ae2e4c0d733e54fb2de588608e8712053e0b75a0a2f333c87f122",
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

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 217 bytes

~~~c

void FUN_00afbe8c(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c0e4) = param_3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afbe8c"></a> `00afbe8c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afbe90"></a> `00afbe90` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbe94"></a> `00afbe94` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbe98"></a> `00afbe98` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afbe9c"></a> `00afbe9c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afbea0"></a> `00afbea0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afbea4"></a> `00afbea4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afbea8"></a> `00afbea8` | `c3 63 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afbeac"></a> `00afbeac` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afbeb0"></a> `00afbeb0` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afbeb4"></a> `00afbeb4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afbeb8"></a> `00afbeb8` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afbebc"></a> `00afbebc` | `89 1c 98 52` | mov w9,#0xc0e4 | `FALL_THROUGH`
<a id="insn-00afbec0"></a> `00afbec0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afbec4"></a> `00afbec4` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afbec8"></a> `00afbec8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afbecc"></a> `00afbecc` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afbed0"></a> `00afbed0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afbed4"></a> `00afbed4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afbe8c`](#insn-00afbe8c) 範囲 `[['00afbe8c', '00afbed7']]`

## 命令位置別の参照

- [`00afbe8c`](#insn-00afbe8c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbe90`](#insn-00afbe90) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbe94`](#insn-00afbe94) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbea8`](#insn-00afbea8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afbec8`](#insn-00afbec8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbecc`](#insn-00afbecc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afbed0`](#insn-00afbed0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afbe8c`](#insn-00afbe8c)

~~~json
{
  "source": "00afbe8c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbe90`](#insn-00afbe90)

~~~json
{
  "source": "00afbe90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbe94`](#insn-00afbe94)

~~~json
{
  "source": "00afbe94",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbea8`](#insn-00afbea8)

~~~json
{
  "source": "00afbea8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afbec8`](#insn-00afbec8)

~~~json
{
  "source": "00afbec8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbecc`](#insn-00afbecc)

~~~json
{
  "source": "00afbecc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afbed0`](#insn-00afbed0)

~~~json
{
  "source": "00afbed0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

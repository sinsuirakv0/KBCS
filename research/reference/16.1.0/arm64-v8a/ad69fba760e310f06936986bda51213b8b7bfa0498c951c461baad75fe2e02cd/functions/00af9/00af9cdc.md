# 00af9cdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-d19ee9af2dc7ce746edb7ae328b5b1a5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af9cdc",
  "name": "FUN_00af9cdc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8c2cdde85f969c7d9573d227aa14441050ab49098e1ff11af359429bbc35e358",
  "source_text_sha256": "8c2cdde85f969c7d9573d227aa14441050ab49098e1ff11af359429bbc35e358",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af9cdc",
        "00af9d1b"
      ]
    ],
    "bytes_sha256": "e882321a04315ea7f0c9adc31ab29fc95ef63c1da6e5ce9a31a39a3e5d5deb12",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005fdaa8](../005fd/005fdaa8.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 191 bytes

~~~c

undefined4 FUN_00af9cdc(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  return *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8bff8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af9cdc"></a> `00af9cdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af9ce0"></a> `00af9ce0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9ce4"></a> `00af9ce4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af9ce8"></a> `00af9ce8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00af9cec"></a> `00af9cec` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00af9cf0"></a> `00af9cf0` | `31 6c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af9cf4"></a> `00af9cf4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af9cf8"></a> `00af9cf8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00af9cfc"></a> `00af9cfc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00af9d00"></a> `00af9d00` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00af9d04"></a> `00af9d04` | `09 ff 97 52` | mov w9,#0xbff8 | `FALL_THROUGH`
<a id="insn-00af9d08"></a> `00af9d08` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af9d0c"></a> `00af9d0c` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af9d10"></a> `00af9d10` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9d14"></a> `00af9d14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af9d18"></a> `00af9d18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af9cdc`](#insn-00af9cdc) 範囲 `[['00af9cdc', '00af9d1b']]`

## 命令位置別の参照

- [`00af9cdc`](#insn-00af9cdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9ce0`](#insn-00af9ce0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9cf0`](#insn-00af9cf0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af9d10`](#insn-00af9d10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9d14`](#insn-00af9d14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af9cdc`](#insn-00af9cdc)

~~~json
{
  "source": "00af9cdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9ce0`](#insn-00af9ce0)

~~~json
{
  "source": "00af9ce0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9cf0`](#insn-00af9cf0)

~~~json
{
  "source": "00af9cf0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af9d10`](#insn-00af9d10)

~~~json
{
  "source": "00af9d10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9d14`](#insn-00af9d14)

~~~json
{
  "source": "00af9d14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

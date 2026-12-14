# 00abedbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abba80`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba80.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0023.md#compare-ea63ccc4257ebd0d2f54032057644e67)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abedbc",
  "name": "FUN_00abedbc",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "90b26d2c76e3ff3e636d17888332e3f6cff14c86d876b5eb3c7566d12f8b75a7",
  "source_text_sha256": "90b26d2c76e3ff3e636d17888332e3f6cff14c86d876b5eb3c7566d12f8b75a7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abedbc",
        "00abedf3"
      ]
    ],
    "bytes_sha256": "7d3f58e76e78a9cae04fe646827fbbf0e71f166b20dc5461715ba0be979f14a7",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a2f824](../00a2f/00a2f824.md)

## 呼び出し先

- [004833c8](../00483/004833c8.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 145 bytes

~~~c

void FUN_00abedbc(undefined4 *param_1,undefined8 param_2)

{
  FUN_004833c8(param_2,*param_1);
  FUN_004833c8(param_2,param_1[8]);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abedbc"></a> `00abedbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00abedc0"></a> `00abedc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abedc4"></a> `00abedc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abedc8"></a> `00abedc8` | `08 00 40 b9` | ldr w8,[x0] | `FALL_THROUGH`
<a id="insn-00abedcc"></a> `00abedcc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abedd0"></a> `00abedd0` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00abedd4"></a> `00abedd4` | `e0 03 01 aa` | mov x0,x1 | `FALL_THROUGH`
<a id="insn-00abedd8"></a> `00abedd8` | `e1 03 08 2a` | mov w1,w8 | `FALL_THROUGH`
<a id="insn-00abeddc"></a> `00abeddc` | `7b 11 e7 97` | bl 0x004833c8 | `UNCONDITIONAL_CALL`
<a id="insn-00abede0"></a> `00abede0` | `61 22 40 b9` | ldr w1,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00abede4"></a> `00abede4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00abede8"></a> `00abede8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abedec"></a> `00abedec` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00abedf0"></a> `00abedf0` | `76 11 e7 17` | b 0x004833c8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abedbc`](#insn-00abedbc) 範囲 `[['00abedbc', '00abedf3']]`

## 命令位置別の参照

- [`00abedbc`](#insn-00abedbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedc0`](#insn-00abedc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeddc`](#insn-00abeddc) → [`004833c8`](../00483/004833c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004833c8` · 推定シンボル `None` · 推定型 `None`
- [`00abede8`](#insn-00abede8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedec`](#insn-00abedec) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedf0`](#insn-00abedf0) → [`004833c8`](../00483/004833c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004833c8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abedbc`](#insn-00abedbc)

~~~json
{
  "source": "00abedbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedc0`](#insn-00abedc0)

~~~json
{
  "source": "00abedc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeddc`](#insn-00abeddc)

~~~json
{
  "source": "00abeddc",
  "target": "004833c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abede8`](#insn-00abede8)

~~~json
{
  "source": "00abede8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedec`](#insn-00abedec)

~~~json
{
  "source": "00abedec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedf0`](#insn-00abedf0)

~~~json
{
  "source": "00abedf0",
  "target": "004833c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~

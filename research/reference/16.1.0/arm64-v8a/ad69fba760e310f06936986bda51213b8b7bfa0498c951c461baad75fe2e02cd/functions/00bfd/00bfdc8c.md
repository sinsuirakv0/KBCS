# 00bfdc8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa350`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa350.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0025.md#compare-b7e1f81c1627d29cd963c77b370858dd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdc8c",
  "name": "_ZNSt6__ndk112system_errorD0Ev",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bd422ff0037ee70d846014d93427837c9fdce786e1149570a7d38e9ca537c047",
  "source_text_sha256": "bd422ff0037ee70d846014d93427837c9fdce786e1149570a7d38e9ca537c047",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdc8c",
        "00bfdcb7"
      ]
    ],
    "bytes_sha256": "b0885768f33d01675a87994615c7484fc62ce898d66b0e0e89230bee29c81c94",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c62dd0](../00c62/00c62dd0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 123 bytes

~~~c

void _ZNSt6__ndk112system_errorD0Ev(void *param_1)

{
  _ZNSt6__ndk112system_errorD1Ev();
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdc8c"></a> `00bfdc8c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdc90"></a> `00bfdc90` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfdc94"></a> `00bfdc94` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdc98"></a> `00bfdc98` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfdc9c"></a> `00bfdc9c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfdca0"></a> `00bfdca0` | `4c 94 01 94` | bl 0x00c62dd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdca4"></a> `00bfdca4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfdca8"></a> `00bfdca8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdcac"></a> `00bfdcac` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfdcb0"></a> `00bfdcb0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfdcb4"></a> `00bfdcb4` | `93 7b 01 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdc8c`](#insn-00bfdc8c) 範囲 `[['00bfdc8c', '00bfdcb7']]`

## 命令位置別の参照

- [`00bfdc90`](#insn-00bfdc90) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc94`](#insn-00bfdc94) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdca0`](#insn-00bfdca0) → [`00c62dd0`](../00c62/00c62dd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62dd0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdca8`](#insn-00bfdca8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdcac`](#insn-00bfdcac) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdcb4`](#insn-00bfdcb4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdc90`](#insn-00bfdc90)

~~~json
{
  "source": "00bfdc90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc94`](#insn-00bfdc94)

~~~json
{
  "source": "00bfdc94",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdca0`](#insn-00bfdca0)

~~~json
{
  "source": "00bfdca0",
  "target": "00c62dd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdca8`](#insn-00bfdca8)

~~~json
{
  "source": "00bfdca8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdcac`](#insn-00bfdcac)

~~~json
{
  "source": "00bfdcac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdcb4`](#insn-00bfdcb4)

~~~json
{
  "source": "00bfdcb4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

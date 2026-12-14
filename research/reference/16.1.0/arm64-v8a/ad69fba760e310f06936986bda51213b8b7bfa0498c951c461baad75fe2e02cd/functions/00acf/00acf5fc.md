# 00acf5fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00acc29c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc29c.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0023.md#compare-81dc48d6d80f21b260dc4a84bb9e4ae9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acf5fc",
  "name": "FUN_00acf5fc",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1a21e7af83de2194332ae22d2219deed51d4a544a1fa426f2dc56ca43fb05ebe",
  "source_text_sha256": "1a21e7af83de2194332ae22d2219deed51d4a544a1fa426f2dc56ca43fb05ebe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acf5fc",
        "00acf63f"
      ]
    ],
    "bytes_sha256": "44a7763b06e1f38a672d56f2f673c52e8c822343b5c2aad0f2a7a4dfbb7641c1",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0078b344](../0078b/0078b344.md)
- [00832650](../00832/00832650.md)
- [00902514](../00902/00902514.md)
- [00a423b0](../00a42/00a423b0.md)
- [00ac4a78](../00ac4/00ac4a78.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 307 bytes

~~~c

void FUN_00acf5fc(long param_1,uint param_2)

{
  undefined4 uVar1;
  
  if ((param_2 & 1) == 0) {
    *(undefined4 *)(param_1 + 0x9c) = 2;
    FUN_00854db4();
    uVar1 = 0xe;
  }
  else {
    uVar1 = 0;
    *(undefined4 *)(param_1 + 0x9c) = 3;
  }
  *(undefined4 *)(param_1 + 0x98) = uVar1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00acf5fc"></a> `00acf5fc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00acf600"></a> `00acf600` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acf604"></a> `00acf604` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00acf608"></a> `00acf608` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00acf60c"></a> `00acf60c` | `a1 00 00 36` | tbz w1,#0x0,0x00acf620 | `CONDITIONAL_JUMP`
<a id="insn-00acf610"></a> `00acf610` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00acf614"></a> `00acf614` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00acf618"></a> `00acf618` | `69 9e 00 b9` | str w9,[x19, #0x9c] | `FALL_THROUGH`
<a id="insn-00acf61c"></a> `00acf61c` | `05 00 00 14` | b 0x00acf630 | `UNCONDITIONAL_JUMP`
<a id="insn-00acf620"></a> `00acf620` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00acf624"></a> `00acf624` | `68 9e 00 b9` | str w8,[x19, #0x9c] | `FALL_THROUGH`
<a id="insn-00acf628"></a> `00acf628` | `e3 15 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00acf62c"></a> `00acf62c` | `c8 01 80 52` | mov w8,#0xe | `FALL_THROUGH`
<a id="insn-00acf630"></a> `00acf630` | `68 9a 00 b9` | str w8,[x19, #0x98] | `FALL_THROUGH`
<a id="insn-00acf634"></a> `00acf634` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acf638"></a> `00acf638` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00acf63c"></a> `00acf63c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acf5fc`](#insn-00acf5fc) 範囲 `[['00acf5fc', '00acf60f']]`
  - `CONDITIONAL_JUMP` [`00acf60c`](#insn-00acf60c) → [`00acf620`](#insn-00acf620)
  - `FALL_THROUGH` [`00acf60c`](#insn-00acf60c) → [`00acf610`](#insn-00acf610)
- ブロック [`00acf610`](#insn-00acf610) 範囲 `[['00acf610', '00acf61f']]`
  - `UNCONDITIONAL_JUMP` [`00acf61c`](#insn-00acf61c) → [`00acf630`](#insn-00acf630)
- ブロック [`00acf620`](#insn-00acf620) 範囲 `[['00acf620', '00acf62f']]`
  - `FALL_THROUGH` [`00acf62c`](#insn-00acf62c) → [`00acf630`](#insn-00acf630)
- ブロック [`00acf630`](#insn-00acf630) 範囲 `[['00acf630', '00acf63f']]`

## 命令位置別の参照

- [`00acf5fc`](#insn-00acf5fc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf600`](#insn-00acf600) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf60c`](#insn-00acf60c) → [`00acf620`](#insn-00acf620) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf61c`](#insn-00acf61c) → [`00acf630`](#insn-00acf630) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf628`](#insn-00acf628) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00acf634`](#insn-00acf634) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acf638`](#insn-00acf638) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acf5fc`](#insn-00acf5fc)

~~~json
{
  "source": "00acf5fc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf600`](#insn-00acf600)

~~~json
{
  "source": "00acf600",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf60c`](#insn-00acf60c)

~~~json
{
  "source": "00acf60c",
  "target": "00acf620",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf61c`](#insn-00acf61c)

~~~json
{
  "source": "00acf61c",
  "target": "00acf630",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf628`](#insn-00acf628)

~~~json
{
  "source": "00acf628",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acf634`](#insn-00acf634)

~~~json
{
  "source": "00acf634",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acf638`](#insn-00acf638)

~~~json
{
  "source": "00acf638",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bfeadc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb1a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-feabe179a2d1e9a8fc3b653fe3727ccf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfeadc",
  "name": "_ZNSt6__ndk17promiseIvE10get_futureEv",
  "size": 40,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3e873a2a06373bc20738f1f0a82863e2bb124c67bb31167a25205c0ba65f2e2e",
  "source_text_sha256": "3e873a2a06373bc20738f1f0a82863e2bb124c67bb31167a25205c0ba65f2e2e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfeadc",
        "00bfeb03"
      ]
    ],
    "bytes_sha256": "cd7956fa444c9ba7a96fa0c45828862548b3096a7de4b3eeb8688d60d528b6ca",
    "instruction_count": 10,
    "instruction_bytes": 40,
    "body_bytes": 40,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0045cc74](../0045c/0045cc74.md)
- [00c5d170](../00c5d/00c5d170.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 268 bytes

~~~c

void _ZNSt6__ndk17promiseIvE10get_futureEv(undefined8 param_1,long *param_2)

{
  if (*param_2 != 0) {
    _ZNSt6__ndk16futureIvEC1EPNS_17__assoc_sub_stateE(param_1);
    return;
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045cc74(3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfeadc"></a> `00bfeadc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfeae0"></a> `00bfeae0` | `01 00 40 f9` | ldr x1,[x0] | `FALL_THROUGH`
<a id="insn-00bfeae4"></a> `00bfeae4` | `61 00 00 b4` | cbz x1,0x00bfeaf0 | `CONDITIONAL_JUMP`
<a id="insn-00bfeae8"></a> `00bfeae8` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bfeaec"></a> `00bfeaec` | `a1 79 01 14` | b 0x00c5d170 | `CALL_TERMINATOR`
<a id="insn-00bfeaf0"></a> `00bfeaf0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfeaf4"></a> `00bfeaf4` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfeaf8"></a> `00bfeaf8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfeafc"></a> `00bfeafc` | `60 00 80 52` | mov w0,#0x3 | `FALL_THROUGH`
<a id="insn-00bfeb00"></a> `00bfeb00` | `5d 78 e1 97` | bl 0x0045cc74 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfeadc`](#insn-00bfeadc) 範囲 `[['00bfeadc', '00bfeae7']]`
  - `CONDITIONAL_JUMP` [`00bfeae4`](#insn-00bfeae4) → [`00bfeaf0`](#insn-00bfeaf0)
  - `FALL_THROUGH` [`00bfeae4`](#insn-00bfeae4) → [`00bfeae8`](#insn-00bfeae8)
- ブロック [`00bfeae8`](#insn-00bfeae8) 範囲 `[['00bfeae8', '00bfeaef']]`
- ブロック [`00bfeaf0`](#insn-00bfeaf0) 範囲 `[['00bfeaf0', '00bfeb03']]`

## 命令位置別の参照

- [`00bfeae4`](#insn-00bfeae4) → [`00bfeaf0`](#insn-00bfeaf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeaec`](#insn-00bfeaec) → [`00c5d170`](../00c5d/00c5d170.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d170` · 推定シンボル `None` · 推定型 `None`
- [`00bfeaf4`](#insn-00bfeaf4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfeb00`](#insn-00bfeb00) → [`0045cc74`](../0045c/0045cc74.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045cc74` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfeae4`](#insn-00bfeae4)

~~~json
{
  "source": "00bfeae4",
  "target": "00bfeaf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeaec`](#insn-00bfeaec)

~~~json
{
  "source": "00bfeaec",
  "target": "00c5d170",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfeaf4`](#insn-00bfeaf4)

~~~json
{
  "source": "00bfeaf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfeb00`](#insn-00bfeb00)

~~~json
{
  "source": "00bfeb00",
  "target": "0045cc74",
  "target_space": "ram",
  "resolution": "function"
}
~~~

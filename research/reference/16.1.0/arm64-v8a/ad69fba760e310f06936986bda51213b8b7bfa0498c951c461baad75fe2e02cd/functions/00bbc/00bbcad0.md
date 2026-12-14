# 00bbcad0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb9194`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-bdd81d189f565c86f702749310c753a3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbcad0",
  "name": "_ZN8firebase9messaging12NotificationC2ERKS1_",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "41e139071243c35d9d04fcbdc215797fa684d389c31e37b3dbfa3d3f1b8d7f48",
  "source_text_sha256": "41e139071243c35d9d04fcbdc215797fa684d389c31e37b3dbfa3d3f1b8d7f48",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbcad0",
        "00bbcb23"
      ]
    ],
    "bytes_sha256": "8aee33b7076b610f6f5a24cb0bdaf60e422012e5229a0c3990d79ca93fb3d326",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61f10](../00c61/00c61f10.md)

## 呼び出し先

- [00c61f30](../00c61/00c61f30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 963 bytes

~~~c

void _ZN8firebase9messaging12NotificationC2ERKS1_(undefined8 *param_1)

{
                    /* catch() { ... } // from try @ 00bbc8e4 with catch @ 00bbcad8 */
  param_1[0x24] = 0;
  param_1[0x21] = 0;
  param_1[0x20] = 0;
  param_1[0x23] = 0;
  param_1[0x22] = 0;
  param_1[0x1d] = 0;
  param_1[0x1c] = 0;
  param_1[0x1f] = 0;
  param_1[0x1e] = 0;
  param_1[0x19] = 0;
  param_1[0x18] = 0;
  param_1[0x1b] = 0;
  param_1[0x1a] = 0;
  param_1[0x15] = 0;
  param_1[0x14] = 0;
  param_1[0x17] = 0;
  param_1[0x16] = 0;
  param_1[0x11] = 0;
  param_1[0x10] = 0;
  param_1[0x13] = 0;
  param_1[0x12] = 0;
  param_1[0xd] = 0;
  param_1[0xc] = 0;
  param_1[0xf] = 0;
  param_1[0xe] = 0;
  param_1[9] = 0;
  param_1[8] = 0;
  param_1[0xb] = 0;
  param_1[10] = 0;
  param_1[5] = 0;
  param_1[4] = 0;
  param_1[7] = 0;
  param_1[6] = 0;
  param_1[1] = 0;
  *param_1 = 0;
  param_1[3] = 0;
  param_1[2] = 0;
  _ZN8firebase9messaging12NotificationaSERKS1_();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbcad0"></a> `00bbcad0` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbcad4"></a> `00bbcad4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcad8"></a> `00bbcad8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcadc"></a> `00bbcadc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbcae0"></a> `00bbcae0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbcae4"></a> `00bbcae4` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bbcae8"></a> `00bbcae8` | `1f 90 00 f9` | str xzr,[x0, #0x120] | `FALL_THROUGH`
<a id="insn-00bbcaec"></a> `00bbcaec` | `00 00 08 ad` | stp q0,q0,[x0, #0x100] | `FALL_THROUGH`
<a id="insn-00bbcaf0"></a> `00bbcaf0` | `00 00 07 ad` | stp q0,q0,[x0, #0xe0] | `FALL_THROUGH`
<a id="insn-00bbcaf4"></a> `00bbcaf4` | `00 00 06 ad` | stp q0,q0,[x0, #0xc0] | `FALL_THROUGH`
<a id="insn-00bbcaf8"></a> `00bbcaf8` | `00 00 05 ad` | stp q0,q0,[x0, #0xa0] | `FALL_THROUGH`
<a id="insn-00bbcafc"></a> `00bbcafc` | `00 00 04 ad` | stp q0,q0,[x0, #0x80] | `FALL_THROUGH`
<a id="insn-00bbcb00"></a> `00bbcb00` | `00 00 03 ad` | stp q0,q0,[x0, #0x60] | `FALL_THROUGH`
<a id="insn-00bbcb04"></a> `00bbcb04` | `00 00 02 ad` | stp q0,q0,[x0, #0x40] | `FALL_THROUGH`
<a id="insn-00bbcb08"></a> `00bbcb08` | `00 00 01 ad` | stp q0,q0,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcb0c"></a> `00bbcb0c` | `00 00 00 ad` | stp q0,q0,[x0] | `FALL_THROUGH`
<a id="insn-00bbcb10"></a> `00bbcb10` | `08 95 02 94` | bl 0x00c61f30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcb14"></a> `00bbcb14` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcb18"></a> `00bbcb18` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcb1c"></a> `00bbcb1c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbcb20"></a> `00bbcb20` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbcad0`](#insn-00bbcad0) 範囲 `[['00bbcad0', '00bbcad7']]`
  - `FALL_THROUGH` [`00bbcad4`](#insn-00bbcad4) → [`00bbcad8`](#insn-00bbcad8)
- ブロック [`00bbcad8`](#insn-00bbcad8) 範囲 `[['00bbcad8', '00bbcb23']]`

## 命令位置別の参照

- [`00bbcad0`](#insn-00bbcad0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcad4`](#insn-00bbcad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcad8`](#insn-00bbcad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcb10`](#insn-00bbcb10) → [`00c61f30`](../00c61/00c61f30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61f30` · 推定シンボル `None` · 推定型 `None`
- [`00bbcb14`](#insn-00bbcb14) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcb18`](#insn-00bbcb18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbcad0`](#insn-00bbcad0)

~~~json
{
  "source": "00bbcad0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcad4`](#insn-00bbcad4)

~~~json
{
  "source": "00bbcad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcad8`](#insn-00bbcad8)

~~~json
{
  "source": "00bbcad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcb10`](#insn-00bbcb10)

~~~json
{
  "source": "00bbcb10",
  "target": "00c61f30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcb14`](#insn-00bbcb14)

~~~json
{
  "source": "00bbcb14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcb18`](#insn-00bbcb18)

~~~json
{
  "source": "00bbcb18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

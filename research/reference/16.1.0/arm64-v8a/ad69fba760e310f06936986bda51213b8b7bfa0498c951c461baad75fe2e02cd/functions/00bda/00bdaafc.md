# 00bdaafc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd71c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0016.md#compare-c5a5ae5ef0e71efda3dcc22e99d780bb)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdaafc",
  "name": "_ZN8firebase4auth10googlecred10GetFieldIdENS1_5FieldE",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ca1fc5a9bd0c8657e63afcfb8d8b7d14b85b0a608f1aa2627a2f5da5f069c176",
  "source_text_sha256": "ca1fc5a9bd0c8657e63afcfb8d8b7d14b85b0a608f1aa2627a2f5da5f069c176",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdaafc",
        "00bdab37"
      ]
    ],
    "bytes_sha256": "1e5d8adfba57fbd8b922532f611a7f42fee3bd8542036a214d49090ae6546557",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fc50](../00c5f/00c5fc50.md)

## 関連文字列（未確認候補）

~~~text
"field < kFieldCount"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1692 bytes

~~~c

undefined8 _ZN8firebase4auth10googlecred10GetFieldIdENS1_5FieldE(uint param_1)

{
                    /* catch() { ... } // from try @ 00bd64ec with catch @ 00bdab04 */
                    /* catch() { ... } // from try @ 00bd9afc with catch @ 00bdab0c
                       catch() { ... } // from try @ 00bd9c64 with catch @ 00bdab0c */
                    /* catch() { ... } // from try @ 00bd9a88 with catch @ 00bdab10
                       catch() { ... } // from try @ 00bd9c54 with catch @ 00bdab10 */
  if (0 < (int)param_1) {
                    /* catch() { ... } // from try @ 00bd986c with catch @ 00bdab14
                       catch() { ... } // from try @ 00bd9c44 with catch @ 00bdab14 */
                    /* catch() { ... } // from try @ 00bd96c4 with catch @ 00bdab18
                       catch() { ... } // from try @ 00bd9c34 with catch @ 00bdab18 */
                    /* catch() { ... } // from try @ 00bd99c8 with catch @ 00bdab1c
                       catch() { ... } // from try @ 00bd9be0 with catch @ 00bdab1c */
    _ZN8firebase9LogAssertEPKcz("field < kFieldCount");
  }
                    /* catch() { ... } // from try @ 00bd9954 with catch @ 00bdab20
                       catch() { ... } // from try @ 00bd9bd0 with catch @ 00bdab20 */
                    /* catch() { ... } // from try @ 00bd98e0 with catch @ 00bdab24
                       catch() { ... } // from try @ 00bd9bc0 with catch @ 00bdab24 */
                    /* catch() { ... } // from try @ 00bd9ab8 with catch @ 00bdab28 */
                    /* catch() { ... } // from try @ 00bd9a44 with catch @ 00bdab30 */
  return *(undefined8 *)(&DAT_01156c90 + (ulong)param_1 * 8);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdaafc"></a> `00bdaafc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdab00"></a> `00bdab00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdab04"></a> `00bdab04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdab08"></a> `00bdab08` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00bdab0c"></a> `00bdab0c` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bdab10"></a> `00bdab10` | `8b 00 00 54` | b.lt 0x00bdab20 | `CONDITIONAL_JUMP`
<a id="insn-00bdab14"></a> `00bdab14` | `80 b6 ff 90` | adrp x0,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bdab18"></a> `00bdab18` | `00 b8 07 91` | add x0,x0,#0x1ee | `FALL_THROUGH`
<a id="insn-00bdab1c"></a> `00bdab1c` | `4d 14 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdab20"></a> `00bdab20` | `e8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdab24"></a> `00bdab24` | `08 41 32 91` | add x8,x8,#0xc90 | `FALL_THROUGH`
<a id="insn-00bdab28"></a> `00bdab28` | `00 59 73 f8` | ldr x0,[x8, w19, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00bdab2c"></a> `00bdab2c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdab30"></a> `00bdab30` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdab34"></a> `00bdab34` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdaafc`](#insn-00bdaafc) 範囲 `[['00bdaafc', '00bdab03']]`
  - `FALL_THROUGH` [`00bdab00`](#insn-00bdab00) → [`00bdab04`](#insn-00bdab04)
- ブロック [`00bdab04`](#insn-00bdab04) 範囲 `[['00bdab04', '00bdab0b']]`
  - `FALL_THROUGH` [`00bdab08`](#insn-00bdab08) → [`00bdab0c`](#insn-00bdab0c)
- ブロック [`00bdab0c`](#insn-00bdab0c) 範囲 `[['00bdab0c', '00bdab0f']]`
  - `FALL_THROUGH` [`00bdab0c`](#insn-00bdab0c) → [`00bdab10`](#insn-00bdab10)
- ブロック [`00bdab10`](#insn-00bdab10) 範囲 `[['00bdab10', '00bdab13']]`
  - `CONDITIONAL_JUMP` [`00bdab10`](#insn-00bdab10) → [`00bdab20`](#insn-00bdab20)
  - `FALL_THROUGH` [`00bdab10`](#insn-00bdab10) → [`00bdab14`](#insn-00bdab14)
- ブロック [`00bdab14`](#insn-00bdab14) 範囲 `[['00bdab14', '00bdab17']]`
  - `FALL_THROUGH` [`00bdab14`](#insn-00bdab14) → [`00bdab18`](#insn-00bdab18)
- ブロック [`00bdab18`](#insn-00bdab18) 範囲 `[['00bdab18', '00bdab1b']]`
  - `FALL_THROUGH` [`00bdab18`](#insn-00bdab18) → [`00bdab1c`](#insn-00bdab1c)
- ブロック [`00bdab1c`](#insn-00bdab1c) 範囲 `[['00bdab1c', '00bdab1f']]`
  - `FALL_THROUGH` [`00bdab1c`](#insn-00bdab1c) → [`00bdab20`](#insn-00bdab20)
- ブロック [`00bdab20`](#insn-00bdab20) 範囲 `[['00bdab20', '00bdab23']]`
  - `FALL_THROUGH` [`00bdab20`](#insn-00bdab20) → [`00bdab24`](#insn-00bdab24)
- ブロック [`00bdab24`](#insn-00bdab24) 範囲 `[['00bdab24', '00bdab27']]`
  - `FALL_THROUGH` [`00bdab24`](#insn-00bdab24) → [`00bdab28`](#insn-00bdab28)
- ブロック [`00bdab28`](#insn-00bdab28) 範囲 `[['00bdab28', '00bdab2f']]`
  - `FALL_THROUGH` [`00bdab2c`](#insn-00bdab2c) → [`00bdab30`](#insn-00bdab30)
- ブロック [`00bdab30`](#insn-00bdab30) 範囲 `[['00bdab30', '00bdab37']]`

## 命令位置別の参照

- [`00bdaafc`](#insn-00bdaafc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdab00`](#insn-00bdab00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdab10`](#insn-00bdab10) → [`00bdab20`](#insn-00bdab20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdab18`](#insn-00bdab18) → `002aa1ee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdab1c`](#insn-00bdab1c) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdab28`](#insn-00bdab28) → `01156c90`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdab2c`](#insn-00bdab2c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdaafc`](#insn-00bdaafc)

~~~json
{
  "source": "00bdaafc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdab00`](#insn-00bdab00)

~~~json
{
  "source": "00bdab00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdab10`](#insn-00bdab10)

~~~json
{
  "source": "00bdab10",
  "target": "00bdab20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdab18`](#insn-00bdab18)

~~~json
{
  "source": "00bdab18",
  "target": "002aa1ee",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa1ee",
  "offset": 0,
  "size": 20,
  "datatype": "string",
  "bytes": "6669656c64203c206b4669656c64436f756e7400",
  "capture_start": "002aa1ee",
  "capture_bytes": 20,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdab1c`](#insn-00bdab1c)

~~~json
{
  "source": "00bdab1c",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdab28`](#insn-00bdab28)

~~~json
{
  "source": "00bdab28",
  "target": "01156c90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdab2c`](#insn-00bdab2c)

~~~json
{
  "source": "00bdab2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

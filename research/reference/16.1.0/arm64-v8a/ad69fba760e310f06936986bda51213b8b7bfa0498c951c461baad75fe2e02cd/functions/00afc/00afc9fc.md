# 00afc9fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-4e1bbc294d7ed4abbb4655e601904c8c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afc9fc",
  "name": "FUN_00afc9fc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ebf8783c230e60c5ae347019fa2f65c5a1d3434e659f14a33386c20f797e370e",
  "source_text_sha256": "ebf8783c230e60c5ae347019fa2f65c5a1d3434e659f14a33386c20f797e370e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afc9fc",
        "00afca47"
      ]
    ],
    "bytes_sha256": "e5ca88b5f703d197894ca77a04d7d4da6c33736bf616632ea4685aae5ad6d81e",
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

## 疑似コード / UTF-8 820 bytes

~~~c

void FUN_00afc9fc(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00afc544 with catch @ 00afc9fc */
                    /* catch() { ... } // from try @ 00afc518 with catch @ 00afca00
                       catch() { ... } // from try @ 00afc5f0 with catch @ 00afca00 */
                    /* catch() { ... } // from try @ 00afc760 with catch @ 00afca04 */
  lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 00afc728 with catch @ 00afca1c
                       catch() { ... } // from try @ 00afc808 with catch @ 00afca1c */
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c2a8) = param_3;
                    /* catch() { ... } // from try @ 00afc3a4 with catch @ 00afca44 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afc9fc"></a> `00afc9fc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afca00"></a> `00afca00` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afca04"></a> `00afca04` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afca08"></a> `00afca08` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afca0c"></a> `00afca0c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afca10"></a> `00afca10` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afca14"></a> `00afca14` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afca18"></a> `00afca18` | `e7 60 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afca1c"></a> `00afca1c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afca20"></a> `00afca20` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afca24"></a> `00afca24` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afca28"></a> `00afca28` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afca2c"></a> `00afca2c` | `09 55 98 52` | mov w9,#0xc2a8 | `FALL_THROUGH`
<a id="insn-00afca30"></a> `00afca30` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afca34"></a> `00afca34` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afca38"></a> `00afca38` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afca3c"></a> `00afca3c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afca40"></a> `00afca40` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afca44"></a> `00afca44` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afc9fc`](#insn-00afc9fc) 範囲 `[['00afc9fc', '00afc9ff']]`
  - `FALL_THROUGH` [`00afc9fc`](#insn-00afc9fc) → [`00afca00`](#insn-00afca00)
- ブロック [`00afca00`](#insn-00afca00) 範囲 `[['00afca00', '00afca03']]`
  - `FALL_THROUGH` [`00afca00`](#insn-00afca00) → [`00afca04`](#insn-00afca04)
- ブロック [`00afca04`](#insn-00afca04) 範囲 `[['00afca04', '00afca1b']]`
  - `FALL_THROUGH` [`00afca18`](#insn-00afca18) → [`00afca1c`](#insn-00afca1c)
- ブロック [`00afca1c`](#insn-00afca1c) 範囲 `[['00afca1c', '00afca43']]`
  - `FALL_THROUGH` [`00afca40`](#insn-00afca40) → [`00afca44`](#insn-00afca44)
- ブロック [`00afca44`](#insn-00afca44) 範囲 `[['00afca44', '00afca47']]`

## 命令位置別の参照

- [`00afc9fc`](#insn-00afc9fc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afca00`](#insn-00afca00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afca04`](#insn-00afca04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afca18`](#insn-00afca18) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afca38`](#insn-00afca38) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afca3c`](#insn-00afca3c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afca40`](#insn-00afca40) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afc9fc`](#insn-00afc9fc)

~~~json
{
  "source": "00afc9fc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afca00`](#insn-00afca00)

~~~json
{
  "source": "00afca00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afca04`](#insn-00afca04)

~~~json
{
  "source": "00afca04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afca18`](#insn-00afca18)

~~~json
{
  "source": "00afca18",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afca38`](#insn-00afca38)

~~~json
{
  "source": "00afca38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afca3c`](#insn-00afca3c)

~~~json
{
  "source": "00afca3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afca40`](#insn-00afca40)

~~~json
{
  "source": "00afca40",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

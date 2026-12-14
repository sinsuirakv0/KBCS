# 00aff7dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-deea93d7294e9819fc93cfc53176901e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aff7dc",
  "name": "FUN_00aff7dc",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8b9773fd170db1910279988e41b5accd1f37f3c78450db7f0765dd987c56d969",
  "source_text_sha256": "8b9773fd170db1910279988e41b5accd1f37f3c78450db7f0765dd987c56d969",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aff7dc",
        "00aff827"
      ]
    ],
    "bytes_sha256": "44eb0510507a215d4ff65be3433e6cd39e4753dc935e69156b8cacc539494105",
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

## 疑似コード / UTF-8 470 bytes

~~~c

void FUN_00aff7dc(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
                    /* catch() { ... } // from try @ 00aff120 with catch @ 00aff7f0 */
                    /* catch() { ... } // from try @ 00aff0e4 with catch @ 00aff7f4 */
  lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 00aff5d0 with catch @ 00aff804 */
  *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c214) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aff7dc"></a> `00aff7dc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00aff7e0"></a> `00aff7e0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff7e4"></a> `00aff7e4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aff7e8"></a> `00aff7e8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aff7ec"></a> `00aff7ec` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00aff7f0"></a> `00aff7f0` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00aff7f4"></a> `00aff7f4` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00aff7f8"></a> `00aff7f8` | `6f 55 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff7fc"></a> `00aff7fc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00aff800"></a> `00aff800` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00aff804"></a> `00aff804` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff808"></a> `00aff808` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00aff80c"></a> `00aff80c` | `89 42 98 52` | mov w9,#0xc214 | `FALL_THROUGH`
<a id="insn-00aff810"></a> `00aff810` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00aff814"></a> `00aff814` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aff818"></a> `00aff818` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aff81c"></a> `00aff81c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff820"></a> `00aff820` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00aff824"></a> `00aff824` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aff7dc`](#insn-00aff7dc) 範囲 `[['00aff7dc', '00aff7ef']]`
  - `FALL_THROUGH` [`00aff7ec`](#insn-00aff7ec) → [`00aff7f0`](#insn-00aff7f0)
- ブロック [`00aff7f0`](#insn-00aff7f0) 範囲 `[['00aff7f0', '00aff7f3']]`
  - `FALL_THROUGH` [`00aff7f0`](#insn-00aff7f0) → [`00aff7f4`](#insn-00aff7f4)
- ブロック [`00aff7f4`](#insn-00aff7f4) 範囲 `[['00aff7f4', '00aff803']]`
  - `FALL_THROUGH` [`00aff800`](#insn-00aff800) → [`00aff804`](#insn-00aff804)
- ブロック [`00aff804`](#insn-00aff804) 範囲 `[['00aff804', '00aff827']]`

## 命令位置別の参照

- [`00aff7dc`](#insn-00aff7dc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff7e0`](#insn-00aff7e0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff7e4`](#insn-00aff7e4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff7f8`](#insn-00aff7f8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff818`](#insn-00aff818) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff81c`](#insn-00aff81c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff820`](#insn-00aff820) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aff7dc`](#insn-00aff7dc)

~~~json
{
  "source": "00aff7dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff7e0`](#insn-00aff7e0)

~~~json
{
  "source": "00aff7e0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff7e4`](#insn-00aff7e4)

~~~json
{
  "source": "00aff7e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff7f8`](#insn-00aff7f8)

~~~json
{
  "source": "00aff7f8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff818`](#insn-00aff818)

~~~json
{
  "source": "00aff818",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff81c`](#insn-00aff81c)

~~~json
{
  "source": "00aff81c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff820`](#insn-00aff820)

~~~json
{
  "source": "00aff820",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

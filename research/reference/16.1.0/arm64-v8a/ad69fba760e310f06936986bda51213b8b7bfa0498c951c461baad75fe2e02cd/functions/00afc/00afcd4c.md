# 00afcd4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0135.md#review-68ce492e53ab7efa7478fd73295b86b4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afcd4c",
  "name": "FUN_00afcd4c",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0f94fdf46ca8a24e2a952854acb5047b26eeeb8d1da3503b0c7059e9b34488ef",
  "source_text_sha256": "0f94fdf46ca8a24e2a952854acb5047b26eeeb8d1da3503b0c7059e9b34488ef",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afcd4c",
        "00afcd97"
      ]
    ],
    "bytes_sha256": "0d7071c14e395376af0ff3a8c5914342623c8e20b486fc9a275ed4eb8dc745db",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00717554](../00717/00717554.md)
- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 403 bytes

~~~c

void FUN_00afcd4c(int param_1,int param_2,uint param_3)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afcd74 to 00bfcd7b has its CatchHandler @ 00afd034 */
                    /* try { // try from 00afcd7c to 00bfcdc7 has its CatchHandler @ 00afca8c */
  *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c310) = param_3 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afcd4c"></a> `00afcd4c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afcd50"></a> `00afcd50` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcd54"></a> `00afcd54` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afcd58"></a> `00afcd58` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afcd5c"></a> `00afcd5c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afcd60"></a> `00afcd60` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afcd64"></a> `00afcd64` | `55 00 00 12` | and w21,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00afcd68"></a> `00afcd68` | `13 60 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afcd6c"></a> `00afcd6c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afcd70"></a> `00afcd70` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afcd74"></a> `00afcd74` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afcd78"></a> `00afcd78` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afcd7c"></a> `00afcd7c` | `09 62 98 52` | mov w9,#0xc310 | `FALL_THROUGH`
<a id="insn-00afcd80"></a> `00afcd80` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afcd84"></a> `00afcd84` | `15 69 29 b8` | str w21,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afcd88"></a> `00afcd88` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afcd8c"></a> `00afcd8c` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afcd90"></a> `00afcd90` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afcd94"></a> `00afcd94` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afcd4c`](#insn-00afcd4c) 範囲 `[['00afcd4c', '00afcd73']]`
  - `FALL_THROUGH` [`00afcd70`](#insn-00afcd70) → [`00afcd74`](#insn-00afcd74)
- ブロック [`00afcd74`](#insn-00afcd74) 範囲 `[['00afcd74', '00afcd7b']]`
  - `FALL_THROUGH` [`00afcd78`](#insn-00afcd78) → [`00afcd7c`](#insn-00afcd7c)
- ブロック [`00afcd7c`](#insn-00afcd7c) 範囲 `[['00afcd7c', '00afcd97']]`

## 命令位置別の参照

- [`00afcd4c`](#insn-00afcd4c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd50`](#insn-00afcd50) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd54`](#insn-00afcd54) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd68`](#insn-00afcd68) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afcd88`](#insn-00afcd88) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd8c`](#insn-00afcd8c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afcd90`](#insn-00afcd90) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afcd4c`](#insn-00afcd4c)

~~~json
{
  "source": "00afcd4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd50`](#insn-00afcd50)

~~~json
{
  "source": "00afcd50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd54`](#insn-00afcd54)

~~~json
{
  "source": "00afcd54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd68`](#insn-00afcd68)

~~~json
{
  "source": "00afcd68",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afcd88`](#insn-00afcd88)

~~~json
{
  "source": "00afcd88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd8c`](#insn-00afcd8c)

~~~json
{
  "source": "00afcd8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afcd90`](#insn-00afcd90)

~~~json
{
  "source": "00afcd90",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

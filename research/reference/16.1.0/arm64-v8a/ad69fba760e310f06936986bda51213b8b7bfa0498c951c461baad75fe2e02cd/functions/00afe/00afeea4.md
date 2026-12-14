# 00afeea4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-971f4002d25a7d55109be339b2583ed8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afeea4",
  "name": "FUN_00afeea4",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "68374b2a6b735c122118df097dc58f3b2fc0509c25a1033eedba3b575417f820",
  "source_text_sha256": "68374b2a6b735c122118df097dc58f3b2fc0509c25a1033eedba3b575417f820",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afeea4",
        "00afef13"
      ]
    ],
    "bytes_sha256": "85c0f6a2995da38e2b947e8d0604784c90d4758e0560a454603779a4f4a1ba83",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 870 bytes

~~~c

void FUN_00afeea4(int param_1,int param_2,uint param_3)

{
  long lVar1;
  ulong uVar2;
  
                    /* catch() { ... } // from try @ 00afe750 with catch @ 00afeeb4 */
  lVar1 = FUN_00854db4();
  uVar2 = FUN_005e9a38(lVar1 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar2 & 1) != 0) {
    lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 00afe5d4 with catch @ 00afeeec */
                    /* catch() { ... } // from try @ 00afe53c with catch @ 00afeef4 */
    *(uint *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c2fc) = param_3 & 1;
  }
                    /* catch() { ... } // from try @ 00afe4d8 with catch @ 00afef04 */
                    /* catch() { ... } // from try @ 00afe4c8 with catch @ 00afef08 */
                    /* catch() { ... } // from try @ 00afe454 with catch @ 00afef0c */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afeea4"></a> `00afeea4` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afeea8"></a> `00afeea8` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afeeac"></a> `00afeeac` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afeeb0"></a> `00afeeb0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afeeb4"></a> `00afeeb4` | `f4 03 02 2a` | mov w20,w2 | `FALL_THROUGH`
<a id="insn-00afeeb8"></a> `00afeeb8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afeebc"></a> `00afeebc` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afeec0"></a> `00afeec0` | `bd 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afeec4"></a> `00afeec4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afeec8"></a> `00afeec8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afeecc"></a> `00afeecc` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeed0"></a> `00afeed0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afeed4"></a> `00afeed4` | `d9 aa eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afeed8"></a> `00afeed8` | `60 01 00 36` | tbz w0,#0x0,0x00afef04 | `CONDITIONAL_JUMP`
<a id="insn-00afeedc"></a> `00afeedc` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afeee0"></a> `00afeee0` | `94 02 00 12` | and w20,w20,#0x1 | `FALL_THROUGH`
<a id="insn-00afeee4"></a> `00afeee4` | `b4 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afeee8"></a> `00afeee8` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afeeec"></a> `00afeeec` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afeef0"></a> `00afeef0` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afeef4"></a> `00afeef4` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afeef8"></a> `00afeef8` | `89 5f 98 52` | mov w9,#0xc2fc | `FALL_THROUGH`
<a id="insn-00afeefc"></a> `00afeefc` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afef00"></a> `00afef00` | `14 69 29 b8` | str w20,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afef04"></a> `00afef04` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afef08"></a> `00afef08` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afef0c"></a> `00afef0c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afef10"></a> `00afef10` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afeea4`](#insn-00afeea4) 範囲 `[['00afeea4', '00afeeb3']]`
  - `FALL_THROUGH` [`00afeeb0`](#insn-00afeeb0) → [`00afeeb4`](#insn-00afeeb4)
- ブロック [`00afeeb4`](#insn-00afeeb4) 範囲 `[['00afeeb4', '00afeedb']]`
  - `CONDITIONAL_JUMP` [`00afeed8`](#insn-00afeed8) → [`00afef04`](#insn-00afef04)
  - `FALL_THROUGH` [`00afeed8`](#insn-00afeed8) → [`00afeedc`](#insn-00afeedc)
- ブロック [`00afeedc`](#insn-00afeedc) 範囲 `[['00afeedc', '00afeeeb']]`
  - `FALL_THROUGH` [`00afeee8`](#insn-00afeee8) → [`00afeeec`](#insn-00afeeec)
- ブロック [`00afeeec`](#insn-00afeeec) 範囲 `[['00afeeec', '00afeef3']]`
  - `FALL_THROUGH` [`00afeef0`](#insn-00afeef0) → [`00afeef4`](#insn-00afeef4)
- ブロック [`00afeef4`](#insn-00afeef4) 範囲 `[['00afeef4', '00afef03']]`
  - `FALL_THROUGH` [`00afef00`](#insn-00afef00) → [`00afef04`](#insn-00afef04)
- ブロック [`00afef04`](#insn-00afef04) 範囲 `[['00afef04', '00afef07']]`
  - `FALL_THROUGH` [`00afef04`](#insn-00afef04) → [`00afef08`](#insn-00afef08)
- ブロック [`00afef08`](#insn-00afef08) 範囲 `[['00afef08', '00afef0b']]`
  - `FALL_THROUGH` [`00afef08`](#insn-00afef08) → [`00afef0c`](#insn-00afef0c)
- ブロック [`00afef0c`](#insn-00afef0c) 範囲 `[['00afef0c', '00afef13']]`

## 命令位置別の参照

- [`00afeea4`](#insn-00afeea4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeea8`](#insn-00afeea8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeeac`](#insn-00afeeac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeec0`](#insn-00afeec0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afeed4`](#insn-00afeed4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afeed8`](#insn-00afeed8) → [`00afef04`](#insn-00afef04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afeee4`](#insn-00afeee4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afef04`](#insn-00afef04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afef08`](#insn-00afef08) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afef0c`](#insn-00afef0c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afeea4`](#insn-00afeea4)

~~~json
{
  "source": "00afeea4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeea8`](#insn-00afeea8)

~~~json
{
  "source": "00afeea8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeeac`](#insn-00afeeac)

~~~json
{
  "source": "00afeeac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeec0`](#insn-00afeec0)

~~~json
{
  "source": "00afeec0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeed4`](#insn-00afeed4)

~~~json
{
  "source": "00afeed4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afeed8`](#insn-00afeed8)

~~~json
{
  "source": "00afeed8",
  "target": "00afef04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afeee4`](#insn-00afeee4)

~~~json
{
  "source": "00afeee4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afef04`](#insn-00afef04)

~~~json
{
  "source": "00afef04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afef08`](#insn-00afef08)

~~~json
{
  "source": "00afef08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afef0c`](#insn-00afef0c)

~~~json
{
  "source": "00afef0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

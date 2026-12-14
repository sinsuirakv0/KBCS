# 00bbaca4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb7368`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7368.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-add19048e6aa54037d654fcd64fe30d6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbaca4",
  "name": "_ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE9pbackfailEi",
  "size": 96,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "80dd68fe53b4ae3d3555a58444ece858858ad2fc954fb786169c2be9d51ba64e",
  "source_text_sha256": "80dd68fe53b4ae3d3555a58444ece858858ad2fc954fb786169c2be9d51ba64e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbaca4",
        "00bbad03"
      ]
    ],
    "bytes_sha256": "a691a58f9b4c164829e06d437ad4750790e22b2c42b5869d0951b0f20950fee5",
    "instruction_count": 24,
    "instruction_bytes": 96,
    "body_bytes": 96,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 688 bytes

~~~c

uint _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE9pbackfailEi(long param_1,uint param_2)

{
  ulong uVar1;
  
                    /* catch() { ... } // from try @ 00bba2a0 with catch @ 00bbaca8 */
  if ((*(long *)(param_1 + 0x78) != 0) &&
     (uVar1 = *(ulong *)(param_1 + 0x18), *(ulong *)(param_1 + 0x10) < uVar1)) {
    if (param_2 == 0xffffffff) {
      *(ulong *)(param_1 + 0x18) = uVar1 - 1;
      return 0;
    }
    if (((*(byte *)(param_1 + 0x98) >> 4 & 1) != 0) ||
       ((uint)*(byte *)(uVar1 - 1) == (param_2 & 0xff))) {
      *(ulong *)(param_1 + 0x18) = uVar1 - 1;
      *(char *)(uVar1 - 1) = (char)param_2;
      return param_2;
    }
  }
  return 0xffffffff;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbaca4"></a> `00bbaca4` | `09 3c 40 f9` | ldr x9,[x0, #0x78] | `FALL_THROUGH`
<a id="insn-00bbaca8"></a> `00bbaca8` | `29 02 00 b4` | cbz x9,0x00bbacec | `CONDITIONAL_JUMP`
<a id="insn-00bbacac"></a> `00bbacac` | `0a 24 41 a9` | ldp x10,x9,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbacb0"></a> `00bbacb0` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bbacb4"></a> `00bbacb4` | `5f 01 09 eb` | cmp x10,x9 | `FALL_THROUGH`
<a id="insn-00bbacb8"></a> `00bbacb8` | `a2 01 00 54` | b.cs 0x00bbacec | `CONDITIONAL_JUMP`
<a id="insn-00bbacbc"></a> `00bbacbc` | `e0 03 01 2a` | mov w0,w1 | `FALL_THROUGH`
<a id="insn-00bbacc0"></a> `00bbacc0` | `3f 04 00 31` | cmn w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bbacc4"></a> `00bbacc4` | `80 01 00 54` | b.eq 0x00bbacf4 | `CONDITIONAL_JUMP`
<a id="insn-00bbacc8"></a> `00bbacc8` | `0a 61 42 39` | ldrb w10,[x8, #0x98] | `FALL_THROUGH`
<a id="insn-00bbaccc"></a> `00bbaccc` | `8a 00 20 37` | tbnz w10,#0x4,0x00bbacdc | `CONDITIONAL_JUMP`
<a id="insn-00bbacd0"></a> `00bbacd0` | `2a f1 5f 38` | ldurb w10,[x9, #-0x1] | `FALL_THROUGH`
<a id="insn-00bbacd4"></a> `00bbacd4` | `5f 01 20 6b` | cmp w10,w0, UXTB  | `FALL_THROUGH`
<a id="insn-00bbacd8"></a> `00bbacd8` | `a1 00 00 54` | b.ne 0x00bbacec | `CONDITIONAL_JUMP`
<a id="insn-00bbacdc"></a> `00bbacdc` | `2a 05 00 d1` | sub x10,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bbace0"></a> `00bbace0` | `0a 0d 00 f9` | str x10,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bbace4"></a> `00bbace4` | `20 f1 1f 38` | sturb w0,[x9, #-0x1] | `FALL_THROUGH`
<a id="insn-00bbace8"></a> `00bbace8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbacec"></a> `00bbacec` | `00 00 80 12` | mov w0,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bbacf0"></a> `00bbacf0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbacf4"></a> `00bbacf4` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bbacf8"></a> `00bbacf8` | `29 05 00 d1` | sub x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bbacfc"></a> `00bbacfc` | `09 0d 00 f9` | str x9,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bbad00"></a> `00bbad00` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbaca4`](#insn-00bbaca4) 範囲 `[['00bbaca4', '00bbaca7']]`
  - `FALL_THROUGH` [`00bbaca4`](#insn-00bbaca4) → [`00bbaca8`](#insn-00bbaca8)
- ブロック [`00bbaca8`](#insn-00bbaca8) 範囲 `[['00bbaca8', '00bbacab']]`
  - `CONDITIONAL_JUMP` [`00bbaca8`](#insn-00bbaca8) → [`00bbacec`](#insn-00bbacec)
  - `FALL_THROUGH` [`00bbaca8`](#insn-00bbaca8) → [`00bbacac`](#insn-00bbacac)
- ブロック [`00bbacac`](#insn-00bbacac) 範囲 `[['00bbacac', '00bbacbb']]`
  - `CONDITIONAL_JUMP` [`00bbacb8`](#insn-00bbacb8) → [`00bbacec`](#insn-00bbacec)
  - `FALL_THROUGH` [`00bbacb8`](#insn-00bbacb8) → [`00bbacbc`](#insn-00bbacbc)
- ブロック [`00bbacbc`](#insn-00bbacbc) 範囲 `[['00bbacbc', '00bbacc7']]`
  - `CONDITIONAL_JUMP` [`00bbacc4`](#insn-00bbacc4) → [`00bbacf4`](#insn-00bbacf4)
  - `FALL_THROUGH` [`00bbacc4`](#insn-00bbacc4) → [`00bbacc8`](#insn-00bbacc8)
- ブロック [`00bbacc8`](#insn-00bbacc8) 範囲 `[['00bbacc8', '00bbaccf']]`
  - `CONDITIONAL_JUMP` [`00bbaccc`](#insn-00bbaccc) → [`00bbacdc`](#insn-00bbacdc)
  - `FALL_THROUGH` [`00bbaccc`](#insn-00bbaccc) → [`00bbacd0`](#insn-00bbacd0)
- ブロック [`00bbacd0`](#insn-00bbacd0) 範囲 `[['00bbacd0', '00bbacdb']]`
  - `CONDITIONAL_JUMP` [`00bbacd8`](#insn-00bbacd8) → [`00bbacec`](#insn-00bbacec)
  - `FALL_THROUGH` [`00bbacd8`](#insn-00bbacd8) → [`00bbacdc`](#insn-00bbacdc)
- ブロック [`00bbacdc`](#insn-00bbacdc) 範囲 `[['00bbacdc', '00bbaceb']]`
- ブロック [`00bbacec`](#insn-00bbacec) 範囲 `[['00bbacec', '00bbacf3']]`
- ブロック [`00bbacf4`](#insn-00bbacf4) 範囲 `[['00bbacf4', '00bbad03']]`

## 命令位置別の参照

- [`00bbaca8`](#insn-00bbaca8) → [`00bbacec`](#insn-00bbacec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbacb8`](#insn-00bbacb8) → [`00bbacec`](#insn-00bbacec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbacc4`](#insn-00bbacc4) → [`00bbacf4`](#insn-00bbacf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaccc`](#insn-00bbaccc) → [`00bbacdc`](#insn-00bbacdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbacd8`](#insn-00bbacd8) → [`00bbacec`](#insn-00bbacec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbaca8`](#insn-00bbaca8)

~~~json
{
  "source": "00bbaca8",
  "target": "00bbacec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbacb8`](#insn-00bbacb8)

~~~json
{
  "source": "00bbacb8",
  "target": "00bbacec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbacc4`](#insn-00bbacc4)

~~~json
{
  "source": "00bbacc4",
  "target": "00bbacf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaccc`](#insn-00bbaccc)

~~~json
{
  "source": "00bbaccc",
  "target": "00bbacdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbacd8`](#insn-00bbacd8)

~~~json
{
  "source": "00bbacd8",
  "target": "00bbacec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

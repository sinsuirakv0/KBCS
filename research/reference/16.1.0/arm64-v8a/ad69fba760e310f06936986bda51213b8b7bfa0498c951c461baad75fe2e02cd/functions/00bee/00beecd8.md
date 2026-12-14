# 00beecd8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00beb39c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb39c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/no_difference_in_scope-0009.md#compare-0600e09215c15e2e96cbb3160cd28147)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00beecd8",
  "name": "FUN_00beecd8",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fe13d653461dbdd29598c53323ffccce27d1e63f8001939693b391961ff7d830",
  "source_text_sha256": "fe13d653461dbdd29598c53323ffccce27d1e63f8001939693b391961ff7d830",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00beecd8",
        "00beedff"
      ]
    ],
    "bytes_sha256": "972c95a5c2a01bd6e217f2d0507d7d865801cd5921bc1c2a362d08de7b00b0ca",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00be7d04](../00be7/00be7d04.md)
- [00beea18](../00bee/00beea18.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1481 bytes

~~~c

void FUN_00beecd8(char *param_1,char *param_2,char *param_3,char *param_4,char *param_5)

{
  char cVar1;
  char cVar2;
  char cVar3;
  
  cVar1 = *param_2;
  cVar2 = *param_1;
  cVar3 = *param_3;
  if (cVar1 < cVar2) {
    if (cVar3 < cVar1) {
      *param_1 = cVar3;
    }
    else {
      *param_1 = cVar1;
      *param_2 = cVar2;
      cVar3 = *param_3;
      if (cVar2 <= cVar3) goto LAB_00beed58;
      *param_2 = cVar3;
    }
    *param_3 = cVar2;
    cVar3 = cVar2;
  }
  else if (cVar3 < cVar1) {
    *param_2 = cVar3;
    *param_3 = cVar1;
    cVar2 = *param_1;
    cVar3 = cVar1;
    if (*param_2 < cVar2) {
      *param_1 = *param_2;
      *param_2 = cVar2;
      cVar3 = *param_3;
    }
  }
LAB_00beed58:
  if (*param_4 < cVar3) {
    *param_3 = *param_4;
    *param_4 = cVar3;
    cVar3 = *param_2;
    if (*param_3 < cVar3) {
      *param_2 = *param_3;
      *param_3 = cVar3;
      cVar3 = *param_1;
      if (*param_2 < cVar3) {
        *param_1 = *param_2;
        *param_2 = cVar3;
      }
    }
  }
  cVar3 = *param_4;
  if (*param_5 < cVar3) {
    *param_4 = *param_5;
    *param_5 = cVar3;
    cVar3 = *param_3;
    if (*param_4 < cVar3) {
      *param_3 = *param_4;
      *param_4 = cVar3;
      cVar3 = *param_2;
      if (*param_3 < cVar3) {
        *param_2 = *param_3;
        *param_3 = cVar3;
        cVar3 = *param_1;
        if (*param_2 < cVar3) {
          *param_1 = *param_2;
          *param_2 = cVar3;
        }
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00beecd8"></a> `00beecd8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00beecdc"></a> `00beecdc` | `28 00 c0 39` | ldrsb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beece0"></a> `00beece0` | `09 00 c0 39` | ldrsb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beece4"></a> `00beece4` | `4a 00 c0 39` | ldrsb w10,[x2] | `FALL_THROUGH`
<a id="insn-00beece8"></a> `00beece8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beecec"></a> `00beecec` | `aa 00 00 54` | b.ge 0x00beed00 | `CONDITIONAL_JUMP`
<a id="insn-00beecf0"></a> `00beecf0` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00beecf4"></a> `00beecf4` | `ea 01 00 54` | b.ge 0x00beed30 | `CONDITIONAL_JUMP`
<a id="insn-00beecf8"></a> `00beecf8` | `0a 00 00 39` | strb w10,[x0] | `FALL_THROUGH`
<a id="insn-00beecfc"></a> `00beecfc` | `13 00 00 14` | b 0x00beed48 | `UNCONDITIONAL_JUMP`
<a id="insn-00beed00"></a> `00beed00` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00beed04"></a> `00beed04` | `8a 02 00 54` | b.ge 0x00beed54 | `CONDITIONAL_JUMP`
<a id="insn-00beed08"></a> `00beed08` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00beed0c"></a> `00beed0c` | `48 00 00 39` | strb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beed10"></a> `00beed10` | `29 00 c0 39` | ldrsb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beed14"></a> `00beed14` | `0a 00 c0 39` | ldrsb w10,[x0] | `FALL_THROUGH`
<a id="insn-00beed18"></a> `00beed18` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00beed1c"></a> `00beed1c` | `ea 01 00 54` | b.ge 0x00beed58 | `CONDITIONAL_JUMP`
<a id="insn-00beed20"></a> `00beed20` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beed24"></a> `00beed24` | `2a 00 00 39` | strb w10,[x1] | `FALL_THROUGH`
<a id="insn-00beed28"></a> `00beed28` | `48 00 40 39` | ldrb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beed2c"></a> `00beed2c` | `0b 00 00 14` | b 0x00beed58 | `UNCONDITIONAL_JUMP`
<a id="insn-00beed30"></a> `00beed30` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beed34"></a> `00beed34` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beed38"></a> `00beed38` | `48 00 c0 39` | ldrsb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beed3c"></a> `00beed3c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beed40"></a> `00beed40` | `ca 00 00 54` | b.ge 0x00beed58 | `CONDITIONAL_JUMP`
<a id="insn-00beed44"></a> `00beed44` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beed48"></a> `00beed48` | `e8 03 09 2a` | mov w8,w9 | `FALL_THROUGH`
<a id="insn-00beed4c"></a> `00beed4c` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00beed50"></a> `00beed50` | `02 00 00 14` | b 0x00beed58 | `UNCONDITIONAL_JUMP`
<a id="insn-00beed54"></a> `00beed54` | `e8 03 0a 2a` | mov w8,w10 | `FALL_THROUGH`
<a id="insn-00beed58"></a> `00beed58` | `69 00 c0 39` | ldrsb w9,[x3] | `FALL_THROUGH`
<a id="insn-00beed5c"></a> `00beed5c` | `3f 81 28 6b` | cmp w9,w8, SXTB  | `FALL_THROUGH`
<a id="insn-00beed60"></a> `00beed60` | `ea 01 00 54` | b.ge 0x00beed9c | `CONDITIONAL_JUMP`
<a id="insn-00beed64"></a> `00beed64` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00beed68"></a> `00beed68` | `68 00 00 39` | strb w8,[x3] | `FALL_THROUGH`
<a id="insn-00beed6c"></a> `00beed6c` | `48 00 c0 39` | ldrsb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beed70"></a> `00beed70` | `29 00 c0 39` | ldrsb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beed74"></a> `00beed74` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beed78"></a> `00beed78` | `2a 01 00 54` | b.ge 0x00beed9c | `CONDITIONAL_JUMP`
<a id="insn-00beed7c"></a> `00beed7c` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beed80"></a> `00beed80` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00beed84"></a> `00beed84` | `28 00 c0 39` | ldrsb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beed88"></a> `00beed88` | `09 00 c0 39` | ldrsb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beed8c"></a> `00beed8c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beed90"></a> `00beed90` | `6a 00 00 54` | b.ge 0x00beed9c | `CONDITIONAL_JUMP`
<a id="insn-00beed94"></a> `00beed94` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beed98"></a> `00beed98` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beed9c"></a> `00beed9c` | `88 00 c0 39` | ldrsb w8,[x4] | `FALL_THROUGH`
<a id="insn-00beeda0"></a> `00beeda0` | `69 00 c0 39` | ldrsb w9,[x3] | `FALL_THROUGH`
<a id="insn-00beeda4"></a> `00beeda4` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beeda8"></a> `00beeda8` | `aa 02 00 54` | b.ge 0x00beedfc | `CONDITIONAL_JUMP`
<a id="insn-00beedac"></a> `00beedac` | `68 00 00 39` | strb w8,[x3] | `FALL_THROUGH`
<a id="insn-00beedb0"></a> `00beedb0` | `89 00 00 39` | strb w9,[x4] | `FALL_THROUGH`
<a id="insn-00beedb4"></a> `00beedb4` | `68 00 c0 39` | ldrsb w8,[x3] | `FALL_THROUGH`
<a id="insn-00beedb8"></a> `00beedb8` | `49 00 c0 39` | ldrsb w9,[x2] | `FALL_THROUGH`
<a id="insn-00beedbc"></a> `00beedbc` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beedc0"></a> `00beedc0` | `ea 01 00 54` | b.ge 0x00beedfc | `CONDITIONAL_JUMP`
<a id="insn-00beedc4"></a> `00beedc4` | `48 00 00 39` | strb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beedc8"></a> `00beedc8` | `69 00 00 39` | strb w9,[x3] | `FALL_THROUGH`
<a id="insn-00beedcc"></a> `00beedcc` | `48 00 c0 39` | ldrsb w8,[x2] | `FALL_THROUGH`
<a id="insn-00beedd0"></a> `00beedd0` | `29 00 c0 39` | ldrsb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beedd4"></a> `00beedd4` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beedd8"></a> `00beedd8` | `2a 01 00 54` | b.ge 0x00beedfc | `CONDITIONAL_JUMP`
<a id="insn-00beeddc"></a> `00beeddc` | `28 00 00 39` | strb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beede0"></a> `00beede0` | `49 00 00 39` | strb w9,[x2] | `FALL_THROUGH`
<a id="insn-00beede4"></a> `00beede4` | `28 00 c0 39` | ldrsb w8,[x1] | `FALL_THROUGH`
<a id="insn-00beede8"></a> `00beede8` | `09 00 c0 39` | ldrsb w9,[x0] | `FALL_THROUGH`
<a id="insn-00beedec"></a> `00beedec` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00beedf0"></a> `00beedf0` | `6a 00 00 54` | b.ge 0x00beedfc | `CONDITIONAL_JUMP`
<a id="insn-00beedf4"></a> `00beedf4` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00beedf8"></a> `00beedf8` | `29 00 00 39` | strb w9,[x1] | `FALL_THROUGH`
<a id="insn-00beedfc"></a> `00beedfc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00beecd8`](#insn-00beecd8) 範囲 `[['00beecd8', '00beecef']]`
  - `CONDITIONAL_JUMP` [`00beecec`](#insn-00beecec) → [`00beed00`](#insn-00beed00)
  - `FALL_THROUGH` [`00beecec`](#insn-00beecec) → [`00beecf0`](#insn-00beecf0)
- ブロック [`00beecf0`](#insn-00beecf0) 範囲 `[['00beecf0', '00beecf7']]`
  - `CONDITIONAL_JUMP` [`00beecf4`](#insn-00beecf4) → [`00beed30`](#insn-00beed30)
  - `FALL_THROUGH` [`00beecf4`](#insn-00beecf4) → [`00beecf8`](#insn-00beecf8)
- ブロック [`00beecf8`](#insn-00beecf8) 範囲 `[['00beecf8', '00beecff']]`
  - `UNCONDITIONAL_JUMP` [`00beecfc`](#insn-00beecfc) → [`00beed48`](#insn-00beed48)
- ブロック [`00beed00`](#insn-00beed00) 範囲 `[['00beed00', '00beed07']]`
  - `CONDITIONAL_JUMP` [`00beed04`](#insn-00beed04) → [`00beed54`](#insn-00beed54)
  - `FALL_THROUGH` [`00beed04`](#insn-00beed04) → [`00beed08`](#insn-00beed08)
- ブロック [`00beed08`](#insn-00beed08) 範囲 `[['00beed08', '00beed1f']]`
  - `CONDITIONAL_JUMP` [`00beed1c`](#insn-00beed1c) → [`00beed58`](#insn-00beed58)
  - `FALL_THROUGH` [`00beed1c`](#insn-00beed1c) → [`00beed20`](#insn-00beed20)
- ブロック [`00beed20`](#insn-00beed20) 範囲 `[['00beed20', '00beed2f']]`
  - `UNCONDITIONAL_JUMP` [`00beed2c`](#insn-00beed2c) → [`00beed58`](#insn-00beed58)
- ブロック [`00beed30`](#insn-00beed30) 範囲 `[['00beed30', '00beed43']]`
  - `CONDITIONAL_JUMP` [`00beed40`](#insn-00beed40) → [`00beed58`](#insn-00beed58)
  - `FALL_THROUGH` [`00beed40`](#insn-00beed40) → [`00beed44`](#insn-00beed44)
- ブロック [`00beed44`](#insn-00beed44) 範囲 `[['00beed44', '00beed47']]`
  - `FALL_THROUGH` [`00beed44`](#insn-00beed44) → [`00beed48`](#insn-00beed48)
- ブロック [`00beed48`](#insn-00beed48) 範囲 `[['00beed48', '00beed53']]`
  - `UNCONDITIONAL_JUMP` [`00beed50`](#insn-00beed50) → [`00beed58`](#insn-00beed58)
- ブロック [`00beed54`](#insn-00beed54) 範囲 `[['00beed54', '00beed57']]`
  - `FALL_THROUGH` [`00beed54`](#insn-00beed54) → [`00beed58`](#insn-00beed58)
- ブロック [`00beed58`](#insn-00beed58) 範囲 `[['00beed58', '00beed63']]`
  - `CONDITIONAL_JUMP` [`00beed60`](#insn-00beed60) → [`00beed9c`](#insn-00beed9c)
  - `FALL_THROUGH` [`00beed60`](#insn-00beed60) → [`00beed64`](#insn-00beed64)
- ブロック [`00beed64`](#insn-00beed64) 範囲 `[['00beed64', '00beed7b']]`
  - `CONDITIONAL_JUMP` [`00beed78`](#insn-00beed78) → [`00beed9c`](#insn-00beed9c)
  - `FALL_THROUGH` [`00beed78`](#insn-00beed78) → [`00beed7c`](#insn-00beed7c)
- ブロック [`00beed7c`](#insn-00beed7c) 範囲 `[['00beed7c', '00beed93']]`
  - `CONDITIONAL_JUMP` [`00beed90`](#insn-00beed90) → [`00beed9c`](#insn-00beed9c)
  - `FALL_THROUGH` [`00beed90`](#insn-00beed90) → [`00beed94`](#insn-00beed94)
- ブロック [`00beed94`](#insn-00beed94) 範囲 `[['00beed94', '00beed9b']]`
  - `FALL_THROUGH` [`00beed98`](#insn-00beed98) → [`00beed9c`](#insn-00beed9c)
- ブロック [`00beed9c`](#insn-00beed9c) 範囲 `[['00beed9c', '00beedab']]`
  - `CONDITIONAL_JUMP` [`00beeda8`](#insn-00beeda8) → [`00beedfc`](#insn-00beedfc)
  - `FALL_THROUGH` [`00beeda8`](#insn-00beeda8) → [`00beedac`](#insn-00beedac)
- ブロック [`00beedac`](#insn-00beedac) 範囲 `[['00beedac', '00beedc3']]`
  - `CONDITIONAL_JUMP` [`00beedc0`](#insn-00beedc0) → [`00beedfc`](#insn-00beedfc)
  - `FALL_THROUGH` [`00beedc0`](#insn-00beedc0) → [`00beedc4`](#insn-00beedc4)
- ブロック [`00beedc4`](#insn-00beedc4) 範囲 `[['00beedc4', '00beeddb']]`
  - `CONDITIONAL_JUMP` [`00beedd8`](#insn-00beedd8) → [`00beedfc`](#insn-00beedfc)
  - `FALL_THROUGH` [`00beedd8`](#insn-00beedd8) → [`00beeddc`](#insn-00beeddc)
- ブロック [`00beeddc`](#insn-00beeddc) 範囲 `[['00beeddc', '00beedf3']]`
  - `CONDITIONAL_JUMP` [`00beedf0`](#insn-00beedf0) → [`00beedfc`](#insn-00beedfc)
  - `FALL_THROUGH` [`00beedf0`](#insn-00beedf0) → [`00beedf4`](#insn-00beedf4)
- ブロック [`00beedf4`](#insn-00beedf4) 範囲 `[['00beedf4', '00beedfb']]`
  - `FALL_THROUGH` [`00beedf8`](#insn-00beedf8) → [`00beedfc`](#insn-00beedfc)
- ブロック [`00beedfc`](#insn-00beedfc) 範囲 `[['00beedfc', '00beedff']]`

## 命令位置別の参照

- [`00beecec`](#insn-00beecec) → [`00beed00`](#insn-00beed00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beecf4`](#insn-00beecf4) → [`00beed30`](#insn-00beed30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beecfc`](#insn-00beecfc) → [`00beed48`](#insn-00beed48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed04`](#insn-00beed04) → [`00beed54`](#insn-00beed54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed1c`](#insn-00beed1c) → [`00beed58`](#insn-00beed58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed2c`](#insn-00beed2c) → [`00beed58`](#insn-00beed58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed40`](#insn-00beed40) → [`00beed58`](#insn-00beed58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed50`](#insn-00beed50) → [`00beed58`](#insn-00beed58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed60`](#insn-00beed60) → [`00beed9c`](#insn-00beed9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed78`](#insn-00beed78) → [`00beed9c`](#insn-00beed9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beed90`](#insn-00beed90) → [`00beed9c`](#insn-00beed9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beeda8`](#insn-00beeda8) → [`00beedfc`](#insn-00beedfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beedc0`](#insn-00beedc0) → [`00beedfc`](#insn-00beedfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beedd8`](#insn-00beedd8) → [`00beedfc`](#insn-00beedfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00beedf0`](#insn-00beedf0) → [`00beedfc`](#insn-00beedfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00beecec`](#insn-00beecec)

~~~json
{
  "source": "00beecec",
  "target": "00beed00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beecf4`](#insn-00beecf4)

~~~json
{
  "source": "00beecf4",
  "target": "00beed30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beecfc`](#insn-00beecfc)

~~~json
{
  "source": "00beecfc",
  "target": "00beed48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed04`](#insn-00beed04)

~~~json
{
  "source": "00beed04",
  "target": "00beed54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed1c`](#insn-00beed1c)

~~~json
{
  "source": "00beed1c",
  "target": "00beed58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed2c`](#insn-00beed2c)

~~~json
{
  "source": "00beed2c",
  "target": "00beed58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed40`](#insn-00beed40)

~~~json
{
  "source": "00beed40",
  "target": "00beed58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed50`](#insn-00beed50)

~~~json
{
  "source": "00beed50",
  "target": "00beed58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed60`](#insn-00beed60)

~~~json
{
  "source": "00beed60",
  "target": "00beed9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed78`](#insn-00beed78)

~~~json
{
  "source": "00beed78",
  "target": "00beed9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beed90`](#insn-00beed90)

~~~json
{
  "source": "00beed90",
  "target": "00beed9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beeda8`](#insn-00beeda8)

~~~json
{
  "source": "00beeda8",
  "target": "00beedfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beedc0`](#insn-00beedc0)

~~~json
{
  "source": "00beedc0",
  "target": "00beedfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beedd8`](#insn-00beedd8)

~~~json
{
  "source": "00beedd8",
  "target": "00beedfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00beedf0`](#insn-00beedf0)

~~~json
{
  "source": "00beedf0",
  "target": "00beedfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

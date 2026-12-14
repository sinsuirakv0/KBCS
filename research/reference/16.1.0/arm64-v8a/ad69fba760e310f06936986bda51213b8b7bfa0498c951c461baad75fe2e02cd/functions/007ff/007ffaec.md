# 007ffaec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007fd46c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd46c.md) · 移動量 `+0x2680`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0039.md#compare-8f8df7e4d736effd44bd110c06faf336)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007ffaec",
  "name": "FUN_007ffaec",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ccdbbd39b58f6436546f040b482a426334305a4616cf1d2626bfaea5eb139de1",
  "source_text_sha256": "ccdbbd39b58f6436546f040b482a426334305a4616cf1d2626bfaea5eb139de1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007ffaec",
        "007ffb33"
      ]
    ],
    "bytes_sha256": "abe90e19345945853ad2552d8bd2d6a8e9a9d3740c7801344fb18617476a9310",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [008bccc4](../008bc/008bccc4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 310 bytes

~~~c

void FUN_007ffaec(undefined8 param_1,undefined8 *param_2,int *param_3,int *param_4)

{
  undefined8 uVar1;
  undefined8 uVar2;
  
  if ((*param_3 == 2) && (*param_4 == 0)) {
    uVar2 = *param_2;
    uVar1 = FUN_0047d294();
    FUN_0047f374(uVar1,0xb,0);
    FUN_008bccc4(uVar2);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007ffaec"></a> `007ffaec` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-007ffaf0"></a> `007ffaf0` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-007ffaf4"></a> `007ffaf4` | `e1 01 00 54` | b.ne 0x007ffb30 | `CONDITIONAL_JUMP`
<a id="insn-007ffaf8"></a> `007ffaf8` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-007ffafc"></a> `007ffafc` | `a8 01 00 35` | cbnz w8,0x007ffb30 | `CONDITIONAL_JUMP`
<a id="insn-007ffb00"></a> `007ffb00` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-007ffb04"></a> `007ffb04` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007ffb08"></a> `007ffb08` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007ffb0c"></a> `007ffb0c` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-007ffb10"></a> `007ffb10` | `e1 f5 f1 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-007ffb14"></a> `007ffb14` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-007ffb18"></a> `007ffb18` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-007ffb1c"></a> `007ffb1c` | `16 fe f1 97` | bl 0x0047f374 | `UNCONDITIONAL_CALL`
<a id="insn-007ffb20"></a> `007ffb20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007ffb24"></a> `007ffb24` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007ffb28"></a> `007ffb28` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007ffb2c"></a> `007ffb2c` | `66 f4 02 14` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-007ffb30"></a> `007ffb30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007ffaec`](#insn-007ffaec) 範囲 `[['007ffaec', '007ffaf7']]`
  - `CONDITIONAL_JUMP` [`007ffaf4`](#insn-007ffaf4) → [`007ffb30`](#insn-007ffb30)
  - `FALL_THROUGH` [`007ffaf4`](#insn-007ffaf4) → [`007ffaf8`](#insn-007ffaf8)
- ブロック [`007ffaf8`](#insn-007ffaf8) 範囲 `[['007ffaf8', '007ffaff']]`
  - `CONDITIONAL_JUMP` [`007ffafc`](#insn-007ffafc) → [`007ffb30`](#insn-007ffb30)
  - `FALL_THROUGH` [`007ffafc`](#insn-007ffafc) → [`007ffb00`](#insn-007ffb00)
- ブロック [`007ffb00`](#insn-007ffb00) 範囲 `[['007ffb00', '007ffb2f']]`
- ブロック [`007ffb30`](#insn-007ffb30) 範囲 `[['007ffb30', '007ffb33']]`

## 命令位置別の参照

- [`007ffaf4`](#insn-007ffaf4) → [`007ffb30`](#insn-007ffb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffafc`](#insn-007ffafc) → [`007ffb30`](#insn-007ffb30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffb00`](#insn-007ffb00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffb04`](#insn-007ffb04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffb10`](#insn-007ffb10) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`007ffb1c`](#insn-007ffb1c) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`007ffb24`](#insn-007ffb24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffb28`](#insn-007ffb28) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007ffb2c`](#insn-007ffb2c) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007ffaf4`](#insn-007ffaf4)

~~~json
{
  "source": "007ffaf4",
  "target": "007ffb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffafc`](#insn-007ffafc)

~~~json
{
  "source": "007ffafc",
  "target": "007ffb30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffb00`](#insn-007ffb00)

~~~json
{
  "source": "007ffb00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffb04`](#insn-007ffb04)

~~~json
{
  "source": "007ffb04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffb10`](#insn-007ffb10)

~~~json
{
  "source": "007ffb10",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ffb1c`](#insn-007ffb1c)

~~~json
{
  "source": "007ffb1c",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007ffb24`](#insn-007ffb24)

~~~json
{
  "source": "007ffb24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffb28`](#insn-007ffb28)

~~~json
{
  "source": "007ffb28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007ffb2c`](#insn-007ffb2c)

~~~json
{
  "source": "007ffb2c",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 007fabec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007f8578`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8578.md) · 移動量 `+0x2674`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0005.md#compare-8b428d489cedeac98cb916e7790545c6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007fabec",
  "name": "FUN_007fabec",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d66b85544128734d6c664d7fa7f9d0a7a9d220ed5076996f7c38f48af8356bdb",
  "source_text_sha256": "d66b85544128734d6c664d7fa7f9d0a7a9d220ed5076996f7c38f48af8356bdb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007fabec",
        "007fac33"
      ]
    ],
    "bytes_sha256": "3f7ef66a65f154167b702f86d0e1511b8d7e8f68775d812e3728e08baa039b9b",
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

void FUN_007fabec(undefined8 param_1,undefined8 *param_2,int *param_3,int *param_4)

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
<a id="insn-007fabec"></a> `007fabec` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-007fabf0"></a> `007fabf0` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-007fabf4"></a> `007fabf4` | `e1 01 00 54` | b.ne 0x007fac30 | `CONDITIONAL_JUMP`
<a id="insn-007fabf8"></a> `007fabf8` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-007fabfc"></a> `007fabfc` | `a8 01 00 35` | cbnz w8,0x007fac30 | `CONDITIONAL_JUMP`
<a id="insn-007fac00"></a> `007fac00` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-007fac04"></a> `007fac04` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fac08"></a> `007fac08` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-007fac0c"></a> `007fac0c` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-007fac10"></a> `007fac10` | `a1 09 f2 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-007fac14"></a> `007fac14` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-007fac18"></a> `007fac18` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-007fac1c"></a> `007fac1c` | `d6 11 f2 97` | bl 0x0047f374 | `UNCONDITIONAL_CALL`
<a id="insn-007fac20"></a> `007fac20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-007fac24"></a> `007fac24` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-007fac28"></a> `007fac28` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-007fac2c"></a> `007fac2c` | `26 08 03 14` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-007fac30"></a> `007fac30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007fabec`](#insn-007fabec) 範囲 `[['007fabec', '007fabf7']]`
  - `CONDITIONAL_JUMP` [`007fabf4`](#insn-007fabf4) → [`007fac30`](#insn-007fac30)
  - `FALL_THROUGH` [`007fabf4`](#insn-007fabf4) → [`007fabf8`](#insn-007fabf8)
- ブロック [`007fabf8`](#insn-007fabf8) 範囲 `[['007fabf8', '007fabff']]`
  - `CONDITIONAL_JUMP` [`007fabfc`](#insn-007fabfc) → [`007fac30`](#insn-007fac30)
  - `FALL_THROUGH` [`007fabfc`](#insn-007fabfc) → [`007fac00`](#insn-007fac00)
- ブロック [`007fac00`](#insn-007fac00) 範囲 `[['007fac00', '007fac2f']]`
- ブロック [`007fac30`](#insn-007fac30) 範囲 `[['007fac30', '007fac33']]`

## 命令位置別の参照

- [`007fabf4`](#insn-007fabf4) → [`007fac30`](#insn-007fac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fabfc`](#insn-007fabfc) → [`007fac30`](#insn-007fac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fac00`](#insn-007fac00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fac04`](#insn-007fac04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fac10`](#insn-007fac10) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`007fac1c`](#insn-007fac1c) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`007fac24`](#insn-007fac24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fac28`](#insn-007fac28) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`007fac2c`](#insn-007fac2c) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007fabf4`](#insn-007fabf4)

~~~json
{
  "source": "007fabf4",
  "target": "007fac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fabfc`](#insn-007fabfc)

~~~json
{
  "source": "007fabfc",
  "target": "007fac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fac00`](#insn-007fac00)

~~~json
{
  "source": "007fac00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fac04`](#insn-007fac04)

~~~json
{
  "source": "007fac04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fac10`](#insn-007fac10)

~~~json
{
  "source": "007fac10",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fac1c`](#insn-007fac1c)

~~~json
{
  "source": "007fac1c",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`007fac24`](#insn-007fac24)

~~~json
{
  "source": "007fac24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fac28`](#insn-007fac28)

~~~json
{
  "source": "007fac28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`007fac2c`](#insn-007fac2c)

~~~json
{
  "source": "007fac2c",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~

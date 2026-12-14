# 008ebdbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008e95e0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95e0.md) · 移動量 `+0x27dc`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0020.md#compare-f77dc94cc5863ea9504cee849c18f296)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ebdbc",
  "name": "FUN_008ebdbc",
  "size": 120,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "65a12f404dd76bca9dbfba2c07ebf110d8e87733005f5edf9dfdb2c0bb3f5b47",
  "source_text_sha256": "65a12f404dd76bca9dbfba2c07ebf110d8e87733005f5edf9dfdb2c0bb3f5b47",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ebdbc",
        "008ebe33"
      ]
    ],
    "bytes_sha256": "6c21a3f9e1e141c00f97ad80c042176faa365938a23d69eb3f34c3a60e987085",
    "instruction_count": 30,
    "instruction_bytes": 120,
    "body_bytes": 120,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 590 bytes

~~~c

void FUN_008ebdbc(undefined8 *param_1)

{
  void *pvVar1;
  void *pvVar2;
  void *pvVar3;
  
  pvVar2 = (void *)*param_1;
  if (pvVar2 == (void *)0x0) {
    return;
  }
  pvVar3 = (void *)param_1[1];
  pvVar1 = pvVar2;
  if (pvVar3 != pvVar2) {
    do {
      pvVar1 = *(void **)((long)pvVar3 + -0x18);
      if (pvVar1 != (void *)0x0) {
        *(void **)((long)pvVar3 + -0x10) = pvVar1;
        _ZdlPv(pvVar1);
      }
      pvVar3 = (void *)((long)pvVar3 + -0x28);
    } while (pvVar3 != pvVar2);
    pvVar1 = (void *)*param_1;
  }
  param_1[1] = pvVar2;
  _ZdlPv(pvVar1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008ebdbc"></a> `008ebdbc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-008ebdc0"></a> `008ebdc0` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ebdc4"></a> `008ebdc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ebdc8"></a> `008ebdc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008ebdcc"></a> `008ebdcc` | `14 00 40 f9` | ldr x20,[x0] | `FALL_THROUGH`
<a id="insn-008ebdd0"></a> `008ebdd0` | `b4 02 00 b4` | cbz x20,0x008ebe24 | `CONDITIONAL_JUMP`
<a id="insn-008ebdd4"></a> `008ebdd4` | `15 04 40 f9` | ldr x21,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-008ebdd8"></a> `008ebdd8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-008ebddc"></a> `008ebddc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-008ebde0"></a> `008ebde0` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008ebde4"></a> `008ebde4` | `a1 00 00 54` | b.ne 0x008ebdf8 | `CONDITIONAL_JUMP`
<a id="insn-008ebde8"></a> `008ebde8` | `0a 00 00 14` | b 0x008ebe10 | `UNCONDITIONAL_JUMP`
<a id="insn-008ebdec"></a> `008ebdec` | `b5 a2 00 d1` | sub x21,x21,#0x28 | `FALL_THROUGH`
<a id="insn-008ebdf0"></a> `008ebdf0` | `bf 02 14 eb` | cmp x21,x20 | `FALL_THROUGH`
<a id="insn-008ebdf4"></a> `008ebdf4` | `c0 00 00 54` | b.eq 0x008ebe0c | `CONDITIONAL_JUMP`
<a id="insn-008ebdf8"></a> `008ebdf8` | `a0 82 5e f8` | ldur x0,[x21, #-0x18] | `FALL_THROUGH`
<a id="insn-008ebdfc"></a> `008ebdfc` | `80 ff ff b4` | cbz x0,0x008ebdec | `CONDITIONAL_JUMP`
<a id="insn-008ebe00"></a> `008ebe00` | `a0 02 1f f8` | stur x0,[x21, #-0x10] | `FALL_THROUGH`
<a id="insn-008ebe04"></a> `008ebe04` | `3f c3 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ebe08"></a> `008ebe08` | `f9 ff ff 17` | b 0x008ebdec | `UNCONDITIONAL_JUMP`
<a id="insn-008ebe0c"></a> `008ebe0c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-008ebe10"></a> `008ebe10` | `74 06 00 f9` | str x20,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-008ebe14"></a> `008ebe14` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ebe18"></a> `008ebe18` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ebe1c"></a> `008ebe1c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-008ebe20"></a> `008ebe20` | `38 c3 0d 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-008ebe24"></a> `008ebe24` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ebe28"></a> `008ebe28` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ebe2c"></a> `008ebe2c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-008ebe30"></a> `008ebe30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008ebdbc`](#insn-008ebdbc) 範囲 `[['008ebdbc', '008ebdd3']]`
  - `CONDITIONAL_JUMP` [`008ebdd0`](#insn-008ebdd0) → [`008ebe24`](#insn-008ebe24)
  - `FALL_THROUGH` [`008ebdd0`](#insn-008ebdd0) → [`008ebdd4`](#insn-008ebdd4)
- ブロック [`008ebdd4`](#insn-008ebdd4) 範囲 `[['008ebdd4', '008ebde7']]`
  - `CONDITIONAL_JUMP` [`008ebde4`](#insn-008ebde4) → [`008ebdf8`](#insn-008ebdf8)
  - `FALL_THROUGH` [`008ebde4`](#insn-008ebde4) → [`008ebde8`](#insn-008ebde8)
- ブロック [`008ebde8`](#insn-008ebde8) 範囲 `[['008ebde8', '008ebdeb']]`
  - `UNCONDITIONAL_JUMP` [`008ebde8`](#insn-008ebde8) → [`008ebe10`](#insn-008ebe10)
- ブロック [`008ebdec`](#insn-008ebdec) 範囲 `[['008ebdec', '008ebdf7']]`
  - `CONDITIONAL_JUMP` [`008ebdf4`](#insn-008ebdf4) → [`008ebe0c`](#insn-008ebe0c)
  - `FALL_THROUGH` [`008ebdf4`](#insn-008ebdf4) → [`008ebdf8`](#insn-008ebdf8)
- ブロック [`008ebdf8`](#insn-008ebdf8) 範囲 `[['008ebdf8', '008ebdff']]`
  - `CONDITIONAL_JUMP` [`008ebdfc`](#insn-008ebdfc) → [`008ebdec`](#insn-008ebdec)
  - `FALL_THROUGH` [`008ebdfc`](#insn-008ebdfc) → [`008ebe00`](#insn-008ebe00)
- ブロック [`008ebe00`](#insn-008ebe00) 範囲 `[['008ebe00', '008ebe0b']]`
  - `UNCONDITIONAL_JUMP` [`008ebe08`](#insn-008ebe08) → [`008ebdec`](#insn-008ebdec)
- ブロック [`008ebe0c`](#insn-008ebe0c) 範囲 `[['008ebe0c', '008ebe0f']]`
  - `FALL_THROUGH` [`008ebe0c`](#insn-008ebe0c) → [`008ebe10`](#insn-008ebe10)
- ブロック [`008ebe10`](#insn-008ebe10) 範囲 `[['008ebe10', '008ebe23']]`
- ブロック [`008ebe24`](#insn-008ebe24) 範囲 `[['008ebe24', '008ebe33']]`

## 命令位置別の参照

- [`008ebdbc`](#insn-008ebdbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebdc0`](#insn-008ebdc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebdc4`](#insn-008ebdc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebdd0`](#insn-008ebdd0) → [`008ebe24`](#insn-008ebe24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebde4`](#insn-008ebde4) → [`008ebdf8`](#insn-008ebdf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebde8`](#insn-008ebde8) → [`008ebe10`](#insn-008ebe10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebdf4`](#insn-008ebdf4) → [`008ebe0c`](#insn-008ebe0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebdfc`](#insn-008ebdfc) → [`008ebdec`](#insn-008ebdec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe04`](#insn-008ebe04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ebe08`](#insn-008ebe08) → [`008ebdec`](#insn-008ebdec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe14`](#insn-008ebe14) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe18`](#insn-008ebe18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe1c`](#insn-008ebe1c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe20`](#insn-008ebe20) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ebe24`](#insn-008ebe24) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe28`](#insn-008ebe28) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ebe2c`](#insn-008ebe2c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ebdbc`](#insn-008ebdbc)

~~~json
{
  "source": "008ebdbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebdc0`](#insn-008ebdc0)

~~~json
{
  "source": "008ebdc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebdc4`](#insn-008ebdc4)

~~~json
{
  "source": "008ebdc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebdd0`](#insn-008ebdd0)

~~~json
{
  "source": "008ebdd0",
  "target": "008ebe24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebde4`](#insn-008ebde4)

~~~json
{
  "source": "008ebde4",
  "target": "008ebdf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebde8`](#insn-008ebde8)

~~~json
{
  "source": "008ebde8",
  "target": "008ebe10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebdf4`](#insn-008ebdf4)

~~~json
{
  "source": "008ebdf4",
  "target": "008ebe0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebdfc`](#insn-008ebdfc)

~~~json
{
  "source": "008ebdfc",
  "target": "008ebdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe04`](#insn-008ebe04)

~~~json
{
  "source": "008ebe04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebe08`](#insn-008ebe08)

~~~json
{
  "source": "008ebe08",
  "target": "008ebdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe14`](#insn-008ebe14)

~~~json
{
  "source": "008ebe14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe18`](#insn-008ebe18)

~~~json
{
  "source": "008ebe18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe1c`](#insn-008ebe1c)

~~~json
{
  "source": "008ebe1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe20`](#insn-008ebe20)

~~~json
{
  "source": "008ebe20",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ebe24`](#insn-008ebe24)

~~~json
{
  "source": "008ebe24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe28`](#insn-008ebe28)

~~~json
{
  "source": "008ebe28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ebe2c`](#insn-008ebe2c)

~~~json
{
  "source": "008ebe2c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 009bbdac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `009b8c64`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8c64.md) · 移動量 `+0x3148`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0053.md#compare-cc146bd01d50900812ccfcdda2a602e5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009bbdac",
  "name": "FUN_009bbdac",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bafb5e5912e5fef2cdbef66d489d61050a18c9e937dd9dba1e8e3b349124ddbd",
  "source_text_sha256": "bafb5e5912e5fef2cdbef66d489d61050a18c9e937dd9dba1e8e3b349124ddbd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009bbdac",
        "009bbe07"
      ]
    ],
    "bytes_sha256": "50d68516d1ad02d9e776614cde22d464138868a271c3097e0413382bf79d8c7d",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 411 bytes

~~~c

void FUN_009bbdac(undefined8 *param_1)

{
  long *plVar1;
  long *plVar2;
  long lVar3;
  
  plVar1 = (long *)param_1[6];
  plVar2 = param_1 + 2;
  *param_1 = &PTR_FUN_00c8e2e0;
  if (plVar1 == plVar2) {
    lVar3 = 0x20;
  }
  else {
    if (plVar1 == (long *)0x0) goto LAB_009bbdf8;
    lVar3 = 0x28;
    plVar2 = plVar1;
  }
  (**(code **)(*plVar2 + lVar3))();
LAB_009bbdf8:
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009bbdac"></a> `009bbdac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-009bbdb0"></a> `009bbdb0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009bbdb4"></a> `009bbdb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009bbdb8"></a> `009bbdb8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-009bbdbc"></a> `009bbdbc` | `00 18 40 f9` | ldr x0,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-009bbdc0"></a> `009bbdc0` | `88 16 00 f0` | adrp x8,0xc8e000 | `FALL_THROUGH`
<a id="insn-009bbdc4"></a> `009bbdc4` | `08 81 0b 91` | add x8,x8,#0x2e0 | `FALL_THROUGH`
<a id="insn-009bbdc8"></a> `009bbdc8` | `69 42 00 91` | add x9,x19,#0x10 | `FALL_THROUGH`
<a id="insn-009bbdcc"></a> `009bbdcc` | `1f 00 09 eb` | cmp x0,x9 | `FALL_THROUGH`
<a id="insn-009bbdd0"></a> `009bbdd0` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-009bbdd4"></a> `009bbdd4` | `80 00 00 54` | b.eq 0x009bbde4 | `CONDITIONAL_JUMP`
<a id="insn-009bbdd8"></a> `009bbdd8` | `00 01 00 b4` | cbz x0,0x009bbdf8 | `CONDITIONAL_JUMP`
<a id="insn-009bbddc"></a> `009bbddc` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-009bbde0"></a> `009bbde0` | `03 00 00 14` | b 0x009bbdec | `UNCONDITIONAL_JUMP`
<a id="insn-009bbde4"></a> `009bbde4` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-009bbde8"></a> `009bbde8` | `e0 03 09 aa` | mov x0,x9 | `FALL_THROUGH`
<a id="insn-009bbdec"></a> `009bbdec` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-009bbdf0"></a> `009bbdf0` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-009bbdf4"></a> `009bbdf4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-009bbdf8"></a> `009bbdf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-009bbdfc"></a> `009bbdfc` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009bbe00"></a> `009bbe00` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-009bbe04"></a> `009bbe04` | `3f 83 0a 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009bbdac`](#insn-009bbdac) 範囲 `[['009bbdac', '009bbdd7']]`
  - `CONDITIONAL_JUMP` [`009bbdd4`](#insn-009bbdd4) → [`009bbde4`](#insn-009bbde4)
  - `FALL_THROUGH` [`009bbdd4`](#insn-009bbdd4) → [`009bbdd8`](#insn-009bbdd8)
- ブロック [`009bbdd8`](#insn-009bbdd8) 範囲 `[['009bbdd8', '009bbddb']]`
  - `CONDITIONAL_JUMP` [`009bbdd8`](#insn-009bbdd8) → [`009bbdf8`](#insn-009bbdf8)
  - `FALL_THROUGH` [`009bbdd8`](#insn-009bbdd8) → [`009bbddc`](#insn-009bbddc)
- ブロック [`009bbddc`](#insn-009bbddc) 範囲 `[['009bbddc', '009bbde3']]`
  - `UNCONDITIONAL_JUMP` [`009bbde0`](#insn-009bbde0) → [`009bbdec`](#insn-009bbdec)
- ブロック [`009bbde4`](#insn-009bbde4) 範囲 `[['009bbde4', '009bbdeb']]`
  - `FALL_THROUGH` [`009bbde8`](#insn-009bbde8) → [`009bbdec`](#insn-009bbdec)
- ブロック [`009bbdec`](#insn-009bbdec) 範囲 `[['009bbdec', '009bbdf7']]`
  - `FALL_THROUGH` [`009bbdf4`](#insn-009bbdf4) → [`009bbdf8`](#insn-009bbdf8)
- ブロック [`009bbdf8`](#insn-009bbdf8) 範囲 `[['009bbdf8', '009bbe07']]`

## 命令位置別の参照

- [`009bbdac`](#insn-009bbdac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbdb0`](#insn-009bbdb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbdd0`](#insn-009bbdd0) → `00c8e2e0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009bbdd4`](#insn-009bbdd4) → [`009bbde4`](#insn-009bbde4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbdd8`](#insn-009bbdd8) → [`009bbdf8`](#insn-009bbdf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbde0`](#insn-009bbde0) → [`009bbdec`](#insn-009bbdec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbdfc`](#insn-009bbdfc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbe00`](#insn-009bbe00) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbe04`](#insn-009bbe04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009bbdac`](#insn-009bbdac)

~~~json
{
  "source": "009bbdac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbdb0`](#insn-009bbdb0)

~~~json
{
  "source": "009bbdb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbdd0`](#insn-009bbdd0)

~~~json
{
  "source": "009bbdd0",
  "target": "00c8e2e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e2e0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009bbdd4`](#insn-009bbdd4)

~~~json
{
  "source": "009bbdd4",
  "target": "009bbde4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbdd8`](#insn-009bbdd8)

~~~json
{
  "source": "009bbdd8",
  "target": "009bbdf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbde0`](#insn-009bbde0)

~~~json
{
  "source": "009bbde0",
  "target": "009bbdec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbdfc`](#insn-009bbdfc)

~~~json
{
  "source": "009bbdfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbe00`](#insn-009bbe00)

~~~json
{
  "source": "009bbe00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbe04`](#insn-009bbe04)

~~~json
{
  "source": "009bbe04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

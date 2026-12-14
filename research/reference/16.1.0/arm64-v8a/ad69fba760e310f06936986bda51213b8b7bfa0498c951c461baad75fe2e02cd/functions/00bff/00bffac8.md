# 00bffac8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0141.md#review-543f32cda4f7ef6d6fb400b71c0f39dc)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffac8",
  "name": "FUN_00bffac8",
  "size": 116,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ebd692309ffc4e0c57493e3b9fc48c5b411f49b7b157ebfe46c56c9eb50f221e",
  "source_text_sha256": "ebd692309ffc4e0c57493e3b9fc48c5b411f49b7b157ebfe46c56c9eb50f221e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffac8",
        "00bffb3b"
      ]
    ],
    "bytes_sha256": "9a7b8fcada73ce5a664301162a4dd81718cb169c12d49cbc4e346f9a3da0c7e9",
    "instruction_count": 29,
    "instruction_bytes": 116,
    "body_bytes": 116,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00bfd260](../00bfd/00bfd260.md)
- [00c5cae0](../00c5c/00c5cae0.md)

## 関連文字列（未確認候補）

~~~text
"unspecified iostream_category error"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1054 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_00bffac8(undefined8 *param_1,undefined8 param_2,int param_3)

{
  undefined8 uVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  char *pcVar7;
  
  if ((param_3 != 1) && (param_3 < 0x1000)) {
    FUN_00bfd260();
    return;
  }
  pcVar7 = (char *)_Znwm(0x28);
  param_1[2] = pcVar7;
  uVar6 = _UNK_002c33a8;
  uVar5 = _DAT_002c33a0;
  uVar4 = s_unspecified_iostream_category_er_002bf7d3._24_8_;
  uVar3 = s_unspecified_iostream_category_er_002bf7d3._16_8_;
  uVar2 = s_unspecified_iostream_category_er_002bf7d3._8_8_;
  uVar1 = s_unspecified_iostream_category_er_002bf7d3._0_8_;
  pcVar7[0x1f] = 'r';
  pcVar7[0x20] = 'r';
  pcVar7[0x21] = 'o';
  pcVar7[0x22] = 'r';
  param_1[1] = uVar6;
  *param_1 = uVar5;
  *(undefined8 *)(pcVar7 + 8) = uVar2;
  *(undefined8 *)pcVar7 = uVar1;
  *(undefined8 *)(pcVar7 + 0x18) = uVar4;
  *(undefined8 *)(pcVar7 + 0x10) = uVar3;
  pcVar7[0x23] = '\0';
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffac8"></a> `00bffac8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bffacc"></a> `00bffacc` | `3f 04 00 71` | cmp w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bffad0"></a> `00bffad0` | `80 00 00 54` | b.eq 0x00bffae0 | `CONDITIONAL_JUMP`
<a id="insn-00bffad4"></a> `00bffad4` | `3f fc 3f 71` | cmp w1,#0xfff | `FALL_THROUGH`
<a id="insn-00bffad8"></a> `00bffad8` | `4c 00 00 54` | b.gt 0x00bffae0 | `CONDITIONAL_JUMP`
<a id="insn-00bffadc"></a> `00bffadc` | `e1 f5 ff 17` | b 0x00bfd260 | `CALL_TERMINATOR`
<a id="insn-00bffae0"></a> `00bffae0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffae4"></a> `00bffae4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bffae8"></a> `00bffae8` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffaec"></a> `00bffaec` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffaf0"></a> `00bffaf0` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00bffaf4"></a> `00bffaf4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bffaf8"></a> `00bffaf8` | `fa 73 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffafc"></a> `00bffafc` | `28 b6 ff 90` | adrp x8,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bffb00"></a> `00bffb00` | `49 4e 8e 52` | mov w9,#0x7272 | `FALL_THROUGH`
<a id="insn-00bffb04"></a> `00bffb04` | `60 0a 00 f9` | str x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bffb08"></a> `00bffb08` | `00 e9 c0 3d` | ldr q0,[x8, #0x3a0] | `FALL_THROUGH`
<a id="insn-00bffb0c"></a> `00bffb0c` | `08 b6 ff 90` | adrp x8,0x2bf000 | `FALL_THROUGH`
<a id="insn-00bffb10"></a> `00bffb10` | `08 4d 1f 91` | add x8,x8,#0x7d3 | `FALL_THROUGH`
<a id="insn-00bffb14"></a> `00bffb14` | `01 09 40 ad` | ldp q1,q2,[x8] | `FALL_THROUGH`
<a id="insn-00bffb18"></a> `00bffb18` | `e9 4d ae 72` | movk w9,#0x726f, LSL #16 | `FALL_THROUGH`
<a id="insn-00bffb1c"></a> `00bffb1c` | `09 f0 01 b8` | stur w9,[x0, #0x1f] | `FALL_THROUGH`
<a id="insn-00bffb20"></a> `00bffb20` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-00bffb24"></a> `00bffb24` | `01 08 00 ad` | stp q1,q2,[x0] | `FALL_THROUGH`
<a id="insn-00bffb28"></a> `00bffb28` | `1f 8c 00 39` | strb wzr,[x0, #0x23] | `FALL_THROUGH`
<a id="insn-00bffb2c"></a> `00bffb2c` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bffb30"></a> `00bffb30` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bffb34"></a> `00bffb34` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffb38"></a> `00bffb38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bffac8`](#insn-00bffac8) 範囲 `[['00bffac8', '00bffad3']]`
  - `CONDITIONAL_JUMP` [`00bffad0`](#insn-00bffad0) → [`00bffae0`](#insn-00bffae0)
  - `FALL_THROUGH` [`00bffad0`](#insn-00bffad0) → [`00bffad4`](#insn-00bffad4)
- ブロック [`00bffad4`](#insn-00bffad4) 範囲 `[['00bffad4', '00bffadb']]`
  - `CONDITIONAL_JUMP` [`00bffad8`](#insn-00bffad8) → [`00bffae0`](#insn-00bffae0)
  - `FALL_THROUGH` [`00bffad8`](#insn-00bffad8) → [`00bffadc`](#insn-00bffadc)
- ブロック [`00bffadc`](#insn-00bffadc) 範囲 `[['00bffadc', '00bffadf']]`
- ブロック [`00bffae0`](#insn-00bffae0) 範囲 `[['00bffae0', '00bffb3b']]`

## 命令位置別の参照

- [`00bffad0`](#insn-00bffad0) → [`00bffae0`](#insn-00bffae0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffad8`](#insn-00bffad8) → [`00bffae0`](#insn-00bffae0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffadc`](#insn-00bffadc) → [`00bfd260`](../00bfd/00bfd260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfd260` · 推定シンボル `None` · 推定型 `None`
- [`00bffae4`](#insn-00bffae4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffae8`](#insn-00bffae8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffaf8`](#insn-00bffaf8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bffb08`](#insn-00bffb08) → `002c33a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb14`](#insn-00bffb14) → `002bf7d3`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bffb14`](#insn-00bffb14) → `002bf7e3`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bffb2c`](#insn-00bffb2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb30`](#insn-00bffb30) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffad0`](#insn-00bffad0)

~~~json
{
  "source": "00bffad0",
  "target": "00bffae0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffad8`](#insn-00bffad8)

~~~json
{
  "source": "00bffad8",
  "target": "00bffae0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffadc`](#insn-00bffadc)

~~~json
{
  "source": "00bffadc",
  "target": "00bfd260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffae4`](#insn-00bffae4)

~~~json
{
  "source": "00bffae4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffae8`](#insn-00bffae8)

~~~json
{
  "source": "00bffae8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffaf8`](#insn-00bffaf8)

~~~json
{
  "source": "00bffaf8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffb08`](#insn-00bffb08)

~~~json
{
  "source": "00bffb08",
  "target": "002c33a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb14`](#insn-00bffb14)

~~~json
{
  "source": "00bffb14",
  "target": "002bf7d3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf7d3",
  "offset": 0,
  "size": 36,
  "datatype": "string",
  "bytes": "756e73706563696669656420696f73747265616d5f63617465676f7279206572",
  "capture_start": "002bf7d3",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bffb14`](#insn-00bffb14)

~~~json
{
  "source": "00bffb14",
  "target": "002bf7e3",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf7d3",
  "offset": 16,
  "size": 36,
  "datatype": "string",
  "bytes": "756e73706563696669656420696f73747265616d5f63617465676f7279206572",
  "capture_start": "002bf7d3",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bffb2c`](#insn-00bffb2c)

~~~json
{
  "source": "00bffb2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb30`](#insn-00bffb30)

~~~json
{
  "source": "00bffb30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

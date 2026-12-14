# 006aecbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `006acc84`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acc84.md) · 移動量 `+0x2038`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0031.md#compare-8cf6ab287a72f412103d17af23d441ba)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006aecbc",
  "name": "FUN_006aecbc",
  "size": 172,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "313f6f4474b546d431eb45ab4ef952ee124aceeb273d9f50bc9885578aff9d33",
  "source_text_sha256": "313f6f4474b546d431eb45ab4ef952ee124aceeb273d9f50bc9885578aff9d33",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006aecbc",
        "006aed67"
      ]
    ],
    "bytes_sha256": "3268dc31d6aec0be3615b1fb612798af91ab0461cd65c6afbfc41bd2de07e429",
    "instruction_count": 43,
    "instruction_bytes": 172,
    "body_bytes": 172,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0098995c](../00989/0098995c.md)

## 呼び出し先

- [0046ef64](../0046e/0046ef64.md)
- [006c3208](../006c3/006c3208.md)
- [006c3360](../006c3/006c3360.md)
- [00854db4](../00854/00854db4.md)
- [00c5d260](../00c5d/00c5d260.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 594 bytes

~~~c

void FUN_006aecbc(long param_1)

{
  int iVar1;
  long lVar2;
  undefined8 uVar3;
  
  if (DAT_00ca99f8 == 0) {
    lVar2 = 0;
  }
  else {
    lVar2 = __dynamic_cast(DAT_00ca99f8,&PTR__ZTVN10__cxxabiv117__class_type_infoE_16__00c6aaa8,
                           &PTR__ZTVN10__cxxabiv120__si_class_type_infoE_16__00c75e10,0);
  }
  FUN_006c3360(param_1 + 0x460);
  uVar3 = *(undefined8 *)(lVar2 + 0xa8);
  FUN_00854db4();
  iVar1 = FUN_0046ef64();
  if (iVar1 < 0) {
    iVar1 = iVar1 + 1;
  }
  FUN_006c3208(param_1 + 0x460,uVar3,(iVar1 >> 1) + 0x104,500,0xa8,0x48,0x14,2,2,4);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006aecbc"></a> `006aecbc` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-006aecc0"></a> `006aecc0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006aecc4"></a> `006aecc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-006aecc8"></a> `006aecc8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-006aeccc"></a> `006aeccc` | `c8 2f 00 f0` | adrp x8,0xca9000 | `FALL_THROUGH`
<a id="insn-006aecd0"></a> `006aecd0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-006aecd4"></a> `006aecd4` | `08 fd 44 f9` | ldr x8,[x8, #0x9f8] | `FALL_THROUGH`
<a id="insn-006aecd8"></a> `006aecd8` | `48 01 00 b4` | cbz x8,0x006aed00 | `CONDITIONAL_JUMP`
<a id="insn-006aecdc"></a> `006aecdc` | `e1 2d 00 90` | adrp x1,0xc6a000 | `FALL_THROUGH`
<a id="insn-006aece0"></a> `006aece0` | `21 a0 2a 91` | add x1,x1,#0xaa8 | `FALL_THROUGH`
<a id="insn-006aece4"></a> `006aece4` | `22 2e 00 f0` | adrp x2,0xc75000 | `FALL_THROUGH`
<a id="insn-006aece8"></a> `006aece8` | `42 40 38 91` | add x2,x2,#0xe10 | `FALL_THROUGH`
<a id="insn-006aecec"></a> `006aecec` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-006aecf0"></a> `006aecf0` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-006aecf4"></a> `006aecf4` | `5b b9 16 94` | bl 0x00c5d260 | `UNCONDITIONAL_CALL`
<a id="insn-006aecf8"></a> `006aecf8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-006aecfc"></a> `006aecfc` | `02 00 00 14` | b 0x006aed04 | `UNCONDITIONAL_JUMP`
<a id="insn-006aed00"></a> `006aed00` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-006aed04"></a> `006aed04` | `60 82 11 91` | add x0,x19,#0x460 | `FALL_THROUGH`
<a id="insn-006aed08"></a> `006aed08` | `96 51 00 94` | bl 0x006c3360 | `UNCONDITIONAL_CALL`
<a id="insn-006aed0c"></a> `006aed0c` | `94 56 40 f9` | ldr x20,[x20, #0xa8] | `FALL_THROUGH`
<a id="insn-006aed10"></a> `006aed10` | `29 98 06 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006aed14"></a> `006aed14` | `94 00 f7 97` | bl 0x0046ef64 | `UNCONDITIONAL_CALL`
<a id="insn-006aed18"></a> `006aed18` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-006aed1c"></a> `006aed1c` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-006aed20"></a> `006aed20` | `4a 00 80 52` | mov w10,#0x2 | `FALL_THROUGH`
<a id="insn-006aed24"></a> `006aed24` | `08 a4 80 1a` | cinc w8,w0,lt | `FALL_THROUGH`
<a id="insn-006aed28"></a> `006aed28` | `60 82 11 91` | add x0,x19,#0x460 | `FALL_THROUGH`
<a id="insn-006aed2c"></a> `006aed2c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-006aed30"></a> `006aed30` | `08 7d 01 13` | asr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-006aed34"></a> `006aed34` | `83 3e 80 52` | mov w3,#0x1f4 | `FALL_THROUGH`
<a id="insn-006aed38"></a> `006aed38` | `04 15 80 52` | mov w4,#0xa8 | `FALL_THROUGH`
<a id="insn-006aed3c"></a> `006aed3c` | `05 09 80 52` | mov w5,#0x48 | `FALL_THROUGH`
<a id="insn-006aed40"></a> `006aed40` | `86 02 80 52` | mov w6,#0x14 | `FALL_THROUGH`
<a id="insn-006aed44"></a> `006aed44` | `47 00 80 52` | mov w7,#0x2 | `FALL_THROUGH`
<a id="insn-006aed48"></a> `006aed48` | `02 11 04 11` | add w2,w8,#0x104 | `FALL_THROUGH`
<a id="insn-006aed4c"></a> `006aed4c` | `e9 0b 00 b9` | str w9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-006aed50"></a> `006aed50` | `ea 03 00 b9` | str w10,[sp] | `FALL_THROUGH`
<a id="insn-006aed54"></a> `006aed54` | `2d 51 00 94` | bl 0x006c3208 | `UNCONDITIONAL_CALL`
<a id="insn-006aed58"></a> `006aed58` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-006aed5c"></a> `006aed5c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006aed60"></a> `006aed60` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-006aed64"></a> `006aed64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006aecbc`](#insn-006aecbc) 範囲 `[['006aecbc', '006aecdb']]`
  - `CONDITIONAL_JUMP` [`006aecd8`](#insn-006aecd8) → [`006aed00`](#insn-006aed00)
  - `FALL_THROUGH` [`006aecd8`](#insn-006aecd8) → [`006aecdc`](#insn-006aecdc)
- ブロック [`006aecdc`](#insn-006aecdc) 範囲 `[['006aecdc', '006aecff']]`
  - `UNCONDITIONAL_JUMP` [`006aecfc`](#insn-006aecfc) → [`006aed04`](#insn-006aed04)
- ブロック [`006aed00`](#insn-006aed00) 範囲 `[['006aed00', '006aed03']]`
  - `FALL_THROUGH` [`006aed00`](#insn-006aed00) → [`006aed04`](#insn-006aed04)
- ブロック [`006aed04`](#insn-006aed04) 範囲 `[['006aed04', '006aed67']]`

## 命令位置別の参照

- [`006aecc0`](#insn-006aecc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aecc4`](#insn-006aecc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aecd4`](#insn-006aecd4) → `00ca99f8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`006aecd8`](#insn-006aecd8) → [`006aed00`](#insn-006aed00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aece0`](#insn-006aece0) → `00c6aaa8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`006aece8`](#insn-006aece8) → `00c75e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x10)))`
- [`006aecf4`](#insn-006aecf4) → [`00c5d260`](../00c5d/00c5d260.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d260` · 推定シンボル `None` · 推定型 `None`
- [`006aecfc`](#insn-006aecfc) → [`006aed04`](#insn-006aed04) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aed08`](#insn-006aed08) → [`006c3360`](../006c3/006c3360.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006c3360` · 推定シンボル `None` · 推定型 `None`
- [`006aed10`](#insn-006aed10) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006aed14`](#insn-006aed14) → [`0046ef64`](../0046e/0046ef64.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0046ef64` · 推定シンボル `None` · 推定型 `None`
- [`006aed4c`](#insn-006aed4c) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aed50`](#insn-006aed50) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aed54`](#insn-006aed54) → [`006c3208`](../006c3/006c3208.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006c3208` · 推定シンボル `None` · 推定型 `None`
- [`006aed58`](#insn-006aed58) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006aed5c`](#insn-006aed5c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006aecc0`](#insn-006aecc0)

~~~json
{
  "source": "006aecc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aecc4`](#insn-006aecc4)

~~~json
{
  "source": "006aecc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aecd4`](#insn-006aecd4)

~~~json
{
  "source": "006aecd4",
  "target": "00ca99f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca99f8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`006aecd8`](#insn-006aecd8)

~~~json
{
  "source": "006aecd8",
  "target": "006aed00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aece0`](#insn-006aece0)

~~~json
{
  "source": "006aece0",
  "target": "00c6aaa8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6aaa8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`006aece8`](#insn-006aece8)

~~~json
{
  "source": "006aece8",
  "target": "00c75e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c75e10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`006aecf4`](#insn-006aecf4)

~~~json
{
  "source": "006aecf4",
  "target": "00c5d260",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006aecfc`](#insn-006aecfc)

~~~json
{
  "source": "006aecfc",
  "target": "006aed04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aed08`](#insn-006aed08)

~~~json
{
  "source": "006aed08",
  "target": "006c3360",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006aed10`](#insn-006aed10)

~~~json
{
  "source": "006aed10",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006aed14`](#insn-006aed14)

~~~json
{
  "source": "006aed14",
  "target": "0046ef64",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006aed4c`](#insn-006aed4c)

~~~json
{
  "source": "006aed4c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aed50`](#insn-006aed50)

~~~json
{
  "source": "006aed50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aed54`](#insn-006aed54)

~~~json
{
  "source": "006aed54",
  "target": "006c3208",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006aed58`](#insn-006aed58)

~~~json
{
  "source": "006aed58",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006aed5c`](#insn-006aed5c)

~~~json
{
  "source": "006aed5c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

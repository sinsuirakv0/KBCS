# 004ccaac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004ca87c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca87c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0009.md#compare-238d9551167e79b447ffc2b8f9e98647)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ccaac",
  "name": "_ZN5Botan11SecureQueue7destroyEv",
  "size": 136,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "bc777f7e493366ea2ab9babdb9d2eecee61a721971e8e2055945473a9c977307",
  "source_text_sha256": "bc777f7e493366ea2ab9babdb9d2eecee61a721971e8e2055945473a9c977307",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ccaac",
        "004ccb33"
      ]
    ],
    "bytes_sha256": "5e5ed4d41c9ade310bfbdb7ab7ce7b75e7babfa7f921d65a7a0d795fa2309e7a",
    "instruction_count": 34,
    "instruction_bytes": 136,
    "body_bytes": 136,
    "indirect": 1,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5d2b0](../00c5d/00c5d2b0.md)
- [0115a058](../0115a/0115a058.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 638 bytes

~~~c

void _ZN5Botan11SecureQueue7destroyEv(long param_1)

{
  undefined8 *puVar1;
  void *__ptr;
  undefined8 *__ptr_00;
  
  __ptr_00 = *(undefined8 **)(param_1 + 0x60);
  while (__ptr_00 != (undefined8 *)0x0) {
    puVar1 = (undefined8 *)*__ptr_00;
    __ptr = (void *)__ptr_00[1];
    *__ptr_00 = 0;
    __ptr_00[4] = 0;
    __ptr_00[5] = 0;
    if (__ptr != (void *)0x0) {
      __ptr_00[2] = __ptr;
      (*(code *)PTR_memset_00c6c388)(__ptr,0,__ptr_00[3] - (long)__ptr);
      free(__ptr);
    }
    _ZdlPv(__ptr_00);
    __ptr_00 = puVar1;
  }
  *(undefined8 *)(param_1 + 0x60) = 0;
  *(undefined8 *)(param_1 + 0x68) = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ccaac"></a> `004ccaac` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-004ccab0"></a> `004ccab0` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ccab4"></a> `004ccab4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ccab8"></a> `004ccab8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004ccabc"></a> `004ccabc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004ccac0"></a> `004ccac0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004ccac4"></a> `004ccac4` | `74 0e 46 f8` | ldr x20,[x19, #0x60]! | `FALL_THROUGH`
<a id="insn-004ccac8"></a> `004ccac8` | `b4 02 00 b4` | cbz x20,0x004ccb1c | `CONDITIONAL_JUMP`
<a id="insn-004ccacc"></a> `004ccacc` | `16 3d 00 90` | adrp x22,0xc6c000 | `FALL_THROUGH`
<a id="insn-004ccad0"></a> `004ccad0` | `05 00 00 14` | b 0x004ccae4 | `UNCONDITIONAL_JUMP`
<a id="insn-004ccad4"></a> `004ccad4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004ccad8"></a> `004ccad8` | `0a 40 1e 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-004ccadc"></a> `004ccadc` | `f4 03 17 aa` | mov x20,x23 | `FALL_THROUGH`
<a id="insn-004ccae0"></a> `004ccae0` | `f7 01 00 b4` | cbz x23,0x004ccb1c | `CONDITIONAL_JUMP`
<a id="insn-004ccae4"></a> `004ccae4` | `97 56 40 a9` | ldp x23,x21,[x20] | `FALL_THROUGH`
<a id="insn-004ccae8"></a> `004ccae8` | `9f 02 00 f9` | str xzr,[x20] | `FALL_THROUGH`
<a id="insn-004ccaec"></a> `004ccaec` | `9f 7e 02 a9` | stp xzr,xzr,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-004ccaf0"></a> `004ccaf0` | `35 ff ff b4` | cbz x21,0x004ccad4 | `CONDITIONAL_JUMP`
<a id="insn-004ccaf4"></a> `004ccaf4` | `95 0a 00 f9` | str x21,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-004ccaf8"></a> `004ccaf8` | `88 0e 40 f9` | ldr x8,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-004ccafc"></a> `004ccafc` | `c9 c6 41 f9` | ldr x9,[x22, #0x388] | `FALL_THROUGH`
<a id="insn-004ccb00"></a> `004ccb00` | `02 01 15 cb` | sub x2,x8,x21 | `FALL_THROUGH`
<a id="insn-004ccb04"></a> `004ccb04` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004ccb08"></a> `004ccb08` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-004ccb0c"></a> `004ccb0c` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004ccb10"></a> `004ccb10` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-004ccb14"></a> `004ccb14` | `e7 41 1e 94` | bl 0x00c5d2b0 | `UNCONDITIONAL_CALL`
<a id="insn-004ccb18"></a> `004ccb18` | `ef ff ff 17` | b 0x004ccad4 | `UNCONDITIONAL_JUMP`
<a id="insn-004ccb1c"></a> `004ccb1c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-004ccb20"></a> `004ccb20` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004ccb24"></a> `004ccb24` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ccb28"></a> `004ccb28` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ccb2c"></a> `004ccb2c` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-004ccb30"></a> `004ccb30` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ccaac`](#insn-004ccaac) 範囲 `[['004ccaac', '004ccacb']]`
  - `CONDITIONAL_JUMP` [`004ccac8`](#insn-004ccac8) → [`004ccb1c`](#insn-004ccb1c)
  - `FALL_THROUGH` [`004ccac8`](#insn-004ccac8) → [`004ccacc`](#insn-004ccacc)
- ブロック [`004ccacc`](#insn-004ccacc) 範囲 `[['004ccacc', '004ccad3']]`
  - `UNCONDITIONAL_JUMP` [`004ccad0`](#insn-004ccad0) → [`004ccae4`](#insn-004ccae4)
- ブロック [`004ccad4`](#insn-004ccad4) 範囲 `[['004ccad4', '004ccae3']]`
  - `CONDITIONAL_JUMP` [`004ccae0`](#insn-004ccae0) → [`004ccb1c`](#insn-004ccb1c)
  - `FALL_THROUGH` [`004ccae0`](#insn-004ccae0) → [`004ccae4`](#insn-004ccae4)
- ブロック [`004ccae4`](#insn-004ccae4) 範囲 `[['004ccae4', '004ccaf3']]`
  - `CONDITIONAL_JUMP` [`004ccaf0`](#insn-004ccaf0) → [`004ccad4`](#insn-004ccad4)
  - `FALL_THROUGH` [`004ccaf0`](#insn-004ccaf0) → [`004ccaf4`](#insn-004ccaf4)
- ブロック [`004ccaf4`](#insn-004ccaf4) 範囲 `[['004ccaf4', '004ccb1b']]`
  - `UNCONDITIONAL_JUMP` [`004ccb18`](#insn-004ccb18) → [`004ccad4`](#insn-004ccad4)
- ブロック [`004ccb1c`](#insn-004ccb1c) 範囲 `[['004ccb1c', '004ccb33']]`

## 命令位置別の参照

- [`004ccaac`](#insn-004ccaac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccab0`](#insn-004ccab0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccab4`](#insn-004ccab4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccab8`](#insn-004ccab8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccac8`](#insn-004ccac8) → [`004ccb1c`](#insn-004ccb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccad0`](#insn-004ccad0) → [`004ccae4`](#insn-004ccae4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccad8`](#insn-004ccad8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`004ccae0`](#insn-004ccae0) → [`004ccb1c`](#insn-004ccb1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccaf0`](#insn-004ccaf0) → [`004ccad4`](#insn-004ccad4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccafc`](#insn-004ccafc) → `00c6c388`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004ccb0c`](#insn-004ccb0c) → [`0115a058`](../0115a/0115a058.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0115a058` · 推定シンボル `None` · 推定型 `None`
- [`004ccb14`](#insn-004ccb14) → [`00c5d2b0`](../00c5d/00c5d2b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d2b0` · 推定シンボル `None` · 推定型 `None`
- [`004ccb18`](#insn-004ccb18) → [`004ccad4`](#insn-004ccad4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb20`](#insn-004ccb20) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb24`](#insn-004ccb24) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb28`](#insn-004ccb28) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccb2c`](#insn-004ccb2c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ccaac`](#insn-004ccaac)

~~~json
{
  "source": "004ccaac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccab0`](#insn-004ccab0)

~~~json
{
  "source": "004ccab0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccab4`](#insn-004ccab4)

~~~json
{
  "source": "004ccab4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccab8`](#insn-004ccab8)

~~~json
{
  "source": "004ccab8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccac8`](#insn-004ccac8)

~~~json
{
  "source": "004ccac8",
  "target": "004ccb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccad0`](#insn-004ccad0)

~~~json
{
  "source": "004ccad0",
  "target": "004ccae4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccad8`](#insn-004ccad8)

~~~json
{
  "source": "004ccad8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccae0`](#insn-004ccae0)

~~~json
{
  "source": "004ccae0",
  "target": "004ccb1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccaf0`](#insn-004ccaf0)

~~~json
{
  "source": "004ccaf0",
  "target": "004ccad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccafc`](#insn-004ccafc)

~~~json
{
  "source": "004ccafc",
  "target": "00c6c388",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6c388",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004ccb0c`](#insn-004ccb0c)

~~~json
{
  "source": "004ccb0c",
  "target": "0115a058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccb14`](#insn-004ccb14)

~~~json
{
  "source": "004ccb14",
  "target": "00c5d2b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ccb18`](#insn-004ccb18)

~~~json
{
  "source": "004ccb18",
  "target": "004ccad4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb20`](#insn-004ccb20)

~~~json
{
  "source": "004ccb20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb24`](#insn-004ccb24)

~~~json
{
  "source": "004ccb24",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb28`](#insn-004ccb28)

~~~json
{
  "source": "004ccb28",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccb2c`](#insn-004ccb2c)

~~~json
{
  "source": "004ccb2c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

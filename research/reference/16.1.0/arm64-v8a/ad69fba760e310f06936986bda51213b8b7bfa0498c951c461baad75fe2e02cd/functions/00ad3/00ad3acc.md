# 00ad3acc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ad076c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad0/00ad076c.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-20b7c386ee7dc2005faab5440b50d96c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ad3acc",
  "name": "FUN_00ad3acc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7886c9d1495f10a5c5a2c3cbab771250c72694e52da8e159fa9b9272972ae720",
  "source_text_sha256": "7886c9d1495f10a5c5a2c3cbab771250c72694e52da8e159fa9b9272972ae720",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ad3acc",
        "00ad3b3b"
      ]
    ],
    "bytes_sha256": "68d22dc327fb6051739f13b7e3c6732098602c3ed8462b603d115d5d90e5b080",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00adb560](../00adb/00adb560.md)

## 呼び出し先

- [00c58920](../00c58/00c58920.md)
- [00c58950](../00c58/00c58950.md)
- [00c5cad0](../00c5c/00c5cad0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1923 bytes

~~~c

undefined8 * FUN_00ad3acc(undefined8 *param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  long lVar2;
  long *plVar3;
  
                    /* catch() { ... } // from try @ 00ad2a34 with catch @ 00ad3acc */
                    /* catch() { ... } // from try @ 00ad2a18 with catch @ 00ad3ad0 */
                    /* catch() { ... } // from try @ 00ad29cc with catch @ 00ad3ad8 */
                    /* catch() { ... } // from try @ 00ad29c0 with catch @ 00ad3adc */
  uVar1 = *param_2;
  lVar2 = param_2[1];
                    /* catch() { ... } // from try @ 00ad29a8 with catch @ 00ad3ae0 */
  if (lVar2 != 0) {
                    /* catch() { ... } // from try @ 00ad2944 with catch @ 00ad3af0 */
    FUN_00c58920(1,lVar2 + 8);
  }
                    /* catch() { ... } // from try @ 00ad2928 with catch @ 00ad3af4 */
  plVar3 = (long *)param_1[1];
  *param_1 = uVar1;
  param_1[1] = lVar2;
                    /* catch() { ... } // from try @ 00ad28dc with catch @ 00ad3afc */
                    /* catch() { ... } // from try @ 00ad28d0 with catch @ 00ad3b00 */
                    /* catch() { ... } // from try @ 00ad2550 with catch @ 00ad3b04 */
                    /* catch() { ... } // from try @ 00ad28b8 with catch @ 00ad3b08 */
  if ((plVar3 != (long *)0x0) && (lVar2 = FUN_00c58950(0xffffffffffffffff,plVar3 + 1), lVar2 == 0))
  {
                    /* catch() { ... } // from try @ 00ad2850 with catch @ 00ad3b18 */
                    /* catch() { ... } // from try @ 00ad2834 with catch @ 00ad3b1c */
    (**(code **)(*plVar3 + 0x10))(plVar3);
                    /* catch() { ... } // from try @ 00ad27dc with catch @ 00ad3b24 */
    _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar3);
  }
                    /* catch() { ... } // from try @ 00ad27d0 with catch @ 00ad3b28 */
                    /* catch() { ... } // from try @ 00ad27b8 with catch @ 00ad3b2c */
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ad3acc"></a> `00ad3acc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00ad3ad0"></a> `00ad3ad0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ad3ad4"></a> `00ad3ad4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ad3ad8"></a> `00ad3ad8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ad3adc"></a> `00ad3adc` | `36 54 40 a9` | ldp x22,x21,[x1] | `FALL_THROUGH`
<a id="insn-00ad3ae0"></a> `00ad3ae0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ad3ae4"></a> `00ad3ae4` | `95 00 00 b4` | cbz x21,0x00ad3af4 | `CONDITIONAL_JUMP`
<a id="insn-00ad3ae8"></a> `00ad3ae8` | `a1 22 00 91` | add x1,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00ad3aec"></a> `00ad3aec` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ad3af0"></a> `00ad3af0` | `8c 13 06 94` | bl 0x00c58920 | `UNCONDITIONAL_CALL`
<a id="insn-00ad3af4"></a> `00ad3af4` | `74 06 40 f9` | ldr x20,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00ad3af8"></a> `00ad3af8` | `76 56 00 a9` | stp x22,x21,[x19] | `FALL_THROUGH`
<a id="insn-00ad3afc"></a> `00ad3afc` | `74 01 00 b4` | cbz x20,0x00ad3b28 | `CONDITIONAL_JUMP`
<a id="insn-00ad3b00"></a> `00ad3b00` | `81 22 00 91` | add x1,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00ad3b04"></a> `00ad3b04` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00ad3b08"></a> `00ad3b08` | `92 13 06 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-00ad3b0c"></a> `00ad3b0c` | `e0 00 00 b5` | cbnz x0,0x00ad3b28 | `CONDITIONAL_JUMP`
<a id="insn-00ad3b10"></a> `00ad3b10` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00ad3b14"></a> `00ad3b14` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ad3b18"></a> `00ad3b18` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ad3b1c"></a> `00ad3b1c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ad3b20"></a> `00ad3b20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00ad3b24"></a> `00ad3b24` | `eb 23 06 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-00ad3b28"></a> `00ad3b28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00ad3b2c"></a> `00ad3b2c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ad3b30"></a> `00ad3b30` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ad3b34"></a> `00ad3b34` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00ad3b38"></a> `00ad3b38` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ad3acc`](#insn-00ad3acc) 範囲 `[['00ad3acc', '00ad3acf']]`
  - `FALL_THROUGH` [`00ad3acc`](#insn-00ad3acc) → [`00ad3ad0`](#insn-00ad3ad0)
- ブロック [`00ad3ad0`](#insn-00ad3ad0) 範囲 `[['00ad3ad0', '00ad3ad7']]`
  - `FALL_THROUGH` [`00ad3ad4`](#insn-00ad3ad4) → [`00ad3ad8`](#insn-00ad3ad8)
- ブロック [`00ad3ad8`](#insn-00ad3ad8) 範囲 `[['00ad3ad8', '00ad3adb']]`
  - `FALL_THROUGH` [`00ad3ad8`](#insn-00ad3ad8) → [`00ad3adc`](#insn-00ad3adc)
- ブロック [`00ad3adc`](#insn-00ad3adc) 範囲 `[['00ad3adc', '00ad3adf']]`
  - `FALL_THROUGH` [`00ad3adc`](#insn-00ad3adc) → [`00ad3ae0`](#insn-00ad3ae0)
- ブロック [`00ad3ae0`](#insn-00ad3ae0) 範囲 `[['00ad3ae0', '00ad3ae7']]`
  - `CONDITIONAL_JUMP` [`00ad3ae4`](#insn-00ad3ae4) → [`00ad3af4`](#insn-00ad3af4)
  - `FALL_THROUGH` [`00ad3ae4`](#insn-00ad3ae4) → [`00ad3ae8`](#insn-00ad3ae8)
- ブロック [`00ad3ae8`](#insn-00ad3ae8) 範囲 `[['00ad3ae8', '00ad3aef']]`
  - `FALL_THROUGH` [`00ad3aec`](#insn-00ad3aec) → [`00ad3af0`](#insn-00ad3af0)
- ブロック [`00ad3af0`](#insn-00ad3af0) 範囲 `[['00ad3af0', '00ad3af3']]`
  - `FALL_THROUGH` [`00ad3af0`](#insn-00ad3af0) → [`00ad3af4`](#insn-00ad3af4)
- ブロック [`00ad3af4`](#insn-00ad3af4) 範囲 `[['00ad3af4', '00ad3afb']]`
  - `FALL_THROUGH` [`00ad3af8`](#insn-00ad3af8) → [`00ad3afc`](#insn-00ad3afc)
- ブロック [`00ad3afc`](#insn-00ad3afc) 範囲 `[['00ad3afc', '00ad3aff']]`
  - `CONDITIONAL_JUMP` [`00ad3afc`](#insn-00ad3afc) → [`00ad3b28`](#insn-00ad3b28)
  - `FALL_THROUGH` [`00ad3afc`](#insn-00ad3afc) → [`00ad3b00`](#insn-00ad3b00)
- ブロック [`00ad3b00`](#insn-00ad3b00) 範囲 `[['00ad3b00', '00ad3b03']]`
  - `FALL_THROUGH` [`00ad3b00`](#insn-00ad3b00) → [`00ad3b04`](#insn-00ad3b04)
- ブロック [`00ad3b04`](#insn-00ad3b04) 範囲 `[['00ad3b04', '00ad3b07']]`
  - `FALL_THROUGH` [`00ad3b04`](#insn-00ad3b04) → [`00ad3b08`](#insn-00ad3b08)
- ブロック [`00ad3b08`](#insn-00ad3b08) 範囲 `[['00ad3b08', '00ad3b0f']]`
  - `CONDITIONAL_JUMP` [`00ad3b0c`](#insn-00ad3b0c) → [`00ad3b28`](#insn-00ad3b28)
  - `FALL_THROUGH` [`00ad3b0c`](#insn-00ad3b0c) → [`00ad3b10`](#insn-00ad3b10)
- ブロック [`00ad3b10`](#insn-00ad3b10) 範囲 `[['00ad3b10', '00ad3b17']]`
  - `FALL_THROUGH` [`00ad3b14`](#insn-00ad3b14) → [`00ad3b18`](#insn-00ad3b18)
- ブロック [`00ad3b18`](#insn-00ad3b18) 範囲 `[['00ad3b18', '00ad3b1b']]`
  - `FALL_THROUGH` [`00ad3b18`](#insn-00ad3b18) → [`00ad3b1c`](#insn-00ad3b1c)
- ブロック [`00ad3b1c`](#insn-00ad3b1c) 範囲 `[['00ad3b1c', '00ad3b23']]`
  - `FALL_THROUGH` [`00ad3b20`](#insn-00ad3b20) → [`00ad3b24`](#insn-00ad3b24)
- ブロック [`00ad3b24`](#insn-00ad3b24) 範囲 `[['00ad3b24', '00ad3b27']]`
  - `FALL_THROUGH` [`00ad3b24`](#insn-00ad3b24) → [`00ad3b28`](#insn-00ad3b28)
- ブロック [`00ad3b28`](#insn-00ad3b28) 範囲 `[['00ad3b28', '00ad3b2b']]`
  - `FALL_THROUGH` [`00ad3b28`](#insn-00ad3b28) → [`00ad3b2c`](#insn-00ad3b2c)
- ブロック [`00ad3b2c`](#insn-00ad3b2c) 範囲 `[['00ad3b2c', '00ad3b3b']]`

## 命令位置別の参照

- [`00ad3acc`](#insn-00ad3acc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3ad0`](#insn-00ad3ad0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3ad4`](#insn-00ad3ad4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3ae4`](#insn-00ad3ae4) → [`00ad3af4`](#insn-00ad3af4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3af0`](#insn-00ad3af0) → [`00c58920`](../00c58/00c58920.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58920` · 推定シンボル `None` · 推定型 `None`
- [`00ad3afc`](#insn-00ad3afc) → [`00ad3b28`](#insn-00ad3b28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b08`](#insn-00ad3b08) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b0c`](#insn-00ad3b0c) → [`00ad3b28`](#insn-00ad3b28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b24`](#insn-00ad3b24) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b2c`](#insn-00ad3b2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b30`](#insn-00ad3b30) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ad3b34`](#insn-00ad3b34) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ad3acc`](#insn-00ad3acc)

~~~json
{
  "source": "00ad3acc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3ad0`](#insn-00ad3ad0)

~~~json
{
  "source": "00ad3ad0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3ad4`](#insn-00ad3ad4)

~~~json
{
  "source": "00ad3ad4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3ae4`](#insn-00ad3ae4)

~~~json
{
  "source": "00ad3ae4",
  "target": "00ad3af4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3af0`](#insn-00ad3af0)

~~~json
{
  "source": "00ad3af0",
  "target": "00c58920",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad3afc`](#insn-00ad3afc)

~~~json
{
  "source": "00ad3afc",
  "target": "00ad3b28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3b08`](#insn-00ad3b08)

~~~json
{
  "source": "00ad3b08",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad3b0c`](#insn-00ad3b0c)

~~~json
{
  "source": "00ad3b0c",
  "target": "00ad3b28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3b24`](#insn-00ad3b24)

~~~json
{
  "source": "00ad3b24",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ad3b2c`](#insn-00ad3b2c)

~~~json
{
  "source": "00ad3b2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3b30`](#insn-00ad3b30)

~~~json
{
  "source": "00ad3b30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ad3b34`](#insn-00ad3b34)

~~~json
{
  "source": "00ad3b34",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

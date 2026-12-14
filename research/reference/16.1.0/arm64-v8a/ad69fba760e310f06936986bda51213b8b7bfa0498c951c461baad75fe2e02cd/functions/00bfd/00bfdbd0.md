# 00bfdbd0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa294`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa294.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-723009998adec1239473b506930afbd3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdbd0",
  "name": "_ZNSt6__ndk112system_errorC1EiRKNS_14error_categoryE",
  "size": 152,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1eb16ba8c0e8d004e9f91332bccb9b45f8cebebd7754ec169ad004658c59299d",
  "source_text_sha256": "1eb16ba8c0e8d004e9f91332bccb9b45f8cebebd7754ec169ad004658c59299d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdbd0",
        "00bfdc67"
      ]
    ],
    "bytes_sha256": "c029f220c83751c77d849d47747e0afa5d9a5a75e12a44a7f7b863e804a29486",
    "instruction_count": 38,
    "instruction_bytes": 152,
    "body_bytes": 152,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c62bf0](../00c62/00c62bf0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 692 bytes

~~~c

void _ZNSt6__ndk112system_errorC1EiRKNS_14error_categoryE(long *param_1,int param_2,long *param_3)

{
  undefined *puVar1;
  ulong local_48 [2];
  void *local_38;
  
  if (param_2 == 0) {
    local_48[0] = 0;
    local_48[1] = 0;
    local_38 = (void *)0x0;
  }
  else {
    (**(code **)(*param_3 + 0x30))(local_48,param_3,param_2);
  }
  _ZNSt13runtime_errorC1ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (param_1,local_48);
  if ((local_48[0] & 1) != 0) {
    _ZdlPv(local_38);
  }
  puVar1 = PTR__ZTVNSt6__ndk112system_errorE_00ca0b20;
  *(int *)(param_1 + 2) = param_2;
  *param_1 = (long)(puVar1 + 0x10);
  param_1[3] = (long)param_3;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdbd0"></a> `00bfdbd0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdbd4"></a> `00bfdbd4` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfdbd8"></a> `00bfdbd8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdbdc"></a> `00bfdbdc` | `f5 1b 00 f9` | str x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfdbe0"></a> `00bfdbe0` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfdbe4"></a> `00bfdbe4` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfdbe8"></a> `00bfdbe8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bfdbec"></a> `00bfdbec` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00bfdbf0"></a> `00bfdbf0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfdbf4"></a> `00bfdbf4` | `01 01 00 34` | cbz w1,0x00bfdc14 | `CONDITIONAL_JUMP`
<a id="insn-00bfdbf8"></a> `00bfdbf8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfdbfc"></a> `00bfdbfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfdc00"></a> `00bfdc00` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00bfdc04"></a> `00bfdc04` | `09 19 40 f9` | ldr x9,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bfdc08"></a> `00bfdc08` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdc0c"></a> `00bfdc0c` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00bfdc10"></a> `00bfdc10` | `03 00 00 14` | b 0x00bfdc1c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfdc14"></a> `00bfdc14` | `ff ff 00 a9` | stp xzr,xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfdc18"></a> `00bfdc18` | `ff 0f 00 f9` | str xzr,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfdc1c"></a> `00bfdc1c` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfdc20"></a> `00bfdc20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfdc24"></a> `00bfdc24` | `f3 93 01 94` | bl 0x00c62bf0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdc28"></a> `00bfdc28` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfdc2c"></a> `00bfdc2c` | `68 00 00 36` | tbz w8,#0x0,0x00bfdc38 | `CONDITIONAL_JUMP`
<a id="insn-00bfdc30"></a> `00bfdc30` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfdc34"></a> `00bfdc34` | `b3 7b 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdc38"></a> `00bfdc38` | `08 05 00 f0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bfdc3c"></a> `00bfdc3c` | `08 91 45 f9` | ldr x8,[x8, #0xb20] | `FALL_THROUGH`
<a id="insn-00bfdc40"></a> `00bfdc40` | `95 12 00 b9` | str w21,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdc44"></a> `00bfdc44` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bfdc48"></a> `00bfdc48` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00bfdc4c"></a> `00bfdc4c` | `93 0e 00 f9` | str x19,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00bfdc50"></a> `00bfdc50` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfdc54"></a> `00bfdc54` | `f5 1b 40 f9` | ldr x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfdc58"></a> `00bfdc58` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdc5c"></a> `00bfdc5c` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfdc60"></a> `00bfdc60` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfdc64"></a> `00bfdc64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdbd0`](#insn-00bfdbd0) 範囲 `[['00bfdbd0', '00bfdbf7']]`
  - `CONDITIONAL_JUMP` [`00bfdbf4`](#insn-00bfdbf4) → [`00bfdc14`](#insn-00bfdc14)
  - `FALL_THROUGH` [`00bfdbf4`](#insn-00bfdbf4) → [`00bfdbf8`](#insn-00bfdbf8)
- ブロック [`00bfdbf8`](#insn-00bfdbf8) 範囲 `[['00bfdbf8', '00bfdc13']]`
  - `UNCONDITIONAL_JUMP` [`00bfdc10`](#insn-00bfdc10) → [`00bfdc1c`](#insn-00bfdc1c)
- ブロック [`00bfdc14`](#insn-00bfdc14) 範囲 `[['00bfdc14', '00bfdc1b']]`
  - `FALL_THROUGH` [`00bfdc18`](#insn-00bfdc18) → [`00bfdc1c`](#insn-00bfdc1c)
- ブロック [`00bfdc1c`](#insn-00bfdc1c) 範囲 `[['00bfdc1c', '00bfdc2f']]`
  - `CONDITIONAL_JUMP` [`00bfdc2c`](#insn-00bfdc2c) → [`00bfdc38`](#insn-00bfdc38)
  - `FALL_THROUGH` [`00bfdc2c`](#insn-00bfdc2c) → [`00bfdc30`](#insn-00bfdc30)
- ブロック [`00bfdc30`](#insn-00bfdc30) 範囲 `[['00bfdc30', '00bfdc37']]`
  - `FALL_THROUGH` [`00bfdc34`](#insn-00bfdc34) → [`00bfdc38`](#insn-00bfdc38)
- ブロック [`00bfdc38`](#insn-00bfdc38) 範囲 `[['00bfdc38', '00bfdc67']]`

## 命令位置別の参照

- [`00bfdbd8`](#insn-00bfdbd8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbdc`](#insn-00bfdbdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbe0`](#insn-00bfdbe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdbf4`](#insn-00bfdbf4) → [`00bfdc14`](#insn-00bfdc14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc10`](#insn-00bfdc10) → [`00bfdc1c`](#insn-00bfdc1c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc14`](#insn-00bfdc14) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc18`](#insn-00bfdc18) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc24`](#insn-00bfdc24) → [`00c62bf0`](../00c62/00c62bf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62bf0` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc28`](#insn-00bfdc28) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc2c`](#insn-00bfdc2c) → [`00bfdc38`](#insn-00bfdc38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc30`](#insn-00bfdc30) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc34`](#insn-00bfdc34) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc3c`](#insn-00bfdc3c) → `00ca0b20`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdc48`](#insn-00bfdc48) → `00c97bc0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`00bfdc50`](#insn-00bfdc50) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc54`](#insn-00bfdc54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdc58`](#insn-00bfdc58) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdbd8`](#insn-00bfdbd8)

~~~json
{
  "source": "00bfdbd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbdc`](#insn-00bfdbdc)

~~~json
{
  "source": "00bfdbdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbe0`](#insn-00bfdbe0)

~~~json
{
  "source": "00bfdbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdbf4`](#insn-00bfdbf4)

~~~json
{
  "source": "00bfdbf4",
  "target": "00bfdc14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc10`](#insn-00bfdc10)

~~~json
{
  "source": "00bfdc10",
  "target": "00bfdc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc14`](#insn-00bfdc14)

~~~json
{
  "source": "00bfdc14",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc18`](#insn-00bfdc18)

~~~json
{
  "source": "00bfdc18",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc24`](#insn-00bfdc24)

~~~json
{
  "source": "00bfdc24",
  "target": "00c62bf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdc28`](#insn-00bfdc28)

~~~json
{
  "source": "00bfdc28",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc2c`](#insn-00bfdc2c)

~~~json
{
  "source": "00bfdc2c",
  "target": "00bfdc38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc30`](#insn-00bfdc30)

~~~json
{
  "source": "00bfdc30",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc34`](#insn-00bfdc34)

~~~json
{
  "source": "00bfdc34",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdc3c`](#insn-00bfdc3c)

~~~json
{
  "source": "00bfdc3c",
  "target": "00ca0b20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b20",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdc48`](#insn-00bfdc48)

~~~json
{
  "source": "00bfdc48",
  "target": "00c97bc0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97bb0",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bfdc50`](#insn-00bfdc50)

~~~json
{
  "source": "00bfdc50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc54`](#insn-00bfdc54)

~~~json
{
  "source": "00bfdc54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdc58`](#insn-00bfdc58)

~~~json
{
  "source": "00bfdc58",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

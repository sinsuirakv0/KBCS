# 00bfcdcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf9490`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-6be66a3b80d8094ccf006e765ba9b158)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcdcc",
  "name": "FUN_00bfcdcc",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f036f4ee7606d47aed53bf5dd7a3c03e994adc8bf69d4ea76ed6bd63a9462272",
  "source_text_sha256": "f036f4ee7606d47aed53bf5dd7a3c03e994adc8bf69d4ea76ed6bd63a9462272",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcdcc",
        "00bfce1b"
      ]
    ],
    "bytes_sha256": "bea54acdac44419e9bb0a50169514b856d1c7f71a89133b0d3a157c0d301c6c0",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bf97f0](../00bf9/00bf97f0.md)
- [00bf994c](../00bf9/00bf994c.md)
- [00bfa2a0](../00bfa/00bfa2a0.md)
- [00bfa404](../00bfa/00bfa404.md)

## 呼び出し先

- [00484420](../00484/00484420.md)
- [00bfce1c](../00bfc/00bfce1c.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c62ca0](../00c62/00c62ca0.md)

## 関連文字列（未確認候補）

~~~text
": no conversion"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 456 bytes

~~~c

void FUN_00bfcdcc(undefined8 param_1)

{
  undefined8 uVar1;
  byte local_38;
  undefined1 auStack_37 [15];
  undefined1 *local_28;
  
  FUN_00484420(&local_38,param_1,": no conversion");
  if ((local_38 & 1) == 0) {
    local_28 = auStack_37;
  }
  uVar1 = FUN_00bfce1c(local_28);
  _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_38);
                    /* WARNING: Subroutine does not return */
  FUN_00c58bac(uVar1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcdcc"></a> `00bfcdcc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfcdd0"></a> `00bfcdd0` | `ff 03 01 d1` | sub sp,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfcdd4"></a> `00bfcdd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdd8"></a> `00bfcdd8` | `f3 1b 00 f9` | str x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfcddc"></a> `00bfcddc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bfcde0"></a> `00bfcde0` | `61 b5 ff 90` | adrp x1,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bfcde4"></a> `00bfcde4` | `21 e4 06 91` | add x1,x1,#0x1b9 | `FALL_THROUGH`
<a id="insn-00bfcde8"></a> `00bfcde8` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfcdec"></a> `00bfcdec` | `f3 23 00 91` | add x19,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfcdf0"></a> `00bfcdf0` | `8c 1d e2 97` | bl 0x00484420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcdf4"></a> `00bfcdf4` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfcdf8"></a> `00bfcdf8` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfcdfc"></a> `00bfcdfc` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfce00"></a> `00bfce00` | `20 15 93 9a` | csinc x0,x9,x19,ne | `FALL_THROUGH`
<a id="insn-00bfce04"></a> `00bfce04` | `06 00 00 94` | bl 0x00bfce1c | `UNCONDITIONAL_CALL`
<a id="insn-00bfce08"></a> `00bfce08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfce0c"></a> `00bfce0c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfce10"></a> `00bfce10` | `a4 97 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfce14"></a> `00bfce14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfce18"></a> `00bfce18` | `65 6f 01 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcdcc`](#insn-00bfcdcc) 範囲 `[['00bfcdcc', '00bfce1b']]`

## 命令位置別の参照

- [`00bfcdd4`](#insn-00bfcdd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcdd8`](#insn-00bfcdd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcde4`](#insn-00bfcde4) → `002a81b9`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfcdf0`](#insn-00bfcdf0) → [`00484420`](../00484/00484420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00484420` · 推定シンボル `None` · 推定型 `None`
- [`00bfcdf4`](#insn-00bfcdf4) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcdf8`](#insn-00bfcdf8) → `Stack[-0x28]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfce04`](#insn-00bfce04) → [`00bfce1c`](00bfce1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfce1c` · 推定シンボル `None` · 推定型 `None`
- [`00bfce10`](#insn-00bfce10) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfce18`](#insn-00bfce18) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcdd4`](#insn-00bfcdd4)

~~~json
{
  "source": "00bfcdd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcdd8`](#insn-00bfcdd8)

~~~json
{
  "source": "00bfcdd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcde4`](#insn-00bfcde4)

~~~json
{
  "source": "00bfcde4",
  "target": "002a81b9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81b9",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "3a206e6f20636f6e76657273696f6e00",
  "capture_start": "002a81b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfcdf0`](#insn-00bfcdf0)

~~~json
{
  "source": "00bfcdf0",
  "target": "00484420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcdf4`](#insn-00bfcdf4)

~~~json
{
  "source": "00bfcdf4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcdf8`](#insn-00bfcdf8)

~~~json
{
  "source": "00bfcdf8",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfce04`](#insn-00bfce04)

~~~json
{
  "source": "00bfce04",
  "target": "00bfce1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfce10`](#insn-00bfce10)

~~~json
{
  "source": "00bfce10",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfce18`](#insn-00bfce18)

~~~json
{
  "source": "00bfce18",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

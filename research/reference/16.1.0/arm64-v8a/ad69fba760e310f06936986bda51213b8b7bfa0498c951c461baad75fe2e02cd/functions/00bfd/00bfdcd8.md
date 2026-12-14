# 00bfdcd8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa39c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-ad48cf8d0c93dd91a2b7c31d90c4250b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfdcd8",
  "name": "FUN_00bfdcd8",
  "size": 84,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "55fdee64a7e5b4e634a08463c4475007d60deb8f5048a994eb063468aefdaf61",
  "source_text_sha256": "55fdee64a7e5b4e634a08463c4475007d60deb8f5048a994eb063468aefdaf61",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfdcd8",
        "00bfdd2b"
      ]
    ],
    "bytes_sha256": "e66a5a311628f5c1a348a2856e7891d6ad85604141d2ee594cf9335dfdf35255",
    "instruction_count": 21,
    "instruction_bytes": 84,
    "body_bytes": 84,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfdcb8](../00bfd/00bfdcb8.md)

## 呼び出し先

- [00c5cb40](../00c5c/00c5cb40.md)
- [00c5cb60](../00c5c/00c5cb60.md)
- [00c62e00](../00c62/00c62e00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 417 bytes

~~~c

void FUN_00bfdcd8(undefined8 param_1,undefined8 param_2,undefined8 param_3)

{
  undefined8 uVar1;
  
  uVar1 = __cxa_allocate_exception(0x20);
  _ZNSt6__ndk112system_errorC2ENS_10error_codeEPKc(uVar1,param_1,param_2,param_3);
                    /* WARNING: Subroutine does not return */
  __cxa_throw(uVar1,PTR__ZTINSt6__ndk112system_errorE_00ca0b30,
              PTR__ZNSt6__ndk112system_errorD1Ev_00ca0b28);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfdcd8"></a> `00bfdcd8` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfdcdc"></a> `00bfdcdc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bfdce0"></a> `00bfdce0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdce4"></a> `00bfdce4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfdce8"></a> `00bfdce8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfdcec"></a> `00bfdcec` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bfdcf0"></a> `00bfdcf0` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00bfdcf4"></a> `00bfdcf4` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bfdcf8"></a> `00bfdcf8` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bfdcfc"></a> `00bfdcfc` | `91 7b 01 94` | bl 0x00c5cb40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd00"></a> `00bfdd00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfdd04"></a> `00bfdd04` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bfdd08"></a> `00bfdd08` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bfdd0c"></a> `00bfdd0c` | `e3 03 14 aa` | mov x3,x20 | `FALL_THROUGH`
<a id="insn-00bfdd10"></a> `00bfdd10` | `3c 94 01 94` | bl 0x00c62e00 | `UNCONDITIONAL_CALL`
<a id="insn-00bfdd14"></a> `00bfdd14` | `01 05 00 f0` | adrp x1,0xca0000 | `FALL_THROUGH`
<a id="insn-00bfdd18"></a> `00bfdd18` | `02 05 00 f0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bfdd1c"></a> `00bfdd1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfdd20"></a> `00bfdd20` | `21 98 45 f9` | ldr x1,[x1, #0xb30] | `FALL_THROUGH`
<a id="insn-00bfdd24"></a> `00bfdd24` | `42 94 45 f9` | ldr x2,[x2, #0xb28] | `FALL_THROUGH`
<a id="insn-00bfdd28"></a> `00bfdd28` | `8e 7b 01 94` | bl 0x00c5cb60 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfdcd8`](#insn-00bfdcd8) 範囲 `[['00bfdcd8', '00bfdd2b']]`

## 命令位置別の参照

- [`00bfdcdc`](#insn-00bfdcdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdce0`](#insn-00bfdce0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdce4`](#insn-00bfdce4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdcfc`](#insn-00bfdcfc) → [`00c5cb40`](../00c5c/00c5cb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb40` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd10`](#insn-00bfdd10) → [`00c62e00`](../00c62/00c62e00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62e00` · 推定シンボル `None` · 推定型 `None`
- [`00bfdd20`](#insn-00bfdd20) → `00ca0b30`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdd20`](#insn-00bfdd20) → `00c97bf0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTINSt6__ndk112system_errorE` · 推定型 `pointer __((offset(0x10)))`
- [`00bfdd24`](#insn-00bfdd24) → `00ca0b28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfdd24`](#insn-00bfdd24) → [`00bfdc84`](00bfdc84.md) · `PARAM` · `ANALYSIS` · 関数 `00bfdc84` · 推定シンボル `_ZNSt6__ndk112system_errorD1Ev` · 推定型 `None`
- [`00bfdd28`](#insn-00bfdd28) → [`00c5cb60`](../00c5c/00c5cb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb60` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfdcdc`](#insn-00bfdcdc)

~~~json
{
  "source": "00bfdcdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdce0`](#insn-00bfdce0)

~~~json
{
  "source": "00bfdce0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdce4`](#insn-00bfdce4)

~~~json
{
  "source": "00bfdce4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdcfc`](#insn-00bfdcfc)

~~~json
{
  "source": "00bfdcfc",
  "target": "00c5cb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd10`](#insn-00bfdd10)

~~~json
{
  "source": "00bfdd10",
  "target": "00c62e00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd20`](#insn-00bfdd20)

~~~json
{
  "source": "00bfdd20",
  "target": "00ca0b30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b30",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdd20`](#insn-00bfdd20)

~~~json
{
  "source": "00bfdd20",
  "target": "00c97bf0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c97bf0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdd24`](#insn-00bfdd24)

~~~json
{
  "source": "00bfdd24",
  "target": "00ca0b28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b28",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfdd24`](#insn-00bfdd24)

~~~json
{
  "source": "00bfdd24",
  "target": "00bfdc84",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfdd28`](#insn-00bfdd28)

~~~json
{
  "source": "00bfdd28",
  "target": "00c5cb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~

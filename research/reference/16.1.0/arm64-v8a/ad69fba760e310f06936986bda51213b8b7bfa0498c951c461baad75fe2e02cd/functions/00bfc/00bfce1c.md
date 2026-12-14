# 00bfce1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf94e0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-a2ebead2673d35eb1277236848579752)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfce1c",
  "name": "FUN_00bfce1c",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5fc3edebe177b4b31d4bdf05ef17c020a04ca9a37aa6234cc979c7bc29368f69",
  "source_text_sha256": "5fc3edebe177b4b31d4bdf05ef17c020a04ca9a37aa6234cc979c7bc29368f69",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfce1c",
        "00bfce5b"
      ]
    ],
    "bytes_sha256": "9c7e0bc84191bfdb7477ff6a1516247b895da4f080d053f08e49c745cf54c903",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bf9a64](../00bf9/00bf9a64.md)
- [00bf9bd0](../00bf9/00bf9bd0.md)
- [00bf9d3c](../00bf9/00bf9d3c.md)
- [00bf9eac](../00bf9/00bf9eac.md)
- [00bf9ff4](../00bf9/00bf9ff4.md)
- [00bfa13c](../00bfa/00bfa13c.md)
- [00bfa524](../00bfa/00bfa524.md)
- [00bfa6a0](../00bfa/00bfa6a0.md)
- [00bfa81c](../00bfa/00bfa81c.md)
- [00bfa99c](../00bfa/00bfa99c.md)
- [00bfaaf4](../00bfa/00bfaaf4.md)
- [00bfac4c](../00bfa/00bfac4c.md)
- [00bfcdcc](../00bfc/00bfcdcc.md)

## 呼び出し先

- [00bfce70](../00bfc/00bfce70.md)
- [00c5cb40](../00c5c/00c5cb40.md)
- [00c5cb60](../00c5c/00c5cb60.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 300 bytes

~~~c

void FUN_00bfce1c(undefined8 param_1)

{
  undefined8 uVar1;
  
  uVar1 = __cxa_allocate_exception(0x10);
  FUN_00bfce70(uVar1,param_1);
                    /* WARNING: Subroutine does not return */
  __cxa_throw(uVar1,PTR__ZTISt16invalid_argument_00ca0b08,PTR__ZNSt12out_of_rangeD1Ev_00ca0b10);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfce1c"></a> `00bfce1c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfce20"></a> `00bfce20` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfce24"></a> `00bfce24` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfce28"></a> `00bfce28` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfce2c"></a> `00bfce2c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfce30"></a> `00bfce30` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00bfce34"></a> `00bfce34` | `43 7f 01 94` | bl 0x00c5cb40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfce38"></a> `00bfce38` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfce3c"></a> `00bfce3c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bfce40"></a> `00bfce40` | `0c 00 00 94` | bl 0x00bfce70 | `UNCONDITIONAL_CALL`
<a id="insn-00bfce44"></a> `00bfce44` | `21 05 00 90` | adrp x1,0xca0000 | `FALL_THROUGH`
<a id="insn-00bfce48"></a> `00bfce48` | `22 05 00 90` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bfce4c"></a> `00bfce4c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfce50"></a> `00bfce50` | `21 84 45 f9` | ldr x1,[x1, #0xb08] | `FALL_THROUGH`
<a id="insn-00bfce54"></a> `00bfce54` | `42 88 45 f9` | ldr x2,[x2, #0xb10] | `FALL_THROUGH`
<a id="insn-00bfce58"></a> `00bfce58` | `42 7f 01 94` | bl 0x00c5cb60 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfce1c`](#insn-00bfce1c) 範囲 `[['00bfce1c', '00bfce5b']]`

## 命令位置別の参照

- [`00bfce20`](#insn-00bfce20) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfce24`](#insn-00bfce24) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfce34`](#insn-00bfce34) → [`00c5cb40`](../00c5c/00c5cb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb40` · 推定シンボル `None` · 推定型 `None`
- [`00bfce40`](#insn-00bfce40) → [`00bfce70`](00bfce70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfce70` · 推定シンボル `None` · 推定型 `None`
- [`00bfce50`](#insn-00bfce50) → `00ca0b08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfce50`](#insn-00bfce50) → `00c9b7e8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTISt16invalid_argument` · 推定型 `pointer __((offset(0x10)))`
- [`00bfce54`](#insn-00bfce54) → `00ca0b10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfce54`](#insn-00bfce54) → [`00c3c91c`](../00c3c/00c3c91c.md) · `PARAM` · `ANALYSIS` · 関数 `00c3c91c` · 推定シンボル `_ZNSt12out_of_rangeD1Ev` · 推定型 `None`
- [`00bfce58`](#insn-00bfce58) → [`00c5cb60`](../00c5c/00c5cb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb60` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfce20`](#insn-00bfce20)

~~~json
{
  "source": "00bfce20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfce24`](#insn-00bfce24)

~~~json
{
  "source": "00bfce24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfce34`](#insn-00bfce34)

~~~json
{
  "source": "00bfce34",
  "target": "00c5cb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfce40`](#insn-00bfce40)

~~~json
{
  "source": "00bfce40",
  "target": "00bfce70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfce50`](#insn-00bfce50)

~~~json
{
  "source": "00bfce50",
  "target": "00ca0b08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfce50`](#insn-00bfce50)

~~~json
{
  "source": "00bfce50",
  "target": "00c9b7e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9b7e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfce54`](#insn-00bfce54)

~~~json
{
  "source": "00bfce54",
  "target": "00ca0b10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0b10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfce54`](#insn-00bfce54)

~~~json
{
  "source": "00bfce54",
  "target": "00c3c91c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfce58`](#insn-00bfce58)

~~~json
{
  "source": "00bfce58",
  "target": "00c5cb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~

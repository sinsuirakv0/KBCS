# 00bfe1ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa870`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-7b71d73163a1e9dfda1b9ac793bf3095)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfe1ac",
  "name": "_ZNSt6__ndk115future_categoryEv",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7404eaf1e8dfc82d0ff0ebd8c7913f29af8deb22e744b33e7d60fccb2290b08b",
  "source_text_sha256": "7404eaf1e8dfc82d0ff0ebd8c7913f29af8deb22e744b33e7d60fccb2290b08b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfe1ac",
        "00bfe1fb"
      ]
    ],
    "bytes_sha256": "4c2c501e9f3105c387b60fb0c585e0cd3c145ed58d43bfd486a2d4b3db3b6641",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cf60](../00c5c/00c5cf60.md)

## 呼び出し先

- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 236 bytes

~~~c

undefined * _ZNSt6__ndk115future_categoryEv(void)

{
  int iVar1;
  
  if (((DAT_01157520 & 1) == 0) && (iVar1 = __cxa_guard_acquire(&DAT_01157520), iVar1 != 0)) {
    __cxa_guard_release(&DAT_01157520);
  }
  return &DAT_00ca9848;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfe1ac"></a> `00bfe1ac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfe1b0"></a> `00bfe1b0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfe1b4"></a> `00bfe1b4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfe1b8"></a> `00bfe1b8` | `c8 2a 00 b0` | adrp x8,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfe1bc"></a> `00bfe1bc` | `08 81 14 91` | add x8,x8,#0x520 | `FALL_THROUGH`
<a id="insn-00bfe1c0"></a> `00bfe1c0` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bfe1c4"></a> `00bfe1c4` | `c8 00 00 36` | tbz w8,#0x0,0x00bfe1dc | `CONDITIONAL_JUMP`
<a id="insn-00bfe1c8"></a> `00bfe1c8` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bfe1cc"></a> `00bfe1cc` | `e0 b3 55 10` | adr x0,0xca9848 | `FALL_THROUGH`
<a id="insn-00bfe1d0"></a> `00bfe1d0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfe1d4"></a> `00bfe1d4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfe1d8"></a> `00bfe1d8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfe1dc"></a> `00bfe1dc` | `c0 2a 00 b0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfe1e0"></a> `00bfe1e0` | `00 80 14 91` | add x0,x0,#0x520 | `FALL_THROUGH`
<a id="insn-00bfe1e4"></a> `00bfe1e4` | `2f 7a 01 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe1e8"></a> `00bfe1e8` | `00 ff ff 34` | cbz w0,0x00bfe1c8 | `CONDITIONAL_JUMP`
<a id="insn-00bfe1ec"></a> `00bfe1ec` | `c0 2a 00 b0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfe1f0"></a> `00bfe1f0` | `00 80 14 91` | add x0,x0,#0x520 | `FALL_THROUGH`
<a id="insn-00bfe1f4"></a> `00bfe1f4` | `33 7a 01 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfe1f8"></a> `00bfe1f8` | `f4 ff ff 17` | b 0x00bfe1c8 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfe1ac`](#insn-00bfe1ac) 範囲 `[['00bfe1ac', '00bfe1c7']]`
  - `CONDITIONAL_JUMP` [`00bfe1c4`](#insn-00bfe1c4) → [`00bfe1dc`](#insn-00bfe1dc)
  - `FALL_THROUGH` [`00bfe1c4`](#insn-00bfe1c4) → [`00bfe1c8`](#insn-00bfe1c8)
- ブロック [`00bfe1c8`](#insn-00bfe1c8) 範囲 `[['00bfe1c8', '00bfe1db']]`
- ブロック [`00bfe1dc`](#insn-00bfe1dc) 範囲 `[['00bfe1dc', '00bfe1eb']]`
  - `CONDITIONAL_JUMP` [`00bfe1e8`](#insn-00bfe1e8) → [`00bfe1c8`](#insn-00bfe1c8)
  - `FALL_THROUGH` [`00bfe1e8`](#insn-00bfe1e8) → [`00bfe1ec`](#insn-00bfe1ec)
- ブロック [`00bfe1ec`](#insn-00bfe1ec) 範囲 `[['00bfe1ec', '00bfe1fb']]`
  - `UNCONDITIONAL_JUMP` [`00bfe1f8`](#insn-00bfe1f8) → [`00bfe1c8`](#insn-00bfe1c8)

## 命令位置別の参照

- [`00bfe1b0`](#insn-00bfe1b0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1c0`](#insn-00bfe1c0) → `01157520`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfe1c4`](#insn-00bfe1c4) → [`00bfe1dc`](#insn-00bfe1dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1cc`](#insn-00bfe1cc) → `00ca9848`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1d0`](#insn-00bfe1d0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1e0`](#insn-00bfe1e0) → `01157520`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfe1e4`](#insn-00bfe1e4) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1e8`](#insn-00bfe1e8) → [`00bfe1c8`](#insn-00bfe1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1f0`](#insn-00bfe1f0) → `01157520`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfe1f4`](#insn-00bfe1f4) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`00bfe1f8`](#insn-00bfe1f8) → [`00bfe1c8`](#insn-00bfe1c8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfe1b0`](#insn-00bfe1b0)

~~~json
{
  "source": "00bfe1b0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe1c0`](#insn-00bfe1c0)

~~~json
{
  "source": "00bfe1c0",
  "target": "01157520",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157520",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfe1c4`](#insn-00bfe1c4)

~~~json
{
  "source": "00bfe1c4",
  "target": "00bfe1dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe1cc`](#insn-00bfe1cc)

~~~json
{
  "source": "00bfe1cc",
  "target": "00ca9848",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe1d0`](#insn-00bfe1d0)

~~~json
{
  "source": "00bfe1d0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe1e0`](#insn-00bfe1e0)

~~~json
{
  "source": "00bfe1e0",
  "target": "01157520",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157520",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfe1e4`](#insn-00bfe1e4)

~~~json
{
  "source": "00bfe1e4",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe1e8`](#insn-00bfe1e8)

~~~json
{
  "source": "00bfe1e8",
  "target": "00bfe1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfe1f0`](#insn-00bfe1f0)

~~~json
{
  "source": "00bfe1f0",
  "target": "01157520",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157520",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfe1f4`](#insn-00bfe1f4)

~~~json
{
  "source": "00bfe1f4",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfe1f8`](#insn-00bfe1f8)

~~~json
{
  "source": "00bfe1f8",
  "target": "00bfe1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

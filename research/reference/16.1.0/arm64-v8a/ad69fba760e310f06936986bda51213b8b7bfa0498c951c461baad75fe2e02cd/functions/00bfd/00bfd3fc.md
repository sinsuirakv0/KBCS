# 00bfd3fc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf9ac0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-67c737b2f5ddd04fbe7fdfc6032b2416)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfd3fc",
  "name": "_ZNSt6__ndk116generic_categoryEv",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "69ba8d66cf797d53ce1150329c3d716be91353e3ddad3e4903de7e3d44004908",
  "source_text_sha256": "69ba8d66cf797d53ce1150329c3d716be91353e3ddad3e4903de7e3d44004908",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfd3fc",
        "00bfd44b"
      ]
    ],
    "bytes_sha256": "df222a0ee37428d114801f02480a2667156fc9fa90205aa9b4ac1fcef0e7044f",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 242 bytes

~~~c

undefined ** _ZNSt6__ndk116generic_categoryEv(void)

{
  int iVar1;
  
  if (((DAT_01157510 & 1) == 0) && (iVar1 = __cxa_guard_acquire(&DAT_01157510), iVar1 != 0)) {
    __cxa_guard_release(&DAT_01157510);
  }
  return &PTR_PTR_00ca9838;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfd3fc"></a> `00bfd3fc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfd400"></a> `00bfd400` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfd404"></a> `00bfd404` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfd408"></a> `00bfd408` | `c8 2a 00 d0` | adrp x8,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfd40c"></a> `00bfd40c` | `08 41 14 91` | add x8,x8,#0x510 | `FALL_THROUGH`
<a id="insn-00bfd410"></a> `00bfd410` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bfd414"></a> `00bfd414` | `c8 00 00 36` | tbz w8,#0x0,0x00bfd42c | `CONDITIONAL_JUMP`
<a id="insn-00bfd418"></a> `00bfd418` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bfd41c"></a> `00bfd41c` | `e0 20 56 10` | adr x0,0xca9838 | `FALL_THROUGH`
<a id="insn-00bfd420"></a> `00bfd420` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfd424"></a> `00bfd424` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfd428"></a> `00bfd428` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd42c"></a> `00bfd42c` | `c0 2a 00 d0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfd430"></a> `00bfd430` | `00 40 14 91` | add x0,x0,#0x510 | `FALL_THROUGH`
<a id="insn-00bfd434"></a> `00bfd434` | `9b 7d 01 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd438"></a> `00bfd438` | `00 ff ff 34` | cbz w0,0x00bfd418 | `CONDITIONAL_JUMP`
<a id="insn-00bfd43c"></a> `00bfd43c` | `c0 2a 00 d0` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bfd440"></a> `00bfd440` | `00 40 14 91` | add x0,x0,#0x510 | `FALL_THROUGH`
<a id="insn-00bfd444"></a> `00bfd444` | `9f 7d 01 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfd448"></a> `00bfd448` | `f4 ff ff 17` | b 0x00bfd418 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bfd3fc`](#insn-00bfd3fc) 範囲 `[['00bfd3fc', '00bfd417']]`
  - `CONDITIONAL_JUMP` [`00bfd414`](#insn-00bfd414) → [`00bfd42c`](#insn-00bfd42c)
  - `FALL_THROUGH` [`00bfd414`](#insn-00bfd414) → [`00bfd418`](#insn-00bfd418)
- ブロック [`00bfd418`](#insn-00bfd418) 範囲 `[['00bfd418', '00bfd42b']]`
- ブロック [`00bfd42c`](#insn-00bfd42c) 範囲 `[['00bfd42c', '00bfd43b']]`
  - `CONDITIONAL_JUMP` [`00bfd438`](#insn-00bfd438) → [`00bfd418`](#insn-00bfd418)
  - `FALL_THROUGH` [`00bfd438`](#insn-00bfd438) → [`00bfd43c`](#insn-00bfd43c)
- ブロック [`00bfd43c`](#insn-00bfd43c) 範囲 `[['00bfd43c', '00bfd44b']]`
  - `UNCONDITIONAL_JUMP` [`00bfd448`](#insn-00bfd448) → [`00bfd418`](#insn-00bfd418)

## 命令位置別の参照

- [`00bfd400`](#insn-00bfd400) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd410`](#insn-00bfd410) → `01157510`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfd414`](#insn-00bfd414) → [`00bfd42c`](#insn-00bfd42c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd41c`](#insn-00bfd41c) → `00ca9838`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bfd420`](#insn-00bfd420) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd430`](#insn-00bfd430) → `01157510`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfd434`](#insn-00bfd434) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd438`](#insn-00bfd438) → [`00bfd418`](#insn-00bfd418) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd440`](#insn-00bfd440) → `01157510`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bfd444`](#insn-00bfd444) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`00bfd448`](#insn-00bfd448) → [`00bfd418`](#insn-00bfd418) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfd400`](#insn-00bfd400)

~~~json
{
  "source": "00bfd400",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd410`](#insn-00bfd410)

~~~json
{
  "source": "00bfd410",
  "target": "01157510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157510",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfd414`](#insn-00bfd414)

~~~json
{
  "source": "00bfd414",
  "target": "00bfd42c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd41c`](#insn-00bfd41c)

~~~json
{
  "source": "00bfd41c",
  "target": "00ca9838",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9838",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bfd420`](#insn-00bfd420)

~~~json
{
  "source": "00bfd420",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd430`](#insn-00bfd430)

~~~json
{
  "source": "00bfd430",
  "target": "01157510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157510",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfd434`](#insn-00bfd434)

~~~json
{
  "source": "00bfd434",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd438`](#insn-00bfd438)

~~~json
{
  "source": "00bfd438",
  "target": "00bfd418",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd440`](#insn-00bfd440)

~~~json
{
  "source": "00bfd440",
  "target": "01157510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157510",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bfd444`](#insn-00bfd444)

~~~json
{
  "source": "00bfd444",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfd448`](#insn-00bfd448)

~~~json
{
  "source": "00bfd448",
  "target": "00bfd418",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

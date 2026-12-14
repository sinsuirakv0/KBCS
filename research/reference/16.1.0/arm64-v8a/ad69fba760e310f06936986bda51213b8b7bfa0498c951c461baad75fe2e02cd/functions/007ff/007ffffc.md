# 007ffffc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `007fd97c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd97c.md) · 移動量 `+0x2680`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0039.md#compare-cb3de11b73485632cb1dcb61d8af06f0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "007ffffc",
  "name": "FUN_007ffffc",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "08c949aabe29b81b80338d945af4cb7677024b098208924445243635eb8b7ced",
  "source_text_sha256": "08c949aabe29b81b80338d945af4cb7677024b098208924445243635eb8b7ced",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "007ffffc",
        "0080001f"
      ]
    ],
    "bytes_sha256": "937e6fad80dfced0c1916ff745590001de73e2e01f2c0eddf24e092d9bed0ea9",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 135 bytes

~~~c

void FUN_007ffffc(void)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)_Znwm(0x10);
  *puVar1 = &PTR_FUN_00c82180;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-007ffffc"></a> `007ffffc` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00800000"></a> `00800000` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00800004"></a> `00800004` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00800008"></a> `00800008` | `b6 72 11 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-0080000c"></a> `0080000c` | `08 24 00 d0` | adrp x8,0xc82000 | `FALL_THROUGH`
<a id="insn-00800010"></a> `00800010` | `08 01 06 91` | add x8,x8,#0x180 | `FALL_THROUGH`
<a id="insn-00800014"></a> `00800014` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00800018"></a> `00800018` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-0080001c"></a> `0080001c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`007ffffc`](#insn-007ffffc) 範囲 `[['007ffffc', '0080001f']]`

## 命令位置別の参照

- [`007ffffc`](#insn-007ffffc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00800008`](#insn-00800008) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00800014`](#insn-00800014) → `00c82180`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00800018`](#insn-00800018) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`007ffffc`](#insn-007ffffc)

~~~json
{
  "source": "007ffffc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00800008`](#insn-00800008)

~~~json
{
  "source": "00800008",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00800014`](#insn-00800014)

~~~json
{
  "source": "00800014",
  "target": "00c82180",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c82180",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00800018`](#insn-00800018)

~~~json
{
  "source": "00800018",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

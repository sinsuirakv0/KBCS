# 00c3cdac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c39470`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39470.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0029.md#compare-20924b17412052e5d9f5942c7e9d7c52)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3cdac",
  "name": "FUN_00c3cdac",
  "size": 44,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "120e0028e5a63792e9ed6ef844df954432f92ab8704d3ea2b334458dee3eba4f",
  "source_text_sha256": "120e0028e5a63792e9ed6ef844df954432f92ab8704d3ea2b334458dee3eba4f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3cdac",
        "00c3cdd7"
      ]
    ],
    "bytes_sha256": "dc6fcfdcf1f62dba3eee9d7ca26b6a4f59a380634e486d91a09a49f733bb2bfb",
    "instruction_count": 11,
    "instruction_bytes": 44,
    "body_bytes": 44,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c63aa0](../00c63/00c63aa0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 94 bytes

~~~c

void FUN_00c3cdac(void *param_1)

{
  _ZNSt9type_infoD2Ev();
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3cdac"></a> `00c3cdac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3cdb0"></a> `00c3cdb0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00c3cdb4"></a> `00c3cdb4` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3cdb8"></a> `00c3cdb8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c3cdbc"></a> `00c3cdbc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c3cdc0"></a> `00c3cdc0` | `38 9b 00 94` | bl 0x00c63aa0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3cdc4"></a> `00c3cdc4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c3cdc8"></a> `00c3cdc8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3cdcc"></a> `00c3cdcc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00c3cdd0"></a> `00c3cdd0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3cdd4"></a> `00c3cdd4` | `4b 7f 00 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c3cdac`](#insn-00c3cdac) 範囲 `[['00c3cdac', '00c3cdd7']]`

## 命令位置別の参照

- [`00c3cdb0`](#insn-00c3cdb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3cdb4`](#insn-00c3cdb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3cdc0`](#insn-00c3cdc0) → [`00c63aa0`](../00c63/00c63aa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c63aa0` · 推定シンボル `None` · 推定型 `None`
- [`00c3cdc8`](#insn-00c3cdc8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3cdcc`](#insn-00c3cdcc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3cdd4`](#insn-00c3cdd4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3cdb0`](#insn-00c3cdb0)

~~~json
{
  "source": "00c3cdb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3cdb4`](#insn-00c3cdb4)

~~~json
{
  "source": "00c3cdb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3cdc0`](#insn-00c3cdc0)

~~~json
{
  "source": "00c3cdc0",
  "target": "00c63aa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3cdc8`](#insn-00c3cdc8)

~~~json
{
  "source": "00c3cdc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3cdcc`](#insn-00c3cdcc)

~~~json
{
  "source": "00c3cdcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3cdd4`](#insn-00c3cdd4)

~~~json
{
  "source": "00c3cdd4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

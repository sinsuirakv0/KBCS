# 00be5eec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00be25b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/machine_only_observed-0020.md#compare-4e13d07f031e46cad93c8b9195b6c483)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be5eec",
  "name": "FUN_00be5eec",
  "size": 16,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a3827f697dd77ebe3f5c2071ef129650e61526d08458e350a63b4647ea19fcec",
  "source_text_sha256": "a3827f697dd77ebe3f5c2071ef129650e61526d08458e350a63b4647ea19fcec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be5eec",
        "00be5efb"
      ]
    ],
    "bytes_sha256": "5ed1cb249486a2a2338a577904ff0b979780037fc19871dba5fdbee3ed932dd7",
    "instruction_count": 4,
    "instruction_bytes": 16,
    "body_bytes": 16,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c62880](../00c62/00c62880.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 216 bytes

~~~c

void FUN_00be5eec(undefined8 param_1,long param_2,uint param_3)

{
  if ((param_3 & 1) != 0) {
    _ZN8firebase4auth17UpdateCurrentUserEPNS0_8AuthDataE(*(undefined8 *)(param_2 + 0x10));
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be5eec"></a> `00be5eec` | `62 00 00 36` | tbz w2,#0x0,0x00be5ef8 | `CONDITIONAL_JUMP`
<a id="insn-00be5ef0"></a> `00be5ef0` | `20 08 40 f9` | ldr x0,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00be5ef4"></a> `00be5ef4` | `63 f2 01 14` | b 0x00c62880 | `CALL_TERMINATOR`
<a id="insn-00be5ef8"></a> `00be5ef8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be5eec`](#insn-00be5eec) 範囲 `[['00be5eec', '00be5eef']]`
  - `CONDITIONAL_JUMP` [`00be5eec`](#insn-00be5eec) → [`00be5ef8`](#insn-00be5ef8)
  - `FALL_THROUGH` [`00be5eec`](#insn-00be5eec) → [`00be5ef0`](#insn-00be5ef0)
- ブロック [`00be5ef0`](#insn-00be5ef0) 範囲 `[['00be5ef0', '00be5ef7']]`
- ブロック [`00be5ef8`](#insn-00be5ef8) 範囲 `[['00be5ef8', '00be5efb']]`

## 命令位置別の参照

- [`00be5eec`](#insn-00be5eec) → [`00be5ef8`](#insn-00be5ef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5ef4`](#insn-00be5ef4) → [`00c62880`](../00c62/00c62880.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62880` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be5eec`](#insn-00be5eec)

~~~json
{
  "source": "00be5eec",
  "target": "00be5ef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5ef4`](#insn-00be5ef4)

~~~json
{
  "source": "00be5ef4",
  "target": "00c62880",
  "target_space": "ram",
  "resolution": "function"
}
~~~

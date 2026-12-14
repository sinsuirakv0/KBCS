# 00be2efc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdf5c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf5c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/no_difference_in_scope-0009.md#compare-5c0e35d5424037b0d14bc49e55e8de3f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2efc",
  "name": "_ZNK8firebase4auth4User8is_validEv",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6fd6b615520bf22e6337b7f1c1f35d308921f20a39fcc03aeabadc0b2a6b79f0",
  "source_text_sha256": "6fd6b615520bf22e6337b7f1c1f35d308921f20a39fcc03aeabadc0b2a6b79f0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2efc",
        "00be2f1b"
      ]
    ],
    "bytes_sha256": "2e32fe1a840a5bcafb48f453c262822f6868339600f07bb2eff95e31d315a31d",
    "instruction_count": 8,
    "instruction_bytes": 32,
    "body_bytes": 32,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f6b0](../00c5f/00c5f6b0.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 183 bytes

~~~c

bool _ZNK8firebase4auth4User8is_validEv(long param_1)

{
  if (*(long *)(param_1 + 0x98) != 0) {
    return *(long *)(*(long *)(param_1 + 0x98) + 0x200) != 0;
  }
  return false;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2efc"></a> `00be2efc` | `08 4c 40 f9` | ldr x8,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be2f00"></a> `00be2f00` | `a8 00 00 b4` | cbz x8,0x00be2f14 | `CONDITIONAL_JUMP`
<a id="insn-00be2f04"></a> `00be2f04` | `08 01 41 f9` | ldr x8,[x8, #0x200] | `FALL_THROUGH`
<a id="insn-00be2f08"></a> `00be2f08` | `1f 01 00 f1` | cmp x8,#0x0 | `FALL_THROUGH`
<a id="insn-00be2f0c"></a> `00be2f0c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00be2f10"></a> `00be2f10` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00be2f14"></a> `00be2f14` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00be2f18"></a> `00be2f18` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2efc`](#insn-00be2efc) 範囲 `[['00be2efc', '00be2f03']]`
  - `CONDITIONAL_JUMP` [`00be2f00`](#insn-00be2f00) → [`00be2f14`](#insn-00be2f14)
  - `FALL_THROUGH` [`00be2f00`](#insn-00be2f00) → [`00be2f04`](#insn-00be2f04)
- ブロック [`00be2f04`](#insn-00be2f04) 範囲 `[['00be2f04', '00be2f13']]`
- ブロック [`00be2f14`](#insn-00be2f14) 範囲 `[['00be2f14', '00be2f1b']]`

## 命令位置別の参照

- [`00be2f00`](#insn-00be2f00) → [`00be2f14`](#insn-00be2f14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2f00`](#insn-00be2f00)

~~~json
{
  "source": "00be2f00",
  "target": "00be2f14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

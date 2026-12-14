# 00bbaf3c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb7600`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-a78966763e524a0fef1f13391e4fcb9e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbaf3c",
  "name": "FUN_00bbaf3c",
  "size": 12,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4227b00f09e8b6aa793d6da84ea532995ab2008ab4288752cface72ccc8156d1",
  "source_text_sha256": "4227b00f09e8b6aa793d6da84ea532995ab2008ab4288752cface72ccc8156d1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbaf3c",
        "00bbaf47"
      ]
    ],
    "bytes_sha256": "956d4ad84436e04255f99d617445272ba11d1b43f25ec27a397da3b7c23d5113",
    "instruction_count": 3,
    "instruction_bytes": 12,
    "body_bytes": 12,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bba708](../00bba/00bba708.md)
- [00bba838](../00bba/00bba838.md)
- [00bbaa28](../00bba/00bbaa28.md)
- [00bbad04](../00bba/00bbad04.md)

## 呼び出し先

- [00c5fd90](../00c5f/00c5fd90.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 104 bytes

~~~c

void FUN_00bbaf3c(void)

{
                    /* WARNING: Subroutine does not return */
  abort();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbaf3c"></a> `00bbaf3c` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bbaf40"></a> `00bbaf40` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bbaf44"></a> `00bbaf44` | `93 93 02 94` | bl 0x00c5fd90 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbaf3c`](#insn-00bbaf3c) 範囲 `[['00bbaf3c', '00bbaf47']]`

## 命令位置別の参照

- [`00bbaf3c`](#insn-00bbaf3c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaf44`](#insn-00bbaf44) → [`00c5fd90`](../00c5f/00c5fd90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd90` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbaf3c`](#insn-00bbaf3c)

~~~json
{
  "source": "00bbaf3c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaf44`](#insn-00bbaf44)

~~~json
{
  "source": "00bbaf44",
  "target": "00c5fd90",
  "target_space": "ram",
  "resolution": "function"
}
~~~

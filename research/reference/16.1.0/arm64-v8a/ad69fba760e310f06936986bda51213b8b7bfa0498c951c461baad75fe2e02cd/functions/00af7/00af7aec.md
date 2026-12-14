# 00af7aec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0133.md#review-2b2b1918b9ea2298f17ca7af8873e287)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af7aec",
  "name": "FUN_00af7aec",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5458ca4f47cfa4576e4f9656512470120b12344e66bdeb8ce76b59fee5f97df0",
  "source_text_sha256": "5458ca4f47cfa4576e4f9656512470120b12344e66bdeb8ce76b59fee5f97df0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af7aec",
        "00af7b23"
      ]
    ],
    "bytes_sha256": "2e30d57e37a3020d6adbeac64dd0bdc786402185e188020882f72f34967aa39e",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a4c458](../00a4c/00a4c458.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 181 bytes

~~~c

void FUN_00af7aec(int param_1,undefined4 param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + 0x8c03c) = param_2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af7aec"></a> `00af7aec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af7af0"></a> `00af7af0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af7af4"></a> `00af7af4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af7af8"></a> `00af7af8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00af7afc"></a> `00af7afc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00af7b00"></a> `00af7b00` | `ad 74 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af7b04"></a> `00af7b04` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af7b08"></a> `00af7b08` | `89 07 98 52` | mov w9,#0xc03c | `FALL_THROUGH`
<a id="insn-00af7b0c"></a> `00af7b0c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00af7b10"></a> `00af7b10` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af7b14"></a> `00af7b14` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af7b18"></a> `00af7b18` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af7b1c"></a> `00af7b1c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af7b20"></a> `00af7b20` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af7aec`](#insn-00af7aec) 範囲 `[['00af7aec', '00af7b23']]`

## 命令位置別の参照

- [`00af7aec`](#insn-00af7aec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af7af0`](#insn-00af7af0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af7b00`](#insn-00af7b00) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af7b18`](#insn-00af7b18) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af7b1c`](#insn-00af7b1c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af7aec`](#insn-00af7aec)

~~~json
{
  "source": "00af7aec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af7af0`](#insn-00af7af0)

~~~json
{
  "source": "00af7af0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af7b00`](#insn-00af7b00)

~~~json
{
  "source": "00af7b00",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af7b18`](#insn-00af7b18)

~~~json
{
  "source": "00af7b18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af7b1c`](#insn-00af7b1c)

~~~json
{
  "source": "00af7b1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

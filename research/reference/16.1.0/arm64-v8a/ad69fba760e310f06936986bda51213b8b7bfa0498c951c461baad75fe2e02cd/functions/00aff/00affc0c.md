# 00affc0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-19f026701a290399213eef314401cf87)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00affc0c",
  "name": "FUN_00affc0c",
  "size": 72,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5c3ab953d16928bfe8de7c73a6202cb454010ec6c612998f90604c082e5fcd96",
  "source_text_sha256": "5c3ab953d16928bfe8de7c73a6202cb454010ec6c612998f90604c082e5fcd96",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00affc0c",
        "00affc53"
      ]
    ],
    "bytes_sha256": "7b5b884bcec54f9638d29e054d7191ef3026f102a03b502b45c4897fbf887df0",
    "instruction_count": 18,
    "instruction_bytes": 72,
    "body_bytes": 72,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 183 bytes

~~~c

bool FUN_00affc0c(int param_1,int param_2)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  return *(int *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c288) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00affc0c"></a> `00affc0c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00affc10"></a> `00affc10` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affc14"></a> `00affc14` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00affc18"></a> `00affc18` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00affc1c"></a> `00affc1c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00affc20"></a> `00affc20` | `65 54 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00affc24"></a> `00affc24` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00affc28"></a> `00affc28` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00affc2c"></a> `00affc2c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00affc30"></a> `00affc30` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00affc34"></a> `00affc34` | `09 51 98 52` | mov w9,#0xc288 | `FALL_THROUGH`
<a id="insn-00affc38"></a> `00affc38` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00affc3c"></a> `00affc3c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00affc40"></a> `00affc40` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00affc44"></a> `00affc44` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00affc48"></a> `00affc48` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00affc4c"></a> `00affc4c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00affc50"></a> `00affc50` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00affc0c`](#insn-00affc0c) 範囲 `[['00affc0c', '00affc53']]`

## 命令位置別の参照

- [`00affc0c`](#insn-00affc0c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affc10`](#insn-00affc10) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affc20`](#insn-00affc20) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00affc48`](#insn-00affc48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00affc4c`](#insn-00affc4c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00affc0c`](#insn-00affc0c)

~~~json
{
  "source": "00affc0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affc10`](#insn-00affc10)

~~~json
{
  "source": "00affc10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affc20`](#insn-00affc20)

~~~json
{
  "source": "00affc20",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00affc48`](#insn-00affc48)

~~~json
{
  "source": "00affc48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00affc4c`](#insn-00affc4c)

~~~json
{
  "source": "00affc4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afae1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-9b997c479de636b5711aeae537bc943b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afae1c",
  "name": "FUN_00afae1c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c67dd07f33a69c8a1ddc906a2d92ca5ad034ced69981f1ba62b6c33f6b6b7f3f",
  "source_text_sha256": "c67dd07f33a69c8a1ddc906a2d92ca5ad034ced69981f1ba62b6c33f6b6b7f3f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afae1c",
        "00afae8b"
      ]
    ],
    "bytes_sha256": "ca9d9bf3e135870e00174d8113ab721efed3db1d6db998bed42f69d7f6867912",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00712668](../00712/00712668.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 385 bytes

~~~c

bool FUN_00afae1c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c078) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afae1c"></a> `00afae1c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afae20"></a> `00afae20` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afae24"></a> `00afae24` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afae28"></a> `00afae28` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afae2c"></a> `00afae2c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afae30"></a> `00afae30` | `e1 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afae34"></a> `00afae34` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afae38"></a> `00afae38` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afae3c"></a> `00afae3c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afae40"></a> `00afae40` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afae44"></a> `00afae44` | `fd ba eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afae48"></a> `00afae48` | `60 00 00 37` | tbnz w0,#0x0,0x00afae54 | `CONDITIONAL_JUMP`
<a id="insn-00afae4c"></a> `00afae4c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afae50"></a> `00afae50` | `0c 00 00 14` | b 0x00afae80 | `UNCONDITIONAL_JUMP`
<a id="insn-00afae54"></a> `00afae54` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afae58"></a> `00afae58` | `d7 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afae5c"></a> `00afae5c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afae60"></a> `00afae60` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afae64"></a> `00afae64` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afae68"></a> `00afae68` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afae6c"></a> `00afae6c` | `09 0f 98 52` | mov w9,#0xc078 | `FALL_THROUGH`
<a id="insn-00afae70"></a> `00afae70` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afae74"></a> `00afae74` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afae78"></a> `00afae78` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afae7c"></a> `00afae7c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afae80"></a> `00afae80` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afae84"></a> `00afae84` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afae88"></a> `00afae88` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afae1c`](#insn-00afae1c) 範囲 `[['00afae1c', '00afae4b']]`
  - `CONDITIONAL_JUMP` [`00afae48`](#insn-00afae48) → [`00afae54`](#insn-00afae54)
  - `FALL_THROUGH` [`00afae48`](#insn-00afae48) → [`00afae4c`](#insn-00afae4c)
- ブロック [`00afae4c`](#insn-00afae4c) 範囲 `[['00afae4c', '00afae53']]`
  - `UNCONDITIONAL_JUMP` [`00afae50`](#insn-00afae50) → [`00afae80`](#insn-00afae80)
- ブロック [`00afae54`](#insn-00afae54) 範囲 `[['00afae54', '00afae7f']]`
  - `FALL_THROUGH` [`00afae7c`](#insn-00afae7c) → [`00afae80`](#insn-00afae80)
- ブロック [`00afae80`](#insn-00afae80) 範囲 `[['00afae80', '00afae8b']]`

## 命令位置別の参照

- [`00afae1c`](#insn-00afae1c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae20`](#insn-00afae20) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae30`](#insn-00afae30) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afae44`](#insn-00afae44) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afae48`](#insn-00afae48) → [`00afae54`](#insn-00afae54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae50`](#insn-00afae50) → [`00afae80`](#insn-00afae80) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae58`](#insn-00afae58) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afae80`](#insn-00afae80) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afae84`](#insn-00afae84) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afae1c`](#insn-00afae1c)

~~~json
{
  "source": "00afae1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae20`](#insn-00afae20)

~~~json
{
  "source": "00afae20",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae30`](#insn-00afae30)

~~~json
{
  "source": "00afae30",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afae44`](#insn-00afae44)

~~~json
{
  "source": "00afae44",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afae48`](#insn-00afae48)

~~~json
{
  "source": "00afae48",
  "target": "00afae54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae50`](#insn-00afae50)

~~~json
{
  "source": "00afae50",
  "target": "00afae80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae58`](#insn-00afae58)

~~~json
{
  "source": "00afae58",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afae80`](#insn-00afae80)

~~~json
{
  "source": "00afae80",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afae84`](#insn-00afae84)

~~~json
{
  "source": "00afae84",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

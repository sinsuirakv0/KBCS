# 00afaefc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-dda1517c521c8fcbde9e5d5799441dd8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaefc",
  "name": "FUN_00afaefc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5221938ef048e17af5596afb8ec972ae64a71da21eccd80deefbe0be6b6d82bd",
  "source_text_sha256": "5221938ef048e17af5596afb8ec972ae64a71da21eccd80deefbe0be6b6d82bd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaefc",
        "00afaf6b"
      ]
    ],
    "bytes_sha256": "6c5b09b635241163c8c472cf1233e44483a17bd0d4e58b638498199f2e2b9362",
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

bool FUN_00afaefc(int param_1,int param_2)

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
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c07c) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afaefc"></a> `00afaefc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afaf00"></a> `00afaf00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaf04"></a> `00afaf04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afaf08"></a> `00afaf08` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afaf0c"></a> `00afaf0c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afaf10"></a> `00afaf10` | `a9 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaf14"></a> `00afaf14` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afaf18"></a> `00afaf18` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afaf1c"></a> `00afaf1c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaf20"></a> `00afaf20` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afaf24"></a> `00afaf24` | `c5 ba eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afaf28"></a> `00afaf28` | `60 00 00 37` | tbnz w0,#0x0,0x00afaf34 | `CONDITIONAL_JUMP`
<a id="insn-00afaf2c"></a> `00afaf2c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afaf30"></a> `00afaf30` | `0c 00 00 14` | b 0x00afaf60 | `UNCONDITIONAL_JUMP`
<a id="insn-00afaf34"></a> `00afaf34` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afaf38"></a> `00afaf38` | `9f 67 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaf3c"></a> `00afaf3c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afaf40"></a> `00afaf40` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afaf44"></a> `00afaf44` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afaf48"></a> `00afaf48` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afaf4c"></a> `00afaf4c` | `89 0f 98 52` | mov w9,#0xc07c | `FALL_THROUGH`
<a id="insn-00afaf50"></a> `00afaf50` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afaf54"></a> `00afaf54` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afaf58"></a> `00afaf58` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afaf5c"></a> `00afaf5c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afaf60"></a> `00afaf60` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afaf64"></a> `00afaf64` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afaf68"></a> `00afaf68` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaefc`](#insn-00afaefc) 範囲 `[['00afaefc', '00afaf2b']]`
  - `CONDITIONAL_JUMP` [`00afaf28`](#insn-00afaf28) → [`00afaf34`](#insn-00afaf34)
  - `FALL_THROUGH` [`00afaf28`](#insn-00afaf28) → [`00afaf2c`](#insn-00afaf2c)
- ブロック [`00afaf2c`](#insn-00afaf2c) 範囲 `[['00afaf2c', '00afaf33']]`
  - `UNCONDITIONAL_JUMP` [`00afaf30`](#insn-00afaf30) → [`00afaf60`](#insn-00afaf60)
- ブロック [`00afaf34`](#insn-00afaf34) 範囲 `[['00afaf34', '00afaf5f']]`
  - `FALL_THROUGH` [`00afaf5c`](#insn-00afaf5c) → [`00afaf60`](#insn-00afaf60)
- ブロック [`00afaf60`](#insn-00afaf60) 範囲 `[['00afaf60', '00afaf6b']]`

## 命令位置別の参照

- [`00afaefc`](#insn-00afaefc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf00`](#insn-00afaf00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf10`](#insn-00afaf10) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaf24`](#insn-00afaf24) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afaf28`](#insn-00afaf28) → [`00afaf34`](#insn-00afaf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf30`](#insn-00afaf30) → [`00afaf60`](#insn-00afaf60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf38`](#insn-00afaf38) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afaf60`](#insn-00afaf60) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaf64`](#insn-00afaf64) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaefc`](#insn-00afaefc)

~~~json
{
  "source": "00afaefc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf00`](#insn-00afaf00)

~~~json
{
  "source": "00afaf00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf10`](#insn-00afaf10)

~~~json
{
  "source": "00afaf10",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaf24`](#insn-00afaf24)

~~~json
{
  "source": "00afaf24",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaf28`](#insn-00afaf28)

~~~json
{
  "source": "00afaf28",
  "target": "00afaf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf30`](#insn-00afaf30)

~~~json
{
  "source": "00afaf30",
  "target": "00afaf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf38`](#insn-00afaf38)

~~~json
{
  "source": "00afaf38",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afaf60`](#insn-00afaf60)

~~~json
{
  "source": "00afaf60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaf64`](#insn-00afaf64)

~~~json
{
  "source": "00afaf64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

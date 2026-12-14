# 00afaafc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-800e4f60db5ca324f49f439777f29dd2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afaafc",
  "name": "FUN_00afaafc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b51cf56615f3e897ce5d7938162ab485c23fa45d7bc6f392ac6dff12ed3225c0",
  "source_text_sha256": "b51cf56615f3e897ce5d7938162ab485c23fa45d7bc6f392ac6dff12ed3225c0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afaafc",
        "00afab6b"
      ]
    ],
    "bytes_sha256": "d5ae7df50be70a5e204b5c6a7850466d9a17efa93f0c28530e0bd1f16f4e59a6",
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

## 疑似コード / UTF-8 482 bytes

~~~c

bool FUN_00afaafc(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
                    /* try { // try from 00afab08 to 00bfab4f has its CatchHandler @ 00afaccc */
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c068) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afaafc"></a> `00afaafc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afab00"></a> `00afab00` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afab04"></a> `00afab04` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afab08"></a> `00afab08` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afab0c"></a> `00afab0c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afab10"></a> `00afab10` | `a9 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afab14"></a> `00afab14` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afab18"></a> `00afab18` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afab1c"></a> `00afab1c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afab20"></a> `00afab20` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afab24"></a> `00afab24` | `c5 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afab28"></a> `00afab28` | `60 00 00 37` | tbnz w0,#0x0,0x00afab34 | `CONDITIONAL_JUMP`
<a id="insn-00afab2c"></a> `00afab2c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afab30"></a> `00afab30` | `0c 00 00 14` | b 0x00afab60 | `UNCONDITIONAL_JUMP`
<a id="insn-00afab34"></a> `00afab34` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afab38"></a> `00afab38` | `9f 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afab3c"></a> `00afab3c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afab40"></a> `00afab40` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afab44"></a> `00afab44` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afab48"></a> `00afab48` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afab4c"></a> `00afab4c` | `09 0d 98 52` | mov w9,#0xc068 | `FALL_THROUGH`
<a id="insn-00afab50"></a> `00afab50` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afab54"></a> `00afab54` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afab58"></a> `00afab58` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afab5c"></a> `00afab5c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afab60"></a> `00afab60` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afab64"></a> `00afab64` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afab68"></a> `00afab68` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afaafc`](#insn-00afaafc) 範囲 `[['00afaafc', '00afab07']]`
  - `FALL_THROUGH` [`00afab04`](#insn-00afab04) → [`00afab08`](#insn-00afab08)
- ブロック [`00afab08`](#insn-00afab08) 範囲 `[['00afab08', '00afab2b']]`
  - `CONDITIONAL_JUMP` [`00afab28`](#insn-00afab28) → [`00afab34`](#insn-00afab34)
  - `FALL_THROUGH` [`00afab28`](#insn-00afab28) → [`00afab2c`](#insn-00afab2c)
- ブロック [`00afab2c`](#insn-00afab2c) 範囲 `[['00afab2c', '00afab33']]`
  - `UNCONDITIONAL_JUMP` [`00afab30`](#insn-00afab30) → [`00afab60`](#insn-00afab60)
- ブロック [`00afab34`](#insn-00afab34) 範囲 `[['00afab34', '00afab5f']]`
  - `FALL_THROUGH` [`00afab5c`](#insn-00afab5c) → [`00afab60`](#insn-00afab60)
- ブロック [`00afab60`](#insn-00afab60) 範囲 `[['00afab60', '00afab6b']]`

## 命令位置別の参照

- [`00afaafc`](#insn-00afaafc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab00`](#insn-00afab00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab10`](#insn-00afab10) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afab24`](#insn-00afab24) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afab28`](#insn-00afab28) → [`00afab34`](#insn-00afab34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab30`](#insn-00afab30) → [`00afab60`](#insn-00afab60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab38`](#insn-00afab38) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afab60`](#insn-00afab60) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab64`](#insn-00afab64) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afaafc`](#insn-00afaafc)

~~~json
{
  "source": "00afaafc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab00`](#insn-00afab00)

~~~json
{
  "source": "00afab00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab10`](#insn-00afab10)

~~~json
{
  "source": "00afab10",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afab24`](#insn-00afab24)

~~~json
{
  "source": "00afab24",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afab28`](#insn-00afab28)

~~~json
{
  "source": "00afab28",
  "target": "00afab34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab30`](#insn-00afab30)

~~~json
{
  "source": "00afab30",
  "target": "00afab60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab38`](#insn-00afab38)

~~~json
{
  "source": "00afab38",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afab60`](#insn-00afab60)

~~~json
{
  "source": "00afab60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab64`](#insn-00afab64)

~~~json
{
  "source": "00afab64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afabdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-13e6d260d85632ee11cf838e4fcf76cb)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afabdc",
  "name": "FUN_00afabdc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "6a9fd5f5cadee5a80ebeb3f076e3d4fba954ac32800cb8c385f82a22ad7363ba",
  "source_text_sha256": "6a9fd5f5cadee5a80ebeb3f076e3d4fba954ac32800cb8c385f82a22ad7363ba",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afabdc",
        "00afac4b"
      ]
    ],
    "bytes_sha256": "fdb1b86efb8902010a16f1eb2bdb9924c0b62c662a5a682ec88f20c203f3483d",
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

bool FUN_00afabdc(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
                    /* try { // try from 00afabe0 to 00bfac27 has its CatchHandler @ 00afacc4 */
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00854db4();
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c06c) != 0;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afabdc"></a> `00afabdc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afabe0"></a> `00afabe0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afabe4"></a> `00afabe4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afabe8"></a> `00afabe8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afabec"></a> `00afabec` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afabf0"></a> `00afabf0` | `71 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afabf4"></a> `00afabf4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afabf8"></a> `00afabf8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afabfc"></a> `00afabfc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac00"></a> `00afac00` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afac04"></a> `00afac04` | `8d bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afac08"></a> `00afac08` | `60 00 00 37` | tbnz w0,#0x0,0x00afac14 | `CONDITIONAL_JUMP`
<a id="insn-00afac0c"></a> `00afac0c` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afac10"></a> `00afac10` | `0c 00 00 14` | b 0x00afac40 | `UNCONDITIONAL_JUMP`
<a id="insn-00afac14"></a> `00afac14` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afac18"></a> `00afac18` | `67 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afac1c"></a> `00afac1c` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afac20"></a> `00afac20` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afac24"></a> `00afac24` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac28"></a> `00afac28` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afac2c"></a> `00afac2c` | `89 0d 98 52` | mov w9,#0xc06c | `FALL_THROUGH`
<a id="insn-00afac30"></a> `00afac30` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afac34"></a> `00afac34` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afac38"></a> `00afac38` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afac3c"></a> `00afac3c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afac40"></a> `00afac40` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afac44"></a> `00afac44` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afac48"></a> `00afac48` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afabdc`](#insn-00afabdc) 範囲 `[['00afabdc', '00afabdf']]`
  - `FALL_THROUGH` [`00afabdc`](#insn-00afabdc) → [`00afabe0`](#insn-00afabe0)
- ブロック [`00afabe0`](#insn-00afabe0) 範囲 `[['00afabe0', '00afac0b']]`
  - `CONDITIONAL_JUMP` [`00afac08`](#insn-00afac08) → [`00afac14`](#insn-00afac14)
  - `FALL_THROUGH` [`00afac08`](#insn-00afac08) → [`00afac0c`](#insn-00afac0c)
- ブロック [`00afac0c`](#insn-00afac0c) 範囲 `[['00afac0c', '00afac13']]`
  - `UNCONDITIONAL_JUMP` [`00afac10`](#insn-00afac10) → [`00afac40`](#insn-00afac40)
- ブロック [`00afac14`](#insn-00afac14) 範囲 `[['00afac14', '00afac3f']]`
  - `FALL_THROUGH` [`00afac3c`](#insn-00afac3c) → [`00afac40`](#insn-00afac40)
- ブロック [`00afac40`](#insn-00afac40) 範囲 `[['00afac40', '00afac4b']]`

## 命令位置別の参照

- [`00afabdc`](#insn-00afabdc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabe0`](#insn-00afabe0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabf0`](#insn-00afabf0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afac04`](#insn-00afac04) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afac08`](#insn-00afac08) → [`00afac14`](#insn-00afac14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac10`](#insn-00afac10) → [`00afac40`](#insn-00afac40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac18`](#insn-00afac18) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afac40`](#insn-00afac40) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac44`](#insn-00afac44) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afabdc`](#insn-00afabdc)

~~~json
{
  "source": "00afabdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabe0`](#insn-00afabe0)

~~~json
{
  "source": "00afabe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabf0`](#insn-00afabf0)

~~~json
{
  "source": "00afabf0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac04`](#insn-00afac04)

~~~json
{
  "source": "00afac04",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac08`](#insn-00afac08)

~~~json
{
  "source": "00afac08",
  "target": "00afac14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac10`](#insn-00afac10)

~~~json
{
  "source": "00afac10",
  "target": "00afac40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac18`](#insn-00afac18)

~~~json
{
  "source": "00afac18",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac40`](#insn-00afac40)

~~~json
{
  "source": "00afac40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac44`](#insn-00afac44)

~~~json
{
  "source": "00afac44",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afab6c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-33fea183265479e39a1a04d908aa5bbf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afab6c",
  "name": "FUN_00afab6c",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "34cc234fccc35db5c9a6fb2e5edc8f523b8f6437c03e7d5800d85705e2b3d518",
  "source_text_sha256": "34cc234fccc35db5c9a6fb2e5edc8f523b8f6437c03e7d5800d85705e2b3d518",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afab6c",
        "00afabdb"
      ]
    ],
    "bytes_sha256": "45f871b2eab6da3ef47b0db8a368f669b28df152448a26ce4a2bdfd13038d618",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00710fe8](../00710/00710fe8.md)
- [00712668](../00712/00712668.md)
- [00713fec](../00713/00713fec.md)
- [00719344](../00719/00719344.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 579 bytes

~~~c

bool FUN_00afab6c(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    lVar2 = FUN_00854db4();
                    /* try { // try from 00afabc0 to 00bfabc3 has its CatchHandler @ 00afacc8 */
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c068) != 0;
  }
  else {
                    /* try { // try from 00afabcc to 00bfabd3 has its CatchHandler @ 00afacd8 */
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afab6c"></a> `00afab6c` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00afab70"></a> `00afab70` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afab74"></a> `00afab74` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afab78"></a> `00afab78` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afab7c"></a> `00afab7c` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afab80"></a> `00afab80` | `8d 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afab84"></a> `00afab84` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afab88"></a> `00afab88` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afab8c"></a> `00afab8c` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afab90"></a> `00afab90` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afab94"></a> `00afab94` | `a9 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afab98"></a> `00afab98` | `a0 01 00 37` | tbnz w0,#0x0,0x00afabcc | `CONDITIONAL_JUMP`
<a id="insn-00afab9c"></a> `00afab9c` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00afaba0"></a> `00afaba0` | `85 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afaba4"></a> `00afaba4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afaba8"></a> `00afaba8` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afabac"></a> `00afabac` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afabb0"></a> `00afabb0` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afabb4"></a> `00afabb4` | `09 0d 98 52` | mov w9,#0xc068 | `FALL_THROUGH`
<a id="insn-00afabb8"></a> `00afabb8` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afabbc"></a> `00afabbc` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afabc0"></a> `00afabc0` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afabc4"></a> `00afabc4` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afabc8"></a> `00afabc8` | `02 00 00 14` | b 0x00afabd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00afabcc"></a> `00afabcc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00afabd0"></a> `00afabd0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afabd4"></a> `00afabd4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00afabd8"></a> `00afabd8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afab6c`](#insn-00afab6c) 範囲 `[['00afab6c', '00afab9b']]`
  - `CONDITIONAL_JUMP` [`00afab98`](#insn-00afab98) → [`00afabcc`](#insn-00afabcc)
  - `FALL_THROUGH` [`00afab98`](#insn-00afab98) → [`00afab9c`](#insn-00afab9c)
- ブロック [`00afab9c`](#insn-00afab9c) 範囲 `[['00afab9c', '00afabbf']]`
  - `FALL_THROUGH` [`00afabbc`](#insn-00afabbc) → [`00afabc0`](#insn-00afabc0)
- ブロック [`00afabc0`](#insn-00afabc0) 範囲 `[['00afabc0', '00afabcb']]`
  - `UNCONDITIONAL_JUMP` [`00afabc8`](#insn-00afabc8) → [`00afabd0`](#insn-00afabd0)
- ブロック [`00afabcc`](#insn-00afabcc) 範囲 `[['00afabcc', '00afabcf']]`
  - `FALL_THROUGH` [`00afabcc`](#insn-00afabcc) → [`00afabd0`](#insn-00afabd0)
- ブロック [`00afabd0`](#insn-00afabd0) 範囲 `[['00afabd0', '00afabdb']]`

## 命令位置別の参照

- [`00afab6c`](#insn-00afab6c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab70`](#insn-00afab70) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afab80`](#insn-00afab80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afab94`](#insn-00afab94) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afab98`](#insn-00afab98) → [`00afabcc`](#insn-00afabcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afaba0`](#insn-00afaba0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afabc8`](#insn-00afabc8) → [`00afabd0`](#insn-00afabd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabd0`](#insn-00afabd0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afabd4`](#insn-00afabd4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afab6c`](#insn-00afab6c)

~~~json
{
  "source": "00afab6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab70`](#insn-00afab70)

~~~json
{
  "source": "00afab70",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afab80`](#insn-00afab80)

~~~json
{
  "source": "00afab80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afab94`](#insn-00afab94)

~~~json
{
  "source": "00afab94",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afab98`](#insn-00afab98)

~~~json
{
  "source": "00afab98",
  "target": "00afabcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afaba0`](#insn-00afaba0)

~~~json
{
  "source": "00afaba0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afabc8`](#insn-00afabc8)

~~~json
{
  "source": "00afabc8",
  "target": "00afabd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabd0`](#insn-00afabd0)

~~~json
{
  "source": "00afabd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afabd4`](#insn-00afabd4)

~~~json
{
  "source": "00afabd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

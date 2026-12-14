# 00afac4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-412b5b9e9372a61fd12e7654907dc9bd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afac4c",
  "name": "FUN_00afac4c",
  "size": 128,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a73a23a9c83be2eed47c1237f37540305c7a61e57bb6f488a50f22a991c5a095",
  "source_text_sha256": "a73a23a9c83be2eed47c1237f37540305c7a61e57bb6f488a50f22a991c5a095",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afac4c",
        "00afaccb"
      ]
    ],
    "bytes_sha256": "ffd80e4312970c323c76ecb3e98c0345585ef78ea19c8351ca9bf2ae7a402aba",
    "instruction_count": 32,
    "instruction_bytes": 128,
    "body_bytes": 128,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [005f60d8](../005f6/005f60d8.md)
- [005fdfa4](../005fd/005fdfa4.md)
- [00710fe8](../00710/00710fe8.md)
- [00712668](../00712/00712668.md)
- [00713fec](../00713/00713fec.md)
- [00719344](../00719/00719344.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1349 bytes

~~~c

bool FUN_00afac4c(int param_1,int param_2)

{
  long lVar1;
  ulong uVar2;
  long lVar3;
  
  lVar1 = FUN_00854db4();
                    /* try { // try from 00afac6c to 00bfac83 has its CatchHandler @ 00afaccc */
  uVar2 = FUN_005e9a38(lVar1 + (long)param_1 * 0x1f0 + 0x2770);
  lVar3 = FUN_00854db4();
                    /* try { // try from 00afac84 to 00bfad47 has its CatchHandler @ 00afa678 */
                    /* catch() { ... } // from try @ 00afa714 with catch @ 00afac88 */
                    /* catch() { ... } // from try @ 00afa6d4 with catch @ 00afaca0 */
  lVar1 = 0xac;
  if ((uVar2 & 1) != 0) {
    lVar1 = 0x128;
  }
                    /* catch() { ... } // from try @ 00afa6b8 with catch @ 00afacb4 */
                    /* catch() { ... } // from try @ 00afa7e8 with catch @ 00afacb8 */
                    /* catch() { ... } // from try @ 00afa92c with catch @ 00afacbc */
                    /* catch() { ... } // from try @ 00afa910 with catch @ 00afacc0 */
                    /* catch() { ... } // from try @ 00afabe0 with catch @ 00afacc4 */
                    /* catch() { ... } // from try @ 00afa9f4 with catch @ 00afacc8
                       catch() { ... } // from try @ 00afabc0 with catch @ 00afacc8 */
  return *(int *)(lVar3 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + lVar1 + 0x8bfc0) != 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afac4c"></a> `00afac4c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afac50"></a> `00afac50` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afac54"></a> `00afac54` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afac58"></a> `00afac58` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afac5c"></a> `00afac5c` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00afac60"></a> `00afac60` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00afac64"></a> `00afac64` | `54 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afac68"></a> `00afac68` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afac6c"></a> `00afac6c` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afac70"></a> `00afac70` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac74"></a> `00afac74` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afac78"></a> `00afac78` | `70 bb eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afac7c"></a> `00afac7c` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afac80"></a> `00afac80` | `4d 68 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afac84"></a> `00afac84` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afac88"></a> `00afac88` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00afac8c"></a> `00afac8c` | `bf 02 00 72` | tst w21,#0x1 | `FALL_THROUGH`
<a id="insn-00afac90"></a> `00afac90` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00afac94"></a> `00afac94` | `0a 25 80 52` | mov w10,#0x128 | `FALL_THROUGH`
<a id="insn-00afac98"></a> `00afac98` | `8b 15 80 52` | mov w11,#0xac | `FALL_THROUGH`
<a id="insn-00afac9c"></a> `00afac9c` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afaca0"></a> `00afaca0` | `69 01 8a 9a` | csel x9,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00afaca4"></a> `00afaca4` | `08 01 09 8b` | add x8,x8,x9 | `FALL_THROUGH`
<a id="insn-00afaca8"></a> `00afaca8` | `09 f8 97 52` | mov w9,#0xbfc0 | `FALL_THROUGH`
<a id="insn-00afacac"></a> `00afacac` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afacb0"></a> `00afacb0` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afacb4"></a> `00afacb4` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00afacb8"></a> `00afacb8` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00afacbc"></a> `00afacbc` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afacc0"></a> `00afacc0` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afacc4"></a> `00afacc4` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afacc8"></a> `00afacc8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afac4c`](#insn-00afac4c) 範囲 `[['00afac4c', '00afac6b']]`
  - `FALL_THROUGH` [`00afac68`](#insn-00afac68) → [`00afac6c`](#insn-00afac6c)
- ブロック [`00afac6c`](#insn-00afac6c) 範囲 `[['00afac6c', '00afac83']]`
  - `FALL_THROUGH` [`00afac80`](#insn-00afac80) → [`00afac84`](#insn-00afac84)
- ブロック [`00afac84`](#insn-00afac84) 範囲 `[['00afac84', '00afac87']]`
  - `FALL_THROUGH` [`00afac84`](#insn-00afac84) → [`00afac88`](#insn-00afac88)
- ブロック [`00afac88`](#insn-00afac88) 範囲 `[['00afac88', '00afac9f']]`
  - `FALL_THROUGH` [`00afac9c`](#insn-00afac9c) → [`00afaca0`](#insn-00afaca0)
- ブロック [`00afaca0`](#insn-00afaca0) 範囲 `[['00afaca0', '00afacb3']]`
  - `FALL_THROUGH` [`00afacb0`](#insn-00afacb0) → [`00afacb4`](#insn-00afacb4)
- ブロック [`00afacb4`](#insn-00afacb4) 範囲 `[['00afacb4', '00afacb7']]`
  - `FALL_THROUGH` [`00afacb4`](#insn-00afacb4) → [`00afacb8`](#insn-00afacb8)
- ブロック [`00afacb8`](#insn-00afacb8) 範囲 `[['00afacb8', '00afacbb']]`
  - `FALL_THROUGH` [`00afacb8`](#insn-00afacb8) → [`00afacbc`](#insn-00afacbc)
- ブロック [`00afacbc`](#insn-00afacbc) 範囲 `[['00afacbc', '00afacbf']]`
  - `FALL_THROUGH` [`00afacbc`](#insn-00afacbc) → [`00afacc0`](#insn-00afacc0)
- ブロック [`00afacc0`](#insn-00afacc0) 範囲 `[['00afacc0', '00afacc3']]`
  - `FALL_THROUGH` [`00afacc0`](#insn-00afacc0) → [`00afacc4`](#insn-00afacc4)
- ブロック [`00afacc4`](#insn-00afacc4) 範囲 `[['00afacc4', '00afacc7']]`
  - `FALL_THROUGH` [`00afacc4`](#insn-00afacc4) → [`00afacc8`](#insn-00afacc8)
- ブロック [`00afacc8`](#insn-00afacc8) 範囲 `[['00afacc8', '00afaccb']]`

## 命令位置別の参照

- [`00afac4c`](#insn-00afac4c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac50`](#insn-00afac50) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac54`](#insn-00afac54) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afac64`](#insn-00afac64) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afac78`](#insn-00afac78) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afac80`](#insn-00afac80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afacbc`](#insn-00afacbc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afacc0`](#insn-00afacc0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afacc4`](#insn-00afacc4) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afac4c`](#insn-00afac4c)

~~~json
{
  "source": "00afac4c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac50`](#insn-00afac50)

~~~json
{
  "source": "00afac50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac54`](#insn-00afac54)

~~~json
{
  "source": "00afac54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afac64`](#insn-00afac64)

~~~json
{
  "source": "00afac64",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac78`](#insn-00afac78)

~~~json
{
  "source": "00afac78",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afac80`](#insn-00afac80)

~~~json
{
  "source": "00afac80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afacbc`](#insn-00afacbc)

~~~json
{
  "source": "00afacbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afacc0`](#insn-00afacc0)

~~~json
{
  "source": "00afacc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afacc4`](#insn-00afacc4)

~~~json
{
  "source": "00afacc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

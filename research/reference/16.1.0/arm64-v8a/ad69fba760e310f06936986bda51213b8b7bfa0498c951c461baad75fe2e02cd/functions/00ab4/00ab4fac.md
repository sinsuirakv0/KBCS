# 00ab4fac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-49645d429c4570cc691cc74e4227cdca)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ab4fac",
  "name": "FUN_00ab4fac",
  "size": 116,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "db4b586ea3c821f7d37ace2a5508d324724ce506e39fd846dc0cb33ebce06355",
  "source_text_sha256": "db4b586ea3c821f7d37ace2a5508d324724ce506e39fd846dc0cb33ebce06355",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ab4fac",
        "00ab501f"
      ]
    ],
    "bytes_sha256": "c4af04dafb85e6a8eb22bf11eb81341b209f253b50ade7793296d750b49bc91e",
    "instruction_count": 29,
    "instruction_bytes": 116,
    "body_bytes": 116,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00827e90](../00827/00827e90.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 962 bytes

~~~c

bool FUN_00ab4fac(int param_1)

{
  long lVar1;
  long *plVar2;
  long *plVar3;
  long *plVar4;
  
                    /* catch() { ... } // from try @ 00ab4c8c with catch @ 00ab4fac */
                    /* catch() { ... } // from try @ 00ab4c6c with catch @ 00ab4fb0 */
  lVar1 = FUN_00854db4();
  plVar4 = (long *)((long)&QWORD_00362568 + lVar1);
                    /* catch() { ... } // from try @ 00ab4a68 with catch @ 00ab4fc8 */
  plVar3 = (long *)*plVar4;
  plVar2 = plVar4;
  if (plVar3 != (long *)0x0) {
    do {
                    /* catch() { ... } // from try @ 00ab4c44 with catch @ 00ab4fd8 */
      if (param_1 <= (int)plVar3[4]) {
        plVar2 = plVar3;
      }
      plVar3 = (long *)plVar3[(int)plVar3[4] < param_1];
    } while (plVar3 != (long *)0x0);
    if ((plVar2 != plVar4) && ((int)plVar2[4] <= param_1)) {
      plVar4 = plVar2;
    }
  }
  lVar1 = FUN_00854db4();
  return plVar4 != (long *)((long)&QWORD_00362568 + lVar1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ab4fac"></a> `00ab4fac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00ab4fb0"></a> `00ab4fb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab4fb4"></a> `00ab4fb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00ab4fb8"></a> `00ab4fb8` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00ab4fbc"></a> `00ab4fbc` | `7e 7f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00ab4fc0"></a> `00ab4fc0` | `08 88 4d 91` | add x8,x0,#0x362, LSL #12 | `FALL_THROUGH`
<a id="insn-00ab4fc4"></a> `00ab4fc4` | `14 a1 15 91` | add x20,x8,#0x568 | `FALL_THROUGH`
<a id="insn-00ab4fc8"></a> `00ab4fc8` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-00ab4fcc"></a> `00ab4fcc` | `a9 01 00 b4` | cbz x9,0x00ab5000 | `CONDITIONAL_JUMP`
<a id="insn-00ab4fd0"></a> `00ab4fd0` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00ab4fd4"></a> `00ab4fd4` | `2a 21 40 b9` | ldr w10,[x9, #0x20] | `FALL_THROUGH`
<a id="insn-00ab4fd8"></a> `00ab4fd8` | `5f 01 13 6b` | cmp w10,w19 | `FALL_THROUGH`
<a id="insn-00ab4fdc"></a> `00ab4fdc` | `ea a7 9f 1a` | cset w10,lt | `FALL_THROUGH`
<a id="insn-00ab4fe0"></a> `00ab4fe0` | `08 b1 89 9a` | csel x8,x8,x9,lt | `FALL_THROUGH`
<a id="insn-00ab4fe4"></a> `00ab4fe4` | `29 59 6a f8` | ldr x9,[x9, w10, UXTW #0x3] | `FALL_THROUGH`
<a id="insn-00ab4fe8"></a> `00ab4fe8` | `69 ff ff b5` | cbnz x9,0x00ab4fd4 | `CONDITIONAL_JUMP`
<a id="insn-00ab4fec"></a> `00ab4fec` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00ab4ff0"></a> `00ab4ff0` | `80 00 00 54` | b.eq 0x00ab5000 | `CONDITIONAL_JUMP`
<a id="insn-00ab4ff4"></a> `00ab4ff4` | `09 21 40 b9` | ldr w9,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00ab4ff8"></a> `00ab4ff8` | `3f 01 13 6b` | cmp w9,w19 | `FALL_THROUGH`
<a id="insn-00ab4ffc"></a> `00ab4ffc` | `94 c2 88 9a` | csel x20,x20,x8,gt | `FALL_THROUGH`
<a id="insn-00ab5000"></a> `00ab5000` | `6d 7f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00ab5004"></a> `00ab5004` | `08 88 4d 91` | add x8,x0,#0x362, LSL #12 | `FALL_THROUGH`
<a id="insn-00ab5008"></a> `00ab5008` | `08 a1 15 91` | add x8,x8,#0x568 | `FALL_THROUGH`
<a id="insn-00ab500c"></a> `00ab500c` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00ab5010"></a> `00ab5010` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00ab5014"></a> `00ab5014` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ab5018"></a> `00ab5018` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00ab501c"></a> `00ab501c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ab4fac`](#insn-00ab4fac) 範囲 `[['00ab4fac', '00ab4faf']]`
  - `FALL_THROUGH` [`00ab4fac`](#insn-00ab4fac) → [`00ab4fb0`](#insn-00ab4fb0)
- ブロック [`00ab4fb0`](#insn-00ab4fb0) 範囲 `[['00ab4fb0', '00ab4fc7']]`
  - `FALL_THROUGH` [`00ab4fc4`](#insn-00ab4fc4) → [`00ab4fc8`](#insn-00ab4fc8)
- ブロック [`00ab4fc8`](#insn-00ab4fc8) 範囲 `[['00ab4fc8', '00ab4fcf']]`
  - `CONDITIONAL_JUMP` [`00ab4fcc`](#insn-00ab4fcc) → [`00ab5000`](#insn-00ab5000)
  - `FALL_THROUGH` [`00ab4fcc`](#insn-00ab4fcc) → [`00ab4fd0`](#insn-00ab4fd0)
- ブロック [`00ab4fd0`](#insn-00ab4fd0) 範囲 `[['00ab4fd0', '00ab4fd3']]`
  - `FALL_THROUGH` [`00ab4fd0`](#insn-00ab4fd0) → [`00ab4fd4`](#insn-00ab4fd4)
- ブロック [`00ab4fd4`](#insn-00ab4fd4) 範囲 `[['00ab4fd4', '00ab4fd7']]`
  - `FALL_THROUGH` [`00ab4fd4`](#insn-00ab4fd4) → [`00ab4fd8`](#insn-00ab4fd8)
- ブロック [`00ab4fd8`](#insn-00ab4fd8) 範囲 `[['00ab4fd8', '00ab4feb']]`
  - `CONDITIONAL_JUMP` [`00ab4fe8`](#insn-00ab4fe8) → [`00ab4fd4`](#insn-00ab4fd4)
  - `FALL_THROUGH` [`00ab4fe8`](#insn-00ab4fe8) → [`00ab4fec`](#insn-00ab4fec)
- ブロック [`00ab4fec`](#insn-00ab4fec) 範囲 `[['00ab4fec', '00ab4ff3']]`
  - `CONDITIONAL_JUMP` [`00ab4ff0`](#insn-00ab4ff0) → [`00ab5000`](#insn-00ab5000)
  - `FALL_THROUGH` [`00ab4ff0`](#insn-00ab4ff0) → [`00ab4ff4`](#insn-00ab4ff4)
- ブロック [`00ab4ff4`](#insn-00ab4ff4) 範囲 `[['00ab4ff4', '00ab4fff']]`
  - `FALL_THROUGH` [`00ab4ffc`](#insn-00ab4ffc) → [`00ab5000`](#insn-00ab5000)
- ブロック [`00ab5000`](#insn-00ab5000) 範囲 `[['00ab5000', '00ab501f']]`

## 命令位置別の参照

- [`00ab4fac`](#insn-00ab4fac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab4fb0`](#insn-00ab4fb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab4fbc`](#insn-00ab4fbc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00ab4fc8`](#insn-00ab4fc8) → `00362568`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00ab4fcc`](#insn-00ab4fcc) → [`00ab5000`](#insn-00ab5000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab4fe8`](#insn-00ab4fe8) → [`00ab4fd4`](#insn-00ab4fd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab4ff0`](#insn-00ab4ff0) → [`00ab5000`](#insn-00ab5000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab5000`](#insn-00ab5000) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00ab5014`](#insn-00ab5014) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ab5018`](#insn-00ab5018) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ab4fac`](#insn-00ab4fac)

~~~json
{
  "source": "00ab4fac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab4fb0`](#insn-00ab4fb0)

~~~json
{
  "source": "00ab4fb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab4fbc`](#insn-00ab4fbc)

~~~json
{
  "source": "00ab4fbc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab4fc8`](#insn-00ab4fc8)

~~~json
{
  "source": "00ab4fc8",
  "target": "00362568",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00362568",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "3400000000000000",
  "capture_start": "00362568",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00ab4fcc`](#insn-00ab4fcc)

~~~json
{
  "source": "00ab4fcc",
  "target": "00ab5000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab4fe8`](#insn-00ab4fe8)

~~~json
{
  "source": "00ab4fe8",
  "target": "00ab4fd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab4ff0`](#insn-00ab4ff0)

~~~json
{
  "source": "00ab4ff0",
  "target": "00ab5000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab5000`](#insn-00ab5000)

~~~json
{
  "source": "00ab5000",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ab5014`](#insn-00ab5014)

~~~json
{
  "source": "00ab5014",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ab5018`](#insn-00ab5018)

~~~json
{
  "source": "00ab5018",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

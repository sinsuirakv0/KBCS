# 00af9acc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0134.md#review-f994b70823dfb970aa76853e48fa5a41)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af9acc",
  "name": "FUN_00af9acc",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "85800f61637e2d15e07f158ea85c59722b085ab0e19eaf63d7bbf9256cec599c",
  "source_text_sha256": "85800f61637e2d15e07f158ea85c59722b085ab0e19eaf63d7bbf9256cec599c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af9acc",
        "00af9b67"
      ]
    ],
    "bytes_sha256": "a59bfa605caed7d4efdae1645abedb1cea328a45ae72ae5a4bb208866126ffa3",
    "instruction_count": 39,
    "instruction_bytes": 156,
    "body_bytes": 156,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00702fd4](../00702/00702fd4.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 791 bytes

~~~c

undefined4 FUN_00af9acc(int param_1,int param_2)

{
  long lVar1;
  undefined4 uVar2;
  long lVar3;
  
  lVar3 = (long)param_2;
  lVar1 = FUN_00854db4();
  if (*(int *)(lVar1 + (long)param_1 * 0xcc00 + lVar3 * 0x400 + 0x8c014) == 0) {
    uVar2 = 0;
  }
  else {
    lVar1 = FUN_00854db4();
                    /* try { // try from 00af9b20 to 00bf9b23 has its CatchHandler @ 00af9edc */
    if (*(int *)(lVar1 + (long)param_1 * 0xcc00 + lVar3 * 0x400 + 0x8c1a4) == 0) {
      uVar2 = 1;
    }
    else {
                    /* try { // try from 00af9b24 to 00bf9d7b has its CatchHandler @ 00af99b8 */
      lVar1 = FUN_00854db4();
      uVar2 = 2;
      if (*(int *)(lVar1 + (long)param_1 * 0xcc00 + lVar3 * 0x400 + 0x8c1a8) != 0) {
        uVar2 = 3;
      }
    }
  }
  return uVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af9acc"></a> `00af9acc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af9ad0"></a> `00af9ad0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9ad4"></a> `00af9ad4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af9ad8"></a> `00af9ad8` | `34 7c 40 93` | sxtw x20,w1 | `FALL_THROUGH`
<a id="insn-00af9adc"></a> `00af9adc` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00af9ae0"></a> `00af9ae0` | `b5 6c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af9ae4"></a> `00af9ae4` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af9ae8"></a> `00af9ae8` | `89 02 98 52` | mov w9,#0xc014 | `FALL_THROUGH`
<a id="insn-00af9aec"></a> `00af9aec` | `68 02 28 9b` | smaddl x8,w19,w8,x0 | `FALL_THROUGH`
<a id="insn-00af9af0"></a> `00af9af0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af9af4"></a> `00af9af4` | `08 29 14 8b` | add x8,x8,x20, LSL #0xa | `FALL_THROUGH`
<a id="insn-00af9af8"></a> `00af9af8` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af9afc"></a> `00af9afc` | `a8 02 00 34` | cbz w8,0x00af9b50 | `CONDITIONAL_JUMP`
<a id="insn-00af9b00"></a> `00af9b00` | `73 7e 40 93` | sxtw x19,w19 | `FALL_THROUGH`
<a id="insn-00af9b04"></a> `00af9b04` | `ac 6c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af9b08"></a> `00af9b08` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af9b0c"></a> `00af9b0c` | `89 34 98 52` | mov w9,#0xc1a4 | `FALL_THROUGH`
<a id="insn-00af9b10"></a> `00af9b10` | `68 02 28 9b` | smaddl x8,w19,w8,x0 | `FALL_THROUGH`
<a id="insn-00af9b14"></a> `00af9b14` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af9b18"></a> `00af9b18` | `08 29 14 8b` | add x8,x8,x20, LSL #0xa | `FALL_THROUGH`
<a id="insn-00af9b1c"></a> `00af9b1c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af9b20"></a> `00af9b20` | `c8 01 00 34` | cbz w8,0x00af9b58 | `CONDITIONAL_JUMP`
<a id="insn-00af9b24"></a> `00af9b24` | `a4 6c f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af9b28"></a> `00af9b28` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af9b2c"></a> `00af9b2c` | `09 35 98 52` | mov w9,#0xc1a8 | `FALL_THROUGH`
<a id="insn-00af9b30"></a> `00af9b30` | `68 02 28 9b` | smaddl x8,w19,w8,x0 | `FALL_THROUGH`
<a id="insn-00af9b34"></a> `00af9b34` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af9b38"></a> `00af9b38` | `08 29 14 8b` | add x8,x8,x20, LSL #0xa | `FALL_THROUGH`
<a id="insn-00af9b3c"></a> `00af9b3c` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af9b40"></a> `00af9b40` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00af9b44"></a> `00af9b44` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00af9b48"></a> `00af9b48` | `00 05 88 1a` | cinc w0,w8,ne | `FALL_THROUGH`
<a id="insn-00af9b4c"></a> `00af9b4c` | `04 00 00 14` | b 0x00af9b5c | `UNCONDITIONAL_JUMP`
<a id="insn-00af9b50"></a> `00af9b50` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00af9b54"></a> `00af9b54` | `02 00 00 14` | b 0x00af9b5c | `UNCONDITIONAL_JUMP`
<a id="insn-00af9b58"></a> `00af9b58` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00af9b5c"></a> `00af9b5c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af9b60"></a> `00af9b60` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af9b64"></a> `00af9b64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af9acc`](#insn-00af9acc) 範囲 `[['00af9acc', '00af9aff']]`
  - `CONDITIONAL_JUMP` [`00af9afc`](#insn-00af9afc) → [`00af9b50`](#insn-00af9b50)
  - `FALL_THROUGH` [`00af9afc`](#insn-00af9afc) → [`00af9b00`](#insn-00af9b00)
- ブロック [`00af9b00`](#insn-00af9b00) 範囲 `[['00af9b00', '00af9b1f']]`
  - `FALL_THROUGH` [`00af9b1c`](#insn-00af9b1c) → [`00af9b20`](#insn-00af9b20)
- ブロック [`00af9b20`](#insn-00af9b20) 範囲 `[['00af9b20', '00af9b23']]`
  - `CONDITIONAL_JUMP` [`00af9b20`](#insn-00af9b20) → [`00af9b58`](#insn-00af9b58)
  - `FALL_THROUGH` [`00af9b20`](#insn-00af9b20) → [`00af9b24`](#insn-00af9b24)
- ブロック [`00af9b24`](#insn-00af9b24) 範囲 `[['00af9b24', '00af9b4f']]`
  - `UNCONDITIONAL_JUMP` [`00af9b4c`](#insn-00af9b4c) → [`00af9b5c`](#insn-00af9b5c)
- ブロック [`00af9b50`](#insn-00af9b50) 範囲 `[['00af9b50', '00af9b57']]`
  - `UNCONDITIONAL_JUMP` [`00af9b54`](#insn-00af9b54) → [`00af9b5c`](#insn-00af9b5c)
- ブロック [`00af9b58`](#insn-00af9b58) 範囲 `[['00af9b58', '00af9b5b']]`
  - `FALL_THROUGH` [`00af9b58`](#insn-00af9b58) → [`00af9b5c`](#insn-00af9b5c)
- ブロック [`00af9b5c`](#insn-00af9b5c) 範囲 `[['00af9b5c', '00af9b67']]`

## 命令位置別の参照

- [`00af9acc`](#insn-00af9acc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9ad0`](#insn-00af9ad0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9ae0`](#insn-00af9ae0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af9afc`](#insn-00af9afc) → [`00af9b50`](#insn-00af9b50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9b04`](#insn-00af9b04) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af9b20`](#insn-00af9b20) → [`00af9b58`](#insn-00af9b58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9b24`](#insn-00af9b24) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af9b4c`](#insn-00af9b4c) → [`00af9b5c`](#insn-00af9b5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9b54`](#insn-00af9b54) → [`00af9b5c`](#insn-00af9b5c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9b5c`](#insn-00af9b5c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af9b60`](#insn-00af9b60) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af9acc`](#insn-00af9acc)

~~~json
{
  "source": "00af9acc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9ad0`](#insn-00af9ad0)

~~~json
{
  "source": "00af9ad0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9ae0`](#insn-00af9ae0)

~~~json
{
  "source": "00af9ae0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af9afc`](#insn-00af9afc)

~~~json
{
  "source": "00af9afc",
  "target": "00af9b50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9b04`](#insn-00af9b04)

~~~json
{
  "source": "00af9b04",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af9b20`](#insn-00af9b20)

~~~json
{
  "source": "00af9b20",
  "target": "00af9b58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9b24`](#insn-00af9b24)

~~~json
{
  "source": "00af9b24",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af9b4c`](#insn-00af9b4c)

~~~json
{
  "source": "00af9b4c",
  "target": "00af9b5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9b54`](#insn-00af9b54)

~~~json
{
  "source": "00af9b54",
  "target": "00af9b5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9b5c`](#insn-00af9b5c)

~~~json
{
  "source": "00af9b5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af9b60`](#insn-00af9b60)

~~~json
{
  "source": "00af9b60",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

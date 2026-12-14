# 00a0aadc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0126.md#review-8d2242ffe87a007ab22e60b9d0e59e4e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a0aadc",
  "name": "FUN_00a0aadc",
  "size": 152,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d5845ab7fb6e44a5fe01f006db4f5b5b017d8178a52a4b6a6d339489efaed4fd",
  "source_text_sha256": "d5845ab7fb6e44a5fe01f006db4f5b5b017d8178a52a4b6a6d339489efaed4fd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a0aadc",
        "00a0ab73"
      ]
    ],
    "bytes_sha256": "8644a30b2d6a0226f53a7c34123dffd8875d711e143d7bf96fc050ceb248be30",
    "instruction_count": 38,
    "instruction_bytes": 152,
    "body_bytes": 152,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [007d0e38](../007d0/007d0e38.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [008d70f8](../008d7/008d70f8.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 743 bytes

~~~c

undefined4 FUN_00a0aadc(int *param_1)

{
  int iVar1;
  long lVar2;
  int *piVar3;
  
  lVar2 = FUN_00854db4();
  iVar1 = FUN_008d70f8(lVar2 + 0x2080);
  if (iVar1 == 1) {
    lVar2 = 0xc;
  }
  else {
    lVar2 = FUN_00854db4();
    iVar1 = FUN_008d70f8(lVar2 + 0x2080);
    lVar2 = 0xc;
    if (iVar1 != 2) {
      lVar2 = 8;
    }
  }
  piVar3 = *(int **)(param_1 + 2);
                    /* try { // try from 00a0ab30 to 00b0ab4b has its CatchHandler @ 00a0bc84 */
  if (piVar3 != *(int **)(param_1 + 4)) {
    do {
      if (*piVar3 + -1 <= *param_1 && *param_1 < piVar3[1]) {
        return *(undefined4 *)((long)piVar3 + lVar2);
      }
      piVar3 = piVar3 + 4;
    } while (piVar3 != *(int **)(param_1 + 4));
  }
  return 9999;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a0aadc"></a> `00a0aadc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00a0aae0"></a> `00a0aae0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a0aae4"></a> `00a0aae4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a0aae8"></a> `00a0aae8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a0aaec"></a> `00a0aaec` | `b2 28 f9 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a0aaf0"></a> `00a0aaf0` | `08 10 84 52` | mov w8,#0x2080 | `FALL_THROUGH`
<a id="insn-00a0aaf4"></a> `00a0aaf4` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00a0aaf8"></a> `00a0aaf8` | `80 31 fb 97` | bl 0x008d70f8 | `UNCONDITIONAL_CALL`
<a id="insn-00a0aafc"></a> `00a0aafc` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00a0ab00"></a> `00a0ab00` | `61 00 00 54` | b.ne 0x00a0ab0c | `CONDITIONAL_JUMP`
<a id="insn-00a0ab04"></a> `00a0ab04` | `88 01 80 52` | mov w8,#0xc | `FALL_THROUGH`
<a id="insn-00a0ab08"></a> `00a0ab08` | `09 00 00 14` | b 0x00a0ab2c | `UNCONDITIONAL_JUMP`
<a id="insn-00a0ab0c"></a> `00a0ab0c` | `aa 28 f9 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a0ab10"></a> `00a0ab10` | `08 10 84 52` | mov w8,#0x2080 | `FALL_THROUGH`
<a id="insn-00a0ab14"></a> `00a0ab14` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00a0ab18"></a> `00a0ab18` | `78 31 fb 97` | bl 0x008d70f8 | `UNCONDITIONAL_CALL`
<a id="insn-00a0ab1c"></a> `00a0ab1c` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-00a0ab20"></a> `00a0ab20` | `1f 08 00 71` | cmp w0,#0x2 | `FALL_THROUGH`
<a id="insn-00a0ab24"></a> `00a0ab24` | `89 01 80 52` | mov w9,#0xc | `FALL_THROUGH`
<a id="insn-00a0ab28"></a> `00a0ab28` | `28 01 88 9a` | csel x8,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00a0ab2c"></a> `00a0ab2c` | `69 aa 40 a9` | ldp x9,x10,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00a0ab30"></a> `00a0ab30` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00a0ab34"></a> `00a0ab34` | `40 01 00 54` | b.eq 0x00a0ab5c | `CONDITIONAL_JUMP`
<a id="insn-00a0ab38"></a> `00a0ab38` | `6b 02 40 b9` | ldr w11,[x19] | `FALL_THROUGH`
<a id="insn-00a0ab3c"></a> `00a0ab3c` | `2c 35 40 29` | ldp w12,w13,[x9] | `FALL_THROUGH`
<a id="insn-00a0ab40"></a> `00a0ab40` | `8c 05 00 51` | sub w12,w12,#0x1 | `FALL_THROUGH`
<a id="insn-00a0ab44"></a> `00a0ab44` | `7f 01 0c 6b` | cmp w11,w12 | `FALL_THROUGH`
<a id="insn-00a0ab48"></a> `00a0ab48` | `60 a1 4d 7a` | ccmp w11,w13,#0x0,ge | `FALL_THROUGH`
<a id="insn-00a0ab4c"></a> `00a0ab4c` | `cb 00 00 54` | b.lt 0x00a0ab64 | `CONDITIONAL_JUMP`
<a id="insn-00a0ab50"></a> `00a0ab50` | `29 41 00 91` | add x9,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00a0ab54"></a> `00a0ab54` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00a0ab58"></a> `00a0ab58` | `21 ff ff 54` | b.ne 0x00a0ab3c | `CONDITIONAL_JUMP`
<a id="insn-00a0ab5c"></a> `00a0ab5c` | `e0 e1 84 52` | mov w0,#0x270f | `FALL_THROUGH`
<a id="insn-00a0ab60"></a> `00a0ab60` | `02 00 00 14` | b 0x00a0ab68 | `UNCONDITIONAL_JUMP`
<a id="insn-00a0ab64"></a> `00a0ab64` | `20 69 68 b8` | ldr w0,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a0ab68"></a> `00a0ab68` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a0ab6c"></a> `00a0ab6c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a0ab70"></a> `00a0ab70` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a0aadc`](#insn-00a0aadc) 範囲 `[['00a0aadc', '00a0ab03']]`
  - `CONDITIONAL_JUMP` [`00a0ab00`](#insn-00a0ab00) → [`00a0ab0c`](#insn-00a0ab0c)
  - `FALL_THROUGH` [`00a0ab00`](#insn-00a0ab00) → [`00a0ab04`](#insn-00a0ab04)
- ブロック [`00a0ab04`](#insn-00a0ab04) 範囲 `[['00a0ab04', '00a0ab0b']]`
  - `UNCONDITIONAL_JUMP` [`00a0ab08`](#insn-00a0ab08) → [`00a0ab2c`](#insn-00a0ab2c)
- ブロック [`00a0ab0c`](#insn-00a0ab0c) 範囲 `[['00a0ab0c', '00a0ab2b']]`
  - `FALL_THROUGH` [`00a0ab28`](#insn-00a0ab28) → [`00a0ab2c`](#insn-00a0ab2c)
- ブロック [`00a0ab2c`](#insn-00a0ab2c) 範囲 `[['00a0ab2c', '00a0ab2f']]`
  - `FALL_THROUGH` [`00a0ab2c`](#insn-00a0ab2c) → [`00a0ab30`](#insn-00a0ab30)
- ブロック [`00a0ab30`](#insn-00a0ab30) 範囲 `[['00a0ab30', '00a0ab37']]`
  - `CONDITIONAL_JUMP` [`00a0ab34`](#insn-00a0ab34) → [`00a0ab5c`](#insn-00a0ab5c)
  - `FALL_THROUGH` [`00a0ab34`](#insn-00a0ab34) → [`00a0ab38`](#insn-00a0ab38)
- ブロック [`00a0ab38`](#insn-00a0ab38) 範囲 `[['00a0ab38', '00a0ab3b']]`
  - `FALL_THROUGH` [`00a0ab38`](#insn-00a0ab38) → [`00a0ab3c`](#insn-00a0ab3c)
- ブロック [`00a0ab3c`](#insn-00a0ab3c) 範囲 `[['00a0ab3c', '00a0ab4f']]`
  - `CONDITIONAL_JUMP` [`00a0ab4c`](#insn-00a0ab4c) → [`00a0ab64`](#insn-00a0ab64)
  - `FALL_THROUGH` [`00a0ab4c`](#insn-00a0ab4c) → [`00a0ab50`](#insn-00a0ab50)
- ブロック [`00a0ab50`](#insn-00a0ab50) 範囲 `[['00a0ab50', '00a0ab5b']]`
  - `CONDITIONAL_JUMP` [`00a0ab58`](#insn-00a0ab58) → [`00a0ab3c`](#insn-00a0ab3c)
  - `FALL_THROUGH` [`00a0ab58`](#insn-00a0ab58) → [`00a0ab5c`](#insn-00a0ab5c)
- ブロック [`00a0ab5c`](#insn-00a0ab5c) 範囲 `[['00a0ab5c', '00a0ab63']]`
  - `UNCONDITIONAL_JUMP` [`00a0ab60`](#insn-00a0ab60) → [`00a0ab68`](#insn-00a0ab68)
- ブロック [`00a0ab64`](#insn-00a0ab64) 範囲 `[['00a0ab64', '00a0ab67']]`
  - `FALL_THROUGH` [`00a0ab64`](#insn-00a0ab64) → [`00a0ab68`](#insn-00a0ab68)
- ブロック [`00a0ab68`](#insn-00a0ab68) 範囲 `[['00a0ab68', '00a0ab73']]`

## 命令位置別の参照

- [`00a0aadc`](#insn-00a0aadc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0aae0`](#insn-00a0aae0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0aaec`](#insn-00a0aaec) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a0aaf8`](#insn-00a0aaf8) → [`008d70f8`](../008d7/008d70f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008d70f8` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab00`](#insn-00a0ab00) → [`00a0ab0c`](#insn-00a0ab0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab08`](#insn-00a0ab08) → [`00a0ab2c`](#insn-00a0ab2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab0c`](#insn-00a0ab0c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab18`](#insn-00a0ab18) → [`008d70f8`](../008d7/008d70f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008d70f8` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab34`](#insn-00a0ab34) → [`00a0ab5c`](#insn-00a0ab5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab4c`](#insn-00a0ab4c) → [`00a0ab64`](#insn-00a0ab64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab58`](#insn-00a0ab58) → [`00a0ab3c`](#insn-00a0ab3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab60`](#insn-00a0ab60) → [`00a0ab68`](#insn-00a0ab68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab68`](#insn-00a0ab68) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a0ab6c`](#insn-00a0ab6c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a0aadc`](#insn-00a0aadc)

~~~json
{
  "source": "00a0aadc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0aae0`](#insn-00a0aae0)

~~~json
{
  "source": "00a0aae0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0aaec`](#insn-00a0aaec)

~~~json
{
  "source": "00a0aaec",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a0aaf8`](#insn-00a0aaf8)

~~~json
{
  "source": "00a0aaf8",
  "target": "008d70f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a0ab00`](#insn-00a0ab00)

~~~json
{
  "source": "00a0ab00",
  "target": "00a0ab0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab08`](#insn-00a0ab08)

~~~json
{
  "source": "00a0ab08",
  "target": "00a0ab2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab0c`](#insn-00a0ab0c)

~~~json
{
  "source": "00a0ab0c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a0ab18`](#insn-00a0ab18)

~~~json
{
  "source": "00a0ab18",
  "target": "008d70f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a0ab34`](#insn-00a0ab34)

~~~json
{
  "source": "00a0ab34",
  "target": "00a0ab5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab4c`](#insn-00a0ab4c)

~~~json
{
  "source": "00a0ab4c",
  "target": "00a0ab64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab58`](#insn-00a0ab58)

~~~json
{
  "source": "00a0ab58",
  "target": "00a0ab3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab60`](#insn-00a0ab60)

~~~json
{
  "source": "00a0ab60",
  "target": "00a0ab68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab68`](#insn-00a0ab68)

~~~json
{
  "source": "00a0ab68",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a0ab6c`](#insn-00a0ab6c)

~~~json
{
  "source": "00a0ab6c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

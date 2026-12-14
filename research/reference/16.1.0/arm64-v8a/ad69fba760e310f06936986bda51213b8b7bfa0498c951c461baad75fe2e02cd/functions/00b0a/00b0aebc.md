# 00b0aebc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0139.md#review-95935822cad5c918054eea30cb0adfbe)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b0aebc",
  "name": "FUN_00b0aebc",
  "size": 168,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8706318ef09b979f308774d7822693a935af8e2c09647e1359ac9709f42a2835",
  "source_text_sha256": "8706318ef09b979f308774d7822693a935af8e2c09647e1359ac9709f42a2835",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b0aebc",
        "00b0af63"
      ]
    ],
    "bytes_sha256": "320feff54f08f05dfdc67e6ec8780a79b79223c1559243dc85d8fbe856c0c372",
    "instruction_count": 42,
    "instruction_bytes": 168,
    "body_bytes": 168,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a5382c](../00a53/00a5382c.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)
- [00b034f8](../00b03/00b034f8.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 651 bytes

~~~c

int FUN_00b0aebc(int param_1,int param_2,int param_3)

{
  int iVar1;
  int iVar2;
  long lVar3;
  ulong uVar4;
  
  lVar3 = FUN_00854db4();
  uVar4 = FUN_005e9a38(lVar3 + (long)param_1 * 0x1f0 + 0x2770);
  lVar3 = FUN_00854db4();
  if ((uVar4 & 1) == 0) {
                    /* catch() { ... } // from try @ 00b0b0e8 with catch @ 00b0af0c */
    iVar2 = *(int *)(&lsda_exception_table_00254ff0 + lVar3 + ((long)param_2 + 2) * 0x1d4);
  }
  else {
    iVar1 = *(int *)(lVar3 + ((long)param_2 + 2) * 0x7b0 + (long)param_3 * 0x1ec + 0xa770c);
    iVar2 = FUN_00b034f8(param_1,param_2,param_3,0x32,1);
    iVar2 = iVar2 + iVar1;
  }
  return iVar2;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b0aebc"></a> `00b0aebc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b0aec0"></a> `00b0aec0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0aec4"></a> `00b0aec4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0aec8"></a> `00b0aec8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b0aecc"></a> `00b0aecc` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00b0aed0"></a> `00b0aed0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00b0aed4"></a> `00b0aed4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00b0aed8"></a> `00b0aed8` | `b7 27 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00b0aedc"></a> `00b0aedc` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00b0aee0"></a> `00b0aee0` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00b0aee4"></a> `00b0aee4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00b0aee8"></a> `00b0aee8` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00b0aeec"></a> `00b0aeec` | `d3 7a eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00b0aef0"></a> `00b0aef0` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00b0aef4"></a> `00b0aef4` | `b0 27 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00b0aef8"></a> `00b0aef8` | `88 7e 40 93` | sxtw x8,w20 | `FALL_THROUGH`
<a id="insn-00b0aefc"></a> `00b0aefc` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00b0af00"></a> `00b0af00` | `f6 00 00 37` | tbnz w22,#0x0,0x00b0af1c | `CONDITIONAL_JUMP`
<a id="insn-00b0af04"></a> `00b0af04` | `89 3a 80 52` | mov w9,#0x1d4 | `FALL_THROUGH`
<a id="insn-00b0af08"></a> `00b0af08` | `08 01 09 9b` | madd x8,x8,x9,x0 | `FALL_THROUGH`
<a id="insn-00b0af0c"></a> `00b0af0c` | `09 fe 89 52` | mov w9,#0x4ff0 | `FALL_THROUGH`
<a id="insn-00b0af10"></a> `00b0af10` | `a9 04 a0 72` | movk w9,#0x25, LSL #16 | `FALL_THROUGH`
<a id="insn-00b0af14"></a> `00b0af14` | `00 69 69 b8` | ldr w0,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b0af18"></a> `00b0af18` | `0f 00 00 14` | b 0x00b0af54 | `UNCONDITIONAL_JUMP`
<a id="insn-00b0af1c"></a> `00b0af1c` | `09 f6 80 52` | mov w9,#0x7b0 | `FALL_THROUGH`
<a id="insn-00b0af20"></a> `00b0af20` | `e1 03 14 2a` | mov w1,w20 | `FALL_THROUGH`
<a id="insn-00b0af24"></a> `00b0af24` | `e2 03 13 2a` | mov w2,w19 | `FALL_THROUGH`
<a id="insn-00b0af28"></a> `00b0af28` | `08 01 09 9b` | madd x8,x8,x9,x0 | `FALL_THROUGH`
<a id="insn-00b0af2c"></a> `00b0af2c` | `89 3d 80 52` | mov w9,#0x1ec | `FALL_THROUGH`
<a id="insn-00b0af30"></a> `00b0af30` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00b0af34"></a> `00b0af34` | `43 06 80 52` | mov w3,#0x32 | `FALL_THROUGH`
<a id="insn-00b0af38"></a> `00b0af38` | `24 00 80 52` | mov w4,#0x1 | `FALL_THROUGH`
<a id="insn-00b0af3c"></a> `00b0af3c` | `68 22 29 9b` | smaddl x8,w19,w9,x8 | `FALL_THROUGH`
<a id="insn-00b0af40"></a> `00b0af40` | `89 e1 8e 52` | mov w9,#0x770c | `FALL_THROUGH`
<a id="insn-00b0af44"></a> `00b0af44` | `49 01 a0 72` | movk w9,#0xa, LSL #16 | `FALL_THROUGH`
<a id="insn-00b0af48"></a> `00b0af48` | `16 69 69 b8` | ldr w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b0af4c"></a> `00b0af4c` | `6b e1 ff 97` | bl 0x00b034f8 | `UNCONDITIONAL_CALL`
<a id="insn-00b0af50"></a> `00b0af50` | `00 00 16 0b` | add w0,w0,w22 | `FALL_THROUGH`
<a id="insn-00b0af54"></a> `00b0af54` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b0af58"></a> `00b0af58` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b0af5c"></a> `00b0af5c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b0af60"></a> `00b0af60` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b0aebc`](#insn-00b0aebc) 範囲 `[['00b0aebc', '00b0af03']]`
  - `CONDITIONAL_JUMP` [`00b0af00`](#insn-00b0af00) → [`00b0af1c`](#insn-00b0af1c)
  - `FALL_THROUGH` [`00b0af00`](#insn-00b0af00) → [`00b0af04`](#insn-00b0af04)
- ブロック [`00b0af04`](#insn-00b0af04) 範囲 `[['00b0af04', '00b0af0b']]`
  - `FALL_THROUGH` [`00b0af08`](#insn-00b0af08) → [`00b0af0c`](#insn-00b0af0c)
- ブロック [`00b0af0c`](#insn-00b0af0c) 範囲 `[['00b0af0c', '00b0af1b']]`
  - `UNCONDITIONAL_JUMP` [`00b0af18`](#insn-00b0af18) → [`00b0af54`](#insn-00b0af54)
- ブロック [`00b0af1c`](#insn-00b0af1c) 範囲 `[['00b0af1c', '00b0af53']]`
  - `FALL_THROUGH` [`00b0af50`](#insn-00b0af50) → [`00b0af54`](#insn-00b0af54)
- ブロック [`00b0af54`](#insn-00b0af54) 範囲 `[['00b0af54', '00b0af63']]`

## 命令位置別の参照

- [`00b0aebc`](#insn-00b0aebc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0aec0`](#insn-00b0aec0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0aec4`](#insn-00b0aec4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0aed8`](#insn-00b0aed8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00b0aeec`](#insn-00b0aeec) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00b0aef4`](#insn-00b0aef4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00b0af00`](#insn-00b0af00) → [`00b0af1c`](#insn-00b0af1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0af14`](#insn-00b0af14) → `00254ff0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `lsda_exception_table_00254ff0` · 推定型 `dwfenc`
- [`00b0af18`](#insn-00b0af18) → [`00b0af54`](#insn-00b0af54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0af4c`](#insn-00b0af4c) → [`00b034f8`](../00b03/00b034f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b034f8` · 推定シンボル `None` · 推定型 `None`
- [`00b0af54`](#insn-00b0af54) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0af58`](#insn-00b0af58) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b0af5c`](#insn-00b0af5c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b0aebc`](#insn-00b0aebc)

~~~json
{
  "source": "00b0aebc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0aec0`](#insn-00b0aec0)

~~~json
{
  "source": "00b0aec0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0aec4`](#insn-00b0aec4)

~~~json
{
  "source": "00b0aec4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0aed8`](#insn-00b0aed8)

~~~json
{
  "source": "00b0aed8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0aeec`](#insn-00b0aeec)

~~~json
{
  "source": "00b0aeec",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0aef4`](#insn-00b0aef4)

~~~json
{
  "source": "00b0aef4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0af00`](#insn-00b0af00)

~~~json
{
  "source": "00b0af00",
  "target": "00b0af1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0af14`](#insn-00b0af14)

~~~json
{
  "source": "00b0af14",
  "target": "00254ff0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00254ff0",
  "offset": 0,
  "size": 1,
  "datatype": "dwfenc",
  "bytes": "ff",
  "capture_start": "00254ff0",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00b0af18`](#insn-00b0af18)

~~~json
{
  "source": "00b0af18",
  "target": "00b0af54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0af4c`](#insn-00b0af4c)

~~~json
{
  "source": "00b0af4c",
  "target": "00b034f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b0af54`](#insn-00b0af54)

~~~json
{
  "source": "00b0af54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0af58`](#insn-00b0af58)

~~~json
{
  "source": "00b0af58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b0af5c`](#insn-00b0af5c)

~~~json
{
  "source": "00b0af5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00b8fdbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b8c480`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c480.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0014.md#compare-2b8658f28be52717ccfbeb5ec1749cf8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b8fdbc",
  "name": "_ZN11flatbuffers6Parser15ParseFlexBufferEPKcS2_PN11flexbuffers7BuilderE",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e8b82cb3ac3a8392997360369ad935c17429de498b4b41a8dae38d188520330b",
  "source_text_sha256": "e8b82cb3ac3a8392997360369ad935c17429de498b4b41a8dae38d188520330b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b8fdbc",
        "00b8fe4f"
      ]
    ],
    "bytes_sha256": "866721d904190b3c96f3d379023a2cae47fceaec00f9b7ed324c4ec71280d273",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb30](../00c5c/00c5cb30.md)
- [00c61200](../00c61/00c61200.md)
- [00c612f0](../00c61/00c612f0.md)
- [00c61530](../00c61/00c61530.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 954 bytes

~~~c

void _ZN11flatbuffers6Parser15ParseFlexBufferEPKcS2_PN11flexbuffers7BuilderE
               (undefined8 param_1,undefined8 param_2,undefined8 param_3,undefined8 param_4)

{
  long lVar1;
  undefined8 uVar2;
  char local_48 [8];
  char local_40 [8];
  long local_38;
  
  lVar1 = tpidr_el0;
                    /* try { // try from 00b8fdd4 to 00c8fe93 has its CatchHandler @ 00b8ea7c */
  local_38 = *(long *)(lVar1 + 0x28);
  _ZN11flatbuffers6Parser14StartParseFileEPKcS2_(local_40);
  local_40[1] = 1;
  if (local_40[0] == '\0') {
    _ZN11flatbuffers6Parser20ParseFlexBufferValueEPN11flexbuffers7BuilderE(local_48,param_1,param_4)
    ;
    if (local_48[0] == '\0') {
      _ZN11flexbuffers7Builder6FinishEv(param_4);
      uVar2 = 1;
      goto LAB_00b8fe18;
    }
  }
  uVar2 = 0;
LAB_00b8fe18:
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(uVar2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b8fdbc"></a> `00b8fdbc` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00b8fdc0"></a> `00b8fdc0` | `f5 13 00 f9` | str x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b8fdc4"></a> `00b8fdc4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b8fdc8"></a> `00b8fdc8` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8fdcc"></a> `00b8fdcc` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00b8fdd0"></a> `00b8fdd0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b8fdd4"></a> `00b8fdd4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b8fdd8"></a> `00b8fdd8` | `f3 03 03 aa` | mov x19,x3 | `FALL_THROUGH`
<a id="insn-00b8fddc"></a> `00b8fddc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b8fde0"></a> `00b8fde0` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8fde4"></a> `00b8fde4` | `e8 43 00 91` | add x8,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00b8fde8"></a> `00b8fde8` | `06 45 03 94` | bl 0x00c61200 | `UNCONDITIONAL_CALL`
<a id="insn-00b8fdec"></a> `00b8fdec` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b8fdf0"></a> `00b8fdf0` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00b8fdf4"></a> `00b8fdf4` | `e9 47 00 39` | strb w9,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00b8fdf8"></a> `00b8fdf8` | `e8 00 00 35` | cbnz w8,0x00b8fe14 | `CONDITIONAL_JUMP`
<a id="insn-00b8fdfc"></a> `00b8fdfc` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b8fe00"></a> `00b8fe00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b8fe04"></a> `00b8fe04` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00b8fe08"></a> `00b8fe08` | `3a 45 03 94` | bl 0x00c612f0 | `UNCONDITIONAL_CALL`
<a id="insn-00b8fe0c"></a> `00b8fe0c` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b8fe10"></a> `00b8fe10` | `68 01 00 34` | cbz w8,0x00b8fe3c | `CONDITIONAL_JUMP`
<a id="insn-00b8fe14"></a> `00b8fe14` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00b8fe18"></a> `00b8fe18` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00b8fe1c"></a> `00b8fe1c` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b8fe20"></a> `00b8fe20` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b8fe24"></a> `00b8fe24` | `41 01 00 54` | b.ne 0x00b8fe4c | `CONDITIONAL_JUMP`
<a id="insn-00b8fe28"></a> `00b8fe28` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b8fe2c"></a> `00b8fe2c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b8fe30"></a> `00b8fe30` | `f5 13 40 f9` | ldr x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b8fe34"></a> `00b8fe34` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00b8fe38"></a> `00b8fe38` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b8fe3c"></a> `00b8fe3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b8fe40"></a> `00b8fe40` | `bc 45 03 94` | bl 0x00c61530 | `UNCONDITIONAL_CALL`
<a id="insn-00b8fe44"></a> `00b8fe44` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00b8fe48"></a> `00b8fe48` | `f4 ff ff 17` | b 0x00b8fe18 | `UNCONDITIONAL_JUMP`
<a id="insn-00b8fe4c"></a> `00b8fe4c` | `39 33 03 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b8fdbc`](#insn-00b8fdbc) 範囲 `[['00b8fdbc', '00b8fdd3']]`
  - `FALL_THROUGH` [`00b8fdd0`](#insn-00b8fdd0) → [`00b8fdd4`](#insn-00b8fdd4)
- ブロック [`00b8fdd4`](#insn-00b8fdd4) 範囲 `[['00b8fdd4', '00b8fdfb']]`
  - `CONDITIONAL_JUMP` [`00b8fdf8`](#insn-00b8fdf8) → [`00b8fe14`](#insn-00b8fe14)
  - `FALL_THROUGH` [`00b8fdf8`](#insn-00b8fdf8) → [`00b8fdfc`](#insn-00b8fdfc)
- ブロック [`00b8fdfc`](#insn-00b8fdfc) 範囲 `[['00b8fdfc', '00b8fe13']]`
  - `CONDITIONAL_JUMP` [`00b8fe10`](#insn-00b8fe10) → [`00b8fe3c`](#insn-00b8fe3c)
  - `FALL_THROUGH` [`00b8fe10`](#insn-00b8fe10) → [`00b8fe14`](#insn-00b8fe14)
- ブロック [`00b8fe14`](#insn-00b8fe14) 範囲 `[['00b8fe14', '00b8fe17']]`
  - `FALL_THROUGH` [`00b8fe14`](#insn-00b8fe14) → [`00b8fe18`](#insn-00b8fe18)
- ブロック [`00b8fe18`](#insn-00b8fe18) 範囲 `[['00b8fe18', '00b8fe27']]`
  - `CONDITIONAL_JUMP` [`00b8fe24`](#insn-00b8fe24) → [`00b8fe4c`](#insn-00b8fe4c)
  - `FALL_THROUGH` [`00b8fe24`](#insn-00b8fe24) → [`00b8fe28`](#insn-00b8fe28)
- ブロック [`00b8fe28`](#insn-00b8fe28) 範囲 `[['00b8fe28', '00b8fe3b']]`
- ブロック [`00b8fe3c`](#insn-00b8fe3c) 範囲 `[['00b8fe3c', '00b8fe4b']]`
  - `UNCONDITIONAL_JUMP` [`00b8fe48`](#insn-00b8fe48) → [`00b8fe18`](#insn-00b8fe18)
- ブロック [`00b8fe4c`](#insn-00b8fe4c) 範囲 `[['00b8fe4c', '00b8fe4f']]`

## 命令位置別の参照

- [`00b8fdc0`](#insn-00b8fdc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fdc4`](#insn-00b8fdc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fdc8`](#insn-00b8fdc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fde0`](#insn-00b8fde0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fde8`](#insn-00b8fde8) → [`00c61200`](../00c61/00c61200.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61200` · 推定シンボル `None` · 推定型 `None`
- [`00b8fdec`](#insn-00b8fdec) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fdf4`](#insn-00b8fdf4) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fdf8`](#insn-00b8fdf8) → [`00b8fe14`](#insn-00b8fe14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe08`](#insn-00b8fe08) → [`00c612f0`](../00c61/00c612f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c612f0` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe0c`](#insn-00b8fe0c) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe10`](#insn-00b8fe10) → [`00b8fe3c`](#insn-00b8fe3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe1c`](#insn-00b8fe1c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe24`](#insn-00b8fe24) → [`00b8fe4c`](#insn-00b8fe4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe28`](#insn-00b8fe28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe2c`](#insn-00b8fe2c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe30`](#insn-00b8fe30) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe40`](#insn-00b8fe40) → [`00c61530`](../00c61/00c61530.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61530` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe48`](#insn-00b8fe48) → [`00b8fe18`](#insn-00b8fe18) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b8fe4c`](#insn-00b8fe4c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b8fdc0`](#insn-00b8fdc0)

~~~json
{
  "source": "00b8fdc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fdc4`](#insn-00b8fdc4)

~~~json
{
  "source": "00b8fdc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fdc8`](#insn-00b8fdc8)

~~~json
{
  "source": "00b8fdc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fde0`](#insn-00b8fde0)

~~~json
{
  "source": "00b8fde0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fde8`](#insn-00b8fde8)

~~~json
{
  "source": "00b8fde8",
  "target": "00c61200",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8fdec`](#insn-00b8fdec)

~~~json
{
  "source": "00b8fdec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fdf4`](#insn-00b8fdf4)

~~~json
{
  "source": "00b8fdf4",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fdf8`](#insn-00b8fdf8)

~~~json
{
  "source": "00b8fdf8",
  "target": "00b8fe14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe08`](#insn-00b8fe08)

~~~json
{
  "source": "00b8fe08",
  "target": "00c612f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8fe0c`](#insn-00b8fe0c)

~~~json
{
  "source": "00b8fe0c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe10`](#insn-00b8fe10)

~~~json
{
  "source": "00b8fe10",
  "target": "00b8fe3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe1c`](#insn-00b8fe1c)

~~~json
{
  "source": "00b8fe1c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe24`](#insn-00b8fe24)

~~~json
{
  "source": "00b8fe24",
  "target": "00b8fe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe28`](#insn-00b8fe28)

~~~json
{
  "source": "00b8fe28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe2c`](#insn-00b8fe2c)

~~~json
{
  "source": "00b8fe2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe30`](#insn-00b8fe30)

~~~json
{
  "source": "00b8fe30",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe40`](#insn-00b8fe40)

~~~json
{
  "source": "00b8fe40",
  "target": "00c61530",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b8fe48`](#insn-00b8fe48)

~~~json
{
  "source": "00b8fe48",
  "target": "00b8fe18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b8fe4c`](#insn-00b8fe4c)

~~~json
{
  "source": "00b8fe4c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

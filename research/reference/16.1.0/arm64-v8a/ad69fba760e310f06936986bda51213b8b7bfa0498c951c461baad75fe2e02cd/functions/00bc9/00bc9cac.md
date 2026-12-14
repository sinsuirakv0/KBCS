# 00bc9cac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc6370`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-2becc55ecfcedb51a0f98deee3ebb310)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bc9cac",
  "name": "FUN_00bc9cac",
  "size": 196,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a3803c158fba1ee934fa05f8aafe4eccb8e2fe953d87aa004df4c9c9d0796b3e",
  "source_text_sha256": "a3803c158fba1ee934fa05f8aafe4eccb8e2fe953d87aa004df4c9c9d0796b3e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bc9cac",
        "00bc9d6f"
      ]
    ],
    "bytes_sha256": "ca8521ce672bdd599d2103737fa053a9dfe9b442bc11897b3d70f471be9aceee",
    "instruction_count": 49,
    "instruction_bytes": 196,
    "body_bytes": 196,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00bc9b7c](../00bc9/00bc9b7c.md)
- [00bcddc4](../00bcd/00bcddc4.md)

## 呼び出し先

- [00578858](../00578/00578858.md)
- [00591b3c](../00591/00591b3c.md)
- [00c5fa30](../00c5f/00c5fa30.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)

## 関連文字列（未確認候補）

~~~text
"Unknown last fetch status %d."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 917 bytes

~~~c

void FUN_00bc9cac(long *param_1,undefined8 param_2,ulong *param_3)

{
  int iVar1;
  ulong uVar2;
  undefined4 uVar3;
  long lVar4;
  undefined4 uVar5;
  
  (**(code **)(*param_1 + 0x100))(param_1,param_2,DAT_01156718);
  uVar2 = FUN_00591b3c(param_1,param_2,DAT_01156728);
  *param_3 = uVar2 & ((long)uVar2 >> 0x3f ^ 0xffffffffffffffffU);
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
  iVar1 = FUN_00578858(param_1,param_2,DAT_01156730);
  if ((long)iVar1 + 1U < 4) {
    lVar4 = ((long)iVar1 + 1U) * 4;
    uVar5 = *(undefined4 *)(&DAT_002c3e00 + lVar4);
    uVar3 = *(undefined4 *)(&DAT_002c3370 + lVar4);
  }
  else {
    _ZN8firebase10LogWarningEPKcz("Unknown last fetch status %d.");
    uVar3 = 0;
    uVar5 = 1;
  }
  *(undefined4 *)(param_3 + 1) = uVar5;
  *(undefined4 *)((long)param_3 + 0xc) = uVar3;
  _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bc9cac"></a> `00bc9cac` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bc9cb0"></a> `00bc9cb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc9cb4"></a> `00bc9cb4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc9cb8"></a> `00bc9cb8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bc9cbc"></a> `00bc9cbc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bc9cc0"></a> `00bc9cc0` | `69 2c 00 b0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc9cc4"></a> `00bc9cc4` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bc9cc8"></a> `00bc9cc8` | `22 8d 43 f9` | ldr x2,[x9, #0x718] | `FALL_THROUGH`
<a id="insn-00bc9ccc"></a> `00bc9ccc` | `08 81 40 f9` | ldr x8,[x8, #0x100] | `FALL_THROUGH`
<a id="insn-00bc9cd0"></a> `00bc9cd0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bc9cd4"></a> `00bc9cd4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bc9cd8"></a> `00bc9cd8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bc9cdc"></a> `00bc9cdc` | `76 2c 00 b0` | adrp x22,0x1156000 | `FALL_THROUGH`
<a id="insn-00bc9ce0"></a> `00bc9ce0` | `d6 a2 1c 91` | add x22,x22,#0x728 | `FALL_THROUGH`
<a id="insn-00bc9ce4"></a> `00bc9ce4` | `c2 02 40 f9` | ldr x2,[x22] | `FALL_THROUGH`
<a id="insn-00bc9ce8"></a> `00bc9ce8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9cec"></a> `00bc9cec` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bc9cf0"></a> `00bc9cf0` | `93 1f e7 97` | bl 0x00591b3c | `UNCONDITIONAL_CALL`
<a id="insn-00bc9cf4"></a> `00bc9cf4` | `08 fc a0 8a` | bic x8,x0,x0, ASR #0x3f | `FALL_THROUGH`
<a id="insn-00bc9cf8"></a> `00bc9cf8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9cfc"></a> `00bc9cfc` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bc9d00"></a> `00bc9d00` | `ac 57 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d04"></a> `00bc9d04` | `c2 06 40 f9` | ldr x2,[x22, #0x8] | `FALL_THROUGH`
<a id="insn-00bc9d08"></a> `00bc9d08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9d0c"></a> `00bc9d0c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bc9d10"></a> `00bc9d10` | `d2 ba e6 97` | bl 0x00578858 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d14"></a> `00bc9d14` | `01 7c 40 93` | sxtw x1,w0 | `FALL_THROUGH`
<a id="insn-00bc9d18"></a> `00bc9d18` | `28 04 00 91` | add x8,x1,#0x1 | `FALL_THROUGH`
<a id="insn-00bc9d1c"></a> `00bc9d1c` | `1f 11 00 f1` | cmp x8,#0x4 | `FALL_THROUGH`
<a id="insn-00bc9d20"></a> `00bc9d20` | `22 01 00 54` | b.cs 0x00bc9d44 | `CONDITIONAL_JUMP`
<a id="insn-00bc9d24"></a> `00bc9d24` | `c9 b7 ff d0` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bc9d28"></a> `00bc9d28` | `ca b7 ff d0` | adrp x10,0x2c3000 | `FALL_THROUGH`
<a id="insn-00bc9d2c"></a> `00bc9d2c` | `08 f5 7e d3` | lsl x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bc9d30"></a> `00bc9d30` | `29 01 38 91` | add x9,x9,#0xe00 | `FALL_THROUGH`
<a id="insn-00bc9d34"></a> `00bc9d34` | `4a c1 0d 91` | add x10,x10,#0x370 | `FALL_THROUGH`
<a id="insn-00bc9d38"></a> `00bc9d38` | `29 69 68 b8` | ldr w9,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bc9d3c"></a> `00bc9d3c` | `48 69 68 b8` | ldr w8,[x10, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00bc9d40"></a> `00bc9d40` | `06 00 00 14` | b 0x00bc9d58 | `UNCONDITIONAL_JUMP`
<a id="insn-00bc9d44"></a> `00bc9d44` | `c0 b7 ff 90` | adrp x0,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bc9d48"></a> `00bc9d48` | `00 5c 26 91` | add x0,x0,#0x997 | `FALL_THROUGH`
<a id="insn-00bc9d4c"></a> `00bc9d4c` | `39 57 02 94` | bl 0x00c5fa30 | `UNCONDITIONAL_CALL`
<a id="insn-00bc9d50"></a> `00bc9d50` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bc9d54"></a> `00bc9d54` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bc9d58"></a> `00bc9d58` | `69 22 01 29` | stp w9,w8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bc9d5c"></a> `00bc9d5c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bc9d60"></a> `00bc9d60` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bc9d64"></a> `00bc9d64` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bc9d68"></a> `00bc9d68` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bc9d6c"></a> `00bc9d6c` | `91 57 02 14` | b 0x00c5fbb0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bc9cac`](#insn-00bc9cac) 範囲 `[['00bc9cac', '00bc9d23']]`
  - `CONDITIONAL_JUMP` [`00bc9d20`](#insn-00bc9d20) → [`00bc9d44`](#insn-00bc9d44)
  - `FALL_THROUGH` [`00bc9d20`](#insn-00bc9d20) → [`00bc9d24`](#insn-00bc9d24)
- ブロック [`00bc9d24`](#insn-00bc9d24) 範囲 `[['00bc9d24', '00bc9d43']]`
  - `UNCONDITIONAL_JUMP` [`00bc9d40`](#insn-00bc9d40) → [`00bc9d58`](#insn-00bc9d58)
- ブロック [`00bc9d44`](#insn-00bc9d44) 範囲 `[['00bc9d44', '00bc9d57']]`
  - `FALL_THROUGH` [`00bc9d54`](#insn-00bc9d54) → [`00bc9d58`](#insn-00bc9d58)
- ブロック [`00bc9d58`](#insn-00bc9d58) 範囲 `[['00bc9d58', '00bc9d6f']]`

## 命令位置別の参照

- [`00bc9cac`](#insn-00bc9cac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cb0`](#insn-00bc9cb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cb4`](#insn-00bc9cb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9cc8`](#insn-00bc9cc8) → `01156718`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9ce4`](#insn-00bc9ce4) → `01156728`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9cf0`](#insn-00bc9cf0) → [`00591b3c`](../00591/00591b3c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00591b3c` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d00`](#insn-00bc9d00) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d04`](#insn-00bc9d04) → `01156730`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bc9d10`](#insn-00bc9d10) → [`00578858`](../00578/00578858.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00578858` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d20`](#insn-00bc9d20) → [`00bc9d44`](#insn-00bc9d44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d38`](#insn-00bc9d38) → `002c3e00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d3c`](#insn-00bc9d3c) → `002c3370`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d40`](#insn-00bc9d40) → [`00bc9d58`](#insn-00bc9d58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d48`](#insn-00bc9d48) → `002c1997`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bc9d4c`](#insn-00bc9d4c) → [`00c5fa30`](../00c5f/00c5fa30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa30` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d60`](#insn-00bc9d60) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d64`](#insn-00bc9d64) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bc9d6c`](#insn-00bc9d6c) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bc9cac`](#insn-00bc9cac)

~~~json
{
  "source": "00bc9cac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cb0`](#insn-00bc9cb0)

~~~json
{
  "source": "00bc9cb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cb4`](#insn-00bc9cb4)

~~~json
{
  "source": "00bc9cb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9cc8`](#insn-00bc9cc8)

~~~json
{
  "source": "00bc9cc8",
  "target": "01156718",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156718",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9ce4`](#insn-00bc9ce4)

~~~json
{
  "source": "00bc9ce4",
  "target": "01156728",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156728",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9cf0`](#insn-00bc9cf0)

~~~json
{
  "source": "00bc9cf0",
  "target": "00591b3c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d00`](#insn-00bc9d00)

~~~json
{
  "source": "00bc9d00",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d04`](#insn-00bc9d04)

~~~json
{
  "source": "00bc9d04",
  "target": "01156730",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156730",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bc9d10`](#insn-00bc9d10)

~~~json
{
  "source": "00bc9d10",
  "target": "00578858",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d20`](#insn-00bc9d20)

~~~json
{
  "source": "00bc9d20",
  "target": "00bc9d44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d38`](#insn-00bc9d38)

~~~json
{
  "source": "00bc9d38",
  "target": "002c3e00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d3c`](#insn-00bc9d3c)

~~~json
{
  "source": "00bc9d3c",
  "target": "002c3370",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d40`](#insn-00bc9d40)

~~~json
{
  "source": "00bc9d40",
  "target": "00bc9d58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d48`](#insn-00bc9d48)

~~~json
{
  "source": "00bc9d48",
  "target": "002c1997",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1997",
  "offset": 0,
  "size": 30,
  "datatype": "string",
  "bytes": "556e6b6e6f776e206c617374206665746368207374617475732025642e00",
  "capture_start": "002c1997",
  "capture_bytes": 30,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bc9d4c`](#insn-00bc9d4c)

~~~json
{
  "source": "00bc9d4c",
  "target": "00c5fa30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bc9d60`](#insn-00bc9d60)

~~~json
{
  "source": "00bc9d60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d64`](#insn-00bc9d64)

~~~json
{
  "source": "00bc9d64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bc9d6c`](#insn-00bc9d6c)

~~~json
{
  "source": "00bc9d6c",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

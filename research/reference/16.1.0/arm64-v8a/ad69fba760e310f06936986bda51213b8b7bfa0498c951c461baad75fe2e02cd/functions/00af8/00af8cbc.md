# 00af8cbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0133.md#review-41d8806a4fb29de557cfcc145093b65c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af8cbc",
  "name": "FUN_00af8cbc",
  "size": 224,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "190e119a6146c063b563f9f9fbfed89627fe5f51642d564e67858323ac73d721",
  "source_text_sha256": "190e119a6146c063b563f9f9fbfed89627fe5f51642d564e67858323ac73d721",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af8cbc",
        "00af8d9b"
      ]
    ],
    "bytes_sha256": "4e016db8316cd97de4d588ac4fde209d881c69764d2e2dcc4446fb6fe9d9a581",
    "instruction_count": 56,
    "instruction_bytes": 224,
    "body_bytes": 224,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00717ac8](../00717/00717ac8.md)
- [00719134](../00719/00719134.md)
- [00719344](../00719/00719344.md)
- [0072264c](../00722/0072264c.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [00af88cc](../00af8/00af88cc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1015 bytes

~~~c

void FUN_00af8cbc(undefined8 param_1,uint param_2,uint param_3)

{
  int iVar1;
  undefined4 uVar2;
  long lVar3;
  ulong uVar4;
  
  FUN_00af88cc();
  if (param_2 == 1) {
    lVar3 = FUN_00854db4();
    uVar4 = -(ulong)(param_3 >> 0x1f) & 0xfffffc0000000000 | (ulong)param_3 << 10;
    iVar1 = *(int *)(lVar3 + uVar4 + 0x98c38);
    lVar3 = FUN_00854db4();
    if (iVar1 < *(int *)(lVar3 + uVar4 + 0x98bcc)) {
      return;
    }
  }
  else {
    if (param_2 != 0) {
      return;
    }
    lVar3 = FUN_00854db4();
    uVar4 = -(ulong)(param_3 >> 0x1f) & 0xfffffc0000000000 | (ulong)param_3 << 10;
    iVar1 = *(int *)(lVar3 + uVar4 + 0x8c038);
    lVar3 = FUN_00854db4();
    if (*(int *)(lVar3 + uVar4 + 0x8bfcc) < iVar1) {
      return;
    }
  }
  lVar3 = FUN_00854db4();
  uVar2 = *(undefined4 *)(lVar3 + (ulong)param_2 * 0xcc00 + (long)(int)param_3 * 0x400 + 0x8c038);
  lVar3 = FUN_00854db4();
  *(undefined4 *)(lVar3 + (ulong)param_2 * 0xcc00 + (long)(int)param_3 * 0x400 + 0x8bfcc) = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af8cbc"></a> `00af8cbc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00af8cc0"></a> `00af8cc0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af8cc4"></a> `00af8cc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af8cc8"></a> `00af8cc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af8ccc"></a> `00af8ccc` | `f4 03 02 2a` | mov w20,w2 | `FALL_THROUGH`
<a id="insn-00af8cd0"></a> `00af8cd0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00af8cd4"></a> `00af8cd4` | `fe fe ff 97` | bl 0x00af88cc | `UNCONDITIONAL_CALL`
<a id="insn-00af8cd8"></a> `00af8cd8` | `7f 06 00 71` | cmp w19,#0x1 | `FALL_THROUGH`
<a id="insn-00af8cdc"></a> `00af8cdc` | `40 04 00 54` | b.eq 0x00af8d64 | `CONDITIONAL_JUMP`
<a id="insn-00af8ce0"></a> `00af8ce0` | `b3 03 00 35` | cbnz w19,0x00af8d54 | `CONDITIONAL_JUMP`
<a id="insn-00af8ce4"></a> `00af8ce4` | `34 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8ce8"></a> `00af8ce8` | `95 7e 76 93` | sbfiz x21,x20,#0xa,#0x20 | `FALL_THROUGH`
<a id="insn-00af8cec"></a> `00af8cec` | `09 07 98 52` | mov w9,#0xc038 | `FALL_THROUGH`
<a id="insn-00af8cf0"></a> `00af8cf0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8cf4"></a> `00af8cf4` | `08 00 15 8b` | add x8,x0,x21 | `FALL_THROUGH`
<a id="insn-00af8cf8"></a> `00af8cf8` | `16 69 69 b8` | ldr w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8cfc"></a> `00af8cfc` | `2e 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8d00"></a> `00af8d00` | `88 f9 97 52` | mov w8,#0xbfcc | `FALL_THROUGH`
<a id="insn-00af8d04"></a> `00af8d04` | `09 00 15 8b` | add x9,x0,x21 | `FALL_THROUGH`
<a id="insn-00af8d08"></a> `00af8d08` | `08 01 a0 72` | movk w8,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8d0c"></a> `00af8d0c` | `28 69 68 b8` | ldr w8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8d10"></a> `00af8d10` | `df 02 08 6b` | cmp w22,w8 | `FALL_THROUGH`
<a id="insn-00af8d14"></a> `00af8d14` | `0c 02 00 54` | b.gt 0x00af8d54 | `CONDITIONAL_JUMP`
<a id="insn-00af8d18"></a> `00af8d18` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00af8d1c"></a> `00af8d1c` | `26 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8d20"></a> `00af8d20` | `15 80 99 52` | mov w21,#0xcc00 | `FALL_THROUGH`
<a id="insn-00af8d24"></a> `00af8d24` | `94 d6 76 d3` | lsl x20,x20,#0xa | `FALL_THROUGH`
<a id="insn-00af8d28"></a> `00af8d28` | `09 07 98 52` | mov w9,#0xc038 | `FALL_THROUGH`
<a id="insn-00af8d2c"></a> `00af8d2c` | `68 02 b5 9b` | umaddl x8,w19,w21,x0 | `FALL_THROUGH`
<a id="insn-00af8d30"></a> `00af8d30` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8d34"></a> `00af8d34` | `08 01 14 8b` | add x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00af8d38"></a> `00af8d38` | `16 69 69 b8` | ldr w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8d3c"></a> `00af8d3c` | `1e 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8d40"></a> `00af8d40` | `68 02 b5 9b` | umaddl x8,w19,w21,x0 | `FALL_THROUGH`
<a id="insn-00af8d44"></a> `00af8d44` | `89 f9 97 52` | mov w9,#0xbfcc | `FALL_THROUGH`
<a id="insn-00af8d48"></a> `00af8d48` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8d4c"></a> `00af8d4c` | `08 01 14 8b` | add x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00af8d50"></a> `00af8d50` | `16 69 29 b8` | str w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8d54"></a> `00af8d54` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af8d58"></a> `00af8d58` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af8d5c"></a> `00af8d5c` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00af8d60"></a> `00af8d60` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00af8d64"></a> `00af8d64` | `14 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8d68"></a> `00af8d68` | `95 7e 76 93` | sbfiz x21,x20,#0xa,#0x20 | `FALL_THROUGH`
<a id="insn-00af8d6c"></a> `00af8d6c` | `09 87 91 52` | mov w9,#0x8c38 | `FALL_THROUGH`
<a id="insn-00af8d70"></a> `00af8d70` | `29 01 a0 72` | movk w9,#0x9, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8d74"></a> `00af8d74` | `08 00 15 8b` | add x8,x0,x21 | `FALL_THROUGH`
<a id="insn-00af8d78"></a> `00af8d78` | `16 69 69 b8` | ldr w22,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8d7c"></a> `00af8d7c` | `0e 70 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00af8d80"></a> `00af8d80` | `88 79 91 52` | mov w8,#0x8bcc | `FALL_THROUGH`
<a id="insn-00af8d84"></a> `00af8d84` | `09 00 15 8b` | add x9,x0,x21 | `FALL_THROUGH`
<a id="insn-00af8d88"></a> `00af8d88` | `28 01 a0 72` | movk w8,#0x9, LSL #16 | `FALL_THROUGH`
<a id="insn-00af8d8c"></a> `00af8d8c` | `28 69 68 b8` | ldr w8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af8d90"></a> `00af8d90` | `df 02 08 6b` | cmp w22,w8 | `FALL_THROUGH`
<a id="insn-00af8d94"></a> `00af8d94` | `2a fc ff 54` | b.ge 0x00af8d18 | `CONDITIONAL_JUMP`
<a id="insn-00af8d98"></a> `00af8d98` | `ef ff ff 17` | b 0x00af8d54 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00af8cbc`](#insn-00af8cbc) 範囲 `[['00af8cbc', '00af8cdf']]`
  - `CONDITIONAL_JUMP` [`00af8cdc`](#insn-00af8cdc) → [`00af8d64`](#insn-00af8d64)
  - `FALL_THROUGH` [`00af8cdc`](#insn-00af8cdc) → [`00af8ce0`](#insn-00af8ce0)
- ブロック [`00af8ce0`](#insn-00af8ce0) 範囲 `[['00af8ce0', '00af8ce3']]`
  - `CONDITIONAL_JUMP` [`00af8ce0`](#insn-00af8ce0) → [`00af8d54`](#insn-00af8d54)
  - `FALL_THROUGH` [`00af8ce0`](#insn-00af8ce0) → [`00af8ce4`](#insn-00af8ce4)
- ブロック [`00af8ce4`](#insn-00af8ce4) 範囲 `[['00af8ce4', '00af8d17']]`
  - `CONDITIONAL_JUMP` [`00af8d14`](#insn-00af8d14) → [`00af8d54`](#insn-00af8d54)
  - `FALL_THROUGH` [`00af8d14`](#insn-00af8d14) → [`00af8d18`](#insn-00af8d18)
- ブロック [`00af8d18`](#insn-00af8d18) 範囲 `[['00af8d18', '00af8d53']]`
  - `FALL_THROUGH` [`00af8d50`](#insn-00af8d50) → [`00af8d54`](#insn-00af8d54)
- ブロック [`00af8d54`](#insn-00af8d54) 範囲 `[['00af8d54', '00af8d63']]`
- ブロック [`00af8d64`](#insn-00af8d64) 範囲 `[['00af8d64', '00af8d97']]`
  - `CONDITIONAL_JUMP` [`00af8d94`](#insn-00af8d94) → [`00af8d18`](#insn-00af8d18)
  - `FALL_THROUGH` [`00af8d94`](#insn-00af8d94) → [`00af8d98`](#insn-00af8d98)
- ブロック [`00af8d98`](#insn-00af8d98) 範囲 `[['00af8d98', '00af8d9b']]`
  - `UNCONDITIONAL_JUMP` [`00af8d98`](#insn-00af8d98) → [`00af8d54`](#insn-00af8d54)

## 命令位置別の参照

- [`00af8cbc`](#insn-00af8cbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8cc0`](#insn-00af8cc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8cc4`](#insn-00af8cc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8cd4`](#insn-00af8cd4) → [`00af88cc`](00af88cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00af88cc` · 推定シンボル `None` · 推定型 `None`
- [`00af8cdc`](#insn-00af8cdc) → [`00af8d64`](#insn-00af8d64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8ce0`](#insn-00af8ce0) → [`00af8d54`](#insn-00af8d54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8ce4`](#insn-00af8ce4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8cfc`](#insn-00af8cfc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8d14`](#insn-00af8d14) → [`00af8d54`](#insn-00af8d54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8d1c`](#insn-00af8d1c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8d3c`](#insn-00af8d3c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8d54`](#insn-00af8d54) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8d58`](#insn-00af8d58) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8d5c`](#insn-00af8d5c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8d64`](#insn-00af8d64) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8d7c`](#insn-00af8d7c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00af8d94`](#insn-00af8d94) → [`00af8d18`](#insn-00af8d18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af8d98`](#insn-00af8d98) → [`00af8d54`](#insn-00af8d54) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af8cbc`](#insn-00af8cbc)

~~~json
{
  "source": "00af8cbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8cc0`](#insn-00af8cc0)

~~~json
{
  "source": "00af8cc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8cc4`](#insn-00af8cc4)

~~~json
{
  "source": "00af8cc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8cd4`](#insn-00af8cd4)

~~~json
{
  "source": "00af8cd4",
  "target": "00af88cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8cdc`](#insn-00af8cdc)

~~~json
{
  "source": "00af8cdc",
  "target": "00af8d64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8ce0`](#insn-00af8ce0)

~~~json
{
  "source": "00af8ce0",
  "target": "00af8d54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8ce4`](#insn-00af8ce4)

~~~json
{
  "source": "00af8ce4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8cfc`](#insn-00af8cfc)

~~~json
{
  "source": "00af8cfc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8d14`](#insn-00af8d14)

~~~json
{
  "source": "00af8d14",
  "target": "00af8d54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8d1c`](#insn-00af8d1c)

~~~json
{
  "source": "00af8d1c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8d3c`](#insn-00af8d3c)

~~~json
{
  "source": "00af8d3c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8d54`](#insn-00af8d54)

~~~json
{
  "source": "00af8d54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8d58`](#insn-00af8d58)

~~~json
{
  "source": "00af8d58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8d5c`](#insn-00af8d5c)

~~~json
{
  "source": "00af8d5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8d64`](#insn-00af8d64)

~~~json
{
  "source": "00af8d64",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8d7c`](#insn-00af8d7c)

~~~json
{
  "source": "00af8d7c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af8d94`](#insn-00af8d94)

~~~json
{
  "source": "00af8d94",
  "target": "00af8d18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af8d98`](#insn-00af8d98)

~~~json
{
  "source": "00af8d98",
  "target": "00af8d54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

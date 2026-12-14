# 004cecfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004ccacc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0007.md#compare-9e80ce765e6ac9fccc1e90afba6a8c8a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004cecfc",
  "name": "_ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb",
  "size": 140,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cff6ab6f1bec8c4f07072c98bbf547674357aca1ff1bc01fef5cd2d07d85af6f",
  "source_text_sha256": "cff6ab6f1bec8c4f07072c98bbf547674357aca1ff1bc01fef5cd2d07d85af6f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004cecfc",
        "004ced87"
      ]
    ],
    "bytes_sha256": "76057718f2fad073b0c6df994fc0acc9241a5cbcf35f4665341c8055514e47b5",
    "instruction_count": 35,
    "instruction_bytes": 140,
    "body_bytes": 140,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [004b5aa8](../004b5/004b5aa8.md)
- [00542a8c](../00542/00542a8c.md)
- [00c5d730](../00c5d/00c5d730.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 722 bytes

~~~c

void _ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
               (long *param_1,byte *param_2,undefined4 param_3)

{
  byte *pbVar1;
  ulong uVar2;
  ulong uVar3;
  
  uVar2 = *(ulong *)(param_2 + 8);
  pbVar1 = *(byte **)(param_2 + 0x10);
  if ((*param_2 & 1) == 0) {
    pbVar1 = param_2 + 1;
    uVar2 = (ulong)(*param_2 >> 1);
  }
  FUN_004b5aa8(param_1,(uVar2 >> 1) + 1);
  uVar2 = _ZN5Botan10hex_decodeEPhPKcmb(*param_1,pbVar1,uVar2,param_3);
  uVar3 = param_1[1] - *param_1;
  if (uVar2 < uVar3 || uVar2 - uVar3 == 0) {
    if (uVar2 < uVar3) {
      param_1[1] = *param_1 + uVar2;
    }
  }
  else {
    FUN_00542a8c(param_1,uVar2 - uVar3);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004cecfc"></a> `004cecfc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-004ced00"></a> `004ced00` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ced04"></a> `004ced04` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ced08"></a> `004ced08` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004ced0c"></a> `004ced0c` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004ced10"></a> `004ced10` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-004ced14"></a> `004ced14` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-004ced18"></a> `004ced18` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ced1c"></a> `004ced1c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ced20"></a> `004ced20` | `09 a0 40 a9` | ldp x9,x8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004ced24"></a> `004ced24` | `55 01 89 9a` | csel x21,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ced28"></a> `004ced28` | `16 15 80 9a` | csinc x22,x8,x0,ne | `FALL_THROUGH`
<a id="insn-004ced2c"></a> `004ced2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ced30"></a> `004ced30` | `a9 fe 41 d3` | lsr x9,x21,#0x1 | `FALL_THROUGH`
<a id="insn-004ced34"></a> `004ced34` | `21 05 00 91` | add x1,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004ced38"></a> `004ced38` | `5c 9b ff 97` | bl 0x004b5aa8 | `UNCONDITIONAL_CALL`
<a id="insn-004ced3c"></a> `004ced3c` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-004ced40"></a> `004ced40` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-004ced44"></a> `004ced44` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004ced48"></a> `004ced48` | `e3 03 14 2a` | mov w3,w20 | `FALL_THROUGH`
<a id="insn-004ced4c"></a> `004ced4c` | `79 3a 1e 94` | bl 0x00c5d730 | `UNCONDITIONAL_CALL`
<a id="insn-004ced50"></a> `004ced50` | `68 26 40 a9` | ldp x8,x9,[x19] | `FALL_THROUGH`
<a id="insn-004ced54"></a> `004ced54` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004ced58"></a> `004ced58` | `01 00 09 eb` | subs x1,x0,x9 | `FALL_THROUGH`
<a id="insn-004ced5c"></a> `004ced5c` | `89 00 00 54` | b.ls 0x004ced6c | `CONDITIONAL_JUMP`
<a id="insn-004ced60"></a> `004ced60` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ced64"></a> `004ced64` | `4a cf 01 94` | bl 0x00542a8c | `UNCONDITIONAL_CALL`
<a id="insn-004ced68"></a> `004ced68` | `04 00 00 14` | b 0x004ced78 | `UNCONDITIONAL_JUMP`
<a id="insn-004ced6c"></a> `004ced6c` | `62 00 00 54` | b.cs 0x004ced78 | `CONDITIONAL_JUMP`
<a id="insn-004ced70"></a> `004ced70` | `08 01 00 8b` | add x8,x8,x0 | `FALL_THROUGH`
<a id="insn-004ced74"></a> `004ced74` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-004ced78"></a> `004ced78` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ced7c"></a> `004ced7c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ced80"></a> `004ced80` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-004ced84"></a> `004ced84` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004cecfc`](#insn-004cecfc) 範囲 `[['004cecfc', '004ced5f']]`
  - `CONDITIONAL_JUMP` [`004ced5c`](#insn-004ced5c) → [`004ced6c`](#insn-004ced6c)
  - `FALL_THROUGH` [`004ced5c`](#insn-004ced5c) → [`004ced60`](#insn-004ced60)
- ブロック [`004ced60`](#insn-004ced60) 範囲 `[['004ced60', '004ced6b']]`
  - `UNCONDITIONAL_JUMP` [`004ced68`](#insn-004ced68) → [`004ced78`](#insn-004ced78)
- ブロック [`004ced6c`](#insn-004ced6c) 範囲 `[['004ced6c', '004ced6f']]`
  - `CONDITIONAL_JUMP` [`004ced6c`](#insn-004ced6c) → [`004ced78`](#insn-004ced78)
  - `FALL_THROUGH` [`004ced6c`](#insn-004ced6c) → [`004ced70`](#insn-004ced70)
- ブロック [`004ced70`](#insn-004ced70) 範囲 `[['004ced70', '004ced77']]`
  - `FALL_THROUGH` [`004ced74`](#insn-004ced74) → [`004ced78`](#insn-004ced78)
- ブロック [`004ced78`](#insn-004ced78) 範囲 `[['004ced78', '004ced87']]`

## 命令位置別の参照

- [`004cecfc`](#insn-004cecfc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced00`](#insn-004ced00) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced04`](#insn-004ced04) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced38`](#insn-004ced38) → [`004b5aa8`](../004b5/004b5aa8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004b5aa8` · 推定シンボル `None` · 推定型 `None`
- [`004ced4c`](#insn-004ced4c) → [`00c5d730`](../00c5d/00c5d730.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d730` · 推定シンボル `None` · 推定型 `None`
- [`004ced5c`](#insn-004ced5c) → [`004ced6c`](#insn-004ced6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced64`](#insn-004ced64) → [`00542a8c`](../00542/00542a8c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00542a8c` · 推定シンボル `None` · 推定型 `None`
- [`004ced68`](#insn-004ced68) → [`004ced78`](#insn-004ced78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced6c`](#insn-004ced6c) → [`004ced78`](#insn-004ced78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced78`](#insn-004ced78) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced7c`](#insn-004ced7c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ced80`](#insn-004ced80) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004cecfc`](#insn-004cecfc)

~~~json
{
  "source": "004cecfc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced00`](#insn-004ced00)

~~~json
{
  "source": "004ced00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced04`](#insn-004ced04)

~~~json
{
  "source": "004ced04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced38`](#insn-004ced38)

~~~json
{
  "source": "004ced38",
  "target": "004b5aa8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ced4c`](#insn-004ced4c)

~~~json
{
  "source": "004ced4c",
  "target": "00c5d730",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ced5c`](#insn-004ced5c)

~~~json
{
  "source": "004ced5c",
  "target": "004ced6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced64`](#insn-004ced64)

~~~json
{
  "source": "004ced64",
  "target": "00542a8c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ced68`](#insn-004ced68)

~~~json
{
  "source": "004ced68",
  "target": "004ced78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced6c`](#insn-004ced6c)

~~~json
{
  "source": "004ced6c",
  "target": "004ced78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced78`](#insn-004ced78)

~~~json
{
  "source": "004ced78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced7c`](#insn-004ced7c)

~~~json
{
  "source": "004ced7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ced80`](#insn-004ced80)

~~~json
{
  "source": "004ced80",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

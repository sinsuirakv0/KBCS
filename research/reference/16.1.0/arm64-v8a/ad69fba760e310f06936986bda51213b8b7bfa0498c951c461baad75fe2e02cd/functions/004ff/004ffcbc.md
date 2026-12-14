# 004ffcbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004fda8c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fda8c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0007.md#compare-1a4f49765f025b549847b585b5a8d5a5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ffcbc",
  "name": "_ZN5Botan11erase_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EE",
  "size": 156,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4567b6d614ca975b70b2bbf5dd084c73b1affcec97fc9eb73a3bd5e4c7afffc3",
  "source_text_sha256": "4567b6d614ca975b70b2bbf5dd084c73b1affcec97fc9eb73a3bd5e4c7afffc3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ffcbc",
        "004ffd57"
      ]
    ],
    "bytes_sha256": "980823695f25ff2c3c05e47a041337c4e945004c12cc8c8138e8bdc3a9e3e2d8",
    "instruction_count": 39,
    "instruction_bytes": 156,
    "body_bytes": 156,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5d250](../00c5d/00c5d250.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1032 bytes

~~~c

void _ZN5Botan11erase_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EE
               (undefined8 *param_1,byte *param_2,long param_3)

{
  byte *pbVar1;
  ulong uVar2;
  byte bVar3;
  long *plVar4;
  byte *pbVar5;
  
  bVar3 = *param_2;
  uVar2 = *(ulong *)(param_2 + 8);
  pbVar5 = *(byte **)(param_2 + 0x10);
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  if ((bVar3 & 1) == 0) {
    pbVar5 = param_2 + 1;
    uVar2 = (ulong)(bVar3 >> 1);
  }
  if (uVar2 != 0) {
    pbVar1 = pbVar5 + uVar2;
    do {
      for (plVar4 = *(long **)(param_3 + 8); plVar4 != (long *)0x0; plVar4 = (long *)*plVar4) {
        if (*(byte *)((long)plVar4 + 0x19) <= *pbVar5) {
          if (*pbVar5 <= *(byte *)((long)plVar4 + 0x19)) goto LAB_004ffd08;
          plVar4 = plVar4 + 1;
        }
      }
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc(param_1);
LAB_004ffd08:
      pbVar5 = pbVar5 + 1;
    } while (pbVar5 != pbVar1);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ffcbc"></a> `004ffcbc` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-004ffcc0"></a> `004ffcc0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ffcc4"></a> `004ffcc4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ffcc8"></a> `004ffcc8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004ffccc"></a> `004ffccc` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004ffcd0"></a> `004ffcd0` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-004ffcd4"></a> `004ffcd4` | `09 ac 40 a9` | ldp x9,x11,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004ffcd8"></a> `004ffcd8` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-004ffcdc"></a> `004ffcdc` | `0a fd 41 d3` | lsr x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-004ffce0"></a> `004ffce0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-004ffce4"></a> `004ffce4` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004ffce8"></a> `004ffce8` | `48 01 89 9a` | csel x8,x10,x9,eq | `FALL_THROUGH`
<a id="insn-004ffcec"></a> `004ffcec` | `75 15 80 9a` | csinc x21,x11,x0,ne | `FALL_THROUGH`
<a id="insn-004ffcf0"></a> `004ffcf0` | `c8 02 00 b4` | cbz x8,0x004ffd48 | `CONDITIONAL_JUMP`
<a id="insn-004ffcf4"></a> `004ffcf4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-004ffcf8"></a> `004ffcf8` | `b6 02 08 8b` | add x22,x21,x8 | `FALL_THROUGH`
<a id="insn-004ffcfc"></a> `004ffcfc` | `06 00 00 14` | b 0x004ffd14 | `UNCONDITIONAL_JUMP`
<a id="insn-004ffd00"></a> `004ffd00` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004ffd04"></a> `004ffd04` | `53 75 1d 94` | bl 0x00c5d250 | `UNCONDITIONAL_CALL`
<a id="insn-004ffd08"></a> `004ffd08` | `b5 06 00 91` | add x21,x21,#0x1 | `FALL_THROUGH`
<a id="insn-004ffd0c"></a> `004ffd0c` | `bf 02 16 eb` | cmp x21,x22 | `FALL_THROUGH`
<a id="insn-004ffd10"></a> `004ffd10` | `c0 01 00 54` | b.eq 0x004ffd48 | `CONDITIONAL_JUMP`
<a id="insn-004ffd14"></a> `004ffd14` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-004ffd18"></a> `004ffd18` | `a1 02 40 39` | ldrb w1,[x21] | `FALL_THROUGH`
<a id="insn-004ffd1c"></a> `004ffd1c` | `a8 00 00 b5` | cbnz x8,0x004ffd30 | `CONDITIONAL_JUMP`
<a id="insn-004ffd20"></a> `004ffd20` | `f8 ff ff 17` | b 0x004ffd00 | `UNCONDITIONAL_JUMP`
<a id="insn-004ffd24"></a> `004ffd24` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-004ffd28"></a> `004ffd28` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-004ffd2c"></a> `004ffd2c` | `a8 fe ff b4` | cbz x8,0x004ffd00 | `CONDITIONAL_JUMP`
<a id="insn-004ffd30"></a> `004ffd30` | `09 65 40 39` | ldrb w9,[x8, #0x19] | `FALL_THROUGH`
<a id="insn-004ffd34"></a> `004ffd34` | `3f 00 09 6b` | cmp w1,w9 | `FALL_THROUGH`
<a id="insn-004ffd38"></a> `004ffd38` | `83 ff ff 54` | b.cc 0x004ffd28 | `CONDITIONAL_JUMP`
<a id="insn-004ffd3c"></a> `004ffd3c` | `3f 01 01 6b` | cmp w9,w1 | `FALL_THROUGH`
<a id="insn-004ffd40"></a> `004ffd40` | `23 ff ff 54` | b.cc 0x004ffd24 | `CONDITIONAL_JUMP`
<a id="insn-004ffd44"></a> `004ffd44` | `f1 ff ff 17` | b 0x004ffd08 | `UNCONDITIONAL_JUMP`
<a id="insn-004ffd48"></a> `004ffd48` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ffd4c"></a> `004ffd4c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004ffd50"></a> `004ffd50` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-004ffd54"></a> `004ffd54` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ffcbc`](#insn-004ffcbc) 範囲 `[['004ffcbc', '004ffcf3']]`
  - `CONDITIONAL_JUMP` [`004ffcf0`](#insn-004ffcf0) → [`004ffd48`](#insn-004ffd48)
  - `FALL_THROUGH` [`004ffcf0`](#insn-004ffcf0) → [`004ffcf4`](#insn-004ffcf4)
- ブロック [`004ffcf4`](#insn-004ffcf4) 範囲 `[['004ffcf4', '004ffcff']]`
  - `UNCONDITIONAL_JUMP` [`004ffcfc`](#insn-004ffcfc) → [`004ffd14`](#insn-004ffd14)
- ブロック [`004ffd00`](#insn-004ffd00) 範囲 `[['004ffd00', '004ffd07']]`
  - `FALL_THROUGH` [`004ffd04`](#insn-004ffd04) → [`004ffd08`](#insn-004ffd08)
- ブロック [`004ffd08`](#insn-004ffd08) 範囲 `[['004ffd08', '004ffd13']]`
  - `CONDITIONAL_JUMP` [`004ffd10`](#insn-004ffd10) → [`004ffd48`](#insn-004ffd48)
  - `FALL_THROUGH` [`004ffd10`](#insn-004ffd10) → [`004ffd14`](#insn-004ffd14)
- ブロック [`004ffd14`](#insn-004ffd14) 範囲 `[['004ffd14', '004ffd1f']]`
  - `CONDITIONAL_JUMP` [`004ffd1c`](#insn-004ffd1c) → [`004ffd30`](#insn-004ffd30)
  - `FALL_THROUGH` [`004ffd1c`](#insn-004ffd1c) → [`004ffd20`](#insn-004ffd20)
- ブロック [`004ffd20`](#insn-004ffd20) 範囲 `[['004ffd20', '004ffd23']]`
  - `UNCONDITIONAL_JUMP` [`004ffd20`](#insn-004ffd20) → [`004ffd00`](#insn-004ffd00)
- ブロック [`004ffd24`](#insn-004ffd24) 範囲 `[['004ffd24', '004ffd27']]`
  - `FALL_THROUGH` [`004ffd24`](#insn-004ffd24) → [`004ffd28`](#insn-004ffd28)
- ブロック [`004ffd28`](#insn-004ffd28) 範囲 `[['004ffd28', '004ffd2f']]`
  - `CONDITIONAL_JUMP` [`004ffd2c`](#insn-004ffd2c) → [`004ffd00`](#insn-004ffd00)
  - `FALL_THROUGH` [`004ffd2c`](#insn-004ffd2c) → [`004ffd30`](#insn-004ffd30)
- ブロック [`004ffd30`](#insn-004ffd30) 範囲 `[['004ffd30', '004ffd3b']]`
  - `CONDITIONAL_JUMP` [`004ffd38`](#insn-004ffd38) → [`004ffd28`](#insn-004ffd28)
  - `FALL_THROUGH` [`004ffd38`](#insn-004ffd38) → [`004ffd3c`](#insn-004ffd3c)
- ブロック [`004ffd3c`](#insn-004ffd3c) 範囲 `[['004ffd3c', '004ffd43']]`
  - `CONDITIONAL_JUMP` [`004ffd40`](#insn-004ffd40) → [`004ffd24`](#insn-004ffd24)
  - `FALL_THROUGH` [`004ffd40`](#insn-004ffd40) → [`004ffd44`](#insn-004ffd44)
- ブロック [`004ffd44`](#insn-004ffd44) 範囲 `[['004ffd44', '004ffd47']]`
  - `UNCONDITIONAL_JUMP` [`004ffd44`](#insn-004ffd44) → [`004ffd08`](#insn-004ffd08)
- ブロック [`004ffd48`](#insn-004ffd48) 範囲 `[['004ffd48', '004ffd57']]`

## 命令位置別の参照

- [`004ffcbc`](#insn-004ffcbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffcc0`](#insn-004ffcc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffcc4`](#insn-004ffcc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffcf0`](#insn-004ffcf0) → [`004ffd48`](#insn-004ffd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffcfc`](#insn-004ffcfc) → [`004ffd14`](#insn-004ffd14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd04`](#insn-004ffd04) → [`00c5d250`](../00c5d/00c5d250.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d250` · 推定シンボル `None` · 推定型 `None`
- [`004ffd10`](#insn-004ffd10) → [`004ffd48`](#insn-004ffd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd1c`](#insn-004ffd1c) → [`004ffd30`](#insn-004ffd30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd20`](#insn-004ffd20) → [`004ffd00`](#insn-004ffd00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd2c`](#insn-004ffd2c) → [`004ffd00`](#insn-004ffd00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd38`](#insn-004ffd38) → [`004ffd28`](#insn-004ffd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd40`](#insn-004ffd40) → [`004ffd24`](#insn-004ffd24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd44`](#insn-004ffd44) → [`004ffd08`](#insn-004ffd08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd48`](#insn-004ffd48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd4c`](#insn-004ffd4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ffd50`](#insn-004ffd50) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ffcbc`](#insn-004ffcbc)

~~~json
{
  "source": "004ffcbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffcc0`](#insn-004ffcc0)

~~~json
{
  "source": "004ffcc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffcc4`](#insn-004ffcc4)

~~~json
{
  "source": "004ffcc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffcf0`](#insn-004ffcf0)

~~~json
{
  "source": "004ffcf0",
  "target": "004ffd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffcfc`](#insn-004ffcfc)

~~~json
{
  "source": "004ffcfc",
  "target": "004ffd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd04`](#insn-004ffd04)

~~~json
{
  "source": "004ffd04",
  "target": "00c5d250",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004ffd10`](#insn-004ffd10)

~~~json
{
  "source": "004ffd10",
  "target": "004ffd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd1c`](#insn-004ffd1c)

~~~json
{
  "source": "004ffd1c",
  "target": "004ffd30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd20`](#insn-004ffd20)

~~~json
{
  "source": "004ffd20",
  "target": "004ffd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd2c`](#insn-004ffd2c)

~~~json
{
  "source": "004ffd2c",
  "target": "004ffd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd38`](#insn-004ffd38)

~~~json
{
  "source": "004ffd38",
  "target": "004ffd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd40`](#insn-004ffd40)

~~~json
{
  "source": "004ffd40",
  "target": "004ffd24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd44`](#insn-004ffd44)

~~~json
{
  "source": "004ffd44",
  "target": "004ffd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd48`](#insn-004ffd48)

~~~json
{
  "source": "004ffd48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd4c`](#insn-004ffd4c)

~~~json
{
  "source": "004ffd4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ffd50`](#insn-004ffd50)

~~~json
{
  "source": "004ffd50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

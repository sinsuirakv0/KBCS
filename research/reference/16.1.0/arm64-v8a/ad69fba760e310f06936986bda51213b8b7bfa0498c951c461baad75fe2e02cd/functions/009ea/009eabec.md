# 009eabec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `009e7af0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md) · 移動量 `+0x30fc`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0054.md#compare-ec2a2490f04102a17b9869b5a5811c69)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009eabec",
  "name": "FUN_009eabec",
  "size": 216,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "aba749e32606dd3d3af8389bf495550cb983ba25597a5b338d53aa6d6ef0e97b",
  "source_text_sha256": "aba749e32606dd3d3af8389bf495550cb983ba25597a5b338d53aa6d6ef0e97b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009eabec",
        "009eacc3"
      ]
    ],
    "bytes_sha256": "d5483ae07bce4a90bffe78263e3ee273df0226a4110ee2c3017f6fcbbee4f109",
    "instruction_count": 54,
    "instruction_bytes": 216,
    "body_bytes": 216,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [009ea9a4](../009ea/009ea9a4.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1513 bytes

~~~c

void FUN_009eabec(undefined8 param_1,undefined8 *param_2,undefined8 *param_3,undefined8 *param_4)

{
  void *pvVar1;
  undefined8 *puVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  
  puVar2 = param_2;
  if (param_2 != param_3) {
    do {
      *param_4 = 0;
      param_4[1] = 0;
      param_4[2] = 0;
      uVar3 = *puVar2;
      param_4[1] = puVar2[1];
      *param_4 = uVar3;
      param_4[2] = puVar2[2];
      *puVar2 = 0;
      puVar2[1] = 0;
      puVar2[2] = 0;
      param_4[3] = 0;
      param_4[4] = 0;
      param_4[5] = 0;
      uVar3 = puVar2[3];
      param_4[4] = puVar2[4];
      param_4[3] = uVar3;
      param_4[5] = puVar2[5];
      uVar4 = puVar2[7];
      uVar3 = puVar2[6];
      puVar2[3] = 0;
      puVar2[4] = 0;
      puVar2[5] = 0;
      param_4[8] = puVar2[8];
      param_4[7] = uVar4;
      param_4[6] = uVar3;
                    /* catch() { ... } // from try @ 009ea964 with catch @ 009eac5c */
      param_4 = param_4 + 9;
      puVar2[7] = 0;
      puVar2[8] = 0;
      puVar2[6] = 0;
      puVar2 = puVar2 + 9;
    } while (puVar2 != param_3);
    for (; param_2 != param_3; param_2 = param_2 + 9) {
      if ((*(byte *)(param_2 + 6) & 1) != 0) {
        _ZdlPv((void *)param_2[8]);
      }
      pvVar1 = (void *)param_2[3];
      if (pvVar1 != (void *)0x0) {
        param_2[4] = pvVar1;
        _ZdlPv(pvVar1);
      }
      pvVar1 = (void *)*param_2;
      if (pvVar1 != (void *)0x0) {
        param_2[1] = pvVar1;
        _ZdlPv(pvVar1);
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009eabec"></a> `009eabec` | `3f 00 02 eb` | cmp x1,x2 | `FALL_THROUGH`
<a id="insn-009eabf0"></a> `009eabf0` | `80 06 00 54` | b.eq 0x009eacc0 | `CONDITIONAL_JUMP`
<a id="insn-009eabf4"></a> `009eabf4` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-009eabf8"></a> `009eabf8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009eabfc"></a> `009eabfc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009eac00"></a> `009eac00` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-009eac04"></a> `009eac04` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-009eac08"></a> `009eac08` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-009eac0c"></a> `009eac0c` | `7f 7c 00 a9` | stp xzr,xzr,[x3] | `FALL_THROUGH`
<a id="insn-009eac10"></a> `009eac10` | `7f 08 00 f9` | str xzr,[x3, #0x10] | `FALL_THROUGH`
<a id="insn-009eac14"></a> `009eac14` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-009eac18"></a> `009eac18` | `60 00 80 3d` | str q0,[x3] | `FALL_THROUGH`
<a id="insn-009eac1c"></a> `009eac1c` | `09 09 40 f9` | ldr x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009eac20"></a> `009eac20` | `69 08 00 f9` | str x9,[x3, #0x10] | `FALL_THROUGH`
<a id="insn-009eac24"></a> `009eac24` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-009eac28"></a> `009eac28` | `1f 09 00 f9` | str xzr,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-009eac2c"></a> `009eac2c` | `7f fc 01 a9` | stp xzr,xzr,[x3, #0x18] | `FALL_THROUGH`
<a id="insn-009eac30"></a> `009eac30` | `7f 14 00 f9` | str xzr,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-009eac34"></a> `009eac34` | `00 81 c1 3c` | ldur q0,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-009eac38"></a> `009eac38` | `60 80 81 3c` | stur q0,[x3, #0x18] | `FALL_THROUGH`
<a id="insn-009eac3c"></a> `009eac3c` | `09 15 40 f9` | ldr x9,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eac40"></a> `009eac40` | `69 14 00 f9` | str x9,[x3, #0x28] | `FALL_THROUGH`
<a id="insn-009eac44"></a> `009eac44` | `09 21 40 f9` | ldr x9,[x8, #0x40] | `FALL_THROUGH`
<a id="insn-009eac48"></a> `009eac48` | `00 0d c0 3d` | ldr q0,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-009eac4c"></a> `009eac4c` | `1f fd 01 a9` | stp xzr,xzr,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-009eac50"></a> `009eac50` | `1f 15 00 f9` | str xzr,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-009eac54"></a> `009eac54` | `69 20 00 f9` | str x9,[x3, #0x40] | `FALL_THROUGH`
<a id="insn-009eac58"></a> `009eac58` | `60 0c 80 3d` | str q0,[x3, #0x30] | `FALL_THROUGH`
<a id="insn-009eac5c"></a> `009eac5c` | `63 20 01 91` | add x3,x3,#0x48 | `FALL_THROUGH`
<a id="insn-009eac60"></a> `009eac60` | `1f fd 03 a9` | stp xzr,xzr,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-009eac64"></a> `009eac64` | `1f 19 00 f9` | str xzr,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-009eac68"></a> `009eac68` | `08 21 01 91` | add x8,x8,#0x48 | `FALL_THROUGH`
<a id="insn-009eac6c"></a> `009eac6c` | `1f 01 13 eb` | cmp x8,x19 | `FALL_THROUGH`
<a id="insn-009eac70"></a> `009eac70` | `e1 fc ff 54` | b.ne 0x009eac0c | `CONDITIONAL_JUMP`
<a id="insn-009eac74"></a> `009eac74` | `02 00 00 14` | b 0x009eac7c | `UNCONDITIONAL_JUMP`
<a id="insn-009eac78"></a> `009eac78` | `94 22 01 91` | add x20,x20,#0x48 | `FALL_THROUGH`
<a id="insn-009eac7c"></a> `009eac7c` | `9f 02 13 eb` | cmp x20,x19 | `FALL_THROUGH`
<a id="insn-009eac80"></a> `009eac80` | `c0 01 00 54` | b.eq 0x009eacb8 | `CONDITIONAL_JUMP`
<a id="insn-009eac84"></a> `009eac84` | `88 c2 40 39` | ldrb w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-009eac88"></a> `009eac88` | `68 00 00 36` | tbz w8,#0x0,0x009eac94 | `CONDITIONAL_JUMP`
<a id="insn-009eac8c"></a> `009eac8c` | `80 22 40 f9` | ldr x0,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-009eac90"></a> `009eac90` | `9c c7 09 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-009eac94"></a> `009eac94` | `80 0e 40 f9` | ldr x0,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-009eac98"></a> `009eac98` | `60 00 00 b4` | cbz x0,0x009eaca4 | `CONDITIONAL_JUMP`
<a id="insn-009eac9c"></a> `009eac9c` | `80 12 00 f9` | str x0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-009eaca0"></a> `009eaca0` | `98 c7 09 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-009eaca4"></a> `009eaca4` | `80 02 40 f9` | ldr x0,[x20] | `FALL_THROUGH`
<a id="insn-009eaca8"></a> `009eaca8` | `80 fe ff b4` | cbz x0,0x009eac78 | `CONDITIONAL_JUMP`
<a id="insn-009eacac"></a> `009eacac` | `80 06 00 f9` | str x0,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-009eacb0"></a> `009eacb0` | `94 c7 09 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-009eacb4"></a> `009eacb4` | `f1 ff ff 17` | b 0x009eac78 | `UNCONDITIONAL_JUMP`
<a id="insn-009eacb8"></a> `009eacb8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009eacbc"></a> `009eacbc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-009eacc0"></a> `009eacc0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`009eabec`](#insn-009eabec) 範囲 `[['009eabec', '009eabf3']]`
  - `CONDITIONAL_JUMP` [`009eabf0`](#insn-009eabf0) → [`009eacc0`](#insn-009eacc0)
  - `FALL_THROUGH` [`009eabf0`](#insn-009eabf0) → [`009eabf4`](#insn-009eabf4)
- ブロック [`009eabf4`](#insn-009eabf4) 範囲 `[['009eabf4', '009eac0b']]`
  - `FALL_THROUGH` [`009eac08`](#insn-009eac08) → [`009eac0c`](#insn-009eac0c)
- ブロック [`009eac0c`](#insn-009eac0c) 範囲 `[['009eac0c', '009eac5b']]`
  - `FALL_THROUGH` [`009eac58`](#insn-009eac58) → [`009eac5c`](#insn-009eac5c)
- ブロック [`009eac5c`](#insn-009eac5c) 範囲 `[['009eac5c', '009eac73']]`
  - `CONDITIONAL_JUMP` [`009eac70`](#insn-009eac70) → [`009eac0c`](#insn-009eac0c)
  - `FALL_THROUGH` [`009eac70`](#insn-009eac70) → [`009eac74`](#insn-009eac74)
- ブロック [`009eac74`](#insn-009eac74) 範囲 `[['009eac74', '009eac77']]`
  - `UNCONDITIONAL_JUMP` [`009eac74`](#insn-009eac74) → [`009eac7c`](#insn-009eac7c)
- ブロック [`009eac78`](#insn-009eac78) 範囲 `[['009eac78', '009eac7b']]`
  - `FALL_THROUGH` [`009eac78`](#insn-009eac78) → [`009eac7c`](#insn-009eac7c)
- ブロック [`009eac7c`](#insn-009eac7c) 範囲 `[['009eac7c', '009eac83']]`
  - `CONDITIONAL_JUMP` [`009eac80`](#insn-009eac80) → [`009eacb8`](#insn-009eacb8)
  - `FALL_THROUGH` [`009eac80`](#insn-009eac80) → [`009eac84`](#insn-009eac84)
- ブロック [`009eac84`](#insn-009eac84) 範囲 `[['009eac84', '009eac8b']]`
  - `CONDITIONAL_JUMP` [`009eac88`](#insn-009eac88) → [`009eac94`](#insn-009eac94)
  - `FALL_THROUGH` [`009eac88`](#insn-009eac88) → [`009eac8c`](#insn-009eac8c)
- ブロック [`009eac8c`](#insn-009eac8c) 範囲 `[['009eac8c', '009eac93']]`
  - `FALL_THROUGH` [`009eac90`](#insn-009eac90) → [`009eac94`](#insn-009eac94)
- ブロック [`009eac94`](#insn-009eac94) 範囲 `[['009eac94', '009eac9b']]`
  - `CONDITIONAL_JUMP` [`009eac98`](#insn-009eac98) → [`009eaca4`](#insn-009eaca4)
  - `FALL_THROUGH` [`009eac98`](#insn-009eac98) → [`009eac9c`](#insn-009eac9c)
- ブロック [`009eac9c`](#insn-009eac9c) 範囲 `[['009eac9c', '009eaca3']]`
  - `FALL_THROUGH` [`009eaca0`](#insn-009eaca0) → [`009eaca4`](#insn-009eaca4)
- ブロック [`009eaca4`](#insn-009eaca4) 範囲 `[['009eaca4', '009eacab']]`
  - `CONDITIONAL_JUMP` [`009eaca8`](#insn-009eaca8) → [`009eac78`](#insn-009eac78)
  - `FALL_THROUGH` [`009eaca8`](#insn-009eaca8) → [`009eacac`](#insn-009eacac)
- ブロック [`009eacac`](#insn-009eacac) 範囲 `[['009eacac', '009eacb7']]`
  - `UNCONDITIONAL_JUMP` [`009eacb4`](#insn-009eacb4) → [`009eac78`](#insn-009eac78)
- ブロック [`009eacb8`](#insn-009eacb8) 範囲 `[['009eacb8', '009eacbf']]`
  - `FALL_THROUGH` [`009eacbc`](#insn-009eacbc) → [`009eacc0`](#insn-009eacc0)
- ブロック [`009eacc0`](#insn-009eacc0) 範囲 `[['009eacc0', '009eacc3']]`

## 命令位置別の参照

- [`009eabf0`](#insn-009eabf0) → [`009eacc0`](#insn-009eacc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eabf4`](#insn-009eabf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eabf8`](#insn-009eabf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eac70`](#insn-009eac70) → [`009eac0c`](#insn-009eac0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eac74`](#insn-009eac74) → [`009eac7c`](#insn-009eac7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eac80`](#insn-009eac80) → [`009eacb8`](#insn-009eacb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eac88`](#insn-009eac88) → [`009eac94`](#insn-009eac94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eac90`](#insn-009eac90) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`009eac98`](#insn-009eac98) → [`009eaca4`](#insn-009eaca4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eaca0`](#insn-009eaca0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`009eaca8`](#insn-009eaca8) → [`009eac78`](#insn-009eac78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eacb0`](#insn-009eacb0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`009eacb4`](#insn-009eacb4) → [`009eac78`](#insn-009eac78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eacb8`](#insn-009eacb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009eacbc`](#insn-009eacbc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009eabf0`](#insn-009eabf0)

~~~json
{
  "source": "009eabf0",
  "target": "009eacc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eabf4`](#insn-009eabf4)

~~~json
{
  "source": "009eabf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eabf8`](#insn-009eabf8)

~~~json
{
  "source": "009eabf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eac70`](#insn-009eac70)

~~~json
{
  "source": "009eac70",
  "target": "009eac0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eac74`](#insn-009eac74)

~~~json
{
  "source": "009eac74",
  "target": "009eac7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eac80`](#insn-009eac80)

~~~json
{
  "source": "009eac80",
  "target": "009eacb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eac88`](#insn-009eac88)

~~~json
{
  "source": "009eac88",
  "target": "009eac94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eac90`](#insn-009eac90)

~~~json
{
  "source": "009eac90",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eac98`](#insn-009eac98)

~~~json
{
  "source": "009eac98",
  "target": "009eaca4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eaca0`](#insn-009eaca0)

~~~json
{
  "source": "009eaca0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eaca8`](#insn-009eaca8)

~~~json
{
  "source": "009eaca8",
  "target": "009eac78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eacb0`](#insn-009eacb0)

~~~json
{
  "source": "009eacb0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`009eacb4`](#insn-009eacb4)

~~~json
{
  "source": "009eacb4",
  "target": "009eac78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eacb8`](#insn-009eacb8)

~~~json
{
  "source": "009eacb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009eacbc`](#insn-009eacbc)

~~~json
{
  "source": "009eacbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

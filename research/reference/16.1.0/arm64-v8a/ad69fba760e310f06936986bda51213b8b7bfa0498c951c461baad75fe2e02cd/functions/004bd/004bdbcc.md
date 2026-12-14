# 004bdbcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004bb99c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb99c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0006.md#compare-23450a2c9ca127b6ac01e4eb41439229)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004bdbcc",
  "name": "_ZNK5Botan6BigIntngEv",
  "size": 120,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "59d7fb91e8ececafc605d22c5d9d1c972fcc7642b41be081743f86d4d77b6e00",
  "source_text_sha256": "59d7fb91e8ececafc605d22c5d9d1c972fcc7642b41be081743f86d4d77b6e00",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004bdbcc",
        "004bdc43"
      ]
    ],
    "bytes_sha256": "1f2526ded790ec8b52d31955986112544073d97ce947506edef38467aa8c44b7",
    "instruction_count": 30,
    "instruction_bytes": 120,
    "body_bytes": 120,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5d790](../00c5d/00c5d790.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 698 bytes

~~~c

void _ZNK5Botan6BigIntngEv(long *param_1,undefined8 param_2)

{
  int *piVar1;
  uint uVar2;
  long lVar3;
  
  _ZN5Botan6BigIntC2ERKS0_(param_1,param_2);
  piVar1 = (int *)*param_1;
  uVar2 = (uint)((int)param_1[3] != 1);
  lVar3 = param_1[1] - (long)piVar1 >> 2;
  if (param_1[1] - (long)piVar1 == 0) {
joined_r0x004bdc1c:
    do {
      if (lVar3 == 0) goto LAB_004bdc30;
      if (*piVar1 != 0) goto LAB_004bdc34;
      lVar3 = lVar3 + -1;
      piVar1 = piVar1 + 1;
    } while( true );
  }
  do {
    if (piVar1[lVar3 + -1] != 0) goto joined_r0x004bdc1c;
    lVar3 = lVar3 + -1;
  } while (lVar3 != 0);
LAB_004bdc30:
  uVar2 = 1;
LAB_004bdc34:
  *(uint *)(param_1 + 3) = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004bdbcc"></a> `004bdbcc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-004bdbd0"></a> `004bdbd0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bdbd4"></a> `004bdbd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004bdbd8"></a> `004bdbd8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-004bdbdc"></a> `004bdbdc` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-004bdbe0"></a> `004bdbe0` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-004bdbe4"></a> `004bdbe4` | `eb 7e 1e 94` | bl 0x00c5d790 | `UNCONDITIONAL_CALL`
<a id="insn-004bdbe8"></a> `004bdbe8` | `68 1a 40 b9` | ldr w8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-004bdbec"></a> `004bdbec` | `69 2a 40 a9` | ldp x9,x10,[x19] | `FALL_THROUGH`
<a id="insn-004bdbf0"></a> `004bdbf0` | `1f 05 00 71` | cmp w8,#0x1 | `FALL_THROUGH`
<a id="insn-004bdbf4"></a> `004bdbf4` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-004bdbf8"></a> `004bdbf8` | `4a 01 09 eb` | subs x10,x10,x9 | `FALL_THROUGH`
<a id="insn-004bdbfc"></a> `004bdbfc` | `4a fd 42 93` | asr x10,x10,#0x2 | `FALL_THROUGH`
<a id="insn-004bdc00"></a> `004bdc00` | `e0 00 00 54` | b.eq 0x004bdc1c | `CONDITIONAL_JUMP`
<a id="insn-004bdc04"></a> `004bdc04` | `2b 11 00 d1` | sub x11,x9,#0x4 | `FALL_THROUGH`
<a id="insn-004bdc08"></a> `004bdc08` | `6c 79 6a b8` | ldr w12,[x11, x10, LSL #0x2] | `FALL_THROUGH`
<a id="insn-004bdc0c"></a> `004bdc0c` | `8c 00 00 35` | cbnz w12,0x004bdc1c | `CONDITIONAL_JUMP`
<a id="insn-004bdc10"></a> `004bdc10` | `4a 05 00 f1` | subs x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-004bdc14"></a> `004bdc14` | `a1 ff ff 54` | b.ne 0x004bdc08 | `CONDITIONAL_JUMP`
<a id="insn-004bdc18"></a> `004bdc18` | `06 00 00 14` | b 0x004bdc30 | `UNCONDITIONAL_JUMP`
<a id="insn-004bdc1c"></a> `004bdc1c` | `aa 00 00 b4` | cbz x10,0x004bdc30 | `CONDITIONAL_JUMP`
<a id="insn-004bdc20"></a> `004bdc20` | `2b 45 40 b8` | ldr w11,[x9], #0x4 | `FALL_THROUGH`
<a id="insn-004bdc24"></a> `004bdc24` | `8b 00 00 35` | cbnz w11,0x004bdc34 | `CONDITIONAL_JUMP`
<a id="insn-004bdc28"></a> `004bdc28` | `4a 05 00 f1` | subs x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-004bdc2c"></a> `004bdc2c` | `a1 ff ff 54` | b.ne 0x004bdc20 | `CONDITIONAL_JUMP`
<a id="insn-004bdc30"></a> `004bdc30` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-004bdc34"></a> `004bdc34` | `68 1a 00 b9` | str w8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-004bdc38"></a> `004bdc38` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004bdc3c"></a> `004bdc3c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-004bdc40"></a> `004bdc40` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004bdbcc`](#insn-004bdbcc) 範囲 `[['004bdbcc', '004bdc03']]`
  - `CONDITIONAL_JUMP` [`004bdc00`](#insn-004bdc00) → [`004bdc1c`](#insn-004bdc1c)
  - `FALL_THROUGH` [`004bdc00`](#insn-004bdc00) → [`004bdc04`](#insn-004bdc04)
- ブロック [`004bdc04`](#insn-004bdc04) 範囲 `[['004bdc04', '004bdc07']]`
  - `FALL_THROUGH` [`004bdc04`](#insn-004bdc04) → [`004bdc08`](#insn-004bdc08)
- ブロック [`004bdc08`](#insn-004bdc08) 範囲 `[['004bdc08', '004bdc0f']]`
  - `CONDITIONAL_JUMP` [`004bdc0c`](#insn-004bdc0c) → [`004bdc1c`](#insn-004bdc1c)
  - `FALL_THROUGH` [`004bdc0c`](#insn-004bdc0c) → [`004bdc10`](#insn-004bdc10)
- ブロック [`004bdc10`](#insn-004bdc10) 範囲 `[['004bdc10', '004bdc17']]`
  - `CONDITIONAL_JUMP` [`004bdc14`](#insn-004bdc14) → [`004bdc08`](#insn-004bdc08)
  - `FALL_THROUGH` [`004bdc14`](#insn-004bdc14) → [`004bdc18`](#insn-004bdc18)
- ブロック [`004bdc18`](#insn-004bdc18) 範囲 `[['004bdc18', '004bdc1b']]`
  - `UNCONDITIONAL_JUMP` [`004bdc18`](#insn-004bdc18) → [`004bdc30`](#insn-004bdc30)
- ブロック [`004bdc1c`](#insn-004bdc1c) 範囲 `[['004bdc1c', '004bdc1f']]`
  - `CONDITIONAL_JUMP` [`004bdc1c`](#insn-004bdc1c) → [`004bdc30`](#insn-004bdc30)
  - `FALL_THROUGH` [`004bdc1c`](#insn-004bdc1c) → [`004bdc20`](#insn-004bdc20)
- ブロック [`004bdc20`](#insn-004bdc20) 範囲 `[['004bdc20', '004bdc27']]`
  - `CONDITIONAL_JUMP` [`004bdc24`](#insn-004bdc24) → [`004bdc34`](#insn-004bdc34)
  - `FALL_THROUGH` [`004bdc24`](#insn-004bdc24) → [`004bdc28`](#insn-004bdc28)
- ブロック [`004bdc28`](#insn-004bdc28) 範囲 `[['004bdc28', '004bdc2f']]`
  - `CONDITIONAL_JUMP` [`004bdc2c`](#insn-004bdc2c) → [`004bdc20`](#insn-004bdc20)
  - `FALL_THROUGH` [`004bdc2c`](#insn-004bdc2c) → [`004bdc30`](#insn-004bdc30)
- ブロック [`004bdc30`](#insn-004bdc30) 範囲 `[['004bdc30', '004bdc33']]`
  - `FALL_THROUGH` [`004bdc30`](#insn-004bdc30) → [`004bdc34`](#insn-004bdc34)
- ブロック [`004bdc34`](#insn-004bdc34) 範囲 `[['004bdc34', '004bdc43']]`

## 命令位置別の参照

- [`004bdbcc`](#insn-004bdbcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbd0`](#insn-004bdbd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdbe4`](#insn-004bdbe4) → [`00c5d790`](../00c5d/00c5d790.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d790` · 推定シンボル `None` · 推定型 `None`
- [`004bdc00`](#insn-004bdc00) → [`004bdc1c`](#insn-004bdc1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc0c`](#insn-004bdc0c) → [`004bdc1c`](#insn-004bdc1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc14`](#insn-004bdc14) → [`004bdc08`](#insn-004bdc08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc18`](#insn-004bdc18) → [`004bdc30`](#insn-004bdc30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc1c`](#insn-004bdc1c) → [`004bdc30`](#insn-004bdc30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc24`](#insn-004bdc24) → [`004bdc34`](#insn-004bdc34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc2c`](#insn-004bdc2c) → [`004bdc20`](#insn-004bdc20) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc38`](#insn-004bdc38) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bdc3c`](#insn-004bdc3c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004bdbcc`](#insn-004bdbcc)

~~~json
{
  "source": "004bdbcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbd0`](#insn-004bdbd0)

~~~json
{
  "source": "004bdbd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdbe4`](#insn-004bdbe4)

~~~json
{
  "source": "004bdbe4",
  "target": "00c5d790",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004bdc00`](#insn-004bdc00)

~~~json
{
  "source": "004bdc00",
  "target": "004bdc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc0c`](#insn-004bdc0c)

~~~json
{
  "source": "004bdc0c",
  "target": "004bdc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc14`](#insn-004bdc14)

~~~json
{
  "source": "004bdc14",
  "target": "004bdc08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc18`](#insn-004bdc18)

~~~json
{
  "source": "004bdc18",
  "target": "004bdc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc1c`](#insn-004bdc1c)

~~~json
{
  "source": "004bdc1c",
  "target": "004bdc30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc24`](#insn-004bdc24)

~~~json
{
  "source": "004bdc24",
  "target": "004bdc34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc2c`](#insn-004bdc2c)

~~~json
{
  "source": "004bdc2c",
  "target": "004bdc20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc38`](#insn-004bdc38)

~~~json
{
  "source": "004bdc38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bdc3c`](#insn-004bdc3c)

~~~json
{
  "source": "004bdc3c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00afef7c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-15d26095ddabd0466c2f0dfda01c6df4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00afef7c",
  "name": "FUN_00afef7c",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "71b5eff11bd4563673c5be85108112f1bc9b65f5d69708fab3ec16162908509c",
  "source_text_sha256": "71b5eff11bd4563673c5be85108112f1bc9b65f5d69708fab3ec16162908509c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00afef7c",
        "00afefe7"
      ]
    ],
    "bytes_sha256": "f11251c633ab37c611fb7bf0056740a04dbd8bb576f3ddb82c76ac7725c088ce",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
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

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1217 bytes

~~~c

void FUN_00afef7c(int param_1,int param_2,undefined4 param_3)

{
  long lVar1;
  ulong uVar2;
  
                    /* catch() { ... } // from try @ 00afea64 with catch @ 00afef7c */
                    /* catch() { ... } // from try @ 00afea34 with catch @ 00afef80
                       catch() { ... } // from try @ 00afeb00 with catch @ 00afef80 */
                    /* catch() { ... } // from try @ 00afe858 with catch @ 00afef84 */
                    /* catch() { ... } // from try @ 00afe828 with catch @ 00afef88
                       catch() { ... } // from try @ 00afe904 with catch @ 00afef88 */
                    /* catch() { ... } // from try @ 00afec74 with catch @ 00afef8c */
  lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 00afec38 with catch @ 00afefa4
                       catch() { ... } // from try @ 00afed1c with catch @ 00afefa4 */
  uVar2 = FUN_005e9a38(lVar1 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar2 & 1) != 0) {
    lVar1 = FUN_00854db4();
                    /* catch() { ... } // from try @ 00afe654 with catch @ 00afefd0 */
    *(undefined4 *)(lVar1 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c300) = param_3;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00afef7c"></a> `00afef7c` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00afef80"></a> `00afef80` | `f5 0b 00 f9` | str x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afef84"></a> `00afef84` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afef88"></a> `00afef88` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00afef8c"></a> `00afef8c` | `f3 03 02 2a` | mov w19,w2 | `FALL_THROUGH`
<a id="insn-00afef90"></a> `00afef90` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-00afef94"></a> `00afef94` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00afef98"></a> `00afef98` | `87 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afef9c"></a> `00afef9c` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00afefa0"></a> `00afefa0` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00afefa4"></a> `00afefa4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afefa8"></a> `00afefa8` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00afefac"></a> `00afefac` | `a3 aa eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00afefb0"></a> `00afefb0` | `40 01 00 36` | tbz w0,#0x0,0x00afefd8 | `CONDITIONAL_JUMP`
<a id="insn-00afefb4"></a> `00afefb4` | `b5 7e 40 93` | sxtw x21,w21 | `FALL_THROUGH`
<a id="insn-00afefb8"></a> `00afefb8` | `7f 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00afefbc"></a> `00afefbc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00afefc0"></a> `00afefc0` | `89 7e 40 93` | sxtw x9,w20 | `FALL_THROUGH`
<a id="insn-00afefc4"></a> `00afefc4` | `a8 02 28 9b` | smaddl x8,w21,w8,x0 | `FALL_THROUGH`
<a id="insn-00afefc8"></a> `00afefc8` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00afefcc"></a> `00afefcc` | `09 60 98 52` | mov w9,#0xc300 | `FALL_THROUGH`
<a id="insn-00afefd0"></a> `00afefd0` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00afefd4"></a> `00afefd4` | `13 69 29 b8` | str w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00afefd8"></a> `00afefd8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00afefdc"></a> `00afefdc` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00afefe0"></a> `00afefe0` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00afefe4"></a> `00afefe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00afef7c`](#insn-00afef7c) 範囲 `[['00afef7c', '00afef7f']]`
  - `FALL_THROUGH` [`00afef7c`](#insn-00afef7c) → [`00afef80`](#insn-00afef80)
- ブロック [`00afef80`](#insn-00afef80) 範囲 `[['00afef80', '00afef83']]`
  - `FALL_THROUGH` [`00afef80`](#insn-00afef80) → [`00afef84`](#insn-00afef84)
- ブロック [`00afef84`](#insn-00afef84) 範囲 `[['00afef84', '00afef87']]`
  - `FALL_THROUGH` [`00afef84`](#insn-00afef84) → [`00afef88`](#insn-00afef88)
- ブロック [`00afef88`](#insn-00afef88) 範囲 `[['00afef88', '00afef8b']]`
  - `FALL_THROUGH` [`00afef88`](#insn-00afef88) → [`00afef8c`](#insn-00afef8c)
- ブロック [`00afef8c`](#insn-00afef8c) 範囲 `[['00afef8c', '00afefa3']]`
  - `FALL_THROUGH` [`00afefa0`](#insn-00afefa0) → [`00afefa4`](#insn-00afefa4)
- ブロック [`00afefa4`](#insn-00afefa4) 範囲 `[['00afefa4', '00afefb3']]`
  - `CONDITIONAL_JUMP` [`00afefb0`](#insn-00afefb0) → [`00afefd8`](#insn-00afefd8)
  - `FALL_THROUGH` [`00afefb0`](#insn-00afefb0) → [`00afefb4`](#insn-00afefb4)
- ブロック [`00afefb4`](#insn-00afefb4) 範囲 `[['00afefb4', '00afefcf']]`
  - `FALL_THROUGH` [`00afefcc`](#insn-00afefcc) → [`00afefd0`](#insn-00afefd0)
- ブロック [`00afefd0`](#insn-00afefd0) 範囲 `[['00afefd0', '00afefd7']]`
  - `FALL_THROUGH` [`00afefd4`](#insn-00afefd4) → [`00afefd8`](#insn-00afefd8)
- ブロック [`00afefd8`](#insn-00afefd8) 範囲 `[['00afefd8', '00afefe7']]`

## 命令位置別の参照

- [`00afef7c`](#insn-00afef7c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afef80`](#insn-00afef80) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afef84`](#insn-00afef84) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afef98`](#insn-00afef98) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afefac`](#insn-00afefac) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00afefb0`](#insn-00afefb0) → [`00afefd8`](#insn-00afefd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afefb8`](#insn-00afefb8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00afefd8`](#insn-00afefd8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afefdc`](#insn-00afefdc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00afefe0`](#insn-00afefe0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00afef7c`](#insn-00afef7c)

~~~json
{
  "source": "00afef7c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afef80`](#insn-00afef80)

~~~json
{
  "source": "00afef80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afef84`](#insn-00afef84)

~~~json
{
  "source": "00afef84",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afef98`](#insn-00afef98)

~~~json
{
  "source": "00afef98",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afefac`](#insn-00afefac)

~~~json
{
  "source": "00afefac",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afefb0`](#insn-00afefb0)

~~~json
{
  "source": "00afefb0",
  "target": "00afefd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afefb8`](#insn-00afefb8)

~~~json
{
  "source": "00afefb8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00afefd8`](#insn-00afefd8)

~~~json
{
  "source": "00afefd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afefdc`](#insn-00afefdc)

~~~json
{
  "source": "00afefdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00afefe0`](#insn-00afefe0)

~~~json
{
  "source": "00afefe0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

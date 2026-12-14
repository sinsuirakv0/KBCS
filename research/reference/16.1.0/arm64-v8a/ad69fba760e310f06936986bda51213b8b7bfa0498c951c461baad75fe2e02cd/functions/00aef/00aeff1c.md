# 00aeff1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aecbf4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aec/00aecbf4.md) · 移動量 `+0x3328`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-b9b486723db1aaca25dfd8fb17a9ee3d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeff1c",
  "name": "FUN_00aeff1c",
  "size": 204,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "39c82405e501c71adfedd9df3f8c8555731f4f1a2ab8a8123aa6a4d881b114ca",
  "source_text_sha256": "39c82405e501c71adfedd9df3f8c8555731f4f1a2ab8a8123aa6a4d881b114ca",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeff1c",
        "00aeffe7"
      ]
    ],
    "bytes_sha256": "a6fa4259998e2f70aaa12dc9b971f21ed8d316e7a021764edf0f104ac53f377c",
    "instruction_count": 51,
    "instruction_bytes": 204,
    "body_bytes": 204,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aef5d0](../00aef/00aef5d0.md)

## 呼び出し先

- [0043e144](../0043e/0043e144.md)
- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1582 bytes

~~~c

long * FUN_00aeff1c(long *param_1,short *param_2)

{
  short sVar1;
  long *plVar2;
  long *plVar3;
  long *plVar4;
  long *plVar5;
  
                    /* try { // try from 00aeff34 to 00beff43 has its CatchHandler @ 00af0298 */
  sVar1 = *param_2;
  plVar4 = param_1 + 1;
  plVar3 = (long *)*plVar4;
  plVar5 = plVar4;
  if ((long *)*plVar4 != (long *)0x0) {
    do {
      while (plVar2 = plVar3, plVar4 = plVar2, sVar1 < (short)plVar2[4]) {
        plVar3 = (long *)*plVar2;
        plVar5 = plVar2;
        if ((long *)*plVar2 == (long *)0x0) goto LAB_00aeff7c;
      }
      if (sVar1 <= (short)plVar2[4]) goto LAB_00aeffd0;
      plVar3 = (long *)plVar2[1];
    } while ((long *)plVar2[1] != (long *)0x0);
    plVar5 = plVar2 + 1;
  }
LAB_00aeff7c:
  plVar2 = (long *)_Znwm(0x40);
  plVar2[6] = 0;
  plVar2[7] = 0;
                    /* try { // try from 00aeff94 to 00beffa3 has its CatchHandler @ 00af0274 */
  plVar2[5] = 0;
  *plVar2 = 0;
  plVar2[1] = 0;
  plVar2[2] = (long)plVar4;
  *plVar5 = (long)plVar2;
  plVar4 = (long *)*param_1;
  *(short *)(plVar2 + 4) = sVar1;
                    /* try { // try from 00aeffac to 00beffbb has its CatchHandler @ 00af026c */
  plVar3 = plVar2;
  if (*plVar4 != 0) {
    *param_1 = *plVar4;
    plVar3 = (long *)*plVar5;
  }
  FUN_0043e144(param_1[1],plVar3);
                    /* try { // try from 00aeffcc to 00beffd3 has its CatchHandler @ 00af02b0 */
  param_1[2] = param_1[2] + 1;
LAB_00aeffd0:
                    /* try { // try from 00aeffd4 to 00bf0063 has its CatchHandler @ 00aef3e8 */
  return plVar2 + 5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aeff1c"></a> `00aeff1c` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00aeff20"></a> `00aeff20` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeff24"></a> `00aeff24` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeff28"></a> `00aeff28` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aeff2c"></a> `00aeff2c` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aeff30"></a> `00aeff30` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00aeff34"></a> `00aeff34` | `35 00 c0 79` | ldrsh w21,[x1] | `FALL_THROUGH`
<a id="insn-00aeff38"></a> `00aeff38` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00aeff3c"></a> `00aeff3c` | `c8 8e 40 f8` | ldr x8,[x22, #0x8]! | `FALL_THROUGH`
<a id="insn-00aeff40"></a> `00aeff40` | `c8 00 00 b5` | cbnz x8,0x00aeff58 | `CONDITIONAL_JUMP`
<a id="insn-00aeff44"></a> `00aeff44` | `f4 03 16 aa` | mov x20,x22 | `FALL_THROUGH`
<a id="insn-00aeff48"></a> `00aeff48` | `0d 00 00 14` | b 0x00aeff7c | `UNCONDITIONAL_JUMP`
<a id="insn-00aeff4c"></a> `00aeff4c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00aeff50"></a> `00aeff50` | `f6 03 14 aa` | mov x22,x20 | `FALL_THROUGH`
<a id="insn-00aeff54"></a> `00aeff54` | `48 01 00 b4` | cbz x8,0x00aeff7c | `CONDITIONAL_JUMP`
<a id="insn-00aeff58"></a> `00aeff58` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00aeff5c"></a> `00aeff5c` | `08 41 c0 79` | ldrsh w8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00aeff60"></a> `00aeff60` | `bf 02 08 6b` | cmp w21,w8 | `FALL_THROUGH`
<a id="insn-00aeff64"></a> `00aeff64` | `4b ff ff 54` | b.lt 0x00aeff4c | `CONDITIONAL_JUMP`
<a id="insn-00aeff68"></a> `00aeff68` | `1f 01 15 6b` | cmp w8,w21 | `FALL_THROUGH`
<a id="insn-00aeff6c"></a> `00aeff6c` | `2a 03 00 54` | b.ge 0x00aeffd0 | `CONDITIONAL_JUMP`
<a id="insn-00aeff70"></a> `00aeff70` | `88 06 40 f9` | ldr x8,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00aeff74"></a> `00aeff74` | `28 ff ff b5` | cbnz x8,0x00aeff58 | `CONDITIONAL_JUMP`
<a id="insn-00aeff78"></a> `00aeff78` | `96 22 00 91` | add x22,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00aeff7c"></a> `00aeff7c` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-00aeff80"></a> `00aeff80` | `f7 03 14 aa` | mov x23,x20 | `FALL_THROUGH`
<a id="insn-00aeff84"></a> `00aeff84` | `d7 b2 05 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00aeff88"></a> `00aeff88` | `1f 7c 03 a9` | stp xzr,xzr,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00aeff8c"></a> `00aeff8c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aeff90"></a> `00aeff90` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00aeff94"></a> `00aeff94` | `1f 14 00 f9` | str xzr,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00aeff98"></a> `00aeff98` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00aeff9c"></a> `00aeff9c` | `17 08 00 f9` | str x23,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00aeffa0"></a> `00aeffa0` | `c0 02 00 f9` | str x0,[x22] | `FALL_THROUGH`
<a id="insn-00aeffa4"></a> `00aeffa4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00aeffa8"></a> `00aeffa8` | `15 40 00 79` | strh w21,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00aeffac"></a> `00aeffac` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00aeffb0"></a> `00aeffb0` | `68 00 00 b4` | cbz x8,0x00aeffbc | `CONDITIONAL_JUMP`
<a id="insn-00aeffb4"></a> `00aeffb4` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00aeffb8"></a> `00aeffb8` | `c1 02 40 f9` | ldr x1,[x22] | `FALL_THROUGH`
<a id="insn-00aeffbc"></a> `00aeffbc` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00aeffc0"></a> `00aeffc0` | `61 38 e5 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-00aeffc4"></a> `00aeffc4` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aeffc8"></a> `00aeffc8` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00aeffcc"></a> `00aeffcc` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00aeffd0"></a> `00aeffd0` | `80 a2 00 91` | add x0,x20,#0x28 | `FALL_THROUGH`
<a id="insn-00aeffd4"></a> `00aeffd4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aeffd8"></a> `00aeffd8` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aeffdc"></a> `00aeffdc` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aeffe0"></a> `00aeffe0` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00aeffe4"></a> `00aeffe4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeff1c`](#insn-00aeff1c) 範囲 `[['00aeff1c', '00aeff33']]`
  - `FALL_THROUGH` [`00aeff30`](#insn-00aeff30) → [`00aeff34`](#insn-00aeff34)
- ブロック [`00aeff34`](#insn-00aeff34) 範囲 `[['00aeff34', '00aeff43']]`
  - `CONDITIONAL_JUMP` [`00aeff40`](#insn-00aeff40) → [`00aeff58`](#insn-00aeff58)
  - `FALL_THROUGH` [`00aeff40`](#insn-00aeff40) → [`00aeff44`](#insn-00aeff44)
- ブロック [`00aeff44`](#insn-00aeff44) 範囲 `[['00aeff44', '00aeff4b']]`
  - `UNCONDITIONAL_JUMP` [`00aeff48`](#insn-00aeff48) → [`00aeff7c`](#insn-00aeff7c)
- ブロック [`00aeff4c`](#insn-00aeff4c) 範囲 `[['00aeff4c', '00aeff57']]`
  - `CONDITIONAL_JUMP` [`00aeff54`](#insn-00aeff54) → [`00aeff7c`](#insn-00aeff7c)
  - `FALL_THROUGH` [`00aeff54`](#insn-00aeff54) → [`00aeff58`](#insn-00aeff58)
- ブロック [`00aeff58`](#insn-00aeff58) 範囲 `[['00aeff58', '00aeff67']]`
  - `CONDITIONAL_JUMP` [`00aeff64`](#insn-00aeff64) → [`00aeff4c`](#insn-00aeff4c)
  - `FALL_THROUGH` [`00aeff64`](#insn-00aeff64) → [`00aeff68`](#insn-00aeff68)
- ブロック [`00aeff68`](#insn-00aeff68) 範囲 `[['00aeff68', '00aeff6f']]`
  - `CONDITIONAL_JUMP` [`00aeff6c`](#insn-00aeff6c) → [`00aeffd0`](#insn-00aeffd0)
  - `FALL_THROUGH` [`00aeff6c`](#insn-00aeff6c) → [`00aeff70`](#insn-00aeff70)
- ブロック [`00aeff70`](#insn-00aeff70) 範囲 `[['00aeff70', '00aeff77']]`
  - `CONDITIONAL_JUMP` [`00aeff74`](#insn-00aeff74) → [`00aeff58`](#insn-00aeff58)
  - `FALL_THROUGH` [`00aeff74`](#insn-00aeff74) → [`00aeff78`](#insn-00aeff78)
- ブロック [`00aeff78`](#insn-00aeff78) 範囲 `[['00aeff78', '00aeff7b']]`
  - `FALL_THROUGH` [`00aeff78`](#insn-00aeff78) → [`00aeff7c`](#insn-00aeff7c)
- ブロック [`00aeff7c`](#insn-00aeff7c) 範囲 `[['00aeff7c', '00aeff93']]`
  - `FALL_THROUGH` [`00aeff90`](#insn-00aeff90) → [`00aeff94`](#insn-00aeff94)
- ブロック [`00aeff94`](#insn-00aeff94) 範囲 `[['00aeff94', '00aeffab']]`
  - `FALL_THROUGH` [`00aeffa8`](#insn-00aeffa8) → [`00aeffac`](#insn-00aeffac)
- ブロック [`00aeffac`](#insn-00aeffac) 範囲 `[['00aeffac', '00aeffb3']]`
  - `CONDITIONAL_JUMP` [`00aeffb0`](#insn-00aeffb0) → [`00aeffbc`](#insn-00aeffbc)
  - `FALL_THROUGH` [`00aeffb0`](#insn-00aeffb0) → [`00aeffb4`](#insn-00aeffb4)
- ブロック [`00aeffb4`](#insn-00aeffb4) 範囲 `[['00aeffb4', '00aeffbb']]`
  - `FALL_THROUGH` [`00aeffb8`](#insn-00aeffb8) → [`00aeffbc`](#insn-00aeffbc)
- ブロック [`00aeffbc`](#insn-00aeffbc) 範囲 `[['00aeffbc', '00aeffcb']]`
  - `FALL_THROUGH` [`00aeffc8`](#insn-00aeffc8) → [`00aeffcc`](#insn-00aeffcc)
- ブロック [`00aeffcc`](#insn-00aeffcc) 範囲 `[['00aeffcc', '00aeffcf']]`
  - `FALL_THROUGH` [`00aeffcc`](#insn-00aeffcc) → [`00aeffd0`](#insn-00aeffd0)
- ブロック [`00aeffd0`](#insn-00aeffd0) 範囲 `[['00aeffd0', '00aeffd3']]`
  - `FALL_THROUGH` [`00aeffd0`](#insn-00aeffd0) → [`00aeffd4`](#insn-00aeffd4)
- ブロック [`00aeffd4`](#insn-00aeffd4) 範囲 `[['00aeffd4', '00aeffe7']]`

## 命令位置別の参照

- [`00aeff1c`](#insn-00aeff1c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff20`](#insn-00aeff20) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff24`](#insn-00aeff24) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff28`](#insn-00aeff28) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff40`](#insn-00aeff40) → [`00aeff58`](#insn-00aeff58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff48`](#insn-00aeff48) → [`00aeff7c`](#insn-00aeff7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff54`](#insn-00aeff54) → [`00aeff7c`](#insn-00aeff7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff64`](#insn-00aeff64) → [`00aeff4c`](#insn-00aeff4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff6c`](#insn-00aeff6c) → [`00aeffd0`](#insn-00aeffd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff74`](#insn-00aeff74) → [`00aeff58`](#insn-00aeff58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeff84`](#insn-00aeff84) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00aeffb0`](#insn-00aeffb0) → [`00aeffbc`](#insn-00aeffbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeffc0`](#insn-00aeffc0) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`00aeffd4`](#insn-00aeffd4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeffd8`](#insn-00aeffd8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeffdc`](#insn-00aeffdc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aeffe0`](#insn-00aeffe0) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeff1c`](#insn-00aeff1c)

~~~json
{
  "source": "00aeff1c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff20`](#insn-00aeff20)

~~~json
{
  "source": "00aeff20",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff24`](#insn-00aeff24)

~~~json
{
  "source": "00aeff24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff28`](#insn-00aeff28)

~~~json
{
  "source": "00aeff28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff40`](#insn-00aeff40)

~~~json
{
  "source": "00aeff40",
  "target": "00aeff58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff48`](#insn-00aeff48)

~~~json
{
  "source": "00aeff48",
  "target": "00aeff7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff54`](#insn-00aeff54)

~~~json
{
  "source": "00aeff54",
  "target": "00aeff7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff64`](#insn-00aeff64)

~~~json
{
  "source": "00aeff64",
  "target": "00aeff4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff6c`](#insn-00aeff6c)

~~~json
{
  "source": "00aeff6c",
  "target": "00aeffd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff74`](#insn-00aeff74)

~~~json
{
  "source": "00aeff74",
  "target": "00aeff58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeff84`](#insn-00aeff84)

~~~json
{
  "source": "00aeff84",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeffb0`](#insn-00aeffb0)

~~~json
{
  "source": "00aeffb0",
  "target": "00aeffbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeffc0`](#insn-00aeffc0)

~~~json
{
  "source": "00aeffc0",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aeffd4`](#insn-00aeffd4)

~~~json
{
  "source": "00aeffd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeffd8`](#insn-00aeffd8)

~~~json
{
  "source": "00aeffd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeffdc`](#insn-00aeffdc)

~~~json
{
  "source": "00aeffdc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aeffe0`](#insn-00aeffe0)

~~~json
{
  "source": "00aeffe0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

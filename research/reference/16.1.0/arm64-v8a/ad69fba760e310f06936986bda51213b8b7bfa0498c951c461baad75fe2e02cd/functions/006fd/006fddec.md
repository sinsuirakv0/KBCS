# 006fddec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0093.md#review-9d180970c81cc66fe009c9ce164f4315)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006fddec",
  "name": "FUN_006fddec",
  "size": 252,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fec038bfa36aaedd71915149d3de4f0a66970052613cb0ada01a071e450e8c27",
  "source_text_sha256": "fec038bfa36aaedd71915149d3de4f0a66970052613cb0ada01a071e450e8c27",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006fddec",
        "006fdee7"
      ]
    ],
    "bytes_sha256": "9d2e571f539a539841d21d6bbc67314f994e9a56a307bfe2c5e261880722869c",
    "instruction_count": 63,
    "instruction_bytes": 252,
    "body_bytes": 252,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [006b4874](../006b4/006b4874.md)
- [006eca6c](../006ec/006eca6c.md)
- [006f29e4](../006f2/006f29e4.md)
- [006fd550](../006fd/006fd550.md)
- [00854db4](../00854/00854db4.md)
- [008bccc4](../008bc/008bccc4.md)
- [00a878a0](../00a87/00a878a0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1173 bytes

~~~c

void FUN_006fddec(long param_1,undefined8 *param_2,int *param_3,int *param_4)

{
  undefined8 uVar1;
  long lVar2;
  undefined1 *puVar3;
  undefined8 uVar4;
  undefined8 *puVar5;
  
  puVar3 = *(undefined1 **)(param_1 + 8);
  if ((*param_3 == 2) && (*param_4 != -1)) {
    uVar4 = *param_2;
    uVar1 = FUN_0047d294();
    FUN_0047f374(uVar1,0xb,0);
    FUN_008bccc4(uVar4);
    return;
  }
  if ((*param_3 == 5) && (*param_4 == 0)) {
    *puVar3 = 0;
    puVar5 = (undefined8 *)(puVar3 + 0x28);
    FUN_006fd550(puVar3 + 0x20,*puVar5);
    *(undefined8 **)(puVar3 + 0x20) = puVar5;
    *(undefined8 *)(puVar3 + 0x30) = 0;
    *puVar5 = 0;
    lVar2 = FUN_00854db4();
    *(undefined4 *)((long)&DWORD_0035c574 + lVar2) = 0;
    lVar2 = FUN_00854db4();
    *(undefined4 *)((long)&DWORD_0035c598 + lVar2) = 0;
    lVar2 = FUN_00854db4();
    FUN_00a878a0(lVar2 + 0x3080,0x14);
    lVar2 = FUN_00854db4();
    FUN_006b4874(&DAT_00459d50 + lVar2);
    lVar2 = FUN_00854db4();
    FUN_006f29e4(&UNK_00459d80 + lVar2,*(undefined4 *)(puVar3 + 4),*(undefined4 *)(puVar3 + 0x14));
    lVar2 = FUN_00854db4();
    FUN_006eca6c(&UNK_00459d80 + lVar2,1);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006fddec"></a> `006fddec` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-006fddf0"></a> `006fddf0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006fddf4"></a> `006fddf4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-006fddf8"></a> `006fddf8` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-006fddfc"></a> `006fddfc` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-006fde00"></a> `006fde00` | `13 04 40 f9` | ldr x19,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-006fde04"></a> `006fde04` | `3f 09 00 71` | cmp w9,#0x2 | `FALL_THROUGH`
<a id="insn-006fde08"></a> `006fde08` | `81 01 00 54` | b.ne 0x006fde38 | `CONDITIONAL_JUMP`
<a id="insn-006fde0c"></a> `006fde0c` | `1f 05 00 31` | cmn w8,#0x1 | `FALL_THROUGH`
<a id="insn-006fde10"></a> `006fde10` | `40 01 00 54` | b.eq 0x006fde38 | `CONDITIONAL_JUMP`
<a id="insn-006fde14"></a> `006fde14` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-006fde18"></a> `006fde18` | `1f fd f5 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-006fde1c"></a> `006fde1c` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-006fde20"></a> `006fde20` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-006fde24"></a> `006fde24` | `54 05 f6 97` | bl 0x0047f374 | `UNCONDITIONAL_CALL`
<a id="insn-006fde28"></a> `006fde28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-006fde2c"></a> `006fde2c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006fde30"></a> `006fde30` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-006fde34"></a> `006fde34` | `a4 fb 06 14` | b 0x008bccc4 | `CALL_TERMINATOR`
<a id="insn-006fde38"></a> `006fde38` | `3f 15 00 71` | cmp w9,#0x5 | `FALL_THROUGH`
<a id="insn-006fde3c"></a> `006fde3c` | `01 05 00 54` | b.ne 0x006fdedc | `CONDITIONAL_JUMP`
<a id="insn-006fde40"></a> `006fde40` | `e8 04 00 35` | cbnz w8,0x006fdedc | `CONDITIONAL_JUMP`
<a id="insn-006fde44"></a> `006fde44` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-006fde48"></a> `006fde48` | `60 82 00 91` | add x0,x19,#0x20 | `FALL_THROUGH`
<a id="insn-006fde4c"></a> `006fde4c` | `7f 02 00 39` | strb wzr,[x19] | `FALL_THROUGH`
<a id="insn-006fde50"></a> `006fde50` | `81 8e 42 f8` | ldr x1,[x20, #0x28]! | `FALL_THROUGH`
<a id="insn-006fde54"></a> `006fde54` | `bf fd ff 97` | bl 0x006fd550 | `UNCONDITIONAL_CALL`
<a id="insn-006fde58"></a> `006fde58` | `74 12 00 f9` | str x20,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-006fde5c"></a> `006fde5c` | `7f 1a 00 f9` | str xzr,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-006fde60"></a> `006fde60` | `9f 02 00 f9` | str xzr,[x20] | `FALL_THROUGH`
<a id="insn-006fde64"></a> `006fde64` | `d4 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fde68"></a> `006fde68` | `88 ae 98 52` | mov w8,#0xc574 | `FALL_THROUGH`
<a id="insn-006fde6c"></a> `006fde6c` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-006fde70"></a> `006fde70` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-006fde74"></a> `006fde74` | `d0 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fde78"></a> `006fde78` | `08 b3 98 52` | mov w8,#0xc598 | `FALL_THROUGH`
<a id="insn-006fde7c"></a> `006fde7c` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-006fde80"></a> `006fde80` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-006fde84"></a> `006fde84` | `cc 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fde88"></a> `006fde88` | `08 10 86 52` | mov w8,#0x3080 | `FALL_THROUGH`
<a id="insn-006fde8c"></a> `006fde8c` | `81 02 80 52` | mov w1,#0x14 | `FALL_THROUGH`
<a id="insn-006fde90"></a> `006fde90` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-006fde94"></a> `006fde94` | `83 26 0e 94` | bl 0x00a878a0 | `UNCONDITIONAL_CALL`
<a id="insn-006fde98"></a> `006fde98` | `c7 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fde9c"></a> `006fde9c` | `08 64 51 91` | add x8,x0,#0x459, LSL #12 | `FALL_THROUGH`
<a id="insn-006fdea0"></a> `006fdea0` | `00 41 35 91` | add x0,x8,#0xd50 | `FALL_THROUGH`
<a id="insn-006fdea4"></a> `006fdea4` | `74 da fe 97` | bl 0x006b4874 | `UNCONDITIONAL_CALL`
<a id="insn-006fdea8"></a> `006fdea8` | `c3 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fdeac"></a> `006fdeac` | `61 06 40 b9` | ldr w1,[x19, #0x4] | `FALL_THROUGH`
<a id="insn-006fdeb0"></a> `006fdeb0` | `62 16 40 b9` | ldr w2,[x19, #0x14] | `FALL_THROUGH`
<a id="insn-006fdeb4"></a> `006fdeb4` | `13 b0 93 52` | mov w19,#0x9d80 | `FALL_THROUGH`
<a id="insn-006fdeb8"></a> `006fdeb8` | `b3 08 a0 72` | movk w19,#0x45, LSL #16 | `FALL_THROUGH`
<a id="insn-006fdebc"></a> `006fdebc` | `00 00 13 8b` | add x0,x0,x19 | `FALL_THROUGH`
<a id="insn-006fdec0"></a> `006fdec0` | `c9 d2 ff 97` | bl 0x006f29e4 | `UNCONDITIONAL_CALL`
<a id="insn-006fdec4"></a> `006fdec4` | `bc 5b 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006fdec8"></a> `006fdec8` | `00 00 13 8b` | add x0,x0,x19 | `FALL_THROUGH`
<a id="insn-006fdecc"></a> `006fdecc` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-006fded0"></a> `006fded0` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006fded4"></a> `006fded4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-006fded8"></a> `006fded8` | `e5 ba ff 17` | b 0x006eca6c | `CALL_TERMINATOR`
<a id="insn-006fdedc"></a> `006fdedc` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-006fdee0"></a> `006fdee0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-006fdee4"></a> `006fdee4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006fddec`](#insn-006fddec) 範囲 `[['006fddec', '006fde0b']]`
  - `CONDITIONAL_JUMP` [`006fde08`](#insn-006fde08) → [`006fde38`](#insn-006fde38)
  - `FALL_THROUGH` [`006fde08`](#insn-006fde08) → [`006fde0c`](#insn-006fde0c)
- ブロック [`006fde0c`](#insn-006fde0c) 範囲 `[['006fde0c', '006fde13']]`
  - `CONDITIONAL_JUMP` [`006fde10`](#insn-006fde10) → [`006fde38`](#insn-006fde38)
  - `FALL_THROUGH` [`006fde10`](#insn-006fde10) → [`006fde14`](#insn-006fde14)
- ブロック [`006fde14`](#insn-006fde14) 範囲 `[['006fde14', '006fde37']]`
- ブロック [`006fde38`](#insn-006fde38) 範囲 `[['006fde38', '006fde3f']]`
  - `CONDITIONAL_JUMP` [`006fde3c`](#insn-006fde3c) → [`006fdedc`](#insn-006fdedc)
  - `FALL_THROUGH` [`006fde3c`](#insn-006fde3c) → [`006fde40`](#insn-006fde40)
- ブロック [`006fde40`](#insn-006fde40) 範囲 `[['006fde40', '006fde43']]`
  - `CONDITIONAL_JUMP` [`006fde40`](#insn-006fde40) → [`006fdedc`](#insn-006fdedc)
  - `FALL_THROUGH` [`006fde40`](#insn-006fde40) → [`006fde44`](#insn-006fde44)
- ブロック [`006fde44`](#insn-006fde44) 範囲 `[['006fde44', '006fdedb']]`
- ブロック [`006fdedc`](#insn-006fdedc) 範囲 `[['006fdedc', '006fdee7']]`

## 命令位置別の参照

- [`006fddec`](#insn-006fddec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fddf0`](#insn-006fddf0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde08`](#insn-006fde08) → [`006fde38`](#insn-006fde38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde10`](#insn-006fde10) → [`006fde38`](#insn-006fde38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde18`](#insn-006fde18) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`006fde24`](#insn-006fde24) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`006fde2c`](#insn-006fde2c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde30`](#insn-006fde30) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde34`](#insn-006fde34) → [`008bccc4`](../008bc/008bccc4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008bccc4` · 推定シンボル `None` · 推定型 `None`
- [`006fde3c`](#insn-006fde3c) → [`006fdedc`](#insn-006fdedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde40`](#insn-006fde40) → [`006fdedc`](#insn-006fdedc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fde54`](#insn-006fde54) → [`006fd550`](006fd550.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006fd550` · 推定シンボル `None` · 推定型 `None`
- [`006fde64`](#insn-006fde64) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fde70`](#insn-006fde70) → `0035c574`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`006fde74`](#insn-006fde74) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fde80`](#insn-006fde80) → `0035c598`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`006fde84`](#insn-006fde84) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fde94`](#insn-006fde94) → [`00a878a0`](../00a87/00a878a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a878a0` · 推定シンボル `None` · 推定型 `None`
- [`006fde98`](#insn-006fde98) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fdea4`](#insn-006fdea4) → [`006b4874`](../006b4/006b4874.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006b4874` · 推定シンボル `None` · 推定型 `None`
- [`006fdea8`](#insn-006fdea8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fdec0`](#insn-006fdec0) → [`006f29e4`](../006f2/006f29e4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006f29e4` · 推定シンボル `None` · 推定型 `None`
- [`006fdec4`](#insn-006fdec4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006fded0`](#insn-006fded0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fded4`](#insn-006fded4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fded8`](#insn-006fded8) → [`006eca6c`](../006ec/006eca6c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006eca6c` · 推定シンボル `None` · 推定型 `None`
- [`006fdedc`](#insn-006fdedc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006fdee0`](#insn-006fdee0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006fddec`](#insn-006fddec)

~~~json
{
  "source": "006fddec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fddf0`](#insn-006fddf0)

~~~json
{
  "source": "006fddf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde08`](#insn-006fde08)

~~~json
{
  "source": "006fde08",
  "target": "006fde38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde10`](#insn-006fde10)

~~~json
{
  "source": "006fde10",
  "target": "006fde38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde18`](#insn-006fde18)

~~~json
{
  "source": "006fde18",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde24`](#insn-006fde24)

~~~json
{
  "source": "006fde24",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde2c`](#insn-006fde2c)

~~~json
{
  "source": "006fde2c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde30`](#insn-006fde30)

~~~json
{
  "source": "006fde30",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde34`](#insn-006fde34)

~~~json
{
  "source": "006fde34",
  "target": "008bccc4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde3c`](#insn-006fde3c)

~~~json
{
  "source": "006fde3c",
  "target": "006fdedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde40`](#insn-006fde40)

~~~json
{
  "source": "006fde40",
  "target": "006fdedc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fde54`](#insn-006fde54)

~~~json
{
  "source": "006fde54",
  "target": "006fd550",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde64`](#insn-006fde64)

~~~json
{
  "source": "006fde64",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde70`](#insn-006fde70)

~~~json
{
  "source": "006fde70",
  "target": "0035c574",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c574",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "9c6c2000",
  "capture_start": "0035c574",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`006fde74`](#insn-006fde74)

~~~json
{
  "source": "006fde74",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde80`](#insn-006fde80)

~~~json
{
  "source": "006fde80",
  "target": "0035c598",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c598",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "18760100",
  "capture_start": "0035c598",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`006fde84`](#insn-006fde84)

~~~json
{
  "source": "006fde84",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde94`](#insn-006fde94)

~~~json
{
  "source": "006fde94",
  "target": "00a878a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fde98`](#insn-006fde98)

~~~json
{
  "source": "006fde98",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fdea4`](#insn-006fdea4)

~~~json
{
  "source": "006fdea4",
  "target": "006b4874",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fdea8`](#insn-006fdea8)

~~~json
{
  "source": "006fdea8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fdec0`](#insn-006fdec0)

~~~json
{
  "source": "006fdec0",
  "target": "006f29e4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fdec4`](#insn-006fdec4)

~~~json
{
  "source": "006fdec4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fded0`](#insn-006fded0)

~~~json
{
  "source": "006fded0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fded4`](#insn-006fded4)

~~~json
{
  "source": "006fded4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fded8`](#insn-006fded8)

~~~json
{
  "source": "006fded8",
  "target": "006eca6c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006fdedc`](#insn-006fdedc)

~~~json
{
  "source": "006fdedc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006fdee0`](#insn-006fdee0)

~~~json
{
  "source": "006fdee0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

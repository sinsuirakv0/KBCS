# 00b3fcfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b3c3c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c3c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0061.md#compare-abb5f824aa73ef331dae32f543ac8475)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b3fcfc",
  "name": "FUN_00b3fcfc",
  "size": 284,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7f93d8e4f7a5dc02634eaaebfc548d84b281d9f790cbfacb654fa13501d95b6c",
  "source_text_sha256": "7f93d8e4f7a5dc02634eaaebfc548d84b281d9f790cbfacb654fa13501d95b6c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b3fcfc",
        "00b3fe13"
      ],
      [
        "00b3fe3c",
        "00b3fe3f"
      ]
    ],
    "bytes_sha256": "0474867bd0640fce635973ffe1766ceee5446c2ce64267c10e04dfac0df4c922",
    "instruction_count": 71,
    "instruction_bytes": 284,
    "body_bytes": 284,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b3e5b4](../00b3e/00b3e5b4.md)

## 呼び出し先

- [0043e0c0](../0043e/0043e0c0.md)
- [0043e144](../0043e/0043e144.md)
- [00b3fe40](../00b3f/00b3fe40.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3570 bytes

~~~c

undefined8 * FUN_00b3fcfc(long *param_1,undefined8 param_2,undefined8 param_3,undefined8 *param_4)

{
  long lVar1;
  undefined8 *puVar2;
  undefined8 uVar3;
  undefined8 *puVar4;
  byte *pbVar5;
  undefined8 *puVar6;
  undefined8 uVar7;
  undefined8 local_68;
  undefined8 *local_60;
  long *local_58;
  undefined1 local_50;
  long local_48;
  
                    /* catch() { ... } // from try @ 00b3fc10 with catch @ 00b3fd14
                       try { // try from 00b3fd14 to 00c3fddb has its CatchHandler @ 00b3f614 */
  lVar1 = tpidr_el0;
                    /* catch() { ... } // from try @ 00b3f84c with catch @ 00b3fd18 */
                    /* catch() { ... } // from try @ 00b3f838 with catch @ 00b3fd1c */
                    /* catch() { ... } // from try @ 00b3f804 with catch @ 00b3fd20 */
  local_48 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 00b3f720 with catch @ 00b3fd24
                       catch() { ... } // from try @ 00b3f7fc with catch @ 00b3fd24 */
                    /* catch() { ... } // from try @ 00b3f6d4 with catch @ 00b3fd28 */
  puVar2 = (undefined8 *)FUN_00b3fe40(param_1,&local_68,param_2);
  puVar6 = (undefined8 *)*puVar2;
  if (puVar6 == (undefined8 *)0x0) {
    puVar6 = (undefined8 *)_Znwm(0xd0);
    pbVar5 = (byte *)*param_4;
                    /* catch() { ... } // from try @ 00b3f684 with catch @ 00b3fd5c */
                    /* catch() { ... } // from try @ 00b3fcf4 with catch @ 00b3fd64 */
                    /* catch() { ... } // from try @ 00b3f8d8 with catch @ 00b3fd68 */
    local_50 = 0;
    local_60 = puVar6;
    local_58 = param_1 + 1;
    if ((*pbVar5 & 1) == 0) {
                    /* catch() { ... } // from try @ 00b3f750 with catch @ 00b3fd70 */
                    /* catch() { ... } // from try @ 00b3faa0 with catch @ 00b3fd74 */
      uVar7 = *(undefined8 *)(pbVar5 + 8);
      uVar3 = *(undefined8 *)pbVar5;
                    /* catch() { ... } // from try @ 00b3f744 with catch @ 00b3fd78 */
      puVar6[6] = *(undefined8 *)(pbVar5 + 0x10);
                    /* catch() { ... } // from try @ 00b3faac with catch @ 00b3fd7c
                       catch() { ... } // from try @ 00b3fb7c with catch @ 00b3fd7c */
      puVar6[5] = uVar7;
      puVar6[4] = uVar3;
                    /* catch() { ... } // from try @ 00b3f75c with catch @ 00b3fd80 */
    }
    else {
                    /* catch() { ... } // from try @ 00b3fabc with catch @ 00b3fd84 */
      FUN_0043e0c0(puVar6 + 4,*(undefined8 *)(pbVar5 + 0x10),*(undefined8 *)(pbVar5 + 8));
    }
    *puVar6 = 0;
    puVar6[1] = 0;
    puVar6[2] = local_68;
    puVar6[0xb] = 0;
    puVar6[10] = 0;
    puVar6[0xd] = 0;
    puVar6[0xc] = 0;
    puVar6[0xf] = 0;
    puVar6[0xe] = 0;
    puVar6[0x11] = 0;
    puVar6[0x10] = 0;
    puVar6[0x13] = 0;
    puVar6[0x12] = 0;
    puVar6[0x15] = 0;
    puVar6[0x14] = 0;
    puVar6[0x17] = 0;
    puVar6[0x16] = 0;
    puVar6[0x19] = 0;
    puVar6[0x18] = 0;
    puVar6[9] = 0;
    puVar6[8] = 0;
    *puVar2 = puVar6;
    puVar4 = puVar6;
    if (*(long *)*param_1 != 0) {
      *param_1 = *(long *)*param_1;
      puVar4 = (undefined8 *)*puVar2;
    }
    puVar2 = (undefined8 *)FUN_0043e144(param_1[1],puVar4);
    uVar3 = 1;
    param_1[2] = param_1[2] + 1;
  }
  else {
    uVar3 = 0;
                    /* catch() { ... } // from try @ 00b3f6bc with catch @ 00b3fd40 */
  }
  if (*(long *)(lVar1 + 0x28) == local_48) {
    return puVar6;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail(puVar2,uVar3);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b3fcfc"></a> `00b3fcfc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b3fd00"></a> `00b3fd00` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3fd04"></a> `00b3fd04` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b3fd08"></a> `00b3fd08` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b3fd0c"></a> `00b3fd0c` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b3fd10"></a> `00b3fd10` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00b3fd14"></a> `00b3fd14` | `56 d0 3b d5` | mrs x22,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b3fd18"></a> `00b3fd18` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00b3fd1c"></a> `00b3fd1c` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00b3fd20"></a> `00b3fd20` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b3fd24"></a> `00b3fd24` | `f5 03 03 aa` | mov x21,x3 | `FALL_THROUGH`
<a id="insn-00b3fd28"></a> `00b3fd28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b3fd2c"></a> `00b3fd2c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3fd30"></a> `00b3fd30` | `44 00 00 94` | bl 0x00b3fe40 | `UNCONDITIONAL_CALL`
<a id="insn-00b3fd34"></a> `00b3fd34` | `14 00 40 f9` | ldr x20,[x0] | `FALL_THROUGH`
<a id="insn-00b3fd38"></a> `00b3fd38` | `74 00 00 b4` | cbz x20,0x00b3fd44 | `CONDITIONAL_JUMP`
<a id="insn-00b3fd3c"></a> `00b3fd3c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00b3fd40"></a> `00b3fd40` | `2a 00 00 14` | b 0x00b3fde8 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3fd44"></a> `00b3fd44` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00b3fd48"></a> `00b3fd48` | `00 1a 80 52` | mov w0,#0xd0 | `FALL_THROUGH`
<a id="insn-00b3fd4c"></a> `00b3fd4c` | `78 22 00 91` | add x24,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00b3fd50"></a> `00b3fd50` | `64 73 04 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3fd54"></a> `00b3fd54` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b3fd58"></a> `00b3fd58` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b3fd5c"></a> `00b3fd5c` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3fd60"></a> `00b3fd60` | `f8 0f 00 f9` | str x24,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b3fd64"></a> `00b3fd64` | `09 01 40 39` | ldrb w9,[x8] | `FALL_THROUGH`
<a id="insn-00b3fd68"></a> `00b3fd68` | `ff 83 00 39` | strb wzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3fd6c"></a> `00b3fd6c` | `c9 00 00 37` | tbnz w9,#0x0,0x00b3fd84 | `CONDITIONAL_JUMP`
<a id="insn-00b3fd70"></a> `00b3fd70` | `09 09 40 f9` | ldr x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b3fd74"></a> `00b3fd74` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00b3fd78"></a> `00b3fd78` | `89 02 03 f8` | stur x9,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00b3fd7c"></a> `00b3fd7c` | `80 02 82 3c` | stur q0,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00b3fd80"></a> `00b3fd80` | `04 00 00 14` | b 0x00b3fd90 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3fd84"></a> `00b3fd84` | `02 85 40 a9` | ldp x2,x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00b3fd88"></a> `00b3fd88` | `80 82 00 91` | add x0,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00b3fd8c"></a> `00b3fd8c` | `cd f8 e3 97` | bl 0x0043e0c0 | `UNCONDITIONAL_CALL`
<a id="insn-00b3fd90"></a> `00b3fd90` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00b3fd94"></a> `00b3fd94` | `e8 07 40 f9` | ldr x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00b3fd98"></a> `00b3fd98` | `9f 7e 00 a9` | stp xzr,xzr,[x20] | `FALL_THROUGH`
<a id="insn-00b3fd9c"></a> `00b3fd9c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b3fda0"></a> `00b3fda0` | `88 0a 00 f9` | str x8,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00b3fda4"></a> `00b3fda4` | `80 82 02 ad` | stp q0,q0,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00b3fda8"></a> `00b3fda8` | `80 82 03 ad` | stp q0,q0,[x20, #0x70] | `FALL_THROUGH`
<a id="insn-00b3fdac"></a> `00b3fdac` | `80 82 04 ad` | stp q0,q0,[x20, #0x90] | `FALL_THROUGH`
<a id="insn-00b3fdb0"></a> `00b3fdb0` | `80 82 05 ad` | stp q0,q0,[x20, #0xb0] | `FALL_THROUGH`
<a id="insn-00b3fdb4"></a> `00b3fdb4` | `80 12 80 3d` | str q0,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00b3fdb8"></a> `00b3fdb8` | `f4 02 00 f9` | str x20,[x23] | `FALL_THROUGH`
<a id="insn-00b3fdbc"></a> `00b3fdbc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00b3fdc0"></a> `00b3fdc0` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00b3fdc4"></a> `00b3fdc4` | `68 00 00 b4` | cbz x8,0x00b3fdd0 | `CONDITIONAL_JUMP`
<a id="insn-00b3fdc8"></a> `00b3fdc8` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00b3fdcc"></a> `00b3fdcc` | `e1 02 40 f9` | ldr x1,[x23] | `FALL_THROUGH`
<a id="insn-00b3fdd0"></a> `00b3fdd0` | `60 06 40 f9` | ldr x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00b3fdd4"></a> `00b3fdd4` | `dc f8 e3 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-00b3fdd8"></a> `00b3fdd8` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00b3fddc"></a> `00b3fddc` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00b3fde0"></a> `00b3fde0` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00b3fde4"></a> `00b3fde4` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00b3fde8"></a> `00b3fde8` | `c8 16 40 f9` | ldr x8,[x22, #0x28] | `FALL_THROUGH`
<a id="insn-00b3fdec"></a> `00b3fdec` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00b3fdf0"></a> `00b3fdf0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b3fdf4"></a> `00b3fdf4` | `41 02 00 54` | b.ne 0x00b3fe3c | `CONDITIONAL_JUMP`
<a id="insn-00b3fdf8"></a> `00b3fdf8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00b3fdfc"></a> `00b3fdfc` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b3fe00"></a> `00b3fe00` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b3fe04"></a> `00b3fe04` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b3fe08"></a> `00b3fe08` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b3fe0c"></a> `00b3fe0c` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b3fe10"></a> `00b3fe10` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b3fe3c"></a> `00b3fe3c` | `3d 73 04 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b3fcfc`](#insn-00b3fcfc) 範囲 `[['00b3fcfc', '00b3fd13']]`
  - `FALL_THROUGH` [`00b3fd10`](#insn-00b3fd10) → [`00b3fd14`](#insn-00b3fd14)
- ブロック [`00b3fd14`](#insn-00b3fd14) 範囲 `[['00b3fd14', '00b3fd17']]`
  - `FALL_THROUGH` [`00b3fd14`](#insn-00b3fd14) → [`00b3fd18`](#insn-00b3fd18)
- ブロック [`00b3fd18`](#insn-00b3fd18) 範囲 `[['00b3fd18', '00b3fd1b']]`
  - `FALL_THROUGH` [`00b3fd18`](#insn-00b3fd18) → [`00b3fd1c`](#insn-00b3fd1c)
- ブロック [`00b3fd1c`](#insn-00b3fd1c) 範囲 `[['00b3fd1c', '00b3fd1f']]`
  - `FALL_THROUGH` [`00b3fd1c`](#insn-00b3fd1c) → [`00b3fd20`](#insn-00b3fd20)
- ブロック [`00b3fd20`](#insn-00b3fd20) 範囲 `[['00b3fd20', '00b3fd23']]`
  - `FALL_THROUGH` [`00b3fd20`](#insn-00b3fd20) → [`00b3fd24`](#insn-00b3fd24)
- ブロック [`00b3fd24`](#insn-00b3fd24) 範囲 `[['00b3fd24', '00b3fd27']]`
  - `FALL_THROUGH` [`00b3fd24`](#insn-00b3fd24) → [`00b3fd28`](#insn-00b3fd28)
- ブロック [`00b3fd28`](#insn-00b3fd28) 範囲 `[['00b3fd28', '00b3fd3b']]`
  - `CONDITIONAL_JUMP` [`00b3fd38`](#insn-00b3fd38) → [`00b3fd44`](#insn-00b3fd44)
  - `FALL_THROUGH` [`00b3fd38`](#insn-00b3fd38) → [`00b3fd3c`](#insn-00b3fd3c)
- ブロック [`00b3fd3c`](#insn-00b3fd3c) 範囲 `[['00b3fd3c', '00b3fd3f']]`
  - `FALL_THROUGH` [`00b3fd3c`](#insn-00b3fd3c) → [`00b3fd40`](#insn-00b3fd40)
- ブロック [`00b3fd40`](#insn-00b3fd40) 範囲 `[['00b3fd40', '00b3fd43']]`
  - `UNCONDITIONAL_JUMP` [`00b3fd40`](#insn-00b3fd40) → [`00b3fde8`](#insn-00b3fde8)
- ブロック [`00b3fd44`](#insn-00b3fd44) 範囲 `[['00b3fd44', '00b3fd5b']]`
  - `FALL_THROUGH` [`00b3fd58`](#insn-00b3fd58) → [`00b3fd5c`](#insn-00b3fd5c)
- ブロック [`00b3fd5c`](#insn-00b3fd5c) 範囲 `[['00b3fd5c', '00b3fd63']]`
  - `FALL_THROUGH` [`00b3fd60`](#insn-00b3fd60) → [`00b3fd64`](#insn-00b3fd64)
- ブロック [`00b3fd64`](#insn-00b3fd64) 範囲 `[['00b3fd64', '00b3fd67']]`
  - `FALL_THROUGH` [`00b3fd64`](#insn-00b3fd64) → [`00b3fd68`](#insn-00b3fd68)
- ブロック [`00b3fd68`](#insn-00b3fd68) 範囲 `[['00b3fd68', '00b3fd6f']]`
  - `CONDITIONAL_JUMP` [`00b3fd6c`](#insn-00b3fd6c) → [`00b3fd84`](#insn-00b3fd84)
  - `FALL_THROUGH` [`00b3fd6c`](#insn-00b3fd6c) → [`00b3fd70`](#insn-00b3fd70)
- ブロック [`00b3fd70`](#insn-00b3fd70) 範囲 `[['00b3fd70', '00b3fd73']]`
  - `FALL_THROUGH` [`00b3fd70`](#insn-00b3fd70) → [`00b3fd74`](#insn-00b3fd74)
- ブロック [`00b3fd74`](#insn-00b3fd74) 範囲 `[['00b3fd74', '00b3fd77']]`
  - `FALL_THROUGH` [`00b3fd74`](#insn-00b3fd74) → [`00b3fd78`](#insn-00b3fd78)
- ブロック [`00b3fd78`](#insn-00b3fd78) 範囲 `[['00b3fd78', '00b3fd7b']]`
  - `FALL_THROUGH` [`00b3fd78`](#insn-00b3fd78) → [`00b3fd7c`](#insn-00b3fd7c)
- ブロック [`00b3fd7c`](#insn-00b3fd7c) 範囲 `[['00b3fd7c', '00b3fd7f']]`
  - `FALL_THROUGH` [`00b3fd7c`](#insn-00b3fd7c) → [`00b3fd80`](#insn-00b3fd80)
- ブロック [`00b3fd80`](#insn-00b3fd80) 範囲 `[['00b3fd80', '00b3fd83']]`
  - `UNCONDITIONAL_JUMP` [`00b3fd80`](#insn-00b3fd80) → [`00b3fd90`](#insn-00b3fd90)
- ブロック [`00b3fd84`](#insn-00b3fd84) 範囲 `[['00b3fd84', '00b3fd8f']]`
  - `FALL_THROUGH` [`00b3fd8c`](#insn-00b3fd8c) → [`00b3fd90`](#insn-00b3fd90)
- ブロック [`00b3fd90`](#insn-00b3fd90) 範囲 `[['00b3fd90', '00b3fdc7']]`
  - `CONDITIONAL_JUMP` [`00b3fdc4`](#insn-00b3fdc4) → [`00b3fdd0`](#insn-00b3fdd0)
  - `FALL_THROUGH` [`00b3fdc4`](#insn-00b3fdc4) → [`00b3fdc8`](#insn-00b3fdc8)
- ブロック [`00b3fdc8`](#insn-00b3fdc8) 範囲 `[['00b3fdc8', '00b3fdcf']]`
  - `FALL_THROUGH` [`00b3fdcc`](#insn-00b3fdcc) → [`00b3fdd0`](#insn-00b3fdd0)
- ブロック [`00b3fdd0`](#insn-00b3fdd0) 範囲 `[['00b3fdd0', '00b3fde7']]`
  - `FALL_THROUGH` [`00b3fde4`](#insn-00b3fde4) → [`00b3fde8`](#insn-00b3fde8)
- ブロック [`00b3fde8`](#insn-00b3fde8) 範囲 `[['00b3fde8', '00b3fdf7']]`
  - `CONDITIONAL_JUMP` [`00b3fdf4`](#insn-00b3fdf4) → [`00b3fe3c`](#insn-00b3fe3c)
  - `FALL_THROUGH` [`00b3fdf4`](#insn-00b3fdf4) → [`00b3fdf8`](#insn-00b3fdf8)
- ブロック [`00b3fdf8`](#insn-00b3fdf8) 範囲 `[['00b3fdf8', '00b3fe13']]`
- ブロック [`00b3fe3c`](#insn-00b3fe3c) 範囲 `[['00b3fe3c', '00b3fe3f']]`

## 命令位置別の参照

- [`00b3fd00`](#insn-00b3fd00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd04`](#insn-00b3fd04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd08`](#insn-00b3fd08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd0c`](#insn-00b3fd0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd2c`](#insn-00b3fd2c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd30`](#insn-00b3fd30) → [`00b3fe40`](00b3fe40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b3fe40` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd38`](#insn-00b3fd38) → [`00b3fd44`](#insn-00b3fd44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd40`](#insn-00b3fd40) → [`00b3fde8`](#insn-00b3fde8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd50`](#insn-00b3fd50) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd5c`](#insn-00b3fd5c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd60`](#insn-00b3fd60) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd68`](#insn-00b3fd68) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd6c`](#insn-00b3fd6c) → [`00b3fd84`](#insn-00b3fd84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd80`](#insn-00b3fd80) → [`00b3fd90`](#insn-00b3fd90) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd8c`](#insn-00b3fd8c) → [`0043e0c0`](../0043e/0043e0c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e0c0` · 推定シンボル `None` · 推定型 `None`
- [`00b3fd94`](#insn-00b3fd94) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fdc4`](#insn-00b3fdc4) → [`00b3fdd0`](#insn-00b3fdd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fdd4`](#insn-00b3fdd4) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`00b3fdec`](#insn-00b3fdec) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fdf4`](#insn-00b3fdf4) → [`00b3fe3c`](#insn-00b3fe3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fdfc`](#insn-00b3fdfc) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fe00`](#insn-00b3fe00) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fe04`](#insn-00b3fe04) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fe08`](#insn-00b3fe08) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3fe3c`](#insn-00b3fe3c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b3fd00`](#insn-00b3fd00)

~~~json
{
  "source": "00b3fd00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd04`](#insn-00b3fd04)

~~~json
{
  "source": "00b3fd04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd08`](#insn-00b3fd08)

~~~json
{
  "source": "00b3fd08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd0c`](#insn-00b3fd0c)

~~~json
{
  "source": "00b3fd0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd2c`](#insn-00b3fd2c)

~~~json
{
  "source": "00b3fd2c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd30`](#insn-00b3fd30)

~~~json
{
  "source": "00b3fd30",
  "target": "00b3fe40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3fd38`](#insn-00b3fd38)

~~~json
{
  "source": "00b3fd38",
  "target": "00b3fd44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd40`](#insn-00b3fd40)

~~~json
{
  "source": "00b3fd40",
  "target": "00b3fde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd50`](#insn-00b3fd50)

~~~json
{
  "source": "00b3fd50",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3fd5c`](#insn-00b3fd5c)

~~~json
{
  "source": "00b3fd5c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd60`](#insn-00b3fd60)

~~~json
{
  "source": "00b3fd60",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd68`](#insn-00b3fd68)

~~~json
{
  "source": "00b3fd68",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd6c`](#insn-00b3fd6c)

~~~json
{
  "source": "00b3fd6c",
  "target": "00b3fd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd80`](#insn-00b3fd80)

~~~json
{
  "source": "00b3fd80",
  "target": "00b3fd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fd8c`](#insn-00b3fd8c)

~~~json
{
  "source": "00b3fd8c",
  "target": "0043e0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3fd94`](#insn-00b3fd94)

~~~json
{
  "source": "00b3fd94",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fdc4`](#insn-00b3fdc4)

~~~json
{
  "source": "00b3fdc4",
  "target": "00b3fdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fdd4`](#insn-00b3fdd4)

~~~json
{
  "source": "00b3fdd4",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b3fdec`](#insn-00b3fdec)

~~~json
{
  "source": "00b3fdec",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fdf4`](#insn-00b3fdf4)

~~~json
{
  "source": "00b3fdf4",
  "target": "00b3fe3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fdfc`](#insn-00b3fdfc)

~~~json
{
  "source": "00b3fdfc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fe00`](#insn-00b3fe00)

~~~json
{
  "source": "00b3fe00",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fe04`](#insn-00b3fe04)

~~~json
{
  "source": "00b3fe04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fe08`](#insn-00b3fe08)

~~~json
{
  "source": "00b3fe08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3fe3c`](#insn-00b3fe3c)

~~~json
{
  "source": "00b3fe3c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

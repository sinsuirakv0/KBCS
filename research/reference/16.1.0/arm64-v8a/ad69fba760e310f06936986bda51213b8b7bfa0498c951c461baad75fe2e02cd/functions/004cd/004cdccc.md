# 004cdccc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004cba9c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0009.md#compare-01e96f173eaa28edfae2d249ce52014e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004cdccc",
  "name": "FUN_004cdccc",
  "size": 380,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8529ba628e78b3935576caf288799f38e9d10046f60ba33fb3b2b83160e2fd9a",
  "source_text_sha256": "8529ba628e78b3935576caf288799f38e9d10046f60ba33fb3b2b83160e2fd9a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004cdccc",
        "004cde43"
      ],
      [
        "004cde84",
        "004cde87"
      ]
    ],
    "bytes_sha256": "69bed8a15d264b567f5ffb6a26a9005d75cec4b7bbf2a695406566fa02ae1d6f",
    "instruction_count": 95,
    "instruction_bytes": 380,
    "body_bytes": 380,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [004c386c](../004c3/004c386c.md)
- [0053300c](../00533/0053300c.md)

## 呼び出し先

- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cb40](../00c5c/00c5cb40.md)
- [00c5cb60](../00c5c/00c5cb60.md)
- [00c5d680](../00c5d/00c5d680.md)
- [00c5d690](../00c5d/00c5d690.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2092 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_004cdccc(long *param_1)

{
  long lVar1;
  undefined8 uVar2;
  undefined *puVar3;
  void *pvVar4;
  undefined8 *puVar5;
  undefined8 uVar6;
  long lVar7;
  
  lVar1 = tpidr_el0;
  lVar7 = *(long *)(lVar1 + 0x28);
  *param_1 = (long)(PTR__ZTVN5Botan16MDx_HashFunctionE_00c9ff88 + 0x10);
  param_1[2] = 0;
  param_1[3] = 0;
  param_1[1] = 0;
  pvVar4 = calloc(0x40,1);
  if (pvVar4 == (void *)0x0) {
    uVar6 = __cxa_allocate_exception(8);
    if (*(long *)(lVar1 + 0x28) == lVar7) {
      _ZNSt9bad_allocC1Ev();
                    /* WARNING: Subroutine does not return */
      __cxa_throw(uVar6,PTR__ZTISt9bad_alloc_00c9fe38,PTR__ZNSt20bad_array_new_lengthD1Ev_00c9fe40);
    }
  }
  else {
    param_1[2] = (long)pvVar4 + 0x40;
    param_1[3] = (long)pvVar4 + 0x40;
    *(undefined2 *)(param_1 + 6) = 0x101;
    param_1[4] = 0;
    param_1[7] = 8;
    puVar3 = PTR__ZTVN5Botan7SHA_160E_00c9ff90;
    param_1[5] = 0;
    param_1[9] = 0;
    param_1[10] = 0;
    *param_1 = (long)(puVar3 + 0x10);
    param_1[1] = (long)pvVar4;
    param_1[8] = 0;
    puVar5 = calloc(5,4);
    if (puVar5 == (undefined8 *)0x0) {
      uVar6 = __cxa_allocate_exception(8);
      if (*(long *)(lVar1 + 0x28) == lVar7) {
        _ZNSt9bad_allocC1Ev();
                    /* WARNING: Subroutine does not return */
        __cxa_throw(uVar6,PTR__ZTISt9bad_alloc_00c9fe38,PTR__ZNSt20bad_array_new_lengthD1Ev_00c9fe40
                   );
      }
    }
    else {
      param_1[0xc] = 0;
      param_1[0xd] = 0;
      param_1[8] = (long)puVar5;
      param_1[9] = (long)puVar5 + 0x14;
      param_1[10] = (long)puVar5 + 0x14;
      param_1[0xb] = 0;
      uVar2 = _UNK_002c30b8;
      uVar6 = _DAT_002c30b0;
      param_1[4] = 0;
      param_1[5] = 0;
      puVar5[1] = uVar2;
      *puVar5 = uVar6;
      *(undefined4 *)(puVar5 + 2) = 0xc3d2e1f0;
      if (*(long *)(lVar1 + 0x28) == lVar7) {
        return;
      }
    }
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004cdccc"></a> `004cdccc` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004cdcd0"></a> `004cdcd0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cdcd4"></a> `004cdcd4` | `f5 1b 00 f9` | str x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cdcd8"></a> `004cdcd8` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004cdcdc"></a> `004cdcdc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-004cdce0"></a> `004cdce0` | `88 3e 00 d0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cdce4"></a> `004cdce4` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004cdce8"></a> `004cdce8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004cdcec"></a> `004cdcec` | `08 c5 47 f9` | ldr x8,[x8, #0xf88] | `FALL_THROUGH`
<a id="insn-004cdcf0"></a> `004cdcf0` | `89 16 40 f9` | ldr x9,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-004cdcf4"></a> `004cdcf4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-004cdcf8"></a> `004cdcf8` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004cdcfc"></a> `004cdcfc` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cdd00"></a> `004cdd00` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-004cdd04"></a> `004cdd04` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-004cdd08"></a> `004cdd08` | `1f 7c 01 a9` | stp xzr,xzr,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004cdd0c"></a> `004cdd0c` | `00 08 80 52` | mov w0,#0x40 | `FALL_THROUGH`
<a id="insn-004cdd10"></a> `004cdd10` | `1f 8d 00 f8` | str xzr,[x8, #0x8]! | `FALL_THROUGH`
<a id="insn-004cdd14"></a> `004cdd14` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004cdd18"></a> `004cdd18` | `ff 43 00 39` | strb wzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cdd1c"></a> `004cdd1c` | `59 3e 1e 94` | bl 0x00c5d680 | `UNCONDITIONAL_CALL`
<a id="insn-004cdd20"></a> `004cdd20` | `60 05 00 b4` | cbz x0,0x004cddcc | `CONDITIONAL_JUMP`
<a id="insn-004cdd24"></a> `004cdd24` | `08 00 01 91` | add x8,x0,#0x40 | `FALL_THROUGH`
<a id="insn-004cdd28"></a> `004cdd28` | `f5 03 13 aa` | mov x21,x19 | `FALL_THROUGH`
<a id="insn-004cdd2c"></a> `004cdd2c` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-004cdd30"></a> `004cdd30` | `68 22 01 a9` | stp x8,x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cdd34"></a> `004cdd34` | `28 20 80 52` | mov w8,#0x101 | `FALL_THROUGH`
<a id="insn-004cdd38"></a> `004cdd38` | `68 62 00 79` | strh w8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-004cdd3c"></a> `004cdd3c` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-004cdd40"></a> `004cdd40` | `bf 0e 02 f8` | str xzr,[x21, #0x20]! | `FALL_THROUGH`
<a id="insn-004cdd44"></a> `004cdd44` | `68 1e 00 f9` | str x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-004cdd48"></a> `004cdd48` | `88 3e 00 d0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cdd4c"></a> `004cdd4c` | `08 c9 47 f9` | ldr x8,[x8, #0xf90] | `FALL_THROUGH`
<a id="insn-004cdd50"></a> `004cdd50` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-004cdd54"></a> `004cdd54` | `7f fe 04 a9` | stp xzr,xzr,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-004cdd58"></a> `004cdd58` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-004cdd5c"></a> `004cdd5c` | `ff 43 00 39` | strb wzr,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cdd60"></a> `004cdd60` | `68 02 00 a9` | stp x8,x0,[x19] | `FALL_THROUGH`
<a id="insn-004cdd64"></a> `004cdd64` | `e8 03 13 aa` | mov x8,x19 | `FALL_THROUGH`
<a id="insn-004cdd68"></a> `004cdd68` | `a0 00 80 52` | mov w0,#0x5 | `FALL_THROUGH`
<a id="insn-004cdd6c"></a> `004cdd6c` | `1f 0d 04 f8` | str xzr,[x8, #0x40]! | `FALL_THROUGH`
<a id="insn-004cdd70"></a> `004cdd70` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004cdd74"></a> `004cdd74` | `43 3e 1e 94` | bl 0x00c5d680 | `UNCONDITIONAL_CALL`
<a id="insn-004cdd78"></a> `004cdd78` | `80 04 00 b4` | cbz x0,0x004cde08 | `CONDITIONAL_JUMP`
<a id="insn-004cdd7c"></a> `004cdd7c` | `08 50 00 91` | add x8,x0,#0x14 | `FALL_THROUGH`
<a id="insn-004cdd80"></a> `004cdd80` | `7f 7e 06 a9` | stp xzr,xzr,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-004cdd84"></a> `004cdd84` | `60 22 04 a9` | stp x0,x8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-004cdd88"></a> `004cdd88` | `68 7e 05 a9` | stp x8,xzr,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-004cdd8c"></a> `004cdd8c` | `a8 ef ff d0` | adrp x8,0x2c3000 | `FALL_THROUGH`
<a id="insn-004cdd90"></a> `004cdd90` | `00 2d c0 3d` | ldr q0,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-004cdd94"></a> `004cdd94` | `08 3e 9c 52` | mov w8,#0xe1f0 | `FALL_THROUGH`
<a id="insn-004cdd98"></a> `004cdd98` | `bf 7e 00 a9` | stp xzr,xzr,[x21] | `FALL_THROUGH`
<a id="insn-004cdd9c"></a> `004cdd9c` | `48 7a b8 72` | movk w8,#0xc3d2, LSL #16 | `FALL_THROUGH`
<a id="insn-004cdda0"></a> `004cdda0` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-004cdda4"></a> `004cdda4` | `08 10 00 b9` | str w8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004cdda8"></a> `004cdda8` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-004cddac"></a> `004cddac` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cddb0"></a> `004cddb0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cddb4"></a> `004cddb4` | `81 06 00 54` | b.ne 0x004cde84 | `CONDITIONAL_JUMP`
<a id="insn-004cddb8"></a> `004cddb8` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004cddbc"></a> `004cddbc` | `f5 1b 40 f9` | ldr x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cddc0"></a> `004cddc0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cddc4"></a> `004cddc4` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-004cddc8"></a> `004cddc8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004cddcc"></a> `004cddcc` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-004cddd0"></a> `004cddd0` | `5c 3b 1e 94` | bl 0x00c5cb40 | `UNCONDITIONAL_CALL`
<a id="insn-004cddd4"></a> `004cddd4` | `f4 03 00 f9` | str x20,[sp] | `FALL_THROUGH`
<a id="insn-004cddd8"></a> `004cddd8` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-004cdddc"></a> `004cdddc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cdde0"></a> `004cdde0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cdde4"></a> `004cdde4` | `01 05 00 54` | b.ne 0x004cde84 | `CONDITIONAL_JUMP`
<a id="insn-004cdde8"></a> `004cdde8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004cddec"></a> `004cddec` | `29 3e 1e 94` | bl 0x00c5d690 | `UNCONDITIONAL_CALL`
<a id="insn-004cddf0"></a> `004cddf0` | `81 3e 00 d0` | adrp x1,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cddf4"></a> `004cddf4` | `82 3e 00 d0` | adrp x2,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cddf8"></a> `004cddf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-004cddfc"></a> `004cddfc` | `21 1c 47 f9` | ldr x1,[x1, #0xe38] | `FALL_THROUGH`
<a id="insn-004cde00"></a> `004cde00` | `42 20 47 f9` | ldr x2,[x2, #0xe40] | `FALL_THROUGH`
<a id="insn-004cde04"></a> `004cde04` | `57 3b 1e 94` | bl 0x00c5cb60 | `CALL_TERMINATOR`
<a id="insn-004cde08"></a> `004cde08` | `00 01 80 52` | mov w0,#0x8 | `FALL_THROUGH`
<a id="insn-004cde0c"></a> `004cde0c` | `4d 3b 1e 94` | bl 0x00c5cb40 | `UNCONDITIONAL_CALL`
<a id="insn-004cde10"></a> `004cde10` | `f4 03 00 f9` | str x20,[sp] | `FALL_THROUGH`
<a id="insn-004cde14"></a> `004cde14` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-004cde18"></a> `004cde18` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cde1c"></a> `004cde1c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cde20"></a> `004cde20` | `21 03 00 54` | b.ne 0x004cde84 | `CONDITIONAL_JUMP`
<a id="insn-004cde24"></a> `004cde24` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-004cde28"></a> `004cde28` | `1a 3e 1e 94` | bl 0x00c5d690 | `UNCONDITIONAL_CALL`
<a id="insn-004cde2c"></a> `004cde2c` | `81 3e 00 d0` | adrp x1,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cde30"></a> `004cde30` | `82 3e 00 d0` | adrp x2,0xc9f000 | `FALL_THROUGH`
<a id="insn-004cde34"></a> `004cde34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004cde38"></a> `004cde38` | `21 1c 47 f9` | ldr x1,[x1, #0xe38] | `FALL_THROUGH`
<a id="insn-004cde3c"></a> `004cde3c` | `42 20 47 f9` | ldr x2,[x2, #0xe40] | `FALL_THROUGH`
<a id="insn-004cde40"></a> `004cde40` | `48 3b 1e 94` | bl 0x00c5cb60 | `CALL_TERMINATOR`
<a id="insn-004cde84"></a> `004cde84` | `2b 3b 1e 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004cdccc`](#insn-004cdccc) 範囲 `[['004cdccc', '004cdd23']]`
  - `CONDITIONAL_JUMP` [`004cdd20`](#insn-004cdd20) → [`004cddcc`](#insn-004cddcc)
  - `FALL_THROUGH` [`004cdd20`](#insn-004cdd20) → [`004cdd24`](#insn-004cdd24)
- ブロック [`004cdd24`](#insn-004cdd24) 範囲 `[['004cdd24', '004cdd7b']]`
  - `CONDITIONAL_JUMP` [`004cdd78`](#insn-004cdd78) → [`004cde08`](#insn-004cde08)
  - `FALL_THROUGH` [`004cdd78`](#insn-004cdd78) → [`004cdd7c`](#insn-004cdd7c)
- ブロック [`004cdd7c`](#insn-004cdd7c) 範囲 `[['004cdd7c', '004cddb7']]`
  - `CONDITIONAL_JUMP` [`004cddb4`](#insn-004cddb4) → [`004cde84`](#insn-004cde84)
  - `FALL_THROUGH` [`004cddb4`](#insn-004cddb4) → [`004cddb8`](#insn-004cddb8)
- ブロック [`004cddb8`](#insn-004cddb8) 範囲 `[['004cddb8', '004cddcb']]`
- ブロック [`004cddcc`](#insn-004cddcc) 範囲 `[['004cddcc', '004cdde7']]`
  - `CONDITIONAL_JUMP` [`004cdde4`](#insn-004cdde4) → [`004cde84`](#insn-004cde84)
  - `FALL_THROUGH` [`004cdde4`](#insn-004cdde4) → [`004cdde8`](#insn-004cdde8)
- ブロック [`004cdde8`](#insn-004cdde8) 範囲 `[['004cdde8', '004cde07']]`
- ブロック [`004cde08`](#insn-004cde08) 範囲 `[['004cde08', '004cde23']]`
  - `CONDITIONAL_JUMP` [`004cde20`](#insn-004cde20) → [`004cde84`](#insn-004cde84)
  - `FALL_THROUGH` [`004cde20`](#insn-004cde20) → [`004cde24`](#insn-004cde24)
- ブロック [`004cde24`](#insn-004cde24) 範囲 `[['004cde24', '004cde43']]`
- ブロック [`004cde84`](#insn-004cde84) 範囲 `[['004cde84', '004cde87']]`

## 命令位置別の参照

- [`004cdcd0`](#insn-004cdcd0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdcd4`](#insn-004cdcd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdcd8`](#insn-004cdcd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdcec`](#insn-004cdcec) → `00c9ff88`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cdcfc`](#insn-004cdcfc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd00`](#insn-004cdd00) → `00c6b928`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`004cdd14`](#insn-004cdd14) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd18`](#insn-004cdd18) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd1c`](#insn-004cdd1c) → [`00c5d680`](../00c5d/00c5d680.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d680` · 推定シンボル `None` · 推定型 `None`
- [`004cdd20`](#insn-004cdd20) → [`004cddcc`](#insn-004cddcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd4c`](#insn-004cdd4c) → `00c9ff90`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cdd5c`](#insn-004cdd5c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd60`](#insn-004cdd60) → `00c6d348`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`004cdd70`](#insn-004cdd70) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd74`](#insn-004cdd74) → [`00c5d680`](../00c5d/00c5d680.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d680` · 推定シンボル `None` · 推定型 `None`
- [`004cdd78`](#insn-004cdd78) → [`004cde08`](#insn-004cde08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdd90`](#insn-004cdd90) → `002c30b0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddac`](#insn-004cddac) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddb4`](#insn-004cddb4) → [`004cde84`](#insn-004cde84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddb8`](#insn-004cddb8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddbc`](#insn-004cddbc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddc0`](#insn-004cddc0) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddd0`](#insn-004cddd0) → [`00c5cb40`](../00c5c/00c5cb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb40` · 推定シンボル `None` · 推定型 `None`
- [`004cddd4`](#insn-004cddd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdddc`](#insn-004cdddc) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cdde4`](#insn-004cdde4) → [`004cde84`](#insn-004cde84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cddec`](#insn-004cddec) → [`00c5d690`](../00c5d/00c5d690.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d690` · 推定シンボル `None` · 推定型 `None`
- [`004cddfc`](#insn-004cddfc) → `00c9fe38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cddfc`](#insn-004cddfc) → `00c9b6e8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTISt9bad_alloc` · 推定型 `pointer __((offset(0x10)))`
- [`004cde00`](#insn-004cde00) → `00c9fe40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cde00`](#insn-004cde00) → [`00c3c7f4`](../00c3c/00c3c7f4.md) · `PARAM` · `ANALYSIS` · 関数 `00c3c7f4` · 推定シンボル `_ZNSt20bad_array_new_lengthD1Ev` · 推定型 `None`
- [`004cde04`](#insn-004cde04) → [`00c5cb60`](../00c5c/00c5cb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb60` · 推定シンボル `None` · 推定型 `None`
- [`004cde0c`](#insn-004cde0c) → [`00c5cb40`](../00c5c/00c5cb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb40` · 推定シンボル `None` · 推定型 `None`
- [`004cde10`](#insn-004cde10) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cde18`](#insn-004cde18) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cde20`](#insn-004cde20) → [`004cde84`](#insn-004cde84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cde28`](#insn-004cde28) → [`00c5d690`](../00c5d/00c5d690.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d690` · 推定シンボル `None` · 推定型 `None`
- [`004cde38`](#insn-004cde38) → `00c9fe38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cde38`](#insn-004cde38) → `00c9b6e8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTISt9bad_alloc` · 推定型 `pointer __((offset(0x10)))`
- [`004cde3c`](#insn-004cde3c) → `00c9fe40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cde3c`](#insn-004cde3c) → [`00c3c7f4`](../00c3c/00c3c7f4.md) · `PARAM` · `ANALYSIS` · 関数 `00c3c7f4` · 推定シンボル `_ZNSt20bad_array_new_lengthD1Ev` · 推定型 `None`
- [`004cde40`](#insn-004cde40) → [`00c5cb60`](../00c5c/00c5cb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb60` · 推定シンボル `None` · 推定型 `None`
- [`004cde84`](#insn-004cde84) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004cdcd0`](#insn-004cdcd0)

~~~json
{
  "source": "004cdcd0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdcd4`](#insn-004cdcd4)

~~~json
{
  "source": "004cdcd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdcd8`](#insn-004cdcd8)

~~~json
{
  "source": "004cdcd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdcec`](#insn-004cdcec)

~~~json
{
  "source": "004cdcec",
  "target": "00c9ff88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ff88",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cdcfc`](#insn-004cdcfc)

~~~json
{
  "source": "004cdcfc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd00`](#insn-004cdd00)

~~~json
{
  "source": "004cdd00",
  "target": "00c6b928",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6b918",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004cdd14`](#insn-004cdd14)

~~~json
{
  "source": "004cdd14",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd18`](#insn-004cdd18)

~~~json
{
  "source": "004cdd18",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd1c`](#insn-004cdd1c)

~~~json
{
  "source": "004cdd1c",
  "target": "00c5d680",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cdd20`](#insn-004cdd20)

~~~json
{
  "source": "004cdd20",
  "target": "004cddcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd4c`](#insn-004cdd4c)

~~~json
{
  "source": "004cdd4c",
  "target": "00c9ff90",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ff90",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cdd5c`](#insn-004cdd5c)

~~~json
{
  "source": "004cdd5c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd60`](#insn-004cdd60)

~~~json
{
  "source": "004cdd60",
  "target": "00c6d348",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6d338",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`004cdd70`](#insn-004cdd70)

~~~json
{
  "source": "004cdd70",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd74`](#insn-004cdd74)

~~~json
{
  "source": "004cdd74",
  "target": "00c5d680",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cdd78`](#insn-004cdd78)

~~~json
{
  "source": "004cdd78",
  "target": "004cde08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdd90`](#insn-004cdd90)

~~~json
{
  "source": "004cdd90",
  "target": "002c30b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddac`](#insn-004cddac)

~~~json
{
  "source": "004cddac",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddb4`](#insn-004cddb4)

~~~json
{
  "source": "004cddb4",
  "target": "004cde84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddb8`](#insn-004cddb8)

~~~json
{
  "source": "004cddb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddbc`](#insn-004cddbc)

~~~json
{
  "source": "004cddbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddc0`](#insn-004cddc0)

~~~json
{
  "source": "004cddc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddd0`](#insn-004cddd0)

~~~json
{
  "source": "004cddd0",
  "target": "00c5cb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cddd4`](#insn-004cddd4)

~~~json
{
  "source": "004cddd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdddc`](#insn-004cdddc)

~~~json
{
  "source": "004cdddc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cdde4`](#insn-004cdde4)

~~~json
{
  "source": "004cdde4",
  "target": "004cde84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cddec`](#insn-004cddec)

~~~json
{
  "source": "004cddec",
  "target": "00c5d690",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cddfc`](#insn-004cddfc)

~~~json
{
  "source": "004cddfc",
  "target": "00c9fe38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fe38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cddfc`](#insn-004cddfc)

~~~json
{
  "source": "004cddfc",
  "target": "00c9b6e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9b6e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cde00`](#insn-004cde00)

~~~json
{
  "source": "004cde00",
  "target": "00c9fe40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fe40",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cde00`](#insn-004cde00)

~~~json
{
  "source": "004cde00",
  "target": "00c3c7f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde04`](#insn-004cde04)

~~~json
{
  "source": "004cde04",
  "target": "00c5cb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde0c`](#insn-004cde0c)

~~~json
{
  "source": "004cde0c",
  "target": "00c5cb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde10`](#insn-004cde10)

~~~json
{
  "source": "004cde10",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cde18`](#insn-004cde18)

~~~json
{
  "source": "004cde18",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cde20`](#insn-004cde20)

~~~json
{
  "source": "004cde20",
  "target": "004cde84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cde28`](#insn-004cde28)

~~~json
{
  "source": "004cde28",
  "target": "00c5d690",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde38`](#insn-004cde38)

~~~json
{
  "source": "004cde38",
  "target": "00c9fe38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fe38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cde38`](#insn-004cde38)

~~~json
{
  "source": "004cde38",
  "target": "00c9b6e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9b6e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x10)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cde3c`](#insn-004cde3c)

~~~json
{
  "source": "004cde3c",
  "target": "00c9fe40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fe40",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cde3c`](#insn-004cde3c)

~~~json
{
  "source": "004cde3c",
  "target": "00c3c7f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde40`](#insn-004cde40)

~~~json
{
  "source": "004cde40",
  "target": "00c5cb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cde84`](#insn-004cde84)

~~~json
{
  "source": "004cde84",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

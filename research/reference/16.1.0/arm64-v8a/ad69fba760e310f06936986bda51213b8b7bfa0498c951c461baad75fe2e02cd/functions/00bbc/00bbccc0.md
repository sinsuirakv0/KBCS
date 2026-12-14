# 00bbccc0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb9384`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-a0d68066da976bb074ef1c68983ab694)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbccc0",
  "name": "_ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIPhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_traitsIS7_E9referenceEEE5valueEvE4typeES7_S7_",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b040a889068e6a66bd1c5dcc5e44ff41427e05bcc6699e7b3570d02dcea4a969",
  "source_text_sha256": "b040a889068e6a66bd1c5dcc5e44ff41427e05bcc6699e7b3570d02dcea4a969",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbccc0",
        "00bbcdef"
      ]
    ],
    "bytes_sha256": "bf71fee03ac7f0e6b730066e5c463d2900b31c88e6c116d4a451f87e93ce025a",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62110](../00c62/00c62110.md)

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb90](../00c5c/00c5cb90.md)
- [00c5cc50](../00c5c/00c5cc50.md)
- [00c5f960](../00c5f/00c5f960.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1900 bytes

~~~c

void _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIPhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_traitsIS7_E9referenceEEE5valueEvE4typeES7_S7_
               (undefined8 *param_1,void *param_2,void *param_3)

{
  void *__src;
  ulong uVar1;
  long lVar2;
  ulong __n;
  size_t sVar3;
  ulong uVar4;
  void *pvVar5;
  
  uVar1 = param_1[2];
  pvVar5 = (void *)*param_1;
  __n = (long)param_3 - (long)param_2;
  if (uVar1 - (long)pvVar5 < __n) {
    if (pvVar5 != (void *)0x0) {
      param_1[1] = pvVar5;
      _ZdlPv(pvVar5);
      uVar1 = 0;
      *param_1 = 0;
      param_1[1] = 0;
      param_1[2] = 0;
    }
                    /* try { // try from 00bbcd14 to 00cbcec7 has its CatchHandler @ 00bbcb38 */
    if ((long)__n < 0) {
                    /* WARNING: Subroutine does not return */
      _ZNKSt6__ndk120__vector_base_commonILb1EE20__throw_length_errorEv(param_1);
    }
    if (uVar1 < 0x3fffffffffffffff) {
      uVar4 = __n;
      if (__n <= uVar1 << 1) {
        uVar4 = uVar1 << 1;
      }
    }
    else {
      uVar4 = 0x7fffffffffffffff;
    }
    pvVar5 = (void *)_Znwm(uVar4);
    *param_1 = pvVar5;
    param_1[1] = pvVar5;
    param_1[2] = (long)pvVar5 + uVar4;
    memcpy(pvVar5,param_2,__n);
    lVar2 = (long)pvVar5 + __n;
  }
  else {
    uVar1 = param_1[1] - (long)pvVar5;
    __src = (void *)((long)param_2 + uVar1);
    if (__n <= uVar1) {
      __src = param_3;
    }
    sVar3 = (long)__src - (long)param_2;
    if (sVar3 != 0) {
      memmove(pvVar5,param_2,sVar3);
    }
    if (uVar1 < __n) {
      pvVar5 = (void *)param_1[1];
      sVar3 = (long)param_3 - (long)__src;
      if (0 < (long)sVar3) {
        memcpy(pvVar5,__src,sVar3);
        pvVar5 = (void *)((long)pvVar5 + sVar3);
      }
      param_1[1] = pvVar5;
      return;
    }
    lVar2 = (long)pvVar5 + sVar3;
  }
  param_1[1] = lVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbccc0"></a> `00bbccc0` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bbccc4"></a> `00bbccc4` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbccc8"></a> `00bbccc8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcccc"></a> `00bbcccc` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbccd0"></a> `00bbccd0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbccd4"></a> `00bbccd4` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbccd8"></a> `00bbccd8` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbccdc"></a> `00bbccdc` | `17 00 40 f9` | ldr x23,[x0] | `FALL_THROUGH`
<a id="insn-00bbcce0"></a> `00bbcce0` | `54 00 01 cb` | sub x20,x2,x1 | `FALL_THROUGH`
<a id="insn-00bbcce4"></a> `00bbcce4` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bbcce8"></a> `00bbcce8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbccec"></a> `00bbccec` | `09 01 17 cb` | sub x9,x8,x23 | `FALL_THROUGH`
<a id="insn-00bbccf0"></a> `00bbccf0` | `9f 02 09 eb` | cmp x20,x9 | `FALL_THROUGH`
<a id="insn-00bbccf4"></a> `00bbccf4` | `09 02 00 54` | b.ls 0x00bbcd34 | `CONDITIONAL_JUMP`
<a id="insn-00bbccf8"></a> `00bbccf8` | `f7 00 00 b4` | cbz x23,0x00bbcd14 | `CONDITIONAL_JUMP`
<a id="insn-00bbccfc"></a> `00bbccfc` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbcd00"></a> `00bbcd00` | `77 06 00 f9` | str x23,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbcd04"></a> `00bbcd04` | `7f 7f 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcd08"></a> `00bbcd08` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00bbcd0c"></a> `00bbcd0c` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00bbcd10"></a> `00bbcd10` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcd14"></a> `00bbcd14` | `b4 06 f8 b7` | tbnz x20,#0x3f,0x00bbcde8 | `CONDITIONAL_JUMP`
<a id="insn-00bbcd18"></a> `00bbcd18` | `e9 f3 7f b2` | orr x9,xzr,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00bbcd1c"></a> `00bbcd1c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbcd20"></a> `00bbcd20` | `08 04 00 54` | b.hi 0x00bbcda0 | `CONDITIONAL_JUMP`
<a id="insn-00bbcd24"></a> `00bbcd24` | `08 f9 7f d3` | lsl x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcd28"></a> `00bbcd28` | `1f 01 14 eb` | cmp x8,x20 | `FALL_THROUGH`
<a id="insn-00bbcd2c"></a> `00bbcd2c` | `96 32 88 9a` | csel x22,x20,x8,cc | `FALL_THROUGH`
<a id="insn-00bbcd30"></a> `00bbcd30` | `1d 00 00 14` | b 0x00bbcda4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbcd34"></a> `00bbcd34` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbcd38"></a> `00bbcd38` | `f6 03 02 aa` | mov x22,x2 | `FALL_THROUGH`
<a id="insn-00bbcd3c"></a> `00bbcd3c` | `1a 01 17 cb` | sub x26,x8,x23 | `FALL_THROUGH`
<a id="insn-00bbcd40"></a> `00bbcd40` | `a8 02 1a 8b` | add x8,x21,x26 | `FALL_THROUGH`
<a id="insn-00bbcd44"></a> `00bbcd44` | `9f 02 1a eb` | cmp x20,x26 | `FALL_THROUGH`
<a id="insn-00bbcd48"></a> `00bbcd48` | `18 81 82 9a` | csel x24,x8,x2,hi | `FALL_THROUGH`
<a id="insn-00bbcd4c"></a> `00bbcd4c` | `19 03 15 eb` | subs x25,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbcd50"></a> `00bbcd50` | `a0 00 00 54` | b.eq 0x00bbcd64 | `CONDITIONAL_JUMP`
<a id="insn-00bbcd54"></a> `00bbcd54` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbcd58"></a> `00bbcd58` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbcd5c"></a> `00bbcd5c` | `e2 03 19 aa` | mov x2,x25 | `FALL_THROUGH`
<a id="insn-00bbcd60"></a> `00bbcd60` | `8c 7f 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcd64"></a> `00bbcd64` | `9f 02 1a eb` | cmp x20,x26 | `FALL_THROUGH`
<a id="insn-00bbcd68"></a> `00bbcd68` | `89 01 00 54` | b.ls 0x00bbcd98 | `CONDITIONAL_JUMP`
<a id="insn-00bbcd6c"></a> `00bbcd6c` | `74 06 40 f9` | ldr x20,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbcd70"></a> `00bbcd70` | `d5 02 18 cb` | sub x21,x22,x24 | `FALL_THROUGH`
<a id="insn-00bbcd74"></a> `00bbcd74` | `bf 06 00 f1` | cmp x21,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcd78"></a> `00bbcd78` | `cb 00 00 54` | b.lt 0x00bbcd90 | `CONDITIONAL_JUMP`
<a id="insn-00bbcd7c"></a> `00bbcd7c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbcd80"></a> `00bbcd80` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bbcd84"></a> `00bbcd84` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bbcd88"></a> `00bbcd88` | `b2 7f 02 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcd8c"></a> `00bbcd8c` | `94 02 15 8b` | add x20,x20,x21 | `FALL_THROUGH`
<a id="insn-00bbcd90"></a> `00bbcd90` | `74 06 00 f9` | str x20,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbcd94"></a> `00bbcd94` | `0f 00 00 14` | b 0x00bbcdd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbcd98"></a> `00bbcd98` | `e8 02 19 8b` | add x8,x23,x25 | `FALL_THROUGH`
<a id="insn-00bbcd9c"></a> `00bbcd9c` | `0c 00 00 14` | b 0x00bbcdcc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbcda0"></a> `00bbcda0` | `16 00 f0 92` | mov x22,#0x7fffffffffffffff | `FALL_THROUGH`
<a id="insn-00bbcda4"></a> `00bbcda4` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbcda8"></a> `00bbcda8` | `4e 7f 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcdac"></a> `00bbcdac` | `08 00 16 8b` | add x8,x0,x22 | `FALL_THROUGH`
<a id="insn-00bbcdb0"></a> `00bbcdb0` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbcdb4"></a> `00bbcdb4` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00bbcdb8"></a> `00bbcdb8` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bbcdbc"></a> `00bbcdbc` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-00bbcdc0"></a> `00bbcdc0` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcdc4"></a> `00bbcdc4` | `a3 7f 02 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcdc8"></a> `00bbcdc8` | `e8 02 14 8b` | add x8,x23,x20 | `FALL_THROUGH`
<a id="insn-00bbcdcc"></a> `00bbcdcc` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbcdd0"></a> `00bbcdd0` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbcdd4"></a> `00bbcdd4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbcdd8"></a> `00bbcdd8` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcddc"></a> `00bbcddc` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcde0"></a> `00bbcde0` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bbcde4"></a> `00bbcde4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbcde8"></a> `00bbcde8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbcdec"></a> `00bbcdec` | `dd 8a 02 94` | bl 0x00c5f960 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbccc0`](#insn-00bbccc0) 範囲 `[['00bbccc0', '00bbccf7']]`
  - `CONDITIONAL_JUMP` [`00bbccf4`](#insn-00bbccf4) → [`00bbcd34`](#insn-00bbcd34)
  - `FALL_THROUGH` [`00bbccf4`](#insn-00bbccf4) → [`00bbccf8`](#insn-00bbccf8)
- ブロック [`00bbccf8`](#insn-00bbccf8) 範囲 `[['00bbccf8', '00bbccfb']]`
  - `CONDITIONAL_JUMP` [`00bbccf8`](#insn-00bbccf8) → [`00bbcd14`](#insn-00bbcd14)
  - `FALL_THROUGH` [`00bbccf8`](#insn-00bbccf8) → [`00bbccfc`](#insn-00bbccfc)
- ブロック [`00bbccfc`](#insn-00bbccfc) 範囲 `[['00bbccfc', '00bbcd13']]`
  - `FALL_THROUGH` [`00bbcd10`](#insn-00bbcd10) → [`00bbcd14`](#insn-00bbcd14)
- ブロック [`00bbcd14`](#insn-00bbcd14) 範囲 `[['00bbcd14', '00bbcd17']]`
  - `CONDITIONAL_JUMP` [`00bbcd14`](#insn-00bbcd14) → [`00bbcde8`](#insn-00bbcde8)
  - `FALL_THROUGH` [`00bbcd14`](#insn-00bbcd14) → [`00bbcd18`](#insn-00bbcd18)
- ブロック [`00bbcd18`](#insn-00bbcd18) 範囲 `[['00bbcd18', '00bbcd23']]`
  - `CONDITIONAL_JUMP` [`00bbcd20`](#insn-00bbcd20) → [`00bbcda0`](#insn-00bbcda0)
  - `FALL_THROUGH` [`00bbcd20`](#insn-00bbcd20) → [`00bbcd24`](#insn-00bbcd24)
- ブロック [`00bbcd24`](#insn-00bbcd24) 範囲 `[['00bbcd24', '00bbcd33']]`
  - `UNCONDITIONAL_JUMP` [`00bbcd30`](#insn-00bbcd30) → [`00bbcda4`](#insn-00bbcda4)
- ブロック [`00bbcd34`](#insn-00bbcd34) 範囲 `[['00bbcd34', '00bbcd53']]`
  - `CONDITIONAL_JUMP` [`00bbcd50`](#insn-00bbcd50) → [`00bbcd64`](#insn-00bbcd64)
  - `FALL_THROUGH` [`00bbcd50`](#insn-00bbcd50) → [`00bbcd54`](#insn-00bbcd54)
- ブロック [`00bbcd54`](#insn-00bbcd54) 範囲 `[['00bbcd54', '00bbcd63']]`
  - `FALL_THROUGH` [`00bbcd60`](#insn-00bbcd60) → [`00bbcd64`](#insn-00bbcd64)
- ブロック [`00bbcd64`](#insn-00bbcd64) 範囲 `[['00bbcd64', '00bbcd6b']]`
  - `CONDITIONAL_JUMP` [`00bbcd68`](#insn-00bbcd68) → [`00bbcd98`](#insn-00bbcd98)
  - `FALL_THROUGH` [`00bbcd68`](#insn-00bbcd68) → [`00bbcd6c`](#insn-00bbcd6c)
- ブロック [`00bbcd6c`](#insn-00bbcd6c) 範囲 `[['00bbcd6c', '00bbcd7b']]`
  - `CONDITIONAL_JUMP` [`00bbcd78`](#insn-00bbcd78) → [`00bbcd90`](#insn-00bbcd90)
  - `FALL_THROUGH` [`00bbcd78`](#insn-00bbcd78) → [`00bbcd7c`](#insn-00bbcd7c)
- ブロック [`00bbcd7c`](#insn-00bbcd7c) 範囲 `[['00bbcd7c', '00bbcd8f']]`
  - `FALL_THROUGH` [`00bbcd8c`](#insn-00bbcd8c) → [`00bbcd90`](#insn-00bbcd90)
- ブロック [`00bbcd90`](#insn-00bbcd90) 範囲 `[['00bbcd90', '00bbcd97']]`
  - `UNCONDITIONAL_JUMP` [`00bbcd94`](#insn-00bbcd94) → [`00bbcdd0`](#insn-00bbcdd0)
- ブロック [`00bbcd98`](#insn-00bbcd98) 範囲 `[['00bbcd98', '00bbcd9f']]`
  - `UNCONDITIONAL_JUMP` [`00bbcd9c`](#insn-00bbcd9c) → [`00bbcdcc`](#insn-00bbcdcc)
- ブロック [`00bbcda0`](#insn-00bbcda0) 範囲 `[['00bbcda0', '00bbcda3']]`
  - `FALL_THROUGH` [`00bbcda0`](#insn-00bbcda0) → [`00bbcda4`](#insn-00bbcda4)
- ブロック [`00bbcda4`](#insn-00bbcda4) 範囲 `[['00bbcda4', '00bbcdcb']]`
  - `FALL_THROUGH` [`00bbcdc8`](#insn-00bbcdc8) → [`00bbcdcc`](#insn-00bbcdcc)
- ブロック [`00bbcdcc`](#insn-00bbcdcc) 範囲 `[['00bbcdcc', '00bbcdcf']]`
  - `FALL_THROUGH` [`00bbcdcc`](#insn-00bbcdcc) → [`00bbcdd0`](#insn-00bbcdd0)
- ブロック [`00bbcdd0`](#insn-00bbcdd0) 範囲 `[['00bbcdd0', '00bbcde7']]`
- ブロック [`00bbcde8`](#insn-00bbcde8) 範囲 `[['00bbcde8', '00bbcdef']]`

## 命令位置別の参照

- [`00bbccc0`](#insn-00bbccc0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbccc4`](#insn-00bbccc4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbccc8`](#insn-00bbccc8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcccc`](#insn-00bbcccc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbccd0`](#insn-00bbccd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbccf4`](#insn-00bbccf4) → [`00bbcd34`](#insn-00bbcd34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbccf8`](#insn-00bbccf8) → [`00bbcd14`](#insn-00bbcd14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd04`](#insn-00bbcd04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd14`](#insn-00bbcd14) → [`00bbcde8`](#insn-00bbcde8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd20`](#insn-00bbcd20) → [`00bbcda0`](#insn-00bbcda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd30`](#insn-00bbcd30) → [`00bbcda4`](#insn-00bbcda4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd50`](#insn-00bbcd50) → [`00bbcd64`](#insn-00bbcd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd60`](#insn-00bbcd60) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd68`](#insn-00bbcd68) → [`00bbcd98`](#insn-00bbcd98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd78`](#insn-00bbcd78) → [`00bbcd90`](#insn-00bbcd90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd88`](#insn-00bbcd88) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd94`](#insn-00bbcd94) → [`00bbcdd0`](#insn-00bbcdd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcd9c`](#insn-00bbcd9c) → [`00bbcdcc`](#insn-00bbcdcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcda8`](#insn-00bbcda8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdc4`](#insn-00bbcdc4) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdd0`](#insn-00bbcdd0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdd4`](#insn-00bbcdd4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdd8`](#insn-00bbcdd8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcddc`](#insn-00bbcddc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdec`](#insn-00bbcdec) → [`00c5f960`](../00c5f/00c5f960.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f960` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbccc0`](#insn-00bbccc0)

~~~json
{
  "source": "00bbccc0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbccc4`](#insn-00bbccc4)

~~~json
{
  "source": "00bbccc4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbccc8`](#insn-00bbccc8)

~~~json
{
  "source": "00bbccc8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcccc`](#insn-00bbcccc)

~~~json
{
  "source": "00bbcccc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbccd0`](#insn-00bbccd0)

~~~json
{
  "source": "00bbccd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbccf4`](#insn-00bbccf4)

~~~json
{
  "source": "00bbccf4",
  "target": "00bbcd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbccf8`](#insn-00bbccf8)

~~~json
{
  "source": "00bbccf8",
  "target": "00bbcd14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd04`](#insn-00bbcd04)

~~~json
{
  "source": "00bbcd04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcd14`](#insn-00bbcd14)

~~~json
{
  "source": "00bbcd14",
  "target": "00bbcde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd20`](#insn-00bbcd20)

~~~json
{
  "source": "00bbcd20",
  "target": "00bbcda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd30`](#insn-00bbcd30)

~~~json
{
  "source": "00bbcd30",
  "target": "00bbcda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd50`](#insn-00bbcd50)

~~~json
{
  "source": "00bbcd50",
  "target": "00bbcd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd60`](#insn-00bbcd60)

~~~json
{
  "source": "00bbcd60",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcd68`](#insn-00bbcd68)

~~~json
{
  "source": "00bbcd68",
  "target": "00bbcd98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd78`](#insn-00bbcd78)

~~~json
{
  "source": "00bbcd78",
  "target": "00bbcd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd88`](#insn-00bbcd88)

~~~json
{
  "source": "00bbcd88",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcd94`](#insn-00bbcd94)

~~~json
{
  "source": "00bbcd94",
  "target": "00bbcdd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcd9c`](#insn-00bbcd9c)

~~~json
{
  "source": "00bbcd9c",
  "target": "00bbcdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcda8`](#insn-00bbcda8)

~~~json
{
  "source": "00bbcda8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcdc4`](#insn-00bbcdc4)

~~~json
{
  "source": "00bbcdc4",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcdd0`](#insn-00bbcdd0)

~~~json
{
  "source": "00bbcdd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcdd4`](#insn-00bbcdd4)

~~~json
{
  "source": "00bbcdd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcdd8`](#insn-00bbcdd8)

~~~json
{
  "source": "00bbcdd8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcddc`](#insn-00bbcddc)

~~~json
{
  "source": "00bbcddc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcdec`](#insn-00bbcdec)

~~~json
{
  "source": "00bbcdec",
  "target": "00c5f960",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bbd6ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb9db0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9db0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-129894cf7a1a03cea4186ad06e369804)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbd6ec",
  "name": "_ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE10push_frontERKS4_",
  "size": 320,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fc9168ab92014f0f3e04982f88b65c7d07eb4e700dcec15d8ae407a67c68583a",
  "source_text_sha256": "fc9168ab92014f0f3e04982f88b65c7d07eb4e700dcec15d8ae407a67c68583a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbd6ec",
        "00bbd82b"
      ]
    ],
    "bytes_sha256": "bcc7e11c96401f3bbd75098aa1269209e77bb328b58d9b47a6f26387ae34e7e3",
    "instruction_count": 80,
    "instruction_bytes": 320,
    "body_bytes": 320,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c620e0](../00c62/00c620e0.md)

## 呼び出し先

- [00b44f10](../00b44/00b44f10.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb90](../00c5c/00c5cb90.md)

## 関連文字列（未確認候補）

~~~text
"allocator<T>::allocate(size_t n) 'n' exceeds maximum supported size"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2717 bytes

~~~c

void _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE10push_frontERKS4_
               (long *param_1,undefined8 *param_2)

{
  long lVar1;
  ulong uVar2;
  size_t __n;
  long lVar3;
  ulong uVar4;
  undefined8 *puVar5;
  long lVar6;
  undefined8 *__ptr;
  undefined8 *__dest;
  
                    /* catch() { ... } // from try @ 00bbd484 with catch @ 00bbd6fc */
                    /* catch() { ... } // from try @ 00bbd050 with catch @ 00bbd700 */
  __ptr = (undefined8 *)param_1[1];
  __dest = __ptr;
  if (__ptr == (undefined8 *)*param_1) {
                    /* catch() { ... } // from try @ 00bbd2b8 with catch @ 00bbd71c */
    uVar2 = param_1[2];
    uVar4 = param_1[3];
                    /* catch() { ... } // from try @ 00bbd078 with catch @ 00bbd720 */
                    /* catch() { ... } // from try @ 00bbd1c4 with catch @ 00bbd724 */
    if (uVar2 < uVar4) {
                    /* catch() { ... } // from try @ 00bbd3f0 with catch @ 00bbd728 */
                    /* catch() { ... } // from try @ 00bbd680 with catch @ 00bbd72c */
      lVar3 = (long)(uVar4 - uVar2) >> 3;
                    /* catch() { ... } // from try @ 00bbd204 with catch @ 00bbd730 */
      lVar1 = lVar3 + 2;
      if (-1 < lVar3 + 1) {
        lVar1 = lVar3 + 1;
      }
      __n = uVar2 - (long)__ptr;
      __dest = (undefined8 *)(uVar2 + (lVar1 >> 1) * 8);
      if (__n != 0) {
        __dest = (undefined8 *)((long)__dest - __n);
        memmove(__dest,__ptr,__n);
      }
      param_1[1] = (long)__dest;
      param_1[2] = param_1[2] + (lVar1 >> 1) * 8;
    }
    else {
      lVar1 = uVar4 - *param_1;
      uVar4 = lVar1 >> 2;
      if (lVar1 == 0) {
        uVar4 = 1;
      }
      if (uVar4 >> 0x3d != 0) {
                    /* WARNING: Subroutine does not return */
        FUN_00b44f10("allocator<T>::allocate(size_t n) \'n\' exceeds maximum supported size");
      }
      lVar3 = _Znwm(uVar4 * 8);
      __dest = (undefined8 *)(lVar3 + (uVar4 + 3 >> 2) * 8);
      lVar1 = uVar2 - (long)__ptr;
      puVar5 = __dest;
      if (lVar1 != 0) {
        lVar6 = (lVar1 >> 3) << 3;
        do {
          lVar6 = lVar6 + -8;
          *puVar5 = *__ptr;
          puVar5 = puVar5 + 1;
          __ptr = __ptr + 1;
        } while (lVar6 != 0);
        __ptr = (undefined8 *)*param_1;
        puVar5 = (undefined8 *)((long)__dest + lVar1);
      }
      *param_1 = lVar3;
      param_1[1] = (long)__dest;
      param_1[2] = (long)puVar5;
      param_1[3] = lVar3 + uVar4 * 8;
      if (__ptr != (undefined8 *)0x0) {
        _ZdlPv(__ptr);
        __dest = (undefined8 *)param_1[1];
      }
    }
  }
  __dest[-1] = *param_2;
  param_1[1] = param_1[1] + -8;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbd6ec"></a> `00bbd6ec` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bbd6f0"></a> `00bbd6f0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6f4"></a> `00bbd6f4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd6f8"></a> `00bbd6f8` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd6fc"></a> `00bbd6fc` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bbd700"></a> `00bbd700` | `08 54 40 a9` | ldp x8,x21,[x0] | `FALL_THROUGH`
<a id="insn-00bbd704"></a> `00bbd704` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbd708"></a> `00bbd708` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbd70c"></a> `00bbd70c` | `bf 02 08 eb` | cmp x21,x8 | `FALL_THROUGH`
<a id="insn-00bbd710"></a> `00bbd710` | `60 00 00 54` | b.eq 0x00bbd71c | `CONDITIONAL_JUMP`
<a id="insn-00bbd714"></a> `00bbd714` | `f6 03 15 aa` | mov x22,x21 | `FALL_THROUGH`
<a id="insn-00bbd718"></a> `00bbd718` | `38 00 00 14` | b 0x00bbd7f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd71c"></a> `00bbd71c` | `78 26 41 a9` | ldp x24,x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd720"></a> `00bbd720` | `1f 03 09 eb` | cmp x24,x9 | `FALL_THROUGH`
<a id="insn-00bbd724"></a> `00bbd724` | `62 02 00 54` | b.cs 0x00bbd770 | `CONDITIONAL_JUMP`
<a id="insn-00bbd728"></a> `00bbd728` | `28 01 18 cb` | sub x8,x9,x24 | `FALL_THROUGH`
<a id="insn-00bbd72c"></a> `00bbd72c` | `08 fd 43 93` | asr x8,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd730"></a> `00bbd730` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd734"></a> `00bbd734` | `0a 09 00 91` | add x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd738"></a> `00bbd738` | `3f 01 00 f1` | cmp x9,#0x0 | `FALL_THROUGH`
<a id="insn-00bbd73c"></a> `00bbd73c` | `48 b5 88 9a` | csinc x8,x10,x8,lt | `FALL_THROUGH`
<a id="insn-00bbd740"></a> `00bbd740` | `17 fd 41 93` | asr x23,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd744"></a> `00bbd744` | `02 03 15 eb` | subs x2,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd748"></a> `00bbd748` | `16 0f 17 8b` | add x22,x24,x23, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd74c"></a> `00bbd74c` | `a0 00 00 54` | b.eq 0x00bbd760 | `CONDITIONAL_JUMP`
<a id="insn-00bbd750"></a> `00bbd750` | `d6 02 02 cb` | sub x22,x22,x2 | `FALL_THROUGH`
<a id="insn-00bbd754"></a> `00bbd754` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd758"></a> `00bbd758` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbd75c"></a> `00bbd75c` | `0d 7d 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd760"></a> `00bbd760` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd764"></a> `00bbd764` | `08 0d 17 8b` | add x8,x8,x23, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd768"></a> `00bbd768` | `76 a2 00 a9` | stp x22,x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd76c"></a> `00bbd76c` | `23 00 00 14` | b 0x00bbd7f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd770"></a> `00bbd770` | `28 01 08 eb` | subs x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00bbd774"></a> `00bbd774` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd778"></a> `00bbd778` | `08 15 9f 9a` | csinc x8,x8,xzr,ne | `FALL_THROUGH`
<a id="insn-00bbd77c"></a> `00bbd77c` | `09 fd 7d d3` | lsr x9,x8,#0x3d | `FALL_THROUGH`
<a id="insn-00bbd780"></a> `00bbd780` | `09 05 00 b5` | cbnz x9,0x00bbd820 | `CONDITIONAL_JUMP`
<a id="insn-00bbd784"></a> `00bbd784` | `17 f1 7d d3` | lsl x23,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd788"></a> `00bbd788` | `09 0d 00 91` | add x9,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd78c"></a> `00bbd78c` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd790"></a> `00bbd790` | `36 fd 42 d3` | lsr x22,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd794"></a> `00bbd794` | `d3 7c 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd798"></a> `00bbd798` | `16 0c 16 8b` | add x22,x0,x22, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd79c"></a> `00bbd79c` | `09 03 15 eb` | subs x9,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd7a0"></a> `00bbd7a0` | `08 00 17 8b` | add x8,x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd7a4"></a> `00bbd7a4` | `c0 01 00 54` | b.eq 0x00bbd7dc | `CONDITIONAL_JUMP`
<a id="insn-00bbd7a8"></a> `00bbd7a8` | `2a fd 43 93` | asr x10,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd7ac"></a> `00bbd7ac` | `c9 02 09 8b` | add x9,x22,x9 | `FALL_THROUGH`
<a id="insn-00bbd7b0"></a> `00bbd7b0` | `4a f1 7d d3` | lsl x10,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd7b4"></a> `00bbd7b4` | `cb 22 00 91` | add x11,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd7b8"></a> `00bbd7b8` | `ec 03 16 aa` | mov x12,x22 | `FALL_THROUGH`
<a id="insn-00bbd7bc"></a> `00bbd7bc` | `ad 86 40 f8` | ldr x13,[x21], #0x8 | `FALL_THROUGH`
<a id="insn-00bbd7c0"></a> `00bbd7c0` | `4a 21 00 f1` | subs x10,x10,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd7c4"></a> `00bbd7c4` | `8d 01 00 f9` | str x13,[x12] | `FALL_THROUGH`
<a id="insn-00bbd7c8"></a> `00bbd7c8` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00bbd7cc"></a> `00bbd7cc` | `6b 21 00 91` | add x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd7d0"></a> `00bbd7d0` | `61 ff ff 54` | b.ne 0x00bbd7bc | `CONDITIONAL_JUMP`
<a id="insn-00bbd7d4"></a> `00bbd7d4` | `75 02 40 f9` | ldr x21,[x19] | `FALL_THROUGH`
<a id="insn-00bbd7d8"></a> `00bbd7d8` | `02 00 00 14` | b 0x00bbd7e0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd7dc"></a> `00bbd7dc` | `e9 03 16 aa` | mov x9,x22 | `FALL_THROUGH`
<a id="insn-00bbd7e0"></a> `00bbd7e0` | `60 5a 00 a9` | stp x0,x22,[x19] | `FALL_THROUGH`
<a id="insn-00bbd7e4"></a> `00bbd7e4` | `69 22 01 a9` | stp x9,x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd7e8"></a> `00bbd7e8` | `95 00 00 b4` | cbz x21,0x00bbd7f8 | `CONDITIONAL_JUMP`
<a id="insn-00bbd7ec"></a> `00bbd7ec` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbd7f0"></a> `00bbd7f0` | `c4 7c 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd7f4"></a> `00bbd7f4` | `76 06 40 f9` | ldr x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd7f8"></a> `00bbd7f8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bbd7fc"></a> `00bbd7fc` | `c8 82 1f f8` | stur x8,[x22, #-0x8] | `FALL_THROUGH`
<a id="insn-00bbd800"></a> `00bbd800` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd804"></a> `00bbd804` | `08 21 00 d1` | sub x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd808"></a> `00bbd808` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd80c"></a> `00bbd80c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd810"></a> `00bbd810` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd814"></a> `00bbd814` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd818"></a> `00bbd818` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bbd81c"></a> `00bbd81c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd820"></a> `00bbd820` | `60 b7 ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bbd824"></a> `00bbd824` | `00 2c 0d 91` | add x0,x0,#0x34b | `FALL_THROUGH`
<a id="insn-00bbd828"></a> `00bbd828` | `ba 1d fe 97` | bl 0x00b44f10 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbd6ec`](#insn-00bbd6ec) 範囲 `[['00bbd6ec', '00bbd6fb']]`
  - `FALL_THROUGH` [`00bbd6f8`](#insn-00bbd6f8) → [`00bbd6fc`](#insn-00bbd6fc)
- ブロック [`00bbd6fc`](#insn-00bbd6fc) 範囲 `[['00bbd6fc', '00bbd6ff']]`
  - `FALL_THROUGH` [`00bbd6fc`](#insn-00bbd6fc) → [`00bbd700`](#insn-00bbd700)
- ブロック [`00bbd700`](#insn-00bbd700) 範囲 `[['00bbd700', '00bbd713']]`
  - `CONDITIONAL_JUMP` [`00bbd710`](#insn-00bbd710) → [`00bbd71c`](#insn-00bbd71c)
  - `FALL_THROUGH` [`00bbd710`](#insn-00bbd710) → [`00bbd714`](#insn-00bbd714)
- ブロック [`00bbd714`](#insn-00bbd714) 範囲 `[['00bbd714', '00bbd71b']]`
  - `UNCONDITIONAL_JUMP` [`00bbd718`](#insn-00bbd718) → [`00bbd7f8`](#insn-00bbd7f8)
- ブロック [`00bbd71c`](#insn-00bbd71c) 範囲 `[['00bbd71c', '00bbd71f']]`
  - `FALL_THROUGH` [`00bbd71c`](#insn-00bbd71c) → [`00bbd720`](#insn-00bbd720)
- ブロック [`00bbd720`](#insn-00bbd720) 範囲 `[['00bbd720', '00bbd723']]`
  - `FALL_THROUGH` [`00bbd720`](#insn-00bbd720) → [`00bbd724`](#insn-00bbd724)
- ブロック [`00bbd724`](#insn-00bbd724) 範囲 `[['00bbd724', '00bbd727']]`
  - `CONDITIONAL_JUMP` [`00bbd724`](#insn-00bbd724) → [`00bbd770`](#insn-00bbd770)
  - `FALL_THROUGH` [`00bbd724`](#insn-00bbd724) → [`00bbd728`](#insn-00bbd728)
- ブロック [`00bbd728`](#insn-00bbd728) 範囲 `[['00bbd728', '00bbd72b']]`
  - `FALL_THROUGH` [`00bbd728`](#insn-00bbd728) → [`00bbd72c`](#insn-00bbd72c)
- ブロック [`00bbd72c`](#insn-00bbd72c) 範囲 `[['00bbd72c', '00bbd72f']]`
  - `FALL_THROUGH` [`00bbd72c`](#insn-00bbd72c) → [`00bbd730`](#insn-00bbd730)
- ブロック [`00bbd730`](#insn-00bbd730) 範囲 `[['00bbd730', '00bbd74f']]`
  - `CONDITIONAL_JUMP` [`00bbd74c`](#insn-00bbd74c) → [`00bbd760`](#insn-00bbd760)
  - `FALL_THROUGH` [`00bbd74c`](#insn-00bbd74c) → [`00bbd750`](#insn-00bbd750)
- ブロック [`00bbd750`](#insn-00bbd750) 範囲 `[['00bbd750', '00bbd75f']]`
  - `FALL_THROUGH` [`00bbd75c`](#insn-00bbd75c) → [`00bbd760`](#insn-00bbd760)
- ブロック [`00bbd760`](#insn-00bbd760) 範囲 `[['00bbd760', '00bbd76f']]`
  - `UNCONDITIONAL_JUMP` [`00bbd76c`](#insn-00bbd76c) → [`00bbd7f8`](#insn-00bbd7f8)
- ブロック [`00bbd770`](#insn-00bbd770) 範囲 `[['00bbd770', '00bbd783']]`
  - `CONDITIONAL_JUMP` [`00bbd780`](#insn-00bbd780) → [`00bbd820`](#insn-00bbd820)
  - `FALL_THROUGH` [`00bbd780`](#insn-00bbd780) → [`00bbd784`](#insn-00bbd784)
- ブロック [`00bbd784`](#insn-00bbd784) 範囲 `[['00bbd784', '00bbd7a7']]`
  - `CONDITIONAL_JUMP` [`00bbd7a4`](#insn-00bbd7a4) → [`00bbd7dc`](#insn-00bbd7dc)
  - `FALL_THROUGH` [`00bbd7a4`](#insn-00bbd7a4) → [`00bbd7a8`](#insn-00bbd7a8)
- ブロック [`00bbd7a8`](#insn-00bbd7a8) 範囲 `[['00bbd7a8', '00bbd7bb']]`
  - `FALL_THROUGH` [`00bbd7b8`](#insn-00bbd7b8) → [`00bbd7bc`](#insn-00bbd7bc)
- ブロック [`00bbd7bc`](#insn-00bbd7bc) 範囲 `[['00bbd7bc', '00bbd7d3']]`
  - `CONDITIONAL_JUMP` [`00bbd7d0`](#insn-00bbd7d0) → [`00bbd7bc`](#insn-00bbd7bc)
  - `FALL_THROUGH` [`00bbd7d0`](#insn-00bbd7d0) → [`00bbd7d4`](#insn-00bbd7d4)
- ブロック [`00bbd7d4`](#insn-00bbd7d4) 範囲 `[['00bbd7d4', '00bbd7db']]`
  - `UNCONDITIONAL_JUMP` [`00bbd7d8`](#insn-00bbd7d8) → [`00bbd7e0`](#insn-00bbd7e0)
- ブロック [`00bbd7dc`](#insn-00bbd7dc) 範囲 `[['00bbd7dc', '00bbd7df']]`
  - `FALL_THROUGH` [`00bbd7dc`](#insn-00bbd7dc) → [`00bbd7e0`](#insn-00bbd7e0)
- ブロック [`00bbd7e0`](#insn-00bbd7e0) 範囲 `[['00bbd7e0', '00bbd7eb']]`
  - `CONDITIONAL_JUMP` [`00bbd7e8`](#insn-00bbd7e8) → [`00bbd7f8`](#insn-00bbd7f8)
  - `FALL_THROUGH` [`00bbd7e8`](#insn-00bbd7e8) → [`00bbd7ec`](#insn-00bbd7ec)
- ブロック [`00bbd7ec`](#insn-00bbd7ec) 範囲 `[['00bbd7ec', '00bbd7f7']]`
  - `FALL_THROUGH` [`00bbd7f4`](#insn-00bbd7f4) → [`00bbd7f8`](#insn-00bbd7f8)
- ブロック [`00bbd7f8`](#insn-00bbd7f8) 範囲 `[['00bbd7f8', '00bbd81f']]`
- ブロック [`00bbd820`](#insn-00bbd820) 範囲 `[['00bbd820', '00bbd82b']]`

## 命令位置別の参照

- [`00bbd6ec`](#insn-00bbd6ec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6f0`](#insn-00bbd6f0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6f4`](#insn-00bbd6f4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6f8`](#insn-00bbd6f8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd710`](#insn-00bbd710) → [`00bbd71c`](#insn-00bbd71c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd718`](#insn-00bbd718) → [`00bbd7f8`](#insn-00bbd7f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd724`](#insn-00bbd724) → [`00bbd770`](#insn-00bbd770) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd74c`](#insn-00bbd74c) → [`00bbd760`](#insn-00bbd760) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd75c`](#insn-00bbd75c) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bbd76c`](#insn-00bbd76c) → [`00bbd7f8`](#insn-00bbd7f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd780`](#insn-00bbd780) → [`00bbd820`](#insn-00bbd820) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd794`](#insn-00bbd794) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7a4`](#insn-00bbd7a4) → [`00bbd7dc`](#insn-00bbd7dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7d0`](#insn-00bbd7d0) → [`00bbd7bc`](#insn-00bbd7bc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7d8`](#insn-00bbd7d8) → [`00bbd7e0`](#insn-00bbd7e0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7e8`](#insn-00bbd7e8) → [`00bbd7f8`](#insn-00bbd7f8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd7f0`](#insn-00bbd7f0) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbd80c`](#insn-00bbd80c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd810`](#insn-00bbd810) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd814`](#insn-00bbd814) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd824`](#insn-00bbd824) → `002a934b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd828`](#insn-00bbd828) → [`00b44f10`](../00b44/00b44f10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b44f10` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbd6ec`](#insn-00bbd6ec)

~~~json
{
  "source": "00bbd6ec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6f0`](#insn-00bbd6f0)

~~~json
{
  "source": "00bbd6f0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6f4`](#insn-00bbd6f4)

~~~json
{
  "source": "00bbd6f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6f8`](#insn-00bbd6f8)

~~~json
{
  "source": "00bbd6f8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd710`](#insn-00bbd710)

~~~json
{
  "source": "00bbd710",
  "target": "00bbd71c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd718`](#insn-00bbd718)

~~~json
{
  "source": "00bbd718",
  "target": "00bbd7f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd724`](#insn-00bbd724)

~~~json
{
  "source": "00bbd724",
  "target": "00bbd770",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd74c`](#insn-00bbd74c)

~~~json
{
  "source": "00bbd74c",
  "target": "00bbd760",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd75c`](#insn-00bbd75c)

~~~json
{
  "source": "00bbd75c",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd76c`](#insn-00bbd76c)

~~~json
{
  "source": "00bbd76c",
  "target": "00bbd7f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd780`](#insn-00bbd780)

~~~json
{
  "source": "00bbd780",
  "target": "00bbd820",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd794`](#insn-00bbd794)

~~~json
{
  "source": "00bbd794",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd7a4`](#insn-00bbd7a4)

~~~json
{
  "source": "00bbd7a4",
  "target": "00bbd7dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7d0`](#insn-00bbd7d0)

~~~json
{
  "source": "00bbd7d0",
  "target": "00bbd7bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7d8`](#insn-00bbd7d8)

~~~json
{
  "source": "00bbd7d8",
  "target": "00bbd7e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7e8`](#insn-00bbd7e8)

~~~json
{
  "source": "00bbd7e8",
  "target": "00bbd7f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd7f0`](#insn-00bbd7f0)

~~~json
{
  "source": "00bbd7f0",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd80c`](#insn-00bbd80c)

~~~json
{
  "source": "00bbd80c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd810`](#insn-00bbd810)

~~~json
{
  "source": "00bbd810",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd814`](#insn-00bbd814)

~~~json
{
  "source": "00bbd814",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd824`](#insn-00bbd824)

~~~json
{
  "source": "00bbd824",
  "target": "002a934b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a934b",
  "offset": 0,
  "size": 68,
  "datatype": "string",
  "bytes": "616c6c6f6361746f723c543e3a3a616c6c6f636174652873697a655f74206e29",
  "capture_start": "002a934b",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbd828`](#insn-00bbd828)

~~~json
{
  "source": "00bbd828",
  "target": "00b44f10",
  "target_space": "ram",
  "resolution": "function"
}
~~~

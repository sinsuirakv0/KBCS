# 00bbd5ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb9c70`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9c70.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-bd3f1884a79a68a3884e0a89812f6755)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbd5ac",
  "name": "_ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE9push_backEOS4_",
  "size": 320,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f53f31cd2d8052254bcc313f025b3be5099ab686568d349a6807a9ff75a71614",
  "source_text_sha256": "f53f31cd2d8052254bcc313f025b3be5099ab686568d349a6807a9ff75a71614",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbd5ac",
        "00bbd6eb"
      ]
    ],
    "bytes_sha256": "081d5966914e95e732c89d73622180abf52b4fabae108053414bdf338a30e23b",
    "instruction_count": 80,
    "instruction_bytes": 320,
    "body_bytes": 320,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c620f0](../00c62/00c620f0.md)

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

## 疑似コード / UTF-8 2862 bytes

~~~c

void _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE9push_backEOS4_
               (ulong *param_1,undefined8 *param_2)

{
  long lVar1;
  undefined8 *puVar2;
  size_t __n;
  ulong uVar3;
  long lVar4;
  ulong uVar5;
  undefined8 *__src;
  undefined8 *__ptr;
  undefined8 *puVar6;
  
  puVar6 = (undefined8 *)param_1[2];
  if (puVar6 == (undefined8 *)param_1[3]) {
    __ptr = (undefined8 *)*param_1;
    __src = (undefined8 *)param_1[1];
    if (__src < __ptr || (long)__src - (long)__ptr == 0) {
      lVar1 = (long)param_1[3] - (long)__ptr;
      uVar5 = lVar1 >> 2;
      if (lVar1 == 0) {
        uVar5 = 1;
      }
      if (uVar5 >> 0x3d != 0) {
                    /* catch() { ... } // from try @ 00bbcfc8 with catch @ 00bbd6e4 */
                    /* WARNING: Subroutine does not return */
        FUN_00b44f10("allocator<T>::allocate(size_t n) \'n\' exceeds maximum supported size");
      }
      uVar3 = _Znwm(uVar5 * 8);
      puVar2 = (undefined8 *)(uVar3 + (uVar5 >> 2) * 8);
      lVar1 = (long)puVar6 - (long)__src;
      puVar6 = puVar2;
      if (lVar1 != 0) {
        lVar4 = (lVar1 >> 3) << 3;
        do {
          lVar4 = lVar4 + -8;
                    /* try { // try from 00bbd680 to 00cbd69f has its CatchHandler @ 00bbd72c */
          *puVar6 = *__src;
          puVar6 = puVar6 + 1;
          __src = __src + 1;
        } while (lVar4 != 0);
        __ptr = (undefined8 *)*param_1;
        puVar6 = (undefined8 *)((long)puVar2 + lVar1);
      }
      *param_1 = uVar3;
      param_1[1] = (ulong)puVar2;
                    /* catch() { ... } // from try @ 00bbd594 with catch @ 00bbd6a0
                       try { // try from 00bbd6a0 to 00cbd763 has its CatchHandler @ 00bbcec8 */
      param_1[2] = (ulong)puVar6;
      param_1[3] = uVar3 + uVar5 * 8;
                    /* catch() { ... } // from try @ 00bbd508 with catch @ 00bbd6a4 */
      if (__ptr != (undefined8 *)0x0) {
                    /* catch() { ... } // from try @ 00bbd560 with catch @ 00bbd6a8 */
        _ZdlPv(__ptr);
        puVar6 = (undefined8 *)param_1[2];
      }
    }
    else {
      lVar4 = (long)__src - (long)__ptr >> 3;
      lVar1 = lVar4 + 2;
      if (-1 < lVar4 + 1) {
        lVar1 = lVar4 + 1;
      }
      __n = (long)puVar6 - (long)__src;
      if (__n != 0) {
        memmove(__src + -(lVar1 >> 1),__src,__n);
      }
      puVar6 = __src + -(lVar1 >> 1) + ((long)__n >> 3);
      param_1[1] = param_1[1] + (lVar1 >> 1) * -8;
      param_1[2] = (ulong)puVar6;
    }
  }
  *puVar6 = *param_2;
                    /* catch() { ... } // from try @ 00bbd550 with catch @ 00bbd6c0 */
  param_1[2] = param_1[2] + 8;
                    /* catch() { ... } // from try @ 00bbcf28 with catch @ 00bbd6d8 */
                    /* catch() { ... } // from try @ 00bbcf10 with catch @ 00bbd6dc */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbd5ac"></a> `00bbd5ac` | `f9 0f 1b f8` | str x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bbd5b0"></a> `00bbd5b0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd5b4"></a> `00bbd5b4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd5b8"></a> `00bbd5b8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd5bc"></a> `00bbd5bc` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd5c0"></a> `00bbd5c0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbd5c4"></a> `00bbd5c4` | `18 20 41 a9` | ldp x24,x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd5c8"></a> `00bbd5c8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbd5cc"></a> `00bbd5cc` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbd5d0"></a> `00bbd5d0` | `1f 03 08 eb` | cmp x24,x8 | `FALL_THROUGH`
<a id="insn-00bbd5d4"></a> `00bbd5d4` | `01 07 00 54` | b.ne 0x00bbd6b4 | `CONDITIONAL_JUMP`
<a id="insn-00bbd5d8"></a> `00bbd5d8` | `76 56 40 a9` | ldp x22,x21,[x19] | `FALL_THROUGH`
<a id="insn-00bbd5dc"></a> `00bbd5dc` | `a9 02 16 eb` | subs x9,x21,x22 | `FALL_THROUGH`
<a id="insn-00bbd5e0"></a> `00bbd5e0` | `89 02 00 54` | b.ls 0x00bbd630 | `CONDITIONAL_JUMP`
<a id="insn-00bbd5e4"></a> `00bbd5e4` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd5e8"></a> `00bbd5e8` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd5ec"></a> `00bbd5ec` | `0a 09 00 91` | add x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd5f0"></a> `00bbd5f0` | `3f 01 00 f1` | cmp x9,#0x0 | `FALL_THROUGH`
<a id="insn-00bbd5f4"></a> `00bbd5f4` | `48 b5 88 9a` | csinc x8,x10,x8,lt | `FALL_THROUGH`
<a id="insn-00bbd5f8"></a> `00bbd5f8` | `02 03 15 eb` | subs x2,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd5fc"></a> `00bbd5fc` | `08 fd 41 93` | asr x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd600"></a> `00bbd600` | `f7 03 08 cb` | neg x23,x8 | `FALL_THROUGH`
<a id="insn-00bbd604"></a> `00bbd604` | `b6 0e 08 cb` | sub x22,x21,x8, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd608"></a> `00bbd608` | `58 fc 43 93` | asr x24,x2,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd60c"></a> `00bbd60c` | `80 00 00 54` | b.eq 0x00bbd61c | `CONDITIONAL_JUMP`
<a id="insn-00bbd610"></a> `00bbd610` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd614"></a> `00bbd614` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbd618"></a> `00bbd618` | `5e 7d 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd61c"></a> `00bbd61c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd620"></a> `00bbd620` | `d8 0e 18 8b` | add x24,x22,x24, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd624"></a> `00bbd624` | `08 0d 17 8b` | add x8,x8,x23, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd628"></a> `00bbd628` | `68 e2 00 a9` | stp x8,x24,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd62c"></a> `00bbd62c` | `22 00 00 14` | b 0x00bbd6b4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd630"></a> `00bbd630` | `08 01 16 eb` | subs x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00bbd634"></a> `00bbd634` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd638"></a> `00bbd638` | `08 15 9f 9a` | csinc x8,x8,xzr,ne | `FALL_THROUGH`
<a id="insn-00bbd63c"></a> `00bbd63c` | `09 fd 7d d3` | lsr x9,x8,#0x3d | `FALL_THROUGH`
<a id="insn-00bbd640"></a> `00bbd640` | `09 05 00 b5` | cbnz x9,0x00bbd6e0 | `CONDITIONAL_JUMP`
<a id="insn-00bbd644"></a> `00bbd644` | `17 f1 7d d3` | lsl x23,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd648"></a> `00bbd648` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd64c"></a> `00bbd64c` | `19 fd 42 d3` | lsr x25,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd650"></a> `00bbd650` | `24 7d 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd654"></a> `00bbd654` | `08 0c 19 8b` | add x8,x0,x25, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd658"></a> `00bbd658` | `0a 03 15 eb` | subs x10,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd65c"></a> `00bbd65c` | `09 00 17 8b` | add x9,x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd660"></a> `00bbd660` | `c0 01 00 54` | b.eq 0x00bbd698 | `CONDITIONAL_JUMP`
<a id="insn-00bbd664"></a> `00bbd664` | `4b fd 43 93` | asr x11,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd668"></a> `00bbd668` | `18 01 0a 8b` | add x24,x8,x10 | `FALL_THROUGH`
<a id="insn-00bbd66c"></a> `00bbd66c` | `6a f1 7d d3` | lsl x10,x11,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd670"></a> `00bbd670` | `0b 21 00 91` | add x11,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd674"></a> `00bbd674` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-00bbd678"></a> `00bbd678` | `ad 86 40 f8` | ldr x13,[x21], #0x8 | `FALL_THROUGH`
<a id="insn-00bbd67c"></a> `00bbd67c` | `4a 21 00 f1` | subs x10,x10,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd680"></a> `00bbd680` | `8d 01 00 f9` | str x13,[x12] | `FALL_THROUGH`
<a id="insn-00bbd684"></a> `00bbd684` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00bbd688"></a> `00bbd688` | `6b 21 00 91` | add x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd68c"></a> `00bbd68c` | `61 ff ff 54` | b.ne 0x00bbd678 | `CONDITIONAL_JUMP`
<a id="insn-00bbd690"></a> `00bbd690` | `76 02 40 f9` | ldr x22,[x19] | `FALL_THROUGH`
<a id="insn-00bbd694"></a> `00bbd694` | `02 00 00 14` | b 0x00bbd69c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd698"></a> `00bbd698` | `f8 03 08 aa` | mov x24,x8 | `FALL_THROUGH`
<a id="insn-00bbd69c"></a> `00bbd69c` | `60 22 00 a9` | stp x0,x8,[x19] | `FALL_THROUGH`
<a id="insn-00bbd6a0"></a> `00bbd6a0` | `78 26 01 a9` | stp x24,x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6a4"></a> `00bbd6a4` | `96 00 00 b4` | cbz x22,0x00bbd6b4 | `CONDITIONAL_JUMP`
<a id="insn-00bbd6a8"></a> `00bbd6a8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd6ac"></a> `00bbd6ac` | `15 7d 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd6b0"></a> `00bbd6b0` | `78 0a 40 f9` | ldr x24,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6b4"></a> `00bbd6b4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bbd6b8"></a> `00bbd6b8` | `08 03 00 f9` | str x8,[x24] | `FALL_THROUGH`
<a id="insn-00bbd6bc"></a> `00bbd6bc` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6c0"></a> `00bbd6c0` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd6c4"></a> `00bbd6c4` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6c8"></a> `00bbd6c8` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd6cc"></a> `00bbd6cc` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd6d0"></a> `00bbd6d0` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd6d4"></a> `00bbd6d4` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd6d8"></a> `00bbd6d8` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bbd6dc"></a> `00bbd6dc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd6e0"></a> `00bbd6e0` | `60 b7 ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bbd6e4"></a> `00bbd6e4` | `00 2c 0d 91` | add x0,x0,#0x34b | `FALL_THROUGH`
<a id="insn-00bbd6e8"></a> `00bbd6e8` | `0a 1e fe 97` | bl 0x00b44f10 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbd5ac`](#insn-00bbd5ac) 範囲 `[['00bbd5ac', '00bbd5d7']]`
  - `CONDITIONAL_JUMP` [`00bbd5d4`](#insn-00bbd5d4) → [`00bbd6b4`](#insn-00bbd6b4)
  - `FALL_THROUGH` [`00bbd5d4`](#insn-00bbd5d4) → [`00bbd5d8`](#insn-00bbd5d8)
- ブロック [`00bbd5d8`](#insn-00bbd5d8) 範囲 `[['00bbd5d8', '00bbd5e3']]`
  - `CONDITIONAL_JUMP` [`00bbd5e0`](#insn-00bbd5e0) → [`00bbd630`](#insn-00bbd630)
  - `FALL_THROUGH` [`00bbd5e0`](#insn-00bbd5e0) → [`00bbd5e4`](#insn-00bbd5e4)
- ブロック [`00bbd5e4`](#insn-00bbd5e4) 範囲 `[['00bbd5e4', '00bbd60f']]`
  - `CONDITIONAL_JUMP` [`00bbd60c`](#insn-00bbd60c) → [`00bbd61c`](#insn-00bbd61c)
  - `FALL_THROUGH` [`00bbd60c`](#insn-00bbd60c) → [`00bbd610`](#insn-00bbd610)
- ブロック [`00bbd610`](#insn-00bbd610) 範囲 `[['00bbd610', '00bbd61b']]`
  - `FALL_THROUGH` [`00bbd618`](#insn-00bbd618) → [`00bbd61c`](#insn-00bbd61c)
- ブロック [`00bbd61c`](#insn-00bbd61c) 範囲 `[['00bbd61c', '00bbd62f']]`
  - `UNCONDITIONAL_JUMP` [`00bbd62c`](#insn-00bbd62c) → [`00bbd6b4`](#insn-00bbd6b4)
- ブロック [`00bbd630`](#insn-00bbd630) 範囲 `[['00bbd630', '00bbd643']]`
  - `CONDITIONAL_JUMP` [`00bbd640`](#insn-00bbd640) → [`00bbd6e0`](#insn-00bbd6e0)
  - `FALL_THROUGH` [`00bbd640`](#insn-00bbd640) → [`00bbd644`](#insn-00bbd644)
- ブロック [`00bbd644`](#insn-00bbd644) 範囲 `[['00bbd644', '00bbd663']]`
  - `CONDITIONAL_JUMP` [`00bbd660`](#insn-00bbd660) → [`00bbd698`](#insn-00bbd698)
  - `FALL_THROUGH` [`00bbd660`](#insn-00bbd660) → [`00bbd664`](#insn-00bbd664)
- ブロック [`00bbd664`](#insn-00bbd664) 範囲 `[['00bbd664', '00bbd677']]`
  - `FALL_THROUGH` [`00bbd674`](#insn-00bbd674) → [`00bbd678`](#insn-00bbd678)
- ブロック [`00bbd678`](#insn-00bbd678) 範囲 `[['00bbd678', '00bbd67f']]`
  - `FALL_THROUGH` [`00bbd67c`](#insn-00bbd67c) → [`00bbd680`](#insn-00bbd680)
- ブロック [`00bbd680`](#insn-00bbd680) 範囲 `[['00bbd680', '00bbd68f']]`
  - `CONDITIONAL_JUMP` [`00bbd68c`](#insn-00bbd68c) → [`00bbd678`](#insn-00bbd678)
  - `FALL_THROUGH` [`00bbd68c`](#insn-00bbd68c) → [`00bbd690`](#insn-00bbd690)
- ブロック [`00bbd690`](#insn-00bbd690) 範囲 `[['00bbd690', '00bbd697']]`
  - `UNCONDITIONAL_JUMP` [`00bbd694`](#insn-00bbd694) → [`00bbd69c`](#insn-00bbd69c)
- ブロック [`00bbd698`](#insn-00bbd698) 範囲 `[['00bbd698', '00bbd69b']]`
  - `FALL_THROUGH` [`00bbd698`](#insn-00bbd698) → [`00bbd69c`](#insn-00bbd69c)
- ブロック [`00bbd69c`](#insn-00bbd69c) 範囲 `[['00bbd69c', '00bbd69f']]`
  - `FALL_THROUGH` [`00bbd69c`](#insn-00bbd69c) → [`00bbd6a0`](#insn-00bbd6a0)
- ブロック [`00bbd6a0`](#insn-00bbd6a0) 範囲 `[['00bbd6a0', '00bbd6a3']]`
  - `FALL_THROUGH` [`00bbd6a0`](#insn-00bbd6a0) → [`00bbd6a4`](#insn-00bbd6a4)
- ブロック [`00bbd6a4`](#insn-00bbd6a4) 範囲 `[['00bbd6a4', '00bbd6a7']]`
  - `CONDITIONAL_JUMP` [`00bbd6a4`](#insn-00bbd6a4) → [`00bbd6b4`](#insn-00bbd6b4)
  - `FALL_THROUGH` [`00bbd6a4`](#insn-00bbd6a4) → [`00bbd6a8`](#insn-00bbd6a8)
- ブロック [`00bbd6a8`](#insn-00bbd6a8) 範囲 `[['00bbd6a8', '00bbd6b3']]`
  - `FALL_THROUGH` [`00bbd6b0`](#insn-00bbd6b0) → [`00bbd6b4`](#insn-00bbd6b4)
- ブロック [`00bbd6b4`](#insn-00bbd6b4) 範囲 `[['00bbd6b4', '00bbd6bf']]`
  - `FALL_THROUGH` [`00bbd6bc`](#insn-00bbd6bc) → [`00bbd6c0`](#insn-00bbd6c0)
- ブロック [`00bbd6c0`](#insn-00bbd6c0) 範囲 `[['00bbd6c0', '00bbd6d7']]`
  - `FALL_THROUGH` [`00bbd6d4`](#insn-00bbd6d4) → [`00bbd6d8`](#insn-00bbd6d8)
- ブロック [`00bbd6d8`](#insn-00bbd6d8) 範囲 `[['00bbd6d8', '00bbd6db']]`
  - `FALL_THROUGH` [`00bbd6d8`](#insn-00bbd6d8) → [`00bbd6dc`](#insn-00bbd6dc)
- ブロック [`00bbd6dc`](#insn-00bbd6dc) 範囲 `[['00bbd6dc', '00bbd6df']]`
- ブロック [`00bbd6e0`](#insn-00bbd6e0) 範囲 `[['00bbd6e0', '00bbd6e3']]`
  - `FALL_THROUGH` [`00bbd6e0`](#insn-00bbd6e0) → [`00bbd6e4`](#insn-00bbd6e4)
- ブロック [`00bbd6e4`](#insn-00bbd6e4) 範囲 `[['00bbd6e4', '00bbd6eb']]`

## 命令位置別の参照

- [`00bbd5ac`](#insn-00bbd5ac) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5b0`](#insn-00bbd5b0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5b4`](#insn-00bbd5b4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5b8`](#insn-00bbd5b8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5bc`](#insn-00bbd5bc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5d4`](#insn-00bbd5d4) → [`00bbd6b4`](#insn-00bbd6b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd5e0`](#insn-00bbd5e0) → [`00bbd630`](#insn-00bbd630) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd60c`](#insn-00bbd60c) → [`00bbd61c`](#insn-00bbd61c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd618`](#insn-00bbd618) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bbd62c`](#insn-00bbd62c) → [`00bbd6b4`](#insn-00bbd6b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd640`](#insn-00bbd640) → [`00bbd6e0`](#insn-00bbd6e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd650`](#insn-00bbd650) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd660`](#insn-00bbd660) → [`00bbd698`](#insn-00bbd698) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd68c`](#insn-00bbd68c) → [`00bbd678`](#insn-00bbd678) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd694`](#insn-00bbd694) → [`00bbd69c`](#insn-00bbd69c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6a4`](#insn-00bbd6a4) → [`00bbd6b4`](#insn-00bbd6b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6ac`](#insn-00bbd6ac) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6c8`](#insn-00bbd6c8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6cc`](#insn-00bbd6cc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6d0`](#insn-00bbd6d0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6d4`](#insn-00bbd6d4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd6e4`](#insn-00bbd6e4) → `002a934b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd6e8`](#insn-00bbd6e8) → [`00b44f10`](../00b44/00b44f10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b44f10` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbd5ac`](#insn-00bbd5ac)

~~~json
{
  "source": "00bbd5ac",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5b0`](#insn-00bbd5b0)

~~~json
{
  "source": "00bbd5b0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5b4`](#insn-00bbd5b4)

~~~json
{
  "source": "00bbd5b4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5b8`](#insn-00bbd5b8)

~~~json
{
  "source": "00bbd5b8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5bc`](#insn-00bbd5bc)

~~~json
{
  "source": "00bbd5bc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5d4`](#insn-00bbd5d4)

~~~json
{
  "source": "00bbd5d4",
  "target": "00bbd6b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd5e0`](#insn-00bbd5e0)

~~~json
{
  "source": "00bbd5e0",
  "target": "00bbd630",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd60c`](#insn-00bbd60c)

~~~json
{
  "source": "00bbd60c",
  "target": "00bbd61c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd618`](#insn-00bbd618)

~~~json
{
  "source": "00bbd618",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd62c`](#insn-00bbd62c)

~~~json
{
  "source": "00bbd62c",
  "target": "00bbd6b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd640`](#insn-00bbd640)

~~~json
{
  "source": "00bbd640",
  "target": "00bbd6e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd650`](#insn-00bbd650)

~~~json
{
  "source": "00bbd650",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd660`](#insn-00bbd660)

~~~json
{
  "source": "00bbd660",
  "target": "00bbd698",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd68c`](#insn-00bbd68c)

~~~json
{
  "source": "00bbd68c",
  "target": "00bbd678",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd694`](#insn-00bbd694)

~~~json
{
  "source": "00bbd694",
  "target": "00bbd69c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6a4`](#insn-00bbd6a4)

~~~json
{
  "source": "00bbd6a4",
  "target": "00bbd6b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6ac`](#insn-00bbd6ac)

~~~json
{
  "source": "00bbd6ac",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd6c8`](#insn-00bbd6c8)

~~~json
{
  "source": "00bbd6c8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6cc`](#insn-00bbd6cc)

~~~json
{
  "source": "00bbd6cc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6d0`](#insn-00bbd6d0)

~~~json
{
  "source": "00bbd6d0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6d4`](#insn-00bbd6d4)

~~~json
{
  "source": "00bbd6d4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd6e4`](#insn-00bbd6e4)

~~~json
{
  "source": "00bbd6e4",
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
- 参照命令 [`00bbd6e8`](#insn-00bbd6e8)

~~~json
{
  "source": "00bbd6e8",
  "target": "00b44f10",
  "target_space": "ram",
  "resolution": "function"
}
~~~

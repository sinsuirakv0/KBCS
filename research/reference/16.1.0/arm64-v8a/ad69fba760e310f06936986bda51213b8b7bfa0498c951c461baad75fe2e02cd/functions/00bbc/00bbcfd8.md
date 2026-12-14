# 00bbcfd8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb969c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-709e80da1b68dc5e3254bca946ad1c7b)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbcfd8",
  "name": "_ZNSt6__ndk15dequeIN8firebase9messaging7MessageENS_9allocatorIS3_EEE19__add_back_capacityEv",
  "size": 440,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cb2f37e4f374083f4b58b8a4e7bc9a557b1920812ce5cfd1db0e6ed3174e7dec",
  "source_text_sha256": "cb2f37e4f374083f4b58b8a4e7bc9a557b1920812ce5cfd1db0e6ed3174e7dec",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbcfd8",
        "00bbd18f"
      ]
    ],
    "bytes_sha256": "b08c3a79a3dc437e40b5b5e3ea7dc8c3e009a00d7cd8d84556ba3e92d2f8ecca",
    "instruction_count": 110,
    "instruction_bytes": 440,
    "body_bytes": 440,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62100](../00c62/00c62100.md)

## 呼び出し先

- [00b44f10](../00b44/00b44f10.md)
- [00bbd1ec](../00bbd/00bbd1ec.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c620c0](../00c62/00c620c0.md)
- [00c620d0](../00c62/00c620d0.md)
- [00c620e0](../00c62/00c620e0.md)
- [00c620f0](../00c62/00c620f0.md)

## 関連文字列（未確認候補）

~~~text
"allocator<T>::allocate(size_t n) 'n' exceeds maximum supported size"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3170 bytes

~~~c

void _ZNSt6__ndk15dequeIN8firebase9messaging7MessageENS_9allocatorIS3_EEE19__add_back_capacityEv
               (long *param_1)

{
  long lVar1;
  void *__ptr;
  ulong uVar2;
  long lVar3;
  long lVar4;
  ulong uVar5;
  long lVar6;
  long lVar7;
  undefined8 local_68;
  void *local_60;
  void *pvStack_58;
  void *local_50;
  void *pvStack_48;
  long *plStack_40;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  if ((ulong)param_1[4] < 0x10) {
                    /* try { // try from 00bbd050 to 00cbd05b has its CatchHandler @ 00bbd700 */
    uVar5 = param_1[2] - param_1[1] >> 3;
    lVar4 = param_1[3] - *param_1;
    if ((ulong)(lVar4 >> 3) <= uVar5) {
      uVar2 = lVar4 >> 2;
      if (lVar4 == 0) {
        uVar2 = 1;
      }
      plStack_40 = param_1 + 3;
      pvStack_48 = (void *)0x0;
      if (uVar2 >> 0x3d != 0) {
                    /* WARNING: Subroutine does not return */
        FUN_00b44f10("allocator<T>::allocate(size_t n) \'n\' exceeds maximum supported size");
      }
      local_60 = (void *)_Znwm(uVar2 * 8);
      pvStack_58 = (void *)((long)local_60 + uVar5 * 8);
      pvStack_48 = (void *)((long)local_60 + uVar2 * 8);
      local_50 = pvStack_58;
      local_68 = _Znwm(0x1400);
      _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE9push_backEOS4_
                (&local_60,&local_68);
      lVar4 = param_1[2];
      while (lVar3 = param_1[1], lVar4 != lVar3) {
        lVar4 = lVar4 + -8;
        _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE10push_frontERKS4_
                  (&local_60,lVar4);
      }
      __ptr = (void *)*param_1;
      lVar7 = param_1[3];
      lVar6 = param_1[2];
      param_1[1] = (long)pvStack_58;
      *param_1 = (long)local_60;
      param_1[3] = (long)pvStack_48;
      param_1[2] = (long)local_50;
      local_50 = (void *)lVar6;
      if (lVar6 != lVar4) {
        local_50 = (void *)(lVar6 + ((lVar6 - lVar3) - 8U >> 3 ^ 0xffffffffffffffff) * 8);
      }
      local_60 = __ptr;
      pvStack_58 = (void *)lVar3;
      pvStack_48 = (void *)lVar7;
      if (__ptr != (void *)0x0) {
        _ZdlPv(__ptr);
      }
      goto LAB_00bbd028;
    }
    if (param_1[3] != param_1[2]) {
      local_60 = (void *)_Znwm(0x1400);
      _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageENS_9allocatorIS4_EEE9push_backEOS4_
                (param_1,&local_60);
      goto LAB_00bbd028;
    }
                    /* try { // try from 00bbd078 to 00cbd1a3 has its CatchHandler @ 00bbd720 */
    local_60 = (void *)_Znwm(0x1400);
    _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageENS_9allocatorIS4_EEE10push_frontEOS4_
              (param_1,&local_60);
    local_60 = *(void **)param_1[1];
    param_1[1] = (long)((undefined8 *)param_1[1] + 1);
  }
  else {
    param_1[4] = param_1[4] - 0x10;
    local_60 = *(void **)param_1[1];
    param_1[1] = (long)((undefined8 *)param_1[1] + 1);
  }
  FUN_00bbd1ec(param_1,&local_60);
LAB_00bbd028:
  if (*(long *)(lVar1 + 0x28) == local_38) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbcfd8"></a> `00bbcfd8` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bbcfdc"></a> `00bbcfdc` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbcfe0"></a> `00bbcfe0` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbcfe4"></a> `00bbcfe4` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbcfe8"></a> `00bbcfe8` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bbcfec"></a> `00bbcfec` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bbcff0"></a> `00bbcff0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00bbcff4"></a> `00bbcff4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbcff8"></a> `00bbcff8` | `a8 83 1d f8` | stur x8,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bbcffc"></a> `00bbcffc` | `08 10 40 f9` | ldr x8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd000"></a> `00bbd000` | `08 41 00 f1` | subs x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd004"></a> `00bbd004` | `43 02 00 54` | b.cc 0x00bbd04c | `CONDITIONAL_JUMP`
<a id="insn-00bbd008"></a> `00bbd008` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd00c"></a> `00bbd00c` | `68 12 00 f9` | str x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd010"></a> `00bbd010` | `28 85 40 f8` | ldr x8,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-00bbd014"></a> `00bbd014` | `e8 0b 00 f9` | str x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd018"></a> `00bbd018` | `69 06 00 f9` | str x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd01c"></a> `00bbd01c` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd020"></a> `00bbd020` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbd024"></a> `00bbd024` | `72 00 00 94` | bl 0x00bbd1ec | `UNCONDITIONAL_CALL`
<a id="insn-00bbd028"></a> `00bbd028` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd02c"></a> `00bbd02c` | `a9 83 5d f8` | ldur x9,[x29, #-0x28] | `FALL_THROUGH`
<a id="insn-00bbd030"></a> `00bbd030` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bbd034"></a> `00bbd034` | `61 0a 00 54` | b.ne 0x00bbd180 | `CONDITIONAL_JUMP`
<a id="insn-00bbd038"></a> `00bbd038` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bbd03c"></a> `00bbd03c` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bbd040"></a> `00bbd040` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd044"></a> `00bbd044` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bbd048"></a> `00bbd048` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd04c"></a> `00bbd04c` | `6a a2 40 a9` | ldp x10,x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd050"></a> `00bbd050` | `6b 02 40 f9` | ldr x11,[x19] | `FALL_THROUGH`
<a id="insn-00bbd054"></a> `00bbd054` | `69 0e 40 f9` | ldr x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bbd058"></a> `00bbd058` | `0a 01 0a cb` | sub x10,x8,x10 | `FALL_THROUGH`
<a id="insn-00bbd05c"></a> `00bbd05c` | `56 fd 43 93` | asr x22,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd060"></a> `00bbd060` | `2a 01 0b cb` | sub x10,x9,x11 | `FALL_THROUGH`
<a id="insn-00bbd064"></a> `00bbd064` | `df 0e 8a eb` | cmp x22,x10, ASR #0x3 | `FALL_THROUGH`
<a id="insn-00bbd068"></a> `00bbd068` | `c2 01 00 54` | b.cs 0x00bbd0a0 | `CONDITIONAL_JUMP`
<a id="insn-00bbd06c"></a> `00bbd06c` | `00 80 82 52` | mov w0,#0x1400 | `FALL_THROUGH`
<a id="insn-00bbd070"></a> `00bbd070` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bbd074"></a> `00bbd074` | `a1 07 00 54` | b.ne 0x00bbd168 | `CONDITIONAL_JUMP`
<a id="insn-00bbd078"></a> `00bbd078` | `9a 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd07c"></a> `00bbd07c` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd080"></a> `00bbd080` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd084"></a> `00bbd084` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbd088"></a> `00bbd088` | `0e 94 02 94` | bl 0x00c620c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd08c"></a> `00bbd08c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd090"></a> `00bbd090` | `09 85 40 f8` | ldr x9,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-00bbd094"></a> `00bbd094` | `e9 0b 00 f9` | str x9,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd098"></a> `00bbd098` | `68 06 00 f9` | str x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd09c"></a> `00bbd09c` | `e0 ff ff 17` | b 0x00bbd01c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd0a0"></a> `00bbd0a0` | `48 fd 42 93` | asr x8,x10,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd0a4"></a> `00bbd0a4` | `5f 01 00 f1` | cmp x10,#0x0 | `FALL_THROUGH`
<a id="insn-00bbd0a8"></a> `00bbd0a8` | `08 15 9f 9a` | csinc x8,x8,xzr,ne | `FALL_THROUGH`
<a id="insn-00bbd0ac"></a> `00bbd0ac` | `69 62 00 91` | add x9,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bbd0b0"></a> `00bbd0b0` | `0a fd 7d d3` | lsr x10,x8,#0x3d | `FALL_THROUGH`
<a id="insn-00bbd0b4"></a> `00bbd0b4` | `ff a7 02 a9` | stp xzr,x9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bbd0b8"></a> `00bbd0b8` | `6a 06 00 b5` | cbnz x10,0x00bbd184 | `CONDITIONAL_JUMP`
<a id="insn-00bbd0bc"></a> `00bbd0bc` | `14 f1 7d d3` | lsl x20,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd0c0"></a> `00bbd0c0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbd0c4"></a> `00bbd0c4` | `87 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd0c8"></a> `00bbd0c8` | `08 0c 16 8b` | add x8,x0,x22, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd0cc"></a> `00bbd0cc` | `09 00 14 8b` | add x9,x0,x20 | `FALL_THROUGH`
<a id="insn-00bbd0d0"></a> `00bbd0d0` | `e0 23 01 a9` | stp x0,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd0d4"></a> `00bbd0d4` | `e8 27 02 a9` | stp x8,x9,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd0d8"></a> `00bbd0d8` | `00 80 82 52` | mov w0,#0x1400 | `FALL_THROUGH`
<a id="insn-00bbd0dc"></a> `00bbd0dc` | `81 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd0e0"></a> `00bbd0e0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbd0e4"></a> `00bbd0e4` | `e0 07 00 f9` | str x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd0e8"></a> `00bbd0e8` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd0ec"></a> `00bbd0ec` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd0f0"></a> `00bbd0f0` | `00 94 02 94` | bl 0x00c620f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd0f4"></a> `00bbd0f4` | `74 0a 40 f9` | ldr x20,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd0f8"></a> `00bbd0f8` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd0fc"></a> `00bbd0fc` | `9f 02 08 eb` | cmp x20,x8 | `FALL_THROUGH`
<a id="insn-00bbd100"></a> `00bbd100` | `c0 00 00 54` | b.eq 0x00bbd118 | `CONDITIONAL_JUMP`
<a id="insn-00bbd104"></a> `00bbd104` | `94 22 00 d1` | sub x20,x20,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd108"></a> `00bbd108` | `e0 43 00 91` | add x0,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd10c"></a> `00bbd10c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bbd110"></a> `00bbd110` | `f4 93 02 94` | bl 0x00c620e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd114"></a> `00bbd114` | `f9 ff ff 17` | b 0x00bbd0f8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd118"></a> `00bbd118` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00bbd11c"></a> `00bbd11c` | `e0 07 c0 3d` | ldr q0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd120"></a> `00bbd120` | `e0 23 01 a9` | stp x0,x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd124"></a> `00bbd124` | `61 06 c0 3d` | ldr q1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd128"></a> `00bbd128` | `60 02 80 3d` | str q0,[x19] | `FALL_THROUGH`
<a id="insn-00bbd12c"></a> `00bbd12c` | `e0 0b c0 3d` | ldr q0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd130"></a> `00bbd130` | `29 00 66 9e` | fmov x9,d1 | `FALL_THROUGH`
<a id="insn-00bbd134"></a> `00bbd134` | `3f 01 14 eb` | cmp x9,x20 | `FALL_THROUGH`
<a id="insn-00bbd138"></a> `00bbd138` | `60 06 80 3d` | str q0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd13c"></a> `00bbd13c` | `e1 0b 80 3d` | str q1,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd140"></a> `00bbd140` | `e0 00 00 54` | b.eq 0x00bbd15c | `CONDITIONAL_JUMP`
<a id="insn-00bbd144"></a> `00bbd144` | `28 01 08 cb` | sub x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00bbd148"></a> `00bbd148` | `08 21 00 d1` | sub x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd14c"></a> `00bbd14c` | `0a 00 80 92` | mov x10,#-0x1 | `FALL_THROUGH`
<a id="insn-00bbd150"></a> `00bbd150` | `48 0d 48 ca` | eor x8,x10,x8, LSR #0x3 | `FALL_THROUGH`
<a id="insn-00bbd154"></a> `00bbd154` | `28 0d 08 8b` | add x8,x9,x8, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd158"></a> `00bbd158` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd15c"></a> `00bbd15c` | `60 f6 ff b4` | cbz x0,0x00bbd028 | `CONDITIONAL_JUMP`
<a id="insn-00bbd160"></a> `00bbd160` | `68 7e 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd164"></a> `00bbd164` | `b1 ff ff 17` | b 0x00bbd028 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd168"></a> `00bbd168` | `5e 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd16c"></a> `00bbd16c` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd170"></a> `00bbd170` | `e1 43 00 91` | add x1,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbd174"></a> `00bbd174` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbd178"></a> `00bbd178` | `d6 93 02 94` | bl 0x00c620d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd17c"></a> `00bbd17c` | `ab ff ff 17` | b 0x00bbd028 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd180"></a> `00bbd180` | `6c 7e 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`
<a id="insn-00bbd184"></a> `00bbd184` | `60 b7 ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bbd188"></a> `00bbd188` | `00 2c 0d 91` | add x0,x0,#0x34b | `FALL_THROUGH`
<a id="insn-00bbd18c"></a> `00bbd18c` | `61 1f fe 97` | bl 0x00b44f10 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbcfd8`](#insn-00bbcfd8) 範囲 `[['00bbcfd8', '00bbd007']]`
  - `CONDITIONAL_JUMP` [`00bbd004`](#insn-00bbd004) → [`00bbd04c`](#insn-00bbd04c)
  - `FALL_THROUGH` [`00bbd004`](#insn-00bbd004) → [`00bbd008`](#insn-00bbd008)
- ブロック [`00bbd008`](#insn-00bbd008) 範囲 `[['00bbd008', '00bbd01b']]`
  - `FALL_THROUGH` [`00bbd018`](#insn-00bbd018) → [`00bbd01c`](#insn-00bbd01c)
- ブロック [`00bbd01c`](#insn-00bbd01c) 範囲 `[['00bbd01c', '00bbd027']]`
  - `FALL_THROUGH` [`00bbd024`](#insn-00bbd024) → [`00bbd028`](#insn-00bbd028)
- ブロック [`00bbd028`](#insn-00bbd028) 範囲 `[['00bbd028', '00bbd037']]`
  - `CONDITIONAL_JUMP` [`00bbd034`](#insn-00bbd034) → [`00bbd180`](#insn-00bbd180)
  - `FALL_THROUGH` [`00bbd034`](#insn-00bbd034) → [`00bbd038`](#insn-00bbd038)
- ブロック [`00bbd038`](#insn-00bbd038) 範囲 `[['00bbd038', '00bbd04b']]`
- ブロック [`00bbd04c`](#insn-00bbd04c) 範囲 `[['00bbd04c', '00bbd04f']]`
  - `FALL_THROUGH` [`00bbd04c`](#insn-00bbd04c) → [`00bbd050`](#insn-00bbd050)
- ブロック [`00bbd050`](#insn-00bbd050) 範囲 `[['00bbd050', '00bbd06b']]`
  - `CONDITIONAL_JUMP` [`00bbd068`](#insn-00bbd068) → [`00bbd0a0`](#insn-00bbd0a0)
  - `FALL_THROUGH` [`00bbd068`](#insn-00bbd068) → [`00bbd06c`](#insn-00bbd06c)
- ブロック [`00bbd06c`](#insn-00bbd06c) 範囲 `[['00bbd06c', '00bbd077']]`
  - `CONDITIONAL_JUMP` [`00bbd074`](#insn-00bbd074) → [`00bbd168`](#insn-00bbd168)
  - `FALL_THROUGH` [`00bbd074`](#insn-00bbd074) → [`00bbd078`](#insn-00bbd078)
- ブロック [`00bbd078`](#insn-00bbd078) 範囲 `[['00bbd078', '00bbd09f']]`
  - `UNCONDITIONAL_JUMP` [`00bbd09c`](#insn-00bbd09c) → [`00bbd01c`](#insn-00bbd01c)
- ブロック [`00bbd0a0`](#insn-00bbd0a0) 範囲 `[['00bbd0a0', '00bbd0bb']]`
  - `CONDITIONAL_JUMP` [`00bbd0b8`](#insn-00bbd0b8) → [`00bbd184`](#insn-00bbd184)
  - `FALL_THROUGH` [`00bbd0b8`](#insn-00bbd0b8) → [`00bbd0bc`](#insn-00bbd0bc)
- ブロック [`00bbd0bc`](#insn-00bbd0bc) 範囲 `[['00bbd0bc', '00bbd0f7']]`
  - `FALL_THROUGH` [`00bbd0f4`](#insn-00bbd0f4) → [`00bbd0f8`](#insn-00bbd0f8)
- ブロック [`00bbd0f8`](#insn-00bbd0f8) 範囲 `[['00bbd0f8', '00bbd103']]`
  - `CONDITIONAL_JUMP` [`00bbd100`](#insn-00bbd100) → [`00bbd118`](#insn-00bbd118)
  - `FALL_THROUGH` [`00bbd100`](#insn-00bbd100) → [`00bbd104`](#insn-00bbd104)
- ブロック [`00bbd104`](#insn-00bbd104) 範囲 `[['00bbd104', '00bbd117']]`
  - `UNCONDITIONAL_JUMP` [`00bbd114`](#insn-00bbd114) → [`00bbd0f8`](#insn-00bbd0f8)
- ブロック [`00bbd118`](#insn-00bbd118) 範囲 `[['00bbd118', '00bbd143']]`
  - `CONDITIONAL_JUMP` [`00bbd140`](#insn-00bbd140) → [`00bbd15c`](#insn-00bbd15c)
  - `FALL_THROUGH` [`00bbd140`](#insn-00bbd140) → [`00bbd144`](#insn-00bbd144)
- ブロック [`00bbd144`](#insn-00bbd144) 範囲 `[['00bbd144', '00bbd15b']]`
  - `FALL_THROUGH` [`00bbd158`](#insn-00bbd158) → [`00bbd15c`](#insn-00bbd15c)
- ブロック [`00bbd15c`](#insn-00bbd15c) 範囲 `[['00bbd15c', '00bbd15f']]`
  - `CONDITIONAL_JUMP` [`00bbd15c`](#insn-00bbd15c) → [`00bbd028`](#insn-00bbd028)
  - `FALL_THROUGH` [`00bbd15c`](#insn-00bbd15c) → [`00bbd160`](#insn-00bbd160)
- ブロック [`00bbd160`](#insn-00bbd160) 範囲 `[['00bbd160', '00bbd167']]`
  - `UNCONDITIONAL_JUMP` [`00bbd164`](#insn-00bbd164) → [`00bbd028`](#insn-00bbd028)
- ブロック [`00bbd168`](#insn-00bbd168) 範囲 `[['00bbd168', '00bbd17f']]`
  - `UNCONDITIONAL_JUMP` [`00bbd17c`](#insn-00bbd17c) → [`00bbd028`](#insn-00bbd028)
- ブロック [`00bbd180`](#insn-00bbd180) 範囲 `[['00bbd180', '00bbd183']]`
- ブロック [`00bbd184`](#insn-00bbd184) 範囲 `[['00bbd184', '00bbd18f']]`

## 命令位置別の参照

- [`00bbcfdc`](#insn-00bbcfdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfe0`](#insn-00bbcfe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfe4`](#insn-00bbcfe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcff8`](#insn-00bbcff8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd004`](#insn-00bbd004) → [`00bbd04c`](#insn-00bbd04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd014`](#insn-00bbd014) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd024`](#insn-00bbd024) → [`00bbd1ec`](../00bbd/00bbd1ec.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bbd1ec` · 推定シンボル `None` · 推定型 `None`
- [`00bbd02c`](#insn-00bbd02c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd034`](#insn-00bbd034) → [`00bbd180`](#insn-00bbd180) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd038`](#insn-00bbd038) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd03c`](#insn-00bbd03c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd040`](#insn-00bbd040) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd068`](#insn-00bbd068) → [`00bbd0a0`](#insn-00bbd0a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd074`](#insn-00bbd074) → [`00bbd168`](#insn-00bbd168) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd078`](#insn-00bbd078) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd07c`](#insn-00bbd07c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd088`](#insn-00bbd088) → [`00c620c0`](../00c62/00c620c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c620c0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd094`](#insn-00bbd094) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd09c`](#insn-00bbd09c) → [`00bbd01c`](#insn-00bbd01c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0b4`](#insn-00bbd0b4) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0b8`](#insn-00bbd0b8) → [`00bbd184`](#insn-00bbd184) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0c4`](#insn-00bbd0c4) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0d0`](#insn-00bbd0d0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0d4`](#insn-00bbd0d4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0dc`](#insn-00bbd0dc) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0e4`](#insn-00bbd0e4) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd0f0`](#insn-00bbd0f0) → [`00c620f0`](../00c62/00c620f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c620f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd100`](#insn-00bbd100) → [`00bbd118`](#insn-00bbd118) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd110`](#insn-00bbd110) → [`00c620e0`](../00c62/00c620e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c620e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd114`](#insn-00bbd114) → [`00bbd0f8`](#insn-00bbd0f8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd11c`](#insn-00bbd11c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd120`](#insn-00bbd120) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd12c`](#insn-00bbd12c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd13c`](#insn-00bbd13c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd140`](#insn-00bbd140) → [`00bbd15c`](#insn-00bbd15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd158`](#insn-00bbd158) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd15c`](#insn-00bbd15c) → [`00bbd028`](#insn-00bbd028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd160`](#insn-00bbd160) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbd164`](#insn-00bbd164) → [`00bbd028`](#insn-00bbd028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd168`](#insn-00bbd168) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd16c`](#insn-00bbd16c) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd178`](#insn-00bbd178) → [`00c620d0`](../00c62/00c620d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c620d0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd17c`](#insn-00bbd17c) → [`00bbd028`](#insn-00bbd028) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd180`](#insn-00bbd180) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`
- [`00bbd188`](#insn-00bbd188) → `002a934b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd18c`](#insn-00bbd18c) → [`00b44f10`](../00b44/00b44f10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b44f10` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbcfdc`](#insn-00bbcfdc)

~~~json
{
  "source": "00bbcfdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcfe0`](#insn-00bbcfe0)

~~~json
{
  "source": "00bbcfe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcfe4`](#insn-00bbcfe4)

~~~json
{
  "source": "00bbcfe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcff8`](#insn-00bbcff8)

~~~json
{
  "source": "00bbcff8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd004`](#insn-00bbd004)

~~~json
{
  "source": "00bbd004",
  "target": "00bbd04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd014`](#insn-00bbd014)

~~~json
{
  "source": "00bbd014",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd024`](#insn-00bbd024)

~~~json
{
  "source": "00bbd024",
  "target": "00bbd1ec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd02c`](#insn-00bbd02c)

~~~json
{
  "source": "00bbd02c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd034`](#insn-00bbd034)

~~~json
{
  "source": "00bbd034",
  "target": "00bbd180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd038`](#insn-00bbd038)

~~~json
{
  "source": "00bbd038",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd03c`](#insn-00bbd03c)

~~~json
{
  "source": "00bbd03c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd040`](#insn-00bbd040)

~~~json
{
  "source": "00bbd040",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd068`](#insn-00bbd068)

~~~json
{
  "source": "00bbd068",
  "target": "00bbd0a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd074`](#insn-00bbd074)

~~~json
{
  "source": "00bbd074",
  "target": "00bbd168",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd078`](#insn-00bbd078)

~~~json
{
  "source": "00bbd078",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd07c`](#insn-00bbd07c)

~~~json
{
  "source": "00bbd07c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd088`](#insn-00bbd088)

~~~json
{
  "source": "00bbd088",
  "target": "00c620c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd094`](#insn-00bbd094)

~~~json
{
  "source": "00bbd094",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd09c`](#insn-00bbd09c)

~~~json
{
  "source": "00bbd09c",
  "target": "00bbd01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0b4`](#insn-00bbd0b4)

~~~json
{
  "source": "00bbd0b4",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0b8`](#insn-00bbd0b8)

~~~json
{
  "source": "00bbd0b8",
  "target": "00bbd184",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0c4`](#insn-00bbd0c4)

~~~json
{
  "source": "00bbd0c4",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd0d0`](#insn-00bbd0d0)

~~~json
{
  "source": "00bbd0d0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0d4`](#insn-00bbd0d4)

~~~json
{
  "source": "00bbd0d4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0dc`](#insn-00bbd0dc)

~~~json
{
  "source": "00bbd0dc",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd0e4`](#insn-00bbd0e4)

~~~json
{
  "source": "00bbd0e4",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd0f0`](#insn-00bbd0f0)

~~~json
{
  "source": "00bbd0f0",
  "target": "00c620f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd100`](#insn-00bbd100)

~~~json
{
  "source": "00bbd100",
  "target": "00bbd118",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd110`](#insn-00bbd110)

~~~json
{
  "source": "00bbd110",
  "target": "00c620e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd114`](#insn-00bbd114)

~~~json
{
  "source": "00bbd114",
  "target": "00bbd0f8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd11c`](#insn-00bbd11c)

~~~json
{
  "source": "00bbd11c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd120`](#insn-00bbd120)

~~~json
{
  "source": "00bbd120",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd12c`](#insn-00bbd12c)

~~~json
{
  "source": "00bbd12c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd13c`](#insn-00bbd13c)

~~~json
{
  "source": "00bbd13c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd140`](#insn-00bbd140)

~~~json
{
  "source": "00bbd140",
  "target": "00bbd15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd158`](#insn-00bbd158)

~~~json
{
  "source": "00bbd158",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd15c`](#insn-00bbd15c)

~~~json
{
  "source": "00bbd15c",
  "target": "00bbd028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd160`](#insn-00bbd160)

~~~json
{
  "source": "00bbd160",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd164`](#insn-00bbd164)

~~~json
{
  "source": "00bbd164",
  "target": "00bbd028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd168`](#insn-00bbd168)

~~~json
{
  "source": "00bbd168",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd16c`](#insn-00bbd16c)

~~~json
{
  "source": "00bbd16c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd178`](#insn-00bbd178)

~~~json
{
  "source": "00bbd178",
  "target": "00c620d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd17c`](#insn-00bbd17c)

~~~json
{
  "source": "00bbd17c",
  "target": "00bbd028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd180`](#insn-00bbd180)

~~~json
{
  "source": "00bbd180",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd188`](#insn-00bbd188)

~~~json
{
  "source": "00bbd188",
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
- 参照命令 [`00bbd18c`](#insn-00bbd18c)

~~~json
{
  "source": "00bbd18c",
  "target": "00b44f10",
  "target_space": "ram",
  "resolution": "function"
}
~~~

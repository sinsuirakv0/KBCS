# 00abddd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abaa98`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-01238b903060497664a8eebd08540c02)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abddd4",
  "name": "FUN_00abddd4",
  "size": 632,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4c69f34a194b7788e1fd4dcfa1eee0b77b2416dfee45ea9adf66f94ff727f576",
  "source_text_sha256": "4c69f34a194b7788e1fd4dcfa1eee0b77b2416dfee45ea9adf66f94ff727f576",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abddd4",
        "00abe04b"
      ]
    ],
    "bytes_sha256": "2f25e98ac69a42579989a3213b7b53dcac4575b63a968cdfe84e344a39b4327a",
    "instruction_count": 158,
    "instruction_bytes": 632,
    "body_bytes": 632,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00abcec8](../00abc/00abcec8.md)

## 呼び出し先

- [00472f34](../00472/00472f34.md)
- [00abdd6c](../00abd/00abdd6c.md)
- [00abe054](../00abe/00abe054.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4196 bytes

~~~c

void FUN_00abddd4(long *param_1,long *param_2,long *param_3,ulong param_4)

{
  undefined8 *puVar1;
  void *pvVar2;
  long lVar3;
  ulong uVar4;
  long *plVar5;
  long *plVar6;
  long *plVar7;
  long *plVar8;
  
                    /* try { // try from 00abddec to 00bbde73 has its CatchHandler @ 00abe274 */
  plVar6 = (long *)*param_1;
  plVar5 = param_1 + 2;
  lVar3 = *plVar5;
  if (param_4 <= (ulong)((lVar3 - (long)plVar6 >> 4) * -0x5555555555555555)) {
    plVar7 = (long *)param_1[1];
    if (param_4 <= (ulong)(((long)plVar7 - (long)plVar6 >> 4) * -0x5555555555555555)) {
      if (param_2 != param_3) {
        param_2 = param_2 + 2;
        do {
          *(int *)plVar6 = (int)param_2[-2];
          if (plVar6 != param_2 + -2) {
            FUN_00472f34(plVar6 + 1,param_2[-1],*param_2,*param_2 - param_2[-1] >> 2);
          }
          puVar1 = (undefined8 *)((long)param_2 + 0x15);
          lVar3 = param_2[2];
          plVar5 = param_2 + 4;
          param_2 = param_2 + 6;
          *(undefined8 *)((long)plVar6 + 0x25) = *puVar1;
          plVar6[4] = lVar3;
          plVar6 = plVar6 + 6;
        } while (plVar5 != param_3);
        plVar7 = (long *)param_1[1];
      }
      for (; plVar7 != plVar6; plVar7 = plVar7 + -6) {
        pvVar2 = (void *)plVar7[-5];
        if (pvVar2 != (void *)0x0) {
          plVar7[-4] = (long)pvVar2;
          _ZdlPv(pvVar2);
                    /* try { // try from 00abe01c to 00bbe097 has its CatchHandler @ 00abe274 */
        }
      }
      param_1[1] = (long)plVar6;
      return;
    }
    plVar8 = (long *)((long)param_2 + ((long)plVar7 - (long)plVar6));
                    /* try { // try from 00abde7c to 00bbde9f has its CatchHandler @ 00abe258 */
    if (plVar7 != plVar6) {
      param_2 = param_2 + 2;
      plVar6 = plVar6 + 1;
      do {
        *(int *)(plVar6 + -1) = (int)param_2[-2];
                    /* try { // try from 00abdec0 to 00bbdf3f has its CatchHandler @ 00abe26c */
        if (plVar6 + -1 != param_2 + -2) {
          FUN_00472f34(plVar6,param_2[-1],*param_2,*param_2 - param_2[-1] >> 2);
        }
        puVar1 = (undefined8 *)((long)param_2 + 0x15);
        lVar3 = param_2[2];
        plVar7 = param_2 + 4;
        param_2 = param_2 + 6;
                    /* try { // try from 00abdea4 to 00bbdebb has its CatchHandler @ 00abe274 */
        *(undefined8 *)((long)plVar6 + 0x1d) = *puVar1;
        plVar6[3] = lVar3;
        plVar6 = plVar6 + 6;
      } while (plVar7 != plVar8);
      plVar6 = (long *)param_1[1];
    }
                    /* try { // try from 00abdfe4 to 00bbe017 has its CatchHandler @ 00abe230 */
    lVar3 = FUN_00abe054(plVar5,plVar8,param_3,plVar6);
LAB_00abdff0:
    param_1[1] = lVar3;
    return;
  }
  if (plVar6 != (long *)0x0) {
    plVar8 = (long *)param_1[1];
    plVar7 = plVar6;
    if (plVar8 != plVar6) {
      do {
        pvVar2 = (void *)plVar8[-5];
        if (pvVar2 != (void *)0x0) {
          plVar8[-4] = (long)pvVar2;
          _ZdlPv(pvVar2);
        }
        plVar8 = plVar8 + -6;
      } while (plVar8 != plVar6);
      plVar7 = (long *)*param_1;
    }
                    /* try { // try from 00abdf44 to 00bbdf5b has its CatchHandler @ 00abe274 */
    param_1[1] = (long)plVar6;
    _ZdlPv(plVar7);
    lVar3 = 0;
    *param_1 = 0;
    param_1[1] = 0;
    param_1[2] = 0;
  }
                    /* try { // try from 00abdf5c to 00bbdf67 has its CatchHandler @ 00abe254 */
  if (param_4 < 0x555555555555556) {
                    /* try { // try from 00abdf70 to 00bbdfd7 has its CatchHandler @ 00abe270 */
    uVar4 = (lVar3 >> 4) * 0x5555555555555556;
    if (uVar4 < param_4 || uVar4 - param_4 == 0) {
      uVar4 = param_4;
    }
    if (0x2aaaaaaaaaaaaa9 < (ulong)((lVar3 >> 4) * -0x5555555555555555)) {
      uVar4 = 0x555555555555555;
    }
    if (uVar4 < 0x555555555555556) {
      lVar3 = _Znwm(uVar4 * 0x30);
      *param_1 = lVar3;
      param_1[1] = lVar3;
      param_1[2] = lVar3 + uVar4 * 0x30;
      lVar3 = FUN_00abe054(plVar5,param_2,param_3,lVar3);
      goto LAB_00abdff0;
    }
  }
  FUN_00abdd6c(param_1);
  param_1[1] = (long)plVar6;
                    /* WARNING: Subroutine does not return */
  FUN_00c58bac();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00abddd4"></a> `00abddd4` | `fd 7b bb a9` | stp x29,x30,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00abddd8"></a> `00abddd8` | `fa 67 01 a9` | stp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abdddc"></a> `00abdddc` | `f8 5f 02 a9` | stp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abdde0"></a> `00abdde0` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abdde4"></a> `00abdde4` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abdde8"></a> `00abdde8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00abddec"></a> `00abddec` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00abddf0"></a> `00abddf0` | `16 00 40 f9` | ldr x22,[x0] | `FALL_THROUGH`
<a id="insn-00abddf4"></a> `00abddf4` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00abddf8"></a> `00abddf8` | `a8 0e 41 f8` | ldr x8,[x21, #0x10]! | `FALL_THROUGH`
<a id="insn-00abddfc"></a> `00abddfc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00abde00"></a> `00abde00` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00abde04"></a> `00abde04` | `09 01 16 cb` | sub x9,x8,x22 | `FALL_THROUGH`
<a id="insn-00abde08"></a> `00abde08` | `2a fd 44 93` | asr x10,x9,#0x4 | `FALL_THROUGH`
<a id="insn-00abde0c"></a> `00abde0c` | `e9 f3 01 b2` | orr x9,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abde10"></a> `00abde10` | `69 55 95 f2` | movk x9,#0xaaab | `FALL_THROUGH`
<a id="insn-00abde14"></a> `00abde14` | `4a 7d 09 9b` | mul x10,x10,x9 | `FALL_THROUGH`
<a id="insn-00abde18"></a> `00abde18` | `5f 01 03 eb` | cmp x10,x3 | `FALL_THROUGH`
<a id="insn-00abde1c"></a> `00abde1c` | `02 02 00 54` | b.cs 0x00abde5c | `CONDITIONAL_JUMP`
<a id="insn-00abde20"></a> `00abde20` | `f6 09 00 b4` | cbz x22,0x00abdf5c | `CONDITIONAL_JUMP`
<a id="insn-00abde24"></a> `00abde24` | `79 06 40 f9` | ldr x25,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abde28"></a> `00abde28` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-00abde2c"></a> `00abde2c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abde30"></a> `00abde30` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abde34"></a> `00abde34` | `a1 00 00 54` | b.ne 0x00abde48 | `CONDITIONAL_JUMP`
<a id="insn-00abde38"></a> `00abde38` | `43 00 00 14` | b 0x00abdf44 | `UNCONDITIONAL_JUMP`
<a id="insn-00abde3c"></a> `00abde3c` | `39 c3 00 d1` | sub x25,x25,#0x30 | `FALL_THROUGH`
<a id="insn-00abde40"></a> `00abde40` | `3f 03 16 eb` | cmp x25,x22 | `FALL_THROUGH`
<a id="insn-00abde44"></a> `00abde44` | `e0 07 00 54` | b.eq 0x00abdf40 | `CONDITIONAL_JUMP`
<a id="insn-00abde48"></a> `00abde48` | `20 83 5d f8` | ldur x0,[x25, #-0x28] | `FALL_THROUGH`
<a id="insn-00abde4c"></a> `00abde4c` | `80 ff ff b4` | cbz x0,0x00abde3c | `CONDITIONAL_JUMP`
<a id="insn-00abde50"></a> `00abde50` | `20 03 1e f8` | stur x0,[x25, #-0x20] | `FALL_THROUGH`
<a id="insn-00abde54"></a> `00abde54` | `2b 7b 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abde58"></a> `00abde58` | `f9 ff ff 17` | b 0x00abde3c | `UNCONDITIONAL_JUMP`
<a id="insn-00abde5c"></a> `00abde5c` | `78 06 40 f9` | ldr x24,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abde60"></a> `00abde60` | `08 03 16 cb` | sub x8,x24,x22 | `FALL_THROUGH`
<a id="insn-00abde64"></a> `00abde64` | `0a fd 44 93` | asr x10,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abde68"></a> `00abde68` | `49 7d 09 9b` | mul x9,x10,x9 | `FALL_THROUGH`
<a id="insn-00abde6c"></a> `00abde6c` | `3f 01 03 eb` | cmp x9,x3 | `FALL_THROUGH`
<a id="insn-00abde70"></a> `00abde70` | `82 03 00 54` | b.cs 0x00abdee0 | `CONDITIONAL_JUMP`
<a id="insn-00abde74"></a> `00abde74` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00abde78"></a> `00abde78` | `f8 02 08 8b` | add x24,x23,x8 | `FALL_THROUGH`
<a id="insn-00abde7c"></a> `00abde7c` | `00 0b 00 54` | b.eq 0x00abdfdc | `CONDITIONAL_JUMP`
<a id="insn-00abde80"></a> `00abde80` | `d6 22 00 91` | add x22,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00abde84"></a> `00abde84` | `f7 42 00 91` | add x23,x23,#0x10 | `FALL_THROUGH`
<a id="insn-00abde88"></a> `00abde88` | `0a 00 00 14` | b 0x00abdeb0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abde8c"></a> `00abde8c` | `48 53 42 f8` | ldur x8,[x26, #0x25] | `FALL_THROUGH`
<a id="insn-00abde90"></a> `00abde90` | `49 13 40 f9` | ldr x9,[x26, #0x20] | `FALL_THROUGH`
<a id="insn-00abde94"></a> `00abde94` | `4a c3 00 91` | add x10,x26,#0x30 | `FALL_THROUGH`
<a id="insn-00abde98"></a> `00abde98` | `5f 01 18 eb` | cmp x10,x24 | `FALL_THROUGH`
<a id="insn-00abde9c"></a> `00abde9c` | `d6 c2 00 91` | add x22,x22,#0x30 | `FALL_THROUGH`
<a id="insn-00abdea0"></a> `00abdea0` | `f7 c2 00 91` | add x23,x23,#0x30 | `FALL_THROUGH`
<a id="insn-00abdea4"></a> `00abdea4` | `28 53 02 f8` | stur x8,[x25, #0x25] | `FALL_THROUGH`
<a id="insn-00abdea8"></a> `00abdea8` | `29 13 00 f9` | str x9,[x25, #0x20] | `FALL_THROUGH`
<a id="insn-00abdeac"></a> `00abdeac` | `60 09 00 54` | b.eq 0x00abdfd8 | `CONDITIONAL_JUMP`
<a id="insn-00abdeb0"></a> `00abdeb0` | `fa 03 17 aa` | mov x26,x23 | `FALL_THROUGH`
<a id="insn-00abdeb4"></a> `00abdeb4` | `f9 03 16 aa` | mov x25,x22 | `FALL_THROUGH`
<a id="insn-00abdeb8"></a> `00abdeb8` | `48 0f 5f b8` | ldr w8,[x26, #-0x10]! | `FALL_THROUGH`
<a id="insn-00abdebc"></a> `00abdebc` | `28 8f 1f b8` | str w8,[x25, #-0x8]! | `FALL_THROUGH`
<a id="insn-00abdec0"></a> `00abdec0` | `3f 03 1a eb` | cmp x25,x26 | `FALL_THROUGH`
<a id="insn-00abdec4"></a> `00abdec4` | `40 fe ff 54` | b.eq 0x00abde8c | `CONDITIONAL_JUMP`
<a id="insn-00abdec8"></a> `00abdec8` | `e1 8a 7f a9` | ldp x1,x2,[x23, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdecc"></a> `00abdecc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00abded0"></a> `00abded0` | `48 00 01 cb` | sub x8,x2,x1 | `FALL_THROUGH`
<a id="insn-00abded4"></a> `00abded4` | `03 fd 42 93` | asr x3,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abded8"></a> `00abded8` | `17 d4 e6 97` | bl 0x00472f34 | `UNCONDITIONAL_CALL`
<a id="insn-00abdedc"></a> `00abdedc` | `ec ff ff 17` | b 0x00abde8c | `UNCONDITIONAL_JUMP`
<a id="insn-00abdee0"></a> `00abdee0` | `ff 02 14 eb` | cmp x23,x20 | `FALL_THROUGH`
<a id="insn-00abdee4"></a> `00abdee4` | `00 09 00 54` | b.eq 0x00abe004 | `CONDITIONAL_JUMP`
<a id="insn-00abdee8"></a> `00abdee8` | `f5 42 00 91` | add x21,x23,#0x10 | `FALL_THROUGH`
<a id="insn-00abdeec"></a> `00abdeec` | `0a 00 00 14` | b 0x00abdf14 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdef0"></a> `00abdef0` | `e8 52 42 f8` | ldur x8,[x23, #0x25] | `FALL_THROUGH`
<a id="insn-00abdef4"></a> `00abdef4` | `e9 12 40 f9` | ldr x9,[x23, #0x20] | `FALL_THROUGH`
<a id="insn-00abdef8"></a> `00abdef8` | `ea c2 00 91` | add x10,x23,#0x30 | `FALL_THROUGH`
<a id="insn-00abdefc"></a> `00abdefc` | `5f 01 14 eb` | cmp x10,x20 | `FALL_THROUGH`
<a id="insn-00abdf00"></a> `00abdf00` | `b5 c2 00 91` | add x21,x21,#0x30 | `FALL_THROUGH`
<a id="insn-00abdf04"></a> `00abdf04` | `c8 52 02 f8` | stur x8,[x22, #0x25] | `FALL_THROUGH`
<a id="insn-00abdf08"></a> `00abdf08` | `c9 12 00 f9` | str x9,[x22, #0x20] | `FALL_THROUGH`
<a id="insn-00abdf0c"></a> `00abdf0c` | `d6 c2 00 91` | add x22,x22,#0x30 | `FALL_THROUGH`
<a id="insn-00abdf10"></a> `00abdf10` | `40 07 00 54` | b.eq 0x00abdff8 | `CONDITIONAL_JUMP`
<a id="insn-00abdf14"></a> `00abdf14` | `f7 03 15 aa` | mov x23,x21 | `FALL_THROUGH`
<a id="insn-00abdf18"></a> `00abdf18` | `e8 0e 5f b8` | ldr w8,[x23, #-0x10]! | `FALL_THROUGH`
<a id="insn-00abdf1c"></a> `00abdf1c` | `df 02 17 eb` | cmp x22,x23 | `FALL_THROUGH`
<a id="insn-00abdf20"></a> `00abdf20` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00abdf24"></a> `00abdf24` | `60 fe ff 54` | b.eq 0x00abdef0 | `CONDITIONAL_JUMP`
<a id="insn-00abdf28"></a> `00abdf28` | `a1 8a 7f a9` | ldp x1,x2,[x21, #-0x8] | `FALL_THROUGH`
<a id="insn-00abdf2c"></a> `00abdf2c` | `c0 22 00 91` | add x0,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00abdf30"></a> `00abdf30` | `48 00 01 cb` | sub x8,x2,x1 | `FALL_THROUGH`
<a id="insn-00abdf34"></a> `00abdf34` | `03 fd 42 93` | asr x3,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00abdf38"></a> `00abdf38` | `ff d3 e6 97` | bl 0x00472f34 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf3c"></a> `00abdf3c` | `ed ff ff 17` | b 0x00abdef0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdf40"></a> `00abdf40` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00abdf44"></a> `00abdf44` | `76 06 00 f9` | str x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abdf48"></a> `00abdf48` | `ee 7a 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abdf4c"></a> `00abdf4c` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00abdf50"></a> `00abdf50` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00abdf54"></a> `00abdf54` | `7f 7e 00 a9` | stp xzr,xzr,[x19] | `FALL_THROUGH`
<a id="insn-00abdf58"></a> `00abdf58` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abdf5c"></a> `00abdf5c` | `e9 f3 00 b2` | orr x9,xzr,#0x5555555555555555 | `FALL_THROUGH`
<a id="insn-00abdf60"></a> `00abdf60` | `a9 aa e0 f2` | movk x9,#0x555, LSL #48 | `FALL_THROUGH`
<a id="insn-00abdf64"></a> `00abdf64` | `7f 00 09 eb` | cmp x3,x9 | `FALL_THROUGH`
<a id="insn-00abdf68"></a> `00abdf68` | `a8 06 00 54` | b.hi 0x00abe03c | `CONDITIONAL_JUMP`
<a id="insn-00abdf6c"></a> `00abdf6c` | `08 fd 44 93` | asr x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdf70"></a> `00abdf70` | `ea f3 01 b2` | orr x10,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdf74"></a> `00abdf74` | `eb f3 01 b2` | orr x11,xzr,#-0x5555555555555556 | `FALL_THROUGH`
<a id="insn-00abdf78"></a> `00abdf78` | `6a 55 95 f2` | movk x10,#0xaaab | `FALL_THROUGH`
<a id="insn-00abdf7c"></a> `00abdf7c` | `4b 55 e0 f2` | movk x11,#0x2aa, LSL #48 | `FALL_THROUGH`
<a id="insn-00abdf80"></a> `00abdf80` | `08 7d 0a 9b` | mul x8,x8,x10 | `FALL_THROUGH`
<a id="insn-00abdf84"></a> `00abdf84` | `0a f9 7f d3` | lsl x10,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00abdf88"></a> `00abdf88` | `5f 01 03 eb` | cmp x10,x3 | `FALL_THROUGH`
<a id="insn-00abdf8c"></a> `00abdf8c` | `4a 81 83 9a` | csel x10,x10,x3,hi | `FALL_THROUGH`
<a id="insn-00abdf90"></a> `00abdf90` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-00abdf94"></a> `00abdf94` | `48 31 89 9a` | csel x8,x10,x9,cc | `FALL_THROUGH`
<a id="insn-00abdf98"></a> `00abdf98` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abdf9c"></a> `00abdf9c` | `08 05 00 54` | b.hi 0x00abe03c | `CONDITIONAL_JUMP`
<a id="insn-00abdfa0"></a> `00abdfa0` | `08 05 08 8b` | add x8,x8,x8, LSL #0x1 | `FALL_THROUGH`
<a id="insn-00abdfa4"></a> `00abdfa4` | `18 ed 7c d3` | lsl x24,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00abdfa8"></a> `00abdfa8` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00abdfac"></a> `00abdfac` | `cd 7a 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00abdfb0"></a> `00abdfb0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00abdfb4"></a> `00abdfb4` | `08 00 18 8b` | add x8,x0,x24 | `FALL_THROUGH`
<a id="insn-00abdfb8"></a> `00abdfb8` | `60 02 00 a9` | stp x0,x0,[x19] | `FALL_THROUGH`
<a id="insn-00abdfbc"></a> `00abdfbc` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abdfc0"></a> `00abdfc0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abdfc4"></a> `00abdfc4` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00abdfc8"></a> `00abdfc8` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00abdfcc"></a> `00abdfcc` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00abdfd0"></a> `00abdfd0` | `21 00 00 94` | bl 0x00abe054 | `UNCONDITIONAL_CALL`
<a id="insn-00abdfd4"></a> `00abdfd4` | `07 00 00 14` | b 0x00abdff0 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdfd8"></a> `00abdfd8` | `76 06 40 f9` | ldr x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abdfdc"></a> `00abdfdc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00abdfe0"></a> `00abdfe0` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00abdfe4"></a> `00abdfe4` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00abdfe8"></a> `00abdfe8` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00abdfec"></a> `00abdfec` | `1a 00 00 94` | bl 0x00abe054 | `UNCONDITIONAL_CALL`
<a id="insn-00abdff0"></a> `00abdff0` | `60 06 00 f9` | str x0,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abdff4"></a> `00abdff4` | `0c 00 00 14` | b 0x00abe024 | `UNCONDITIONAL_JUMP`
<a id="insn-00abdff8"></a> `00abdff8` | `78 06 40 f9` | ldr x24,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abdffc"></a> `00abdffc` | `02 00 00 14` | b 0x00abe004 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe000"></a> `00abe000` | `18 c3 00 d1` | sub x24,x24,#0x30 | `FALL_THROUGH`
<a id="insn-00abe004"></a> `00abe004` | `1f 03 16 eb` | cmp x24,x22 | `FALL_THROUGH`
<a id="insn-00abe008"></a> `00abe008` | `c0 00 00 54` | b.eq 0x00abe020 | `CONDITIONAL_JUMP`
<a id="insn-00abe00c"></a> `00abe00c` | `00 83 5d f8` | ldur x0,[x24, #-0x28] | `FALL_THROUGH`
<a id="insn-00abe010"></a> `00abe010` | `80 ff ff b4` | cbz x0,0x00abe000 | `CONDITIONAL_JUMP`
<a id="insn-00abe014"></a> `00abe014` | `00 03 1e f8` | stur x0,[x24, #-0x20] | `FALL_THROUGH`
<a id="insn-00abe018"></a> `00abe018` | `ba 7a 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abe01c"></a> `00abe01c` | `f9 ff ff 17` | b 0x00abe000 | `UNCONDITIONAL_JUMP`
<a id="insn-00abe020"></a> `00abe020` | `76 06 00 f9` | str x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abe024"></a> `00abe024` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abe028"></a> `00abe028` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abe02c"></a> `00abe02c` | `f8 5f 42 a9` | ldp x24,x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abe030"></a> `00abe030` | `fa 67 41 a9` | ldp x26,x25,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abe034"></a> `00abe034` | `fd 7b c5 a8` | ldp x29,x30,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00abe038"></a> `00abe038` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abe03c"></a> `00abe03c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abe040"></a> `00abe040` | `4b ff ff 97` | bl 0x00abdd6c | `UNCONDITIONAL_CALL`
<a id="insn-00abe044"></a> `00abe044` | `76 06 00 f9` | str x22,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00abe048"></a> `00abe048` | `d9 6a 06 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abddd4`](#insn-00abddd4) 範囲 `[['00abddd4', '00abddeb']]`
  - `FALL_THROUGH` [`00abdde8`](#insn-00abdde8) → [`00abddec`](#insn-00abddec)
- ブロック [`00abddec`](#insn-00abddec) 範囲 `[['00abddec', '00abde1f']]`
  - `CONDITIONAL_JUMP` [`00abde1c`](#insn-00abde1c) → [`00abde5c`](#insn-00abde5c)
  - `FALL_THROUGH` [`00abde1c`](#insn-00abde1c) → [`00abde20`](#insn-00abde20)
- ブロック [`00abde20`](#insn-00abde20) 範囲 `[['00abde20', '00abde23']]`
  - `CONDITIONAL_JUMP` [`00abde20`](#insn-00abde20) → [`00abdf5c`](#insn-00abdf5c)
  - `FALL_THROUGH` [`00abde20`](#insn-00abde20) → [`00abde24`](#insn-00abde24)
- ブロック [`00abde24`](#insn-00abde24) 範囲 `[['00abde24', '00abde37']]`
  - `CONDITIONAL_JUMP` [`00abde34`](#insn-00abde34) → [`00abde48`](#insn-00abde48)
  - `FALL_THROUGH` [`00abde34`](#insn-00abde34) → [`00abde38`](#insn-00abde38)
- ブロック [`00abde38`](#insn-00abde38) 範囲 `[['00abde38', '00abde3b']]`
  - `UNCONDITIONAL_JUMP` [`00abde38`](#insn-00abde38) → [`00abdf44`](#insn-00abdf44)
- ブロック [`00abde3c`](#insn-00abde3c) 範囲 `[['00abde3c', '00abde47']]`
  - `CONDITIONAL_JUMP` [`00abde44`](#insn-00abde44) → [`00abdf40`](#insn-00abdf40)
  - `FALL_THROUGH` [`00abde44`](#insn-00abde44) → [`00abde48`](#insn-00abde48)
- ブロック [`00abde48`](#insn-00abde48) 範囲 `[['00abde48', '00abde4f']]`
  - `CONDITIONAL_JUMP` [`00abde4c`](#insn-00abde4c) → [`00abde3c`](#insn-00abde3c)
  - `FALL_THROUGH` [`00abde4c`](#insn-00abde4c) → [`00abde50`](#insn-00abde50)
- ブロック [`00abde50`](#insn-00abde50) 範囲 `[['00abde50', '00abde5b']]`
  - `UNCONDITIONAL_JUMP` [`00abde58`](#insn-00abde58) → [`00abde3c`](#insn-00abde3c)
- ブロック [`00abde5c`](#insn-00abde5c) 範囲 `[['00abde5c', '00abde73']]`
  - `CONDITIONAL_JUMP` [`00abde70`](#insn-00abde70) → [`00abdee0`](#insn-00abdee0)
  - `FALL_THROUGH` [`00abde70`](#insn-00abde70) → [`00abde74`](#insn-00abde74)
- ブロック [`00abde74`](#insn-00abde74) 範囲 `[['00abde74', '00abde7b']]`
  - `FALL_THROUGH` [`00abde78`](#insn-00abde78) → [`00abde7c`](#insn-00abde7c)
- ブロック [`00abde7c`](#insn-00abde7c) 範囲 `[['00abde7c', '00abde7f']]`
  - `CONDITIONAL_JUMP` [`00abde7c`](#insn-00abde7c) → [`00abdfdc`](#insn-00abdfdc)
  - `FALL_THROUGH` [`00abde7c`](#insn-00abde7c) → [`00abde80`](#insn-00abde80)
- ブロック [`00abde80`](#insn-00abde80) 範囲 `[['00abde80', '00abde8b']]`
  - `UNCONDITIONAL_JUMP` [`00abde88`](#insn-00abde88) → [`00abdeb0`](#insn-00abdeb0)
- ブロック [`00abde8c`](#insn-00abde8c) 範囲 `[['00abde8c', '00abdea3']]`
  - `FALL_THROUGH` [`00abdea0`](#insn-00abdea0) → [`00abdea4`](#insn-00abdea4)
- ブロック [`00abdea4`](#insn-00abdea4) 範囲 `[['00abdea4', '00abdeaf']]`
  - `CONDITIONAL_JUMP` [`00abdeac`](#insn-00abdeac) → [`00abdfd8`](#insn-00abdfd8)
  - `FALL_THROUGH` [`00abdeac`](#insn-00abdeac) → [`00abdeb0`](#insn-00abdeb0)
- ブロック [`00abdeb0`](#insn-00abdeb0) 範囲 `[['00abdeb0', '00abdebf']]`
  - `FALL_THROUGH` [`00abdebc`](#insn-00abdebc) → [`00abdec0`](#insn-00abdec0)
- ブロック [`00abdec0`](#insn-00abdec0) 範囲 `[['00abdec0', '00abdec7']]`
  - `CONDITIONAL_JUMP` [`00abdec4`](#insn-00abdec4) → [`00abde8c`](#insn-00abde8c)
  - `FALL_THROUGH` [`00abdec4`](#insn-00abdec4) → [`00abdec8`](#insn-00abdec8)
- ブロック [`00abdec8`](#insn-00abdec8) 範囲 `[['00abdec8', '00abdedf']]`
  - `UNCONDITIONAL_JUMP` [`00abdedc`](#insn-00abdedc) → [`00abde8c`](#insn-00abde8c)
- ブロック [`00abdee0`](#insn-00abdee0) 範囲 `[['00abdee0', '00abdee7']]`
  - `CONDITIONAL_JUMP` [`00abdee4`](#insn-00abdee4) → [`00abe004`](#insn-00abe004)
  - `FALL_THROUGH` [`00abdee4`](#insn-00abdee4) → [`00abdee8`](#insn-00abdee8)
- ブロック [`00abdee8`](#insn-00abdee8) 範囲 `[['00abdee8', '00abdeef']]`
  - `UNCONDITIONAL_JUMP` [`00abdeec`](#insn-00abdeec) → [`00abdf14`](#insn-00abdf14)
- ブロック [`00abdef0`](#insn-00abdef0) 範囲 `[['00abdef0', '00abdf13']]`
  - `CONDITIONAL_JUMP` [`00abdf10`](#insn-00abdf10) → [`00abdff8`](#insn-00abdff8)
  - `FALL_THROUGH` [`00abdf10`](#insn-00abdf10) → [`00abdf14`](#insn-00abdf14)
- ブロック [`00abdf14`](#insn-00abdf14) 範囲 `[['00abdf14', '00abdf27']]`
  - `CONDITIONAL_JUMP` [`00abdf24`](#insn-00abdf24) → [`00abdef0`](#insn-00abdef0)
  - `FALL_THROUGH` [`00abdf24`](#insn-00abdf24) → [`00abdf28`](#insn-00abdf28)
- ブロック [`00abdf28`](#insn-00abdf28) 範囲 `[['00abdf28', '00abdf3f']]`
  - `UNCONDITIONAL_JUMP` [`00abdf3c`](#insn-00abdf3c) → [`00abdef0`](#insn-00abdef0)
- ブロック [`00abdf40`](#insn-00abdf40) 範囲 `[['00abdf40', '00abdf43']]`
  - `FALL_THROUGH` [`00abdf40`](#insn-00abdf40) → [`00abdf44`](#insn-00abdf44)
- ブロック [`00abdf44`](#insn-00abdf44) 範囲 `[['00abdf44', '00abdf5b']]`
  - `FALL_THROUGH` [`00abdf58`](#insn-00abdf58) → [`00abdf5c`](#insn-00abdf5c)
- ブロック [`00abdf5c`](#insn-00abdf5c) 範囲 `[['00abdf5c', '00abdf6b']]`
  - `CONDITIONAL_JUMP` [`00abdf68`](#insn-00abdf68) → [`00abe03c`](#insn-00abe03c)
  - `FALL_THROUGH` [`00abdf68`](#insn-00abdf68) → [`00abdf6c`](#insn-00abdf6c)
- ブロック [`00abdf6c`](#insn-00abdf6c) 範囲 `[['00abdf6c', '00abdf6f']]`
  - `FALL_THROUGH` [`00abdf6c`](#insn-00abdf6c) → [`00abdf70`](#insn-00abdf70)
- ブロック [`00abdf70`](#insn-00abdf70) 範囲 `[['00abdf70', '00abdf9f']]`
  - `CONDITIONAL_JUMP` [`00abdf9c`](#insn-00abdf9c) → [`00abe03c`](#insn-00abe03c)
  - `FALL_THROUGH` [`00abdf9c`](#insn-00abdf9c) → [`00abdfa0`](#insn-00abdfa0)
- ブロック [`00abdfa0`](#insn-00abdfa0) 範囲 `[['00abdfa0', '00abdfd7']]`
  - `UNCONDITIONAL_JUMP` [`00abdfd4`](#insn-00abdfd4) → [`00abdff0`](#insn-00abdff0)
- ブロック [`00abdfd8`](#insn-00abdfd8) 範囲 `[['00abdfd8', '00abdfdb']]`
  - `FALL_THROUGH` [`00abdfd8`](#insn-00abdfd8) → [`00abdfdc`](#insn-00abdfdc)
- ブロック [`00abdfdc`](#insn-00abdfdc) 範囲 `[['00abdfdc', '00abdfe3']]`
  - `FALL_THROUGH` [`00abdfe0`](#insn-00abdfe0) → [`00abdfe4`](#insn-00abdfe4)
- ブロック [`00abdfe4`](#insn-00abdfe4) 範囲 `[['00abdfe4', '00abdfef']]`
  - `FALL_THROUGH` [`00abdfec`](#insn-00abdfec) → [`00abdff0`](#insn-00abdff0)
- ブロック [`00abdff0`](#insn-00abdff0) 範囲 `[['00abdff0', '00abdff7']]`
  - `UNCONDITIONAL_JUMP` [`00abdff4`](#insn-00abdff4) → [`00abe024`](#insn-00abe024)
- ブロック [`00abdff8`](#insn-00abdff8) 範囲 `[['00abdff8', '00abdfff']]`
  - `UNCONDITIONAL_JUMP` [`00abdffc`](#insn-00abdffc) → [`00abe004`](#insn-00abe004)
- ブロック [`00abe000`](#insn-00abe000) 範囲 `[['00abe000', '00abe003']]`
  - `FALL_THROUGH` [`00abe000`](#insn-00abe000) → [`00abe004`](#insn-00abe004)
- ブロック [`00abe004`](#insn-00abe004) 範囲 `[['00abe004', '00abe00b']]`
  - `CONDITIONAL_JUMP` [`00abe008`](#insn-00abe008) → [`00abe020`](#insn-00abe020)
  - `FALL_THROUGH` [`00abe008`](#insn-00abe008) → [`00abe00c`](#insn-00abe00c)
- ブロック [`00abe00c`](#insn-00abe00c) 範囲 `[['00abe00c', '00abe013']]`
  - `CONDITIONAL_JUMP` [`00abe010`](#insn-00abe010) → [`00abe000`](#insn-00abe000)
  - `FALL_THROUGH` [`00abe010`](#insn-00abe010) → [`00abe014`](#insn-00abe014)
- ブロック [`00abe014`](#insn-00abe014) 範囲 `[['00abe014', '00abe01b']]`
  - `FALL_THROUGH` [`00abe018`](#insn-00abe018) → [`00abe01c`](#insn-00abe01c)
- ブロック [`00abe01c`](#insn-00abe01c) 範囲 `[['00abe01c', '00abe01f']]`
  - `UNCONDITIONAL_JUMP` [`00abe01c`](#insn-00abe01c) → [`00abe000`](#insn-00abe000)
- ブロック [`00abe020`](#insn-00abe020) 範囲 `[['00abe020', '00abe023']]`
  - `FALL_THROUGH` [`00abe020`](#insn-00abe020) → [`00abe024`](#insn-00abe024)
- ブロック [`00abe024`](#insn-00abe024) 範囲 `[['00abe024', '00abe03b']]`
- ブロック [`00abe03c`](#insn-00abe03c) 範囲 `[['00abe03c', '00abe04b']]`

## 命令位置別の参照

- [`00abddd4`](#insn-00abddd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abddd8`](#insn-00abddd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdddc`](#insn-00abdddc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdde0`](#insn-00abdde0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdde4`](#insn-00abdde4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde1c`](#insn-00abde1c) → [`00abde5c`](#insn-00abde5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde20`](#insn-00abde20) → [`00abdf5c`](#insn-00abdf5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde34`](#insn-00abde34) → [`00abde48`](#insn-00abde48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde38`](#insn-00abde38) → [`00abdf44`](#insn-00abdf44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde44`](#insn-00abde44) → [`00abdf40`](#insn-00abdf40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde4c`](#insn-00abde4c) → [`00abde3c`](#insn-00abde3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde54`](#insn-00abde54) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abde58`](#insn-00abde58) → [`00abde3c`](#insn-00abde3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde70`](#insn-00abde70) → [`00abdee0`](#insn-00abdee0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde7c`](#insn-00abde7c) → [`00abdfdc`](#insn-00abdfdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abde88`](#insn-00abde88) → [`00abdeb0`](#insn-00abdeb0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdeac`](#insn-00abdeac) → [`00abdfd8`](#insn-00abdfd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdec4`](#insn-00abdec4) → [`00abde8c`](#insn-00abde8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abded8`](#insn-00abded8) → [`00472f34`](../00472/00472f34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472f34` · 推定シンボル `None` · 推定型 `None`
- [`00abdedc`](#insn-00abdedc) → [`00abde8c`](#insn-00abde8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdee4`](#insn-00abdee4) → [`00abe004`](#insn-00abe004) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdeec`](#insn-00abdeec) → [`00abdf14`](#insn-00abdf14) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf10`](#insn-00abdf10) → [`00abdff8`](#insn-00abdff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf24`](#insn-00abdf24) → [`00abdef0`](#insn-00abdef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf38`](#insn-00abdf38) → [`00472f34`](../00472/00472f34.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472f34` · 推定シンボル `None` · 推定型 `None`
- [`00abdf3c`](#insn-00abdf3c) → [`00abdef0`](#insn-00abdef0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf48`](#insn-00abdf48) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abdf68`](#insn-00abdf68) → [`00abe03c`](#insn-00abe03c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdf9c`](#insn-00abdf9c) → [`00abe03c`](#insn-00abe03c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfac`](#insn-00abdfac) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00abdfd0`](#insn-00abdfd0) → [`00abe054`](../00abe/00abe054.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abe054` · 推定シンボル `None` · 推定型 `None`
- [`00abdfd4`](#insn-00abdfd4) → [`00abdff0`](#insn-00abdff0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdfec`](#insn-00abdfec) → [`00abe054`](../00abe/00abe054.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abe054` · 推定シンボル `None` · 推定型 `None`
- [`00abdff4`](#insn-00abdff4) → [`00abe024`](#insn-00abe024) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abdffc`](#insn-00abdffc) → [`00abe004`](#insn-00abe004) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe008`](#insn-00abe008) → [`00abe020`](#insn-00abe020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe010`](#insn-00abe010) → [`00abe000`](#insn-00abe000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe018`](#insn-00abe018) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abe01c`](#insn-00abe01c) → [`00abe000`](#insn-00abe000) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe024`](#insn-00abe024) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe028`](#insn-00abe028) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe02c`](#insn-00abe02c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe030`](#insn-00abe030) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe034`](#insn-00abe034) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abe040`](#insn-00abe040) → [`00abdd6c`](00abdd6c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00abdd6c` · 推定シンボル `None` · 推定型 `None`
- [`00abe048`](#insn-00abe048) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abddd4`](#insn-00abddd4)

~~~json
{
  "source": "00abddd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abddd8`](#insn-00abddd8)

~~~json
{
  "source": "00abddd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdddc`](#insn-00abdddc)

~~~json
{
  "source": "00abdddc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdde0`](#insn-00abdde0)

~~~json
{
  "source": "00abdde0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdde4`](#insn-00abdde4)

~~~json
{
  "source": "00abdde4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde1c`](#insn-00abde1c)

~~~json
{
  "source": "00abde1c",
  "target": "00abde5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde20`](#insn-00abde20)

~~~json
{
  "source": "00abde20",
  "target": "00abdf5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde34`](#insn-00abde34)

~~~json
{
  "source": "00abde34",
  "target": "00abde48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde38`](#insn-00abde38)

~~~json
{
  "source": "00abde38",
  "target": "00abdf44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde44`](#insn-00abde44)

~~~json
{
  "source": "00abde44",
  "target": "00abdf40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde4c`](#insn-00abde4c)

~~~json
{
  "source": "00abde4c",
  "target": "00abde3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde54`](#insn-00abde54)

~~~json
{
  "source": "00abde54",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abde58`](#insn-00abde58)

~~~json
{
  "source": "00abde58",
  "target": "00abde3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde70`](#insn-00abde70)

~~~json
{
  "source": "00abde70",
  "target": "00abdee0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde7c`](#insn-00abde7c)

~~~json
{
  "source": "00abde7c",
  "target": "00abdfdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abde88`](#insn-00abde88)

~~~json
{
  "source": "00abde88",
  "target": "00abdeb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdeac`](#insn-00abdeac)

~~~json
{
  "source": "00abdeac",
  "target": "00abdfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdec4`](#insn-00abdec4)

~~~json
{
  "source": "00abdec4",
  "target": "00abde8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abded8`](#insn-00abded8)

~~~json
{
  "source": "00abded8",
  "target": "00472f34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdedc`](#insn-00abdedc)

~~~json
{
  "source": "00abdedc",
  "target": "00abde8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdee4`](#insn-00abdee4)

~~~json
{
  "source": "00abdee4",
  "target": "00abe004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdeec`](#insn-00abdeec)

~~~json
{
  "source": "00abdeec",
  "target": "00abdf14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf10`](#insn-00abdf10)

~~~json
{
  "source": "00abdf10",
  "target": "00abdff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf24`](#insn-00abdf24)

~~~json
{
  "source": "00abdf24",
  "target": "00abdef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf38`](#insn-00abdf38)

~~~json
{
  "source": "00abdf38",
  "target": "00472f34",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf3c`](#insn-00abdf3c)

~~~json
{
  "source": "00abdf3c",
  "target": "00abdef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf48`](#insn-00abdf48)

~~~json
{
  "source": "00abdf48",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdf68`](#insn-00abdf68)

~~~json
{
  "source": "00abdf68",
  "target": "00abe03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdf9c`](#insn-00abdf9c)

~~~json
{
  "source": "00abdf9c",
  "target": "00abe03c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfac`](#insn-00abdfac)

~~~json
{
  "source": "00abdfac",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdfd0`](#insn-00abdfd0)

~~~json
{
  "source": "00abdfd0",
  "target": "00abe054",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdfd4`](#insn-00abdfd4)

~~~json
{
  "source": "00abdfd4",
  "target": "00abdff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdfec`](#insn-00abdfec)

~~~json
{
  "source": "00abdfec",
  "target": "00abe054",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abdff4`](#insn-00abdff4)

~~~json
{
  "source": "00abdff4",
  "target": "00abe024",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abdffc`](#insn-00abdffc)

~~~json
{
  "source": "00abdffc",
  "target": "00abe004",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe008`](#insn-00abe008)

~~~json
{
  "source": "00abe008",
  "target": "00abe020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe010`](#insn-00abe010)

~~~json
{
  "source": "00abe010",
  "target": "00abe000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe018`](#insn-00abe018)

~~~json
{
  "source": "00abe018",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe01c`](#insn-00abe01c)

~~~json
{
  "source": "00abe01c",
  "target": "00abe000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe024`](#insn-00abe024)

~~~json
{
  "source": "00abe024",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe028`](#insn-00abe028)

~~~json
{
  "source": "00abe028",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe02c`](#insn-00abe02c)

~~~json
{
  "source": "00abe02c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe030`](#insn-00abe030)

~~~json
{
  "source": "00abe030",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe034`](#insn-00abe034)

~~~json
{
  "source": "00abe034",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abe040`](#insn-00abe040)

~~~json
{
  "source": "00abe040",
  "target": "00abdd6c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abe048`](#insn-00abe048)

~~~json
{
  "source": "00abe048",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

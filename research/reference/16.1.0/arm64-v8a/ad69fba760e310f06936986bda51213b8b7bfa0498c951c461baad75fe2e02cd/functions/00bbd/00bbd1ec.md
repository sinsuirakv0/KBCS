# 00bbd1ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb98b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-deff35023da4b7eddb4b6636573093d6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbd1ec",
  "name": "FUN_00bbd1ec",
  "size": 320,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a8b355173d2e212253f9283be6d4bbb375ec0c496d6e9bec075bac980ac81ce9",
  "source_text_sha256": "a8b355173d2e212253f9283be6d4bbb375ec0c496d6e9bec075bac980ac81ce9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbd1ec",
        "00bbd32b"
      ]
    ],
    "bytes_sha256": "91db7e0c4b1e5e2d052422a29f5dea1f1a2cbb9144a7fcb3b2ebcc5357582df9",
    "instruction_count": 80,
    "instruction_bytes": 320,
    "body_bytes": 320,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bbcfd8](../00bbc/00bbcfd8.md)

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

## 疑似コード / UTF-8 2254 bytes

~~~c

void FUN_00bbd1ec(ulong *param_1,undefined8 *param_2)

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
  
                    /* try { // try from 00bbd204 to 00cbd27b has its CatchHandler @ 00bbd730 */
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
                    /* try { // try from 00bbd27c to 00cbd2b7 has its CatchHandler @ 00bbcec8 */
      if (uVar5 >> 0x3d != 0) {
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
                    /* try { // try from 00bbd2b8 to 00cbd3e3 has its CatchHandler @ 00bbd71c */
          lVar4 = lVar4 + -8;
          *puVar6 = *__src;
          puVar6 = puVar6 + 1;
          __src = __src + 1;
        } while (lVar4 != 0);
        __ptr = (undefined8 *)*param_1;
        puVar6 = (undefined8 *)((long)puVar2 + lVar1);
      }
      *param_1 = uVar3;
      param_1[1] = (ulong)puVar2;
      param_1[2] = (ulong)puVar6;
      param_1[3] = uVar3 + uVar5 * 8;
      if (__ptr != (undefined8 *)0x0) {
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
  param_1[2] = param_1[2] + 8;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbd1ec"></a> `00bbd1ec` | `f9 0f 1b f8` | str x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bbd1f0"></a> `00bbd1f0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd1f4"></a> `00bbd1f4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd1f8"></a> `00bbd1f8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd1fc"></a> `00bbd1fc` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd200"></a> `00bbd200` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbd204"></a> `00bbd204` | `18 20 41 a9` | ldp x24,x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd208"></a> `00bbd208` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbd20c"></a> `00bbd20c` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbd210"></a> `00bbd210` | `1f 03 08 eb` | cmp x24,x8 | `FALL_THROUGH`
<a id="insn-00bbd214"></a> `00bbd214` | `01 07 00 54` | b.ne 0x00bbd2f4 | `CONDITIONAL_JUMP`
<a id="insn-00bbd218"></a> `00bbd218` | `76 56 40 a9` | ldp x22,x21,[x19] | `FALL_THROUGH`
<a id="insn-00bbd21c"></a> `00bbd21c` | `a9 02 16 eb` | subs x9,x21,x22 | `FALL_THROUGH`
<a id="insn-00bbd220"></a> `00bbd220` | `89 02 00 54` | b.ls 0x00bbd270 | `CONDITIONAL_JUMP`
<a id="insn-00bbd224"></a> `00bbd224` | `28 fd 43 93` | asr x8,x9,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd228"></a> `00bbd228` | `09 05 00 91` | add x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd22c"></a> `00bbd22c` | `0a 09 00 91` | add x10,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd230"></a> `00bbd230` | `3f 01 00 f1` | cmp x9,#0x0 | `FALL_THROUGH`
<a id="insn-00bbd234"></a> `00bbd234` | `48 b5 88 9a` | csinc x8,x10,x8,lt | `FALL_THROUGH`
<a id="insn-00bbd238"></a> `00bbd238` | `02 03 15 eb` | subs x2,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd23c"></a> `00bbd23c` | `08 fd 41 93` | asr x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbd240"></a> `00bbd240` | `f7 03 08 cb` | neg x23,x8 | `FALL_THROUGH`
<a id="insn-00bbd244"></a> `00bbd244` | `b6 0e 08 cb` | sub x22,x21,x8, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd248"></a> `00bbd248` | `58 fc 43 93` | asr x24,x2,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd24c"></a> `00bbd24c` | `80 00 00 54` | b.eq 0x00bbd25c | `CONDITIONAL_JUMP`
<a id="insn-00bbd250"></a> `00bbd250` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd254"></a> `00bbd254` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbd258"></a> `00bbd258` | `4e 7e 02 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd25c"></a> `00bbd25c` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd260"></a> `00bbd260` | `d8 0e 18 8b` | add x24,x22,x24, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd264"></a> `00bbd264` | `08 0d 17 8b` | add x8,x8,x23, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd268"></a> `00bbd268` | `68 e2 00 a9` | stp x8,x24,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bbd26c"></a> `00bbd26c` | `22 00 00 14` | b 0x00bbd2f4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd270"></a> `00bbd270` | `08 01 16 eb` | subs x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00bbd274"></a> `00bbd274` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd278"></a> `00bbd278` | `08 15 9f 9a` | csinc x8,x8,xzr,ne | `FALL_THROUGH`
<a id="insn-00bbd27c"></a> `00bbd27c` | `09 fd 7d d3` | lsr x9,x8,#0x3d | `FALL_THROUGH`
<a id="insn-00bbd280"></a> `00bbd280` | `09 05 00 b5` | cbnz x9,0x00bbd320 | `CONDITIONAL_JUMP`
<a id="insn-00bbd284"></a> `00bbd284` | `17 f1 7d d3` | lsl x23,x8,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd288"></a> `00bbd288` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd28c"></a> `00bbd28c` | `19 fd 42 d3` | lsr x25,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bbd290"></a> `00bbd290` | `14 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd294"></a> `00bbd294` | `08 0c 19 8b` | add x8,x0,x25, LSL #0x3 | `FALL_THROUGH`
<a id="insn-00bbd298"></a> `00bbd298` | `0a 03 15 eb` | subs x10,x24,x21 | `FALL_THROUGH`
<a id="insn-00bbd29c"></a> `00bbd29c` | `09 00 17 8b` | add x9,x0,x23 | `FALL_THROUGH`
<a id="insn-00bbd2a0"></a> `00bbd2a0` | `c0 01 00 54` | b.eq 0x00bbd2d8 | `CONDITIONAL_JUMP`
<a id="insn-00bbd2a4"></a> `00bbd2a4` | `4b fd 43 93` | asr x11,x10,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd2a8"></a> `00bbd2a8` | `18 01 0a 8b` | add x24,x8,x10 | `FALL_THROUGH`
<a id="insn-00bbd2ac"></a> `00bbd2ac` | `6a f1 7d d3` | lsl x10,x11,#0x3 | `FALL_THROUGH`
<a id="insn-00bbd2b0"></a> `00bbd2b0` | `0b 21 00 91` | add x11,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd2b4"></a> `00bbd2b4` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-00bbd2b8"></a> `00bbd2b8` | `ad 86 40 f8` | ldr x13,[x21], #0x8 | `FALL_THROUGH`
<a id="insn-00bbd2bc"></a> `00bbd2bc` | `4a 21 00 f1` | subs x10,x10,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd2c0"></a> `00bbd2c0` | `8d 01 00 f9` | str x13,[x12] | `FALL_THROUGH`
<a id="insn-00bbd2c4"></a> `00bbd2c4` | `ec 03 0b aa` | mov x12,x11 | `FALL_THROUGH`
<a id="insn-00bbd2c8"></a> `00bbd2c8` | `6b 21 00 91` | add x11,x11,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd2cc"></a> `00bbd2cc` | `61 ff ff 54` | b.ne 0x00bbd2b8 | `CONDITIONAL_JUMP`
<a id="insn-00bbd2d0"></a> `00bbd2d0` | `76 02 40 f9` | ldr x22,[x19] | `FALL_THROUGH`
<a id="insn-00bbd2d4"></a> `00bbd2d4` | `02 00 00 14` | b 0x00bbd2dc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbd2d8"></a> `00bbd2d8` | `f8 03 08 aa` | mov x24,x8 | `FALL_THROUGH`
<a id="insn-00bbd2dc"></a> `00bbd2dc` | `60 22 00 a9` | stp x0,x8,[x19] | `FALL_THROUGH`
<a id="insn-00bbd2e0"></a> `00bbd2e0` | `78 26 01 a9` | stp x24,x9,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd2e4"></a> `00bbd2e4` | `96 00 00 b4` | cbz x22,0x00bbd2f4 | `CONDITIONAL_JUMP`
<a id="insn-00bbd2e8"></a> `00bbd2e8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bbd2ec"></a> `00bbd2ec` | `05 7e 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbd2f0"></a> `00bbd2f0` | `78 0a 40 f9` | ldr x24,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd2f4"></a> `00bbd2f4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bbd2f8"></a> `00bbd2f8` | `08 03 00 f9` | str x8,[x24] | `FALL_THROUGH`
<a id="insn-00bbd2fc"></a> `00bbd2fc` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd300"></a> `00bbd300` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bbd304"></a> `00bbd304` | `68 0a 00 f9` | str x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd308"></a> `00bbd308` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbd30c"></a> `00bbd30c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbd310"></a> `00bbd310` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbd314"></a> `00bbd314` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbd318"></a> `00bbd318` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bbd31c"></a> `00bbd31c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bbd320"></a> `00bbd320` | `60 b7 ff 90` | adrp x0,0x2a9000 | `FALL_THROUGH`
<a id="insn-00bbd324"></a> `00bbd324` | `00 2c 0d 91` | add x0,x0,#0x34b | `FALL_THROUGH`
<a id="insn-00bbd328"></a> `00bbd328` | `fa 1e fe 97` | bl 0x00b44f10 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbd1ec`](#insn-00bbd1ec) 範囲 `[['00bbd1ec', '00bbd203']]`
  - `FALL_THROUGH` [`00bbd200`](#insn-00bbd200) → [`00bbd204`](#insn-00bbd204)
- ブロック [`00bbd204`](#insn-00bbd204) 範囲 `[['00bbd204', '00bbd217']]`
  - `CONDITIONAL_JUMP` [`00bbd214`](#insn-00bbd214) → [`00bbd2f4`](#insn-00bbd2f4)
  - `FALL_THROUGH` [`00bbd214`](#insn-00bbd214) → [`00bbd218`](#insn-00bbd218)
- ブロック [`00bbd218`](#insn-00bbd218) 範囲 `[['00bbd218', '00bbd223']]`
  - `CONDITIONAL_JUMP` [`00bbd220`](#insn-00bbd220) → [`00bbd270`](#insn-00bbd270)
  - `FALL_THROUGH` [`00bbd220`](#insn-00bbd220) → [`00bbd224`](#insn-00bbd224)
- ブロック [`00bbd224`](#insn-00bbd224) 範囲 `[['00bbd224', '00bbd24f']]`
  - `CONDITIONAL_JUMP` [`00bbd24c`](#insn-00bbd24c) → [`00bbd25c`](#insn-00bbd25c)
  - `FALL_THROUGH` [`00bbd24c`](#insn-00bbd24c) → [`00bbd250`](#insn-00bbd250)
- ブロック [`00bbd250`](#insn-00bbd250) 範囲 `[['00bbd250', '00bbd25b']]`
  - `FALL_THROUGH` [`00bbd258`](#insn-00bbd258) → [`00bbd25c`](#insn-00bbd25c)
- ブロック [`00bbd25c`](#insn-00bbd25c) 範囲 `[['00bbd25c', '00bbd26f']]`
  - `UNCONDITIONAL_JUMP` [`00bbd26c`](#insn-00bbd26c) → [`00bbd2f4`](#insn-00bbd2f4)
- ブロック [`00bbd270`](#insn-00bbd270) 範囲 `[['00bbd270', '00bbd27b']]`
  - `FALL_THROUGH` [`00bbd278`](#insn-00bbd278) → [`00bbd27c`](#insn-00bbd27c)
- ブロック [`00bbd27c`](#insn-00bbd27c) 範囲 `[['00bbd27c', '00bbd283']]`
  - `CONDITIONAL_JUMP` [`00bbd280`](#insn-00bbd280) → [`00bbd320`](#insn-00bbd320)
  - `FALL_THROUGH` [`00bbd280`](#insn-00bbd280) → [`00bbd284`](#insn-00bbd284)
- ブロック [`00bbd284`](#insn-00bbd284) 範囲 `[['00bbd284', '00bbd2a3']]`
  - `CONDITIONAL_JUMP` [`00bbd2a0`](#insn-00bbd2a0) → [`00bbd2d8`](#insn-00bbd2d8)
  - `FALL_THROUGH` [`00bbd2a0`](#insn-00bbd2a0) → [`00bbd2a4`](#insn-00bbd2a4)
- ブロック [`00bbd2a4`](#insn-00bbd2a4) 範囲 `[['00bbd2a4', '00bbd2b7']]`
  - `FALL_THROUGH` [`00bbd2b4`](#insn-00bbd2b4) → [`00bbd2b8`](#insn-00bbd2b8)
- ブロック [`00bbd2b8`](#insn-00bbd2b8) 範囲 `[['00bbd2b8', '00bbd2cf']]`
  - `CONDITIONAL_JUMP` [`00bbd2cc`](#insn-00bbd2cc) → [`00bbd2b8`](#insn-00bbd2b8)
  - `FALL_THROUGH` [`00bbd2cc`](#insn-00bbd2cc) → [`00bbd2d0`](#insn-00bbd2d0)
- ブロック [`00bbd2d0`](#insn-00bbd2d0) 範囲 `[['00bbd2d0', '00bbd2d7']]`
  - `UNCONDITIONAL_JUMP` [`00bbd2d4`](#insn-00bbd2d4) → [`00bbd2dc`](#insn-00bbd2dc)
- ブロック [`00bbd2d8`](#insn-00bbd2d8) 範囲 `[['00bbd2d8', '00bbd2db']]`
  - `FALL_THROUGH` [`00bbd2d8`](#insn-00bbd2d8) → [`00bbd2dc`](#insn-00bbd2dc)
- ブロック [`00bbd2dc`](#insn-00bbd2dc) 範囲 `[['00bbd2dc', '00bbd2e7']]`
  - `CONDITIONAL_JUMP` [`00bbd2e4`](#insn-00bbd2e4) → [`00bbd2f4`](#insn-00bbd2f4)
  - `FALL_THROUGH` [`00bbd2e4`](#insn-00bbd2e4) → [`00bbd2e8`](#insn-00bbd2e8)
- ブロック [`00bbd2e8`](#insn-00bbd2e8) 範囲 `[['00bbd2e8', '00bbd2f3']]`
  - `FALL_THROUGH` [`00bbd2f0`](#insn-00bbd2f0) → [`00bbd2f4`](#insn-00bbd2f4)
- ブロック [`00bbd2f4`](#insn-00bbd2f4) 範囲 `[['00bbd2f4', '00bbd31f']]`
- ブロック [`00bbd320`](#insn-00bbd320) 範囲 `[['00bbd320', '00bbd32b']]`

## 命令位置別の参照

- [`00bbd1ec`](#insn-00bbd1ec) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd1f0`](#insn-00bbd1f0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd1f4`](#insn-00bbd1f4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd1f8`](#insn-00bbd1f8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd1fc`](#insn-00bbd1fc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd214`](#insn-00bbd214) → [`00bbd2f4`](#insn-00bbd2f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd220`](#insn-00bbd220) → [`00bbd270`](#insn-00bbd270) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd24c`](#insn-00bbd24c) → [`00bbd25c`](#insn-00bbd25c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd258`](#insn-00bbd258) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bbd26c`](#insn-00bbd26c) → [`00bbd2f4`](#insn-00bbd2f4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd280`](#insn-00bbd280) → [`00bbd320`](#insn-00bbd320) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd290`](#insn-00bbd290) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbd2a0`](#insn-00bbd2a0) → [`00bbd2d8`](#insn-00bbd2d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd2cc`](#insn-00bbd2cc) → [`00bbd2b8`](#insn-00bbd2b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd2d4`](#insn-00bbd2d4) → [`00bbd2dc`](#insn-00bbd2dc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd2e4`](#insn-00bbd2e4) → [`00bbd2f4`](#insn-00bbd2f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd2ec`](#insn-00bbd2ec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbd308`](#insn-00bbd308) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd30c`](#insn-00bbd30c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd310`](#insn-00bbd310) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd314`](#insn-00bbd314) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbd324`](#insn-00bbd324) → `002a934b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbd328`](#insn-00bbd328) → [`00b44f10`](../00b44/00b44f10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b44f10` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbd1ec`](#insn-00bbd1ec)

~~~json
{
  "source": "00bbd1ec",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd1f0`](#insn-00bbd1f0)

~~~json
{
  "source": "00bbd1f0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd1f4`](#insn-00bbd1f4)

~~~json
{
  "source": "00bbd1f4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd1f8`](#insn-00bbd1f8)

~~~json
{
  "source": "00bbd1f8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd1fc`](#insn-00bbd1fc)

~~~json
{
  "source": "00bbd1fc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd214`](#insn-00bbd214)

~~~json
{
  "source": "00bbd214",
  "target": "00bbd2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd220`](#insn-00bbd220)

~~~json
{
  "source": "00bbd220",
  "target": "00bbd270",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd24c`](#insn-00bbd24c)

~~~json
{
  "source": "00bbd24c",
  "target": "00bbd25c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd258`](#insn-00bbd258)

~~~json
{
  "source": "00bbd258",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd26c`](#insn-00bbd26c)

~~~json
{
  "source": "00bbd26c",
  "target": "00bbd2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd280`](#insn-00bbd280)

~~~json
{
  "source": "00bbd280",
  "target": "00bbd320",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd290`](#insn-00bbd290)

~~~json
{
  "source": "00bbd290",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd2a0`](#insn-00bbd2a0)

~~~json
{
  "source": "00bbd2a0",
  "target": "00bbd2d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd2cc`](#insn-00bbd2cc)

~~~json
{
  "source": "00bbd2cc",
  "target": "00bbd2b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd2d4`](#insn-00bbd2d4)

~~~json
{
  "source": "00bbd2d4",
  "target": "00bbd2dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd2e4`](#insn-00bbd2e4)

~~~json
{
  "source": "00bbd2e4",
  "target": "00bbd2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd2ec`](#insn-00bbd2ec)

~~~json
{
  "source": "00bbd2ec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbd308`](#insn-00bbd308)

~~~json
{
  "source": "00bbd308",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd30c`](#insn-00bbd30c)

~~~json
{
  "source": "00bbd30c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd310`](#insn-00bbd310)

~~~json
{
  "source": "00bbd310",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd314`](#insn-00bbd314)

~~~json
{
  "source": "00bbd314",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbd324`](#insn-00bbd324)

~~~json
{
  "source": "00bbd324",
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
- 参照命令 [`00bbd328`](#insn-00bbd328)

~~~json
{
  "source": "00bbd328",
  "target": "00b44f10",
  "target_space": "ram",
  "resolution": "function"
}
~~~

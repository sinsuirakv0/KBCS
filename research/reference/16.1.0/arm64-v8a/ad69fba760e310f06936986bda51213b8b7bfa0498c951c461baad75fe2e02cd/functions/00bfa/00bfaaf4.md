# 00bfaaf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf71b8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-383d263cb40a2ebcb916225b545ef8c8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaaf4",
  "name": "_ZNSt6__ndk14stodERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm",
  "size": 340,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ef315dce7f0e13c1e4860b18b2de75c7a4b8688d01c76fb8b98a6b4de42374bd",
  "source_text_sha256": "ef315dce7f0e13c1e4860b18b2de75c7a4b8688d01c76fb8b98a6b4de42374bd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaaf4",
        "00bfac37"
      ],
      [
        "00bfac3c",
        "00bfac4b"
      ]
    ],
    "bytes_sha256": "34beebfad9382c749f86d46e06d2414f48a9a2a00a6a9dc3d3f566e061a700f7",
    "instruction_count": 85,
    "instruction_bytes": 340,
    "body_bytes": 340,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00444ed0](../00444/00444ed0.md)
- [00bfce1c](../00bfc/00bfce1c.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cd10](../00c5c/00c5cd10.md)
- [00c62ca0](../00c62/00c62ca0.md)
- [00c62d30](../00c62/00c62d30.md)

## 関連文字列（未確認候補）

~~~text
": no conversion"
": out of range"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2501 bytes

~~~c

undefined1  [16]
_ZNSt6__ndk14stodERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm
          (byte *param_1,long *param_2)

{
  wchar_t *__nptr;
  int iVar1;
  int iVar2;
  int *piVar3;
  undefined8 uVar4;
  undefined1 auVar5 [16];
  undefined1 local_70;
  undefined4 local_6f;
  undefined1 local_6b;
  undefined1 local_58;
  undefined4 local_57;
  undefined6 local_53;
  char cStack_4d;
  undefined4 uStack_4c;
  uint local_48;
  undefined4 uStack_44;
  wchar_t *local_38;
  
  local_70 = 8;
  local_6b = 0;
  local_6f = 0x646f7473;
  local_38 = (wchar_t *)0x0;
  __nptr = (wchar_t *)(param_1 + 4);
  if ((*param_1 & 1) != 0) {
    __nptr = *(wchar_t **)(param_1 + 0x10);
  }
  piVar3 = (int *)__errno();
  iVar1 = *piVar3;
  *piVar3 = 0;
  auVar5._0_8_ = wcstod(__nptr,&local_38);
  iVar2 = *piVar3;
  *piVar3 = iVar1;
  if (iVar2 != 0x22) {
    if ((long)local_38 - (long)__nptr != 0) {
      if (param_2 != (long *)0x0) {
        *param_2 = (long)local_38 - (long)__nptr >> 2;
      }
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_70);
      auVar5._8_8_ = 0;
      return auVar5;
    }
    local_58 = 0x26;
    uStack_44 = 0;
    local_57 = local_6f;
    local_53 = (undefined6)s___no_conversion_002a81b9._0_7_;
    cStack_4d = SUB71(s___no_conversion_002a81b9._0_7_,6);
    uStack_4c = (undefined4)CONCAT71(s___no_conversion_002a81b9._8_7_,s___no_conversion_002a81b9[7])
    ;
    local_48 = SUB74(s___no_conversion_002a81b9._8_7_,3);
    uVar4 = FUN_00bfce1c((ulong)&local_58 | 1);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_58);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_70);
                    /* WARNING: Subroutine does not return */
    FUN_00c58bac(uVar4);
  }
  local_58 = 0x24;
  uStack_44 = 0;
  local_57 = local_6f;
  local_53._0_1_ = s___out_of_range_002baae1[0];
  local_53._1_1_ = s___out_of_range_002baae1[1];
  local_53._2_1_ = s___out_of_range_002baae1[2];
  local_53._3_1_ = s___out_of_range_002baae1[3];
  local_53._4_1_ = s___out_of_range_002baae1[4];
  local_53._5_1_ = s___out_of_range_002baae1[5];
  cStack_4d = (char)s___out_of_range_002baae1._6_2_;
  uStack_4c = (undefined4)
              (CONCAT62(s___out_of_range_002baae1._8_6_,s___out_of_range_002baae1._6_2_) >> 8);
  local_48 = (uint)SUB63(s___out_of_range_002baae1._8_6_,3);
                    /* WARNING: Subroutine does not return */
  FUN_00444ed0((ulong)&local_58 | 1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfaaf4"></a> `00bfaaf4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaaf8"></a> `00bfaaf8` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bfaafc"></a> `00bfaafc` | `e8 1b 00 fd` | str d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfab00"></a> `00bfab00` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfab04"></a> `00bfab04` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfab08"></a> `00bfab08` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bfab0c"></a> `00bfab0c` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bfab10"></a> `00bfab10` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfab14"></a> `00bfab14` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfab18"></a> `00bfab18` | `0a 10 00 91` | add x10,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00bfab1c"></a> `00bfab1c` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bfab20"></a> `00bfab20` | `68 8e 8e 52` | mov w8,#0x7473 | `FALL_THROUGH`
<a id="insn-00bfab24"></a> `00bfab24` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bfab28"></a> `00bfab28` | `e8 8d ac 72` | movk w8,#0x646f, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfab2c"></a> `00bfab2c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfab30"></a> `00bfab30` | `ff 17 00 39` | strb wzr,[sp, #0x5] | `FALL_THROUGH`
<a id="insn-00bfab34"></a> `00bfab34` | `e8 13 00 b8` | stur w8,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bfab38"></a> `00bfab38` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfab3c"></a> `00bfab3c` | `bf 83 1f f8` | stur xzr,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bfab40"></a> `00bfab40` | `54 01 88 9a` | csel x20,x10,x8,eq | `FALL_THROUGH`
<a id="insn-00bfab44"></a> `00bfab44` | `73 88 01 94` | bl 0x00c5cd10 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab48"></a> `00bfab48` | `16 00 40 b9` | ldr w22,[x0] | `FALL_THROUGH`
<a id="insn-00bfab4c"></a> `00bfab4c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfab50"></a> `00bfab50` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfab54"></a> `00bfab54` | `a1 23 00 d1` | sub x1,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00bfab58"></a> `00bfab58` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfab5c"></a> `00bfab5c` | `75 a0 01 94` | bl 0x00c62d30 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab60"></a> `00bfab60` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00bfab64"></a> `00bfab64` | `b6 02 00 b9` | str w22,[x21] | `FALL_THROUGH`
<a id="insn-00bfab68"></a> `00bfab68` | `1f 89 00 71` | cmp w8,#0x22 | `FALL_THROUGH`
<a id="insn-00bfab6c"></a> `00bfab6c` | `40 02 00 54` | b.eq 0x00bfabb4 | `CONDITIONAL_JUMP`
<a id="insn-00bfab70"></a> `00bfab70` | `a8 83 5f f8` | ldur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bfab74"></a> `00bfab74` | `08 01 14 eb` | subs x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00bfab78"></a> `00bfab78` | `a0 03 00 54` | b.eq 0x00bfabec | `CONDITIONAL_JUMP`
<a id="insn-00bfab7c"></a> `00bfab7c` | `08 40 60 1e` | fmov d8,d0 | `FALL_THROUGH`
<a id="insn-00bfab80"></a> `00bfab80` | `73 00 00 b4` | cbz x19,0x00bfab8c | `CONDITIONAL_JUMP`
<a id="insn-00bfab84"></a> `00bfab84` | `08 fd 42 93` | asr x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00bfab88"></a> `00bfab88` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfab8c"></a> `00bfab8c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfab90"></a> `00bfab90` | `44 a0 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfab94"></a> `00bfab94` | `00 41 60 1e` | fmov d0,d8 | `FALL_THROUGH`
<a id="insn-00bfab98"></a> `00bfab98` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bfab9c"></a> `00bfab9c` | `e8 1b 40 fd` | ldr d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bfaba0"></a> `00bfaba0` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfaba4"></a> `00bfaba4` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bfaba8"></a> `00bfaba8` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bfabac"></a> `00bfabac` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfabb0"></a> `00bfabb0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfabb4"></a> `00bfabb4` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00bfabb8"></a> `00bfabb8` | `0a b6 ff 90` | adrp x10,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bfabbc"></a> `00bfabbc` | `4a 85 2b 91` | add x10,x10,#0xae1 | `FALL_THROUGH`
<a id="insn-00bfabc0"></a> `00bfabc0` | `e9 13 40 b8` | ldur w9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bfabc4"></a> `00bfabc4` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfabc8"></a> `00bfabc8` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bfabcc"></a> `00bfabcc` | `4a 61 40 f8` | ldur x10,[x10, #0x6] | `FALL_THROUGH`
<a id="insn-00bfabd0"></a> `00bfabd0` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfabd4"></a> `00bfabd4` | `e9 93 01 b8` | stur w9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-00bfabd8"></a> `00bfabd8` | `e8 d3 01 f8` | stur x8,[sp, #0x1d] | `FALL_THROUGH`
<a id="insn-00bfabdc"></a> `00bfabdc` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfabe0"></a> `00bfabe0` | `ea 33 02 f8` | stur x10,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00bfabe4"></a> `00bfabe4` | `00 01 40 b2` | orr x0,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfabe8"></a> `00bfabe8` | `ba 28 e1 97` | bl 0x00444ed0 | `CALL_TERMINATOR`
<a id="insn-00bfabec"></a> `00bfabec` | `c8 04 80 52` | mov w8,#0x26 | `FALL_THROUGH`
<a id="insn-00bfabf0"></a> `00bfabf0` | `6a b5 ff d0` | adrp x10,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bfabf4"></a> `00bfabf4` | `4a e5 06 91` | add x10,x10,#0x1b9 | `FALL_THROUGH`
<a id="insn-00bfabf8"></a> `00bfabf8` | `e9 13 40 b8` | ldur w9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bfabfc"></a> `00bfabfc` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfac00"></a> `00bfac00` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bfac04"></a> `00bfac04` | `4a 71 40 f8` | ldur x10,[x10, #0x7] | `FALL_THROUGH`
<a id="insn-00bfac08"></a> `00bfac08` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bfac0c"></a> `00bfac0c` | `e9 93 01 b8` | stur w9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-00bfac10"></a> `00bfac10` | `e8 d3 01 f8` | stur x8,[sp, #0x1d] | `FALL_THROUGH`
<a id="insn-00bfac14"></a> `00bfac14` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfac18"></a> `00bfac18` | `ea 43 02 f8` | stur x10,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00bfac1c"></a> `00bfac1c` | `00 01 40 b2` | orr x0,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfac20"></a> `00bfac20` | `7f 08 00 94` | bl 0x00bfce1c | `UNCONDITIONAL_CALL`
<a id="insn-00bfac24"></a> `00bfac24` | `01 00 00 14` | b 0x00bfac28 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfac28"></a> `00bfac28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfac2c"></a> `00bfac2c` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfac30"></a> `00bfac30` | `1c a0 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac34"></a> `00bfac34` | `02 00 00 14` | b 0x00bfac3c | `UNCONDITIONAL_JUMP`
<a id="insn-00bfac3c"></a> `00bfac3c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bfac40"></a> `00bfac40` | `18 a0 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfac44"></a> `00bfac44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfac48"></a> `00bfac48` | `d9 77 01 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfaaf4`](#insn-00bfaaf4) 範囲 `[['00bfaaf4', '00bfab6f']]`
  - `CONDITIONAL_JUMP` [`00bfab6c`](#insn-00bfab6c) → [`00bfabb4`](#insn-00bfabb4)
  - `FALL_THROUGH` [`00bfab6c`](#insn-00bfab6c) → [`00bfab70`](#insn-00bfab70)
- ブロック [`00bfab70`](#insn-00bfab70) 範囲 `[['00bfab70', '00bfab7b']]`
  - `CONDITIONAL_JUMP` [`00bfab78`](#insn-00bfab78) → [`00bfabec`](#insn-00bfabec)
  - `FALL_THROUGH` [`00bfab78`](#insn-00bfab78) → [`00bfab7c`](#insn-00bfab7c)
- ブロック [`00bfab7c`](#insn-00bfab7c) 範囲 `[['00bfab7c', '00bfab83']]`
  - `CONDITIONAL_JUMP` [`00bfab80`](#insn-00bfab80) → [`00bfab8c`](#insn-00bfab8c)
  - `FALL_THROUGH` [`00bfab80`](#insn-00bfab80) → [`00bfab84`](#insn-00bfab84)
- ブロック [`00bfab84`](#insn-00bfab84) 範囲 `[['00bfab84', '00bfab8b']]`
  - `FALL_THROUGH` [`00bfab88`](#insn-00bfab88) → [`00bfab8c`](#insn-00bfab8c)
- ブロック [`00bfab8c`](#insn-00bfab8c) 範囲 `[['00bfab8c', '00bfabb3']]`
- ブロック [`00bfabb4`](#insn-00bfabb4) 範囲 `[['00bfabb4', '00bfabeb']]`
- ブロック [`00bfabec`](#insn-00bfabec) 範囲 `[['00bfabec', '00bfac27']]`
  - `UNCONDITIONAL_JUMP` [`00bfac24`](#insn-00bfac24) → [`00bfac28`](#insn-00bfac28)
- ブロック [`00bfac28`](#insn-00bfac28) 範囲 `[['00bfac28', '00bfac37']]`
  - `UNCONDITIONAL_JUMP` [`00bfac34`](#insn-00bfac34) → [`00bfac3c`](#insn-00bfac3c)
- ブロック [`00bfac3c`](#insn-00bfac3c) 範囲 `[['00bfac3c', '00bfac4b']]`

## 命令位置別の参照

- [`00bfaafc`](#insn-00bfaafc) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab00`](#insn-00bfab00) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab04`](#insn-00bfab04) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab08`](#insn-00bfab08) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab1c`](#insn-00bfab1c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab30`](#insn-00bfab30) → `Stack[-0x6b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab34`](#insn-00bfab34) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab3c`](#insn-00bfab3c) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab44`](#insn-00bfab44) → [`00c5cd10`](../00c5c/00c5cd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd10` · 推定シンボル `None` · 推定型 `None`
- [`00bfab5c`](#insn-00bfab5c) → [`00c62d30`](../00c62/00c62d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d30` · 推定シンボル `None` · 推定型 `None`
- [`00bfab6c`](#insn-00bfab6c) → [`00bfabb4`](#insn-00bfabb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab70`](#insn-00bfab70) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab78`](#insn-00bfab78) → [`00bfabec`](#insn-00bfabec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab80`](#insn-00bfab80) → [`00bfab8c`](#insn-00bfab8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab90`](#insn-00bfab90) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfab98`](#insn-00bfab98) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfab9c`](#insn-00bfab9c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaba0`](#insn-00bfaba0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaba4`](#insn-00bfaba4) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabc0`](#insn-00bfabc0) → `Stack[-0x6f]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabc4`](#insn-00bfabc4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabc8`](#insn-00bfabc8) → `002baae1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfabcc`](#insn-00bfabcc) → `002baae7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfabd0`](#insn-00bfabd0) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabd4`](#insn-00bfabd4) → `Stack[-0x57]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabd8`](#insn-00bfabd8) → `Stack[-0x53]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabe0`](#insn-00bfabe0) → `Stack[-0x4d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabe8`](#insn-00bfabe8) → [`00444ed0`](../00444/00444ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00444ed0` · 推定シンボル `None` · 推定型 `None`
- [`00bfabf8`](#insn-00bfabf8) → `Stack[-0x6f]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfabfc`](#insn-00bfabfc) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac00`](#insn-00bfac00) → `002a81b9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfac04`](#insn-00bfac04) → `002a81c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfac08`](#insn-00bfac08) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac0c`](#insn-00bfac0c) → `Stack[-0x57]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac10`](#insn-00bfac10) → `Stack[-0x53]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac18`](#insn-00bfac18) → `Stack[-0x4c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac20`](#insn-00bfac20) → [`00bfce1c`](../00bfc/00bfce1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfce1c` · 推定シンボル `None` · 推定型 `None`
- [`00bfac24`](#insn-00bfac24) → [`00bfac28`](#insn-00bfac28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac30`](#insn-00bfac30) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfac34`](#insn-00bfac34) → [`00bfac3c`](#insn-00bfac3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac40`](#insn-00bfac40) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfac48`](#insn-00bfac48) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaafc`](#insn-00bfaafc)

~~~json
{
  "source": "00bfaafc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab00`](#insn-00bfab00)

~~~json
{
  "source": "00bfab00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab04`](#insn-00bfab04)

~~~json
{
  "source": "00bfab04",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab08`](#insn-00bfab08)

~~~json
{
  "source": "00bfab08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab1c`](#insn-00bfab1c)

~~~json
{
  "source": "00bfab1c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab30`](#insn-00bfab30)

~~~json
{
  "source": "00bfab30",
  "target": "Stack[-0x6b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab34`](#insn-00bfab34)

~~~json
{
  "source": "00bfab34",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab3c`](#insn-00bfab3c)

~~~json
{
  "source": "00bfab3c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab44`](#insn-00bfab44)

~~~json
{
  "source": "00bfab44",
  "target": "00c5cd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab5c`](#insn-00bfab5c)

~~~json
{
  "source": "00bfab5c",
  "target": "00c62d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab6c`](#insn-00bfab6c)

~~~json
{
  "source": "00bfab6c",
  "target": "00bfabb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab70`](#insn-00bfab70)

~~~json
{
  "source": "00bfab70",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab78`](#insn-00bfab78)

~~~json
{
  "source": "00bfab78",
  "target": "00bfabec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab80`](#insn-00bfab80)

~~~json
{
  "source": "00bfab80",
  "target": "00bfab8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab90`](#insn-00bfab90)

~~~json
{
  "source": "00bfab90",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfab98`](#insn-00bfab98)

~~~json
{
  "source": "00bfab98",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfab9c`](#insn-00bfab9c)

~~~json
{
  "source": "00bfab9c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaba0`](#insn-00bfaba0)

~~~json
{
  "source": "00bfaba0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaba4`](#insn-00bfaba4)

~~~json
{
  "source": "00bfaba4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabc0`](#insn-00bfabc0)

~~~json
{
  "source": "00bfabc0",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabc4`](#insn-00bfabc4)

~~~json
{
  "source": "00bfabc4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabc8`](#insn-00bfabc8)

~~~json
{
  "source": "00bfabc8",
  "target": "002baae1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baae1",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "3a206f7574206f662072616e676500",
  "capture_start": "002baae1",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfabcc`](#insn-00bfabcc)

~~~json
{
  "source": "00bfabcc",
  "target": "002baae7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baae1",
  "offset": 6,
  "size": 15,
  "datatype": "string",
  "bytes": "3a206f7574206f662072616e676500",
  "capture_start": "002baae1",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfabd0`](#insn-00bfabd0)

~~~json
{
  "source": "00bfabd0",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabd4`](#insn-00bfabd4)

~~~json
{
  "source": "00bfabd4",
  "target": "Stack[-0x57]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabd8`](#insn-00bfabd8)

~~~json
{
  "source": "00bfabd8",
  "target": "Stack[-0x53]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabe0`](#insn-00bfabe0)

~~~json
{
  "source": "00bfabe0",
  "target": "Stack[-0x4d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabe8`](#insn-00bfabe8)

~~~json
{
  "source": "00bfabe8",
  "target": "00444ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfabf8`](#insn-00bfabf8)

~~~json
{
  "source": "00bfabf8",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfabfc`](#insn-00bfabfc)

~~~json
{
  "source": "00bfabfc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac00`](#insn-00bfac00)

~~~json
{
  "source": "00bfac00",
  "target": "002a81b9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81b9",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "3a206e6f20636f6e76657273696f6e00",
  "capture_start": "002a81b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfac04`](#insn-00bfac04)

~~~json
{
  "source": "00bfac04",
  "target": "002a81c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81b9",
  "offset": 7,
  "size": 16,
  "datatype": "string",
  "bytes": "3a206e6f20636f6e76657273696f6e00",
  "capture_start": "002a81b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bfac08`](#insn-00bfac08)

~~~json
{
  "source": "00bfac08",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac0c`](#insn-00bfac0c)

~~~json
{
  "source": "00bfac0c",
  "target": "Stack[-0x57]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac10`](#insn-00bfac10)

~~~json
{
  "source": "00bfac10",
  "target": "Stack[-0x53]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac18`](#insn-00bfac18)

~~~json
{
  "source": "00bfac18",
  "target": "Stack[-0x4c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac20`](#insn-00bfac20)

~~~json
{
  "source": "00bfac20",
  "target": "00bfce1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac24`](#insn-00bfac24)

~~~json
{
  "source": "00bfac24",
  "target": "00bfac28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac30`](#insn-00bfac30)

~~~json
{
  "source": "00bfac30",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac34`](#insn-00bfac34)

~~~json
{
  "source": "00bfac34",
  "target": "00bfac3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac40`](#insn-00bfac40)

~~~json
{
  "source": "00bfac40",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfac48`](#insn-00bfac48)

~~~json
{
  "source": "00bfac48",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

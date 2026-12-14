# 00bfac4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf7310`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-b5c74bbbae967be7c22b0cc6ca9fd1bf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfac4c",
  "name": "_ZNSt6__ndk15stoldERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm",
  "size": 360,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2f4541426875af1da9c23e32c118e78d4f86aa559d7d40c2f72e42357fa56255",
  "source_text_sha256": "2f4541426875af1da9c23e32c118e78d4f86aa559d7d40c2f72e42357fa56255",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfac4c",
        "00bfada3"
      ],
      [
        "00bfada8",
        "00bfadb7"
      ]
    ],
    "bytes_sha256": "150fb3c6090d0b1b2de6ad1504fa783507e67b873f95a29aa8602e13649bbb6e",
    "instruction_count": 90,
    "instruction_bytes": 360,
    "body_bytes": 360,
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
- [00c62d40](../00c62/00c62d40.md)

## 関連文字列（未確認候補）

~~~text
": no conversion"
": out of range"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2811 bytes

~~~c

undefined1  [16]
_ZNSt6__ndk15stoldERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm
          (byte *param_1,long *param_2)

{
  wchar_t *__nptr;
  int iVar1;
  int iVar2;
  undefined1 auVar3 [16];
  int *piVar4;
  undefined8 uVar5;
  undefined4 *puVar6;
  double dVar7;
  undefined8 extraout_var;
  undefined1 local_68;
  undefined4 local_67;
  undefined2 local_63;
  wchar_t *local_50;
  undefined1 local_48;
  undefined4 local_47;
  undefined1 local_43;
  undefined6 local_42;
  char cStack_3c;
  char cStack_3b;
  undefined2 uStack_3a;
  undefined4 local_38;
  uint uStack_34;
  
  local_68 = 10;
  local_50 = (wchar_t *)0x0;
  local_67 = 0x6c6f7473;
  local_63 = 100;
  __nptr = (wchar_t *)(param_1 + 4);
  if ((*param_1 & 1) != 0) {
    __nptr = *(wchar_t **)(param_1 + 0x10);
  }
  piVar4 = (int *)__errno();
  iVar1 = *piVar4;
  *piVar4 = 0;
  dVar7 = wcstold(__nptr,&local_50);
  iVar2 = *piVar4;
  *piVar4 = iVar1;
  puVar6 = (undefined4 *)((ulong)&local_68 | 1);
  if (iVar2 != 0x22) {
    if ((long)local_50 - (long)__nptr != 0) {
      if (param_2 != (long *)0x0) {
        *param_2 = (long)local_50 - (long)__nptr >> 2;
      }
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_68);
      auVar3._8_8_ = extraout_var;
      auVar3._0_8_ = dVar7;
      return auVar3;
    }
    local_47 = *puVar6;
    local_43 = *(undefined1 *)(puVar6 + 1);
    local_48 = 0x28;
    local_42 = (undefined6)s___no_conversion_002a81b9._0_7_;
    cStack_3c = SUB71(s___no_conversion_002a81b9._0_7_,6);
    cStack_3b = s___no_conversion_002a81b9[7];
    uStack_3a = (undefined2)s___no_conversion_002a81b9._8_7_;
    local_38 = SUB74(s___no_conversion_002a81b9._8_7_,2);
    uStack_34 = (uint)SUB71(s___no_conversion_002a81b9._8_7_,6);
    uVar5 = FUN_00bfce1c((ulong)&local_48 | 1);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_48);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_68);
                    /* WARNING: Subroutine does not return */
    FUN_00c58bac(uVar5);
  }
  local_47 = *puVar6;
  local_43 = *(undefined1 *)(puVar6 + 1);
  local_48 = 0x26;
  uStack_34 = 0;
  local_42._0_1_ = s___out_of_range_002baae1[0];
  local_42._1_1_ = s___out_of_range_002baae1[1];
  local_42._2_1_ = s___out_of_range_002baae1[2];
  local_42._3_1_ = s___out_of_range_002baae1[3];
  local_42._4_1_ = s___out_of_range_002baae1[4];
  local_42._5_1_ = s___out_of_range_002baae1[5];
  cStack_3c = (char)s___out_of_range_002baae1._6_2_;
  cStack_3b = SUB21(s___out_of_range_002baae1._6_2_,1);
  uStack_3a = (undefined2)s___out_of_range_002baae1._8_6_;
  local_38 = SUB64(s___out_of_range_002baae1._8_6_,2);
                    /* WARNING: Subroutine does not return */
  FUN_00444ed0((ulong)&local_48 | 1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfac4c"></a> `00bfac4c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfac50"></a> `00bfac50` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bfac54"></a> `00bfac54` | `fd 7b 05 a9` | stp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfac58"></a> `00bfac58` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bfac5c"></a> `00bfac5c` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bfac60"></a> `00bfac60` | `fd 43 01 91` | add x29,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bfac64"></a> `00bfac64` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-00bfac68"></a> `00bfac68` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfac6c"></a> `00bfac6c` | `0a 08 40 f9` | ldr x10,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfac70"></a> `00bfac70` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bfac74"></a> `00bfac74` | `68 8e 8e 52` | mov w8,#0x7473 | `FALL_THROUGH`
<a id="insn-00bfac78"></a> `00bfac78` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bfac7c"></a> `00bfac7c` | `e8 8d ad 72` | movk w8,#0x6c6f, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfac80"></a> `00bfac80` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfac84"></a> `00bfac84` | `bf 03 1e f8` | stur xzr,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00bfac88"></a> `00bfac88` | `e8 93 01 b8` | stur w8,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-00bfac8c"></a> `00bfac8c` | `88 0c 80 52` | mov w8,#0x64 | `FALL_THROUGH`
<a id="insn-00bfac90"></a> `00bfac90` | `e8 d3 01 78` | sturh w8,[sp, #0x1d] | `FALL_THROUGH`
<a id="insn-00bfac94"></a> `00bfac94` | `08 10 00 91` | add x8,x0,#0x4 | `FALL_THROUGH`
<a id="insn-00bfac98"></a> `00bfac98` | `14 01 8a 9a` | csel x20,x8,x10,eq | `FALL_THROUGH`
<a id="insn-00bfac9c"></a> `00bfac9c` | `1d 88 01 94` | bl 0x00c5cd10 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaca0"></a> `00bfaca0` | `16 00 40 b9` | ldr w22,[x0] | `FALL_THROUGH`
<a id="insn-00bfaca4"></a> `00bfaca4` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bfaca8"></a> `00bfaca8` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00bfacac"></a> `00bfacac` | `a1 83 00 d1` | sub x1,x29,#0x20 | `FALL_THROUGH`
<a id="insn-00bfacb0"></a> `00bfacb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bfacb4"></a> `00bfacb4` | `23 a0 01 94` | bl 0x00c62d40 | `UNCONDITIONAL_CALL`
<a id="insn-00bfacb8"></a> `00bfacb8` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00bfacbc"></a> `00bfacbc` | `e9 63 00 91` | add x9,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfacc0"></a> `00bfacc0` | `b6 02 00 b9` | str w22,[x21] | `FALL_THROUGH`
<a id="insn-00bfacc4"></a> `00bfacc4` | `1f 89 00 71` | cmp w8,#0x22 | `FALL_THROUGH`
<a id="insn-00bfacc8"></a> `00bfacc8` | `28 01 40 b2` | orr x8,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaccc"></a> `00bfaccc` | `20 02 00 54` | b.eq 0x00bfad10 | `CONDITIONAL_JUMP`
<a id="insn-00bfacd0"></a> `00bfacd0` | `a9 03 5e f8` | ldur x9,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00bfacd4"></a> `00bfacd4` | `29 01 14 eb` | subs x9,x9,x20 | `FALL_THROUGH`
<a id="insn-00bfacd8"></a> `00bfacd8` | `c0 03 00 54` | b.eq 0x00bfad50 | `CONDITIONAL_JUMP`
<a id="insn-00bfacdc"></a> `00bfacdc` | `e0 03 80 3d` | str q0,[sp] | `FALL_THROUGH`
<a id="insn-00bface0"></a> `00bface0` | `73 00 00 b4` | cbz x19,0x00bfacec | `CONDITIONAL_JUMP`
<a id="insn-00bface4"></a> `00bface4` | `28 fd 42 93` | asr x8,x9,#0x2 | `FALL_THROUGH`
<a id="insn-00bface8"></a> `00bface8` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bfacec"></a> `00bfacec` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfacf0"></a> `00bfacf0` | `ec 9f 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfacf4"></a> `00bfacf4` | `e0 03 c0 3d` | ldr q0,[sp] | `FALL_THROUGH`
<a id="insn-00bfacf8"></a> `00bfacf8` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bfacfc"></a> `00bfacfc` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bfad00"></a> `00bfad00` | `fd 7b 45 a9` | ldp x29,x30,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bfad04"></a> `00bfad04` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bfad08"></a> `00bfad08` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfad0c"></a> `00bfad0c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfad10"></a> `00bfad10` | `c9 04 80 52` | mov w9,#0x26 | `FALL_THROUGH`
<a id="insn-00bfad14"></a> `00bfad14` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00bfad18"></a> `00bfad18` | `08 11 40 39` | ldrb w8,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00bfad1c"></a> `00bfad1c` | `a9 83 1e 38` | sturb w9,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfad20"></a> `00bfad20` | `09 b6 ff 90` | adrp x9,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bfad24"></a> `00bfad24` | `29 85 2b 91` | add x9,x9,#0xae1 | `FALL_THROUGH`
<a id="insn-00bfad28"></a> `00bfad28` | `2b 01 40 f9` | ldr x11,[x9] | `FALL_THROUGH`
<a id="insn-00bfad2c"></a> `00bfad2c` | `a8 d3 1e 38` | sturb w8,[x29, #-0x13] | `FALL_THROUGH`
<a id="insn-00bfad30"></a> `00bfad30` | `28 61 40 f8` | ldur x8,[x9, #0x6] | `FALL_THROUGH`
<a id="insn-00bfad34"></a> `00bfad34` | `bf 83 1f f8` | stur xzr,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bfad38"></a> `00bfad38` | `a9 63 00 d1` | sub x9,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfad3c"></a> `00bfad3c` | `aa 93 1e b8` | stur w10,[x29, #-0x17] | `FALL_THROUGH`
<a id="insn-00bfad40"></a> `00bfad40` | `ab e3 1e f8` | stur x11,[x29, #-0x12] | `FALL_THROUGH`
<a id="insn-00bfad44"></a> `00bfad44` | `a8 43 1f f8` | stur x8,[x29, #-0xc] | `FALL_THROUGH`
<a id="insn-00bfad48"></a> `00bfad48` | `20 01 40 b2` | orr x0,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfad4c"></a> `00bfad4c` | `61 28 e1 97` | bl 0x00444ed0 | `CALL_TERMINATOR`
<a id="insn-00bfad50"></a> `00bfad50` | `09 05 80 52` | mov w9,#0x28 | `FALL_THROUGH`
<a id="insn-00bfad54"></a> `00bfad54` | `0a 01 40 b9` | ldr w10,[x8] | `FALL_THROUGH`
<a id="insn-00bfad58"></a> `00bfad58` | `08 11 40 39` | ldrb w8,[x8, #0x4] | `FALL_THROUGH`
<a id="insn-00bfad5c"></a> `00bfad5c` | `a9 83 1e 38` | sturb w9,[x29, #-0x18] | `FALL_THROUGH`
<a id="insn-00bfad60"></a> `00bfad60` | `69 b5 ff d0` | adrp x9,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bfad64"></a> `00bfad64` | `29 e5 06 91` | add x9,x9,#0x1b9 | `FALL_THROUGH`
<a id="insn-00bfad68"></a> `00bfad68` | `2b 01 40 f9` | ldr x11,[x9] | `FALL_THROUGH`
<a id="insn-00bfad6c"></a> `00bfad6c` | `a8 d3 1e 38` | sturb w8,[x29, #-0x13] | `FALL_THROUGH`
<a id="insn-00bfad70"></a> `00bfad70` | `28 71 40 f8` | ldur x8,[x9, #0x7] | `FALL_THROUGH`
<a id="insn-00bfad74"></a> `00bfad74` | `bf 83 1f f8` | stur xzr,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bfad78"></a> `00bfad78` | `a9 63 00 d1` | sub x9,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfad7c"></a> `00bfad7c` | `aa 93 1e b8` | stur w10,[x29, #-0x17] | `FALL_THROUGH`
<a id="insn-00bfad80"></a> `00bfad80` | `ab e3 1e f8` | stur x11,[x29, #-0x12] | `FALL_THROUGH`
<a id="insn-00bfad84"></a> `00bfad84` | `a8 53 1f f8` | stur x8,[x29, #-0xb] | `FALL_THROUGH`
<a id="insn-00bfad88"></a> `00bfad88` | `20 01 40 b2` | orr x0,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bfad8c"></a> `00bfad8c` | `24 08 00 94` | bl 0x00bfce1c | `UNCONDITIONAL_CALL`
<a id="insn-00bfad90"></a> `00bfad90` | `01 00 00 14` | b 0x00bfad94 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfad94"></a> `00bfad94` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfad98"></a> `00bfad98` | `a0 63 00 d1` | sub x0,x29,#0x18 | `FALL_THROUGH`
<a id="insn-00bfad9c"></a> `00bfad9c` | `c1 9f 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfada0"></a> `00bfada0` | `02 00 00 14` | b 0x00bfada8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bfada8"></a> `00bfada8` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bfadac"></a> `00bfadac` | `bd 9f 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfadb0"></a> `00bfadb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bfadb4"></a> `00bfadb4` | `7e 77 01 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfac4c`](#insn-00bfac4c) 範囲 `[['00bfac4c', '00bfaccf']]`
  - `CONDITIONAL_JUMP` [`00bfaccc`](#insn-00bfaccc) → [`00bfad10`](#insn-00bfad10)
  - `FALL_THROUGH` [`00bfaccc`](#insn-00bfaccc) → [`00bfacd0`](#insn-00bfacd0)
- ブロック [`00bfacd0`](#insn-00bfacd0) 範囲 `[['00bfacd0', '00bfacdb']]`
  - `CONDITIONAL_JUMP` [`00bfacd8`](#insn-00bfacd8) → [`00bfad50`](#insn-00bfad50)
  - `FALL_THROUGH` [`00bfacd8`](#insn-00bfacd8) → [`00bfacdc`](#insn-00bfacdc)
- ブロック [`00bfacdc`](#insn-00bfacdc) 範囲 `[['00bfacdc', '00bface3']]`
  - `CONDITIONAL_JUMP` [`00bface0`](#insn-00bface0) → [`00bfacec`](#insn-00bfacec)
  - `FALL_THROUGH` [`00bface0`](#insn-00bface0) → [`00bface4`](#insn-00bface4)
- ブロック [`00bface4`](#insn-00bface4) 範囲 `[['00bface4', '00bfaceb']]`
  - `FALL_THROUGH` [`00bface8`](#insn-00bface8) → [`00bfacec`](#insn-00bfacec)
- ブロック [`00bfacec`](#insn-00bfacec) 範囲 `[['00bfacec', '00bfad0f']]`
- ブロック [`00bfad10`](#insn-00bfad10) 範囲 `[['00bfad10', '00bfad4f']]`
- ブロック [`00bfad50`](#insn-00bfad50) 範囲 `[['00bfad50', '00bfad93']]`
  - `UNCONDITIONAL_JUMP` [`00bfad90`](#insn-00bfad90) → [`00bfad94`](#insn-00bfad94)
- ブロック [`00bfad94`](#insn-00bfad94) 範囲 `[['00bfad94', '00bfada3']]`
  - `UNCONDITIONAL_JUMP` [`00bfada0`](#insn-00bfada0) → [`00bfada8`](#insn-00bfada8)
- ブロック [`00bfada8`](#insn-00bfada8) 範囲 `[['00bfada8', '00bfadb7']]`

## 命令位置別の参照

- [`00bfac54`](#insn-00bfac54) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac58`](#insn-00bfac58) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac5c`](#insn-00bfac5c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac70`](#insn-00bfac70) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac84`](#insn-00bfac84) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac88`](#insn-00bfac88) → `Stack[-0x67]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac90`](#insn-00bfac90) → `Stack[-0x63]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfac9c`](#insn-00bfac9c) → [`00c5cd10`](../00c5c/00c5cd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd10` · 推定シンボル `None` · 推定型 `None`
- [`00bfacb4`](#insn-00bfacb4) → [`00c62d40`](../00c62/00c62d40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62d40` · 推定シンボル `None` · 推定型 `None`
- [`00bfaccc`](#insn-00bfaccc) → [`00bfad10`](#insn-00bfad10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacd0`](#insn-00bfacd0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacd8`](#insn-00bfacd8) → [`00bfad50`](#insn-00bfad50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacdc`](#insn-00bfacdc) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bface0`](#insn-00bface0) → [`00bfacec`](#insn-00bfacec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacf0`](#insn-00bfacf0) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfacf4`](#insn-00bfacf4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacf8`](#insn-00bfacf8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfacfc`](#insn-00bfacfc) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad00`](#insn-00bfad00) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad1c`](#insn-00bfad1c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad28`](#insn-00bfad28) → `002baae1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfad2c`](#insn-00bfad2c) → `Stack[-0x43]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad30`](#insn-00bfad30) → `002baae7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfad34`](#insn-00bfad34) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad3c`](#insn-00bfad3c) → `Stack[-0x47]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad40`](#insn-00bfad40) → `Stack[-0x42]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad44`](#insn-00bfad44) → `Stack[-0x3c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad4c`](#insn-00bfad4c) → [`00444ed0`](../00444/00444ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00444ed0` · 推定シンボル `None` · 推定型 `None`
- [`00bfad5c`](#insn-00bfad5c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad68`](#insn-00bfad68) → `002a81b9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfad6c`](#insn-00bfad6c) → `Stack[-0x43]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad70`](#insn-00bfad70) → `002a81c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bfad74`](#insn-00bfad74) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad7c`](#insn-00bfad7c) → `Stack[-0x47]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad80`](#insn-00bfad80) → `Stack[-0x42]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad84`](#insn-00bfad84) → `Stack[-0x3b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad8c`](#insn-00bfad8c) → [`00bfce1c`](../00bfc/00bfce1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfce1c` · 推定シンボル `None` · 推定型 `None`
- [`00bfad90`](#insn-00bfad90) → [`00bfad94`](#insn-00bfad94) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfad9c`](#insn-00bfad9c) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfada0`](#insn-00bfada0) → [`00bfada8`](#insn-00bfada8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfadac`](#insn-00bfadac) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bfadb4`](#insn-00bfadb4) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfac54`](#insn-00bfac54)

~~~json
{
  "source": "00bfac54",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac58`](#insn-00bfac58)

~~~json
{
  "source": "00bfac58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac5c`](#insn-00bfac5c)

~~~json
{
  "source": "00bfac5c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac70`](#insn-00bfac70)

~~~json
{
  "source": "00bfac70",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac84`](#insn-00bfac84)

~~~json
{
  "source": "00bfac84",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac88`](#insn-00bfac88)

~~~json
{
  "source": "00bfac88",
  "target": "Stack[-0x67]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac90`](#insn-00bfac90)

~~~json
{
  "source": "00bfac90",
  "target": "Stack[-0x63]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfac9c`](#insn-00bfac9c)

~~~json
{
  "source": "00bfac9c",
  "target": "00c5cd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfacb4`](#insn-00bfacb4)

~~~json
{
  "source": "00bfacb4",
  "target": "00c62d40",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaccc`](#insn-00bfaccc)

~~~json
{
  "source": "00bfaccc",
  "target": "00bfad10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacd0`](#insn-00bfacd0)

~~~json
{
  "source": "00bfacd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacd8`](#insn-00bfacd8)

~~~json
{
  "source": "00bfacd8",
  "target": "00bfad50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacdc`](#insn-00bfacdc)

~~~json
{
  "source": "00bfacdc",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bface0`](#insn-00bface0)

~~~json
{
  "source": "00bface0",
  "target": "00bfacec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacf0`](#insn-00bfacf0)

~~~json
{
  "source": "00bfacf0",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfacf4`](#insn-00bfacf4)

~~~json
{
  "source": "00bfacf4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacf8`](#insn-00bfacf8)

~~~json
{
  "source": "00bfacf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfacfc`](#insn-00bfacfc)

~~~json
{
  "source": "00bfacfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad00`](#insn-00bfad00)

~~~json
{
  "source": "00bfad00",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad1c`](#insn-00bfad1c)

~~~json
{
  "source": "00bfad1c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad28`](#insn-00bfad28)

~~~json
{
  "source": "00bfad28",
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
- 参照命令 [`00bfad2c`](#insn-00bfad2c)

~~~json
{
  "source": "00bfad2c",
  "target": "Stack[-0x43]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad30`](#insn-00bfad30)

~~~json
{
  "source": "00bfad30",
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
- 参照命令 [`00bfad34`](#insn-00bfad34)

~~~json
{
  "source": "00bfad34",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad3c`](#insn-00bfad3c)

~~~json
{
  "source": "00bfad3c",
  "target": "Stack[-0x47]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad40`](#insn-00bfad40)

~~~json
{
  "source": "00bfad40",
  "target": "Stack[-0x42]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad44`](#insn-00bfad44)

~~~json
{
  "source": "00bfad44",
  "target": "Stack[-0x3c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad4c`](#insn-00bfad4c)

~~~json
{
  "source": "00bfad4c",
  "target": "00444ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfad5c`](#insn-00bfad5c)

~~~json
{
  "source": "00bfad5c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad68`](#insn-00bfad68)

~~~json
{
  "source": "00bfad68",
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
- 参照命令 [`00bfad6c`](#insn-00bfad6c)

~~~json
{
  "source": "00bfad6c",
  "target": "Stack[-0x43]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad70`](#insn-00bfad70)

~~~json
{
  "source": "00bfad70",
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
- 参照命令 [`00bfad74`](#insn-00bfad74)

~~~json
{
  "source": "00bfad74",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad7c`](#insn-00bfad7c)

~~~json
{
  "source": "00bfad7c",
  "target": "Stack[-0x47]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad80`](#insn-00bfad80)

~~~json
{
  "source": "00bfad80",
  "target": "Stack[-0x42]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad84`](#insn-00bfad84)

~~~json
{
  "source": "00bfad84",
  "target": "Stack[-0x3b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad8c`](#insn-00bfad8c)

~~~json
{
  "source": "00bfad8c",
  "target": "00bfce1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfad90`](#insn-00bfad90)

~~~json
{
  "source": "00bfad90",
  "target": "00bfad94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfad9c`](#insn-00bfad9c)

~~~json
{
  "source": "00bfad9c",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfada0`](#insn-00bfada0)

~~~json
{
  "source": "00bfada0",
  "target": "00bfada8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfadac`](#insn-00bfadac)

~~~json
{
  "source": "00bfadac",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfadb4`](#insn-00bfadb4)

~~~json
{
  "source": "00bfadb4",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

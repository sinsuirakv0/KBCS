# 008ffacc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008fd304`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd304.md) · 移動量 `+0x27c8`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0049.md#compare-0de6da2cdf88f511b52b9dabdf4dff07)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008ffacc",
  "name": "_INIT_176",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "07022be0621cef43344489ac6ef125ba576cf4cc1e42fc33b007108c895eabf2",
  "source_text_sha256": "07022be0621cef43344489ac6ef125ba576cf4cc1e42fc33b007108c895eabf2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008ffacc",
        "008ffd8b"
      ],
      [
        "008ffe58",
        "008ffe5b"
      ]
    ],
    "bytes_sha256": "f6188545925dedc759acc579af11af773c1a38b526f2ac18bf9d523fcb33279e",
    "instruction_count": 177,
    "instruction_bytes": 708,
    "body_bytes": 708,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0043dd98](../0043d/0043dd98.md)
- [00c5ca80](../00c5c/00c5ca80.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)

## 関連文字列（未確認候補）

~~~text
"CgkIjM3y_ZQaEAIQAg"
"CgkIjM3y_ZQaEAIQAw"
"CgkIjM3y_ZQaEAIQBA"
"CgkIjM3y_ZQaEAIQBQ"
"CgkIjM3y_ZQaEAIQBg"
"CgkIjM3y_ZQaEAIQBw"
"CgkIjM3y_ZQaEAIQCA"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4860 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_176(void)

{
  long lVar1;
  undefined4 local_118 [2];
  byte local_110;
  char local_10f [8];
  undefined7 uStack_107;
  char cStack_100;
  undefined2 uStack_ff;
  undefined1 uStack_fd;
  undefined4 uStack_fc;
  undefined4 local_f8 [2];
  byte local_f0;
  char local_ef [8];
  undefined7 uStack_e7;
  char cStack_e0;
  undefined2 uStack_df;
  undefined1 uStack_dd;
  undefined4 uStack_dc;
  undefined4 local_d8 [2];
  byte local_d0;
  char local_cf [8];
  undefined7 uStack_c7;
  char cStack_c0;
  undefined2 uStack_bf;
  undefined1 uStack_bd;
  undefined4 uStack_bc;
  undefined4 local_b8 [2];
  byte local_b0;
  char local_af [8];
  undefined7 uStack_a7;
  char cStack_a0;
  undefined2 uStack_9f;
  undefined1 uStack_9d;
  undefined4 uStack_9c;
  undefined4 local_98 [2];
  byte local_90;
  char local_8f [8];
  undefined7 uStack_87;
  char cStack_80;
  undefined2 uStack_7f;
  undefined1 uStack_7d;
  undefined4 uStack_7c;
  undefined4 local_78 [2];
  byte local_70;
  char local_6f [8];
  undefined7 uStack_67;
  char cStack_60;
  undefined2 uStack_5f;
  undefined1 uStack_5d;
  undefined4 uStack_5c;
  undefined4 local_58 [2];
  byte local_50;
  char local_4f [8];
  undefined7 uStack_47;
  char cStack_40;
  undefined2 uStack_3f;
  undefined1 uStack_3d;
  undefined4 uStack_3c;
  long local_38;
  
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  uStack_ff = 0x6741;
  local_f8[0] = 1;
  uStack_107 = (undefined7)s_CgkIjM3y_ZQaEAIQAg_002b8cf6._8_8_;
  cStack_100 = SUB81(s_CgkIjM3y_ZQaEAIQAg_002b8cf6._8_8_,7);
  local_10f = (char  [8])s_CgkIjM3y_ZQaEAIQAg_002b8cf6._0_8_;
  uStack_df = 0x4142;
  local_d8[0] = 2;
  uStack_e7 = (undefined7)s_CgkIjM3y_ZQaEAIQBA_002b8d09._8_8_;
  cStack_e0 = SUB81(s_CgkIjM3y_ZQaEAIQBA_002b8d09._8_8_,7);
  local_ef = (char  [8])s_CgkIjM3y_ZQaEAIQBA_002b8d09._0_8_;
  uStack_bf = 0x6742;
  local_b8[0] = 3;
  uStack_c7 = (undefined7)s_CgkIjM3y_ZQaEAIQBg_002b9abc._8_8_;
  cStack_c0 = SUB81(s_CgkIjM3y_ZQaEAIQBg_002b9abc._8_8_,7);
  local_cf = (char  [8])s_CgkIjM3y_ZQaEAIQBg_002b9abc._0_8_;
  uStack_9f = 0x7741;
  local_98[0] = 4;
  uStack_a7 = (undefined7)s_CgkIjM3y_ZQaEAIQAw_002a3bb4._8_8_;
  cStack_a0 = SUB81(s_CgkIjM3y_ZQaEAIQAw_002a3bb4._8_8_,7);
  local_af = (char  [8])s_CgkIjM3y_ZQaEAIQAw_002a3bb4._0_8_;
  uStack_7f = 0x5142;
  local_78[0] = 5;
  uStack_87 = (undefined7)s_CgkIjM3y_ZQaEAIQBQ_002ad238._8_8_;
  cStack_80 = SUB81(s_CgkIjM3y_ZQaEAIQBQ_002ad238._8_8_,7);
  local_8f = (char  [8])s_CgkIjM3y_ZQaEAIQBQ_002ad238._0_8_;
  uStack_5f = 0x7742;
  local_58[0] = 6;
  uStack_67 = (undefined7)s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_;
  cStack_60 = SUB81(s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_,7);
  local_6f = (char  [8])s_CgkIjM3y_ZQaEAIQBw_002a1bd0._0_8_;
  local_110 = 0x24;
  local_f0 = 0x24;
  local_d0 = 0x24;
  local_b0 = 0x24;
  local_90 = 0x24;
  local_70 = 0x24;
  local_50 = 0x24;
  local_118[0] = 0;
  uStack_fd = 0;
  uStack_dd = 0;
  uStack_bd = 0;
  uStack_9d = 0;
  uStack_7d = 0;
  uStack_5d = 0;
  uStack_3f = 0x4143;
  uStack_47 = (undefined7)s_CgkIjM3y_ZQaEAIQCA_002a4bc7._8_8_;
  cStack_40 = SUB81(s_CgkIjM3y_ZQaEAIQCA_002a4bc7._8_8_,7);
  local_4f = (char  [8])s_CgkIjM3y_ZQaEAIQCA_002a4bc7._0_8_;
  uStack_3d = 0;
  DAT_01153b90 = 0;
  DAT_01153b88 = 0;
  DAT_01153b80 = &DAT_01153b88;
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_118,local_118);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_f8,local_f8);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_d8,local_d8);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_b8,local_b8);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_98,local_98);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_78,local_78);
  FUN_0043dd98(&DAT_01153b80,&DAT_01153b88,local_58,local_58);
  if ((local_50 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_3c,CONCAT13(uStack_3d,CONCAT21(uStack_3f,cStack_40))));
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_5c,CONCAT13(uStack_5d,CONCAT21(uStack_5f,cStack_60))));
  }
  if ((local_90 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_7c,CONCAT13(uStack_7d,CONCAT21(uStack_7f,cStack_80))));
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_9c,CONCAT13(uStack_9d,CONCAT21(uStack_9f,cStack_a0))));
  }
  if ((local_d0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_bc,CONCAT13(uStack_bd,CONCAT21(uStack_bf,cStack_c0))));
  }
  if ((local_f0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_dc,CONCAT13(uStack_dd,CONCAT21(uStack_df,cStack_e0))));
  }
  if ((local_110 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_fc,CONCAT13(uStack_fd,CONCAT21(uStack_ff,cStack_100))));
  }
  __cxa_atexit(FUN_0043d410,&DAT_01153b80,&PTR_LOOP_00c67be0);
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
<a id="insn-008ffacc"></a> `008ffacc` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-008ffad0"></a> `008ffad0` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-008ffad4"></a> `008ffad4` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-008ffad8"></a> `008ffad8` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-008ffadc"></a> `008ffadc` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-008ffae0"></a> `008ffae0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-008ffae4"></a> `008ffae4` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-008ffae8"></a> `008ffae8` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008ffaec"></a> `008ffaec` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-008ffaf0"></a> `008ffaf0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-008ffaf4"></a> `008ffaf4` | `b3 42 00 90` | adrp x19,0x1153000 | `FALL_THROUGH`
<a id="insn-008ffaf8"></a> `008ffaf8` | `73 02 2e 91` | add x19,x19,#0xb80 | `FALL_THROUGH`
<a id="insn-008ffafc"></a> `008ffafc` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ffb00"></a> `008ffb00` | `c9 cd ff b0` | adrp x9,0x2b8000 | `FALL_THROUGH`
<a id="insn-008ffb04"></a> `008ffb04` | `29 d9 33 91` | add x9,x9,#0xcf6 | `FALL_THROUGH`
<a id="insn-008ffb08"></a> `008ffb08` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008ffb0c"></a> `008ffb0c` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-008ffb10"></a> `008ffb10` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-008ffb14"></a> `008ffb14` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-008ffb18"></a> `008ffb18` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-008ffb1c"></a> `008ffb1c` | `ca cd ff b0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-008ffb20"></a> `008ffb20` | `4a 25 34 91` | add x10,x10,#0xd09 | `FALL_THROUGH`
<a id="insn-008ffb24"></a> `008ffb24` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-008ffb28"></a> `008ffb28` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-008ffb2c"></a> `008ffb2c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-008ffb30"></a> `008ffb30` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-008ffb34"></a> `008ffb34` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-008ffb38"></a> `008ffb38` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-008ffb3c"></a> `008ffb3c` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-008ffb40"></a> `008ffb40` | `ca cd ff d0` | adrp x10,0x2b9000 | `FALL_THROUGH`
<a id="insn-008ffb44"></a> `008ffb44` | `4a f1 2a 91` | add x10,x10,#0xabc | `FALL_THROUGH`
<a id="insn-008ffb48"></a> `008ffb48` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-008ffb4c"></a> `008ffb4c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-008ffb50"></a> `008ffb50` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-008ffb54"></a> `008ffb54` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-008ffb58"></a> `008ffb58` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-008ffb5c"></a> `008ffb5c` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-008ffb60"></a> `008ffb60` | `2a cd ff 90` | adrp x10,0x2a3000 | `FALL_THROUGH`
<a id="insn-008ffb64"></a> `008ffb64` | `4a d1 2e 91` | add x10,x10,#0xbb4 | `FALL_THROUGH`
<a id="insn-008ffb68"></a> `008ffb68` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-008ffb6c"></a> `008ffb6c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-008ffb70"></a> `008ffb70` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-008ffb74"></a> `008ffb74` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-008ffb78"></a> `008ffb78` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-008ffb7c"></a> `008ffb7c` | `69 cd ff d0` | adrp x9,0x2ad000 | `FALL_THROUGH`
<a id="insn-008ffb80"></a> `008ffb80` | `29 e1 08 91` | add x9,x9,#0x238 | `FALL_THROUGH`
<a id="insn-008ffb84"></a> `008ffb84` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-008ffb88"></a> `008ffb88` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008ffb8c"></a> `008ffb8c` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-008ffb90"></a> `008ffb90` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-008ffb94"></a> `008ffb94` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-008ffb98"></a> `008ffb98` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-008ffb9c"></a> `008ffb9c` | `09 cd ff d0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-008ffba0"></a> `008ffba0` | `29 41 2f 91` | add x9,x9,#0xbd0 | `FALL_THROUGH`
<a id="insn-008ffba4"></a> `008ffba4` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-008ffba8"></a> `008ffba8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008ffbac"></a> `008ffbac` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-008ffbb0"></a> `008ffbb0` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-008ffbb4"></a> `008ffbb4` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-008ffbb8"></a> `008ffbb8` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-008ffbbc"></a> `008ffbbc` | `29 cd ff b0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-008ffbc0"></a> `008ffbc0` | `29 1d 2f 91` | add x9,x9,#0xbc7 | `FALL_THROUGH`
<a id="insn-008ffbc4"></a> `008ffbc4` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-008ffbc8"></a> `008ffbc8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-008ffbcc"></a> `008ffbcc` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ffbd0"></a> `008ffbd0` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008ffbd4"></a> `008ffbd4` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008ffbd8"></a> `008ffbd8` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008ffbdc"></a> `008ffbdc` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-008ffbe0"></a> `008ffbe0` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-008ffbe4"></a> `008ffbe4` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-008ffbe8"></a> `008ffbe8` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-008ffbec"></a> `008ffbec` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-008ffbf0"></a> `008ffbf0` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-008ffbf4"></a> `008ffbf4` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-008ffbf8"></a> `008ffbf8` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-008ffbfc"></a> `008ffbfc` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-008ffc00"></a> `008ffc00` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-008ffc04"></a> `008ffc04` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-008ffc08"></a> `008ffc08` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-008ffc0c"></a> `008ffc0c` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-008ffc10"></a> `008ffc10` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-008ffc14"></a> `008ffc14` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-008ffc18"></a> `008ffc18` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-008ffc1c"></a> `008ffc1c` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-008ffc20"></a> `008ffc20` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc24"></a> `008ffc24` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc28"></a> `008ffc28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc2c"></a> `008ffc2c` | `5b f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc30"></a> `008ffc30` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc34"></a> `008ffc34` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-008ffc38"></a> `008ffc38` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-008ffc3c"></a> `008ffc3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc40"></a> `008ffc40` | `56 f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc44"></a> `008ffc44` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc48"></a> `008ffc48` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-008ffc4c"></a> `008ffc4c` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-008ffc50"></a> `008ffc50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc54"></a> `008ffc54` | `51 f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc58"></a> `008ffc58` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc5c"></a> `008ffc5c` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-008ffc60"></a> `008ffc60` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-008ffc64"></a> `008ffc64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc68"></a> `008ffc68` | `4c f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc6c"></a> `008ffc6c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc70"></a> `008ffc70` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-008ffc74"></a> `008ffc74` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-008ffc78"></a> `008ffc78` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc7c"></a> `008ffc7c` | `47 f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc80"></a> `008ffc80` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc84"></a> `008ffc84` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-008ffc88"></a> `008ffc88` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-008ffc8c"></a> `008ffc8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffc90"></a> `008ffc90` | `42 f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffc94"></a> `008ffc94` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-008ffc98"></a> `008ffc98` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-008ffc9c"></a> `008ffc9c` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-008ffca0"></a> `008ffca0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-008ffca4"></a> `008ffca4` | `3d f8 ec 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-008ffca8"></a> `008ffca8` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-008ffcac"></a> `008ffcac` | `e8 03 00 37` | tbnz w8,#0x0,0x008ffd28 | `CONDITIONAL_JUMP`
<a id="insn-008ffcb0"></a> `008ffcb0` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-008ffcb4"></a> `008ffcb4` | `28 04 00 37` | tbnz w8,#0x0,0x008ffd38 | `CONDITIONAL_JUMP`
<a id="insn-008ffcb8"></a> `008ffcb8` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-008ffcbc"></a> `008ffcbc` | `68 04 00 37` | tbnz w8,#0x0,0x008ffd48 | `CONDITIONAL_JUMP`
<a id="insn-008ffcc0"></a> `008ffcc0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008ffcc4"></a> `008ffcc4` | `a8 04 00 37` | tbnz w8,#0x0,0x008ffd58 | `CONDITIONAL_JUMP`
<a id="insn-008ffcc8"></a> `008ffcc8` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008ffccc"></a> `008ffccc` | `e8 04 00 37` | tbnz w8,#0x0,0x008ffd68 | `CONDITIONAL_JUMP`
<a id="insn-008ffcd0"></a> `008ffcd0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008ffcd4"></a> `008ffcd4` | `28 05 00 37` | tbnz w8,#0x0,0x008ffd78 | `CONDITIONAL_JUMP`
<a id="insn-008ffcd8"></a> `008ffcd8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ffcdc"></a> `008ffcdc` | `68 00 00 36` | tbz w8,#0x0,0x008ffce8 | `CONDITIONAL_JUMP`
<a id="insn-008ffce0"></a> `008ffce0` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-008ffce4"></a> `008ffce4` | `87 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffce8"></a> `008ffce8` | `e0 d9 ff d0` | adrp x0,0x43d000 | `FALL_THROUGH`
<a id="insn-008ffcec"></a> `008ffcec` | `00 40 10 91` | add x0,x0,#0x410 | `FALL_THROUGH`
<a id="insn-008ffcf0"></a> `008ffcf0` | `a1 42 00 90` | adrp x1,0x1153000 | `FALL_THROUGH`
<a id="insn-008ffcf4"></a> `008ffcf4` | `21 00 2e 91` | add x1,x1,#0xb80 | `FALL_THROUGH`
<a id="insn-008ffcf8"></a> `008ffcf8` | `42 1b 00 90` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-008ffcfc"></a> `008ffcfc` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-008ffd00"></a> `008ffd00` | `60 73 0d 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd04"></a> `008ffd04` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-008ffd08"></a> `008ffd08` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-008ffd0c"></a> `008ffd0c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-008ffd10"></a> `008ffd10` | `41 0a 00 54` | b.ne 0x008ffe58 | `CONDITIONAL_JUMP`
<a id="insn-008ffd14"></a> `008ffd14` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-008ffd18"></a> `008ffd18` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-008ffd1c"></a> `008ffd1c` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-008ffd20"></a> `008ffd20` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-008ffd24"></a> `008ffd24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-008ffd28"></a> `008ffd28` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-008ffd2c"></a> `008ffd2c` | `75 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd30"></a> `008ffd30` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-008ffd34"></a> `008ffd34` | `28 fc 07 36` | tbz w8,#0x0,0x008ffcb8 | `CONDITIONAL_JUMP`
<a id="insn-008ffd38"></a> `008ffd38` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-008ffd3c"></a> `008ffd3c` | `71 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd40"></a> `008ffd40` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-008ffd44"></a> `008ffd44` | `e8 fb 07 36` | tbz w8,#0x0,0x008ffcc0 | `CONDITIONAL_JUMP`
<a id="insn-008ffd48"></a> `008ffd48` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-008ffd4c"></a> `008ffd4c` | `6d 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd50"></a> `008ffd50` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-008ffd54"></a> `008ffd54` | `a8 fb 07 36` | tbz w8,#0x0,0x008ffcc8 | `CONDITIONAL_JUMP`
<a id="insn-008ffd58"></a> `008ffd58` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-008ffd5c"></a> `008ffd5c` | `69 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd60"></a> `008ffd60` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-008ffd64"></a> `008ffd64` | `68 fb 07 36` | tbz w8,#0x0,0x008ffcd0 | `CONDITIONAL_JUMP`
<a id="insn-008ffd68"></a> `008ffd68` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-008ffd6c"></a> `008ffd6c` | `65 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd70"></a> `008ffd70` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-008ffd74"></a> `008ffd74` | `28 fb 07 36` | tbz w8,#0x0,0x008ffcd8 | `CONDITIONAL_JUMP`
<a id="insn-008ffd78"></a> `008ffd78` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-008ffd7c"></a> `008ffd7c` | `61 73 0d 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-008ffd80"></a> `008ffd80` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ffd84"></a> `008ffd84` | `e8 fa 07 37` | tbnz w8,#0x0,0x008ffce0 | `CONDITIONAL_JUMP`
<a id="insn-008ffd88"></a> `008ffd88` | `d8 ff ff 17` | b 0x008ffce8 | `UNCONDITIONAL_JUMP`
<a id="insn-008ffe58"></a> `008ffe58` | `36 73 0d 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008ffacc`](#insn-008ffacc) 範囲 `[['008ffacc', '008ffcaf']]`
  - `CONDITIONAL_JUMP` [`008ffcac`](#insn-008ffcac) → [`008ffd28`](#insn-008ffd28)
  - `FALL_THROUGH` [`008ffcac`](#insn-008ffcac) → [`008ffcb0`](#insn-008ffcb0)
- ブロック [`008ffcb0`](#insn-008ffcb0) 範囲 `[['008ffcb0', '008ffcb7']]`
  - `CONDITIONAL_JUMP` [`008ffcb4`](#insn-008ffcb4) → [`008ffd38`](#insn-008ffd38)
  - `FALL_THROUGH` [`008ffcb4`](#insn-008ffcb4) → [`008ffcb8`](#insn-008ffcb8)
- ブロック [`008ffcb8`](#insn-008ffcb8) 範囲 `[['008ffcb8', '008ffcbf']]`
  - `CONDITIONAL_JUMP` [`008ffcbc`](#insn-008ffcbc) → [`008ffd48`](#insn-008ffd48)
  - `FALL_THROUGH` [`008ffcbc`](#insn-008ffcbc) → [`008ffcc0`](#insn-008ffcc0)
- ブロック [`008ffcc0`](#insn-008ffcc0) 範囲 `[['008ffcc0', '008ffcc7']]`
  - `CONDITIONAL_JUMP` [`008ffcc4`](#insn-008ffcc4) → [`008ffd58`](#insn-008ffd58)
  - `FALL_THROUGH` [`008ffcc4`](#insn-008ffcc4) → [`008ffcc8`](#insn-008ffcc8)
- ブロック [`008ffcc8`](#insn-008ffcc8) 範囲 `[['008ffcc8', '008ffccf']]`
  - `CONDITIONAL_JUMP` [`008ffccc`](#insn-008ffccc) → [`008ffd68`](#insn-008ffd68)
  - `FALL_THROUGH` [`008ffccc`](#insn-008ffccc) → [`008ffcd0`](#insn-008ffcd0)
- ブロック [`008ffcd0`](#insn-008ffcd0) 範囲 `[['008ffcd0', '008ffcd7']]`
  - `CONDITIONAL_JUMP` [`008ffcd4`](#insn-008ffcd4) → [`008ffd78`](#insn-008ffd78)
  - `FALL_THROUGH` [`008ffcd4`](#insn-008ffcd4) → [`008ffcd8`](#insn-008ffcd8)
- ブロック [`008ffcd8`](#insn-008ffcd8) 範囲 `[['008ffcd8', '008ffcdf']]`
  - `CONDITIONAL_JUMP` [`008ffcdc`](#insn-008ffcdc) → [`008ffce8`](#insn-008ffce8)
  - `FALL_THROUGH` [`008ffcdc`](#insn-008ffcdc) → [`008ffce0`](#insn-008ffce0)
- ブロック [`008ffce0`](#insn-008ffce0) 範囲 `[['008ffce0', '008ffce7']]`
  - `FALL_THROUGH` [`008ffce4`](#insn-008ffce4) → [`008ffce8`](#insn-008ffce8)
- ブロック [`008ffce8`](#insn-008ffce8) 範囲 `[['008ffce8', '008ffd13']]`
  - `CONDITIONAL_JUMP` [`008ffd10`](#insn-008ffd10) → [`008ffe58`](#insn-008ffe58)
  - `FALL_THROUGH` [`008ffd10`](#insn-008ffd10) → [`008ffd14`](#insn-008ffd14)
- ブロック [`008ffd14`](#insn-008ffd14) 範囲 `[['008ffd14', '008ffd27']]`
- ブロック [`008ffd28`](#insn-008ffd28) 範囲 `[['008ffd28', '008ffd37']]`
  - `CONDITIONAL_JUMP` [`008ffd34`](#insn-008ffd34) → [`008ffcb8`](#insn-008ffcb8)
  - `FALL_THROUGH` [`008ffd34`](#insn-008ffd34) → [`008ffd38`](#insn-008ffd38)
- ブロック [`008ffd38`](#insn-008ffd38) 範囲 `[['008ffd38', '008ffd47']]`
  - `CONDITIONAL_JUMP` [`008ffd44`](#insn-008ffd44) → [`008ffcc0`](#insn-008ffcc0)
  - `FALL_THROUGH` [`008ffd44`](#insn-008ffd44) → [`008ffd48`](#insn-008ffd48)
- ブロック [`008ffd48`](#insn-008ffd48) 範囲 `[['008ffd48', '008ffd57']]`
  - `CONDITIONAL_JUMP` [`008ffd54`](#insn-008ffd54) → [`008ffcc8`](#insn-008ffcc8)
  - `FALL_THROUGH` [`008ffd54`](#insn-008ffd54) → [`008ffd58`](#insn-008ffd58)
- ブロック [`008ffd58`](#insn-008ffd58) 範囲 `[['008ffd58', '008ffd67']]`
  - `CONDITIONAL_JUMP` [`008ffd64`](#insn-008ffd64) → [`008ffcd0`](#insn-008ffcd0)
  - `FALL_THROUGH` [`008ffd64`](#insn-008ffd64) → [`008ffd68`](#insn-008ffd68)
- ブロック [`008ffd68`](#insn-008ffd68) 範囲 `[['008ffd68', '008ffd77']]`
  - `CONDITIONAL_JUMP` [`008ffd74`](#insn-008ffd74) → [`008ffcd8`](#insn-008ffcd8)
  - `FALL_THROUGH` [`008ffd74`](#insn-008ffd74) → [`008ffd78`](#insn-008ffd78)
- ブロック [`008ffd78`](#insn-008ffd78) 範囲 `[['008ffd78', '008ffd87']]`
  - `CONDITIONAL_JUMP` [`008ffd84`](#insn-008ffd84) → [`008ffce0`](#insn-008ffce0)
  - `FALL_THROUGH` [`008ffd84`](#insn-008ffd84) → [`008ffd88`](#insn-008ffd88)
- ブロック [`008ffd88`](#insn-008ffd88) 範囲 `[['008ffd88', '008ffd8b']]`
  - `UNCONDITIONAL_JUMP` [`008ffd88`](#insn-008ffd88) → [`008ffce8`](#insn-008ffce8)
- ブロック [`008ffe58`](#insn-008ffe58) 範囲 `[['008ffe58', '008ffe5b']]`

## 命令位置別の参照

- [`008ffad0`](#insn-008ffad0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffad4`](#insn-008ffad4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffad8`](#insn-008ffad8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffafc`](#insn-008ffafc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb08`](#insn-008ffb08) → `002b8cf6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffb10`](#insn-008ffb10) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb14`](#insn-008ffb14) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb24`](#insn-008ffb24) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb2c`](#insn-008ffb2c) → `002b8d09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffb30`](#insn-008ffb30) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb38`](#insn-008ffb38) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb48`](#insn-008ffb48) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb4c`](#insn-008ffb4c) → `002b9abc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffb50`](#insn-008ffb50) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb58`](#insn-008ffb58) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb68`](#insn-008ffb68) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb6c`](#insn-008ffb6c) → `002a3bb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffb70`](#insn-008ffb70) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb78`](#insn-008ffb78) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb84`](#insn-008ffb84) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb88`](#insn-008ffb88) → `002ad238`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffb90`](#insn-008ffb90) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffb98`](#insn-008ffb98) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffba4`](#insn-008ffba4) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffba8`](#insn-008ffba8) → `002a1bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffbb0`](#insn-008ffbb0) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbb8`](#insn-008ffbb8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbc4`](#insn-008ffbc4) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbc8`](#insn-008ffbc8) → `002a4bc7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`008ffbcc`](#insn-008ffbcc) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbd0`](#insn-008ffbd0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbd4`](#insn-008ffbd4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbd8`](#insn-008ffbd8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbdc`](#insn-008ffbdc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbe0`](#insn-008ffbe0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbe4`](#insn-008ffbe4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbec`](#insn-008ffbec) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbf0`](#insn-008ffbf0) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbf4`](#insn-008ffbf4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbf8`](#insn-008ffbf8) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffbfc`](#insn-008ffbfc) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc00`](#insn-008ffc00) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc04`](#insn-008ffc04) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc08`](#insn-008ffc08) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc0c`](#insn-008ffc0c) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc10`](#insn-008ffc10) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffc14`](#insn-008ffc14) → `01153b90`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc18`](#insn-008ffc18) → `01153b88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc1c`](#insn-008ffc1c) → `01153b80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc1c`](#insn-008ffc1c) → `01153b88`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc28`](#insn-008ffc28) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc2c`](#insn-008ffc2c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc30`](#insn-008ffc30) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc3c`](#insn-008ffc3c) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc40`](#insn-008ffc40) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc44`](#insn-008ffc44) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc50`](#insn-008ffc50) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc54`](#insn-008ffc54) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc58`](#insn-008ffc58) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc64`](#insn-008ffc64) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc68`](#insn-008ffc68) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc6c`](#insn-008ffc6c) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc78`](#insn-008ffc78) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc7c`](#insn-008ffc7c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc80`](#insn-008ffc80) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc8c`](#insn-008ffc8c) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffc90`](#insn-008ffc90) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffc94`](#insn-008ffc94) → `01153b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffca0`](#insn-008ffca0) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffca4`](#insn-008ffca4) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`008ffca8`](#insn-008ffca8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcac`](#insn-008ffcac) → [`008ffd28`](#insn-008ffd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcb0`](#insn-008ffcb0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcb4`](#insn-008ffcb4) → [`008ffd38`](#insn-008ffd38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcb8`](#insn-008ffcb8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcbc`](#insn-008ffcbc) → [`008ffd48`](#insn-008ffd48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcc0`](#insn-008ffcc0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcc4`](#insn-008ffcc4) → [`008ffd58`](#insn-008ffd58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcc8`](#insn-008ffcc8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffccc`](#insn-008ffccc) → [`008ffd68`](#insn-008ffd68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcd0`](#insn-008ffcd0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcd4`](#insn-008ffcd4) → [`008ffd78`](#insn-008ffd78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcd8`](#insn-008ffcd8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffcdc`](#insn-008ffcdc) → [`008ffce8`](#insn-008ffce8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffce0`](#insn-008ffce0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffce4`](#insn-008ffce4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffcec`](#insn-008ffcec) → [`0043d410`](../0043d/0043d410.md) · `PARAM` · `ANALYSIS` · 関数 `0043d410` · 推定シンボル `None` · 推定型 `None`
- [`008ffcf4`](#insn-008ffcf4) → `01153b80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`008ffcfc`](#insn-008ffcfc) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`008ffd00`](#insn-008ffd00) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`008ffd08`](#insn-008ffd08) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd10`](#insn-008ffd10) → [`008ffe58`](#insn-008ffe58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd14`](#insn-008ffd14) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd18`](#insn-008ffd18) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd1c`](#insn-008ffd1c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd28`](#insn-008ffd28) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd2c`](#insn-008ffd2c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd30`](#insn-008ffd30) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd34`](#insn-008ffd34) → [`008ffcb8`](#insn-008ffcb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd38`](#insn-008ffd38) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd3c`](#insn-008ffd3c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd40`](#insn-008ffd40) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd44`](#insn-008ffd44) → [`008ffcc0`](#insn-008ffcc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd48`](#insn-008ffd48) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd4c`](#insn-008ffd4c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd50`](#insn-008ffd50) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd54`](#insn-008ffd54) → [`008ffcc8`](#insn-008ffcc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd58`](#insn-008ffd58) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd5c`](#insn-008ffd5c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd60`](#insn-008ffd60) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd64`](#insn-008ffd64) → [`008ffcd0`](#insn-008ffcd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd68`](#insn-008ffd68) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd6c`](#insn-008ffd6c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd70`](#insn-008ffd70) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd74`](#insn-008ffd74) → [`008ffcd8`](#insn-008ffcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd78`](#insn-008ffd78) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd7c`](#insn-008ffd7c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`008ffd80`](#insn-008ffd80) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd84`](#insn-008ffd84) → [`008ffce0`](#insn-008ffce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffd88`](#insn-008ffd88) → [`008ffce8`](#insn-008ffce8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ffe58`](#insn-008ffe58) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008ffad0`](#insn-008ffad0)

~~~json
{
  "source": "008ffad0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffad4`](#insn-008ffad4)

~~~json
{
  "source": "008ffad4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffad8`](#insn-008ffad8)

~~~json
{
  "source": "008ffad8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffafc`](#insn-008ffafc)

~~~json
{
  "source": "008ffafc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb08`](#insn-008ffb08)

~~~json
{
  "source": "008ffb08",
  "target": "002b8cf6",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8cf6",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951416700",
  "capture_start": "002b8cf6",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffb10`](#insn-008ffb10)

~~~json
{
  "source": "008ffb10",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb14`](#insn-008ffb14)

~~~json
{
  "source": "008ffb14",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb24`](#insn-008ffb24)

~~~json
{
  "source": "008ffb24",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb2c`](#insn-008ffb2c)

~~~json
{
  "source": "008ffb2c",
  "target": "002b8d09",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8d09",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951424100",
  "capture_start": "002b8d09",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffb30`](#insn-008ffb30)

~~~json
{
  "source": "008ffb30",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb38`](#insn-008ffb38)

~~~json
{
  "source": "008ffb38",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb48`](#insn-008ffb48)

~~~json
{
  "source": "008ffb48",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb4c`](#insn-008ffb4c)

~~~json
{
  "source": "008ffb4c",
  "target": "002b9abc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b9abc",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951426700",
  "capture_start": "002b9abc",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffb50`](#insn-008ffb50)

~~~json
{
  "source": "008ffb50",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb58`](#insn-008ffb58)

~~~json
{
  "source": "008ffb58",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb68`](#insn-008ffb68)

~~~json
{
  "source": "008ffb68",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb6c`](#insn-008ffb6c)

~~~json
{
  "source": "008ffb6c",
  "target": "002a3bb4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3bb4",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951417700",
  "capture_start": "002a3bb4",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffb70`](#insn-008ffb70)

~~~json
{
  "source": "008ffb70",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb78`](#insn-008ffb78)

~~~json
{
  "source": "008ffb78",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb84`](#insn-008ffb84)

~~~json
{
  "source": "008ffb84",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb88`](#insn-008ffb88)

~~~json
{
  "source": "008ffb88",
  "target": "002ad238",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002ad238",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951425100",
  "capture_start": "002ad238",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffb90`](#insn-008ffb90)

~~~json
{
  "source": "008ffb90",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffb98`](#insn-008ffb98)

~~~json
{
  "source": "008ffb98",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffba4`](#insn-008ffba4)

~~~json
{
  "source": "008ffba4",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffba8`](#insn-008ffba8)

~~~json
{
  "source": "008ffba8",
  "target": "002a1bd0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1bd0",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951427700",
  "capture_start": "002a1bd0",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffbb0`](#insn-008ffbb0)

~~~json
{
  "source": "008ffbb0",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbb8`](#insn-008ffbb8)

~~~json
{
  "source": "008ffbb8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbc4`](#insn-008ffbc4)

~~~json
{
  "source": "008ffbc4",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbc8`](#insn-008ffbc8)

~~~json
{
  "source": "008ffbc8",
  "target": "002a4bc7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a4bc7",
  "offset": 0,
  "size": 19,
  "datatype": "string",
  "bytes": "43676b496a4d33795f5a516145414951434100",
  "capture_start": "002a4bc7",
  "capture_bytes": 19,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`008ffbcc`](#insn-008ffbcc)

~~~json
{
  "source": "008ffbcc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbd0`](#insn-008ffbd0)

~~~json
{
  "source": "008ffbd0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbd4`](#insn-008ffbd4)

~~~json
{
  "source": "008ffbd4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbd8`](#insn-008ffbd8)

~~~json
{
  "source": "008ffbd8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbdc`](#insn-008ffbdc)

~~~json
{
  "source": "008ffbdc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbe0`](#insn-008ffbe0)

~~~json
{
  "source": "008ffbe0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbe4`](#insn-008ffbe4)

~~~json
{
  "source": "008ffbe4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbec`](#insn-008ffbec)

~~~json
{
  "source": "008ffbec",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbf0`](#insn-008ffbf0)

~~~json
{
  "source": "008ffbf0",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbf4`](#insn-008ffbf4)

~~~json
{
  "source": "008ffbf4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbf8`](#insn-008ffbf8)

~~~json
{
  "source": "008ffbf8",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffbfc`](#insn-008ffbfc)

~~~json
{
  "source": "008ffbfc",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc00`](#insn-008ffc00)

~~~json
{
  "source": "008ffc00",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc04`](#insn-008ffc04)

~~~json
{
  "source": "008ffc04",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc08`](#insn-008ffc08)

~~~json
{
  "source": "008ffc08",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc0c`](#insn-008ffc0c)

~~~json
{
  "source": "008ffc0c",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc10`](#insn-008ffc10)

~~~json
{
  "source": "008ffc10",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffc14`](#insn-008ffc14)

~~~json
{
  "source": "008ffc14",
  "target": "01153b90",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b90",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc18`](#insn-008ffc18)

~~~json
{
  "source": "008ffc18",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc1c`](#insn-008ffc1c)

~~~json
{
  "source": "008ffc1c",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc1c`](#insn-008ffc1c)

~~~json
{
  "source": "008ffc1c",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc28`](#insn-008ffc28)

~~~json
{
  "source": "008ffc28",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc2c`](#insn-008ffc2c)

~~~json
{
  "source": "008ffc2c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc30`](#insn-008ffc30)

~~~json
{
  "source": "008ffc30",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc3c`](#insn-008ffc3c)

~~~json
{
  "source": "008ffc3c",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc40`](#insn-008ffc40)

~~~json
{
  "source": "008ffc40",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc44`](#insn-008ffc44)

~~~json
{
  "source": "008ffc44",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc50`](#insn-008ffc50)

~~~json
{
  "source": "008ffc50",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc54`](#insn-008ffc54)

~~~json
{
  "source": "008ffc54",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc58`](#insn-008ffc58)

~~~json
{
  "source": "008ffc58",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc64`](#insn-008ffc64)

~~~json
{
  "source": "008ffc64",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc68`](#insn-008ffc68)

~~~json
{
  "source": "008ffc68",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc6c`](#insn-008ffc6c)

~~~json
{
  "source": "008ffc6c",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc78`](#insn-008ffc78)

~~~json
{
  "source": "008ffc78",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc7c`](#insn-008ffc7c)

~~~json
{
  "source": "008ffc7c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc80`](#insn-008ffc80)

~~~json
{
  "source": "008ffc80",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc8c`](#insn-008ffc8c)

~~~json
{
  "source": "008ffc8c",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffc90`](#insn-008ffc90)

~~~json
{
  "source": "008ffc90",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffc94`](#insn-008ffc94)

~~~json
{
  "source": "008ffc94",
  "target": "01153b88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b88",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffca0`](#insn-008ffca0)

~~~json
{
  "source": "008ffca0",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffca4`](#insn-008ffca4)

~~~json
{
  "source": "008ffca4",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffca8`](#insn-008ffca8)

~~~json
{
  "source": "008ffca8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcac`](#insn-008ffcac)

~~~json
{
  "source": "008ffcac",
  "target": "008ffd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcb0`](#insn-008ffcb0)

~~~json
{
  "source": "008ffcb0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcb4`](#insn-008ffcb4)

~~~json
{
  "source": "008ffcb4",
  "target": "008ffd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcb8`](#insn-008ffcb8)

~~~json
{
  "source": "008ffcb8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcbc`](#insn-008ffcbc)

~~~json
{
  "source": "008ffcbc",
  "target": "008ffd48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcc0`](#insn-008ffcc0)

~~~json
{
  "source": "008ffcc0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcc4`](#insn-008ffcc4)

~~~json
{
  "source": "008ffcc4",
  "target": "008ffd58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcc8`](#insn-008ffcc8)

~~~json
{
  "source": "008ffcc8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffccc`](#insn-008ffccc)

~~~json
{
  "source": "008ffccc",
  "target": "008ffd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcd0`](#insn-008ffcd0)

~~~json
{
  "source": "008ffcd0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcd4`](#insn-008ffcd4)

~~~json
{
  "source": "008ffcd4",
  "target": "008ffd78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcd8`](#insn-008ffcd8)

~~~json
{
  "source": "008ffcd8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffcdc`](#insn-008ffcdc)

~~~json
{
  "source": "008ffcdc",
  "target": "008ffce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffce0`](#insn-008ffce0)

~~~json
{
  "source": "008ffce0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffce4`](#insn-008ffce4)

~~~json
{
  "source": "008ffce4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffcec`](#insn-008ffcec)

~~~json
{
  "source": "008ffcec",
  "target": "0043d410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffcf4`](#insn-008ffcf4)

~~~json
{
  "source": "008ffcf4",
  "target": "01153b80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01153b80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ffcfc`](#insn-008ffcfc)

~~~json
{
  "source": "008ffcfc",
  "target": "00c67be0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67be0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`008ffd00`](#insn-008ffd00)

~~~json
{
  "source": "008ffd00",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd08`](#insn-008ffd08)

~~~json
{
  "source": "008ffd08",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd10`](#insn-008ffd10)

~~~json
{
  "source": "008ffd10",
  "target": "008ffe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd14`](#insn-008ffd14)

~~~json
{
  "source": "008ffd14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd18`](#insn-008ffd18)

~~~json
{
  "source": "008ffd18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd1c`](#insn-008ffd1c)

~~~json
{
  "source": "008ffd1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd28`](#insn-008ffd28)

~~~json
{
  "source": "008ffd28",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd2c`](#insn-008ffd2c)

~~~json
{
  "source": "008ffd2c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd30`](#insn-008ffd30)

~~~json
{
  "source": "008ffd30",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd34`](#insn-008ffd34)

~~~json
{
  "source": "008ffd34",
  "target": "008ffcb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd38`](#insn-008ffd38)

~~~json
{
  "source": "008ffd38",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd3c`](#insn-008ffd3c)

~~~json
{
  "source": "008ffd3c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd40`](#insn-008ffd40)

~~~json
{
  "source": "008ffd40",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd44`](#insn-008ffd44)

~~~json
{
  "source": "008ffd44",
  "target": "008ffcc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd48`](#insn-008ffd48)

~~~json
{
  "source": "008ffd48",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd4c`](#insn-008ffd4c)

~~~json
{
  "source": "008ffd4c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd50`](#insn-008ffd50)

~~~json
{
  "source": "008ffd50",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd54`](#insn-008ffd54)

~~~json
{
  "source": "008ffd54",
  "target": "008ffcc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd58`](#insn-008ffd58)

~~~json
{
  "source": "008ffd58",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd5c`](#insn-008ffd5c)

~~~json
{
  "source": "008ffd5c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd60`](#insn-008ffd60)

~~~json
{
  "source": "008ffd60",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd64`](#insn-008ffd64)

~~~json
{
  "source": "008ffd64",
  "target": "008ffcd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd68`](#insn-008ffd68)

~~~json
{
  "source": "008ffd68",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd6c`](#insn-008ffd6c)

~~~json
{
  "source": "008ffd6c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd70`](#insn-008ffd70)

~~~json
{
  "source": "008ffd70",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd74`](#insn-008ffd74)

~~~json
{
  "source": "008ffd74",
  "target": "008ffcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd78`](#insn-008ffd78)

~~~json
{
  "source": "008ffd78",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd7c`](#insn-008ffd7c)

~~~json
{
  "source": "008ffd7c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ffd80`](#insn-008ffd80)

~~~json
{
  "source": "008ffd80",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd84`](#insn-008ffd84)

~~~json
{
  "source": "008ffd84",
  "target": "008ffce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffd88`](#insn-008ffd88)

~~~json
{
  "source": "008ffd88",
  "target": "008ffce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ffe58`](#insn-008ffe58)

~~~json
{
  "source": "008ffe58",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

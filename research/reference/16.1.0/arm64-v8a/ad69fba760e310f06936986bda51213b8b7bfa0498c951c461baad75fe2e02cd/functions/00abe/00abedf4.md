# 00abedf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abbab8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abbab8.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-5e923bb32bd2bf74206c9fe648bc456f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abedf4",
  "name": "_INIT_241",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8b2e53d54d07ee4453d2c25fef165e8c2d04992ccf404e4bbe90a4c4a0c7a4c3",
  "source_text_sha256": "8b2e53d54d07ee4453d2c25fef165e8c2d04992ccf404e4bbe90a4c4a0c7a4c3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abedf4",
        "00abf0b3"
      ],
      [
        "00abf180",
        "00abf183"
      ]
    ],
    "bytes_sha256": "588a711625b64d0637cf2d4a6a648385ceaa785597305d5b4e83be1791385267",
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

## 疑似コード / UTF-8 5985 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_241(void)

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
                    /* try { // try from 00abee0c to 00bbeedb has its CatchHandler @ 00abee0c
                       catch() { ... } // from try @ 00abee0c with catch @ 00abee0c
                       catch() { ... } // from try @ 00abefa0 with catch @ 00abee0c
                       catch() { ... } // from try @ 00abf03c with catch @ 00abee0c */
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
                    /* try { // try from 00abeedc to 00bbeee7 has its CatchHandler @ 00abf128 */
  local_58[0] = 6;
  uStack_67 = (undefined7)s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_;
  cStack_60 = SUB81(s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_,7);
  local_6f = (char  [8])s_CgkIjM3y_ZQaEAIQBw_002a1bd0._0_8_;
  local_110 = 0x24;
  local_f0 = 0x24;
  local_d0 = 0x24;
                    /* try { // try from 00abef00 to 00bbef1b has its CatchHandler @ 00abf10c */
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
  DAT_01154e20 = 0;
  DAT_01154e18 = 0;
  DAT_01154e10 = &DAT_01154e18;
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_118,local_118);
                    /* try { // try from 00abef58 to 00bbef63 has its CatchHandler @ 00abf130 */
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_f8,local_f8);
                    /* try { // try from 00abef7c to 00bbef9f has its CatchHandler @ 00abf140 */
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_d8,local_d8);
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_b8,local_b8);
                    /* try { // try from 00abefa0 to 00bbf003 has its CatchHandler @ 00abee0c */
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_98,local_98);
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_78,local_78);
  FUN_0043dd98(&DAT_01154e10,&DAT_01154e18,local_58,local_58);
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
                    /* try { // try from 00abf004 to 00bbf00f has its CatchHandler @ 00abf138 */
  if ((local_110 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_fc,CONCAT13(uStack_fd,CONCAT21(uStack_ff,cStack_100))));
  }
                    /* try { // try from 00abf024 to 00bbf03b has its CatchHandler @ 00abf0c8 */
  __cxa_atexit(FUN_0043d410,&DAT_01154e10,&PTR_LOOP_00c67be0);
  if (*(long *)(lVar1 + 0x28) == local_38) {
                    /* try { // try from 00abf03c to 00bbf1af has its CatchHandler @ 00abee0c */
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
<a id="insn-00abedf4"></a> `00abedf4` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abedf8"></a> `00abedf8` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abedfc"></a> `00abedfc` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abee00"></a> `00abee00` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abee04"></a> `00abee04` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00abee08"></a> `00abee08` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abee0c"></a> `00abee0c` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00abee10"></a> `00abee10` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abee14"></a> `00abee14` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abee18"></a> `00abee18` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00abee1c"></a> `00abee1c` | `b3 34 00 d0` | adrp x19,0x1154000 | `FALL_THROUGH`
<a id="insn-00abee20"></a> `00abee20` | `73 42 38 91` | add x19,x19,#0xe10 | `FALL_THROUGH`
<a id="insn-00abee24"></a> `00abee24` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abee28"></a> `00abee28` | `c9 bf ff d0` | adrp x9,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abee2c"></a> `00abee2c` | `29 d9 33 91` | add x9,x9,#0xcf6 | `FALL_THROUGH`
<a id="insn-00abee30"></a> `00abee30` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abee34"></a> `00abee34` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00abee38"></a> `00abee38` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00abee3c"></a> `00abee3c` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abee40"></a> `00abee40` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00abee44"></a> `00abee44` | `ca bf ff d0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abee48"></a> `00abee48` | `4a 25 34 91` | add x10,x10,#0xd09 | `FALL_THROUGH`
<a id="insn-00abee4c"></a> `00abee4c` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00abee50"></a> `00abee50` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00abee54"></a> `00abee54` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abee58"></a> `00abee58` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00abee5c"></a> `00abee5c` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00abee60"></a> `00abee60` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abee64"></a> `00abee64` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00abee68"></a> `00abee68` | `ca bf ff f0` | adrp x10,0x2b9000 | `FALL_THROUGH`
<a id="insn-00abee6c"></a> `00abee6c` | `4a f1 2a 91` | add x10,x10,#0xabc | `FALL_THROUGH`
<a id="insn-00abee70"></a> `00abee70` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00abee74"></a> `00abee74` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abee78"></a> `00abee78` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00abee7c"></a> `00abee7c` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00abee80"></a> `00abee80` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00abee84"></a> `00abee84` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00abee88"></a> `00abee88` | `2a bf ff b0` | adrp x10,0x2a3000 | `FALL_THROUGH`
<a id="insn-00abee8c"></a> `00abee8c` | `4a d1 2e 91` | add x10,x10,#0xbb4 | `FALL_THROUGH`
<a id="insn-00abee90"></a> `00abee90` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00abee94"></a> `00abee94` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abee98"></a> `00abee98` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00abee9c"></a> `00abee9c` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00abeea0"></a> `00abeea0` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00abeea4"></a> `00abeea4` | `69 bf ff f0` | adrp x9,0x2ad000 | `FALL_THROUGH`
<a id="insn-00abeea8"></a> `00abeea8` | `29 e1 08 91` | add x9,x9,#0x238 | `FALL_THROUGH`
<a id="insn-00abeeac"></a> `00abeeac` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00abeeb0"></a> `00abeeb0` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abeeb4"></a> `00abeeb4` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00abeeb8"></a> `00abeeb8` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00abeebc"></a> `00abeebc` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00abeec0"></a> `00abeec0` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00abeec4"></a> `00abeec4` | `09 bf ff f0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-00abeec8"></a> `00abeec8` | `29 41 2f 91` | add x9,x9,#0xbd0 | `FALL_THROUGH`
<a id="insn-00abeecc"></a> `00abeecc` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00abeed0"></a> `00abeed0` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abeed4"></a> `00abeed4` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00abeed8"></a> `00abeed8` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00abeedc"></a> `00abeedc` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00abeee0"></a> `00abeee0` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00abeee4"></a> `00abeee4` | `29 bf ff d0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-00abeee8"></a> `00abeee8` | `29 1d 2f 91` | add x9,x9,#0xbc7 | `FALL_THROUGH`
<a id="insn-00abeeec"></a> `00abeeec` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00abeef0"></a> `00abeef0` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abeef4"></a> `00abeef4` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abeef8"></a> `00abeef8` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abeefc"></a> `00abeefc` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abef00"></a> `00abef00` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abef04"></a> `00abef04` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abef08"></a> `00abef08` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abef0c"></a> `00abef0c` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abef10"></a> `00abef10` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00abef14"></a> `00abef14` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abef18"></a> `00abef18` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00abef1c"></a> `00abef1c` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00abef20"></a> `00abef20` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00abef24"></a> `00abef24` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00abef28"></a> `00abef28` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00abef2c"></a> `00abef2c` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00abef30"></a> `00abef30` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00abef34"></a> `00abef34` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00abef38"></a> `00abef38` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00abef3c"></a> `00abef3c` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abef40"></a> `00abef40` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00abef44"></a> `00abef44` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00abef48"></a> `00abef48` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abef4c"></a> `00abef4c` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abef50"></a> `00abef50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abef54"></a> `00abef54` | `91 fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abef58"></a> `00abef58` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abef5c"></a> `00abef5c` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abef60"></a> `00abef60` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abef64"></a> `00abef64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abef68"></a> `00abef68` | `8c fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abef6c"></a> `00abef6c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abef70"></a> `00abef70` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abef74"></a> `00abef74` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abef78"></a> `00abef78` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abef7c"></a> `00abef7c` | `87 fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abef80"></a> `00abef80` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abef84"></a> `00abef84` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abef88"></a> `00abef88` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abef8c"></a> `00abef8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abef90"></a> `00abef90` | `82 fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abef94"></a> `00abef94` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abef98"></a> `00abef98` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abef9c"></a> `00abef9c` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abefa0"></a> `00abefa0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abefa4"></a> `00abefa4` | `7d fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abefa8"></a> `00abefa8` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abefac"></a> `00abefac` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abefb0"></a> `00abefb0` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abefb4"></a> `00abefb4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abefb8"></a> `00abefb8` | `78 fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abefbc"></a> `00abefbc` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abefc0"></a> `00abefc0` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abefc4"></a> `00abefc4` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abefc8"></a> `00abefc8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abefcc"></a> `00abefcc` | `73 fb e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abefd0"></a> `00abefd0` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abefd4"></a> `00abefd4` | `e8 03 00 37` | tbnz w8,#0x0,0x00abf050 | `CONDITIONAL_JUMP`
<a id="insn-00abefd8"></a> `00abefd8` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abefdc"></a> `00abefdc` | `28 04 00 37` | tbnz w8,#0x0,0x00abf060 | `CONDITIONAL_JUMP`
<a id="insn-00abefe0"></a> `00abefe0` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abefe4"></a> `00abefe4` | `68 04 00 37` | tbnz w8,#0x0,0x00abf070 | `CONDITIONAL_JUMP`
<a id="insn-00abefe8"></a> `00abefe8` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abefec"></a> `00abefec` | `a8 04 00 37` | tbnz w8,#0x0,0x00abf080 | `CONDITIONAL_JUMP`
<a id="insn-00abeff0"></a> `00abeff0` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abeff4"></a> `00abeff4` | `e8 04 00 37` | tbnz w8,#0x0,0x00abf090 | `CONDITIONAL_JUMP`
<a id="insn-00abeff8"></a> `00abeff8` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abeffc"></a> `00abeffc` | `28 05 00 37` | tbnz w8,#0x0,0x00abf0a0 | `CONDITIONAL_JUMP`
<a id="insn-00abf000"></a> `00abf000` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf004"></a> `00abf004` | `68 00 00 36` | tbz w8,#0x0,0x00abf010 | `CONDITIONAL_JUMP`
<a id="insn-00abf008"></a> `00abf008` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abf00c"></a> `00abf00c` | `bd 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf010"></a> `00abf010` | `e0 cb ff d0` | adrp x0,0x43d000 | `FALL_THROUGH`
<a id="insn-00abf014"></a> `00abf014` | `00 40 10 91` | add x0,x0,#0x410 | `FALL_THROUGH`
<a id="insn-00abf018"></a> `00abf018` | `a1 34 00 b0` | adrp x1,0x1154000 | `FALL_THROUGH`
<a id="insn-00abf01c"></a> `00abf01c` | `21 40 38 91` | add x1,x1,#0xe10 | `FALL_THROUGH`
<a id="insn-00abf020"></a> `00abf020` | `42 0d 00 90` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-00abf024"></a> `00abf024` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-00abf028"></a> `00abf028` | `96 76 06 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-00abf02c"></a> `00abf02c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abf030"></a> `00abf030` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abf034"></a> `00abf034` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abf038"></a> `00abf038` | `41 0a 00 54` | b.ne 0x00abf180 | `CONDITIONAL_JUMP`
<a id="insn-00abf03c"></a> `00abf03c` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abf040"></a> `00abf040` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abf044"></a> `00abf044` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abf048"></a> `00abf048` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abf04c"></a> `00abf04c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abf050"></a> `00abf050` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00abf054"></a> `00abf054` | `ab 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf058"></a> `00abf058` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abf05c"></a> `00abf05c` | `28 fc 07 36` | tbz w8,#0x0,0x00abefe0 | `CONDITIONAL_JUMP`
<a id="insn-00abf060"></a> `00abf060` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00abf064"></a> `00abf064` | `a7 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf068"></a> `00abf068` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abf06c"></a> `00abf06c` | `e8 fb 07 36` | tbz w8,#0x0,0x00abefe8 | `CONDITIONAL_JUMP`
<a id="insn-00abf070"></a> `00abf070` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00abf074"></a> `00abf074` | `a3 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf078"></a> `00abf078` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abf07c"></a> `00abf07c` | `a8 fb 07 36` | tbz w8,#0x0,0x00abeff0 | `CONDITIONAL_JUMP`
<a id="insn-00abf080"></a> `00abf080` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abf084"></a> `00abf084` | `9f 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf088"></a> `00abf088` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abf08c"></a> `00abf08c` | `68 fb 07 36` | tbz w8,#0x0,0x00abeff8 | `CONDITIONAL_JUMP`
<a id="insn-00abf090"></a> `00abf090` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abf094"></a> `00abf094` | `9b 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf098"></a> `00abf098` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abf09c"></a> `00abf09c` | `28 fb 07 36` | tbz w8,#0x0,0x00abf000 | `CONDITIONAL_JUMP`
<a id="insn-00abf0a0"></a> `00abf0a0` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abf0a4"></a> `00abf0a4` | `97 76 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abf0a8"></a> `00abf0a8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abf0ac"></a> `00abf0ac` | `e8 fa 07 37` | tbnz w8,#0x0,0x00abf008 | `CONDITIONAL_JUMP`
<a id="insn-00abf0b0"></a> `00abf0b0` | `d8 ff ff 17` | b 0x00abf010 | `UNCONDITIONAL_JUMP`
<a id="insn-00abf180"></a> `00abf180` | `6c 76 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abedf4`](#insn-00abedf4) 範囲 `[['00abedf4', '00abee0b']]`
  - `FALL_THROUGH` [`00abee08`](#insn-00abee08) → [`00abee0c`](#insn-00abee0c)
- ブロック [`00abee0c`](#insn-00abee0c) 範囲 `[['00abee0c', '00abeedb']]`
  - `FALL_THROUGH` [`00abeed8`](#insn-00abeed8) → [`00abeedc`](#insn-00abeedc)
- ブロック [`00abeedc`](#insn-00abeedc) 範囲 `[['00abeedc', '00abeeff']]`
  - `FALL_THROUGH` [`00abeefc`](#insn-00abeefc) → [`00abef00`](#insn-00abef00)
- ブロック [`00abef00`](#insn-00abef00) 範囲 `[['00abef00', '00abef57']]`
  - `FALL_THROUGH` [`00abef54`](#insn-00abef54) → [`00abef58`](#insn-00abef58)
- ブロック [`00abef58`](#insn-00abef58) 範囲 `[['00abef58', '00abef7b']]`
  - `FALL_THROUGH` [`00abef78`](#insn-00abef78) → [`00abef7c`](#insn-00abef7c)
- ブロック [`00abef7c`](#insn-00abef7c) 範囲 `[['00abef7c', '00abef9f']]`
  - `FALL_THROUGH` [`00abef9c`](#insn-00abef9c) → [`00abefa0`](#insn-00abefa0)
- ブロック [`00abefa0`](#insn-00abefa0) 範囲 `[['00abefa0', '00abefd7']]`
  - `CONDITIONAL_JUMP` [`00abefd4`](#insn-00abefd4) → [`00abf050`](#insn-00abf050)
  - `FALL_THROUGH` [`00abefd4`](#insn-00abefd4) → [`00abefd8`](#insn-00abefd8)
- ブロック [`00abefd8`](#insn-00abefd8) 範囲 `[['00abefd8', '00abefdf']]`
  - `CONDITIONAL_JUMP` [`00abefdc`](#insn-00abefdc) → [`00abf060`](#insn-00abf060)
  - `FALL_THROUGH` [`00abefdc`](#insn-00abefdc) → [`00abefe0`](#insn-00abefe0)
- ブロック [`00abefe0`](#insn-00abefe0) 範囲 `[['00abefe0', '00abefe7']]`
  - `CONDITIONAL_JUMP` [`00abefe4`](#insn-00abefe4) → [`00abf070`](#insn-00abf070)
  - `FALL_THROUGH` [`00abefe4`](#insn-00abefe4) → [`00abefe8`](#insn-00abefe8)
- ブロック [`00abefe8`](#insn-00abefe8) 範囲 `[['00abefe8', '00abefef']]`
  - `CONDITIONAL_JUMP` [`00abefec`](#insn-00abefec) → [`00abf080`](#insn-00abf080)
  - `FALL_THROUGH` [`00abefec`](#insn-00abefec) → [`00abeff0`](#insn-00abeff0)
- ブロック [`00abeff0`](#insn-00abeff0) 範囲 `[['00abeff0', '00abeff7']]`
  - `CONDITIONAL_JUMP` [`00abeff4`](#insn-00abeff4) → [`00abf090`](#insn-00abf090)
  - `FALL_THROUGH` [`00abeff4`](#insn-00abeff4) → [`00abeff8`](#insn-00abeff8)
- ブロック [`00abeff8`](#insn-00abeff8) 範囲 `[['00abeff8', '00abefff']]`
  - `CONDITIONAL_JUMP` [`00abeffc`](#insn-00abeffc) → [`00abf0a0`](#insn-00abf0a0)
  - `FALL_THROUGH` [`00abeffc`](#insn-00abeffc) → [`00abf000`](#insn-00abf000)
- ブロック [`00abf000`](#insn-00abf000) 範囲 `[['00abf000', '00abf003']]`
  - `FALL_THROUGH` [`00abf000`](#insn-00abf000) → [`00abf004`](#insn-00abf004)
- ブロック [`00abf004`](#insn-00abf004) 範囲 `[['00abf004', '00abf007']]`
  - `CONDITIONAL_JUMP` [`00abf004`](#insn-00abf004) → [`00abf010`](#insn-00abf010)
  - `FALL_THROUGH` [`00abf004`](#insn-00abf004) → [`00abf008`](#insn-00abf008)
- ブロック [`00abf008`](#insn-00abf008) 範囲 `[['00abf008', '00abf00f']]`
  - `FALL_THROUGH` [`00abf00c`](#insn-00abf00c) → [`00abf010`](#insn-00abf010)
- ブロック [`00abf010`](#insn-00abf010) 範囲 `[['00abf010', '00abf023']]`
  - `FALL_THROUGH` [`00abf020`](#insn-00abf020) → [`00abf024`](#insn-00abf024)
- ブロック [`00abf024`](#insn-00abf024) 範囲 `[['00abf024', '00abf03b']]`
  - `CONDITIONAL_JUMP` [`00abf038`](#insn-00abf038) → [`00abf180`](#insn-00abf180)
  - `FALL_THROUGH` [`00abf038`](#insn-00abf038) → [`00abf03c`](#insn-00abf03c)
- ブロック [`00abf03c`](#insn-00abf03c) 範囲 `[['00abf03c', '00abf04f']]`
- ブロック [`00abf050`](#insn-00abf050) 範囲 `[['00abf050', '00abf05f']]`
  - `CONDITIONAL_JUMP` [`00abf05c`](#insn-00abf05c) → [`00abefe0`](#insn-00abefe0)
  - `FALL_THROUGH` [`00abf05c`](#insn-00abf05c) → [`00abf060`](#insn-00abf060)
- ブロック [`00abf060`](#insn-00abf060) 範囲 `[['00abf060', '00abf06f']]`
  - `CONDITIONAL_JUMP` [`00abf06c`](#insn-00abf06c) → [`00abefe8`](#insn-00abefe8)
  - `FALL_THROUGH` [`00abf06c`](#insn-00abf06c) → [`00abf070`](#insn-00abf070)
- ブロック [`00abf070`](#insn-00abf070) 範囲 `[['00abf070', '00abf07f']]`
  - `CONDITIONAL_JUMP` [`00abf07c`](#insn-00abf07c) → [`00abeff0`](#insn-00abeff0)
  - `FALL_THROUGH` [`00abf07c`](#insn-00abf07c) → [`00abf080`](#insn-00abf080)
- ブロック [`00abf080`](#insn-00abf080) 範囲 `[['00abf080', '00abf08f']]`
  - `CONDITIONAL_JUMP` [`00abf08c`](#insn-00abf08c) → [`00abeff8`](#insn-00abeff8)
  - `FALL_THROUGH` [`00abf08c`](#insn-00abf08c) → [`00abf090`](#insn-00abf090)
- ブロック [`00abf090`](#insn-00abf090) 範囲 `[['00abf090', '00abf09f']]`
  - `CONDITIONAL_JUMP` [`00abf09c`](#insn-00abf09c) → [`00abf000`](#insn-00abf000)
  - `FALL_THROUGH` [`00abf09c`](#insn-00abf09c) → [`00abf0a0`](#insn-00abf0a0)
- ブロック [`00abf0a0`](#insn-00abf0a0) 範囲 `[['00abf0a0', '00abf0af']]`
  - `CONDITIONAL_JUMP` [`00abf0ac`](#insn-00abf0ac) → [`00abf008`](#insn-00abf008)
  - `FALL_THROUGH` [`00abf0ac`](#insn-00abf0ac) → [`00abf0b0`](#insn-00abf0b0)
- ブロック [`00abf0b0`](#insn-00abf0b0) 範囲 `[['00abf0b0', '00abf0b3']]`
  - `UNCONDITIONAL_JUMP` [`00abf0b0`](#insn-00abf0b0) → [`00abf010`](#insn-00abf010)
- ブロック [`00abf180`](#insn-00abf180) 範囲 `[['00abf180', '00abf183']]`

## 命令位置別の参照

- [`00abedf8`](#insn-00abedf8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abedfc`](#insn-00abedfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee00`](#insn-00abee00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee24`](#insn-00abee24) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee30`](#insn-00abee30) → `002b8cf6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abee38`](#insn-00abee38) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee3c`](#insn-00abee3c) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee4c`](#insn-00abee4c) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee54`](#insn-00abee54) → `002b8d09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abee58`](#insn-00abee58) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee60`](#insn-00abee60) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee70`](#insn-00abee70) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee74`](#insn-00abee74) → `002b9abc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abee78`](#insn-00abee78) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee80`](#insn-00abee80) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee90`](#insn-00abee90) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abee94`](#insn-00abee94) → `002a3bb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abee98`](#insn-00abee98) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeea0`](#insn-00abeea0) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeeac`](#insn-00abeeac) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeeb0`](#insn-00abeeb0) → `002ad238`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abeeb8`](#insn-00abeeb8) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeec0`](#insn-00abeec0) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeecc`](#insn-00abeecc) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeed0`](#insn-00abeed0) → `002a1bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abeed8`](#insn-00abeed8) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeee0`](#insn-00abeee0) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeeec`](#insn-00abeeec) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeef0`](#insn-00abeef0) → `002a4bc7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abeef4`](#insn-00abeef4) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeef8`](#insn-00abeef8) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeefc`](#insn-00abeefc) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef00`](#insn-00abef00) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef04`](#insn-00abef04) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef08`](#insn-00abef08) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef0c`](#insn-00abef0c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef14`](#insn-00abef14) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef18`](#insn-00abef18) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef1c`](#insn-00abef1c) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef20`](#insn-00abef20) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef24`](#insn-00abef24) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef28`](#insn-00abef28) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef2c`](#insn-00abef2c) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef30`](#insn-00abef30) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef34`](#insn-00abef34) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef38`](#insn-00abef38) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abef3c`](#insn-00abef3c) → `01154e20`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef40`](#insn-00abef40) → `01154e18`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef44`](#insn-00abef44) → `01154e10`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef44`](#insn-00abef44) → `01154e18`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef50`](#insn-00abef50) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef54`](#insn-00abef54) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abef58`](#insn-00abef58) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef64`](#insn-00abef64) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef68`](#insn-00abef68) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abef6c`](#insn-00abef6c) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef78`](#insn-00abef78) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef7c`](#insn-00abef7c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abef80`](#insn-00abef80) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef8c`](#insn-00abef8c) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abef90`](#insn-00abef90) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abef94`](#insn-00abef94) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefa0`](#insn-00abefa0) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefa4`](#insn-00abefa4) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abefa8`](#insn-00abefa8) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefb4`](#insn-00abefb4) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefb8`](#insn-00abefb8) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abefbc`](#insn-00abefbc) → `01154e18`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefc8`](#insn-00abefc8) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abefcc`](#insn-00abefcc) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abefd0`](#insn-00abefd0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefd4`](#insn-00abefd4) → [`00abf050`](#insn-00abf050) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefd8`](#insn-00abefd8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefdc`](#insn-00abefdc) → [`00abf060`](#insn-00abf060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefe0`](#insn-00abefe0) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefe4`](#insn-00abefe4) → [`00abf070`](#insn-00abf070) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefe8`](#insn-00abefe8) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abefec`](#insn-00abefec) → [`00abf080`](#insn-00abf080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeff0`](#insn-00abeff0) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeff4`](#insn-00abeff4) → [`00abf090`](#insn-00abf090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeff8`](#insn-00abeff8) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abeffc`](#insn-00abeffc) → [`00abf0a0`](#insn-00abf0a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf000`](#insn-00abf000) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf004`](#insn-00abf004) → [`00abf010`](#insn-00abf010) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf008`](#insn-00abf008) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf00c`](#insn-00abf00c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf014`](#insn-00abf014) → [`0043d410`](../0043d/0043d410.md) · `PARAM` · `ANALYSIS` · 関数 `0043d410` · 推定シンボル `None` · 推定型 `None`
- [`00abf01c`](#insn-00abf01c) → `01154e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abf024`](#insn-00abf024) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abf028`](#insn-00abf028) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`00abf030`](#insn-00abf030) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf038`](#insn-00abf038) → [`00abf180`](#insn-00abf180) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf03c`](#insn-00abf03c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf040`](#insn-00abf040) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf044`](#insn-00abf044) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf050`](#insn-00abf050) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf054`](#insn-00abf054) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf058`](#insn-00abf058) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf05c`](#insn-00abf05c) → [`00abefe0`](#insn-00abefe0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf060`](#insn-00abf060) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf064`](#insn-00abf064) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf068`](#insn-00abf068) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf06c`](#insn-00abf06c) → [`00abefe8`](#insn-00abefe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf070`](#insn-00abf070) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf074`](#insn-00abf074) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf078`](#insn-00abf078) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf07c`](#insn-00abf07c) → [`00abeff0`](#insn-00abeff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf080`](#insn-00abf080) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf084`](#insn-00abf084) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf088`](#insn-00abf088) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf08c`](#insn-00abf08c) → [`00abeff8`](#insn-00abeff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf090`](#insn-00abf090) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf094`](#insn-00abf094) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf098`](#insn-00abf098) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf09c`](#insn-00abf09c) → [`00abf000`](#insn-00abf000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0a0`](#insn-00abf0a0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0a4`](#insn-00abf0a4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abf0a8`](#insn-00abf0a8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0ac`](#insn-00abf0ac) → [`00abf008`](#insn-00abf008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf0b0`](#insn-00abf0b0) → [`00abf010`](#insn-00abf010) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abf180`](#insn-00abf180) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abedf8`](#insn-00abedf8)

~~~json
{
  "source": "00abedf8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abedfc`](#insn-00abedfc)

~~~json
{
  "source": "00abedfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee00`](#insn-00abee00)

~~~json
{
  "source": "00abee00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee24`](#insn-00abee24)

~~~json
{
  "source": "00abee24",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee30`](#insn-00abee30)

~~~json
{
  "source": "00abee30",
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
- 参照命令 [`00abee38`](#insn-00abee38)

~~~json
{
  "source": "00abee38",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee3c`](#insn-00abee3c)

~~~json
{
  "source": "00abee3c",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee4c`](#insn-00abee4c)

~~~json
{
  "source": "00abee4c",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee54`](#insn-00abee54)

~~~json
{
  "source": "00abee54",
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
- 参照命令 [`00abee58`](#insn-00abee58)

~~~json
{
  "source": "00abee58",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee60`](#insn-00abee60)

~~~json
{
  "source": "00abee60",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee70`](#insn-00abee70)

~~~json
{
  "source": "00abee70",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee74`](#insn-00abee74)

~~~json
{
  "source": "00abee74",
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
- 参照命令 [`00abee78`](#insn-00abee78)

~~~json
{
  "source": "00abee78",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee80`](#insn-00abee80)

~~~json
{
  "source": "00abee80",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee90`](#insn-00abee90)

~~~json
{
  "source": "00abee90",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abee94`](#insn-00abee94)

~~~json
{
  "source": "00abee94",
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
- 参照命令 [`00abee98`](#insn-00abee98)

~~~json
{
  "source": "00abee98",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeea0`](#insn-00abeea0)

~~~json
{
  "source": "00abeea0",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeeac`](#insn-00abeeac)

~~~json
{
  "source": "00abeeac",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeeb0`](#insn-00abeeb0)

~~~json
{
  "source": "00abeeb0",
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
- 参照命令 [`00abeeb8`](#insn-00abeeb8)

~~~json
{
  "source": "00abeeb8",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeec0`](#insn-00abeec0)

~~~json
{
  "source": "00abeec0",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeecc`](#insn-00abeecc)

~~~json
{
  "source": "00abeecc",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeed0`](#insn-00abeed0)

~~~json
{
  "source": "00abeed0",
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
- 参照命令 [`00abeed8`](#insn-00abeed8)

~~~json
{
  "source": "00abeed8",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeee0`](#insn-00abeee0)

~~~json
{
  "source": "00abeee0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeeec`](#insn-00abeeec)

~~~json
{
  "source": "00abeeec",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeef0`](#insn-00abeef0)

~~~json
{
  "source": "00abeef0",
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
- 参照命令 [`00abeef4`](#insn-00abeef4)

~~~json
{
  "source": "00abeef4",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeef8`](#insn-00abeef8)

~~~json
{
  "source": "00abeef8",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeefc`](#insn-00abeefc)

~~~json
{
  "source": "00abeefc",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef00`](#insn-00abef00)

~~~json
{
  "source": "00abef00",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef04`](#insn-00abef04)

~~~json
{
  "source": "00abef04",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef08`](#insn-00abef08)

~~~json
{
  "source": "00abef08",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef0c`](#insn-00abef0c)

~~~json
{
  "source": "00abef0c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef14`](#insn-00abef14)

~~~json
{
  "source": "00abef14",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef18`](#insn-00abef18)

~~~json
{
  "source": "00abef18",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef1c`](#insn-00abef1c)

~~~json
{
  "source": "00abef1c",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef20`](#insn-00abef20)

~~~json
{
  "source": "00abef20",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef24`](#insn-00abef24)

~~~json
{
  "source": "00abef24",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef28`](#insn-00abef28)

~~~json
{
  "source": "00abef28",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef2c`](#insn-00abef2c)

~~~json
{
  "source": "00abef2c",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef30`](#insn-00abef30)

~~~json
{
  "source": "00abef30",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef34`](#insn-00abef34)

~~~json
{
  "source": "00abef34",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef38`](#insn-00abef38)

~~~json
{
  "source": "00abef38",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abef3c`](#insn-00abef3c)

~~~json
{
  "source": "00abef3c",
  "target": "01154e20",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e20",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef40`](#insn-00abef40)

~~~json
{
  "source": "00abef40",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef44`](#insn-00abef44)

~~~json
{
  "source": "00abef44",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef44`](#insn-00abef44)

~~~json
{
  "source": "00abef44",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef50`](#insn-00abef50)

~~~json
{
  "source": "00abef50",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef54`](#insn-00abef54)

~~~json
{
  "source": "00abef54",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef58`](#insn-00abef58)

~~~json
{
  "source": "00abef58",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef64`](#insn-00abef64)

~~~json
{
  "source": "00abef64",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef68`](#insn-00abef68)

~~~json
{
  "source": "00abef68",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef6c`](#insn-00abef6c)

~~~json
{
  "source": "00abef6c",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef78`](#insn-00abef78)

~~~json
{
  "source": "00abef78",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef7c`](#insn-00abef7c)

~~~json
{
  "source": "00abef7c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef80`](#insn-00abef80)

~~~json
{
  "source": "00abef80",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef8c`](#insn-00abef8c)

~~~json
{
  "source": "00abef8c",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abef90`](#insn-00abef90)

~~~json
{
  "source": "00abef90",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abef94`](#insn-00abef94)

~~~json
{
  "source": "00abef94",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefa0`](#insn-00abefa0)

~~~json
{
  "source": "00abefa0",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefa4`](#insn-00abefa4)

~~~json
{
  "source": "00abefa4",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abefa8`](#insn-00abefa8)

~~~json
{
  "source": "00abefa8",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefb4`](#insn-00abefb4)

~~~json
{
  "source": "00abefb4",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefb8`](#insn-00abefb8)

~~~json
{
  "source": "00abefb8",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abefbc`](#insn-00abefbc)

~~~json
{
  "source": "00abefbc",
  "target": "01154e18",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e18",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefc8`](#insn-00abefc8)

~~~json
{
  "source": "00abefc8",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abefcc`](#insn-00abefcc)

~~~json
{
  "source": "00abefcc",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abefd0`](#insn-00abefd0)

~~~json
{
  "source": "00abefd0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefd4`](#insn-00abefd4)

~~~json
{
  "source": "00abefd4",
  "target": "00abf050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefd8`](#insn-00abefd8)

~~~json
{
  "source": "00abefd8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefdc`](#insn-00abefdc)

~~~json
{
  "source": "00abefdc",
  "target": "00abf060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefe0`](#insn-00abefe0)

~~~json
{
  "source": "00abefe0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefe4`](#insn-00abefe4)

~~~json
{
  "source": "00abefe4",
  "target": "00abf070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefe8`](#insn-00abefe8)

~~~json
{
  "source": "00abefe8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abefec`](#insn-00abefec)

~~~json
{
  "source": "00abefec",
  "target": "00abf080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeff0`](#insn-00abeff0)

~~~json
{
  "source": "00abeff0",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeff4`](#insn-00abeff4)

~~~json
{
  "source": "00abeff4",
  "target": "00abf090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeff8`](#insn-00abeff8)

~~~json
{
  "source": "00abeff8",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abeffc`](#insn-00abeffc)

~~~json
{
  "source": "00abeffc",
  "target": "00abf0a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf000`](#insn-00abf000)

~~~json
{
  "source": "00abf000",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf004`](#insn-00abf004)

~~~json
{
  "source": "00abf004",
  "target": "00abf010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf008`](#insn-00abf008)

~~~json
{
  "source": "00abf008",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf00c`](#insn-00abf00c)

~~~json
{
  "source": "00abf00c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf014`](#insn-00abf014)

~~~json
{
  "source": "00abf014",
  "target": "0043d410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf01c`](#insn-00abf01c)

~~~json
{
  "source": "00abf01c",
  "target": "01154e10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e10",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abf024`](#insn-00abf024)

~~~json
{
  "source": "00abf024",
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
- 参照命令 [`00abf028`](#insn-00abf028)

~~~json
{
  "source": "00abf028",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf030`](#insn-00abf030)

~~~json
{
  "source": "00abf030",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf038`](#insn-00abf038)

~~~json
{
  "source": "00abf038",
  "target": "00abf180",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf03c`](#insn-00abf03c)

~~~json
{
  "source": "00abf03c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf040`](#insn-00abf040)

~~~json
{
  "source": "00abf040",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf044`](#insn-00abf044)

~~~json
{
  "source": "00abf044",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf050`](#insn-00abf050)

~~~json
{
  "source": "00abf050",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf054`](#insn-00abf054)

~~~json
{
  "source": "00abf054",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf058`](#insn-00abf058)

~~~json
{
  "source": "00abf058",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf05c`](#insn-00abf05c)

~~~json
{
  "source": "00abf05c",
  "target": "00abefe0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf060`](#insn-00abf060)

~~~json
{
  "source": "00abf060",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf064`](#insn-00abf064)

~~~json
{
  "source": "00abf064",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf068`](#insn-00abf068)

~~~json
{
  "source": "00abf068",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf06c`](#insn-00abf06c)

~~~json
{
  "source": "00abf06c",
  "target": "00abefe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf070`](#insn-00abf070)

~~~json
{
  "source": "00abf070",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf074`](#insn-00abf074)

~~~json
{
  "source": "00abf074",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf078`](#insn-00abf078)

~~~json
{
  "source": "00abf078",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf07c`](#insn-00abf07c)

~~~json
{
  "source": "00abf07c",
  "target": "00abeff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf080`](#insn-00abf080)

~~~json
{
  "source": "00abf080",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf084`](#insn-00abf084)

~~~json
{
  "source": "00abf084",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf088`](#insn-00abf088)

~~~json
{
  "source": "00abf088",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf08c`](#insn-00abf08c)

~~~json
{
  "source": "00abf08c",
  "target": "00abeff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf090`](#insn-00abf090)

~~~json
{
  "source": "00abf090",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf094`](#insn-00abf094)

~~~json
{
  "source": "00abf094",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf098`](#insn-00abf098)

~~~json
{
  "source": "00abf098",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf09c`](#insn-00abf09c)

~~~json
{
  "source": "00abf09c",
  "target": "00abf000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0a0`](#insn-00abf0a0)

~~~json
{
  "source": "00abf0a0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0a4`](#insn-00abf0a4)

~~~json
{
  "source": "00abf0a4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abf0a8`](#insn-00abf0a8)

~~~json
{
  "source": "00abf0a8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0ac`](#insn-00abf0ac)

~~~json
{
  "source": "00abf0ac",
  "target": "00abf008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf0b0`](#insn-00abf0b0)

~~~json
{
  "source": "00abf0b0",
  "target": "00abf010",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abf180`](#insn-00abf180)

~~~json
{
  "source": "00abf180",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

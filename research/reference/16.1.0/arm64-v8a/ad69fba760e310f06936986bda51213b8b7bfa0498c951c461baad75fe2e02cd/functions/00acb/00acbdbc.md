# 00acbdbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ac8a5c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac8/00ac8a5c.md) · 移動量 `+0x3360`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-60be4c8abf214965b018a5d14dda0fe6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00acbdbc",
  "name": "_INIT_245",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d7d209254bc9d637d423e949dc31b22bfdfa927cd1827b980e89716db04e4254",
  "source_text_sha256": "d7d209254bc9d637d423e949dc31b22bfdfa927cd1827b980e89716db04e4254",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00acbdbc",
        "00acc07b"
      ],
      [
        "00acc148",
        "00acc14b"
      ]
    ],
    "bytes_sha256": "377f7b41b3fb7cc228cacff0482ded09f64e2a7f03e2908ab763b4bdafa5305c",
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

void _INIT_245(void)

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
  DAT_01154e80 = 0;
  DAT_01154e78 = 0;
  DAT_01154e70 = &DAT_01154e78;
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_118,local_118);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_f8,local_f8);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_d8,local_d8);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_b8,local_b8);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_98,local_98);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_78,local_78);
  FUN_0043dd98(&DAT_01154e70,&DAT_01154e78,local_58,local_58);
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
  __cxa_atexit(FUN_0043d410,&DAT_01154e70,&PTR_LOOP_00c67be0);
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
<a id="insn-00acbdbc"></a> `00acbdbc` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00acbdc0"></a> `00acbdc0` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00acbdc4"></a> `00acbdc4` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00acbdc8"></a> `00acbdc8` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00acbdcc"></a> `00acbdcc` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00acbdd0"></a> `00acbdd0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00acbdd4"></a> `00acbdd4` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00acbdd8"></a> `00acbdd8` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acbddc"></a> `00acbddc` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbde0"></a> `00acbde0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00acbde4"></a> `00acbde4` | `53 34 00 b0` | adrp x19,0x1154000 | `FALL_THROUGH`
<a id="insn-00acbde8"></a> `00acbde8` | `73 c2 39 91` | add x19,x19,#0xe70 | `FALL_THROUGH`
<a id="insn-00acbdec"></a> `00acbdec` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbdf0"></a> `00acbdf0` | `69 bf ff b0` | adrp x9,0x2b8000 | `FALL_THROUGH`
<a id="insn-00acbdf4"></a> `00acbdf4` | `29 d9 33 91` | add x9,x9,#0xcf6 | `FALL_THROUGH`
<a id="insn-00acbdf8"></a> `00acbdf8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00acbdfc"></a> `00acbdfc` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00acbe00"></a> `00acbe00` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00acbe04"></a> `00acbe04` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00acbe08"></a> `00acbe08` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00acbe0c"></a> `00acbe0c` | `6a bf ff b0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00acbe10"></a> `00acbe10` | `4a 25 34 91` | add x10,x10,#0xd09 | `FALL_THROUGH`
<a id="insn-00acbe14"></a> `00acbe14` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00acbe18"></a> `00acbe18` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00acbe1c"></a> `00acbe1c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00acbe20"></a> `00acbe20` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00acbe24"></a> `00acbe24` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00acbe28"></a> `00acbe28` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00acbe2c"></a> `00acbe2c` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00acbe30"></a> `00acbe30` | `6a bf ff d0` | adrp x10,0x2b9000 | `FALL_THROUGH`
<a id="insn-00acbe34"></a> `00acbe34` | `4a f1 2a 91` | add x10,x10,#0xabc | `FALL_THROUGH`
<a id="insn-00acbe38"></a> `00acbe38` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00acbe3c"></a> `00acbe3c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00acbe40"></a> `00acbe40` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00acbe44"></a> `00acbe44` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00acbe48"></a> `00acbe48` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00acbe4c"></a> `00acbe4c` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00acbe50"></a> `00acbe50` | `ca be ff 90` | adrp x10,0x2a3000 | `FALL_THROUGH`
<a id="insn-00acbe54"></a> `00acbe54` | `4a d1 2e 91` | add x10,x10,#0xbb4 | `FALL_THROUGH`
<a id="insn-00acbe58"></a> `00acbe58` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00acbe5c"></a> `00acbe5c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00acbe60"></a> `00acbe60` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00acbe64"></a> `00acbe64` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00acbe68"></a> `00acbe68` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00acbe6c"></a> `00acbe6c` | `09 bf ff d0` | adrp x9,0x2ad000 | `FALL_THROUGH`
<a id="insn-00acbe70"></a> `00acbe70` | `29 e1 08 91` | add x9,x9,#0x238 | `FALL_THROUGH`
<a id="insn-00acbe74"></a> `00acbe74` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00acbe78"></a> `00acbe78` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00acbe7c"></a> `00acbe7c` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00acbe80"></a> `00acbe80` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00acbe84"></a> `00acbe84` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00acbe88"></a> `00acbe88` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00acbe8c"></a> `00acbe8c` | `a9 be ff d0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-00acbe90"></a> `00acbe90` | `29 41 2f 91` | add x9,x9,#0xbd0 | `FALL_THROUGH`
<a id="insn-00acbe94"></a> `00acbe94` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00acbe98"></a> `00acbe98` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00acbe9c"></a> `00acbe9c` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00acbea0"></a> `00acbea0` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00acbea4"></a> `00acbea4` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00acbea8"></a> `00acbea8` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00acbeac"></a> `00acbeac` | `c9 be ff b0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-00acbeb0"></a> `00acbeb0` | `29 1d 2f 91` | add x9,x9,#0xbc7 | `FALL_THROUGH`
<a id="insn-00acbeb4"></a> `00acbeb4` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00acbeb8"></a> `00acbeb8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00acbebc"></a> `00acbebc` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acbec0"></a> `00acbec0` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acbec4"></a> `00acbec4` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbec8"></a> `00acbec8` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acbecc"></a> `00acbecc` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acbed0"></a> `00acbed0` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00acbed4"></a> `00acbed4` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00acbed8"></a> `00acbed8` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00acbedc"></a> `00acbedc` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00acbee0"></a> `00acbee0` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00acbee4"></a> `00acbee4` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00acbee8"></a> `00acbee8` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00acbeec"></a> `00acbeec` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00acbef0"></a> `00acbef0` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00acbef4"></a> `00acbef4` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00acbef8"></a> `00acbef8` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00acbefc"></a> `00acbefc` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00acbf00"></a> `00acbf00` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00acbf04"></a> `00acbf04` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00acbf08"></a> `00acbf08` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00acbf0c"></a> `00acbf0c` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00acbf10"></a> `00acbf10` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf14"></a> `00acbf14` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf18"></a> `00acbf18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf1c"></a> `00acbf1c` | `9f c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf20"></a> `00acbf20` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf24"></a> `00acbf24` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00acbf28"></a> `00acbf28` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00acbf2c"></a> `00acbf2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf30"></a> `00acbf30` | `9a c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf34"></a> `00acbf34` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf38"></a> `00acbf38` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00acbf3c"></a> `00acbf3c` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00acbf40"></a> `00acbf40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf44"></a> `00acbf44` | `95 c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf48"></a> `00acbf48` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf4c"></a> `00acbf4c` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00acbf50"></a> `00acbf50` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00acbf54"></a> `00acbf54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf58"></a> `00acbf58` | `90 c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf5c"></a> `00acbf5c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf60"></a> `00acbf60` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00acbf64"></a> `00acbf64` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00acbf68"></a> `00acbf68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf6c"></a> `00acbf6c` | `8b c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf70"></a> `00acbf70` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf74"></a> `00acbf74` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00acbf78"></a> `00acbf78` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00acbf7c"></a> `00acbf7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf80"></a> `00acbf80` | `86 c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf84"></a> `00acbf84` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00acbf88"></a> `00acbf88` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00acbf8c"></a> `00acbf8c` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00acbf90"></a> `00acbf90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00acbf94"></a> `00acbf94` | `81 c7 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00acbf98"></a> `00acbf98` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00acbf9c"></a> `00acbf9c` | `e8 03 00 37` | tbnz w8,#0x0,0x00acc018 | `CONDITIONAL_JUMP`
<a id="insn-00acbfa0"></a> `00acbfa0` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00acbfa4"></a> `00acbfa4` | `28 04 00 37` | tbnz w8,#0x0,0x00acc028 | `CONDITIONAL_JUMP`
<a id="insn-00acbfa8"></a> `00acbfa8` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acbfac"></a> `00acbfac` | `68 04 00 37` | tbnz w8,#0x0,0x00acc038 | `CONDITIONAL_JUMP`
<a id="insn-00acbfb0"></a> `00acbfb0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acbfb4"></a> `00acbfb4` | `a8 04 00 37` | tbnz w8,#0x0,0x00acc048 | `CONDITIONAL_JUMP`
<a id="insn-00acbfb8"></a> `00acbfb8` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acbfbc"></a> `00acbfbc` | `e8 04 00 37` | tbnz w8,#0x0,0x00acc058 | `CONDITIONAL_JUMP`
<a id="insn-00acbfc0"></a> `00acbfc0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acbfc4"></a> `00acbfc4` | `28 05 00 37` | tbnz w8,#0x0,0x00acc068 | `CONDITIONAL_JUMP`
<a id="insn-00acbfc8"></a> `00acbfc8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acbfcc"></a> `00acbfcc` | `68 00 00 36` | tbz w8,#0x0,0x00acbfd8 | `CONDITIONAL_JUMP`
<a id="insn-00acbfd0"></a> `00acbfd0` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00acbfd4"></a> `00acbfd4` | `cb 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acbfd8"></a> `00acbfd8` | `80 cb ff d0` | adrp x0,0x43d000 | `FALL_THROUGH`
<a id="insn-00acbfdc"></a> `00acbfdc` | `00 40 10 91` | add x0,x0,#0x410 | `FALL_THROUGH`
<a id="insn-00acbfe0"></a> `00acbfe0` | `41 34 00 b0` | adrp x1,0x1154000 | `FALL_THROUGH`
<a id="insn-00acbfe4"></a> `00acbfe4` | `21 c0 39 91` | add x1,x1,#0xe70 | `FALL_THROUGH`
<a id="insn-00acbfe8"></a> `00acbfe8` | `e2 0c 00 90` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-00acbfec"></a> `00acbfec` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-00acbff0"></a> `00acbff0` | `a4 42 06 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-00acbff4"></a> `00acbff4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00acbff8"></a> `00acbff8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00acbffc"></a> `00acbffc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00acc000"></a> `00acc000` | `41 0a 00 54` | b.ne 0x00acc148 | `CONDITIONAL_JUMP`
<a id="insn-00acc004"></a> `00acc004` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00acc008"></a> `00acc008` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00acc00c"></a> `00acc00c` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00acc010"></a> `00acc010` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00acc014"></a> `00acc014` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00acc018"></a> `00acc018` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00acc01c"></a> `00acc01c` | `b9 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc020"></a> `00acc020` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00acc024"></a> `00acc024` | `28 fc 07 36` | tbz w8,#0x0,0x00acbfa8 | `CONDITIONAL_JUMP`
<a id="insn-00acc028"></a> `00acc028` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00acc02c"></a> `00acc02c` | `b5 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc030"></a> `00acc030` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00acc034"></a> `00acc034` | `e8 fb 07 36` | tbz w8,#0x0,0x00acbfb0 | `CONDITIONAL_JUMP`
<a id="insn-00acc038"></a> `00acc038` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00acc03c"></a> `00acc03c` | `b1 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc040"></a> `00acc040` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00acc044"></a> `00acc044` | `a8 fb 07 36` | tbz w8,#0x0,0x00acbfb8 | `CONDITIONAL_JUMP`
<a id="insn-00acc048"></a> `00acc048` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00acc04c"></a> `00acc04c` | `ad 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc050"></a> `00acc050` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00acc054"></a> `00acc054` | `68 fb 07 36` | tbz w8,#0x0,0x00acbfc0 | `CONDITIONAL_JUMP`
<a id="insn-00acc058"></a> `00acc058` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00acc05c"></a> `00acc05c` | `a9 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc060"></a> `00acc060` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00acc064"></a> `00acc064` | `28 fb 07 36` | tbz w8,#0x0,0x00acbfc8 | `CONDITIONAL_JUMP`
<a id="insn-00acc068"></a> `00acc068` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00acc06c"></a> `00acc06c` | `a5 42 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00acc070"></a> `00acc070` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00acc074"></a> `00acc074` | `e8 fa 07 37` | tbnz w8,#0x0,0x00acbfd0 | `CONDITIONAL_JUMP`
<a id="insn-00acc078"></a> `00acc078` | `d8 ff ff 17` | b 0x00acbfd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00acc148"></a> `00acc148` | `7a 42 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00acbdbc`](#insn-00acbdbc) 範囲 `[['00acbdbc', '00acbf9f']]`
  - `CONDITIONAL_JUMP` [`00acbf9c`](#insn-00acbf9c) → [`00acc018`](#insn-00acc018)
  - `FALL_THROUGH` [`00acbf9c`](#insn-00acbf9c) → [`00acbfa0`](#insn-00acbfa0)
- ブロック [`00acbfa0`](#insn-00acbfa0) 範囲 `[['00acbfa0', '00acbfa7']]`
  - `CONDITIONAL_JUMP` [`00acbfa4`](#insn-00acbfa4) → [`00acc028`](#insn-00acc028)
  - `FALL_THROUGH` [`00acbfa4`](#insn-00acbfa4) → [`00acbfa8`](#insn-00acbfa8)
- ブロック [`00acbfa8`](#insn-00acbfa8) 範囲 `[['00acbfa8', '00acbfaf']]`
  - `CONDITIONAL_JUMP` [`00acbfac`](#insn-00acbfac) → [`00acc038`](#insn-00acc038)
  - `FALL_THROUGH` [`00acbfac`](#insn-00acbfac) → [`00acbfb0`](#insn-00acbfb0)
- ブロック [`00acbfb0`](#insn-00acbfb0) 範囲 `[['00acbfb0', '00acbfb7']]`
  - `CONDITIONAL_JUMP` [`00acbfb4`](#insn-00acbfb4) → [`00acc048`](#insn-00acc048)
  - `FALL_THROUGH` [`00acbfb4`](#insn-00acbfb4) → [`00acbfb8`](#insn-00acbfb8)
- ブロック [`00acbfb8`](#insn-00acbfb8) 範囲 `[['00acbfb8', '00acbfbf']]`
  - `CONDITIONAL_JUMP` [`00acbfbc`](#insn-00acbfbc) → [`00acc058`](#insn-00acc058)
  - `FALL_THROUGH` [`00acbfbc`](#insn-00acbfbc) → [`00acbfc0`](#insn-00acbfc0)
- ブロック [`00acbfc0`](#insn-00acbfc0) 範囲 `[['00acbfc0', '00acbfc7']]`
  - `CONDITIONAL_JUMP` [`00acbfc4`](#insn-00acbfc4) → [`00acc068`](#insn-00acc068)
  - `FALL_THROUGH` [`00acbfc4`](#insn-00acbfc4) → [`00acbfc8`](#insn-00acbfc8)
- ブロック [`00acbfc8`](#insn-00acbfc8) 範囲 `[['00acbfc8', '00acbfcf']]`
  - `CONDITIONAL_JUMP` [`00acbfcc`](#insn-00acbfcc) → [`00acbfd8`](#insn-00acbfd8)
  - `FALL_THROUGH` [`00acbfcc`](#insn-00acbfcc) → [`00acbfd0`](#insn-00acbfd0)
- ブロック [`00acbfd0`](#insn-00acbfd0) 範囲 `[['00acbfd0', '00acbfd7']]`
  - `FALL_THROUGH` [`00acbfd4`](#insn-00acbfd4) → [`00acbfd8`](#insn-00acbfd8)
- ブロック [`00acbfd8`](#insn-00acbfd8) 範囲 `[['00acbfd8', '00acc003']]`
  - `CONDITIONAL_JUMP` [`00acc000`](#insn-00acc000) → [`00acc148`](#insn-00acc148)
  - `FALL_THROUGH` [`00acc000`](#insn-00acc000) → [`00acc004`](#insn-00acc004)
- ブロック [`00acc004`](#insn-00acc004) 範囲 `[['00acc004', '00acc017']]`
- ブロック [`00acc018`](#insn-00acc018) 範囲 `[['00acc018', '00acc027']]`
  - `CONDITIONAL_JUMP` [`00acc024`](#insn-00acc024) → [`00acbfa8`](#insn-00acbfa8)
  - `FALL_THROUGH` [`00acc024`](#insn-00acc024) → [`00acc028`](#insn-00acc028)
- ブロック [`00acc028`](#insn-00acc028) 範囲 `[['00acc028', '00acc037']]`
  - `CONDITIONAL_JUMP` [`00acc034`](#insn-00acc034) → [`00acbfb0`](#insn-00acbfb0)
  - `FALL_THROUGH` [`00acc034`](#insn-00acc034) → [`00acc038`](#insn-00acc038)
- ブロック [`00acc038`](#insn-00acc038) 範囲 `[['00acc038', '00acc047']]`
  - `CONDITIONAL_JUMP` [`00acc044`](#insn-00acc044) → [`00acbfb8`](#insn-00acbfb8)
  - `FALL_THROUGH` [`00acc044`](#insn-00acc044) → [`00acc048`](#insn-00acc048)
- ブロック [`00acc048`](#insn-00acc048) 範囲 `[['00acc048', '00acc057']]`
  - `CONDITIONAL_JUMP` [`00acc054`](#insn-00acc054) → [`00acbfc0`](#insn-00acbfc0)
  - `FALL_THROUGH` [`00acc054`](#insn-00acc054) → [`00acc058`](#insn-00acc058)
- ブロック [`00acc058`](#insn-00acc058) 範囲 `[['00acc058', '00acc067']]`
  - `CONDITIONAL_JUMP` [`00acc064`](#insn-00acc064) → [`00acbfc8`](#insn-00acbfc8)
  - `FALL_THROUGH` [`00acc064`](#insn-00acc064) → [`00acc068`](#insn-00acc068)
- ブロック [`00acc068`](#insn-00acc068) 範囲 `[['00acc068', '00acc077']]`
  - `CONDITIONAL_JUMP` [`00acc074`](#insn-00acc074) → [`00acbfd0`](#insn-00acbfd0)
  - `FALL_THROUGH` [`00acc074`](#insn-00acc074) → [`00acc078`](#insn-00acc078)
- ブロック [`00acc078`](#insn-00acc078) 範囲 `[['00acc078', '00acc07b']]`
  - `UNCONDITIONAL_JUMP` [`00acc078`](#insn-00acc078) → [`00acbfd8`](#insn-00acbfd8)
- ブロック [`00acc148`](#insn-00acc148) 範囲 `[['00acc148', '00acc14b']]`

## 命令位置別の参照

- [`00acbdc0`](#insn-00acbdc0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdc4`](#insn-00acbdc4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdc8`](#insn-00acbdc8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdec`](#insn-00acbdec) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbdf8`](#insn-00acbdf8) → `002b8cf6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbe00`](#insn-00acbe00) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe04`](#insn-00acbe04) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe14`](#insn-00acbe14) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe1c`](#insn-00acbe1c) → `002b8d09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbe20`](#insn-00acbe20) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe28`](#insn-00acbe28) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe38`](#insn-00acbe38) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe3c`](#insn-00acbe3c) → `002b9abc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbe40`](#insn-00acbe40) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe48`](#insn-00acbe48) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe58`](#insn-00acbe58) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe5c`](#insn-00acbe5c) → `002a3bb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbe60`](#insn-00acbe60) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe68`](#insn-00acbe68) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe74`](#insn-00acbe74) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe78`](#insn-00acbe78) → `002ad238`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbe80`](#insn-00acbe80) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe88`](#insn-00acbe88) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe94`](#insn-00acbe94) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbe98`](#insn-00acbe98) → `002a1bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbea0`](#insn-00acbea0) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbea8`](#insn-00acbea8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbeb4`](#insn-00acbeb4) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbeb8`](#insn-00acbeb8) → `002a4bc7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00acbebc`](#insn-00acbebc) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbec0`](#insn-00acbec0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbec4`](#insn-00acbec4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbec8`](#insn-00acbec8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbecc`](#insn-00acbecc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbed0`](#insn-00acbed0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbed4`](#insn-00acbed4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbedc`](#insn-00acbedc) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbee0`](#insn-00acbee0) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbee4`](#insn-00acbee4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbee8`](#insn-00acbee8) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbeec`](#insn-00acbeec) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbef0`](#insn-00acbef0) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbef4`](#insn-00acbef4) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbef8`](#insn-00acbef8) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbefc`](#insn-00acbefc) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf00`](#insn-00acbf00) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf04`](#insn-00acbf04) → `01154e80`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf08`](#insn-00acbf08) → `01154e78`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf0c`](#insn-00acbf0c) → `01154e70`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf0c`](#insn-00acbf0c) → `01154e78`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf18`](#insn-00acbf18) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf1c`](#insn-00acbf1c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf20`](#insn-00acbf20) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf2c`](#insn-00acbf2c) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf30`](#insn-00acbf30) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf34`](#insn-00acbf34) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf40`](#insn-00acbf40) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf44`](#insn-00acbf44) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf48`](#insn-00acbf48) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf54`](#insn-00acbf54) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf58`](#insn-00acbf58) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf5c`](#insn-00acbf5c) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf68`](#insn-00acbf68) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf6c`](#insn-00acbf6c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf70`](#insn-00acbf70) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf7c`](#insn-00acbf7c) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf80`](#insn-00acbf80) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf84`](#insn-00acbf84) → `01154e78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf90`](#insn-00acbf90) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbf94`](#insn-00acbf94) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00acbf98`](#insn-00acbf98) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbf9c`](#insn-00acbf9c) → [`00acc018`](#insn-00acc018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfa0`](#insn-00acbfa0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfa4`](#insn-00acbfa4) → [`00acc028`](#insn-00acc028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfa8`](#insn-00acbfa8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfac`](#insn-00acbfac) → [`00acc038`](#insn-00acc038) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfb0`](#insn-00acbfb0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfb4`](#insn-00acbfb4) → [`00acc048`](#insn-00acc048) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfb8`](#insn-00acbfb8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfbc`](#insn-00acbfbc) → [`00acc058`](#insn-00acc058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfc0`](#insn-00acbfc0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfc4`](#insn-00acbfc4) → [`00acc068`](#insn-00acc068) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfc8`](#insn-00acbfc8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfcc`](#insn-00acbfcc) → [`00acbfd8`](#insn-00acbfd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfd0`](#insn-00acbfd0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acbfd4`](#insn-00acbfd4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acbfdc`](#insn-00acbfdc) → [`0043d410`](../0043d/0043d410.md) · `PARAM` · `ANALYSIS` · 関数 `0043d410` · 推定シンボル `None` · 推定型 `None`
- [`00acbfe4`](#insn-00acbfe4) → `01154e70`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00acbfec`](#insn-00acbfec) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00acbff0`](#insn-00acbff0) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`00acbff8`](#insn-00acbff8) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc000`](#insn-00acc000) → [`00acc148`](#insn-00acc148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc004`](#insn-00acc004) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc008`](#insn-00acc008) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc00c`](#insn-00acc00c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc018`](#insn-00acc018) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc01c`](#insn-00acc01c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc020`](#insn-00acc020) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc024`](#insn-00acc024) → [`00acbfa8`](#insn-00acbfa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc028`](#insn-00acc028) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc02c`](#insn-00acc02c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc030`](#insn-00acc030) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc034`](#insn-00acc034) → [`00acbfb0`](#insn-00acbfb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc038`](#insn-00acc038) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc03c`](#insn-00acc03c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc040`](#insn-00acc040) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc044`](#insn-00acc044) → [`00acbfb8`](#insn-00acbfb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc048`](#insn-00acc048) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc04c`](#insn-00acc04c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc050`](#insn-00acc050) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc054`](#insn-00acc054) → [`00acbfc0`](#insn-00acbfc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc058`](#insn-00acc058) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc05c`](#insn-00acc05c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc060`](#insn-00acc060) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc064`](#insn-00acc064) → [`00acbfc8`](#insn-00acbfc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc068`](#insn-00acc068) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc06c`](#insn-00acc06c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00acc070`](#insn-00acc070) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc074`](#insn-00acc074) → [`00acbfd0`](#insn-00acbfd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc078`](#insn-00acc078) → [`00acbfd8`](#insn-00acbfd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00acc148`](#insn-00acc148) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00acbdc0`](#insn-00acbdc0)

~~~json
{
  "source": "00acbdc0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdc4`](#insn-00acbdc4)

~~~json
{
  "source": "00acbdc4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdc8`](#insn-00acbdc8)

~~~json
{
  "source": "00acbdc8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdec`](#insn-00acbdec)

~~~json
{
  "source": "00acbdec",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbdf8`](#insn-00acbdf8)

~~~json
{
  "source": "00acbdf8",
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
- 参照命令 [`00acbe00`](#insn-00acbe00)

~~~json
{
  "source": "00acbe00",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe04`](#insn-00acbe04)

~~~json
{
  "source": "00acbe04",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe14`](#insn-00acbe14)

~~~json
{
  "source": "00acbe14",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe1c`](#insn-00acbe1c)

~~~json
{
  "source": "00acbe1c",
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
- 参照命令 [`00acbe20`](#insn-00acbe20)

~~~json
{
  "source": "00acbe20",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe28`](#insn-00acbe28)

~~~json
{
  "source": "00acbe28",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe38`](#insn-00acbe38)

~~~json
{
  "source": "00acbe38",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe3c`](#insn-00acbe3c)

~~~json
{
  "source": "00acbe3c",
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
- 参照命令 [`00acbe40`](#insn-00acbe40)

~~~json
{
  "source": "00acbe40",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe48`](#insn-00acbe48)

~~~json
{
  "source": "00acbe48",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe58`](#insn-00acbe58)

~~~json
{
  "source": "00acbe58",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe5c`](#insn-00acbe5c)

~~~json
{
  "source": "00acbe5c",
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
- 参照命令 [`00acbe60`](#insn-00acbe60)

~~~json
{
  "source": "00acbe60",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe68`](#insn-00acbe68)

~~~json
{
  "source": "00acbe68",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe74`](#insn-00acbe74)

~~~json
{
  "source": "00acbe74",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe78`](#insn-00acbe78)

~~~json
{
  "source": "00acbe78",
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
- 参照命令 [`00acbe80`](#insn-00acbe80)

~~~json
{
  "source": "00acbe80",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe88`](#insn-00acbe88)

~~~json
{
  "source": "00acbe88",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe94`](#insn-00acbe94)

~~~json
{
  "source": "00acbe94",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbe98`](#insn-00acbe98)

~~~json
{
  "source": "00acbe98",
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
- 参照命令 [`00acbea0`](#insn-00acbea0)

~~~json
{
  "source": "00acbea0",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbea8`](#insn-00acbea8)

~~~json
{
  "source": "00acbea8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbeb4`](#insn-00acbeb4)

~~~json
{
  "source": "00acbeb4",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbeb8`](#insn-00acbeb8)

~~~json
{
  "source": "00acbeb8",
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
- 参照命令 [`00acbebc`](#insn-00acbebc)

~~~json
{
  "source": "00acbebc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbec0`](#insn-00acbec0)

~~~json
{
  "source": "00acbec0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbec4`](#insn-00acbec4)

~~~json
{
  "source": "00acbec4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbec8`](#insn-00acbec8)

~~~json
{
  "source": "00acbec8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbecc`](#insn-00acbecc)

~~~json
{
  "source": "00acbecc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbed0`](#insn-00acbed0)

~~~json
{
  "source": "00acbed0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbed4`](#insn-00acbed4)

~~~json
{
  "source": "00acbed4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbedc`](#insn-00acbedc)

~~~json
{
  "source": "00acbedc",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbee0`](#insn-00acbee0)

~~~json
{
  "source": "00acbee0",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbee4`](#insn-00acbee4)

~~~json
{
  "source": "00acbee4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbee8`](#insn-00acbee8)

~~~json
{
  "source": "00acbee8",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbeec`](#insn-00acbeec)

~~~json
{
  "source": "00acbeec",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbef0`](#insn-00acbef0)

~~~json
{
  "source": "00acbef0",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbef4`](#insn-00acbef4)

~~~json
{
  "source": "00acbef4",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbef8`](#insn-00acbef8)

~~~json
{
  "source": "00acbef8",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbefc`](#insn-00acbefc)

~~~json
{
  "source": "00acbefc",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf00`](#insn-00acbf00)

~~~json
{
  "source": "00acbf00",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf04`](#insn-00acbf04)

~~~json
{
  "source": "00acbf04",
  "target": "01154e80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf08`](#insn-00acbf08)

~~~json
{
  "source": "00acbf08",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf0c`](#insn-00acbf0c)

~~~json
{
  "source": "00acbf0c",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf0c`](#insn-00acbf0c)

~~~json
{
  "source": "00acbf0c",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf18`](#insn-00acbf18)

~~~json
{
  "source": "00acbf18",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf1c`](#insn-00acbf1c)

~~~json
{
  "source": "00acbf1c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf20`](#insn-00acbf20)

~~~json
{
  "source": "00acbf20",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf2c`](#insn-00acbf2c)

~~~json
{
  "source": "00acbf2c",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf30`](#insn-00acbf30)

~~~json
{
  "source": "00acbf30",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf34`](#insn-00acbf34)

~~~json
{
  "source": "00acbf34",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf40`](#insn-00acbf40)

~~~json
{
  "source": "00acbf40",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf44`](#insn-00acbf44)

~~~json
{
  "source": "00acbf44",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf48`](#insn-00acbf48)

~~~json
{
  "source": "00acbf48",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf54`](#insn-00acbf54)

~~~json
{
  "source": "00acbf54",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf58`](#insn-00acbf58)

~~~json
{
  "source": "00acbf58",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf5c`](#insn-00acbf5c)

~~~json
{
  "source": "00acbf5c",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf68`](#insn-00acbf68)

~~~json
{
  "source": "00acbf68",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf6c`](#insn-00acbf6c)

~~~json
{
  "source": "00acbf6c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf70`](#insn-00acbf70)

~~~json
{
  "source": "00acbf70",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf7c`](#insn-00acbf7c)

~~~json
{
  "source": "00acbf7c",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf80`](#insn-00acbf80)

~~~json
{
  "source": "00acbf80",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf84`](#insn-00acbf84)

~~~json
{
  "source": "00acbf84",
  "target": "01154e78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf90`](#insn-00acbf90)

~~~json
{
  "source": "00acbf90",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbf94`](#insn-00acbf94)

~~~json
{
  "source": "00acbf94",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbf98`](#insn-00acbf98)

~~~json
{
  "source": "00acbf98",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbf9c`](#insn-00acbf9c)

~~~json
{
  "source": "00acbf9c",
  "target": "00acc018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfa0`](#insn-00acbfa0)

~~~json
{
  "source": "00acbfa0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfa4`](#insn-00acbfa4)

~~~json
{
  "source": "00acbfa4",
  "target": "00acc028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfa8`](#insn-00acbfa8)

~~~json
{
  "source": "00acbfa8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfac`](#insn-00acbfac)

~~~json
{
  "source": "00acbfac",
  "target": "00acc038",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfb0`](#insn-00acbfb0)

~~~json
{
  "source": "00acbfb0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfb4`](#insn-00acbfb4)

~~~json
{
  "source": "00acbfb4",
  "target": "00acc048",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfb8`](#insn-00acbfb8)

~~~json
{
  "source": "00acbfb8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfbc`](#insn-00acbfbc)

~~~json
{
  "source": "00acbfbc",
  "target": "00acc058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfc0`](#insn-00acbfc0)

~~~json
{
  "source": "00acbfc0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfc4`](#insn-00acbfc4)

~~~json
{
  "source": "00acbfc4",
  "target": "00acc068",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfc8`](#insn-00acbfc8)

~~~json
{
  "source": "00acbfc8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfcc`](#insn-00acbfcc)

~~~json
{
  "source": "00acbfcc",
  "target": "00acbfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfd0`](#insn-00acbfd0)

~~~json
{
  "source": "00acbfd0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acbfd4`](#insn-00acbfd4)

~~~json
{
  "source": "00acbfd4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbfdc`](#insn-00acbfdc)

~~~json
{
  "source": "00acbfdc",
  "target": "0043d410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbfe4`](#insn-00acbfe4)

~~~json
{
  "source": "00acbfe4",
  "target": "01154e70",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e70",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00acbfec`](#insn-00acbfec)

~~~json
{
  "source": "00acbfec",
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
- 参照命令 [`00acbff0`](#insn-00acbff0)

~~~json
{
  "source": "00acbff0",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acbff8`](#insn-00acbff8)

~~~json
{
  "source": "00acbff8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc000`](#insn-00acc000)

~~~json
{
  "source": "00acc000",
  "target": "00acc148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc004`](#insn-00acc004)

~~~json
{
  "source": "00acc004",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc008`](#insn-00acc008)

~~~json
{
  "source": "00acc008",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc00c`](#insn-00acc00c)

~~~json
{
  "source": "00acc00c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc018`](#insn-00acc018)

~~~json
{
  "source": "00acc018",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc01c`](#insn-00acc01c)

~~~json
{
  "source": "00acc01c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc020`](#insn-00acc020)

~~~json
{
  "source": "00acc020",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc024`](#insn-00acc024)

~~~json
{
  "source": "00acc024",
  "target": "00acbfa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc028`](#insn-00acc028)

~~~json
{
  "source": "00acc028",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc02c`](#insn-00acc02c)

~~~json
{
  "source": "00acc02c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc030`](#insn-00acc030)

~~~json
{
  "source": "00acc030",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc034`](#insn-00acc034)

~~~json
{
  "source": "00acc034",
  "target": "00acbfb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc038`](#insn-00acc038)

~~~json
{
  "source": "00acc038",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc03c`](#insn-00acc03c)

~~~json
{
  "source": "00acc03c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc040`](#insn-00acc040)

~~~json
{
  "source": "00acc040",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc044`](#insn-00acc044)

~~~json
{
  "source": "00acc044",
  "target": "00acbfb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc048`](#insn-00acc048)

~~~json
{
  "source": "00acc048",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc04c`](#insn-00acc04c)

~~~json
{
  "source": "00acc04c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc050`](#insn-00acc050)

~~~json
{
  "source": "00acc050",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc054`](#insn-00acc054)

~~~json
{
  "source": "00acc054",
  "target": "00acbfc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc058`](#insn-00acc058)

~~~json
{
  "source": "00acc058",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc05c`](#insn-00acc05c)

~~~json
{
  "source": "00acc05c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc060`](#insn-00acc060)

~~~json
{
  "source": "00acc060",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc064`](#insn-00acc064)

~~~json
{
  "source": "00acc064",
  "target": "00acbfc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc068`](#insn-00acc068)

~~~json
{
  "source": "00acc068",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc06c`](#insn-00acc06c)

~~~json
{
  "source": "00acc06c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00acc070`](#insn-00acc070)

~~~json
{
  "source": "00acc070",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc074`](#insn-00acc074)

~~~json
{
  "source": "00acc074",
  "target": "00acbfd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc078`](#insn-00acc078)

~~~json
{
  "source": "00acc078",
  "target": "00acbfd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00acc148`](#insn-00acc148)

~~~json
{
  "source": "00acc148",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

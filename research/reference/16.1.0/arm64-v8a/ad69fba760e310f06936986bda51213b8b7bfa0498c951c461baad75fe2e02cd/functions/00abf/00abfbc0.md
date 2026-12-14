# 00abfbc0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00abc884`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc884.md) · 移動量 `+0x333c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-c49ac27913aeb57ba4407ad029f6408e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00abfbc0",
  "name": "_INIT_243",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9fb22b1efb8ab53650d0ed114b64f715cfa9e7dc60f5d4ff192c902fe856ad39",
  "source_text_sha256": "9fb22b1efb8ab53650d0ed114b64f715cfa9e7dc60f5d4ff192c902fe856ad39",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00abfbc0",
        "00abfe7f"
      ],
      [
        "00abff4c",
        "00abff4f"
      ]
    ],
    "bytes_sha256": "173a6e2df9fd2edfbc25495587e966cfdbe2054f9cb928e2e3018c5ffc106b1f",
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

## 疑似コード / UTF-8 6994 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_243(void)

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
                    /* try { // try from 00abfc84 to 00bbfc8b has its CatchHandler @ 00ac0e38 */
  uStack_7f = 0x5142;
                    /* try { // try from 00abfc8c to 00bbfc9f has its CatchHandler @ 00ac0e24 */
  local_78[0] = 5;
  uStack_87 = (undefined7)s_CgkIjM3y_ZQaEAIQBQ_002ad238._8_8_;
  cStack_80 = SUB81(s_CgkIjM3y_ZQaEAIQBQ_002ad238._8_8_,7);
  local_8f = (char  [8])s_CgkIjM3y_ZQaEAIQBQ_002ad238._0_8_;
                    /* try { // try from 00abfca0 to 00bbfcab has its CatchHandler @ 00ac0e10 */
  uStack_5f = 0x7742;
                    /* try { // try from 00abfcac to 00bbfcbf has its CatchHandler @ 00ac0dc0 */
  local_58[0] = 6;
  uStack_67 = (undefined7)s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_;
  cStack_60 = SUB81(s_CgkIjM3y_ZQaEAIQBw_002a1bd0._8_8_,7);
  local_6f = (char  [8])s_CgkIjM3y_ZQaEAIQBw_002a1bd0._0_8_;
                    /* try { // try from 00abfcc0 to 00bbfccf has its CatchHandler @ 00ac0d54 */
  local_110 = 0x24;
  local_f0 = 0x24;
  local_d0 = 0x24;
  local_b0 = 0x24;
                    /* try { // try from 00abfcd0 to 00bbfcdf has its CatchHandler @ 00ac0cf0 */
  local_90 = 0x24;
  local_70 = 0x24;
  local_50 = 0x24;
                    /* try { // try from 00abfce0 to 00bbfceb has its CatchHandler @ 00ac0bfc */
  local_118[0] = 0;
  uStack_fd = 0;
  uStack_dd = 0;
                    /* try { // try from 00abfcec to 00bbfcfb has its CatchHandler @ 00ac0b08 */
  uStack_bd = 0;
  uStack_9d = 0;
  uStack_7d = 0;
  uStack_5d = 0;
                    /* try { // try from 00abfcfc to 00bbfd13 has its CatchHandler @ 00ac09d0 */
  uStack_3f = 0x4143;
  uStack_47 = (undefined7)s_CgkIjM3y_ZQaEAIQCA_002a4bc7._8_8_;
  cStack_40 = SUB81(s_CgkIjM3y_ZQaEAIQCA_002a4bc7._8_8_,7);
  local_4f = (char  [8])s_CgkIjM3y_ZQaEAIQCA_002a4bc7._0_8_;
  uStack_3d = 0;
  DAT_01154e50 = 0;
  DAT_01154e48 = 0;
  DAT_01154e40 = &DAT_01154e48;
                    /* try { // try from 00abfd14 to 00bbfd73 has its CatchHandler @ 00abf1b0 */
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_118,local_118);
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_f8,local_f8);
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_d8,local_d8);
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_b8,local_b8);
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_98,local_98);
                    /* try { // try from 00abfd74 to 00bbfd7b has its CatchHandler @ 00ac0e34 */
                    /* try { // try from 00abfd7c to 00bbfd8f has its CatchHandler @ 00ac0e20 */
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_78,local_78);
                    /* try { // try from 00abfd90 to 00bbfd9b has its CatchHandler @ 00ac0e0c */
  FUN_0043dd98(&DAT_01154e40,&DAT_01154e48,local_58,local_58);
                    /* try { // try from 00abfd9c to 00bbfdaf has its CatchHandler @ 00ac0da8 */
  if ((local_50 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_3c,CONCAT13(uStack_3d,CONCAT21(uStack_3f,cStack_40))));
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_5c,CONCAT13(uStack_5d,CONCAT21(uStack_5f,cStack_60))));
  }
                    /* try { // try from 00abfdb0 to 00bbfdbf has its CatchHandler @ 00ac0d40 */
  if ((local_90 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_7c,CONCAT13(uStack_7d,CONCAT21(uStack_7f,cStack_80))));
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_9c,CONCAT13(uStack_9d,CONCAT21(uStack_9f,cStack_a0))));
  }
                    /* try { // try from 00abfdc0 to 00bbfdcf has its CatchHandler @ 00ac0cdc */
  if ((local_d0 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_bc,CONCAT13(uStack_bd,CONCAT21(uStack_bf,cStack_c0))));
  }
                    /* try { // try from 00abfe68 to 00bbfe6b has its CatchHandler @ 00ac0e30 */
  if ((local_f0 & 1) != 0) {
                    /* try { // try from 00abfe6c to 00bbfe7f has its CatchHandler @ 00ac0e1c */
    _ZdlPv((void *)CONCAT44(uStack_dc,CONCAT13(uStack_dd,CONCAT21(uStack_df,cStack_e0))));
  }
                    /* try { // try from 00abfdd0 to 00bbfddb has its CatchHandler @ 00ac0bb8 */
  if ((local_110 & 1) != 0) {
    _ZdlPv((void *)CONCAT44(uStack_fc,CONCAT13(uStack_fd,CONCAT21(uStack_ff,cStack_100))));
  }
                    /* try { // try from 00abfddc to 00bbfdeb has its CatchHandler @ 00ac0ae4 */
                    /* try { // try from 00abfdec to 00bbfe03 has its CatchHandler @ 00ac0980 */
  __cxa_atexit(FUN_0043d410,&DAT_01154e40,&PTR_LOOP_00c67be0);
                    /* try { // try from 00abfe04 to 00bbfe67 has its CatchHandler @ 00abf1b0 */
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
<a id="insn-00abfbc0"></a> `00abfbc0` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abfbc4"></a> `00abfbc4` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abfbc8"></a> `00abfbc8` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abfbcc"></a> `00abfbcc` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abfbd0"></a> `00abfbd0` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00abfbd4"></a> `00abfbd4` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00abfbd8"></a> `00abfbd8` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00abfbdc"></a> `00abfbdc` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abfbe0"></a> `00abfbe0` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abfbe4"></a> `00abfbe4` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00abfbe8"></a> `00abfbe8` | `b3 34 00 b0` | adrp x19,0x1154000 | `FALL_THROUGH`
<a id="insn-00abfbec"></a> `00abfbec` | `73 02 39 91` | add x19,x19,#0xe40 | `FALL_THROUGH`
<a id="insn-00abfbf0"></a> `00abfbf0` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abfbf4"></a> `00abfbf4` | `c9 bf ff b0` | adrp x9,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abfbf8"></a> `00abfbf8` | `29 d9 33 91` | add x9,x9,#0xcf6 | `FALL_THROUGH`
<a id="insn-00abfbfc"></a> `00abfbfc` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abfc00"></a> `00abfc00` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00abfc04"></a> `00abfc04` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00abfc08"></a> `00abfc08` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00abfc0c"></a> `00abfc0c` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00abfc10"></a> `00abfc10` | `ca bf ff b0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00abfc14"></a> `00abfc14` | `4a 25 34 91` | add x10,x10,#0xd09 | `FALL_THROUGH`
<a id="insn-00abfc18"></a> `00abfc18` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00abfc1c"></a> `00abfc1c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00abfc20"></a> `00abfc20` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abfc24"></a> `00abfc24` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00abfc28"></a> `00abfc28` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00abfc2c"></a> `00abfc2c` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00abfc30"></a> `00abfc30` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00abfc34"></a> `00abfc34` | `ca bf ff d0` | adrp x10,0x2b9000 | `FALL_THROUGH`
<a id="insn-00abfc38"></a> `00abfc38` | `4a f1 2a 91` | add x10,x10,#0xabc | `FALL_THROUGH`
<a id="insn-00abfc3c"></a> `00abfc3c` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00abfc40"></a> `00abfc40` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abfc44"></a> `00abfc44` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00abfc48"></a> `00abfc48` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00abfc4c"></a> `00abfc4c` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00abfc50"></a> `00abfc50` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00abfc54"></a> `00abfc54` | `2a bf ff 90` | adrp x10,0x2a3000 | `FALL_THROUGH`
<a id="insn-00abfc58"></a> `00abfc58` | `4a d1 2e 91` | add x10,x10,#0xbb4 | `FALL_THROUGH`
<a id="insn-00abfc5c"></a> `00abfc5c` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00abfc60"></a> `00abfc60` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00abfc64"></a> `00abfc64` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00abfc68"></a> `00abfc68` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00abfc6c"></a> `00abfc6c` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00abfc70"></a> `00abfc70` | `69 bf ff d0` | adrp x9,0x2ad000 | `FALL_THROUGH`
<a id="insn-00abfc74"></a> `00abfc74` | `29 e1 08 91` | add x9,x9,#0x238 | `FALL_THROUGH`
<a id="insn-00abfc78"></a> `00abfc78` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00abfc7c"></a> `00abfc7c` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abfc80"></a> `00abfc80` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00abfc84"></a> `00abfc84` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00abfc88"></a> `00abfc88` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00abfc8c"></a> `00abfc8c` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00abfc90"></a> `00abfc90` | `09 bf ff d0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-00abfc94"></a> `00abfc94` | `29 41 2f 91` | add x9,x9,#0xbd0 | `FALL_THROUGH`
<a id="insn-00abfc98"></a> `00abfc98` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00abfc9c"></a> `00abfc9c` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abfca0"></a> `00abfca0` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00abfca4"></a> `00abfca4` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00abfca8"></a> `00abfca8` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00abfcac"></a> `00abfcac` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00abfcb0"></a> `00abfcb0` | `29 bf ff b0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-00abfcb4"></a> `00abfcb4` | `29 1d 2f 91` | add x9,x9,#0xbc7 | `FALL_THROUGH`
<a id="insn-00abfcb8"></a> `00abfcb8` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00abfcbc"></a> `00abfcbc` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00abfcc0"></a> `00abfcc0` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abfcc4"></a> `00abfcc4` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abfcc8"></a> `00abfcc8` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abfccc"></a> `00abfccc` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abfcd0"></a> `00abfcd0` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abfcd4"></a> `00abfcd4` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abfcd8"></a> `00abfcd8` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abfcdc"></a> `00abfcdc` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00abfce0"></a> `00abfce0` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00abfce4"></a> `00abfce4` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00abfce8"></a> `00abfce8` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00abfcec"></a> `00abfcec` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00abfcf0"></a> `00abfcf0` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00abfcf4"></a> `00abfcf4` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00abfcf8"></a> `00abfcf8` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00abfcfc"></a> `00abfcfc` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00abfd00"></a> `00abfd00` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00abfd04"></a> `00abfd04` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00abfd08"></a> `00abfd08` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00abfd0c"></a> `00abfd0c` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00abfd10"></a> `00abfd10` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00abfd14"></a> `00abfd14` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd18"></a> `00abfd18` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd1c"></a> `00abfd1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd20"></a> `00abfd20` | `1e f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd24"></a> `00abfd24` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd28"></a> `00abfd28` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abfd2c"></a> `00abfd2c` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00abfd30"></a> `00abfd30` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd34"></a> `00abfd34` | `19 f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd38"></a> `00abfd38` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd3c"></a> `00abfd3c` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abfd40"></a> `00abfd40` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00abfd44"></a> `00abfd44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd48"></a> `00abfd48` | `14 f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd4c"></a> `00abfd4c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd50"></a> `00abfd50` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abfd54"></a> `00abfd54` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00abfd58"></a> `00abfd58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd5c"></a> `00abfd5c` | `0f f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd60"></a> `00abfd60` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd64"></a> `00abfd64` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abfd68"></a> `00abfd68` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00abfd6c"></a> `00abfd6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd70"></a> `00abfd70` | `0a f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd74"></a> `00abfd74` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd78"></a> `00abfd78` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abfd7c"></a> `00abfd7c` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00abfd80"></a> `00abfd80` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd84"></a> `00abfd84` | `05 f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd88"></a> `00abfd88` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00abfd8c"></a> `00abfd8c` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abfd90"></a> `00abfd90` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00abfd94"></a> `00abfd94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00abfd98"></a> `00abfd98` | `00 f8 e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00abfd9c"></a> `00abfd9c` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00abfda0"></a> `00abfda0` | `e8 03 00 37` | tbnz w8,#0x0,0x00abfe1c | `CONDITIONAL_JUMP`
<a id="insn-00abfda4"></a> `00abfda4` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abfda8"></a> `00abfda8` | `28 04 00 37` | tbnz w8,#0x0,0x00abfe2c | `CONDITIONAL_JUMP`
<a id="insn-00abfdac"></a> `00abfdac` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abfdb0"></a> `00abfdb0` | `68 04 00 37` | tbnz w8,#0x0,0x00abfe3c | `CONDITIONAL_JUMP`
<a id="insn-00abfdb4"></a> `00abfdb4` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abfdb8"></a> `00abfdb8` | `a8 04 00 37` | tbnz w8,#0x0,0x00abfe4c | `CONDITIONAL_JUMP`
<a id="insn-00abfdbc"></a> `00abfdbc` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abfdc0"></a> `00abfdc0` | `e8 04 00 37` | tbnz w8,#0x0,0x00abfe5c | `CONDITIONAL_JUMP`
<a id="insn-00abfdc4"></a> `00abfdc4` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abfdc8"></a> `00abfdc8` | `28 05 00 37` | tbnz w8,#0x0,0x00abfe6c | `CONDITIONAL_JUMP`
<a id="insn-00abfdcc"></a> `00abfdcc` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abfdd0"></a> `00abfdd0` | `68 00 00 36` | tbz w8,#0x0,0x00abfddc | `CONDITIONAL_JUMP`
<a id="insn-00abfdd4"></a> `00abfdd4` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00abfdd8"></a> `00abfdd8` | `4a 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfddc"></a> `00abfddc` | `e0 cb ff d0` | adrp x0,0x43d000 | `FALL_THROUGH`
<a id="insn-00abfde0"></a> `00abfde0` | `00 40 10 91` | add x0,x0,#0x410 | `FALL_THROUGH`
<a id="insn-00abfde4"></a> `00abfde4` | `a1 34 00 b0` | adrp x1,0x1154000 | `FALL_THROUGH`
<a id="insn-00abfde8"></a> `00abfde8` | `21 00 39 91` | add x1,x1,#0xe40 | `FALL_THROUGH`
<a id="insn-00abfdec"></a> `00abfdec` | `42 0d 00 90` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-00abfdf0"></a> `00abfdf0` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-00abfdf4"></a> `00abfdf4` | `23 73 06 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-00abfdf8"></a> `00abfdf8` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00abfdfc"></a> `00abfdfc` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00abfe00"></a> `00abfe00` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00abfe04"></a> `00abfe04` | `41 0a 00 54` | b.ne 0x00abff4c | `CONDITIONAL_JUMP`
<a id="insn-00abfe08"></a> `00abfe08` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00abfe0c"></a> `00abfe0c` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00abfe10"></a> `00abfe10` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00abfe14"></a> `00abfe14` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00abfe18"></a> `00abfe18` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00abfe1c"></a> `00abfe1c` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00abfe20"></a> `00abfe20` | `38 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe24"></a> `00abfe24` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00abfe28"></a> `00abfe28` | `28 fc 07 36` | tbz w8,#0x0,0x00abfdac | `CONDITIONAL_JUMP`
<a id="insn-00abfe2c"></a> `00abfe2c` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00abfe30"></a> `00abfe30` | `34 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe34"></a> `00abfe34` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00abfe38"></a> `00abfe38` | `e8 fb 07 36` | tbz w8,#0x0,0x00abfdb4 | `CONDITIONAL_JUMP`
<a id="insn-00abfe3c"></a> `00abfe3c` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00abfe40"></a> `00abfe40` | `30 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe44"></a> `00abfe44` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00abfe48"></a> `00abfe48` | `a8 fb 07 36` | tbz w8,#0x0,0x00abfdbc | `CONDITIONAL_JUMP`
<a id="insn-00abfe4c"></a> `00abfe4c` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00abfe50"></a> `00abfe50` | `2c 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe54"></a> `00abfe54` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00abfe58"></a> `00abfe58` | `68 fb 07 36` | tbz w8,#0x0,0x00abfdc4 | `CONDITIONAL_JUMP`
<a id="insn-00abfe5c"></a> `00abfe5c` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00abfe60"></a> `00abfe60` | `28 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe64"></a> `00abfe64` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00abfe68"></a> `00abfe68` | `28 fb 07 36` | tbz w8,#0x0,0x00abfdcc | `CONDITIONAL_JUMP`
<a id="insn-00abfe6c"></a> `00abfe6c` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00abfe70"></a> `00abfe70` | `24 73 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00abfe74"></a> `00abfe74` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00abfe78"></a> `00abfe78` | `e8 fa 07 37` | tbnz w8,#0x0,0x00abfdd4 | `CONDITIONAL_JUMP`
<a id="insn-00abfe7c"></a> `00abfe7c` | `d8 ff ff 17` | b 0x00abfddc | `UNCONDITIONAL_JUMP`
<a id="insn-00abff4c"></a> `00abff4c` | `f9 72 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00abfbc0`](#insn-00abfbc0) 範囲 `[['00abfbc0', '00abfc83']]`
  - `FALL_THROUGH` [`00abfc80`](#insn-00abfc80) → [`00abfc84`](#insn-00abfc84)
- ブロック [`00abfc84`](#insn-00abfc84) 範囲 `[['00abfc84', '00abfc8b']]`
  - `FALL_THROUGH` [`00abfc88`](#insn-00abfc88) → [`00abfc8c`](#insn-00abfc8c)
- ブロック [`00abfc8c`](#insn-00abfc8c) 範囲 `[['00abfc8c', '00abfc9f']]`
  - `FALL_THROUGH` [`00abfc9c`](#insn-00abfc9c) → [`00abfca0`](#insn-00abfca0)
- ブロック [`00abfca0`](#insn-00abfca0) 範囲 `[['00abfca0', '00abfcab']]`
  - `FALL_THROUGH` [`00abfca8`](#insn-00abfca8) → [`00abfcac`](#insn-00abfcac)
- ブロック [`00abfcac`](#insn-00abfcac) 範囲 `[['00abfcac', '00abfcbf']]`
  - `FALL_THROUGH` [`00abfcbc`](#insn-00abfcbc) → [`00abfcc0`](#insn-00abfcc0)
- ブロック [`00abfcc0`](#insn-00abfcc0) 範囲 `[['00abfcc0', '00abfccf']]`
  - `FALL_THROUGH` [`00abfccc`](#insn-00abfccc) → [`00abfcd0`](#insn-00abfcd0)
- ブロック [`00abfcd0`](#insn-00abfcd0) 範囲 `[['00abfcd0', '00abfcdf']]`
  - `FALL_THROUGH` [`00abfcdc`](#insn-00abfcdc) → [`00abfce0`](#insn-00abfce0)
- ブロック [`00abfce0`](#insn-00abfce0) 範囲 `[['00abfce0', '00abfceb']]`
  - `FALL_THROUGH` [`00abfce8`](#insn-00abfce8) → [`00abfcec`](#insn-00abfcec)
- ブロック [`00abfcec`](#insn-00abfcec) 範囲 `[['00abfcec', '00abfcfb']]`
  - `FALL_THROUGH` [`00abfcf8`](#insn-00abfcf8) → [`00abfcfc`](#insn-00abfcfc)
- ブロック [`00abfcfc`](#insn-00abfcfc) 範囲 `[['00abfcfc', '00abfd13']]`
  - `FALL_THROUGH` [`00abfd10`](#insn-00abfd10) → [`00abfd14`](#insn-00abfd14)
- ブロック [`00abfd14`](#insn-00abfd14) 範囲 `[['00abfd14', '00abfd73']]`
  - `FALL_THROUGH` [`00abfd70`](#insn-00abfd70) → [`00abfd74`](#insn-00abfd74)
- ブロック [`00abfd74`](#insn-00abfd74) 範囲 `[['00abfd74', '00abfd7b']]`
  - `FALL_THROUGH` [`00abfd78`](#insn-00abfd78) → [`00abfd7c`](#insn-00abfd7c)
- ブロック [`00abfd7c`](#insn-00abfd7c) 範囲 `[['00abfd7c', '00abfd8f']]`
  - `FALL_THROUGH` [`00abfd8c`](#insn-00abfd8c) → [`00abfd90`](#insn-00abfd90)
- ブロック [`00abfd90`](#insn-00abfd90) 範囲 `[['00abfd90', '00abfd9b']]`
  - `FALL_THROUGH` [`00abfd98`](#insn-00abfd98) → [`00abfd9c`](#insn-00abfd9c)
- ブロック [`00abfd9c`](#insn-00abfd9c) 範囲 `[['00abfd9c', '00abfda3']]`
  - `CONDITIONAL_JUMP` [`00abfda0`](#insn-00abfda0) → [`00abfe1c`](#insn-00abfe1c)
  - `FALL_THROUGH` [`00abfda0`](#insn-00abfda0) → [`00abfda4`](#insn-00abfda4)
- ブロック [`00abfda4`](#insn-00abfda4) 範囲 `[['00abfda4', '00abfdab']]`
  - `CONDITIONAL_JUMP` [`00abfda8`](#insn-00abfda8) → [`00abfe2c`](#insn-00abfe2c)
  - `FALL_THROUGH` [`00abfda8`](#insn-00abfda8) → [`00abfdac`](#insn-00abfdac)
- ブロック [`00abfdac`](#insn-00abfdac) 範囲 `[['00abfdac', '00abfdaf']]`
  - `FALL_THROUGH` [`00abfdac`](#insn-00abfdac) → [`00abfdb0`](#insn-00abfdb0)
- ブロック [`00abfdb0`](#insn-00abfdb0) 範囲 `[['00abfdb0', '00abfdb3']]`
  - `CONDITIONAL_JUMP` [`00abfdb0`](#insn-00abfdb0) → [`00abfe3c`](#insn-00abfe3c)
  - `FALL_THROUGH` [`00abfdb0`](#insn-00abfdb0) → [`00abfdb4`](#insn-00abfdb4)
- ブロック [`00abfdb4`](#insn-00abfdb4) 範囲 `[['00abfdb4', '00abfdbb']]`
  - `CONDITIONAL_JUMP` [`00abfdb8`](#insn-00abfdb8) → [`00abfe4c`](#insn-00abfe4c)
  - `FALL_THROUGH` [`00abfdb8`](#insn-00abfdb8) → [`00abfdbc`](#insn-00abfdbc)
- ブロック [`00abfdbc`](#insn-00abfdbc) 範囲 `[['00abfdbc', '00abfdbf']]`
  - `FALL_THROUGH` [`00abfdbc`](#insn-00abfdbc) → [`00abfdc0`](#insn-00abfdc0)
- ブロック [`00abfdc0`](#insn-00abfdc0) 範囲 `[['00abfdc0', '00abfdc3']]`
  - `CONDITIONAL_JUMP` [`00abfdc0`](#insn-00abfdc0) → [`00abfe5c`](#insn-00abfe5c)
  - `FALL_THROUGH` [`00abfdc0`](#insn-00abfdc0) → [`00abfdc4`](#insn-00abfdc4)
- ブロック [`00abfdc4`](#insn-00abfdc4) 範囲 `[['00abfdc4', '00abfdcb']]`
  - `CONDITIONAL_JUMP` [`00abfdc8`](#insn-00abfdc8) → [`00abfe6c`](#insn-00abfe6c)
  - `FALL_THROUGH` [`00abfdc8`](#insn-00abfdc8) → [`00abfdcc`](#insn-00abfdcc)
- ブロック [`00abfdcc`](#insn-00abfdcc) 範囲 `[['00abfdcc', '00abfdcf']]`
  - `FALL_THROUGH` [`00abfdcc`](#insn-00abfdcc) → [`00abfdd0`](#insn-00abfdd0)
- ブロック [`00abfdd0`](#insn-00abfdd0) 範囲 `[['00abfdd0', '00abfdd3']]`
  - `CONDITIONAL_JUMP` [`00abfdd0`](#insn-00abfdd0) → [`00abfddc`](#insn-00abfddc)
  - `FALL_THROUGH` [`00abfdd0`](#insn-00abfdd0) → [`00abfdd4`](#insn-00abfdd4)
- ブロック [`00abfdd4`](#insn-00abfdd4) 範囲 `[['00abfdd4', '00abfddb']]`
  - `FALL_THROUGH` [`00abfdd8`](#insn-00abfdd8) → [`00abfddc`](#insn-00abfddc)
- ブロック [`00abfddc`](#insn-00abfddc) 範囲 `[['00abfddc', '00abfdeb']]`
  - `FALL_THROUGH` [`00abfde8`](#insn-00abfde8) → [`00abfdec`](#insn-00abfdec)
- ブロック [`00abfdec`](#insn-00abfdec) 範囲 `[['00abfdec', '00abfe03']]`
  - `FALL_THROUGH` [`00abfe00`](#insn-00abfe00) → [`00abfe04`](#insn-00abfe04)
- ブロック [`00abfe04`](#insn-00abfe04) 範囲 `[['00abfe04', '00abfe07']]`
  - `CONDITIONAL_JUMP` [`00abfe04`](#insn-00abfe04) → [`00abff4c`](#insn-00abff4c)
  - `FALL_THROUGH` [`00abfe04`](#insn-00abfe04) → [`00abfe08`](#insn-00abfe08)
- ブロック [`00abfe08`](#insn-00abfe08) 範囲 `[['00abfe08', '00abfe1b']]`
- ブロック [`00abfe1c`](#insn-00abfe1c) 範囲 `[['00abfe1c', '00abfe2b']]`
  - `CONDITIONAL_JUMP` [`00abfe28`](#insn-00abfe28) → [`00abfdac`](#insn-00abfdac)
  - `FALL_THROUGH` [`00abfe28`](#insn-00abfe28) → [`00abfe2c`](#insn-00abfe2c)
- ブロック [`00abfe2c`](#insn-00abfe2c) 範囲 `[['00abfe2c', '00abfe3b']]`
  - `CONDITIONAL_JUMP` [`00abfe38`](#insn-00abfe38) → [`00abfdb4`](#insn-00abfdb4)
  - `FALL_THROUGH` [`00abfe38`](#insn-00abfe38) → [`00abfe3c`](#insn-00abfe3c)
- ブロック [`00abfe3c`](#insn-00abfe3c) 範囲 `[['00abfe3c', '00abfe4b']]`
  - `CONDITIONAL_JUMP` [`00abfe48`](#insn-00abfe48) → [`00abfdbc`](#insn-00abfdbc)
  - `FALL_THROUGH` [`00abfe48`](#insn-00abfe48) → [`00abfe4c`](#insn-00abfe4c)
- ブロック [`00abfe4c`](#insn-00abfe4c) 範囲 `[['00abfe4c', '00abfe5b']]`
  - `CONDITIONAL_JUMP` [`00abfe58`](#insn-00abfe58) → [`00abfdc4`](#insn-00abfdc4)
  - `FALL_THROUGH` [`00abfe58`](#insn-00abfe58) → [`00abfe5c`](#insn-00abfe5c)
- ブロック [`00abfe5c`](#insn-00abfe5c) 範囲 `[['00abfe5c', '00abfe67']]`
  - `FALL_THROUGH` [`00abfe64`](#insn-00abfe64) → [`00abfe68`](#insn-00abfe68)
- ブロック [`00abfe68`](#insn-00abfe68) 範囲 `[['00abfe68', '00abfe6b']]`
  - `CONDITIONAL_JUMP` [`00abfe68`](#insn-00abfe68) → [`00abfdcc`](#insn-00abfdcc)
  - `FALL_THROUGH` [`00abfe68`](#insn-00abfe68) → [`00abfe6c`](#insn-00abfe6c)
- ブロック [`00abfe6c`](#insn-00abfe6c) 範囲 `[['00abfe6c', '00abfe7b']]`
  - `CONDITIONAL_JUMP` [`00abfe78`](#insn-00abfe78) → [`00abfdd4`](#insn-00abfdd4)
  - `FALL_THROUGH` [`00abfe78`](#insn-00abfe78) → [`00abfe7c`](#insn-00abfe7c)
- ブロック [`00abfe7c`](#insn-00abfe7c) 範囲 `[['00abfe7c', '00abfe7f']]`
  - `UNCONDITIONAL_JUMP` [`00abfe7c`](#insn-00abfe7c) → [`00abfddc`](#insn-00abfddc)
- ブロック [`00abff4c`](#insn-00abff4c) 範囲 `[['00abff4c', '00abff4f']]`

## 命令位置別の参照

- [`00abfbc4`](#insn-00abfbc4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfbc8`](#insn-00abfbc8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfbcc`](#insn-00abfbcc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfbf0`](#insn-00abfbf0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfbfc`](#insn-00abfbfc) → `002b8cf6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfc04`](#insn-00abfc04) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc08`](#insn-00abfc08) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc18`](#insn-00abfc18) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc20`](#insn-00abfc20) → `002b8d09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfc24`](#insn-00abfc24) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc2c`](#insn-00abfc2c) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc3c`](#insn-00abfc3c) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc40`](#insn-00abfc40) → `002b9abc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfc44`](#insn-00abfc44) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc4c`](#insn-00abfc4c) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc5c`](#insn-00abfc5c) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc60`](#insn-00abfc60) → `002a3bb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfc64`](#insn-00abfc64) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc6c`](#insn-00abfc6c) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc78`](#insn-00abfc78) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc7c`](#insn-00abfc7c) → `002ad238`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfc84`](#insn-00abfc84) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc8c`](#insn-00abfc8c) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc98`](#insn-00abfc98) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfc9c`](#insn-00abfc9c) → `002a1bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfca4`](#insn-00abfca4) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcac`](#insn-00abfcac) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcb8`](#insn-00abfcb8) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcbc`](#insn-00abfcbc) → `002a4bc7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00abfcc0`](#insn-00abfcc0) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcc4`](#insn-00abfcc4) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcc8`](#insn-00abfcc8) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfccc`](#insn-00abfccc) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcd0`](#insn-00abfcd0) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcd4`](#insn-00abfcd4) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcd8`](#insn-00abfcd8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfce0`](#insn-00abfce0) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfce4`](#insn-00abfce4) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfce8`](#insn-00abfce8) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcec`](#insn-00abfcec) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcf0`](#insn-00abfcf0) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcf4`](#insn-00abfcf4) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcf8`](#insn-00abfcf8) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfcfc`](#insn-00abfcfc) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd00`](#insn-00abfd00) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd04`](#insn-00abfd04) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfd08`](#insn-00abfd08) → `01154e50`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd0c`](#insn-00abfd0c) → `01154e48`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd10`](#insn-00abfd10) → `01154e40`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd10`](#insn-00abfd10) → `01154e48`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd1c`](#insn-00abfd1c) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd20`](#insn-00abfd20) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd24`](#insn-00abfd24) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd30`](#insn-00abfd30) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd34`](#insn-00abfd34) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd38`](#insn-00abfd38) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd44`](#insn-00abfd44) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd48`](#insn-00abfd48) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd4c`](#insn-00abfd4c) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd58`](#insn-00abfd58) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd5c`](#insn-00abfd5c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd60`](#insn-00abfd60) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd6c`](#insn-00abfd6c) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd70`](#insn-00abfd70) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd74`](#insn-00abfd74) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd80`](#insn-00abfd80) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd84`](#insn-00abfd84) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd88`](#insn-00abfd88) → `01154e48`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd94`](#insn-00abfd94) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfd98`](#insn-00abfd98) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00abfd9c`](#insn-00abfd9c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfda0`](#insn-00abfda0) → [`00abfe1c`](#insn-00abfe1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfda4`](#insn-00abfda4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfda8`](#insn-00abfda8) → [`00abfe2c`](#insn-00abfe2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdac`](#insn-00abfdac) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdb0`](#insn-00abfdb0) → [`00abfe3c`](#insn-00abfe3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdb4`](#insn-00abfdb4) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdb8`](#insn-00abfdb8) → [`00abfe4c`](#insn-00abfe4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdbc`](#insn-00abfdbc) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdc0`](#insn-00abfdc0) → [`00abfe5c`](#insn-00abfe5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdc4`](#insn-00abfdc4) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdc8`](#insn-00abfdc8) → [`00abfe6c`](#insn-00abfe6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdcc`](#insn-00abfdcc) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdd0`](#insn-00abfdd0) → [`00abfddc`](#insn-00abfddc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdd4`](#insn-00abfdd4) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfdd8`](#insn-00abfdd8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfde0`](#insn-00abfde0) → [`0043d410`](../0043d/0043d410.md) · `PARAM` · `ANALYSIS` · 関数 `0043d410` · 推定シンボル `None` · 推定型 `None`
- [`00abfde8`](#insn-00abfde8) → `01154e40`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00abfdf0`](#insn-00abfdf0) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00abfdf4`](#insn-00abfdf4) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`00abfdfc`](#insn-00abfdfc) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe04`](#insn-00abfe04) → [`00abff4c`](#insn-00abff4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe08`](#insn-00abfe08) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe0c`](#insn-00abfe0c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe10`](#insn-00abfe10) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe1c`](#insn-00abfe1c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe20`](#insn-00abfe20) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe24`](#insn-00abfe24) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe28`](#insn-00abfe28) → [`00abfdac`](#insn-00abfdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe2c`](#insn-00abfe2c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe30`](#insn-00abfe30) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe34`](#insn-00abfe34) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe38`](#insn-00abfe38) → [`00abfdb4`](#insn-00abfdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe3c`](#insn-00abfe3c) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe40`](#insn-00abfe40) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe44`](#insn-00abfe44) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe48`](#insn-00abfe48) → [`00abfdbc`](#insn-00abfdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe4c`](#insn-00abfe4c) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe50`](#insn-00abfe50) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe54`](#insn-00abfe54) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe58`](#insn-00abfe58) → [`00abfdc4`](#insn-00abfdc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe5c`](#insn-00abfe5c) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe60`](#insn-00abfe60) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe64`](#insn-00abfe64) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe68`](#insn-00abfe68) → [`00abfdcc`](#insn-00abfdcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe6c`](#insn-00abfe6c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe70`](#insn-00abfe70) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00abfe74`](#insn-00abfe74) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe78`](#insn-00abfe78) → [`00abfdd4`](#insn-00abfdd4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abfe7c`](#insn-00abfe7c) → [`00abfddc`](#insn-00abfddc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00abff4c`](#insn-00abff4c) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00abfbc4`](#insn-00abfbc4)

~~~json
{
  "source": "00abfbc4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfbc8`](#insn-00abfbc8)

~~~json
{
  "source": "00abfbc8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfbcc`](#insn-00abfbcc)

~~~json
{
  "source": "00abfbcc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfbf0`](#insn-00abfbf0)

~~~json
{
  "source": "00abfbf0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfbfc`](#insn-00abfbfc)

~~~json
{
  "source": "00abfbfc",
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
- 参照命令 [`00abfc04`](#insn-00abfc04)

~~~json
{
  "source": "00abfc04",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc08`](#insn-00abfc08)

~~~json
{
  "source": "00abfc08",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc18`](#insn-00abfc18)

~~~json
{
  "source": "00abfc18",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc20`](#insn-00abfc20)

~~~json
{
  "source": "00abfc20",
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
- 参照命令 [`00abfc24`](#insn-00abfc24)

~~~json
{
  "source": "00abfc24",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc2c`](#insn-00abfc2c)

~~~json
{
  "source": "00abfc2c",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc3c`](#insn-00abfc3c)

~~~json
{
  "source": "00abfc3c",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc40`](#insn-00abfc40)

~~~json
{
  "source": "00abfc40",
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
- 参照命令 [`00abfc44`](#insn-00abfc44)

~~~json
{
  "source": "00abfc44",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc4c`](#insn-00abfc4c)

~~~json
{
  "source": "00abfc4c",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc5c`](#insn-00abfc5c)

~~~json
{
  "source": "00abfc5c",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc60`](#insn-00abfc60)

~~~json
{
  "source": "00abfc60",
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
- 参照命令 [`00abfc64`](#insn-00abfc64)

~~~json
{
  "source": "00abfc64",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc6c`](#insn-00abfc6c)

~~~json
{
  "source": "00abfc6c",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc78`](#insn-00abfc78)

~~~json
{
  "source": "00abfc78",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc7c`](#insn-00abfc7c)

~~~json
{
  "source": "00abfc7c",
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
- 参照命令 [`00abfc84`](#insn-00abfc84)

~~~json
{
  "source": "00abfc84",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc8c`](#insn-00abfc8c)

~~~json
{
  "source": "00abfc8c",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc98`](#insn-00abfc98)

~~~json
{
  "source": "00abfc98",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfc9c`](#insn-00abfc9c)

~~~json
{
  "source": "00abfc9c",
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
- 参照命令 [`00abfca4`](#insn-00abfca4)

~~~json
{
  "source": "00abfca4",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcac`](#insn-00abfcac)

~~~json
{
  "source": "00abfcac",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcb8`](#insn-00abfcb8)

~~~json
{
  "source": "00abfcb8",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcbc`](#insn-00abfcbc)

~~~json
{
  "source": "00abfcbc",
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
- 参照命令 [`00abfcc0`](#insn-00abfcc0)

~~~json
{
  "source": "00abfcc0",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcc4`](#insn-00abfcc4)

~~~json
{
  "source": "00abfcc4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcc8`](#insn-00abfcc8)

~~~json
{
  "source": "00abfcc8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfccc`](#insn-00abfccc)

~~~json
{
  "source": "00abfccc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcd0`](#insn-00abfcd0)

~~~json
{
  "source": "00abfcd0",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcd4`](#insn-00abfcd4)

~~~json
{
  "source": "00abfcd4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcd8`](#insn-00abfcd8)

~~~json
{
  "source": "00abfcd8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfce0`](#insn-00abfce0)

~~~json
{
  "source": "00abfce0",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfce4`](#insn-00abfce4)

~~~json
{
  "source": "00abfce4",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfce8`](#insn-00abfce8)

~~~json
{
  "source": "00abfce8",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcec`](#insn-00abfcec)

~~~json
{
  "source": "00abfcec",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcf0`](#insn-00abfcf0)

~~~json
{
  "source": "00abfcf0",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcf4`](#insn-00abfcf4)

~~~json
{
  "source": "00abfcf4",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcf8`](#insn-00abfcf8)

~~~json
{
  "source": "00abfcf8",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfcfc`](#insn-00abfcfc)

~~~json
{
  "source": "00abfcfc",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd00`](#insn-00abfd00)

~~~json
{
  "source": "00abfd00",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd04`](#insn-00abfd04)

~~~json
{
  "source": "00abfd04",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfd08`](#insn-00abfd08)

~~~json
{
  "source": "00abfd08",
  "target": "01154e50",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e50",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd0c`](#insn-00abfd0c)

~~~json
{
  "source": "00abfd0c",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd10`](#insn-00abfd10)

~~~json
{
  "source": "00abfd10",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd10`](#insn-00abfd10)

~~~json
{
  "source": "00abfd10",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd1c`](#insn-00abfd1c)

~~~json
{
  "source": "00abfd1c",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd20`](#insn-00abfd20)

~~~json
{
  "source": "00abfd20",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd24`](#insn-00abfd24)

~~~json
{
  "source": "00abfd24",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd30`](#insn-00abfd30)

~~~json
{
  "source": "00abfd30",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd34`](#insn-00abfd34)

~~~json
{
  "source": "00abfd34",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd38`](#insn-00abfd38)

~~~json
{
  "source": "00abfd38",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd44`](#insn-00abfd44)

~~~json
{
  "source": "00abfd44",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd48`](#insn-00abfd48)

~~~json
{
  "source": "00abfd48",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd4c`](#insn-00abfd4c)

~~~json
{
  "source": "00abfd4c",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd58`](#insn-00abfd58)

~~~json
{
  "source": "00abfd58",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd5c`](#insn-00abfd5c)

~~~json
{
  "source": "00abfd5c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd60`](#insn-00abfd60)

~~~json
{
  "source": "00abfd60",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd6c`](#insn-00abfd6c)

~~~json
{
  "source": "00abfd6c",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd70`](#insn-00abfd70)

~~~json
{
  "source": "00abfd70",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd74`](#insn-00abfd74)

~~~json
{
  "source": "00abfd74",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd80`](#insn-00abfd80)

~~~json
{
  "source": "00abfd80",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd84`](#insn-00abfd84)

~~~json
{
  "source": "00abfd84",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd88`](#insn-00abfd88)

~~~json
{
  "source": "00abfd88",
  "target": "01154e48",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e48",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd94`](#insn-00abfd94)

~~~json
{
  "source": "00abfd94",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfd98`](#insn-00abfd98)

~~~json
{
  "source": "00abfd98",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfd9c`](#insn-00abfd9c)

~~~json
{
  "source": "00abfd9c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfda0`](#insn-00abfda0)

~~~json
{
  "source": "00abfda0",
  "target": "00abfe1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfda4`](#insn-00abfda4)

~~~json
{
  "source": "00abfda4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfda8`](#insn-00abfda8)

~~~json
{
  "source": "00abfda8",
  "target": "00abfe2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdac`](#insn-00abfdac)

~~~json
{
  "source": "00abfdac",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdb0`](#insn-00abfdb0)

~~~json
{
  "source": "00abfdb0",
  "target": "00abfe3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdb4`](#insn-00abfdb4)

~~~json
{
  "source": "00abfdb4",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdb8`](#insn-00abfdb8)

~~~json
{
  "source": "00abfdb8",
  "target": "00abfe4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdbc`](#insn-00abfdbc)

~~~json
{
  "source": "00abfdbc",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdc0`](#insn-00abfdc0)

~~~json
{
  "source": "00abfdc0",
  "target": "00abfe5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdc4`](#insn-00abfdc4)

~~~json
{
  "source": "00abfdc4",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdc8`](#insn-00abfdc8)

~~~json
{
  "source": "00abfdc8",
  "target": "00abfe6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdcc`](#insn-00abfdcc)

~~~json
{
  "source": "00abfdcc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdd0`](#insn-00abfdd0)

~~~json
{
  "source": "00abfdd0",
  "target": "00abfddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdd4`](#insn-00abfdd4)

~~~json
{
  "source": "00abfdd4",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfdd8`](#insn-00abfdd8)

~~~json
{
  "source": "00abfdd8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfde0`](#insn-00abfde0)

~~~json
{
  "source": "00abfde0",
  "target": "0043d410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfde8`](#insn-00abfde8)

~~~json
{
  "source": "00abfde8",
  "target": "01154e40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154e40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00abfdf0`](#insn-00abfdf0)

~~~json
{
  "source": "00abfdf0",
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
- 参照命令 [`00abfdf4`](#insn-00abfdf4)

~~~json
{
  "source": "00abfdf4",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfdfc`](#insn-00abfdfc)

~~~json
{
  "source": "00abfdfc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe04`](#insn-00abfe04)

~~~json
{
  "source": "00abfe04",
  "target": "00abff4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe08`](#insn-00abfe08)

~~~json
{
  "source": "00abfe08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe0c`](#insn-00abfe0c)

~~~json
{
  "source": "00abfe0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe10`](#insn-00abfe10)

~~~json
{
  "source": "00abfe10",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe1c`](#insn-00abfe1c)

~~~json
{
  "source": "00abfe1c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe20`](#insn-00abfe20)

~~~json
{
  "source": "00abfe20",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe24`](#insn-00abfe24)

~~~json
{
  "source": "00abfe24",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe28`](#insn-00abfe28)

~~~json
{
  "source": "00abfe28",
  "target": "00abfdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe2c`](#insn-00abfe2c)

~~~json
{
  "source": "00abfe2c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe30`](#insn-00abfe30)

~~~json
{
  "source": "00abfe30",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe34`](#insn-00abfe34)

~~~json
{
  "source": "00abfe34",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe38`](#insn-00abfe38)

~~~json
{
  "source": "00abfe38",
  "target": "00abfdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe3c`](#insn-00abfe3c)

~~~json
{
  "source": "00abfe3c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe40`](#insn-00abfe40)

~~~json
{
  "source": "00abfe40",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe44`](#insn-00abfe44)

~~~json
{
  "source": "00abfe44",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe48`](#insn-00abfe48)

~~~json
{
  "source": "00abfe48",
  "target": "00abfdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe4c`](#insn-00abfe4c)

~~~json
{
  "source": "00abfe4c",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe50`](#insn-00abfe50)

~~~json
{
  "source": "00abfe50",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe54`](#insn-00abfe54)

~~~json
{
  "source": "00abfe54",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe58`](#insn-00abfe58)

~~~json
{
  "source": "00abfe58",
  "target": "00abfdc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe5c`](#insn-00abfe5c)

~~~json
{
  "source": "00abfe5c",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe60`](#insn-00abfe60)

~~~json
{
  "source": "00abfe60",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe64`](#insn-00abfe64)

~~~json
{
  "source": "00abfe64",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe68`](#insn-00abfe68)

~~~json
{
  "source": "00abfe68",
  "target": "00abfdcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe6c`](#insn-00abfe6c)

~~~json
{
  "source": "00abfe6c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe70`](#insn-00abfe70)

~~~json
{
  "source": "00abfe70",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00abfe74`](#insn-00abfe74)

~~~json
{
  "source": "00abfe74",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe78`](#insn-00abfe78)

~~~json
{
  "source": "00abfe78",
  "target": "00abfdd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abfe7c`](#insn-00abfe7c)

~~~json
{
  "source": "00abfe7c",
  "target": "00abfddc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00abff4c`](#insn-00abff4c)

~~~json
{
  "source": "00abff4c",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

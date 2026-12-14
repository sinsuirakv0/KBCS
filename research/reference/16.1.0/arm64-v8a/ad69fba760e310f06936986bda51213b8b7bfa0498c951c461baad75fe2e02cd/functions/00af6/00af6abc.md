# 00af6abc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00af3790`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af3/00af3790.md) · 移動量 `+0x332c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0060.md#compare-790ce3309fe280fa73d833e6949af08e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af6abc",
  "name": "_INIT_249",
  "size": 708,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "0c4792a76961ac541a94b7182df5240ff44f04df4cc2dec4248073d68acd88cf",
  "source_text_sha256": "0c4792a76961ac541a94b7182df5240ff44f04df4cc2dec4248073d68acd88cf",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af6abc",
        "00af6d7b"
      ],
      [
        "00af6e48",
        "00af6e4b"
      ]
    ],
    "bytes_sha256": "d6812a9db85898e7c5631904824f954a7c9213ccb12ed22a91011aba5a81b826",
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

## 疑似コード / UTF-8 4947 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void _INIT_249(void)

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
  
                    /* catch() { ... } // from try @ 00af6aa0 with catch @ 00af6ac0 */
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
  DAT_01154ee0 = 0;
  DAT_01154ed8 = 0;
  DAT_01154ed0 = &DAT_01154ed8;
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_118,local_118);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_f8,local_f8);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_d8,local_d8);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_b8,local_b8);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_98,local_98);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_78,local_78);
  FUN_0043dd98(&DAT_01154ed0,&DAT_01154ed8,local_58,local_58);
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
  __cxa_atexit(FUN_0043d410,&DAT_01154ed0,&PTR_LOOP_00c67be0);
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
<a id="insn-00af6abc"></a> `00af6abc` | `ff 83 04 d1` | sub sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00af6ac0"></a> `00af6ac0` | `fd 7b 0f a9` | stp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00af6ac4"></a> `00af6ac4` | `fc 57 10 a9` | stp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00af6ac8"></a> `00af6ac8` | `f4 4f 11 a9` | stp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00af6acc"></a> `00af6acc` | `fd c3 03 91` | add x29,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00af6ad0"></a> `00af6ad0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00af6ad4"></a> `00af6ad4` | `2a e8 8c 52` | mov w10,#0x6741 | `FALL_THROUGH`
<a id="insn-00af6ad8"></a> `00af6ad8` | `f4 23 00 91` | add x20,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00af6adc"></a> `00af6adc` | `a9 16 40 f9` | ldr x9,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00af6ae0"></a> `00af6ae0` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00af6ae4"></a> `00af6ae4` | `f3 32 00 d0` | adrp x19,0x1154000 | `FALL_THROUGH`
<a id="insn-00af6ae8"></a> `00af6ae8` | `73 42 3b 91` | add x19,x19,#0xed0 | `FALL_THROUGH`
<a id="insn-00af6aec"></a> `00af6aec` | `a9 83 1f f8` | stur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00af6af0"></a> `00af6af0` | `09 be ff d0` | adrp x9,0x2b8000 | `FALL_THROUGH`
<a id="insn-00af6af4"></a> `00af6af4` | `29 d9 33 91` | add x9,x9,#0xcf6 | `FALL_THROUGH`
<a id="insn-00af6af8"></a> `00af6af8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00af6afc"></a> `00af6afc` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00af6b00"></a> `00af6b00` | `ea 13 02 78` | sturh w10,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00af6b04"></a> `00af6b04` | `e9 2b 00 b9` | str w9,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00af6b08"></a> `00af6b08` | `49 28 88 52` | mov w9,#0x4142 | `FALL_THROUGH`
<a id="insn-00af6b0c"></a> `00af6b0c` | `0a be ff d0` | adrp x10,0x2b8000 | `FALL_THROUGH`
<a id="insn-00af6b10"></a> `00af6b10` | `4a 25 34 91` | add x10,x10,#0xd09 | `FALL_THROUGH`
<a id="insn-00af6b14"></a> `00af6b14` | `e0 13 81 3c` | stur q0,[sp, #0x11] | `FALL_THROUGH`
<a id="insn-00af6b18"></a> `00af6b18` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00af6b1c"></a> `00af6b1c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00af6b20"></a> `00af6b20` | `e9 13 04 78` | sturh w9,[sp, #0x41] | `FALL_THROUGH`
<a id="insn-00af6b24"></a> `00af6b24` | `49 00 80 52` | mov w9,#0x2 | `FALL_THROUGH`
<a id="insn-00af6b28"></a> `00af6b28` | `e9 4b 00 b9` | str w9,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00af6b2c"></a> `00af6b2c` | `49 e8 8c 52` | mov w9,#0x6742 | `FALL_THROUGH`
<a id="insn-00af6b30"></a> `00af6b30` | `0a be ff f0` | adrp x10,0x2b9000 | `FALL_THROUGH`
<a id="insn-00af6b34"></a> `00af6b34` | `4a f1 2a 91` | add x10,x10,#0xabc | `FALL_THROUGH`
<a id="insn-00af6b38"></a> `00af6b38` | `e0 13 83 3c` | stur q0,[sp, #0x31] | `FALL_THROUGH`
<a id="insn-00af6b3c"></a> `00af6b3c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00af6b40"></a> `00af6b40` | `e9 13 06 78` | sturh w9,[sp, #0x61] | `FALL_THROUGH`
<a id="insn-00af6b44"></a> `00af6b44` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00af6b48"></a> `00af6b48` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00af6b4c"></a> `00af6b4c` | `29 e8 8e 52` | mov w9,#0x7741 | `FALL_THROUGH`
<a id="insn-00af6b50"></a> `00af6b50` | `6a bd ff b0` | adrp x10,0x2a3000 | `FALL_THROUGH`
<a id="insn-00af6b54"></a> `00af6b54` | `4a d1 2e 91` | add x10,x10,#0xbb4 | `FALL_THROUGH`
<a id="insn-00af6b58"></a> `00af6b58` | `e0 13 85 3c` | stur q0,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00af6b5c"></a> `00af6b5c` | `40 01 c0 3d` | ldr q0,[x10] | `FALL_THROUGH`
<a id="insn-00af6b60"></a> `00af6b60` | `e9 13 08 78` | sturh w9,[sp, #0x81] | `FALL_THROUGH`
<a id="insn-00af6b64"></a> `00af6b64` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00af6b68"></a> `00af6b68` | `e9 8b 00 b9` | str w9,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00af6b6c"></a> `00af6b6c` | `a9 bd ff f0` | adrp x9,0x2ad000 | `FALL_THROUGH`
<a id="insn-00af6b70"></a> `00af6b70` | `29 e1 08 91` | add x9,x9,#0x238 | `FALL_THROUGH`
<a id="insn-00af6b74"></a> `00af6b74` | `e0 13 87 3c` | stur q0,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00af6b78"></a> `00af6b78` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00af6b7c"></a> `00af6b7c` | `49 28 8a 52` | mov w9,#0x5142 | `FALL_THROUGH`
<a id="insn-00af6b80"></a> `00af6b80` | `89 92 09 78` | sturh w9,[x20, #0x99] | `FALL_THROUGH`
<a id="insn-00af6b84"></a> `00af6b84` | `a9 00 80 52` | mov w9,#0x5 | `FALL_THROUGH`
<a id="insn-00af6b88"></a> `00af6b88` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00af6b8c"></a> `00af6b8c` | `49 bd ff f0` | adrp x9,0x2a1000 | `FALL_THROUGH`
<a id="insn-00af6b90"></a> `00af6b90` | `29 41 2f 91` | add x9,x9,#0xbd0 | `FALL_THROUGH`
<a id="insn-00af6b94"></a> `00af6b94` | `80 92 88 3c` | stur q0,[x20, #0x89] | `FALL_THROUGH`
<a id="insn-00af6b98"></a> `00af6b98` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00af6b9c"></a> `00af6b9c` | `49 e8 8e 52` | mov w9,#0x7742 | `FALL_THROUGH`
<a id="insn-00af6ba0"></a> `00af6ba0` | `89 92 0b 78` | sturh w9,[x20, #0xb9] | `FALL_THROUGH`
<a id="insn-00af6ba4"></a> `00af6ba4` | `c9 00 80 52` | mov w9,#0x6 | `FALL_THROUGH`
<a id="insn-00af6ba8"></a> `00af6ba8` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00af6bac"></a> `00af6bac` | `69 bd ff d0` | adrp x9,0x2a4000 | `FALL_THROUGH`
<a id="insn-00af6bb0"></a> `00af6bb0` | `29 1d 2f 91` | add x9,x9,#0xbc7 | `FALL_THROUGH`
<a id="insn-00af6bb4"></a> `00af6bb4` | `80 92 8a 3c` | stur q0,[x20, #0xa9] | `FALL_THROUGH`
<a id="insn-00af6bb8"></a> `00af6bb8` | `20 01 c0 3d` | ldr q0,[x9] | `FALL_THROUGH`
<a id="insn-00af6bbc"></a> `00af6bbc` | `e8 43 00 39` | strb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af6bc0"></a> `00af6bc0` | `e8 c3 00 39` | strb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af6bc4"></a> `00af6bc4` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af6bc8"></a> `00af6bc8` | `e8 c3 01 39` | strb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00af6bcc"></a> `00af6bcc` | `e8 43 02 39` | strb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00af6bd0"></a> `00af6bd0` | `e8 c3 02 39` | strb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00af6bd4"></a> `00af6bd4` | `e8 43 03 39` | strb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00af6bd8"></a> `00af6bd8` | `68 28 88 52` | mov w8,#0x4143 | `FALL_THROUGH`
<a id="insn-00af6bdc"></a> `00af6bdc` | `ff 0b 00 b9` | str wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00af6be0"></a> `00af6be0` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00af6be4"></a> `00af6be4` | `ff 0f 01 39` | strb wzr,[sp, #0x43] | `FALL_THROUGH`
<a id="insn-00af6be8"></a> `00af6be8` | `ff 8f 01 39` | strb wzr,[sp, #0x63] | `FALL_THROUGH`
<a id="insn-00af6bec"></a> `00af6bec` | `ff 0f 02 39` | strb wzr,[sp, #0x83] | `FALL_THROUGH`
<a id="insn-00af6bf0"></a> `00af6bf0` | `ff 8f 02 39` | strb wzr,[sp, #0xa3] | `FALL_THROUGH`
<a id="insn-00af6bf4"></a> `00af6bf4` | `ff 0f 03 39` | strb wzr,[sp, #0xc3] | `FALL_THROUGH`
<a id="insn-00af6bf8"></a> `00af6bf8` | `88 92 0d 78` | sturh w8,[x20, #0xd9] | `FALL_THROUGH`
<a id="insn-00af6bfc"></a> `00af6bfc` | `80 92 8c 3c` | stur q0,[x20, #0xc9] | `FALL_THROUGH`
<a id="insn-00af6c00"></a> `00af6c00` | `ff 8f 03 39` | strb wzr,[sp, #0xe3] | `FALL_THROUGH`
<a id="insn-00af6c04"></a> `00af6c04` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00af6c08"></a> `00af6c08` | `3f 8c 00 f8` | str xzr,[x1, #0x8]! | `FALL_THROUGH`
<a id="insn-00af6c0c"></a> `00af6c0c` | `61 02 00 f9` | str x1,[x19] | `FALL_THROUGH`
<a id="insn-00af6c10"></a> `00af6c10` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c14"></a> `00af6c14` | `e3 23 00 91` | add x3,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c18"></a> `00af6c18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c1c"></a> `00af6c1c` | `5f 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c20"></a> `00af6c20` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c24"></a> `00af6c24` | `82 82 00 91` | add x2,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00af6c28"></a> `00af6c28` | `83 82 00 91` | add x3,x20,#0x20 | `FALL_THROUGH`
<a id="insn-00af6c2c"></a> `00af6c2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c30"></a> `00af6c30` | `5a 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c34"></a> `00af6c34` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c38"></a> `00af6c38` | `82 02 01 91` | add x2,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00af6c3c"></a> `00af6c3c` | `83 02 01 91` | add x3,x20,#0x40 | `FALL_THROUGH`
<a id="insn-00af6c40"></a> `00af6c40` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c44"></a> `00af6c44` | `55 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c48"></a> `00af6c48` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c4c"></a> `00af6c4c` | `82 82 01 91` | add x2,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00af6c50"></a> `00af6c50` | `83 82 01 91` | add x3,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00af6c54"></a> `00af6c54` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c58"></a> `00af6c58` | `50 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c5c"></a> `00af6c5c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c60"></a> `00af6c60` | `82 02 02 91` | add x2,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00af6c64"></a> `00af6c64` | `83 02 02 91` | add x3,x20,#0x80 | `FALL_THROUGH`
<a id="insn-00af6c68"></a> `00af6c68` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c6c"></a> `00af6c6c` | `4b 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c70"></a> `00af6c70` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c74"></a> `00af6c74` | `82 82 02 91` | add x2,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00af6c78"></a> `00af6c78` | `83 82 02 91` | add x3,x20,#0xa0 | `FALL_THROUGH`
<a id="insn-00af6c7c"></a> `00af6c7c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c80"></a> `00af6c80` | `46 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c84"></a> `00af6c84` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00af6c88"></a> `00af6c88` | `82 02 03 91` | add x2,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00af6c8c"></a> `00af6c8c` | `83 02 03 91` | add x3,x20,#0xc0 | `FALL_THROUGH`
<a id="insn-00af6c90"></a> `00af6c90` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af6c94"></a> `00af6c94` | `41 1c e5 97` | bl 0x0043dd98 | `UNCONDITIONAL_CALL`
<a id="insn-00af6c98"></a> `00af6c98` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00af6c9c"></a> `00af6c9c` | `e8 03 00 37` | tbnz w8,#0x0,0x00af6d18 | `CONDITIONAL_JUMP`
<a id="insn-00af6ca0"></a> `00af6ca0` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00af6ca4"></a> `00af6ca4` | `28 04 00 37` | tbnz w8,#0x0,0x00af6d28 | `CONDITIONAL_JUMP`
<a id="insn-00af6ca8"></a> `00af6ca8` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00af6cac"></a> `00af6cac` | `68 04 00 37` | tbnz w8,#0x0,0x00af6d38 | `CONDITIONAL_JUMP`
<a id="insn-00af6cb0"></a> `00af6cb0` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00af6cb4"></a> `00af6cb4` | `a8 04 00 37` | tbnz w8,#0x0,0x00af6d48 | `CONDITIONAL_JUMP`
<a id="insn-00af6cb8"></a> `00af6cb8` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af6cbc"></a> `00af6cbc` | `e8 04 00 37` | tbnz w8,#0x0,0x00af6d58 | `CONDITIONAL_JUMP`
<a id="insn-00af6cc0"></a> `00af6cc0` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af6cc4"></a> `00af6cc4` | `28 05 00 37` | tbnz w8,#0x0,0x00af6d68 | `CONDITIONAL_JUMP`
<a id="insn-00af6cc8"></a> `00af6cc8` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af6ccc"></a> `00af6ccc` | `68 00 00 36` | tbz w8,#0x0,0x00af6cd8 | `CONDITIONAL_JUMP`
<a id="insn-00af6cd0"></a> `00af6cd0` | `e0 13 40 f9` | ldr x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af6cd4"></a> `00af6cd4` | `8b 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6cd8"></a> `00af6cd8` | `20 ca ff f0` | adrp x0,0x43d000 | `FALL_THROUGH`
<a id="insn-00af6cdc"></a> `00af6cdc` | `00 40 10 91` | add x0,x0,#0x410 | `FALL_THROUGH`
<a id="insn-00af6ce0"></a> `00af6ce0` | `e1 32 00 d0` | adrp x1,0x1154000 | `FALL_THROUGH`
<a id="insn-00af6ce4"></a> `00af6ce4` | `21 40 3b 91` | add x1,x1,#0xed0 | `FALL_THROUGH`
<a id="insn-00af6ce8"></a> `00af6ce8` | `82 0b 00 b0` | adrp x2,0xc67000 | `FALL_THROUGH`
<a id="insn-00af6cec"></a> `00af6cec` | `42 80 2f 91` | add x2,x2,#0xbe0 | `FALL_THROUGH`
<a id="insn-00af6cf0"></a> `00af6cf0` | `64 97 05 94` | bl 0x00c5ca80 | `UNCONDITIONAL_CALL`
<a id="insn-00af6cf4"></a> `00af6cf4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00af6cf8"></a> `00af6cf8` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00af6cfc"></a> `00af6cfc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00af6d00"></a> `00af6d00` | `41 0a 00 54` | b.ne 0x00af6e48 | `CONDITIONAL_JUMP`
<a id="insn-00af6d04"></a> `00af6d04` | `f4 4f 51 a9` | ldp x20,x19,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00af6d08"></a> `00af6d08` | `fc 57 50 a9` | ldp x28,x21,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00af6d0c"></a> `00af6d0c` | `fd 7b 4f a9` | ldp x29,x30,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00af6d10"></a> `00af6d10` | `ff 83 04 91` | add sp,sp,#0x120 | `FALL_THROUGH`
<a id="insn-00af6d14"></a> `00af6d14` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00af6d18"></a> `00af6d18` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00af6d1c"></a> `00af6d1c` | `79 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d20"></a> `00af6d20` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00af6d24"></a> `00af6d24` | `28 fc 07 36` | tbz w8,#0x0,0x00af6ca8 | `CONDITIONAL_JUMP`
<a id="insn-00af6d28"></a> `00af6d28` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00af6d2c"></a> `00af6d2c` | `75 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d30"></a> `00af6d30` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00af6d34"></a> `00af6d34` | `e8 fb 07 36` | tbz w8,#0x0,0x00af6cb0 | `CONDITIONAL_JUMP`
<a id="insn-00af6d38"></a> `00af6d38` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00af6d3c"></a> `00af6d3c` | `71 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d40"></a> `00af6d40` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00af6d44"></a> `00af6d44` | `a8 fb 07 36` | tbz w8,#0x0,0x00af6cb8 | `CONDITIONAL_JUMP`
<a id="insn-00af6d48"></a> `00af6d48` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00af6d4c"></a> `00af6d4c` | `6d 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d50"></a> `00af6d50` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af6d54"></a> `00af6d54` | `68 fb 07 36` | tbz w8,#0x0,0x00af6cc0 | `CONDITIONAL_JUMP`
<a id="insn-00af6d58"></a> `00af6d58` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00af6d5c"></a> `00af6d5c` | `69 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d60"></a> `00af6d60` | `e8 c3 40 39` | ldrb w8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af6d64"></a> `00af6d64` | `28 fb 07 36` | tbz w8,#0x0,0x00af6cc8 | `CONDITIONAL_JUMP`
<a id="insn-00af6d68"></a> `00af6d68` | `e0 23 40 f9` | ldr x0,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00af6d6c"></a> `00af6d6c` | `65 97 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af6d70"></a> `00af6d70` | `e8 43 40 39` | ldrb w8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af6d74"></a> `00af6d74` | `e8 fa 07 37` | tbnz w8,#0x0,0x00af6cd0 | `CONDITIONAL_JUMP`
<a id="insn-00af6d78"></a> `00af6d78` | `d8 ff ff 17` | b 0x00af6cd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00af6e48"></a> `00af6e48` | `3a 97 05 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af6abc`](#insn-00af6abc) 範囲 `[['00af6abc', '00af6abf']]`
  - `FALL_THROUGH` [`00af6abc`](#insn-00af6abc) → [`00af6ac0`](#insn-00af6ac0)
- ブロック [`00af6ac0`](#insn-00af6ac0) 範囲 `[['00af6ac0', '00af6c9f']]`
  - `CONDITIONAL_JUMP` [`00af6c9c`](#insn-00af6c9c) → [`00af6d18`](#insn-00af6d18)
  - `FALL_THROUGH` [`00af6c9c`](#insn-00af6c9c) → [`00af6ca0`](#insn-00af6ca0)
- ブロック [`00af6ca0`](#insn-00af6ca0) 範囲 `[['00af6ca0', '00af6ca7']]`
  - `CONDITIONAL_JUMP` [`00af6ca4`](#insn-00af6ca4) → [`00af6d28`](#insn-00af6d28)
  - `FALL_THROUGH` [`00af6ca4`](#insn-00af6ca4) → [`00af6ca8`](#insn-00af6ca8)
- ブロック [`00af6ca8`](#insn-00af6ca8) 範囲 `[['00af6ca8', '00af6caf']]`
  - `CONDITIONAL_JUMP` [`00af6cac`](#insn-00af6cac) → [`00af6d38`](#insn-00af6d38)
  - `FALL_THROUGH` [`00af6cac`](#insn-00af6cac) → [`00af6cb0`](#insn-00af6cb0)
- ブロック [`00af6cb0`](#insn-00af6cb0) 範囲 `[['00af6cb0', '00af6cb7']]`
  - `CONDITIONAL_JUMP` [`00af6cb4`](#insn-00af6cb4) → [`00af6d48`](#insn-00af6d48)
  - `FALL_THROUGH` [`00af6cb4`](#insn-00af6cb4) → [`00af6cb8`](#insn-00af6cb8)
- ブロック [`00af6cb8`](#insn-00af6cb8) 範囲 `[['00af6cb8', '00af6cbf']]`
  - `CONDITIONAL_JUMP` [`00af6cbc`](#insn-00af6cbc) → [`00af6d58`](#insn-00af6d58)
  - `FALL_THROUGH` [`00af6cbc`](#insn-00af6cbc) → [`00af6cc0`](#insn-00af6cc0)
- ブロック [`00af6cc0`](#insn-00af6cc0) 範囲 `[['00af6cc0', '00af6cc7']]`
  - `CONDITIONAL_JUMP` [`00af6cc4`](#insn-00af6cc4) → [`00af6d68`](#insn-00af6d68)
  - `FALL_THROUGH` [`00af6cc4`](#insn-00af6cc4) → [`00af6cc8`](#insn-00af6cc8)
- ブロック [`00af6cc8`](#insn-00af6cc8) 範囲 `[['00af6cc8', '00af6ccf']]`
  - `CONDITIONAL_JUMP` [`00af6ccc`](#insn-00af6ccc) → [`00af6cd8`](#insn-00af6cd8)
  - `FALL_THROUGH` [`00af6ccc`](#insn-00af6ccc) → [`00af6cd0`](#insn-00af6cd0)
- ブロック [`00af6cd0`](#insn-00af6cd0) 範囲 `[['00af6cd0', '00af6cd7']]`
  - `FALL_THROUGH` [`00af6cd4`](#insn-00af6cd4) → [`00af6cd8`](#insn-00af6cd8)
- ブロック [`00af6cd8`](#insn-00af6cd8) 範囲 `[['00af6cd8', '00af6d03']]`
  - `CONDITIONAL_JUMP` [`00af6d00`](#insn-00af6d00) → [`00af6e48`](#insn-00af6e48)
  - `FALL_THROUGH` [`00af6d00`](#insn-00af6d00) → [`00af6d04`](#insn-00af6d04)
- ブロック [`00af6d04`](#insn-00af6d04) 範囲 `[['00af6d04', '00af6d17']]`
- ブロック [`00af6d18`](#insn-00af6d18) 範囲 `[['00af6d18', '00af6d27']]`
  - `CONDITIONAL_JUMP` [`00af6d24`](#insn-00af6d24) → [`00af6ca8`](#insn-00af6ca8)
  - `FALL_THROUGH` [`00af6d24`](#insn-00af6d24) → [`00af6d28`](#insn-00af6d28)
- ブロック [`00af6d28`](#insn-00af6d28) 範囲 `[['00af6d28', '00af6d37']]`
  - `CONDITIONAL_JUMP` [`00af6d34`](#insn-00af6d34) → [`00af6cb0`](#insn-00af6cb0)
  - `FALL_THROUGH` [`00af6d34`](#insn-00af6d34) → [`00af6d38`](#insn-00af6d38)
- ブロック [`00af6d38`](#insn-00af6d38) 範囲 `[['00af6d38', '00af6d47']]`
  - `CONDITIONAL_JUMP` [`00af6d44`](#insn-00af6d44) → [`00af6cb8`](#insn-00af6cb8)
  - `FALL_THROUGH` [`00af6d44`](#insn-00af6d44) → [`00af6d48`](#insn-00af6d48)
- ブロック [`00af6d48`](#insn-00af6d48) 範囲 `[['00af6d48', '00af6d57']]`
  - `CONDITIONAL_JUMP` [`00af6d54`](#insn-00af6d54) → [`00af6cc0`](#insn-00af6cc0)
  - `FALL_THROUGH` [`00af6d54`](#insn-00af6d54) → [`00af6d58`](#insn-00af6d58)
- ブロック [`00af6d58`](#insn-00af6d58) 範囲 `[['00af6d58', '00af6d67']]`
  - `CONDITIONAL_JUMP` [`00af6d64`](#insn-00af6d64) → [`00af6cc8`](#insn-00af6cc8)
  - `FALL_THROUGH` [`00af6d64`](#insn-00af6d64) → [`00af6d68`](#insn-00af6d68)
- ブロック [`00af6d68`](#insn-00af6d68) 範囲 `[['00af6d68', '00af6d77']]`
  - `CONDITIONAL_JUMP` [`00af6d74`](#insn-00af6d74) → [`00af6cd0`](#insn-00af6cd0)
  - `FALL_THROUGH` [`00af6d74`](#insn-00af6d74) → [`00af6d78`](#insn-00af6d78)
- ブロック [`00af6d78`](#insn-00af6d78) 範囲 `[['00af6d78', '00af6d7b']]`
  - `UNCONDITIONAL_JUMP` [`00af6d78`](#insn-00af6d78) → [`00af6cd8`](#insn-00af6cd8)
- ブロック [`00af6e48`](#insn-00af6e48) 範囲 `[['00af6e48', '00af6e4b']]`

## 命令位置別の参照

- [`00af6ac0`](#insn-00af6ac0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ac4`](#insn-00af6ac4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ac8`](#insn-00af6ac8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6aec`](#insn-00af6aec) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6af8`](#insn-00af6af8) → `002b8cf6`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6b00`](#insn-00af6b00) → `Stack[-0xff]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b04`](#insn-00af6b04) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b14`](#insn-00af6b14) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b1c`](#insn-00af6b1c) → `002b8d09`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6b20`](#insn-00af6b20) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b28`](#insn-00af6b28) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b38`](#insn-00af6b38) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b3c`](#insn-00af6b3c) → `002b9abc`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6b40`](#insn-00af6b40) → `Stack[-0xbf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b48`](#insn-00af6b48) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b58`](#insn-00af6b58) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b5c`](#insn-00af6b5c) → `002a3bb4`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6b60`](#insn-00af6b60) → `Stack[-0x9f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b68`](#insn-00af6b68) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b74`](#insn-00af6b74) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b78`](#insn-00af6b78) → `002ad238`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6b80`](#insn-00af6b80) → `Stack[-0x7f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b88`](#insn-00af6b88) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b94`](#insn-00af6b94) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6b98`](#insn-00af6b98) → `002a1bd0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6ba0`](#insn-00af6ba0) → `Stack[-0x5f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ba8`](#insn-00af6ba8) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bb4`](#insn-00af6bb4) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bb8`](#insn-00af6bb8) → `002a4bc7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af6bbc`](#insn-00af6bbc) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bc0`](#insn-00af6bc0) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bc4`](#insn-00af6bc4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bc8`](#insn-00af6bc8) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bcc`](#insn-00af6bcc) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bd0`](#insn-00af6bd0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bd4`](#insn-00af6bd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bdc`](#insn-00af6bdc) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6be0`](#insn-00af6be0) → `Stack[-0xfd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6be4`](#insn-00af6be4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6be8`](#insn-00af6be8) → `Stack[-0xbd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bec`](#insn-00af6bec) → `Stack[-0x9d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bf0`](#insn-00af6bf0) → `Stack[-0x7d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bf4`](#insn-00af6bf4) → `Stack[-0x5d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bf8`](#insn-00af6bf8) → `Stack[-0x3f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6bfc`](#insn-00af6bfc) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6c00`](#insn-00af6c00) → `Stack[-0x3d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6c04`](#insn-00af6c04) → `01154ee0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c08`](#insn-00af6c08) → `01154ed8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c0c`](#insn-00af6c0c) → `01154ed0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c0c`](#insn-00af6c0c) → `01154ed8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c18`](#insn-00af6c18) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c1c`](#insn-00af6c1c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c20`](#insn-00af6c20) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c2c`](#insn-00af6c2c) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c30`](#insn-00af6c30) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c34`](#insn-00af6c34) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c40`](#insn-00af6c40) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c44`](#insn-00af6c44) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c48`](#insn-00af6c48) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c54`](#insn-00af6c54) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c58`](#insn-00af6c58) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c5c`](#insn-00af6c5c) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c68`](#insn-00af6c68) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c6c`](#insn-00af6c6c) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c70`](#insn-00af6c70) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c7c`](#insn-00af6c7c) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c80`](#insn-00af6c80) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c84`](#insn-00af6c84) → `01154ed8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c90`](#insn-00af6c90) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6c94`](#insn-00af6c94) → [`0043dd98`](../0043d/0043dd98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd98` · 推定シンボル `None` · 推定型 `None`
- [`00af6c98`](#insn-00af6c98) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6c9c`](#insn-00af6c9c) → [`00af6d18`](#insn-00af6d18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ca0`](#insn-00af6ca0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ca4`](#insn-00af6ca4) → [`00af6d28`](#insn-00af6d28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ca8`](#insn-00af6ca8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cac`](#insn-00af6cac) → [`00af6d38`](#insn-00af6d38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cb0`](#insn-00af6cb0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cb4`](#insn-00af6cb4) → [`00af6d48`](#insn-00af6d48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cb8`](#insn-00af6cb8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cbc`](#insn-00af6cbc) → [`00af6d58`](#insn-00af6d58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cc0`](#insn-00af6cc0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cc4`](#insn-00af6cc4) → [`00af6d68`](#insn-00af6d68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cc8`](#insn-00af6cc8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6ccc`](#insn-00af6ccc) → [`00af6cd8`](#insn-00af6cd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cd0`](#insn-00af6cd0) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6cd4`](#insn-00af6cd4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6cdc`](#insn-00af6cdc) → [`0043d410`](../0043d/0043d410.md) · `PARAM` · `ANALYSIS` · 関数 `0043d410` · 推定シンボル `None` · 推定型 `None`
- [`00af6ce4`](#insn-00af6ce4) → `01154ed0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00af6cec`](#insn-00af6cec) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af6cf0`](#insn-00af6cf0) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`
- [`00af6cf8`](#insn-00af6cf8) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d00`](#insn-00af6d00) → [`00af6e48`](#insn-00af6e48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d04`](#insn-00af6d04) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d08`](#insn-00af6d08) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d0c`](#insn-00af6d0c) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d18`](#insn-00af6d18) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d1c`](#insn-00af6d1c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d20`](#insn-00af6d20) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d24`](#insn-00af6d24) → [`00af6ca8`](#insn-00af6ca8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d28`](#insn-00af6d28) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d2c`](#insn-00af6d2c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d30`](#insn-00af6d30) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d34`](#insn-00af6d34) → [`00af6cb0`](#insn-00af6cb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d38`](#insn-00af6d38) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d3c`](#insn-00af6d3c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d40`](#insn-00af6d40) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d44`](#insn-00af6d44) → [`00af6cb8`](#insn-00af6cb8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d48`](#insn-00af6d48) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d4c`](#insn-00af6d4c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d50`](#insn-00af6d50) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d54`](#insn-00af6d54) → [`00af6cc0`](#insn-00af6cc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d58`](#insn-00af6d58) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d5c`](#insn-00af6d5c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d60`](#insn-00af6d60) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d64`](#insn-00af6d64) → [`00af6cc8`](#insn-00af6cc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d68`](#insn-00af6d68) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d6c`](#insn-00af6d6c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af6d70`](#insn-00af6d70) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d74`](#insn-00af6d74) → [`00af6cd0`](#insn-00af6cd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6d78`](#insn-00af6d78) → [`00af6cd8`](#insn-00af6cd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af6e48`](#insn-00af6e48) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af6ac0`](#insn-00af6ac0)

~~~json
{
  "source": "00af6ac0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ac4`](#insn-00af6ac4)

~~~json
{
  "source": "00af6ac4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ac8`](#insn-00af6ac8)

~~~json
{
  "source": "00af6ac8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6aec`](#insn-00af6aec)

~~~json
{
  "source": "00af6aec",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6af8`](#insn-00af6af8)

~~~json
{
  "source": "00af6af8",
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
- 参照命令 [`00af6b00`](#insn-00af6b00)

~~~json
{
  "source": "00af6b00",
  "target": "Stack[-0xff]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b04`](#insn-00af6b04)

~~~json
{
  "source": "00af6b04",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b14`](#insn-00af6b14)

~~~json
{
  "source": "00af6b14",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b1c`](#insn-00af6b1c)

~~~json
{
  "source": "00af6b1c",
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
- 参照命令 [`00af6b20`](#insn-00af6b20)

~~~json
{
  "source": "00af6b20",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b28`](#insn-00af6b28)

~~~json
{
  "source": "00af6b28",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b38`](#insn-00af6b38)

~~~json
{
  "source": "00af6b38",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b3c`](#insn-00af6b3c)

~~~json
{
  "source": "00af6b3c",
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
- 参照命令 [`00af6b40`](#insn-00af6b40)

~~~json
{
  "source": "00af6b40",
  "target": "Stack[-0xbf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b48`](#insn-00af6b48)

~~~json
{
  "source": "00af6b48",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b58`](#insn-00af6b58)

~~~json
{
  "source": "00af6b58",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b5c`](#insn-00af6b5c)

~~~json
{
  "source": "00af6b5c",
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
- 参照命令 [`00af6b60`](#insn-00af6b60)

~~~json
{
  "source": "00af6b60",
  "target": "Stack[-0x9f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b68`](#insn-00af6b68)

~~~json
{
  "source": "00af6b68",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b74`](#insn-00af6b74)

~~~json
{
  "source": "00af6b74",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b78`](#insn-00af6b78)

~~~json
{
  "source": "00af6b78",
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
- 参照命令 [`00af6b80`](#insn-00af6b80)

~~~json
{
  "source": "00af6b80",
  "target": "Stack[-0x7f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b88`](#insn-00af6b88)

~~~json
{
  "source": "00af6b88",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b94`](#insn-00af6b94)

~~~json
{
  "source": "00af6b94",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6b98`](#insn-00af6b98)

~~~json
{
  "source": "00af6b98",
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
- 参照命令 [`00af6ba0`](#insn-00af6ba0)

~~~json
{
  "source": "00af6ba0",
  "target": "Stack[-0x5f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ba8`](#insn-00af6ba8)

~~~json
{
  "source": "00af6ba8",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bb4`](#insn-00af6bb4)

~~~json
{
  "source": "00af6bb4",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bb8`](#insn-00af6bb8)

~~~json
{
  "source": "00af6bb8",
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
- 参照命令 [`00af6bbc`](#insn-00af6bbc)

~~~json
{
  "source": "00af6bbc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bc0`](#insn-00af6bc0)

~~~json
{
  "source": "00af6bc0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bc4`](#insn-00af6bc4)

~~~json
{
  "source": "00af6bc4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bc8`](#insn-00af6bc8)

~~~json
{
  "source": "00af6bc8",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bcc`](#insn-00af6bcc)

~~~json
{
  "source": "00af6bcc",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bd0`](#insn-00af6bd0)

~~~json
{
  "source": "00af6bd0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bd4`](#insn-00af6bd4)

~~~json
{
  "source": "00af6bd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bdc`](#insn-00af6bdc)

~~~json
{
  "source": "00af6bdc",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6be0`](#insn-00af6be0)

~~~json
{
  "source": "00af6be0",
  "target": "Stack[-0xfd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6be4`](#insn-00af6be4)

~~~json
{
  "source": "00af6be4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6be8`](#insn-00af6be8)

~~~json
{
  "source": "00af6be8",
  "target": "Stack[-0xbd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bec`](#insn-00af6bec)

~~~json
{
  "source": "00af6bec",
  "target": "Stack[-0x9d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bf0`](#insn-00af6bf0)

~~~json
{
  "source": "00af6bf0",
  "target": "Stack[-0x7d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bf4`](#insn-00af6bf4)

~~~json
{
  "source": "00af6bf4",
  "target": "Stack[-0x5d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bf8`](#insn-00af6bf8)

~~~json
{
  "source": "00af6bf8",
  "target": "Stack[-0x3f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6bfc`](#insn-00af6bfc)

~~~json
{
  "source": "00af6bfc",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6c00`](#insn-00af6c00)

~~~json
{
  "source": "00af6c00",
  "target": "Stack[-0x3d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6c04`](#insn-00af6c04)

~~~json
{
  "source": "00af6c04",
  "target": "01154ee0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ee0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c08`](#insn-00af6c08)

~~~json
{
  "source": "00af6c08",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c0c`](#insn-00af6c0c)

~~~json
{
  "source": "00af6c0c",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c0c`](#insn-00af6c0c)

~~~json
{
  "source": "00af6c0c",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c18`](#insn-00af6c18)

~~~json
{
  "source": "00af6c18",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c1c`](#insn-00af6c1c)

~~~json
{
  "source": "00af6c1c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c20`](#insn-00af6c20)

~~~json
{
  "source": "00af6c20",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c2c`](#insn-00af6c2c)

~~~json
{
  "source": "00af6c2c",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c30`](#insn-00af6c30)

~~~json
{
  "source": "00af6c30",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c34`](#insn-00af6c34)

~~~json
{
  "source": "00af6c34",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c40`](#insn-00af6c40)

~~~json
{
  "source": "00af6c40",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c44`](#insn-00af6c44)

~~~json
{
  "source": "00af6c44",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c48`](#insn-00af6c48)

~~~json
{
  "source": "00af6c48",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c54`](#insn-00af6c54)

~~~json
{
  "source": "00af6c54",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c58`](#insn-00af6c58)

~~~json
{
  "source": "00af6c58",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c5c`](#insn-00af6c5c)

~~~json
{
  "source": "00af6c5c",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c68`](#insn-00af6c68)

~~~json
{
  "source": "00af6c68",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c6c`](#insn-00af6c6c)

~~~json
{
  "source": "00af6c6c",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c70`](#insn-00af6c70)

~~~json
{
  "source": "00af6c70",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c7c`](#insn-00af6c7c)

~~~json
{
  "source": "00af6c7c",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c80`](#insn-00af6c80)

~~~json
{
  "source": "00af6c80",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c84`](#insn-00af6c84)

~~~json
{
  "source": "00af6c84",
  "target": "01154ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c90`](#insn-00af6c90)

~~~json
{
  "source": "00af6c90",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6c94`](#insn-00af6c94)

~~~json
{
  "source": "00af6c94",
  "target": "0043dd98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6c98`](#insn-00af6c98)

~~~json
{
  "source": "00af6c98",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6c9c`](#insn-00af6c9c)

~~~json
{
  "source": "00af6c9c",
  "target": "00af6d18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ca0`](#insn-00af6ca0)

~~~json
{
  "source": "00af6ca0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ca4`](#insn-00af6ca4)

~~~json
{
  "source": "00af6ca4",
  "target": "00af6d28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ca8`](#insn-00af6ca8)

~~~json
{
  "source": "00af6ca8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cac`](#insn-00af6cac)

~~~json
{
  "source": "00af6cac",
  "target": "00af6d38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cb0`](#insn-00af6cb0)

~~~json
{
  "source": "00af6cb0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cb4`](#insn-00af6cb4)

~~~json
{
  "source": "00af6cb4",
  "target": "00af6d48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cb8`](#insn-00af6cb8)

~~~json
{
  "source": "00af6cb8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cbc`](#insn-00af6cbc)

~~~json
{
  "source": "00af6cbc",
  "target": "00af6d58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cc0`](#insn-00af6cc0)

~~~json
{
  "source": "00af6cc0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cc4`](#insn-00af6cc4)

~~~json
{
  "source": "00af6cc4",
  "target": "00af6d68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cc8`](#insn-00af6cc8)

~~~json
{
  "source": "00af6cc8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6ccc`](#insn-00af6ccc)

~~~json
{
  "source": "00af6ccc",
  "target": "00af6cd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cd0`](#insn-00af6cd0)

~~~json
{
  "source": "00af6cd0",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6cd4`](#insn-00af6cd4)

~~~json
{
  "source": "00af6cd4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6cdc`](#insn-00af6cdc)

~~~json
{
  "source": "00af6cdc",
  "target": "0043d410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6ce4`](#insn-00af6ce4)

~~~json
{
  "source": "00af6ce4",
  "target": "01154ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01154ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00af6cec`](#insn-00af6cec)

~~~json
{
  "source": "00af6cec",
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
- 参照命令 [`00af6cf0`](#insn-00af6cf0)

~~~json
{
  "source": "00af6cf0",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6cf8`](#insn-00af6cf8)

~~~json
{
  "source": "00af6cf8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d00`](#insn-00af6d00)

~~~json
{
  "source": "00af6d00",
  "target": "00af6e48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d04`](#insn-00af6d04)

~~~json
{
  "source": "00af6d04",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d08`](#insn-00af6d08)

~~~json
{
  "source": "00af6d08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d0c`](#insn-00af6d0c)

~~~json
{
  "source": "00af6d0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d18`](#insn-00af6d18)

~~~json
{
  "source": "00af6d18",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d1c`](#insn-00af6d1c)

~~~json
{
  "source": "00af6d1c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d20`](#insn-00af6d20)

~~~json
{
  "source": "00af6d20",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d24`](#insn-00af6d24)

~~~json
{
  "source": "00af6d24",
  "target": "00af6ca8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d28`](#insn-00af6d28)

~~~json
{
  "source": "00af6d28",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d2c`](#insn-00af6d2c)

~~~json
{
  "source": "00af6d2c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d30`](#insn-00af6d30)

~~~json
{
  "source": "00af6d30",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d34`](#insn-00af6d34)

~~~json
{
  "source": "00af6d34",
  "target": "00af6cb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d38`](#insn-00af6d38)

~~~json
{
  "source": "00af6d38",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d3c`](#insn-00af6d3c)

~~~json
{
  "source": "00af6d3c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d40`](#insn-00af6d40)

~~~json
{
  "source": "00af6d40",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d44`](#insn-00af6d44)

~~~json
{
  "source": "00af6d44",
  "target": "00af6cb8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d48`](#insn-00af6d48)

~~~json
{
  "source": "00af6d48",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d4c`](#insn-00af6d4c)

~~~json
{
  "source": "00af6d4c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d50`](#insn-00af6d50)

~~~json
{
  "source": "00af6d50",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d54`](#insn-00af6d54)

~~~json
{
  "source": "00af6d54",
  "target": "00af6cc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d58`](#insn-00af6d58)

~~~json
{
  "source": "00af6d58",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d5c`](#insn-00af6d5c)

~~~json
{
  "source": "00af6d5c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d60`](#insn-00af6d60)

~~~json
{
  "source": "00af6d60",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d64`](#insn-00af6d64)

~~~json
{
  "source": "00af6d64",
  "target": "00af6cc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d68`](#insn-00af6d68)

~~~json
{
  "source": "00af6d68",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d6c`](#insn-00af6d6c)

~~~json
{
  "source": "00af6d6c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af6d70`](#insn-00af6d70)

~~~json
{
  "source": "00af6d70",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d74`](#insn-00af6d74)

~~~json
{
  "source": "00af6d74",
  "target": "00af6cd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6d78`](#insn-00af6d78)

~~~json
{
  "source": "00af6d78",
  "target": "00af6cd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af6e48`](#insn-00af6e48)

~~~json
{
  "source": "00af6e48",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

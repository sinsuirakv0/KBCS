# 00aeffe8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aeccc0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aec/00aeccc0.md) · 移動量 `+0x3328`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0059.md#compare-96285e813b3802b3289eb0ea80bffa3c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aeffe8",
  "name": "FUN_00aeffe8",
  "size": 420,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "14fa796d3005ff776798a7d8501d010b9afe4320f8fd1bdc012b931e345e9691",
  "source_text_sha256": "14fa796d3005ff776798a7d8501d010b9afe4320f8fd1bdc012b931e345e9691",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aeffe8",
        "00af0187"
      ],
      [
        "00af01cc",
        "00af01cf"
      ]
    ],
    "bytes_sha256": "640f02b4cd0294a082cb097b6a2e20940621c85640fd1e35aa63fe924508c980",
    "instruction_count": 105,
    "instruction_bytes": 420,
    "body_bytes": 420,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00b2dba4](../00b2d/00b2dba4.md)

## 呼び出し先

- [00489ebc](../00489/00489ebc.md)
- [00489edc](../00489/00489edc.md)
- [0048a3c0](../0048a/0048a3c0.md)
- [0048abf8](../0048a/0048abf8.md)
- [00b15d1c](../00b15/00b15d1c.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cbf0](../00c5c/00c5cbf0.md)
- [00c5cc00](../00c5c/00c5cc00.md)
- [00c5cc10](../00c5c/00c5cc10.md)

## 関連文字列（未確認候補）

~~~text
"UnitSlot_UnlockData.csv"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3400 bytes

~~~c

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

void FUN_00aeffe8(long param_1)

{
  long lVar1;
  undefined8 uVar2;
  undefined8 uVar3;
  undefined *puVar4;
  undefined4 uVar5;
  ulong uVar6;
  undefined4 *puVar7;
  long lVar8;
  ulong local_1c0;
  undefined8 uStack_1b8;
  char *local_1b0;
  undefined **local_1a0;
  void *local_198;
  void *local_190;
  byte local_180;
  void *local_170;
  long local_158;
  undefined *local_150 [8];
  byte local_110;
  void *local_100;
  undefined1 auStack_e8 [160];
  long local_48;
  
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  FUN_0048a3c0(&local_1a0);
  local_1a0 = &PTR_FUN_00c69988;
  local_1b0 = (char *)_Znwm(0x19);
  uStack_1b8 = _UNK_002c3198;
  local_1c0 = _DAT_002c3190;
  uVar3 = s_UnitSlot_UnlockData_csv_002a7c1b._0_8_;
  uVar2 = CONCAT71(s_UnitSlot_UnlockData_csv_002a7c1b._16_7_,s_UnitSlot_UnlockData_csv_002a7c1b[0xf]
                  );
  *(ulong *)(local_1b0 + 8) =
       CONCAT17(s_UnitSlot_UnlockData_csv_002a7c1b[0xf],s_UnitSlot_UnlockData_csv_002a7c1b._8_7_);
  *(undefined8 *)local_1b0 = uVar3;
  *(undefined8 *)(local_1b0 + 0xf) = uVar2;
  local_1b0[0x17] = '\0';
                    /* try { // try from 00af0064 to 00bf006f has its CatchHandler @ 00af0288 */
  uVar6 = FUN_00b15d1c(&local_1a0,&local_1c0,0,0);
                    /* try { // try from 00af0070 to 00bf00bb has its CatchHandler @ 00aef3e8 */
  if ((local_1c0 & 1) != 0) {
    _ZdlPv(local_1b0);
  }
  if ((uVar6 & 1) != 0) {
    FUN_00489ebc(&local_1a0);
    lVar8 = 0x13;
    puVar7 = (undefined4 *)((long)&DWORD_003c5f30 + param_1);
    do {
      FUN_00489ebc(&local_1a0);
      uVar5 = FUN_00489edc(&local_1a0,0);
      puVar7[-1] = uVar5;
      uVar5 = FUN_00489edc(&local_1a0,1);
                    /* try { // try from 00af00bc to 00bf00c7 has its CatchHandler @ 00af0278 */
      lVar8 = lVar8 + -1;
      *puVar7 = uVar5;
      puVar7 = puVar7 + 2;
    } while (lVar8 != 0);
    FUN_0048abf8(&local_1a0);
  }
  puVar4 = PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08
  ;
  local_158 = *(long *)
               PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08
  ;
  local_1a0 = (undefined **)(PTR_DAT_00c9fc00 + 0x10);
                    /* try { // try from 00af00f4 to 00bf0117 has its CatchHandler @ 00af0440 */
  *(undefined8 *)((long)&local_158 + *(long *)(local_158 + -0x18)) =
       *(undefined8 *)
        (PTR__ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc08 +
        0x18);
  local_150[0] = PTR__ZTVNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE_00c9fc10
                 + 0x10;
  if ((local_110 & 1) != 0) {
    _ZdlPv(local_100);
  }
  _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEED2Ev(local_150);
  _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED2Ev(&local_158,puVar4 + 8);
  _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED1Ev(auStack_e8);
  if ((local_180 & 1) != 0) {
    _ZdlPv(local_170);
  }
  if (local_198 != (void *)0x0) {
                    /* try { // try from 00af0158 to 00bf017b has its CatchHandler @ 00af043c */
    local_190 = local_198;
    _ZdlPv(local_198);
  }
  if (*(long *)(lVar1 + 0x28) == local_48) {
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
<a id="insn-00aeffe8"></a> `00aeffe8` | `ff 03 07 d1` | sub sp,sp,#0x1c0 | `FALL_THROUGH`
<a id="insn-00aeffec"></a> `00aeffec` | `fd 7b 18 a9` | stp x29,x30,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00aefff0"></a> `00aefff0` | `fc cb 00 f9` | str x28,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00aefff4"></a> `00aefff4` | `f6 57 1a a9` | stp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00aefff8"></a> `00aefff8` | `f4 4f 1b a9` | stp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00aefffc"></a> `00aefffc` | `fd 03 06 91` | add x29,sp,#0x180 | `FALL_THROUGH`
<a id="insn-00af0000"></a> `00af0000` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00af0004"></a> `00af0004` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00af0008"></a> `00af0008` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af000c"></a> `00af000c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00af0010"></a> `00af0010` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00af0014"></a> `00af0014` | `eb 68 e6 97` | bl 0x0048a3c0 | `UNCONDITIONAL_CALL`
<a id="insn-00af0018"></a> `00af0018` | `c8 0b 00 b0` | adrp x8,0xc69000 | `FALL_THROUGH`
<a id="insn-00af001c"></a> `00af001c` | `08 21 26 91` | add x8,x8,#0x988 | `FALL_THROUGH`
<a id="insn-00af0020"></a> `00af0020` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af0024"></a> `00af0024` | `20 03 80 52` | mov w0,#0x19 | `FALL_THROUGH`
<a id="insn-00af0028"></a> `00af0028` | `ae b2 05 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00af002c"></a> `00af002c` | `a8 bd ff f0` | adrp x8,0x2a7000 | `FALL_THROUGH`
<a id="insn-00af0030"></a> `00af0030` | `08 6d 30 91` | add x8,x8,#0xc1b | `FALL_THROUGH`
<a id="insn-00af0034"></a> `00af0034` | `89 be ff f0` | adrp x9,0x2c3000 | `FALL_THROUGH`
<a id="insn-00af0038"></a> `00af0038` | `00 01 c0 3d` | ldr q0,[x8] | `FALL_THROUGH`
<a id="insn-00af003c"></a> `00af003c` | `08 f1 40 f8` | ldur x8,[x8, #0xf] | `FALL_THROUGH`
<a id="insn-00af0040"></a> `00af0040` | `21 65 c0 3d` | ldr q1,[x9, #0x190] | `FALL_THROUGH`
<a id="insn-00af0044"></a> `00af0044` | `e0 0b 00 f9` | str x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af0048"></a> `00af0048` | `00 00 80 3d` | str q0,[x0] | `FALL_THROUGH`
<a id="insn-00af004c"></a> `00af004c` | `08 f0 00 f8` | stur x8,[x0, #0xf] | `FALL_THROUGH`
<a id="insn-00af0050"></a> `00af0050` | `e1 03 80 3d` | str q1,[sp] | `FALL_THROUGH`
<a id="insn-00af0054"></a> `00af0054` | `1f 5c 00 39` | strb wzr,[x0, #0x17] | `FALL_THROUGH`
<a id="insn-00af0058"></a> `00af0058` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af005c"></a> `00af005c` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00af0060"></a> `00af0060` | `e2 03 1f 2a` | mov w2,wzr | `FALL_THROUGH`
<a id="insn-00af0064"></a> `00af0064` | `e3 03 1f 2a` | mov w3,wzr | `FALL_THROUGH`
<a id="insn-00af0068"></a> `00af0068` | `2d 97 00 94` | bl 0x00b15d1c | `UNCONDITIONAL_CALL`
<a id="insn-00af006c"></a> `00af006c` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00af0070"></a> `00af0070` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00af0074"></a> `00af0074` | `68 00 00 36` | tbz w8,#0x0,0x00af0080 | `CONDITIONAL_JUMP`
<a id="insn-00af0078"></a> `00af0078` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af007c"></a> `00af007c` | `a1 b2 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0080"></a> `00af0080` | `94 02 00 36` | tbz w20,#0x0,0x00af00d0 | `CONDITIONAL_JUMP`
<a id="insn-00af0084"></a> `00af0084` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af0088"></a> `00af0088` | `8d 67 e6 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00af008c"></a> `00af008c` | `68 16 4f 91` | add x8,x19,#0x3c5, LSL #12 | `FALL_THROUGH`
<a id="insn-00af0090"></a> `00af0090` | `74 02 80 52` | mov w20,#0x13 | `FALL_THROUGH`
<a id="insn-00af0094"></a> `00af0094` | `13 c1 3c 91` | add x19,x8,#0xf30 | `FALL_THROUGH`
<a id="insn-00af0098"></a> `00af0098` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af009c"></a> `00af009c` | `88 67 e6 97` | bl 0x00489ebc | `UNCONDITIONAL_CALL`
<a id="insn-00af00a0"></a> `00af00a0` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af00a4"></a> `00af00a4` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00af00a8"></a> `00af00a8` | `8d 67 e6 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00af00ac"></a> `00af00ac` | `60 c2 1f b8` | stur w0,[x19, #-0x4] | `FALL_THROUGH`
<a id="insn-00af00b0"></a> `00af00b0` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af00b4"></a> `00af00b4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00af00b8"></a> `00af00b8` | `89 67 e6 97` | bl 0x00489edc | `UNCONDITIONAL_CALL`
<a id="insn-00af00bc"></a> `00af00bc` | `94 06 00 f1` | subs x20,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00af00c0"></a> `00af00c0` | `60 86 00 b8` | str w0,[x19], #0x8 | `FALL_THROUGH`
<a id="insn-00af00c4"></a> `00af00c4` | `a1 fe ff 54` | b.ne 0x00af0098 | `CONDITIONAL_JUMP`
<a id="insn-00af00c8"></a> `00af00c8` | `e0 83 00 91` | add x0,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af00cc"></a> `00af00cc` | `cb 6a e6 97` | bl 0x0048abf8 | `UNCONDITIONAL_CALL`
<a id="insn-00af00d0"></a> `00af00d0` | `68 0d 00 f0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00af00d4"></a> `00af00d4` | `76 0d 00 f0` | adrp x22,0xc9f000 | `FALL_THROUGH`
<a id="insn-00af00d8"></a> `00af00d8` | `f4 83 00 91` | add x20,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00af00dc"></a> `00af00dc` | `08 01 46 f9` | ldr x8,[x8, #0xc00] | `FALL_THROUGH`
<a id="insn-00af00e0"></a> `00af00e0` | `d6 06 46 f9` | ldr x22,[x22, #0xc08] | `FALL_THROUGH`
<a id="insn-00af00e4"></a> `00af00e4` | `93 22 01 91` | add x19,x20,#0x48 | `FALL_THROUGH`
<a id="insn-00af00e8"></a> `00af00e8` | `c9 02 40 f9` | ldr x9,[x22] | `FALL_THROUGH`
<a id="insn-00af00ec"></a> `00af00ec` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00af00f0"></a> `00af00f0` | `e8 13 00 f9` | str x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00af00f4"></a> `00af00f4` | `e9 37 00 f9` | str x9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00af00f8"></a> `00af00f8` | `28 81 5e f8` | ldur x8,[x9, #-0x18] | `FALL_THROUGH`
<a id="insn-00af00fc"></a> `00af00fc` | `c9 0e 40 f9` | ldr x9,[x22, #0x18] | `FALL_THROUGH`
<a id="insn-00af0100"></a> `00af0100` | `69 6a 28 f8` | str x9,[x19, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00af0104"></a> `00af0104` | `68 0d 00 f0` | adrp x8,0xc9f000 | `FALL_THROUGH`
<a id="insn-00af0108"></a> `00af0108` | `08 09 46 f9` | ldr x8,[x8, #0xc10] | `FALL_THROUGH`
<a id="insn-00af010c"></a> `00af010c` | `e9 c3 42 39` | ldrb w9,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00af0110"></a> `00af0110` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00af0114"></a> `00af0114` | `e8 3b 00 f9` | str x8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00af0118"></a> `00af0118` | `69 00 00 36` | tbz w9,#0x0,0x00af0124 | `CONDITIONAL_JUMP`
<a id="insn-00af011c"></a> `00af011c` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00af0120"></a> `00af0120` | `78 b2 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0124"></a> `00af0124` | `80 42 01 91` | add x0,x20,#0x50 | `FALL_THROUGH`
<a id="insn-00af0128"></a> `00af0128` | `b2 b2 05 94` | bl 0x00c5cbf0 | `UNCONDITIONAL_CALL`
<a id="insn-00af012c"></a> `00af012c` | `c1 22 00 91` | add x1,x22,#0x8 | `FALL_THROUGH`
<a id="insn-00af0130"></a> `00af0130` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00af0134"></a> `00af0134` | `b3 b2 05 94` | bl 0x00c5cc00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0138"></a> `00af0138` | `80 e2 02 91` | add x0,x20,#0xb8 | `FALL_THROUGH`
<a id="insn-00af013c"></a> `00af013c` | `b5 b2 05 94` | bl 0x00c5cc10 | `UNCONDITIONAL_CALL`
<a id="insn-00af0140"></a> `00af0140` | `e8 03 41 39` | ldrb w8,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00af0144"></a> `00af0144` | `68 00 00 36` | tbz w8,#0x0,0x00af0150 | `CONDITIONAL_JUMP`
<a id="insn-00af0148"></a> `00af0148` | `e0 2b 40 f9` | ldr x0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00af014c"></a> `00af014c` | `6d b2 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0150"></a> `00af0150` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00af0154"></a> `00af0154` | `60 00 00 b4` | cbz x0,0x00af0160 | `CONDITIONAL_JUMP`
<a id="insn-00af0158"></a> `00af0158` | `e0 1b 00 f9` | str x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00af015c"></a> `00af015c` | `69 b2 05 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00af0160"></a> `00af0160` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00af0164"></a> `00af0164` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00af0168"></a> `00af0168` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00af016c"></a> `00af016c` | `01 03 00 54` | b.ne 0x00af01cc | `CONDITIONAL_JUMP`
<a id="insn-00af0170"></a> `00af0170` | `f4 4f 5b a9` | ldp x20,x19,[sp, #0x1b0] | `FALL_THROUGH`
<a id="insn-00af0174"></a> `00af0174` | `fc cb 40 f9` | ldr x28,[sp, #0x190] | `FALL_THROUGH`
<a id="insn-00af0178"></a> `00af0178` | `f6 57 5a a9` | ldp x22,x21,[sp, #0x1a0] | `FALL_THROUGH`
<a id="insn-00af017c"></a> `00af017c` | `fd 7b 58 a9` | ldp x29,x30,[sp, #0x180] | `FALL_THROUGH`
<a id="insn-00af0180"></a> `00af0180` | `ff 03 07 91` | add sp,sp,#0x1c0 | `FALL_THROUGH`
<a id="insn-00af0184"></a> `00af0184` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00af01cc"></a> `00af01cc` | `59 b2 05 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aeffe8`](#insn-00aeffe8) 範囲 `[['00aeffe8', '00af0063']]`
  - `FALL_THROUGH` [`00af0060`](#insn-00af0060) → [`00af0064`](#insn-00af0064)
- ブロック [`00af0064`](#insn-00af0064) 範囲 `[['00af0064', '00af006f']]`
  - `FALL_THROUGH` [`00af006c`](#insn-00af006c) → [`00af0070`](#insn-00af0070)
- ブロック [`00af0070`](#insn-00af0070) 範囲 `[['00af0070', '00af0077']]`
  - `CONDITIONAL_JUMP` [`00af0074`](#insn-00af0074) → [`00af0080`](#insn-00af0080)
  - `FALL_THROUGH` [`00af0074`](#insn-00af0074) → [`00af0078`](#insn-00af0078)
- ブロック [`00af0078`](#insn-00af0078) 範囲 `[['00af0078', '00af007f']]`
  - `FALL_THROUGH` [`00af007c`](#insn-00af007c) → [`00af0080`](#insn-00af0080)
- ブロック [`00af0080`](#insn-00af0080) 範囲 `[['00af0080', '00af0083']]`
  - `CONDITIONAL_JUMP` [`00af0080`](#insn-00af0080) → [`00af00d0`](#insn-00af00d0)
  - `FALL_THROUGH` [`00af0080`](#insn-00af0080) → [`00af0084`](#insn-00af0084)
- ブロック [`00af0084`](#insn-00af0084) 範囲 `[['00af0084', '00af0097']]`
  - `FALL_THROUGH` [`00af0094`](#insn-00af0094) → [`00af0098`](#insn-00af0098)
- ブロック [`00af0098`](#insn-00af0098) 範囲 `[['00af0098', '00af00bb']]`
  - `FALL_THROUGH` [`00af00b8`](#insn-00af00b8) → [`00af00bc`](#insn-00af00bc)
- ブロック [`00af00bc`](#insn-00af00bc) 範囲 `[['00af00bc', '00af00c7']]`
  - `CONDITIONAL_JUMP` [`00af00c4`](#insn-00af00c4) → [`00af0098`](#insn-00af0098)
  - `FALL_THROUGH` [`00af00c4`](#insn-00af00c4) → [`00af00c8`](#insn-00af00c8)
- ブロック [`00af00c8`](#insn-00af00c8) 範囲 `[['00af00c8', '00af00cf']]`
  - `FALL_THROUGH` [`00af00cc`](#insn-00af00cc) → [`00af00d0`](#insn-00af00d0)
- ブロック [`00af00d0`](#insn-00af00d0) 範囲 `[['00af00d0', '00af00f3']]`
  - `FALL_THROUGH` [`00af00f0`](#insn-00af00f0) → [`00af00f4`](#insn-00af00f4)
- ブロック [`00af00f4`](#insn-00af00f4) 範囲 `[['00af00f4', '00af011b']]`
  - `CONDITIONAL_JUMP` [`00af0118`](#insn-00af0118) → [`00af0124`](#insn-00af0124)
  - `FALL_THROUGH` [`00af0118`](#insn-00af0118) → [`00af011c`](#insn-00af011c)
- ブロック [`00af011c`](#insn-00af011c) 範囲 `[['00af011c', '00af0123']]`
  - `FALL_THROUGH` [`00af0120`](#insn-00af0120) → [`00af0124`](#insn-00af0124)
- ブロック [`00af0124`](#insn-00af0124) 範囲 `[['00af0124', '00af0147']]`
  - `CONDITIONAL_JUMP` [`00af0144`](#insn-00af0144) → [`00af0150`](#insn-00af0150)
  - `FALL_THROUGH` [`00af0144`](#insn-00af0144) → [`00af0148`](#insn-00af0148)
- ブロック [`00af0148`](#insn-00af0148) 範囲 `[['00af0148', '00af014f']]`
  - `FALL_THROUGH` [`00af014c`](#insn-00af014c) → [`00af0150`](#insn-00af0150)
- ブロック [`00af0150`](#insn-00af0150) 範囲 `[['00af0150', '00af0157']]`
  - `CONDITIONAL_JUMP` [`00af0154`](#insn-00af0154) → [`00af0160`](#insn-00af0160)
  - `FALL_THROUGH` [`00af0154`](#insn-00af0154) → [`00af0158`](#insn-00af0158)
- ブロック [`00af0158`](#insn-00af0158) 範囲 `[['00af0158', '00af015f']]`
  - `FALL_THROUGH` [`00af015c`](#insn-00af015c) → [`00af0160`](#insn-00af0160)
- ブロック [`00af0160`](#insn-00af0160) 範囲 `[['00af0160', '00af016f']]`
  - `CONDITIONAL_JUMP` [`00af016c`](#insn-00af016c) → [`00af01cc`](#insn-00af01cc)
  - `FALL_THROUGH` [`00af016c`](#insn-00af016c) → [`00af0170`](#insn-00af0170)
- ブロック [`00af0170`](#insn-00af0170) 範囲 `[['00af0170', '00af0187']]`
- ブロック [`00af01cc`](#insn-00af01cc) 範囲 `[['00af01cc', '00af01cf']]`

## 命令位置別の参照

- [`00aeffec`](#insn-00aeffec) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefff0`](#insn-00aefff0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefff4`](#insn-00aefff4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aefff8`](#insn-00aefff8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0010`](#insn-00af0010) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0014`](#insn-00af0014) → [`0048a3c0`](../0048a/0048a3c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048a3c0` · 推定シンボル `None` · 推定型 `None`
- [`00af0020`](#insn-00af0020) → `00c69988`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00af0020`](#insn-00af0020) → `Stack[-0x1a0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0028`](#insn-00af0028) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00af0038`](#insn-00af0038) → `002a7c1b`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af003c`](#insn-00af003c) → `002a7c2a`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00af0040`](#insn-00af0040) → `002c3190`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0044`](#insn-00af0044) → `Stack[-0x1b0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0050`](#insn-00af0050) → `Stack[-0x1c0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0068`](#insn-00af0068) → [`00b15d1c`](../00b15/00b15d1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00b15d1c` · 推定シンボル `None` · 推定型 `None`
- [`00af006c`](#insn-00af006c) → `Stack[-0x1c0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0074`](#insn-00af0074) → [`00af0080`](#insn-00af0080) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0078`](#insn-00af0078) → `Stack[-0x1b0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af007c`](#insn-00af007c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af0080`](#insn-00af0080) → [`00af00d0`](#insn-00af00d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0088`](#insn-00af0088) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00af009c`](#insn-00af009c) → [`00489ebc`](../00489/00489ebc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489ebc` · 推定シンボル `None` · 推定型 `None`
- [`00af00a8`](#insn-00af00a8) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00af00ac`](#insn-00af00ac) → `003c5f2c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00af00b8`](#insn-00af00b8) → [`00489edc`](../00489/00489edc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00489edc` · 推定シンボル `None` · 推定型 `None`
- [`00af00c0`](#insn-00af00c0) → `003c5f30`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00af00c4`](#insn-00af00c4) → [`00af0098`](#insn-00af0098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af00cc`](#insn-00af00cc) → [`0048abf8`](../0048a/0048abf8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048abf8` · 推定シンボル `None` · 推定型 `None`
- [`00af00dc`](#insn-00af00dc) → `00c9fc00`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af00e0`](#insn-00af00e0) → `00c9fc08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af00e8`](#insn-00af00e8) → `00c98250`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTTNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `pointer __((offset(0x18)))`
- [`00af00f0`](#insn-00af00f0) → `00c6a468`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00af00f0`](#insn-00af00f0) → `Stack[-0x1a0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af00f4`](#insn-00af00f4) → `00c96060`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af00f4`](#insn-00af00f4) → `Stack[-0x158]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af00f8`](#insn-00af00f8) → `00c96048`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZTVNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE` · 推定型 `undefined8`
- [`00af00fc`](#insn-00af00fc) → `00c98268`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x40)))`
- [`00af0100`](#insn-00af0100) → `00c96088`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af0108`](#insn-00af0108) → `00c9fc10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00af010c`](#insn-00af010c) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0114`](#insn-00af0114) → `00c95c58`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[128]`
- [`00af0114`](#insn-00af0114) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0118`](#insn-00af0118) → [`00af0124`](#insn-00af0124) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af011c`](#insn-00af011c) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0120`](#insn-00af0120) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af0128`](#insn-00af0128) → [`00c5cbf0`](../00c5c/00c5cbf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cbf0` · 推定シンボル `None` · 推定型 `None`
- [`00af012c`](#insn-00af012c) → `00c98258`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer __((offset(0x18)))`
- [`00af0134`](#insn-00af0134) → [`00c5cc00`](../00c5c/00c5cc00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc00` · 推定シンボル `None` · 推定型 `None`
- [`00af013c`](#insn-00af013c) → [`00c5cc10`](../00c5c/00c5cc10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc10` · 推定シンボル `None` · 推定型 `None`
- [`00af0140`](#insn-00af0140) → `Stack[-0x180]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0144`](#insn-00af0144) → [`00af0150`](#insn-00af0150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0148`](#insn-00af0148) → `Stack[-0x170]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af014c`](#insn-00af014c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af0150`](#insn-00af0150) → `Stack[-0x198]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0154`](#insn-00af0154) → [`00af0160`](#insn-00af0160) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0158`](#insn-00af0158) → `Stack[-0x190]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af015c`](#insn-00af015c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00af0164`](#insn-00af0164) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af016c`](#insn-00af016c) → [`00af01cc`](#insn-00af01cc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0170`](#insn-00af0170) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0174`](#insn-00af0174) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af0178`](#insn-00af0178) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af017c`](#insn-00af017c) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af01cc`](#insn-00af01cc) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aeffec`](#insn-00aeffec)

~~~json
{
  "source": "00aeffec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefff0`](#insn-00aefff0)

~~~json
{
  "source": "00aefff0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefff4`](#insn-00aefff4)

~~~json
{
  "source": "00aefff4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aefff8`](#insn-00aefff8)

~~~json
{
  "source": "00aefff8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0010`](#insn-00af0010)

~~~json
{
  "source": "00af0010",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0014`](#insn-00af0014)

~~~json
{
  "source": "00af0014",
  "target": "0048a3c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0020`](#insn-00af0020)

~~~json
{
  "source": "00af0020",
  "target": "00c69988",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c69988",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0020`](#insn-00af0020)

~~~json
{
  "source": "00af0020",
  "target": "Stack[-0x1a0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0028`](#insn-00af0028)

~~~json
{
  "source": "00af0028",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0038`](#insn-00af0038)

~~~json
{
  "source": "00af0038",
  "target": "002a7c1b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7c1b",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "556e6974536c6f745f556e6c6f636b446174612e63737600",
  "capture_start": "002a7c1b",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af003c`](#insn-00af003c)

~~~json
{
  "source": "00af003c",
  "target": "002a7c2a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a7c1b",
  "offset": 15,
  "size": 24,
  "datatype": "string",
  "bytes": "556e6974536c6f745f556e6c6f636b446174612e63737600",
  "capture_start": "002a7c1b",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af0040`](#insn-00af0040)

~~~json
{
  "source": "00af0040",
  "target": "002c3190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0044`](#insn-00af0044)

~~~json
{
  "source": "00af0044",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0050`](#insn-00af0050)

~~~json
{
  "source": "00af0050",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0068`](#insn-00af0068)

~~~json
{
  "source": "00af0068",
  "target": "00b15d1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af006c`](#insn-00af006c)

~~~json
{
  "source": "00af006c",
  "target": "Stack[-0x1c0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0074`](#insn-00af0074)

~~~json
{
  "source": "00af0074",
  "target": "00af0080",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0078`](#insn-00af0078)

~~~json
{
  "source": "00af0078",
  "target": "Stack[-0x1b0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af007c`](#insn-00af007c)

~~~json
{
  "source": "00af007c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0080`](#insn-00af0080)

~~~json
{
  "source": "00af0080",
  "target": "00af00d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0088`](#insn-00af0088)

~~~json
{
  "source": "00af0088",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af009c`](#insn-00af009c)

~~~json
{
  "source": "00af009c",
  "target": "00489ebc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af00a8`](#insn-00af00a8)

~~~json
{
  "source": "00af00a8",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af00ac`](#insn-00af00ac)

~~~json
{
  "source": "00af00ac",
  "target": "003c5f2c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003c5f2c",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "ac0f0800",
  "capture_start": "003c5f2c",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af00b8`](#insn-00af00b8)

~~~json
{
  "source": "00af00b8",
  "target": "00489edc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af00c0`](#insn-00af00c0)

~~~json
{
  "source": "00af00c0",
  "target": "003c5f30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003c5f30",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "9c427400",
  "capture_start": "003c5f30",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af00c4`](#insn-00af00c4)

~~~json
{
  "source": "00af00c4",
  "target": "00af0098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af00cc`](#insn-00af00cc)

~~~json
{
  "source": "00af00cc",
  "target": "0048abf8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af00dc`](#insn-00af00dc)

~~~json
{
  "source": "00af00dc",
  "target": "00c9fc00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc00",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af00e0`](#insn-00af00e0)

~~~json
{
  "source": "00af00e0",
  "target": "00c9fc08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc08",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af00e8`](#insn-00af00e8)

~~~json
{
  "source": "00af00e8",
  "target": "00c98250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98250",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af00f0`](#insn-00af00f0)

~~~json
{
  "source": "00af00f0",
  "target": "00c6a468",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c6a468",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af00f0`](#insn-00af00f0)

~~~json
{
  "source": "00af00f0",
  "target": "Stack[-0x1a0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af00f4`](#insn-00af00f4)

~~~json
{
  "source": "00af00f4",
  "target": "00c96060",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96060",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af00f4`](#insn-00af00f4)

~~~json
{
  "source": "00af00f4",
  "target": "Stack[-0x158]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af00f8`](#insn-00af00f8)

~~~json
{
  "source": "00af00f8",
  "target": "00c96048",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96048",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "bytes": "7000000000000000",
  "capture_start": "00c96048",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00af00fc`](#insn-00af00fc)

~~~json
{
  "source": "00af00fc",
  "target": "00c98268",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98268",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x40)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0100`](#insn-00af0100)

~~~json
{
  "source": "00af0100",
  "target": "00c96088",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96088",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0108`](#insn-00af0108)

~~~json
{
  "source": "00af0108",
  "target": "00c9fc10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9fc10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af010c`](#insn-00af010c)

~~~json
{
  "source": "00af010c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0114`](#insn-00af0114)

~~~json
{
  "source": "00af0114",
  "target": "00c95c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c95c48",
  "offset": 16,
  "size": 128,
  "datatype": "undefined1[128]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00af0114`](#insn-00af0114)

~~~json
{
  "source": "00af0114",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0118`](#insn-00af0118)

~~~json
{
  "source": "00af0118",
  "target": "00af0124",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af011c`](#insn-00af011c)

~~~json
{
  "source": "00af011c",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0120`](#insn-00af0120)

~~~json
{
  "source": "00af0120",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0128`](#insn-00af0128)

~~~json
{
  "source": "00af0128",
  "target": "00c5cbf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af012c`](#insn-00af012c)

~~~json
{
  "source": "00af012c",
  "target": "00c98258",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c98258",
  "offset": 0,
  "size": 8,
  "datatype": "pointer __((offset(0x18)))",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af0134`](#insn-00af0134)

~~~json
{
  "source": "00af0134",
  "target": "00c5cc00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af013c`](#insn-00af013c)

~~~json
{
  "source": "00af013c",
  "target": "00c5cc10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0140`](#insn-00af0140)

~~~json
{
  "source": "00af0140",
  "target": "Stack[-0x180]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0144`](#insn-00af0144)

~~~json
{
  "source": "00af0144",
  "target": "00af0150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0148`](#insn-00af0148)

~~~json
{
  "source": "00af0148",
  "target": "Stack[-0x170]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af014c`](#insn-00af014c)

~~~json
{
  "source": "00af014c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0150`](#insn-00af0150)

~~~json
{
  "source": "00af0150",
  "target": "Stack[-0x198]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0154`](#insn-00af0154)

~~~json
{
  "source": "00af0154",
  "target": "00af0160",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0158`](#insn-00af0158)

~~~json
{
  "source": "00af0158",
  "target": "Stack[-0x190]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af015c`](#insn-00af015c)

~~~json
{
  "source": "00af015c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af0164`](#insn-00af0164)

~~~json
{
  "source": "00af0164",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af016c`](#insn-00af016c)

~~~json
{
  "source": "00af016c",
  "target": "00af01cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0170`](#insn-00af0170)

~~~json
{
  "source": "00af0170",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0174`](#insn-00af0174)

~~~json
{
  "source": "00af0174",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af0178`](#insn-00af0178)

~~~json
{
  "source": "00af0178",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af017c`](#insn-00af017c)

~~~json
{
  "source": "00af017c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af01cc`](#insn-00af01cc)

~~~json
{
  "source": "00af01cc",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

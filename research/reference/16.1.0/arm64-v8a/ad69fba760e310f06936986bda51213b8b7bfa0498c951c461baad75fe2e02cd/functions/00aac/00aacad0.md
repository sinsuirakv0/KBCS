# 00aacad0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aa978c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md) · 移動量 `+0x3344`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-7a6ea7a3cf40d1cf6556a304b002f9f2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aacad0",
  "name": "FUN_00aacad0",
  "size": 1036,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "173f994117282511b057ff5cfc385519e6f6eceb5d887cb15a294c92e576b5b2",
  "source_text_sha256": "173f994117282511b057ff5cfc385519e6f6eceb5d887cb15a294c92e576b5b2",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aacad0",
        "00aaced7"
      ],
      [
        "00aad020",
        "00aad023"
      ]
    ],
    "bytes_sha256": "715c3e7456436fd7ffb08db002cf179f3a742d3bd2a27a6d7811e0e658227d63",
    "instruction_count": 259,
    "instruction_bytes": 1036,
    "body_bytes": 1036,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aa8450](../00aa8/00aa8450.md)

## 呼び出し先

- [00444ed0](../00444/00444ed0.md)
- [00664a24](../00664/00664a24.md)
- [00786918](../00786/00786918.md)
- [00854db4](../00854/00854db4.md)
- [0087cdf0](../0087c/0087cdf0.md)
- [00ab27f8](../00ab2/00ab27f8.md)
- [00ab2b20](../00ab2/00ab2b20.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f480](../00c5f/00c5f480.md)
- [00c5f490](../00c5f/00c5f490.md)
- [00c5f540](../00c5f/00c5f540.md)

## 関連文字列（未確認候補）

~~~text
"BarrierBreaker"
"BcResSortieCatCannon"
"Type"
"map::at:  key not found"
"sec1_id"
"sec1_type"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 6751 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void FUN_00aacad0(void)

{
  long lVar1;
  long lVar2;
  int *piVar3;
  long *plVar4;
  undefined1 auStack_180 [24];
  long **local_168;
  long *local_160;
  undefined8 uStack_158;
  undefined4 local_150 [2];
  undefined *local_148;
  char *local_138;
  uint local_130;
  undefined1 uStack_12c;
  undefined2 local_12b;
  undefined1 local_129;
  undefined8 local_128;
  void *local_120;
  char *local_118;
  uint local_110;
  undefined1 uStack_10c;
  undefined1 local_10b;
  undefined8 local_108;
  void *local_100;
  undefined4 local_f8 [2];
  byte local_f0;
  undefined4 local_ef;
  undefined1 local_eb;
  void *local_e0;
  undefined4 local_d8 [2];
  byte local_d0;
  undefined4 local_cf;
  undefined3 uStack_cb;
  undefined1 local_c8;
  void *local_c0;
  undefined4 local_b8 [2];
  byte local_b0;
  undefined4 local_af;
  undefined2 local_ab;
  void *local_a0;
  undefined4 local_98 [2];
  byte local_90;
  undefined4 local_8f;
  undefined2 local_8b;
  undefined1 local_89;
  void *local_80;
  undefined4 local_78 [2];
  byte local_70;
  char local_6f [6];
  char acStack_69 [2];
  char acStack_67 [6];
  undefined1 local_61;
  void *local_60;
  undefined4 local_58 [2];
  byte local_50;
  undefined4 local_4f;
  undefined1 local_4b;
  undefined1 local_4a;
  void *local_40;
  long local_38;
  
                    /* try { // try from 00aacad4 to 00bacadb has its CatchHandler @ 00aacbcc */
                    /* try { // try from 00aacadc to 00bacb2f has its CatchHandler @ 00aaca74 */
  lVar1 = tpidr_el0;
  local_38 = *(long *)(lVar1 + 0x28);
  local_12b = 0x6c61;
  local_90 = 0xc;
  uStack_10c = 0x77;
  local_130 = 0x726f4e0c;
  uStack_12c = 0x6d;
                    /* try { // try from 00aacb30 to 00bacb33 has its CatchHandler @ 00aacbcc */
  local_f8[0] = 2;
  local_8f = 0x626d6f5a;
  local_118 = (char *)CONCAT44(local_118._4_4_,1);
  local_ab = 0x6c;
                    /* try { // try from 00aacb50 to 00bacb5b has its CatchHandler @ 00aacbc4 */
  local_8b = 0x6569;
                    /* try { // try from 00aacb5c to 00bacbbf has its CatchHandler @ 00aaca74 */
  local_110 = 0x6f6c5308;
  local_f0 = 8;
  local_78[0] = 6;
  local_af = 0x6174654d;
  local_70 = 0x1c;
  local_ef = 0x6c6c6157;
  local_98[0] = 5;
  local_d8[0] = 3;
  local_d0 = 0xe;
  local_6f = (char  [6])s_BarrierBreaker_002c1503._0_6_;
  acStack_69 = (char  [2])s_BarrierBreaker_002c1503._6_2_;
  acStack_67 = (char  [6])s_BarrierBreaker_002c1503._8_6_;
  local_58[0] = 7;
                    /* try { // try from 00aacbc0 to 00bacbc3 has its CatchHandler @ 00aacbc4 */
                    /* catch() { ... } // from try @ 00aacb50 with catch @ 00aacbc4
                       catch() { ... } // from try @ 00aacbc0 with catch @ 00aacbc4
                       try { // try from 00aacbc4 to 00bacbfb has its CatchHandler @ 00aaca74 */
                    /* catch() { ... } // from try @ 00aacad4 with catch @ 00aacbcc
                       catch() { ... } // from try @ 00aacb30 with catch @ 00aacbcc */
  local_4b = 0x65;
  local_cf = 0x6e756854;
  uStack_cb = 0x726564;
  local_4f = 0x73727543;
  local_b8[0] = 4;
  local_138 = (char *)((ulong)local_138 & 0xffffffff00000000);
  local_129 = 0;
  local_10b = 0;
  local_eb = 0;
  local_c8 = 0;
  local_b0 = 10;
  local_89 = 0;
  local_61 = 0;
  local_50 = 10;
  local_4a = 0;
  local_160 = (long *)0x0;
  uStack_158 = 0;
                    /* try { // try from 00aacc24 to 00bacc83 has its CatchHandler @ 00aacc24
                       catch() { ... } // from try @ 00aacc24 with catch @ 00aacc24
                       catch() { ... } // from try @ 00aacc90 with catch @ 00aacc24 */
  local_168 = &local_160;
  FUN_00ab27f8(&local_168,&local_160,&local_138,&local_138);
  FUN_00ab27f8(&local_168,&local_160,&local_118,&local_118);
  FUN_00ab27f8(&local_168,&local_160,local_f8,local_f8);
  FUN_00ab27f8(&local_168,&local_160,local_d8,local_d8);
                    /* try { // try from 00aacc84 to 00bacc8f has its CatchHandler @ 00aacd54 */
  FUN_00ab27f8(&local_168,&local_160,local_b8,local_b8);
                    /* try { // try from 00aacc90 to 00bacd9b has its CatchHandler @ 00aacc24 */
  FUN_00ab27f8(&local_168,&local_160,local_98,local_98);
  FUN_00ab27f8(&local_168,&local_160,local_78,local_78);
  FUN_00ab27f8(&local_168,&local_160,local_58,local_58);
  if ((local_50 & 1) != 0) {
    _ZdlPv(local_40);
  }
  if ((local_70 & 1) != 0) {
    _ZdlPv(local_60);
  }
  if ((local_90 & 1) != 0) {
    _ZdlPv(local_80);
  }
  if ((local_b0 & 1) != 0) {
    _ZdlPv(local_a0);
  }
  if ((local_d0 & 1) != 0) {
    _ZdlPv(local_c0);
  }
  if ((local_f0 & 1) != 0) {
                    /* try { // try from 00aaceb8 to 00bacf03 has its CatchHandler @ 00aaceb8
                       catch() { ... } // from try @ 00aaceb8 with catch @ 00aaceb8
                       catch() { ... } // from try @ 00aacf60 with catch @ 00aaceb8 */
    _ZdlPv(local_e0);
  }
  if ((local_110 & 1) != 0) {
    _ZdlPv(local_100);
  }
  if ((local_130 & 1) != 0) {
    _ZdlPv(local_120);
  }
  local_138 = "sec1_type";
  local_130 = 0;
  local_128 = 0;
  local_150[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_150,4);
  local_148 = &DAT_002c26ee;
  _ZN8firebase7VariantaSEOS0_(&local_130,local_150);
                    /* catch() { ... } // from try @ 00aacc84 with catch @ 00aacd54 */
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_150,0);
  lVar2 = FUN_00854db4();
  piVar3 = (int *)FUN_00664a24(lVar2 + 0x22d0);
  if (local_160 != (long *)0x0) {
    plVar4 = local_160;
    do {
      while (*piVar3 < (int)plVar4[4]) {
        plVar4 = (long *)*plVar4;
        if (plVar4 == (long *)0x0) goto LAB_00aacda0;
      }
      if (*piVar3 <= (int)plVar4[4]) {
        FUN_00786918(auStack_180,plVar4 + 5);
        local_118 = "sec1_id";
        local_110 = 0;
        local_108 = 0;
        _ZN8firebase7VariantaSERKS0_(&local_110,auStack_180);
        _ZN8firebase7Variant5ClearENS0_4TypeE(auStack_180,0);
        lVar2 = FUN_00854db4();
        FUN_0087cdf0(*(undefined8 *)(lVar2 + 0x22b8),"BcResSortieCatCannon",&local_138,2);
        _ZN8firebase7Variant5ClearENS0_4TypeE(&local_110,0);
        _ZN8firebase7Variant5ClearENS0_4TypeE(&local_130,0);
        FUN_00ab2b20(&local_168,local_160);
        if (*(long *)(lVar1 + 0x28) == local_38) {
          return;
        }
        goto LAB_00aad020;
      }
      plVar4 = (long *)plVar4[1];
    } while (plVar4 != (long *)0x0);
  }
LAB_00aacda0:
  if (*(long *)(lVar1 + 0x28) == local_38) {
                    /* WARNING: Subroutine does not return */
    FUN_00444ed0("map::at:  key not found");
  }
LAB_00aad020:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aacad0"></a> `00aacad0` | `ff 03 06 d1` | sub sp,sp,#0x180 | `FALL_THROUGH`
<a id="insn-00aacad4"></a> `00aacad4` | `fd 7b 15 a9` | stp x29,x30,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00aacad8"></a> `00aacad8` | `fc 57 16 a9` | stp x28,x21,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00aacadc"></a> `00aacadc` | `f4 4f 17 a9` | stp x20,x19,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00aacae0"></a> `00aacae0` | `fd 43 05 91` | add x29,sp,#0x150 | `FALL_THROUGH`
<a id="insn-00aacae4"></a> `00aacae4` | `54 d0 3b d5` | mrs x20,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aacae8"></a> `00aacae8` | `2a 8c 8d 52` | mov w10,#0x6c61 | `FALL_THROUGH`
<a id="insn-00aacaec"></a> `00aacaec` | `c9 e9 8d 52` | mov w9,#0x6f4e | `FALL_THROUGH`
<a id="insn-00aacaf0"></a> `00aacaf0` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aacaf4"></a> `00aacaf4` | `49 ae ad 72` | movk w9,#0x6d72, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacaf8"></a> `00aacaf8` | `f5 23 01 91` | add x21,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aacafc"></a> `00aacafc` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aacb00"></a> `00aacb00` | `88 01 80 52` | mov w8,#0xc | `FALL_THROUGH`
<a id="insn-00aacb04"></a> `00aacb04` | `ea 53 05 78` | sturh w10,[sp, #0x55] | `FALL_THROUGH`
<a id="insn-00aacb08"></a> `00aacb08` | `6a 8a 8d 52` | mov w10,#0x6c53 | `FALL_THROUGH`
<a id="insn-00aacb0c"></a> `00aacb0c` | `e8 43 01 39` | strb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aacb10"></a> `00aacb10` | `ea ed ae 72` | movk w10,#0x776f, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacb14"></a> `00aacb14` | `e8 c3 03 39` | strb w8,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00aacb18"></a> `00aacb18` | `48 eb 8d 52` | mov w8,#0x6f5a | `FALL_THROUGH`
<a id="insn-00aacb1c"></a> `00aacb1c` | `ea 13 07 b8` | stur w10,[sp, #0x71] | `FALL_THROUGH`
<a id="insn-00aacb20"></a> `00aacb20` | `4a 00 80 52` | mov w10,#0x2 | `FALL_THROUGH`
<a id="insn-00aacb24"></a> `00aacb24` | `a8 4d ac 72` | movk w8,#0x626d, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacb28"></a> `00aacb28` | `e9 13 05 b8` | stur w9,[sp, #0x51] | `FALL_THROUGH`
<a id="insn-00aacb2c"></a> `00aacb2c` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00aacb30"></a> `00aacb30` | `ea 8b 00 b9` | str w10,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00aacb34"></a> `00aacb34` | `8a 0d 80 52` | mov w10,#0x6c | `FALL_THROUGH`
<a id="insn-00aacb38"></a> `00aacb38` | `a8 92 0a b8` | stur w8,[x21, #0xa9] | `FALL_THROUGH`
<a id="insn-00aacb3c"></a> `00aacb3c` | `28 ad 8c 52` | mov w8,#0x6569 | `FALL_THROUGH`
<a id="insn-00aacb40"></a> `00aacb40` | `e9 6b 00 b9` | str w9,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00aacb44"></a> `00aacb44` | `09 01 80 52` | mov w9,#0x8 | `FALL_THROUGH`
<a id="insn-00aacb48"></a> `00aacb48` | `aa d2 08 78` | sturh w10,[x21, #0x8d] | `FALL_THROUGH`
<a id="insn-00aacb4c"></a> `00aacb4c` | `aa a9 8c 52` | mov w10,#0x654d | `FALL_THROUGH`
<a id="insn-00aacb50"></a> `00aacb50` | `a8 d2 0a 78` | sturh w8,[x21, #0xad] | `FALL_THROUGH`
<a id="insn-00aacb54"></a> `00aacb54` | `c8 00 80 52` | mov w8,#0x6 | `FALL_THROUGH`
<a id="insn-00aacb58"></a> `00aacb58` | `8a 2e ac 72` | movk w10,#0x6174, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacb5c"></a> `00aacb5c` | `e9 c3 01 39` | strb w9,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00aacb60"></a> `00aacb60` | `e9 43 02 39` | strb w9,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00aacb64"></a> `00aacb64` | `e9 2a 8c 52` | mov w9,#0x6157 | `FALL_THROUGH`
<a id="insn-00aacb68"></a> `00aacb68` | `e8 0b 01 b9` | str w8,[sp, #0x108] | `FALL_THROUGH`
<a id="insn-00aacb6c"></a> `00aacb6c` | `88 03 80 52` | mov w8,#0x1c | `FALL_THROUGH`
<a id="insn-00aacb70"></a> `00aacb70` | `89 8d ad 72` | movk w9,#0x6c6c, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacb74"></a> `00aacb74` | `aa 92 08 b8` | stur w10,[x21, #0x89] | `FALL_THROUGH`
<a id="insn-00aacb78"></a> `00aacb78` | `aa 00 80 52` | mov w10,#0x5 | `FALL_THROUGH`
<a id="insn-00aacb7c"></a> `00aacb7c` | `e8 43 04 39` | strb w8,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00aacb80"></a> `00aacb80` | `a8 c0 ff b0` | adrp x8,0x2c1000 | `FALL_THROUGH`
<a id="insn-00aacb84"></a> `00aacb84` | `08 0d 14 91` | add x8,x8,#0x503 | `FALL_THROUGH`
<a id="insn-00aacb88"></a> `00aacb88` | `a9 92 04 b8` | stur w9,[x21, #0x49] | `FALL_THROUGH`
<a id="insn-00aacb8c"></a> `00aacb8c` | `69 00 80 52` | mov w9,#0x3 | `FALL_THROUGH`
<a id="insn-00aacb90"></a> `00aacb90` | `ea eb 00 b9` | str w10,[sp, #0xe8] | `FALL_THROUGH`
<a id="insn-00aacb94"></a> `00aacb94` | `0a 01 40 f9` | ldr x10,[x8] | `FALL_THROUGH`
<a id="insn-00aacb98"></a> `00aacb98` | `08 61 40 f8` | ldur x8,[x8, #0x6] | `FALL_THROUGH`
<a id="insn-00aacb9c"></a> `00aacb9c` | `e9 ab 00 b9` | str w9,[sp, #0xa8] | `FALL_THROUGH`
<a id="insn-00aacba0"></a> `00aacba0` | `c9 01 80 52` | mov w9,#0xe | `FALL_THROUGH`
<a id="insn-00aacba4"></a> `00aacba4` | `e9 c3 02 39` | strb w9,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aacba8"></a> `00aacba8` | `89 0a 8d 52` | mov w9,#0x6854 | `FALL_THROUGH`
<a id="insn-00aacbac"></a> `00aacbac` | `aa 92 0c f8` | stur x10,[x21, #0xc9] | `FALL_THROUGH`
<a id="insn-00aacbb0"></a> `00aacbb0` | `a9 ce ad 72` | movk w9,#0x6e75, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacbb4"></a> `00aacbb4` | `a8 f2 0c f8` | stur x8,[x21, #0xcf] | `FALL_THROUGH`
<a id="insn-00aacbb8"></a> `00aacbb8` | `e8 00 80 52` | mov w8,#0x7 | `FALL_THROUGH`
<a id="insn-00aacbbc"></a> `00aacbbc` | `e8 2b 01 b9` | str w8,[sp, #0x128] | `FALL_THROUGH`
<a id="insn-00aacbc0"></a> `00aacbc0` | `a8 0c 80 52` | mov w8,#0x65 | `FALL_THROUGH`
<a id="insn-00aacbc4"></a> `00aacbc4` | `a9 92 06 b8` | stur w9,[x21, #0x69] | `FALL_THROUGH`
<a id="insn-00aacbc8"></a> `00aacbc8` | `c9 8d 8c 52` | mov w9,#0x646e | `FALL_THROUGH`
<a id="insn-00aacbcc"></a> `00aacbcc` | `e8 d7 04 39` | strb w8,[sp, #0x135] | `FALL_THROUGH`
<a id="insn-00aacbd0"></a> `00aacbd0` | `68 a8 8e 52` | mov w8,#0x7543 | `FALL_THROUGH`
<a id="insn-00aacbd4"></a> `00aacbd4` | `a9 4c ae 72` | movk w9,#0x7265, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacbd8"></a> `00aacbd8` | `48 6e ae 72` | movk w8,#0x7372, LSL #16 | `FALL_THROUGH`
<a id="insn-00aacbdc"></a> `00aacbdc` | `e9 b7 00 b9` | str w9,[sp, #0xb4] | `FALL_THROUGH`
<a id="insn-00aacbe0"></a> `00aacbe0` | `89 00 80 52` | mov w9,#0x4 | `FALL_THROUGH`
<a id="insn-00aacbe4"></a> `00aacbe4` | `a8 92 0e b8` | stur w8,[x21, #0xe9] | `FALL_THROUGH`
<a id="insn-00aacbe8"></a> `00aacbe8` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacbec"></a> `00aacbec` | `e9 cb 00 b9` | str w9,[sp, #0xc8] | `FALL_THROUGH`
<a id="insn-00aacbf0"></a> `00aacbf0` | `49 01 80 52` | mov w9,#0xa | `FALL_THROUGH`
<a id="insn-00aacbf4"></a> `00aacbf4` | `13 21 00 91` | add x19,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00aacbf8"></a> `00aacbf8` | `ff 4b 00 b9` | str wzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aacbfc"></a> `00aacbfc` | `ff 5f 01 39` | strb wzr,[sp, #0x57] | `FALL_THROUGH`
<a id="insn-00aacc00"></a> `00aacc00` | `ff d7 01 39` | strb wzr,[sp, #0x75] | `FALL_THROUGH`
<a id="insn-00aacc04"></a> `00aacc04` | `ff 57 02 39` | strb wzr,[sp, #0x95] | `FALL_THROUGH`
<a id="insn-00aacc08"></a> `00aacc08` | `ff e3 02 39` | strb wzr,[sp, #0xb8] | `FALL_THROUGH`
<a id="insn-00aacc0c"></a> `00aacc0c` | `e9 43 03 39` | strb w9,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aacc10"></a> `00aacc10` | `ff df 03 39` | strb wzr,[sp, #0xf7] | `FALL_THROUGH`
<a id="insn-00aacc14"></a> `00aacc14` | `ff 7f 04 39` | strb wzr,[sp, #0x11f] | `FALL_THROUGH`
<a id="insn-00aacc18"></a> `00aacc18` | `e9 c3 04 39` | strb w9,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00aacc1c"></a> `00aacc1c` | `ff db 04 39` | strb wzr,[sp, #0x136] | `FALL_THROUGH`
<a id="insn-00aacc20"></a> `00aacc20` | `ff 7f 02 a9` | stp xzr,xzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aacc24"></a> `00aacc24` | `f3 0f 00 f9` | str x19,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00aacc28"></a> `00aacc28` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc2c"></a> `00aacc2c` | `e2 23 01 91` | add x2,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aacc30"></a> `00aacc30` | `e3 23 01 91` | add x3,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aacc34"></a> `00aacc34` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc38"></a> `00aacc38` | `f0 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacc3c"></a> `00aacc3c` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc40"></a> `00aacc40` | `a2 82 00 91` | add x2,x21,#0x20 | `FALL_THROUGH`
<a id="insn-00aacc44"></a> `00aacc44` | `a3 82 00 91` | add x3,x21,#0x20 | `FALL_THROUGH`
<a id="insn-00aacc48"></a> `00aacc48` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc4c"></a> `00aacc4c` | `eb 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacc50"></a> `00aacc50` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc54"></a> `00aacc54` | `a2 02 01 91` | add x2,x21,#0x40 | `FALL_THROUGH`
<a id="insn-00aacc58"></a> `00aacc58` | `a3 02 01 91` | add x3,x21,#0x40 | `FALL_THROUGH`
<a id="insn-00aacc5c"></a> `00aacc5c` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc60"></a> `00aacc60` | `e6 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacc64"></a> `00aacc64` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc68"></a> `00aacc68` | `a2 82 01 91` | add x2,x21,#0x60 | `FALL_THROUGH`
<a id="insn-00aacc6c"></a> `00aacc6c` | `a3 82 01 91` | add x3,x21,#0x60 | `FALL_THROUGH`
<a id="insn-00aacc70"></a> `00aacc70` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc74"></a> `00aacc74` | `e1 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacc78"></a> `00aacc78` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc7c"></a> `00aacc7c` | `a2 02 02 91` | add x2,x21,#0x80 | `FALL_THROUGH`
<a id="insn-00aacc80"></a> `00aacc80` | `a3 02 02 91` | add x3,x21,#0x80 | `FALL_THROUGH`
<a id="insn-00aacc84"></a> `00aacc84` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc88"></a> `00aacc88` | `dc 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacc8c"></a> `00aacc8c` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacc90"></a> `00aacc90` | `a2 82 02 91` | add x2,x21,#0xa0 | `FALL_THROUGH`
<a id="insn-00aacc94"></a> `00aacc94` | `a3 82 02 91` | add x3,x21,#0xa0 | `FALL_THROUGH`
<a id="insn-00aacc98"></a> `00aacc98` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aacc9c"></a> `00aacc9c` | `d7 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aacca0"></a> `00aacca0` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aacca4"></a> `00aacca4` | `a2 02 03 91` | add x2,x21,#0xc0 | `FALL_THROUGH`
<a id="insn-00aacca8"></a> `00aacca8` | `a3 02 03 91` | add x3,x21,#0xc0 | `FALL_THROUGH`
<a id="insn-00aaccac"></a> `00aaccac` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aaccb0"></a> `00aaccb0` | `d2 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aaccb4"></a> `00aaccb4` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aaccb8"></a> `00aaccb8` | `a2 82 03 91` | add x2,x21,#0xe0 | `FALL_THROUGH`
<a id="insn-00aaccbc"></a> `00aaccbc` | `a3 82 03 91` | add x3,x21,#0xe0 | `FALL_THROUGH`
<a id="insn-00aaccc0"></a> `00aaccc0` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00aaccc4"></a> `00aaccc4` | `cd 16 00 94` | bl 0x00ab27f8 | `UNCONDITIONAL_CALL`
<a id="insn-00aaccc8"></a> `00aaccc8` | `e8 c3 44 39` | ldrb w8,[sp, #0x130] | `FALL_THROUGH`
<a id="insn-00aacccc"></a> `00aacccc` | `c8 0c 00 37` | tbnz w8,#0x0,0x00aace64 | `CONDITIONAL_JUMP`
<a id="insn-00aaccd0"></a> `00aaccd0` | `e8 43 44 39` | ldrb w8,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00aaccd4"></a> `00aaccd4` | `08 0d 00 37` | tbnz w8,#0x0,0x00aace74 | `CONDITIONAL_JUMP`
<a id="insn-00aaccd8"></a> `00aaccd8` | `e8 c3 43 39` | ldrb w8,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00aaccdc"></a> `00aaccdc` | `48 0d 00 37` | tbnz w8,#0x0,0x00aace84 | `CONDITIONAL_JUMP`
<a id="insn-00aacce0"></a> `00aacce0` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aacce4"></a> `00aacce4` | `88 0d 00 37` | tbnz w8,#0x0,0x00aace94 | `CONDITIONAL_JUMP`
<a id="insn-00aacce8"></a> `00aacce8` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aaccec"></a> `00aaccec` | `c8 0d 00 37` | tbnz w8,#0x0,0x00aacea4 | `CONDITIONAL_JUMP`
<a id="insn-00aaccf0"></a> `00aaccf0` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00aaccf4"></a> `00aaccf4` | `08 0e 00 37` | tbnz w8,#0x0,0x00aaceb4 | `CONDITIONAL_JUMP`
<a id="insn-00aaccf8"></a> `00aaccf8` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00aaccfc"></a> `00aaccfc` | `48 0e 00 37` | tbnz w8,#0x0,0x00aacec4 | `CONDITIONAL_JUMP`
<a id="insn-00aacd00"></a> `00aacd00` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aacd04"></a> `00aacd04` | `68 00 00 36` | tbz w8,#0x0,0x00aacd10 | `CONDITIONAL_JUMP`
<a id="insn-00aacd08"></a> `00aacd08` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00aacd0c"></a> `00aacd0c` | `7d bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd10"></a> `00aacd10` | `08 c0 ff f0` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-00aacd14"></a> `00aacd14` | `08 6d 1e 91` | add x8,x8,#0x79b | `FALL_THROUGH`
<a id="insn-00aacd18"></a> `00aacd18` | `f5 23 01 91` | add x21,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aacd1c"></a> `00aacd1c` | `e8 27 00 f9` | str x8,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aacd20"></a> `00aacd20` | `ff 53 00 b9` | str wzr,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aacd24"></a> `00aacd24` | `ff 2f 00 f9` | str xzr,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00aacd28"></a> `00aacd28` | `ff 33 00 b9` | str wzr,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00aacd2c"></a> `00aacd2c` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00aacd30"></a> `00aacd30` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aacd34"></a> `00aacd34` | `d3 c9 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd38"></a> `00aacd38` | `a8 c0 ff d0` | adrp x8,0x2c2000 | `FALL_THROUGH`
<a id="insn-00aacd3c"></a> `00aacd3c` | `08 b9 1b 91` | add x8,x8,#0x6ee | `FALL_THROUGH`
<a id="insn-00aacd40"></a> `00aacd40` | `a0 22 00 91` | add x0,x21,#0x8 | `FALL_THROUGH`
<a id="insn-00aacd44"></a> `00aacd44` | `e1 c3 00 91` | add x1,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00aacd48"></a> `00aacd48` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00aacd4c"></a> `00aacd4c` | `d1 c9 06 94` | bl 0x00c5f490 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd50"></a> `00aacd50` | `e0 c3 00 91` | add x0,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00aacd54"></a> `00aacd54` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aacd58"></a> `00aacd58` | `ca c9 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd5c"></a> `00aacd5c` | `16 a0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd60"></a> `00aacd60` | `08 5a 84 52` | mov w8,#0x22d0 | `FALL_THROUGH`
<a id="insn-00aacd64"></a> `00aacd64` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00aacd68"></a> `00aacd68` | `2f df ee 97` | bl 0x00664a24 | `UNCONDITIONAL_CALL`
<a id="insn-00aacd6c"></a> `00aacd6c` | `e8 13 40 f9` | ldr x8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aacd70"></a> `00aacd70` | `88 01 00 b4` | cbz x8,0x00aacda0 | `CONDITIONAL_JUMP`
<a id="insn-00aacd74"></a> `00aacd74` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00aacd78"></a> `00aacd78` | `03 00 00 14` | b 0x00aacd84 | `UNCONDITIONAL_JUMP`
<a id="insn-00aacd7c"></a> `00aacd7c` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00aacd80"></a> `00aacd80` | `08 01 00 b4` | cbz x8,0x00aacda0 | `CONDITIONAL_JUMP`
<a id="insn-00aacd84"></a> `00aacd84` | `0a 21 40 b9` | ldr w10,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00aacd88"></a> `00aacd88` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00aacd8c"></a> `00aacd8c` | `8b ff ff 54` | b.lt 0x00aacd7c | `CONDITIONAL_JUMP`
<a id="insn-00aacd90"></a> `00aacd90` | `5f 01 09 6b` | cmp w10,w9 | `FALL_THROUGH`
<a id="insn-00aacd94"></a> `00aacd94` | `4a 01 00 54` | b.ge 0x00aacdbc | `CONDITIONAL_JUMP`
<a id="insn-00aacd98"></a> `00aacd98` | `08 05 40 f9` | ldr x8,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00aacd9c"></a> `00aacd9c` | `48 ff ff b5` | cbnz x8,0x00aacd84 | `CONDITIONAL_JUMP`
<a id="insn-00aacda0"></a> `00aacda0` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aacda4"></a> `00aacda4` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aacda8"></a> `00aacda8` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aacdac"></a> `00aacdac` | `a1 13 00 54` | b.ne 0x00aad020 | `CONDITIONAL_JUMP`
<a id="insn-00aacdb0"></a> `00aacdb0` | `a0 bf ff 90` | adrp x0,0x2a0000 | `FALL_THROUGH`
<a id="insn-00aacdb4"></a> `00aacdb4` | `00 c0 38 91` | add x0,x0,#0xe30 | `FALL_THROUGH`
<a id="insn-00aacdb8"></a> `00aacdb8` | `46 60 e6 97` | bl 0x00444ed0 | `CALL_TERMINATOR`
<a id="insn-00aacdbc"></a> `00aacdbc` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aacdc0"></a> `00aacdc0` | `01 a1 00 91` | add x1,x8,#0x28 | `FALL_THROUGH`
<a id="insn-00aacdc4"></a> `00aacdc4` | `d5 66 f3 97` | bl 0x00786918 | `UNCONDITIONAL_CALL`
<a id="insn-00aacdc8"></a> `00aacdc8` | `28 c0 ff d0` | adrp x8,0x2b2000 | `FALL_THROUGH`
<a id="insn-00aacdcc"></a> `00aacdcc` | `08 e9 2b 91` | add x8,x8,#0xafa | `FALL_THROUGH`
<a id="insn-00aacdd0"></a> `00aacdd0` | `f5 23 01 91` | add x21,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aacdd4"></a> `00aacdd4` | `e8 37 00 f9` | str x8,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00aacdd8"></a> `00aacdd8` | `ff 73 00 b9` | str wzr,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00aacddc"></a> `00aacddc` | `ff 3f 00 f9` | str xzr,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00aacde0"></a> `00aacde0` | `a0 a2 00 91` | add x0,x21,#0x28 | `FALL_THROUGH`
<a id="insn-00aacde4"></a> `00aacde4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aacde8"></a> `00aacde8` | `d6 c9 06 94` | bl 0x00c5f540 | `UNCONDITIONAL_CALL`
<a id="insn-00aacdec"></a> `00aacdec` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aacdf0"></a> `00aacdf0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aacdf4"></a> `00aacdf4` | `a3 c9 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aacdf8"></a> `00aacdf8` | `ef 9f f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aacdfc"></a> `00aacdfc` | `00 5c 51 f9` | ldr x0,[x0, #0x22b8] | `FALL_THROUGH`
<a id="insn-00aace00"></a> `00aace00` | `81 c0 ff f0` | adrp x1,0x2bf000 | `FALL_THROUGH`
<a id="insn-00aace04"></a> `00aace04` | `21 54 05 91` | add x1,x1,#0x155 | `FALL_THROUGH`
<a id="insn-00aace08"></a> `00aace08` | `e2 23 01 91` | add x2,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aace0c"></a> `00aace0c` | `43 00 80 52` | mov w3,#0x2 | `FALL_THROUGH`
<a id="insn-00aace10"></a> `00aace10` | `f3 23 01 91` | add x19,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aace14"></a> `00aace14` | `f7 3f f7 97` | bl 0x0087cdf0 | `UNCONDITIONAL_CALL`
<a id="insn-00aace18"></a> `00aace18` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00aace1c"></a> `00aace1c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aace20"></a> `00aace20` | `98 c9 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aace24"></a> `00aace24` | `e8 23 01 91` | add x8,sp,#0x48 | `FALL_THROUGH`
<a id="insn-00aace28"></a> `00aace28` | `00 21 00 91` | add x0,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00aace2c"></a> `00aace2c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aace30"></a> `00aace30` | `94 c9 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aace34"></a> `00aace34` | `e1 13 40 f9` | ldr x1,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aace38"></a> `00aace38` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aace3c"></a> `00aace3c` | `39 17 00 94` | bl 0x00ab2b20 | `UNCONDITIONAL_CALL`
<a id="insn-00aace40"></a> `00aace40` | `88 16 40 f9` | ldr x8,[x20, #0x28] | `FALL_THROUGH`
<a id="insn-00aace44"></a> `00aace44` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aace48"></a> `00aace48` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aace4c"></a> `00aace4c` | `a1 0e 00 54` | b.ne 0x00aad020 | `CONDITIONAL_JUMP`
<a id="insn-00aace50"></a> `00aace50` | `f4 4f 57 a9` | ldp x20,x19,[sp, #0x170] | `FALL_THROUGH`
<a id="insn-00aace54"></a> `00aace54` | `fc 57 56 a9` | ldp x28,x21,[sp, #0x160] | `FALL_THROUGH`
<a id="insn-00aace58"></a> `00aace58` | `fd 7b 55 a9` | ldp x29,x30,[sp, #0x150] | `FALL_THROUGH`
<a id="insn-00aace5c"></a> `00aace5c` | `ff 03 06 91` | add sp,sp,#0x180 | `FALL_THROUGH`
<a id="insn-00aace60"></a> `00aace60` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aace64"></a> `00aace64` | `e0 a3 40 f9` | ldr x0,[sp, #0x140] | `FALL_THROUGH`
<a id="insn-00aace68"></a> `00aace68` | `26 bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aace6c"></a> `00aace6c` | `e8 43 44 39` | ldrb w8,[sp, #0x110] | `FALL_THROUGH`
<a id="insn-00aace70"></a> `00aace70` | `48 f3 07 36` | tbz w8,#0x0,0x00aaccd8 | `CONDITIONAL_JUMP`
<a id="insn-00aace74"></a> `00aace74` | `e0 93 40 f9` | ldr x0,[sp, #0x120] | `FALL_THROUGH`
<a id="insn-00aace78"></a> `00aace78` | `22 bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aace7c"></a> `00aace7c` | `e8 c3 43 39` | ldrb w8,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00aace80"></a> `00aace80` | `08 f3 07 36` | tbz w8,#0x0,0x00aacce0 | `CONDITIONAL_JUMP`
<a id="insn-00aace84"></a> `00aace84` | `e0 83 40 f9` | ldr x0,[sp, #0x100] | `FALL_THROUGH`
<a id="insn-00aace88"></a> `00aace88` | `1e bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aace8c"></a> `00aace8c` | `e8 43 43 39` | ldrb w8,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aace90"></a> `00aace90` | `c8 f2 07 36` | tbz w8,#0x0,0x00aacce8 | `CONDITIONAL_JUMP`
<a id="insn-00aace94"></a> `00aace94` | `e0 73 40 f9` | ldr x0,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00aace98"></a> `00aace98` | `1a bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aace9c"></a> `00aace9c` | `e8 c3 42 39` | ldrb w8,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aacea0"></a> `00aacea0` | `88 f2 07 36` | tbz w8,#0x0,0x00aaccf0 | `CONDITIONAL_JUMP`
<a id="insn-00aacea4"></a> `00aacea4` | `e0 63 40 f9` | ldr x0,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aacea8"></a> `00aacea8` | `16 bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aaceac"></a> `00aaceac` | `e8 43 42 39` | ldrb w8,[sp, #0x90] | `FALL_THROUGH`
<a id="insn-00aaceb0"></a> `00aaceb0` | `48 f2 07 36` | tbz w8,#0x0,0x00aaccf8 | `CONDITIONAL_JUMP`
<a id="insn-00aaceb4"></a> `00aaceb4` | `e0 53 40 f9` | ldr x0,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aaceb8"></a> `00aaceb8` | `12 bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aacebc"></a> `00aacebc` | `e8 c3 41 39` | ldrb w8,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00aacec0"></a> `00aacec0` | `08 f2 07 36` | tbz w8,#0x0,0x00aacd00 | `CONDITIONAL_JUMP`
<a id="insn-00aacec4"></a> `00aacec4` | `e0 43 40 f9` | ldr x0,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00aacec8"></a> `00aacec8` | `0e bf 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00aacecc"></a> `00aacecc` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00aaced0"></a> `00aaced0` | `c8 f1 07 37` | tbnz w8,#0x0,0x00aacd08 | `CONDITIONAL_JUMP`
<a id="insn-00aaced4"></a> `00aaced4` | `8f ff ff 17` | b 0x00aacd10 | `UNCONDITIONAL_JUMP`
<a id="insn-00aad020"></a> `00aad020` | `c4 be 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aacad0`](#insn-00aacad0) 範囲 `[['00aacad0', '00aacad3']]`
  - `FALL_THROUGH` [`00aacad0`](#insn-00aacad0) → [`00aacad4`](#insn-00aacad4)
- ブロック [`00aacad4`](#insn-00aacad4) 範囲 `[['00aacad4', '00aacadb']]`
  - `FALL_THROUGH` [`00aacad8`](#insn-00aacad8) → [`00aacadc`](#insn-00aacadc)
- ブロック [`00aacadc`](#insn-00aacadc) 範囲 `[['00aacadc', '00aacb2f']]`
  - `FALL_THROUGH` [`00aacb2c`](#insn-00aacb2c) → [`00aacb30`](#insn-00aacb30)
- ブロック [`00aacb30`](#insn-00aacb30) 範囲 `[['00aacb30', '00aacb4f']]`
  - `FALL_THROUGH` [`00aacb4c`](#insn-00aacb4c) → [`00aacb50`](#insn-00aacb50)
- ブロック [`00aacb50`](#insn-00aacb50) 範囲 `[['00aacb50', '00aacb5b']]`
  - `FALL_THROUGH` [`00aacb58`](#insn-00aacb58) → [`00aacb5c`](#insn-00aacb5c)
- ブロック [`00aacb5c`](#insn-00aacb5c) 範囲 `[['00aacb5c', '00aacbbf']]`
  - `FALL_THROUGH` [`00aacbbc`](#insn-00aacbbc) → [`00aacbc0`](#insn-00aacbc0)
- ブロック [`00aacbc0`](#insn-00aacbc0) 範囲 `[['00aacbc0', '00aacbc3']]`
  - `FALL_THROUGH` [`00aacbc0`](#insn-00aacbc0) → [`00aacbc4`](#insn-00aacbc4)
- ブロック [`00aacbc4`](#insn-00aacbc4) 範囲 `[['00aacbc4', '00aacbcb']]`
  - `FALL_THROUGH` [`00aacbc8`](#insn-00aacbc8) → [`00aacbcc`](#insn-00aacbcc)
- ブロック [`00aacbcc`](#insn-00aacbcc) 範囲 `[['00aacbcc', '00aacc23']]`
  - `FALL_THROUGH` [`00aacc20`](#insn-00aacc20) → [`00aacc24`](#insn-00aacc24)
- ブロック [`00aacc24`](#insn-00aacc24) 範囲 `[['00aacc24', '00aacc83']]`
  - `FALL_THROUGH` [`00aacc80`](#insn-00aacc80) → [`00aacc84`](#insn-00aacc84)
- ブロック [`00aacc84`](#insn-00aacc84) 範囲 `[['00aacc84', '00aacc8f']]`
  - `FALL_THROUGH` [`00aacc8c`](#insn-00aacc8c) → [`00aacc90`](#insn-00aacc90)
- ブロック [`00aacc90`](#insn-00aacc90) 範囲 `[['00aacc90', '00aacccf']]`
  - `CONDITIONAL_JUMP` [`00aacccc`](#insn-00aacccc) → [`00aace64`](#insn-00aace64)
  - `FALL_THROUGH` [`00aacccc`](#insn-00aacccc) → [`00aaccd0`](#insn-00aaccd0)
- ブロック [`00aaccd0`](#insn-00aaccd0) 範囲 `[['00aaccd0', '00aaccd7']]`
  - `CONDITIONAL_JUMP` [`00aaccd4`](#insn-00aaccd4) → [`00aace74`](#insn-00aace74)
  - `FALL_THROUGH` [`00aaccd4`](#insn-00aaccd4) → [`00aaccd8`](#insn-00aaccd8)
- ブロック [`00aaccd8`](#insn-00aaccd8) 範囲 `[['00aaccd8', '00aaccdf']]`
  - `CONDITIONAL_JUMP` [`00aaccdc`](#insn-00aaccdc) → [`00aace84`](#insn-00aace84)
  - `FALL_THROUGH` [`00aaccdc`](#insn-00aaccdc) → [`00aacce0`](#insn-00aacce0)
- ブロック [`00aacce0`](#insn-00aacce0) 範囲 `[['00aacce0', '00aacce7']]`
  - `CONDITIONAL_JUMP` [`00aacce4`](#insn-00aacce4) → [`00aace94`](#insn-00aace94)
  - `FALL_THROUGH` [`00aacce4`](#insn-00aacce4) → [`00aacce8`](#insn-00aacce8)
- ブロック [`00aacce8`](#insn-00aacce8) 範囲 `[['00aacce8', '00aaccef']]`
  - `CONDITIONAL_JUMP` [`00aaccec`](#insn-00aaccec) → [`00aacea4`](#insn-00aacea4)
  - `FALL_THROUGH` [`00aaccec`](#insn-00aaccec) → [`00aaccf0`](#insn-00aaccf0)
- ブロック [`00aaccf0`](#insn-00aaccf0) 範囲 `[['00aaccf0', '00aaccf7']]`
  - `CONDITIONAL_JUMP` [`00aaccf4`](#insn-00aaccf4) → [`00aaceb4`](#insn-00aaceb4)
  - `FALL_THROUGH` [`00aaccf4`](#insn-00aaccf4) → [`00aaccf8`](#insn-00aaccf8)
- ブロック [`00aaccf8`](#insn-00aaccf8) 範囲 `[['00aaccf8', '00aaccff']]`
  - `CONDITIONAL_JUMP` [`00aaccfc`](#insn-00aaccfc) → [`00aacec4`](#insn-00aacec4)
  - `FALL_THROUGH` [`00aaccfc`](#insn-00aaccfc) → [`00aacd00`](#insn-00aacd00)
- ブロック [`00aacd00`](#insn-00aacd00) 範囲 `[['00aacd00', '00aacd07']]`
  - `CONDITIONAL_JUMP` [`00aacd04`](#insn-00aacd04) → [`00aacd10`](#insn-00aacd10)
  - `FALL_THROUGH` [`00aacd04`](#insn-00aacd04) → [`00aacd08`](#insn-00aacd08)
- ブロック [`00aacd08`](#insn-00aacd08) 範囲 `[['00aacd08', '00aacd0f']]`
  - `FALL_THROUGH` [`00aacd0c`](#insn-00aacd0c) → [`00aacd10`](#insn-00aacd10)
- ブロック [`00aacd10`](#insn-00aacd10) 範囲 `[['00aacd10', '00aacd53']]`
  - `FALL_THROUGH` [`00aacd50`](#insn-00aacd50) → [`00aacd54`](#insn-00aacd54)
- ブロック [`00aacd54`](#insn-00aacd54) 範囲 `[['00aacd54', '00aacd73']]`
  - `CONDITIONAL_JUMP` [`00aacd70`](#insn-00aacd70) → [`00aacda0`](#insn-00aacda0)
  - `FALL_THROUGH` [`00aacd70`](#insn-00aacd70) → [`00aacd74`](#insn-00aacd74)
- ブロック [`00aacd74`](#insn-00aacd74) 範囲 `[['00aacd74', '00aacd7b']]`
  - `UNCONDITIONAL_JUMP` [`00aacd78`](#insn-00aacd78) → [`00aacd84`](#insn-00aacd84)
- ブロック [`00aacd7c`](#insn-00aacd7c) 範囲 `[['00aacd7c', '00aacd83']]`
  - `CONDITIONAL_JUMP` [`00aacd80`](#insn-00aacd80) → [`00aacda0`](#insn-00aacda0)
  - `FALL_THROUGH` [`00aacd80`](#insn-00aacd80) → [`00aacd84`](#insn-00aacd84)
- ブロック [`00aacd84`](#insn-00aacd84) 範囲 `[['00aacd84', '00aacd8f']]`
  - `CONDITIONAL_JUMP` [`00aacd8c`](#insn-00aacd8c) → [`00aacd7c`](#insn-00aacd7c)
  - `FALL_THROUGH` [`00aacd8c`](#insn-00aacd8c) → [`00aacd90`](#insn-00aacd90)
- ブロック [`00aacd90`](#insn-00aacd90) 範囲 `[['00aacd90', '00aacd97']]`
  - `CONDITIONAL_JUMP` [`00aacd94`](#insn-00aacd94) → [`00aacdbc`](#insn-00aacdbc)
  - `FALL_THROUGH` [`00aacd94`](#insn-00aacd94) → [`00aacd98`](#insn-00aacd98)
- ブロック [`00aacd98`](#insn-00aacd98) 範囲 `[['00aacd98', '00aacd9f']]`
  - `CONDITIONAL_JUMP` [`00aacd9c`](#insn-00aacd9c) → [`00aacd84`](#insn-00aacd84)
  - `FALL_THROUGH` [`00aacd9c`](#insn-00aacd9c) → [`00aacda0`](#insn-00aacda0)
- ブロック [`00aacda0`](#insn-00aacda0) 範囲 `[['00aacda0', '00aacdaf']]`
  - `CONDITIONAL_JUMP` [`00aacdac`](#insn-00aacdac) → [`00aad020`](#insn-00aad020)
  - `FALL_THROUGH` [`00aacdac`](#insn-00aacdac) → [`00aacdb0`](#insn-00aacdb0)
- ブロック [`00aacdb0`](#insn-00aacdb0) 範囲 `[['00aacdb0', '00aacdbb']]`
- ブロック [`00aacdbc`](#insn-00aacdbc) 範囲 `[['00aacdbc', '00aace4f']]`
  - `CONDITIONAL_JUMP` [`00aace4c`](#insn-00aace4c) → [`00aad020`](#insn-00aad020)
  - `FALL_THROUGH` [`00aace4c`](#insn-00aace4c) → [`00aace50`](#insn-00aace50)
- ブロック [`00aace50`](#insn-00aace50) 範囲 `[['00aace50', '00aace63']]`
- ブロック [`00aace64`](#insn-00aace64) 範囲 `[['00aace64', '00aace73']]`
  - `CONDITIONAL_JUMP` [`00aace70`](#insn-00aace70) → [`00aaccd8`](#insn-00aaccd8)
  - `FALL_THROUGH` [`00aace70`](#insn-00aace70) → [`00aace74`](#insn-00aace74)
- ブロック [`00aace74`](#insn-00aace74) 範囲 `[['00aace74', '00aace83']]`
  - `CONDITIONAL_JUMP` [`00aace80`](#insn-00aace80) → [`00aacce0`](#insn-00aacce0)
  - `FALL_THROUGH` [`00aace80`](#insn-00aace80) → [`00aace84`](#insn-00aace84)
- ブロック [`00aace84`](#insn-00aace84) 範囲 `[['00aace84', '00aace93']]`
  - `CONDITIONAL_JUMP` [`00aace90`](#insn-00aace90) → [`00aacce8`](#insn-00aacce8)
  - `FALL_THROUGH` [`00aace90`](#insn-00aace90) → [`00aace94`](#insn-00aace94)
- ブロック [`00aace94`](#insn-00aace94) 範囲 `[['00aace94', '00aacea3']]`
  - `CONDITIONAL_JUMP` [`00aacea0`](#insn-00aacea0) → [`00aaccf0`](#insn-00aaccf0)
  - `FALL_THROUGH` [`00aacea0`](#insn-00aacea0) → [`00aacea4`](#insn-00aacea4)
- ブロック [`00aacea4`](#insn-00aacea4) 範囲 `[['00aacea4', '00aaceb3']]`
  - `CONDITIONAL_JUMP` [`00aaceb0`](#insn-00aaceb0) → [`00aaccf8`](#insn-00aaccf8)
  - `FALL_THROUGH` [`00aaceb0`](#insn-00aaceb0) → [`00aaceb4`](#insn-00aaceb4)
- ブロック [`00aaceb4`](#insn-00aaceb4) 範囲 `[['00aaceb4', '00aaceb7']]`
  - `FALL_THROUGH` [`00aaceb4`](#insn-00aaceb4) → [`00aaceb8`](#insn-00aaceb8)
- ブロック [`00aaceb8`](#insn-00aaceb8) 範囲 `[['00aaceb8', '00aacec3']]`
  - `CONDITIONAL_JUMP` [`00aacec0`](#insn-00aacec0) → [`00aacd00`](#insn-00aacd00)
  - `FALL_THROUGH` [`00aacec0`](#insn-00aacec0) → [`00aacec4`](#insn-00aacec4)
- ブロック [`00aacec4`](#insn-00aacec4) 範囲 `[['00aacec4', '00aaced3']]`
  - `CONDITIONAL_JUMP` [`00aaced0`](#insn-00aaced0) → [`00aacd08`](#insn-00aacd08)
  - `FALL_THROUGH` [`00aaced0`](#insn-00aaced0) → [`00aaced4`](#insn-00aaced4)
- ブロック [`00aaced4`](#insn-00aaced4) 範囲 `[['00aaced4', '00aaced7']]`
  - `UNCONDITIONAL_JUMP` [`00aaced4`](#insn-00aaced4) → [`00aacd10`](#insn-00aacd10)
- ブロック [`00aad020`](#insn-00aad020) 範囲 `[['00aad020', '00aad023']]`

## 命令位置別の参照

- [`00aacad4`](#insn-00aacad4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacad8`](#insn-00aacad8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacadc`](#insn-00aacadc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacafc`](#insn-00aacafc) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb04`](#insn-00aacb04) → `Stack[-0x12b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb0c`](#insn-00aacb0c) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb14`](#insn-00aacb14) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb1c`](#insn-00aacb1c) → `Stack[-0x10f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb28`](#insn-00aacb28) → `Stack[-0x12f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb30`](#insn-00aacb30) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb38`](#insn-00aacb38) → `Stack[-0x8f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb40`](#insn-00aacb40) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb48`](#insn-00aacb48) → `Stack[-0xab]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb50`](#insn-00aacb50) → `Stack[-0x8b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb5c`](#insn-00aacb5c) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb60`](#insn-00aacb60) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb68`](#insn-00aacb68) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb74`](#insn-00aacb74) → `Stack[-0xaf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb7c`](#insn-00aacb7c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb88`](#insn-00aacb88) → `Stack[-0xef]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb90`](#insn-00aacb90) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacb94`](#insn-00aacb94) → `002c1503`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aacb98`](#insn-00aacb98) → `002c1509`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aacb9c`](#insn-00aacb9c) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacba4`](#insn-00aacba4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbac`](#insn-00aacbac) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbb4`](#insn-00aacbb4) → `Stack[-0x69]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbbc`](#insn-00aacbbc) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbc4`](#insn-00aacbc4) → `Stack[-0xcf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbcc`](#insn-00aacbcc) → `Stack[-0x4b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbdc`](#insn-00aacbdc) → `Stack[-0xcc]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbe4`](#insn-00aacbe4) → `Stack[-0x4f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbec`](#insn-00aacbec) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbf8`](#insn-00aacbf8) → `Stack[-0x138]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacbfc`](#insn-00aacbfc) → `Stack[-0x129]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc00`](#insn-00aacc00) → `Stack[-0x10b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc04`](#insn-00aacc04) → `Stack[-0xeb]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc08`](#insn-00aacc08) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc0c`](#insn-00aacc0c) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc10`](#insn-00aacc10) → `Stack[-0x89]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc14`](#insn-00aacc14) → `Stack[-0x61]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc18`](#insn-00aacc18) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc1c`](#insn-00aacc1c) → `Stack[-0x4a]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc20`](#insn-00aacc20) → `Stack[-0x160]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc24`](#insn-00aacc24) → `Stack[-0x168]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacc38`](#insn-00aacc38) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aacc4c`](#insn-00aacc4c) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aacc60`](#insn-00aacc60) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aacc74`](#insn-00aacc74) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aacc88`](#insn-00aacc88) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aacc9c`](#insn-00aacc9c) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aaccb0`](#insn-00aaccb0) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aaccc4`](#insn-00aaccc4) → [`00ab27f8`](../00ab2/00ab27f8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab27f8` · 推定シンボル `None` · 推定型 `None`
- [`00aaccc8`](#insn-00aaccc8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacccc`](#insn-00aacccc) → [`00aace64`](#insn-00aace64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccd0`](#insn-00aaccd0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccd4`](#insn-00aaccd4) → [`00aace74`](#insn-00aace74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccd8`](#insn-00aaccd8) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccdc`](#insn-00aaccdc) → [`00aace84`](#insn-00aace84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacce0`](#insn-00aacce0) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacce4`](#insn-00aacce4) → [`00aace94`](#insn-00aace94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacce8`](#insn-00aacce8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccec`](#insn-00aaccec) → [`00aacea4`](#insn-00aacea4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccf0`](#insn-00aaccf0) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccf4`](#insn-00aaccf4) → [`00aaceb4`](#insn-00aaceb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccf8`](#insn-00aaccf8) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaccfc`](#insn-00aaccfc) → [`00aacec4`](#insn-00aacec4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd00`](#insn-00aacd00) → `Stack[-0x130]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd04`](#insn-00aacd04) → [`00aacd10`](#insn-00aacd10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd08`](#insn-00aacd08) → `Stack[-0x120]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd0c`](#insn-00aacd0c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aacd1c`](#insn-00aacd1c) → `002af79b`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aacd1c`](#insn-00aacd1c) → `Stack[-0x138]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd20`](#insn-00aacd20) → `Stack[-0x130]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd24`](#insn-00aacd24) → `Stack[-0x128]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd28`](#insn-00aacd28) → `Stack[-0x150]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd34`](#insn-00aacd34) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aacd48`](#insn-00aacd48) → `002c26ee`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd48`](#insn-00aacd48) → `Stack[-0x148]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd4c`](#insn-00aacd4c) → [`00c5f490`](../00c5f/00c5f490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f490` · 推定シンボル `None` · 推定型 `None`
- [`00aacd58`](#insn-00aacd58) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aacd5c`](#insn-00aacd5c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aacd68`](#insn-00aacd68) → [`00664a24`](../00664/00664a24.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00664a24` · 推定シンボル `None` · 推定型 `None`
- [`00aacd6c`](#insn-00aacd6c) → `Stack[-0x160]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd70`](#insn-00aacd70) → [`00aacda0`](#insn-00aacda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd78`](#insn-00aacd78) → [`00aacd84`](#insn-00aacd84) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd80`](#insn-00aacd80) → [`00aacda0`](#insn-00aacda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd8c`](#insn-00aacd8c) → [`00aacd7c`](#insn-00aacd7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd94`](#insn-00aacd94) → [`00aacdbc`](#insn-00aacdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacd9c`](#insn-00aacd9c) → [`00aacd84`](#insn-00aacd84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacda4`](#insn-00aacda4) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacdac`](#insn-00aacdac) → [`00aad020`](#insn-00aad020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacdb4`](#insn-00aacdb4) → `002a0e30`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aacdb8`](#insn-00aacdb8) → [`00444ed0`](../00444/00444ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00444ed0` · 推定シンボル `None` · 推定型 `None`
- [`00aacdc4`](#insn-00aacdc4) → [`00786918`](../00786/00786918.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00786918` · 推定シンボル `None` · 推定型 `None`
- [`00aacdd4`](#insn-00aacdd4) → `002b2afa`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aacdd4`](#insn-00aacdd4) → `Stack[-0x118]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacdd8`](#insn-00aacdd8) → `Stack[-0x110]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacddc`](#insn-00aacddc) → `Stack[-0x108]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacde8`](#insn-00aacde8) → [`00c5f540`](../00c5f/00c5f540.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f540` · 推定シンボル `None` · 推定型 `None`
- [`00aacdf4`](#insn-00aacdf4) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aacdf8`](#insn-00aacdf8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aace04`](#insn-00aace04) → `002bf155`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aace14`](#insn-00aace14) → [`0087cdf0`](../0087c/0087cdf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0087cdf0` · 推定シンボル `None` · 推定型 `None`
- [`00aace20`](#insn-00aace20) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aace30`](#insn-00aace30) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aace34`](#insn-00aace34) → `Stack[-0x160]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace3c`](#insn-00aace3c) → [`00ab2b20`](../00ab2/00ab2b20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00ab2b20` · 推定シンボル `None` · 推定型 `None`
- [`00aace44`](#insn-00aace44) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace4c`](#insn-00aace4c) → [`00aad020`](#insn-00aad020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace50`](#insn-00aace50) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace54`](#insn-00aace54) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace58`](#insn-00aace58) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace64`](#insn-00aace64) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace68`](#insn-00aace68) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aace6c`](#insn-00aace6c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace70`](#insn-00aace70) → [`00aaccd8`](#insn-00aaccd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace74`](#insn-00aace74) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace78`](#insn-00aace78) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aace7c`](#insn-00aace7c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace80`](#insn-00aace80) → [`00aacce0`](#insn-00aacce0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace84`](#insn-00aace84) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace88`](#insn-00aace88) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aace8c`](#insn-00aace8c) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace90`](#insn-00aace90) → [`00aacce8`](#insn-00aacce8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace94`](#insn-00aace94) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aace98`](#insn-00aace98) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aace9c`](#insn-00aace9c) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacea0`](#insn-00aacea0) → [`00aaccf0`](#insn-00aaccf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacea4`](#insn-00aacea4) → `Stack[-0xc0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacea8`](#insn-00aacea8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aaceac`](#insn-00aaceac) → `Stack[-0xf0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaceb0`](#insn-00aaceb0) → [`00aaccf8`](#insn-00aaccf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaceb4`](#insn-00aaceb4) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaceb8`](#insn-00aaceb8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aacebc`](#insn-00aacebc) → `Stack[-0x110]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacec0`](#insn-00aacec0) → [`00aacd00`](#insn-00aacd00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacec4`](#insn-00aacec4) → `Stack[-0x100]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aacec8`](#insn-00aacec8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00aacecc`](#insn-00aacecc) → `Stack[-0x130]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaced0`](#insn-00aaced0) → [`00aacd08`](#insn-00aacd08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaced4`](#insn-00aaced4) → [`00aacd10`](#insn-00aacd10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aad020`](#insn-00aad020) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aacad4`](#insn-00aacad4)

~~~json
{
  "source": "00aacad4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacad8`](#insn-00aacad8)

~~~json
{
  "source": "00aacad8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacadc`](#insn-00aacadc)

~~~json
{
  "source": "00aacadc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacafc`](#insn-00aacafc)

~~~json
{
  "source": "00aacafc",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb04`](#insn-00aacb04)

~~~json
{
  "source": "00aacb04",
  "target": "Stack[-0x12b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb0c`](#insn-00aacb0c)

~~~json
{
  "source": "00aacb0c",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb14`](#insn-00aacb14)

~~~json
{
  "source": "00aacb14",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb1c`](#insn-00aacb1c)

~~~json
{
  "source": "00aacb1c",
  "target": "Stack[-0x10f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb28`](#insn-00aacb28)

~~~json
{
  "source": "00aacb28",
  "target": "Stack[-0x12f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb30`](#insn-00aacb30)

~~~json
{
  "source": "00aacb30",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb38`](#insn-00aacb38)

~~~json
{
  "source": "00aacb38",
  "target": "Stack[-0x8f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb40`](#insn-00aacb40)

~~~json
{
  "source": "00aacb40",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb48`](#insn-00aacb48)

~~~json
{
  "source": "00aacb48",
  "target": "Stack[-0xab]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb50`](#insn-00aacb50)

~~~json
{
  "source": "00aacb50",
  "target": "Stack[-0x8b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb5c`](#insn-00aacb5c)

~~~json
{
  "source": "00aacb5c",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb60`](#insn-00aacb60)

~~~json
{
  "source": "00aacb60",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb68`](#insn-00aacb68)

~~~json
{
  "source": "00aacb68",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb74`](#insn-00aacb74)

~~~json
{
  "source": "00aacb74",
  "target": "Stack[-0xaf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb7c`](#insn-00aacb7c)

~~~json
{
  "source": "00aacb7c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb88`](#insn-00aacb88)

~~~json
{
  "source": "00aacb88",
  "target": "Stack[-0xef]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb90`](#insn-00aacb90)

~~~json
{
  "source": "00aacb90",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacb94`](#insn-00aacb94)

~~~json
{
  "source": "00aacb94",
  "target": "002c1503",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1503",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "42617272696572427265616b657200",
  "capture_start": "002c1503",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aacb98`](#insn-00aacb98)

~~~json
{
  "source": "00aacb98",
  "target": "002c1509",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c1503",
  "offset": 6,
  "size": 15,
  "datatype": "string",
  "bytes": "42617272696572427265616b657200",
  "capture_start": "002c1503",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aacb9c`](#insn-00aacb9c)

~~~json
{
  "source": "00aacb9c",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacba4`](#insn-00aacba4)

~~~json
{
  "source": "00aacba4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbac`](#insn-00aacbac)

~~~json
{
  "source": "00aacbac",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbb4`](#insn-00aacbb4)

~~~json
{
  "source": "00aacbb4",
  "target": "Stack[-0x69]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbbc`](#insn-00aacbbc)

~~~json
{
  "source": "00aacbbc",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbc4`](#insn-00aacbc4)

~~~json
{
  "source": "00aacbc4",
  "target": "Stack[-0xcf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbcc`](#insn-00aacbcc)

~~~json
{
  "source": "00aacbcc",
  "target": "Stack[-0x4b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbdc`](#insn-00aacbdc)

~~~json
{
  "source": "00aacbdc",
  "target": "Stack[-0xcc]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbe4`](#insn-00aacbe4)

~~~json
{
  "source": "00aacbe4",
  "target": "Stack[-0x4f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbec`](#insn-00aacbec)

~~~json
{
  "source": "00aacbec",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbf8`](#insn-00aacbf8)

~~~json
{
  "source": "00aacbf8",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacbfc`](#insn-00aacbfc)

~~~json
{
  "source": "00aacbfc",
  "target": "Stack[-0x129]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc00`](#insn-00aacc00)

~~~json
{
  "source": "00aacc00",
  "target": "Stack[-0x10b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc04`](#insn-00aacc04)

~~~json
{
  "source": "00aacc04",
  "target": "Stack[-0xeb]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc08`](#insn-00aacc08)

~~~json
{
  "source": "00aacc08",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc0c`](#insn-00aacc0c)

~~~json
{
  "source": "00aacc0c",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc10`](#insn-00aacc10)

~~~json
{
  "source": "00aacc10",
  "target": "Stack[-0x89]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc14`](#insn-00aacc14)

~~~json
{
  "source": "00aacc14",
  "target": "Stack[-0x61]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc18`](#insn-00aacc18)

~~~json
{
  "source": "00aacc18",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc1c`](#insn-00aacc1c)

~~~json
{
  "source": "00aacc1c",
  "target": "Stack[-0x4a]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc20`](#insn-00aacc20)

~~~json
{
  "source": "00aacc20",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc24`](#insn-00aacc24)

~~~json
{
  "source": "00aacc24",
  "target": "Stack[-0x168]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacc38`](#insn-00aacc38)

~~~json
{
  "source": "00aacc38",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacc4c`](#insn-00aacc4c)

~~~json
{
  "source": "00aacc4c",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacc60`](#insn-00aacc60)

~~~json
{
  "source": "00aacc60",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacc74`](#insn-00aacc74)

~~~json
{
  "source": "00aacc74",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacc88`](#insn-00aacc88)

~~~json
{
  "source": "00aacc88",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacc9c`](#insn-00aacc9c)

~~~json
{
  "source": "00aacc9c",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaccb0`](#insn-00aaccb0)

~~~json
{
  "source": "00aaccb0",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaccc4`](#insn-00aaccc4)

~~~json
{
  "source": "00aaccc4",
  "target": "00ab27f8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaccc8`](#insn-00aaccc8)

~~~json
{
  "source": "00aaccc8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacccc`](#insn-00aacccc)

~~~json
{
  "source": "00aacccc",
  "target": "00aace64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccd0`](#insn-00aaccd0)

~~~json
{
  "source": "00aaccd0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccd4`](#insn-00aaccd4)

~~~json
{
  "source": "00aaccd4",
  "target": "00aace74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccd8`](#insn-00aaccd8)

~~~json
{
  "source": "00aaccd8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccdc`](#insn-00aaccdc)

~~~json
{
  "source": "00aaccdc",
  "target": "00aace84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacce0`](#insn-00aacce0)

~~~json
{
  "source": "00aacce0",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacce4`](#insn-00aacce4)

~~~json
{
  "source": "00aacce4",
  "target": "00aace94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacce8`](#insn-00aacce8)

~~~json
{
  "source": "00aacce8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccec`](#insn-00aaccec)

~~~json
{
  "source": "00aaccec",
  "target": "00aacea4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccf0`](#insn-00aaccf0)

~~~json
{
  "source": "00aaccf0",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccf4`](#insn-00aaccf4)

~~~json
{
  "source": "00aaccf4",
  "target": "00aaceb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccf8`](#insn-00aaccf8)

~~~json
{
  "source": "00aaccf8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaccfc`](#insn-00aaccfc)

~~~json
{
  "source": "00aaccfc",
  "target": "00aacec4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd00`](#insn-00aacd00)

~~~json
{
  "source": "00aacd00",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd04`](#insn-00aacd04)

~~~json
{
  "source": "00aacd04",
  "target": "00aacd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd08`](#insn-00aacd08)

~~~json
{
  "source": "00aacd08",
  "target": "Stack[-0x120]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd0c`](#insn-00aacd0c)

~~~json
{
  "source": "00aacd0c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd1c`](#insn-00aacd1c)

~~~json
{
  "source": "00aacd1c",
  "target": "002af79b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002af79b",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "736563315f7479706500",
  "capture_start": "002af79b",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aacd1c`](#insn-00aacd1c)

~~~json
{
  "source": "00aacd1c",
  "target": "Stack[-0x138]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd20`](#insn-00aacd20)

~~~json
{
  "source": "00aacd20",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd24`](#insn-00aacd24)

~~~json
{
  "source": "00aacd24",
  "target": "Stack[-0x128]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd28`](#insn-00aacd28)

~~~json
{
  "source": "00aacd28",
  "target": "Stack[-0x150]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd34`](#insn-00aacd34)

~~~json
{
  "source": "00aacd34",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd48`](#insn-00aacd48)

~~~json
{
  "source": "00aacd48",
  "target": "002c26ee",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd48`](#insn-00aacd48)

~~~json
{
  "source": "00aacd48",
  "target": "Stack[-0x148]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd4c`](#insn-00aacd4c)

~~~json
{
  "source": "00aacd4c",
  "target": "00c5f490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd58`](#insn-00aacd58)

~~~json
{
  "source": "00aacd58",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd5c`](#insn-00aacd5c)

~~~json
{
  "source": "00aacd5c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd68`](#insn-00aacd68)

~~~json
{
  "source": "00aacd68",
  "target": "00664a24",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacd6c`](#insn-00aacd6c)

~~~json
{
  "source": "00aacd6c",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd70`](#insn-00aacd70)

~~~json
{
  "source": "00aacd70",
  "target": "00aacda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd78`](#insn-00aacd78)

~~~json
{
  "source": "00aacd78",
  "target": "00aacd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd80`](#insn-00aacd80)

~~~json
{
  "source": "00aacd80",
  "target": "00aacda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd8c`](#insn-00aacd8c)

~~~json
{
  "source": "00aacd8c",
  "target": "00aacd7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd94`](#insn-00aacd94)

~~~json
{
  "source": "00aacd94",
  "target": "00aacdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacd9c`](#insn-00aacd9c)

~~~json
{
  "source": "00aacd9c",
  "target": "00aacd84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacda4`](#insn-00aacda4)

~~~json
{
  "source": "00aacda4",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacdac`](#insn-00aacdac)

~~~json
{
  "source": "00aacdac",
  "target": "00aad020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacdb4`](#insn-00aacdb4)

~~~json
{
  "source": "00aacdb4",
  "target": "002a0e30",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a0e30",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "6d61703a3a61743a20206b6579206e6f7420666f756e6400",
  "capture_start": "002a0e30",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aacdb8`](#insn-00aacdb8)

~~~json
{
  "source": "00aacdb8",
  "target": "00444ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacdc4`](#insn-00aacdc4)

~~~json
{
  "source": "00aacdc4",
  "target": "00786918",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacdd4`](#insn-00aacdd4)

~~~json
{
  "source": "00aacdd4",
  "target": "002b2afa",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b2afa",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "736563315f696400",
  "capture_start": "002b2afa",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aacdd4`](#insn-00aacdd4)

~~~json
{
  "source": "00aacdd4",
  "target": "Stack[-0x118]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacdd8`](#insn-00aacdd8)

~~~json
{
  "source": "00aacdd8",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacddc`](#insn-00aacddc)

~~~json
{
  "source": "00aacddc",
  "target": "Stack[-0x108]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacde8`](#insn-00aacde8)

~~~json
{
  "source": "00aacde8",
  "target": "00c5f540",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacdf4`](#insn-00aacdf4)

~~~json
{
  "source": "00aacdf4",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacdf8`](#insn-00aacdf8)

~~~json
{
  "source": "00aacdf8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace04`](#insn-00aace04)

~~~json
{
  "source": "00aace04",
  "target": "002bf155",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf155",
  "offset": 0,
  "size": 21,
  "datatype": "string",
  "bytes": "4263526573536f7274696543617443616e6e6f6e00",
  "capture_start": "002bf155",
  "capture_bytes": 21,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aace14`](#insn-00aace14)

~~~json
{
  "source": "00aace14",
  "target": "0087cdf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace20`](#insn-00aace20)

~~~json
{
  "source": "00aace20",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace30`](#insn-00aace30)

~~~json
{
  "source": "00aace30",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace34`](#insn-00aace34)

~~~json
{
  "source": "00aace34",
  "target": "Stack[-0x160]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace3c`](#insn-00aace3c)

~~~json
{
  "source": "00aace3c",
  "target": "00ab2b20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace44`](#insn-00aace44)

~~~json
{
  "source": "00aace44",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace4c`](#insn-00aace4c)

~~~json
{
  "source": "00aace4c",
  "target": "00aad020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace50`](#insn-00aace50)

~~~json
{
  "source": "00aace50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace54`](#insn-00aace54)

~~~json
{
  "source": "00aace54",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace58`](#insn-00aace58)

~~~json
{
  "source": "00aace58",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace64`](#insn-00aace64)

~~~json
{
  "source": "00aace64",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace68`](#insn-00aace68)

~~~json
{
  "source": "00aace68",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace6c`](#insn-00aace6c)

~~~json
{
  "source": "00aace6c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace70`](#insn-00aace70)

~~~json
{
  "source": "00aace70",
  "target": "00aaccd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace74`](#insn-00aace74)

~~~json
{
  "source": "00aace74",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace78`](#insn-00aace78)

~~~json
{
  "source": "00aace78",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace7c`](#insn-00aace7c)

~~~json
{
  "source": "00aace7c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace80`](#insn-00aace80)

~~~json
{
  "source": "00aace80",
  "target": "00aacce0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace84`](#insn-00aace84)

~~~json
{
  "source": "00aace84",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace88`](#insn-00aace88)

~~~json
{
  "source": "00aace88",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace8c`](#insn-00aace8c)

~~~json
{
  "source": "00aace8c",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace90`](#insn-00aace90)

~~~json
{
  "source": "00aace90",
  "target": "00aacce8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace94`](#insn-00aace94)

~~~json
{
  "source": "00aace94",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aace98`](#insn-00aace98)

~~~json
{
  "source": "00aace98",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aace9c`](#insn-00aace9c)

~~~json
{
  "source": "00aace9c",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacea0`](#insn-00aacea0)

~~~json
{
  "source": "00aacea0",
  "target": "00aaccf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacea4`](#insn-00aacea4)

~~~json
{
  "source": "00aacea4",
  "target": "Stack[-0xc0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacea8`](#insn-00aacea8)

~~~json
{
  "source": "00aacea8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaceac`](#insn-00aaceac)

~~~json
{
  "source": "00aaceac",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaceb0`](#insn-00aaceb0)

~~~json
{
  "source": "00aaceb0",
  "target": "00aaccf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaceb4`](#insn-00aaceb4)

~~~json
{
  "source": "00aaceb4",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaceb8`](#insn-00aaceb8)

~~~json
{
  "source": "00aaceb8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacebc`](#insn-00aacebc)

~~~json
{
  "source": "00aacebc",
  "target": "Stack[-0x110]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacec0`](#insn-00aacec0)

~~~json
{
  "source": "00aacec0",
  "target": "00aacd00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacec4`](#insn-00aacec4)

~~~json
{
  "source": "00aacec4",
  "target": "Stack[-0x100]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aacec8`](#insn-00aacec8)

~~~json
{
  "source": "00aacec8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aacecc`](#insn-00aacecc)

~~~json
{
  "source": "00aacecc",
  "target": "Stack[-0x130]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaced0`](#insn-00aaced0)

~~~json
{
  "source": "00aaced0",
  "target": "00aacd08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaced4`](#insn-00aaced4)

~~~json
{
  "source": "00aaced4",
  "target": "00aacd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aad020`](#insn-00aad020)

~~~json
{
  "source": "00aad020",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

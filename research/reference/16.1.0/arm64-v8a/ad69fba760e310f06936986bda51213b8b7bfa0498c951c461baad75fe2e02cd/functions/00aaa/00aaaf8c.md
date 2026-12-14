# 00aaaf8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00aa7c48`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa7c48.md) · 移動量 `+0x3344`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0058.md#compare-53bafee571b0fee613fb9e6240b3034d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aaaf8c",
  "name": "FUN_00aaaf8c",
  "size": 676,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "86921126c8b531d4b421db4366570ef5a33be75ebcec16ce46e792e37ca305cc",
  "source_text_sha256": "86921126c8b531d4b421db4366570ef5a33be75ebcec16ce46e792e37ca305cc",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aaaf8c",
        "00aab22b"
      ],
      [
        "00aab2dc",
        "00aab2df"
      ]
    ],
    "bytes_sha256": "21f31f8caa1fb8d8c8b962766b4f1421d6cbacc56c58db2367861e02b9083a16",
    "instruction_count": 169,
    "instruction_bytes": 676,
    "body_bytes": 676,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aa8450](../00aa8/00aa8450.md)

## 呼び出し先

- [0043e144](../0043e/0043e144.md)
- [00854db4](../00854/00854db4.md)
- [0087cdf0](../0087c/0087cdf0.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f480](../00c5f/00c5f480.md)
- [00c5f490](../00c5f/00c5f490.md)

## 関連文字列（未確認候補）

~~~text
"BcLogDailyLogin"
"EventID"
"LoginDays"
"sec1_id"
"sec1_type"
"sec2_id"
"sec2_type"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4425 bytes

~~~c

void FUN_00aaaf8c(void)

{
  int iVar1;
  long lVar2;
  long lVar3;
  long lVar4;
  undefined8 *puVar5;
  undefined8 *puVar6;
  undefined8 *puVar7;
  undefined8 *puVar8;
  undefined4 local_f0 [2];
  char *local_e8;
  char *local_d8;
  undefined4 local_d0 [2];
  undefined8 local_c8;
  char *local_b8;
  undefined4 local_b0 [2];
  undefined8 local_a8;
  char *local_98;
  undefined4 local_90 [2];
  undefined8 local_88;
  char *local_78;
  undefined4 local_70 [2];
  undefined8 local_68;
  long local_58;
  
  lVar2 = tpidr_el0;
  local_58 = *(long *)(lVar2 + 0x28);
  local_d8 = "sec1_type";
                    /* try { // try from 00aaafc4 to 00baafc7 has its CatchHandler @ 00aab020 */
  local_d0[0] = 0;
  local_c8 = 0;
  local_f0[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,4);
  local_e8 = "EventID";
  _ZN8firebase7VariantaSEOS0_(local_d0,local_f0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,0);
  lVar3 = FUN_00854db4();
                    /* try { // try from 00aab010 to 00bab017 has its CatchHandler @ 00aab018 */
  local_b0[0] = 0;
                    /* catch() { ... } // from try @ 00aaaf44 with catch @ 00aab018
                       catch() { ... } // from try @ 00aab010 with catch @ 00aab018
                       try { // try from 00aab018 to 00bab053 has its CatchHandler @ 00aaaef8 */
  local_b8 = "sec1_id";
                    /* catch() { ... } // from try @ 00aaafc4 with catch @ 00aab020 */
  local_a8 = 0;
  iVar1 = *(int *)((long)&QWORD_00361aec + lVar3);
  local_f0[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,1);
  local_e8 = (char *)(long)iVar1;
  _ZN8firebase7VariantaSEOS0_(local_b0,local_f0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,0);
  local_98 = "sec2_type";
  local_90[0] = 0;
  local_88 = 0;
  local_f0[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,4);
  local_e8 = "LoginDays";
  _ZN8firebase7VariantaSEOS0_(local_90,local_f0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,0);
  lVar3 = FUN_00854db4(&local_d8);
  lVar4 = FUN_00854db4();
  iVar1 = *(int *)((long)&QWORD_00361aec + lVar4);
  puVar6 = *(undefined8 **)((long)&DWORD_00361af8 + lVar3);
  if (*(undefined8 **)((long)&DWORD_00361af8 + lVar3) == (undefined8 *)0x0) {
    puVar7 = (undefined8 *)((long)&DWORD_00361af8 + lVar3);
    puVar8 = (undefined8 *)((long)&DWORD_00361af8 + lVar3);
  }
  else {
    do {
      while (puVar5 = puVar6, puVar7 = puVar5, iVar1 < *(int *)((long)puVar5 + 0x1c)) {
        puVar6 = (undefined8 *)*puVar5;
        puVar8 = puVar5;
        if ((undefined8 *)*puVar5 == (undefined8 *)0x0) goto LAB_00aab110;
      }
      if (iVar1 <= *(int *)((long)puVar5 + 0x1c)) goto LAB_00aab160;
      puVar6 = (undefined8 *)puVar5[1];
    } while ((undefined8 *)puVar5[1] != (undefined8 *)0x0);
    puVar8 = puVar5 + 1;
  }
LAB_00aab110:
  puVar5 = (undefined8 *)_Znwm(0x28);
  *(int *)((long)puVar5 + 0x1c) = iVar1;
  *(undefined4 *)(puVar5 + 4) = 0;
  *puVar5 = 0;
  puVar5[1] = 0;
  puVar5[2] = puVar7;
  *puVar8 = puVar5;
  lVar4 = **(long **)((long)&QWORD_00361aec + lVar3 + 4);
  puVar6 = puVar5;
  if (lVar4 != 0) {
    *(long *)((long)&QWORD_00361aec + lVar3 + 4) = lVar4;
    puVar6 = (undefined8 *)*puVar8;
  }
  FUN_0043e144(*(undefined8 *)((long)&DWORD_00361af8 + lVar3),puVar6);
  *(long *)((long)&QWORD_00361b00 + lVar3) = *(long *)((long)&QWORD_00361b00 + lVar3) + 1;
LAB_00aab160:
  iVar1 = *(int *)(puVar5 + 4);
  local_78 = "sec2_id";
  local_70[0] = 0;
  local_68 = 0;
  local_f0[0] = 0;
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,1);
  local_e8 = (char *)(long)iVar1;
  _ZN8firebase7VariantaSEOS0_(local_70,local_f0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_f0,0);
                    /* catch() { ... } // from try @ 00aab214 with catch @ 00aab1a8 */
  lVar3 = FUN_00854db4();
  FUN_0087cdf0(*(undefined8 *)(lVar3 + 0x22b8),"BcLogDailyLogin",&local_d8,4);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_70,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_90,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_b0,0);
  _ZN8firebase7Variant5ClearENS0_4TypeE(local_d0,0);
                    /* try { // try from 00aab208 to 00bab213 has its CatchHandler @ 00aab270 */
  if (*(long *)(lVar2 + 0x28) != local_58) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
                    /* try { // try from 00aab214 to 00bab2af has its CatchHandler @ 00aab1a8 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aaaf8c"></a> `00aaaf8c` | `ff c3 03 d1` | sub sp,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00aaaf90"></a> `00aaaf90` | `fd 7b 0a a9` | stp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aaaf94"></a> `00aaaf94` | `f9 5b 00 f9` | str x25,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aaaf98"></a> `00aaaf98` | `f8 5f 0c a9` | stp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aaaf9c"></a> `00aaaf9c` | `f6 57 0d a9` | stp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aaafa0"></a> `00aaafa0` | `f4 4f 0e a9` | stp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00aaafa4"></a> `00aaafa4` | `fd 83 02 91` | add x29,sp,#0xa0 | `FALL_THROUGH`
<a id="insn-00aaafa8"></a> `00aaafa8` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00aaafac"></a> `00aaafac` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aaafb0"></a> `00aaafb0` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00aaafb4"></a> `00aaafb4` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aaafb8"></a> `00aaafb8` | `28 c0 ff b0` | adrp x8,0x2af000 | `FALL_THROUGH`
<a id="insn-00aaafbc"></a> `00aaafbc` | `08 6d 1e 91` | add x8,x8,#0x79b | `FALL_THROUGH`
<a id="insn-00aaafc0"></a> `00aaafc0` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00aaafc4"></a> `00aaafc4` | `ff 23 00 b9` | str wzr,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00aaafc8"></a> `00aaafc8` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00aaafcc"></a> `00aaafcc` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aaafd0"></a> `00aaafd0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aaafd4"></a> `00aaafd4` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aaafd8"></a> `00aaafd8` | `2a d1 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aaafdc"></a> `00aaafdc` | `48 c0 ff b0` | adrp x8,0x2b3000 | `FALL_THROUGH`
<a id="insn-00aaafe0"></a> `00aaafe0` | `08 b1 31 91` | add x8,x8,#0xc6c | `FALL_THROUGH`
<a id="insn-00aaafe4"></a> `00aaafe4` | `60 22 00 91` | add x0,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00aaafe8"></a> `00aaafe8` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aaafec"></a> `00aaafec` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aaaff0"></a> `00aaaff0` | `28 d1 06 94` | bl 0x00c5f490 | `UNCONDITIONAL_CALL`
<a id="insn-00aaaff4"></a> `00aaaff4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aaaff8"></a> `00aaaff8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aaaffc"></a> `00aaaffc` | `21 d1 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab000"></a> `00aab000` | `f6 63 00 91` | add x22,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab004"></a> `00aab004` | `d3 82 00 91` | add x19,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00aab008"></a> `00aab008` | `6b a7 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aab00c"></a> `00aab00c` | `28 c0 ff f0` | adrp x8,0x2b2000 | `FALL_THROUGH`
<a id="insn-00aab010"></a> `00aab010` | `08 e9 2b 91` | add x8,x8,#0xafa | `FALL_THROUGH`
<a id="insn-00aab014"></a> `00aab014` | `ff 43 00 b9` | str wzr,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00aab018"></a> `00aab018` | `e8 1f 00 f9` | str x8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00aab01c"></a> `00aab01c` | `88 5d 83 52` | mov w8,#0x1aec | `FALL_THROUGH`
<a id="insn-00aab020"></a> `00aab020` | `c8 06 a0 72` | movk w8,#0x36, LSL #16 | `FALL_THROUGH`
<a id="insn-00aab024"></a> `00aab024` | `ff 27 00 f9` | str xzr,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00aab028"></a> `00aab028` | `14 68 a8 b8` | ldrsw x20,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aab02c"></a> `00aab02c` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aab030"></a> `00aab030` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab034"></a> `00aab034` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aab038"></a> `00aab038` | `12 d1 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab03c"></a> `00aab03c` | `c0 a2 00 91` | add x0,x22,#0x28 | `FALL_THROUGH`
<a id="insn-00aab040"></a> `00aab040` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aab044"></a> `00aab044` | `f4 07 00 f9` | str x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aab048"></a> `00aab048` | `12 d1 06 94` | bl 0x00c5f490 | `UNCONDITIONAL_CALL`
<a id="insn-00aab04c"></a> `00aab04c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab050"></a> `00aab050` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab054"></a> `00aab054` | `0b d1 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab058"></a> `00aab058` | `f6 63 00 91` | add x22,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab05c"></a> `00aab05c` | `e8 bf ff b0` | adrp x8,0x2a8000 | `FALL_THROUGH`
<a id="insn-00aab060"></a> `00aab060` | `08 a5 1d 91` | add x8,x8,#0x769 | `FALL_THROUGH`
<a id="insn-00aab064"></a> `00aab064` | `d3 02 01 91` | add x19,x22,#0x40 | `FALL_THROUGH`
<a id="insn-00aab068"></a> `00aab068` | `e8 2f 00 f9` | str x8,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00aab06c"></a> `00aab06c` | `ff 63 00 b9` | str wzr,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00aab070"></a> `00aab070` | `ff 37 00 f9` | str xzr,[sp, #0x68] | `FALL_THROUGH`
<a id="insn-00aab074"></a> `00aab074` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aab078"></a> `00aab078` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab07c"></a> `00aab07c` | `81 00 80 52` | mov w1,#0x4 | `FALL_THROUGH`
<a id="insn-00aab080"></a> `00aab080` | `00 d1 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab084"></a> `00aab084` | `a8 c0 ff d0` | adrp x8,0x2c1000 | `FALL_THROUGH`
<a id="insn-00aab088"></a> `00aab088` | `08 e5 13 91` | add x8,x8,#0x4f9 | `FALL_THROUGH`
<a id="insn-00aab08c"></a> `00aab08c` | `c0 22 01 91` | add x0,x22,#0x48 | `FALL_THROUGH`
<a id="insn-00aab090"></a> `00aab090` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aab094"></a> `00aab094` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aab098"></a> `00aab098` | `fe d0 06 94` | bl 0x00c5f490 | `UNCONDITIONAL_CALL`
<a id="insn-00aab09c"></a> `00aab09c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab0a0"></a> `00aab0a0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab0a4"></a> `00aab0a4` | `f7 d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab0a8"></a> `00aab0a8` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab0ac"></a> `00aab0ac` | `13 81 01 91` | add x19,x8,#0x60 | `FALL_THROUGH`
<a id="insn-00aab0b0"></a> `00aab0b0` | `41 a7 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aab0b4"></a> `00aab0b4` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aab0b8"></a> `00aab0b8` | `3f a7 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aab0bc"></a> `00aab0bc` | `89 5d 83 52` | mov w9,#0x1aec | `FALL_THROUGH`
<a id="insn-00aab0c0"></a> `00aab0c0` | `96 86 4d 91` | add x22,x20,#0x361, LSL #12 | `FALL_THROUGH`
<a id="insn-00aab0c4"></a> `00aab0c4` | `c9 06 a0 72` | movk w9,#0x36, LSL #16 | `FALL_THROUGH`
<a id="insn-00aab0c8"></a> `00aab0c8` | `c8 7e 45 f9` | ldr x8,[x22, #0xaf8] | `FALL_THROUGH`
<a id="insn-00aab0cc"></a> `00aab0cc` | `17 68 69 b8` | ldr w23,[x0, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aab0d0"></a> `00aab0d0` | `e8 00 00 b5` | cbnz x8,0x00aab0ec | `CONDITIONAL_JUMP`
<a id="insn-00aab0d4"></a> `00aab0d4` | `d9 e2 2b 91` | add x25,x22,#0xaf8 | `FALL_THROUGH`
<a id="insn-00aab0d8"></a> `00aab0d8` | `f8 03 19 aa` | mov x24,x25 | `FALL_THROUGH`
<a id="insn-00aab0dc"></a> `00aab0dc` | `0d 00 00 14` | b 0x00aab110 | `UNCONDITIONAL_JUMP`
<a id="insn-00aab0e0"></a> `00aab0e0` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-00aab0e4"></a> `00aab0e4` | `f9 03 18 aa` | mov x25,x24 | `FALL_THROUGH`
<a id="insn-00aab0e8"></a> `00aab0e8` | `48 01 00 b4` | cbz x8,0x00aab110 | `CONDITIONAL_JUMP`
<a id="insn-00aab0ec"></a> `00aab0ec` | `f8 03 08 aa` | mov x24,x8 | `FALL_THROUGH`
<a id="insn-00aab0f0"></a> `00aab0f0` | `08 1d 40 b9` | ldr w8,[x8, #0x1c] | `FALL_THROUGH`
<a id="insn-00aab0f4"></a> `00aab0f4` | `ff 02 08 6b` | cmp w23,w8 | `FALL_THROUGH`
<a id="insn-00aab0f8"></a> `00aab0f8` | `4b ff ff 54` | b.lt 0x00aab0e0 | `CONDITIONAL_JUMP`
<a id="insn-00aab0fc"></a> `00aab0fc` | `1f 01 17 6b` | cmp w8,w23 | `FALL_THROUGH`
<a id="insn-00aab100"></a> `00aab100` | `ea 02 00 54` | b.ge 0x00aab15c | `CONDITIONAL_JUMP`
<a id="insn-00aab104"></a> `00aab104` | `08 07 40 f9` | ldr x8,[x24, #0x8] | `FALL_THROUGH`
<a id="insn-00aab108"></a> `00aab108` | `28 ff ff b5` | cbnz x8,0x00aab0ec | `CONDITIONAL_JUMP`
<a id="insn-00aab10c"></a> `00aab10c` | `19 23 00 91` | add x25,x24,#0x8 | `FALL_THROUGH`
<a id="insn-00aab110"></a> `00aab110` | `00 05 80 52` | mov w0,#0x28 | `FALL_THROUGH`
<a id="insn-00aab114"></a> `00aab114` | `73 c6 06 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00aab118"></a> `00aab118` | `17 fc 03 29` | stp w23,wzr,[x0, #0x1c] | `FALL_THROUGH`
<a id="insn-00aab11c"></a> `00aab11c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00aab120"></a> `00aab120` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00aab124"></a> `00aab124` | `1f 7c 00 a9` | stp xzr,xzr,[x0] | `FALL_THROUGH`
<a id="insn-00aab128"></a> `00aab128` | `18 08 00 f9` | str x24,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00aab12c"></a> `00aab12c` | `20 03 00 f9` | str x0,[x25] | `FALL_THROUGH`
<a id="insn-00aab130"></a> `00aab130` | `c8 7a 45 f9` | ldr x8,[x22, #0xaf0] | `FALL_THROUGH`
<a id="insn-00aab134"></a> `00aab134` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-00aab138"></a> `00aab138` | `68 00 00 b4` | cbz x8,0x00aab144 | `CONDITIONAL_JUMP`
<a id="insn-00aab13c"></a> `00aab13c` | `c8 7a 05 f9` | str x8,[x22, #0xaf0] | `FALL_THROUGH`
<a id="insn-00aab140"></a> `00aab140` | `21 03 40 f9` | ldr x1,[x25] | `FALL_THROUGH`
<a id="insn-00aab144"></a> `00aab144` | `c0 7e 45 f9` | ldr x0,[x22, #0xaf8] | `FALL_THROUGH`
<a id="insn-00aab148"></a> `00aab148` | `ff 4b e6 97` | bl 0x0043e144 | `UNCONDITIONAL_CALL`
<a id="insn-00aab14c"></a> `00aab14c` | `c8 82 45 f9` | ldr x8,[x22, #0xb00] | `FALL_THROUGH`
<a id="insn-00aab150"></a> `00aab150` | `08 05 00 91` | add x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00aab154"></a> `00aab154` | `c8 82 05 f9` | str x8,[x22, #0xb00] | `FALL_THROUGH`
<a id="insn-00aab158"></a> `00aab158` | `02 00 00 14` | b 0x00aab160 | `UNCONDITIONAL_JUMP`
<a id="insn-00aab15c"></a> `00aab15c` | `f4 03 18 aa` | mov x20,x24 | `FALL_THROUGH`
<a id="insn-00aab160"></a> `00aab160` | `94 22 80 b9` | ldrsw x20,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00aab164"></a> `00aab164` | `28 c0 ff b0` | adrp x8,0x2b0000 | `FALL_THROUGH`
<a id="insn-00aab168"></a> `00aab168` | `08 49 23 91` | add x8,x8,#0x8d2 | `FALL_THROUGH`
<a id="insn-00aab16c"></a> `00aab16c` | `f6 63 00 91` | add x22,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab170"></a> `00aab170` | `e8 3f 00 f9` | str x8,[sp, #0x78] | `FALL_THROUGH`
<a id="insn-00aab174"></a> `00aab174` | `ff 83 00 b9` | str wzr,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00aab178"></a> `00aab178` | `ff 47 00 f9` | str xzr,[sp, #0x88] | `FALL_THROUGH`
<a id="insn-00aab17c"></a> `00aab17c` | `ff 03 00 b9` | str wzr,[sp] | `FALL_THROUGH`
<a id="insn-00aab180"></a> `00aab180` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab184"></a> `00aab184` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00aab188"></a> `00aab188` | `be d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab18c"></a> `00aab18c` | `c0 a2 01 91` | add x0,x22,#0x68 | `FALL_THROUGH`
<a id="insn-00aab190"></a> `00aab190` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00aab194"></a> `00aab194` | `f4 07 00 f9` | str x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00aab198"></a> `00aab198` | `be d0 06 94` | bl 0x00c5f490 | `UNCONDITIONAL_CALL`
<a id="insn-00aab19c"></a> `00aab19c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00aab1a0"></a> `00aab1a0` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab1a4"></a> `00aab1a4` | `b7 d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1a8"></a> `00aab1a8` | `03 a7 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1ac"></a> `00aab1ac` | `00 5c 51 f9` | ldr x0,[x0, #0x22b8] | `FALL_THROUGH`
<a id="insn-00aab1b0"></a> `00aab1b0` | `41 c0 ff b0` | adrp x1,0x2b4000 | `FALL_THROUGH`
<a id="insn-00aab1b4"></a> `00aab1b4` | `21 d4 02 91` | add x1,x1,#0xb5 | `FALL_THROUGH`
<a id="insn-00aab1b8"></a> `00aab1b8` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab1bc"></a> `00aab1bc` | `83 00 80 52` | mov w3,#0x4 | `FALL_THROUGH`
<a id="insn-00aab1c0"></a> `00aab1c0` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab1c4"></a> `00aab1c4` | `0b 47 f7 97` | bl 0x0087cdf0 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1c8"></a> `00aab1c8` | `60 a2 01 91` | add x0,x19,#0x68 | `FALL_THROUGH`
<a id="insn-00aab1cc"></a> `00aab1cc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab1d0"></a> `00aab1d0` | `ac d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1d4"></a> `00aab1d4` | `f3 63 00 91` | add x19,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab1d8"></a> `00aab1d8` | `60 22 01 91` | add x0,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00aab1dc"></a> `00aab1dc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab1e0"></a> `00aab1e0` | `a8 d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1e4"></a> `00aab1e4` | `60 a2 00 91` | add x0,x19,#0x28 | `FALL_THROUGH`
<a id="insn-00aab1e8"></a> `00aab1e8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab1ec"></a> `00aab1ec` | `a5 d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab1f0"></a> `00aab1f0` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00aab1f4"></a> `00aab1f4` | `00 21 00 91` | add x0,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00aab1f8"></a> `00aab1f8` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00aab1fc"></a> `00aab1fc` | `a1 d0 06 94` | bl 0x00c5f480 | `UNCONDITIONAL_CALL`
<a id="insn-00aab200"></a> `00aab200` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00aab204"></a> `00aab204` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00aab208"></a> `00aab208` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00aab20c"></a> `00aab20c` | `81 06 00 54` | b.ne 0x00aab2dc | `CONDITIONAL_JUMP`
<a id="insn-00aab210"></a> `00aab210` | `f4 4f 4e a9` | ldp x20,x19,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00aab214"></a> `00aab214` | `f9 5b 40 f9` | ldr x25,[sp, #0xb0] | `FALL_THROUGH`
<a id="insn-00aab218"></a> `00aab218` | `f6 57 4d a9` | ldp x22,x21,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00aab21c"></a> `00aab21c` | `f8 5f 4c a9` | ldp x24,x23,[sp, #0xc0] | `FALL_THROUGH`
<a id="insn-00aab220"></a> `00aab220` | `fd 7b 4a a9` | ldp x29,x30,[sp, #0xa0] | `FALL_THROUGH`
<a id="insn-00aab224"></a> `00aab224` | `ff c3 03 91` | add sp,sp,#0xf0 | `FALL_THROUGH`
<a id="insn-00aab228"></a> `00aab228` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00aab2dc"></a> `00aab2dc` | `15 c6 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aaaf8c`](#insn-00aaaf8c) 範囲 `[['00aaaf8c', '00aaafc3']]`
  - `FALL_THROUGH` [`00aaafc0`](#insn-00aaafc0) → [`00aaafc4`](#insn-00aaafc4)
- ブロック [`00aaafc4`](#insn-00aaafc4) 範囲 `[['00aaafc4', '00aab00f']]`
  - `FALL_THROUGH` [`00aab00c`](#insn-00aab00c) → [`00aab010`](#insn-00aab010)
- ブロック [`00aab010`](#insn-00aab010) 範囲 `[['00aab010', '00aab017']]`
  - `FALL_THROUGH` [`00aab014`](#insn-00aab014) → [`00aab018`](#insn-00aab018)
- ブロック [`00aab018`](#insn-00aab018) 範囲 `[['00aab018', '00aab01f']]`
  - `FALL_THROUGH` [`00aab01c`](#insn-00aab01c) → [`00aab020`](#insn-00aab020)
- ブロック [`00aab020`](#insn-00aab020) 範囲 `[['00aab020', '00aab0d3']]`
  - `CONDITIONAL_JUMP` [`00aab0d0`](#insn-00aab0d0) → [`00aab0ec`](#insn-00aab0ec)
  - `FALL_THROUGH` [`00aab0d0`](#insn-00aab0d0) → [`00aab0d4`](#insn-00aab0d4)
- ブロック [`00aab0d4`](#insn-00aab0d4) 範囲 `[['00aab0d4', '00aab0df']]`
  - `UNCONDITIONAL_JUMP` [`00aab0dc`](#insn-00aab0dc) → [`00aab110`](#insn-00aab110)
- ブロック [`00aab0e0`](#insn-00aab0e0) 範囲 `[['00aab0e0', '00aab0eb']]`
  - `CONDITIONAL_JUMP` [`00aab0e8`](#insn-00aab0e8) → [`00aab110`](#insn-00aab110)
  - `FALL_THROUGH` [`00aab0e8`](#insn-00aab0e8) → [`00aab0ec`](#insn-00aab0ec)
- ブロック [`00aab0ec`](#insn-00aab0ec) 範囲 `[['00aab0ec', '00aab0fb']]`
  - `CONDITIONAL_JUMP` [`00aab0f8`](#insn-00aab0f8) → [`00aab0e0`](#insn-00aab0e0)
  - `FALL_THROUGH` [`00aab0f8`](#insn-00aab0f8) → [`00aab0fc`](#insn-00aab0fc)
- ブロック [`00aab0fc`](#insn-00aab0fc) 範囲 `[['00aab0fc', '00aab103']]`
  - `CONDITIONAL_JUMP` [`00aab100`](#insn-00aab100) → [`00aab15c`](#insn-00aab15c)
  - `FALL_THROUGH` [`00aab100`](#insn-00aab100) → [`00aab104`](#insn-00aab104)
- ブロック [`00aab104`](#insn-00aab104) 範囲 `[['00aab104', '00aab10b']]`
  - `CONDITIONAL_JUMP` [`00aab108`](#insn-00aab108) → [`00aab0ec`](#insn-00aab0ec)
  - `FALL_THROUGH` [`00aab108`](#insn-00aab108) → [`00aab10c`](#insn-00aab10c)
- ブロック [`00aab10c`](#insn-00aab10c) 範囲 `[['00aab10c', '00aab10f']]`
  - `FALL_THROUGH` [`00aab10c`](#insn-00aab10c) → [`00aab110`](#insn-00aab110)
- ブロック [`00aab110`](#insn-00aab110) 範囲 `[['00aab110', '00aab13b']]`
  - `CONDITIONAL_JUMP` [`00aab138`](#insn-00aab138) → [`00aab144`](#insn-00aab144)
  - `FALL_THROUGH` [`00aab138`](#insn-00aab138) → [`00aab13c`](#insn-00aab13c)
- ブロック [`00aab13c`](#insn-00aab13c) 範囲 `[['00aab13c', '00aab143']]`
  - `FALL_THROUGH` [`00aab140`](#insn-00aab140) → [`00aab144`](#insn-00aab144)
- ブロック [`00aab144`](#insn-00aab144) 範囲 `[['00aab144', '00aab15b']]`
  - `UNCONDITIONAL_JUMP` [`00aab158`](#insn-00aab158) → [`00aab160`](#insn-00aab160)
- ブロック [`00aab15c`](#insn-00aab15c) 範囲 `[['00aab15c', '00aab15f']]`
  - `FALL_THROUGH` [`00aab15c`](#insn-00aab15c) → [`00aab160`](#insn-00aab160)
- ブロック [`00aab160`](#insn-00aab160) 範囲 `[['00aab160', '00aab1a7']]`
  - `FALL_THROUGH` [`00aab1a4`](#insn-00aab1a4) → [`00aab1a8`](#insn-00aab1a8)
- ブロック [`00aab1a8`](#insn-00aab1a8) 範囲 `[['00aab1a8', '00aab207']]`
  - `FALL_THROUGH` [`00aab204`](#insn-00aab204) → [`00aab208`](#insn-00aab208)
- ブロック [`00aab208`](#insn-00aab208) 範囲 `[['00aab208', '00aab20f']]`
  - `CONDITIONAL_JUMP` [`00aab20c`](#insn-00aab20c) → [`00aab2dc`](#insn-00aab2dc)
  - `FALL_THROUGH` [`00aab20c`](#insn-00aab20c) → [`00aab210`](#insn-00aab210)
- ブロック [`00aab210`](#insn-00aab210) 範囲 `[['00aab210', '00aab213']]`
  - `FALL_THROUGH` [`00aab210`](#insn-00aab210) → [`00aab214`](#insn-00aab214)
- ブロック [`00aab214`](#insn-00aab214) 範囲 `[['00aab214', '00aab22b']]`
- ブロック [`00aab2dc`](#insn-00aab2dc) 範囲 `[['00aab2dc', '00aab2df']]`

## 命令位置別の参照

- [`00aaaf90`](#insn-00aaaf90) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaaf94`](#insn-00aaaf94) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaaf98`](#insn-00aaaf98) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaaf9c`](#insn-00aaaf9c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafa0`](#insn-00aaafa0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafb4`](#insn-00aaafb4) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafc0`](#insn-00aaafc0) → `002af79b`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aaafc0`](#insn-00aaafc0) → `Stack[-0xd8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafc4`](#insn-00aaafc4) → `Stack[-0xd0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafc8`](#insn-00aaafc8) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafcc`](#insn-00aaafcc) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaafd8`](#insn-00aaafd8) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aaafec`](#insn-00aaafec) → `002b3c6c`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aaafec`](#insn-00aaafec) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aaaff0`](#insn-00aaaff0) → [`00c5f490`](../00c5f/00c5f490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f490` · 推定シンボル `None` · 推定型 `None`
- [`00aaaffc`](#insn-00aaaffc) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab008`](#insn-00aab008) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aab014`](#insn-00aab014) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab018`](#insn-00aab018) → `002b2afa`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aab018`](#insn-00aab018) → `Stack[-0xb8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab024`](#insn-00aab024) → `Stack[-0xa8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab028`](#insn-00aab028) → `00361aec`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab02c`](#insn-00aab02c) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab038`](#insn-00aab038) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab044`](#insn-00aab044) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab048`](#insn-00aab048) → [`00c5f490`](../00c5f/00c5f490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f490` · 推定シンボル `None` · 推定型 `None`
- [`00aab054`](#insn-00aab054) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab068`](#insn-00aab068) → `002a8769`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aab068`](#insn-00aab068) → `Stack[-0x98]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab06c`](#insn-00aab06c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab070`](#insn-00aab070) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab074`](#insn-00aab074) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab080`](#insn-00aab080) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab094`](#insn-00aab094) → `002c14f9`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aab094`](#insn-00aab094) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab098`](#insn-00aab098) → [`00c5f490`](../00c5f/00c5f490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f490` · 推定シンボル `None` · 推定型 `None`
- [`00aab0a4`](#insn-00aab0a4) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab0b0`](#insn-00aab0b0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aab0b8`](#insn-00aab0b8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aab0c8`](#insn-00aab0c8) → `00361af8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00aab0cc`](#insn-00aab0cc) → `00361aec`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab0d0`](#insn-00aab0d0) → [`00aab0ec`](#insn-00aab0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab0dc`](#insn-00aab0dc) → [`00aab110`](#insn-00aab110) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab0e8`](#insn-00aab0e8) → [`00aab110`](#insn-00aab110) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab0f8`](#insn-00aab0f8) → [`00aab0e0`](#insn-00aab0e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab100`](#insn-00aab100) → [`00aab15c`](#insn-00aab15c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab108`](#insn-00aab108) → [`00aab0ec`](#insn-00aab0ec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab114`](#insn-00aab114) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00aab12c`](#insn-00aab12c) → `00361af8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00aab130`](#insn-00aab130) → `00361af0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab138`](#insn-00aab138) → [`00aab144`](#insn-00aab144) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab13c`](#insn-00aab13c) → `00361af0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab140`](#insn-00aab140) → `00361af8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00aab144`](#insn-00aab144) → `00361af8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00aab148`](#insn-00aab148) → [`0043e144`](../0043e/0043e144.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e144` · 推定シンボル `None` · 推定型 `None`
- [`00aab14c`](#insn-00aab14c) → `00361b00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab154`](#insn-00aab154) → `00361b00`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00aab158`](#insn-00aab158) → [`00aab160`](#insn-00aab160) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab170`](#insn-00aab170) → `002b08d2`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aab170`](#insn-00aab170) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab174`](#insn-00aab174) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab178`](#insn-00aab178) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab17c`](#insn-00aab17c) → `Stack[-0xf0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab188`](#insn-00aab188) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab194`](#insn-00aab194) → `Stack[-0xe8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab198`](#insn-00aab198) → [`00c5f490`](../00c5f/00c5f490.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f490` · 推定シンボル `None` · 推定型 `None`
- [`00aab1a4`](#insn-00aab1a4) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab1a8`](#insn-00aab1a8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aab1b4`](#insn-00aab1b4) → `002b40b5`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aab1c4`](#insn-00aab1c4) → [`0087cdf0`](../0087c/0087cdf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0087cdf0` · 推定シンボル `None` · 推定型 `None`
- [`00aab1d0`](#insn-00aab1d0) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab1e0`](#insn-00aab1e0) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab1ec`](#insn-00aab1ec) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab1fc`](#insn-00aab1fc) → [`00c5f480`](../00c5f/00c5f480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f480` · 推定シンボル `None` · 推定型 `None`
- [`00aab204`](#insn-00aab204) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab20c`](#insn-00aab20c) → [`00aab2dc`](#insn-00aab2dc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab210`](#insn-00aab210) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab214`](#insn-00aab214) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab218`](#insn-00aab218) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab21c`](#insn-00aab21c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab220`](#insn-00aab220) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aab2dc`](#insn-00aab2dc) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aaaf90`](#insn-00aaaf90)

~~~json
{
  "source": "00aaaf90",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaaf94`](#insn-00aaaf94)

~~~json
{
  "source": "00aaaf94",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaaf98`](#insn-00aaaf98)

~~~json
{
  "source": "00aaaf98",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaaf9c`](#insn-00aaaf9c)

~~~json
{
  "source": "00aaaf9c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafa0`](#insn-00aaafa0)

~~~json
{
  "source": "00aaafa0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafb4`](#insn-00aaafb4)

~~~json
{
  "source": "00aaafb4",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafc0`](#insn-00aaafc0)

~~~json
{
  "source": "00aaafc0",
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
- 参照命令 [`00aaafc0`](#insn-00aaafc0)

~~~json
{
  "source": "00aaafc0",
  "target": "Stack[-0xd8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafc4`](#insn-00aaafc4)

~~~json
{
  "source": "00aaafc4",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafc8`](#insn-00aaafc8)

~~~json
{
  "source": "00aaafc8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafcc`](#insn-00aaafcc)

~~~json
{
  "source": "00aaafcc",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaafd8`](#insn-00aaafd8)

~~~json
{
  "source": "00aaafd8",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaafec`](#insn-00aaafec)

~~~json
{
  "source": "00aaafec",
  "target": "002b3c6c",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b3c6c",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "4576656e74494400",
  "capture_start": "002b3c6c",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aaafec`](#insn-00aaafec)

~~~json
{
  "source": "00aaafec",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aaaff0`](#insn-00aaaff0)

~~~json
{
  "source": "00aaaff0",
  "target": "00c5f490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aaaffc`](#insn-00aaaffc)

~~~json
{
  "source": "00aaaffc",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab008`](#insn-00aab008)

~~~json
{
  "source": "00aab008",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab014`](#insn-00aab014)

~~~json
{
  "source": "00aab014",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab018`](#insn-00aab018)

~~~json
{
  "source": "00aab018",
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
- 参照命令 [`00aab018`](#insn-00aab018)

~~~json
{
  "source": "00aab018",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab024`](#insn-00aab024)

~~~json
{
  "source": "00aab024",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab028`](#insn-00aab028)

~~~json
{
  "source": "00aab028",
  "target": "00361aec",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361aec",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "00361aec",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab02c`](#insn-00aab02c)

~~~json
{
  "source": "00aab02c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab038`](#insn-00aab038)

~~~json
{
  "source": "00aab038",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab044`](#insn-00aab044)

~~~json
{
  "source": "00aab044",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab048`](#insn-00aab048)

~~~json
{
  "source": "00aab048",
  "target": "00c5f490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab054`](#insn-00aab054)

~~~json
{
  "source": "00aab054",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab068`](#insn-00aab068)

~~~json
{
  "source": "00aab068",
  "target": "002a8769",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a8769",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "736563325f7479706500",
  "capture_start": "002a8769",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab068`](#insn-00aab068)

~~~json
{
  "source": "00aab068",
  "target": "Stack[-0x98]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab06c`](#insn-00aab06c)

~~~json
{
  "source": "00aab06c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab070`](#insn-00aab070)

~~~json
{
  "source": "00aab070",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab074`](#insn-00aab074)

~~~json
{
  "source": "00aab074",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab080`](#insn-00aab080)

~~~json
{
  "source": "00aab080",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab094`](#insn-00aab094)

~~~json
{
  "source": "00aab094",
  "target": "002c14f9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c14f9",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "4c6f67696e4461797300",
  "capture_start": "002c14f9",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab094`](#insn-00aab094)

~~~json
{
  "source": "00aab094",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab098`](#insn-00aab098)

~~~json
{
  "source": "00aab098",
  "target": "00c5f490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab0a4`](#insn-00aab0a4)

~~~json
{
  "source": "00aab0a4",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab0b0`](#insn-00aab0b0)

~~~json
{
  "source": "00aab0b0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab0b8`](#insn-00aab0b8)

~~~json
{
  "source": "00aab0b8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab0c8`](#insn-00aab0c8)

~~~json
{
  "source": "00aab0c8",
  "target": "00361af8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361af8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "78cb0100",
  "capture_start": "00361af8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab0cc`](#insn-00aab0cc)

~~~json
{
  "source": "00aab0cc",
  "target": "00361aec",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361aec",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "00361aec",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab0d0`](#insn-00aab0d0)

~~~json
{
  "source": "00aab0d0",
  "target": "00aab0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab0dc`](#insn-00aab0dc)

~~~json
{
  "source": "00aab0dc",
  "target": "00aab110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab0e8`](#insn-00aab0e8)

~~~json
{
  "source": "00aab0e8",
  "target": "00aab110",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab0f8`](#insn-00aab0f8)

~~~json
{
  "source": "00aab0f8",
  "target": "00aab0e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab100`](#insn-00aab100)

~~~json
{
  "source": "00aab100",
  "target": "00aab15c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab108`](#insn-00aab108)

~~~json
{
  "source": "00aab108",
  "target": "00aab0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab114`](#insn-00aab114)

~~~json
{
  "source": "00aab114",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab12c`](#insn-00aab12c)

~~~json
{
  "source": "00aab12c",
  "target": "00361af8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361af8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "78cb0100",
  "capture_start": "00361af8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab130`](#insn-00aab130)

~~~json
{
  "source": "00aab130",
  "target": "00361af0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361aec",
  "offset": 4,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "00361aec",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab138`](#insn-00aab138)

~~~json
{
  "source": "00aab138",
  "target": "00aab144",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab13c`](#insn-00aab13c)

~~~json
{
  "source": "00aab13c",
  "target": "00361af0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361aec",
  "offset": 4,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "00361aec",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab140`](#insn-00aab140)

~~~json
{
  "source": "00aab140",
  "target": "00361af8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361af8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "78cb0100",
  "capture_start": "00361af8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab144`](#insn-00aab144)

~~~json
{
  "source": "00aab144",
  "target": "00361af8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361af8",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "78cb0100",
  "capture_start": "00361af8",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab148`](#insn-00aab148)

~~~json
{
  "source": "00aab148",
  "target": "0043e144",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab14c`](#insn-00aab14c)

~~~json
{
  "source": "00aab14c",
  "target": "00361b00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361b00",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "1400000000000000",
  "capture_start": "00361b00",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab154`](#insn-00aab154)

~~~json
{
  "source": "00aab154",
  "target": "00361b00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00361b00",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "1400000000000000",
  "capture_start": "00361b00",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab158`](#insn-00aab158)

~~~json
{
  "source": "00aab158",
  "target": "00aab160",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab170`](#insn-00aab170)

~~~json
{
  "source": "00aab170",
  "target": "002b08d2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b08d2",
  "offset": 0,
  "size": 8,
  "datatype": "string",
  "bytes": "736563325f696400",
  "capture_start": "002b08d2",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab170`](#insn-00aab170)

~~~json
{
  "source": "00aab170",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab174`](#insn-00aab174)

~~~json
{
  "source": "00aab174",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab178`](#insn-00aab178)

~~~json
{
  "source": "00aab178",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab17c`](#insn-00aab17c)

~~~json
{
  "source": "00aab17c",
  "target": "Stack[-0xf0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab188`](#insn-00aab188)

~~~json
{
  "source": "00aab188",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab194`](#insn-00aab194)

~~~json
{
  "source": "00aab194",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab198`](#insn-00aab198)

~~~json
{
  "source": "00aab198",
  "target": "00c5f490",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1a4`](#insn-00aab1a4)

~~~json
{
  "source": "00aab1a4",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1a8`](#insn-00aab1a8)

~~~json
{
  "source": "00aab1a8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1b4`](#insn-00aab1b4)

~~~json
{
  "source": "00aab1b4",
  "target": "002b40b5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b40b5",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "42634c6f674461696c794c6f67696e00",
  "capture_start": "002b40b5",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aab1c4`](#insn-00aab1c4)

~~~json
{
  "source": "00aab1c4",
  "target": "0087cdf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1d0`](#insn-00aab1d0)

~~~json
{
  "source": "00aab1d0",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1e0`](#insn-00aab1e0)

~~~json
{
  "source": "00aab1e0",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1ec`](#insn-00aab1ec)

~~~json
{
  "source": "00aab1ec",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab1fc`](#insn-00aab1fc)

~~~json
{
  "source": "00aab1fc",
  "target": "00c5f480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aab204`](#insn-00aab204)

~~~json
{
  "source": "00aab204",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab20c`](#insn-00aab20c)

~~~json
{
  "source": "00aab20c",
  "target": "00aab2dc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab210`](#insn-00aab210)

~~~json
{
  "source": "00aab210",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab214`](#insn-00aab214)

~~~json
{
  "source": "00aab214",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab218`](#insn-00aab218)

~~~json
{
  "source": "00aab218",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab21c`](#insn-00aab21c)

~~~json
{
  "source": "00aab21c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab220`](#insn-00aab220)

~~~json
{
  "source": "00aab220",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aab2dc`](#insn-00aab2dc)

~~~json
{
  "source": "00aab2dc",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

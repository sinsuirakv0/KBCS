# 005cefcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `005ccda0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md) · 移動量 `+0x222c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0024.md#compare-4499c40509878b9f8db92bdc5e5f9a51)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005cefcc",
  "name": "FUN_005cefcc",
  "size": 360,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3acb8154f24b43756abea4ff72c7b1e6f053bc70839afbdd1586eb51f209f332",
  "source_text_sha256": "3acb8154f24b43756abea4ff72c7b1e6f053bc70839afbdd1586eb51f209f332",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005cefcc",
        "005cf133"
      ]
    ],
    "bytes_sha256": "3c0cecbc406dc430e186468f29fd8f930c8fb305f495b8488b9a60e9c0cb5020",
    "instruction_count": 90,
    "instruction_bytes": 360,
    "body_bytes": 360,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006a945c](../006a9/006a945c.md)
- [00926890](../00926/00926890.md)
- [00965cdc](../00965/00965cdc.md)
- [00967454](../00967/00967454.md)
- [0099210c](../00992/0099210c.md)
- [00b42268](../00b42/00b42268.md)

## 呼び出し先

- [00443460](../00443/00443460.md)
- [00472de0](../00472/00472de0.md)
- [005ced10](../005ce/005ced10.md)
- [005cf134](../005cf/005cf134.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2905 bytes

~~~c

void FUN_005cefcc(long param_1,undefined4 param_2)

{
  ulong uVar1;
  undefined4 *puVar2;
  long lVar3;
  int iVar4;
  void *__dest;
  ulong uVar5;
  ulong uVar6;
  void *__src;
  undefined4 *puVar7;
  long lVar8;
  undefined4 *puVar9;
  undefined4 local_70;
  int iStack_6c;
  long local_68;
  
                    /* try { // try from 005cefd4 to 006cf00f has its CatchHandler @ 005cf010 */
  lVar3 = tpidr_el0;
  local_68 = *(long *)(lVar3 + 0x28);
  iVar4 = FUN_005ced10();
  if (iVar4 != 0) {
    puVar7 = *(undefined4 **)(param_1 + 0x9f8);
                    /* catch() { ... } // from try @ 005cefd4 with catch @ 005cf010
                       try { // try from 005cf010 to 006cf05f has its CatchHandler @ 005cef4c */
    if (puVar7 < *(undefined4 **)(param_1 + 0xa00)) {
      puVar9 = puVar7 + 1;
      *puVar7 = param_2;
    }
    else {
      __src = *(void **)(param_1 + 0x9f0);
      lVar8 = (long)puVar7 - (long)__src >> 2;
      uVar1 = lVar8 + 1;
                    /* catch() { ... } // from try @ 005cefc4 with catch @ 005cf034 */
      if (uVar1 >> 0x3e != 0) {
        if (*(long *)(lVar3 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
          FUN_00472de0((undefined8 *)(param_1 + 0x9f0));
        }
        goto LAB_005cf130;
      }
      uVar5 = (long)*(undefined4 **)(param_1 + 0xa00) - (long)__src;
      uVar6 = (long)uVar5 >> 1;
      if (uVar6 <= uVar1) {
        uVar6 = uVar1;
      }
      if (0x7ffffffffffffffb < uVar5) {
        uVar6 = 0x3fffffffffffffff;
      }
      if (uVar6 == 0) {
        __dest = (void *)0x0;
      }
      else {
                    /* try { // try from 005cf060 to 006cf147 has its CatchHandler @ 005cf060
                       catch() { ... } // from try @ 005cf060 with catch @ 005cf060
                       catch() { ... } // from try @ 005cf190 with catch @ 005cf060 */
        if (uVar6 >> 0x3e != 0) {
          if (*(long *)(lVar3 + 0x28) == local_68) {
                    /* WARNING: Subroutine does not return */
            FUN_00443460();
          }
          goto LAB_005cf130;
        }
        __dest = (void *)_Znwm(uVar6 << 2);
      }
      puVar2 = (undefined4 *)((long)__dest + lVar8 * 4);
      puVar9 = puVar2 + 1;
      *puVar2 = param_2;
      memcpy(__dest,__src,(long)puVar7 - (long)__src);
      *(void **)(param_1 + 0x9f0) = __dest;
      *(undefined4 **)(param_1 + 0x9f8) = puVar9;
      *(void **)(param_1 + 0xa00) = (void *)((long)__dest + uVar6 * 4);
      if (__src != (void *)0x0) {
        _ZdlPv(__src);
      }
    }
    *(undefined4 **)(param_1 + 0x9f8) = puVar9;
    local_70 = param_2;
    iStack_6c = iVar4;
    FUN_005cf134(param_1 + 0xa08,*(undefined8 *)(param_1 + 0xa08),&local_70);
  }
  if (*(long *)(lVar3 + 0x28) == local_68) {
    return;
  }
LAB_005cf130:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005cefcc"></a> `005cefcc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-005cefd0"></a> `005cefd0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005cefd4"></a> `005cefd4` | `fb 13 00 f9` | str x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005cefd8"></a> `005cefd8` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005cefdc"></a> `005cefdc` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005cefe0"></a> `005cefe0` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005cefe4"></a> `005cefe4` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005cefe8"></a> `005cefe8` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-005cefec"></a> `005cefec` | `58 d0 3b d5` | mrs x24,tpidr_el0 | `FALL_THROUGH`
<a id="insn-005ceff0"></a> `005ceff0` | `f4 03 01 2a` | mov w20,w1 | `FALL_THROUGH`
<a id="insn-005ceff4"></a> `005ceff4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-005ceff8"></a> `005ceff8` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005ceffc"></a> `005ceffc` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005cf000"></a> `005cf000` | `44 ff ff 97` | bl 0x005ced10 | `UNCONDITIONAL_CALL`
<a id="insn-005cf004"></a> `005cf004` | `80 06 00 34` | cbz w0,0x005cf0d4 | `CONDITIONAL_JUMP`
<a id="insn-005cf008"></a> `005cf008` | `7a fe 44 f9` | ldr x26,[x19, #0x9f8] | `FALL_THROUGH`
<a id="insn-005cf00c"></a> `005cf00c` | `69 02 45 f9` | ldr x9,[x19, #0xa00] | `FALL_THROUGH`
<a id="insn-005cf010"></a> `005cf010` | `5f 03 09 eb` | cmp x26,x9 | `FALL_THROUGH`
<a id="insn-005cf014"></a> `005cf014` | `62 00 00 54` | b.cs 0x005cf020 | `CONDITIONAL_JUMP`
<a id="insn-005cf018"></a> `005cf018` | `54 47 00 b8` | str w20,[x26], #0x4 | `FALL_THROUGH`
<a id="insn-005cf01c"></a> `005cf01c` | `28 00 00 14` | b 0x005cf0bc | `UNCONDITIONAL_JUMP`
<a id="insn-005cf020"></a> `005cf020` | `68 c2 27 91` | add x8,x19,#0x9f0 | `FALL_THROUGH`
<a id="insn-005cf024"></a> `005cf024` | `15 01 40 f9` | ldr x21,[x8] | `FALL_THROUGH`
<a id="insn-005cf028"></a> `005cf028` | `56 03 15 cb` | sub x22,x26,x21 | `FALL_THROUGH`
<a id="insn-005cf02c"></a> `005cf02c` | `da fe 42 93` | asr x26,x22,#0x2 | `FALL_THROUGH`
<a id="insn-005cf030"></a> `005cf030` | `4a 07 00 91` | add x10,x26,#0x1 | `FALL_THROUGH`
<a id="insn-005cf034"></a> `005cf034` | `4b fd 7e d3` | lsr x11,x10,#0x3e | `FALL_THROUGH`
<a id="insn-005cf038"></a> `005cf038` | `6b 06 00 b5` | cbnz x11,0x005cf104 | `CONDITIONAL_JUMP`
<a id="insn-005cf03c"></a> `005cf03c` | `28 01 15 cb` | sub x8,x9,x21 | `FALL_THROUGH`
<a id="insn-005cf040"></a> `005cf040` | `eb f3 7e b2` | orr x11,xzr,#0x7ffffffffffffffc | `FALL_THROUGH`
<a id="insn-005cf044"></a> `005cf044` | `09 fd 41 93` | asr x9,x8,#0x1 | `FALL_THROUGH`
<a id="insn-005cf048"></a> `005cf048` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-005cf04c"></a> `005cf04c` | `29 81 8a 9a` | csel x9,x9,x10,hi | `FALL_THROUGH`
<a id="insn-005cf050"></a> `005cf050` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-005cf054"></a> `005cf054` | `08 00 f8 92` | mov x8,#0x3fffffffffffffff | `FALL_THROUGH`
<a id="insn-005cf058"></a> `005cf058` | `3b 31 88 9a` | csel x27,x9,x8,cc | `FALL_THROUGH`
<a id="insn-005cf05c"></a> `005cf05c` | `1b 01 00 b4` | cbz x27,0x005cf07c | `CONDITIONAL_JUMP`
<a id="insn-005cf060"></a> `005cf060` | `68 ff 7e d3` | lsr x8,x27,#0x3e | `FALL_THROUGH`
<a id="insn-005cf064"></a> `005cf064` | `c8 05 00 b5` | cbnz x8,0x005cf11c | `CONDITIONAL_JUMP`
<a id="insn-005cf068"></a> `005cf068` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-005cf06c"></a> `005cf06c` | `60 f7 7e d3` | lsl x0,x27,#0x2 | `FALL_THROUGH`
<a id="insn-005cf070"></a> `005cf070` | `9c 36 1a 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-005cf074"></a> `005cf074` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-005cf078"></a> `005cf078` | `03 00 00 14` | b 0x005cf084 | `UNCONDITIONAL_JUMP`
<a id="insn-005cf07c"></a> `005cf07c` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-005cf080"></a> `005cf080` | `f7 03 1f aa` | mov x23,xzr | `FALL_THROUGH`
<a id="insn-005cf084"></a> `005cf084` | `fa 0a 1a 8b` | add x26,x23,x26, LSL #0x2 | `FALL_THROUGH`
<a id="insn-005cf088"></a> `005cf088` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-005cf08c"></a> `005cf08c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-005cf090"></a> `005cf090` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-005cf094"></a> `005cf094` | `fb 0a 1b 8b` | add x27,x23,x27, LSL #0x2 | `FALL_THROUGH`
<a id="insn-005cf098"></a> `005cf098` | `54 47 00 b8` | str w20,[x26], #0x4 | `FALL_THROUGH`
<a id="insn-005cf09c"></a> `005cf09c` | `ed 36 1a 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-005cf0a0"></a> `005cf0a0` | `77 fa 04 f9` | str x23,[x19, #0x9f0] | `FALL_THROUGH`
<a id="insn-005cf0a4"></a> `005cf0a4` | `7a fe 04 f9` | str x26,[x19, #0x9f8] | `FALL_THROUGH`
<a id="insn-005cf0a8"></a> `005cf0a8` | `7b 02 05 f9` | str x27,[x19, #0xa00] | `FALL_THROUGH`
<a id="insn-005cf0ac"></a> `005cf0ac` | `75 00 00 b4` | cbz x21,0x005cf0b8 | `CONDITIONAL_JUMP`
<a id="insn-005cf0b0"></a> `005cf0b0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-005cf0b4"></a> `005cf0b4` | `93 36 1a 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-005cf0b8"></a> `005cf0b8` | `e0 03 19 2a` | mov w0,w25 | `FALL_THROUGH`
<a id="insn-005cf0bc"></a> `005cf0bc` | `61 06 45 f9` | ldr x1,[x19, #0xa08] | `FALL_THROUGH`
<a id="insn-005cf0c0"></a> `005cf0c0` | `f4 03 00 29` | stp w20,w0,[sp] | `FALL_THROUGH`
<a id="insn-005cf0c4"></a> `005cf0c4` | `60 22 28 91` | add x0,x19,#0xa08 | `FALL_THROUGH`
<a id="insn-005cf0c8"></a> `005cf0c8` | `e2 03 00 91` | mov x2,sp | `FALL_THROUGH`
<a id="insn-005cf0cc"></a> `005cf0cc` | `7a fe 04 f9` | str x26,[x19, #0x9f8] | `FALL_THROUGH`
<a id="insn-005cf0d0"></a> `005cf0d0` | `19 00 00 94` | bl 0x005cf134 | `UNCONDITIONAL_CALL`
<a id="insn-005cf0d4"></a> `005cf0d4` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005cf0d8"></a> `005cf0d8` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005cf0dc"></a> `005cf0dc` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005cf0e0"></a> `005cf0e0` | `81 02 00 54` | b.ne 0x005cf130 | `CONDITIONAL_JUMP`
<a id="insn-005cf0e4"></a> `005cf0e4` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-005cf0e8"></a> `005cf0e8` | `fb 13 40 f9` | ldr x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-005cf0ec"></a> `005cf0ec` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-005cf0f0"></a> `005cf0f0` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-005cf0f4"></a> `005cf0f4` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-005cf0f8"></a> `005cf0f8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-005cf0fc"></a> `005cf0fc` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-005cf100"></a> `005cf100` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-005cf104"></a> `005cf104` | `09 17 40 f9` | ldr x9,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005cf108"></a> `005cf108` | `ea 07 40 f9` | ldr x10,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005cf10c"></a> `005cf10c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-005cf110"></a> `005cf110` | `01 01 00 54` | b.ne 0x005cf130 | `CONDITIONAL_JUMP`
<a id="insn-005cf114"></a> `005cf114` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-005cf118"></a> `005cf118` | `32 8f fa 97` | bl 0x00472de0 | `CALL_TERMINATOR`
<a id="insn-005cf11c"></a> `005cf11c` | `08 17 40 f9` | ldr x8,[x24, #0x28] | `FALL_THROUGH`
<a id="insn-005cf120"></a> `005cf120` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-005cf124"></a> `005cf124` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-005cf128"></a> `005cf128` | `41 00 00 54` | b.ne 0x005cf130 | `CONDITIONAL_JUMP`
<a id="insn-005cf12c"></a> `005cf12c` | `cd d0 f9 97` | bl 0x00443460 | `CALL_TERMINATOR`
<a id="insn-005cf130"></a> `005cf130` | `80 36 1a 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005cefcc`](#insn-005cefcc) 範囲 `[['005cefcc', '005cefd3']]`
  - `FALL_THROUGH` [`005cefd0`](#insn-005cefd0) → [`005cefd4`](#insn-005cefd4)
- ブロック [`005cefd4`](#insn-005cefd4) 範囲 `[['005cefd4', '005cf007']]`
  - `CONDITIONAL_JUMP` [`005cf004`](#insn-005cf004) → [`005cf0d4`](#insn-005cf0d4)
  - `FALL_THROUGH` [`005cf004`](#insn-005cf004) → [`005cf008`](#insn-005cf008)
- ブロック [`005cf008`](#insn-005cf008) 範囲 `[['005cf008', '005cf00f']]`
  - `FALL_THROUGH` [`005cf00c`](#insn-005cf00c) → [`005cf010`](#insn-005cf010)
- ブロック [`005cf010`](#insn-005cf010) 範囲 `[['005cf010', '005cf017']]`
  - `CONDITIONAL_JUMP` [`005cf014`](#insn-005cf014) → [`005cf020`](#insn-005cf020)
  - `FALL_THROUGH` [`005cf014`](#insn-005cf014) → [`005cf018`](#insn-005cf018)
- ブロック [`005cf018`](#insn-005cf018) 範囲 `[['005cf018', '005cf01f']]`
  - `UNCONDITIONAL_JUMP` [`005cf01c`](#insn-005cf01c) → [`005cf0bc`](#insn-005cf0bc)
- ブロック [`005cf020`](#insn-005cf020) 範囲 `[['005cf020', '005cf033']]`
  - `FALL_THROUGH` [`005cf030`](#insn-005cf030) → [`005cf034`](#insn-005cf034)
- ブロック [`005cf034`](#insn-005cf034) 範囲 `[['005cf034', '005cf03b']]`
  - `CONDITIONAL_JUMP` [`005cf038`](#insn-005cf038) → [`005cf104`](#insn-005cf104)
  - `FALL_THROUGH` [`005cf038`](#insn-005cf038) → [`005cf03c`](#insn-005cf03c)
- ブロック [`005cf03c`](#insn-005cf03c) 範囲 `[['005cf03c', '005cf05f']]`
  - `CONDITIONAL_JUMP` [`005cf05c`](#insn-005cf05c) → [`005cf07c`](#insn-005cf07c)
  - `FALL_THROUGH` [`005cf05c`](#insn-005cf05c) → [`005cf060`](#insn-005cf060)
- ブロック [`005cf060`](#insn-005cf060) 範囲 `[['005cf060', '005cf067']]`
  - `CONDITIONAL_JUMP` [`005cf064`](#insn-005cf064) → [`005cf11c`](#insn-005cf11c)
  - `FALL_THROUGH` [`005cf064`](#insn-005cf064) → [`005cf068`](#insn-005cf068)
- ブロック [`005cf068`](#insn-005cf068) 範囲 `[['005cf068', '005cf07b']]`
  - `UNCONDITIONAL_JUMP` [`005cf078`](#insn-005cf078) → [`005cf084`](#insn-005cf084)
- ブロック [`005cf07c`](#insn-005cf07c) 範囲 `[['005cf07c', '005cf083']]`
  - `FALL_THROUGH` [`005cf080`](#insn-005cf080) → [`005cf084`](#insn-005cf084)
- ブロック [`005cf084`](#insn-005cf084) 範囲 `[['005cf084', '005cf0af']]`
  - `CONDITIONAL_JUMP` [`005cf0ac`](#insn-005cf0ac) → [`005cf0b8`](#insn-005cf0b8)
  - `FALL_THROUGH` [`005cf0ac`](#insn-005cf0ac) → [`005cf0b0`](#insn-005cf0b0)
- ブロック [`005cf0b0`](#insn-005cf0b0) 範囲 `[['005cf0b0', '005cf0b7']]`
  - `FALL_THROUGH` [`005cf0b4`](#insn-005cf0b4) → [`005cf0b8`](#insn-005cf0b8)
- ブロック [`005cf0b8`](#insn-005cf0b8) 範囲 `[['005cf0b8', '005cf0bb']]`
  - `FALL_THROUGH` [`005cf0b8`](#insn-005cf0b8) → [`005cf0bc`](#insn-005cf0bc)
- ブロック [`005cf0bc`](#insn-005cf0bc) 範囲 `[['005cf0bc', '005cf0d3']]`
  - `FALL_THROUGH` [`005cf0d0`](#insn-005cf0d0) → [`005cf0d4`](#insn-005cf0d4)
- ブロック [`005cf0d4`](#insn-005cf0d4) 範囲 `[['005cf0d4', '005cf0e3']]`
  - `CONDITIONAL_JUMP` [`005cf0e0`](#insn-005cf0e0) → [`005cf130`](#insn-005cf130)
  - `FALL_THROUGH` [`005cf0e0`](#insn-005cf0e0) → [`005cf0e4`](#insn-005cf0e4)
- ブロック [`005cf0e4`](#insn-005cf0e4) 範囲 `[['005cf0e4', '005cf103']]`
- ブロック [`005cf104`](#insn-005cf104) 範囲 `[['005cf104', '005cf113']]`
  - `CONDITIONAL_JUMP` [`005cf110`](#insn-005cf110) → [`005cf130`](#insn-005cf130)
  - `FALL_THROUGH` [`005cf110`](#insn-005cf110) → [`005cf114`](#insn-005cf114)
- ブロック [`005cf114`](#insn-005cf114) 範囲 `[['005cf114', '005cf11b']]`
- ブロック [`005cf11c`](#insn-005cf11c) 範囲 `[['005cf11c', '005cf12b']]`
  - `CONDITIONAL_JUMP` [`005cf128`](#insn-005cf128) → [`005cf130`](#insn-005cf130)
  - `FALL_THROUGH` [`005cf128`](#insn-005cf128) → [`005cf12c`](#insn-005cf12c)
- ブロック [`005cf12c`](#insn-005cf12c) 範囲 `[['005cf12c', '005cf12f']]`
- ブロック [`005cf130`](#insn-005cf130) 範囲 `[['005cf130', '005cf133']]`

## 命令位置別の参照

- [`005cefd0`](#insn-005cefd0) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cefd4`](#insn-005cefd4) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cefd8`](#insn-005cefd8) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cefdc`](#insn-005cefdc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cefe0`](#insn-005cefe0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cefe4`](#insn-005cefe4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005ceffc`](#insn-005ceffc) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf000`](#insn-005cf000) → [`005ced10`](005ced10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005ced10` · 推定シンボル `None` · 推定型 `None`
- [`005cf004`](#insn-005cf004) → [`005cf0d4`](#insn-005cf0d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf014`](#insn-005cf014) → [`005cf020`](#insn-005cf020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf01c`](#insn-005cf01c) → [`005cf0bc`](#insn-005cf0bc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf038`](#insn-005cf038) → [`005cf104`](#insn-005cf104) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf05c`](#insn-005cf05c) → [`005cf07c`](#insn-005cf07c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf064`](#insn-005cf064) → [`005cf11c`](#insn-005cf11c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf070`](#insn-005cf070) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`005cf078`](#insn-005cf078) → [`005cf084`](#insn-005cf084) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf09c`](#insn-005cf09c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`005cf0ac`](#insn-005cf0ac) → [`005cf0b8`](#insn-005cf0b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0b4`](#insn-005cf0b4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`005cf0c0`](#insn-005cf0c0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0d0`](#insn-005cf0d0) → [`005cf134`](../005cf/005cf134.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005cf134` · 推定シンボル `None` · 推定型 `None`
- [`005cf0d8`](#insn-005cf0d8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0e0`](#insn-005cf0e0) → [`005cf130`](#insn-005cf130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0e4`](#insn-005cf0e4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0e8`](#insn-005cf0e8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0ec`](#insn-005cf0ec) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0f0`](#insn-005cf0f0) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0f4`](#insn-005cf0f4) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf0f8`](#insn-005cf0f8) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf108`](#insn-005cf108) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf110`](#insn-005cf110) → [`005cf130`](#insn-005cf130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf118`](#insn-005cf118) → [`00472de0`](../00472/00472de0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00472de0` · 推定シンボル `None` · 推定型 `None`
- [`005cf120`](#insn-005cf120) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf128`](#insn-005cf128) → [`005cf130`](#insn-005cf130) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`005cf12c`](#insn-005cf12c) → [`00443460`](../00443/00443460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00443460` · 推定シンボル `None` · 推定型 `None`
- [`005cf130`](#insn-005cf130) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005cefd0`](#insn-005cefd0)

~~~json
{
  "source": "005cefd0",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cefd4`](#insn-005cefd4)

~~~json
{
  "source": "005cefd4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cefd8`](#insn-005cefd8)

~~~json
{
  "source": "005cefd8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cefdc`](#insn-005cefdc)

~~~json
{
  "source": "005cefdc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cefe0`](#insn-005cefe0)

~~~json
{
  "source": "005cefe0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cefe4`](#insn-005cefe4)

~~~json
{
  "source": "005cefe4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005ceffc`](#insn-005ceffc)

~~~json
{
  "source": "005ceffc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf000`](#insn-005cf000)

~~~json
{
  "source": "005cf000",
  "target": "005ced10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf004`](#insn-005cf004)

~~~json
{
  "source": "005cf004",
  "target": "005cf0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf014`](#insn-005cf014)

~~~json
{
  "source": "005cf014",
  "target": "005cf020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf01c`](#insn-005cf01c)

~~~json
{
  "source": "005cf01c",
  "target": "005cf0bc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf038`](#insn-005cf038)

~~~json
{
  "source": "005cf038",
  "target": "005cf104",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf05c`](#insn-005cf05c)

~~~json
{
  "source": "005cf05c",
  "target": "005cf07c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf064`](#insn-005cf064)

~~~json
{
  "source": "005cf064",
  "target": "005cf11c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf070`](#insn-005cf070)

~~~json
{
  "source": "005cf070",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf078`](#insn-005cf078)

~~~json
{
  "source": "005cf078",
  "target": "005cf084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf09c`](#insn-005cf09c)

~~~json
{
  "source": "005cf09c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf0ac`](#insn-005cf0ac)

~~~json
{
  "source": "005cf0ac",
  "target": "005cf0b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0b4`](#insn-005cf0b4)

~~~json
{
  "source": "005cf0b4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf0c0`](#insn-005cf0c0)

~~~json
{
  "source": "005cf0c0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0d0`](#insn-005cf0d0)

~~~json
{
  "source": "005cf0d0",
  "target": "005cf134",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf0d8`](#insn-005cf0d8)

~~~json
{
  "source": "005cf0d8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0e0`](#insn-005cf0e0)

~~~json
{
  "source": "005cf0e0",
  "target": "005cf130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0e4`](#insn-005cf0e4)

~~~json
{
  "source": "005cf0e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0e8`](#insn-005cf0e8)

~~~json
{
  "source": "005cf0e8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0ec`](#insn-005cf0ec)

~~~json
{
  "source": "005cf0ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0f0`](#insn-005cf0f0)

~~~json
{
  "source": "005cf0f0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0f4`](#insn-005cf0f4)

~~~json
{
  "source": "005cf0f4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf0f8`](#insn-005cf0f8)

~~~json
{
  "source": "005cf0f8",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf108`](#insn-005cf108)

~~~json
{
  "source": "005cf108",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf110`](#insn-005cf110)

~~~json
{
  "source": "005cf110",
  "target": "005cf130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf118`](#insn-005cf118)

~~~json
{
  "source": "005cf118",
  "target": "00472de0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf120`](#insn-005cf120)

~~~json
{
  "source": "005cf120",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf128`](#insn-005cf128)

~~~json
{
  "source": "005cf128",
  "target": "005cf130",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`005cf12c`](#insn-005cf12c)

~~~json
{
  "source": "005cf12c",
  "target": "00443460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`005cf130`](#insn-005cf130)

~~~json
{
  "source": "005cf130",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

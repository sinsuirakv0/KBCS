# 00b3ceec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b395b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b39/00b395b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0012.md#compare-2b577fab24921a9ca3587114080e85c3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b3ceec",
  "name": "FUN_00b3ceec",
  "size": 532,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "84f7ab1ab2f4fe21ba5e3611770a29347ff6ab55e36494fb873818ecab64fbcf",
  "source_text_sha256": "84f7ab1ab2f4fe21ba5e3611770a29347ff6ab55e36494fb873818ecab64fbcf",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b3ceec",
        "00b3d0ff"
      ]
    ],
    "bytes_sha256": "bd9f128b8bb4479090a79c0306e91fae656467116dc3ba74576d2cfcf5b76932",
    "instruction_count": 133,
    "instruction_bytes": 532,
    "body_bytes": 532,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [00b3ca18](../00b3c/00b3ca18.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4500 bytes

~~~c

long * FUN_00b3ceec(long *param_1,long param_2)

{
  long *plVar1;
  long lVar2;
  long *plVar3;
  long *plVar4;
  
  plVar3 = param_1 + 4;
  plVar1 = (long *)*plVar3;
  *plVar3 = 0;
                    /* catch() { ... } // from try @ 00b3c69c with catch @ 00b3cf14 */
  if (plVar1 == param_1) {
                    /* catch() { ... } // from try @ 00b3c8fc with catch @ 00b3cf24 */
    lVar2 = 0x20;
    plVar1 = param_1;
LAB_00b3cf2c:
    (**(code **)(*plVar1 + lVar2))();
  }
  else if (plVar1 != (long *)0x0) {
                    /* catch() { ... } // from try @ 00b3c8e4 with catch @ 00b3cf1c */
    lVar2 = 0x28;
    goto LAB_00b3cf2c;
  }
  plVar1 = (long *)(param_2 + 0x20);
  lVar2 = *plVar1;
  if (lVar2 == 0) {
LAB_00b3cf58:
    *plVar3 = 0;
  }
  else {
    if (lVar2 != param_2) {
                    /* catch() { ... } // from try @ 00b3c860 with catch @ 00b3cf4c */
      *plVar3 = lVar2;
      plVar3 = plVar1;
                    /* catch() { ... } // from try @ 00b3c840 with catch @ 00b3cf50 */
      goto LAB_00b3cf58;
    }
    param_1[4] = (long)param_1;
                    /* catch() { ... } // from try @ 00b3ccec with catch @ 00b3cf6c */
                    /* catch() { ... } // from try @ 00b3cb84 with catch @ 00b3cf70 */
                    /* catch() { ... } // from try @ 00b3cb50 with catch @ 00b3cf74 */
    (**(code **)(*(long *)*plVar1 + 0x18))((long *)*plVar1,param_1);
  }
  plVar3 = param_1 + 10;
                    /* catch() { ... } // from try @ 00b3cb44 with catch @ 00b3cf78 */
                    /* catch() { ... } // from try @ 00b3c754 with catch @ 00b3cf7c */
  plVar1 = (long *)*plVar3;
  plVar4 = param_1 + 6;
                    /* catch() { ... } // from try @ 00b3c75c with catch @ 00b3cf84 */
  *plVar3 = 0;
  if (plVar1 == plVar4) {
    lVar2 = 0x20;
    plVar1 = plVar4;
LAB_00b3cfa4:
                    /* catch() { ... } // from try @ 00b3c790 with catch @ 00b3cfa4 */
    (**(code **)(*plVar1 + lVar2))();
  }
  else if (plVar1 != (long *)0x0) {
                    /* catch() { ... } // from try @ 00b3c768 with catch @ 00b3cf94 */
    lVar2 = 0x28;
    goto LAB_00b3cfa4;
  }
                    /* catch() { ... } // from try @ 00b3c79c with catch @ 00b3cfb4 */
  plVar1 = (long *)(param_2 + 0x50);
  lVar2 = *plVar1;
  if (lVar2 == 0) {
LAB_00b3cfd4:
    *plVar3 = 0;
  }
  else {
    if (lVar2 != param_2 + 0x30) {
      *plVar3 = lVar2;
      plVar3 = plVar1;
      goto LAB_00b3cfd4;
    }
    *plVar3 = (long)plVar4;
    (**(code **)(*(long *)*plVar1 + 0x18))((long *)*plVar1,plVar4);
  }
  plVar3 = param_1 + 0x10;
                    /* catch() { ... } // from try @ 00b3c7c0 with catch @ 00b3cff4 */
  plVar1 = (long *)*plVar3;
  plVar4 = param_1 + 0xc;
  *plVar3 = 0;
  if (plVar1 == plVar4) {
    lVar2 = 0x20;
    plVar1 = plVar4;
LAB_00b3d020:
    (**(code **)(*plVar1 + lVar2))();
  }
  else if (plVar1 != (long *)0x0) {
    lVar2 = 0x28;
    goto LAB_00b3d020;
  }
  plVar1 = (long *)(param_2 + 0x80);
  lVar2 = *plVar1;
  if (lVar2 == 0) {
LAB_00b3d050:
    *plVar3 = 0;
  }
  else {
                    /* catch() { ... } // from try @ 00b3c9f4 with catch @ 00b3d03c */
                    /* catch() { ... } // from try @ 00b3cc64 with catch @ 00b3d040 */
    if (lVar2 != param_2 + 0x60) {
                    /* catch() { ... } // from try @ 00b3c800 with catch @ 00b3d044
                       catch() { ... } // from try @ 00b3c834 with catch @ 00b3d044
                       catch() { ... } // from try @ 00b3cd48 with catch @ 00b3d044 */
      *plVar3 = lVar2;
      plVar3 = plVar1;
      goto LAB_00b3d050;
    }
    *plVar3 = (long)plVar4;
    (**(code **)(*(long *)*plVar1 + 0x18))((long *)*plVar1,plVar4);
  }
  plVar3 = param_1 + 0x16;
                    /* catch() { ... } // from try @ 00b3cbdc with catch @ 00b3d074 */
  plVar1 = (long *)*plVar3;
                    /* catch() { ... } // from try @ 00b3cbcc with catch @ 00b3d078 */
  plVar4 = param_1 + 0x12;
  *plVar3 = 0;
  if (plVar1 == plVar4) {
    lVar2 = 0x20;
    plVar1 = plVar4;
  }
  else {
    if (plVar1 == (long *)0x0) goto LAB_00b3d0a8;
    lVar2 = 0x28;
  }
  (**(code **)(*plVar1 + lVar2))();
LAB_00b3d0a8:
  plVar1 = (long *)(param_2 + 0xb0);
  lVar2 = *plVar1;
  if (lVar2 != 0) {
    if (lVar2 == param_2 + 0x90) {
      *plVar3 = (long)plVar4;
      (**(code **)(*(long *)*plVar1 + 0x18))((long *)*plVar1,plVar4);
      return param_1;
    }
    *plVar3 = lVar2;
    plVar3 = plVar1;
  }
  *plVar3 = 0;
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b3ceec"></a> `00b3ceec` | `fd 7b bd a9` | stp x29,x30,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b3cef0"></a> `00b3cef0` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3cef4"></a> `00b3cef4` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3cef8"></a> `00b3cef8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b3cefc"></a> `00b3cefc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b3cf00"></a> `00b3cf00` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b3cf04"></a> `00b3cf04` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00b3cf08"></a> `00b3cf08` | `a0 0e 42 f8` | ldr x0,[x21, #0x20]! | `FALL_THROUGH`
<a id="insn-00b3cf0c"></a> `00b3cf0c` | `bf 02 00 f9` | str xzr,[x21] | `FALL_THROUGH`
<a id="insn-00b3cf10"></a> `00b3cf10` | `1f 00 13 eb` | cmp x0,x19 | `FALL_THROUGH`
<a id="insn-00b3cf14"></a> `00b3cf14` | `80 00 00 54` | b.eq 0x00b3cf24 | `CONDITIONAL_JUMP`
<a id="insn-00b3cf18"></a> `00b3cf18` | `00 01 00 b4` | cbz x0,0x00b3cf38 | `CONDITIONAL_JUMP`
<a id="insn-00b3cf1c"></a> `00b3cf1c` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3cf20"></a> `00b3cf20` | `03 00 00 14` | b 0x00b3cf2c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cf24"></a> `00b3cf24` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3cf28"></a> `00b3cf28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b3cf2c"></a> `00b3cf2c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3cf30"></a> `00b3cf30` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3cf34"></a> `00b3cf34` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3cf38"></a> `00b3cf38` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00b3cf3c"></a> `00b3cf3c` | `09 0d 42 f8` | ldr x9,[x8, #0x20]! | `FALL_THROUGH`
<a id="insn-00b3cf40"></a> `00b3cf40` | `a9 00 00 b4` | cbz x9,0x00b3cf54 | `CONDITIONAL_JUMP`
<a id="insn-00b3cf44"></a> `00b3cf44` | `3f 01 14 eb` | cmp x9,x20 | `FALL_THROUGH`
<a id="insn-00b3cf48"></a> `00b3cf48` | `c0 00 00 54` | b.eq 0x00b3cf60 | `CONDITIONAL_JUMP`
<a id="insn-00b3cf4c"></a> `00b3cf4c` | `a9 02 00 f9` | str x9,[x21] | `FALL_THROUGH`
<a id="insn-00b3cf50"></a> `00b3cf50` | `02 00 00 14` | b 0x00b3cf58 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cf54"></a> `00b3cf54` | `e8 03 15 aa` | mov x8,x21 | `FALL_THROUGH`
<a id="insn-00b3cf58"></a> `00b3cf58` | `1f 01 00 f9` | str xzr,[x8] | `FALL_THROUGH`
<a id="insn-00b3cf5c"></a> `00b3cf5c` | `07 00 00 14` | b 0x00b3cf78 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cf60"></a> `00b3cf60` | `73 12 00 f9` | str x19,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00b3cf64"></a> `00b3cf64` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00b3cf68"></a> `00b3cf68` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b3cf6c"></a> `00b3cf6c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b3cf70"></a> `00b3cf70` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00b3cf74"></a> `00b3cf74` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3cf78"></a> `00b3cf78` | `f6 03 13 aa` | mov x22,x19 | `FALL_THROUGH`
<a id="insn-00b3cf7c"></a> `00b3cf7c` | `c0 0e 45 f8` | ldr x0,[x22, #0x50]! | `FALL_THROUGH`
<a id="insn-00b3cf80"></a> `00b3cf80` | `d5 82 00 d1` | sub x21,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00b3cf84"></a> `00b3cf84` | `df 02 00 f9` | str xzr,[x22] | `FALL_THROUGH`
<a id="insn-00b3cf88"></a> `00b3cf88` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00b3cf8c"></a> `00b3cf8c` | `80 00 00 54` | b.eq 0x00b3cf9c | `CONDITIONAL_JUMP`
<a id="insn-00b3cf90"></a> `00b3cf90` | `00 01 00 b4` | cbz x0,0x00b3cfb0 | `CONDITIONAL_JUMP`
<a id="insn-00b3cf94"></a> `00b3cf94` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3cf98"></a> `00b3cf98` | `03 00 00 14` | b 0x00b3cfa4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cf9c"></a> `00b3cf9c` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3cfa0"></a> `00b3cfa0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b3cfa4"></a> `00b3cfa4` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3cfa8"></a> `00b3cfa8` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3cfac"></a> `00b3cfac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3cfb0"></a> `00b3cfb0` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00b3cfb4"></a> `00b3cfb4` | `09 0d 45 f8` | ldr x9,[x8, #0x50]! | `FALL_THROUGH`
<a id="insn-00b3cfb8"></a> `00b3cfb8` | `c9 00 00 b4` | cbz x9,0x00b3cfd0 | `CONDITIONAL_JUMP`
<a id="insn-00b3cfbc"></a> `00b3cfbc` | `8a c2 00 91` | add x10,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00b3cfc0"></a> `00b3cfc0` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00b3cfc4"></a> `00b3cfc4` | `c0 00 00 54` | b.eq 0x00b3cfdc | `CONDITIONAL_JUMP`
<a id="insn-00b3cfc8"></a> `00b3cfc8` | `c9 02 00 f9` | str x9,[x22] | `FALL_THROUGH`
<a id="insn-00b3cfcc"></a> `00b3cfcc` | `02 00 00 14` | b 0x00b3cfd4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cfd0"></a> `00b3cfd0` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00b3cfd4"></a> `00b3cfd4` | `1f 01 00 f9` | str xzr,[x8] | `FALL_THROUGH`
<a id="insn-00b3cfd8"></a> `00b3cfd8` | `07 00 00 14` | b 0x00b3cff4 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3cfdc"></a> `00b3cfdc` | `d5 02 00 f9` | str x21,[x22] | `FALL_THROUGH`
<a id="insn-00b3cfe0"></a> `00b3cfe0` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00b3cfe4"></a> `00b3cfe4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b3cfe8"></a> `00b3cfe8` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b3cfec"></a> `00b3cfec` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b3cff0"></a> `00b3cff0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3cff4"></a> `00b3cff4` | `f6 03 13 aa` | mov x22,x19 | `FALL_THROUGH`
<a id="insn-00b3cff8"></a> `00b3cff8` | `c0 0e 48 f8` | ldr x0,[x22, #0x80]! | `FALL_THROUGH`
<a id="insn-00b3cffc"></a> `00b3cffc` | `d5 82 00 d1` | sub x21,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00b3d000"></a> `00b3d000` | `df 02 00 f9` | str xzr,[x22] | `FALL_THROUGH`
<a id="insn-00b3d004"></a> `00b3d004` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00b3d008"></a> `00b3d008` | `80 00 00 54` | b.eq 0x00b3d018 | `CONDITIONAL_JUMP`
<a id="insn-00b3d00c"></a> `00b3d00c` | `00 01 00 b4` | cbz x0,0x00b3d02c | `CONDITIONAL_JUMP`
<a id="insn-00b3d010"></a> `00b3d010` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3d014"></a> `00b3d014` | `03 00 00 14` | b 0x00b3d020 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d018"></a> `00b3d018` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3d01c"></a> `00b3d01c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b3d020"></a> `00b3d020` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3d024"></a> `00b3d024` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3d028"></a> `00b3d028` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3d02c"></a> `00b3d02c` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00b3d030"></a> `00b3d030` | `09 0d 48 f8` | ldr x9,[x8, #0x80]! | `FALL_THROUGH`
<a id="insn-00b3d034"></a> `00b3d034` | `c9 00 00 b4` | cbz x9,0x00b3d04c | `CONDITIONAL_JUMP`
<a id="insn-00b3d038"></a> `00b3d038` | `8a 82 01 91` | add x10,x20,#0x60 | `FALL_THROUGH`
<a id="insn-00b3d03c"></a> `00b3d03c` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00b3d040"></a> `00b3d040` | `c0 00 00 54` | b.eq 0x00b3d058 | `CONDITIONAL_JUMP`
<a id="insn-00b3d044"></a> `00b3d044` | `c9 02 00 f9` | str x9,[x22] | `FALL_THROUGH`
<a id="insn-00b3d048"></a> `00b3d048` | `02 00 00 14` | b 0x00b3d050 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d04c"></a> `00b3d04c` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00b3d050"></a> `00b3d050` | `1f 01 00 f9` | str xzr,[x8] | `FALL_THROUGH`
<a id="insn-00b3d054"></a> `00b3d054` | `07 00 00 14` | b 0x00b3d070 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d058"></a> `00b3d058` | `d5 02 00 f9` | str x21,[x22] | `FALL_THROUGH`
<a id="insn-00b3d05c"></a> `00b3d05c` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00b3d060"></a> `00b3d060` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b3d064"></a> `00b3d064` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b3d068"></a> `00b3d068` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b3d06c"></a> `00b3d06c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3d070"></a> `00b3d070` | `f6 03 13 aa` | mov x22,x19 | `FALL_THROUGH`
<a id="insn-00b3d074"></a> `00b3d074` | `c0 0e 4b f8` | ldr x0,[x22, #0xb0]! | `FALL_THROUGH`
<a id="insn-00b3d078"></a> `00b3d078` | `d5 82 00 d1` | sub x21,x22,#0x20 | `FALL_THROUGH`
<a id="insn-00b3d07c"></a> `00b3d07c` | `df 02 00 f9` | str xzr,[x22] | `FALL_THROUGH`
<a id="insn-00b3d080"></a> `00b3d080` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-00b3d084"></a> `00b3d084` | `80 00 00 54` | b.eq 0x00b3d094 | `CONDITIONAL_JUMP`
<a id="insn-00b3d088"></a> `00b3d088` | `00 01 00 b4` | cbz x0,0x00b3d0a8 | `CONDITIONAL_JUMP`
<a id="insn-00b3d08c"></a> `00b3d08c` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3d090"></a> `00b3d090` | `03 00 00 14` | b 0x00b3d09c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d094"></a> `00b3d094` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3d098"></a> `00b3d098` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b3d09c"></a> `00b3d09c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3d0a0"></a> `00b3d0a0` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3d0a4"></a> `00b3d0a4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3d0a8"></a> `00b3d0a8` | `e8 03 14 aa` | mov x8,x20 | `FALL_THROUGH`
<a id="insn-00b3d0ac"></a> `00b3d0ac` | `09 0d 4b f8` | ldr x9,[x8, #0xb0]! | `FALL_THROUGH`
<a id="insn-00b3d0b0"></a> `00b3d0b0` | `c9 00 00 b4` | cbz x9,0x00b3d0c8 | `CONDITIONAL_JUMP`
<a id="insn-00b3d0b4"></a> `00b3d0b4` | `8a 42 02 91` | add x10,x20,#0x90 | `FALL_THROUGH`
<a id="insn-00b3d0b8"></a> `00b3d0b8` | `3f 01 0a eb` | cmp x9,x10 | `FALL_THROUGH`
<a id="insn-00b3d0bc"></a> `00b3d0bc` | `c0 00 00 54` | b.eq 0x00b3d0d4 | `CONDITIONAL_JUMP`
<a id="insn-00b3d0c0"></a> `00b3d0c0` | `c9 02 00 f9` | str x9,[x22] | `FALL_THROUGH`
<a id="insn-00b3d0c4"></a> `00b3d0c4` | `02 00 00 14` | b 0x00b3d0cc | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d0c8"></a> `00b3d0c8` | `e8 03 16 aa` | mov x8,x22 | `FALL_THROUGH`
<a id="insn-00b3d0cc"></a> `00b3d0cc` | `1f 01 00 f9` | str xzr,[x8] | `FALL_THROUGH`
<a id="insn-00b3d0d0"></a> `00b3d0d0` | `07 00 00 14` | b 0x00b3d0ec | `UNCONDITIONAL_JUMP`
<a id="insn-00b3d0d4"></a> `00b3d0d4` | `d5 02 00 f9` | str x21,[x22] | `FALL_THROUGH`
<a id="insn-00b3d0d8"></a> `00b3d0d8` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00b3d0dc"></a> `00b3d0dc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b3d0e0"></a> `00b3d0e0` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00b3d0e4"></a> `00b3d0e4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00b3d0e8"></a> `00b3d0e8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3d0ec"></a> `00b3d0ec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b3d0f0"></a> `00b3d0f0` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b3d0f4"></a> `00b3d0f4` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3d0f8"></a> `00b3d0f8` | `fd 7b c3 a8` | ldp x29,x30,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b3d0fc"></a> `00b3d0fc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b3ceec`](#insn-00b3ceec) 範囲 `[['00b3ceec', '00b3cf13']]`
  - `FALL_THROUGH` [`00b3cf10`](#insn-00b3cf10) → [`00b3cf14`](#insn-00b3cf14)
- ブロック [`00b3cf14`](#insn-00b3cf14) 範囲 `[['00b3cf14', '00b3cf17']]`
  - `CONDITIONAL_JUMP` [`00b3cf14`](#insn-00b3cf14) → [`00b3cf24`](#insn-00b3cf24)
  - `FALL_THROUGH` [`00b3cf14`](#insn-00b3cf14) → [`00b3cf18`](#insn-00b3cf18)
- ブロック [`00b3cf18`](#insn-00b3cf18) 範囲 `[['00b3cf18', '00b3cf1b']]`
  - `CONDITIONAL_JUMP` [`00b3cf18`](#insn-00b3cf18) → [`00b3cf38`](#insn-00b3cf38)
  - `FALL_THROUGH` [`00b3cf18`](#insn-00b3cf18) → [`00b3cf1c`](#insn-00b3cf1c)
- ブロック [`00b3cf1c`](#insn-00b3cf1c) 範囲 `[['00b3cf1c', '00b3cf23']]`
  - `UNCONDITIONAL_JUMP` [`00b3cf20`](#insn-00b3cf20) → [`00b3cf2c`](#insn-00b3cf2c)
- ブロック [`00b3cf24`](#insn-00b3cf24) 範囲 `[['00b3cf24', '00b3cf2b']]`
  - `FALL_THROUGH` [`00b3cf28`](#insn-00b3cf28) → [`00b3cf2c`](#insn-00b3cf2c)
- ブロック [`00b3cf2c`](#insn-00b3cf2c) 範囲 `[['00b3cf2c', '00b3cf37']]`
  - `FALL_THROUGH` [`00b3cf34`](#insn-00b3cf34) → [`00b3cf38`](#insn-00b3cf38)
- ブロック [`00b3cf38`](#insn-00b3cf38) 範囲 `[['00b3cf38', '00b3cf43']]`
  - `CONDITIONAL_JUMP` [`00b3cf40`](#insn-00b3cf40) → [`00b3cf54`](#insn-00b3cf54)
  - `FALL_THROUGH` [`00b3cf40`](#insn-00b3cf40) → [`00b3cf44`](#insn-00b3cf44)
- ブロック [`00b3cf44`](#insn-00b3cf44) 範囲 `[['00b3cf44', '00b3cf4b']]`
  - `CONDITIONAL_JUMP` [`00b3cf48`](#insn-00b3cf48) → [`00b3cf60`](#insn-00b3cf60)
  - `FALL_THROUGH` [`00b3cf48`](#insn-00b3cf48) → [`00b3cf4c`](#insn-00b3cf4c)
- ブロック [`00b3cf4c`](#insn-00b3cf4c) 範囲 `[['00b3cf4c', '00b3cf4f']]`
  - `FALL_THROUGH` [`00b3cf4c`](#insn-00b3cf4c) → [`00b3cf50`](#insn-00b3cf50)
- ブロック [`00b3cf50`](#insn-00b3cf50) 範囲 `[['00b3cf50', '00b3cf53']]`
  - `UNCONDITIONAL_JUMP` [`00b3cf50`](#insn-00b3cf50) → [`00b3cf58`](#insn-00b3cf58)
- ブロック [`00b3cf54`](#insn-00b3cf54) 範囲 `[['00b3cf54', '00b3cf57']]`
  - `FALL_THROUGH` [`00b3cf54`](#insn-00b3cf54) → [`00b3cf58`](#insn-00b3cf58)
- ブロック [`00b3cf58`](#insn-00b3cf58) 範囲 `[['00b3cf58', '00b3cf5f']]`
  - `UNCONDITIONAL_JUMP` [`00b3cf5c`](#insn-00b3cf5c) → [`00b3cf78`](#insn-00b3cf78)
- ブロック [`00b3cf60`](#insn-00b3cf60) 範囲 `[['00b3cf60', '00b3cf6b']]`
  - `FALL_THROUGH` [`00b3cf68`](#insn-00b3cf68) → [`00b3cf6c`](#insn-00b3cf6c)
- ブロック [`00b3cf6c`](#insn-00b3cf6c) 範囲 `[['00b3cf6c', '00b3cf6f']]`
  - `FALL_THROUGH` [`00b3cf6c`](#insn-00b3cf6c) → [`00b3cf70`](#insn-00b3cf70)
- ブロック [`00b3cf70`](#insn-00b3cf70) 範囲 `[['00b3cf70', '00b3cf73']]`
  - `FALL_THROUGH` [`00b3cf70`](#insn-00b3cf70) → [`00b3cf74`](#insn-00b3cf74)
- ブロック [`00b3cf74`](#insn-00b3cf74) 範囲 `[['00b3cf74', '00b3cf77']]`
  - `FALL_THROUGH` [`00b3cf74`](#insn-00b3cf74) → [`00b3cf78`](#insn-00b3cf78)
- ブロック [`00b3cf78`](#insn-00b3cf78) 範囲 `[['00b3cf78', '00b3cf7b']]`
  - `FALL_THROUGH` [`00b3cf78`](#insn-00b3cf78) → [`00b3cf7c`](#insn-00b3cf7c)
- ブロック [`00b3cf7c`](#insn-00b3cf7c) 範囲 `[['00b3cf7c', '00b3cf83']]`
  - `FALL_THROUGH` [`00b3cf80`](#insn-00b3cf80) → [`00b3cf84`](#insn-00b3cf84)
- ブロック [`00b3cf84`](#insn-00b3cf84) 範囲 `[['00b3cf84', '00b3cf8f']]`
  - `CONDITIONAL_JUMP` [`00b3cf8c`](#insn-00b3cf8c) → [`00b3cf9c`](#insn-00b3cf9c)
  - `FALL_THROUGH` [`00b3cf8c`](#insn-00b3cf8c) → [`00b3cf90`](#insn-00b3cf90)
- ブロック [`00b3cf90`](#insn-00b3cf90) 範囲 `[['00b3cf90', '00b3cf93']]`
  - `CONDITIONAL_JUMP` [`00b3cf90`](#insn-00b3cf90) → [`00b3cfb0`](#insn-00b3cfb0)
  - `FALL_THROUGH` [`00b3cf90`](#insn-00b3cf90) → [`00b3cf94`](#insn-00b3cf94)
- ブロック [`00b3cf94`](#insn-00b3cf94) 範囲 `[['00b3cf94', '00b3cf9b']]`
  - `UNCONDITIONAL_JUMP` [`00b3cf98`](#insn-00b3cf98) → [`00b3cfa4`](#insn-00b3cfa4)
- ブロック [`00b3cf9c`](#insn-00b3cf9c) 範囲 `[['00b3cf9c', '00b3cfa3']]`
  - `FALL_THROUGH` [`00b3cfa0`](#insn-00b3cfa0) → [`00b3cfa4`](#insn-00b3cfa4)
- ブロック [`00b3cfa4`](#insn-00b3cfa4) 範囲 `[['00b3cfa4', '00b3cfaf']]`
  - `FALL_THROUGH` [`00b3cfac`](#insn-00b3cfac) → [`00b3cfb0`](#insn-00b3cfb0)
- ブロック [`00b3cfb0`](#insn-00b3cfb0) 範囲 `[['00b3cfb0', '00b3cfb3']]`
  - `FALL_THROUGH` [`00b3cfb0`](#insn-00b3cfb0) → [`00b3cfb4`](#insn-00b3cfb4)
- ブロック [`00b3cfb4`](#insn-00b3cfb4) 範囲 `[['00b3cfb4', '00b3cfbb']]`
  - `CONDITIONAL_JUMP` [`00b3cfb8`](#insn-00b3cfb8) → [`00b3cfd0`](#insn-00b3cfd0)
  - `FALL_THROUGH` [`00b3cfb8`](#insn-00b3cfb8) → [`00b3cfbc`](#insn-00b3cfbc)
- ブロック [`00b3cfbc`](#insn-00b3cfbc) 範囲 `[['00b3cfbc', '00b3cfc7']]`
  - `CONDITIONAL_JUMP` [`00b3cfc4`](#insn-00b3cfc4) → [`00b3cfdc`](#insn-00b3cfdc)
  - `FALL_THROUGH` [`00b3cfc4`](#insn-00b3cfc4) → [`00b3cfc8`](#insn-00b3cfc8)
- ブロック [`00b3cfc8`](#insn-00b3cfc8) 範囲 `[['00b3cfc8', '00b3cfcf']]`
  - `UNCONDITIONAL_JUMP` [`00b3cfcc`](#insn-00b3cfcc) → [`00b3cfd4`](#insn-00b3cfd4)
- ブロック [`00b3cfd0`](#insn-00b3cfd0) 範囲 `[['00b3cfd0', '00b3cfd3']]`
  - `FALL_THROUGH` [`00b3cfd0`](#insn-00b3cfd0) → [`00b3cfd4`](#insn-00b3cfd4)
- ブロック [`00b3cfd4`](#insn-00b3cfd4) 範囲 `[['00b3cfd4', '00b3cfdb']]`
  - `UNCONDITIONAL_JUMP` [`00b3cfd8`](#insn-00b3cfd8) → [`00b3cff4`](#insn-00b3cff4)
- ブロック [`00b3cfdc`](#insn-00b3cfdc) 範囲 `[['00b3cfdc', '00b3cff3']]`
  - `FALL_THROUGH` [`00b3cff0`](#insn-00b3cff0) → [`00b3cff4`](#insn-00b3cff4)
- ブロック [`00b3cff4`](#insn-00b3cff4) 範囲 `[['00b3cff4', '00b3d00b']]`
  - `CONDITIONAL_JUMP` [`00b3d008`](#insn-00b3d008) → [`00b3d018`](#insn-00b3d018)
  - `FALL_THROUGH` [`00b3d008`](#insn-00b3d008) → [`00b3d00c`](#insn-00b3d00c)
- ブロック [`00b3d00c`](#insn-00b3d00c) 範囲 `[['00b3d00c', '00b3d00f']]`
  - `CONDITIONAL_JUMP` [`00b3d00c`](#insn-00b3d00c) → [`00b3d02c`](#insn-00b3d02c)
  - `FALL_THROUGH` [`00b3d00c`](#insn-00b3d00c) → [`00b3d010`](#insn-00b3d010)
- ブロック [`00b3d010`](#insn-00b3d010) 範囲 `[['00b3d010', '00b3d017']]`
  - `UNCONDITIONAL_JUMP` [`00b3d014`](#insn-00b3d014) → [`00b3d020`](#insn-00b3d020)
- ブロック [`00b3d018`](#insn-00b3d018) 範囲 `[['00b3d018', '00b3d01f']]`
  - `FALL_THROUGH` [`00b3d01c`](#insn-00b3d01c) → [`00b3d020`](#insn-00b3d020)
- ブロック [`00b3d020`](#insn-00b3d020) 範囲 `[['00b3d020', '00b3d02b']]`
  - `FALL_THROUGH` [`00b3d028`](#insn-00b3d028) → [`00b3d02c`](#insn-00b3d02c)
- ブロック [`00b3d02c`](#insn-00b3d02c) 範囲 `[['00b3d02c', '00b3d037']]`
  - `CONDITIONAL_JUMP` [`00b3d034`](#insn-00b3d034) → [`00b3d04c`](#insn-00b3d04c)
  - `FALL_THROUGH` [`00b3d034`](#insn-00b3d034) → [`00b3d038`](#insn-00b3d038)
- ブロック [`00b3d038`](#insn-00b3d038) 範囲 `[['00b3d038', '00b3d03b']]`
  - `FALL_THROUGH` [`00b3d038`](#insn-00b3d038) → [`00b3d03c`](#insn-00b3d03c)
- ブロック [`00b3d03c`](#insn-00b3d03c) 範囲 `[['00b3d03c', '00b3d03f']]`
  - `FALL_THROUGH` [`00b3d03c`](#insn-00b3d03c) → [`00b3d040`](#insn-00b3d040)
- ブロック [`00b3d040`](#insn-00b3d040) 範囲 `[['00b3d040', '00b3d043']]`
  - `CONDITIONAL_JUMP` [`00b3d040`](#insn-00b3d040) → [`00b3d058`](#insn-00b3d058)
  - `FALL_THROUGH` [`00b3d040`](#insn-00b3d040) → [`00b3d044`](#insn-00b3d044)
- ブロック [`00b3d044`](#insn-00b3d044) 範囲 `[['00b3d044', '00b3d04b']]`
  - `UNCONDITIONAL_JUMP` [`00b3d048`](#insn-00b3d048) → [`00b3d050`](#insn-00b3d050)
- ブロック [`00b3d04c`](#insn-00b3d04c) 範囲 `[['00b3d04c', '00b3d04f']]`
  - `FALL_THROUGH` [`00b3d04c`](#insn-00b3d04c) → [`00b3d050`](#insn-00b3d050)
- ブロック [`00b3d050`](#insn-00b3d050) 範囲 `[['00b3d050', '00b3d057']]`
  - `UNCONDITIONAL_JUMP` [`00b3d054`](#insn-00b3d054) → [`00b3d070`](#insn-00b3d070)
- ブロック [`00b3d058`](#insn-00b3d058) 範囲 `[['00b3d058', '00b3d06f']]`
  - `FALL_THROUGH` [`00b3d06c`](#insn-00b3d06c) → [`00b3d070`](#insn-00b3d070)
- ブロック [`00b3d070`](#insn-00b3d070) 範囲 `[['00b3d070', '00b3d073']]`
  - `FALL_THROUGH` [`00b3d070`](#insn-00b3d070) → [`00b3d074`](#insn-00b3d074)
- ブロック [`00b3d074`](#insn-00b3d074) 範囲 `[['00b3d074', '00b3d077']]`
  - `FALL_THROUGH` [`00b3d074`](#insn-00b3d074) → [`00b3d078`](#insn-00b3d078)
- ブロック [`00b3d078`](#insn-00b3d078) 範囲 `[['00b3d078', '00b3d087']]`
  - `CONDITIONAL_JUMP` [`00b3d084`](#insn-00b3d084) → [`00b3d094`](#insn-00b3d094)
  - `FALL_THROUGH` [`00b3d084`](#insn-00b3d084) → [`00b3d088`](#insn-00b3d088)
- ブロック [`00b3d088`](#insn-00b3d088) 範囲 `[['00b3d088', '00b3d08b']]`
  - `CONDITIONAL_JUMP` [`00b3d088`](#insn-00b3d088) → [`00b3d0a8`](#insn-00b3d0a8)
  - `FALL_THROUGH` [`00b3d088`](#insn-00b3d088) → [`00b3d08c`](#insn-00b3d08c)
- ブロック [`00b3d08c`](#insn-00b3d08c) 範囲 `[['00b3d08c', '00b3d093']]`
  - `UNCONDITIONAL_JUMP` [`00b3d090`](#insn-00b3d090) → [`00b3d09c`](#insn-00b3d09c)
- ブロック [`00b3d094`](#insn-00b3d094) 範囲 `[['00b3d094', '00b3d09b']]`
  - `FALL_THROUGH` [`00b3d098`](#insn-00b3d098) → [`00b3d09c`](#insn-00b3d09c)
- ブロック [`00b3d09c`](#insn-00b3d09c) 範囲 `[['00b3d09c', '00b3d0a7']]`
  - `FALL_THROUGH` [`00b3d0a4`](#insn-00b3d0a4) → [`00b3d0a8`](#insn-00b3d0a8)
- ブロック [`00b3d0a8`](#insn-00b3d0a8) 範囲 `[['00b3d0a8', '00b3d0b3']]`
  - `CONDITIONAL_JUMP` [`00b3d0b0`](#insn-00b3d0b0) → [`00b3d0c8`](#insn-00b3d0c8)
  - `FALL_THROUGH` [`00b3d0b0`](#insn-00b3d0b0) → [`00b3d0b4`](#insn-00b3d0b4)
- ブロック [`00b3d0b4`](#insn-00b3d0b4) 範囲 `[['00b3d0b4', '00b3d0bf']]`
  - `CONDITIONAL_JUMP` [`00b3d0bc`](#insn-00b3d0bc) → [`00b3d0d4`](#insn-00b3d0d4)
  - `FALL_THROUGH` [`00b3d0bc`](#insn-00b3d0bc) → [`00b3d0c0`](#insn-00b3d0c0)
- ブロック [`00b3d0c0`](#insn-00b3d0c0) 範囲 `[['00b3d0c0', '00b3d0c7']]`
  - `UNCONDITIONAL_JUMP` [`00b3d0c4`](#insn-00b3d0c4) → [`00b3d0cc`](#insn-00b3d0cc)
- ブロック [`00b3d0c8`](#insn-00b3d0c8) 範囲 `[['00b3d0c8', '00b3d0cb']]`
  - `FALL_THROUGH` [`00b3d0c8`](#insn-00b3d0c8) → [`00b3d0cc`](#insn-00b3d0cc)
- ブロック [`00b3d0cc`](#insn-00b3d0cc) 範囲 `[['00b3d0cc', '00b3d0d3']]`
  - `UNCONDITIONAL_JUMP` [`00b3d0d0`](#insn-00b3d0d0) → [`00b3d0ec`](#insn-00b3d0ec)
- ブロック [`00b3d0d4`](#insn-00b3d0d4) 範囲 `[['00b3d0d4', '00b3d0eb']]`
  - `FALL_THROUGH` [`00b3d0e8`](#insn-00b3d0e8) → [`00b3d0ec`](#insn-00b3d0ec)
- ブロック [`00b3d0ec`](#insn-00b3d0ec) 範囲 `[['00b3d0ec', '00b3d0ff']]`

## 命令位置別の参照

- [`00b3ceec`](#insn-00b3ceec) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cef0`](#insn-00b3cef0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cef4`](#insn-00b3cef4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf14`](#insn-00b3cf14) → [`00b3cf24`](#insn-00b3cf24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf18`](#insn-00b3cf18) → [`00b3cf38`](#insn-00b3cf38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf20`](#insn-00b3cf20) → [`00b3cf2c`](#insn-00b3cf2c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf40`](#insn-00b3cf40) → [`00b3cf54`](#insn-00b3cf54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf48`](#insn-00b3cf48) → [`00b3cf60`](#insn-00b3cf60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf50`](#insn-00b3cf50) → [`00b3cf58`](#insn-00b3cf58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf5c`](#insn-00b3cf5c) → [`00b3cf78`](#insn-00b3cf78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf8c`](#insn-00b3cf8c) → [`00b3cf9c`](#insn-00b3cf9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf90`](#insn-00b3cf90) → [`00b3cfb0`](#insn-00b3cfb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cf98`](#insn-00b3cf98) → [`00b3cfa4`](#insn-00b3cfa4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cfb8`](#insn-00b3cfb8) → [`00b3cfd0`](#insn-00b3cfd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cfc4`](#insn-00b3cfc4) → [`00b3cfdc`](#insn-00b3cfdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cfcc`](#insn-00b3cfcc) → [`00b3cfd4`](#insn-00b3cfd4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3cfd8`](#insn-00b3cfd8) → [`00b3cff4`](#insn-00b3cff4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d008`](#insn-00b3d008) → [`00b3d018`](#insn-00b3d018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d00c`](#insn-00b3d00c) → [`00b3d02c`](#insn-00b3d02c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d014`](#insn-00b3d014) → [`00b3d020`](#insn-00b3d020) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d034`](#insn-00b3d034) → [`00b3d04c`](#insn-00b3d04c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d040`](#insn-00b3d040) → [`00b3d058`](#insn-00b3d058) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d048`](#insn-00b3d048) → [`00b3d050`](#insn-00b3d050) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d054`](#insn-00b3d054) → [`00b3d070`](#insn-00b3d070) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d084`](#insn-00b3d084) → [`00b3d094`](#insn-00b3d094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d088`](#insn-00b3d088) → [`00b3d0a8`](#insn-00b3d0a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d090`](#insn-00b3d090) → [`00b3d09c`](#insn-00b3d09c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0b0`](#insn-00b3d0b0) → [`00b3d0c8`](#insn-00b3d0c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0bc`](#insn-00b3d0bc) → [`00b3d0d4`](#insn-00b3d0d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0c4`](#insn-00b3d0c4) → [`00b3d0cc`](#insn-00b3d0cc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0d0`](#insn-00b3d0d0) → [`00b3d0ec`](#insn-00b3d0ec) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0f0`](#insn-00b3d0f0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0f4`](#insn-00b3d0f4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3d0f8`](#insn-00b3d0f8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b3ceec`](#insn-00b3ceec)

~~~json
{
  "source": "00b3ceec",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cef0`](#insn-00b3cef0)

~~~json
{
  "source": "00b3cef0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cef4`](#insn-00b3cef4)

~~~json
{
  "source": "00b3cef4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf14`](#insn-00b3cf14)

~~~json
{
  "source": "00b3cf14",
  "target": "00b3cf24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf18`](#insn-00b3cf18)

~~~json
{
  "source": "00b3cf18",
  "target": "00b3cf38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf20`](#insn-00b3cf20)

~~~json
{
  "source": "00b3cf20",
  "target": "00b3cf2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf40`](#insn-00b3cf40)

~~~json
{
  "source": "00b3cf40",
  "target": "00b3cf54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf48`](#insn-00b3cf48)

~~~json
{
  "source": "00b3cf48",
  "target": "00b3cf60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf50`](#insn-00b3cf50)

~~~json
{
  "source": "00b3cf50",
  "target": "00b3cf58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf5c`](#insn-00b3cf5c)

~~~json
{
  "source": "00b3cf5c",
  "target": "00b3cf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf8c`](#insn-00b3cf8c)

~~~json
{
  "source": "00b3cf8c",
  "target": "00b3cf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf90`](#insn-00b3cf90)

~~~json
{
  "source": "00b3cf90",
  "target": "00b3cfb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cf98`](#insn-00b3cf98)

~~~json
{
  "source": "00b3cf98",
  "target": "00b3cfa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cfb8`](#insn-00b3cfb8)

~~~json
{
  "source": "00b3cfb8",
  "target": "00b3cfd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cfc4`](#insn-00b3cfc4)

~~~json
{
  "source": "00b3cfc4",
  "target": "00b3cfdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cfcc`](#insn-00b3cfcc)

~~~json
{
  "source": "00b3cfcc",
  "target": "00b3cfd4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3cfd8`](#insn-00b3cfd8)

~~~json
{
  "source": "00b3cfd8",
  "target": "00b3cff4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d008`](#insn-00b3d008)

~~~json
{
  "source": "00b3d008",
  "target": "00b3d018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d00c`](#insn-00b3d00c)

~~~json
{
  "source": "00b3d00c",
  "target": "00b3d02c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d014`](#insn-00b3d014)

~~~json
{
  "source": "00b3d014",
  "target": "00b3d020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d034`](#insn-00b3d034)

~~~json
{
  "source": "00b3d034",
  "target": "00b3d04c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d040`](#insn-00b3d040)

~~~json
{
  "source": "00b3d040",
  "target": "00b3d058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d048`](#insn-00b3d048)

~~~json
{
  "source": "00b3d048",
  "target": "00b3d050",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d054`](#insn-00b3d054)

~~~json
{
  "source": "00b3d054",
  "target": "00b3d070",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d084`](#insn-00b3d084)

~~~json
{
  "source": "00b3d084",
  "target": "00b3d094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d088`](#insn-00b3d088)

~~~json
{
  "source": "00b3d088",
  "target": "00b3d0a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d090`](#insn-00b3d090)

~~~json
{
  "source": "00b3d090",
  "target": "00b3d09c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0b0`](#insn-00b3d0b0)

~~~json
{
  "source": "00b3d0b0",
  "target": "00b3d0c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0bc`](#insn-00b3d0bc)

~~~json
{
  "source": "00b3d0bc",
  "target": "00b3d0d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0c4`](#insn-00b3d0c4)

~~~json
{
  "source": "00b3d0c4",
  "target": "00b3d0cc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0d0`](#insn-00b3d0d0)

~~~json
{
  "source": "00b3d0d0",
  "target": "00b3d0ec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0f0`](#insn-00b3d0f0)

~~~json
{
  "source": "00b3d0f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0f4`](#insn-00b3d0f4)

~~~json
{
  "source": "00b3d0f4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3d0f8`](#insn-00b3d0f8)

~~~json
{
  "source": "00b3d0f8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00be5afc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00be21c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be21c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0078.md#compare-752e8d4a91e675458bd3a12bc290f8f3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be5afc",
  "name": "_ZN8firebase4auth4User6DeleteEv",
  "size": 416,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "94d0256431781a60898788543cedcf142c3c5bd1c66f2dddc148085d30fef3b4",
  "source_text_sha256": "94d0256431781a60898788543cedcf142c3c5bd1c66f2dddc148085d30fef3b4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be5afc",
        "00be5c9b"
      ]
    ],
    "bytes_sha256": "1d94c4561fc227b9ca50246fa60918dd550dd5aa7ce280e5c18f65723bb6d3d1",
    "instruction_count": 104,
    "instruction_bytes": 416,
    "body_bytes": 416,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c5f6d0](../00c5f/00c5f6d0.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f6e0](../00c5f/00c5f6e0.md)
- [00c5f830](../00c5f/00c5f830.md)
- [00c5f8c0](../00c5f/00c5f8c0.md)
- [00c5fa20](../00c5f/00c5fa20.md)
- [00c5fa50](../00c5f/00c5fa50.md)
- [00c5fa90](../00c5f/00c5fa90.md)
- [00c5fb90](../00c5f/00c5fb90.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c62950](../00c62/00c62950.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2904 bytes

~~~c

void _ZN8firebase4auth4User6DeleteEv(long param_1,long param_2)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  ulong uVar4;
  undefined8 uVar5;
  long lVar6;
  long lVar7;
  long lVar8;
  undefined8 *puVar9;
  undefined1 auStack_88 [16];
  undefined1 auStack_78 [16];
  undefined1 auStack_68 [16];
  long local_58;
  
  lVar1 = tpidr_el0;
                    /* try { // try from 00be5b1c to 00ce5b63 has its CatchHandler @ 00bee928 */
  local_58 = *(long *)(lVar1 + 0x28);
  lVar8 = *(long *)(param_2 + 0x98);
  if ((lVar8 == 0) || (*(long *)(lVar8 + 0x200) == 0)) {
    _ZN8firebase5MutexC1ENS0_4ModeE(param_1,0);
    *(undefined8 *)(param_1 + 0x28) = 0;
    _ZN8firebase12FutureHandleC1EmPNS_6detail18FutureApiInterfaceE(param_1 + 0x30,0,0);
  }
  else {
    lVar8 = lVar8 + 0x10;
    _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E(auStack_68,lVar8,0x18,0,0);
    _ZN8firebase12FutureHandleC1ERKS0_(auStack_78,auStack_68);
                    /* try { // try from 00be5b64 to 00ce5ba3 has its CatchHandler @ 00be58c8 */
    _ZN8firebase12FutureHandleD2Ev(auStack_68);
    plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(**(undefined8 **)(param_2 + 0x98));
    uVar3 = FUN_00499dd4(plVar2,*(undefined8 *)(*(long *)(param_2 + 0x98) + 0x200),DAT_01156f40);
    uVar4 = _ZN8firebase4auth29CheckAndCompleteFutureOnErrorIvEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE
                      (plVar2,lVar8,auStack_78);
                    /* try { // try from 00be5ba4 to 00ce5beb has its CatchHandler @ 00bee910 */
    if ((uVar4 & 1) == 0) {
      _ZN8firebase12FutureHandleC1ERKS0_(auStack_88,auStack_78);
      puVar9 = *(undefined8 **)(param_2 + 0x98);
      uVar5 = _ZNK8firebase3App9GetJNIEnvEv(*puVar9);
      lVar6 = _Znwm(0x20);
      _ZN8firebase12FutureHandleC1ERKS0_(lVar6,auStack_88);
      *(undefined8 **)(lVar6 + 0x10) = puVar9;
      *(code **)(lVar6 + 0x18) = FUN_00be5eec;
      if ((*(byte *)(puVar9 + 0x28) & 1) == 0) {
                    /* try { // try from 00be5bec to 00ce5f4b has its CatchHandler @ 00be58c8 */
        lVar7 = (long)puVar9 + 0x141;
      }
      else {
        lVar7 = puVar9[0x2a];
      }
      _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_
                (uVar5,uVar3,
                 PTR__ZN8firebase4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv_00ca0a68
                 ,lVar6,lVar7);
      _ZN8firebase12FutureHandleD2Ev(auStack_88);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
    }
    _ZN8firebase6FutureIvEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE
              (param_1,lVar8,auStack_78);
    _ZN8firebase12FutureHandleD2Ev(auStack_78);
  }
  if (*(long *)(lVar1 + 0x28) == local_58) {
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
<a id="insn-00be5afc"></a> `00be5afc` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00be5b00"></a> `00be5b00` | `fa 67 04 a9` | stp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00be5b04"></a> `00be5b04` | `f8 5f 05 a9` | stp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00be5b08"></a> `00be5b08` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00be5b0c"></a> `00be5b0c` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00be5b10"></a> `00be5b10` | `fd 7b 08 a9` | stp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00be5b14"></a> `00be5b14` | `fd 03 02 91` | add x29,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00be5b18"></a> `00be5b18` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00be5b1c"></a> `00be5b1c` | `29 17 40 f9` | ldr x9,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00be5b20"></a> `00be5b20` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00be5b24"></a> `00be5b24` | `e9 1f 00 f9` | str x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00be5b28"></a> `00be5b28` | `09 4c 40 f9` | ldr x9,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be5b2c"></a> `00be5b2c` | `69 06 00 b4` | cbz x9,0x00be5bf8 | `CONDITIONAL_JUMP`
<a id="insn-00be5b30"></a> `00be5b30` | `28 01 41 f9` | ldr x8,[x9, #0x200] | `FALL_THROUGH`
<a id="insn-00be5b34"></a> `00be5b34` | `28 06 00 b4` | cbz x8,0x00be5bf8 | `CONDITIONAL_JUMP`
<a id="insn-00be5b38"></a> `00be5b38` | `34 41 00 91` | add x20,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00be5b3c"></a> `00be5b3c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00be5b40"></a> `00be5b40` | `e8 a3 00 91` | add x8,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00be5b44"></a> `00be5b44` | `01 03 80 52` | mov w1,#0x18 | `FALL_THROUGH`
<a id="insn-00be5b48"></a> `00be5b48` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00be5b4c"></a> `00be5b4c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00be5b50"></a> `00be5b50` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00be5b54"></a> `00be5b54` | `cf e7 01 94` | bl 0x00c5fa90 | `UNCONDITIONAL_CALL`
<a id="insn-00be5b58"></a> `00be5b58` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00be5b5c"></a> `00be5b5c` | `e1 a3 00 91` | add x1,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00be5b60"></a> `00be5b60` | `bc e7 01 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00be5b64"></a> `00be5b64` | `e0 a3 00 91` | add x0,sp,#0x28 | `FALL_THROUGH`
<a id="insn-00be5b68"></a> `00be5b68` | `de e6 01 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5b6c"></a> `00be5b6c` | `e8 4e 40 f9` | ldr x8,[x23, #0x98] | `FALL_THROUGH`
<a id="insn-00be5b70"></a> `00be5b70` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00be5b74"></a> `00be5b74` | `57 e8 01 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5b78"></a> `00be5b78` | `e8 4e 40 f9` | ldr x8,[x23, #0x98] | `FALL_THROUGH`
<a id="insn-00be5b7c"></a> `00be5b7c` | `89 2b 00 b0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00be5b80"></a> `00be5b80` | `22 a1 47 f9` | ldr x2,[x9, #0xf40] | `FALL_THROUGH`
<a id="insn-00be5b84"></a> `00be5b84` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00be5b88"></a> `00be5b88` | `01 01 41 f9` | ldr x1,[x8, #0x200] | `FALL_THROUGH`
<a id="insn-00be5b8c"></a> `00be5b8c` | `92 d0 e2 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00be5b90"></a> `00be5b90` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00be5b94"></a> `00be5b94` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00be5b98"></a> `00be5b98` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00be5b9c"></a> `00be5b9c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00be5ba0"></a> `00be5ba0` | `6c f3 01 94` | bl 0x00c62950 | `UNCONDITIONAL_CALL`
<a id="insn-00be5ba4"></a> `00be5ba4` | `80 05 00 37` | tbnz w0,#0x0,0x00be5c54 | `CONDITIONAL_JUMP`
<a id="insn-00be5ba8"></a> `00be5ba8` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00be5bac"></a> `00be5bac` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00be5bb0"></a> `00be5bb0` | `a8 e7 01 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00be5bb4"></a> `00be5bb4` | `fa 4e 40 f9` | ldr x26,[x23, #0x98] | `FALL_THROUGH`
<a id="insn-00be5bb8"></a> `00be5bb8` | `40 03 40 f9` | ldr x0,[x26] | `FALL_THROUGH`
<a id="insn-00be5bbc"></a> `00be5bbc` | `45 e8 01 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5bc0"></a> `00be5bc0` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00be5bc4"></a> `00be5bc4` | `00 04 80 52` | mov w0,#0x20 | `FALL_THROUGH`
<a id="insn-00be5bc8"></a> `00be5bc8` | `c6 db 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5bcc"></a> `00be5bcc` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00be5bd0"></a> `00be5bd0` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00be5bd4"></a> `00be5bd4` | `9f e7 01 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00be5bd8"></a> `00be5bd8` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00be5bdc"></a> `00be5bdc` | `88 18 00 10` | adr x8,0xbe5eec | `FALL_THROUGH`
<a id="insn-00be5be0"></a> `00be5be0` | `1a 23 01 a9` | stp x26,x8,[x24, #0x10] | `FALL_THROUGH`
<a id="insn-00be5be4"></a> `00be5be4` | `48 03 45 39` | ldrb w8,[x26, #0x140] | `FALL_THROUGH`
<a id="insn-00be5be8"></a> `00be5be8` | `a8 01 00 37` | tbnz w8,#0x0,0x00be5c1c | `CONDITIONAL_JUMP`
<a id="insn-00be5bec"></a> `00be5bec` | `48 03 05 91` | add x8,x26,#0x140 | `FALL_THROUGH`
<a id="insn-00be5bf0"></a> `00be5bf0` | `04 05 00 91` | add x4,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00be5bf4"></a> `00be5bf4` | `0b 00 00 14` | b 0x00be5c20 | `UNCONDITIONAL_JUMP`
<a id="insn-00be5bf8"></a> `00be5bf8` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5bfc"></a> `00be5bfc` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00be5c00"></a> `00be5c00` | `30 e7 01 94` | bl 0x00c5f8c0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c04"></a> `00be5c04` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00be5c08"></a> `00be5c08` | `7f 16 00 f9` | str xzr,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00be5c0c"></a> `00be5c0c` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00be5c10"></a> `00be5c10` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00be5c14"></a> `00be5c14` | `07 e7 01 94` | bl 0x00c5f830 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c18"></a> `00be5c18` | `15 00 00 14` | b 0x00be5c6c | `UNCONDITIONAL_JUMP`
<a id="insn-00be5c1c"></a> `00be5c1c` | `44 ab 40 f9` | ldr x4,[x26, #0x150] | `FALL_THROUGH`
<a id="insn-00be5c20"></a> `00be5c20` | `c2 05 00 f0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00be5c24"></a> `00be5c24` | `42 34 45 f9` | ldr x2,[x2, #0xa68] | `FALL_THROUGH`
<a id="insn-00be5c28"></a> `00be5c28` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00be5c2c"></a> `00be5c2c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00be5c30"></a> `00be5c30` | `e3 03 18 aa` | mov x3,x24 | `FALL_THROUGH`
<a id="insn-00be5c34"></a> `00be5c34` | `d7 e7 01 94` | bl 0x00c5fb90 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c38"></a> `00be5c38` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00be5c3c"></a> `00be5c3c` | `a9 e6 01 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c40"></a> `00be5c40` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00be5c44"></a> `00be5c44` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00be5c48"></a> `00be5c48` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00be5c4c"></a> `00be5c4c` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00be5c50"></a> `00be5c50` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be5c54"></a> `00be5c54` | `e2 63 00 91` | add x2,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00be5c58"></a> `00be5c58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be5c5c"></a> `00be5c5c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00be5c60"></a> `00be5c60` | `70 e7 01 94` | bl 0x00c5fa20 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c64"></a> `00be5c64` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00be5c68"></a> `00be5c68` | `9e e6 01 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00be5c6c"></a> `00be5c6c` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00be5c70"></a> `00be5c70` | `e9 1f 40 f9` | ldr x9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00be5c74"></a> `00be5c74` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00be5c78"></a> `00be5c78` | `01 01 00 54` | b.ne 0x00be5c98 | `CONDITIONAL_JUMP`
<a id="insn-00be5c7c"></a> `00be5c7c` | `fd 7b 48 a9` | ldp x29,x30,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00be5c80"></a> `00be5c80` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00be5c84"></a> `00be5c84` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00be5c88"></a> `00be5c88` | `f8 5f 45 a9` | ldp x24,x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00be5c8c"></a> `00be5c8c` | `fa 67 44 a9` | ldp x26,x25,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00be5c90"></a> `00be5c90` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00be5c94"></a> `00be5c94` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00be5c98"></a> `00be5c98` | `a6 db 01 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be5afc`](#insn-00be5afc) 範囲 `[['00be5afc', '00be5b1b']]`
  - `FALL_THROUGH` [`00be5b18`](#insn-00be5b18) → [`00be5b1c`](#insn-00be5b1c)
- ブロック [`00be5b1c`](#insn-00be5b1c) 範囲 `[['00be5b1c', '00be5b2f']]`
  - `CONDITIONAL_JUMP` [`00be5b2c`](#insn-00be5b2c) → [`00be5bf8`](#insn-00be5bf8)
  - `FALL_THROUGH` [`00be5b2c`](#insn-00be5b2c) → [`00be5b30`](#insn-00be5b30)
- ブロック [`00be5b30`](#insn-00be5b30) 範囲 `[['00be5b30', '00be5b37']]`
  - `CONDITIONAL_JUMP` [`00be5b34`](#insn-00be5b34) → [`00be5bf8`](#insn-00be5bf8)
  - `FALL_THROUGH` [`00be5b34`](#insn-00be5b34) → [`00be5b38`](#insn-00be5b38)
- ブロック [`00be5b38`](#insn-00be5b38) 範囲 `[['00be5b38', '00be5b63']]`
  - `FALL_THROUGH` [`00be5b60`](#insn-00be5b60) → [`00be5b64`](#insn-00be5b64)
- ブロック [`00be5b64`](#insn-00be5b64) 範囲 `[['00be5b64', '00be5ba3']]`
  - `FALL_THROUGH` [`00be5ba0`](#insn-00be5ba0) → [`00be5ba4`](#insn-00be5ba4)
- ブロック [`00be5ba4`](#insn-00be5ba4) 範囲 `[['00be5ba4', '00be5ba7']]`
  - `CONDITIONAL_JUMP` [`00be5ba4`](#insn-00be5ba4) → [`00be5c54`](#insn-00be5c54)
  - `FALL_THROUGH` [`00be5ba4`](#insn-00be5ba4) → [`00be5ba8`](#insn-00be5ba8)
- ブロック [`00be5ba8`](#insn-00be5ba8) 範囲 `[['00be5ba8', '00be5beb']]`
  - `CONDITIONAL_JUMP` [`00be5be8`](#insn-00be5be8) → [`00be5c1c`](#insn-00be5c1c)
  - `FALL_THROUGH` [`00be5be8`](#insn-00be5be8) → [`00be5bec`](#insn-00be5bec)
- ブロック [`00be5bec`](#insn-00be5bec) 範囲 `[['00be5bec', '00be5bf7']]`
  - `UNCONDITIONAL_JUMP` [`00be5bf4`](#insn-00be5bf4) → [`00be5c20`](#insn-00be5c20)
- ブロック [`00be5bf8`](#insn-00be5bf8) 範囲 `[['00be5bf8', '00be5c1b']]`
  - `UNCONDITIONAL_JUMP` [`00be5c18`](#insn-00be5c18) → [`00be5c6c`](#insn-00be5c6c)
- ブロック [`00be5c1c`](#insn-00be5c1c) 範囲 `[['00be5c1c', '00be5c1f']]`
  - `FALL_THROUGH` [`00be5c1c`](#insn-00be5c1c) → [`00be5c20`](#insn-00be5c20)
- ブロック [`00be5c20`](#insn-00be5c20) 範囲 `[['00be5c20', '00be5c53']]`
  - `FALL_THROUGH` [`00be5c50`](#insn-00be5c50) → [`00be5c54`](#insn-00be5c54)
- ブロック [`00be5c54`](#insn-00be5c54) 範囲 `[['00be5c54', '00be5c6b']]`
  - `FALL_THROUGH` [`00be5c68`](#insn-00be5c68) → [`00be5c6c`](#insn-00be5c6c)
- ブロック [`00be5c6c`](#insn-00be5c6c) 範囲 `[['00be5c6c', '00be5c7b']]`
  - `CONDITIONAL_JUMP` [`00be5c78`](#insn-00be5c78) → [`00be5c98`](#insn-00be5c98)
  - `FALL_THROUGH` [`00be5c78`](#insn-00be5c78) → [`00be5c7c`](#insn-00be5c7c)
- ブロック [`00be5c7c`](#insn-00be5c7c) 範囲 `[['00be5c7c', '00be5c97']]`
- ブロック [`00be5c98`](#insn-00be5c98) 範囲 `[['00be5c98', '00be5c9b']]`

## 命令位置別の参照

- [`00be5b00`](#insn-00be5b00) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b04`](#insn-00be5b04) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b08`](#insn-00be5b08) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b0c`](#insn-00be5b0c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b10`](#insn-00be5b10) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b24`](#insn-00be5b24) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b2c`](#insn-00be5b2c) → [`00be5bf8`](#insn-00be5bf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b34`](#insn-00be5b34) → [`00be5bf8`](#insn-00be5bf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5b54`](#insn-00be5b54) → [`00c5fa90`](../00c5f/00c5fa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa90` · 推定シンボル `None` · 推定型 `None`
- [`00be5b60`](#insn-00be5b60) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00be5b68`](#insn-00be5b68) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00be5b74`](#insn-00be5b74) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00be5b80`](#insn-00be5b80) → `01156f40`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be5b8c`](#insn-00be5b8c) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00be5ba0`](#insn-00be5ba0) → [`00c62950`](../00c62/00c62950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62950` · 推定シンボル `None` · 推定型 `None`
- [`00be5ba4`](#insn-00be5ba4) → [`00be5c54`](#insn-00be5c54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5bb0`](#insn-00be5bb0) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00be5bbc`](#insn-00be5bbc) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00be5bc8`](#insn-00be5bc8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00be5bd4`](#insn-00be5bd4) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00be5be0`](#insn-00be5be0) → [`00be5eec`](00be5eec.md) · `DATA` · `ANALYSIS` · 関数 `00be5eec` · 推定シンボル `None` · 推定型 `None`
- [`00be5be8`](#insn-00be5be8) → [`00be5c1c`](#insn-00be5c1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5bf4`](#insn-00be5bf4) → [`00be5c20`](#insn-00be5c20) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c00`](#insn-00be5c00) → [`00c5f8c0`](../00c5f/00c5f8c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8c0` · 推定シンボル `None` · 推定型 `None`
- [`00be5c14`](#insn-00be5c14) → [`00c5f830`](../00c5f/00c5f830.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f830` · 推定シンボル `None` · 推定型 `None`
- [`00be5c18`](#insn-00be5c18) → [`00be5c6c`](#insn-00be5c6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c24`](#insn-00be5c24) → `00ca0a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00be5c24`](#insn-00be5c24) → [`00bd5110`](../00bd5/00bd5110.md) · `PARAM` · `ANALYSIS` · 関数 `00bd5110` · 推定シンボル `_ZN8firebase4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv` · 推定型 `None`
- [`00be5c34`](#insn-00be5c34) → [`00c5fb90`](../00c5f/00c5fb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb90` · 推定シンボル `None` · 推定型 `None`
- [`00be5c3c`](#insn-00be5c3c) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00be5c60`](#insn-00be5c60) → [`00c5fa20`](../00c5f/00c5fa20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa20` · 推定シンボル `None` · 推定型 `None`
- [`00be5c68`](#insn-00be5c68) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00be5c70`](#insn-00be5c70) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c78`](#insn-00be5c78) → [`00be5c98`](#insn-00be5c98) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c7c`](#insn-00be5c7c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c80`](#insn-00be5c80) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c84`](#insn-00be5c84) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c88`](#insn-00be5c88) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c8c`](#insn-00be5c8c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be5c98`](#insn-00be5c98) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be5b00`](#insn-00be5b00)

~~~json
{
  "source": "00be5b00",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b04`](#insn-00be5b04)

~~~json
{
  "source": "00be5b04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b08`](#insn-00be5b08)

~~~json
{
  "source": "00be5b08",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b0c`](#insn-00be5b0c)

~~~json
{
  "source": "00be5b0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b10`](#insn-00be5b10)

~~~json
{
  "source": "00be5b10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b24`](#insn-00be5b24)

~~~json
{
  "source": "00be5b24",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b2c`](#insn-00be5b2c)

~~~json
{
  "source": "00be5b2c",
  "target": "00be5bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b34`](#insn-00be5b34)

~~~json
{
  "source": "00be5b34",
  "target": "00be5bf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5b54`](#insn-00be5b54)

~~~json
{
  "source": "00be5b54",
  "target": "00c5fa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5b60`](#insn-00be5b60)

~~~json
{
  "source": "00be5b60",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5b68`](#insn-00be5b68)

~~~json
{
  "source": "00be5b68",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5b74`](#insn-00be5b74)

~~~json
{
  "source": "00be5b74",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5b80`](#insn-00be5b80)

~~~json
{
  "source": "00be5b80",
  "target": "01156f40",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f40",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be5b8c`](#insn-00be5b8c)

~~~json
{
  "source": "00be5b8c",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5ba0`](#insn-00be5ba0)

~~~json
{
  "source": "00be5ba0",
  "target": "00c62950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5ba4`](#insn-00be5ba4)

~~~json
{
  "source": "00be5ba4",
  "target": "00be5c54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5bb0`](#insn-00be5bb0)

~~~json
{
  "source": "00be5bb0",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5bbc`](#insn-00be5bbc)

~~~json
{
  "source": "00be5bbc",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5bc8`](#insn-00be5bc8)

~~~json
{
  "source": "00be5bc8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5bd4`](#insn-00be5bd4)

~~~json
{
  "source": "00be5bd4",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5be0`](#insn-00be5be0)

~~~json
{
  "source": "00be5be0",
  "target": "00be5eec",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5be8`](#insn-00be5be8)

~~~json
{
  "source": "00be5be8",
  "target": "00be5c1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5bf4`](#insn-00be5bf4)

~~~json
{
  "source": "00be5bf4",
  "target": "00be5c20",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c00`](#insn-00be5c00)

~~~json
{
  "source": "00be5c00",
  "target": "00c5f8c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c14`](#insn-00be5c14)

~~~json
{
  "source": "00be5c14",
  "target": "00c5f830",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c18`](#insn-00be5c18)

~~~json
{
  "source": "00be5c18",
  "target": "00be5c6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c24`](#insn-00be5c24)

~~~json
{
  "source": "00be5c24",
  "target": "00ca0a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0a68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00be5c24`](#insn-00be5c24)

~~~json
{
  "source": "00be5c24",
  "target": "00bd5110",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c34`](#insn-00be5c34)

~~~json
{
  "source": "00be5c34",
  "target": "00c5fb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c3c`](#insn-00be5c3c)

~~~json
{
  "source": "00be5c3c",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c60`](#insn-00be5c60)

~~~json
{
  "source": "00be5c60",
  "target": "00c5fa20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c68`](#insn-00be5c68)

~~~json
{
  "source": "00be5c68",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be5c70`](#insn-00be5c70)

~~~json
{
  "source": "00be5c70",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c78`](#insn-00be5c78)

~~~json
{
  "source": "00be5c78",
  "target": "00be5c98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c7c`](#insn-00be5c7c)

~~~json
{
  "source": "00be5c7c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c80`](#insn-00be5c80)

~~~json
{
  "source": "00be5c80",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c84`](#insn-00be5c84)

~~~json
{
  "source": "00be5c84",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c88`](#insn-00be5c88)

~~~json
{
  "source": "00be5c88",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c8c`](#insn-00be5c8c)

~~~json
{
  "source": "00be5c8c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be5c98`](#insn-00be5c98)

~~~json
{
  "source": "00be5c98",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

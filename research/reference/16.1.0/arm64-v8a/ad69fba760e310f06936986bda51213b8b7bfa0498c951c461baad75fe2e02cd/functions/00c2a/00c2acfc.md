# 00c2acfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c273c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0082.md#compare-eca3145eff47a1105ef9b6185b15d47c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2acfc",
  "name": "_ZNKSt6__ndk114collate_bynameIwE10do_compareEPKwS3_S3_S3_",
  "size": 536,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5322d7713133030301129728dd67f4f14541ed7b4886b561c057da1c25fedb64",
  "source_text_sha256": "5322d7713133030301129728dd67f4f14541ed7b4886b561c057da1c25fedb64",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2acfc",
        "00c2af13"
      ]
    ],
    "bytes_sha256": "804e68b772bdc4cd1b7222471b958405c18281e76c50497bec6bfdddeece9784",
    "instruction_count": 134,
    "instruction_bytes": 536,
    "body_bytes": 536,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [006d9b98](../006d9/006d9b98.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cc50](../00c5c/00c5cc50.md)
- [00c635b0](../00c63/00c635b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3877 bytes

~~~c

uint _ZNKSt6__ndk114collate_bynameIwE10do_compareEPKwS3_S3_S3_
               (long param_1,void *param_2,void *param_3,void *param_4,void *param_5)

{
  size_t sVar1;
  wchar_t *__s2;
  ulong uVar2;
  wchar_t *__ptr;
  wchar_t *__ptr_00;
  int iVar3;
  undefined8 uVar4;
  uint uVar5;
  wchar_t *pwVar6;
  ulong uVar7;
  ulong uVar8;
  ulong local_90;
  ulong local_88;
  wchar_t *local_80;
  ulong local_78;
  ulong local_70;
  wchar_t *local_68;
  
                    /* try { // try from 00c2ad0c to 00d2ad1b has its CatchHandler @ 00c2d854 */
  uVar7 = (long)param_3 - (long)param_2;
  uVar8 = (long)uVar7 >> 2;
                    /* try { // try from 00c2ad30 to 00d2ad37 has its CatchHandler @ 00c2d638 */
  if (uVar8 < 0x3ffffffffffffff8) {
    if (uVar8 < 5) {
      pwVar6 = (wchar_t *)((ulong)&local_78 | 4);
      local_78 = CONCAT71(local_78._1_7_,(char)(uVar7 >> 1)) & 0xfffffffffffffffe;
    }
    else {
                    /* try { // try from 00c2ad78 to 00d2ad83 has its CatchHandler @ 00c2d054 */
      uVar2 = (uVar8 & 0x3ffffffffffffffe) + 2;
                    /* try { // try from 00c2ad84 to 00d2ad93 has its CatchHandler @ 00c2d040 */
      if ((uVar8 | 1) != 5) {
        uVar2 = uVar8 | 1;
      }
      pwVar6 = (wchar_t *)_Znwm((uVar2 + 1) * 4);
                    /* try { // try from 00c2ad94 to 00d2ada7 has its CatchHandler @ 00c2d028 */
      local_78 = uVar2 + 1 | 1;
      local_70 = uVar8;
      local_68 = pwVar6;
    }
    if (param_2 != param_3) {
      sVar1 = (uVar7 - 4 & 0xfffffffffffffffc) + 4;
      memcpy(pwVar6,param_2,sVar1);
      pwVar6 = (wchar_t *)((long)pwVar6 + sVar1);
    }
    uVar7 = (long)param_5 - (long)param_4;
    *pwVar6 = L'\0';
    uVar8 = (long)uVar7 >> 2;
    if (uVar8 < 0x3ffffffffffffff8) {
      if (uVar8 < 5) {
        pwVar6 = (wchar_t *)((ulong)&local_90 | 4);
        local_90 = CONCAT71(local_90._1_7_,(char)(uVar7 >> 1)) & 0xfffffffffffffffe;
      }
      else {
        uVar2 = (uVar8 & 0x3ffffffffffffffe) + 2;
        if ((uVar8 | 1) != 5) {
          uVar2 = uVar8 | 1;
        }
        pwVar6 = (wchar_t *)_Znwm((uVar2 + 1) * 4);
        local_90 = uVar2 + 1 | 1;
        local_88 = uVar8;
        local_80 = pwVar6;
      }
      if (param_4 != param_5) {
        sVar1 = (uVar7 - 4 & 0xfffffffffffffffc) + 4;
        memcpy(pwVar6,param_4,sVar1);
        pwVar6 = (wchar_t *)((long)pwVar6 + sVar1);
      }
      __ptr_00 = local_68;
      uVar8 = local_78;
      __ptr = local_80;
      uVar7 = local_90;
      *pwVar6 = L'\0';
                    /* try { // try from 00c2ae34 to 00d2ae3f has its CatchHandler @ 00c2d4b4 */
      pwVar6 = (wchar_t *)((ulong)&local_78 | 4);
      if ((local_78 & 1) != 0) {
        pwVar6 = local_68;
      }
      __s2 = (wchar_t *)((ulong)&local_90 | 4);
      if ((local_90 & 1) != 0) {
        __s2 = local_80;
      }
      iVar3 = wcscoll_l(pwVar6,__s2,*(__locale_t *)(param_1 + 0x10));
      if ((uVar7 & 1) != 0) {
                    /* try { // try from 00c2ae6c to 00d2ae7b has its CatchHandler @ 00c2d84c */
        _ZdlPv(__ptr);
      }
      if ((uVar8 & 1) != 0) {
        _ZdlPv(__ptr_00);
      }
      uVar5 = (uint)(iVar3 != 0);
      if (iVar3 < 0) {
        uVar5 = 0xffffffff;
      }
                    /* try { // try from 00c2ae90 to 00d2ae97 has its CatchHandler @ 00c2d638 */
                    /* try { // try from 00c2ae98 to 00d2ae9f has its CatchHandler @ 00c2d020 */
      return uVar5;
    }
  }
  else {
    FUN_006d9b98(&local_78);
  }
                    /* try { // try from 00c2aef0 to 00d2aeff has its CatchHandler @ 00c2d004 */
  uVar4 = FUN_006d9b98(&local_90);
                    /* try { // try from 00c2af00 to 00d2af13 has its CatchHandler @ 00c2cfec */
  if ((local_78 & 1) != 0) {
    _ZdlPv(local_68);
  }
                    /* WARNING: Subroutine does not return */
  FUN_00c58bac(uVar4);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2acfc"></a> `00c2acfc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c2ad00"></a> `00c2ad00` | `ff 43 02 d1` | sub sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00c2ad04"></a> `00c2ad04` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c2ad08"></a> `00c2ad08` | `fb 23 00 f9` | str x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c2ad0c"></a> `00c2ad0c` | `fa 67 05 a9` | stp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c2ad10"></a> `00c2ad10` | `f8 5f 06 a9` | stp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00c2ad14"></a> `00c2ad14` | `f6 57 07 a9` | stp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00c2ad18"></a> `00c2ad18` | `f4 4f 08 a9` | stp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00c2ad1c"></a> `00c2ad1c` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00c2ad20"></a> `00c2ad20` | `59 00 01 cb` | sub x25,x2,x1 | `FALL_THROUGH`
<a id="insn-00c2ad24"></a> `00c2ad24` | `18 01 80 92` | mov x24,#-0x9 | `FALL_THROUGH`
<a id="insn-00c2ad28"></a> `00c2ad28` | `3a ff 42 93` | asr x26,x25,#0x2 | `FALL_THROUGH`
<a id="insn-00c2ad2c"></a> `00c2ad2c` | `f8 ff e7 f2` | movk x24,#0x3fff, LSL #48 | `FALL_THROUGH`
<a id="insn-00c2ad30"></a> `00c2ad30` | `5f 03 18 eb` | cmp x26,x24 | `FALL_THROUGH`
<a id="insn-00c2ad34"></a> `00c2ad34` | `a8 0d 00 54` | b.hi 0x00c2aee8 | `CONDITIONAL_JUMP`
<a id="insn-00c2ad38"></a> `00c2ad38` | `f5 03 04 aa` | mov x21,x4 | `FALL_THROUGH`
<a id="insn-00c2ad3c"></a> `00c2ad3c` | `f4 03 03 aa` | mov x20,x3 | `FALL_THROUGH`
<a id="insn-00c2ad40"></a> `00c2ad40` | `f6 03 02 aa` | mov x22,x2 | `FALL_THROUGH`
<a id="insn-00c2ad44"></a> `00c2ad44` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c2ad48"></a> `00c2ad48` | `5f 13 00 f1` | cmp x26,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ad4c"></a> `00c2ad4c` | `28 01 00 54` | b.hi 0x00c2ad70 | `CONDITIONAL_JUMP`
<a id="insn-00c2ad50"></a> `00c2ad50` | `28 7f 41 d3` | ubfx x8,x25,#0x1,#0x1f | `FALL_THROUGH`
<a id="insn-00c2ad54"></a> `00c2ad54` | `e9 63 00 91` | add x9,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00c2ad58"></a> `00c2ad58` | `37 01 7e b2` | orr x23,x9,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ad5c"></a> `00c2ad5c` | `08 19 1f 12` | and w8,w8,#0xfe | `FALL_THROUGH`
<a id="insn-00c2ad60"></a> `00c2ad60` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2ad64"></a> `00c2ad64` | `3f 00 16 eb` | cmp x1,x22 | `FALL_THROUGH`
<a id="insn-00c2ad68"></a> `00c2ad68` | `41 02 00 54` | b.ne 0x00c2adb0 | `CONDITIONAL_JUMP`
<a id="insn-00c2ad6c"></a> `00c2ad6c` | `18 00 00 14` | b 0x00c2adcc | `UNCONDITIONAL_JUMP`
<a id="insn-00c2ad70"></a> `00c2ad70` | `48 f3 7f 92` | and x8,x26,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00c2ad74"></a> `00c2ad74` | `49 03 40 b2` | orr x9,x26,#0x1 | `FALL_THROUGH`
<a id="insn-00c2ad78"></a> `00c2ad78` | `f7 03 01 aa` | mov x23,x1 | `FALL_THROUGH`
<a id="insn-00c2ad7c"></a> `00c2ad7c` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c2ad80"></a> `00c2ad80` | `3f 15 00 f1` | cmp x9,#0x5 | `FALL_THROUGH`
<a id="insn-00c2ad84"></a> `00c2ad84` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00c2ad88"></a> `00c2ad88` | `1b 05 00 91` | add x27,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c2ad8c"></a> `00c2ad8c` | `60 f7 7e d3` | lsl x0,x27,#0x2 | `FALL_THROUGH`
<a id="insn-00c2ad90"></a> `00c2ad90` | `54 c7 00 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ad94"></a> `00c2ad94` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00c2ad98"></a> `00c2ad98` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00c2ad9c"></a> `00c2ad9c` | `68 03 40 b2` | orr x8,x27,#0x1 | `FALL_THROUGH`
<a id="insn-00c2ada0"></a> `00c2ada0` | `fa 03 02 a9` | stp x26,x0,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c2ada4"></a> `00c2ada4` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2ada8"></a> `00c2ada8` | `3f 00 16 eb` | cmp x1,x22 | `FALL_THROUGH`
<a id="insn-00c2adac"></a> `00c2adac` | `00 01 00 54` | b.eq 0x00c2adcc | `CONDITIONAL_JUMP`
<a id="insn-00c2adb0"></a> `00c2adb0` | `28 13 00 d1` | sub x8,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00c2adb4"></a> `00c2adb4` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00c2adb8"></a> `00c2adb8` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00c2adbc"></a> `00c2adbc` | `16 11 00 91` | add x22,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00c2adc0"></a> `00c2adc0` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00c2adc4"></a> `00c2adc4` | `a3 c7 00 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00c2adc8"></a> `00c2adc8` | `f7 02 16 8b` | add x23,x23,x22 | `FALL_THROUGH`
<a id="insn-00c2adcc"></a> `00c2adcc` | `b9 02 14 cb` | sub x25,x21,x20 | `FALL_THROUGH`
<a id="insn-00c2add0"></a> `00c2add0` | `ff 02 00 b9` | str wzr,[x23] | `FALL_THROUGH`
<a id="insn-00c2add4"></a> `00c2add4` | `3a ff 42 93` | asr x26,x25,#0x2 | `FALL_THROUGH`
<a id="insn-00c2add8"></a> `00c2add8` | `5f 03 18 eb` | cmp x26,x24 | `FALL_THROUGH`
<a id="insn-00c2addc"></a> `00c2addc` | `a8 08 00 54` | b.hi 0x00c2aef0 | `CONDITIONAL_JUMP`
<a id="insn-00c2ade0"></a> `00c2ade0` | `5f 13 00 f1` | cmp x26,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ade4"></a> `00c2ade4` | `48 06 00 54` | b.hi 0x00c2aeac | `CONDITIONAL_JUMP`
<a id="insn-00c2ade8"></a> `00c2ade8` | `28 7f 41 d3` | ubfx x8,x25,#0x1,#0x1f | `FALL_THROUGH`
<a id="insn-00c2adec"></a> `00c2adec` | `e9 03 00 91` | mov x9,sp | `FALL_THROUGH`
<a id="insn-00c2adf0"></a> `00c2adf0` | `36 01 7e b2` | orr x22,x9,#0x4 | `FALL_THROUGH`
<a id="insn-00c2adf4"></a> `00c2adf4` | `08 19 1f 12` | and w8,w8,#0xfe | `FALL_THROUGH`
<a id="insn-00c2adf8"></a> `00c2adf8` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-00c2adfc"></a> `00c2adfc` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00c2ae00"></a> `00c2ae00` | `20 01 00 54` | b.eq 0x00c2ae24 | `CONDITIONAL_JUMP`
<a id="insn-00c2ae04"></a> `00c2ae04` | `28 13 00 d1` | sub x8,x25,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ae08"></a> `00c2ae08` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00c2ae0c"></a> `00c2ae0c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00c2ae10"></a> `00c2ae10` | `08 f5 7e 92` | and x8,x8,#-0x4 | `FALL_THROUGH`
<a id="insn-00c2ae14"></a> `00c2ae14` | `15 11 00 91` | add x21,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ae18"></a> `00c2ae18` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00c2ae1c"></a> `00c2ae1c` | `8d c7 00 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ae20"></a> `00c2ae20` | `d6 02 15 8b` | add x22,x22,x21 | `FALL_THROUGH`
<a id="insn-00c2ae24"></a> `00c2ae24` | `f7 63 40 39` | ldrb w23,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2ae28"></a> `00c2ae28` | `df 02 00 b9` | str wzr,[x22] | `FALL_THROUGH`
<a id="insn-00c2ae2c"></a> `00c2ae2c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00c2ae30"></a> `00c2ae30` | `f4 17 40 f9` | ldr x20,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c2ae34"></a> `00c2ae34` | `f6 03 40 39` | ldrb w22,[sp] | `FALL_THROUGH`
<a id="insn-00c2ae38"></a> `00c2ae38` | `08 01 7e b2` | orr x8,x8,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ae3c"></a> `00c2ae3c` | `ff 02 00 72` | tst w23,#0x1 | `FALL_THROUGH`
<a id="insn-00c2ae40"></a> `00c2ae40` | `e9 03 00 91` | mov x9,sp | `FALL_THROUGH`
<a id="insn-00c2ae44"></a> `00c2ae44` | `f5 0b 40 f9` | ldr x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c2ae48"></a> `00c2ae48` | `00 01 94 9a` | csel x0,x8,x20,eq | `FALL_THROUGH`
<a id="insn-00c2ae4c"></a> `00c2ae4c` | `28 01 7e b2` | orr x8,x9,#0x4 | `FALL_THROUGH`
<a id="insn-00c2ae50"></a> `00c2ae50` | `df 02 00 72` | tst w22,#0x1 | `FALL_THROUGH`
<a id="insn-00c2ae54"></a> `00c2ae54` | `62 0a 40 f9` | ldr x2,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00c2ae58"></a> `00c2ae58` | `01 01 95 9a` | csel x1,x8,x21,eq | `FALL_THROUGH`
<a id="insn-00c2ae5c"></a> `00c2ae5c` | `d5 e1 00 94` | bl 0x00c635b0 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ae60"></a> `00c2ae60` | `f3 03 00 2a` | mov w19,w0 | `FALL_THROUGH`
<a id="insn-00c2ae64"></a> `00c2ae64` | `76 00 00 36` | tbz w22,#0x0,0x00c2ae70 | `CONDITIONAL_JUMP`
<a id="insn-00c2ae68"></a> `00c2ae68` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c2ae6c"></a> `00c2ae6c` | `25 c7 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ae70"></a> `00c2ae70` | `77 00 00 36` | tbz w23,#0x0,0x00c2ae7c | `CONDITIONAL_JUMP`
<a id="insn-00c2ae74"></a> `00c2ae74` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c2ae78"></a> `00c2ae78` | `22 c7 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2ae7c"></a> `00c2ae7c` | `7f 02 00 71` | cmp w19,#0x0 | `FALL_THROUGH`
<a id="insn-00c2ae80"></a> `00c2ae80` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-00c2ae84"></a> `00c2ae84` | `00 a1 9f 5a` | csinv w0,w8,wzr,ge | `FALL_THROUGH`
<a id="insn-00c2ae88"></a> `00c2ae88` | `f4 4f 48 a9` | ldp x20,x19,[sp, #0x80] | `FALL_THROUGH`
<a id="insn-00c2ae8c"></a> `00c2ae8c` | `fb 23 40 f9` | ldr x27,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c2ae90"></a> `00c2ae90` | `f6 57 47 a9` | ldp x22,x21,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00c2ae94"></a> `00c2ae94` | `f8 5f 46 a9` | ldp x24,x23,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00c2ae98"></a> `00c2ae98` | `fa 67 45 a9` | ldp x26,x25,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00c2ae9c"></a> `00c2ae9c` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c2aea0"></a> `00c2aea0` | `ff 43 02 91` | add sp,sp,#0x90 | `FALL_THROUGH`
<a id="insn-00c2aea4"></a> `00c2aea4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c2aea8"></a> `00c2aea8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00c2aeac"></a> `00c2aeac` | `48 f3 7f 92` | and x8,x26,#0x3ffffffffffffffe | `FALL_THROUGH`
<a id="insn-00c2aeb0"></a> `00c2aeb0` | `49 03 40 b2` | orr x9,x26,#0x1 | `FALL_THROUGH`
<a id="insn-00c2aeb4"></a> `00c2aeb4` | `08 09 00 91` | add x8,x8,#0x2 | `FALL_THROUGH`
<a id="insn-00c2aeb8"></a> `00c2aeb8` | `3f 15 00 f1` | cmp x9,#0x5 | `FALL_THROUGH`
<a id="insn-00c2aebc"></a> `00c2aebc` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00c2aec0"></a> `00c2aec0` | `17 05 00 91` | add x23,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c2aec4"></a> `00c2aec4` | `e0 f6 7e d3` | lsl x0,x23,#0x2 | `FALL_THROUGH`
<a id="insn-00c2aec8"></a> `00c2aec8` | `06 c7 00 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00c2aecc"></a> `00c2aecc` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00c2aed0"></a> `00c2aed0` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00c2aed4"></a> `00c2aed4` | `fa 83 00 a9` | stp x26,x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00c2aed8"></a> `00c2aed8` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00c2aedc"></a> `00c2aedc` | `9f 02 15 eb` | cmp x20,x21 | `FALL_THROUGH`
<a id="insn-00c2aee0"></a> `00c2aee0` | `21 f9 ff 54` | b.ne 0x00c2ae04 | `CONDITIONAL_JUMP`
<a id="insn-00c2aee4"></a> `00c2aee4` | `d0 ff ff 17` | b 0x00c2ae24 | `UNCONDITIONAL_JUMP`
<a id="insn-00c2aee8"></a> `00c2aee8` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00c2aeec"></a> `00c2aeec` | `2b bb ea 97` | bl 0x006d9b98 | `UNCONDITIONAL_CALL`
<a id="insn-00c2aef0"></a> `00c2aef0` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00c2aef4"></a> `00c2aef4` | `29 bb ea 97` | bl 0x006d9b98 | `UNCONDITIONAL_CALL`
<a id="insn-00c2aef8"></a> `00c2aef8` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00c2aefc"></a> `00c2aefc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c2af00"></a> `00c2af00` | `68 00 00 36` | tbz w8,#0x0,0x00c2af0c | `CONDITIONAL_JUMP`
<a id="insn-00c2af04"></a> `00c2af04` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00c2af08"></a> `00c2af08` | `fe c6 00 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00c2af0c"></a> `00c2af0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00c2af10"></a> `00c2af10` | `27 b7 00 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2acfc`](#insn-00c2acfc) 範囲 `[['00c2acfc', '00c2ad0b']]`
  - `FALL_THROUGH` [`00c2ad08`](#insn-00c2ad08) → [`00c2ad0c`](#insn-00c2ad0c)
- ブロック [`00c2ad0c`](#insn-00c2ad0c) 範囲 `[['00c2ad0c', '00c2ad2f']]`
  - `FALL_THROUGH` [`00c2ad2c`](#insn-00c2ad2c) → [`00c2ad30`](#insn-00c2ad30)
- ブロック [`00c2ad30`](#insn-00c2ad30) 範囲 `[['00c2ad30', '00c2ad37']]`
  - `CONDITIONAL_JUMP` [`00c2ad34`](#insn-00c2ad34) → [`00c2aee8`](#insn-00c2aee8)
  - `FALL_THROUGH` [`00c2ad34`](#insn-00c2ad34) → [`00c2ad38`](#insn-00c2ad38)
- ブロック [`00c2ad38`](#insn-00c2ad38) 範囲 `[['00c2ad38', '00c2ad4f']]`
  - `CONDITIONAL_JUMP` [`00c2ad4c`](#insn-00c2ad4c) → [`00c2ad70`](#insn-00c2ad70)
  - `FALL_THROUGH` [`00c2ad4c`](#insn-00c2ad4c) → [`00c2ad50`](#insn-00c2ad50)
- ブロック [`00c2ad50`](#insn-00c2ad50) 範囲 `[['00c2ad50', '00c2ad6b']]`
  - `CONDITIONAL_JUMP` [`00c2ad68`](#insn-00c2ad68) → [`00c2adb0`](#insn-00c2adb0)
  - `FALL_THROUGH` [`00c2ad68`](#insn-00c2ad68) → [`00c2ad6c`](#insn-00c2ad6c)
- ブロック [`00c2ad6c`](#insn-00c2ad6c) 範囲 `[['00c2ad6c', '00c2ad6f']]`
  - `UNCONDITIONAL_JUMP` [`00c2ad6c`](#insn-00c2ad6c) → [`00c2adcc`](#insn-00c2adcc)
- ブロック [`00c2ad70`](#insn-00c2ad70) 範囲 `[['00c2ad70', '00c2ad77']]`
  - `FALL_THROUGH` [`00c2ad74`](#insn-00c2ad74) → [`00c2ad78`](#insn-00c2ad78)
- ブロック [`00c2ad78`](#insn-00c2ad78) 範囲 `[['00c2ad78', '00c2ad83']]`
  - `FALL_THROUGH` [`00c2ad80`](#insn-00c2ad80) → [`00c2ad84`](#insn-00c2ad84)
- ブロック [`00c2ad84`](#insn-00c2ad84) 範囲 `[['00c2ad84', '00c2ad93']]`
  - `FALL_THROUGH` [`00c2ad90`](#insn-00c2ad90) → [`00c2ad94`](#insn-00c2ad94)
- ブロック [`00c2ad94`](#insn-00c2ad94) 範囲 `[['00c2ad94', '00c2adaf']]`
  - `CONDITIONAL_JUMP` [`00c2adac`](#insn-00c2adac) → [`00c2adcc`](#insn-00c2adcc)
  - `FALL_THROUGH` [`00c2adac`](#insn-00c2adac) → [`00c2adb0`](#insn-00c2adb0)
- ブロック [`00c2adb0`](#insn-00c2adb0) 範囲 `[['00c2adb0', '00c2adcb']]`
  - `FALL_THROUGH` [`00c2adc8`](#insn-00c2adc8) → [`00c2adcc`](#insn-00c2adcc)
- ブロック [`00c2adcc`](#insn-00c2adcc) 範囲 `[['00c2adcc', '00c2addf']]`
  - `CONDITIONAL_JUMP` [`00c2addc`](#insn-00c2addc) → [`00c2aef0`](#insn-00c2aef0)
  - `FALL_THROUGH` [`00c2addc`](#insn-00c2addc) → [`00c2ade0`](#insn-00c2ade0)
- ブロック [`00c2ade0`](#insn-00c2ade0) 範囲 `[['00c2ade0', '00c2ade7']]`
  - `CONDITIONAL_JUMP` [`00c2ade4`](#insn-00c2ade4) → [`00c2aeac`](#insn-00c2aeac)
  - `FALL_THROUGH` [`00c2ade4`](#insn-00c2ade4) → [`00c2ade8`](#insn-00c2ade8)
- ブロック [`00c2ade8`](#insn-00c2ade8) 範囲 `[['00c2ade8', '00c2ae03']]`
  - `CONDITIONAL_JUMP` [`00c2ae00`](#insn-00c2ae00) → [`00c2ae24`](#insn-00c2ae24)
  - `FALL_THROUGH` [`00c2ae00`](#insn-00c2ae00) → [`00c2ae04`](#insn-00c2ae04)
- ブロック [`00c2ae04`](#insn-00c2ae04) 範囲 `[['00c2ae04', '00c2ae23']]`
  - `FALL_THROUGH` [`00c2ae20`](#insn-00c2ae20) → [`00c2ae24`](#insn-00c2ae24)
- ブロック [`00c2ae24`](#insn-00c2ae24) 範囲 `[['00c2ae24', '00c2ae33']]`
  - `FALL_THROUGH` [`00c2ae30`](#insn-00c2ae30) → [`00c2ae34`](#insn-00c2ae34)
- ブロック [`00c2ae34`](#insn-00c2ae34) 範囲 `[['00c2ae34', '00c2ae67']]`
  - `CONDITIONAL_JUMP` [`00c2ae64`](#insn-00c2ae64) → [`00c2ae70`](#insn-00c2ae70)
  - `FALL_THROUGH` [`00c2ae64`](#insn-00c2ae64) → [`00c2ae68`](#insn-00c2ae68)
- ブロック [`00c2ae68`](#insn-00c2ae68) 範囲 `[['00c2ae68', '00c2ae6b']]`
  - `FALL_THROUGH` [`00c2ae68`](#insn-00c2ae68) → [`00c2ae6c`](#insn-00c2ae6c)
- ブロック [`00c2ae6c`](#insn-00c2ae6c) 範囲 `[['00c2ae6c', '00c2ae6f']]`
  - `FALL_THROUGH` [`00c2ae6c`](#insn-00c2ae6c) → [`00c2ae70`](#insn-00c2ae70)
- ブロック [`00c2ae70`](#insn-00c2ae70) 範囲 `[['00c2ae70', '00c2ae73']]`
  - `CONDITIONAL_JUMP` [`00c2ae70`](#insn-00c2ae70) → [`00c2ae7c`](#insn-00c2ae7c)
  - `FALL_THROUGH` [`00c2ae70`](#insn-00c2ae70) → [`00c2ae74`](#insn-00c2ae74)
- ブロック [`00c2ae74`](#insn-00c2ae74) 範囲 `[['00c2ae74', '00c2ae7b']]`
  - `FALL_THROUGH` [`00c2ae78`](#insn-00c2ae78) → [`00c2ae7c`](#insn-00c2ae7c)
- ブロック [`00c2ae7c`](#insn-00c2ae7c) 範囲 `[['00c2ae7c', '00c2ae8f']]`
  - `FALL_THROUGH` [`00c2ae8c`](#insn-00c2ae8c) → [`00c2ae90`](#insn-00c2ae90)
- ブロック [`00c2ae90`](#insn-00c2ae90) 範囲 `[['00c2ae90', '00c2ae97']]`
  - `FALL_THROUGH` [`00c2ae94`](#insn-00c2ae94) → [`00c2ae98`](#insn-00c2ae98)
- ブロック [`00c2ae98`](#insn-00c2ae98) 範囲 `[['00c2ae98', '00c2aeab']]`
- ブロック [`00c2aeac`](#insn-00c2aeac) 範囲 `[['00c2aeac', '00c2aee3']]`
  - `CONDITIONAL_JUMP` [`00c2aee0`](#insn-00c2aee0) → [`00c2ae04`](#insn-00c2ae04)
  - `FALL_THROUGH` [`00c2aee0`](#insn-00c2aee0) → [`00c2aee4`](#insn-00c2aee4)
- ブロック [`00c2aee4`](#insn-00c2aee4) 範囲 `[['00c2aee4', '00c2aee7']]`
  - `UNCONDITIONAL_JUMP` [`00c2aee4`](#insn-00c2aee4) → [`00c2ae24`](#insn-00c2ae24)
- ブロック [`00c2aee8`](#insn-00c2aee8) 範囲 `[['00c2aee8', '00c2aeef']]`
  - `FALL_THROUGH` [`00c2aeec`](#insn-00c2aeec) → [`00c2aef0`](#insn-00c2aef0)
- ブロック [`00c2aef0`](#insn-00c2aef0) 範囲 `[['00c2aef0', '00c2aeff']]`
  - `FALL_THROUGH` [`00c2aefc`](#insn-00c2aefc) → [`00c2af00`](#insn-00c2af00)
- ブロック [`00c2af00`](#insn-00c2af00) 範囲 `[['00c2af00', '00c2af03']]`
  - `CONDITIONAL_JUMP` [`00c2af00`](#insn-00c2af00) → [`00c2af0c`](#insn-00c2af0c)
  - `FALL_THROUGH` [`00c2af00`](#insn-00c2af00) → [`00c2af04`](#insn-00c2af04)
- ブロック [`00c2af04`](#insn-00c2af04) 範囲 `[['00c2af04', '00c2af0b']]`
  - `FALL_THROUGH` [`00c2af08`](#insn-00c2af08) → [`00c2af0c`](#insn-00c2af0c)
- ブロック [`00c2af0c`](#insn-00c2af0c) 範囲 `[['00c2af0c', '00c2af13']]`

## 命令位置別の参照

- [`00c2ad04`](#insn-00c2ad04) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad08`](#insn-00c2ad08) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad0c`](#insn-00c2ad0c) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad10`](#insn-00c2ad10) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad14`](#insn-00c2ad14) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad18`](#insn-00c2ad18) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad34`](#insn-00c2ad34) → [`00c2aee8`](#insn-00c2aee8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad4c`](#insn-00c2ad4c) → [`00c2ad70`](#insn-00c2ad70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad60`](#insn-00c2ad60) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad68`](#insn-00c2ad68) → [`00c2adb0`](#insn-00c2adb0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad6c`](#insn-00c2ad6c) → [`00c2adcc`](#insn-00c2adcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ad90`](#insn-00c2ad90) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00c2ada0`](#insn-00c2ada0) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ada4`](#insn-00c2ada4) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2adac`](#insn-00c2adac) → [`00c2adcc`](#insn-00c2adcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2adc4`](#insn-00c2adc4) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00c2addc`](#insn-00c2addc) → [`00c2aef0`](#insn-00c2aef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ade4`](#insn-00c2ade4) → [`00c2aeac`](#insn-00c2aeac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2adf8`](#insn-00c2adf8) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae00`](#insn-00c2ae00) → [`00c2ae24`](#insn-00c2ae24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae1c`](#insn-00c2ae1c) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae24`](#insn-00c2ae24) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae30`](#insn-00c2ae30) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae34`](#insn-00c2ae34) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae44`](#insn-00c2ae44) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae5c`](#insn-00c2ae5c) → [`00c635b0`](../00c63/00c635b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c635b0` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae64`](#insn-00c2ae64) → [`00c2ae70`](#insn-00c2ae70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae6c`](#insn-00c2ae6c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae70`](#insn-00c2ae70) → [`00c2ae7c`](#insn-00c2ae7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae78`](#insn-00c2ae78) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae88`](#insn-00c2ae88) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae8c`](#insn-00c2ae8c) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae90`](#insn-00c2ae90) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae94`](#insn-00c2ae94) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae98`](#insn-00c2ae98) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2ae9c`](#insn-00c2ae9c) → `Stack[-0x60]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2aec8`](#insn-00c2aec8) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00c2aed4`](#insn-00c2aed4) → `Stack[-0x88]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2aed8`](#insn-00c2aed8) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2aee0`](#insn-00c2aee0) → [`00c2ae04`](#insn-00c2ae04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2aee4`](#insn-00c2aee4) → [`00c2ae24`](#insn-00c2ae24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2aeec`](#insn-00c2aeec) → [`006d9b98`](../006d9/006d9b98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006d9b98` · 推定シンボル `None` · 推定型 `None`
- [`00c2aef4`](#insn-00c2aef4) → [`006d9b98`](../006d9/006d9b98.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `006d9b98` · 推定シンボル `None` · 推定型 `None`
- [`00c2aef8`](#insn-00c2aef8) → `Stack[-0x78]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2af00`](#insn-00c2af00) → [`00c2af0c`](#insn-00c2af0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2af04`](#insn-00c2af04) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c2af08`](#insn-00c2af08) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00c2af10`](#insn-00c2af10) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2ad04`](#insn-00c2ad04)

~~~json
{
  "source": "00c2ad04",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad08`](#insn-00c2ad08)

~~~json
{
  "source": "00c2ad08",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad0c`](#insn-00c2ad0c)

~~~json
{
  "source": "00c2ad0c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad10`](#insn-00c2ad10)

~~~json
{
  "source": "00c2ad10",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad14`](#insn-00c2ad14)

~~~json
{
  "source": "00c2ad14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad18`](#insn-00c2ad18)

~~~json
{
  "source": "00c2ad18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad34`](#insn-00c2ad34)

~~~json
{
  "source": "00c2ad34",
  "target": "00c2aee8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad4c`](#insn-00c2ad4c)

~~~json
{
  "source": "00c2ad4c",
  "target": "00c2ad70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad60`](#insn-00c2ad60)

~~~json
{
  "source": "00c2ad60",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad68`](#insn-00c2ad68)

~~~json
{
  "source": "00c2ad68",
  "target": "00c2adb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad6c`](#insn-00c2ad6c)

~~~json
{
  "source": "00c2ad6c",
  "target": "00c2adcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ad90`](#insn-00c2ad90)

~~~json
{
  "source": "00c2ad90",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ada0`](#insn-00c2ada0)

~~~json
{
  "source": "00c2ada0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ada4`](#insn-00c2ada4)

~~~json
{
  "source": "00c2ada4",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2adac`](#insn-00c2adac)

~~~json
{
  "source": "00c2adac",
  "target": "00c2adcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2adc4`](#insn-00c2adc4)

~~~json
{
  "source": "00c2adc4",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2addc`](#insn-00c2addc)

~~~json
{
  "source": "00c2addc",
  "target": "00c2aef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ade4`](#insn-00c2ade4)

~~~json
{
  "source": "00c2ade4",
  "target": "00c2aeac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2adf8`](#insn-00c2adf8)

~~~json
{
  "source": "00c2adf8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae00`](#insn-00c2ae00)

~~~json
{
  "source": "00c2ae00",
  "target": "00c2ae24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae1c`](#insn-00c2ae1c)

~~~json
{
  "source": "00c2ae1c",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ae24`](#insn-00c2ae24)

~~~json
{
  "source": "00c2ae24",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae30`](#insn-00c2ae30)

~~~json
{
  "source": "00c2ae30",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae34`](#insn-00c2ae34)

~~~json
{
  "source": "00c2ae34",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae44`](#insn-00c2ae44)

~~~json
{
  "source": "00c2ae44",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae5c`](#insn-00c2ae5c)

~~~json
{
  "source": "00c2ae5c",
  "target": "00c635b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ae64`](#insn-00c2ae64)

~~~json
{
  "source": "00c2ae64",
  "target": "00c2ae70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae6c`](#insn-00c2ae6c)

~~~json
{
  "source": "00c2ae6c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ae70`](#insn-00c2ae70)

~~~json
{
  "source": "00c2ae70",
  "target": "00c2ae7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae78`](#insn-00c2ae78)

~~~json
{
  "source": "00c2ae78",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2ae88`](#insn-00c2ae88)

~~~json
{
  "source": "00c2ae88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae8c`](#insn-00c2ae8c)

~~~json
{
  "source": "00c2ae8c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae90`](#insn-00c2ae90)

~~~json
{
  "source": "00c2ae90",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae94`](#insn-00c2ae94)

~~~json
{
  "source": "00c2ae94",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae98`](#insn-00c2ae98)

~~~json
{
  "source": "00c2ae98",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2ae9c`](#insn-00c2ae9c)

~~~json
{
  "source": "00c2ae9c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2aec8`](#insn-00c2aec8)

~~~json
{
  "source": "00c2aec8",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2aed4`](#insn-00c2aed4)

~~~json
{
  "source": "00c2aed4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2aed8`](#insn-00c2aed8)

~~~json
{
  "source": "00c2aed8",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2aee0`](#insn-00c2aee0)

~~~json
{
  "source": "00c2aee0",
  "target": "00c2ae04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2aee4`](#insn-00c2aee4)

~~~json
{
  "source": "00c2aee4",
  "target": "00c2ae24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2aeec`](#insn-00c2aeec)

~~~json
{
  "source": "00c2aeec",
  "target": "006d9b98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2aef4`](#insn-00c2aef4)

~~~json
{
  "source": "00c2aef4",
  "target": "006d9b98",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2aef8`](#insn-00c2aef8)

~~~json
{
  "source": "00c2aef8",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2af00`](#insn-00c2af00)

~~~json
{
  "source": "00c2af00",
  "target": "00c2af0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2af04`](#insn-00c2af04)

~~~json
{
  "source": "00c2af04",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c2af08`](#insn-00c2af08)

~~~json
{
  "source": "00c2af08",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c2af10`](#insn-00c2af10)

~~~json
{
  "source": "00c2af10",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

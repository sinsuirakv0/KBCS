# 00bbcdf0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb94b4`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-8ce921cc5388455b79fc52abccc34f2f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbcdf0",
  "name": "_ZN8firebase9messaging12NotificationaSERKS1_",
  "size": 468,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d310136fcfe54ade00e3afea62d4ec78fa1f581abb7730a6d397b01870dab3e4",
  "source_text_sha256": "d310136fcfe54ade00e3afea62d4ec78fa1f581abb7730a6d397b01870dab3e4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbcdf0",
        "00bbcfc3"
      ]
    ],
    "bytes_sha256": "5b35842a72059a09420cc5b4079cc5b444d18ef6cfa37a2db0df00f9974322e7",
    "instruction_count": 117,
    "instruction_bytes": 468,
    "body_bytes": 468,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c61f30](../00c61/00c61f30.md)

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5fd00](../00c5f/00c5fd00.md)
- [00c60200](../00c60/00c60200.md)
- [00c61c80](../00c61/00c61c80.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4845 bytes

~~~c

byte * _ZN8firebase9messaging12NotificationaSERKS1_(byte *param_1,byte *param_2)

{
  ulong uVar1;
  undefined8 uVar2;
  byte *pbVar3;
  long lVar4;
  
                    /* catch() { ... } // from try @ 00bbcc8c with catch @ 00bbcdf8 */
  if (param_1 != param_2) {
    uVar1 = *(ulong *)(param_2 + 8);
    pbVar3 = *(byte **)(param_2 + 0x10);
    if ((*param_2 & 1) == 0) {
      pbVar3 = param_2 + 1;
      uVar1 = (ulong)(*param_2 >> 1);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1,pbVar3,uVar1);
    uVar1 = (ulong)(param_2[0x18] >> 1);
    pbVar3 = param_2 + 0x19;
    if ((param_2[0x18] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0x20);
      pbVar3 = *(byte **)(param_2 + 0x28);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0x18,pbVar3,uVar1);
    uVar1 = (ulong)(param_2[0x30] >> 1);
    pbVar3 = param_2 + 0x31;
    if ((param_2[0x30] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0x38);
      pbVar3 = *(byte **)(param_2 + 0x40);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0x30,pbVar3,uVar1);
    uVar1 = (ulong)(param_2[0x48] >> 1);
    pbVar3 = param_2 + 0x49;
    if ((param_2[0x48] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0x50);
      pbVar3 = *(byte **)(param_2 + 0x58);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0x48,pbVar3,uVar1);
    uVar1 = (ulong)(param_2[0x78] >> 1);
    pbVar3 = param_2 + 0x79;
    if ((param_2[0x78] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0x80);
      pbVar3 = *(byte **)(param_2 + 0x88);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0x78,pbVar3,uVar1);
                    /* try { // try from 00bbcec8 to 00cbcf0f has its CatchHandler @ 00bbcec8
                       catch() { ... } // from try @ 00bbcec8 with catch @ 00bbcec8
                       catch() { ... } // from try @ 00bbd27c with catch @ 00bbcec8
                       catch() { ... } // from try @ 00bbd6a0 with catch @ 00bbcec8 */
    uVar1 = (ulong)(param_2[0x90] >> 1);
    pbVar3 = param_2 + 0x91;
    if ((param_2[0x90] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0x98);
      pbVar3 = *(byte **)(param_2 + 0xa0);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0x90,pbVar3,uVar1);
    uVar1 = (ulong)(param_2[0xa8] >> 1);
    pbVar3 = param_2 + 0xa9;
    if ((param_2[0xa8] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0xb0);
      pbVar3 = *(byte **)(param_2 + 0xb8);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0xa8,pbVar3,uVar1);
                    /* try { // try from 00bbcf10 to 00cbcf27 has its CatchHandler @ 00bbd6dc */
    uVar1 = (ulong)(param_2[0xc0] >> 1);
    pbVar3 = param_2 + 0xc1;
    if ((param_2[0xc0] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 200);
      pbVar3 = *(byte **)(param_2 + 0xd0);
    }
                    /* try { // try from 00bbcf28 to 00cbcf3b has its CatchHandler @ 00bbd6d8 */
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0xc0,pbVar3,uVar1);
    _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIS6_NS_15iterator_traitsISC_E9referenceEEE5valueEvE4typeESC_SC_
              (param_1 + 0xd8,*(undefined8 *)(param_2 + 0xd8),*(undefined8 *)(param_2 + 0xe0));
    uVar1 = (ulong)(param_2[0xf0] >> 1);
    pbVar3 = param_2 + 0xf1;
    if ((param_2[0xf0] & 1) != 0) {
      uVar1 = *(ulong *)(param_2 + 0xf8);
      pbVar3 = *(byte **)(param_2 + 0x100);
    }
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
              (param_1 + 0xf0,pbVar3,uVar1);
    _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIS6_NS_15iterator_traitsISC_E9referenceEEE5valueEvE4typeESC_SC_
              (param_1 + 0x108,*(undefined8 *)(param_2 + 0x108),*(undefined8 *)(param_2 + 0x110));
  }
  pbVar3 = *(byte **)(param_1 + 0x120);
  if (pbVar3 != (byte *)0x0) {
    if ((*pbVar3 & 1) != 0) {
      _ZdlPv(*(void **)(pbVar3 + 0x10));
    }
    _ZdlPv(pbVar3);
  }
  lVar4 = *(long *)(param_2 + 0x120);
  if (lVar4 == 0) {
    uVar2 = 0;
  }
  else {
    uVar2 = _Znwm(0x18);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_(uVar2,lVar4);
  }
  *(undefined8 *)(param_1 + 0x120) = uVar2;
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbcdf0"></a> `00bbcdf0` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bbcdf4"></a> `00bbcdf4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcdf8"></a> `00bbcdf8` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcdfc"></a> `00bbcdfc` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bbce00"></a> `00bbce00` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbce04"></a> `00bbce04` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbce08"></a> `00bbce08` | `1f 00 01 eb` | cmp x0,x1 | `FALL_THROUGH`
<a id="insn-00bbce0c"></a> `00bbce0c` | `e0 0a 00 54` | b.eq 0x00bbcf68 | `CONDITIONAL_JUMP`
<a id="insn-00bbce10"></a> `00bbce10` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bbce14"></a> `00bbce14` | `8a a6 40 a9` | ldp x10,x9,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bbce18"></a> `00bbce18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbce1c"></a> `00bbce1c` | `0b fd 41 d3` | lsr x11,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce20"></a> `00bbce20` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce24"></a> `00bbce24` | `21 15 94 9a` | csinc x1,x9,x20,ne | `FALL_THROUGH`
<a id="insn-00bbce28"></a> `00bbce28` | `62 01 8a 9a` | csel x2,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbce2c"></a> `00bbce2c` | `b5 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbce30"></a> `00bbce30` | `88 62 40 39` | ldrb w8,[x20, #0x18] | `FALL_THROUGH`
<a id="insn-00bbce34"></a> `00bbce34` | `89 2a 42 a9` | ldp x9,x10,[x20, #0x20] | `FALL_THROUGH`
<a id="insn-00bbce38"></a> `00bbce38` | `8b 66 00 91` | add x11,x20,#0x19 | `FALL_THROUGH`
<a id="insn-00bbce3c"></a> `00bbce3c` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bbce40"></a> `00bbce40` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce44"></a> `00bbce44` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce48"></a> `00bbce48` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbce4c"></a> `00bbce4c` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbce50"></a> `00bbce50` | `ac 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbce54"></a> `00bbce54` | `88 c2 40 39` | ldrb w8,[x20, #0x30] | `FALL_THROUGH`
<a id="insn-00bbce58"></a> `00bbce58` | `89 aa 43 a9` | ldp x9,x10,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bbce5c"></a> `00bbce5c` | `8b c6 00 91` | add x11,x20,#0x31 | `FALL_THROUGH`
<a id="insn-00bbce60"></a> `00bbce60` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bbce64"></a> `00bbce64` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce68"></a> `00bbce68` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce6c"></a> `00bbce6c` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbce70"></a> `00bbce70` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbce74"></a> `00bbce74` | `a3 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbce78"></a> `00bbce78` | `88 22 41 39` | ldrb w8,[x20, #0x48] | `FALL_THROUGH`
<a id="insn-00bbce7c"></a> `00bbce7c` | `89 2a 45 a9` | ldp x9,x10,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00bbce80"></a> `00bbce80` | `8b 26 01 91` | add x11,x20,#0x49 | `FALL_THROUGH`
<a id="insn-00bbce84"></a> `00bbce84` | `60 22 01 91` | add x0,x19,#0x48 | `FALL_THROUGH`
<a id="insn-00bbce88"></a> `00bbce88` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce8c"></a> `00bbce8c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbce90"></a> `00bbce90` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbce94"></a> `00bbce94` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbce98"></a> `00bbce98` | `9a 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbce9c"></a> `00bbce9c` | `88 e2 41 39` | ldrb w8,[x20, #0x78] | `FALL_THROUGH`
<a id="insn-00bbcea0"></a> `00bbcea0` | `89 2a 48 a9` | ldp x9,x10,[x20, #0x80] | `FALL_THROUGH`
<a id="insn-00bbcea4"></a> `00bbcea4` | `8b e6 01 91` | add x11,x20,#0x79 | `FALL_THROUGH`
<a id="insn-00bbcea8"></a> `00bbcea8` | `60 e2 01 91` | add x0,x19,#0x78 | `FALL_THROUGH`
<a id="insn-00bbceac"></a> `00bbceac` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbceb0"></a> `00bbceb0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbceb4"></a> `00bbceb4` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbceb8"></a> `00bbceb8` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbcebc"></a> `00bbcebc` | `91 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcec0"></a> `00bbcec0` | `88 42 42 39` | ldrb w8,[x20, #0x90] | `FALL_THROUGH`
<a id="insn-00bbcec4"></a> `00bbcec4` | `89 aa 49 a9` | ldp x9,x10,[x20, #0x98] | `FALL_THROUGH`
<a id="insn-00bbcec8"></a> `00bbcec8` | `8b 46 02 91` | add x11,x20,#0x91 | `FALL_THROUGH`
<a id="insn-00bbcecc"></a> `00bbcecc` | `60 42 02 91` | add x0,x19,#0x90 | `FALL_THROUGH`
<a id="insn-00bbced0"></a> `00bbced0` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbced4"></a> `00bbced4` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbced8"></a> `00bbced8` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbcedc"></a> `00bbcedc` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbcee0"></a> `00bbcee0` | `88 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcee4"></a> `00bbcee4` | `88 a2 42 39` | ldrb w8,[x20, #0xa8] | `FALL_THROUGH`
<a id="insn-00bbcee8"></a> `00bbcee8` | `89 2a 4b a9` | ldp x9,x10,[x20, #0xb0] | `FALL_THROUGH`
<a id="insn-00bbceec"></a> `00bbceec` | `8b a6 02 91` | add x11,x20,#0xa9 | `FALL_THROUGH`
<a id="insn-00bbcef0"></a> `00bbcef0` | `60 a2 02 91` | add x0,x19,#0xa8 | `FALL_THROUGH`
<a id="insn-00bbcef4"></a> `00bbcef4` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcef8"></a> `00bbcef8` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcefc"></a> `00bbcefc` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbcf00"></a> `00bbcf00` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbcf04"></a> `00bbcf04` | `7f 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf08"></a> `00bbcf08` | `88 02 43 39` | ldrb w8,[x20, #0xc0] | `FALL_THROUGH`
<a id="insn-00bbcf0c"></a> `00bbcf0c` | `89 aa 4c a9` | ldp x9,x10,[x20, #0xc8] | `FALL_THROUGH`
<a id="insn-00bbcf10"></a> `00bbcf10` | `8b 06 03 91` | add x11,x20,#0xc1 | `FALL_THROUGH`
<a id="insn-00bbcf14"></a> `00bbcf14` | `60 02 03 91` | add x0,x19,#0xc0 | `FALL_THROUGH`
<a id="insn-00bbcf18"></a> `00bbcf18` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcf1c"></a> `00bbcf1c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcf20"></a> `00bbcf20` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbcf24"></a> `00bbcf24` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbcf28"></a> `00bbcf28` | `76 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf2c"></a> `00bbcf2c` | `81 8a 4d a9` | ldp x1,x2,[x20, #0xd8] | `FALL_THROUGH`
<a id="insn-00bbcf30"></a> `00bbcf30` | `60 62 03 91` | add x0,x19,#0xd8 | `FALL_THROUGH`
<a id="insn-00bbcf34"></a> `00bbcf34` | `53 93 02 94` | bl 0x00c61c80 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf38"></a> `00bbcf38` | `88 c2 43 39` | ldrb w8,[x20, #0xf0] | `FALL_THROUGH`
<a id="insn-00bbcf3c"></a> `00bbcf3c` | `89 aa 4f a9` | ldp x9,x10,[x20, #0xf8] | `FALL_THROUGH`
<a id="insn-00bbcf40"></a> `00bbcf40` | `8b c6 03 91` | add x11,x20,#0xf1 | `FALL_THROUGH`
<a id="insn-00bbcf44"></a> `00bbcf44` | `60 c2 03 91` | add x0,x19,#0xf0 | `FALL_THROUGH`
<a id="insn-00bbcf48"></a> `00bbcf48` | `0c fd 41 d3` | lsr x12,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcf4c"></a> `00bbcf4c` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbcf50"></a> `00bbcf50` | `61 01 8a 9a` | csel x1,x11,x10,eq | `FALL_THROUGH`
<a id="insn-00bbcf54"></a> `00bbcf54` | `82 01 89 9a` | csel x2,x12,x9,eq | `FALL_THROUGH`
<a id="insn-00bbcf58"></a> `00bbcf58` | `6a 8b 02 94` | bl 0x00c5fd00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf5c"></a> `00bbcf5c` | `81 8a 50 a9` | ldp x1,x2,[x20, #0x108] | `FALL_THROUGH`
<a id="insn-00bbcf60"></a> `00bbcf60` | `60 22 04 91` | add x0,x19,#0x108 | `FALL_THROUGH`
<a id="insn-00bbcf64"></a> `00bbcf64` | `47 93 02 94` | bl 0x00c61c80 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf68"></a> `00bbcf68` | `75 92 40 f9` | ldr x21,[x19, #0x120] | `FALL_THROUGH`
<a id="insn-00bbcf6c"></a> `00bbcf6c` | `f5 00 00 b4` | cbz x21,0x00bbcf88 | `CONDITIONAL_JUMP`
<a id="insn-00bbcf70"></a> `00bbcf70` | `a8 02 40 39` | ldrb w8,[x21] | `FALL_THROUGH`
<a id="insn-00bbcf74"></a> `00bbcf74` | `68 00 00 36` | tbz w8,#0x0,0x00bbcf80 | `CONDITIONAL_JUMP`
<a id="insn-00bbcf78"></a> `00bbcf78` | `a0 0a 40 f9` | ldr x0,[x21, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcf7c"></a> `00bbcf7c` | `e1 7e 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf80"></a> `00bbcf80` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbcf84"></a> `00bbcf84` | `df 7e 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf88"></a> `00bbcf88` | `95 92 40 f9` | ldr x21,[x20, #0x120] | `FALL_THROUGH`
<a id="insn-00bbcf8c"></a> `00bbcf8c` | `f5 00 00 b4` | cbz x21,0x00bbcfa8 | `CONDITIONAL_JUMP`
<a id="insn-00bbcf90"></a> `00bbcf90` | `00 03 80 52` | mov w0,#0x18 | `FALL_THROUGH`
<a id="insn-00bbcf94"></a> `00bbcf94` | `d3 7e 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcf98"></a> `00bbcf98` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bbcf9c"></a> `00bbcf9c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bbcfa0"></a> `00bbcfa0` | `98 8c 02 94` | bl 0x00c60200 | `UNCONDITIONAL_CALL`
<a id="insn-00bbcfa4"></a> `00bbcfa4` | `02 00 00 14` | b 0x00bbcfac | `UNCONDITIONAL_JUMP`
<a id="insn-00bbcfa8"></a> `00bbcfa8` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00bbcfac"></a> `00bbcfac` | `74 92 00 f9` | str x20,[x19, #0x120] | `FALL_THROUGH`
<a id="insn-00bbcfb0"></a> `00bbcfb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbcfb4"></a> `00bbcfb4` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbcfb8"></a> `00bbcfb8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbcfbc"></a> `00bbcfbc` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bbcfc0"></a> `00bbcfc0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbcdf0`](#insn-00bbcdf0) 範囲 `[['00bbcdf0', '00bbcdf7']]`
  - `FALL_THROUGH` [`00bbcdf4`](#insn-00bbcdf4) → [`00bbcdf8`](#insn-00bbcdf8)
- ブロック [`00bbcdf8`](#insn-00bbcdf8) 範囲 `[['00bbcdf8', '00bbce0f']]`
  - `CONDITIONAL_JUMP` [`00bbce0c`](#insn-00bbce0c) → [`00bbcf68`](#insn-00bbcf68)
  - `FALL_THROUGH` [`00bbce0c`](#insn-00bbce0c) → [`00bbce10`](#insn-00bbce10)
- ブロック [`00bbce10`](#insn-00bbce10) 範囲 `[['00bbce10', '00bbcec7']]`
  - `FALL_THROUGH` [`00bbcec4`](#insn-00bbcec4) → [`00bbcec8`](#insn-00bbcec8)
- ブロック [`00bbcec8`](#insn-00bbcec8) 範囲 `[['00bbcec8', '00bbcf0f']]`
  - `FALL_THROUGH` [`00bbcf0c`](#insn-00bbcf0c) → [`00bbcf10`](#insn-00bbcf10)
- ブロック [`00bbcf10`](#insn-00bbcf10) 範囲 `[['00bbcf10', '00bbcf27']]`
  - `FALL_THROUGH` [`00bbcf24`](#insn-00bbcf24) → [`00bbcf28`](#insn-00bbcf28)
- ブロック [`00bbcf28`](#insn-00bbcf28) 範囲 `[['00bbcf28', '00bbcf67']]`
  - `FALL_THROUGH` [`00bbcf64`](#insn-00bbcf64) → [`00bbcf68`](#insn-00bbcf68)
- ブロック [`00bbcf68`](#insn-00bbcf68) 範囲 `[['00bbcf68', '00bbcf6f']]`
  - `CONDITIONAL_JUMP` [`00bbcf6c`](#insn-00bbcf6c) → [`00bbcf88`](#insn-00bbcf88)
  - `FALL_THROUGH` [`00bbcf6c`](#insn-00bbcf6c) → [`00bbcf70`](#insn-00bbcf70)
- ブロック [`00bbcf70`](#insn-00bbcf70) 範囲 `[['00bbcf70', '00bbcf77']]`
  - `CONDITIONAL_JUMP` [`00bbcf74`](#insn-00bbcf74) → [`00bbcf80`](#insn-00bbcf80)
  - `FALL_THROUGH` [`00bbcf74`](#insn-00bbcf74) → [`00bbcf78`](#insn-00bbcf78)
- ブロック [`00bbcf78`](#insn-00bbcf78) 範囲 `[['00bbcf78', '00bbcf7f']]`
  - `FALL_THROUGH` [`00bbcf7c`](#insn-00bbcf7c) → [`00bbcf80`](#insn-00bbcf80)
- ブロック [`00bbcf80`](#insn-00bbcf80) 範囲 `[['00bbcf80', '00bbcf87']]`
  - `FALL_THROUGH` [`00bbcf84`](#insn-00bbcf84) → [`00bbcf88`](#insn-00bbcf88)
- ブロック [`00bbcf88`](#insn-00bbcf88) 範囲 `[['00bbcf88', '00bbcf8f']]`
  - `CONDITIONAL_JUMP` [`00bbcf8c`](#insn-00bbcf8c) → [`00bbcfa8`](#insn-00bbcfa8)
  - `FALL_THROUGH` [`00bbcf8c`](#insn-00bbcf8c) → [`00bbcf90`](#insn-00bbcf90)
- ブロック [`00bbcf90`](#insn-00bbcf90) 範囲 `[['00bbcf90', '00bbcfa7']]`
  - `UNCONDITIONAL_JUMP` [`00bbcfa4`](#insn-00bbcfa4) → [`00bbcfac`](#insn-00bbcfac)
- ブロック [`00bbcfa8`](#insn-00bbcfa8) 範囲 `[['00bbcfa8', '00bbcfab']]`
  - `FALL_THROUGH` [`00bbcfa8`](#insn-00bbcfa8) → [`00bbcfac`](#insn-00bbcfac)
- ブロック [`00bbcfac`](#insn-00bbcfac) 範囲 `[['00bbcfac', '00bbcfc3']]`

## 命令位置別の参照

- [`00bbcdf0`](#insn-00bbcdf0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdf4`](#insn-00bbcdf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcdf8`](#insn-00bbcdf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbce0c`](#insn-00bbce0c) → [`00bbcf68`](#insn-00bbcf68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbce2c`](#insn-00bbce2c) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbce50`](#insn-00bbce50) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbce74`](#insn-00bbce74) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbce98`](#insn-00bbce98) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcebc`](#insn-00bbcebc) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcee0`](#insn-00bbcee0) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf04`](#insn-00bbcf04) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf28`](#insn-00bbcf28) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf34`](#insn-00bbcf34) → [`00c61c80`](../00c61/00c61c80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61c80` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf58`](#insn-00bbcf58) → [`00c5fd00`](../00c5f/00c5fd00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fd00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf64`](#insn-00bbcf64) → [`00c61c80`](../00c61/00c61c80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61c80` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf6c`](#insn-00bbcf6c) → [`00bbcf88`](#insn-00bbcf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf74`](#insn-00bbcf74) → [`00bbcf80`](#insn-00bbcf80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf7c`](#insn-00bbcf7c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf84`](#insn-00bbcf84) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf8c`](#insn-00bbcf8c) → [`00bbcfa8`](#insn-00bbcfa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcf94`](#insn-00bbcf94) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfa0`](#insn-00bbcfa0) → [`00c60200`](../00c60/00c60200.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60200` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfa4`](#insn-00bbcfa4) → [`00bbcfac`](#insn-00bbcfac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfb4`](#insn-00bbcfb4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbcfb8`](#insn-00bbcfb8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbcdf0`](#insn-00bbcdf0)

~~~json
{
  "source": "00bbcdf0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcdf4`](#insn-00bbcdf4)

~~~json
{
  "source": "00bbcdf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcdf8`](#insn-00bbcdf8)

~~~json
{
  "source": "00bbcdf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbce0c`](#insn-00bbce0c)

~~~json
{
  "source": "00bbce0c",
  "target": "00bbcf68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbce2c`](#insn-00bbce2c)

~~~json
{
  "source": "00bbce2c",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbce50`](#insn-00bbce50)

~~~json
{
  "source": "00bbce50",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbce74`](#insn-00bbce74)

~~~json
{
  "source": "00bbce74",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbce98`](#insn-00bbce98)

~~~json
{
  "source": "00bbce98",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcebc`](#insn-00bbcebc)

~~~json
{
  "source": "00bbcebc",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcee0`](#insn-00bbcee0)

~~~json
{
  "source": "00bbcee0",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf04`](#insn-00bbcf04)

~~~json
{
  "source": "00bbcf04",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf28`](#insn-00bbcf28)

~~~json
{
  "source": "00bbcf28",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf34`](#insn-00bbcf34)

~~~json
{
  "source": "00bbcf34",
  "target": "00c61c80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf58`](#insn-00bbcf58)

~~~json
{
  "source": "00bbcf58",
  "target": "00c5fd00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf64`](#insn-00bbcf64)

~~~json
{
  "source": "00bbcf64",
  "target": "00c61c80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf6c`](#insn-00bbcf6c)

~~~json
{
  "source": "00bbcf6c",
  "target": "00bbcf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcf74`](#insn-00bbcf74)

~~~json
{
  "source": "00bbcf74",
  "target": "00bbcf80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcf7c`](#insn-00bbcf7c)

~~~json
{
  "source": "00bbcf7c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf84`](#insn-00bbcf84)

~~~json
{
  "source": "00bbcf84",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcf8c`](#insn-00bbcf8c)

~~~json
{
  "source": "00bbcf8c",
  "target": "00bbcfa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcf94`](#insn-00bbcf94)

~~~json
{
  "source": "00bbcf94",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcfa0`](#insn-00bbcfa0)

~~~json
{
  "source": "00bbcfa0",
  "target": "00c60200",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbcfa4`](#insn-00bbcfa4)

~~~json
{
  "source": "00bbcfa4",
  "target": "00bbcfac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcfb4`](#insn-00bbcfb4)

~~~json
{
  "source": "00bbcfb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbcfb8`](#insn-00bbcfb8)

~~~json
{
  "source": "00bbcfb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

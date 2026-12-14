# 004baeec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `004b8cbc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) · 移動量 `+0x2230`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0008.md#compare-f88ef2f16e401709af6248174c7cd74e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004baeec",
  "name": "FUN_004baeec",
  "size": 460,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "56ededd02f80a16492827bc2917fe770126dabc3b3b682ebbbdf9d0ea4328c4f",
  "source_text_sha256": "56ededd02f80a16492827bc2917fe770126dabc3b3b682ebbbdf9d0ea4328c4f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004baeec",
        "004bb0b7"
      ]
    ],
    "bytes_sha256": "85a4cd61e3fe2af64917d5703e6d1d3a15895e5fa17ba3e0d0a1268940ddde04",
    "instruction_count": 115,
    "instruction_bytes": 460,
    "body_bytes": 460,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [004ba568](../004ba/004ba568.md)
- [004bc358](../004bc/004bc358.md)
- [004bc4e0](../004bc/004bc4e0.md)
- [004d9930](../004d9/004d9930.md)
- [004d9ea8](../004d9/004d9ea8.md)

## 呼び出し先

- [00c5d2a0](../00c5d/00c5d2a0.md)

## 関連文字列（未確認候補）

~~~text
"/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.1.0/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
"Expected sizes"
"bigint_sub3"
"x_size >= y_size"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3664 bytes

~~~c

uint FUN_004baeec(long param_1,long param_2,ulong param_3,long param_4,ulong param_5)

{
  bool bVar1;
  uint *puVar2;
  uint *puVar3;
  ulong uVar4;
  uint uVar5;
  uint uVar6;
  int iVar7;
  uint uVar8;
  long lVar9;
  int *piVar10;
  long lVar11;
  uint *puVar12;
  uint *puVar13;
  ulong uVar14;
  uint uVar15;
  uint uVar16;
  uint uVar17;
  uint uVar18;
  
  if (param_5 <= param_3) {
    uVar18 = 0;
    uVar4 = param_5 & 0xfffffffffffffff8;
    if (uVar4 != 0) {
      piVar10 = (int *)(param_1 + 0x10);
      puVar12 = (uint *)(param_2 + 0x10);
      puVar13 = (uint *)(param_4 + 0x10);
      uVar14 = uVar4;
      do {
        uVar8 = puVar12[-4];
        uVar15 = puVar13[-4];
        uVar6 = uVar8 - uVar15;
        piVar10[-4] = uVar6 - uVar18;
        uVar17 = puVar12[-3];
        uVar5 = puVar13[-3];
        uVar16 = uVar17 - uVar5;
        uVar15 = (uint)(uVar8 < uVar15 || uVar6 < uVar18);
        piVar10[-3] = uVar16 - uVar15;
        uVar18 = puVar12[-2];
        uVar8 = puVar13[-2];
        uVar6 = uVar18 - uVar8;
        uVar16 = (uint)(uVar17 < uVar5 || uVar16 < uVar15);
        piVar10[-2] = uVar6 - uVar16;
        uVar15 = puVar12[-1];
        uVar17 = puVar13[-1];
        uVar5 = uVar15 - uVar17;
        uVar16 = (uint)(uVar18 < uVar8 || uVar6 < uVar16);
        piVar10[-1] = uVar5 - uVar16;
        uVar18 = *puVar12;
        uVar8 = *puVar13;
        uVar6 = uVar18 - uVar8;
        uVar16 = (uint)(uVar15 < uVar17 || uVar5 < uVar16);
        *piVar10 = uVar6 - uVar16;
        uVar15 = puVar12[1];
        uVar17 = puVar13[1];
        uVar5 = uVar15 - uVar17;
        uVar16 = (uint)(uVar18 < uVar8 || uVar6 < uVar16);
        piVar10[1] = uVar5 - uVar16;
        uVar18 = puVar12[2];
        uVar8 = puVar13[2];
        uVar6 = uVar18 - uVar8;
        uVar17 = (uint)(uVar15 < uVar17 || uVar5 < uVar16);
        piVar10[2] = uVar6 - uVar17;
        puVar2 = puVar12 + 3;
        puVar3 = puVar13 + 3;
        puVar12 = puVar12 + 8;
        puVar13 = puVar13 + 8;
        uVar15 = *puVar2 - *puVar3;
        uVar8 = (uint)(uVar18 < uVar8 || uVar6 < uVar17);
        uVar18 = (uint)(*puVar2 < *puVar3 || uVar15 < uVar8);
        piVar10[3] = uVar15 - uVar8;
        uVar14 = uVar14 - 8;
        piVar10 = piVar10 + 8;
      } while (uVar14 != 0);
    }
    lVar11 = param_5 - uVar4;
    uVar8 = uVar18;
    if (lVar11 != 0) {
      lVar9 = (param_5 & 0x3ffffffffffffff8) * 4;
      piVar10 = (int *)(param_1 + lVar9);
      puVar12 = (uint *)(param_4 + lVar9);
      puVar13 = (uint *)(param_2 + lVar9);
      do {
        uVar8 = *puVar13 - *puVar12;
        bVar1 = *puVar13 < *puVar12 || uVar8 < uVar18;
        lVar11 = lVar11 + -1;
        *piVar10 = uVar8 - uVar18;
        uVar18 = (uint)bVar1;
        piVar10 = piVar10 + 1;
        puVar12 = puVar12 + 1;
        puVar13 = puVar13 + 1;
        uVar8 = (uint)bVar1;
      } while (lVar11 != 0);
    }
    lVar11 = param_3 - param_5;
    if (lVar11 != 0) {
      piVar10 = (int *)(param_1 + param_5 * 4);
      puVar12 = (uint *)(param_2 + param_5 * 4);
      do {
        iVar7 = *puVar12 - uVar8;
        uVar8 = (uint)(*puVar12 < uVar8);
        lVar11 = lVar11 + -1;
        *piVar10 = iVar7;
        piVar10 = piVar10 + 1;
        puVar12 = puVar12 + 1;
      } while (lVar11 != 0);
    }
    return uVar8;
  }
                    /* WARNING: Subroutine does not return */
  _ZN5Botan17assertion_failureEPKcS1_S1_S1_i
            ("x_size >= y_size","Expected sizes","bigint_sub3",
             "/Users/battlecats/.jenkins/workspace/Battlecats-Jp-Android/release_jp-android-16.1.0/Source/android_cpp/app/src/main/cpp/botan/botan_all.cpp"
             ,0x2e86);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004baeec"></a> `004baeec` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-004baef0"></a> `004baef0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-004baef4"></a> `004baef4` | `5f 00 04 eb` | cmp x2,x4 | `FALL_THROUGH`
<a id="insn-004baef8"></a> `004baef8` | `c3 0c 00 54` | b.cc 0x004bb090 | `CONDITIONAL_JUMP`
<a id="insn-004baefc"></a> `004baefc` | `ed 03 1f 2a` | mov w13,wzr | `FALL_THROUGH`
<a id="insn-004baf00"></a> `004baf00` | `88 f0 7d f2` | ands x8,x4,#-0x8 | `FALL_THROUGH`
<a id="insn-004baf04"></a> `004baf04` | `40 08 00 54` | b.eq 0x004bb00c | `CONDITIONAL_JUMP`
<a id="insn-004baf08"></a> `004baf08` | `09 40 00 91` | add x9,x0,#0x10 | `FALL_THROUGH`
<a id="insn-004baf0c"></a> `004baf0c` | `2a 40 00 91` | add x10,x1,#0x10 | `FALL_THROUGH`
<a id="insn-004baf10"></a> `004baf10` | `6b 40 00 91` | add x11,x3,#0x10 | `FALL_THROUGH`
<a id="insn-004baf14"></a> `004baf14` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-004baf18"></a> `004baf18` | `4e 01 5f b8` | ldur w14,[x10, #-0x10] | `FALL_THROUGH`
<a id="insn-004baf1c"></a> `004baf1c` | `6f 01 5f b8` | ldur w15,[x11, #-0x10] | `FALL_THROUGH`
<a id="insn-004baf20"></a> `004baf20` | `ce 01 0f 6b` | subs w14,w14,w15 | `FALL_THROUGH`
<a id="insn-004baf24"></a> `004baf24` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004baf28"></a> `004baf28` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baf2c"></a> `004baf2c` | `2f 01 1f b8` | stur w15,[x9, #-0x10] | `FALL_THROUGH`
<a id="insn-004baf30"></a> `004baf30` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004baf34"></a> `004baf34` | `4f 41 5f b8` | ldur w15,[x10, #-0xc] | `FALL_THROUGH`
<a id="insn-004baf38"></a> `004baf38` | `70 41 5f b8` | ldur w16,[x11, #-0xc] | `FALL_THROUGH`
<a id="insn-004baf3c"></a> `004baf3c` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004baf40"></a> `004baf40` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004baf44"></a> `004baf44` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baf48"></a> `004baf48` | `2f 41 1f b8` | stur w15,[x9, #-0xc] | `FALL_THROUGH`
<a id="insn-004baf4c"></a> `004baf4c` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004baf50"></a> `004baf50` | `4f 81 5f b8` | ldur w15,[x10, #-0x8] | `FALL_THROUGH`
<a id="insn-004baf54"></a> `004baf54` | `70 81 5f b8` | ldur w16,[x11, #-0x8] | `FALL_THROUGH`
<a id="insn-004baf58"></a> `004baf58` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004baf5c"></a> `004baf5c` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004baf60"></a> `004baf60` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baf64"></a> `004baf64` | `2f 81 1f b8` | stur w15,[x9, #-0x8] | `FALL_THROUGH`
<a id="insn-004baf68"></a> `004baf68` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004baf6c"></a> `004baf6c` | `4f c1 5f b8` | ldur w15,[x10, #-0x4] | `FALL_THROUGH`
<a id="insn-004baf70"></a> `004baf70` | `70 c1 5f b8` | ldur w16,[x11, #-0x4] | `FALL_THROUGH`
<a id="insn-004baf74"></a> `004baf74` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004baf78"></a> `004baf78` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004baf7c"></a> `004baf7c` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baf80"></a> `004baf80` | `2f c1 1f b8` | stur w15,[x9, #-0x4] | `FALL_THROUGH`
<a id="insn-004baf84"></a> `004baf84` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004baf88"></a> `004baf88` | `4f 01 40 b9` | ldr w15,[x10] | `FALL_THROUGH`
<a id="insn-004baf8c"></a> `004baf8c` | `70 01 40 b9` | ldr w16,[x11] | `FALL_THROUGH`
<a id="insn-004baf90"></a> `004baf90` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004baf94"></a> `004baf94` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004baf98"></a> `004baf98` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baf9c"></a> `004baf9c` | `2f 01 00 b9` | str w15,[x9] | `FALL_THROUGH`
<a id="insn-004bafa0"></a> `004bafa0` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004bafa4"></a> `004bafa4` | `4f 05 40 b9` | ldr w15,[x10, #0x4] | `FALL_THROUGH`
<a id="insn-004bafa8"></a> `004bafa8` | `70 05 40 b9` | ldr w16,[x11, #0x4] | `FALL_THROUGH`
<a id="insn-004bafac"></a> `004bafac` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004bafb0"></a> `004bafb0` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004bafb4"></a> `004bafb4` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004bafb8"></a> `004bafb8` | `2f 05 00 b9` | str w15,[x9, #0x4] | `FALL_THROUGH`
<a id="insn-004bafbc"></a> `004bafbc` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004bafc0"></a> `004bafc0` | `4f 09 40 b9` | ldr w15,[x10, #0x8] | `FALL_THROUGH`
<a id="insn-004bafc4"></a> `004bafc4` | `70 09 40 b9` | ldr w16,[x11, #0x8] | `FALL_THROUGH`
<a id="insn-004bafc8"></a> `004bafc8` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004bafcc"></a> `004bafcc` | `cf 01 0d 4b` | sub w15,w14,w13 | `FALL_THROUGH`
<a id="insn-004bafd0"></a> `004bafd0` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004bafd4"></a> `004bafd4` | `2f 09 00 b9` | str w15,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-004bafd8"></a> `004bafd8` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004bafdc"></a> `004bafdc` | `4f 0d 40 b9` | ldr w15,[x10, #0xc] | `FALL_THROUGH`
<a id="insn-004bafe0"></a> `004bafe0` | `70 0d 40 b9` | ldr w16,[x11, #0xc] | `FALL_THROUGH`
<a id="insn-004bafe4"></a> `004bafe4` | `4a 81 00 91` | add x10,x10,#0x20 | `FALL_THROUGH`
<a id="insn-004bafe8"></a> `004bafe8` | `6b 81 00 91` | add x11,x11,#0x20 | `FALL_THROUGH`
<a id="insn-004bafec"></a> `004bafec` | `ee 01 10 6b` | subs w14,w15,w16 | `FALL_THROUGH`
<a id="insn-004baff0"></a> `004baff0` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004baff4"></a> `004baff4` | `ce 01 0d 4b` | sub w14,w14,w13 | `FALL_THROUGH`
<a id="insn-004baff8"></a> `004baff8` | `ed 27 9f 1a` | cset w13,cc | `FALL_THROUGH`
<a id="insn-004baffc"></a> `004baffc` | `2e 0d 00 b9` | str w14,[x9, #0xc] | `FALL_THROUGH`
<a id="insn-004bb000"></a> `004bb000` | `8c 21 00 f1` | subs x12,x12,#0x8 | `FALL_THROUGH`
<a id="insn-004bb004"></a> `004bb004` | `29 81 00 91` | add x9,x9,#0x20 | `FALL_THROUGH`
<a id="insn-004bb008"></a> `004bb008` | `81 f8 ff 54` | b.ne 0x004baf18 | `CONDITIONAL_JUMP`
<a id="insn-004bb00c"></a> `004bb00c` | `89 00 08 eb` | subs x9,x4,x8 | `FALL_THROUGH`
<a id="insn-004bb010"></a> `004bb010` | `61 00 00 54` | b.ne 0x004bb01c | `CONDITIONAL_JUMP`
<a id="insn-004bb014"></a> `004bb014` | `e8 03 0d 2a` | mov w8,w13 | `FALL_THROUGH`
<a id="insn-004bb018"></a> `004bb018` | `10 00 00 14` | b 0x004bb058 | `UNCONDITIONAL_JUMP`
<a id="insn-004bb01c"></a> `004bb01c` | `88 f4 7e d3` | lsl x8,x4,#0x2 | `FALL_THROUGH`
<a id="insn-004bb020"></a> `004bb020` | `08 e9 7b 92` | and x8,x8,#-0x20 | `FALL_THROUGH`
<a id="insn-004bb024"></a> `004bb024` | `0a 00 08 8b` | add x10,x0,x8 | `FALL_THROUGH`
<a id="insn-004bb028"></a> `004bb028` | `6b 00 08 8b` | add x11,x3,x8 | `FALL_THROUGH`
<a id="insn-004bb02c"></a> `004bb02c` | `2c 00 08 8b` | add x12,x1,x8 | `FALL_THROUGH`
<a id="insn-004bb030"></a> `004bb030` | `88 45 40 b8` | ldr w8,[x12], #0x4 | `FALL_THROUGH`
<a id="insn-004bb034"></a> `004bb034` | `6e 45 40 b8` | ldr w14,[x11], #0x4 | `FALL_THROUGH`
<a id="insn-004bb038"></a> `004bb038` | `0e 01 0e 6b` | subs w14,w8,w14 | `FALL_THROUGH`
<a id="insn-004bb03c"></a> `004bb03c` | `c0 21 4d 7a` | ccmp w14,w13,#0x0,cs | `FALL_THROUGH`
<a id="insn-004bb040"></a> `004bb040` | `cd 01 0d 4b` | sub w13,w14,w13 | `FALL_THROUGH`
<a id="insn-004bb044"></a> `004bb044` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-004bb048"></a> `004bb048` | `29 05 00 f1` | subs x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004bb04c"></a> `004bb04c` | `4d 45 00 b8` | str w13,[x10], #0x4 | `FALL_THROUGH`
<a id="insn-004bb050"></a> `004bb050` | `ed 03 08 2a` | mov w13,w8 | `FALL_THROUGH`
<a id="insn-004bb054"></a> `004bb054` | `e1 fe ff 54` | b.ne 0x004bb030 | `CONDITIONAL_JUMP`
<a id="insn-004bb058"></a> `004bb058` | `49 00 04 eb` | subs x9,x2,x4 | `FALL_THROUGH`
<a id="insn-004bb05c"></a> `004bb05c` | `40 01 00 54` | b.eq 0x004bb084 | `CONDITIONAL_JUMP`
<a id="insn-004bb060"></a> `004bb060` | `8b f4 7e d3` | lsl x11,x4,#0x2 | `FALL_THROUGH`
<a id="insn-004bb064"></a> `004bb064` | `0a 00 0b 8b` | add x10,x0,x11 | `FALL_THROUGH`
<a id="insn-004bb068"></a> `004bb068` | `2b 00 0b 8b` | add x11,x1,x11 | `FALL_THROUGH`
<a id="insn-004bb06c"></a> `004bb06c` | `6c 45 40 b8` | ldr w12,[x11], #0x4 | `FALL_THROUGH`
<a id="insn-004bb070"></a> `004bb070` | `8c 01 08 6b` | subs w12,w12,w8 | `FALL_THROUGH`
<a id="insn-004bb074"></a> `004bb074` | `e8 27 9f 1a` | cset w8,cc | `FALL_THROUGH`
<a id="insn-004bb078"></a> `004bb078` | `29 05 00 f1` | subs x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004bb07c"></a> `004bb07c` | `4c 45 00 b8` | str w12,[x10], #0x4 | `FALL_THROUGH`
<a id="insn-004bb080"></a> `004bb080` | `61 ff ff 54` | b.ne 0x004bb06c | `CONDITIONAL_JUMP`
<a id="insn-004bb084"></a> `004bb084` | `e0 03 08 2a` | mov w0,w8 | `FALL_THROUGH`
<a id="insn-004bb088"></a> `004bb088` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-004bb08c"></a> `004bb08c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004bb090"></a> `004bb090` | `60 ef ff 90` | adrp x0,0x2a7000 | `FALL_THROUGH`
<a id="insn-004bb094"></a> `004bb094` | `00 3c 0a 91` | add x0,x0,#0x28f | `FALL_THROUGH`
<a id="insn-004bb098"></a> `004bb098` | `c1 ef ff f0` | adrp x1,0x2b6000 | `FALL_THROUGH`
<a id="insn-004bb09c"></a> `004bb09c` | `21 f4 39 91` | add x1,x1,#0xe7d | `FALL_THROUGH`
<a id="insn-004bb0a0"></a> `004bb0a0` | `c2 ef ff d0` | adrp x2,0x2b5000 | `FALL_THROUGH`
<a id="insn-004bb0a4"></a> `004bb0a4` | `42 1c 2d 91` | add x2,x2,#0xb47 | `FALL_THROUGH`
<a id="insn-004bb0a8"></a> `004bb0a8` | `43 ef ff 90` | adrp x3,0x2a3000 | `FALL_THROUGH`
<a id="insn-004bb0ac"></a> `004bb0ac` | `63 00 32 91` | add x3,x3,#0xc80 | `FALL_THROUGH`
<a id="insn-004bb0b0"></a> `004bb0b0` | `c4 d0 85 52` | mov w4,#0x2e86 | `FALL_THROUGH`
<a id="insn-004bb0b4"></a> `004bb0b4` | `7b 88 1e 94` | bl 0x00c5d2a0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004baeec`](#insn-004baeec) 範囲 `[['004baeec', '004baefb']]`
  - `CONDITIONAL_JUMP` [`004baef8`](#insn-004baef8) → [`004bb090`](#insn-004bb090)
  - `FALL_THROUGH` [`004baef8`](#insn-004baef8) → [`004baefc`](#insn-004baefc)
- ブロック [`004baefc`](#insn-004baefc) 範囲 `[['004baefc', '004baf07']]`
  - `CONDITIONAL_JUMP` [`004baf04`](#insn-004baf04) → [`004bb00c`](#insn-004bb00c)
  - `FALL_THROUGH` [`004baf04`](#insn-004baf04) → [`004baf08`](#insn-004baf08)
- ブロック [`004baf08`](#insn-004baf08) 範囲 `[['004baf08', '004baf17']]`
  - `FALL_THROUGH` [`004baf14`](#insn-004baf14) → [`004baf18`](#insn-004baf18)
- ブロック [`004baf18`](#insn-004baf18) 範囲 `[['004baf18', '004bb00b']]`
  - `CONDITIONAL_JUMP` [`004bb008`](#insn-004bb008) → [`004baf18`](#insn-004baf18)
  - `FALL_THROUGH` [`004bb008`](#insn-004bb008) → [`004bb00c`](#insn-004bb00c)
- ブロック [`004bb00c`](#insn-004bb00c) 範囲 `[['004bb00c', '004bb013']]`
  - `CONDITIONAL_JUMP` [`004bb010`](#insn-004bb010) → [`004bb01c`](#insn-004bb01c)
  - `FALL_THROUGH` [`004bb010`](#insn-004bb010) → [`004bb014`](#insn-004bb014)
- ブロック [`004bb014`](#insn-004bb014) 範囲 `[['004bb014', '004bb01b']]`
  - `UNCONDITIONAL_JUMP` [`004bb018`](#insn-004bb018) → [`004bb058`](#insn-004bb058)
- ブロック [`004bb01c`](#insn-004bb01c) 範囲 `[['004bb01c', '004bb02f']]`
  - `FALL_THROUGH` [`004bb02c`](#insn-004bb02c) → [`004bb030`](#insn-004bb030)
- ブロック [`004bb030`](#insn-004bb030) 範囲 `[['004bb030', '004bb057']]`
  - `CONDITIONAL_JUMP` [`004bb054`](#insn-004bb054) → [`004bb030`](#insn-004bb030)
  - `FALL_THROUGH` [`004bb054`](#insn-004bb054) → [`004bb058`](#insn-004bb058)
- ブロック [`004bb058`](#insn-004bb058) 範囲 `[['004bb058', '004bb05f']]`
  - `CONDITIONAL_JUMP` [`004bb05c`](#insn-004bb05c) → [`004bb084`](#insn-004bb084)
  - `FALL_THROUGH` [`004bb05c`](#insn-004bb05c) → [`004bb060`](#insn-004bb060)
- ブロック [`004bb060`](#insn-004bb060) 範囲 `[['004bb060', '004bb06b']]`
  - `FALL_THROUGH` [`004bb068`](#insn-004bb068) → [`004bb06c`](#insn-004bb06c)
- ブロック [`004bb06c`](#insn-004bb06c) 範囲 `[['004bb06c', '004bb083']]`
  - `CONDITIONAL_JUMP` [`004bb080`](#insn-004bb080) → [`004bb06c`](#insn-004bb06c)
  - `FALL_THROUGH` [`004bb080`](#insn-004bb080) → [`004bb084`](#insn-004bb084)
- ブロック [`004bb084`](#insn-004bb084) 範囲 `[['004bb084', '004bb08f']]`
- ブロック [`004bb090`](#insn-004bb090) 範囲 `[['004bb090', '004bb0b7']]`

## 命令位置別の参照

- [`004baeec`](#insn-004baeec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baef8`](#insn-004baef8) → [`004bb090`](#insn-004bb090) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004baf04`](#insn-004baf04) → [`004bb00c`](#insn-004bb00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb008`](#insn-004bb008) → [`004baf18`](#insn-004baf18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb010`](#insn-004bb010) → [`004bb01c`](#insn-004bb01c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb018`](#insn-004bb018) → [`004bb058`](#insn-004bb058) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb054`](#insn-004bb054) → [`004bb030`](#insn-004bb030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb05c`](#insn-004bb05c) → [`004bb084`](#insn-004bb084) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb080`](#insn-004bb080) → [`004bb06c`](#insn-004bb06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb088`](#insn-004bb088) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004bb094`](#insn-004bb094) → `002a728f`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bb09c`](#insn-004bb09c) → `002b6e7d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bb0a4`](#insn-004bb0a4) → `002b5b47`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bb0ac`](#insn-004bb0ac) → `002a3c80`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`004bb0b4`](#insn-004bb0b4) → [`00c5d2a0`](../00c5d/00c5d2a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d2a0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004baeec`](#insn-004baeec)

~~~json
{
  "source": "004baeec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baef8`](#insn-004baef8)

~~~json
{
  "source": "004baef8",
  "target": "004bb090",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004baf04`](#insn-004baf04)

~~~json
{
  "source": "004baf04",
  "target": "004bb00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb008`](#insn-004bb008)

~~~json
{
  "source": "004bb008",
  "target": "004baf18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb010`](#insn-004bb010)

~~~json
{
  "source": "004bb010",
  "target": "004bb01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb018`](#insn-004bb018)

~~~json
{
  "source": "004bb018",
  "target": "004bb058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb054`](#insn-004bb054)

~~~json
{
  "source": "004bb054",
  "target": "004bb030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb05c`](#insn-004bb05c)

~~~json
{
  "source": "004bb05c",
  "target": "004bb084",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb080`](#insn-004bb080)

~~~json
{
  "source": "004bb080",
  "target": "004bb06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb088`](#insn-004bb088)

~~~json
{
  "source": "004bb088",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004bb094`](#insn-004bb094)

~~~json
{
  "source": "004bb094",
  "target": "002a728f",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a728f",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "785f73697a65203e3d20795f73697a6500",
  "capture_start": "002a728f",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bb09c`](#insn-004bb09c)

~~~json
{
  "source": "004bb09c",
  "target": "002b6e7d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b6e7d",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "45787065637465642073697a657300",
  "capture_start": "002b6e7d",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bb0a4`](#insn-004bb0a4)

~~~json
{
  "source": "004bb0a4",
  "target": "002b5b47",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b5b47",
  "offset": 0,
  "size": 12,
  "datatype": "string",
  "bytes": "626967696e745f7375623300",
  "capture_start": "002b5b47",
  "capture_bytes": 12,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`004bb0ac`](#insn-004bb0ac)

~~~json
{
  "source": "004bb0ac",
  "target": "002a3c80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a3c80",
  "offset": 0,
  "size": 141,
  "datatype": "string",
  "bytes": "2f55736572732f626174746c65636174732f2e6a656e6b696e732f776f726b73",
  "capture_start": "002a3c80",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`004bb0b4`](#insn-004bb0b4)

~~~json
{
  "source": "004bb0b4",
  "target": "00c5d2a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00a9caac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0128.md#review-aceb865a768b8dd1ba020e77b19253fd)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a9caac",
  "name": "FUN_00a9caac",
  "size": 1416,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1bcdd214bf8cbd632fcb776d57aae5b1048e690781a319a88f0aa095d41f1893",
  "source_text_sha256": "1bcdd214bf8cbd632fcb776d57aae5b1048e690781a319a88f0aa095d41f1893",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a9caac",
        "00a9d02f"
      ],
      [
        "00a9d0fc",
        "00a9d0ff"
      ]
    ],
    "bytes_sha256": "5ad2afa80fc35004499c6f2e23ab0a6f1708486e0f4a2b6c92b2f329733a605c",
    "instruction_count": 354,
    "instruction_bytes": 1416,
    "body_bytes": 1416,
    "indirect": 4,
    "unresolved": 3
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0043e0c0](../0043e/0043e0c0.md)
- [004450d8](../00445/004450d8.md)
- [0047d294](../0047d/0047d294.md)
- [0047f374](../0047f/0047f374.md)
- [0048f298](../0048f/0048f298.md)
- [0048f3f4](../0048f/0048f3f4.md)
- [004954c8](../00495/004954c8.md)
- [00562dfc](../00562/00562dfc.md)
- [0076aa90](../0076a/0076aa90.md)
- [00854db4](../00854/00854db4.md)
- [008841fc](../00884/008841fc.md)
- [00884848](../00884/00884848.md)
- [008ba9f0](../008ba/008ba9f0.md)
- [00a4ae30](../00a4a/00a4ae30.md)
- [00a4ae48](../00a4a/00a4ae48.md)
- [00a4b110](../00a4b/00a4b110.md)
- [00a9d194](../00a9d/00a9d194.md)
- [00a9d198](../00a9d/00a9d198.md)
- [00c58950](../00c58/00c58950.md)
- [00c5cad0](../00c5c/00c5cad0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5cc50](../00c5c/00c5cc50.md)

## 関連文字列（未確認候補）

~~~text
"gamestop"
"gamestop_device"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 8042 bytes

~~~c

/* WARNING: Type propagation algorithm not settling */

void FUN_00a9caac(undefined8 param_1,undefined8 *param_2,int *param_3)

{
  byte *pbVar1;
  uint uVar2;
  uint uVar3;
  size_t __n;
  char *__src;
  int iVar4;
  byte bVar5;
  byte bVar6;
  byte bVar7;
  byte bVar8;
  byte bVar9;
  byte bVar10;
  byte bVar11;
  byte bVar12;
  long lVar13;
  bool bVar14;
  undefined8 uVar15;
  long lVar16;
  ulong *puVar17;
  undefined ***pppuVar18;
  long lVar19;
  undefined4 uVar20;
  undefined8 uVar21;
  long *plVar22;
  ushort local_f8;
  undefined1 local_f6;
  void *local_e8;
  byte local_e0;
  undefined2 local_df;
  undefined1 local_dd;
  void *local_d0;
  byte local_c8 [9];
  byte abStack_bf [7];
  void *local_b8;
  undefined **local_b0;
  long *plStack_a8;
  void *local_a0;
  undefined **local_90;
  long *plStack_88;
  void *local_80;
  undefined **local_70;
  long *plStack_68;
  void *local_60;
  undefined ***local_50;
  long local_38;
  
  lVar13 = tpidr_el0;
  local_38 = *(long *)(lVar13 + 0x28);
  uVar21 = *param_2;
  iVar4 = *param_3;
  uVar15 = FUN_008ba9f0(uVar21);
  uVar15 = FUN_00a4ae48(uVar15,1);
  if (iVar4 == 2) {
    lVar16 = FUN_00854db4();
    iVar4 = *(int *)(&uleb128_0035e4ac + lVar16);
    if (iVar4 < 0) {
      iVar4 = iVar4 + 1;
    }
    uVar2 = iVar4 >> 1 & 1;
    uVar3 = -uVar2;
    if (-1 < iVar4 >> 1) {
      uVar3 = uVar2;
    }
    FUN_00a4b110(uVar15,uVar3 + 4);
    uVar15 = FUN_008ba9f0(uVar21);
    uVar15 = FUN_00a4ae48(uVar15,1);
    if (*(long *)(lVar13 + 0x28) == local_38) {
      FUN_00a4ae30(uVar15,1);
      return;
    }
    goto LAB_00a9d0fc;
  }
  FUN_00a4ae30(uVar15,0);
  if (iVar4 == 4) {
    lVar16 = FUN_00854db4();
    *(undefined4 *)((long)&QWORD_0035de84 + lVar16) = 0;
    lVar16 = FUN_00854db4();
    *(undefined4 *)((long)&DWORD_0035c598 + lVar16) = 0;
    lVar16 = FUN_00854db4();
    if (*(char *)(lVar16 + 0x47916a) == '\0') {
      lVar16 = FUN_00854db4();
      bVar5 = *(byte *)(lVar16 + 0xcc7e);
      bVar6 = *(byte *)(lVar16 + 0xcca6);
      bVar7 = *(byte *)(lVar16 + 0xcca7);
      bVar8 = *(byte *)(lVar16 + 0xcc7d);
      bVar9 = *(byte *)(lVar16 + 0xcc7f);
      bVar10 = *(byte *)(lVar16 + 0xcca5);
      bVar11 = *(byte *)(lVar16 + 0xcc7c);
      bVar12 = *(byte *)(lVar16 + 0xcca4);
      lVar16 = FUN_00854db4();
      if ((int)((uint)(bVar6 ^ bVar5) << 0x10 | (uint)(bVar7 ^ bVar9) << 0x18 |
                (uint)(bVar10 ^ bVar8) << 8 | (uint)(bVar12 ^ bVar11)) < 7) {
        if ((*(int *)((long)&QWORD_0035de84 + lVar16) == 3) ||
           (lVar16 = FUN_00854db4(), *(int *)((long)&QWORD_0035de84 + lVar16) == 999)) {
          uVar20 = 0;
        }
        else {
          lVar16 = FUN_00854db4();
          lVar19 = FUN_00854db4();
          uVar20 = *(undefined4 *)
                    (lVar16 + (long)*(int *)((long)&QWORD_0035de84 + lVar19) * 4 + 0xcc54);
        }
        lVar16 = FUN_00854db4();
        *(undefined4 *)(BYTE_ARRAY_0035bb71 + lVar16 + 0xf) = uVar20;
        lVar16 = FUN_00854db4();
        *(undefined1 *)((long)&DWORD_0035c560 + lVar16) = 1;
        lVar16 = FUN_00854db4();
        *(undefined4 *)((long)&QWORD_0035c564 + lVar16 + 4) = 0;
        lVar16 = FUN_00854db4();
        uVar20 = *(undefined4 *)((long)&QWORD_0035de84 + lVar16);
        lVar16 = FUN_00854db4();
        *(undefined4 *)(lVar16 + 0xc630) = uVar20;
        lVar16 = FUN_00854db4();
        pbVar1 = BYTE_ARRAY_003f22f1 + lVar16 + 0x23;
        pbVar1[0] = 0;
        pbVar1[1] = 0;
        pbVar1[2] = 0;
        pbVar1[3] = 0;
        lVar16 = FUN_00854db4();
        uVar2 = 0x3f2318;
      }
      else {
        BYTE_ARRAY_0035cf15[lVar16 + 0x10] = 1;
        lVar16 = FUN_00854db4();
        uVar2 = 0x35e4bc;
      }
      *(undefined4 *)(lVar16 + (ulong)uVar2) = 0;
    }
    else {
      uVar15 = FUN_0048f298();
      FUN_00854db4();
      FUN_0076aa90(&local_70);
      plVar22 = plStack_68;
      if (((ulong)local_70 & 1) == 0) {
        plVar22 = (long *)((ulong)local_70 >> 1 & 0x7f);
      }
      else {
        _ZdlPv(local_60);
      }
      bVar14 = plVar22 != (long *)0x0;
      __n = 0xf;
      if (bVar14) {
        __n = 8;
      }
      __src = "gamestop_device";
      if (bVar14) {
        __src = "gamestop";
      }
      local_c8[0] = (byte)((int)__n << 1);
      lVar16 = 0x10;
      if (bVar14) {
        lVar16 = 9;
      }
      memcpy((void *)((ulong)local_c8 | 1),__src,__n);
      local_c8[lVar16] = 0;
      FUN_0048f3f4(&local_b0,local_c8);
      local_dd = 0;
      local_df = 0x6e5c;
      local_e0 = 4;
      local_f8 = 0xa02;
      local_f6 = 0;
      if (((ulong)local_b0 & 1) == 0) {
        plStack_68 = plStack_a8;
        local_70 = local_b0;
        local_60 = local_a0;
      }
      else {
        FUN_0043e0c0(&local_70,local_a0,plStack_a8);
      }
      puVar17 = (ulong *)FUN_004450d8(&local_70,&local_e0,&local_f8,0);
      if ((*puVar17 & 1) == 0) {
        local_80 = (void *)puVar17[2];
        plStack_88 = (long *)puVar17[1];
        local_90 = (undefined **)*puVar17;
      }
      else {
        FUN_0043e0c0(&local_90,puVar17[2],puVar17[1]);
      }
      if (((ulong)local_70 & 1) != 0) {
        _ZdlPv(local_60);
      }
      FUN_004954c8(uVar15,&local_90);
      if (((ulong)local_90 & 1) != 0) {
        _ZdlPv(local_80);
      }
      if ((local_f8 & 1) != 0) {
        _ZdlPv(local_e8);
      }
      if ((local_e0 & 1) != 0) {
        _ZdlPv(local_d0);
      }
      if (((ulong)local_b0 & 1) != 0) {
        _ZdlPv(local_a0);
      }
      if ((local_c8[0] & 1) != 0) {
        _ZdlPv(local_b8);
      }
      FUN_00854db4();
      FUN_0076aa90(&local_70);
      plVar22 = plStack_68;
      if (((ulong)local_70 & 1) == 0) {
        plVar22 = (long *)((ulong)local_70 >> 1 & 0x7f);
      }
      else {
        _ZdlPv(local_60);
      }
      lVar16 = FUN_00854db4();
      if (plVar22 == (long *)0x0) {
        FUN_00562dfc(&local_b0);
        plStack_88 = plStack_a8;
        local_90 = local_b0;
        local_50 = &local_70;
        local_b0 = (undefined **)0x0;
        plStack_a8 = (long *)0x0;
        local_70 = &PTR_FUN_00c91598;
        FUN_008841fc(lVar16 + 0x3c5768,&local_90,&local_70);
      }
      else {
        FUN_00562dfc(&local_b0);
        plStack_88 = plStack_a8;
        local_90 = local_b0;
        local_50 = &local_70;
        local_b0 = (undefined **)0x0;
        plStack_a8 = (long *)0x0;
        local_70 = &PTR_FUN_00c91518;
        FUN_00884848(lVar16 + 0x3c5768,&local_90,&local_70);
      }
      if (local_50 == &local_70) {
        lVar16 = 0x20;
        pppuVar18 = &local_70;
LAB_00a9cec8:
        (**(code **)((long)*pppuVar18 + lVar16))();
      }
      else if (local_50 != (undefined ***)0x0) {
        lVar16 = 0x28;
        pppuVar18 = local_50;
        goto LAB_00a9cec8;
      }
      plVar22 = plStack_88;
      if ((plStack_88 != (long *)0x0) &&
         (lVar16 = FUN_00c58950(0xffffffffffffffff,plStack_88 + 1), lVar16 == 0)) {
        (**(code **)(*plVar22 + 0x10))(plVar22);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar22);
      }
      plVar22 = plStack_a8;
      if ((plStack_a8 != (long *)0x0) &&
         (lVar16 = FUN_00c58950(0xffffffffffffffff,plStack_a8 + 1), lVar16 == 0)) {
        (**(code **)(*plVar22 + 0x10))(plVar22);
        _ZNSt6__ndk119__shared_weak_count14__release_weakEv(plVar22);
      }
      plVar22 = (long *)FUN_00854db4();
      (**(code **)(*plVar22 + 0x38))();
    }
  }
  else {
    if (iVar4 == 3) {
      uVar15 = FUN_0047d294();
      if (*(long *)(lVar13 + 0x28) == local_38) {
        uVar21 = 0xb;
LAB_00a9cbac:
        FUN_0047f374(uVar15,uVar21,0);
        return;
      }
      goto LAB_00a9d0fc;
    }
    if (iVar4 == 0) {
      uVar15 = FUN_0047d294();
      if (*(long *)(lVar13 + 0x28) == local_38) {
        uVar21 = 10;
        goto LAB_00a9cbac;
      }
      goto LAB_00a9d0fc;
    }
  }
  if (*(long *)(lVar13 + 0x28) == local_38) {
    return;
  }
LAB_00a9d0fc:
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a9caac"></a> `00a9caac` | `ff 03 04 d1` | sub sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00a9cab0"></a> `00a9cab0` | `fd 7b 0d a9` | stp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9cab4"></a> `00a9cab4` | `f6 57 0e a9` | stp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00a9cab8"></a> `00a9cab8` | `f4 4f 0f a9` | stp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9cabc"></a> `00a9cabc` | `fd 43 03 91` | add x29,sp,#0xd0 | `FALL_THROUGH`
<a id="insn-00a9cac0"></a> `00a9cac0` | `55 d0 3b d5` | mrs x21,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00a9cac4"></a> `00a9cac4` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9cac8"></a> `00a9cac8` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9cacc"></a> `00a9cacc` | `33 00 40 f9` | ldr x19,[x1] | `FALL_THROUGH`
<a id="insn-00a9cad0"></a> `00a9cad0` | `54 00 40 b9` | ldr w20,[x2] | `FALL_THROUGH`
<a id="insn-00a9cad4"></a> `00a9cad4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cad8"></a> `00a9cad8` | `c6 77 f8 97` | bl 0x008ba9f0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cadc"></a> `00a9cadc` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cae0"></a> `00a9cae0` | `da b8 fe 97` | bl 0x00a4ae48 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cae4"></a> `00a9cae4` | `9f 0a 00 71` | cmp w20,#0x2 | `FALL_THROUGH`
<a id="insn-00a9cae8"></a> `00a9cae8` | `a1 03 00 54` | b.ne 0x00a9cb5c | `CONDITIONAL_JUMP`
<a id="insn-00a9caec"></a> `00a9caec` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00a9caf0"></a> `00a9caf0` | `b1 e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9caf4"></a> `00a9caf4` | `88 95 9c 52` | mov w8,#0xe4ac | `FALL_THROUGH`
<a id="insn-00a9caf8"></a> `00a9caf8` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cafc"></a> `00a9cafc` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cb00"></a> `00a9cb00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00a9cb04"></a> `00a9cb04` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00a9cb08"></a> `00a9cb08` | `08 a5 88 1a` | cinc w8,w8,lt | `FALL_THROUGH`
<a id="insn-00a9cb0c"></a> `00a9cb0c` | `08 7d 01 13` | asr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cb10"></a> `00a9cb10` | `09 01 00 12` | and w9,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cb14"></a> `00a9cb14` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00a9cb18"></a> `00a9cb18` | `28 a5 89 5a` | cneg w8,w9,lt | `FALL_THROUGH`
<a id="insn-00a9cb1c"></a> `00a9cb1c` | `01 11 00 11` | add w1,w8,#0x4 | `FALL_THROUGH`
<a id="insn-00a9cb20"></a> `00a9cb20` | `7c b9 fe 97` | bl 0x00a4b110 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb24"></a> `00a9cb24` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cb28"></a> `00a9cb28` | `b2 77 f8 97` | bl 0x008ba9f0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb2c"></a> `00a9cb2c` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cb30"></a> `00a9cb30` | `c6 b8 fe 97` | bl 0x00a4ae48 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb34"></a> `00a9cb34` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9cb38"></a> `00a9cb38` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9cb3c"></a> `00a9cb3c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9cb40"></a> `00a9cb40` | `e1 2d 00 54` | b.ne 0x00a9d0fc | `CONDITIONAL_JUMP`
<a id="insn-00a9cb44"></a> `00a9cb44` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cb48"></a> `00a9cb48` | `f4 4f 4f a9` | ldp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9cb4c"></a> `00a9cb4c` | `f6 57 4e a9` | ldp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00a9cb50"></a> `00a9cb50` | `fd 7b 4d a9` | ldp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9cb54"></a> `00a9cb54` | `ff 03 04 91` | add sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00a9cb58"></a> `00a9cb58` | `b6 b8 fe 17` | b 0x00a4ae30 | `CALL_TERMINATOR`
<a id="insn-00a9cb5c"></a> `00a9cb5c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-00a9cb60"></a> `00a9cb60` | `b4 b8 fe 97` | bl 0x00a4ae30 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb64"></a> `00a9cb64` | `9f 12 00 71` | cmp w20,#0x4 | `FALL_THROUGH`
<a id="insn-00a9cb68"></a> `00a9cb68` | `e0 02 00 54` | b.eq 0x00a9cbc4 | `CONDITIONAL_JUMP`
<a id="insn-00a9cb6c"></a> `00a9cb6c` | `9f 0e 00 71` | cmp w20,#0x3 | `FALL_THROUGH`
<a id="insn-00a9cb70"></a> `00a9cb70` | `20 01 00 54` | b.eq 0x00a9cb94 | `CONDITIONAL_JUMP`
<a id="insn-00a9cb74"></a> `00a9cb74` | `d4 24 00 35` | cbnz w20,0x00a9d00c | `CONDITIONAL_JUMP`
<a id="insn-00a9cb78"></a> `00a9cb78` | `c7 81 e7 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb7c"></a> `00a9cb7c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9cb80"></a> `00a9cb80` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9cb84"></a> `00a9cb84` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9cb88"></a> `00a9cb88` | `a1 2b 00 54` | b.ne 0x00a9d0fc | `CONDITIONAL_JUMP`
<a id="insn-00a9cb8c"></a> `00a9cb8c` | `41 01 80 52` | mov w1,#0xa | `FALL_THROUGH`
<a id="insn-00a9cb90"></a> `00a9cb90` | `07 00 00 14` | b 0x00a9cbac | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cb94"></a> `00a9cb94` | `c0 81 e7 97` | bl 0x0047d294 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cb98"></a> `00a9cb98` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9cb9c"></a> `00a9cb9c` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9cba0"></a> `00a9cba0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9cba4"></a> `00a9cba4` | `c1 2a 00 54` | b.ne 0x00a9d0fc | `CONDITIONAL_JUMP`
<a id="insn-00a9cba8"></a> `00a9cba8` | `61 01 80 52` | mov w1,#0xb | `FALL_THROUGH`
<a id="insn-00a9cbac"></a> `00a9cbac` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00a9cbb0"></a> `00a9cbb0` | `f4 4f 4f a9` | ldp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9cbb4"></a> `00a9cbb4` | `f6 57 4e a9` | ldp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00a9cbb8"></a> `00a9cbb8` | `fd 7b 4d a9` | ldp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9cbbc"></a> `00a9cbbc` | `ff 03 04 91` | add sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00a9cbc0"></a> `00a9cbc0` | `ed 89 e7 17` | b 0x0047f374 | `CALL_TERMINATOR`
<a id="insn-00a9cbc4"></a> `00a9cbc4` | `7c e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cbc8"></a> `00a9cbc8` | `88 d0 9b 52` | mov w8,#0xde84 | `FALL_THROUGH`
<a id="insn-00a9cbcc"></a> `00a9cbcc` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cbd0"></a> `00a9cbd0` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cbd4"></a> `00a9cbd4` | `78 e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cbd8"></a> `00a9cbd8` | `08 b3 98 52` | mov w8,#0xc598 | `FALL_THROUGH`
<a id="insn-00a9cbdc"></a> `00a9cbdc` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cbe0"></a> `00a9cbe0` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cbe4"></a> `00a9cbe4` | `74 e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cbe8"></a> `00a9cbe8` | `48 2d 92 52` | mov w8,#0x916a | `FALL_THROUGH`
<a id="insn-00a9cbec"></a> `00a9cbec` | `e8 08 a0 72` | movk w8,#0x47, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cbf0"></a> `00a9cbf0` | `08 68 68 38` | ldrb w8,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00a9cbf4"></a> `00a9cbf4` | `48 01 00 34` | cbz w8,0x00a9cc1c | `CONDITIONAL_JUMP`
<a id="insn-00a9cbf8"></a> `00a9cbf8` | `a8 c9 e7 97` | bl 0x0048f298 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cbfc"></a> `00a9cbfc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a9cc00"></a> `00a9cc00` | `6d e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc04"></a> `00a9cc04` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cc08"></a> `00a9cc08` | `a2 37 f3 97` | bl 0x0076aa90 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc0c"></a> `00a9cc0c` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9cc10"></a> `00a9cc10` | `08 04 00 37` | tbnz w8,#0x0,0x00a9cc90 | `CONDITIONAL_JUMP`
<a id="insn-00a9cc14"></a> `00a9cc14` | `14 fd 41 d3` | lsr x20,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cc18"></a> `00a9cc18` | `20 00 00 14` | b 0x00a9cc98 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cc1c"></a> `00a9cc1c` | `66 e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc20"></a> `00a9cc20` | `08 30 40 91` | add x8,x0,#0xc, LSL #12 | `FALL_THROUGH`
<a id="insn-00a9cc24"></a> `00a9cc24` | `09 f9 71 39` | ldrb w9,[x8, #0xc7e] | `FALL_THROUGH`
<a id="insn-00a9cc28"></a> `00a9cc28` | `0a 99 72 39` | ldrb w10,[x8, #0xca6] | `FALL_THROUGH`
<a id="insn-00a9cc2c"></a> `00a9cc2c` | `0b 9d 72 39` | ldrb w11,[x8, #0xca7] | `FALL_THROUGH`
<a id="insn-00a9cc30"></a> `00a9cc30` | `0c f5 71 39` | ldrb w12,[x8, #0xc7d] | `FALL_THROUGH`
<a id="insn-00a9cc34"></a> `00a9cc34` | `49 01 09 4a` | eor w9,w10,w9 | `FALL_THROUGH`
<a id="insn-00a9cc38"></a> `00a9cc38` | `0a fd 71 39` | ldrb w10,[x8, #0xc7f] | `FALL_THROUGH`
<a id="insn-00a9cc3c"></a> `00a9cc3c` | `29 3d 10 53` | lsl w9,w9,#0x10 | `FALL_THROUGH`
<a id="insn-00a9cc40"></a> `00a9cc40` | `6a 01 0a 4a` | eor w10,w11,w10 | `FALL_THROUGH`
<a id="insn-00a9cc44"></a> `00a9cc44` | `0b 95 72 39` | ldrb w11,[x8, #0xca5] | `FALL_THROUGH`
<a id="insn-00a9cc48"></a> `00a9cc48` | `29 61 0a 2a` | orr w9,w9,w10, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00a9cc4c"></a> `00a9cc4c` | `0a f1 71 39` | ldrb w10,[x8, #0xc7c] | `FALL_THROUGH`
<a id="insn-00a9cc50"></a> `00a9cc50` | `08 91 72 39` | ldrb w8,[x8, #0xca4] | `FALL_THROUGH`
<a id="insn-00a9cc54"></a> `00a9cc54` | `6b 01 0c 4a` | eor w11,w11,w12 | `FALL_THROUGH`
<a id="insn-00a9cc58"></a> `00a9cc58` | `29 21 0b 2a` | orr w9,w9,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00a9cc5c"></a> `00a9cc5c` | `08 01 0a 4a` | eor w8,w8,w10 | `FALL_THROUGH`
<a id="insn-00a9cc60"></a> `00a9cc60` | `33 01 08 2a` | orr w19,w9,w8 | `FALL_THROUGH`
<a id="insn-00a9cc64"></a> `00a9cc64` | `54 e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc68"></a> `00a9cc68` | `08 70 4d 91` | add x8,x0,#0x35c, LSL #12 | `FALL_THROUGH`
<a id="insn-00a9cc6c"></a> `00a9cc6c` | `7f 1e 00 71` | cmp w19,#0x7 | `FALL_THROUGH`
<a id="insn-00a9cc70"></a> `00a9cc70` | `08 95 3c 91` | add x8,x8,#0xf25 | `FALL_THROUGH`
<a id="insn-00a9cc74"></a> `00a9cc74` | `ab 16 00 54` | b.lt 0x00a9cf48 | `CONDITIONAL_JUMP`
<a id="insn-00a9cc78"></a> `00a9cc78` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cc7c"></a> `00a9cc7c` | `09 01 00 39` | strb w9,[x8] | `FALL_THROUGH`
<a id="insn-00a9cc80"></a> `00a9cc80` | `4d e0 f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc84"></a> `00a9cc84` | `88 97 9c 52` | mov w8,#0xe4bc | `FALL_THROUGH`
<a id="insn-00a9cc88"></a> `00a9cc88` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cc8c"></a> `00a9cc8c` | `df 00 00 14` | b 0x00a9d008 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cc90"></a> `00a9cc90` | `b4 83 7c a9` | ldp x20,x0,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-00a9cc94"></a> `00a9cc94` | `9b ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cc98"></a> `00a9cc98` | `9f 02 00 f1` | cmp x20,#0x0 | `FALL_THROUGH`
<a id="insn-00a9cc9c"></a> `00a9cc9c` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-00a9cca0"></a> `00a9cca0` | `e9 01 80 52` | mov w9,#0xf | `FALL_THROUGH`
<a id="insn-00a9cca4"></a> `00a9cca4` | `22 01 88 9a` | csel x2,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00a9cca8"></a> `00a9cca8` | `e8 c0 ff b0` | adrp x8,0x2b9000 | `FALL_THROUGH`
<a id="insn-00a9ccac"></a> `00a9ccac` | `08 6d 14 91` | add x8,x8,#0x51b | `FALL_THROUGH`
<a id="insn-00a9ccb0"></a> `00a9ccb0` | `49 78 1f 53` | lsl w9,w2,#0x1 | `FALL_THROUGH`
<a id="insn-00a9ccb4"></a> `00a9ccb4` | `aa c0 ff f0` | adrp x10,0x2b3000 | `FALL_THROUGH`
<a id="insn-00a9ccb8"></a> `00a9ccb8` | `4a 6d 37 91` | add x10,x10,#0xddb | `FALL_THROUGH`
<a id="insn-00a9ccbc"></a> `00a9ccbc` | `f4 e3 00 91` | add x20,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00a9ccc0"></a> `00a9ccc0` | `41 01 88 9a` | csel x1,x10,x8,eq | `FALL_THROUGH`
<a id="insn-00a9ccc4"></a> `00a9ccc4` | `28 01 80 52` | mov w8,#0x9 | `FALL_THROUGH`
<a id="insn-00a9ccc8"></a> `00a9ccc8` | `e9 e3 00 39` | strb w9,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00a9cccc"></a> `00a9cccc` | `09 02 80 52` | mov w9,#0x10 | `FALL_THROUGH`
<a id="insn-00a9ccd0"></a> `00a9ccd0` | `80 02 40 b2` | orr x0,x20,#0x1 | `FALL_THROUGH`
<a id="insn-00a9ccd4"></a> `00a9ccd4` | `36 01 88 9a` | csel x22,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00a9ccd8"></a> `00a9ccd8` | `de ff 06 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ccdc"></a> `00a9ccdc` | `9f 6a 36 38` | strb wzr,[x20, x22, LSL ] | `FALL_THROUGH`
<a id="insn-00a9cce0"></a> `00a9cce0` | `e8 43 01 91` | add x8,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00a9cce4"></a> `00a9cce4` | `e0 e3 00 91` | add x0,sp,#0x38 | `FALL_THROUGH`
<a id="insn-00a9cce8"></a> `00a9cce8` | `c3 c9 e7 97` | bl 0x0048f3f4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ccec"></a> `00a9ccec` | `89 cb 8d 52` | mov w9,#0x6e5c | `FALL_THROUGH`
<a id="insn-00a9ccf0"></a> `00a9ccf0` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00a9ccf4"></a> `00a9ccf4` | `ff 8f 00 39` | strb wzr,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00a9ccf8"></a> `00a9ccf8` | `e9 13 02 78` | sturh w9,[sp, #0x21] | `FALL_THROUGH`
<a id="insn-00a9ccfc"></a> `00a9ccfc` | `e9 43 41 39` | ldrb w9,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9cd00"></a> `00a9cd00` | `e8 83 00 39` | strb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a9cd04"></a> `00a9cd04` | `48 40 81 52` | mov w8,#0xa02 | `FALL_THROUGH`
<a id="insn-00a9cd08"></a> `00a9cd08` | `e8 13 00 79` | strh w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a9cd0c"></a> `00a9cd0c` | `ff 2b 00 39` | strb wzr,[sp, #0xa] | `FALL_THROUGH`
<a id="insn-00a9cd10"></a> `00a9cd10` | `c9 00 00 37` | tbnz w9,#0x0,0x00a9cd28 | `CONDITIONAL_JUMP`
<a id="insn-00a9cd14"></a> `00a9cd14` | `e0 17 c0 3d` | ldr q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9cd18"></a> `00a9cd18` | `e8 33 40 f9` | ldr x8,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00a9cd1c"></a> `00a9cd1c` | `a0 03 9c 3c` | stur q0,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9cd20"></a> `00a9cd20` | `a8 03 1d f8` | stur x8,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-00a9cd24"></a> `00a9cd24` | `04 00 00 14` | b 0x00a9cd34 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cd28"></a> `00a9cd28` | `e2 87 45 a9` | ldp x2,x1,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00a9cd2c"></a> `00a9cd2c` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cd30"></a> `00a9cd30` | `e4 84 e6 97` | bl 0x0043e0c0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cd34"></a> `00a9cd34` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cd38"></a> `00a9cd38` | `e1 83 00 91` | add x1,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00a9cd3c"></a> `00a9cd3c` | `e2 23 00 91` | add x2,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00a9cd40"></a> `00a9cd40` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00a9cd44"></a> `00a9cd44` | `e5 a0 e6 97` | bl 0x004450d8 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cd48"></a> `00a9cd48` | `08 00 40 39` | ldrb w8,[x0] | `FALL_THROUGH`
<a id="insn-00a9cd4c"></a> `00a9cd4c` | `c8 00 00 37` | tbnz w8,#0x0,0x00a9cd64 | `CONDITIONAL_JUMP`
<a id="insn-00a9cd50"></a> `00a9cd50` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00a9cd54"></a> `00a9cd54` | `00 00 c0 3d` | ldr q0,[x0] | `FALL_THROUGH`
<a id="insn-00a9cd58"></a> `00a9cd58` | `a8 03 1b f8` | stur x8,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00a9cd5c"></a> `00a9cd5c` | `a0 03 9a 3c` | stur q0,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00a9cd60"></a> `00a9cd60` | `04 00 00 14` | b 0x00a9cd70 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cd64"></a> `00a9cd64` | `02 84 40 a9` | ldp x2,x1,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00a9cd68"></a> `00a9cd68` | `a0 83 01 d1` | sub x0,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00a9cd6c"></a> `00a9cd6c` | `d5 84 e6 97` | bl 0x0043e0c0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cd70"></a> `00a9cd70` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9cd74"></a> `00a9cd74` | `68 00 00 36` | tbz w8,#0x0,0x00a9cd80 | `CONDITIONAL_JUMP`
<a id="insn-00a9cd78"></a> `00a9cd78` | `a0 03 5d f8` | ldur x0,[x29, #-0x30] | `FALL_THROUGH`
<a id="insn-00a9cd7c"></a> `00a9cd7c` | `61 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cd80"></a> `00a9cd80` | `a1 83 01 d1` | sub x1,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00a9cd84"></a> `00a9cd84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cd88"></a> `00a9cd88` | `d0 e1 e7 97` | bl 0x004954c8 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cd8c"></a> `00a9cd8c` | `a8 03 5a 38` | ldurb w8,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00a9cd90"></a> `00a9cd90` | `48 02 00 37` | tbnz w8,#0x0,0x00a9cdd8 | `CONDITIONAL_JUMP`
<a id="insn-00a9cd94"></a> `00a9cd94` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a9cd98"></a> `00a9cd98` | `88 02 00 37` | tbnz w8,#0x0,0x00a9cde8 | `CONDITIONAL_JUMP`
<a id="insn-00a9cd9c"></a> `00a9cd9c` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a9cda0"></a> `00a9cda0` | `c8 02 00 37` | tbnz w8,#0x0,0x00a9cdf8 | `CONDITIONAL_JUMP`
<a id="insn-00a9cda4"></a> `00a9cda4` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9cda8"></a> `00a9cda8` | `08 03 00 37` | tbnz w8,#0x0,0x00a9ce08 | `CONDITIONAL_JUMP`
<a id="insn-00a9cdac"></a> `00a9cdac` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00a9cdb0"></a> `00a9cdb0` | `68 00 00 36` | tbz w8,#0x0,0x00a9cdbc | `CONDITIONAL_JUMP`
<a id="insn-00a9cdb4"></a> `00a9cdb4` | `e0 27 40 f9` | ldr x0,[sp, #0x48] | `FALL_THROUGH`
<a id="insn-00a9cdb8"></a> `00a9cdb8` | `52 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cdbc"></a> `00a9cdbc` | `fe df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cdc0"></a> `00a9cdc0` | `a8 03 01 d1` | sub x8,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cdc4"></a> `00a9cdc4` | `33 37 f3 97` | bl 0x0076aa90 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cdc8"></a> `00a9cdc8` | `a8 03 5c 38` | ldurb w8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9cdcc"></a> `00a9cdcc` | `88 02 00 37` | tbnz w8,#0x0,0x00a9ce1c | `CONDITIONAL_JUMP`
<a id="insn-00a9cdd0"></a> `00a9cdd0` | `16 fd 41 d3` | lsr x22,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cdd4"></a> `00a9cdd4` | `14 00 00 14` | b 0x00a9ce24 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cdd8"></a> `00a9cdd8` | `a0 03 5b f8` | ldur x0,[x29, #-0x50] | `FALL_THROUGH`
<a id="insn-00a9cddc"></a> `00a9cddc` | `49 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cde0"></a> `00a9cde0` | `e8 23 40 39` | ldrb w8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00a9cde4"></a> `00a9cde4` | `c8 fd 07 36` | tbz w8,#0x0,0x00a9cd9c | `CONDITIONAL_JUMP`
<a id="insn-00a9cde8"></a> `00a9cde8` | `e0 0f 40 f9` | ldr x0,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00a9cdec"></a> `00a9cdec` | `45 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cdf0"></a> `00a9cdf0` | `e8 83 40 39` | ldrb w8,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00a9cdf4"></a> `00a9cdf4` | `88 fd 07 36` | tbz w8,#0x0,0x00a9cda4 | `CONDITIONAL_JUMP`
<a id="insn-00a9cdf8"></a> `00a9cdf8` | `e0 1b 40 f9` | ldr x0,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00a9cdfc"></a> `00a9cdfc` | `41 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce00"></a> `00a9ce00` | `e8 43 41 39` | ldrb w8,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9ce04"></a> `00a9ce04` | `48 fd 07 36` | tbz w8,#0x0,0x00a9cdac | `CONDITIONAL_JUMP`
<a id="insn-00a9ce08"></a> `00a9ce08` | `e0 33 40 f9` | ldr x0,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00a9ce0c"></a> `00a9ce0c` | `3d ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce10"></a> `00a9ce10` | `e8 e3 40 39` | ldrb w8,[sp, #0x38] | `FALL_THROUGH`
<a id="insn-00a9ce14"></a> `00a9ce14` | `08 fd 07 37` | tbnz w8,#0x0,0x00a9cdb4 | `CONDITIONAL_JUMP`
<a id="insn-00a9ce18"></a> `00a9ce18` | `e9 ff ff 17` | b 0x00a9cdbc | `UNCONDITIONAL_JUMP`
<a id="insn-00a9ce1c"></a> `00a9ce1c` | `b6 83 7c a9` | ldp x22,x0,[x29, #-0x38] | `FALL_THROUGH`
<a id="insn-00a9ce20"></a> `00a9ce20` | `38 ff 06 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce24"></a> `00a9ce24` | `e4 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce28"></a> `00a9ce28` | `14 ed 8a 52` | mov w20,#0x5768 | `FALL_THROUGH`
<a id="insn-00a9ce2c"></a> `00a9ce2c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a9ce30"></a> `00a9ce30` | `e8 43 01 91` | add x8,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00a9ce34"></a> `00a9ce34` | `94 07 a0 72` | movk w20,#0x3c, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9ce38"></a> `00a9ce38` | `f6 01 00 b4` | cbz x22,0x00a9ce74 | `CONDITIONAL_JUMP`
<a id="insn-00a9ce3c"></a> `00a9ce3c` | `f0 17 eb 97` | bl 0x00562dfc | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce40"></a> `00a9ce40` | `e0 17 c0 3d` | ldr q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9ce44"></a> `00a9ce44` | `a8 0f 00 b0` | adrp x8,0xc91000 | `FALL_THROUGH`
<a id="insn-00a9ce48"></a> `00a9ce48` | `08 61 14 91` | add x8,x8,#0x518 | `FALL_THROUGH`
<a id="insn-00a9ce4c"></a> `00a9ce4c` | `b6 03 01 d1` | sub x22,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9ce50"></a> `00a9ce50` | `ff 7f 05 a9` | stp xzr,xzr,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9ce54"></a> `00a9ce54` | `a0 03 9a 3c` | stur q0,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00a9ce58"></a> `00a9ce58` | `a8 03 1c f8` | stur x8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9ce5c"></a> `00a9ce5c` | `b6 03 1e f8` | stur x22,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00a9ce60"></a> `00a9ce60` | `60 02 14 8b` | add x0,x19,x20 | `FALL_THROUGH`
<a id="insn-00a9ce64"></a> `00a9ce64` | `a1 83 01 d1` | sub x1,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00a9ce68"></a> `00a9ce68` | `a2 03 01 d1` | sub x2,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9ce6c"></a> `00a9ce6c` | `77 9e f7 97` | bl 0x00884848 | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce70"></a> `00a9ce70` | `0e 00 00 14` | b 0x00a9cea8 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9ce74"></a> `00a9ce74` | `e2 17 eb 97` | bl 0x00562dfc | `UNCONDITIONAL_CALL`
<a id="insn-00a9ce78"></a> `00a9ce78` | `e0 17 c0 3d` | ldr q0,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9ce7c"></a> `00a9ce7c` | `a8 0f 00 b0` | adrp x8,0xc91000 | `FALL_THROUGH`
<a id="insn-00a9ce80"></a> `00a9ce80` | `08 61 16 91` | add x8,x8,#0x598 | `FALL_THROUGH`
<a id="insn-00a9ce84"></a> `00a9ce84` | `b6 03 01 d1` | sub x22,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9ce88"></a> `00a9ce88` | `ff 7f 05 a9` | stp xzr,xzr,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00a9ce8c"></a> `00a9ce8c` | `a0 03 9a 3c` | stur q0,[x29, #-0x60] | `FALL_THROUGH`
<a id="insn-00a9ce90"></a> `00a9ce90` | `a8 03 1c f8` | stur x8,[x29, #-0x40] | `FALL_THROUGH`
<a id="insn-00a9ce94"></a> `00a9ce94` | `b6 03 1e f8` | stur x22,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00a9ce98"></a> `00a9ce98` | `60 02 14 8b` | add x0,x19,x20 | `FALL_THROUGH`
<a id="insn-00a9ce9c"></a> `00a9ce9c` | `a1 83 01 d1` | sub x1,x29,#0x60 | `FALL_THROUGH`
<a id="insn-00a9cea0"></a> `00a9cea0` | `a2 03 01 d1` | sub x2,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cea4"></a> `00a9cea4` | `d6 9c f7 97` | bl 0x008841fc | `UNCONDITIONAL_CALL`
<a id="insn-00a9cea8"></a> `00a9cea8` | `a0 03 5e f8` | ldur x0,[x29, #-0x20] | `FALL_THROUGH`
<a id="insn-00a9ceac"></a> `00a9ceac` | `1f 00 16 eb` | cmp x0,x22 | `FALL_THROUGH`
<a id="insn-00a9ceb0"></a> `00a9ceb0` | `80 00 00 54` | b.eq 0x00a9cec0 | `CONDITIONAL_JUMP`
<a id="insn-00a9ceb4"></a> `00a9ceb4` | `00 01 00 b4` | cbz x0,0x00a9ced4 | `CONDITIONAL_JUMP`
<a id="insn-00a9ceb8"></a> `00a9ceb8` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00a9cebc"></a> `00a9cebc` | `03 00 00 14` | b 0x00a9cec8 | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cec0"></a> `00a9cec0` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00a9cec4"></a> `00a9cec4` | `a0 03 01 d1` | sub x0,x29,#0x40 | `FALL_THROUGH`
<a id="insn-00a9cec8"></a> `00a9cec8` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00a9cecc"></a> `00a9cecc` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9ced0"></a> `00a9ced0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a9ced4"></a> `00a9ced4` | `b3 83 5a f8` | ldur x19,[x29, #-0x58] | `FALL_THROUGH`
<a id="insn-00a9ced8"></a> `00a9ced8` | `73 01 00 b4` | cbz x19,0x00a9cf04 | `CONDITIONAL_JUMP`
<a id="insn-00a9cedc"></a> `00a9cedc` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9cee0"></a> `00a9cee0` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a9cee4"></a> `00a9cee4` | `9b ee 06 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cee8"></a> `00a9cee8` | `e0 00 00 b5` | cbnz x0,0x00a9cf04 | `CONDITIONAL_JUMP`
<a id="insn-00a9ceec"></a> `00a9ceec` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00a9cef0"></a> `00a9cef0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cef4"></a> `00a9cef4` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a9cef8"></a> `00a9cef8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a9cefc"></a> `00a9cefc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cf00"></a> `00a9cf00` | `f4 fe 06 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf04"></a> `00a9cf04` | `f3 2f 40 f9` | ldr x19,[sp, #0x58] | `FALL_THROUGH`
<a id="insn-00a9cf08"></a> `00a9cf08` | `73 01 00 b4` | cbz x19,0x00a9cf34 | `CONDITIONAL_JUMP`
<a id="insn-00a9cf0c"></a> `00a9cf0c` | `61 22 00 91` | add x1,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00a9cf10"></a> `00a9cf10` | `00 00 80 92` | mov x0,#-0x1 | `FALL_THROUGH`
<a id="insn-00a9cf14"></a> `00a9cf14` | `8f ee 06 94` | bl 0x00c58950 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf18"></a> `00a9cf18` | `e0 00 00 b5` | cbnz x0,0x00a9cf34 | `CONDITIONAL_JUMP`
<a id="insn-00a9cf1c"></a> `00a9cf1c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00a9cf20"></a> `00a9cf20` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cf24"></a> `00a9cf24` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00a9cf28"></a> `00a9cf28` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a9cf2c"></a> `00a9cf2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a9cf30"></a> `00a9cf30` | `e8 fe 06 94` | bl 0x00c5cad0 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf34"></a> `00a9cf34` | `a0 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf38"></a> `00a9cf38` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00a9cf3c"></a> `00a9cf3c` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00a9cf40"></a> `00a9cf40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00a9cf44"></a> `00a9cf44` | `32 00 00 14` | b 0x00a9d00c | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cf48"></a> `00a9cf48` | `08 7d 3d 91` | add x8,x8,#0xf5f | `FALL_THROUGH`
<a id="insn-00a9cf4c"></a> `00a9cf4c` | `08 01 40 b9` | ldr w8,[x8] | `FALL_THROUGH`
<a id="insn-00a9cf50"></a> `00a9cf50` | `1f 0d 00 71` | cmp w8,#0x3 | `FALL_THROUGH`
<a id="insn-00a9cf54"></a> `00a9cf54` | `e0 00 00 54` | b.eq 0x00a9cf70 | `CONDITIONAL_JUMP`
<a id="insn-00a9cf58"></a> `00a9cf58` | `97 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf5c"></a> `00a9cf5c` | `88 d0 9b 52` | mov w8,#0xde84 | `FALL_THROUGH`
<a id="insn-00a9cf60"></a> `00a9cf60` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cf64"></a> `00a9cf64` | `08 68 68 b8` | ldr w8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cf68"></a> `00a9cf68` | `1f 9d 0f 71` | cmp w8,#0x3e7 | `FALL_THROUGH`
<a id="insn-00a9cf6c"></a> `00a9cf6c` | `61 00 00 54` | b.ne 0x00a9cf78 | `CONDITIONAL_JUMP`
<a id="insn-00a9cf70"></a> `00a9cf70` | `f3 03 1f 2a` | mov w19,wzr | `FALL_THROUGH`
<a id="insn-00a9cf74"></a> `00a9cf74` | `0a 00 00 14` | b 0x00a9cf9c | `UNCONDITIONAL_JUMP`
<a id="insn-00a9cf78"></a> `00a9cf78` | `8f df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf7c"></a> `00a9cf7c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a9cf80"></a> `00a9cf80` | `8d df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cf84"></a> `00a9cf84` | `88 d0 9b 52` | mov w8,#0xde84 | `FALL_THROUGH`
<a id="insn-00a9cf88"></a> `00a9cf88` | `89 8a 99 52` | mov w9,#0xcc54 | `FALL_THROUGH`
<a id="insn-00a9cf8c"></a> `00a9cf8c` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cf90"></a> `00a9cf90` | `08 68 a8 b8` | ldrsw x8,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cf94"></a> `00a9cf94` | `68 0a 08 8b` | add x8,x19,x8, LSL #0x2 | `FALL_THROUGH`
<a id="insn-00a9cf98"></a> `00a9cf98` | `13 69 69 b8` | ldr w19,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cf9c"></a> `00a9cf9c` | `86 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cfa0"></a> `00a9cfa0` | `08 70 97 52` | mov w8,#0xbb80 | `FALL_THROUGH`
<a id="insn-00a9cfa4"></a> `00a9cfa4` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cfa8"></a> `00a9cfa8` | `13 68 28 b8` | str w19,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cfac"></a> `00a9cfac` | `82 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cfb0"></a> `00a9cfb0` | `08 ac 98 52` | mov w8,#0xc560 | `FALL_THROUGH`
<a id="insn-00a9cfb4"></a> `00a9cfb4` | `29 00 80 52` | mov w9,#0x1 | `FALL_THROUGH`
<a id="insn-00a9cfb8"></a> `00a9cfb8` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cfbc"></a> `00a9cfbc` | `09 68 28 38` | strb w9,[x0, x8, LSL ] | `FALL_THROUGH`
<a id="insn-00a9cfc0"></a> `00a9cfc0` | `7d df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cfc4"></a> `00a9cfc4` | `08 ad 98 52` | mov w8,#0xc568 | `FALL_THROUGH`
<a id="insn-00a9cfc8"></a> `00a9cfc8` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cfcc"></a> `00a9cfcc` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cfd0"></a> `00a9cfd0` | `79 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cfd4"></a> `00a9cfd4` | `88 d0 9b 52` | mov w8,#0xde84 | `FALL_THROUGH`
<a id="insn-00a9cfd8"></a> `00a9cfd8` | `a8 06 a0 72` | movk w8,#0x35, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cfdc"></a> `00a9cfdc` | `13 68 68 b8` | ldr w19,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cfe0"></a> `00a9cfe0` | `75 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cfe4"></a> `00a9cfe4` | `08 c6 98 52` | mov w8,#0xc630 | `FALL_THROUGH`
<a id="insn-00a9cfe8"></a> `00a9cfe8` | `13 68 28 b8` | str w19,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cfec"></a> `00a9cfec` | `72 df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9cff0"></a> `00a9cff0` | `88 62 84 52` | mov w8,#0x2314 | `FALL_THROUGH`
<a id="insn-00a9cff4"></a> `00a9cff4` | `e8 07 a0 72` | movk w8,#0x3f, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9cff8"></a> `00a9cff8` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9cffc"></a> `00a9cffc` | `6e df f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00a9d000"></a> `00a9d000` | `08 63 84 52` | mov w8,#0x2318 | `FALL_THROUGH`
<a id="insn-00a9d004"></a> `00a9d004` | `e8 07 a0 72` | movk w8,#0x3f, LSL #16 | `FALL_THROUGH`
<a id="insn-00a9d008"></a> `00a9d008` | `1f 68 28 b8` | str wzr,[x0, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00a9d00c"></a> `00a9d00c` | `a8 16 40 f9` | ldr x8,[x21, #0x28] | `FALL_THROUGH`
<a id="insn-00a9d010"></a> `00a9d010` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00a9d014"></a> `00a9d014` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00a9d018"></a> `00a9d018` | `21 07 00 54` | b.ne 0x00a9d0fc | `CONDITIONAL_JUMP`
<a id="insn-00a9d01c"></a> `00a9d01c` | `f4 4f 4f a9` | ldp x20,x19,[sp, #0xf0] | `FALL_THROUGH`
<a id="insn-00a9d020"></a> `00a9d020` | `f6 57 4e a9` | ldp x22,x21,[sp, #0xe0] | `FALL_THROUGH`
<a id="insn-00a9d024"></a> `00a9d024` | `fd 7b 4d a9` | ldp x29,x30,[sp, #0xd0] | `FALL_THROUGH`
<a id="insn-00a9d028"></a> `00a9d028` | `ff 03 04 91` | add sp,sp,#0x100 | `FALL_THROUGH`
<a id="insn-00a9d02c"></a> `00a9d02c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00a9d0fc"></a> `00a9d0fc` | `8d fe 06 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a9caac`](#insn-00a9caac) 範囲 `[['00a9caac', '00a9caeb']]`
  - `CONDITIONAL_JUMP` [`00a9cae8`](#insn-00a9cae8) → [`00a9cb5c`](#insn-00a9cb5c)
  - `FALL_THROUGH` [`00a9cae8`](#insn-00a9cae8) → [`00a9caec`](#insn-00a9caec)
- ブロック [`00a9caec`](#insn-00a9caec) 範囲 `[['00a9caec', '00a9cb43']]`
  - `CONDITIONAL_JUMP` [`00a9cb40`](#insn-00a9cb40) → [`00a9d0fc`](#insn-00a9d0fc)
  - `FALL_THROUGH` [`00a9cb40`](#insn-00a9cb40) → [`00a9cb44`](#insn-00a9cb44)
- ブロック [`00a9cb44`](#insn-00a9cb44) 範囲 `[['00a9cb44', '00a9cb5b']]`
- ブロック [`00a9cb5c`](#insn-00a9cb5c) 範囲 `[['00a9cb5c', '00a9cb6b']]`
  - `CONDITIONAL_JUMP` [`00a9cb68`](#insn-00a9cb68) → [`00a9cbc4`](#insn-00a9cbc4)
  - `FALL_THROUGH` [`00a9cb68`](#insn-00a9cb68) → [`00a9cb6c`](#insn-00a9cb6c)
- ブロック [`00a9cb6c`](#insn-00a9cb6c) 範囲 `[['00a9cb6c', '00a9cb73']]`
  - `CONDITIONAL_JUMP` [`00a9cb70`](#insn-00a9cb70) → [`00a9cb94`](#insn-00a9cb94)
  - `FALL_THROUGH` [`00a9cb70`](#insn-00a9cb70) → [`00a9cb74`](#insn-00a9cb74)
- ブロック [`00a9cb74`](#insn-00a9cb74) 範囲 `[['00a9cb74', '00a9cb77']]`
  - `CONDITIONAL_JUMP` [`00a9cb74`](#insn-00a9cb74) → [`00a9d00c`](#insn-00a9d00c)
  - `FALL_THROUGH` [`00a9cb74`](#insn-00a9cb74) → [`00a9cb78`](#insn-00a9cb78)
- ブロック [`00a9cb78`](#insn-00a9cb78) 範囲 `[['00a9cb78', '00a9cb8b']]`
  - `CONDITIONAL_JUMP` [`00a9cb88`](#insn-00a9cb88) → [`00a9d0fc`](#insn-00a9d0fc)
  - `FALL_THROUGH` [`00a9cb88`](#insn-00a9cb88) → [`00a9cb8c`](#insn-00a9cb8c)
- ブロック [`00a9cb8c`](#insn-00a9cb8c) 範囲 `[['00a9cb8c', '00a9cb93']]`
  - `UNCONDITIONAL_JUMP` [`00a9cb90`](#insn-00a9cb90) → [`00a9cbac`](#insn-00a9cbac)
- ブロック [`00a9cb94`](#insn-00a9cb94) 範囲 `[['00a9cb94', '00a9cba7']]`
  - `CONDITIONAL_JUMP` [`00a9cba4`](#insn-00a9cba4) → [`00a9d0fc`](#insn-00a9d0fc)
  - `FALL_THROUGH` [`00a9cba4`](#insn-00a9cba4) → [`00a9cba8`](#insn-00a9cba8)
- ブロック [`00a9cba8`](#insn-00a9cba8) 範囲 `[['00a9cba8', '00a9cbab']]`
  - `FALL_THROUGH` [`00a9cba8`](#insn-00a9cba8) → [`00a9cbac`](#insn-00a9cbac)
- ブロック [`00a9cbac`](#insn-00a9cbac) 範囲 `[['00a9cbac', '00a9cbc3']]`
- ブロック [`00a9cbc4`](#insn-00a9cbc4) 範囲 `[['00a9cbc4', '00a9cbf7']]`
  - `CONDITIONAL_JUMP` [`00a9cbf4`](#insn-00a9cbf4) → [`00a9cc1c`](#insn-00a9cc1c)
  - `FALL_THROUGH` [`00a9cbf4`](#insn-00a9cbf4) → [`00a9cbf8`](#insn-00a9cbf8)
- ブロック [`00a9cbf8`](#insn-00a9cbf8) 範囲 `[['00a9cbf8', '00a9cc13']]`
  - `CONDITIONAL_JUMP` [`00a9cc10`](#insn-00a9cc10) → [`00a9cc90`](#insn-00a9cc90)
  - `FALL_THROUGH` [`00a9cc10`](#insn-00a9cc10) → [`00a9cc14`](#insn-00a9cc14)
- ブロック [`00a9cc14`](#insn-00a9cc14) 範囲 `[['00a9cc14', '00a9cc1b']]`
  - `UNCONDITIONAL_JUMP` [`00a9cc18`](#insn-00a9cc18) → [`00a9cc98`](#insn-00a9cc98)
- ブロック [`00a9cc1c`](#insn-00a9cc1c) 範囲 `[['00a9cc1c', '00a9cc77']]`
  - `CONDITIONAL_JUMP` [`00a9cc74`](#insn-00a9cc74) → [`00a9cf48`](#insn-00a9cf48)
  - `FALL_THROUGH` [`00a9cc74`](#insn-00a9cc74) → [`00a9cc78`](#insn-00a9cc78)
- ブロック [`00a9cc78`](#insn-00a9cc78) 範囲 `[['00a9cc78', '00a9cc8f']]`
  - `UNCONDITIONAL_JUMP` [`00a9cc8c`](#insn-00a9cc8c) → [`00a9d008`](#insn-00a9d008)
- ブロック [`00a9cc90`](#insn-00a9cc90) 範囲 `[['00a9cc90', '00a9cc97']]`
  - `FALL_THROUGH` [`00a9cc94`](#insn-00a9cc94) → [`00a9cc98`](#insn-00a9cc98)
- ブロック [`00a9cc98`](#insn-00a9cc98) 範囲 `[['00a9cc98', '00a9cd13']]`
  - `CONDITIONAL_JUMP` [`00a9cd10`](#insn-00a9cd10) → [`00a9cd28`](#insn-00a9cd28)
  - `FALL_THROUGH` [`00a9cd10`](#insn-00a9cd10) → [`00a9cd14`](#insn-00a9cd14)
- ブロック [`00a9cd14`](#insn-00a9cd14) 範囲 `[['00a9cd14', '00a9cd27']]`
  - `UNCONDITIONAL_JUMP` [`00a9cd24`](#insn-00a9cd24) → [`00a9cd34`](#insn-00a9cd34)
- ブロック [`00a9cd28`](#insn-00a9cd28) 範囲 `[['00a9cd28', '00a9cd33']]`
  - `FALL_THROUGH` [`00a9cd30`](#insn-00a9cd30) → [`00a9cd34`](#insn-00a9cd34)
- ブロック [`00a9cd34`](#insn-00a9cd34) 範囲 `[['00a9cd34', '00a9cd4f']]`
  - `CONDITIONAL_JUMP` [`00a9cd4c`](#insn-00a9cd4c) → [`00a9cd64`](#insn-00a9cd64)
  - `FALL_THROUGH` [`00a9cd4c`](#insn-00a9cd4c) → [`00a9cd50`](#insn-00a9cd50)
- ブロック [`00a9cd50`](#insn-00a9cd50) 範囲 `[['00a9cd50', '00a9cd63']]`
  - `UNCONDITIONAL_JUMP` [`00a9cd60`](#insn-00a9cd60) → [`00a9cd70`](#insn-00a9cd70)
- ブロック [`00a9cd64`](#insn-00a9cd64) 範囲 `[['00a9cd64', '00a9cd6f']]`
  - `FALL_THROUGH` [`00a9cd6c`](#insn-00a9cd6c) → [`00a9cd70`](#insn-00a9cd70)
- ブロック [`00a9cd70`](#insn-00a9cd70) 範囲 `[['00a9cd70', '00a9cd77']]`
  - `CONDITIONAL_JUMP` [`00a9cd74`](#insn-00a9cd74) → [`00a9cd80`](#insn-00a9cd80)
  - `FALL_THROUGH` [`00a9cd74`](#insn-00a9cd74) → [`00a9cd78`](#insn-00a9cd78)
- ブロック [`00a9cd78`](#insn-00a9cd78) 範囲 `[['00a9cd78', '00a9cd7f']]`
  - `FALL_THROUGH` [`00a9cd7c`](#insn-00a9cd7c) → [`00a9cd80`](#insn-00a9cd80)
- ブロック [`00a9cd80`](#insn-00a9cd80) 範囲 `[['00a9cd80', '00a9cd93']]`
  - `CONDITIONAL_JUMP` [`00a9cd90`](#insn-00a9cd90) → [`00a9cdd8`](#insn-00a9cdd8)
  - `FALL_THROUGH` [`00a9cd90`](#insn-00a9cd90) → [`00a9cd94`](#insn-00a9cd94)
- ブロック [`00a9cd94`](#insn-00a9cd94) 範囲 `[['00a9cd94', '00a9cd9b']]`
  - `CONDITIONAL_JUMP` [`00a9cd98`](#insn-00a9cd98) → [`00a9cde8`](#insn-00a9cde8)
  - `FALL_THROUGH` [`00a9cd98`](#insn-00a9cd98) → [`00a9cd9c`](#insn-00a9cd9c)
- ブロック [`00a9cd9c`](#insn-00a9cd9c) 範囲 `[['00a9cd9c', '00a9cda3']]`
  - `CONDITIONAL_JUMP` [`00a9cda0`](#insn-00a9cda0) → [`00a9cdf8`](#insn-00a9cdf8)
  - `FALL_THROUGH` [`00a9cda0`](#insn-00a9cda0) → [`00a9cda4`](#insn-00a9cda4)
- ブロック [`00a9cda4`](#insn-00a9cda4) 範囲 `[['00a9cda4', '00a9cdab']]`
  - `CONDITIONAL_JUMP` [`00a9cda8`](#insn-00a9cda8) → [`00a9ce08`](#insn-00a9ce08)
  - `FALL_THROUGH` [`00a9cda8`](#insn-00a9cda8) → [`00a9cdac`](#insn-00a9cdac)
- ブロック [`00a9cdac`](#insn-00a9cdac) 範囲 `[['00a9cdac', '00a9cdb3']]`
  - `CONDITIONAL_JUMP` [`00a9cdb0`](#insn-00a9cdb0) → [`00a9cdbc`](#insn-00a9cdbc)
  - `FALL_THROUGH` [`00a9cdb0`](#insn-00a9cdb0) → [`00a9cdb4`](#insn-00a9cdb4)
- ブロック [`00a9cdb4`](#insn-00a9cdb4) 範囲 `[['00a9cdb4', '00a9cdbb']]`
  - `FALL_THROUGH` [`00a9cdb8`](#insn-00a9cdb8) → [`00a9cdbc`](#insn-00a9cdbc)
- ブロック [`00a9cdbc`](#insn-00a9cdbc) 範囲 `[['00a9cdbc', '00a9cdcf']]`
  - `CONDITIONAL_JUMP` [`00a9cdcc`](#insn-00a9cdcc) → [`00a9ce1c`](#insn-00a9ce1c)
  - `FALL_THROUGH` [`00a9cdcc`](#insn-00a9cdcc) → [`00a9cdd0`](#insn-00a9cdd0)
- ブロック [`00a9cdd0`](#insn-00a9cdd0) 範囲 `[['00a9cdd0', '00a9cdd7']]`
  - `UNCONDITIONAL_JUMP` [`00a9cdd4`](#insn-00a9cdd4) → [`00a9ce24`](#insn-00a9ce24)
- ブロック [`00a9cdd8`](#insn-00a9cdd8) 範囲 `[['00a9cdd8', '00a9cde7']]`
  - `CONDITIONAL_JUMP` [`00a9cde4`](#insn-00a9cde4) → [`00a9cd9c`](#insn-00a9cd9c)
  - `FALL_THROUGH` [`00a9cde4`](#insn-00a9cde4) → [`00a9cde8`](#insn-00a9cde8)
- ブロック [`00a9cde8`](#insn-00a9cde8) 範囲 `[['00a9cde8', '00a9cdf7']]`
  - `CONDITIONAL_JUMP` [`00a9cdf4`](#insn-00a9cdf4) → [`00a9cda4`](#insn-00a9cda4)
  - `FALL_THROUGH` [`00a9cdf4`](#insn-00a9cdf4) → [`00a9cdf8`](#insn-00a9cdf8)
- ブロック [`00a9cdf8`](#insn-00a9cdf8) 範囲 `[['00a9cdf8', '00a9ce07']]`
  - `CONDITIONAL_JUMP` [`00a9ce04`](#insn-00a9ce04) → [`00a9cdac`](#insn-00a9cdac)
  - `FALL_THROUGH` [`00a9ce04`](#insn-00a9ce04) → [`00a9ce08`](#insn-00a9ce08)
- ブロック [`00a9ce08`](#insn-00a9ce08) 範囲 `[['00a9ce08', '00a9ce17']]`
  - `CONDITIONAL_JUMP` [`00a9ce14`](#insn-00a9ce14) → [`00a9cdb4`](#insn-00a9cdb4)
  - `FALL_THROUGH` [`00a9ce14`](#insn-00a9ce14) → [`00a9ce18`](#insn-00a9ce18)
- ブロック [`00a9ce18`](#insn-00a9ce18) 範囲 `[['00a9ce18', '00a9ce1b']]`
  - `UNCONDITIONAL_JUMP` [`00a9ce18`](#insn-00a9ce18) → [`00a9cdbc`](#insn-00a9cdbc)
- ブロック [`00a9ce1c`](#insn-00a9ce1c) 範囲 `[['00a9ce1c', '00a9ce23']]`
  - `FALL_THROUGH` [`00a9ce20`](#insn-00a9ce20) → [`00a9ce24`](#insn-00a9ce24)
- ブロック [`00a9ce24`](#insn-00a9ce24) 範囲 `[['00a9ce24', '00a9ce3b']]`
  - `CONDITIONAL_JUMP` [`00a9ce38`](#insn-00a9ce38) → [`00a9ce74`](#insn-00a9ce74)
  - `FALL_THROUGH` [`00a9ce38`](#insn-00a9ce38) → [`00a9ce3c`](#insn-00a9ce3c)
- ブロック [`00a9ce3c`](#insn-00a9ce3c) 範囲 `[['00a9ce3c', '00a9ce73']]`
  - `UNCONDITIONAL_JUMP` [`00a9ce70`](#insn-00a9ce70) → [`00a9cea8`](#insn-00a9cea8)
- ブロック [`00a9ce74`](#insn-00a9ce74) 範囲 `[['00a9ce74', '00a9cea7']]`
  - `FALL_THROUGH` [`00a9cea4`](#insn-00a9cea4) → [`00a9cea8`](#insn-00a9cea8)
- ブロック [`00a9cea8`](#insn-00a9cea8) 範囲 `[['00a9cea8', '00a9ceb3']]`
  - `CONDITIONAL_JUMP` [`00a9ceb0`](#insn-00a9ceb0) → [`00a9cec0`](#insn-00a9cec0)
  - `FALL_THROUGH` [`00a9ceb0`](#insn-00a9ceb0) → [`00a9ceb4`](#insn-00a9ceb4)
- ブロック [`00a9ceb4`](#insn-00a9ceb4) 範囲 `[['00a9ceb4', '00a9ceb7']]`
  - `CONDITIONAL_JUMP` [`00a9ceb4`](#insn-00a9ceb4) → [`00a9ced4`](#insn-00a9ced4)
  - `FALL_THROUGH` [`00a9ceb4`](#insn-00a9ceb4) → [`00a9ceb8`](#insn-00a9ceb8)
- ブロック [`00a9ceb8`](#insn-00a9ceb8) 範囲 `[['00a9ceb8', '00a9cebf']]`
  - `UNCONDITIONAL_JUMP` [`00a9cebc`](#insn-00a9cebc) → [`00a9cec8`](#insn-00a9cec8)
- ブロック [`00a9cec0`](#insn-00a9cec0) 範囲 `[['00a9cec0', '00a9cec7']]`
  - `FALL_THROUGH` [`00a9cec4`](#insn-00a9cec4) → [`00a9cec8`](#insn-00a9cec8)
- ブロック [`00a9cec8`](#insn-00a9cec8) 範囲 `[['00a9cec8', '00a9ced3']]`
  - `FALL_THROUGH` [`00a9ced0`](#insn-00a9ced0) → [`00a9ced4`](#insn-00a9ced4)
- ブロック [`00a9ced4`](#insn-00a9ced4) 範囲 `[['00a9ced4', '00a9cedb']]`
  - `CONDITIONAL_JUMP` [`00a9ced8`](#insn-00a9ced8) → [`00a9cf04`](#insn-00a9cf04)
  - `FALL_THROUGH` [`00a9ced8`](#insn-00a9ced8) → [`00a9cedc`](#insn-00a9cedc)
- ブロック [`00a9cedc`](#insn-00a9cedc) 範囲 `[['00a9cedc', '00a9ceeb']]`
  - `CONDITIONAL_JUMP` [`00a9cee8`](#insn-00a9cee8) → [`00a9cf04`](#insn-00a9cf04)
  - `FALL_THROUGH` [`00a9cee8`](#insn-00a9cee8) → [`00a9ceec`](#insn-00a9ceec)
- ブロック [`00a9ceec`](#insn-00a9ceec) 範囲 `[['00a9ceec', '00a9cf03']]`
  - `FALL_THROUGH` [`00a9cf00`](#insn-00a9cf00) → [`00a9cf04`](#insn-00a9cf04)
- ブロック [`00a9cf04`](#insn-00a9cf04) 範囲 `[['00a9cf04', '00a9cf0b']]`
  - `CONDITIONAL_JUMP` [`00a9cf08`](#insn-00a9cf08) → [`00a9cf34`](#insn-00a9cf34)
  - `FALL_THROUGH` [`00a9cf08`](#insn-00a9cf08) → [`00a9cf0c`](#insn-00a9cf0c)
- ブロック [`00a9cf0c`](#insn-00a9cf0c) 範囲 `[['00a9cf0c', '00a9cf1b']]`
  - `CONDITIONAL_JUMP` [`00a9cf18`](#insn-00a9cf18) → [`00a9cf34`](#insn-00a9cf34)
  - `FALL_THROUGH` [`00a9cf18`](#insn-00a9cf18) → [`00a9cf1c`](#insn-00a9cf1c)
- ブロック [`00a9cf1c`](#insn-00a9cf1c) 範囲 `[['00a9cf1c', '00a9cf33']]`
  - `FALL_THROUGH` [`00a9cf30`](#insn-00a9cf30) → [`00a9cf34`](#insn-00a9cf34)
- ブロック [`00a9cf34`](#insn-00a9cf34) 範囲 `[['00a9cf34', '00a9cf47']]`
  - `UNCONDITIONAL_JUMP` [`00a9cf44`](#insn-00a9cf44) → [`00a9d00c`](#insn-00a9d00c)
- ブロック [`00a9cf48`](#insn-00a9cf48) 範囲 `[['00a9cf48', '00a9cf57']]`
  - `CONDITIONAL_JUMP` [`00a9cf54`](#insn-00a9cf54) → [`00a9cf70`](#insn-00a9cf70)
  - `FALL_THROUGH` [`00a9cf54`](#insn-00a9cf54) → [`00a9cf58`](#insn-00a9cf58)
- ブロック [`00a9cf58`](#insn-00a9cf58) 範囲 `[['00a9cf58', '00a9cf6f']]`
  - `CONDITIONAL_JUMP` [`00a9cf6c`](#insn-00a9cf6c) → [`00a9cf78`](#insn-00a9cf78)
  - `FALL_THROUGH` [`00a9cf6c`](#insn-00a9cf6c) → [`00a9cf70`](#insn-00a9cf70)
- ブロック [`00a9cf70`](#insn-00a9cf70) 範囲 `[['00a9cf70', '00a9cf77']]`
  - `UNCONDITIONAL_JUMP` [`00a9cf74`](#insn-00a9cf74) → [`00a9cf9c`](#insn-00a9cf9c)
- ブロック [`00a9cf78`](#insn-00a9cf78) 範囲 `[['00a9cf78', '00a9cf9b']]`
  - `FALL_THROUGH` [`00a9cf98`](#insn-00a9cf98) → [`00a9cf9c`](#insn-00a9cf9c)
- ブロック [`00a9cf9c`](#insn-00a9cf9c) 範囲 `[['00a9cf9c', '00a9d007']]`
  - `FALL_THROUGH` [`00a9d004`](#insn-00a9d004) → [`00a9d008`](#insn-00a9d008)
- ブロック [`00a9d008`](#insn-00a9d008) 範囲 `[['00a9d008', '00a9d00b']]`
  - `FALL_THROUGH` [`00a9d008`](#insn-00a9d008) → [`00a9d00c`](#insn-00a9d00c)
- ブロック [`00a9d00c`](#insn-00a9d00c) 範囲 `[['00a9d00c', '00a9d01b']]`
  - `CONDITIONAL_JUMP` [`00a9d018`](#insn-00a9d018) → [`00a9d0fc`](#insn-00a9d0fc)
  - `FALL_THROUGH` [`00a9d018`](#insn-00a9d018) → [`00a9d01c`](#insn-00a9d01c)
- ブロック [`00a9d01c`](#insn-00a9d01c) 範囲 `[['00a9d01c', '00a9d02f']]`
- ブロック [`00a9d0fc`](#insn-00a9d0fc) 範囲 `[['00a9d0fc', '00a9d0ff']]`

## 命令位置別の参照

- [`00a9cab0`](#insn-00a9cab0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cab4`](#insn-00a9cab4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cab8`](#insn-00a9cab8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cac8`](#insn-00a9cac8) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cad8`](#insn-00a9cad8) → [`008ba9f0`](../008ba/008ba9f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba9f0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cae0`](#insn-00a9cae0) → [`00a4ae48`](../00a4a/00a4ae48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae48` · 推定シンボル `None` · 推定型 `None`
- [`00a9cae8`](#insn-00a9cae8) → [`00a9cb5c`](#insn-00a9cb5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9caf0`](#insn-00a9caf0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cafc`](#insn-00a9cafc) → `0035e4ac`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `uleb128`
- [`00a9cb20`](#insn-00a9cb20) → [`00a4b110`](../00a4b/00a4b110.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4b110` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb28`](#insn-00a9cb28) → [`008ba9f0`](../008ba/008ba9f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ba9f0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb30`](#insn-00a9cb30) → [`00a4ae48`](../00a4a/00a4ae48.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae48` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb38`](#insn-00a9cb38) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb40`](#insn-00a9cb40) → [`00a9d0fc`](#insn-00a9d0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb48`](#insn-00a9cb48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb4c`](#insn-00a9cb4c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb50`](#insn-00a9cb50) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb58`](#insn-00a9cb58) → [`00a4ae30`](../00a4a/00a4ae30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae30` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb60`](#insn-00a9cb60) → [`00a4ae30`](../00a4a/00a4ae30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00a4ae30` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb68`](#insn-00a9cb68) → [`00a9cbc4`](#insn-00a9cbc4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb70`](#insn-00a9cb70) → [`00a9cb94`](#insn-00a9cb94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb74`](#insn-00a9cb74) → [`00a9d00c`](#insn-00a9d00c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb78`](#insn-00a9cb78) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb80`](#insn-00a9cb80) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb88`](#insn-00a9cb88) → [`00a9d0fc`](#insn-00a9d0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb90`](#insn-00a9cb90) → [`00a9cbac`](#insn-00a9cbac) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb94`](#insn-00a9cb94) → [`0047d294`](../0047d/0047d294.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047d294` · 推定シンボル `None` · 推定型 `None`
- [`00a9cb9c`](#insn-00a9cb9c) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cba4`](#insn-00a9cba4) → [`00a9d0fc`](#insn-00a9d0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbb0`](#insn-00a9cbb0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbb4`](#insn-00a9cbb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbb8`](#insn-00a9cbb8) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbc0`](#insn-00a9cbc0) → [`0047f374`](../0047f/0047f374.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0047f374` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbc4`](#insn-00a9cbc4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbd0`](#insn-00a9cbd0) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cbd4`](#insn-00a9cbd4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbe0`](#insn-00a9cbe0) → `0035c598`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00a9cbe4`](#insn-00a9cbe4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbf4`](#insn-00a9cbf4) → [`00a9cc1c`](#insn-00a9cc1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cbf8`](#insn-00a9cbf8) → [`0048f298`](../0048f/0048f298.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048f298` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc00`](#insn-00a9cc00) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc08`](#insn-00a9cc08) → [`0076aa90`](../0076a/0076aa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0076aa90` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc0c`](#insn-00a9cc0c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc10`](#insn-00a9cc10) → [`00a9cc90`](#insn-00a9cc90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc18`](#insn-00a9cc18) → [`00a9cc98`](#insn-00a9cc98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc1c`](#insn-00a9cc1c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc64`](#insn-00a9cc64) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc74`](#insn-00a9cc74) → [`00a9cf48`](#insn-00a9cf48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc7c`](#insn-00a9cc7c) → `0035cf25`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[35]`
- [`00a9cc80`](#insn-00a9cc80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc8c`](#insn-00a9cc8c) → [`00a9d008`](#insn-00a9d008) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc90`](#insn-00a9cc90) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cc94`](#insn-00a9cc94) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9ccc0`](#insn-00a9ccc0) → `002b951b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9ccc0`](#insn-00a9ccc0) → `002b3ddb`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00a9ccc8`](#insn-00a9ccc8) → `Stack[-0xc8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ccd8`](#insn-00a9ccd8) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00a9cce8`](#insn-00a9cce8) → [`0048f3f4`](../0048f/0048f3f4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0048f3f4` · 推定シンボル `None` · 推定型 `None`
- [`00a9ccf4`](#insn-00a9ccf4) → `Stack[-0xdd]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ccf8`](#insn-00a9ccf8) → `Stack[-0xdf]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ccfc`](#insn-00a9ccfc) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd00`](#insn-00a9cd00) → `Stack[-0xe0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd08`](#insn-00a9cd08) → `Stack[-0xf8]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd0c`](#insn-00a9cd0c) → `Stack[-0xf6]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd10`](#insn-00a9cd10) → [`00a9cd28`](#insn-00a9cd28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd14`](#insn-00a9cd14) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd18`](#insn-00a9cd18) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd1c`](#insn-00a9cd1c) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd20`](#insn-00a9cd20) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd24`](#insn-00a9cd24) → [`00a9cd34`](#insn-00a9cd34) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd28`](#insn-00a9cd28) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd30`](#insn-00a9cd30) → [`0043e0c0`](../0043e/0043e0c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e0c0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd44`](#insn-00a9cd44) → [`004450d8`](../00445/004450d8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004450d8` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd4c`](#insn-00a9cd4c) → [`00a9cd64`](#insn-00a9cd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd58`](#insn-00a9cd58) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd5c`](#insn-00a9cd5c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd60`](#insn-00a9cd60) → [`00a9cd70`](#insn-00a9cd70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd6c`](#insn-00a9cd6c) → [`0043e0c0`](../0043e/0043e0c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043e0c0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd70`](#insn-00a9cd70) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd74`](#insn-00a9cd74) → [`00a9cd80`](#insn-00a9cd80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd78`](#insn-00a9cd78) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd7c`](#insn-00a9cd7c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd88`](#insn-00a9cd88) → [`004954c8`](../00495/004954c8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004954c8` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd8c`](#insn-00a9cd8c) → `Stack[-0x90]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd90`](#insn-00a9cd90) → [`00a9cdd8`](#insn-00a9cdd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd94`](#insn-00a9cd94) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd98`](#insn-00a9cd98) → [`00a9cde8`](#insn-00a9cde8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cd9c`](#insn-00a9cd9c) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cda0`](#insn-00a9cda0) → [`00a9cdf8`](#insn-00a9cdf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cda4`](#insn-00a9cda4) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cda8`](#insn-00a9cda8) → [`00a9ce08`](#insn-00a9ce08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdac`](#insn-00a9cdac) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdb0`](#insn-00a9cdb0) → [`00a9cdbc`](#insn-00a9cdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdb4`](#insn-00a9cdb4) → `Stack[-0xb8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdb8`](#insn-00a9cdb8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdbc`](#insn-00a9cdbc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdc4`](#insn-00a9cdc4) → [`0076aa90`](../0076a/0076aa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0076aa90` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdc8`](#insn-00a9cdc8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdcc`](#insn-00a9cdcc) → [`00a9ce1c`](#insn-00a9ce1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdd4`](#insn-00a9cdd4) → [`00a9ce24`](#insn-00a9ce24) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdd8`](#insn-00a9cdd8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cddc`](#insn-00a9cddc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9cde0`](#insn-00a9cde0) → `Stack[-0xf8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cde4`](#insn-00a9cde4) → [`00a9cd9c`](#insn-00a9cd9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cde8`](#insn-00a9cde8) → `Stack[-0xe8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdec`](#insn-00a9cdec) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdf0`](#insn-00a9cdf0) → `Stack[-0xe0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdf4`](#insn-00a9cdf4) → [`00a9cda4`](#insn-00a9cda4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdf8`](#insn-00a9cdf8) → `Stack[-0xd0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cdfc`](#insn-00a9cdfc) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce00`](#insn-00a9ce00) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce04`](#insn-00a9ce04) → [`00a9cdac`](#insn-00a9cdac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce08`](#insn-00a9ce08) → `Stack[-0xa0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce0c`](#insn-00a9ce0c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce10`](#insn-00a9ce10) → `Stack[-0xc8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce14`](#insn-00a9ce14) → [`00a9cdb4`](#insn-00a9cdb4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce18`](#insn-00a9ce18) → [`00a9cdbc`](#insn-00a9cdbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce1c`](#insn-00a9ce1c) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce20`](#insn-00a9ce20) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce24`](#insn-00a9ce24) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce38`](#insn-00a9ce38) → [`00a9ce74`](#insn-00a9ce74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce3c`](#insn-00a9ce3c) → [`00562dfc`](../00562/00562dfc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00562dfc` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce40`](#insn-00a9ce40) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce50`](#insn-00a9ce50) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce54`](#insn-00a9ce54) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce58`](#insn-00a9ce58) → `00c91518`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00a9ce58`](#insn-00a9ce58) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce5c`](#insn-00a9ce5c) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce6c`](#insn-00a9ce6c) → [`00884848`](../00884/00884848.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00884848` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce70`](#insn-00a9ce70) → [`00a9cea8`](#insn-00a9cea8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce74`](#insn-00a9ce74) → [`00562dfc`](../00562/00562dfc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00562dfc` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce78`](#insn-00a9ce78) → `Stack[-0xb0]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce88`](#insn-00a9ce88) → `Stack[-0xb0]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce8c`](#insn-00a9ce8c) → `Stack[-0x90]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce90`](#insn-00a9ce90) → `00c91598`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00a9ce90`](#insn-00a9ce90) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ce94`](#insn-00a9ce94) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cea4`](#insn-00a9cea4) → [`008841fc`](../00884/008841fc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008841fc` · 推定シンボル `None` · 推定型 `None`
- [`00a9cea8`](#insn-00a9cea8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ceb0`](#insn-00a9ceb0) → [`00a9cec0`](#insn-00a9cec0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ceb4`](#insn-00a9ceb4) → [`00a9ced4`](#insn-00a9ced4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cebc`](#insn-00a9cebc) → [`00a9cec8`](#insn-00a9cec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cec8`](#insn-00a9cec8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cecc`](#insn-00a9cecc) → `00c91538`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00a9cecc`](#insn-00a9cecc) → `00c91540`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00a9ced0`](#insn-00a9ced0) → [`00a9d194`](../00a9d/00a9d194.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00a9d194` · 推定シンボル `None` · 推定型 `None`
- [`00a9ced0`](#insn-00a9ced0) → [`00a9d198`](../00a9d/00a9d198.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `00a9d198` · 推定シンボル `None` · 推定型 `None`
- [`00a9ced4`](#insn-00a9ced4) → `Stack[-0x88]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9ced8`](#insn-00a9ced8) → [`00a9cf04`](#insn-00a9cf04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cee4`](#insn-00a9cee4) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`00a9cee8`](#insn-00a9cee8) → [`00a9cf04`](#insn-00a9cf04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf00`](#insn-00a9cf00) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf04`](#insn-00a9cf04) → `Stack[-0xa8]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf08`](#insn-00a9cf08) → [`00a9cf34`](#insn-00a9cf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf14`](#insn-00a9cf14) → [`00c58950`](../00c58/00c58950.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58950` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf18`](#insn-00a9cf18) → [`00a9cf34`](#insn-00a9cf34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf30`](#insn-00a9cf30) → [`00c5cad0`](../00c5c/00c5cad0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cad0` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf34`](#insn-00a9cf34) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf44`](#insn-00a9cf44) → [`00a9d00c`](#insn-00a9d00c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf4c`](#insn-00a9cf4c) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cf54`](#insn-00a9cf54) → [`00a9cf70`](#insn-00a9cf70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf58`](#insn-00a9cf58) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf64`](#insn-00a9cf64) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cf6c`](#insn-00a9cf6c) → [`00a9cf78`](#insn-00a9cf78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf74`](#insn-00a9cf74) → [`00a9cf9c`](#insn-00a9cf9c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf78`](#insn-00a9cf78) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf80`](#insn-00a9cf80) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cf90`](#insn-00a9cf90) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cf9c`](#insn-00a9cf9c) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfa8`](#insn-00a9cfa8) → `0035bb80`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[39]`
- [`00a9cfac`](#insn-00a9cfac) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfbc`](#insn-00a9cfbc) → `0035c560`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `dword`
- [`00a9cfc0`](#insn-00a9cfc0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfcc`](#insn-00a9cfcc) → `0035c568`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cfd0`](#insn-00a9cfd0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfdc`](#insn-00a9cfdc) → `0035de84`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `qword`
- [`00a9cfe0`](#insn-00a9cfe0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cfec`](#insn-00a9cfec) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9cff8`](#insn-00a9cff8) → `003f2314`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[63]`
- [`00a9cffc`](#insn-00a9cffc) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00a9d008`](#insn-00a9d008) → `0035e4bc`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[31]`
- [`00a9d008`](#insn-00a9d008) → `003f2318`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `byte[63]`
- [`00a9d010`](#insn-00a9d010) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d018`](#insn-00a9d018) → [`00a9d0fc`](#insn-00a9d0fc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d01c`](#insn-00a9d01c) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d020`](#insn-00a9d020) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d024`](#insn-00a9d024) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a9d0fc`](#insn-00a9d0fc) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a9cab0`](#insn-00a9cab0)

~~~json
{
  "source": "00a9cab0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cab4`](#insn-00a9cab4)

~~~json
{
  "source": "00a9cab4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cab8`](#insn-00a9cab8)

~~~json
{
  "source": "00a9cab8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cac8`](#insn-00a9cac8)

~~~json
{
  "source": "00a9cac8",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cad8`](#insn-00a9cad8)

~~~json
{
  "source": "00a9cad8",
  "target": "008ba9f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cae0`](#insn-00a9cae0)

~~~json
{
  "source": "00a9cae0",
  "target": "00a4ae48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cae8`](#insn-00a9cae8)

~~~json
{
  "source": "00a9cae8",
  "target": "00a9cb5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9caf0`](#insn-00a9caf0)

~~~json
{
  "source": "00a9caf0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cafc`](#insn-00a9cafc)

~~~json
{
  "source": "00a9cafc",
  "target": "0035e4ac",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e4ac",
  "offset": 0,
  "size": 1,
  "datatype": "uleb128",
  "bytes": "00",
  "capture_start": "0035e4ac",
  "capture_bytes": 1,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cb20`](#insn-00a9cb20)

~~~json
{
  "source": "00a9cb20",
  "target": "00a4b110",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb28`](#insn-00a9cb28)

~~~json
{
  "source": "00a9cb28",
  "target": "008ba9f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb30`](#insn-00a9cb30)

~~~json
{
  "source": "00a9cb30",
  "target": "00a4ae48",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb38`](#insn-00a9cb38)

~~~json
{
  "source": "00a9cb38",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb40`](#insn-00a9cb40)

~~~json
{
  "source": "00a9cb40",
  "target": "00a9d0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb48`](#insn-00a9cb48)

~~~json
{
  "source": "00a9cb48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb4c`](#insn-00a9cb4c)

~~~json
{
  "source": "00a9cb4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb50`](#insn-00a9cb50)

~~~json
{
  "source": "00a9cb50",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb58`](#insn-00a9cb58)

~~~json
{
  "source": "00a9cb58",
  "target": "00a4ae30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb60`](#insn-00a9cb60)

~~~json
{
  "source": "00a9cb60",
  "target": "00a4ae30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb68`](#insn-00a9cb68)

~~~json
{
  "source": "00a9cb68",
  "target": "00a9cbc4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb70`](#insn-00a9cb70)

~~~json
{
  "source": "00a9cb70",
  "target": "00a9cb94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb74`](#insn-00a9cb74)

~~~json
{
  "source": "00a9cb74",
  "target": "00a9d00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb78`](#insn-00a9cb78)

~~~json
{
  "source": "00a9cb78",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb80`](#insn-00a9cb80)

~~~json
{
  "source": "00a9cb80",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb88`](#insn-00a9cb88)

~~~json
{
  "source": "00a9cb88",
  "target": "00a9d0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb90`](#insn-00a9cb90)

~~~json
{
  "source": "00a9cb90",
  "target": "00a9cbac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cb94`](#insn-00a9cb94)

~~~json
{
  "source": "00a9cb94",
  "target": "0047d294",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cb9c`](#insn-00a9cb9c)

~~~json
{
  "source": "00a9cb9c",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cba4`](#insn-00a9cba4)

~~~json
{
  "source": "00a9cba4",
  "target": "00a9d0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cbb0`](#insn-00a9cbb0)

~~~json
{
  "source": "00a9cbb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cbb4`](#insn-00a9cbb4)

~~~json
{
  "source": "00a9cbb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cbb8`](#insn-00a9cbb8)

~~~json
{
  "source": "00a9cbb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cbc0`](#insn-00a9cbc0)

~~~json
{
  "source": "00a9cbc0",
  "target": "0047f374",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cbc4`](#insn-00a9cbc4)

~~~json
{
  "source": "00a9cbc4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cbd0`](#insn-00a9cbd0)

~~~json
{
  "source": "00a9cbd0",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cbd4`](#insn-00a9cbd4)

~~~json
{
  "source": "00a9cbd4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cbe0`](#insn-00a9cbe0)

~~~json
{
  "source": "00a9cbe0",
  "target": "0035c598",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c598",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "18760100",
  "capture_start": "0035c598",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cbe4`](#insn-00a9cbe4)

~~~json
{
  "source": "00a9cbe4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cbf4`](#insn-00a9cbf4)

~~~json
{
  "source": "00a9cbf4",
  "target": "00a9cc1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cbf8`](#insn-00a9cbf8)

~~~json
{
  "source": "00a9cbf8",
  "target": "0048f298",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc00`](#insn-00a9cc00)

~~~json
{
  "source": "00a9cc00",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc08`](#insn-00a9cc08)

~~~json
{
  "source": "00a9cc08",
  "target": "0076aa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc0c`](#insn-00a9cc0c)

~~~json
{
  "source": "00a9cc0c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc10`](#insn-00a9cc10)

~~~json
{
  "source": "00a9cc10",
  "target": "00a9cc90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc18`](#insn-00a9cc18)

~~~json
{
  "source": "00a9cc18",
  "target": "00a9cc98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc1c`](#insn-00a9cc1c)

~~~json
{
  "source": "00a9cc1c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc64`](#insn-00a9cc64)

~~~json
{
  "source": "00a9cc64",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc74`](#insn-00a9cc74)

~~~json
{
  "source": "00a9cc74",
  "target": "00a9cf48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc7c`](#insn-00a9cc7c)

~~~json
{
  "source": "00a9cc7c",
  "target": "0035cf25",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035cf15",
  "offset": 16,
  "size": 35,
  "datatype": "byte[35]",
  "bytes": "440e50500c1d309302940495089e0a9d0c0a02fc0c1f50500e00d3d4d5dedd44",
  "capture_start": "0035cf15",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a9cc80`](#insn-00a9cc80)

~~~json
{
  "source": "00a9cc80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cc8c`](#insn-00a9cc8c)

~~~json
{
  "source": "00a9cc8c",
  "target": "00a9d008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc90`](#insn-00a9cc90)

~~~json
{
  "source": "00a9cc90",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cc94`](#insn-00a9cc94)

~~~json
{
  "source": "00a9cc94",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ccc0`](#insn-00a9ccc0)

~~~json
{
  "source": "00a9ccc0",
  "target": "002b951b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b951b",
  "offset": 0,
  "size": 9,
  "datatype": "string",
  "bytes": "67616d6573746f7000",
  "capture_start": "002b951b",
  "capture_bytes": 9,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9ccc0`](#insn-00a9ccc0)

~~~json
{
  "source": "00a9ccc0",
  "target": "002b3ddb",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b3ddb",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "67616d6573746f705f64657669636500",
  "capture_start": "002b3ddb",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9ccc8`](#insn-00a9ccc8)

~~~json
{
  "source": "00a9ccc8",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ccd8`](#insn-00a9ccd8)

~~~json
{
  "source": "00a9ccd8",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cce8`](#insn-00a9cce8)

~~~json
{
  "source": "00a9cce8",
  "target": "0048f3f4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ccf4`](#insn-00a9ccf4)

~~~json
{
  "source": "00a9ccf4",
  "target": "Stack[-0xdd]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ccf8`](#insn-00a9ccf8)

~~~json
{
  "source": "00a9ccf8",
  "target": "Stack[-0xdf]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ccfc`](#insn-00a9ccfc)

~~~json
{
  "source": "00a9ccfc",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd00`](#insn-00a9cd00)

~~~json
{
  "source": "00a9cd00",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd08`](#insn-00a9cd08)

~~~json
{
  "source": "00a9cd08",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd0c`](#insn-00a9cd0c)

~~~json
{
  "source": "00a9cd0c",
  "target": "Stack[-0xf6]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd10`](#insn-00a9cd10)

~~~json
{
  "source": "00a9cd10",
  "target": "00a9cd28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd14`](#insn-00a9cd14)

~~~json
{
  "source": "00a9cd14",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd18`](#insn-00a9cd18)

~~~json
{
  "source": "00a9cd18",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd1c`](#insn-00a9cd1c)

~~~json
{
  "source": "00a9cd1c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd20`](#insn-00a9cd20)

~~~json
{
  "source": "00a9cd20",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd24`](#insn-00a9cd24)

~~~json
{
  "source": "00a9cd24",
  "target": "00a9cd34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd28`](#insn-00a9cd28)

~~~json
{
  "source": "00a9cd28",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd30`](#insn-00a9cd30)

~~~json
{
  "source": "00a9cd30",
  "target": "0043e0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cd44`](#insn-00a9cd44)

~~~json
{
  "source": "00a9cd44",
  "target": "004450d8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cd4c`](#insn-00a9cd4c)

~~~json
{
  "source": "00a9cd4c",
  "target": "00a9cd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd58`](#insn-00a9cd58)

~~~json
{
  "source": "00a9cd58",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd5c`](#insn-00a9cd5c)

~~~json
{
  "source": "00a9cd5c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd60`](#insn-00a9cd60)

~~~json
{
  "source": "00a9cd60",
  "target": "00a9cd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd6c`](#insn-00a9cd6c)

~~~json
{
  "source": "00a9cd6c",
  "target": "0043e0c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cd70`](#insn-00a9cd70)

~~~json
{
  "source": "00a9cd70",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd74`](#insn-00a9cd74)

~~~json
{
  "source": "00a9cd74",
  "target": "00a9cd80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd78`](#insn-00a9cd78)

~~~json
{
  "source": "00a9cd78",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd7c`](#insn-00a9cd7c)

~~~json
{
  "source": "00a9cd7c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cd88`](#insn-00a9cd88)

~~~json
{
  "source": "00a9cd88",
  "target": "004954c8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cd8c`](#insn-00a9cd8c)

~~~json
{
  "source": "00a9cd8c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd90`](#insn-00a9cd90)

~~~json
{
  "source": "00a9cd90",
  "target": "00a9cdd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd94`](#insn-00a9cd94)

~~~json
{
  "source": "00a9cd94",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd98`](#insn-00a9cd98)

~~~json
{
  "source": "00a9cd98",
  "target": "00a9cde8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cd9c`](#insn-00a9cd9c)

~~~json
{
  "source": "00a9cd9c",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cda0`](#insn-00a9cda0)

~~~json
{
  "source": "00a9cda0",
  "target": "00a9cdf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cda4`](#insn-00a9cda4)

~~~json
{
  "source": "00a9cda4",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cda8`](#insn-00a9cda8)

~~~json
{
  "source": "00a9cda8",
  "target": "00a9ce08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdac`](#insn-00a9cdac)

~~~json
{
  "source": "00a9cdac",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdb0`](#insn-00a9cdb0)

~~~json
{
  "source": "00a9cdb0",
  "target": "00a9cdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdb4`](#insn-00a9cdb4)

~~~json
{
  "source": "00a9cdb4",
  "target": "Stack[-0xb8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdb8`](#insn-00a9cdb8)

~~~json
{
  "source": "00a9cdb8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cdbc`](#insn-00a9cdbc)

~~~json
{
  "source": "00a9cdbc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cdc4`](#insn-00a9cdc4)

~~~json
{
  "source": "00a9cdc4",
  "target": "0076aa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cdc8`](#insn-00a9cdc8)

~~~json
{
  "source": "00a9cdc8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdcc`](#insn-00a9cdcc)

~~~json
{
  "source": "00a9cdcc",
  "target": "00a9ce1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdd4`](#insn-00a9cdd4)

~~~json
{
  "source": "00a9cdd4",
  "target": "00a9ce24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdd8`](#insn-00a9cdd8)

~~~json
{
  "source": "00a9cdd8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cddc`](#insn-00a9cddc)

~~~json
{
  "source": "00a9cddc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cde0`](#insn-00a9cde0)

~~~json
{
  "source": "00a9cde0",
  "target": "Stack[-0xf8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cde4`](#insn-00a9cde4)

~~~json
{
  "source": "00a9cde4",
  "target": "00a9cd9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cde8`](#insn-00a9cde8)

~~~json
{
  "source": "00a9cde8",
  "target": "Stack[-0xe8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdec`](#insn-00a9cdec)

~~~json
{
  "source": "00a9cdec",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cdf0`](#insn-00a9cdf0)

~~~json
{
  "source": "00a9cdf0",
  "target": "Stack[-0xe0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdf4`](#insn-00a9cdf4)

~~~json
{
  "source": "00a9cdf4",
  "target": "00a9cda4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdf8`](#insn-00a9cdf8)

~~~json
{
  "source": "00a9cdf8",
  "target": "Stack[-0xd0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cdfc`](#insn-00a9cdfc)

~~~json
{
  "source": "00a9cdfc",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce00`](#insn-00a9ce00)

~~~json
{
  "source": "00a9ce00",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce04`](#insn-00a9ce04)

~~~json
{
  "source": "00a9ce04",
  "target": "00a9cdac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce08`](#insn-00a9ce08)

~~~json
{
  "source": "00a9ce08",
  "target": "Stack[-0xa0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce0c`](#insn-00a9ce0c)

~~~json
{
  "source": "00a9ce0c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce10`](#insn-00a9ce10)

~~~json
{
  "source": "00a9ce10",
  "target": "Stack[-0xc8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce14`](#insn-00a9ce14)

~~~json
{
  "source": "00a9ce14",
  "target": "00a9cdb4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce18`](#insn-00a9ce18)

~~~json
{
  "source": "00a9ce18",
  "target": "00a9cdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce1c`](#insn-00a9ce1c)

~~~json
{
  "source": "00a9ce1c",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce20`](#insn-00a9ce20)

~~~json
{
  "source": "00a9ce20",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce24`](#insn-00a9ce24)

~~~json
{
  "source": "00a9ce24",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce38`](#insn-00a9ce38)

~~~json
{
  "source": "00a9ce38",
  "target": "00a9ce74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce3c`](#insn-00a9ce3c)

~~~json
{
  "source": "00a9ce3c",
  "target": "00562dfc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce40`](#insn-00a9ce40)

~~~json
{
  "source": "00a9ce40",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce50`](#insn-00a9ce50)

~~~json
{
  "source": "00a9ce50",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce54`](#insn-00a9ce54)

~~~json
{
  "source": "00a9ce54",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce58`](#insn-00a9ce58)

~~~json
{
  "source": "00a9ce58",
  "target": "00c91518",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91518",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9ce58`](#insn-00a9ce58)

~~~json
{
  "source": "00a9ce58",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce5c`](#insn-00a9ce5c)

~~~json
{
  "source": "00a9ce5c",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce6c`](#insn-00a9ce6c)

~~~json
{
  "source": "00a9ce6c",
  "target": "00884848",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce70`](#insn-00a9ce70)

~~~json
{
  "source": "00a9ce70",
  "target": "00a9cea8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce74`](#insn-00a9ce74)

~~~json
{
  "source": "00a9ce74",
  "target": "00562dfc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ce78`](#insn-00a9ce78)

~~~json
{
  "source": "00a9ce78",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce88`](#insn-00a9ce88)

~~~json
{
  "source": "00a9ce88",
  "target": "Stack[-0xb0]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce8c`](#insn-00a9ce8c)

~~~json
{
  "source": "00a9ce8c",
  "target": "Stack[-0x90]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce90`](#insn-00a9ce90)

~~~json
{
  "source": "00a9ce90",
  "target": "00c91598",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91598",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9ce90`](#insn-00a9ce90)

~~~json
{
  "source": "00a9ce90",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ce94`](#insn-00a9ce94)

~~~json
{
  "source": "00a9ce94",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cea4`](#insn-00a9cea4)

~~~json
{
  "source": "00a9cea4",
  "target": "008841fc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cea8`](#insn-00a9cea8)

~~~json
{
  "source": "00a9cea8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ceb0`](#insn-00a9ceb0)

~~~json
{
  "source": "00a9ceb0",
  "target": "00a9cec0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ceb4`](#insn-00a9ceb4)

~~~json
{
  "source": "00a9ceb4",
  "target": "00a9ced4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cebc`](#insn-00a9cebc)

~~~json
{
  "source": "00a9cebc",
  "target": "00a9cec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cec8`](#insn-00a9cec8)

~~~json
{
  "source": "00a9cec8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cecc`](#insn-00a9cecc)

~~~json
{
  "source": "00a9cecc",
  "target": "00c91538",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91538",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9cecc`](#insn-00a9cecc)

~~~json
{
  "source": "00a9cecc",
  "target": "00c91540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c91540",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00a9ced0`](#insn-00a9ced0)

~~~json
{
  "source": "00a9ced0",
  "target": "00a9d194",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ced0`](#insn-00a9ced0)

~~~json
{
  "source": "00a9ced0",
  "target": "00a9d198",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9ced4`](#insn-00a9ced4)

~~~json
{
  "source": "00a9ced4",
  "target": "Stack[-0x88]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9ced8`](#insn-00a9ced8)

~~~json
{
  "source": "00a9ced8",
  "target": "00a9cf04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cee4`](#insn-00a9cee4)

~~~json
{
  "source": "00a9cee4",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cee8`](#insn-00a9cee8)

~~~json
{
  "source": "00a9cee8",
  "target": "00a9cf04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf00`](#insn-00a9cf00)

~~~json
{
  "source": "00a9cf00",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf04`](#insn-00a9cf04)

~~~json
{
  "source": "00a9cf04",
  "target": "Stack[-0xa8]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf08`](#insn-00a9cf08)

~~~json
{
  "source": "00a9cf08",
  "target": "00a9cf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf14`](#insn-00a9cf14)

~~~json
{
  "source": "00a9cf14",
  "target": "00c58950",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf18`](#insn-00a9cf18)

~~~json
{
  "source": "00a9cf18",
  "target": "00a9cf34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf30`](#insn-00a9cf30)

~~~json
{
  "source": "00a9cf30",
  "target": "00c5cad0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf34`](#insn-00a9cf34)

~~~json
{
  "source": "00a9cf34",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf44`](#insn-00a9cf44)

~~~json
{
  "source": "00a9cf44",
  "target": "00a9d00c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf4c`](#insn-00a9cf4c)

~~~json
{
  "source": "00a9cf4c",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cf54`](#insn-00a9cf54)

~~~json
{
  "source": "00a9cf54",
  "target": "00a9cf70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf58`](#insn-00a9cf58)

~~~json
{
  "source": "00a9cf58",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf64`](#insn-00a9cf64)

~~~json
{
  "source": "00a9cf64",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cf6c`](#insn-00a9cf6c)

~~~json
{
  "source": "00a9cf6c",
  "target": "00a9cf78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf74`](#insn-00a9cf74)

~~~json
{
  "source": "00a9cf74",
  "target": "00a9cf9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9cf78`](#insn-00a9cf78)

~~~json
{
  "source": "00a9cf78",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf80`](#insn-00a9cf80)

~~~json
{
  "source": "00a9cf80",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cf90`](#insn-00a9cf90)

~~~json
{
  "source": "00a9cf90",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cf9c`](#insn-00a9cf9c)

~~~json
{
  "source": "00a9cf9c",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cfa8`](#insn-00a9cfa8)

~~~json
{
  "source": "00a9cfa8",
  "target": "0035bb80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035bb71",
  "offset": 15,
  "size": 39,
  "datatype": "byte[39]",
  "bytes": "440e20480c1d2093049e069d080a580c1f20480e00d3dedd440b540c1f20480e",
  "capture_start": "0035bb71",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a9cfac`](#insn-00a9cfac)

~~~json
{
  "source": "00a9cfac",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cfbc`](#insn-00a9cfbc)

~~~json
{
  "source": "00a9cfbc",
  "target": "0035c560",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c560",
  "offset": 0,
  "size": 4,
  "datatype": "dword",
  "bytes": "ac6c2000",
  "capture_start": "0035c560",
  "capture_bytes": 4,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cfc0`](#insn-00a9cfc0)

~~~json
{
  "source": "00a9cfc0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cfcc`](#insn-00a9cfcc)

~~~json
{
  "source": "00a9cfcc",
  "target": "0035c568",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035c564",
  "offset": 4,
  "size": 8,
  "datatype": "qword",
  "bytes": "0400000000000000",
  "capture_start": "0035c564",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cfd0`](#insn-00a9cfd0)

~~~json
{
  "source": "00a9cfd0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cfdc`](#insn-00a9cfdc)

~~~json
{
  "source": "00a9cfdc",
  "target": "0035de84",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035de84",
  "offset": 0,
  "size": 8,
  "datatype": "qword",
  "bytes": "0800000000000000",
  "capture_start": "0035de84",
  "capture_bytes": 8,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9cfe0`](#insn-00a9cfe0)

~~~json
{
  "source": "00a9cfe0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cfec`](#insn-00a9cfec)

~~~json
{
  "source": "00a9cfec",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9cff8`](#insn-00a9cff8)

~~~json
{
  "source": "00a9cff8",
  "target": "003f2314",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003f22f1",
  "offset": 35,
  "size": 63,
  "datatype": "byte[63]",
  "bytes": "440e8001540c1d409302940495069608970a980c9e0e9d100a02b40c1f800154",
  "capture_start": "003f22f1",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a9cffc`](#insn-00a9cffc)

~~~json
{
  "source": "00a9cffc",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a9d008`](#insn-00a9d008)

~~~json
{
  "source": "00a9d008",
  "target": "0035e4bc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0035e4ad",
  "offset": 15,
  "size": 31,
  "datatype": "byte[31]",
  "bytes": "440e304c0c1d309302940495089e0a9d0c02740c1f304c0e00d3d4d5dedd00",
  "capture_start": "0035e4ad",
  "capture_bytes": 31,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00a9d008`](#insn-00a9d008)

~~~json
{
  "source": "00a9d008",
  "target": "003f2318",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003f22f1",
  "offset": 39,
  "size": 63,
  "datatype": "byte[63]",
  "bytes": "440e8001540c1d409302940495069608970a980c9e0e9d100a02b40c1f800154",
  "capture_start": "003f22f1",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00a9d010`](#insn-00a9d010)

~~~json
{
  "source": "00a9d010",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d018`](#insn-00a9d018)

~~~json
{
  "source": "00a9d018",
  "target": "00a9d0fc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d01c`](#insn-00a9d01c)

~~~json
{
  "source": "00a9d01c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d020`](#insn-00a9d020)

~~~json
{
  "source": "00a9d020",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d024`](#insn-00a9d024)

~~~json
{
  "source": "00a9d024",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a9d0fc`](#insn-00a9d0fc)

~~~json
{
  "source": "00a9d0fc",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

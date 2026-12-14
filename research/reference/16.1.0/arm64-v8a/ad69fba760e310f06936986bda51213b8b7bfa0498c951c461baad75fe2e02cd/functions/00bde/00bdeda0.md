# 00bdeda0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdb464`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-2cfb46166f39fe531ddf4769e30d4f5e)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdeda0",
  "name": "_ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_S3_",
  "size": 704,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e2ca6239db6edb5941496ff27d1e722dd0c10e23c086b7b661de6558343cba7e",
  "source_text_sha256": "e2ca6239db6edb5941496ff27d1e722dd0c10e23c086b7b661de6558343cba7e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdeda0",
        "00bdf05f"
      ]
    ],
    "bytes_sha256": "0cd47d0b65e60316dc7632c96f5703fd3f445bce111a44729a0ff9126e0dce43",
    "instruction_count": 176,
    "instruction_bytes": 704,
    "body_bytes": 704,
    "indirect": 14,
    "unresolved": 14
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00c5f7f0](../00c5f/00c5f7f0.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c5feb0](../00c5f/00c5feb0.md)

## 関連文字列（未確認候補）

~~~text
"Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
"app != nullptr"
"g_methods_cached"
"provider_id && id_token && raw_nonce"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3098 bytes

~~~c

void _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_S3_
               (undefined8 *param_1,long param_2,long param_3,long param_4,long param_5)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  ulong uVar6;
  undefined8 uVar7;
  undefined8 uVar8;
  char *pcVar9;
  long lVar10;
  
  if (((param_2 == 0) || (param_3 == 0)) || (param_4 == 0)) {
    pcVar9 = "provider_id && id_token && raw_nonce";
LAB_00bdef48:
    _ZN8firebase9LogAssertEPKcz(pcVar9);
  }
  else {
    if (DAT_01156ea8 == '\0') {
      _ZN8firebase8LogErrorEPKcz("g_methods_cached");
      pcVar9 = 
      "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
      ;
      goto LAB_00bdef48;
    }
    lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
    if (lVar1 == 0) {
      _ZN8firebase9LogAssertEPKcz("app != nullptr");
    }
    plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
    uVar3 = (**(code **)(*plVar2 + 0x538))(plVar2,param_2);
    uVar4 = (**(code **)(*plVar2 + 0x538))(plVar2,param_3);
    uVar5 = (**(code **)(*plVar2 + 0x538))(plVar2,param_4);
    lVar1 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                      (plVar2,DAT_01156cd8,DAT_01156cf8,uVar3);
    uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
    if ((uVar6 & 1) == 0) {
      uVar7 = FUN_00499dd4(plVar2,lVar1,DAT_01156e00,uVar4,uVar5);
      uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      if (((uVar6 & 1) == 0) && ((**(code **)(*plVar2 + 0xb8))(plVar2,uVar7), param_5 != 0)) {
        uVar7 = (**(code **)(*plVar2 + 0x538))(plVar2,param_5);
        uVar8 = FUN_00499dd4(plVar2,lVar1,DAT_01156df0,uVar7);
        (**(code **)(*plVar2 + 0xb8))(plVar2,uVar7);
        uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
        if ((uVar6 & 1) != 0) {
          (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
          goto LAB_00bdefcc;
        }
        (**(code **)(*plVar2 + 0xb8))(plVar2,uVar8);
      }
      if (lVar1 == 0) goto LAB_00bdefcc;
      lVar10 = FUN_00499dd4(plVar2,lVar1,DAT_01156e08);
      uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
      lVar1 = 0;
      if ((uVar6 & 1) == 0) {
        lVar1 = lVar10;
      }
    }
    else {
LAB_00bdefcc:
      lVar1 = 0;
    }
    (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
    (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
    (**(code **)(*plVar2 + 0xb8))(plVar2,uVar4);
    if (lVar1 != 0) {
      lVar10 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar10 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar10);
      uVar3 = (**(code **)(*plVar2 + 0xa8))(plVar2,lVar1);
      (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
      goto LAB_00bdef50;
    }
  }
  uVar3 = 0;
LAB_00bdef50:
  *param_1 = uVar3;
  *(undefined4 *)(param_1 + 1) = 0;
  param_1[3] = 0;
  param_1[4] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdeda0"></a> `00bdeda0` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bdeda4"></a> `00bdeda4` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdeda8"></a> `00bdeda8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdedac"></a> `00bdedac` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdedb0"></a> `00bdedb0` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdedb4"></a> `00bdedb4` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bdedb8"></a> `00bdedb8` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdedbc"></a> `00bdedbc` | `60 0b 00 b4` | cbz x0,0x00bdef28 | `CONDITIONAL_JUMP`
<a id="insn-00bdedc0"></a> `00bdedc0` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bdedc4"></a> `00bdedc4` | `21 0b 00 b4` | cbz x1,0x00bdef28 | `CONDITIONAL_JUMP`
<a id="insn-00bdedc8"></a> `00bdedc8` | `f7 03 02 aa` | mov x23,x2 | `FALL_THROUGH`
<a id="insn-00bdedcc"></a> `00bdedcc` | `e2 0a 00 b4` | cbz x2,0x00bdef28 | `CONDITIONAL_JUMP`
<a id="insn-00bdedd0"></a> `00bdedd0` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdedd4"></a> `00bdedd4` | `08 a1 7a 39` | ldrb w8,[x8, #0xea8] | `FALL_THROUGH`
<a id="insn-00bdedd8"></a> `00bdedd8` | `e8 0a 00 34` | cbz w8,0x00bdef34 | `CONDITIONAL_JUMP`
<a id="insn-00bdeddc"></a> `00bdeddc` | `f8 03 03 aa` | mov x24,x3 | `FALL_THROUGH`
<a id="insn-00bdede0"></a> `00bdede0` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdede4"></a> `00bdede4` | `33 04 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdede8"></a> `00bdede8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdedec"></a> `00bdedec` | `80 00 00 b5` | cbnz x0,0x00bdedfc | `CONDITIONAL_JUMP`
<a id="insn-00bdedf0"></a> `00bdedf0` | `a0 b6 ff b0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdedf4"></a> `00bdedf4` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bdedf8"></a> `00bdedf8` | `96 03 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdedfc"></a> `00bdedfc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee00"></a> `00bdee00` | `b4 03 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdee04"></a> `00bdee04` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdee08"></a> `00bdee08` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdee0c"></a> `00bdee0c` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdee10"></a> `00bdee10` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdee14"></a> `00bdee14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdee18"></a> `00bdee18` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdee1c"></a> `00bdee1c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdee20"></a> `00bdee20` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee24"></a> `00bdee24` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdee28"></a> `00bdee28` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdee2c"></a> `00bdee2c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdee30"></a> `00bdee30` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdee34"></a> `00bdee34` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdee38"></a> `00bdee38` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee3c"></a> `00bdee3c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdee40"></a> `00bdee40` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdee44"></a> `00bdee44` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdee48"></a> `00bdee48` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdee4c"></a> `00bdee4c` | `c9 2b 00 90` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdee50"></a> `00bdee50` | `01 6d 46 f9` | ldr x1,[x8, #0xcd8] | `FALL_THROUGH`
<a id="insn-00bdee54"></a> `00bdee54` | `22 7d 46 f9` | ldr x2,[x9, #0xcf8] | `FALL_THROUGH`
<a id="insn-00bdee58"></a> `00bdee58` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdee5c"></a> `00bdee5c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee60"></a> `00bdee60` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdee64"></a> `00bdee64` | `63 02 02 94` | bl 0x00c5f7f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdee68"></a> `00bdee68` | `f9 03 00 aa` | mov x25,x0 | `FALL_THROUGH`
<a id="insn-00bdee6c"></a> `00bdee6c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee70"></a> `00bdee70` | `50 03 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdee74"></a> `00bdee74` | `c0 0a 00 37` | tbnz w0,#0x0,0x00bdefcc | `CONDITIONAL_JUMP`
<a id="insn-00bdee78"></a> `00bdee78` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdee7c"></a> `00bdee7c` | `02 01 47 f9` | ldr x2,[x8, #0xe00] | `FALL_THROUGH`
<a id="insn-00bdee80"></a> `00bdee80` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee84"></a> `00bdee84` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bdee88"></a> `00bdee88` | `e3 03 15 aa` | mov x3,x21 | `FALL_THROUGH`
<a id="insn-00bdee8c"></a> `00bdee8c` | `e4 03 17 aa` | mov x4,x23 | `FALL_THROUGH`
<a id="insn-00bdee90"></a> `00bdee90` | `d1 eb e2 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdee94"></a> `00bdee94` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00bdee98"></a> `00bdee98` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdee9c"></a> `00bdee9c` | `45 03 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeea0"></a> `00bdeea0` | `20 07 00 37` | tbnz w0,#0x0,0x00bdef84 | `CONDITIONAL_JUMP`
<a id="insn-00bdeea4"></a> `00bdeea4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdeea8"></a> `00bdeea8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdeeac"></a> `00bdeeac` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bdeeb0"></a> `00bdeeb0` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdeeb4"></a> `00bdeeb4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdeeb8"></a> `00bdeeb8` | `78 06 00 b4` | cbz x24,0x00bdef84 | `CONDITIONAL_JUMP`
<a id="insn-00bdeebc"></a> `00bdeebc` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdeec0"></a> `00bdeec0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdeec4"></a> `00bdeec4` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdeec8"></a> `00bdeec8` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdeecc"></a> `00bdeecc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdeed0"></a> `00bdeed0` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdeed4"></a> `00bdeed4` | `02 f9 46 f9` | ldr x2,[x8, #0xdf0] | `FALL_THROUGH`
<a id="insn-00bdeed8"></a> `00bdeed8` | `fa 03 00 aa` | mov x26,x0 | `FALL_THROUGH`
<a id="insn-00bdeedc"></a> `00bdeedc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdeee0"></a> `00bdeee0` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bdeee4"></a> `00bdeee4` | `e3 03 1a aa` | mov x3,x26 | `FALL_THROUGH`
<a id="insn-00bdeee8"></a> `00bdeee8` | `bb eb e2 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeeec"></a> `00bdeeec` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdeef0"></a> `00bdeef0` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdeef4"></a> `00bdeef4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdeef8"></a> `00bdeef8` | `e1 03 1a aa` | mov x1,x26 | `FALL_THROUGH`
<a id="insn-00bdeefc"></a> `00bdeefc` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdef00"></a> `00bdef00` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdef04"></a> `00bdef04` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdef08"></a> `00bdef08` | `2a 03 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdef0c"></a> `00bdef0c` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdef10"></a> `00bdef10` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdef14"></a> `00bdef14` | `20 03 00 36` | tbz w0,#0x0,0x00bdef78 | `CONDITIONAL_JUMP`
<a id="insn-00bdef18"></a> `00bdef18` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdef1c"></a> `00bdef1c` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bdef20"></a> `00bdef20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdef24"></a> `00bdef24` | `2a 00 00 14` | b 0x00bdefcc | `UNCONDITIONAL_JUMP`
<a id="insn-00bdef28"></a> `00bdef28` | `00 b7 ff d0` | adrp x0,0x2c0000 | `FALL_THROUGH`
<a id="insn-00bdef2c"></a> `00bdef2c` | `00 78 20 91` | add x0,x0,#0x81e | `FALL_THROUGH`
<a id="insn-00bdef30"></a> `00bdef30` | `06 00 00 14` | b 0x00bdef48 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdef34"></a> `00bdef34` | `c0 b6 ff d0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bdef38"></a> `00bdef38` | `00 80 2f 91` | add x0,x0,#0xbe0 | `FALL_THROUGH`
<a id="insn-00bdef3c"></a> `00bdef3c` | `6d 02 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdef40"></a> `00bdef40` | `80 b9 ff f0` | adrp x0,0x311000 | `FALL_THROUGH`
<a id="insn-00bdef44"></a> `00bdef44` | `00 20 1b 91` | add x0,x0,#0x6c8 | `FALL_THROUGH`
<a id="insn-00bdef48"></a> `00bdef48` | `42 03 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdef4c"></a> `00bdef4c` | `f4 03 1f aa` | mov x20,xzr | `FALL_THROUGH`
<a id="insn-00bdef50"></a> `00bdef50` | `74 02 00 f9` | str x20,[x19] | `FALL_THROUGH`
<a id="insn-00bdef54"></a> `00bdef54` | `7f 0a 00 b9` | str wzr,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdef58"></a> `00bdef58` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdef5c"></a> `00bdef5c` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdef60"></a> `00bdef60` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdef64"></a> `00bdef64` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdef68"></a> `00bdef68` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdef6c"></a> `00bdef6c` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdef70"></a> `00bdef70` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bdef74"></a> `00bdef74` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bdef78"></a> `00bdef78` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdef7c"></a> `00bdef7c` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdef80"></a> `00bdef80` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdef84"></a> `00bdef84` | `59 02 00 b4` | cbz x25,0x00bdefcc | `CONDITIONAL_JUMP`
<a id="insn-00bdef88"></a> `00bdef88` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdef8c"></a> `00bdef8c` | `02 05 47 f9` | ldr x2,[x8, #0xe08] | `FALL_THROUGH`
<a id="insn-00bdef90"></a> `00bdef90` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdef94"></a> `00bdef94` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bdef98"></a> `00bdef98` | `8f eb e2 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bdef9c"></a> `00bdef9c` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdefa0"></a> `00bdefa0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdefa4"></a> `00bdefa4` | `03 03 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdefa8"></a> `00bdefa8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdefac"></a> `00bdefac` | `fa 03 00 2a` | mov w26,w0 | `FALL_THROUGH`
<a id="insn-00bdefb0"></a> `00bdefb0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdefb4"></a> `00bdefb4` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00bdefb8"></a> `00bdefb8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdefbc"></a> `00bdefbc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdefc0"></a> `00bdefc0` | `5f 03 00 72` | tst w26,#0x1 | `FALL_THROUGH`
<a id="insn-00bdefc4"></a> `00bdefc4` | `f8 13 98 9a` | csel x24,xzr,x24,ne | `FALL_THROUGH`
<a id="insn-00bdefc8"></a> `00bdefc8` | `02 00 00 14` | b 0x00bdefd0 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdefcc"></a> `00bdefcc` | `f8 03 1f aa` | mov x24,xzr | `FALL_THROUGH`
<a id="insn-00bdefd0"></a> `00bdefd0` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdefd4"></a> `00bdefd4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdefd8"></a> `00bdefd8` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdefdc"></a> `00bdefdc` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdefe0"></a> `00bdefe0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdefe4"></a> `00bdefe4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdefe8"></a> `00bdefe8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdefec"></a> `00bdefec` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bdeff0"></a> `00bdeff0` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdeff4"></a> `00bdeff4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdeff8"></a> `00bdeff8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdeffc"></a> `00bdeffc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf000"></a> `00bdf000` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdf004"></a> `00bdf004` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdf008"></a> `00bdf008` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf00c"></a> `00bdf00c` | `18 fa ff b4` | cbz x24,0x00bdef4c | `CONDITIONAL_JUMP`
<a id="insn-00bdf010"></a> `00bdf010` | `a8 03 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf014"></a> `00bdf014` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdf018"></a> `00bdf018` | `80 00 00 b5` | cbnz x0,0x00bdf028 | `CONDITIONAL_JUMP`
<a id="insn-00bdf01c"></a> `00bdf01c` | `a0 b6 ff 90` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdf020"></a> `00bdf020` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bdf024"></a> `00bdf024` | `0b 03 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf028"></a> `00bdf028` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bdf02c"></a> `00bdf02c` | `29 03 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdf030"></a> `00bdf030` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdf034"></a> `00bdf034` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdf038"></a> `00bdf038` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdf03c"></a> `00bdf03c` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdf040"></a> `00bdf040` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf044"></a> `00bdf044` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdf048"></a> `00bdf048` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdf04c"></a> `00bdf04c` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdf050"></a> `00bdf050` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdf054"></a> `00bdf054` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdf058"></a> `00bdf058` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdf05c"></a> `00bdf05c` | `bd ff ff 17` | b 0x00bdef50 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bdeda0`](#insn-00bdeda0) 範囲 `[['00bdeda0', '00bdedbf']]`
  - `CONDITIONAL_JUMP` [`00bdedbc`](#insn-00bdedbc) → [`00bdef28`](#insn-00bdef28)
  - `FALL_THROUGH` [`00bdedbc`](#insn-00bdedbc) → [`00bdedc0`](#insn-00bdedc0)
- ブロック [`00bdedc0`](#insn-00bdedc0) 範囲 `[['00bdedc0', '00bdedc7']]`
  - `CONDITIONAL_JUMP` [`00bdedc4`](#insn-00bdedc4) → [`00bdef28`](#insn-00bdef28)
  - `FALL_THROUGH` [`00bdedc4`](#insn-00bdedc4) → [`00bdedc8`](#insn-00bdedc8)
- ブロック [`00bdedc8`](#insn-00bdedc8) 範囲 `[['00bdedc8', '00bdedcf']]`
  - `CONDITIONAL_JUMP` [`00bdedcc`](#insn-00bdedcc) → [`00bdef28`](#insn-00bdef28)
  - `FALL_THROUGH` [`00bdedcc`](#insn-00bdedcc) → [`00bdedd0`](#insn-00bdedd0)
- ブロック [`00bdedd0`](#insn-00bdedd0) 範囲 `[['00bdedd0', '00bdeddb']]`
  - `CONDITIONAL_JUMP` [`00bdedd8`](#insn-00bdedd8) → [`00bdef34`](#insn-00bdef34)
  - `FALL_THROUGH` [`00bdedd8`](#insn-00bdedd8) → [`00bdeddc`](#insn-00bdeddc)
- ブロック [`00bdeddc`](#insn-00bdeddc) 範囲 `[['00bdeddc', '00bdedef']]`
  - `CONDITIONAL_JUMP` [`00bdedec`](#insn-00bdedec) → [`00bdedfc`](#insn-00bdedfc)
  - `FALL_THROUGH` [`00bdedec`](#insn-00bdedec) → [`00bdedf0`](#insn-00bdedf0)
- ブロック [`00bdedf0`](#insn-00bdedf0) 範囲 `[['00bdedf0', '00bdedfb']]`
  - `FALL_THROUGH` [`00bdedf8`](#insn-00bdedf8) → [`00bdedfc`](#insn-00bdedfc)
- ブロック [`00bdedfc`](#insn-00bdedfc) 範囲 `[['00bdedfc', '00bdee77']]`
  - `CONDITIONAL_JUMP` [`00bdee74`](#insn-00bdee74) → [`00bdefcc`](#insn-00bdefcc)
  - `FALL_THROUGH` [`00bdee74`](#insn-00bdee74) → [`00bdee78`](#insn-00bdee78)
- ブロック [`00bdee78`](#insn-00bdee78) 範囲 `[['00bdee78', '00bdeea3']]`
  - `CONDITIONAL_JUMP` [`00bdeea0`](#insn-00bdeea0) → [`00bdef84`](#insn-00bdef84)
  - `FALL_THROUGH` [`00bdeea0`](#insn-00bdeea0) → [`00bdeea4`](#insn-00bdeea4)
- ブロック [`00bdeea4`](#insn-00bdeea4) 範囲 `[['00bdeea4', '00bdeebb']]`
  - `CONDITIONAL_JUMP` [`00bdeeb8`](#insn-00bdeeb8) → [`00bdef84`](#insn-00bdef84)
  - `FALL_THROUGH` [`00bdeeb8`](#insn-00bdeeb8) → [`00bdeebc`](#insn-00bdeebc)
- ブロック [`00bdeebc`](#insn-00bdeebc) 範囲 `[['00bdeebc', '00bdef17']]`
  - `CONDITIONAL_JUMP` [`00bdef14`](#insn-00bdef14) → [`00bdef78`](#insn-00bdef78)
  - `FALL_THROUGH` [`00bdef14`](#insn-00bdef14) → [`00bdef18`](#insn-00bdef18)
- ブロック [`00bdef18`](#insn-00bdef18) 範囲 `[['00bdef18', '00bdef27']]`
  - `UNCONDITIONAL_JUMP` [`00bdef24`](#insn-00bdef24) → [`00bdefcc`](#insn-00bdefcc)
- ブロック [`00bdef28`](#insn-00bdef28) 範囲 `[['00bdef28', '00bdef33']]`
  - `UNCONDITIONAL_JUMP` [`00bdef30`](#insn-00bdef30) → [`00bdef48`](#insn-00bdef48)
- ブロック [`00bdef34`](#insn-00bdef34) 範囲 `[['00bdef34', '00bdef47']]`
  - `FALL_THROUGH` [`00bdef44`](#insn-00bdef44) → [`00bdef48`](#insn-00bdef48)
- ブロック [`00bdef48`](#insn-00bdef48) 範囲 `[['00bdef48', '00bdef4b']]`
  - `FALL_THROUGH` [`00bdef48`](#insn-00bdef48) → [`00bdef4c`](#insn-00bdef4c)
- ブロック [`00bdef4c`](#insn-00bdef4c) 範囲 `[['00bdef4c', '00bdef4f']]`
  - `FALL_THROUGH` [`00bdef4c`](#insn-00bdef4c) → [`00bdef50`](#insn-00bdef50)
- ブロック [`00bdef50`](#insn-00bdef50) 範囲 `[['00bdef50', '00bdef77']]`
- ブロック [`00bdef78`](#insn-00bdef78) 範囲 `[['00bdef78', '00bdef83']]`
  - `FALL_THROUGH` [`00bdef80`](#insn-00bdef80) → [`00bdef84`](#insn-00bdef84)
- ブロック [`00bdef84`](#insn-00bdef84) 範囲 `[['00bdef84', '00bdef87']]`
  - `CONDITIONAL_JUMP` [`00bdef84`](#insn-00bdef84) → [`00bdefcc`](#insn-00bdefcc)
  - `FALL_THROUGH` [`00bdef84`](#insn-00bdef84) → [`00bdef88`](#insn-00bdef88)
- ブロック [`00bdef88`](#insn-00bdef88) 範囲 `[['00bdef88', '00bdefcb']]`
  - `UNCONDITIONAL_JUMP` [`00bdefc8`](#insn-00bdefc8) → [`00bdefd0`](#insn-00bdefd0)
- ブロック [`00bdefcc`](#insn-00bdefcc) 範囲 `[['00bdefcc', '00bdefcf']]`
  - `FALL_THROUGH` [`00bdefcc`](#insn-00bdefcc) → [`00bdefd0`](#insn-00bdefd0)
- ブロック [`00bdefd0`](#insn-00bdefd0) 範囲 `[['00bdefd0', '00bdf00f']]`
  - `CONDITIONAL_JUMP` [`00bdf00c`](#insn-00bdf00c) → [`00bdef4c`](#insn-00bdef4c)
  - `FALL_THROUGH` [`00bdf00c`](#insn-00bdf00c) → [`00bdf010`](#insn-00bdf010)
- ブロック [`00bdf010`](#insn-00bdf010) 範囲 `[['00bdf010', '00bdf01b']]`
  - `CONDITIONAL_JUMP` [`00bdf018`](#insn-00bdf018) → [`00bdf028`](#insn-00bdf028)
  - `FALL_THROUGH` [`00bdf018`](#insn-00bdf018) → [`00bdf01c`](#insn-00bdf01c)
- ブロック [`00bdf01c`](#insn-00bdf01c) 範囲 `[['00bdf01c', '00bdf027']]`
  - `FALL_THROUGH` [`00bdf024`](#insn-00bdf024) → [`00bdf028`](#insn-00bdf028)
- ブロック [`00bdf028`](#insn-00bdf028) 範囲 `[['00bdf028', '00bdf05f']]`
  - `UNCONDITIONAL_JUMP` [`00bdf05c`](#insn-00bdf05c) → [`00bdef50`](#insn-00bdef50)

## 命令位置別の参照

- [`00bdeda0`](#insn-00bdeda0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeda4`](#insn-00bdeda4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeda8`](#insn-00bdeda8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedac`](#insn-00bdedac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedb0`](#insn-00bdedb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedbc`](#insn-00bdedbc) → [`00bdef28`](#insn-00bdef28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedc4`](#insn-00bdedc4) → [`00bdef28`](#insn-00bdef28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedcc`](#insn-00bdedcc) → [`00bdef28`](#insn-00bdef28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedd4`](#insn-00bdedd4) → `01156ea8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdedd8`](#insn-00bdedd8) → [`00bdef34`](#insn-00bdef34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdede4`](#insn-00bdede4) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdedec`](#insn-00bdedec) → [`00bdedfc`](#insn-00bdedfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdedf4`](#insn-00bdedf4) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdedf8`](#insn-00bdedf8) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdee00`](#insn-00bdee00) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdee50`](#insn-00bdee50) → `01156cd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdee54`](#insn-00bdee54) → `01156cf8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdee64`](#insn-00bdee64) → [`00c5f7f0`](../00c5f/00c5f7f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f7f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdee70`](#insn-00bdee70) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdee74`](#insn-00bdee74) → [`00bdefcc`](#insn-00bdefcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdee7c`](#insn-00bdee7c) → `01156e00`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdee90`](#insn-00bdee90) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bdee9c`](#insn-00bdee9c) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdeea0`](#insn-00bdeea0) → [`00bdef84`](#insn-00bdef84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeeb8`](#insn-00bdeeb8) → [`00bdef84`](#insn-00bdef84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdeed4`](#insn-00bdeed4) → `01156df0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdeee8`](#insn-00bdeee8) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bdef08`](#insn-00bdef08) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdef14`](#insn-00bdef14) → [`00bdef78`](#insn-00bdef78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef24`](#insn-00bdef24) → [`00bdefcc`](#insn-00bdefcc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef2c`](#insn-00bdef2c) → `002c081e`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdef30`](#insn-00bdef30) → [`00bdef48`](#insn-00bdef48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef38`](#insn-00bdef38) → `002b8be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdef3c`](#insn-00bdef3c) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdef44`](#insn-00bdef44) → `003116c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdef48`](#insn-00bdef48) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdef60`](#insn-00bdef60) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef64`](#insn-00bdef64) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef68`](#insn-00bdef68) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef6c`](#insn-00bdef6c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef84`](#insn-00bdef84) → [`00bdefcc`](#insn-00bdefcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdef8c`](#insn-00bdef8c) → `01156e08`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdef98`](#insn-00bdef98) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bdefa4`](#insn-00bdefa4) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdefc8`](#insn-00bdefc8) → [`00bdefd0`](#insn-00bdefd0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf00c`](#insn-00bdf00c) → [`00bdef4c`](#insn-00bdef4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf010`](#insn-00bdf010) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf018`](#insn-00bdf018) → [`00bdf028`](#insn-00bdf028) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdf020`](#insn-00bdf020) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdf024`](#insn-00bdf024) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdf02c`](#insn-00bdf02c) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdf05c`](#insn-00bdf05c) → [`00bdef50`](#insn-00bdef50) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdeda0`](#insn-00bdeda0)

~~~json
{
  "source": "00bdeda0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeda4`](#insn-00bdeda4)

~~~json
{
  "source": "00bdeda4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeda8`](#insn-00bdeda8)

~~~json
{
  "source": "00bdeda8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedac`](#insn-00bdedac)

~~~json
{
  "source": "00bdedac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedb0`](#insn-00bdedb0)

~~~json
{
  "source": "00bdedb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedbc`](#insn-00bdedbc)

~~~json
{
  "source": "00bdedbc",
  "target": "00bdef28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedc4`](#insn-00bdedc4)

~~~json
{
  "source": "00bdedc4",
  "target": "00bdef28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedcc`](#insn-00bdedcc)

~~~json
{
  "source": "00bdedcc",
  "target": "00bdef28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedd4`](#insn-00bdedd4)

~~~json
{
  "source": "00bdedd4",
  "target": "01156ea8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ea8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdedd8`](#insn-00bdedd8)

~~~json
{
  "source": "00bdedd8",
  "target": "00bdef34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdede4`](#insn-00bdede4)

~~~json
{
  "source": "00bdede4",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdedec`](#insn-00bdedec)

~~~json
{
  "source": "00bdedec",
  "target": "00bdedfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdedf4`](#insn-00bdedf4)

~~~json
{
  "source": "00bdedf4",
  "target": "002b32cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b32cc",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b32cc",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdedf8`](#insn-00bdedf8)

~~~json
{
  "source": "00bdedf8",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee00`](#insn-00bdee00)

~~~json
{
  "source": "00bdee00",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee50`](#insn-00bdee50)

~~~json
{
  "source": "00bdee50",
  "target": "01156cd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156cd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdee54`](#insn-00bdee54)

~~~json
{
  "source": "00bdee54",
  "target": "01156cf8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156cf8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdee64`](#insn-00bdee64)

~~~json
{
  "source": "00bdee64",
  "target": "00c5f7f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee70`](#insn-00bdee70)

~~~json
{
  "source": "00bdee70",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee74`](#insn-00bdee74)

~~~json
{
  "source": "00bdee74",
  "target": "00bdefcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdee7c`](#insn-00bdee7c)

~~~json
{
  "source": "00bdee7c",
  "target": "01156e00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e00",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdee90`](#insn-00bdee90)

~~~json
{
  "source": "00bdee90",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdee9c`](#insn-00bdee9c)

~~~json
{
  "source": "00bdee9c",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdeea0`](#insn-00bdeea0)

~~~json
{
  "source": "00bdeea0",
  "target": "00bdef84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeeb8`](#insn-00bdeeb8)

~~~json
{
  "source": "00bdeeb8",
  "target": "00bdef84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdeed4`](#insn-00bdeed4)

~~~json
{
  "source": "00bdeed4",
  "target": "01156df0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156df0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdeee8`](#insn-00bdeee8)

~~~json
{
  "source": "00bdeee8",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdef08`](#insn-00bdef08)

~~~json
{
  "source": "00bdef08",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdef14`](#insn-00bdef14)

~~~json
{
  "source": "00bdef14",
  "target": "00bdef78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef24`](#insn-00bdef24)

~~~json
{
  "source": "00bdef24",
  "target": "00bdefcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef2c`](#insn-00bdef2c)

~~~json
{
  "source": "00bdef2c",
  "target": "002c081e",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c081e",
  "offset": 0,
  "size": 37,
  "datatype": "string",
  "bytes": "70726f76696465725f69642026262069645f746f6b656e202626207261775f6e",
  "capture_start": "002c081e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdef30`](#insn-00bdef30)

~~~json
{
  "source": "00bdef30",
  "target": "00bdef48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef38`](#insn-00bdef38)

~~~json
{
  "source": "00bdef38",
  "target": "002b8be0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b8be0",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "675f6d6574686f64735f63616368656400",
  "capture_start": "002b8be0",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdef3c`](#insn-00bdef3c)

~~~json
{
  "source": "00bdef3c",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdef44`](#insn-00bdef44)

~~~json
{
  "source": "00bdef44",
  "target": "003116c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "003116c8",
  "offset": 0,
  "size": 97,
  "datatype": "string",
  "bytes": "4669726562617365204175746820776173206e6f7420696e697469616c697a65",
  "capture_start": "003116c8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdef48`](#insn-00bdef48)

~~~json
{
  "source": "00bdef48",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdef60`](#insn-00bdef60)

~~~json
{
  "source": "00bdef60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef64`](#insn-00bdef64)

~~~json
{
  "source": "00bdef64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef68`](#insn-00bdef68)

~~~json
{
  "source": "00bdef68",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef6c`](#insn-00bdef6c)

~~~json
{
  "source": "00bdef6c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef84`](#insn-00bdef84)

~~~json
{
  "source": "00bdef84",
  "target": "00bdefcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdef8c`](#insn-00bdef8c)

~~~json
{
  "source": "00bdef8c",
  "target": "01156e08",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e08",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdef98`](#insn-00bdef98)

~~~json
{
  "source": "00bdef98",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdefa4`](#insn-00bdefa4)

~~~json
{
  "source": "00bdefa4",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdefc8`](#insn-00bdefc8)

~~~json
{
  "source": "00bdefc8",
  "target": "00bdefd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf00c`](#insn-00bdf00c)

~~~json
{
  "source": "00bdf00c",
  "target": "00bdef4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf010`](#insn-00bdf010)

~~~json
{
  "source": "00bdf010",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf018`](#insn-00bdf018)

~~~json
{
  "source": "00bdf018",
  "target": "00bdf028",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdf020`](#insn-00bdf020)

~~~json
{
  "source": "00bdf020",
  "target": "002b32cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b32cc",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b32cc",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdf024`](#insn-00bdf024)

~~~json
{
  "source": "00bdf024",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf02c`](#insn-00bdf02c)

~~~json
{
  "source": "00bdf02c",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdf05c`](#insn-00bdf05c)

~~~json
{
  "source": "00bdf05c",
  "target": "00bdef50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

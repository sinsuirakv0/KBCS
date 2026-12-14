# 00bdebdc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdb2a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-f742dc87b822012e47d87c152cd087a4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdebdc",
  "name": "_ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_",
  "size": 452,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2d012b2e84bf28c31cc6e859e6d2515b2506bd3998ca204a8791d77cddc22381",
  "source_text_sha256": "2d012b2e84bf28c31cc6e859e6d2515b2506bd3998ca204a8791d77cddc22381",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdebdc",
        "00bded9f"
      ]
    ],
    "bytes_sha256": "3b561a18e66ce4692d27607d36dac651756224735e1241422c3679c7bd19fe1f",
    "instruction_count": 113,
    "instruction_bytes": 452,
    "body_bytes": 452,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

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
"provider_id && id_token && access_token"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2014 bytes

~~~c

void _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_
               (undefined8 *param_1,long param_2,long param_3,long param_4)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  ulong uVar6;
  long lVar7;
  char *pcVar8;
  
  if (((param_2 == 0) || (param_3 == 0)) || (param_4 == 0)) {
    pcVar8 = "provider_id && id_token && access_token";
  }
  else {
    if (DAT_01156ea8 != '\0') {
      lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar1 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
      uVar3 = (**(code **)(*plVar2 + 0x538))(plVar2,param_2);
      uVar4 = (**(code **)(*plVar2 + 0x538))(plVar2,param_3);
      uVar5 = (**(code **)(*plVar2 + 0x538))(plVar2,param_4);
      lVar1 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                        (plVar2,DAT_01156cd8,DAT_01156ce8,uVar3,uVar4,uVar5);
      uVar6 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar4);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar5);
      uVar3 = 0;
      if (((uVar6 & 1) == 0) && (lVar1 != 0)) {
        lVar7 = _ZN8firebase10app_common9GetAnyAppEv();
        if (lVar7 == 0) {
          _ZN8firebase9LogAssertEPKcz("app != nullptr");
        }
        plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar7);
        uVar3 = (**(code **)(*plVar2 + 0xa8))(plVar2,lVar1);
        (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
      }
      goto LAB_00bded78;
    }
    _ZN8firebase8LogErrorEPKcz("g_methods_cached");
    pcVar8 = 
    "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
    ;
  }
  _ZN8firebase9LogAssertEPKcz(pcVar8);
  uVar3 = 0;
LAB_00bded78:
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
<a id="insn-00bdebdc"></a> `00bdebdc` | `f9 0f 1b f8` | str x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bdebe0"></a> `00bdebe0` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdebe4"></a> `00bdebe4` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdebe8"></a> `00bdebe8` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdebec"></a> `00bdebec` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bdebf0"></a> `00bdebf0` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bdebf4"></a> `00bdebf4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdebf8"></a> `00bdebf8` | `c0 0a 00 b4` | cbz x0,0x00bded50 | `CONDITIONAL_JUMP`
<a id="insn-00bdebfc"></a> `00bdebfc` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bdec00"></a> `00bdec00` | `81 0a 00 b4` | cbz x1,0x00bded50 | `CONDITIONAL_JUMP`
<a id="insn-00bdec04"></a> `00bdec04` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00bdec08"></a> `00bdec08` | `42 0a 00 b4` | cbz x2,0x00bded50 | `CONDITIONAL_JUMP`
<a id="insn-00bdec0c"></a> `00bdec0c` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdec10"></a> `00bdec10` | `08 a1 7a 39` | ldrb w8,[x8, #0xea8] | `FALL_THROUGH`
<a id="insn-00bdec14"></a> `00bdec14` | `48 0a 00 34` | cbz w8,0x00bded5c | `CONDITIONAL_JUMP`
<a id="insn-00bdec18"></a> `00bdec18` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdec1c"></a> `00bdec1c` | `a5 04 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdec20"></a> `00bdec20` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdec24"></a> `00bdec24` | `80 00 00 b5` | cbnz x0,0x00bdec34 | `CONDITIONAL_JUMP`
<a id="insn-00bdec28"></a> `00bdec28` | `a0 b6 ff b0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bdec2c"></a> `00bdec2c` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bdec30"></a> `00bdec30` | `08 04 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bdec34"></a> `00bdec34` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdec38"></a> `00bdec38` | `26 04 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdec3c"></a> `00bdec3c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdec40"></a> `00bdec40` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdec44"></a> `00bdec44` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bdec48"></a> `00bdec48` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdec4c"></a> `00bdec4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdec50"></a> `00bdec50` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdec54"></a> `00bdec54` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdec58"></a> `00bdec58` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdec5c"></a> `00bdec5c` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdec60"></a> `00bdec60` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdec64"></a> `00bdec64` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdec68"></a> `00bdec68` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdec6c"></a> `00bdec6c` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdec70"></a> `00bdec70` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdec74"></a> `00bdec74` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdec78"></a> `00bdec78` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdec7c"></a> `00bdec7c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdec80"></a> `00bdec80` | `c8 2b 00 90` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdec84"></a> `00bdec84` | `c9 2b 00 90` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdec88"></a> `00bdec88` | `01 6d 46 f9` | ldr x1,[x8, #0xcd8] | `FALL_THROUGH`
<a id="insn-00bdec8c"></a> `00bdec8c` | `22 75 46 f9` | ldr x2,[x9, #0xce8] | `FALL_THROUGH`
<a id="insn-00bdec90"></a> `00bdec90` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bdec94"></a> `00bdec94` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdec98"></a> `00bdec98` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdec9c"></a> `00bdec9c` | `e4 03 15 aa` | mov x4,x21 | `FALL_THROUGH`
<a id="insn-00bdeca0"></a> `00bdeca0` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-00bdeca4"></a> `00bdeca4` | `d3 02 02 94` | bl 0x00c5f7f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdeca8"></a> `00bdeca8` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdecac"></a> `00bdecac` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdecb0"></a> `00bdecb0` | `c0 03 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdecb4"></a> `00bdecb4` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdecb8"></a> `00bdecb8` | `f9 03 00 2a` | mov w25,w0 | `FALL_THROUGH`
<a id="insn-00bdecbc"></a> `00bdecbc` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdecc0"></a> `00bdecc0` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdecc4"></a> `00bdecc4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdecc8"></a> `00bdecc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdeccc"></a> `00bdeccc` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdecd0"></a> `00bdecd0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdecd4"></a> `00bdecd4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00bdecd8"></a> `00bdecd8` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdecdc"></a> `00bdecdc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdece0"></a> `00bdece0` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-00bdece4"></a> `00bdece4` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bdece8"></a> `00bdece8` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bdecec"></a> `00bdecec` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdecf0"></a> `00bdecf0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdecf4"></a> `00bdecf4` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdecf8"></a> `00bdecf8` | `19 04 00 37` | tbnz w25,#0x0,0x00bded78 | `CONDITIONAL_JUMP`
<a id="insn-00bdecfc"></a> `00bdecfc` | `f4 03 00 b4` | cbz x20,0x00bded78 | `CONDITIONAL_JUMP`
<a id="insn-00bded00"></a> `00bded00` | `6c 04 02 94` | bl 0x00c5feb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bded04"></a> `00bded04` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bded08"></a> `00bded08` | `80 00 00 b5` | cbnz x0,0x00bded18 | `CONDITIONAL_JUMP`
<a id="insn-00bded0c"></a> `00bded0c` | `a0 b6 ff b0` | adrp x0,0x2b3000 | `FALL_THROUGH`
<a id="insn-00bded10"></a> `00bded10` | `00 30 0b 91` | add x0,x0,#0x2cc | `FALL_THROUGH`
<a id="insn-00bded14"></a> `00bded14` | `cf 03 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bded18"></a> `00bded18` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bded1c"></a> `00bded1c` | `ed 03 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bded20"></a> `00bded20` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bded24"></a> `00bded24` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bded28"></a> `00bded28` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bded2c"></a> `00bded2c` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bded30"></a> `00bded30` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bded34"></a> `00bded34` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bded38"></a> `00bded38` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bded3c"></a> `00bded3c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bded40"></a> `00bded40` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bded44"></a> `00bded44` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bded48"></a> `00bded48` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bded4c"></a> `00bded4c` | `0b 00 00 14` | b 0x00bded78 | `UNCONDITIONAL_JUMP`
<a id="insn-00bded50"></a> `00bded50` | `60 b6 ff d0` | adrp x0,0x2ac000 | `FALL_THROUGH`
<a id="insn-00bded54"></a> `00bded54` | `00 b8 3f 91` | add x0,x0,#0xfee | `FALL_THROUGH`
<a id="insn-00bded58"></a> `00bded58` | `06 00 00 14` | b 0x00bded70 | `UNCONDITIONAL_JUMP`
<a id="insn-00bded5c"></a> `00bded5c` | `c0 b6 ff d0` | adrp x0,0x2b8000 | `FALL_THROUGH`
<a id="insn-00bded60"></a> `00bded60` | `00 80 2f 91` | add x0,x0,#0xbe0 | `FALL_THROUGH`
<a id="insn-00bded64"></a> `00bded64` | `e3 02 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bded68"></a> `00bded68` | `80 b9 ff f0` | adrp x0,0x311000 | `FALL_THROUGH`
<a id="insn-00bded6c"></a> `00bded6c` | `00 20 1b 91` | add x0,x0,#0x6c8 | `FALL_THROUGH`
<a id="insn-00bded70"></a> `00bded70` | `b8 03 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bded74"></a> `00bded74` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bded78"></a> `00bded78` | `75 02 00 f9` | str x21,[x19] | `FALL_THROUGH`
<a id="insn-00bded7c"></a> `00bded7c` | `7f 0a 00 b9` | str wzr,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bded80"></a> `00bded80` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bded84"></a> `00bded84` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bded88"></a> `00bded88` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bded8c"></a> `00bded8c` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bded90"></a> `00bded90` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bded94"></a> `00bded94` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bded98"></a> `00bded98` | `f9 07 45 f8` | ldr x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bded9c"></a> `00bded9c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdebdc`](#insn-00bdebdc) 範囲 `[['00bdebdc', '00bdebfb']]`
  - `CONDITIONAL_JUMP` [`00bdebf8`](#insn-00bdebf8) → [`00bded50`](#insn-00bded50)
  - `FALL_THROUGH` [`00bdebf8`](#insn-00bdebf8) → [`00bdebfc`](#insn-00bdebfc)
- ブロック [`00bdebfc`](#insn-00bdebfc) 範囲 `[['00bdebfc', '00bdec03']]`
  - `CONDITIONAL_JUMP` [`00bdec00`](#insn-00bdec00) → [`00bded50`](#insn-00bded50)
  - `FALL_THROUGH` [`00bdec00`](#insn-00bdec00) → [`00bdec04`](#insn-00bdec04)
- ブロック [`00bdec04`](#insn-00bdec04) 範囲 `[['00bdec04', '00bdec0b']]`
  - `CONDITIONAL_JUMP` [`00bdec08`](#insn-00bdec08) → [`00bded50`](#insn-00bded50)
  - `FALL_THROUGH` [`00bdec08`](#insn-00bdec08) → [`00bdec0c`](#insn-00bdec0c)
- ブロック [`00bdec0c`](#insn-00bdec0c) 範囲 `[['00bdec0c', '00bdec17']]`
  - `CONDITIONAL_JUMP` [`00bdec14`](#insn-00bdec14) → [`00bded5c`](#insn-00bded5c)
  - `FALL_THROUGH` [`00bdec14`](#insn-00bdec14) → [`00bdec18`](#insn-00bdec18)
- ブロック [`00bdec18`](#insn-00bdec18) 範囲 `[['00bdec18', '00bdec27']]`
  - `CONDITIONAL_JUMP` [`00bdec24`](#insn-00bdec24) → [`00bdec34`](#insn-00bdec34)
  - `FALL_THROUGH` [`00bdec24`](#insn-00bdec24) → [`00bdec28`](#insn-00bdec28)
- ブロック [`00bdec28`](#insn-00bdec28) 範囲 `[['00bdec28', '00bdec33']]`
  - `FALL_THROUGH` [`00bdec30`](#insn-00bdec30) → [`00bdec34`](#insn-00bdec34)
- ブロック [`00bdec34`](#insn-00bdec34) 範囲 `[['00bdec34', '00bdecfb']]`
  - `CONDITIONAL_JUMP` [`00bdecf8`](#insn-00bdecf8) → [`00bded78`](#insn-00bded78)
  - `FALL_THROUGH` [`00bdecf8`](#insn-00bdecf8) → [`00bdecfc`](#insn-00bdecfc)
- ブロック [`00bdecfc`](#insn-00bdecfc) 範囲 `[['00bdecfc', '00bdecff']]`
  - `CONDITIONAL_JUMP` [`00bdecfc`](#insn-00bdecfc) → [`00bded78`](#insn-00bded78)
  - `FALL_THROUGH` [`00bdecfc`](#insn-00bdecfc) → [`00bded00`](#insn-00bded00)
- ブロック [`00bded00`](#insn-00bded00) 範囲 `[['00bded00', '00bded0b']]`
  - `CONDITIONAL_JUMP` [`00bded08`](#insn-00bded08) → [`00bded18`](#insn-00bded18)
  - `FALL_THROUGH` [`00bded08`](#insn-00bded08) → [`00bded0c`](#insn-00bded0c)
- ブロック [`00bded0c`](#insn-00bded0c) 範囲 `[['00bded0c', '00bded17']]`
  - `FALL_THROUGH` [`00bded14`](#insn-00bded14) → [`00bded18`](#insn-00bded18)
- ブロック [`00bded18`](#insn-00bded18) 範囲 `[['00bded18', '00bded4f']]`
  - `UNCONDITIONAL_JUMP` [`00bded4c`](#insn-00bded4c) → [`00bded78`](#insn-00bded78)
- ブロック [`00bded50`](#insn-00bded50) 範囲 `[['00bded50', '00bded5b']]`
  - `UNCONDITIONAL_JUMP` [`00bded58`](#insn-00bded58) → [`00bded70`](#insn-00bded70)
- ブロック [`00bded5c`](#insn-00bded5c) 範囲 `[['00bded5c', '00bded6f']]`
  - `FALL_THROUGH` [`00bded6c`](#insn-00bded6c) → [`00bded70`](#insn-00bded70)
- ブロック [`00bded70`](#insn-00bded70) 範囲 `[['00bded70', '00bded77']]`
  - `FALL_THROUGH` [`00bded74`](#insn-00bded74) → [`00bded78`](#insn-00bded78)
- ブロック [`00bded78`](#insn-00bded78) 範囲 `[['00bded78', '00bded9f']]`

## 命令位置別の参照

- [`00bdebdc`](#insn-00bdebdc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebe0`](#insn-00bdebe0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebe4`](#insn-00bdebe4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebe8`](#insn-00bdebe8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebec`](#insn-00bdebec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdebf8`](#insn-00bdebf8) → [`00bded50`](#insn-00bded50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdec00`](#insn-00bdec00) → [`00bded50`](#insn-00bded50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdec08`](#insn-00bdec08) → [`00bded50`](#insn-00bded50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdec10`](#insn-00bdec10) → `01156ea8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdec14`](#insn-00bdec14) → [`00bded5c`](#insn-00bded5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdec1c`](#insn-00bdec1c) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdec24`](#insn-00bdec24) → [`00bdec34`](#insn-00bdec34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdec2c`](#insn-00bdec2c) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdec30`](#insn-00bdec30) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bdec38`](#insn-00bdec38) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdec88`](#insn-00bdec88) → `01156cd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdec8c`](#insn-00bdec8c) → `01156ce8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdeca4`](#insn-00bdeca4) → [`00c5f7f0`](../00c5f/00c5f7f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f7f0` · 推定シンボル `None` · 推定型 `None`
- [`00bdecb0`](#insn-00bdecb0) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdecf8`](#insn-00bdecf8) → [`00bded78`](#insn-00bded78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdecfc`](#insn-00bdecfc) → [`00bded78`](#insn-00bded78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded00`](#insn-00bded00) → [`00c5feb0`](../00c5f/00c5feb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5feb0` · 推定シンボル `None` · 推定型 `None`
- [`00bded08`](#insn-00bded08) → [`00bded18`](#insn-00bded18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded10`](#insn-00bded10) → `002b32cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded14`](#insn-00bded14) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bded1c`](#insn-00bded1c) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bded4c`](#insn-00bded4c) → [`00bded78`](#insn-00bded78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded54`](#insn-00bded54) → `002acfee`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded58`](#insn-00bded58) → [`00bded70`](#insn-00bded70) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded60`](#insn-00bded60) → `002b8be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded64`](#insn-00bded64) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bded6c`](#insn-00bded6c) → `003116c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bded70`](#insn-00bded70) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bded88`](#insn-00bded88) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded8c`](#insn-00bded8c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded90`](#insn-00bded90) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bded94`](#insn-00bded94) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdebdc`](#insn-00bdebdc)

~~~json
{
  "source": "00bdebdc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebe0`](#insn-00bdebe0)

~~~json
{
  "source": "00bdebe0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebe4`](#insn-00bdebe4)

~~~json
{
  "source": "00bdebe4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebe8`](#insn-00bdebe8)

~~~json
{
  "source": "00bdebe8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebec`](#insn-00bdebec)

~~~json
{
  "source": "00bdebec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdebf8`](#insn-00bdebf8)

~~~json
{
  "source": "00bdebf8",
  "target": "00bded50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdec00`](#insn-00bdec00)

~~~json
{
  "source": "00bdec00",
  "target": "00bded50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdec08`](#insn-00bdec08)

~~~json
{
  "source": "00bdec08",
  "target": "00bded50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdec10`](#insn-00bdec10)

~~~json
{
  "source": "00bdec10",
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
- 参照命令 [`00bdec14`](#insn-00bdec14)

~~~json
{
  "source": "00bdec14",
  "target": "00bded5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdec1c`](#insn-00bdec1c)

~~~json
{
  "source": "00bdec1c",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdec24`](#insn-00bdec24)

~~~json
{
  "source": "00bdec24",
  "target": "00bdec34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdec2c`](#insn-00bdec2c)

~~~json
{
  "source": "00bdec2c",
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
- 参照命令 [`00bdec30`](#insn-00bdec30)

~~~json
{
  "source": "00bdec30",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdec38`](#insn-00bdec38)

~~~json
{
  "source": "00bdec38",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdec88`](#insn-00bdec88)

~~~json
{
  "source": "00bdec88",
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
- 参照命令 [`00bdec8c`](#insn-00bdec8c)

~~~json
{
  "source": "00bdec8c",
  "target": "01156ce8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ce8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdeca4`](#insn-00bdeca4)

~~~json
{
  "source": "00bdeca4",
  "target": "00c5f7f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdecb0`](#insn-00bdecb0)

~~~json
{
  "source": "00bdecb0",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdecf8`](#insn-00bdecf8)

~~~json
{
  "source": "00bdecf8",
  "target": "00bded78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdecfc`](#insn-00bdecfc)

~~~json
{
  "source": "00bdecfc",
  "target": "00bded78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded00`](#insn-00bded00)

~~~json
{
  "source": "00bded00",
  "target": "00c5feb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded08`](#insn-00bded08)

~~~json
{
  "source": "00bded08",
  "target": "00bded18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded10`](#insn-00bded10)

~~~json
{
  "source": "00bded10",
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
- 参照命令 [`00bded14`](#insn-00bded14)

~~~json
{
  "source": "00bded14",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded1c`](#insn-00bded1c)

~~~json
{
  "source": "00bded1c",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded4c`](#insn-00bded4c)

~~~json
{
  "source": "00bded4c",
  "target": "00bded78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded54`](#insn-00bded54)

~~~json
{
  "source": "00bded54",
  "target": "002acfee",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002acfee",
  "offset": 0,
  "size": 40,
  "datatype": "string",
  "bytes": "70726f76696465725f69642026262069645f746f6b656e202626206163636573",
  "capture_start": "002acfee",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bded58`](#insn-00bded58)

~~~json
{
  "source": "00bded58",
  "target": "00bded70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded60`](#insn-00bded60)

~~~json
{
  "source": "00bded60",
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
- 参照命令 [`00bded64`](#insn-00bded64)

~~~json
{
  "source": "00bded64",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded6c`](#insn-00bded6c)

~~~json
{
  "source": "00bded6c",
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
- 参照命令 [`00bded70`](#insn-00bded70)

~~~json
{
  "source": "00bded70",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bded88`](#insn-00bded88)

~~~json
{
  "source": "00bded88",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded8c`](#insn-00bded8c)

~~~json
{
  "source": "00bded8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded90`](#insn-00bded90)

~~~json
{
  "source": "00bded90",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bded94`](#insn-00bded94)

~~~json
{
  "source": "00bded94",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

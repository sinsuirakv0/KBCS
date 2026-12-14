# 00bbfca8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bbc36c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-75f43b7c9f3f1086ba9cf6b38640f2a0)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbfca8",
  "name": "_ZN8firebase9messaging9TerminateEv",
  "size": 800,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "df67067560f713d96118007a937ea427bcce270c5914284ebe42e34a24c37dd7",
  "source_text_sha256": "df67067560f713d96118007a937ea427bcce270c5914284ebe42e34a24c37dd7",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbfca8",
        "00bbffc7"
      ]
    ],
    "bytes_sha256": "dc41068aa04e7ce3bdf1beced5f855e623efb6558e7baa984ae2924603e73e0d",
    "instruction_count": 200,
    "instruction_bytes": 800,
    "body_bytes": 800,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c62090](../00c62/00c62090.md)

## 呼び出し先

- [00bbf7a0](../00bbf/00bbf7a0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5e420](../00c5e/00c5e420.md)
- [00c5ec50](../00c5e/00c5ec50.md)
- [00c5ece0](../00c5e/00c5ece0.md)
- [00c5eeb0](../00c5e/00c5eeb0.md)
- [00c5f650](../00c5f/00c5f650.md)
- [00c5f660](../00c5f/00c5f660.md)
- [00c5f6e0](../00c5f/00c5f6e0.md)
- [00c5f6f0](../00c5f/00c5f6f0.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fb50](../00c5f/00c5fb50.md)
- [00c5fc20](../00c5f/00c5fc20.md)
- [00c5fc50](../00c5f/00c5fc50.md)
- [00c5fcd0](../00c5f/00c5fcd0.md)
- [00c602e0](../00c60/00c602e0.md)
- [00c61ee0](../00c61/00c61ee0.md)
- [00c61f00](../00c61/00c61f00.md)
- [00c62080](../00c62/00c62080.md)
- [00c621d0](../00c62/00c621d0.md)
- [00c62270](../00c62/00c62270.md)
- [00c62280](../00c62/00c62280.md)
- [00c62290](../00c62/00c62290.md)

## 関連文字列（未確認候補）

~~~text
"Messaging"
"Messaging already shut down."
"storage_file != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 4898 bytes

~~~c

void _ZN8firebase9messaging9TerminateEv(void)

{
  void *pvVar1;
  undefined8 *puVar2;
  int __fd;
  long *plVar3;
  FILE *__stream;
  byte *pbVar4;
  byte *pbVar5;
  byte *pbVar6;
  
  if (DAT_01156510 != 0) {
    _ZN8firebase9messaging8internal38UnregisterTerminateOnDefaultAppDestroyEv();
    plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(DAT_01156510);
    _ZN8firebase4util15CancelCallbacksEP7_JNIEnvPKc(plVar3,"Messaging");
    _ZN8firebase5Mutex7AcquireEv(&DAT_01156408);
    DAT_01156510 = 0;
    _ZN8firebase5Mutex7ReleaseEv(&DAT_01156408);
    if ((*DAT_01156540 & 1) == 0) {
                    /* try { // try from 00bbfd14 to 00cbfd9b has its CatchHandler @ 00bbfe80 */
      pbVar4 = DAT_01156540 + 1;
    }
    else {
      pbVar4 = *(byte **)(DAT_01156540 + 0x10);
    }
    __fd = _ZN8firebase9messaging10FileLocker11AcquireLockEPKc(pbVar4);
    if ((*DAT_01156518 & 1) == 0) {
      pbVar5 = DAT_01156518 + 1;
    }
    else {
      pbVar5 = *(byte **)(DAT_01156518 + 0x10);
    }
    __stream = fopen((char *)pbVar5,"a");
    if (__stream == (FILE *)0x0) {
      _ZN8firebase9LogAssertEPKcz("storage_file != nullptr");
    }
    else {
      fclose(__stream);
    }
                    /* try { // try from 00bbfd9c to 00cbff4f has its CatchHandler @ 00bbfbc0 */
    if (-1 < __fd) {
      remove((char *)pbVar4);
      close(__fd);
      if (DAT_01156508 != (void *)0x0) {
        _ZN8firebase5Mutex7ReleaseEv();
      }
    }
    if (__stream != (FILE *)0x0) {
      pthread_cond_signal((pthread_cond_t *)&DAT_01156578);
      pthread_join(DAT_011565a8,(void **)0x0);
      pthread_mutex_destroy((pthread_mutex_t *)&DAT_01156550);
      pthread_cond_destroy((pthread_cond_t *)&DAT_01156578);
    }
    pvVar1 = DAT_01156520;
    if (DAT_01156520 != (void *)0x0) {
      _ZN8firebase5MutexD1Ev(DAT_01156520);
      _ZdlPv(pvVar1);
    }
    pvVar1 = DAT_01156508;
    DAT_01156520 = (void *)0x0;
    if (DAT_01156508 != (void *)0x0) {
      _ZN8firebase5MutexD1Ev(DAT_01156508);
      _ZdlPv(pvVar1);
    }
    puVar2 = DAT_01156528;
    DAT_01156508 = (void *)0x0;
    if (DAT_01156528 != (undefined8 *)0x0) {
      pbVar4 = (byte *)*DAT_01156528;
      if (pbVar4 != (byte *)0x0) {
        pbVar6 = (byte *)DAT_01156528[1];
        pbVar5 = pbVar4;
        if (pbVar6 != pbVar4) {
          do {
            _ZN8firebase12FutureHandleD2Ev(pbVar6 + -0x10);
            pbVar5 = pbVar6 + -0x28;
            if ((*pbVar5 & 1) != 0) {
              _ZdlPv(*(void **)(pbVar6 + -0x18));
            }
            pbVar6 = pbVar5;
          } while (pbVar4 != pbVar5);
                    /* catch() { ... } // from try @ 00bbfd14 with catch @ 00bbfe80 */
          pbVar5 = (byte *)*puVar2;
        }
        puVar2[1] = pbVar4;
        _ZdlPv(pbVar5);
      }
      _ZdlPv(puVar2);
    }
    puVar2 = DAT_01156530;
    DAT_01156528 = (undefined8 *)0x0;
    if (DAT_01156530 != (undefined8 *)0x0) {
      pbVar4 = (byte *)*DAT_01156530;
      if (pbVar4 != (byte *)0x0) {
        pbVar6 = (byte *)DAT_01156530[1];
        pbVar5 = pbVar4;
        if (pbVar6 != pbVar4) {
          do {
            _ZN8firebase12FutureHandleD2Ev(pbVar6 + -0x10);
            pbVar5 = pbVar6 + -0x28;
            if ((*pbVar5 & 1) != 0) {
              _ZdlPv(*(void **)(pbVar6 + -0x18));
            }
            pbVar6 = pbVar5;
          } while (pbVar4 != pbVar5);
          pbVar5 = (byte *)*puVar2;
        }
        puVar2[1] = pbVar4;
        _ZdlPv(pbVar5);
      }
      _ZdlPv(puVar2);
    }
    pbVar4 = DAT_01156518;
    DAT_01156530 = (undefined8 *)0x0;
    if (DAT_01156518 != (byte *)0x0) {
      if ((*DAT_01156518 & 1) != 0) {
        _ZdlPv(*(void **)(DAT_01156518 + 0x10));
      }
      _ZdlPv(pbVar4);
    }
    pbVar4 = DAT_01156540;
    DAT_01156518 = (byte *)0x0;
    if (DAT_01156540 != (byte *)0x0) {
      if ((*DAT_01156540 & 1) != 0) {
        _ZdlPv(*(void **)(DAT_01156540 + 0x10));
      }
                    /* catch() { ... } // from try @ 00bc0490 with catch @ 00bbff50
                       catch() { ... } // from try @ 00bc0730 with catch @ 00bbff50
                       catch() { ... } // from try @ 00bc0c10 with catch @ 00bbff50
                       catch() { ... } // from try @ 00bc0d68 with catch @ 00bbff50 */
      _ZdlPv(pbVar4);
    }
    DAT_01156540 = (byte *)0x0;
    DAT_011565b4 = 0;
    (**(code **)(*plVar3 + 0xb0))(plVar3,DAT_01156548);
    DAT_01156548 = 0;
    _ZN8firebase9messaging11SetListenerEPNS0_8ListenerE(0);
    FUN_00bbf7a0(plVar3);
    _ZN8firebase4util9TerminateEP7_JNIEnv(plVar3);
    _ZN8firebase5Mutex7AcquireEv(&DAT_01156430);
    _ZN8firebase9messaging10FutureData7DestroyEv();
    _ZN8firebase5Mutex7ReleaseEv(&DAT_01156430);
                    /* try { // try from 00bbffb8 to 00cbffc3 has its CatchHandler @ 00bc0da0 */
    return;
  }
  _ZN8firebase8LogErrorEPKcz("Messaging already shut down.");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbfca8"></a> `00bbfca8` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00bbfcac"></a> `00bbfcac` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfcb0"></a> `00bbfcb0` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbfcb4"></a> `00bbfcb4` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbfcb8"></a> `00bbfcb8` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbfcbc"></a> `00bbfcbc` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bbfcc0"></a> `00bbfcc0` | `b5 2c 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfcc4"></a> `00bbfcc4` | `a8 8a 42 f9` | ldr x8,[x21, #0x510] | `FALL_THROUGH`
<a id="insn-00bbfcc8"></a> `00bbfcc8` | `a8 02 00 b4` | cbz x8,0x00bbfd1c | `CONDITIONAL_JUMP`
<a id="insn-00bbfccc"></a> `00bbfccc` | `ed 88 02 94` | bl 0x00c62080 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfcd0"></a> `00bbfcd0` | `a0 8a 42 f9` | ldr x0,[x21, #0x510] | `FALL_THROUGH`
<a id="insn-00bbfcd4"></a> `00bbfcd4` | `ff 7f 02 94` | bl 0x00c5fcd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfcd8"></a> `00bbfcd8` | `81 ba ff 90` | adrp x1,0x30f000 | `FALL_THROUGH`
<a id="insn-00bbfcdc"></a> `00bbfcdc` | `21 64 36 91` | add x1,x1,#0xd99 | `FALL_THROUGH`
<a id="insn-00bbfce0"></a> `00bbfce0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbfce4"></a> `00bbfce4` | `9b 7f 02 94` | bl 0x00c5fb50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfce8"></a> `00bbfce8` | `b4 2c 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfcec"></a> `00bbfcec` | `94 22 10 91` | add x20,x20,#0x408 | `FALL_THROUGH`
<a id="insn-00bbfcf0"></a> `00bbfcf0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfcf4"></a> `00bbfcf4` | `57 7e 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfcf8"></a> `00bbfcf8` | `bf 8a 02 f9` | str xzr,[x21, #0x510] | `FALL_THROUGH`
<a id="insn-00bbfcfc"></a> `00bbfcfc` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfd00"></a> `00bbfd00` | `58 7e 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd04"></a> `00bbfd04` | `b6 2c 00 f0` | adrp x22,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfd08"></a> `00bbfd08` | `c8 a2 42 f9` | ldr x8,[x22, #0x540] | `FALL_THROUGH`
<a id="insn-00bbfd0c"></a> `00bbfd0c` | `09 01 40 39` | ldrb w9,[x8] | `FALL_THROUGH`
<a id="insn-00bbfd10"></a> `00bbfd10` | `69 01 00 37` | tbnz w9,#0x0,0x00bbfd3c | `CONDITIONAL_JUMP`
<a id="insn-00bbfd14"></a> `00bbfd14` | `14 05 00 91` | add x20,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbfd18"></a> `00bbfd18` | `0a 00 00 14` | b 0x00bbfd40 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfd1c"></a> `00bbfd1c` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbfd20"></a> `00bbfd20` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbfd24"></a> `00bbfd24` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbfd28"></a> `00bbfd28` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfd2c"></a> `00bbfd2c` | `00 b8 ff f0` | adrp x0,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bbfd30"></a> `00bbfd30` | `00 30 27 91` | add x0,x0,#0x9cc | `FALL_THROUGH`
<a id="insn-00bbfd34"></a> `00bbfd34` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bbfd38"></a> `00bbfd38` | `ee 7e 02 14` | b 0x00c5f8f0 | `CALL_TERMINATOR`
<a id="insn-00bbfd3c"></a> `00bbfd3c` | `14 09 40 f9` | ldr x20,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfd40"></a> `00bbfd40` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfd44"></a> `00bbfd44` | `23 89 02 94` | bl 0x00c621d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd48"></a> `00bbfd48` | `b7 2c 00 f0` | adrp x23,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfd4c"></a> `00bbfd4c` | `e8 8e 42 f9` | ldr x8,[x23, #0x518] | `FALL_THROUGH`
<a id="insn-00bbfd50"></a> `00bbfd50` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00bbfd54"></a> `00bbfd54` | `09 01 40 39` | ldrb w9,[x8] | `FALL_THROUGH`
<a id="insn-00bbfd58"></a> `00bbfd58` | `69 00 00 37` | tbnz w9,#0x0,0x00bbfd64 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd5c"></a> `00bbfd5c` | `00 05 00 91` | add x0,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bbfd60"></a> `00bbfd60` | `02 00 00 14` | b 0x00bbfd68 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfd64"></a> `00bbfd64` | `00 09 40 f9` | ldr x0,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bbfd68"></a> `00bbfd68` | `01 b7 ff f0` | adrp x1,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbfd6c"></a> `00bbfd6c` | `21 a8 36 91` | add x1,x1,#0xdaa | `FALL_THROUGH`
<a id="insn-00bbfd70"></a> `00bbfd70` | `dc 7b 02 94` | bl 0x00c5ece0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd74"></a> `00bbfd74` | `b8 2c 00 f0` | adrp x24,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfd78"></a> `00bbfd78` | `a0 00 00 b4` | cbz x0,0x00bbfd8c | `CONDITIONAL_JUMP`
<a id="insn-00bbfd7c"></a> `00bbfd7c` | `b5 7b 02 94` | bl 0x00c5ec50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd80"></a> `00bbfd80` | `f9 03 1f 2a` | mov w25,wzr | `FALL_THROUGH`
<a id="insn-00bbfd84"></a> `00bbfd84` | `f5 00 f8 36` | tbz w21,#0x1f,0x00bbfda0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfd88"></a> `00bbfd88` | `0d 00 00 14` | b 0x00bbfdbc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfd8c"></a> `00bbfd8c` | `00 b7 ff f0` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bbfd90"></a> `00bbfd90` | `00 28 21 91` | add x0,x0,#0x84a | `FALL_THROUGH`
<a id="insn-00bbfd94"></a> `00bbfd94` | `af 7f 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfd98"></a> `00bbfd98` | `39 00 80 52` | mov w25,#0x1 | `FALL_THROUGH`
<a id="insn-00bbfd9c"></a> `00bbfd9c` | `15 01 f8 37` | tbnz w21,#0x1f,0x00bbfdbc | `CONDITIONAL_JUMP`
<a id="insn-00bbfda0"></a> `00bbfda0` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfda4"></a> `00bbfda4` | `43 7c 02 94` | bl 0x00c5eeb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfda8"></a> `00bbfda8` | `e0 03 15 2a` | mov w0,w21 | `FALL_THROUGH`
<a id="insn-00bbfdac"></a> `00bbfdac` | `9d 79 02 94` | bl 0x00c5e420 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfdb0"></a> `00bbfdb0` | `00 87 42 f9` | ldr x0,[x24, #0x508] | `FALL_THROUGH`
<a id="insn-00bbfdb4"></a> `00bbfdb4` | `40 00 00 b4` | cbz x0,0x00bbfdbc | `CONDITIONAL_JUMP`
<a id="insn-00bbfdb8"></a> `00bbfdb8` | `2a 7e 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfdbc"></a> `00bbfdbc` | `d9 01 00 35` | cbnz w25,0x00bbfdf4 | `CONDITIONAL_JUMP`
<a id="insn-00bbfdc0"></a> `00bbfdc0` | `b4 2c 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfdc4"></a> `00bbfdc4` | `94 e2 15 91` | add x20,x20,#0x578 | `FALL_THROUGH`
<a id="insn-00bbfdc8"></a> `00bbfdc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfdcc"></a> `00bbfdcc` | `2d 89 02 94` | bl 0x00c62280 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfdd0"></a> `00bbfdd0` | `a8 2c 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfdd4"></a> `00bbfdd4` | `00 d5 42 f9` | ldr x0,[x8, #0x5a8] | `FALL_THROUGH`
<a id="insn-00bbfdd8"></a> `00bbfdd8` | `e1 03 1f aa` | mov x1,xzr | `FALL_THROUGH`
<a id="insn-00bbfddc"></a> `00bbfddc` | `2d 89 02 94` | bl 0x00c62290 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfde0"></a> `00bbfde0` | `a0 2c 00 f0` | adrp x0,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfde4"></a> `00bbfde4` | `00 40 15 91` | add x0,x0,#0x550 | `FALL_THROUGH`
<a id="insn-00bbfde8"></a> `00bbfde8` | `3e 81 02 94` | bl 0x00c602e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfdec"></a> `00bbfdec` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfdf0"></a> `00bbfdf0` | `20 89 02 94` | bl 0x00c62270 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfdf4"></a> `00bbfdf4` | `b5 2c 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfdf8"></a> `00bbfdf8` | `b4 92 42 f9` | ldr x20,[x21, #0x520] | `FALL_THROUGH`
<a id="insn-00bbfdfc"></a> `00bbfdfc` | `b4 00 00 b4` | cbz x20,0x00bbfe10 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe00"></a> `00bbfe00` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfe04"></a> `00bbfe04` | `3b 7e 02 94` | bl 0x00c5f6f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe08"></a> `00bbfe08` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfe0c"></a> `00bbfe0c` | `3d 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe10"></a> `00bbfe10` | `14 87 42 f9` | ldr x20,[x24, #0x508] | `FALL_THROUGH`
<a id="insn-00bbfe14"></a> `00bbfe14` | `bf 92 02 f9` | str xzr,[x21, #0x520] | `FALL_THROUGH`
<a id="insn-00bbfe18"></a> `00bbfe18` | `b4 00 00 b4` | cbz x20,0x00bbfe2c | `CONDITIONAL_JUMP`
<a id="insn-00bbfe1c"></a> `00bbfe1c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfe20"></a> `00bbfe20` | `34 7e 02 94` | bl 0x00c5f6f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe24"></a> `00bbfe24` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfe28"></a> `00bbfe28` | `36 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe2c"></a> `00bbfe2c` | `b5 2c 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfe30"></a> `00bbfe30` | `b4 96 42 f9` | ldr x20,[x21, #0x528] | `FALL_THROUGH`
<a id="insn-00bbfe34"></a> `00bbfe34` | `1f 87 02 f9` | str xzr,[x24, #0x508] | `FALL_THROUGH`
<a id="insn-00bbfe38"></a> `00bbfe38` | `34 03 00 b4` | cbz x20,0x00bbfe9c | `CONDITIONAL_JUMP`
<a id="insn-00bbfe3c"></a> `00bbfe3c` | `98 02 40 f9` | ldr x24,[x20] | `FALL_THROUGH`
<a id="insn-00bbfe40"></a> `00bbfe40` | `b8 02 00 b4` | cbz x24,0x00bbfe94 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe44"></a> `00bbfe44` | `9a 06 40 f9` | ldr x26,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfe48"></a> `00bbfe48` | `5f 03 18 eb` | cmp x26,x24 | `FALL_THROUGH`
<a id="insn-00bbfe4c"></a> `00bbfe4c` | `e0 01 00 54` | b.eq 0x00bbfe88 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe50"></a> `00bbfe50` | `f9 03 1a aa` | mov x25,x26 | `FALL_THROUGH`
<a id="insn-00bbfe54"></a> `00bbfe54` | `04 00 00 14` | b 0x00bbfe64 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe58"></a> `00bbfe58` | `1f 03 19 eb` | cmp x24,x25 | `FALL_THROUGH`
<a id="insn-00bbfe5c"></a> `00bbfe5c` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-00bbfe60"></a> `00bbfe60` | `00 01 00 54` | b.eq 0x00bbfe80 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe64"></a> `00bbfe64` | `40 43 00 d1` | sub x0,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfe68"></a> `00bbfe68` | `1e 7e 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe6c"></a> `00bbfe6c` | `28 8f 5d 38` | ldrb w8,[x25, #-0x28]! | `FALL_THROUGH`
<a id="insn-00bbfe70"></a> `00bbfe70` | `48 ff 07 36` | tbz w8,#0x0,0x00bbfe58 | `CONDITIONAL_JUMP`
<a id="insn-00bbfe74"></a> `00bbfe74` | `40 83 5e f8` | ldur x0,[x26, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbfe78"></a> `00bbfe78` | `22 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe7c"></a> `00bbfe7c` | `f7 ff ff 17` | b 0x00bbfe58 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe80"></a> `00bbfe80` | `80 02 40 f9` | ldr x0,[x20] | `FALL_THROUGH`
<a id="insn-00bbfe84"></a> `00bbfe84` | `02 00 00 14` | b 0x00bbfe8c | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfe88"></a> `00bbfe88` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-00bbfe8c"></a> `00bbfe8c` | `98 06 00 f9` | str x24,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfe90"></a> `00bbfe90` | `1c 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe94"></a> `00bbfe94` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbfe98"></a> `00bbfe98` | `1a 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfe9c"></a> `00bbfe9c` | `b8 2c 00 f0` | adrp x24,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbfea0"></a> `00bbfea0` | `14 9b 42 f9` | ldr x20,[x24, #0x530] | `FALL_THROUGH`
<a id="insn-00bbfea4"></a> `00bbfea4` | `bf 96 02 f9` | str xzr,[x21, #0x528] | `FALL_THROUGH`
<a id="insn-00bbfea8"></a> `00bbfea8` | `34 03 00 b4` | cbz x20,0x00bbff0c | `CONDITIONAL_JUMP`
<a id="insn-00bbfeac"></a> `00bbfeac` | `95 02 40 f9` | ldr x21,[x20] | `FALL_THROUGH`
<a id="insn-00bbfeb0"></a> `00bbfeb0` | `b5 02 00 b4` | cbz x21,0x00bbff04 | `CONDITIONAL_JUMP`
<a id="insn-00bbfeb4"></a> `00bbfeb4` | `9a 06 40 f9` | ldr x26,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bbfeb8"></a> `00bbfeb8` | `5f 03 15 eb` | cmp x26,x21 | `FALL_THROUGH`
<a id="insn-00bbfebc"></a> `00bbfebc` | `e0 01 00 54` | b.eq 0x00bbfef8 | `CONDITIONAL_JUMP`
<a id="insn-00bbfec0"></a> `00bbfec0` | `f9 03 1a aa` | mov x25,x26 | `FALL_THROUGH`
<a id="insn-00bbfec4"></a> `00bbfec4` | `04 00 00 14` | b 0x00bbfed4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfec8"></a> `00bbfec8` | `bf 02 19 eb` | cmp x21,x25 | `FALL_THROUGH`
<a id="insn-00bbfecc"></a> `00bbfecc` | `fa 03 19 aa` | mov x26,x25 | `FALL_THROUGH`
<a id="insn-00bbfed0"></a> `00bbfed0` | `00 01 00 54` | b.eq 0x00bbfef0 | `CONDITIONAL_JUMP`
<a id="insn-00bbfed4"></a> `00bbfed4` | `40 43 00 d1` | sub x0,x26,#0x10 | `FALL_THROUGH`
<a id="insn-00bbfed8"></a> `00bbfed8` | `02 7e 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfedc"></a> `00bbfedc` | `28 8f 5d 38` | ldrb w8,[x25, #-0x28]! | `FALL_THROUGH`
<a id="insn-00bbfee0"></a> `00bbfee0` | `48 ff 07 36` | tbz w8,#0x0,0x00bbfec8 | `CONDITIONAL_JUMP`
<a id="insn-00bbfee4"></a> `00bbfee4` | `40 83 5e f8` | ldur x0,[x26, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbfee8"></a> `00bbfee8` | `06 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbfeec"></a> `00bbfeec` | `f7 ff ff 17` | b 0x00bbfec8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfef0"></a> `00bbfef0` | `80 02 40 f9` | ldr x0,[x20] | `FALL_THROUGH`
<a id="insn-00bbfef4"></a> `00bbfef4` | `02 00 00 14` | b 0x00bbfefc | `UNCONDITIONAL_JUMP`
<a id="insn-00bbfef8"></a> `00bbfef8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bbfefc"></a> `00bbfefc` | `95 06 00 f9` | str x21,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bbff00"></a> `00bbff00` | `00 73 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff04"></a> `00bbff04` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbff08"></a> `00bbff08` | `fe 72 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff0c"></a> `00bbff0c` | `f4 8e 42 f9` | ldr x20,[x23, #0x518] | `FALL_THROUGH`
<a id="insn-00bbff10"></a> `00bbff10` | `1f 9b 02 f9` | str xzr,[x24, #0x530] | `FALL_THROUGH`
<a id="insn-00bbff14"></a> `00bbff14` | `f4 00 00 b4` | cbz x20,0x00bbff30 | `CONDITIONAL_JUMP`
<a id="insn-00bbff18"></a> `00bbff18` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bbff1c"></a> `00bbff1c` | `68 00 00 36` | tbz w8,#0x0,0x00bbff28 | `CONDITIONAL_JUMP`
<a id="insn-00bbff20"></a> `00bbff20` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bbff24"></a> `00bbff24` | `f7 72 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff28"></a> `00bbff28` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbff2c"></a> `00bbff2c` | `f5 72 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff30"></a> `00bbff30` | `d4 a2 42 f9` | ldr x20,[x22, #0x540] | `FALL_THROUGH`
<a id="insn-00bbff34"></a> `00bbff34` | `ff 8e 02 f9` | str xzr,[x23, #0x518] | `FALL_THROUGH`
<a id="insn-00bbff38"></a> `00bbff38` | `f4 00 00 b4` | cbz x20,0x00bbff54 | `CONDITIONAL_JUMP`
<a id="insn-00bbff3c"></a> `00bbff3c` | `88 02 40 39` | ldrb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bbff40"></a> `00bbff40` | `68 00 00 36` | tbz w8,#0x0,0x00bbff4c | `CONDITIONAL_JUMP`
<a id="insn-00bbff44"></a> `00bbff44` | `80 0a 40 f9` | ldr x0,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bbff48"></a> `00bbff48` | `ee 72 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff4c"></a> `00bbff4c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbff50"></a> `00bbff50` | `ec 72 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff54"></a> `00bbff54` | `a8 2c 00 f0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbff58"></a> `00bbff58` | `df a2 02 f9` | str xzr,[x22, #0x540] | `FALL_THROUGH`
<a id="insn-00bbff5c"></a> `00bbff5c` | `1f b5 05 b9` | str wzr,[x8, #0x5b4] | `FALL_THROUGH`
<a id="insn-00bbff60"></a> `00bbff60` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bbff64"></a> `00bbff64` | `b4 2c 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbff68"></a> `00bbff68` | `81 a6 42 f9` | ldr x1,[x20, #0x548] | `FALL_THROUGH`
<a id="insn-00bbff6c"></a> `00bbff6c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbff70"></a> `00bbff70` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bbff74"></a> `00bbff74` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bbff78"></a> `00bbff78` | `e0 03 1f aa` | mov x0,xzr | `FALL_THROUGH`
<a id="insn-00bbff7c"></a> `00bbff7c` | `9f a6 02 f9` | str xzr,[x20, #0x548] | `FALL_THROUGH`
<a id="insn-00bbff80"></a> `00bbff80` | `e0 87 02 94` | bl 0x00c61f00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff84"></a> `00bbff84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbff88"></a> `00bbff88` | `06 fe ff 97` | bl 0x00bbf7a0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff8c"></a> `00bbff8c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbff90"></a> `00bbff90` | `24 7f 02 94` | bl 0x00c5fc20 | `UNCONDITIONAL_CALL`
<a id="insn-00bbff94"></a> `00bbff94` | `a0 2c 00 f0` | adrp x0,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbff98"></a> `00bbff98` | `00 c0 10 91` | add x0,x0,#0x430 | `FALL_THROUGH`
<a id="insn-00bbff9c"></a> `00bbff9c` | `ad 7d 02 94` | bl 0x00c5f650 | `UNCONDITIONAL_CALL`
<a id="insn-00bbffa0"></a> `00bbffa0` | `d0 87 02 94` | bl 0x00c61ee0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbffa4"></a> `00bbffa4` | `a0 2c 00 f0` | adrp x0,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbffa8"></a> `00bbffa8` | `00 c0 10 91` | add x0,x0,#0x430 | `FALL_THROUGH`
<a id="insn-00bbffac"></a> `00bbffac` | `ad 7d 02 94` | bl 0x00c5f660 | `UNCONDITIONAL_CALL`
<a id="insn-00bbffb0"></a> `00bbffb0` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bbffb4"></a> `00bbffb4` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bbffb8"></a> `00bbffb8` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bbffbc"></a> `00bbffbc` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbffc0"></a> `00bbffc0` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00bbffc4"></a> `00bbffc4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbfca8`](#insn-00bbfca8) 範囲 `[['00bbfca8', '00bbfccb']]`
  - `CONDITIONAL_JUMP` [`00bbfcc8`](#insn-00bbfcc8) → [`00bbfd1c`](#insn-00bbfd1c)
  - `FALL_THROUGH` [`00bbfcc8`](#insn-00bbfcc8) → [`00bbfccc`](#insn-00bbfccc)
- ブロック [`00bbfccc`](#insn-00bbfccc) 範囲 `[['00bbfccc', '00bbfd13']]`
  - `CONDITIONAL_JUMP` [`00bbfd10`](#insn-00bbfd10) → [`00bbfd3c`](#insn-00bbfd3c)
  - `FALL_THROUGH` [`00bbfd10`](#insn-00bbfd10) → [`00bbfd14`](#insn-00bbfd14)
- ブロック [`00bbfd14`](#insn-00bbfd14) 範囲 `[['00bbfd14', '00bbfd1b']]`
  - `UNCONDITIONAL_JUMP` [`00bbfd18`](#insn-00bbfd18) → [`00bbfd40`](#insn-00bbfd40)
- ブロック [`00bbfd1c`](#insn-00bbfd1c) 範囲 `[['00bbfd1c', '00bbfd3b']]`
- ブロック [`00bbfd3c`](#insn-00bbfd3c) 範囲 `[['00bbfd3c', '00bbfd3f']]`
  - `FALL_THROUGH` [`00bbfd3c`](#insn-00bbfd3c) → [`00bbfd40`](#insn-00bbfd40)
- ブロック [`00bbfd40`](#insn-00bbfd40) 範囲 `[['00bbfd40', '00bbfd5b']]`
  - `CONDITIONAL_JUMP` [`00bbfd58`](#insn-00bbfd58) → [`00bbfd64`](#insn-00bbfd64)
  - `FALL_THROUGH` [`00bbfd58`](#insn-00bbfd58) → [`00bbfd5c`](#insn-00bbfd5c)
- ブロック [`00bbfd5c`](#insn-00bbfd5c) 範囲 `[['00bbfd5c', '00bbfd63']]`
  - `UNCONDITIONAL_JUMP` [`00bbfd60`](#insn-00bbfd60) → [`00bbfd68`](#insn-00bbfd68)
- ブロック [`00bbfd64`](#insn-00bbfd64) 範囲 `[['00bbfd64', '00bbfd67']]`
  - `FALL_THROUGH` [`00bbfd64`](#insn-00bbfd64) → [`00bbfd68`](#insn-00bbfd68)
- ブロック [`00bbfd68`](#insn-00bbfd68) 範囲 `[['00bbfd68', '00bbfd7b']]`
  - `CONDITIONAL_JUMP` [`00bbfd78`](#insn-00bbfd78) → [`00bbfd8c`](#insn-00bbfd8c)
  - `FALL_THROUGH` [`00bbfd78`](#insn-00bbfd78) → [`00bbfd7c`](#insn-00bbfd7c)
- ブロック [`00bbfd7c`](#insn-00bbfd7c) 範囲 `[['00bbfd7c', '00bbfd87']]`
  - `CONDITIONAL_JUMP` [`00bbfd84`](#insn-00bbfd84) → [`00bbfda0`](#insn-00bbfda0)
  - `FALL_THROUGH` [`00bbfd84`](#insn-00bbfd84) → [`00bbfd88`](#insn-00bbfd88)
- ブロック [`00bbfd88`](#insn-00bbfd88) 範囲 `[['00bbfd88', '00bbfd8b']]`
  - `UNCONDITIONAL_JUMP` [`00bbfd88`](#insn-00bbfd88) → [`00bbfdbc`](#insn-00bbfdbc)
- ブロック [`00bbfd8c`](#insn-00bbfd8c) 範囲 `[['00bbfd8c', '00bbfd9b']]`
  - `FALL_THROUGH` [`00bbfd98`](#insn-00bbfd98) → [`00bbfd9c`](#insn-00bbfd9c)
- ブロック [`00bbfd9c`](#insn-00bbfd9c) 範囲 `[['00bbfd9c', '00bbfd9f']]`
  - `CONDITIONAL_JUMP` [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfdbc`](#insn-00bbfdbc)
  - `FALL_THROUGH` [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfda0`](#insn-00bbfda0)
- ブロック [`00bbfda0`](#insn-00bbfda0) 範囲 `[['00bbfda0', '00bbfdb7']]`
  - `CONDITIONAL_JUMP` [`00bbfdb4`](#insn-00bbfdb4) → [`00bbfdbc`](#insn-00bbfdbc)
  - `FALL_THROUGH` [`00bbfdb4`](#insn-00bbfdb4) → [`00bbfdb8`](#insn-00bbfdb8)
- ブロック [`00bbfdb8`](#insn-00bbfdb8) 範囲 `[['00bbfdb8', '00bbfdbb']]`
  - `FALL_THROUGH` [`00bbfdb8`](#insn-00bbfdb8) → [`00bbfdbc`](#insn-00bbfdbc)
- ブロック [`00bbfdbc`](#insn-00bbfdbc) 範囲 `[['00bbfdbc', '00bbfdbf']]`
  - `CONDITIONAL_JUMP` [`00bbfdbc`](#insn-00bbfdbc) → [`00bbfdf4`](#insn-00bbfdf4)
  - `FALL_THROUGH` [`00bbfdbc`](#insn-00bbfdbc) → [`00bbfdc0`](#insn-00bbfdc0)
- ブロック [`00bbfdc0`](#insn-00bbfdc0) 範囲 `[['00bbfdc0', '00bbfdf3']]`
  - `FALL_THROUGH` [`00bbfdf0`](#insn-00bbfdf0) → [`00bbfdf4`](#insn-00bbfdf4)
- ブロック [`00bbfdf4`](#insn-00bbfdf4) 範囲 `[['00bbfdf4', '00bbfdff']]`
  - `CONDITIONAL_JUMP` [`00bbfdfc`](#insn-00bbfdfc) → [`00bbfe10`](#insn-00bbfe10)
  - `FALL_THROUGH` [`00bbfdfc`](#insn-00bbfdfc) → [`00bbfe00`](#insn-00bbfe00)
- ブロック [`00bbfe00`](#insn-00bbfe00) 範囲 `[['00bbfe00', '00bbfe0f']]`
  - `FALL_THROUGH` [`00bbfe0c`](#insn-00bbfe0c) → [`00bbfe10`](#insn-00bbfe10)
- ブロック [`00bbfe10`](#insn-00bbfe10) 範囲 `[['00bbfe10', '00bbfe1b']]`
  - `CONDITIONAL_JUMP` [`00bbfe18`](#insn-00bbfe18) → [`00bbfe2c`](#insn-00bbfe2c)
  - `FALL_THROUGH` [`00bbfe18`](#insn-00bbfe18) → [`00bbfe1c`](#insn-00bbfe1c)
- ブロック [`00bbfe1c`](#insn-00bbfe1c) 範囲 `[['00bbfe1c', '00bbfe2b']]`
  - `FALL_THROUGH` [`00bbfe28`](#insn-00bbfe28) → [`00bbfe2c`](#insn-00bbfe2c)
- ブロック [`00bbfe2c`](#insn-00bbfe2c) 範囲 `[['00bbfe2c', '00bbfe3b']]`
  - `CONDITIONAL_JUMP` [`00bbfe38`](#insn-00bbfe38) → [`00bbfe9c`](#insn-00bbfe9c)
  - `FALL_THROUGH` [`00bbfe38`](#insn-00bbfe38) → [`00bbfe3c`](#insn-00bbfe3c)
- ブロック [`00bbfe3c`](#insn-00bbfe3c) 範囲 `[['00bbfe3c', '00bbfe43']]`
  - `CONDITIONAL_JUMP` [`00bbfe40`](#insn-00bbfe40) → [`00bbfe94`](#insn-00bbfe94)
  - `FALL_THROUGH` [`00bbfe40`](#insn-00bbfe40) → [`00bbfe44`](#insn-00bbfe44)
- ブロック [`00bbfe44`](#insn-00bbfe44) 範囲 `[['00bbfe44', '00bbfe4f']]`
  - `CONDITIONAL_JUMP` [`00bbfe4c`](#insn-00bbfe4c) → [`00bbfe88`](#insn-00bbfe88)
  - `FALL_THROUGH` [`00bbfe4c`](#insn-00bbfe4c) → [`00bbfe50`](#insn-00bbfe50)
- ブロック [`00bbfe50`](#insn-00bbfe50) 範囲 `[['00bbfe50', '00bbfe57']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe54`](#insn-00bbfe54) → [`00bbfe64`](#insn-00bbfe64)
- ブロック [`00bbfe58`](#insn-00bbfe58) 範囲 `[['00bbfe58', '00bbfe63']]`
  - `CONDITIONAL_JUMP` [`00bbfe60`](#insn-00bbfe60) → [`00bbfe80`](#insn-00bbfe80)
  - `FALL_THROUGH` [`00bbfe60`](#insn-00bbfe60) → [`00bbfe64`](#insn-00bbfe64)
- ブロック [`00bbfe64`](#insn-00bbfe64) 範囲 `[['00bbfe64', '00bbfe73']]`
  - `CONDITIONAL_JUMP` [`00bbfe70`](#insn-00bbfe70) → [`00bbfe58`](#insn-00bbfe58)
  - `FALL_THROUGH` [`00bbfe70`](#insn-00bbfe70) → [`00bbfe74`](#insn-00bbfe74)
- ブロック [`00bbfe74`](#insn-00bbfe74) 範囲 `[['00bbfe74', '00bbfe7f']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe7c`](#insn-00bbfe7c) → [`00bbfe58`](#insn-00bbfe58)
- ブロック [`00bbfe80`](#insn-00bbfe80) 範囲 `[['00bbfe80', '00bbfe87']]`
  - `UNCONDITIONAL_JUMP` [`00bbfe84`](#insn-00bbfe84) → [`00bbfe8c`](#insn-00bbfe8c)
- ブロック [`00bbfe88`](#insn-00bbfe88) 範囲 `[['00bbfe88', '00bbfe8b']]`
  - `FALL_THROUGH` [`00bbfe88`](#insn-00bbfe88) → [`00bbfe8c`](#insn-00bbfe8c)
- ブロック [`00bbfe8c`](#insn-00bbfe8c) 範囲 `[['00bbfe8c', '00bbfe93']]`
  - `FALL_THROUGH` [`00bbfe90`](#insn-00bbfe90) → [`00bbfe94`](#insn-00bbfe94)
- ブロック [`00bbfe94`](#insn-00bbfe94) 範囲 `[['00bbfe94', '00bbfe9b']]`
  - `FALL_THROUGH` [`00bbfe98`](#insn-00bbfe98) → [`00bbfe9c`](#insn-00bbfe9c)
- ブロック [`00bbfe9c`](#insn-00bbfe9c) 範囲 `[['00bbfe9c', '00bbfeab']]`
  - `CONDITIONAL_JUMP` [`00bbfea8`](#insn-00bbfea8) → [`00bbff0c`](#insn-00bbff0c)
  - `FALL_THROUGH` [`00bbfea8`](#insn-00bbfea8) → [`00bbfeac`](#insn-00bbfeac)
- ブロック [`00bbfeac`](#insn-00bbfeac) 範囲 `[['00bbfeac', '00bbfeb3']]`
  - `CONDITIONAL_JUMP` [`00bbfeb0`](#insn-00bbfeb0) → [`00bbff04`](#insn-00bbff04)
  - `FALL_THROUGH` [`00bbfeb0`](#insn-00bbfeb0) → [`00bbfeb4`](#insn-00bbfeb4)
- ブロック [`00bbfeb4`](#insn-00bbfeb4) 範囲 `[['00bbfeb4', '00bbfebf']]`
  - `CONDITIONAL_JUMP` [`00bbfebc`](#insn-00bbfebc) → [`00bbfef8`](#insn-00bbfef8)
  - `FALL_THROUGH` [`00bbfebc`](#insn-00bbfebc) → [`00bbfec0`](#insn-00bbfec0)
- ブロック [`00bbfec0`](#insn-00bbfec0) 範囲 `[['00bbfec0', '00bbfec7']]`
  - `UNCONDITIONAL_JUMP` [`00bbfec4`](#insn-00bbfec4) → [`00bbfed4`](#insn-00bbfed4)
- ブロック [`00bbfec8`](#insn-00bbfec8) 範囲 `[['00bbfec8', '00bbfed3']]`
  - `CONDITIONAL_JUMP` [`00bbfed0`](#insn-00bbfed0) → [`00bbfef0`](#insn-00bbfef0)
  - `FALL_THROUGH` [`00bbfed0`](#insn-00bbfed0) → [`00bbfed4`](#insn-00bbfed4)
- ブロック [`00bbfed4`](#insn-00bbfed4) 範囲 `[['00bbfed4', '00bbfee3']]`
  - `CONDITIONAL_JUMP` [`00bbfee0`](#insn-00bbfee0) → [`00bbfec8`](#insn-00bbfec8)
  - `FALL_THROUGH` [`00bbfee0`](#insn-00bbfee0) → [`00bbfee4`](#insn-00bbfee4)
- ブロック [`00bbfee4`](#insn-00bbfee4) 範囲 `[['00bbfee4', '00bbfeef']]`
  - `UNCONDITIONAL_JUMP` [`00bbfeec`](#insn-00bbfeec) → [`00bbfec8`](#insn-00bbfec8)
- ブロック [`00bbfef0`](#insn-00bbfef0) 範囲 `[['00bbfef0', '00bbfef7']]`
  - `UNCONDITIONAL_JUMP` [`00bbfef4`](#insn-00bbfef4) → [`00bbfefc`](#insn-00bbfefc)
- ブロック [`00bbfef8`](#insn-00bbfef8) 範囲 `[['00bbfef8', '00bbfefb']]`
  - `FALL_THROUGH` [`00bbfef8`](#insn-00bbfef8) → [`00bbfefc`](#insn-00bbfefc)
- ブロック [`00bbfefc`](#insn-00bbfefc) 範囲 `[['00bbfefc', '00bbff03']]`
  - `FALL_THROUGH` [`00bbff00`](#insn-00bbff00) → [`00bbff04`](#insn-00bbff04)
- ブロック [`00bbff04`](#insn-00bbff04) 範囲 `[['00bbff04', '00bbff0b']]`
  - `FALL_THROUGH` [`00bbff08`](#insn-00bbff08) → [`00bbff0c`](#insn-00bbff0c)
- ブロック [`00bbff0c`](#insn-00bbff0c) 範囲 `[['00bbff0c', '00bbff17']]`
  - `CONDITIONAL_JUMP` [`00bbff14`](#insn-00bbff14) → [`00bbff30`](#insn-00bbff30)
  - `FALL_THROUGH` [`00bbff14`](#insn-00bbff14) → [`00bbff18`](#insn-00bbff18)
- ブロック [`00bbff18`](#insn-00bbff18) 範囲 `[['00bbff18', '00bbff1f']]`
  - `CONDITIONAL_JUMP` [`00bbff1c`](#insn-00bbff1c) → [`00bbff28`](#insn-00bbff28)
  - `FALL_THROUGH` [`00bbff1c`](#insn-00bbff1c) → [`00bbff20`](#insn-00bbff20)
- ブロック [`00bbff20`](#insn-00bbff20) 範囲 `[['00bbff20', '00bbff27']]`
  - `FALL_THROUGH` [`00bbff24`](#insn-00bbff24) → [`00bbff28`](#insn-00bbff28)
- ブロック [`00bbff28`](#insn-00bbff28) 範囲 `[['00bbff28', '00bbff2f']]`
  - `FALL_THROUGH` [`00bbff2c`](#insn-00bbff2c) → [`00bbff30`](#insn-00bbff30)
- ブロック [`00bbff30`](#insn-00bbff30) 範囲 `[['00bbff30', '00bbff3b']]`
  - `CONDITIONAL_JUMP` [`00bbff38`](#insn-00bbff38) → [`00bbff54`](#insn-00bbff54)
  - `FALL_THROUGH` [`00bbff38`](#insn-00bbff38) → [`00bbff3c`](#insn-00bbff3c)
- ブロック [`00bbff3c`](#insn-00bbff3c) 範囲 `[['00bbff3c', '00bbff43']]`
  - `CONDITIONAL_JUMP` [`00bbff40`](#insn-00bbff40) → [`00bbff4c`](#insn-00bbff4c)
  - `FALL_THROUGH` [`00bbff40`](#insn-00bbff40) → [`00bbff44`](#insn-00bbff44)
- ブロック [`00bbff44`](#insn-00bbff44) 範囲 `[['00bbff44', '00bbff4b']]`
  - `FALL_THROUGH` [`00bbff48`](#insn-00bbff48) → [`00bbff4c`](#insn-00bbff4c)
- ブロック [`00bbff4c`](#insn-00bbff4c) 範囲 `[['00bbff4c', '00bbff4f']]`
  - `FALL_THROUGH` [`00bbff4c`](#insn-00bbff4c) → [`00bbff50`](#insn-00bbff50)
- ブロック [`00bbff50`](#insn-00bbff50) 範囲 `[['00bbff50', '00bbff53']]`
  - `FALL_THROUGH` [`00bbff50`](#insn-00bbff50) → [`00bbff54`](#insn-00bbff54)
- ブロック [`00bbff54`](#insn-00bbff54) 範囲 `[['00bbff54', '00bbffb7']]`
  - `FALL_THROUGH` [`00bbffb4`](#insn-00bbffb4) → [`00bbffb8`](#insn-00bbffb8)
- ブロック [`00bbffb8`](#insn-00bbffb8) 範囲 `[['00bbffb8', '00bbffc7']]`

## 命令位置別の参照

- [`00bbfca8`](#insn-00bbfca8) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcac`](#insn-00bbfcac) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcb0`](#insn-00bbfcb0) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcb4`](#insn-00bbfcb4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcb8`](#insn-00bbfcb8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcc4`](#insn-00bbfcc4) → `01156510`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfcc8`](#insn-00bbfcc8) → [`00bbfd1c`](#insn-00bbfd1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfccc`](#insn-00bbfccc) → [`00c62080`](../00c62/00c62080.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62080` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcd0`](#insn-00bbfcd0) → `01156510`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfcd4`](#insn-00bbfcd4) → [`00c5fcd0`](../00c5f/00c5fcd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fcd0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcdc`](#insn-00bbfcdc) → `0030fd99`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbfce4`](#insn-00bbfce4) → [`00c5fb50`](../00c5f/00c5fb50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb50` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcf0`](#insn-00bbfcf0) → `01156408`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcf4`](#insn-00bbfcf4) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbfcf8`](#insn-00bbfcf8) → `01156510`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfcfc`](#insn-00bbfcfc) → `01156408`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd00`](#insn-00bbfd00) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd08`](#insn-00bbfd08) → `01156540`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfd10`](#insn-00bbfd10) → [`00bbfd3c`](#insn-00bbfd3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd18`](#insn-00bbfd18) → [`00bbfd40`](#insn-00bbfd40) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd1c`](#insn-00bbfd1c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd20`](#insn-00bbfd20) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd24`](#insn-00bbfd24) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd28`](#insn-00bbfd28) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd30`](#insn-00bbfd30) → `002c29cc`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbfd38`](#insn-00bbfd38) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd44`](#insn-00bbfd44) → [`00c621d0`](../00c62/00c621d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c621d0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd4c`](#insn-00bbfd4c) → `01156518`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfd58`](#insn-00bbfd58) → [`00bbfd64`](#insn-00bbfd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd60`](#insn-00bbfd60) → [`00bbfd68`](#insn-00bbfd68) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd6c`](#insn-00bbfd6c) → `002a2daa`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd70`](#insn-00bbfd70) → [`00c5ece0`](../00c5e/00c5ece0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ece0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd78`](#insn-00bbfd78) → [`00bbfd8c`](#insn-00bbfd8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd7c`](#insn-00bbfd7c) → [`00c5ec50`](../00c5e/00c5ec50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ec50` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd84`](#insn-00bbfd84) → [`00bbfda0`](#insn-00bbfda0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd88`](#insn-00bbfd88) → [`00bbfdbc`](#insn-00bbfdbc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd90`](#insn-00bbfd90) → `002a284a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbfd94`](#insn-00bbfd94) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bbfd9c`](#insn-00bbfd9c) → [`00bbfdbc`](#insn-00bbfdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfda4`](#insn-00bbfda4) → [`00c5eeb0`](../00c5e/00c5eeb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5eeb0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdac`](#insn-00bbfdac) → [`00c5e420`](../00c5e/00c5e420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e420` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdb0`](#insn-00bbfdb0) → `01156508`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfdb4`](#insn-00bbfdb4) → [`00bbfdbc`](#insn-00bbfdbc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdb8`](#insn-00bbfdb8) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdbc`](#insn-00bbfdbc) → [`00bbfdf4`](#insn-00bbfdf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdc8`](#insn-00bbfdc8) → `01156578`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdcc`](#insn-00bbfdcc) → [`00c62280`](../00c62/00c62280.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62280` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdd4`](#insn-00bbfdd4) → `011565a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfddc`](#insn-00bbfddc) → [`00c62290`](../00c62/00c62290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62290` · 推定シンボル `None` · 推定型 `None`
- [`00bbfde4`](#insn-00bbfde4) → `01156550`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfde8`](#insn-00bbfde8) → [`00c602e0`](../00c60/00c602e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdec`](#insn-00bbfdec) → `01156578`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdf0`](#insn-00bbfdf0) → [`00c62270`](../00c62/00c62270.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62270` · 推定シンボル `None` · 推定型 `None`
- [`00bbfdf8`](#insn-00bbfdf8) → `01156520`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfdfc`](#insn-00bbfdfc) → [`00bbfe10`](#insn-00bbfe10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe04`](#insn-00bbfe04) → [`00c5f6f0`](../00c5f/00c5f6f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe0c`](#insn-00bbfe0c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe10`](#insn-00bbfe10) → `01156508`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfe14`](#insn-00bbfe14) → `01156520`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfe18`](#insn-00bbfe18) → [`00bbfe2c`](#insn-00bbfe2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe20`](#insn-00bbfe20) → [`00c5f6f0`](../00c5f/00c5f6f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6f0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe28`](#insn-00bbfe28) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe30`](#insn-00bbfe30) → `01156528`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfe34`](#insn-00bbfe34) → `01156508`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfe38`](#insn-00bbfe38) → [`00bbfe9c`](#insn-00bbfe9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe40`](#insn-00bbfe40) → [`00bbfe94`](#insn-00bbfe94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe4c`](#insn-00bbfe4c) → [`00bbfe88`](#insn-00bbfe88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe54`](#insn-00bbfe54) → [`00bbfe64`](#insn-00bbfe64) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe60`](#insn-00bbfe60) → [`00bbfe80`](#insn-00bbfe80) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe68`](#insn-00bbfe68) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe70`](#insn-00bbfe70) → [`00bbfe58`](#insn-00bbfe58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe78`](#insn-00bbfe78) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe7c`](#insn-00bbfe7c) → [`00bbfe58`](#insn-00bbfe58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe84`](#insn-00bbfe84) → [`00bbfe8c`](#insn-00bbfe8c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe90`](#insn-00bbfe90) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfe98`](#insn-00bbfe98) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfea0`](#insn-00bbfea0) → `01156530`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfea4`](#insn-00bbfea4) → `01156528`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbfea8`](#insn-00bbfea8) → [`00bbff0c`](#insn-00bbff0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfeb0`](#insn-00bbfeb0) → [`00bbff04`](#insn-00bbff04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfebc`](#insn-00bbfebc) → [`00bbfef8`](#insn-00bbfef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfec4`](#insn-00bbfec4) → [`00bbfed4`](#insn-00bbfed4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfed0`](#insn-00bbfed0) → [`00bbfef0`](#insn-00bbfef0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfed8`](#insn-00bbfed8) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bbfee0`](#insn-00bbfee0) → [`00bbfec8`](#insn-00bbfec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfee8`](#insn-00bbfee8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbfeec`](#insn-00bbfeec) → [`00bbfec8`](#insn-00bbfec8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbfef4`](#insn-00bbfef4) → [`00bbfefc`](#insn-00bbfefc) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff00`](#insn-00bbff00) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff08`](#insn-00bbff08) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff0c`](#insn-00bbff0c) → `01156518`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff10`](#insn-00bbff10) → `01156530`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff14`](#insn-00bbff14) → [`00bbff30`](#insn-00bbff30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff1c`](#insn-00bbff1c) → [`00bbff28`](#insn-00bbff28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff24`](#insn-00bbff24) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff2c`](#insn-00bbff2c) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff30`](#insn-00bbff30) → `01156540`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff34`](#insn-00bbff34) → `01156518`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff38`](#insn-00bbff38) → [`00bbff54`](#insn-00bbff54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff40`](#insn-00bbff40) → [`00bbff4c`](#insn-00bbff4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff48`](#insn-00bbff48) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff50`](#insn-00bbff50) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff58`](#insn-00bbff58) → `01156540`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff5c`](#insn-00bbff5c) → `011565b4`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`00bbff68`](#insn-00bbff68) → `01156548`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff7c`](#insn-00bbff7c) → `01156548`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbff80`](#insn-00bbff80) → [`00c61f00`](../00c61/00c61f00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61f00` · 推定シンボル `None` · 推定型 `None`
- [`00bbff88`](#insn-00bbff88) → [`00bbf7a0`](00bbf7a0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bbf7a0` · 推定シンボル `None` · 推定型 `None`
- [`00bbff90`](#insn-00bbff90) → [`00c5fc20`](../00c5f/00c5fc20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc20` · 推定シンボル `None` · 推定型 `None`
- [`00bbff98`](#insn-00bbff98) → `01156430`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbff9c`](#insn-00bbff9c) → [`00c5f650`](../00c5f/00c5f650.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f650` · 推定シンボル `None` · 推定型 `None`
- [`00bbffa0`](#insn-00bbffa0) → [`00c61ee0`](../00c61/00c61ee0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61ee0` · 推定シンボル `None` · 推定型 `None`
- [`00bbffa8`](#insn-00bbffa8) → `01156430`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbffac`](#insn-00bbffac) → [`00c5f660`](../00c5f/00c5f660.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f660` · 推定シンボル `None` · 推定型 `None`
- [`00bbffb0`](#insn-00bbffb0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbffb4`](#insn-00bbffb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbffb8`](#insn-00bbffb8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbffbc`](#insn-00bbffbc) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbfca8`](#insn-00bbfca8)

~~~json
{
  "source": "00bbfca8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcac`](#insn-00bbfcac)

~~~json
{
  "source": "00bbfcac",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcb0`](#insn-00bbfcb0)

~~~json
{
  "source": "00bbfcb0",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcb4`](#insn-00bbfcb4)

~~~json
{
  "source": "00bbfcb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcb8`](#insn-00bbfcb8)

~~~json
{
  "source": "00bbfcb8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcc4`](#insn-00bbfcc4)

~~~json
{
  "source": "00bbfcc4",
  "target": "01156510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156510",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfcc8`](#insn-00bbfcc8)

~~~json
{
  "source": "00bbfcc8",
  "target": "00bbfd1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfccc`](#insn-00bbfccc)

~~~json
{
  "source": "00bbfccc",
  "target": "00c62080",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfcd0`](#insn-00bbfcd0)

~~~json
{
  "source": "00bbfcd0",
  "target": "01156510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156510",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfcd4`](#insn-00bbfcd4)

~~~json
{
  "source": "00bbfcd4",
  "target": "00c5fcd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfcdc`](#insn-00bbfcdc)

~~~json
{
  "source": "00bbfcdc",
  "target": "0030fd99",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "0030fd99",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "4d6573736167696e6700",
  "capture_start": "0030fd99",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbfce4`](#insn-00bbfce4)

~~~json
{
  "source": "00bbfce4",
  "target": "00c5fb50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfcf0`](#insn-00bbfcf0)

~~~json
{
  "source": "00bbfcf0",
  "target": "01156408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfcf4`](#insn-00bbfcf4)

~~~json
{
  "source": "00bbfcf4",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfcf8`](#insn-00bbfcf8)

~~~json
{
  "source": "00bbfcf8",
  "target": "01156510",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156510",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfcfc`](#insn-00bbfcfc)

~~~json
{
  "source": "00bbfcfc",
  "target": "01156408",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd00`](#insn-00bbfd00)

~~~json
{
  "source": "00bbfd00",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd08`](#insn-00bbfd08)

~~~json
{
  "source": "00bbfd08",
  "target": "01156540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156540",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfd10`](#insn-00bbfd10)

~~~json
{
  "source": "00bbfd10",
  "target": "00bbfd3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd18`](#insn-00bbfd18)

~~~json
{
  "source": "00bbfd18",
  "target": "00bbfd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd1c`](#insn-00bbfd1c)

~~~json
{
  "source": "00bbfd1c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd20`](#insn-00bbfd20)

~~~json
{
  "source": "00bbfd20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd24`](#insn-00bbfd24)

~~~json
{
  "source": "00bbfd24",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd28`](#insn-00bbfd28)

~~~json
{
  "source": "00bbfd28",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd30`](#insn-00bbfd30)

~~~json
{
  "source": "00bbfd30",
  "target": "002c29cc",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c29cc",
  "offset": 0,
  "size": 29,
  "datatype": "string",
  "bytes": "4d6573736167696e6720616c7265616479207368757420646f776e2e00",
  "capture_start": "002c29cc",
  "capture_bytes": 29,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbfd38`](#insn-00bbfd38)

~~~json
{
  "source": "00bbfd38",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd44`](#insn-00bbfd44)

~~~json
{
  "source": "00bbfd44",
  "target": "00c621d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd4c`](#insn-00bbfd4c)

~~~json
{
  "source": "00bbfd4c",
  "target": "01156518",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156518",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfd58`](#insn-00bbfd58)

~~~json
{
  "source": "00bbfd58",
  "target": "00bbfd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd60`](#insn-00bbfd60)

~~~json
{
  "source": "00bbfd60",
  "target": "00bbfd68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd6c`](#insn-00bbfd6c)

~~~json
{
  "source": "00bbfd6c",
  "target": "002a2daa",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd70`](#insn-00bbfd70)

~~~json
{
  "source": "00bbfd70",
  "target": "00c5ece0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd78`](#insn-00bbfd78)

~~~json
{
  "source": "00bbfd78",
  "target": "00bbfd8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd7c`](#insn-00bbfd7c)

~~~json
{
  "source": "00bbfd7c",
  "target": "00c5ec50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd84`](#insn-00bbfd84)

~~~json
{
  "source": "00bbfd84",
  "target": "00bbfda0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd88`](#insn-00bbfd88)

~~~json
{
  "source": "00bbfd88",
  "target": "00bbfdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfd90`](#insn-00bbfd90)

~~~json
{
  "source": "00bbfd90",
  "target": "002a284a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a284a",
  "offset": 0,
  "size": 24,
  "datatype": "string",
  "bytes": "73746f726167655f66696c6520213d206e756c6c70747200",
  "capture_start": "002a284a",
  "capture_bytes": 24,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bbfd94`](#insn-00bbfd94)

~~~json
{
  "source": "00bbfd94",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfd9c`](#insn-00bbfd9c)

~~~json
{
  "source": "00bbfd9c",
  "target": "00bbfdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfda4`](#insn-00bbfda4)

~~~json
{
  "source": "00bbfda4",
  "target": "00c5eeb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdac`](#insn-00bbfdac)

~~~json
{
  "source": "00bbfdac",
  "target": "00c5e420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdb0`](#insn-00bbfdb0)

~~~json
{
  "source": "00bbfdb0",
  "target": "01156508",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156508",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfdb4`](#insn-00bbfdb4)

~~~json
{
  "source": "00bbfdb4",
  "target": "00bbfdbc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdb8`](#insn-00bbfdb8)

~~~json
{
  "source": "00bbfdb8",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdbc`](#insn-00bbfdbc)

~~~json
{
  "source": "00bbfdbc",
  "target": "00bbfdf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdc8`](#insn-00bbfdc8)

~~~json
{
  "source": "00bbfdc8",
  "target": "01156578",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdcc`](#insn-00bbfdcc)

~~~json
{
  "source": "00bbfdcc",
  "target": "00c62280",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdd4`](#insn-00bbfdd4)

~~~json
{
  "source": "00bbfdd4",
  "target": "011565a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011565a8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfddc`](#insn-00bbfddc)

~~~json
{
  "source": "00bbfddc",
  "target": "00c62290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfde4`](#insn-00bbfde4)

~~~json
{
  "source": "00bbfde4",
  "target": "01156550",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfde8`](#insn-00bbfde8)

~~~json
{
  "source": "00bbfde8",
  "target": "00c602e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdec`](#insn-00bbfdec)

~~~json
{
  "source": "00bbfdec",
  "target": "01156578",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfdf0`](#insn-00bbfdf0)

~~~json
{
  "source": "00bbfdf0",
  "target": "00c62270",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfdf8`](#insn-00bbfdf8)

~~~json
{
  "source": "00bbfdf8",
  "target": "01156520",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156520",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfdfc`](#insn-00bbfdfc)

~~~json
{
  "source": "00bbfdfc",
  "target": "00bbfe10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe04`](#insn-00bbfe04)

~~~json
{
  "source": "00bbfe04",
  "target": "00c5f6f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe0c`](#insn-00bbfe0c)

~~~json
{
  "source": "00bbfe0c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe10`](#insn-00bbfe10)

~~~json
{
  "source": "00bbfe10",
  "target": "01156508",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156508",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfe14`](#insn-00bbfe14)

~~~json
{
  "source": "00bbfe14",
  "target": "01156520",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156520",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfe18`](#insn-00bbfe18)

~~~json
{
  "source": "00bbfe18",
  "target": "00bbfe2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe20`](#insn-00bbfe20)

~~~json
{
  "source": "00bbfe20",
  "target": "00c5f6f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe28`](#insn-00bbfe28)

~~~json
{
  "source": "00bbfe28",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe30`](#insn-00bbfe30)

~~~json
{
  "source": "00bbfe30",
  "target": "01156528",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156528",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfe34`](#insn-00bbfe34)

~~~json
{
  "source": "00bbfe34",
  "target": "01156508",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156508",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfe38`](#insn-00bbfe38)

~~~json
{
  "source": "00bbfe38",
  "target": "00bbfe9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe40`](#insn-00bbfe40)

~~~json
{
  "source": "00bbfe40",
  "target": "00bbfe94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe4c`](#insn-00bbfe4c)

~~~json
{
  "source": "00bbfe4c",
  "target": "00bbfe88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe54`](#insn-00bbfe54)

~~~json
{
  "source": "00bbfe54",
  "target": "00bbfe64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe60`](#insn-00bbfe60)

~~~json
{
  "source": "00bbfe60",
  "target": "00bbfe80",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe68`](#insn-00bbfe68)

~~~json
{
  "source": "00bbfe68",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe70`](#insn-00bbfe70)

~~~json
{
  "source": "00bbfe70",
  "target": "00bbfe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe78`](#insn-00bbfe78)

~~~json
{
  "source": "00bbfe78",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe7c`](#insn-00bbfe7c)

~~~json
{
  "source": "00bbfe7c",
  "target": "00bbfe58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe84`](#insn-00bbfe84)

~~~json
{
  "source": "00bbfe84",
  "target": "00bbfe8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfe90`](#insn-00bbfe90)

~~~json
{
  "source": "00bbfe90",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfe98`](#insn-00bbfe98)

~~~json
{
  "source": "00bbfe98",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfea0`](#insn-00bbfea0)

~~~json
{
  "source": "00bbfea0",
  "target": "01156530",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156530",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfea4`](#insn-00bbfea4)

~~~json
{
  "source": "00bbfea4",
  "target": "01156528",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156528",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbfea8`](#insn-00bbfea8)

~~~json
{
  "source": "00bbfea8",
  "target": "00bbff0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfeb0`](#insn-00bbfeb0)

~~~json
{
  "source": "00bbfeb0",
  "target": "00bbff04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfebc`](#insn-00bbfebc)

~~~json
{
  "source": "00bbfebc",
  "target": "00bbfef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfec4`](#insn-00bbfec4)

~~~json
{
  "source": "00bbfec4",
  "target": "00bbfed4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfed0`](#insn-00bbfed0)

~~~json
{
  "source": "00bbfed0",
  "target": "00bbfef0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfed8`](#insn-00bbfed8)

~~~json
{
  "source": "00bbfed8",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfee0`](#insn-00bbfee0)

~~~json
{
  "source": "00bbfee0",
  "target": "00bbfec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfee8`](#insn-00bbfee8)

~~~json
{
  "source": "00bbfee8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbfeec`](#insn-00bbfeec)

~~~json
{
  "source": "00bbfeec",
  "target": "00bbfec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbfef4`](#insn-00bbfef4)

~~~json
{
  "source": "00bbfef4",
  "target": "00bbfefc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff00`](#insn-00bbff00)

~~~json
{
  "source": "00bbff00",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff08`](#insn-00bbff08)

~~~json
{
  "source": "00bbff08",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff0c`](#insn-00bbff0c)

~~~json
{
  "source": "00bbff0c",
  "target": "01156518",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156518",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff10`](#insn-00bbff10)

~~~json
{
  "source": "00bbff10",
  "target": "01156530",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156530",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff14`](#insn-00bbff14)

~~~json
{
  "source": "00bbff14",
  "target": "00bbff30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff1c`](#insn-00bbff1c)

~~~json
{
  "source": "00bbff1c",
  "target": "00bbff28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff24`](#insn-00bbff24)

~~~json
{
  "source": "00bbff24",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff2c`](#insn-00bbff2c)

~~~json
{
  "source": "00bbff2c",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff30`](#insn-00bbff30)

~~~json
{
  "source": "00bbff30",
  "target": "01156540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156540",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff34`](#insn-00bbff34)

~~~json
{
  "source": "00bbff34",
  "target": "01156518",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156518",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff38`](#insn-00bbff38)

~~~json
{
  "source": "00bbff38",
  "target": "00bbff54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff40`](#insn-00bbff40)

~~~json
{
  "source": "00bbff40",
  "target": "00bbff4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff48`](#insn-00bbff48)

~~~json
{
  "source": "00bbff48",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff50`](#insn-00bbff50)

~~~json
{
  "source": "00bbff50",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff58`](#insn-00bbff58)

~~~json
{
  "source": "00bbff58",
  "target": "01156540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156540",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff5c`](#insn-00bbff5c)

~~~json
{
  "source": "00bbff5c",
  "target": "011565b4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011565b4",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff68`](#insn-00bbff68)

~~~json
{
  "source": "00bbff68",
  "target": "01156548",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156548",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff7c`](#insn-00bbff7c)

~~~json
{
  "source": "00bbff7c",
  "target": "01156548",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156548",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbff80`](#insn-00bbff80)

~~~json
{
  "source": "00bbff80",
  "target": "00c61f00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff88`](#insn-00bbff88)

~~~json
{
  "source": "00bbff88",
  "target": "00bbf7a0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff90`](#insn-00bbff90)

~~~json
{
  "source": "00bbff90",
  "target": "00c5fc20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbff98`](#insn-00bbff98)

~~~json
{
  "source": "00bbff98",
  "target": "01156430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbff9c`](#insn-00bbff9c)

~~~json
{
  "source": "00bbff9c",
  "target": "00c5f650",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbffa0`](#insn-00bbffa0)

~~~json
{
  "source": "00bbffa0",
  "target": "00c61ee0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbffa8`](#insn-00bbffa8)

~~~json
{
  "source": "00bbffa8",
  "target": "01156430",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbffac`](#insn-00bbffac)

~~~json
{
  "source": "00bbffac",
  "target": "00c5f660",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbffb0`](#insn-00bbffb0)

~~~json
{
  "source": "00bbffb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbffb4`](#insn-00bbffb4)

~~~json
{
  "source": "00bbffb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbffb8`](#insn-00bbffb8)

~~~json
{
  "source": "00bbffb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbffbc`](#insn-00bbffbc)

~~~json
{
  "source": "00bbffbc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

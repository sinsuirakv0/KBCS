# 00bcccb0

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bc9374`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-e3348ca8264b4c5d5c838b8cf4dd9f08)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcccb0",
  "name": "FUN_00bcccb0",
  "size": 440,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fc07cd57142e8e83ef556fbbd1ff7470da13826ae0c84473f7ec84d11a9cfc01",
  "source_text_sha256": "fc07cd57142e8e83ef556fbbd1ff7470da13826ae0c84473f7ec84d11a9cfc01",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcccb0",
        "00bcce67"
      ]
    ],
    "bytes_sha256": "9e924188cabdf3f7fb060b54fb01dcfa8c7c309cd891b9a7504790ef3e9f5adb",
    "instruction_count": 110,
    "instruction_bytes": 440,
    "body_bytes": 440,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [00bccbbc](../00bcc/00bccbbc.md)
- [00bcce68](../00bcc/00bcce68.md)
- [00bccf5c](../00bcc/00bccf5c.md)
- [00bcd05c](../00bcd/00bcd05c.md)
- [00bcd1cc](../00bcd/00bcd1cc.md)

## 呼び出し先

- [00499dd4](../00499/00499dd4.md)
- [00578858](../00578/00578858.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)

## 関連文字列（未確認候補）

~~~text
"<unknown>"
"Remote Config: Failed to retrieve %s value from key %s"
"Unable to convert source (%d) of key %s to a ValueSource enumeration value."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1708 bytes

~~~c

undefined8 FUN_00bcccb0(long *param_1,undefined8 param_2,undefined8 param_3,undefined4 *param_4)

{
  undefined8 uVar1;
  byte bVar2;
  char cVar3;
  uint uVar4;
  undefined8 uVar5;
  undefined8 uVar6;
  
  uVar5 = (**(code **)(*param_1 + 0x538))(param_1,param_3);
  uVar6 = FUN_00499dd4(param_1,param_2,DAT_01156698,uVar5);
  bVar2 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
  uVar1 = 0;
  if ((bVar2 & 1) == 0) {
    uVar1 = uVar6;
  }
  cVar3 = (**(code **)(*param_1 + 0x720))(param_1);
  if (cVar3 != '\0') {
    (**(code **)(*param_1 + 0x80))(param_1);
    (**(code **)(*param_1 + 0x88))(param_1);
    _ZN8firebase8LogErrorEPKcz
              ("Remote Config: Failed to retrieve %s value from key %s","<unknown>",param_3);
  }
  bVar2 = cVar3 != '\0' | bVar2 & 1;
  (**(code **)(*param_1 + 0xb8))(param_1,uVar5);
  if (param_4 != (undefined4 *)0x0) {
    *param_4 = 0;
    *(undefined1 *)(param_4 + 1) = 0;
    if (bVar2 == 0) {
      *param_4 = 2;
      uVar4 = FUN_00578858(param_1,uVar1,DAT_01156708);
      cVar3 = (**(code **)(*param_1 + 0x720))(param_1);
      if (cVar3 == '\0') {
        if (uVar4 < 0xc) {
          bVar2 = 0;
          *param_4 = *(undefined4 *)(&DAT_00310078 + (long)(int)uVar4 * 4);
          goto LAB_00bcce4c;
        }
        bVar2 = 0;
      }
      else {
        (**(code **)(*param_1 + 0x80))(param_1);
        (**(code **)(*param_1 + 0x88))(param_1);
        bVar2 = 1;
      }
      _ZN8firebase8LogErrorEPKcz
                ("Unable to convert source (%d) of key %s to a ValueSource enumeration value.",uVar4
                 ,param_3);
    }
  }
LAB_00bcce4c:
  uVar5 = 0;
  if (bVar2 == 0) {
    uVar5 = uVar1;
  }
  return uVar5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcccb0"></a> `00bcccb0` | `f8 5f bc a9` | stp x24,x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bcccb4"></a> `00bcccb4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcccb8"></a> `00bcccb8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcccbc"></a> `00bcccbc` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcccc0"></a> `00bcccc0` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bcccc4"></a> `00bcccc4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcccc8"></a> `00bcccc8` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bccccc"></a> `00bccccc` | `e1 03 02 aa` | mov x1,x2 | `FALL_THROUGH`
<a id="insn-00bcccd0"></a> `00bcccd0` | `f6 03 03 aa` | mov x22,x3 | `FALL_THROUGH`
<a id="insn-00bcccd4"></a> `00bcccd4` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bcccd8"></a> `00bcccd8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bcccdc"></a> `00bcccdc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bccce0"></a> `00bccce0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccce4"></a> `00bccce4` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccce8"></a> `00bccce8` | `02 4d 43 f9` | ldr x2,[x8, #0x698] | `FALL_THROUGH`
<a id="insn-00bcccec"></a> `00bcccec` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bcccf0"></a> `00bcccf0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bcccf4"></a> `00bcccf4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bcccf8"></a> `00bcccf8` | `e3 03 17 aa` | mov x3,x23 | `FALL_THROUGH`
<a id="insn-00bcccfc"></a> `00bcccfc` | `36 34 e3 97` | bl 0x00499dd4 | `UNCONDITIONAL_CALL`
<a id="insn-00bccd00"></a> `00bccd00` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bccd04"></a> `00bccd04` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd08"></a> `00bccd08` | `aa 4b 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccd0c"></a> `00bccd0c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccd10"></a> `00bccd10` | `1f 00 00 72` | tst w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bccd14"></a> `00bccd14` | `18 00 00 12` | and w24,w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bccd18"></a> `00bccd18` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd1c"></a> `00bccd1c` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bccd20"></a> `00bccd20` | `f4 13 94 9a` | csel x20,xzr,x20,ne | `FALL_THROUGH`
<a id="insn-00bccd24"></a> `00bccd24` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccd28"></a> `00bccd28` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bccd2c"></a> `00bccd2c` | `20 02 00 54` | b.eq 0x00bccd70 | `CONDITIONAL_JUMP`
<a id="insn-00bccd30"></a> `00bccd30` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccd34"></a> `00bccd34` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd38"></a> `00bccd38` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bccd3c"></a> `00bccd3c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccd40"></a> `00bccd40` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccd44"></a> `00bccd44` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd48"></a> `00bccd48` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bccd4c"></a> `00bccd4c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccd50"></a> `00bccd50` | `a0 b6 ff b0` | adrp x0,0x2a1000 | `FALL_THROUGH`
<a id="insn-00bccd54"></a> `00bccd54` | `e1 b6 ff d0` | adrp x1,0x2aa000 | `FALL_THROUGH`
<a id="insn-00bccd58"></a> `00bccd58` | `00 24 25 91` | add x0,x0,#0x949 | `FALL_THROUGH`
<a id="insn-00bccd5c"></a> `00bccd5c` | `21 04 15 91` | add x1,x1,#0x541 | `FALL_THROUGH`
<a id="insn-00bccd60"></a> `00bccd60` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bccd64"></a> `00bccd64` | `e3 4a 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bccd68"></a> `00bccd68` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bccd6c"></a> `00bccd6c` | `02 00 00 14` | b 0x00bccd74 | `UNCONDITIONAL_JUMP`
<a id="insn-00bccd70"></a> `00bccd70` | `e8 03 1f 2a` | mov w8,wzr | `FALL_THROUGH`
<a id="insn-00bccd74"></a> `00bccd74` | `a9 02 40 f9` | ldr x9,[x21] | `FALL_THROUGH`
<a id="insn-00bccd78"></a> `00bccd78` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccd7c"></a> `00bccd7c` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00bccd80"></a> `00bccd80` | `18 01 18 2a` | orr w24,w8,w24 | `FALL_THROUGH`
<a id="insn-00bccd84"></a> `00bccd84` | `29 5d 40 f9` | ldr x9,[x9, #0xb8] | `FALL_THROUGH`
<a id="insn-00bccd88"></a> `00bccd88` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00bccd8c"></a> `00bccd8c` | `d6 03 00 b4` | cbz x22,0x00bcce04 | `CONDITIONAL_JUMP`
<a id="insn-00bccd90"></a> `00bccd90` | `1f 03 00 71` | cmp w24,#0x0 | `FALL_THROUGH`
<a id="insn-00bccd94"></a> `00bccd94` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-00bccd98"></a> `00bccd98` | `df 02 00 b9` | str wzr,[x22] | `FALL_THROUGH`
<a id="insn-00bccd9c"></a> `00bccd9c` | `df 12 00 39` | strb wzr,[x22, #0x4] | `FALL_THROUGH`
<a id="insn-00bccda0"></a> `00bccda0` | `78 05 00 35` | cbnz w24,0x00bcce4c | `CONDITIONAL_JUMP`
<a id="insn-00bccda4"></a> `00bccda4` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00bccda8"></a> `00bccda8` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00bccdac"></a> `00bccdac` | `48 2c 00 d0` | adrp x8,0x1156000 | `FALL_THROUGH`
<a id="insn-00bccdb0"></a> `00bccdb0` | `02 85 43 f9` | ldr x2,[x8, #0x708] | `FALL_THROUGH`
<a id="insn-00bccdb4"></a> `00bccdb4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccdb8"></a> `00bccdb8` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bccdbc"></a> `00bccdbc` | `a7 ae e6 97` | bl 0x00578858 | `UNCONDITIONAL_CALL`
<a id="insn-00bccdc0"></a> `00bccdc0` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccdc4"></a> `00bccdc4` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bccdc8"></a> `00bccdc8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccdcc"></a> `00bccdcc` | `08 91 43 f9` | ldr x8,[x8, #0x720] | `FALL_THROUGH`
<a id="insn-00bccdd0"></a> `00bccdd0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccdd4"></a> `00bccdd4` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bccdd8"></a> `00bccdd8` | `a0 01 00 54` | b.eq 0x00bcce0c | `CONDITIONAL_JUMP`
<a id="insn-00bccddc"></a> `00bccddc` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccde0"></a> `00bccde0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccde4"></a> `00bccde4` | `08 41 40 f9` | ldr x8,[x8, #0x80] | `FALL_THROUGH`
<a id="insn-00bccde8"></a> `00bccde8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccdec"></a> `00bccdec` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bccdf0"></a> `00bccdf0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bccdf4"></a> `00bccdf4` | `08 45 40 f9` | ldr x8,[x8, #0x88] | `FALL_THROUGH`
<a id="insn-00bccdf8"></a> `00bccdf8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bccdfc"></a> `00bccdfc` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bcce00"></a> `00bcce00` | `0c 00 00 14` | b 0x00bcce30 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcce04"></a> `00bcce04` | `1f 03 00 71` | cmp w24,#0x0 | `FALL_THROUGH`
<a id="insn-00bcce08"></a> `00bcce08` | `10 00 00 14` | b 0x00bcce48 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcce0c"></a> `00bcce0c` | `ff 2e 00 71` | cmp w23,#0xb | `FALL_THROUGH`
<a id="insn-00bcce10"></a> `00bcce10` | `e8 00 00 54` | b.hi 0x00bcce2c | `CONDITIONAL_JUMP`
<a id="insn-00bcce14"></a> `00bcce14` | `28 ba ff 90` | adrp x8,0x310000 | `FALL_THROUGH`
<a id="insn-00bcce18"></a> `00bcce18` | `08 e1 01 91` | add x8,x8,#0x78 | `FALL_THROUGH`
<a id="insn-00bcce1c"></a> `00bcce1c` | `08 d9 77 b8` | ldr w8,[x8, w23, SXTW #0x2] | `FALL_THROUGH`
<a id="insn-00bcce20"></a> `00bcce20` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bcce24"></a> `00bcce24` | `c8 02 00 b9` | str w8,[x22] | `FALL_THROUGH`
<a id="insn-00bcce28"></a> `00bcce28` | `07 00 00 14` | b 0x00bcce44 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcce2c"></a> `00bcce2c` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bcce30"></a> `00bcce30` | `a0 b7 ff b0` | adrp x0,0x2c1000 | `FALL_THROUGH`
<a id="insn-00bcce34"></a> `00bcce34` | `00 d4 26 91` | add x0,x0,#0x9b5 | `FALL_THROUGH`
<a id="insn-00bcce38"></a> `00bcce38` | `e1 03 17 2a` | mov w1,w23 | `FALL_THROUGH`
<a id="insn-00bcce3c"></a> `00bcce3c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bcce40"></a> `00bcce40` | `ac 4a 02 94` | bl 0x00c5f8f0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcce44"></a> `00bcce44` | `bf 02 00 71` | cmp w21,#0x0 | `FALL_THROUGH`
<a id="insn-00bcce48"></a> `00bcce48` | `e8 07 9f 1a` | cset w8,ne | `FALL_THROUGH`
<a id="insn-00bcce4c"></a> `00bcce4c` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00bcce50"></a> `00bcce50` | `e0 13 94 9a` | csel x0,xzr,x20,ne | `FALL_THROUGH`
<a id="insn-00bcce54"></a> `00bcce54` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bcce58"></a> `00bcce58` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bcce5c"></a> `00bcce5c` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcce60"></a> `00bcce60` | `f8 5f c4 a8` | ldp x24,x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bcce64"></a> `00bcce64` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcccb0`](#insn-00bcccb0) 範囲 `[['00bcccb0', '00bccd2f']]`
  - `CONDITIONAL_JUMP` [`00bccd2c`](#insn-00bccd2c) → [`00bccd70`](#insn-00bccd70)
  - `FALL_THROUGH` [`00bccd2c`](#insn-00bccd2c) → [`00bccd30`](#insn-00bccd30)
- ブロック [`00bccd30`](#insn-00bccd30) 範囲 `[['00bccd30', '00bccd6f']]`
  - `UNCONDITIONAL_JUMP` [`00bccd6c`](#insn-00bccd6c) → [`00bccd74`](#insn-00bccd74)
- ブロック [`00bccd70`](#insn-00bccd70) 範囲 `[['00bccd70', '00bccd73']]`
  - `FALL_THROUGH` [`00bccd70`](#insn-00bccd70) → [`00bccd74`](#insn-00bccd74)
- ブロック [`00bccd74`](#insn-00bccd74) 範囲 `[['00bccd74', '00bccd8f']]`
  - `CONDITIONAL_JUMP` [`00bccd8c`](#insn-00bccd8c) → [`00bcce04`](#insn-00bcce04)
  - `FALL_THROUGH` [`00bccd8c`](#insn-00bccd8c) → [`00bccd90`](#insn-00bccd90)
- ブロック [`00bccd90`](#insn-00bccd90) 範囲 `[['00bccd90', '00bccda3']]`
  - `CONDITIONAL_JUMP` [`00bccda0`](#insn-00bccda0) → [`00bcce4c`](#insn-00bcce4c)
  - `FALL_THROUGH` [`00bccda0`](#insn-00bccda0) → [`00bccda4`](#insn-00bccda4)
- ブロック [`00bccda4`](#insn-00bccda4) 範囲 `[['00bccda4', '00bccddb']]`
  - `CONDITIONAL_JUMP` [`00bccdd8`](#insn-00bccdd8) → [`00bcce0c`](#insn-00bcce0c)
  - `FALL_THROUGH` [`00bccdd8`](#insn-00bccdd8) → [`00bccddc`](#insn-00bccddc)
- ブロック [`00bccddc`](#insn-00bccddc) 範囲 `[['00bccddc', '00bcce03']]`
  - `UNCONDITIONAL_JUMP` [`00bcce00`](#insn-00bcce00) → [`00bcce30`](#insn-00bcce30)
- ブロック [`00bcce04`](#insn-00bcce04) 範囲 `[['00bcce04', '00bcce0b']]`
  - `UNCONDITIONAL_JUMP` [`00bcce08`](#insn-00bcce08) → [`00bcce48`](#insn-00bcce48)
- ブロック [`00bcce0c`](#insn-00bcce0c) 範囲 `[['00bcce0c', '00bcce13']]`
  - `CONDITIONAL_JUMP` [`00bcce10`](#insn-00bcce10) → [`00bcce2c`](#insn-00bcce2c)
  - `FALL_THROUGH` [`00bcce10`](#insn-00bcce10) → [`00bcce14`](#insn-00bcce14)
- ブロック [`00bcce14`](#insn-00bcce14) 範囲 `[['00bcce14', '00bcce2b']]`
  - `UNCONDITIONAL_JUMP` [`00bcce28`](#insn-00bcce28) → [`00bcce44`](#insn-00bcce44)
- ブロック [`00bcce2c`](#insn-00bcce2c) 範囲 `[['00bcce2c', '00bcce2f']]`
  - `FALL_THROUGH` [`00bcce2c`](#insn-00bcce2c) → [`00bcce30`](#insn-00bcce30)
- ブロック [`00bcce30`](#insn-00bcce30) 範囲 `[['00bcce30', '00bcce43']]`
  - `FALL_THROUGH` [`00bcce40`](#insn-00bcce40) → [`00bcce44`](#insn-00bcce44)
- ブロック [`00bcce44`](#insn-00bcce44) 範囲 `[['00bcce44', '00bcce47']]`
  - `FALL_THROUGH` [`00bcce44`](#insn-00bcce44) → [`00bcce48`](#insn-00bcce48)
- ブロック [`00bcce48`](#insn-00bcce48) 範囲 `[['00bcce48', '00bcce4b']]`
  - `FALL_THROUGH` [`00bcce48`](#insn-00bcce48) → [`00bcce4c`](#insn-00bcce4c)
- ブロック [`00bcce4c`](#insn-00bcce4c) 範囲 `[['00bcce4c', '00bcce67']]`

## 命令位置別の参照

- [`00bcccb0`](#insn-00bcccb0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccb4`](#insn-00bcccb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccb8`](#insn-00bcccb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcccbc`](#insn-00bcccbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccce8`](#insn-00bccce8) → `01156698`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bcccfc`](#insn-00bcccfc) → [`00499dd4`](../00499/00499dd4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00499dd4` · 推定シンボル `None` · 推定型 `None`
- [`00bccd08`](#insn-00bccd08) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bccd2c`](#insn-00bccd2c) → [`00bccd70`](#insn-00bccd70) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccd58`](#insn-00bccd58) → `002a1949`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bccd5c`](#insn-00bccd5c) → `002aa541`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bccd64`](#insn-00bccd64) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bccd6c`](#insn-00bccd6c) → [`00bccd74`](#insn-00bccd74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccd8c`](#insn-00bccd8c) → [`00bcce04`](#insn-00bcce04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccda0`](#insn-00bccda0) → [`00bcce4c`](#insn-00bcce4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bccdb0`](#insn-00bccdb0) → `01156708`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bccdbc`](#insn-00bccdbc) → [`00578858`](../00578/00578858.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00578858` · 推定シンボル `None` · 推定型 `None`
- [`00bccdd8`](#insn-00bccdd8) → [`00bcce0c`](#insn-00bcce0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce00`](#insn-00bcce00) → [`00bcce30`](#insn-00bcce30) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce08`](#insn-00bcce08) → [`00bcce48`](#insn-00bcce48) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce10`](#insn-00bcce10) → [`00bcce2c`](#insn-00bcce2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce1c`](#insn-00bcce1c) → `00310078`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce28`](#insn-00bcce28) → [`00bcce44`](#insn-00bcce44) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce34`](#insn-00bcce34) → `002c19b5`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcce40`](#insn-00bcce40) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`
- [`00bcce54`](#insn-00bcce54) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce58`](#insn-00bcce58) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcce5c`](#insn-00bcce5c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcccb0`](#insn-00bcccb0)

~~~json
{
  "source": "00bcccb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccb4`](#insn-00bcccb4)

~~~json
{
  "source": "00bcccb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccb8`](#insn-00bcccb8)

~~~json
{
  "source": "00bcccb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcccbc`](#insn-00bcccbc)

~~~json
{
  "source": "00bcccbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccce8`](#insn-00bccce8)

~~~json
{
  "source": "00bccce8",
  "target": "01156698",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156698",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcccfc`](#insn-00bcccfc)

~~~json
{
  "source": "00bcccfc",
  "target": "00499dd4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd08`](#insn-00bccd08)

~~~json
{
  "source": "00bccd08",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd2c`](#insn-00bccd2c)

~~~json
{
  "source": "00bccd2c",
  "target": "00bccd70",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccd58`](#insn-00bccd58)

~~~json
{
  "source": "00bccd58",
  "target": "002a1949",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a1949",
  "offset": 0,
  "size": 55,
  "datatype": "string",
  "bytes": "52656d6f746520436f6e6669673a204661696c656420746f2072657472696576",
  "capture_start": "002a1949",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bccd5c`](#insn-00bccd5c)

~~~json
{
  "source": "00bccd5c",
  "target": "002aa541",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002aa541",
  "offset": 0,
  "size": 10,
  "datatype": "string",
  "bytes": "3c756e6b6e6f776e3e00",
  "capture_start": "002aa541",
  "capture_bytes": 10,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bccd64`](#insn-00bccd64)

~~~json
{
  "source": "00bccd64",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccd6c`](#insn-00bccd6c)

~~~json
{
  "source": "00bccd6c",
  "target": "00bccd74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccd8c`](#insn-00bccd8c)

~~~json
{
  "source": "00bccd8c",
  "target": "00bcce04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccda0`](#insn-00bccda0)

~~~json
{
  "source": "00bccda0",
  "target": "00bcce4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bccdb0`](#insn-00bccdb0)

~~~json
{
  "source": "00bccdb0",
  "target": "01156708",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156708",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bccdbc`](#insn-00bccdbc)

~~~json
{
  "source": "00bccdbc",
  "target": "00578858",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bccdd8`](#insn-00bccdd8)

~~~json
{
  "source": "00bccdd8",
  "target": "00bcce0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce00`](#insn-00bcce00)

~~~json
{
  "source": "00bcce00",
  "target": "00bcce30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce08`](#insn-00bcce08)

~~~json
{
  "source": "00bcce08",
  "target": "00bcce48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce10`](#insn-00bcce10)

~~~json
{
  "source": "00bcce10",
  "target": "00bcce2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce1c`](#insn-00bcce1c)

~~~json
{
  "source": "00bcce1c",
  "target": "00310078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce28`](#insn-00bcce28)

~~~json
{
  "source": "00bcce28",
  "target": "00bcce44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce34`](#insn-00bcce34)

~~~json
{
  "source": "00bcce34",
  "target": "002c19b5",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c19b5",
  "offset": 0,
  "size": 76,
  "datatype": "string",
  "bytes": "556e61626c6520746f20636f6e7665727420736f757263652028256429206f66",
  "capture_start": "002c19b5",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bcce40`](#insn-00bcce40)

~~~json
{
  "source": "00bcce40",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcce54`](#insn-00bcce54)

~~~json
{
  "source": "00bcce54",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce58`](#insn-00bcce58)

~~~json
{
  "source": "00bcce58",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcce5c`](#insn-00bcce5c)

~~~json
{
  "source": "00bcce5c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

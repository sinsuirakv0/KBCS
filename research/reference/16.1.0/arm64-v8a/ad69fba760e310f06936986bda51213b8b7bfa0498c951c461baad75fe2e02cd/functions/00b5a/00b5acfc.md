# 00b5acfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b573c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0067.md#compare-3d8fd4ba0109a03b5fe22e657fcab962)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b5acfc",
  "name": "_ZN8firebase4util32JniResultCallback_nativeOnResultEP7_JNIEnvP8_jobjectS4_hhP8_jstringll",
  "size": 304,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f23df7f8253ea20b6a080631f1ea4adfc6e50c5fc3ee5975414d1224564134c4",
  "source_text_sha256": "f23df7f8253ea20b6a080631f1ea4adfc6e50c5fc3ee5975414d1224564134c4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b5acfc",
        "00b5ae2b"
      ]
    ],
    "bytes_sha256": "8440012b3746e9503f35d5f2ac2f37f881b6409d791877fbcfb59d44ca35a323",
    "instruction_count": 76,
    "instruction_bytes": 304,
    "body_bytes": 304,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5fb70](../00c5f/00c5fb70.md)
- [00c602f0](../00c60/00c602f0.md)
- [00c60300](../00c60/00c60300.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2073 bytes

~~~c

void _ZN8firebase4util32JniResultCallback_nativeOnResultEP7_JNIEnvP8_jobjectS4_hhP8_jstringll
               (long *param_1,undefined8 param_2,undefined8 param_3,char param_4,char param_5,
               undefined8 param_6,code *param_7,long *param_8)

{
  void *pvVar1;
  long *__ptr;
  long lVar2;
  long lVar3;
  long lVar4;
  long lVar5;
  undefined4 uVar6;
  byte local_80 [16];
  void *local_70;
  long local_68;
  
  lVar5 = tpidr_el0;
  local_68 = *(long *)(lVar5 + 0x28);
                    /* try { // try from 00b5ad24 to 00c5ad37 has its CatchHandler @ 00b621b0 */
                    /* try { // try from 00b5ad38 to 00c5ad43 has its CatchHandler @ 00b621b8 */
  pthread_mutex_lock((pthread_mutex_t *)&DAT_01155f38);
  lVar3 = param_8[1];
  uVar6 = 1;
                    /* try { // try from 00b5ad54 to 00c5ad67 has its CatchHandler @ 00b621c8 */
  *(undefined1 *)(param_8 + 4) = 1;
  if (*param_8 != 0) {
                    /* try { // try from 00b5ad68 to 00c5ad73 has its CatchHandler @ 00b6221c */
    (**(code **)(*param_1 + 0xb0))(param_1);
    __ptr = (long *)param_8[2];
    lVar4 = param_8[3];
                    /* try { // try from 00b5ad74 to 00c5ad8f has its CatchHandler @ 00b621d8 */
    lVar2 = *__ptr;
    *(long *)(lVar2 + 8) = __ptr[1];
    *(long *)__ptr[1] = lVar2;
    *(long *)(lVar4 + 0x10) = *(long *)(lVar4 + 0x10) + -1;
                    /* try { // try from 00b5ad90 to 00c5af1f has its CatchHandler @ 00b57298 */
    _ZdlPv(__ptr);
  }
  pthread_mutex_unlock((pthread_mutex_t *)&DAT_01155f38);
  _ZN8firebase4util15JStringToStringEP7_JNIEnvP8_jobject(local_80,param_1,param_6);
  if (param_5 != '\0') {
    uVar6 = 2;
  }
  if (param_4 != '\0') {
    uVar6 = 0;
  }
  pvVar1 = (void *)((ulong)local_80 | 1);
  if ((local_80[0] & 1) != 0) {
    pvVar1 = local_70;
  }
  (*param_7)(param_1,param_3,uVar6,pvVar1,lVar3);
  if ((local_80[0] & 1) != 0) {
    _ZdlPv(local_70);
  }
  if (*(long *)(lVar5 + 0x28) == local_68) {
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
<a id="insn-00b5acfc"></a> `00b5acfc` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b5ad00"></a> `00b5ad00` | `fc 6f 02 a9` | stp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5ad04"></a> `00b5ad04` | `fa 67 03 a9` | stp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5ad08"></a> `00b5ad08` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b5ad0c"></a> `00b5ad0c` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b5ad10"></a> `00b5ad10` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b5ad14"></a> `00b5ad14` | `fd 7b 07 a9` | stp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b5ad18"></a> `00b5ad18` | `fd c3 01 91` | add x29,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00b5ad1c"></a> `00b5ad1c` | `5b d0 3b d5` | mrs x27,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00b5ad20"></a> `00b5ad20` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00b5ad24"></a> `00b5ad24` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b5ad28"></a> `00b5ad28` | `c0 2f 00 f0` | adrp x0,0x1155000 | `FALL_THROUGH`
<a id="insn-00b5ad2c"></a> `00b5ad2c` | `00 e0 3c 91` | add x0,x0,#0xf38 | `FALL_THROUGH`
<a id="insn-00b5ad30"></a> `00b5ad30` | `fa 03 07 aa` | mov x26,x7 | `FALL_THROUGH`
<a id="insn-00b5ad34"></a> `00b5ad34` | `f3 03 06 aa` | mov x19,x6 | `FALL_THROUGH`
<a id="insn-00b5ad38"></a> `00b5ad38` | `f9 03 05 aa` | mov x25,x5 | `FALL_THROUGH`
<a id="insn-00b5ad3c"></a> `00b5ad3c` | `f7 03 04 2a` | mov w23,w4 | `FALL_THROUGH`
<a id="insn-00b5ad40"></a> `00b5ad40` | `f6 03 03 2a` | mov w22,w3 | `FALL_THROUGH`
<a id="insn-00b5ad44"></a> `00b5ad44` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00b5ad48"></a> `00b5ad48` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b5ad4c"></a> `00b5ad4c` | `69 15 04 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00b5ad50"></a> `00b5ad50` | `41 63 40 a9` | ldp x1,x24,[x26] | `FALL_THROUGH`
<a id="insn-00b5ad54"></a> `00b5ad54` | `3c 00 80 52` | mov w28,#0x1 | `FALL_THROUGH`
<a id="insn-00b5ad58"></a> `00b5ad58` | `5c 83 00 39` | strb w28,[x26, #0x20] | `FALL_THROUGH`
<a id="insn-00b5ad5c"></a> `00b5ad5c` | `c1 01 00 b4` | cbz x1,0x00b5ad94 | `CONDITIONAL_JUMP`
<a id="insn-00b5ad60"></a> `00b5ad60` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00b5ad64"></a> `00b5ad64` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b5ad68"></a> `00b5ad68` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00b5ad6c"></a> `00b5ad6c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b5ad70"></a> `00b5ad70` | `40 23 41 a9` | ldp x0,x8,[x26, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ad74"></a> `00b5ad74` | `09 28 40 a9` | ldp x9,x10,[x0] | `FALL_THROUGH`
<a id="insn-00b5ad78"></a> `00b5ad78` | `2a 05 00 f9` | str x10,[x9, #0x8] | `FALL_THROUGH`
<a id="insn-00b5ad7c"></a> `00b5ad7c` | `0a 04 40 f9` | ldr x10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00b5ad80"></a> `00b5ad80` | `49 01 00 f9` | str x9,[x10] | `FALL_THROUGH`
<a id="insn-00b5ad84"></a> `00b5ad84` | `09 09 40 f9` | ldr x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ad88"></a> `00b5ad88` | `29 05 00 d1` | sub x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00b5ad8c"></a> `00b5ad8c` | `09 09 00 f9` | str x9,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00b5ad90"></a> `00b5ad90` | `5c 07 04 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b5ad94"></a> `00b5ad94` | `c0 2f 00 f0` | adrp x0,0x1155000 | `FALL_THROUGH`
<a id="insn-00b5ad98"></a> `00b5ad98` | `00 e0 3c 91` | add x0,x0,#0xf38 | `FALL_THROUGH`
<a id="insn-00b5ad9c"></a> `00b5ad9c` | `59 15 04 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00b5ada0"></a> `00b5ada0` | `e8 03 00 91` | mov x8,sp | `FALL_THROUGH`
<a id="insn-00b5ada4"></a> `00b5ada4` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b5ada8"></a> `00b5ada8` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00b5adac"></a> `00b5adac` | `fa 03 00 91` | mov x26,sp | `FALL_THROUGH`
<a id="insn-00b5adb0"></a> `00b5adb0` | `70 13 04 94` | bl 0x00c5fb70 | `UNCONDITIONAL_CALL`
<a id="insn-00b5adb4"></a> `00b5adb4` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b5adb8"></a> `00b5adb8` | `ea 0b 40 f9` | ldr x10,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5adbc"></a> `00b5adbc` | `ff 1e 00 72` | tst w23,#0xff | `FALL_THROUGH`
<a id="insn-00b5adc0"></a> `00b5adc0` | `89 07 9c 1a` | cinc w9,w28,ne | `FALL_THROUGH`
<a id="insn-00b5adc4"></a> `00b5adc4` | `df 1e 00 72` | tst w22,#0xff | `FALL_THROUGH`
<a id="insn-00b5adc8"></a> `00b5adc8` | `22 01 9f 1a` | csel w2,w9,wzr,eq | `FALL_THROUGH`
<a id="insn-00b5adcc"></a> `00b5adcc` | `49 03 40 b2` | orr x9,x26,#0x1 | `FALL_THROUGH`
<a id="insn-00b5add0"></a> `00b5add0` | `1f 01 00 72` | tst w8,#0x1 | `FALL_THROUGH`
<a id="insn-00b5add4"></a> `00b5add4` | `23 01 8a 9a` | csel x3,x9,x10,eq | `FALL_THROUGH`
<a id="insn-00b5add8"></a> `00b5add8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b5addc"></a> `00b5addc` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00b5ade0"></a> `00b5ade0` | `e4 03 18 aa` | mov x4,x24 | `FALL_THROUGH`
<a id="insn-00b5ade4"></a> `00b5ade4` | `60 02 3f d6` | blr x19 | `COMPUTED_CALL`
<a id="insn-00b5ade8"></a> `00b5ade8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00b5adec"></a> `00b5adec` | `68 00 00 36` | tbz w8,#0x0,0x00b5adf8 | `CONDITIONAL_JUMP`
<a id="insn-00b5adf0"></a> `00b5adf0` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b5adf4"></a> `00b5adf4` | `43 07 04 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00b5adf8"></a> `00b5adf8` | `68 17 40 f9` | ldr x8,[x27, #0x28] | `FALL_THROUGH`
<a id="insn-00b5adfc"></a> `00b5adfc` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00b5ae00"></a> `00b5ae00` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b5ae04"></a> `00b5ae04` | `21 01 00 54` | b.ne 0x00b5ae28 | `CONDITIONAL_JUMP`
<a id="insn-00b5ae08"></a> `00b5ae08` | `fd 7b 47 a9` | ldp x29,x30,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00b5ae0c"></a> `00b5ae0c` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00b5ae10"></a> `00b5ae10` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00b5ae14"></a> `00b5ae14` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00b5ae18"></a> `00b5ae18` | `fa 67 43 a9` | ldp x26,x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00b5ae1c"></a> `00b5ae1c` | `fc 6f 42 a9` | ldp x28,x27,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b5ae20"></a> `00b5ae20` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00b5ae24"></a> `00b5ae24` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b5ae28"></a> `00b5ae28` | `42 07 04 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b5acfc`](#insn-00b5acfc) 範囲 `[['00b5acfc', '00b5ad23']]`
  - `FALL_THROUGH` [`00b5ad20`](#insn-00b5ad20) → [`00b5ad24`](#insn-00b5ad24)
- ブロック [`00b5ad24`](#insn-00b5ad24) 範囲 `[['00b5ad24', '00b5ad37']]`
  - `FALL_THROUGH` [`00b5ad34`](#insn-00b5ad34) → [`00b5ad38`](#insn-00b5ad38)
- ブロック [`00b5ad38`](#insn-00b5ad38) 範囲 `[['00b5ad38', '00b5ad53']]`
  - `FALL_THROUGH` [`00b5ad50`](#insn-00b5ad50) → [`00b5ad54`](#insn-00b5ad54)
- ブロック [`00b5ad54`](#insn-00b5ad54) 範囲 `[['00b5ad54', '00b5ad5f']]`
  - `CONDITIONAL_JUMP` [`00b5ad5c`](#insn-00b5ad5c) → [`00b5ad94`](#insn-00b5ad94)
  - `FALL_THROUGH` [`00b5ad5c`](#insn-00b5ad5c) → [`00b5ad60`](#insn-00b5ad60)
- ブロック [`00b5ad60`](#insn-00b5ad60) 範囲 `[['00b5ad60', '00b5ad67']]`
  - `FALL_THROUGH` [`00b5ad64`](#insn-00b5ad64) → [`00b5ad68`](#insn-00b5ad68)
- ブロック [`00b5ad68`](#insn-00b5ad68) 範囲 `[['00b5ad68', '00b5ad73']]`
  - `FALL_THROUGH` [`00b5ad70`](#insn-00b5ad70) → [`00b5ad74`](#insn-00b5ad74)
- ブロック [`00b5ad74`](#insn-00b5ad74) 範囲 `[['00b5ad74', '00b5ad8f']]`
  - `FALL_THROUGH` [`00b5ad8c`](#insn-00b5ad8c) → [`00b5ad90`](#insn-00b5ad90)
- ブロック [`00b5ad90`](#insn-00b5ad90) 範囲 `[['00b5ad90', '00b5ad93']]`
  - `FALL_THROUGH` [`00b5ad90`](#insn-00b5ad90) → [`00b5ad94`](#insn-00b5ad94)
- ブロック [`00b5ad94`](#insn-00b5ad94) 範囲 `[['00b5ad94', '00b5adef']]`
  - `CONDITIONAL_JUMP` [`00b5adec`](#insn-00b5adec) → [`00b5adf8`](#insn-00b5adf8)
  - `FALL_THROUGH` [`00b5adec`](#insn-00b5adec) → [`00b5adf0`](#insn-00b5adf0)
- ブロック [`00b5adf0`](#insn-00b5adf0) 範囲 `[['00b5adf0', '00b5adf7']]`
  - `FALL_THROUGH` [`00b5adf4`](#insn-00b5adf4) → [`00b5adf8`](#insn-00b5adf8)
- ブロック [`00b5adf8`](#insn-00b5adf8) 範囲 `[['00b5adf8', '00b5ae07']]`
  - `CONDITIONAL_JUMP` [`00b5ae04`](#insn-00b5ae04) → [`00b5ae28`](#insn-00b5ae28)
  - `FALL_THROUGH` [`00b5ae04`](#insn-00b5ae04) → [`00b5ae08`](#insn-00b5ae08)
- ブロック [`00b5ae08`](#insn-00b5ae08) 範囲 `[['00b5ae08', '00b5ae27']]`
- ブロック [`00b5ae28`](#insn-00b5ae28) 範囲 `[['00b5ae28', '00b5ae2b']]`

## 命令位置別の参照

- [`00b5ad00`](#insn-00b5ad00) → `Stack[-0x60]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad04`](#insn-00b5ad04) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad08`](#insn-00b5ad08) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad0c`](#insn-00b5ad0c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad10`](#insn-00b5ad10) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad14`](#insn-00b5ad14) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad2c`](#insn-00b5ad2c) → `01155f38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad48`](#insn-00b5ad48) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad4c`](#insn-00b5ad4c) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad5c`](#insn-00b5ad5c) → [`00b5ad94`](#insn-00b5ad94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad90`](#insn-00b5ad90) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad98`](#insn-00b5ad98) → `01155f38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ad9c`](#insn-00b5ad9c) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00b5adb0`](#insn-00b5adb0) → [`00c5fb70`](../00c5f/00c5fb70.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb70` · 推定シンボル `None` · 推定型 `None`
- [`00b5adb4`](#insn-00b5adb4) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5adb8`](#insn-00b5adb8) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ade8`](#insn-00b5ade8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5adec`](#insn-00b5adec) → [`00b5adf8`](#insn-00b5adf8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5adf0`](#insn-00b5adf0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5adf4`](#insn-00b5adf4) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00b5adfc`](#insn-00b5adfc) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae04`](#insn-00b5ae04) → [`00b5ae28`](#insn-00b5ae28) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae08`](#insn-00b5ae08) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae0c`](#insn-00b5ae0c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae10`](#insn-00b5ae10) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae14`](#insn-00b5ae14) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae18`](#insn-00b5ae18) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae1c`](#insn-00b5ae1c) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b5ae28`](#insn-00b5ae28) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b5ad00`](#insn-00b5ad00)

~~~json
{
  "source": "00b5ad00",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad04`](#insn-00b5ad04)

~~~json
{
  "source": "00b5ad04",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad08`](#insn-00b5ad08)

~~~json
{
  "source": "00b5ad08",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad0c`](#insn-00b5ad0c)

~~~json
{
  "source": "00b5ad0c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad10`](#insn-00b5ad10)

~~~json
{
  "source": "00b5ad10",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad14`](#insn-00b5ad14)

~~~json
{
  "source": "00b5ad14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad2c`](#insn-00b5ad2c)

~~~json
{
  "source": "00b5ad2c",
  "target": "01155f38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad48`](#insn-00b5ad48)

~~~json
{
  "source": "00b5ad48",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad4c`](#insn-00b5ad4c)

~~~json
{
  "source": "00b5ad4c",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5ad5c`](#insn-00b5ad5c)

~~~json
{
  "source": "00b5ad5c",
  "target": "00b5ad94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad90`](#insn-00b5ad90)

~~~json
{
  "source": "00b5ad90",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5ad98`](#insn-00b5ad98)

~~~json
{
  "source": "00b5ad98",
  "target": "01155f38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ad9c`](#insn-00b5ad9c)

~~~json
{
  "source": "00b5ad9c",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5adb0`](#insn-00b5adb0)

~~~json
{
  "source": "00b5adb0",
  "target": "00c5fb70",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5adb4`](#insn-00b5adb4)

~~~json
{
  "source": "00b5adb4",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5adb8`](#insn-00b5adb8)

~~~json
{
  "source": "00b5adb8",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ade8`](#insn-00b5ade8)

~~~json
{
  "source": "00b5ade8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5adec`](#insn-00b5adec)

~~~json
{
  "source": "00b5adec",
  "target": "00b5adf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5adf0`](#insn-00b5adf0)

~~~json
{
  "source": "00b5adf0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5adf4`](#insn-00b5adf4)

~~~json
{
  "source": "00b5adf4",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b5adfc`](#insn-00b5adfc)

~~~json
{
  "source": "00b5adfc",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae04`](#insn-00b5ae04)

~~~json
{
  "source": "00b5ae04",
  "target": "00b5ae28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae08`](#insn-00b5ae08)

~~~json
{
  "source": "00b5ae08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae0c`](#insn-00b5ae0c)

~~~json
{
  "source": "00b5ae0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae10`](#insn-00b5ae10)

~~~json
{
  "source": "00b5ae10",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae14`](#insn-00b5ae14)

~~~json
{
  "source": "00b5ae14",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae18`](#insn-00b5ae18)

~~~json
{
  "source": "00b5ae18",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae1c`](#insn-00b5ae1c)

~~~json
{
  "source": "00b5ae1c",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b5ae28`](#insn-00b5ae28)

~~~json
{
  "source": "00b5ae28",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00c3bcfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c383c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0083.md#compare-a008beb1f546ee4426464358441382e9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c3bcfc",
  "name": "_ZNSt6__ndk111__call_onceERVmPvPFvS2_E",
  "size": 256,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fad561a20abebc3489f2593811968c91bf18d84c6bc015537b2ce7eb97b8ce05",
  "source_text_sha256": "fad561a20abebc3489f2593811968c91bf18d84c6bc015537b2ce7eb97b8ce05",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c3bcfc",
        "00c3bdfb"
      ]
    ],
    "bytes_sha256": "7116a85f6780f1ca66d90ece6caf9d2fa4537b1adc913bc991972c1a00f97235",
    "instruction_count": 64,
    "instruction_bytes": 256,
    "body_bytes": 256,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

- [00c62b30](../00c62/00c62b30.md)

## 呼び出し先

- [00c602f0](../00c60/00c602f0.md)
- [00c60300](../00c60/00c60300.md)
- [00c62e10](../00c62/00c62e10.md)
- [00c62e20](../00c62/00c62e20.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 853 bytes

~~~c

int _ZNSt6__ndk111__call_onceERVmPvPFvS2_E(long *param_1,undefined8 param_2,code *param_3)

{
  int iVar1;
  long lVar2;
  
  pthread_mutex_lock((pthread_mutex_t *)&DAT_01158b60);
  lVar2 = *param_1;
  while (lVar2 == 1) {
    pthread_cond_wait((pthread_cond_t *)&DAT_01158b88,(pthread_mutex_t *)&DAT_01158b60);
    lVar2 = *param_1;
  }
  if (*param_1 != 0) {
    iVar1 = pthread_mutex_unlock((pthread_mutex_t *)&DAT_01158b60);
    return iVar1;
  }
  *param_1 = 1;
  pthread_mutex_unlock((pthread_mutex_t *)&DAT_01158b60);
  (*param_3)(param_2);
  pthread_mutex_lock((pthread_mutex_t *)&DAT_01158b60);
                    /* catch() { ... } // from try @ 00c3bc18 with catch @ 00c3bdc0 */
  *param_1 = -1;
  pthread_mutex_unlock((pthread_mutex_t *)&DAT_01158b60);
  iVar1 = pthread_cond_broadcast((pthread_cond_t *)&DAT_01158b88);
  return iVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c3bcfc"></a> `00c3bcfc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c3bd00"></a> `00c3bd00` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00c3bd04"></a> `00c3bd04` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3bd08"></a> `00c3bd08` | `f7 13 00 f9` | str x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3bd0c"></a> `00c3bd0c` | `f6 57 03 a9` | stp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3bd10"></a> `00c3bd10` | `f4 4f 04 a9` | stp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3bd14"></a> `00c3bd14` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00c3bd18"></a> `00c3bd18` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c3bd1c"></a> `00c3bd1c` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bd20"></a> `00c3bd20` | `00 80 2d 91` | add x0,x0,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bd24"></a> `00c3bd24` | `f4 03 02 aa` | mov x20,x2 | `FALL_THROUGH`
<a id="insn-00c3bd28"></a> `00c3bd28` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00c3bd2c"></a> `00c3bd2c` | `71 91 00 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bd30"></a> `00c3bd30` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3bd34"></a> `00c3bd34` | `1f 05 00 f1` | cmp x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3bd38"></a> `00c3bd38` | `61 01 00 54` | b.ne 0x00c3bd64 | `CONDITIONAL_JUMP`
<a id="insn-00c3bd3c"></a> `00c3bd3c` | `f6 28 00 b0` | adrp x22,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bd40"></a> `00c3bd40` | `d6 22 2e 91` | add x22,x22,#0xb88 | `FALL_THROUGH`
<a id="insn-00c3bd44"></a> `00c3bd44` | `f7 28 00 b0` | adrp x23,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bd48"></a> `00c3bd48` | `f7 82 2d 91` | add x23,x23,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bd4c"></a> `00c3bd4c` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00c3bd50"></a> `00c3bd50` | `e1 03 17 aa` | mov x1,x23 | `FALL_THROUGH`
<a id="insn-00c3bd54"></a> `00c3bd54` | `33 9c 00 94` | bl 0x00c62e20 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bd58"></a> `00c3bd58` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3bd5c"></a> `00c3bd5c` | `1f 05 00 f1` | cmp x8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3bd60"></a> `00c3bd60` | `60 ff ff 54` | b.eq 0x00c3bd4c | `CONDITIONAL_JUMP`
<a id="insn-00c3bd64"></a> `00c3bd64` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3bd68"></a> `00c3bd68` | `48 01 00 b4` | cbz x8,0x00c3bd90 | `CONDITIONAL_JUMP`
<a id="insn-00c3bd6c"></a> `00c3bd6c` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bd70"></a> `00c3bd70` | `00 80 2d 91` | add x0,x0,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bd74"></a> `00c3bd74` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3bd78"></a> `00c3bd78` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3bd7c"></a> `00c3bd7c` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3bd80"></a> `00c3bd80` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3bd84"></a> `00c3bd84` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00c3bd88"></a> `00c3bd88` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3bd8c"></a> `00c3bd8c` | `5d 91 00 14` | b 0x00c60300 | `CALL_TERMINATOR`
<a id="insn-00c3bd90"></a> `00c3bd90` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00c3bd94"></a> `00c3bd94` | `f3 03 00 f9` | str x19,[sp] | `FALL_THROUGH`
<a id="insn-00c3bd98"></a> `00c3bd98` | `ff 23 00 39` | strb wzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00c3bd9c"></a> `00c3bd9c` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3bda0"></a> `00c3bda0` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bda4"></a> `00c3bda4` | `00 80 2d 91` | add x0,x0,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bda8"></a> `00c3bda8` | `56 91 00 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bdac"></a> `00c3bdac` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00c3bdb0"></a> `00c3bdb0` | `80 02 3f d6` | blr x20 | `COMPUTED_CALL`
<a id="insn-00c3bdb4"></a> `00c3bdb4` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bdb8"></a> `00c3bdb8` | `00 80 2d 91` | add x0,x0,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bdbc"></a> `00c3bdbc` | `4d 91 00 94` | bl 0x00c602f0 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bdc0"></a> `00c3bdc0` | `08 00 80 92` | mov x8,#-0x1 | `FALL_THROUGH`
<a id="insn-00c3bdc4"></a> `00c3bdc4` | `68 fe 9f c8` | stlr x8,[x19] | `FALL_THROUGH`
<a id="insn-00c3bdc8"></a> `00c3bdc8` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bdcc"></a> `00c3bdcc` | `00 80 2d 91` | add x0,x0,#0xb60 | `FALL_THROUGH`
<a id="insn-00c3bdd0"></a> `00c3bdd0` | `4c 91 00 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bdd4"></a> `00c3bdd4` | `e0 28 00 b0` | adrp x0,0x1158000 | `FALL_THROUGH`
<a id="insn-00c3bdd8"></a> `00c3bdd8` | `00 20 2e 91` | add x0,x0,#0xb88 | `FALL_THROUGH`
<a id="insn-00c3bddc"></a> `00c3bddc` | `0d 9c 00 94` | bl 0x00c62e10 | `UNCONDITIONAL_CALL`
<a id="insn-00c3bde0"></a> `00c3bde0` | `f4 4f 44 a9` | ldp x20,x19,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00c3bde4"></a> `00c3bde4` | `f7 13 40 f9` | ldr x23,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00c3bde8"></a> `00c3bde8` | `f6 57 43 a9` | ldp x22,x21,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00c3bdec"></a> `00c3bdec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c3bdf0"></a> `00c3bdf0` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00c3bdf4"></a> `00c3bdf4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c3bdf8"></a> `00c3bdf8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c3bcfc`](#insn-00c3bcfc) 範囲 `[['00c3bcfc', '00c3bd3b']]`
  - `CONDITIONAL_JUMP` [`00c3bd38`](#insn-00c3bd38) → [`00c3bd64`](#insn-00c3bd64)
  - `FALL_THROUGH` [`00c3bd38`](#insn-00c3bd38) → [`00c3bd3c`](#insn-00c3bd3c)
- ブロック [`00c3bd3c`](#insn-00c3bd3c) 範囲 `[['00c3bd3c', '00c3bd4b']]`
  - `FALL_THROUGH` [`00c3bd48`](#insn-00c3bd48) → [`00c3bd4c`](#insn-00c3bd4c)
- ブロック [`00c3bd4c`](#insn-00c3bd4c) 範囲 `[['00c3bd4c', '00c3bd63']]`
  - `CONDITIONAL_JUMP` [`00c3bd60`](#insn-00c3bd60) → [`00c3bd4c`](#insn-00c3bd4c)
  - `FALL_THROUGH` [`00c3bd60`](#insn-00c3bd60) → [`00c3bd64`](#insn-00c3bd64)
- ブロック [`00c3bd64`](#insn-00c3bd64) 範囲 `[['00c3bd64', '00c3bd6b']]`
  - `CONDITIONAL_JUMP` [`00c3bd68`](#insn-00c3bd68) → [`00c3bd90`](#insn-00c3bd90)
  - `FALL_THROUGH` [`00c3bd68`](#insn-00c3bd68) → [`00c3bd6c`](#insn-00c3bd6c)
- ブロック [`00c3bd6c`](#insn-00c3bd6c) 範囲 `[['00c3bd6c', '00c3bd8f']]`
- ブロック [`00c3bd90`](#insn-00c3bd90) 範囲 `[['00c3bd90', '00c3bdbf']]`
  - `FALL_THROUGH` [`00c3bdbc`](#insn-00c3bdbc) → [`00c3bdc0`](#insn-00c3bdc0)
- ブロック [`00c3bdc0`](#insn-00c3bdc0) 範囲 `[['00c3bdc0', '00c3bdfb']]`

## 命令位置別の参照

- [`00c3bd04`](#insn-00c3bd04) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd08`](#insn-00c3bd08) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd0c`](#insn-00c3bd0c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd10`](#insn-00c3bd10) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd20`](#insn-00c3bd20) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd2c`](#insn-00c3bd2c) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd38`](#insn-00c3bd38) → [`00c3bd64`](#insn-00c3bd64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd4c`](#insn-00c3bd4c) → `01158b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd50`](#insn-00c3bd50) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd54`](#insn-00c3bd54) → [`00c62e20`](../00c62/00c62e20.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62e20` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd60`](#insn-00c3bd60) → [`00c3bd4c`](#insn-00c3bd4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd68`](#insn-00c3bd68) → [`00c3bd90`](#insn-00c3bd90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd70`](#insn-00c3bd70) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd74`](#insn-00c3bd74) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd78`](#insn-00c3bd78) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd7c`](#insn-00c3bd7c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd80`](#insn-00c3bd80) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd8c`](#insn-00c3bd8c) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd94`](#insn-00c3bd94) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bd98`](#insn-00c3bd98) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bda4`](#insn-00c3bda4) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bda8`](#insn-00c3bda8) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdb8`](#insn-00c3bdb8) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdbc`](#insn-00c3bdbc) → [`00c602f0`](../00c60/00c602f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c602f0` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdcc`](#insn-00c3bdcc) → `01158b60`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdd0`](#insn-00c3bdd0) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdd8`](#insn-00c3bdd8) → `01158b88`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bddc`](#insn-00c3bddc) → [`00c62e10`](../00c62/00c62e10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62e10` · 推定シンボル `None` · 推定型 `None`
- [`00c3bde0`](#insn-00c3bde0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bde4`](#insn-00c3bde4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bde8`](#insn-00c3bde8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c3bdec`](#insn-00c3bdec) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c3bd04`](#insn-00c3bd04)

~~~json
{
  "source": "00c3bd04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd08`](#insn-00c3bd08)

~~~json
{
  "source": "00c3bd08",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd0c`](#insn-00c3bd0c)

~~~json
{
  "source": "00c3bd0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd10`](#insn-00c3bd10)

~~~json
{
  "source": "00c3bd10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd20`](#insn-00c3bd20)

~~~json
{
  "source": "00c3bd20",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd2c`](#insn-00c3bd2c)

~~~json
{
  "source": "00c3bd2c",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bd38`](#insn-00c3bd38)

~~~json
{
  "source": "00c3bd38",
  "target": "00c3bd64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd4c`](#insn-00c3bd4c)

~~~json
{
  "source": "00c3bd4c",
  "target": "01158b88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd50`](#insn-00c3bd50)

~~~json
{
  "source": "00c3bd50",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd54`](#insn-00c3bd54)

~~~json
{
  "source": "00c3bd54",
  "target": "00c62e20",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bd60`](#insn-00c3bd60)

~~~json
{
  "source": "00c3bd60",
  "target": "00c3bd4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd68`](#insn-00c3bd68)

~~~json
{
  "source": "00c3bd68",
  "target": "00c3bd90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd70`](#insn-00c3bd70)

~~~json
{
  "source": "00c3bd70",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd74`](#insn-00c3bd74)

~~~json
{
  "source": "00c3bd74",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd78`](#insn-00c3bd78)

~~~json
{
  "source": "00c3bd78",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd7c`](#insn-00c3bd7c)

~~~json
{
  "source": "00c3bd7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd80`](#insn-00c3bd80)

~~~json
{
  "source": "00c3bd80",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd8c`](#insn-00c3bd8c)

~~~json
{
  "source": "00c3bd8c",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bd94`](#insn-00c3bd94)

~~~json
{
  "source": "00c3bd94",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bd98`](#insn-00c3bd98)

~~~json
{
  "source": "00c3bd98",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bda4`](#insn-00c3bda4)

~~~json
{
  "source": "00c3bda4",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bda8`](#insn-00c3bda8)

~~~json
{
  "source": "00c3bda8",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bdb8`](#insn-00c3bdb8)

~~~json
{
  "source": "00c3bdb8",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bdbc`](#insn-00c3bdbc)

~~~json
{
  "source": "00c3bdbc",
  "target": "00c602f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bdcc`](#insn-00c3bdcc)

~~~json
{
  "source": "00c3bdcc",
  "target": "01158b60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bdd0`](#insn-00c3bdd0)

~~~json
{
  "source": "00c3bdd0",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bdd8`](#insn-00c3bdd8)

~~~json
{
  "source": "00c3bdd8",
  "target": "01158b88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bddc`](#insn-00c3bddc)

~~~json
{
  "source": "00c3bddc",
  "target": "00c62e10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c3bde0`](#insn-00c3bde0)

~~~json
{
  "source": "00c3bde0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bde4`](#insn-00c3bde4)

~~~json
{
  "source": "00c3bde4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bde8`](#insn-00c3bde8)

~~~json
{
  "source": "00c3bde8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c3bdec`](#insn-00c3bdec)

~~~json
{
  "source": "00c3bdec",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

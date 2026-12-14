# 00bd2edc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcf5a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf5a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0074.md#compare-df82866c43f9018398473f35edbe1dad)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd2edc",
  "name": "_ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEi",
  "size": 232,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f5c0a37cdc9cbb964e98f837dd487eb08aa03bd2f0def32b30c2d7579bebc6bb",
  "source_text_sha256": "f5c0a37cdc9cbb964e98f837dd487eb08aa03bd2f0def32b30c2d7579bebc6bb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd2edc",
        "00bd2fc3"
      ]
    ],
    "bytes_sha256": "351af29ee5754391df5fad247eb55a4e4aec85d0ebcfbcdde66dfd75eecd9f97",
    "instruction_count": 58,
    "instruction_bytes": 232,
    "body_bytes": 232,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c62850](../00c62/00c62850.md)

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb30](../00c5c/00c5cb30.md)
- [00c5f6e0](../00c5f/00c5f6e0.md)
- [00c5fa50](../00c5f/00c5fa50.md)
- [00c5fa90](../00c5f/00c5fa90.md)
- [00c627b0](../00c62/00c627b0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3896 bytes

~~~c

void _ZN8firebase26ReferenceCountedFutureImpl9SafeAllocINS_4auth10AuthResultEEENS_16SafeFutureHandleIT_EEi
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  long lVar1;
  undefined8 *puVar2;
  undefined1 auStack_68 [16];
  long local_58;
  
                    /* catch() { ... } // from try @ 00bd27cc with catch @ 00bd2edc */
                    /* catch() { ... } // from try @ 00bd279c with catch @ 00bd2ee0 */
                    /* catch() { ... } // from try @ 00bd26e8 with catch @ 00bd2ee8 */
                    /* catch() { ... } // from try @ 00bd26c0 with catch @ 00bd2eec */
                    /* catch() { ... } // from try @ 00bd25e8 with catch @ 00bd2ef0 */
                    /* catch() { ... } // from try @ 00bd25c0 with catch @ 00bd2ef4 */
                    /* catch() { ... } // from try @ 00bd2590 with catch @ 00bd2ef8 */
  lVar1 = tpidr_el0;
                    /* catch() { ... } // from try @ 00bd24dc with catch @ 00bd2f00 */
  local_58 = *(long *)(lVar1 + 0x28);
                    /* catch() { ... } // from try @ 00bd24b0 with catch @ 00bd2f10 */
  puVar2 = (undefined8 *)_Znwm(0x138);
                    /* catch() { ... } // from try @ 00bd247c with catch @ 00bd2f20 */
  puVar2[7] = 0;
                    /* catch() { ... } // from try @ 00bd2440 with catch @ 00bd2f28 */
                    /* catch() { ... } // from try @ 00bd1b88 with catch @ 00bd2f2c */
                    /* catch() { ... } // from try @ 00bd2068 with catch @ 00bd2f30 */
  puVar2[6] = puVar2 + 7;
                    /* catch() { ... } // from try @ 00bd1918 with catch @ 00bd2f34 */
                    /* catch() { ... } // from try @ 00bd15a4 with catch @ 00bd2f38 */
  puVar2[9] = 0;
                    /* catch() { ... } // from try @ 00bd14d8 with catch @ 00bd2f3c */
  puVar2[8] = 0;
                    /* catch() { ... } // from try @ 00bd1414 with catch @ 00bd2f40 */
  puVar2[1] = 0;
  *puVar2 = 0;
  puVar2[3] = 0;
  puVar2[2] = 0;
                    /* catch() { ... } // from try @ 00bd1348 with catch @ 00bd2f44 */
  puVar2[5] = 0;
  puVar2[4] = 0;
                    /* catch() { ... } // from try @ 00bd1278 with catch @ 00bd2f48 */
  *(undefined4 *)(puVar2 + 10) = 0;
                    /* catch() { ... } // from try @ 00bd1204 with catch @ 00bd2f4c */
  puVar2[0x11] = 0;
  puVar2[0x12] = 0;
                    /* catch() { ... } // from try @ 00bd1138 with catch @ 00bd2f50 */
  puVar2[0x10] = 0;
                    /* catch() { ... } // from try @ 00bd106c with catch @ 00bd2f54 */
  puVar2[0xc] = 0;
  puVar2[0xb] = 0;
                    /* catch() { ... } // from try @ 00bd0f9c with catch @ 00bd2f58 */
  puVar2[0xe] = 0;
  puVar2[0xd] = 0;
                    /* catch() { ... } // from try @ 00bd0ed0 with catch @ 00bd2f5c */
  *(undefined4 *)(puVar2 + 0xf) = 0;
                    /* catch() { ... } // from try @ 00bd0e00 with catch @ 00bd2f60 */
  _ZN8firebase4auth4UserC2Ev(puVar2 + 0x13);
                    /* catch() { ... } // from try @ 00bd0d80 with catch @ 00bd2f64 */
  _ZN8firebase26ReferenceCountedFutureImpl13AllocInternalEiPvPFvS1_E
            (auStack_68,param_2,param_3,puVar2,
             PTR__ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv_00ca0a38
            );
                    /* catch() { ... } // from try @ 00bd2874 with catch @ 00bd2f88 */
  _ZN8firebase12FutureHandleC1ERKS0_(param_1,auStack_68);
                    /* catch() { ... } // from try @ 00bd18f8 with catch @ 00bd2f90 */
  _ZN8firebase12FutureHandleD2Ev(auStack_68);
                    /* catch() { ... } // from try @ 00bd1a10 with catch @ 00bd2f94 */
  if (*(long *)(lVar1 + 0x28) == local_58) {
                    /* catch() { ... } // from try @ 00bd1a30 with catch @ 00bd2fa4 */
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
<a id="insn-00bd2edc"></a> `00bd2edc` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bd2ee0"></a> `00bd2ee0` | `f9 13 00 f9` | str x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd2ee4"></a> `00bd2ee4` | `f8 5f 03 a9` | stp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bd2ee8"></a> `00bd2ee8` | `f6 57 04 a9` | stp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bd2eec"></a> `00bd2eec` | `f4 4f 05 a9` | stp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bd2ef0"></a> `00bd2ef0` | `fd 7b 06 a9` | stp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bd2ef4"></a> `00bd2ef4` | `fd 83 01 91` | add x29,sp,#0x60 | `FALL_THROUGH`
<a id="insn-00bd2ef8"></a> `00bd2ef8` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bd2efc"></a> `00bd2efc` | `f4 03 08 aa` | mov x20,x8 | `FALL_THROUGH`
<a id="insn-00bd2f00"></a> `00bd2f00` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bd2f04"></a> `00bd2f04` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bd2f08"></a> `00bd2f08` | `00 27 80 52` | mov w0,#0x138 | `FALL_THROUGH`
<a id="insn-00bd2f0c"></a> `00bd2f0c` | `f5 03 01 2a` | mov w21,w1 | `FALL_THROUGH`
<a id="insn-00bd2f10"></a> `00bd2f10` | `e8 0f 00 f9` | str x8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bd2f14"></a> `00bd2f14` | `f3 26 02 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd2f18"></a> `00bd2f18` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd2f1c"></a> `00bd2f1c` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00bd2f20"></a> `00bd2f20` | `f8 03 00 aa` | mov x24,x0 | `FALL_THROUGH`
<a id="insn-00bd2f24"></a> `00bd2f24` | `1f 8d 03 f8` | str xzr,[x8, #0x38]! | `FALL_THROUGH`
<a id="insn-00bd2f28"></a> `00bd2f28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd2f2c"></a> `00bd2f2c` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-00bd2f30"></a> `00bd2f30` | `e8 0e 03 f8` | str x8,[x23, #0x30]! | `FALL_THROUGH`
<a id="insn-00bd2f34"></a> `00bd2f34` | `00 60 02 91` | add x0,x0,#0x98 | `FALL_THROUGH`
<a id="insn-00bd2f38"></a> `00bd2f38` | `1f 8f 04 f8` | str xzr,[x24, #0x48]! | `FALL_THROUGH`
<a id="insn-00bd2f3c"></a> `00bd2f3c` | `7f 22 00 f9` | str xzr,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bd2f40"></a> `00bd2f40` | `60 02 00 ad` | stp q0,q0,[x19] | `FALL_THROUGH`
<a id="insn-00bd2f44"></a> `00bd2f44` | `60 0a 80 3d` | str q0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00bd2f48"></a> `00bd2f48` | `7f 52 00 b9` | str wzr,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00bd2f4c"></a> `00bd2f4c` | `7f fe 08 a9` | stp xzr,xzr,[x19, #0x88] | `FALL_THROUGH`
<a id="insn-00bd2f50"></a> `00bd2f50` | `7f 42 00 f9` | str xzr,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bd2f54"></a> `00bd2f54` | `60 82 85 3c` | stur q0,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bd2f58"></a> `00bd2f58` | `60 82 86 3c` | stur q0,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00bd2f5c"></a> `00bd2f5c` | `7f 7a 00 b9` | str wzr,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bd2f60"></a> `00bd2f60` | `14 3e 02 94` | bl 0x00c627b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd2f64"></a> `00bd2f64` | `63 06 00 d0` | adrp x3,0xca0000 | `FALL_THROUGH`
<a id="insn-00bd2f68"></a> `00bd2f68` | `63 1c 45 f9` | ldr x3,[x3, #0xa38] | `FALL_THROUGH`
<a id="insn-00bd2f6c"></a> `00bd2f6c` | `e8 23 00 91` | add x8,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bd2f70"></a> `00bd2f70` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bd2f74"></a> `00bd2f74` | `e1 03 15 2a` | mov w1,w21 | `FALL_THROUGH`
<a id="insn-00bd2f78"></a> `00bd2f78` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bd2f7c"></a> `00bd2f7c` | `c5 32 02 94` | bl 0x00c5fa90 | `UNCONDITIONAL_CALL`
<a id="insn-00bd2f80"></a> `00bd2f80` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bd2f84"></a> `00bd2f84` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bd2f88"></a> `00bd2f88` | `b2 32 02 94` | bl 0x00c5fa50 | `UNCONDITIONAL_CALL`
<a id="insn-00bd2f8c"></a> `00bd2f8c` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bd2f90"></a> `00bd2f90` | `d4 31 02 94` | bl 0x00c5f6e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd2f94"></a> `00bd2f94` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-00bd2f98"></a> `00bd2f98` | `e9 0f 40 f9` | ldr x9,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bd2f9c"></a> `00bd2f9c` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bd2fa0"></a> `00bd2fa0` | `01 01 00 54` | b.ne 0x00bd2fc0 | `CONDITIONAL_JUMP`
<a id="insn-00bd2fa4"></a> `00bd2fa4` | `fd 7b 46 a9` | ldp x29,x30,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bd2fa8"></a> `00bd2fa8` | `f4 4f 45 a9` | ldp x20,x19,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bd2fac"></a> `00bd2fac` | `f6 57 44 a9` | ldp x22,x21,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bd2fb0"></a> `00bd2fb0` | `f8 5f 43 a9` | ldp x24,x23,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bd2fb4"></a> `00bd2fb4` | `f9 13 40 f9` | ldr x25,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd2fb8"></a> `00bd2fb8` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bd2fbc"></a> `00bd2fbc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bd2fc0"></a> `00bd2fc0` | `dc 26 02 94` | bl 0x00c5cb30 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd2edc`](#insn-00bd2edc) 範囲 `[['00bd2edc', '00bd2edf']]`
  - `FALL_THROUGH` [`00bd2edc`](#insn-00bd2edc) → [`00bd2ee0`](#insn-00bd2ee0)
- ブロック [`00bd2ee0`](#insn-00bd2ee0) 範囲 `[['00bd2ee0', '00bd2ee7']]`
  - `FALL_THROUGH` [`00bd2ee4`](#insn-00bd2ee4) → [`00bd2ee8`](#insn-00bd2ee8)
- ブロック [`00bd2ee8`](#insn-00bd2ee8) 範囲 `[['00bd2ee8', '00bd2eeb']]`
  - `FALL_THROUGH` [`00bd2ee8`](#insn-00bd2ee8) → [`00bd2eec`](#insn-00bd2eec)
- ブロック [`00bd2eec`](#insn-00bd2eec) 範囲 `[['00bd2eec', '00bd2eef']]`
  - `FALL_THROUGH` [`00bd2eec`](#insn-00bd2eec) → [`00bd2ef0`](#insn-00bd2ef0)
- ブロック [`00bd2ef0`](#insn-00bd2ef0) 範囲 `[['00bd2ef0', '00bd2ef3']]`
  - `FALL_THROUGH` [`00bd2ef0`](#insn-00bd2ef0) → [`00bd2ef4`](#insn-00bd2ef4)
- ブロック [`00bd2ef4`](#insn-00bd2ef4) 範囲 `[['00bd2ef4', '00bd2ef7']]`
  - `FALL_THROUGH` [`00bd2ef4`](#insn-00bd2ef4) → [`00bd2ef8`](#insn-00bd2ef8)
- ブロック [`00bd2ef8`](#insn-00bd2ef8) 範囲 `[['00bd2ef8', '00bd2eff']]`
  - `FALL_THROUGH` [`00bd2efc`](#insn-00bd2efc) → [`00bd2f00`](#insn-00bd2f00)
- ブロック [`00bd2f00`](#insn-00bd2f00) 範囲 `[['00bd2f00', '00bd2f0f']]`
  - `FALL_THROUGH` [`00bd2f0c`](#insn-00bd2f0c) → [`00bd2f10`](#insn-00bd2f10)
- ブロック [`00bd2f10`](#insn-00bd2f10) 範囲 `[['00bd2f10', '00bd2f1f']]`
  - `FALL_THROUGH` [`00bd2f1c`](#insn-00bd2f1c) → [`00bd2f20`](#insn-00bd2f20)
- ブロック [`00bd2f20`](#insn-00bd2f20) 範囲 `[['00bd2f20', '00bd2f27']]`
  - `FALL_THROUGH` [`00bd2f24`](#insn-00bd2f24) → [`00bd2f28`](#insn-00bd2f28)
- ブロック [`00bd2f28`](#insn-00bd2f28) 範囲 `[['00bd2f28', '00bd2f2b']]`
  - `FALL_THROUGH` [`00bd2f28`](#insn-00bd2f28) → [`00bd2f2c`](#insn-00bd2f2c)
- ブロック [`00bd2f2c`](#insn-00bd2f2c) 範囲 `[['00bd2f2c', '00bd2f2f']]`
  - `FALL_THROUGH` [`00bd2f2c`](#insn-00bd2f2c) → [`00bd2f30`](#insn-00bd2f30)
- ブロック [`00bd2f30`](#insn-00bd2f30) 範囲 `[['00bd2f30', '00bd2f33']]`
  - `FALL_THROUGH` [`00bd2f30`](#insn-00bd2f30) → [`00bd2f34`](#insn-00bd2f34)
- ブロック [`00bd2f34`](#insn-00bd2f34) 範囲 `[['00bd2f34', '00bd2f37']]`
  - `FALL_THROUGH` [`00bd2f34`](#insn-00bd2f34) → [`00bd2f38`](#insn-00bd2f38)
- ブロック [`00bd2f38`](#insn-00bd2f38) 範囲 `[['00bd2f38', '00bd2f3b']]`
  - `FALL_THROUGH` [`00bd2f38`](#insn-00bd2f38) → [`00bd2f3c`](#insn-00bd2f3c)
- ブロック [`00bd2f3c`](#insn-00bd2f3c) 範囲 `[['00bd2f3c', '00bd2f3f']]`
  - `FALL_THROUGH` [`00bd2f3c`](#insn-00bd2f3c) → [`00bd2f40`](#insn-00bd2f40)
- ブロック [`00bd2f40`](#insn-00bd2f40) 範囲 `[['00bd2f40', '00bd2f43']]`
  - `FALL_THROUGH` [`00bd2f40`](#insn-00bd2f40) → [`00bd2f44`](#insn-00bd2f44)
- ブロック [`00bd2f44`](#insn-00bd2f44) 範囲 `[['00bd2f44', '00bd2f47']]`
  - `FALL_THROUGH` [`00bd2f44`](#insn-00bd2f44) → [`00bd2f48`](#insn-00bd2f48)
- ブロック [`00bd2f48`](#insn-00bd2f48) 範囲 `[['00bd2f48', '00bd2f4b']]`
  - `FALL_THROUGH` [`00bd2f48`](#insn-00bd2f48) → [`00bd2f4c`](#insn-00bd2f4c)
- ブロック [`00bd2f4c`](#insn-00bd2f4c) 範囲 `[['00bd2f4c', '00bd2f4f']]`
  - `FALL_THROUGH` [`00bd2f4c`](#insn-00bd2f4c) → [`00bd2f50`](#insn-00bd2f50)
- ブロック [`00bd2f50`](#insn-00bd2f50) 範囲 `[['00bd2f50', '00bd2f53']]`
  - `FALL_THROUGH` [`00bd2f50`](#insn-00bd2f50) → [`00bd2f54`](#insn-00bd2f54)
- ブロック [`00bd2f54`](#insn-00bd2f54) 範囲 `[['00bd2f54', '00bd2f57']]`
  - `FALL_THROUGH` [`00bd2f54`](#insn-00bd2f54) → [`00bd2f58`](#insn-00bd2f58)
- ブロック [`00bd2f58`](#insn-00bd2f58) 範囲 `[['00bd2f58', '00bd2f5b']]`
  - `FALL_THROUGH` [`00bd2f58`](#insn-00bd2f58) → [`00bd2f5c`](#insn-00bd2f5c)
- ブロック [`00bd2f5c`](#insn-00bd2f5c) 範囲 `[['00bd2f5c', '00bd2f5f']]`
  - `FALL_THROUGH` [`00bd2f5c`](#insn-00bd2f5c) → [`00bd2f60`](#insn-00bd2f60)
- ブロック [`00bd2f60`](#insn-00bd2f60) 範囲 `[['00bd2f60', '00bd2f63']]`
  - `FALL_THROUGH` [`00bd2f60`](#insn-00bd2f60) → [`00bd2f64`](#insn-00bd2f64)
- ブロック [`00bd2f64`](#insn-00bd2f64) 範囲 `[['00bd2f64', '00bd2f87']]`
  - `FALL_THROUGH` [`00bd2f84`](#insn-00bd2f84) → [`00bd2f88`](#insn-00bd2f88)
- ブロック [`00bd2f88`](#insn-00bd2f88) 範囲 `[['00bd2f88', '00bd2f8f']]`
  - `FALL_THROUGH` [`00bd2f8c`](#insn-00bd2f8c) → [`00bd2f90`](#insn-00bd2f90)
- ブロック [`00bd2f90`](#insn-00bd2f90) 範囲 `[['00bd2f90', '00bd2f93']]`
  - `FALL_THROUGH` [`00bd2f90`](#insn-00bd2f90) → [`00bd2f94`](#insn-00bd2f94)
- ブロック [`00bd2f94`](#insn-00bd2f94) 範囲 `[['00bd2f94', '00bd2fa3']]`
  - `CONDITIONAL_JUMP` [`00bd2fa0`](#insn-00bd2fa0) → [`00bd2fc0`](#insn-00bd2fc0)
  - `FALL_THROUGH` [`00bd2fa0`](#insn-00bd2fa0) → [`00bd2fa4`](#insn-00bd2fa4)
- ブロック [`00bd2fa4`](#insn-00bd2fa4) 範囲 `[['00bd2fa4', '00bd2fbf']]`
- ブロック [`00bd2fc0`](#insn-00bd2fc0) 範囲 `[['00bd2fc0', '00bd2fc3']]`

## 命令位置別の参照

- [`00bd2ee0`](#insn-00bd2ee0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2ee4`](#insn-00bd2ee4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2ee8`](#insn-00bd2ee8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2eec`](#insn-00bd2eec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2ef0`](#insn-00bd2ef0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f10`](#insn-00bd2f10) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f14`](#insn-00bd2f14) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f60`](#insn-00bd2f60) → [`00c627b0`](../00c62/00c627b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c627b0` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f68`](#insn-00bd2f68) → `00ca0a38`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bd2f68`](#insn-00bd2f68) → [`00bd4928`](../00bd4/00bd4928.md) · `PARAM` · `ANALYSIS` · 関数 `00bd4928` · 推定シンボル `_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv` · 推定型 `None`
- [`00bd2f7c`](#insn-00bd2f7c) → [`00c5fa90`](../00c5f/00c5fa90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa90` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f88`](#insn-00bd2f88) → [`00c5fa50`](../00c5f/00c5fa50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fa50` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f90`](#insn-00bd2f90) → [`00c5f6e0`](../00c5f/00c5f6e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f6e0` · 推定シンボル `None` · 推定型 `None`
- [`00bd2f98`](#insn-00bd2f98) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fa0`](#insn-00bd2fa0) → [`00bd2fc0`](#insn-00bd2fc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fa4`](#insn-00bd2fa4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fa8`](#insn-00bd2fa8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fac`](#insn-00bd2fac) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fb0`](#insn-00bd2fb0) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fb4`](#insn-00bd2fb4) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd2fc0`](#insn-00bd2fc0) → [`00c5cb30`](../00c5c/00c5cb30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb30` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd2ee0`](#insn-00bd2ee0)

~~~json
{
  "source": "00bd2ee0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2ee4`](#insn-00bd2ee4)

~~~json
{
  "source": "00bd2ee4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2ee8`](#insn-00bd2ee8)

~~~json
{
  "source": "00bd2ee8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2eec`](#insn-00bd2eec)

~~~json
{
  "source": "00bd2eec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2ef0`](#insn-00bd2ef0)

~~~json
{
  "source": "00bd2ef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2f10`](#insn-00bd2f10)

~~~json
{
  "source": "00bd2f10",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2f14`](#insn-00bd2f14)

~~~json
{
  "source": "00bd2f14",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f60`](#insn-00bd2f60)

~~~json
{
  "source": "00bd2f60",
  "target": "00c627b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f68`](#insn-00bd2f68)

~~~json
{
  "source": "00bd2f68",
  "target": "00ca0a38",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0a38",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bd2f68`](#insn-00bd2f68)

~~~json
{
  "source": "00bd2f68",
  "target": "00bd4928",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f7c`](#insn-00bd2f7c)

~~~json
{
  "source": "00bd2f7c",
  "target": "00c5fa90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f88`](#insn-00bd2f88)

~~~json
{
  "source": "00bd2f88",
  "target": "00c5fa50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f90`](#insn-00bd2f90)

~~~json
{
  "source": "00bd2f90",
  "target": "00c5f6e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd2f98`](#insn-00bd2f98)

~~~json
{
  "source": "00bd2f98",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fa0`](#insn-00bd2fa0)

~~~json
{
  "source": "00bd2fa0",
  "target": "00bd2fc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fa4`](#insn-00bd2fa4)

~~~json
{
  "source": "00bd2fa4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fa8`](#insn-00bd2fa8)

~~~json
{
  "source": "00bd2fa8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fac`](#insn-00bd2fac)

~~~json
{
  "source": "00bd2fac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fb0`](#insn-00bd2fb0)

~~~json
{
  "source": "00bd2fb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fb4`](#insn-00bd2fb4)

~~~json
{
  "source": "00bd2fb4",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd2fc0`](#insn-00bd2fc0)

~~~json
{
  "source": "00bd2fc0",
  "target": "00c5cb30",
  "target_space": "ram",
  "resolution": "function"
}
~~~

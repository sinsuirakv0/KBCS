# 00ba6dfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00ba34c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0015.md#compare-b0a5a8352ccc8ec2bedd45c46f36f4b3)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ba6dfc",
  "name": "_ZN11flatbuffers15vector_downwardIjE10reallocateEm",
  "size": 300,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "794639aed122c015e05c016aa1c959df5ef438943db0ea58200d3e1728b8b74c",
  "source_text_sha256": "794639aed122c015e05c016aa1c959df5ef438943db0ea58200d3e1728b8b74c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ba6dfc",
        "00ba6f27"
      ]
    ],
    "bytes_sha256": "9c018553b204793a25bc31caaabce120bca8b47da841957226d533b1c3bd4561",
    "instruction_count": 75,
    "instruction_bytes": 300,
    "body_bytes": 300,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c60df0](../00c60/00c60df0.md)

## 呼び出し先

- [00c5cc50](../00c5c/00c5cc50.md)
- [00c60a90](../00c60/00c60a90.md)
- [00c60aa0](../00c60/00c60aa0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1514 bytes

~~~c

void _ZN11flatbuffers15vector_downwardIjE10reallocateEm(long *param_1,ulong param_2)

{
  long *plVar1;
  void *__dest;
  long lVar2;
  ulong uVar3;
  ulong __n;
  void *__src;
  ulong uVar4;
  ulong __n_00;
  
  lVar2 = param_1[9];
  __src = (void *)param_1[7];
  uVar4 = param_1[5];
  __n = (ulong)*(uint *)(param_1 + 6);
  if (uVar4 == 0) {
                    /* try { // try from 00ba6e38 to 00ca6e47 has its CatchHandler @ 00ba6fb0 */
    uVar3 = param_1[2];
  }
  else {
    uVar3 = uVar4 >> 1;
  }
  if (uVar3 <= param_2) {
    uVar3 = param_2;
  }
  plVar1 = (long *)*param_1;
  uVar3 = (param_1[4] + uVar3 + uVar4) - 1 & -param_1[4];
  param_1[5] = uVar3;
  if (__src == (void *)0x0) {
    if (plVar1 == (long *)0x0) {
      __dest = (void *)_Znam(uVar3);
    }
    else {
                    /* try { // try from 00ba6e98 to 00ca6e9f has its CatchHandler @ 00ba6f98 */
      __dest = (void *)(**(code **)(*plVar1 + 0x10))(plVar1,uVar3);
    }
  }
  else {
    __n_00 = lVar2 - (long)__src & 0xffffffff;
    if (plVar1 == (long *)0x0) {
      __dest = (void *)_Znam(uVar3);
      memcpy((void *)((long)__dest + (uVar3 - __n)),(void *)((long)__src + (uVar4 - __n)),__n);
      memcpy(__dest,__src,__n_00);
      _ZdaPv(__src);
    }
    else {
      __dest = (void *)(**(code **)(*plVar1 + 0x20))(plVar1,__src,uVar4,uVar3,__n,__n_00);
    }
  }
  param_1[9] = (long)__dest + (lVar2 - (long)__src & 0xffffffffU);
  param_1[7] = (long)__dest;
  param_1[8] = (long)__dest + (param_1[5] - __n);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ba6dfc"></a> `00ba6dfc` | `fa 67 bb a9` | stp x26,x25,[sp, #-0x50]! | `FALL_THROUGH`
<a id="insn-00ba6e00"></a> `00ba6e00` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6e04"></a> `00ba6e04` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba6e08"></a> `00ba6e08` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba6e0c"></a> `00ba6e0c` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba6e10"></a> `00ba6e10` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00ba6e14"></a> `00ba6e14` | `08 24 40 f9` | ldr x8,[x0, #0x48] | `FALL_THROUGH`
<a id="insn-00ba6e18"></a> `00ba6e18` | `15 1c 40 f9` | ldr x21,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00ba6e1c"></a> `00ba6e1c` | `16 14 40 f9` | ldr x22,[x0, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6e20"></a> `00ba6e20` | `14 30 40 b9` | ldr w20,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00ba6e24"></a> `00ba6e24` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00ba6e28"></a> `00ba6e28` | `1a 01 15 cb` | sub x26,x8,x21 | `FALL_THROUGH`
<a id="insn-00ba6e2c"></a> `00ba6e2c` | `76 00 00 b4` | cbz x22,0x00ba6e38 | `CONDITIONAL_JUMP`
<a id="insn-00ba6e30"></a> `00ba6e30` | `c8 fe 41 d3` | lsr x8,x22,#0x1 | `FALL_THROUGH`
<a id="insn-00ba6e34"></a> `00ba6e34` | `02 00 00 14` | b 0x00ba6e3c | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6e38"></a> `00ba6e38` | `68 0a 40 f9` | ldr x8,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6e3c"></a> `00ba6e3c` | `69 12 40 f9` | ldr x9,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00ba6e40"></a> `00ba6e40` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00ba6e44"></a> `00ba6e44` | `08 81 81 9a` | csel x8,x8,x1,hi | `FALL_THROUGH`
<a id="insn-00ba6e48"></a> `00ba6e48` | `60 02 40 f9` | ldr x0,[x19] | `FALL_THROUGH`
<a id="insn-00ba6e4c"></a> `00ba6e4c` | `08 01 16 8b` | add x8,x8,x22 | `FALL_THROUGH`
<a id="insn-00ba6e50"></a> `00ba6e50` | `28 01 08 8b` | add x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00ba6e54"></a> `00ba6e54` | `08 05 00 d1` | sub x8,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00ba6e58"></a> `00ba6e58` | `e9 03 09 cb` | neg x9,x9 | `FALL_THROUGH`
<a id="insn-00ba6e5c"></a> `00ba6e5c` | `19 01 09 8a` | and x25,x8,x9 | `FALL_THROUGH`
<a id="insn-00ba6e60"></a> `00ba6e60` | `79 16 00 f9` | str x25,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6e64"></a> `00ba6e64` | `95 01 00 b4` | cbz x21,0x00ba6e94 | `CONDITIONAL_JUMP`
<a id="insn-00ba6e68"></a> `00ba6e68` | `58 7f 40 92` | and x24,x26,#0xffffffff | `FALL_THROUGH`
<a id="insn-00ba6e6c"></a> `00ba6e6c` | `00 02 00 b4` | cbz x0,0x00ba6eac | `CONDITIONAL_JUMP`
<a id="insn-00ba6e70"></a> `00ba6e70` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00ba6e74"></a> `00ba6e74` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ba6e78"></a> `00ba6e78` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00ba6e7c"></a> `00ba6e7c` | `e3 03 19 aa` | mov x3,x25 | `FALL_THROUGH`
<a id="insn-00ba6e80"></a> `00ba6e80` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-00ba6e84"></a> `00ba6e84` | `e4 03 14 aa` | mov x4,x20 | `FALL_THROUGH`
<a id="insn-00ba6e88"></a> `00ba6e88` | `e5 03 18 aa` | mov x5,x24 | `FALL_THROUGH`
<a id="insn-00ba6e8c"></a> `00ba6e8c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ba6e90"></a> `00ba6e90` | `19 00 00 14` | b 0x00ba6ef4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6e94"></a> `00ba6e94` | `c0 02 00 b4` | cbz x0,0x00ba6eec | `CONDITIONAL_JUMP`
<a id="insn-00ba6e98"></a> `00ba6e98` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00ba6e9c"></a> `00ba6e9c` | `e1 03 19 aa` | mov x1,x25 | `FALL_THROUGH`
<a id="insn-00ba6ea0"></a> `00ba6ea0` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6ea4"></a> `00ba6ea4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00ba6ea8"></a> `00ba6ea8` | `13 00 00 14` | b 0x00ba6ef4 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6eac"></a> `00ba6eac` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ba6eb0"></a> `00ba6eb0` | `fc e6 02 94` | bl 0x00c60aa0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6eb4"></a> `00ba6eb4` | `08 00 19 8b` | add x8,x0,x25 | `FALL_THROUGH`
<a id="insn-00ba6eb8"></a> `00ba6eb8` | `a9 02 16 8b` | add x9,x21,x22 | `FALL_THROUGH`
<a id="insn-00ba6ebc"></a> `00ba6ebc` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ba6ec0"></a> `00ba6ec0` | `00 01 14 cb` | sub x0,x8,x20 | `FALL_THROUGH`
<a id="insn-00ba6ec4"></a> `00ba6ec4` | `21 01 14 cb` | sub x1,x9,x20 | `FALL_THROUGH`
<a id="insn-00ba6ec8"></a> `00ba6ec8` | `e2 03 14 aa` | mov x2,x20 | `FALL_THROUGH`
<a id="insn-00ba6ecc"></a> `00ba6ecc` | `61 d7 02 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6ed0"></a> `00ba6ed0` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00ba6ed4"></a> `00ba6ed4` | `e1 03 15 aa` | mov x1,x21 | `FALL_THROUGH`
<a id="insn-00ba6ed8"></a> `00ba6ed8` | `e2 03 18 aa` | mov x2,x24 | `FALL_THROUGH`
<a id="insn-00ba6edc"></a> `00ba6edc` | `5d d7 02 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6ee0"></a> `00ba6ee0` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00ba6ee4"></a> `00ba6ee4` | `eb e6 02 94` | bl 0x00c60a90 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6ee8"></a> `00ba6ee8` | `04 00 00 14` | b 0x00ba6ef8 | `UNCONDITIONAL_JUMP`
<a id="insn-00ba6eec"></a> `00ba6eec` | `e0 03 19 aa` | mov x0,x25 | `FALL_THROUGH`
<a id="insn-00ba6ef0"></a> `00ba6ef0` | `ec e6 02 94` | bl 0x00c60aa0 | `UNCONDITIONAL_CALL`
<a id="insn-00ba6ef4"></a> `00ba6ef4` | `f7 03 00 aa` | mov x23,x0 | `FALL_THROUGH`
<a id="insn-00ba6ef8"></a> `00ba6ef8` | `68 16 40 f9` | ldr x8,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00ba6efc"></a> `00ba6efc` | `e9 42 3a 8b` | add x9,x23,w26, UXTW  | `FALL_THROUGH`
<a id="insn-00ba6f00"></a> `00ba6f00` | `69 26 00 f9` | str x9,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00ba6f04"></a> `00ba6f04` | `e8 02 08 8b` | add x8,x23,x8 | `FALL_THROUGH`
<a id="insn-00ba6f08"></a> `00ba6f08` | `08 01 14 cb` | sub x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00ba6f0c"></a> `00ba6f0c` | `77 a2 03 a9` | stp x23,x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00ba6f10"></a> `00ba6f10` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00ba6f14"></a> `00ba6f14` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00ba6f18"></a> `00ba6f18` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00ba6f1c"></a> `00ba6f1c` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00ba6f20"></a> `00ba6f20` | `fa 67 c5 a8` | ldp x26,x25,[sp], #0x50 | `FALL_THROUGH`
<a id="insn-00ba6f24"></a> `00ba6f24` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ba6dfc`](#insn-00ba6dfc) 範囲 `[['00ba6dfc', '00ba6e2f']]`
  - `CONDITIONAL_JUMP` [`00ba6e2c`](#insn-00ba6e2c) → [`00ba6e38`](#insn-00ba6e38)
  - `FALL_THROUGH` [`00ba6e2c`](#insn-00ba6e2c) → [`00ba6e30`](#insn-00ba6e30)
- ブロック [`00ba6e30`](#insn-00ba6e30) 範囲 `[['00ba6e30', '00ba6e37']]`
  - `UNCONDITIONAL_JUMP` [`00ba6e34`](#insn-00ba6e34) → [`00ba6e3c`](#insn-00ba6e3c)
- ブロック [`00ba6e38`](#insn-00ba6e38) 範囲 `[['00ba6e38', '00ba6e3b']]`
  - `FALL_THROUGH` [`00ba6e38`](#insn-00ba6e38) → [`00ba6e3c`](#insn-00ba6e3c)
- ブロック [`00ba6e3c`](#insn-00ba6e3c) 範囲 `[['00ba6e3c', '00ba6e67']]`
  - `CONDITIONAL_JUMP` [`00ba6e64`](#insn-00ba6e64) → [`00ba6e94`](#insn-00ba6e94)
  - `FALL_THROUGH` [`00ba6e64`](#insn-00ba6e64) → [`00ba6e68`](#insn-00ba6e68)
- ブロック [`00ba6e68`](#insn-00ba6e68) 範囲 `[['00ba6e68', '00ba6e6f']]`
  - `CONDITIONAL_JUMP` [`00ba6e6c`](#insn-00ba6e6c) → [`00ba6eac`](#insn-00ba6eac)
  - `FALL_THROUGH` [`00ba6e6c`](#insn-00ba6e6c) → [`00ba6e70`](#insn-00ba6e70)
- ブロック [`00ba6e70`](#insn-00ba6e70) 範囲 `[['00ba6e70', '00ba6e93']]`
  - `UNCONDITIONAL_JUMP` [`00ba6e90`](#insn-00ba6e90) → [`00ba6ef4`](#insn-00ba6ef4)
- ブロック [`00ba6e94`](#insn-00ba6e94) 範囲 `[['00ba6e94', '00ba6e97']]`
  - `CONDITIONAL_JUMP` [`00ba6e94`](#insn-00ba6e94) → [`00ba6eec`](#insn-00ba6eec)
  - `FALL_THROUGH` [`00ba6e94`](#insn-00ba6e94) → [`00ba6e98`](#insn-00ba6e98)
- ブロック [`00ba6e98`](#insn-00ba6e98) 範囲 `[['00ba6e98', '00ba6eab']]`
  - `UNCONDITIONAL_JUMP` [`00ba6ea8`](#insn-00ba6ea8) → [`00ba6ef4`](#insn-00ba6ef4)
- ブロック [`00ba6eac`](#insn-00ba6eac) 範囲 `[['00ba6eac', '00ba6eeb']]`
  - `UNCONDITIONAL_JUMP` [`00ba6ee8`](#insn-00ba6ee8) → [`00ba6ef8`](#insn-00ba6ef8)
- ブロック [`00ba6eec`](#insn-00ba6eec) 範囲 `[['00ba6eec', '00ba6ef3']]`
  - `FALL_THROUGH` [`00ba6ef0`](#insn-00ba6ef0) → [`00ba6ef4`](#insn-00ba6ef4)
- ブロック [`00ba6ef4`](#insn-00ba6ef4) 範囲 `[['00ba6ef4', '00ba6ef7']]`
  - `FALL_THROUGH` [`00ba6ef4`](#insn-00ba6ef4) → [`00ba6ef8`](#insn-00ba6ef8)
- ブロック [`00ba6ef8`](#insn-00ba6ef8) 範囲 `[['00ba6ef8', '00ba6f27']]`

## 命令位置別の参照

- [`00ba6dfc`](#insn-00ba6dfc) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e00`](#insn-00ba6e00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e04`](#insn-00ba6e04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e08`](#insn-00ba6e08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e0c`](#insn-00ba6e0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e2c`](#insn-00ba6e2c) → [`00ba6e38`](#insn-00ba6e38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e34`](#insn-00ba6e34) → [`00ba6e3c`](#insn-00ba6e3c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e64`](#insn-00ba6e64) → [`00ba6e94`](#insn-00ba6e94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e6c`](#insn-00ba6e6c) → [`00ba6eac`](#insn-00ba6eac) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e90`](#insn-00ba6e90) → [`00ba6ef4`](#insn-00ba6ef4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6e94`](#insn-00ba6e94) → [`00ba6eec`](#insn-00ba6eec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ea8`](#insn-00ba6ea8) → [`00ba6ef4`](#insn-00ba6ef4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6eb0`](#insn-00ba6eb0) → [`00c60aa0`](../00c60/00c60aa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60aa0` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ecc`](#insn-00ba6ecc) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00ba6edc`](#insn-00ba6edc) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ee4`](#insn-00ba6ee4) → [`00c60a90`](../00c60/00c60a90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60a90` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ee8`](#insn-00ba6ee8) → [`00ba6ef8`](#insn-00ba6ef8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6ef0`](#insn-00ba6ef0) → [`00c60aa0`](../00c60/00c60aa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60aa0` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f10`](#insn-00ba6f10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f14`](#insn-00ba6f14) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f18`](#insn-00ba6f18) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ba6f1c`](#insn-00ba6f1c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ba6dfc`](#insn-00ba6dfc)

~~~json
{
  "source": "00ba6dfc",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e00`](#insn-00ba6e00)

~~~json
{
  "source": "00ba6e00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e04`](#insn-00ba6e04)

~~~json
{
  "source": "00ba6e04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e08`](#insn-00ba6e08)

~~~json
{
  "source": "00ba6e08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e0c`](#insn-00ba6e0c)

~~~json
{
  "source": "00ba6e0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e2c`](#insn-00ba6e2c)

~~~json
{
  "source": "00ba6e2c",
  "target": "00ba6e38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e34`](#insn-00ba6e34)

~~~json
{
  "source": "00ba6e34",
  "target": "00ba6e3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e64`](#insn-00ba6e64)

~~~json
{
  "source": "00ba6e64",
  "target": "00ba6e94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e6c`](#insn-00ba6e6c)

~~~json
{
  "source": "00ba6e6c",
  "target": "00ba6eac",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e90`](#insn-00ba6e90)

~~~json
{
  "source": "00ba6e90",
  "target": "00ba6ef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6e94`](#insn-00ba6e94)

~~~json
{
  "source": "00ba6e94",
  "target": "00ba6eec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ea8`](#insn-00ba6ea8)

~~~json
{
  "source": "00ba6ea8",
  "target": "00ba6ef4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6eb0`](#insn-00ba6eb0)

~~~json
{
  "source": "00ba6eb0",
  "target": "00c60aa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6ecc`](#insn-00ba6ecc)

~~~json
{
  "source": "00ba6ecc",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6edc`](#insn-00ba6edc)

~~~json
{
  "source": "00ba6edc",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6ee4`](#insn-00ba6ee4)

~~~json
{
  "source": "00ba6ee4",
  "target": "00c60a90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6ee8`](#insn-00ba6ee8)

~~~json
{
  "source": "00ba6ee8",
  "target": "00ba6ef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6ef0`](#insn-00ba6ef0)

~~~json
{
  "source": "00ba6ef0",
  "target": "00c60aa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00ba6f10`](#insn-00ba6f10)

~~~json
{
  "source": "00ba6f10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f14`](#insn-00ba6f14)

~~~json
{
  "source": "00ba6f14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f18`](#insn-00ba6f18)

~~~json
{
  "source": "00ba6f18",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ba6f1c`](#insn-00ba6f1c)

~~~json
{
  "source": "00ba6f1c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

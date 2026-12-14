# 00bf6eac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf3570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0017.md#compare-78a5fc0628b7d416bb506297e258f7f8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf6eac",
  "name": "FUN_00bf6eac",
  "size": 292,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "208c88bc966510ffb416f6ada0c53b664f6dc9fedcbc5aa608da3ecaa310ca18",
  "source_text_sha256": "208c88bc966510ffb416f6ada0c53b664f6dc9fedcbc5aa608da3ecaa310ca18",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf6eac",
        "00bf6fcf"
      ]
    ],
    "bytes_sha256": "39a9b6c95efa8198de39c6e511b458258cb03a37974ee78c44109ed22986312f",
    "instruction_count": 73,
    "instruction_bytes": 292,
    "body_bytes": 292,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bf6da4](../00bf6/00bf6da4.md)
- [00c09dd0](../00c09/00c09dd0.md)

## 呼び出し先

- [0043dd04](../0043d/0043dd04.md)
- [00c5cae0](../00c5c/00c5cae0.md)
- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5cb90](../00c5c/00c5cb90.md)
- [00c5cc50](../00c5c/00c5cc50.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1315 bytes

~~~c

ulong * FUN_00bf6eac(ulong *param_1,void *param_2,ulong param_3)

{
  ulong uVar1;
  ulong uVar2;
  void *__ptr;
  void *__dest;
  
  uVar2 = *param_1 & 0xfffffffffffffffe;
  if (param_3 < uVar2) {
    __dest = (void *)param_1[2];
    param_1[1] = param_3;
    if (param_3 != 0) {
      memmove(__dest,param_2,param_3);
    }
  }
  else {
    if (-uVar2 - 9 < (param_3 - uVar2) + 1) {
                    /* WARNING: Subroutine does not return */
      FUN_0043dd04(param_1);
    }
    __ptr = (void *)param_1[2];
    if ((*param_1 & 1) == 0) {
      __ptr = (void *)((long)param_1 + 1);
    }
    if (uVar2 - 1 < 0x7ffffffffffffff3) {
      uVar2 = (uVar2 - 1) * 2;
      uVar1 = param_3;
      if (param_3 <= uVar2) {
        uVar1 = uVar2;
      }
      if (uVar1 < 0x17) {
        uVar2 = 0x17;
      }
      else {
        uVar2 = (uVar1 & 0xfffffffffffffff8) + 8;
        if ((uVar1 | 7) != 0x17) {
          uVar2 = uVar1 | 7;
        }
        uVar2 = uVar2 + 1;
      }
    }
    else {
      uVar2 = 0xfffffffffffffff7;
    }
    __dest = (void *)_Znwm(uVar2);
    if (param_3 != 0) {
      memcpy(__dest,param_2,param_3);
    }
    _ZdlPv(__ptr);
    param_1[1] = param_3;
    param_1[2] = (ulong)__dest;
    *param_1 = uVar2 | 1;
  }
  *(undefined1 *)((long)__dest + param_3) = 0;
  return param_1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf6eac"></a> `00bf6eac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf6eb0"></a> `00bf6eb0` | `fd 7b bc a9` | stp x29,x30,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bf6eb4"></a> `00bf6eb4` | `f8 5f 01 a9` | stp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf6eb8"></a> `00bf6eb8` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf6ebc"></a> `00bf6ebc` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf6ec0"></a> `00bf6ec0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bf6ec4"></a> `00bf6ec4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bf6ec8"></a> `00bf6ec8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bf6ecc"></a> `00bf6ecc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bf6ed0"></a> `00bf6ed0` | `09 f9 7f 92` | and x9,x8,#-0x2 | `FALL_THROUGH`
<a id="insn-00bf6ed4"></a> `00bf6ed4` | `3f 01 02 eb` | cmp x9,x2 | `FALL_THROUGH`
<a id="insn-00bf6ed8"></a> `00bf6ed8` | `09 01 00 54` | b.ls 0x00bf6ef8 | `CONDITIONAL_JUMP`
<a id="insn-00bf6edc"></a> `00bf6edc` | `96 0a 40 f9` | ldr x22,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bf6ee0"></a> `00bf6ee0` | `93 06 00 f9` | str x19,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bf6ee4"></a> `00bf6ee4` | `33 06 00 b4` | cbz x19,0x00bf6fa8 | `CONDITIONAL_JUMP`
<a id="insn-00bf6ee8"></a> `00bf6ee8` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bf6eec"></a> `00bf6eec` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bf6ef0"></a> `00bf6ef0` | `28 97 01 94` | bl 0x00c5cb90 | `UNCONDITIONAL_CALL`
<a id="insn-00bf6ef4"></a> `00bf6ef4` | `2d 00 00 14` | b 0x00bf6fa8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf6ef8"></a> `00bf6ef8` | `6a 02 09 cb` | sub x10,x19,x9 | `FALL_THROUGH`
<a id="insn-00bf6efc"></a> `00bf6efc` | `0b 01 80 92` | mov x11,#-0x9 | `FALL_THROUGH`
<a id="insn-00bf6f00"></a> `00bf6f00` | `4a 05 00 91` | add x10,x10,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6f04"></a> `00bf6f04` | `6b 01 09 cb` | sub x11,x11,x9 | `FALL_THROUGH`
<a id="insn-00bf6f08"></a> `00bf6f08` | `7f 01 0a eb` | cmp x11,x10 | `FALL_THROUGH`
<a id="insn-00bf6f0c"></a> `00bf6f0c` | `e3 05 00 54` | b.cc 0x00bf6fc8 | `CONDITIONAL_JUMP`
<a id="insn-00bf6f10"></a> `00bf6f10` | `8a 0a 40 f9` | ldr x10,[x20, #0x10] | `FALL_THROUGH`
<a id="insn-00bf6f14"></a> `00bf6f14` | `1f 01 40 f2` | tst x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6f18"></a> `00bf6f18` | `a8 01 80 92` | mov x8,#-0xe | `FALL_THROUGH`
<a id="insn-00bf6f1c"></a> `00bf6f1c` | `29 05 00 d1` | sub x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6f20"></a> `00bf6f20` | `e8 ff ef f2` | movk x8,#0x7fff, LSL #48 | `FALL_THROUGH`
<a id="insn-00bf6f24"></a> `00bf6f24` | `55 15 94 9a` | csinc x21,x10,x20,ne | `FALL_THROUGH`
<a id="insn-00bf6f28"></a> `00bf6f28` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bf6f2c"></a> `00bf6f2c` | `28 01 00 54` | b.hi 0x00bf6f50 | `CONDITIONAL_JUMP`
<a id="insn-00bf6f30"></a> `00bf6f30` | `28 f9 7f d3` | lsl x8,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6f34"></a> `00bf6f34` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-00bf6f38"></a> `00bf6f38` | `7f 02 08 eb` | cmp x19,x8 | `FALL_THROUGH`
<a id="insn-00bf6f3c"></a> `00bf6f3c` | `68 82 88 9a` | csel x8,x19,x8,hi | `FALL_THROUGH`
<a id="insn-00bf6f40"></a> `00bf6f40` | `1f 5d 00 f1` | cmp x8,#0x17 | `FALL_THROUGH`
<a id="insn-00bf6f44"></a> `00bf6f44` | `c2 00 00 54` | b.cs 0x00bf6f5c | `CONDITIONAL_JUMP`
<a id="insn-00bf6f48"></a> `00bf6f48` | `f7 02 80 52` | mov w23,#0x17 | `FALL_THROUGH`
<a id="insn-00bf6f4c"></a> `00bf6f4c` | `0a 00 00 14` | b 0x00bf6f74 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf6f50"></a> `00bf6f50` | `f8 03 01 aa` | mov x24,x1 | `FALL_THROUGH`
<a id="insn-00bf6f54"></a> `00bf6f54` | `17 01 80 92` | mov x23,#-0x9 | `FALL_THROUGH`
<a id="insn-00bf6f58"></a> `00bf6f58` | `07 00 00 14` | b 0x00bf6f74 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf6f5c"></a> `00bf6f5c` | `09 f1 7d 92` | and x9,x8,#-0x8 | `FALL_THROUGH`
<a id="insn-00bf6f60"></a> `00bf6f60` | `08 09 40 b2` | orr x8,x8,#0x7 | `FALL_THROUGH`
<a id="insn-00bf6f64"></a> `00bf6f64` | `29 21 00 91` | add x9,x9,#0x8 | `FALL_THROUGH`
<a id="insn-00bf6f68"></a> `00bf6f68` | `1f 5d 00 f1` | cmp x8,#0x17 | `FALL_THROUGH`
<a id="insn-00bf6f6c"></a> `00bf6f6c` | `28 01 88 9a` | csel x8,x9,x8,eq | `FALL_THROUGH`
<a id="insn-00bf6f70"></a> `00bf6f70` | `17 05 00 91` | add x23,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6f74"></a> `00bf6f74` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bf6f78"></a> `00bf6f78` | `da 96 01 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf6f7c"></a> `00bf6f7c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bf6f80"></a> `00bf6f80` | `b3 00 00 b4` | cbz x19,0x00bf6f94 | `CONDITIONAL_JUMP`
<a id="insn-00bf6f84"></a> `00bf6f84` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bf6f88"></a> `00bf6f88` | `e1 03 18 aa` | mov x1,x24 | `FALL_THROUGH`
<a id="insn-00bf6f8c"></a> `00bf6f8c` | `e2 03 13 aa` | mov x2,x19 | `FALL_THROUGH`
<a id="insn-00bf6f90"></a> `00bf6f90` | `30 97 01 94` | bl 0x00c5cc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bf6f94"></a> `00bf6f94` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bf6f98"></a> `00bf6f98` | `da 96 01 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bf6f9c"></a> `00bf6f9c` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bf6fa0"></a> `00bf6fa0` | `93 da 00 a9` | stp x19,x22,[x20, #0x8] | `FALL_THROUGH`
<a id="insn-00bf6fa4"></a> `00bf6fa4` | `88 02 00 f9` | str x8,[x20] | `FALL_THROUGH`
<a id="insn-00bf6fa8"></a> `00bf6fa8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf6fac"></a> `00bf6fac` | `df 6a 33 38` | strb wzr,[x22, x19, LSL ] | `FALL_THROUGH`
<a id="insn-00bf6fb0"></a> `00bf6fb0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf6fb4"></a> `00bf6fb4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bf6fb8"></a> `00bf6fb8` | `f8 5f 41 a9` | ldp x24,x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf6fbc"></a> `00bf6fbc` | `fd 7b c4 a8` | ldp x29,x30,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bf6fc0"></a> `00bf6fc0` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf6fc4"></a> `00bf6fc4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf6fc8"></a> `00bf6fc8` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf6fcc"></a> `00bf6fcc` | `4e 1b e1 97` | bl 0x0043dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf6eac`](#insn-00bf6eac) 範囲 `[['00bf6eac', '00bf6edb']]`
  - `CONDITIONAL_JUMP` [`00bf6ed8`](#insn-00bf6ed8) → [`00bf6ef8`](#insn-00bf6ef8)
  - `FALL_THROUGH` [`00bf6ed8`](#insn-00bf6ed8) → [`00bf6edc`](#insn-00bf6edc)
- ブロック [`00bf6edc`](#insn-00bf6edc) 範囲 `[['00bf6edc', '00bf6ee7']]`
  - `CONDITIONAL_JUMP` [`00bf6ee4`](#insn-00bf6ee4) → [`00bf6fa8`](#insn-00bf6fa8)
  - `FALL_THROUGH` [`00bf6ee4`](#insn-00bf6ee4) → [`00bf6ee8`](#insn-00bf6ee8)
- ブロック [`00bf6ee8`](#insn-00bf6ee8) 範囲 `[['00bf6ee8', '00bf6ef7']]`
  - `UNCONDITIONAL_JUMP` [`00bf6ef4`](#insn-00bf6ef4) → [`00bf6fa8`](#insn-00bf6fa8)
- ブロック [`00bf6ef8`](#insn-00bf6ef8) 範囲 `[['00bf6ef8', '00bf6f0f']]`
  - `CONDITIONAL_JUMP` [`00bf6f0c`](#insn-00bf6f0c) → [`00bf6fc8`](#insn-00bf6fc8)
  - `FALL_THROUGH` [`00bf6f0c`](#insn-00bf6f0c) → [`00bf6f10`](#insn-00bf6f10)
- ブロック [`00bf6f10`](#insn-00bf6f10) 範囲 `[['00bf6f10', '00bf6f2f']]`
  - `CONDITIONAL_JUMP` [`00bf6f2c`](#insn-00bf6f2c) → [`00bf6f50`](#insn-00bf6f50)
  - `FALL_THROUGH` [`00bf6f2c`](#insn-00bf6f2c) → [`00bf6f30`](#insn-00bf6f30)
- ブロック [`00bf6f30`](#insn-00bf6f30) 範囲 `[['00bf6f30', '00bf6f47']]`
  - `CONDITIONAL_JUMP` [`00bf6f44`](#insn-00bf6f44) → [`00bf6f5c`](#insn-00bf6f5c)
  - `FALL_THROUGH` [`00bf6f44`](#insn-00bf6f44) → [`00bf6f48`](#insn-00bf6f48)
- ブロック [`00bf6f48`](#insn-00bf6f48) 範囲 `[['00bf6f48', '00bf6f4f']]`
  - `UNCONDITIONAL_JUMP` [`00bf6f4c`](#insn-00bf6f4c) → [`00bf6f74`](#insn-00bf6f74)
- ブロック [`00bf6f50`](#insn-00bf6f50) 範囲 `[['00bf6f50', '00bf6f5b']]`
  - `UNCONDITIONAL_JUMP` [`00bf6f58`](#insn-00bf6f58) → [`00bf6f74`](#insn-00bf6f74)
- ブロック [`00bf6f5c`](#insn-00bf6f5c) 範囲 `[['00bf6f5c', '00bf6f73']]`
  - `FALL_THROUGH` [`00bf6f70`](#insn-00bf6f70) → [`00bf6f74`](#insn-00bf6f74)
- ブロック [`00bf6f74`](#insn-00bf6f74) 範囲 `[['00bf6f74', '00bf6f83']]`
  - `CONDITIONAL_JUMP` [`00bf6f80`](#insn-00bf6f80) → [`00bf6f94`](#insn-00bf6f94)
  - `FALL_THROUGH` [`00bf6f80`](#insn-00bf6f80) → [`00bf6f84`](#insn-00bf6f84)
- ブロック [`00bf6f84`](#insn-00bf6f84) 範囲 `[['00bf6f84', '00bf6f93']]`
  - `FALL_THROUGH` [`00bf6f90`](#insn-00bf6f90) → [`00bf6f94`](#insn-00bf6f94)
- ブロック [`00bf6f94`](#insn-00bf6f94) 範囲 `[['00bf6f94', '00bf6fa7']]`
  - `FALL_THROUGH` [`00bf6fa4`](#insn-00bf6fa4) → [`00bf6fa8`](#insn-00bf6fa8)
- ブロック [`00bf6fa8`](#insn-00bf6fa8) 範囲 `[['00bf6fa8', '00bf6fc7']]`
- ブロック [`00bf6fc8`](#insn-00bf6fc8) 範囲 `[['00bf6fc8', '00bf6fcf']]`

## 命令位置別の参照

- [`00bf6eb0`](#insn-00bf6eb0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6eb4`](#insn-00bf6eb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6eb8`](#insn-00bf6eb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6ebc`](#insn-00bf6ebc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6ed8`](#insn-00bf6ed8) → [`00bf6ef8`](#insn-00bf6ef8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6ee4`](#insn-00bf6ee4) → [`00bf6fa8`](#insn-00bf6fa8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6ef0`](#insn-00bf6ef0) → [`00c5cb90`](../00c5c/00c5cb90.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb90` · 推定シンボル `None` · 推定型 `None`
- [`00bf6ef4`](#insn-00bf6ef4) → [`00bf6fa8`](#insn-00bf6fa8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f0c`](#insn-00bf6f0c) → [`00bf6fc8`](#insn-00bf6fc8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f2c`](#insn-00bf6f2c) → [`00bf6f50`](#insn-00bf6f50) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f44`](#insn-00bf6f44) → [`00bf6f5c`](#insn-00bf6f5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f4c`](#insn-00bf6f4c) → [`00bf6f74`](#insn-00bf6f74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f58`](#insn-00bf6f58) → [`00bf6f74`](#insn-00bf6f74) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f78`](#insn-00bf6f78) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f80`](#insn-00bf6f80) → [`00bf6f94`](#insn-00bf6f94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f90`](#insn-00bf6f90) → [`00c5cc50`](../00c5c/00c5cc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cc50` · 推定シンボル `None` · 推定型 `None`
- [`00bf6f98`](#insn-00bf6f98) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bf6fb0`](#insn-00bf6fb0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6fb4`](#insn-00bf6fb4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6fb8`](#insn-00bf6fb8) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6fbc`](#insn-00bf6fbc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf6fcc`](#insn-00bf6fcc) → [`0043dd04`](../0043d/0043dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf6eb0`](#insn-00bf6eb0)

~~~json
{
  "source": "00bf6eb0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6eb4`](#insn-00bf6eb4)

~~~json
{
  "source": "00bf6eb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6eb8`](#insn-00bf6eb8)

~~~json
{
  "source": "00bf6eb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6ebc`](#insn-00bf6ebc)

~~~json
{
  "source": "00bf6ebc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6ed8`](#insn-00bf6ed8)

~~~json
{
  "source": "00bf6ed8",
  "target": "00bf6ef8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6ee4`](#insn-00bf6ee4)

~~~json
{
  "source": "00bf6ee4",
  "target": "00bf6fa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6ef0`](#insn-00bf6ef0)

~~~json
{
  "source": "00bf6ef0",
  "target": "00c5cb90",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf6ef4`](#insn-00bf6ef4)

~~~json
{
  "source": "00bf6ef4",
  "target": "00bf6fa8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f0c`](#insn-00bf6f0c)

~~~json
{
  "source": "00bf6f0c",
  "target": "00bf6fc8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f2c`](#insn-00bf6f2c)

~~~json
{
  "source": "00bf6f2c",
  "target": "00bf6f50",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f44`](#insn-00bf6f44)

~~~json
{
  "source": "00bf6f44",
  "target": "00bf6f5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f4c`](#insn-00bf6f4c)

~~~json
{
  "source": "00bf6f4c",
  "target": "00bf6f74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f58`](#insn-00bf6f58)

~~~json
{
  "source": "00bf6f58",
  "target": "00bf6f74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f78`](#insn-00bf6f78)

~~~json
{
  "source": "00bf6f78",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf6f80`](#insn-00bf6f80)

~~~json
{
  "source": "00bf6f80",
  "target": "00bf6f94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6f90`](#insn-00bf6f90)

~~~json
{
  "source": "00bf6f90",
  "target": "00c5cc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf6f98`](#insn-00bf6f98)

~~~json
{
  "source": "00bf6f98",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf6fb0`](#insn-00bf6fb0)

~~~json
{
  "source": "00bf6fb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6fb4`](#insn-00bf6fb4)

~~~json
{
  "source": "00bf6fb4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6fb8`](#insn-00bf6fb8)

~~~json
{
  "source": "00bf6fb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6fbc`](#insn-00bf6fbc)

~~~json
{
  "source": "00bf6fbc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf6fcc`](#insn-00bf6fcc)

~~~json
{
  "source": "00bf6fcc",
  "target": "0043dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

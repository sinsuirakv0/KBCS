# 00bf9eac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf6570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-9442096c131f9fe92a0916c09d1dc129)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf9eac",
  "name": "_ZNSt6__ndk14stofERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm",
  "size": 328,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ac0df9224a8e38599f914e84b963903e8e0e2a73d5edd566e474115c8b81c8ee",
  "source_text_sha256": "ac0df9224a8e38599f914e84b963903e8e0e2a73d5edd566e474115c8b81c8ee",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf9eac",
        "00bf9ff3"
      ]
    ],
    "bytes_sha256": "44b911482b15806b5603ae6d208624ea3a43a7ca3019c87635d8e5dbc5c8fbb2",
    "instruction_count": 82,
    "instruction_bytes": 328,
    "body_bytes": 328,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5d230](../00c5d/00c5d230.md)

## 呼び出し先

- [00444ed0](../00444/00444ed0.md)
- [00bfce1c](../00bfc/00bfce1c.md)
- [00c58bac](../00c58/00c58bac.md)
- [00c5cd10](../00c5c/00c5cd10.md)
- [00c5d200](../00c5d/00c5d200.md)
- [00c62ca0](../00c62/00c62ca0.md)

## 関連文字列（未確認候補）

~~~text
": no conversion"
": out of range"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2431 bytes

~~~c

float _ZNSt6__ndk14stofERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm
                (byte *param_1,long *param_2)

{
  int iVar1;
  int iVar2;
  int *piVar3;
  undefined8 uVar4;
  byte *__nptr;
  float fVar5;
  undefined1 local_70;
  undefined4 local_6f;
  undefined1 local_6b;
  undefined1 local_58;
  undefined4 local_57;
  undefined6 local_53;
  char cStack_4d;
  undefined4 uStack_4c;
  uint local_48;
  undefined4 uStack_44;
  char *local_38;
  
  local_70 = 8;
  local_6b = 0;
  local_6f = 0x666f7473;
  __nptr = *(byte **)(param_1 + 0x10);
  local_38 = (char *)0x0;
  if ((*param_1 & 1) == 0) {
    __nptr = param_1 + 1;
  }
  piVar3 = (int *)__errno();
  iVar1 = *piVar3;
  *piVar3 = 0;
  fVar5 = strtof((char *)__nptr,&local_38);
  iVar2 = *piVar3;
  *piVar3 = iVar1;
  if (iVar2 != 0x22) {
    if ((long)local_38 - (long)__nptr != 0) {
      if (param_2 != (long *)0x0) {
        *param_2 = (long)local_38 - (long)__nptr;
      }
      _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_70);
      return fVar5;
    }
    local_58 = 0x26;
    uStack_44 = 0;
    local_57 = local_6f;
    local_53 = (undefined6)s___no_conversion_002a81b9._0_7_;
    cStack_4d = SUB71(s___no_conversion_002a81b9._0_7_,6);
    uStack_4c = (undefined4)CONCAT71(s___no_conversion_002a81b9._8_7_,s___no_conversion_002a81b9[7])
    ;
    local_48 = SUB74(s___no_conversion_002a81b9._8_7_,3);
    uVar4 = FUN_00bfce1c((ulong)&local_58 | 1);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_58);
    _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev(&local_70);
                    /* WARNING: Subroutine does not return */
    FUN_00c58bac(uVar4);
  }
  local_58 = 0x24;
  uStack_44 = 0;
  local_57 = local_6f;
  local_53._0_1_ = s___out_of_range_002baae1[0];
  local_53._1_1_ = s___out_of_range_002baae1[1];
  local_53._2_1_ = s___out_of_range_002baae1[2];
  local_53._3_1_ = s___out_of_range_002baae1[3];
  local_53._4_1_ = s___out_of_range_002baae1[4];
  local_53._5_1_ = s___out_of_range_002baae1[5];
  cStack_4d = (char)s___out_of_range_002baae1._6_2_;
  uStack_4c = (undefined4)
              (CONCAT62(s___out_of_range_002baae1._8_6_,s___out_of_range_002baae1._6_2_) >> 8);
  local_48 = (uint)SUB63(s___out_of_range_002baae1._8_6_,3);
                    /* WARNING: Subroutine does not return */
  FUN_00444ed0((ulong)&local_58 | 1);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf9eac"></a> `00bf9eac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf9eb0"></a> `00bf9eb0` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bf9eb4"></a> `00bf9eb4` | `e8 1b 00 fd` | str d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf9eb8"></a> `00bf9eb8` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bf9ebc"></a> `00bf9ebc` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bf9ec0"></a> `00bf9ec0` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bf9ec4"></a> `00bf9ec4` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bf9ec8"></a> `00bf9ec8` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-00bf9ecc"></a> `00bf9ecc` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf9ed0"></a> `00bf9ed0` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bf9ed4"></a> `00bf9ed4` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bf9ed8"></a> `00bf9ed8` | `68 8e 8e 52` | mov w8,#0x7473 | `FALL_THROUGH`
<a id="insn-00bf9edc"></a> `00bf9edc` | `e8 cd ac 72` | movk w8,#0x666f, LSL #16 | `FALL_THROUGH`
<a id="insn-00bf9ee0"></a> `00bf9ee0` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9ee4"></a> `00bf9ee4` | `ff 17 00 39` | strb wzr,[sp, #0x5] | `FALL_THROUGH`
<a id="insn-00bf9ee8"></a> `00bf9ee8` | `e8 13 00 b8` | stur w8,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bf9eec"></a> `00bf9eec` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bf9ef0"></a> `00bf9ef0` | `bf 83 1f f8` | stur xzr,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bf9ef4"></a> `00bf9ef4` | `14 15 80 9a` | csinc x20,x8,x0,ne | `FALL_THROUGH`
<a id="insn-00bf9ef8"></a> `00bf9ef8` | `86 8b 01 94` | bl 0x00c5cd10 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9efc"></a> `00bf9efc` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bf9f00"></a> `00bf9f00` | `16 00 40 b9` | ldr w22,[x0] | `FALL_THROUGH`
<a id="insn-00bf9f04"></a> `00bf9f04` | `1f 00 00 b9` | str wzr,[x0] | `FALL_THROUGH`
<a id="insn-00bf9f08"></a> `00bf9f08` | `a1 23 00 d1` | sub x1,x29,#0x8 | `FALL_THROUGH`
<a id="insn-00bf9f0c"></a> `00bf9f0c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bf9f10"></a> `00bf9f10` | `bc 8c 01 94` | bl 0x00c5d200 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9f14"></a> `00bf9f14` | `a8 02 40 b9` | ldr w8,[x21] | `FALL_THROUGH`
<a id="insn-00bf9f18"></a> `00bf9f18` | `b6 02 00 b9` | str w22,[x21] | `FALL_THROUGH`
<a id="insn-00bf9f1c"></a> `00bf9f1c` | `1f 89 00 71` | cmp w8,#0x22 | `FALL_THROUGH`
<a id="insn-00bf9f20"></a> `00bf9f20` | `20 02 00 54` | b.eq 0x00bf9f64 | `CONDITIONAL_JUMP`
<a id="insn-00bf9f24"></a> `00bf9f24` | `a8 83 5f f8` | ldur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-00bf9f28"></a> `00bf9f28` | `08 01 14 eb` | subs x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00bf9f2c"></a> `00bf9f2c` | `80 03 00 54` | b.eq 0x00bf9f9c | `CONDITIONAL_JUMP`
<a id="insn-00bf9f30"></a> `00bf9f30` | `08 40 20 1e` | fmov s8,s0 | `FALL_THROUGH`
<a id="insn-00bf9f34"></a> `00bf9f34` | `53 00 00 b4` | cbz x19,0x00bf9f3c | `CONDITIONAL_JUMP`
<a id="insn-00bf9f38"></a> `00bf9f38` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bf9f3c"></a> `00bf9f3c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf9f40"></a> `00bf9f40` | `58 a3 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9f44"></a> `00bf9f44` | `00 41 20 1e` | fmov s0,s8 | `FALL_THROUGH`
<a id="insn-00bf9f48"></a> `00bf9f48` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bf9f4c"></a> `00bf9f4c` | `e8 1b 40 fd` | ldr d8,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bf9f50"></a> `00bf9f50` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bf9f54"></a> `00bf9f54` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bf9f58"></a> `00bf9f58` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-00bf9f5c"></a> `00bf9f5c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf9f60"></a> `00bf9f60` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf9f64"></a> `00bf9f64` | `88 04 80 52` | mov w8,#0x24 | `FALL_THROUGH`
<a id="insn-00bf9f68"></a> `00bf9f68` | `0a b6 ff b0` | adrp x10,0x2ba000 | `FALL_THROUGH`
<a id="insn-00bf9f6c"></a> `00bf9f6c` | `4a 85 2b 91` | add x10,x10,#0xae1 | `FALL_THROUGH`
<a id="insn-00bf9f70"></a> `00bf9f70` | `e9 13 40 b8` | ldur w9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bf9f74"></a> `00bf9f74` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bf9f78"></a> `00bf9f78` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bf9f7c"></a> `00bf9f7c` | `4a 61 40 f8` | ldur x10,[x10, #0x6] | `FALL_THROUGH`
<a id="insn-00bf9f80"></a> `00bf9f80` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bf9f84"></a> `00bf9f84` | `e9 93 01 b8` | stur w9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-00bf9f88"></a> `00bf9f88` | `e8 d3 01 f8` | stur x8,[sp, #0x1d] | `FALL_THROUGH`
<a id="insn-00bf9f8c"></a> `00bf9f8c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bf9f90"></a> `00bf9f90` | `ea 33 02 f8` | stur x10,[sp, #0x23] | `FALL_THROUGH`
<a id="insn-00bf9f94"></a> `00bf9f94` | `00 01 40 b2` | orr x0,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9f98"></a> `00bf9f98` | `ce 2b e1 97` | bl 0x00444ed0 | `CALL_TERMINATOR`
<a id="insn-00bf9f9c"></a> `00bf9f9c` | `c8 04 80 52` | mov w8,#0x26 | `FALL_THROUGH`
<a id="insn-00bf9fa0"></a> `00bf9fa0` | `6a b5 ff f0` | adrp x10,0x2a8000 | `FALL_THROUGH`
<a id="insn-00bf9fa4"></a> `00bf9fa4` | `4a e5 06 91` | add x10,x10,#0x1b9 | `FALL_THROUGH`
<a id="insn-00bf9fa8"></a> `00bf9fa8` | `e9 13 40 b8` | ldur w9,[sp, #0x1] | `FALL_THROUGH`
<a id="insn-00bf9fac"></a> `00bf9fac` | `e8 63 00 39` | strb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bf9fb0"></a> `00bf9fb0` | `48 01 40 f9` | ldr x8,[x10] | `FALL_THROUGH`
<a id="insn-00bf9fb4"></a> `00bf9fb4` | `4a 71 40 f8` | ldur x10,[x10, #0x7] | `FALL_THROUGH`
<a id="insn-00bf9fb8"></a> `00bf9fb8` | `ff 17 00 f9` | str xzr,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bf9fbc"></a> `00bf9fbc` | `e9 93 01 b8` | stur w9,[sp, #0x19] | `FALL_THROUGH`
<a id="insn-00bf9fc0"></a> `00bf9fc0` | `e8 d3 01 f8` | stur x8,[sp, #0x1d] | `FALL_THROUGH`
<a id="insn-00bf9fc4"></a> `00bf9fc4` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bf9fc8"></a> `00bf9fc8` | `ea 43 02 f8` | stur x10,[sp, #0x24] | `FALL_THROUGH`
<a id="insn-00bf9fcc"></a> `00bf9fcc` | `00 01 40 b2` | orr x0,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9fd0"></a> `00bf9fd0` | `93 0b 00 94` | bl 0x00bfce1c | `UNCONDITIONAL_CALL`
<a id="insn-00bf9fd4"></a> `00bf9fd4` | `01 00 00 14` | b 0x00bf9fd8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf9fd8"></a> `00bf9fd8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf9fdc"></a> `00bf9fdc` | `e0 63 00 91` | add x0,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bf9fe0"></a> `00bf9fe0` | `30 a3 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9fe4"></a> `00bf9fe4` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf9fe8"></a> `00bf9fe8` | `2e a3 01 94` | bl 0x00c62ca0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9fec"></a> `00bf9fec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf9ff0"></a> `00bf9ff0` | `ef 7a 01 94` | bl 0x00c58bac | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf9eac`](#insn-00bf9eac) 範囲 `[['00bf9eac', '00bf9f23']]`
  - `CONDITIONAL_JUMP` [`00bf9f20`](#insn-00bf9f20) → [`00bf9f64`](#insn-00bf9f64)
  - `FALL_THROUGH` [`00bf9f20`](#insn-00bf9f20) → [`00bf9f24`](#insn-00bf9f24)
- ブロック [`00bf9f24`](#insn-00bf9f24) 範囲 `[['00bf9f24', '00bf9f2f']]`
  - `CONDITIONAL_JUMP` [`00bf9f2c`](#insn-00bf9f2c) → [`00bf9f9c`](#insn-00bf9f9c)
  - `FALL_THROUGH` [`00bf9f2c`](#insn-00bf9f2c) → [`00bf9f30`](#insn-00bf9f30)
- ブロック [`00bf9f30`](#insn-00bf9f30) 範囲 `[['00bf9f30', '00bf9f37']]`
  - `CONDITIONAL_JUMP` [`00bf9f34`](#insn-00bf9f34) → [`00bf9f3c`](#insn-00bf9f3c)
  - `FALL_THROUGH` [`00bf9f34`](#insn-00bf9f34) → [`00bf9f38`](#insn-00bf9f38)
- ブロック [`00bf9f38`](#insn-00bf9f38) 範囲 `[['00bf9f38', '00bf9f3b']]`
  - `FALL_THROUGH` [`00bf9f38`](#insn-00bf9f38) → [`00bf9f3c`](#insn-00bf9f3c)
- ブロック [`00bf9f3c`](#insn-00bf9f3c) 範囲 `[['00bf9f3c', '00bf9f63']]`
- ブロック [`00bf9f64`](#insn-00bf9f64) 範囲 `[['00bf9f64', '00bf9f9b']]`
- ブロック [`00bf9f9c`](#insn-00bf9f9c) 範囲 `[['00bf9f9c', '00bf9fd7']]`
  - `UNCONDITIONAL_JUMP` [`00bf9fd4`](#insn-00bf9fd4) → [`00bf9fd8`](#insn-00bf9fd8)
- ブロック [`00bf9fd8`](#insn-00bf9fd8) 範囲 `[['00bf9fd8', '00bf9ff3']]`

## 命令位置別の参照

- [`00bf9eb4`](#insn-00bf9eb4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9eb8`](#insn-00bf9eb8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ebc`](#insn-00bf9ebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ec0`](#insn-00bf9ec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ed4`](#insn-00bf9ed4) → `Stack[-0x70]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ee4`](#insn-00bf9ee4) → `Stack[-0x6b]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ee8`](#insn-00bf9ee8) → `Stack[-0x6f]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ef0`](#insn-00bf9ef0) → `Stack[-0x38]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ef8`](#insn-00bf9ef8) → [`00c5cd10`](../00c5c/00c5cd10.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cd10` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f10`](#insn-00bf9f10) → [`00c5d200`](../00c5d/00c5d200.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5d200` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f20`](#insn-00bf9f20) → [`00bf9f64`](#insn-00bf9f64) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f24`](#insn-00bf9f24) → `Stack[-0x38]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f2c`](#insn-00bf9f2c) → [`00bf9f9c`](#insn-00bf9f9c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f34`](#insn-00bf9f34) → [`00bf9f3c`](#insn-00bf9f3c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f40`](#insn-00bf9f40) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f48`](#insn-00bf9f48) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f4c`](#insn-00bf9f4c) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f50`](#insn-00bf9f50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f54`](#insn-00bf9f54) → `Stack[-0x30]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f70`](#insn-00bf9f70) → `Stack[-0x6f]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f74`](#insn-00bf9f74) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f78`](#insn-00bf9f78) → `002baae1`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bf9f7c`](#insn-00bf9f7c) → `002baae7`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bf9f80`](#insn-00bf9f80) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f84`](#insn-00bf9f84) → `Stack[-0x57]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f88`](#insn-00bf9f88) → `Stack[-0x53]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f90`](#insn-00bf9f90) → `Stack[-0x4d]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f98`](#insn-00bf9f98) → [`00444ed0`](../00444/00444ed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00444ed0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fa8`](#insn-00bf9fa8) → `Stack[-0x6f]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fac`](#insn-00bf9fac) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fb0`](#insn-00bf9fb0) → `002a81b9`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bf9fb4`](#insn-00bf9fb4) → `002a81c0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bf9fb8`](#insn-00bf9fb8) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fbc`](#insn-00bf9fbc) → `Stack[-0x57]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fc0`](#insn-00bf9fc0) → `Stack[-0x53]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fc8`](#insn-00bf9fc8) → `Stack[-0x4c]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fd0`](#insn-00bf9fd0) → [`00bfce1c`](../00bfc/00bfce1c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bfce1c` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fd4`](#insn-00bf9fd4) → [`00bf9fd8`](#insn-00bf9fd8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fe0`](#insn-00bf9fe0) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9fe8`](#insn-00bf9fe8) → [`00c62ca0`](../00c62/00c62ca0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ca0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ff0`](#insn-00bf9ff0) → [`00c58bac`](../00c58/00c58bac.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c58bac` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf9eb4`](#insn-00bf9eb4)

~~~json
{
  "source": "00bf9eb4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9eb8`](#insn-00bf9eb8)

~~~json
{
  "source": "00bf9eb8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ebc`](#insn-00bf9ebc)

~~~json
{
  "source": "00bf9ebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ec0`](#insn-00bf9ec0)

~~~json
{
  "source": "00bf9ec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ed4`](#insn-00bf9ed4)

~~~json
{
  "source": "00bf9ed4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ee4`](#insn-00bf9ee4)

~~~json
{
  "source": "00bf9ee4",
  "target": "Stack[-0x6b]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ee8`](#insn-00bf9ee8)

~~~json
{
  "source": "00bf9ee8",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ef0`](#insn-00bf9ef0)

~~~json
{
  "source": "00bf9ef0",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ef8`](#insn-00bf9ef8)

~~~json
{
  "source": "00bf9ef8",
  "target": "00c5cd10",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9f10`](#insn-00bf9f10)

~~~json
{
  "source": "00bf9f10",
  "target": "00c5d200",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9f20`](#insn-00bf9f20)

~~~json
{
  "source": "00bf9f20",
  "target": "00bf9f64",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f24`](#insn-00bf9f24)

~~~json
{
  "source": "00bf9f24",
  "target": "Stack[-0x38]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f2c`](#insn-00bf9f2c)

~~~json
{
  "source": "00bf9f2c",
  "target": "00bf9f9c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f34`](#insn-00bf9f34)

~~~json
{
  "source": "00bf9f34",
  "target": "00bf9f3c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f40`](#insn-00bf9f40)

~~~json
{
  "source": "00bf9f40",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9f48`](#insn-00bf9f48)

~~~json
{
  "source": "00bf9f48",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f4c`](#insn-00bf9f4c)

~~~json
{
  "source": "00bf9f4c",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f50`](#insn-00bf9f50)

~~~json
{
  "source": "00bf9f50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f54`](#insn-00bf9f54)

~~~json
{
  "source": "00bf9f54",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f70`](#insn-00bf9f70)

~~~json
{
  "source": "00bf9f70",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f74`](#insn-00bf9f74)

~~~json
{
  "source": "00bf9f74",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f78`](#insn-00bf9f78)

~~~json
{
  "source": "00bf9f78",
  "target": "002baae1",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baae1",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "3a206f7574206f662072616e676500",
  "capture_start": "002baae1",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bf9f7c`](#insn-00bf9f7c)

~~~json
{
  "source": "00bf9f7c",
  "target": "002baae7",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002baae1",
  "offset": 6,
  "size": 15,
  "datatype": "string",
  "bytes": "3a206f7574206f662072616e676500",
  "capture_start": "002baae1",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bf9f80`](#insn-00bf9f80)

~~~json
{
  "source": "00bf9f80",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f84`](#insn-00bf9f84)

~~~json
{
  "source": "00bf9f84",
  "target": "Stack[-0x57]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f88`](#insn-00bf9f88)

~~~json
{
  "source": "00bf9f88",
  "target": "Stack[-0x53]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f90`](#insn-00bf9f90)

~~~json
{
  "source": "00bf9f90",
  "target": "Stack[-0x4d]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f98`](#insn-00bf9f98)

~~~json
{
  "source": "00bf9f98",
  "target": "00444ed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9fa8`](#insn-00bf9fa8)

~~~json
{
  "source": "00bf9fa8",
  "target": "Stack[-0x6f]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fac`](#insn-00bf9fac)

~~~json
{
  "source": "00bf9fac",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fb0`](#insn-00bf9fb0)

~~~json
{
  "source": "00bf9fb0",
  "target": "002a81b9",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81b9",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "3a206e6f20636f6e76657273696f6e00",
  "capture_start": "002a81b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bf9fb4`](#insn-00bf9fb4)

~~~json
{
  "source": "00bf9fb4",
  "target": "002a81c0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a81b9",
  "offset": 7,
  "size": 16,
  "datatype": "string",
  "bytes": "3a206e6f20636f6e76657273696f6e00",
  "capture_start": "002a81b9",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bf9fb8`](#insn-00bf9fb8)

~~~json
{
  "source": "00bf9fb8",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fbc`](#insn-00bf9fbc)

~~~json
{
  "source": "00bf9fbc",
  "target": "Stack[-0x57]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fc0`](#insn-00bf9fc0)

~~~json
{
  "source": "00bf9fc0",
  "target": "Stack[-0x53]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fc8`](#insn-00bf9fc8)

~~~json
{
  "source": "00bf9fc8",
  "target": "Stack[-0x4c]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fd0`](#insn-00bf9fd0)

~~~json
{
  "source": "00bf9fd0",
  "target": "00bfce1c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9fd4`](#insn-00bf9fd4)

~~~json
{
  "source": "00bf9fd4",
  "target": "00bf9fd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9fe0`](#insn-00bf9fe0)

~~~json
{
  "source": "00bf9fe0",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9fe8`](#insn-00bf9fe8)

~~~json
{
  "source": "00bf9fe8",
  "target": "00c62ca0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9ff0`](#insn-00bf9ff0)

~~~json
{
  "source": "00bf9ff0",
  "target": "00c58bac",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bfcea8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bf956c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0007.md#compare-da0bff469f0e60244d67dbd88a0948e5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcea8",
  "name": "FUN_00bfcea8",
  "size": 952,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a7804342be0e9adf91d4757e9a27dcae907fca2573351101a51ef19a99d2943b",
  "source_text_sha256": "a7804342be0e9adf91d4757e9a27dcae907fca2573351101a51ef19a99d2943b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcea8",
        "00bfd25f"
      ]
    ],
    "bytes_sha256": "0633aac180e8012cb9523874822e11d299d5006baea59dc89692012224aa6052",
    "instruction_count": 238,
    "instruction_bytes": 952,
    "body_bytes": 952,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bfadb8](../00bfa/00bfadb8.md)
- [00bfaee0](../00bfa/00bfaee0.md)
- [00bfb0fc](../00bfb/00bfb0fc.md)
- [00bfb318](../00bfb/00bfb318.md)
- [00bfb3dc](../00bfb/00bfb3dc.md)
- [00bfb5a4](../00bfb/00bfb5a4.md)
- [00bfb76c](../00bfb/00bfb76c.md)
- [00bfb944](../00bfb/00bfb944.md)
- [00bfbc10](../00bfb/00bfbc10.md)
- [00bfbedc](../00bfb/00bfbedc.md)
- [00bfc050](../00bfc/00bfc050.md)
- [00bfc2c8](../00bfc/00bfc2c8.md)

## 呼び出し先

解決済みの記録なし。

## 関連文字列（未確認候補）

~~~text
"00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3706 bytes

~~~c

byte * FUN_00bfcea8(byte *param_1,uint param_2)

{
  uint uVar1;
  uint uVar2;
  ulong uVar3;
  
  if (999999 < param_2) {
    if (99999999 < param_2) {
      uVar1 = param_2 % 100000000;
      if (param_2 < 1000000000) {
        *param_1 = (byte)(param_2 / 100000000) | 0x30;
        uVar2 = (uVar1 % 1000000) % 10000;
        *(undefined2 *)(param_1 + 1) = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar1 / 1000000) * 2)
        ;
        *(undefined2 *)(param_1 + 3) =
             *(undefined2 *)(&DAT_00311df8 + ((ulong)(uVar1 % 1000000) / 10000) * 2);
        *(undefined2 *)(param_1 + 5) = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar2 / 100) * 2);
        *(undefined2 *)(param_1 + 7) = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar2 % 100) * 2);
        return param_1 + 9;
      }
      uVar2 = (uVar1 % 1000000) % 10000;
      *(undefined2 *)param_1 = *(undefined2 *)(&DAT_00311df8 + (ulong)(param_2 / 100000000) * 2);
      *(undefined2 *)(param_1 + 2) = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar1 / 1000000) * 2);
      *(undefined2 *)(param_1 + 4) =
           *(undefined2 *)(&DAT_00311df8 + ((ulong)(uVar1 % 1000000) / 10000) * 2);
      *(undefined2 *)(param_1 + 6) = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar2 / 100) * 2);
      *(undefined2 *)(param_1 + 8) = *(undefined2 *)(&DAT_00311df8 + (ulong)(uVar2 % 100) * 2);
      return param_1 + 10;
    }
    uVar1 = param_2 % 1000000;
    if (param_2 < 10000000) {
      *param_1 = (char)(param_2 / 1000000) + 0x30;
      *(undefined2 *)(param_1 + 1) = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar1 / 10000) * 2);
      *(undefined2 *)(param_1 + 3) =
           *(undefined2 *)(&DAT_00311df8 + (ulong)((uVar1 % 10000) / 100) * 2);
      *(undefined2 *)(param_1 + 5) =
           *(undefined2 *)(&DAT_00311df8 + (ulong)((uVar1 % 10000) % 100) * 2);
      return param_1 + 7;
    }
    *(undefined2 *)param_1 = *(undefined2 *)(&DAT_00311df8 + (ulong)(param_2 / 1000000) * 2);
    *(undefined2 *)(param_1 + 2) = *(undefined2 *)(&DAT_00311df8 + ((ulong)uVar1 / 10000) * 2);
    *(undefined2 *)(param_1 + 4) =
         *(undefined2 *)(&DAT_00311df8 + (ulong)((uVar1 % 10000) / 100) * 2);
    *(undefined2 *)(param_1 + 6) =
         *(undefined2 *)(&DAT_00311df8 + (ulong)((uVar1 % 10000) % 100) * 2);
    return param_1 + 8;
  }
  if (0x270 < param_2 >> 4) {
    if (param_2 >> 5 < 0xc35) {
      *param_1 = (byte)(param_2 / 10000) | 0x30;
      *(undefined2 *)(param_1 + 1) =
           *(undefined2 *)(&DAT_00311df8 + (ulong)((param_2 % 10000) / 100) * 2);
      *(undefined2 *)(param_1 + 3) =
           *(undefined2 *)(&DAT_00311df8 + (ulong)((param_2 % 10000) % 100) * 2);
      return param_1 + 5;
    }
    *(undefined2 *)param_1 = *(undefined2 *)(&DAT_00311df8 + (ulong)(param_2 / 10000) * 2);
    *(undefined2 *)(param_1 + 2) =
         *(undefined2 *)(&DAT_00311df8 + (ulong)((param_2 % 10000) / 100) * 2);
    *(undefined2 *)(param_1 + 4) =
         *(undefined2 *)(&DAT_00311df8 + (ulong)((param_2 % 10000) % 100) * 2);
    return param_1 + 6;
  }
  if (param_2 < 100) {
    if (param_2 < 10) {
      *param_1 = (byte)param_2 | 0x30;
      return param_1 + 1;
    }
    *(undefined2 *)param_1 = *(undefined2 *)(&DAT_00311df8 + (ulong)param_2 * 2);
    return param_1 + 2;
  }
  uVar1 = (param_2 >> 2 & 0x3fff) / 0x19;
  uVar3 = (ulong)(param_2 + uVar1 * -100);
  if (param_2 < 1000) {
    *param_1 = (byte)uVar1 | 0x30;
    *(undefined2 *)(param_1 + 1) = *(undefined2 *)(&DAT_00311df8 + (uVar3 & 0xffff) * 2);
    return param_1 + 3;
  }
  *(undefined2 *)param_1 = *(undefined2 *)(&DAT_00311df8 + (ulong)uVar1 * 2);
  *(undefined2 *)(param_1 + 2) = *(undefined2 *)(&DAT_00311df8 + (uVar3 & 0xffff) * 2);
  return param_1 + 4;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcea8"></a> `00bfcea8` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bfceac"></a> `00bfceac` | `08 48 88 52` | mov w8,#0x4240 | `FALL_THROUGH`
<a id="insn-00bfceb0"></a> `00bfceb0` | `e8 01 a0 72` | movk w8,#0xf, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfceb4"></a> `00bfceb4` | `3f 00 08 6b` | cmp w1,w8 | `FALL_THROUGH`
<a id="insn-00bfceb8"></a> `00bfceb8` | `a2 01 00 54` | b.cs 0x00bfceec | `CONDITIONAL_JUMP`
<a id="insn-00bfcebc"></a> `00bfcebc` | `28 7c 04 53` | lsr w8,w1,#0x4 | `FALL_THROUGH`
<a id="insn-00bfcec0"></a> `00bfcec0` | `1f c1 09 71` | cmp w8,#0x270 | `FALL_THROUGH`
<a id="insn-00bfcec4"></a> `00bfcec4` | `28 06 00 54` | b.hi 0x00bfcf88 | `CONDITIONAL_JUMP`
<a id="insn-00bfcec8"></a> `00bfcec8` | `3f 8c 01 71` | cmp w1,#0x63 | `FALL_THROUGH`
<a id="insn-00bfcecc"></a> `00bfcecc` | `68 0e 00 54` | b.hi 0x00bfd098 | `CONDITIONAL_JUMP`
<a id="insn-00bfced0"></a> `00bfced0` | `3f 24 00 71` | cmp w1,#0x9 | `FALL_THROUGH`
<a id="insn-00bfced4"></a> `00bfced4` | `48 1a 00 54` | b.hi 0x00bfd21c | `CONDITIONAL_JUMP`
<a id="insn-00bfced8"></a> `00bfced8` | `28 04 1c 32` | orr w8,w1,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcedc"></a> `00bfcedc` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfcee0"></a> `00bfcee0` | `28 00 80 52` | mov w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfcee4"></a> `00bfcee4` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfcee8"></a> `00bfcee8` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfceec"></a> `00bfceec` | `0a 20 9c 52` | mov w10,#0xe100 | `FALL_THROUGH`
<a id="insn-00bfcef0"></a> `00bfcef0` | `aa be a0 72` | movk w10,#0x5f5, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcef4"></a> `00bfcef4` | `3f 00 0a 6b` | cmp w1,w10 | `FALL_THROUGH`
<a id="insn-00bfcef8"></a> `00bfcef8` | `c2 07 00 54` | b.cs 0x00bfcff0 | `CONDITIONAL_JUMP`
<a id="insn-00bfcefc"></a> `00bfcefc` | `69 d0 9b 52` | mov w9,#0xde83 | `FALL_THROUGH`
<a id="insn-00bfcf00"></a> `00bfcf00` | `ea cf 92 52` | mov w10,#0x967f | `FALL_THROUGH`
<a id="insn-00bfcf04"></a> `00bfcf04` | `69 63 a8 72` | movk w9,#0x431b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcf08"></a> `00bfcf08` | `0a 13 a0 72` | movk w10,#0x98, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcf0c"></a> `00bfcf0c` | `29 7c a9 9b` | umull x9,w1,w9 | `FALL_THROUGH`
<a id="insn-00bfcf10"></a> `00bfcf10` | `3f 00 0a 6b` | cmp w1,w10 | `FALL_THROUGH`
<a id="insn-00bfcf14"></a> `00bfcf14` | `29 fd 72 d3` | lsr x9,x9,#0x32 | `FALL_THROUGH`
<a id="insn-00bfcf18"></a> `00bfcf18` | `28 85 08 1b` | msub w8,w9,w8,w1 | `FALL_THROUGH`
<a id="insn-00bfcf1c"></a> `00bfcf1c` | `28 0e 00 54` | b.hi 0x00bfd0e0 | `CONDITIONAL_JUMP`
<a id="insn-00bfcf20"></a> `00bfcf20` | `2a b7 91 52` | mov w10,#0x8db9 | `FALL_THROUGH`
<a id="insn-00bfcf24"></a> `00bfcf24` | `0b e2 84 52` | mov w11,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfcf28"></a> `00bfcf28` | `6c 8f 82 52` | mov w12,#0x147b | `FALL_THROUGH`
<a id="insn-00bfcf2c"></a> `00bfcf2c` | `ca 00 a0 72` | movk w10,#0x6, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcf30"></a> `00bfcf30` | `29 c1 00 11` | add w9,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcf34"></a> `00bfcf34` | `0a 7d aa 9b` | umull x10,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfcf38"></a> `00bfcf38` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfcf3c"></a> `00bfcf3c` | `a9 b8 ff b0` | adrp x9,0x311000 | `FALL_THROUGH`
<a id="insn-00bfcf40"></a> `00bfcf40` | `29 e1 37 91` | add x9,x9,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfcf44"></a> `00bfcf44` | `4a fd 60 d3` | lsr x10,x10,#0x20 | `FALL_THROUGH`
<a id="insn-00bfcf48"></a> `00bfcf48` | `48 a1 0b 1b` | msub w8,w10,w11,w8 | `FALL_THROUGH`
<a id="insn-00bfcf4c"></a> `00bfcf4c` | `2a 79 6a 78` | ldrh w10,[x9, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfcf50"></a> `00bfcf50` | `0a 10 00 78` | sturh w10,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00bfcf54"></a> `00bfcf54` | `0b 3d 02 53` | ubfx w11,w8,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfcf58"></a> `00bfcf58` | `6b 7d 0c 1b` | mul w11,w11,w12 | `FALL_THROUGH`
<a id="insn-00bfcf5c"></a> `00bfcf5c` | `8c 0c 80 52` | mov w12,#0x64 | `FALL_THROUGH`
<a id="insn-00bfcf60"></a> `00bfcf60` | `6b 7d 11 53` | lsr w11,w11,#0x11 | `FALL_THROUGH`
<a id="insn-00bfcf64"></a> `00bfcf64` | `68 a1 0c 1b` | msub w8,w11,w12,w8 | `FALL_THROUGH`
<a id="insn-00bfcf68"></a> `00bfcf68` | `2a 59 6b 78` | ldrh w10,[x9, w11, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfcf6c"></a> `00bfcf6c` | `0a 30 00 78` | sturh w10,[x0, #0x3] | `FALL_THROUGH`
<a id="insn-00bfcf70"></a> `00bfcf70` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfcf74"></a> `00bfcf74` | `28 79 68 78` | ldrh w8,[x9, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfcf78"></a> `00bfcf78` | `08 50 00 78` | sturh w8,[x0, #0x5] | `FALL_THROUGH`
<a id="insn-00bfcf7c"></a> `00bfcf7c` | `e8 00 80 52` | mov w8,#0x7 | `FALL_THROUGH`
<a id="insn-00bfcf80"></a> `00bfcf80` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfcf84"></a> `00bfcf84` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfcf88"></a> `00bfcf88` | `28 eb 82 52` | mov w8,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfcf8c"></a> `00bfcf8c` | `29 7c 05 53` | lsr w9,w1,#0x5 | `FALL_THROUGH`
<a id="insn-00bfcf90"></a> `00bfcf90` | `e8 36 ba 72` | movk w8,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcf94"></a> `00bfcf94` | `28 7c a8 9b` | umull x8,w1,w8 | `FALL_THROUGH`
<a id="insn-00bfcf98"></a> `00bfcf98` | `3f d1 30 71` | cmp w9,#0xc34 | `FALL_THROUGH`
<a id="insn-00bfcf9c"></a> `00bfcf9c` | `08 fd 6d d3` | lsr x8,x8,#0x2d | `FALL_THROUGH`
<a id="insn-00bfcfa0"></a> `00bfcfa0` | `48 0d 00 54` | b.hi 0x00bfd148 | `CONDITIONAL_JUMP`
<a id="insn-00bfcfa4"></a> `00bfcfa4` | `09 e2 84 52` | mov w9,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfcfa8"></a> `00bfcfa8` | `6a 8f 82 52` | mov w10,#0x147b | `FALL_THROUGH`
<a id="insn-00bfcfac"></a> `00bfcfac` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfcfb0"></a> `00bfcfb0` | `09 85 09 1b` | msub w9,w8,w9,w1 | `FALL_THROUGH`
<a id="insn-00bfcfb4"></a> `00bfcfb4` | `08 05 1c 32` | orr w8,w8,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcfb8"></a> `00bfcfb8` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfcfbc"></a> `00bfcfbc` | `2a 7d 0a 1b` | mul w10,w9,w10 | `FALL_THROUGH`
<a id="insn-00bfcfc0"></a> `00bfcfc0` | `4a 7d 13 53` | lsr w10,w10,#0x13 | `FALL_THROUGH`
<a id="insn-00bfcfc4"></a> `00bfcfc4` | `48 a5 0b 1b` | msub w8,w10,w11,w9 | `FALL_THROUGH`
<a id="insn-00bfcfc8"></a> `00bfcfc8` | `a9 b8 ff b0` | adrp x9,0x311000 | `FALL_THROUGH`
<a id="insn-00bfcfcc"></a> `00bfcfcc` | `29 e1 37 91` | add x9,x9,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfcfd0"></a> `00bfcfd0` | `2a 59 6a 78` | ldrh w10,[x9, w10, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfcfd4"></a> `00bfcfd4` | `0a 10 00 78` | sturh w10,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00bfcfd8"></a> `00bfcfd8` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfcfdc"></a> `00bfcfdc` | `28 79 68 78` | ldrh w8,[x9, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfcfe0"></a> `00bfcfe0` | `08 30 00 78` | sturh w8,[x0, #0x3] | `FALL_THROUGH`
<a id="insn-00bfcfe4"></a> `00bfcfe4` | `a8 00 80 52` | mov w8,#0x5 | `FALL_THROUGH`
<a id="insn-00bfcfe8"></a> `00bfcfe8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfcfec"></a> `00bfcfec` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfcff0"></a> `00bfcff0` | `29 71 87 52` | mov w9,#0x3b89 | `FALL_THROUGH`
<a id="insn-00bfcff4"></a> `00bfcff4` | `eb 3f 99 52` | mov w11,#0xc9ff | `FALL_THROUGH`
<a id="insn-00bfcff8"></a> `00bfcff8` | `c9 bc aa 72` | movk w9,#0x55e6, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfcffc"></a> `00bfcffc` | `4b 73 a7 72` | movk w11,#0x3b9a, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd000"></a> `00bfd000` | `29 7c a9 9b` | umull x9,w1,w9 | `FALL_THROUGH`
<a id="insn-00bfd004"></a> `00bfd004` | `3f 00 0b 6b` | cmp w1,w11 | `FALL_THROUGH`
<a id="insn-00bfd008"></a> `00bfd008` | `29 fd 79 d3` | lsr x9,x9,#0x39 | `FALL_THROUGH`
<a id="insn-00bfd00c"></a> `00bfd00c` | `2a 85 0a 1b` | msub w10,w9,w10,w1 | `FALL_THROUGH`
<a id="insn-00bfd010"></a> `00bfd010` | `48 0c 00 54` | b.hi 0x00bfd198 | `CONDITIONAL_JUMP`
<a id="insn-00bfd014"></a> `00bfd014` | `2b 7a 8f 52` | mov w11,#0x7bd1 | `FALL_THROUGH`
<a id="insn-00bfd018"></a> `00bfd018` | `0c e2 84 52` | mov w12,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfd01c"></a> `00bfd01c` | `29 05 1c 32` | orr w9,w9,#0x30 | `FALL_THROUGH`
<a id="insn-00bfd020"></a> `00bfd020` | `6b 0c a1 72` | movk w11,#0x863, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd024"></a> `00bfd024` | `6d 8f 82 52` | mov w13,#0x147b | `FALL_THROUGH`
<a id="insn-00bfd028"></a> `00bfd028` | `09 00 00 39` | strb w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfd02c"></a> `00bfd02c` | `4b 7d ab 9b` | umull x11,w10,w11 | `FALL_THROUGH`
<a id="insn-00bfd030"></a> `00bfd030` | `6b fd 6f d3` | lsr x11,x11,#0x2f | `FALL_THROUGH`
<a id="insn-00bfd034"></a> `00bfd034` | `68 a9 08 1b` | msub w8,w11,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfd038"></a> `00bfd038` | `2a eb 82 52` | mov w10,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfd03c"></a> `00bfd03c` | `ea 36 ba 72` | movk w10,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd040"></a> `00bfd040` | `0a 7d aa 9b` | umull x10,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfd044"></a> `00bfd044` | `4a fd 6d d3` | lsr x10,x10,#0x2d | `FALL_THROUGH`
<a id="insn-00bfd048"></a> `00bfd048` | `48 a1 0c 1b` | msub w8,w10,w12,w8 | `FALL_THROUGH`
<a id="insn-00bfd04c"></a> `00bfd04c` | `0c 3d 02 53` | ubfx w12,w8,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfd050"></a> `00bfd050` | `89 7d 0d 1b` | mul w9,w12,w13 | `FALL_THROUGH`
<a id="insn-00bfd054"></a> `00bfd054` | `ac b8 ff 90` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd058"></a> `00bfd058` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd05c"></a> `00bfd05c` | `8b 79 6b 78` | ldrh w11,[x12, x11, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd060"></a> `00bfd060` | `0b 10 00 78` | sturh w11,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00bfd064"></a> `00bfd064` | `29 7d 11 53` | lsr w9,w9,#0x11 | `FALL_THROUGH`
<a id="insn-00bfd068"></a> `00bfd068` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfd06c"></a> `00bfd06c` | `8a 79 6a 78` | ldrh w10,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd070"></a> `00bfd070` | `28 a1 0b 1b` | msub w8,w9,w11,w8 | `FALL_THROUGH`
<a id="insn-00bfd074"></a> `00bfd074` | `0a 30 00 78` | sturh w10,[x0, #0x3] | `FALL_THROUGH`
<a id="insn-00bfd078"></a> `00bfd078` | `89 59 69 78` | ldrh w9,[x12, w9, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd07c"></a> `00bfd07c` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd080"></a> `00bfd080` | `09 50 00 78` | sturh w9,[x0, #0x5] | `FALL_THROUGH`
<a id="insn-00bfd084"></a> `00bfd084` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd088"></a> `00bfd088` | `08 70 00 78` | sturh w8,[x0, #0x7] | `FALL_THROUGH`
<a id="insn-00bfd08c"></a> `00bfd08c` | `28 01 80 52` | mov w8,#0x9 | `FALL_THROUGH`
<a id="insn-00bfd090"></a> `00bfd090` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd094"></a> `00bfd094` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd098"></a> `00bfd098` | `28 3c 02 53` | ubfx w8,w1,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfd09c"></a> `00bfd09c` | `69 8f 82 52` | mov w9,#0x147b | `FALL_THROUGH`
<a id="insn-00bfd0a0"></a> `00bfd0a0` | `3f 9c 0f 71` | cmp w1,#0x3e7 | `FALL_THROUGH`
<a id="insn-00bfd0a4"></a> `00bfd0a4` | `08 7d 09 1b` | mul w8,w8,w9 | `FALL_THROUGH`
<a id="insn-00bfd0a8"></a> `00bfd0a8` | `89 0c 80 52` | mov w9,#0x64 | `FALL_THROUGH`
<a id="insn-00bfd0ac"></a> `00bfd0ac` | `08 7d 11 53` | lsr w8,w8,#0x11 | `FALL_THROUGH`
<a id="insn-00bfd0b0"></a> `00bfd0b0` | `09 85 09 1b` | msub w9,w8,w9,w1 | `FALL_THROUGH`
<a id="insn-00bfd0b4"></a> `00bfd0b4` | `28 0c 00 54` | b.hi 0x00bfd238 | `CONDITIONAL_JUMP`
<a id="insn-00bfd0b8"></a> `00bfd0b8` | `08 05 1c 32` | orr w8,w8,#0x30 | `FALL_THROUGH`
<a id="insn-00bfd0bc"></a> `00bfd0bc` | `08 00 00 39` | strb w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd0c0"></a> `00bfd0c0` | `28 3d 40 92` | and x8,x9,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd0c4"></a> `00bfd0c4` | `a9 b8 ff 90` | adrp x9,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd0c8"></a> `00bfd0c8` | `29 e1 37 91` | add x9,x9,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd0cc"></a> `00bfd0cc` | `28 79 68 78` | ldrh w8,[x9, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd0d0"></a> `00bfd0d0` | `08 10 00 78` | sturh w8,[x0, #0x1] | `FALL_THROUGH`
<a id="insn-00bfd0d4"></a> `00bfd0d4` | `68 00 80 52` | mov w8,#0x3 | `FALL_THROUGH`
<a id="insn-00bfd0d8"></a> `00bfd0d8` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd0dc"></a> `00bfd0dc` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd0e0"></a> `00bfd0e0` | `2a eb 82 52` | mov w10,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfd0e4"></a> `00bfd0e4` | `0b e2 84 52` | mov w11,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfd0e8"></a> `00bfd0e8` | `6c 8f 82 52` | mov w12,#0x147b | `FALL_THROUGH`
<a id="insn-00bfd0ec"></a> `00bfd0ec` | `ea 36 ba 72` | movk w10,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd0f0"></a> `00bfd0f0` | `0a 7d aa 9b` | umull x10,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfd0f4"></a> `00bfd0f4` | `4a fd 6d d3` | lsr x10,x10,#0x2d | `FALL_THROUGH`
<a id="insn-00bfd0f8"></a> `00bfd0f8` | `48 a1 0b 1b` | msub w8,w10,w11,w8 | `FALL_THROUGH`
<a id="insn-00bfd0fc"></a> `00bfd0fc` | `0b 3d 02 53` | ubfx w11,w8,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfd100"></a> `00bfd100` | `6b 7d 0c 1b` | mul w11,w11,w12 | `FALL_THROUGH`
<a id="insn-00bfd104"></a> `00bfd104` | `ac b8 ff 90` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd108"></a> `00bfd108` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd10c"></a> `00bfd10c` | `89 59 69 78` | ldrh w9,[x12, w9, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd110"></a> `00bfd110` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfd114"></a> `00bfd114` | `89 79 6a 78` | ldrh w9,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd118"></a> `00bfd118` | `6a 7d 11 53` | lsr w10,w11,#0x11 | `FALL_THROUGH`
<a id="insn-00bfd11c"></a> `00bfd11c` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfd120"></a> `00bfd120` | `09 04 00 79` | strh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfd124"></a> `00bfd124` | `48 a1 0b 1b` | msub w8,w10,w11,w8 | `FALL_THROUGH`
<a id="insn-00bfd128"></a> `00bfd128` | `89 59 6a 78` | ldrh w9,[x12, w10, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd12c"></a> `00bfd12c` | `09 08 00 79` | strh w9,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfd130"></a> `00bfd130` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd134"></a> `00bfd134` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd138"></a> `00bfd138` | `08 0c 00 79` | strh w8,[x0, #0x6] | `FALL_THROUGH`
<a id="insn-00bfd13c"></a> `00bfd13c` | `08 01 80 52` | mov w8,#0x8 | `FALL_THROUGH`
<a id="insn-00bfd140"></a> `00bfd140` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd144"></a> `00bfd144` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd148"></a> `00bfd148` | `09 e2 84 52` | mov w9,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfd14c"></a> `00bfd14c` | `6b 8f 82 52` | mov w11,#0x147b | `FALL_THROUGH`
<a id="insn-00bfd150"></a> `00bfd150` | `8c 0c 80 52` | mov w12,#0x64 | `FALL_THROUGH`
<a id="insn-00bfd154"></a> `00bfd154` | `09 85 09 1b` | msub w9,w8,w9,w1 | `FALL_THROUGH`
<a id="insn-00bfd158"></a> `00bfd158` | `2a 3d 02 53` | ubfx w10,w9,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfd15c"></a> `00bfd15c` | `4a 7d 0b 1b` | mul w10,w10,w11 | `FALL_THROUGH`
<a id="insn-00bfd160"></a> `00bfd160` | `ab b8 ff 90` | adrp x11,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd164"></a> `00bfd164` | `6b e1 37 91` | add x11,x11,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd168"></a> `00bfd168` | `68 59 68 78` | ldrh w8,[x11, w8, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd16c"></a> `00bfd16c` | `4a 7d 11 53` | lsr w10,w10,#0x11 | `FALL_THROUGH`
<a id="insn-00bfd170"></a> `00bfd170` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd174"></a> `00bfd174` | `48 a5 0c 1b` | msub w8,w10,w12,w9 | `FALL_THROUGH`
<a id="insn-00bfd178"></a> `00bfd178` | `69 59 6a 78` | ldrh w9,[x11, w10, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd17c"></a> `00bfd17c` | `09 04 00 79` | strh w9,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfd180"></a> `00bfd180` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd184"></a> `00bfd184` | `68 79 68 78` | ldrh w8,[x11, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd188"></a> `00bfd188` | `08 08 00 79` | strh w8,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfd18c"></a> `00bfd18c` | `c8 00 80 52` | mov w8,#0x6 | `FALL_THROUGH`
<a id="insn-00bfd190"></a> `00bfd190` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd194"></a> `00bfd194` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd198"></a> `00bfd198` | `6b d0 9b 52` | mov w11,#0xde83 | `FALL_THROUGH`
<a id="insn-00bfd19c"></a> `00bfd19c` | `0c e2 84 52` | mov w12,#0x2710 | `FALL_THROUGH`
<a id="insn-00bfd1a0"></a> `00bfd1a0` | `6b 63 a8 72` | movk w11,#0x431b, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd1a4"></a> `00bfd1a4` | `4b 7d ab 9b` | umull x11,w10,w11 | `FALL_THROUGH`
<a id="insn-00bfd1a8"></a> `00bfd1a8` | `6b fd 72 d3` | lsr x11,x11,#0x32 | `FALL_THROUGH`
<a id="insn-00bfd1ac"></a> `00bfd1ac` | `68 a9 08 1b` | msub w8,w11,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfd1b0"></a> `00bfd1b0` | `2a eb 82 52` | mov w10,#0x1759 | `FALL_THROUGH`
<a id="insn-00bfd1b4"></a> `00bfd1b4` | `ea 36 ba 72` | movk w10,#0xd1b7, LSL #16 | `FALL_THROUGH`
<a id="insn-00bfd1b8"></a> `00bfd1b8` | `0a 7d aa 9b` | umull x10,w8,w10 | `FALL_THROUGH`
<a id="insn-00bfd1bc"></a> `00bfd1bc` | `4a fd 6d d3` | lsr x10,x10,#0x2d | `FALL_THROUGH`
<a id="insn-00bfd1c0"></a> `00bfd1c0` | `48 a1 0c 1b` | msub w8,w10,w12,w8 | `FALL_THROUGH`
<a id="insn-00bfd1c4"></a> `00bfd1c4` | `ac b8 ff 90` | adrp x12,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd1c8"></a> `00bfd1c8` | `8c e1 37 91` | add x12,x12,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd1cc"></a> `00bfd1cc` | `89 59 69 78` | ldrh w9,[x12, w9, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd1d0"></a> `00bfd1d0` | `0d 3d 02 53` | ubfx w13,w8,#0x2,#0xe | `FALL_THROUGH`
<a id="insn-00bfd1d4"></a> `00bfd1d4` | `09 00 00 79` | strh w9,[x0] | `FALL_THROUGH`
<a id="insn-00bfd1d8"></a> `00bfd1d8` | `69 8f 82 52` | mov w9,#0x147b | `FALL_THROUGH`
<a id="insn-00bfd1dc"></a> `00bfd1dc` | `8b 79 6b 78` | ldrh w11,[x12, x11, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd1e0"></a> `00bfd1e0` | `a9 7d 09 1b` | mul w9,w13,w9 | `FALL_THROUGH`
<a id="insn-00bfd1e4"></a> `00bfd1e4` | `0b 04 00 79` | strh w11,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfd1e8"></a> `00bfd1e8` | `8b 0c 80 52` | mov w11,#0x64 | `FALL_THROUGH`
<a id="insn-00bfd1ec"></a> `00bfd1ec` | `8a 79 6a 78` | ldrh w10,[x12, x10, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd1f0"></a> `00bfd1f0` | `29 7d 11 53` | lsr w9,w9,#0x11 | `FALL_THROUGH`
<a id="insn-00bfd1f4"></a> `00bfd1f4` | `0a 08 00 79` | strh w10,[x0, #0x4] | `FALL_THROUGH`
<a id="insn-00bfd1f8"></a> `00bfd1f8` | `28 a1 0b 1b` | msub w8,w9,w11,w8 | `FALL_THROUGH`
<a id="insn-00bfd1fc"></a> `00bfd1fc` | `89 59 69 78` | ldrh w9,[x12, w9, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd200"></a> `00bfd200` | `09 0c 00 79` | strh w9,[x0, #0x6] | `FALL_THROUGH`
<a id="insn-00bfd204"></a> `00bfd204` | `08 3d 40 92` | and x8,x8,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd208"></a> `00bfd208` | `88 79 68 78` | ldrh w8,[x12, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd20c"></a> `00bfd20c` | `08 10 00 79` | strh w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfd210"></a> `00bfd210` | `48 01 80 52` | mov w8,#0xa | `FALL_THROUGH`
<a id="insn-00bfd214"></a> `00bfd214` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd218"></a> `00bfd218` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd21c"></a> `00bfd21c` | `a8 b8 ff 90` | adrp x8,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd220"></a> `00bfd220` | `08 e1 37 91` | add x8,x8,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd224"></a> `00bfd224` | `08 59 61 78` | ldrh w8,[x8, w1, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd228"></a> `00bfd228` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd22c"></a> `00bfd22c` | `48 00 80 52` | mov w8,#0x2 | `FALL_THROUGH`
<a id="insn-00bfd230"></a> `00bfd230` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd234"></a> `00bfd234` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfd238"></a> `00bfd238` | `aa b8 ff 90` | adrp x10,0x311000 | `FALL_THROUGH`
<a id="insn-00bfd23c"></a> `00bfd23c` | `4a e1 37 91` | add x10,x10,#0xdf8 | `FALL_THROUGH`
<a id="insn-00bfd240"></a> `00bfd240` | `48 59 68 78` | ldrh w8,[x10, w8, UXTW #0x1] | `FALL_THROUGH`
<a id="insn-00bfd244"></a> `00bfd244` | `08 00 00 79` | strh w8,[x0] | `FALL_THROUGH`
<a id="insn-00bfd248"></a> `00bfd248` | `28 3d 40 92` | and x8,x9,#0xffff | `FALL_THROUGH`
<a id="insn-00bfd24c"></a> `00bfd24c` | `48 79 68 78` | ldrh w8,[x10, x8, LSL #0x1] | `FALL_THROUGH`
<a id="insn-00bfd250"></a> `00bfd250` | `08 04 00 79` | strh w8,[x0, #0x2] | `FALL_THROUGH`
<a id="insn-00bfd254"></a> `00bfd254` | `88 00 80 52` | mov w8,#0x4 | `FALL_THROUGH`
<a id="insn-00bfd258"></a> `00bfd258` | `00 00 08 8b` | add x0,x0,x8 | `FALL_THROUGH`
<a id="insn-00bfd25c"></a> `00bfd25c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcea8`](#insn-00bfcea8) 範囲 `[['00bfcea8', '00bfcebb']]`
  - `CONDITIONAL_JUMP` [`00bfceb8`](#insn-00bfceb8) → [`00bfceec`](#insn-00bfceec)
  - `FALL_THROUGH` [`00bfceb8`](#insn-00bfceb8) → [`00bfcebc`](#insn-00bfcebc)
- ブロック [`00bfcebc`](#insn-00bfcebc) 範囲 `[['00bfcebc', '00bfcec7']]`
  - `CONDITIONAL_JUMP` [`00bfcec4`](#insn-00bfcec4) → [`00bfcf88`](#insn-00bfcf88)
  - `FALL_THROUGH` [`00bfcec4`](#insn-00bfcec4) → [`00bfcec8`](#insn-00bfcec8)
- ブロック [`00bfcec8`](#insn-00bfcec8) 範囲 `[['00bfcec8', '00bfcecf']]`
  - `CONDITIONAL_JUMP` [`00bfcecc`](#insn-00bfcecc) → [`00bfd098`](#insn-00bfd098)
  - `FALL_THROUGH` [`00bfcecc`](#insn-00bfcecc) → [`00bfced0`](#insn-00bfced0)
- ブロック [`00bfced0`](#insn-00bfced0) 範囲 `[['00bfced0', '00bfced7']]`
  - `CONDITIONAL_JUMP` [`00bfced4`](#insn-00bfced4) → [`00bfd21c`](#insn-00bfd21c)
  - `FALL_THROUGH` [`00bfced4`](#insn-00bfced4) → [`00bfced8`](#insn-00bfced8)
- ブロック [`00bfced8`](#insn-00bfced8) 範囲 `[['00bfced8', '00bfceeb']]`
- ブロック [`00bfceec`](#insn-00bfceec) 範囲 `[['00bfceec', '00bfcefb']]`
  - `CONDITIONAL_JUMP` [`00bfcef8`](#insn-00bfcef8) → [`00bfcff0`](#insn-00bfcff0)
  - `FALL_THROUGH` [`00bfcef8`](#insn-00bfcef8) → [`00bfcefc`](#insn-00bfcefc)
- ブロック [`00bfcefc`](#insn-00bfcefc) 範囲 `[['00bfcefc', '00bfcf1f']]`
  - `CONDITIONAL_JUMP` [`00bfcf1c`](#insn-00bfcf1c) → [`00bfd0e0`](#insn-00bfd0e0)
  - `FALL_THROUGH` [`00bfcf1c`](#insn-00bfcf1c) → [`00bfcf20`](#insn-00bfcf20)
- ブロック [`00bfcf20`](#insn-00bfcf20) 範囲 `[['00bfcf20', '00bfcf87']]`
- ブロック [`00bfcf88`](#insn-00bfcf88) 範囲 `[['00bfcf88', '00bfcfa3']]`
  - `CONDITIONAL_JUMP` [`00bfcfa0`](#insn-00bfcfa0) → [`00bfd148`](#insn-00bfd148)
  - `FALL_THROUGH` [`00bfcfa0`](#insn-00bfcfa0) → [`00bfcfa4`](#insn-00bfcfa4)
- ブロック [`00bfcfa4`](#insn-00bfcfa4) 範囲 `[['00bfcfa4', '00bfcfef']]`
- ブロック [`00bfcff0`](#insn-00bfcff0) 範囲 `[['00bfcff0', '00bfd013']]`
  - `CONDITIONAL_JUMP` [`00bfd010`](#insn-00bfd010) → [`00bfd198`](#insn-00bfd198)
  - `FALL_THROUGH` [`00bfd010`](#insn-00bfd010) → [`00bfd014`](#insn-00bfd014)
- ブロック [`00bfd014`](#insn-00bfd014) 範囲 `[['00bfd014', '00bfd097']]`
- ブロック [`00bfd098`](#insn-00bfd098) 範囲 `[['00bfd098', '00bfd0b7']]`
  - `CONDITIONAL_JUMP` [`00bfd0b4`](#insn-00bfd0b4) → [`00bfd238`](#insn-00bfd238)
  - `FALL_THROUGH` [`00bfd0b4`](#insn-00bfd0b4) → [`00bfd0b8`](#insn-00bfd0b8)
- ブロック [`00bfd0b8`](#insn-00bfd0b8) 範囲 `[['00bfd0b8', '00bfd0df']]`
- ブロック [`00bfd0e0`](#insn-00bfd0e0) 範囲 `[['00bfd0e0', '00bfd147']]`
- ブロック [`00bfd148`](#insn-00bfd148) 範囲 `[['00bfd148', '00bfd197']]`
- ブロック [`00bfd198`](#insn-00bfd198) 範囲 `[['00bfd198', '00bfd21b']]`
- ブロック [`00bfd21c`](#insn-00bfd21c) 範囲 `[['00bfd21c', '00bfd237']]`
- ブロック [`00bfd238`](#insn-00bfd238) 範囲 `[['00bfd238', '00bfd25f']]`

## 命令位置別の参照

- [`00bfceb8`](#insn-00bfceb8) → [`00bfceec`](#insn-00bfceec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcec4`](#insn-00bfcec4) → [`00bfcf88`](#insn-00bfcf88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcecc`](#insn-00bfcecc) → [`00bfd098`](#insn-00bfd098) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfced4`](#insn-00bfced4) → [`00bfd21c`](#insn-00bfd21c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcef8`](#insn-00bfcef8) → [`00bfcff0`](#insn-00bfcff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcf1c`](#insn-00bfcf1c) → [`00bfd0e0`](#insn-00bfd0e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcf4c`](#insn-00bfcf4c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcf68`](#insn-00bfcf68) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcf74`](#insn-00bfcf74) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcfa0`](#insn-00bfcfa0) → [`00bfd148`](#insn-00bfd148) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcfd0`](#insn-00bfcfd0) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcfdc`](#insn-00bfcfdc) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd010`](#insn-00bfd010) → [`00bfd198`](#insn-00bfd198) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd05c`](#insn-00bfd05c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd06c`](#insn-00bfd06c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd078`](#insn-00bfd078) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd084`](#insn-00bfd084) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd0b4`](#insn-00bfd0b4) → [`00bfd238`](#insn-00bfd238) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd0cc`](#insn-00bfd0cc) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd10c`](#insn-00bfd10c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd114`](#insn-00bfd114) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd128`](#insn-00bfd128) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd134`](#insn-00bfd134) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd168`](#insn-00bfd168) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd178`](#insn-00bfd178) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd184`](#insn-00bfd184) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd1cc`](#insn-00bfd1cc) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd1dc`](#insn-00bfd1dc) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd1ec`](#insn-00bfd1ec) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd1fc`](#insn-00bfd1fc) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd208`](#insn-00bfd208) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd224`](#insn-00bfd224) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd240`](#insn-00bfd240) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfd24c`](#insn-00bfd24c) → `00311df8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfceb8`](#insn-00bfceb8)

~~~json
{
  "source": "00bfceb8",
  "target": "00bfceec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcec4`](#insn-00bfcec4)

~~~json
{
  "source": "00bfcec4",
  "target": "00bfcf88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcecc`](#insn-00bfcecc)

~~~json
{
  "source": "00bfcecc",
  "target": "00bfd098",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfced4`](#insn-00bfced4)

~~~json
{
  "source": "00bfced4",
  "target": "00bfd21c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcef8`](#insn-00bfcef8)

~~~json
{
  "source": "00bfcef8",
  "target": "00bfcff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcf1c`](#insn-00bfcf1c)

~~~json
{
  "source": "00bfcf1c",
  "target": "00bfd0e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcf4c`](#insn-00bfcf4c)

~~~json
{
  "source": "00bfcf4c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcf68`](#insn-00bfcf68)

~~~json
{
  "source": "00bfcf68",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcf74`](#insn-00bfcf74)

~~~json
{
  "source": "00bfcf74",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcfa0`](#insn-00bfcfa0)

~~~json
{
  "source": "00bfcfa0",
  "target": "00bfd148",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcfd0`](#insn-00bfcfd0)

~~~json
{
  "source": "00bfcfd0",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcfdc`](#insn-00bfcfdc)

~~~json
{
  "source": "00bfcfdc",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd010`](#insn-00bfd010)

~~~json
{
  "source": "00bfd010",
  "target": "00bfd198",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd05c`](#insn-00bfd05c)

~~~json
{
  "source": "00bfd05c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd06c`](#insn-00bfd06c)

~~~json
{
  "source": "00bfd06c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd078`](#insn-00bfd078)

~~~json
{
  "source": "00bfd078",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd084`](#insn-00bfd084)

~~~json
{
  "source": "00bfd084",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd0b4`](#insn-00bfd0b4)

~~~json
{
  "source": "00bfd0b4",
  "target": "00bfd238",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd0cc`](#insn-00bfd0cc)

~~~json
{
  "source": "00bfd0cc",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd10c`](#insn-00bfd10c)

~~~json
{
  "source": "00bfd10c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd114`](#insn-00bfd114)

~~~json
{
  "source": "00bfd114",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd128`](#insn-00bfd128)

~~~json
{
  "source": "00bfd128",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd134`](#insn-00bfd134)

~~~json
{
  "source": "00bfd134",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd168`](#insn-00bfd168)

~~~json
{
  "source": "00bfd168",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd178`](#insn-00bfd178)

~~~json
{
  "source": "00bfd178",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd184`](#insn-00bfd184)

~~~json
{
  "source": "00bfd184",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd1cc`](#insn-00bfd1cc)

~~~json
{
  "source": "00bfd1cc",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd1dc`](#insn-00bfd1dc)

~~~json
{
  "source": "00bfd1dc",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd1ec`](#insn-00bfd1ec)

~~~json
{
  "source": "00bfd1ec",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd1fc`](#insn-00bfd1fc)

~~~json
{
  "source": "00bfd1fc",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd208`](#insn-00bfd208)

~~~json
{
  "source": "00bfd208",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd224`](#insn-00bfd224)

~~~json
{
  "source": "00bfd224",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd240`](#insn-00bfd240)

~~~json
{
  "source": "00bfd240",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfd24c`](#insn-00bfd24c)

~~~json
{
  "source": "00bfd24c",
  "target": "00311df8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

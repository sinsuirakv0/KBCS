# 00be2cbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdf380`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0078.md#compare-482f58604193c5db633317d66c31ac33)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2cbc",
  "name": "_ZN8firebase4auth18ReleaseUserClassesEP7_JNIEnv",
  "size": 416,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "926caacbded47eee76710bb9334ac213e8173e81226bc5d8c5919fad0d8f2d35",
  "source_text_sha256": "926caacbded47eee76710bb9334ac213e8173e81226bc5d8c5919fad0d8f2d35",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2cbc",
        "00be2e5b"
      ]
    ],
    "bytes_sha256": "ddf52bcbeef49f90a305009448011ca1fdfd9849695aa5738822aeaa32eab561",
    "instruction_count": 104,
    "instruction_bytes": 416,
    "body_bytes": 416,
    "indirect": 10,
    "unresolved": 10
  }
}
~~~

## 呼び出し元

- [00c628c0](../00c62/00c628c0.md)

## 呼び出し先

- [00c5fbb0](../00c5f/00c5fbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1555 bytes

~~~c

void _ZN8firebase4auth18ReleaseUserClassesEP7_JNIEnv(long *param_1)

{
  if (DAT_01156eb0 != 0) {
    if (DAT_01156eb8 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156eb8 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156eb0);
    DAT_01156eb0 = 0;
  }
  if (DAT_01156ed0 != 0) {
    if (DAT_01156ed8 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156ed8 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156ed0);
    DAT_01156ed0 = 0;
  }
  if (DAT_01156f60 != 0) {
    if (DAT_01156f68 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156f68 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156f60);
    DAT_01156f60 = 0;
  }
  if (DAT_01156fb0 != 0) {
    if (DAT_01156fb8 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156fb8 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156fb0);
    DAT_01156fb0 = 0;
  }
  if (DAT_01156fd8 != 0) {
    if (DAT_01156fe0 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156fe0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156fd8);
    DAT_01156fd8 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2cbc"></a> `00be2cbc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00be2cc0"></a> `00be2cc0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2cc4"></a> `00be2cc4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2cc8"></a> `00be2cc8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00be2ccc"></a> `00be2ccc` | `b4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2cd0"></a> `00be2cd0` | `81 5a 47 f9` | ldr x1,[x20, #0xeb0] | `FALL_THROUGH`
<a id="insn-00be2cd4"></a> `00be2cd4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00be2cd8"></a> `00be2cd8` | `21 02 00 b4` | cbz x1,0x00be2d1c | `CONDITIONAL_JUMP`
<a id="insn-00be2cdc"></a> `00be2cdc` | `b5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2ce0"></a> `00be2ce0` | `a8 e2 7a 39` | ldrb w8,[x21, #0xeb8] | `FALL_THROUGH`
<a id="insn-00be2ce4"></a> `00be2ce4` | `c8 00 00 34` | cbz w8,0x00be2cfc | `CONDITIONAL_JUMP`
<a id="insn-00be2ce8"></a> `00be2ce8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2cec"></a> `00be2cec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2cf0"></a> `00be2cf0` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00be2cf4"></a> `00be2cf4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2cf8"></a> `00be2cf8` | `bf e2 3a 39` | strb wzr,[x21, #0xeb8] | `FALL_THROUGH`
<a id="insn-00be2cfc"></a> `00be2cfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d00"></a> `00be2d00` | `ac f3 01 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2d04"></a> `00be2d04` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2d08"></a> `00be2d08` | `81 5a 47 f9` | ldr x1,[x20, #0xeb0] | `FALL_THROUGH`
<a id="insn-00be2d0c"></a> `00be2d0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d10"></a> `00be2d10` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be2d14"></a> `00be2d14` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2d18"></a> `00be2d18` | `9f 5a 07 f9` | str xzr,[x20, #0xeb0] | `FALL_THROUGH`
<a id="insn-00be2d1c"></a> `00be2d1c` | `b4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2d20"></a> `00be2d20` | `81 6a 47 f9` | ldr x1,[x20, #0xed0] | `FALL_THROUGH`
<a id="insn-00be2d24"></a> `00be2d24` | `21 02 00 b4` | cbz x1,0x00be2d68 | `CONDITIONAL_JUMP`
<a id="insn-00be2d28"></a> `00be2d28` | `b5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2d2c"></a> `00be2d2c` | `a8 62 7b 39` | ldrb w8,[x21, #0xed8] | `FALL_THROUGH`
<a id="insn-00be2d30"></a> `00be2d30` | `c8 00 00 34` | cbz w8,0x00be2d48 | `CONDITIONAL_JUMP`
<a id="insn-00be2d34"></a> `00be2d34` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2d38"></a> `00be2d38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d3c"></a> `00be2d3c` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00be2d40"></a> `00be2d40` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2d44"></a> `00be2d44` | `bf 62 3b 39` | strb wzr,[x21, #0xed8] | `FALL_THROUGH`
<a id="insn-00be2d48"></a> `00be2d48` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d4c"></a> `00be2d4c` | `99 f3 01 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2d50"></a> `00be2d50` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2d54"></a> `00be2d54` | `81 6a 47 f9` | ldr x1,[x20, #0xed0] | `FALL_THROUGH`
<a id="insn-00be2d58"></a> `00be2d58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d5c"></a> `00be2d5c` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be2d60"></a> `00be2d60` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2d64"></a> `00be2d64` | `9f 6a 07 f9` | str xzr,[x20, #0xed0] | `FALL_THROUGH`
<a id="insn-00be2d68"></a> `00be2d68` | `b4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2d6c"></a> `00be2d6c` | `81 b2 47 f9` | ldr x1,[x20, #0xf60] | `FALL_THROUGH`
<a id="insn-00be2d70"></a> `00be2d70` | `21 02 00 b4` | cbz x1,0x00be2db4 | `CONDITIONAL_JUMP`
<a id="insn-00be2d74"></a> `00be2d74` | `b5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2d78"></a> `00be2d78` | `a8 a2 7d 39` | ldrb w8,[x21, #0xf68] | `FALL_THROUGH`
<a id="insn-00be2d7c"></a> `00be2d7c` | `c8 00 00 34` | cbz w8,0x00be2d94 | `CONDITIONAL_JUMP`
<a id="insn-00be2d80"></a> `00be2d80` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2d84"></a> `00be2d84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d88"></a> `00be2d88` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00be2d8c"></a> `00be2d8c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2d90"></a> `00be2d90` | `bf a2 3d 39` | strb wzr,[x21, #0xf68] | `FALL_THROUGH`
<a id="insn-00be2d94"></a> `00be2d94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2d98"></a> `00be2d98` | `86 f3 01 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2d9c"></a> `00be2d9c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2da0"></a> `00be2da0` | `81 b2 47 f9` | ldr x1,[x20, #0xf60] | `FALL_THROUGH`
<a id="insn-00be2da4"></a> `00be2da4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2da8"></a> `00be2da8` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be2dac"></a> `00be2dac` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2db0"></a> `00be2db0` | `9f b2 07 f9` | str xzr,[x20, #0xf60] | `FALL_THROUGH`
<a id="insn-00be2db4"></a> `00be2db4` | `b4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2db8"></a> `00be2db8` | `81 da 47 f9` | ldr x1,[x20, #0xfb0] | `FALL_THROUGH`
<a id="insn-00be2dbc"></a> `00be2dbc` | `21 02 00 b4` | cbz x1,0x00be2e00 | `CONDITIONAL_JUMP`
<a id="insn-00be2dc0"></a> `00be2dc0` | `b5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2dc4"></a> `00be2dc4` | `a8 e2 7e 39` | ldrb w8,[x21, #0xfb8] | `FALL_THROUGH`
<a id="insn-00be2dc8"></a> `00be2dc8` | `c8 00 00 34` | cbz w8,0x00be2de0 | `CONDITIONAL_JUMP`
<a id="insn-00be2dcc"></a> `00be2dcc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2dd0"></a> `00be2dd0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2dd4"></a> `00be2dd4` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00be2dd8"></a> `00be2dd8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2ddc"></a> `00be2ddc` | `bf e2 3e 39` | strb wzr,[x21, #0xfb8] | `FALL_THROUGH`
<a id="insn-00be2de0"></a> `00be2de0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2de4"></a> `00be2de4` | `73 f3 01 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2de8"></a> `00be2de8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2dec"></a> `00be2dec` | `81 da 47 f9` | ldr x1,[x20, #0xfb0] | `FALL_THROUGH`
<a id="insn-00be2df0"></a> `00be2df0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2df4"></a> `00be2df4` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be2df8"></a> `00be2df8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2dfc"></a> `00be2dfc` | `9f da 07 f9` | str xzr,[x20, #0xfb0] | `FALL_THROUGH`
<a id="insn-00be2e00"></a> `00be2e00` | `b4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2e04"></a> `00be2e04` | `81 ee 47 f9` | ldr x1,[x20, #0xfd8] | `FALL_THROUGH`
<a id="insn-00be2e08"></a> `00be2e08` | `21 02 00 b4` | cbz x1,0x00be2e4c | `CONDITIONAL_JUMP`
<a id="insn-00be2e0c"></a> `00be2e0c` | `b5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00be2e10"></a> `00be2e10` | `a8 82 7f 39` | ldrb w8,[x21, #0xfe0] | `FALL_THROUGH`
<a id="insn-00be2e14"></a> `00be2e14` | `c8 00 00 34` | cbz w8,0x00be2e2c | `CONDITIONAL_JUMP`
<a id="insn-00be2e18"></a> `00be2e18` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2e1c"></a> `00be2e1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2e20"></a> `00be2e20` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00be2e24"></a> `00be2e24` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2e28"></a> `00be2e28` | `bf 82 3f 39` | strb wzr,[x21, #0xfe0] | `FALL_THROUGH`
<a id="insn-00be2e2c"></a> `00be2e2c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2e30"></a> `00be2e30` | `60 f3 01 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00be2e34"></a> `00be2e34` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00be2e38"></a> `00be2e38` | `81 ee 47 f9` | ldr x1,[x20, #0xfd8] | `FALL_THROUGH`
<a id="insn-00be2e3c"></a> `00be2e3c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00be2e40"></a> `00be2e40` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00be2e44"></a> `00be2e44` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00be2e48"></a> `00be2e48` | `9f ee 07 f9` | str xzr,[x20, #0xfd8] | `FALL_THROUGH`
<a id="insn-00be2e4c"></a> `00be2e4c` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00be2e50"></a> `00be2e50` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00be2e54"></a> `00be2e54` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00be2e58"></a> `00be2e58` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2cbc`](#insn-00be2cbc) 範囲 `[['00be2cbc', '00be2cdb']]`
  - `CONDITIONAL_JUMP` [`00be2cd8`](#insn-00be2cd8) → [`00be2d1c`](#insn-00be2d1c)
  - `FALL_THROUGH` [`00be2cd8`](#insn-00be2cd8) → [`00be2cdc`](#insn-00be2cdc)
- ブロック [`00be2cdc`](#insn-00be2cdc) 範囲 `[['00be2cdc', '00be2ce7']]`
  - `CONDITIONAL_JUMP` [`00be2ce4`](#insn-00be2ce4) → [`00be2cfc`](#insn-00be2cfc)
  - `FALL_THROUGH` [`00be2ce4`](#insn-00be2ce4) → [`00be2ce8`](#insn-00be2ce8)
- ブロック [`00be2ce8`](#insn-00be2ce8) 範囲 `[['00be2ce8', '00be2cfb']]`
  - `FALL_THROUGH` [`00be2cf8`](#insn-00be2cf8) → [`00be2cfc`](#insn-00be2cfc)
- ブロック [`00be2cfc`](#insn-00be2cfc) 範囲 `[['00be2cfc', '00be2d1b']]`
  - `FALL_THROUGH` [`00be2d18`](#insn-00be2d18) → [`00be2d1c`](#insn-00be2d1c)
- ブロック [`00be2d1c`](#insn-00be2d1c) 範囲 `[['00be2d1c', '00be2d27']]`
  - `CONDITIONAL_JUMP` [`00be2d24`](#insn-00be2d24) → [`00be2d68`](#insn-00be2d68)
  - `FALL_THROUGH` [`00be2d24`](#insn-00be2d24) → [`00be2d28`](#insn-00be2d28)
- ブロック [`00be2d28`](#insn-00be2d28) 範囲 `[['00be2d28', '00be2d33']]`
  - `CONDITIONAL_JUMP` [`00be2d30`](#insn-00be2d30) → [`00be2d48`](#insn-00be2d48)
  - `FALL_THROUGH` [`00be2d30`](#insn-00be2d30) → [`00be2d34`](#insn-00be2d34)
- ブロック [`00be2d34`](#insn-00be2d34) 範囲 `[['00be2d34', '00be2d47']]`
  - `FALL_THROUGH` [`00be2d44`](#insn-00be2d44) → [`00be2d48`](#insn-00be2d48)
- ブロック [`00be2d48`](#insn-00be2d48) 範囲 `[['00be2d48', '00be2d67']]`
  - `FALL_THROUGH` [`00be2d64`](#insn-00be2d64) → [`00be2d68`](#insn-00be2d68)
- ブロック [`00be2d68`](#insn-00be2d68) 範囲 `[['00be2d68', '00be2d73']]`
  - `CONDITIONAL_JUMP` [`00be2d70`](#insn-00be2d70) → [`00be2db4`](#insn-00be2db4)
  - `FALL_THROUGH` [`00be2d70`](#insn-00be2d70) → [`00be2d74`](#insn-00be2d74)
- ブロック [`00be2d74`](#insn-00be2d74) 範囲 `[['00be2d74', '00be2d7f']]`
  - `CONDITIONAL_JUMP` [`00be2d7c`](#insn-00be2d7c) → [`00be2d94`](#insn-00be2d94)
  - `FALL_THROUGH` [`00be2d7c`](#insn-00be2d7c) → [`00be2d80`](#insn-00be2d80)
- ブロック [`00be2d80`](#insn-00be2d80) 範囲 `[['00be2d80', '00be2d93']]`
  - `FALL_THROUGH` [`00be2d90`](#insn-00be2d90) → [`00be2d94`](#insn-00be2d94)
- ブロック [`00be2d94`](#insn-00be2d94) 範囲 `[['00be2d94', '00be2db3']]`
  - `FALL_THROUGH` [`00be2db0`](#insn-00be2db0) → [`00be2db4`](#insn-00be2db4)
- ブロック [`00be2db4`](#insn-00be2db4) 範囲 `[['00be2db4', '00be2dbf']]`
  - `CONDITIONAL_JUMP` [`00be2dbc`](#insn-00be2dbc) → [`00be2e00`](#insn-00be2e00)
  - `FALL_THROUGH` [`00be2dbc`](#insn-00be2dbc) → [`00be2dc0`](#insn-00be2dc0)
- ブロック [`00be2dc0`](#insn-00be2dc0) 範囲 `[['00be2dc0', '00be2dcb']]`
  - `CONDITIONAL_JUMP` [`00be2dc8`](#insn-00be2dc8) → [`00be2de0`](#insn-00be2de0)
  - `FALL_THROUGH` [`00be2dc8`](#insn-00be2dc8) → [`00be2dcc`](#insn-00be2dcc)
- ブロック [`00be2dcc`](#insn-00be2dcc) 範囲 `[['00be2dcc', '00be2ddf']]`
  - `FALL_THROUGH` [`00be2ddc`](#insn-00be2ddc) → [`00be2de0`](#insn-00be2de0)
- ブロック [`00be2de0`](#insn-00be2de0) 範囲 `[['00be2de0', '00be2dff']]`
  - `FALL_THROUGH` [`00be2dfc`](#insn-00be2dfc) → [`00be2e00`](#insn-00be2e00)
- ブロック [`00be2e00`](#insn-00be2e00) 範囲 `[['00be2e00', '00be2e0b']]`
  - `CONDITIONAL_JUMP` [`00be2e08`](#insn-00be2e08) → [`00be2e4c`](#insn-00be2e4c)
  - `FALL_THROUGH` [`00be2e08`](#insn-00be2e08) → [`00be2e0c`](#insn-00be2e0c)
- ブロック [`00be2e0c`](#insn-00be2e0c) 範囲 `[['00be2e0c', '00be2e17']]`
  - `CONDITIONAL_JUMP` [`00be2e14`](#insn-00be2e14) → [`00be2e2c`](#insn-00be2e2c)
  - `FALL_THROUGH` [`00be2e14`](#insn-00be2e14) → [`00be2e18`](#insn-00be2e18)
- ブロック [`00be2e18`](#insn-00be2e18) 範囲 `[['00be2e18', '00be2e2b']]`
  - `FALL_THROUGH` [`00be2e28`](#insn-00be2e28) → [`00be2e2c`](#insn-00be2e2c)
- ブロック [`00be2e2c`](#insn-00be2e2c) 範囲 `[['00be2e2c', '00be2e4b']]`
  - `FALL_THROUGH` [`00be2e48`](#insn-00be2e48) → [`00be2e4c`](#insn-00be2e4c)
- ブロック [`00be2e4c`](#insn-00be2e4c) 範囲 `[['00be2e4c', '00be2e5b']]`

## 命令位置別の参照

- [`00be2cbc`](#insn-00be2cbc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2cc0`](#insn-00be2cc0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2cc4`](#insn-00be2cc4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2cd0`](#insn-00be2cd0) → `01156eb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2cd8`](#insn-00be2cd8) → [`00be2d1c`](#insn-00be2d1c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2ce0`](#insn-00be2ce0) → `01156eb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2ce4`](#insn-00be2ce4) → [`00be2cfc`](#insn-00be2cfc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2cf8`](#insn-00be2cf8) → `01156eb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2d00`](#insn-00be2d00) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00be2d08`](#insn-00be2d08) → `01156eb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d18`](#insn-00be2d18) → `01156eb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d20`](#insn-00be2d20) → `01156ed0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d24`](#insn-00be2d24) → [`00be2d68`](#insn-00be2d68) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2d2c`](#insn-00be2d2c) → `01156ed8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2d30`](#insn-00be2d30) → [`00be2d48`](#insn-00be2d48) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2d44`](#insn-00be2d44) → `01156ed8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2d4c`](#insn-00be2d4c) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00be2d54`](#insn-00be2d54) → `01156ed0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d64`](#insn-00be2d64) → `01156ed0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d6c`](#insn-00be2d6c) → `01156f60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2d70`](#insn-00be2d70) → [`00be2db4`](#insn-00be2db4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2d78`](#insn-00be2d78) → `01156f68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2d7c`](#insn-00be2d7c) → [`00be2d94`](#insn-00be2d94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2d90`](#insn-00be2d90) → `01156f68`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2d98`](#insn-00be2d98) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00be2da0`](#insn-00be2da0) → `01156f60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2db0`](#insn-00be2db0) → `01156f60`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2db8`](#insn-00be2db8) → `01156fb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2dbc`](#insn-00be2dbc) → [`00be2e00`](#insn-00be2e00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2dc4`](#insn-00be2dc4) → `01156fb8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2dc8`](#insn-00be2dc8) → [`00be2de0`](#insn-00be2de0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2ddc`](#insn-00be2ddc) → `01156fb8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2de4`](#insn-00be2de4) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00be2dec`](#insn-00be2dec) → `01156fb0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2dfc`](#insn-00be2dfc) → `01156fb0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2e04`](#insn-00be2e04) → `01156fd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2e08`](#insn-00be2e08) → [`00be2e4c`](#insn-00be2e4c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2e10`](#insn-00be2e10) → `01156fe0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2e14`](#insn-00be2e14) → [`00be2e2c`](#insn-00be2e2c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2e28`](#insn-00be2e28) → `01156fe0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00be2e30`](#insn-00be2e30) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00be2e38`](#insn-00be2e38) → `01156fd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2e48`](#insn-00be2e48) → `01156fd8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00be2e4c`](#insn-00be2e4c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00be2e50`](#insn-00be2e50) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2cbc`](#insn-00be2cbc)

~~~json
{
  "source": "00be2cbc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2cc0`](#insn-00be2cc0)

~~~json
{
  "source": "00be2cc0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2cc4`](#insn-00be2cc4)

~~~json
{
  "source": "00be2cc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2cd0`](#insn-00be2cd0)

~~~json
{
  "source": "00be2cd0",
  "target": "01156eb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156eb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2cd8`](#insn-00be2cd8)

~~~json
{
  "source": "00be2cd8",
  "target": "00be2d1c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2ce0`](#insn-00be2ce0)

~~~json
{
  "source": "00be2ce0",
  "target": "01156eb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156eb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2ce4`](#insn-00be2ce4)

~~~json
{
  "source": "00be2ce4",
  "target": "00be2cfc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2cf8`](#insn-00be2cf8)

~~~json
{
  "source": "00be2cf8",
  "target": "01156eb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156eb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d00`](#insn-00be2d00)

~~~json
{
  "source": "00be2d00",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2d08`](#insn-00be2d08)

~~~json
{
  "source": "00be2d08",
  "target": "01156eb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156eb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d18`](#insn-00be2d18)

~~~json
{
  "source": "00be2d18",
  "target": "01156eb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156eb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d20`](#insn-00be2d20)

~~~json
{
  "source": "00be2d20",
  "target": "01156ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d24`](#insn-00be2d24)

~~~json
{
  "source": "00be2d24",
  "target": "00be2d68",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2d2c`](#insn-00be2d2c)

~~~json
{
  "source": "00be2d2c",
  "target": "01156ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ed8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d30`](#insn-00be2d30)

~~~json
{
  "source": "00be2d30",
  "target": "00be2d48",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2d44`](#insn-00be2d44)

~~~json
{
  "source": "00be2d44",
  "target": "01156ed8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ed8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d4c`](#insn-00be2d4c)

~~~json
{
  "source": "00be2d4c",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2d54`](#insn-00be2d54)

~~~json
{
  "source": "00be2d54",
  "target": "01156ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d64`](#insn-00be2d64)

~~~json
{
  "source": "00be2d64",
  "target": "01156ed0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ed0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d6c`](#insn-00be2d6c)

~~~json
{
  "source": "00be2d6c",
  "target": "01156f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d70`](#insn-00be2d70)

~~~json
{
  "source": "00be2d70",
  "target": "00be2db4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2d78`](#insn-00be2d78)

~~~json
{
  "source": "00be2d78",
  "target": "01156f68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f68",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d7c`](#insn-00be2d7c)

~~~json
{
  "source": "00be2d7c",
  "target": "00be2d94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2d90`](#insn-00be2d90)

~~~json
{
  "source": "00be2d90",
  "target": "01156f68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f68",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2d98`](#insn-00be2d98)

~~~json
{
  "source": "00be2d98",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2da0`](#insn-00be2da0)

~~~json
{
  "source": "00be2da0",
  "target": "01156f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2db0`](#insn-00be2db0)

~~~json
{
  "source": "00be2db0",
  "target": "01156f60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156f60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2db8`](#insn-00be2db8)

~~~json
{
  "source": "00be2db8",
  "target": "01156fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2dbc`](#insn-00be2dbc)

~~~json
{
  "source": "00be2dbc",
  "target": "00be2e00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2dc4`](#insn-00be2dc4)

~~~json
{
  "source": "00be2dc4",
  "target": "01156fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2dc8`](#insn-00be2dc8)

~~~json
{
  "source": "00be2dc8",
  "target": "00be2de0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2ddc`](#insn-00be2ddc)

~~~json
{
  "source": "00be2ddc",
  "target": "01156fb8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fb8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2de4`](#insn-00be2de4)

~~~json
{
  "source": "00be2de4",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2dec`](#insn-00be2dec)

~~~json
{
  "source": "00be2dec",
  "target": "01156fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2dfc`](#insn-00be2dfc)

~~~json
{
  "source": "00be2dfc",
  "target": "01156fb0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fb0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e04`](#insn-00be2e04)

~~~json
{
  "source": "00be2e04",
  "target": "01156fd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e08`](#insn-00be2e08)

~~~json
{
  "source": "00be2e08",
  "target": "00be2e4c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2e10`](#insn-00be2e10)

~~~json
{
  "source": "00be2e10",
  "target": "01156fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fe0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e14`](#insn-00be2e14)

~~~json
{
  "source": "00be2e14",
  "target": "00be2e2c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2e28`](#insn-00be2e28)

~~~json
{
  "source": "00be2e28",
  "target": "01156fe0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fe0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e30`](#insn-00be2e30)

~~~json
{
  "source": "00be2e30",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00be2e38`](#insn-00be2e38)

~~~json
{
  "source": "00be2e38",
  "target": "01156fd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e48`](#insn-00be2e48)

~~~json
{
  "source": "00be2e48",
  "target": "01156fd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156fd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00be2e4c`](#insn-00be2e4c)

~~~json
{
  "source": "00be2e4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00be2e50`](#insn-00be2e50)

~~~json
{
  "source": "00be2e50",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

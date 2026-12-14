# 00bd1eac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bce570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0074.md#compare-5cecf0d94042e5a260f76bc0c6acd781)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd1eac",
  "name": "_ZN8firebase4auth18ReleaseAuthClassesEP7_JNIEnv",
  "size": 340,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f546d5ad8b3e0d0571047e21edef98c256a8f878ebe0deea559926c195762343",
  "source_text_sha256": "f546d5ad8b3e0d0571047e21edef98c256a8f878ebe0deea559926c195762343",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd1eac",
        "00bd1fff"
      ]
    ],
    "bytes_sha256": "62049b60770112a615eb79f915cb67f7e16056ac60670ba32ee110a219bb9699",
    "instruction_count": 85,
    "instruction_bytes": 340,
    "body_bytes": 340,
    "indirect": 8,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [00c628b0](../00c62/00c628b0.md)

## 呼び出し先

- [00c5fbb0](../00c5f/00c5fbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1455 bytes

~~~c

void _ZN8firebase4auth18ReleaseAuthClassesEP7_JNIEnv(long *param_1)

{
  if (DAT_011568d8 != 0) {
    if (DAT_011568e0 != '\0') {
                    /* try { // try from 00bd1ed8 to 00cd1f5f has its CatchHandler @ 00bd2ed4 */
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_011568e0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_011568d8);
    DAT_011568d8 = 0;
  }
  if (DAT_01156980 != 0) {
    if (DAT_01156988 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_01156988 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_01156980);
    DAT_01156980 = 0;
  }
                    /* try { // try from 00bd1f60 to 00cd2067 has its CatchHandler @ 00bd0c18 */
  if (DAT_011569a0 != 0) {
    if (DAT_011569a8 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_011569a8 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_011569a0);
    DAT_011569a0 = 0;
  }
  if (DAT_011569c8 != 0) {
    if (DAT_011569d0 != '\0') {
      (**(code **)(*param_1 + 0x6c0))(param_1);
      DAT_011569d0 = '\0';
    }
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    (**(code **)(*param_1 + 0xb0))(param_1,DAT_011569c8);
    DAT_011569c8 = 0;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd1eac"></a> `00bd1eac` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bd1eb0"></a> `00bd1eb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1eb4"></a> `00bd1eb4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd1eb8"></a> `00bd1eb8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bd1ebc"></a> `00bd1ebc` | `34 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1ec0"></a> `00bd1ec0` | `81 6e 44 f9` | ldr x1,[x20, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bd1ec4"></a> `00bd1ec4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bd1ec8"></a> `00bd1ec8` | `21 02 00 b4` | cbz x1,0x00bd1f0c | `CONDITIONAL_JUMP`
<a id="insn-00bd1ecc"></a> `00bd1ecc` | `35 2c 00 b0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1ed0"></a> `00bd1ed0` | `a8 82 63 39` | ldrb w8,[x21, #0x8e0] | `FALL_THROUGH`
<a id="insn-00bd1ed4"></a> `00bd1ed4` | `c8 00 00 34` | cbz w8,0x00bd1eec | `CONDITIONAL_JUMP`
<a id="insn-00bd1ed8"></a> `00bd1ed8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1edc"></a> `00bd1edc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1ee0"></a> `00bd1ee0` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd1ee4"></a> `00bd1ee4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1ee8"></a> `00bd1ee8` | `bf 82 23 39` | strb wzr,[x21, #0x8e0] | `FALL_THROUGH`
<a id="insn-00bd1eec"></a> `00bd1eec` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1ef0"></a> `00bd1ef0` | `30 37 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1ef4"></a> `00bd1ef4` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1ef8"></a> `00bd1ef8` | `81 6e 44 f9` | ldr x1,[x20, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bd1efc"></a> `00bd1efc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f00"></a> `00bd1f00` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd1f04"></a> `00bd1f04` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1f08"></a> `00bd1f08` | `9f 6e 04 f9` | str xzr,[x20, #0x8d8] | `FALL_THROUGH`
<a id="insn-00bd1f0c"></a> `00bd1f0c` | `34 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1f10"></a> `00bd1f10` | `81 c2 44 f9` | ldr x1,[x20, #0x980] | `FALL_THROUGH`
<a id="insn-00bd1f14"></a> `00bd1f14` | `21 02 00 b4` | cbz x1,0x00bd1f58 | `CONDITIONAL_JUMP`
<a id="insn-00bd1f18"></a> `00bd1f18` | `35 2c 00 b0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1f1c"></a> `00bd1f1c` | `a8 22 66 39` | ldrb w8,[x21, #0x988] | `FALL_THROUGH`
<a id="insn-00bd1f20"></a> `00bd1f20` | `c8 00 00 34` | cbz w8,0x00bd1f38 | `CONDITIONAL_JUMP`
<a id="insn-00bd1f24"></a> `00bd1f24` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1f28"></a> `00bd1f28` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f2c"></a> `00bd1f2c` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd1f30"></a> `00bd1f30` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1f34"></a> `00bd1f34` | `bf 22 26 39` | strb wzr,[x21, #0x988] | `FALL_THROUGH`
<a id="insn-00bd1f38"></a> `00bd1f38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f3c"></a> `00bd1f3c` | `1d 37 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1f40"></a> `00bd1f40` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1f44"></a> `00bd1f44` | `81 c2 44 f9` | ldr x1,[x20, #0x980] | `FALL_THROUGH`
<a id="insn-00bd1f48"></a> `00bd1f48` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f4c"></a> `00bd1f4c` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd1f50"></a> `00bd1f50` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1f54"></a> `00bd1f54` | `9f c2 04 f9` | str xzr,[x20, #0x980] | `FALL_THROUGH`
<a id="insn-00bd1f58"></a> `00bd1f58` | `34 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1f5c"></a> `00bd1f5c` | `81 d2 44 f9` | ldr x1,[x20, #0x9a0] | `FALL_THROUGH`
<a id="insn-00bd1f60"></a> `00bd1f60` | `21 02 00 b4` | cbz x1,0x00bd1fa4 | `CONDITIONAL_JUMP`
<a id="insn-00bd1f64"></a> `00bd1f64` | `35 2c 00 b0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1f68"></a> `00bd1f68` | `a8 a2 66 39` | ldrb w8,[x21, #0x9a8] | `FALL_THROUGH`
<a id="insn-00bd1f6c"></a> `00bd1f6c` | `c8 00 00 34` | cbz w8,0x00bd1f84 | `CONDITIONAL_JUMP`
<a id="insn-00bd1f70"></a> `00bd1f70` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1f74"></a> `00bd1f74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f78"></a> `00bd1f78` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd1f7c"></a> `00bd1f7c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1f80"></a> `00bd1f80` | `bf a2 26 39` | strb wzr,[x21, #0x9a8] | `FALL_THROUGH`
<a id="insn-00bd1f84"></a> `00bd1f84` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f88"></a> `00bd1f88` | `0a 37 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1f8c"></a> `00bd1f8c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1f90"></a> `00bd1f90` | `81 d2 44 f9` | ldr x1,[x20, #0x9a0] | `FALL_THROUGH`
<a id="insn-00bd1f94"></a> `00bd1f94` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1f98"></a> `00bd1f98` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd1f9c"></a> `00bd1f9c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1fa0"></a> `00bd1fa0` | `9f d2 04 f9` | str xzr,[x20, #0x9a0] | `FALL_THROUGH`
<a id="insn-00bd1fa4"></a> `00bd1fa4` | `34 2c 00 b0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1fa8"></a> `00bd1fa8` | `81 e6 44 f9` | ldr x1,[x20, #0x9c8] | `FALL_THROUGH`
<a id="insn-00bd1fac"></a> `00bd1fac` | `21 02 00 b4` | cbz x1,0x00bd1ff0 | `CONDITIONAL_JUMP`
<a id="insn-00bd1fb0"></a> `00bd1fb0` | `35 2c 00 b0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd1fb4"></a> `00bd1fb4` | `a8 42 67 39` | ldrb w8,[x21, #0x9d0] | `FALL_THROUGH`
<a id="insn-00bd1fb8"></a> `00bd1fb8` | `c8 00 00 34` | cbz w8,0x00bd1fd0 | `CONDITIONAL_JUMP`
<a id="insn-00bd1fbc"></a> `00bd1fbc` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1fc0"></a> `00bd1fc0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1fc4"></a> `00bd1fc4` | `08 61 43 f9` | ldr x8,[x8, #0x6c0] | `FALL_THROUGH`
<a id="insn-00bd1fc8"></a> `00bd1fc8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1fcc"></a> `00bd1fcc` | `bf 42 27 39` | strb wzr,[x21, #0x9d0] | `FALL_THROUGH`
<a id="insn-00bd1fd0"></a> `00bd1fd0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1fd4"></a> `00bd1fd4` | `f7 36 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bd1fd8"></a> `00bd1fd8` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bd1fdc"></a> `00bd1fdc` | `81 e6 44 f9` | ldr x1,[x20, #0x9c8] | `FALL_THROUGH`
<a id="insn-00bd1fe0"></a> `00bd1fe0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bd1fe4"></a> `00bd1fe4` | `08 59 40 f9` | ldr x8,[x8, #0xb0] | `FALL_THROUGH`
<a id="insn-00bd1fe8"></a> `00bd1fe8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bd1fec"></a> `00bd1fec` | `9f e6 04 f9` | str xzr,[x20, #0x9c8] | `FALL_THROUGH`
<a id="insn-00bd1ff0"></a> `00bd1ff0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bd1ff4"></a> `00bd1ff4` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd1ff8"></a> `00bd1ff8` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bd1ffc"></a> `00bd1ffc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd1eac`](#insn-00bd1eac) 範囲 `[['00bd1eac', '00bd1ecb']]`
  - `CONDITIONAL_JUMP` [`00bd1ec8`](#insn-00bd1ec8) → [`00bd1f0c`](#insn-00bd1f0c)
  - `FALL_THROUGH` [`00bd1ec8`](#insn-00bd1ec8) → [`00bd1ecc`](#insn-00bd1ecc)
- ブロック [`00bd1ecc`](#insn-00bd1ecc) 範囲 `[['00bd1ecc', '00bd1ed7']]`
  - `CONDITIONAL_JUMP` [`00bd1ed4`](#insn-00bd1ed4) → [`00bd1eec`](#insn-00bd1eec)
  - `FALL_THROUGH` [`00bd1ed4`](#insn-00bd1ed4) → [`00bd1ed8`](#insn-00bd1ed8)
- ブロック [`00bd1ed8`](#insn-00bd1ed8) 範囲 `[['00bd1ed8', '00bd1eeb']]`
  - `FALL_THROUGH` [`00bd1ee8`](#insn-00bd1ee8) → [`00bd1eec`](#insn-00bd1eec)
- ブロック [`00bd1eec`](#insn-00bd1eec) 範囲 `[['00bd1eec', '00bd1f0b']]`
  - `FALL_THROUGH` [`00bd1f08`](#insn-00bd1f08) → [`00bd1f0c`](#insn-00bd1f0c)
- ブロック [`00bd1f0c`](#insn-00bd1f0c) 範囲 `[['00bd1f0c', '00bd1f17']]`
  - `CONDITIONAL_JUMP` [`00bd1f14`](#insn-00bd1f14) → [`00bd1f58`](#insn-00bd1f58)
  - `FALL_THROUGH` [`00bd1f14`](#insn-00bd1f14) → [`00bd1f18`](#insn-00bd1f18)
- ブロック [`00bd1f18`](#insn-00bd1f18) 範囲 `[['00bd1f18', '00bd1f23']]`
  - `CONDITIONAL_JUMP` [`00bd1f20`](#insn-00bd1f20) → [`00bd1f38`](#insn-00bd1f38)
  - `FALL_THROUGH` [`00bd1f20`](#insn-00bd1f20) → [`00bd1f24`](#insn-00bd1f24)
- ブロック [`00bd1f24`](#insn-00bd1f24) 範囲 `[['00bd1f24', '00bd1f37']]`
  - `FALL_THROUGH` [`00bd1f34`](#insn-00bd1f34) → [`00bd1f38`](#insn-00bd1f38)
- ブロック [`00bd1f38`](#insn-00bd1f38) 範囲 `[['00bd1f38', '00bd1f57']]`
  - `FALL_THROUGH` [`00bd1f54`](#insn-00bd1f54) → [`00bd1f58`](#insn-00bd1f58)
- ブロック [`00bd1f58`](#insn-00bd1f58) 範囲 `[['00bd1f58', '00bd1f5f']]`
  - `FALL_THROUGH` [`00bd1f5c`](#insn-00bd1f5c) → [`00bd1f60`](#insn-00bd1f60)
- ブロック [`00bd1f60`](#insn-00bd1f60) 範囲 `[['00bd1f60', '00bd1f63']]`
  - `CONDITIONAL_JUMP` [`00bd1f60`](#insn-00bd1f60) → [`00bd1fa4`](#insn-00bd1fa4)
  - `FALL_THROUGH` [`00bd1f60`](#insn-00bd1f60) → [`00bd1f64`](#insn-00bd1f64)
- ブロック [`00bd1f64`](#insn-00bd1f64) 範囲 `[['00bd1f64', '00bd1f6f']]`
  - `CONDITIONAL_JUMP` [`00bd1f6c`](#insn-00bd1f6c) → [`00bd1f84`](#insn-00bd1f84)
  - `FALL_THROUGH` [`00bd1f6c`](#insn-00bd1f6c) → [`00bd1f70`](#insn-00bd1f70)
- ブロック [`00bd1f70`](#insn-00bd1f70) 範囲 `[['00bd1f70', '00bd1f83']]`
  - `FALL_THROUGH` [`00bd1f80`](#insn-00bd1f80) → [`00bd1f84`](#insn-00bd1f84)
- ブロック [`00bd1f84`](#insn-00bd1f84) 範囲 `[['00bd1f84', '00bd1fa3']]`
  - `FALL_THROUGH` [`00bd1fa0`](#insn-00bd1fa0) → [`00bd1fa4`](#insn-00bd1fa4)
- ブロック [`00bd1fa4`](#insn-00bd1fa4) 範囲 `[['00bd1fa4', '00bd1faf']]`
  - `CONDITIONAL_JUMP` [`00bd1fac`](#insn-00bd1fac) → [`00bd1ff0`](#insn-00bd1ff0)
  - `FALL_THROUGH` [`00bd1fac`](#insn-00bd1fac) → [`00bd1fb0`](#insn-00bd1fb0)
- ブロック [`00bd1fb0`](#insn-00bd1fb0) 範囲 `[['00bd1fb0', '00bd1fbb']]`
  - `CONDITIONAL_JUMP` [`00bd1fb8`](#insn-00bd1fb8) → [`00bd1fd0`](#insn-00bd1fd0)
  - `FALL_THROUGH` [`00bd1fb8`](#insn-00bd1fb8) → [`00bd1fbc`](#insn-00bd1fbc)
- ブロック [`00bd1fbc`](#insn-00bd1fbc) 範囲 `[['00bd1fbc', '00bd1fcf']]`
  - `FALL_THROUGH` [`00bd1fcc`](#insn-00bd1fcc) → [`00bd1fd0`](#insn-00bd1fd0)
- ブロック [`00bd1fd0`](#insn-00bd1fd0) 範囲 `[['00bd1fd0', '00bd1fef']]`
  - `FALL_THROUGH` [`00bd1fec`](#insn-00bd1fec) → [`00bd1ff0`](#insn-00bd1ff0)
- ブロック [`00bd1ff0`](#insn-00bd1ff0) 範囲 `[['00bd1ff0', '00bd1fff']]`

## 命令位置別の参照

- [`00bd1eac`](#insn-00bd1eac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1eb0`](#insn-00bd1eb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1eb4`](#insn-00bd1eb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1ec0`](#insn-00bd1ec0) → `011568d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1ec8`](#insn-00bd1ec8) → [`00bd1f0c`](#insn-00bd1f0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1ed0`](#insn-00bd1ed0) → `011568e0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1ed4`](#insn-00bd1ed4) → [`00bd1eec`](#insn-00bd1eec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1ee8`](#insn-00bd1ee8) → `011568e0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1ef0`](#insn-00bd1ef0) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1ef8`](#insn-00bd1ef8) → `011568d8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f08`](#insn-00bd1f08) → `011568d8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f10`](#insn-00bd1f10) → `01156980`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f14`](#insn-00bd1f14) → [`00bd1f58`](#insn-00bd1f58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f1c`](#insn-00bd1f1c) → `01156988`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1f20`](#insn-00bd1f20) → [`00bd1f38`](#insn-00bd1f38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f34`](#insn-00bd1f34) → `01156988`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1f3c`](#insn-00bd1f3c) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f44`](#insn-00bd1f44) → `01156980`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f54`](#insn-00bd1f54) → `01156980`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f5c`](#insn-00bd1f5c) → `011569a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1f60`](#insn-00bd1f60) → [`00bd1fa4`](#insn-00bd1fa4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f68`](#insn-00bd1f68) → `011569a8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1f6c`](#insn-00bd1f6c) → [`00bd1f84`](#insn-00bd1f84) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f80`](#insn-00bd1f80) → `011569a8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1f88`](#insn-00bd1f88) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1f90`](#insn-00bd1f90) → `011569a0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1fa0`](#insn-00bd1fa0) → `011569a0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1fa8`](#insn-00bd1fa8) → `011569c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1fac`](#insn-00bd1fac) → [`00bd1ff0`](#insn-00bd1ff0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1fb4`](#insn-00bd1fb4) → `011569d0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1fb8`](#insn-00bd1fb8) → [`00bd1fd0`](#insn-00bd1fd0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1fcc`](#insn-00bd1fcc) → `011569d0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bd1fd4`](#insn-00bd1fd4) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bd1fdc`](#insn-00bd1fdc) → `011569c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1fec`](#insn-00bd1fec) → `011569c8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd1ff0`](#insn-00bd1ff0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd1ff4`](#insn-00bd1ff4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd1eac`](#insn-00bd1eac)

~~~json
{
  "source": "00bd1eac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1eb0`](#insn-00bd1eb0)

~~~json
{
  "source": "00bd1eb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1eb4`](#insn-00bd1eb4)

~~~json
{
  "source": "00bd1eb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1ec0`](#insn-00bd1ec0)

~~~json
{
  "source": "00bd1ec0",
  "target": "011568d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1ec8`](#insn-00bd1ec8)

~~~json
{
  "source": "00bd1ec8",
  "target": "00bd1f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1ed0`](#insn-00bd1ed0)

~~~json
{
  "source": "00bd1ed0",
  "target": "011568e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568e0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1ed4`](#insn-00bd1ed4)

~~~json
{
  "source": "00bd1ed4",
  "target": "00bd1eec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1ee8`](#insn-00bd1ee8)

~~~json
{
  "source": "00bd1ee8",
  "target": "011568e0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568e0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1ef0`](#insn-00bd1ef0)

~~~json
{
  "source": "00bd1ef0",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1ef8`](#insn-00bd1ef8)

~~~json
{
  "source": "00bd1ef8",
  "target": "011568d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f08`](#insn-00bd1f08)

~~~json
{
  "source": "00bd1f08",
  "target": "011568d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011568d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f10`](#insn-00bd1f10)

~~~json
{
  "source": "00bd1f10",
  "target": "01156980",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156980",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f14`](#insn-00bd1f14)

~~~json
{
  "source": "00bd1f14",
  "target": "00bd1f58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1f1c`](#insn-00bd1f1c)

~~~json
{
  "source": "00bd1f1c",
  "target": "01156988",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156988",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f20`](#insn-00bd1f20)

~~~json
{
  "source": "00bd1f20",
  "target": "00bd1f38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1f34`](#insn-00bd1f34)

~~~json
{
  "source": "00bd1f34",
  "target": "01156988",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156988",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f3c`](#insn-00bd1f3c)

~~~json
{
  "source": "00bd1f3c",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1f44`](#insn-00bd1f44)

~~~json
{
  "source": "00bd1f44",
  "target": "01156980",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156980",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f54`](#insn-00bd1f54)

~~~json
{
  "source": "00bd1f54",
  "target": "01156980",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156980",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f5c`](#insn-00bd1f5c)

~~~json
{
  "source": "00bd1f5c",
  "target": "011569a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f60`](#insn-00bd1f60)

~~~json
{
  "source": "00bd1f60",
  "target": "00bd1fa4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1f68`](#insn-00bd1f68)

~~~json
{
  "source": "00bd1f68",
  "target": "011569a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569a8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f6c`](#insn-00bd1f6c)

~~~json
{
  "source": "00bd1f6c",
  "target": "00bd1f84",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1f80`](#insn-00bd1f80)

~~~json
{
  "source": "00bd1f80",
  "target": "011569a8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569a8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1f88`](#insn-00bd1f88)

~~~json
{
  "source": "00bd1f88",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1f90`](#insn-00bd1f90)

~~~json
{
  "source": "00bd1f90",
  "target": "011569a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fa0`](#insn-00bd1fa0)

~~~json
{
  "source": "00bd1fa0",
  "target": "011569a0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569a0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fa8`](#insn-00bd1fa8)

~~~json
{
  "source": "00bd1fa8",
  "target": "011569c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fac`](#insn-00bd1fac)

~~~json
{
  "source": "00bd1fac",
  "target": "00bd1ff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1fb4`](#insn-00bd1fb4)

~~~json
{
  "source": "00bd1fb4",
  "target": "011569d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569d0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fb8`](#insn-00bd1fb8)

~~~json
{
  "source": "00bd1fb8",
  "target": "00bd1fd0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1fcc`](#insn-00bd1fcc)

~~~json
{
  "source": "00bd1fcc",
  "target": "011569d0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569d0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fd4`](#insn-00bd1fd4)

~~~json
{
  "source": "00bd1fd4",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd1fdc`](#insn-00bd1fdc)

~~~json
{
  "source": "00bd1fdc",
  "target": "011569c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1fec`](#insn-00bd1fec)

~~~json
{
  "source": "00bd1fec",
  "target": "011569c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011569c8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd1ff0`](#insn-00bd1ff0)

~~~json
{
  "source": "00bd1ff0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd1ff4`](#insn-00bd1ff4)

~~~json
{
  "source": "00bd1ff4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

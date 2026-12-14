# 00bf0efc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0140.md#review-14dc7c0789c06e15ef66e165937c910d)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf0efc",
  "name": "FUN_00bf0efc",
  "size": 296,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1e98659b5417716a7a2d0b57426e0f3f0a05a4e069594587d4b2620c7c03536c",
  "source_text_sha256": "1e98659b5417716a7a2d0b57426e0f3f0a05a4e069594587d4b2620c7c03536c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf0efc",
        "00bf1023"
      ]
    ],
    "bytes_sha256": "54ceae893e1f992d6b8a29e0deb252a10562ceafadb0e91e8fa56f29a378983e",
    "instruction_count": 74,
    "instruction_bytes": 296,
    "body_bytes": 296,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00bea100](../00bea/00bea100.md)
- [00bf0c5c](../00bf0/00bf0c5c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1746 bytes

~~~c

void FUN_00bf0efc(uint *param_1,uint *param_2,uint *param_3,uint *param_4,uint *param_5)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  
  uVar1 = *param_2;
  uVar2 = *param_1;
  uVar3 = *param_3;
  if (uVar1 < uVar2) {
    if (uVar3 < uVar1) {
      *param_1 = uVar3;
    }
    else {
      *param_1 = uVar1;
      *param_2 = uVar2;
      uVar3 = *param_3;
      if (uVar2 <= uVar3) goto LAB_00bf0f7c;
      *param_2 = uVar3;
    }
    *param_3 = uVar2;
    uVar3 = uVar2;
  }
  else if (uVar3 < uVar1) {
    *param_2 = uVar3;
    *param_3 = uVar1;
    uVar2 = *param_1;
    uVar3 = uVar1;
    if (*param_2 < uVar2) {
      *param_1 = *param_2;
      *param_2 = uVar2;
      uVar3 = *param_3;
    }
  }
LAB_00bf0f7c:
  if (*param_4 < uVar3) {
    *param_3 = *param_4;
    *param_4 = uVar3;
    uVar1 = *param_2;
                    /* try { // try from 00bf0f9c to 00cf16e3 has its CatchHandler @ 00bf0f9c
                       catch() { ... } // from try @ 00bf0f9c with catch @ 00bf0f9c
                       catch() { ... } // from try @ 00bf1740 with catch @ 00bf0f9c */
    if (*param_3 < uVar1) {
      *param_2 = *param_3;
      *param_3 = uVar1;
      uVar1 = *param_1;
      if (*param_2 < uVar1) {
        *param_1 = *param_2;
        *param_2 = uVar1;
      }
    }
  }
  uVar1 = *param_4;
  if (*param_5 < uVar1) {
    *param_4 = *param_5;
    *param_5 = uVar1;
    uVar1 = *param_3;
    if (*param_4 < uVar1) {
      *param_3 = *param_4;
      *param_4 = uVar1;
      uVar1 = *param_2;
      if (*param_3 < uVar1) {
        *param_2 = *param_3;
        *param_3 = uVar1;
        uVar1 = *param_1;
        if (*param_2 < uVar1) {
          *param_1 = *param_2;
          *param_2 = uVar1;
        }
      }
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf0efc"></a> `00bf0efc` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00bf0f00"></a> `00bf0f00` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f04"></a> `00bf0f04` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0f08"></a> `00bf0f08` | `4a 00 40 b9` | ldr w10,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f0c"></a> `00bf0f0c` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0f10"></a> `00bf0f10` | `a2 00 00 54` | b.cs 0x00bf0f24 | `CONDITIONAL_JUMP`
<a id="insn-00bf0f14"></a> `00bf0f14` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00bf0f18"></a> `00bf0f18` | `e2 01 00 54` | b.cs 0x00bf0f54 | `CONDITIONAL_JUMP`
<a id="insn-00bf0f1c"></a> `00bf0f1c` | `0a 00 00 b9` | str w10,[x0] | `FALL_THROUGH`
<a id="insn-00bf0f20"></a> `00bf0f20` | `13 00 00 14` | b 0x00bf0f6c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0f24"></a> `00bf0f24` | `5f 01 08 6b` | cmp w10,w8 | `FALL_THROUGH`
<a id="insn-00bf0f28"></a> `00bf0f28` | `82 02 00 54` | b.cs 0x00bf0f78 | `CONDITIONAL_JUMP`
<a id="insn-00bf0f2c"></a> `00bf0f2c` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f30"></a> `00bf0f30` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f34"></a> `00bf0f34` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f38"></a> `00bf0f38` | `0a 00 40 b9` | ldr w10,[x0] | `FALL_THROUGH`
<a id="insn-00bf0f3c"></a> `00bf0f3c` | `3f 01 0a 6b` | cmp w9,w10 | `FALL_THROUGH`
<a id="insn-00bf0f40"></a> `00bf0f40` | `e2 01 00 54` | b.cs 0x00bf0f7c | `CONDITIONAL_JUMP`
<a id="insn-00bf0f44"></a> `00bf0f44` | `09 00 00 b9` | str w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0f48"></a> `00bf0f48` | `2a 00 00 b9` | str w10,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f4c"></a> `00bf0f4c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f50"></a> `00bf0f50` | `0b 00 00 14` | b 0x00bf0f7c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0f54"></a> `00bf0f54` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bf0f58"></a> `00bf0f58` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f5c"></a> `00bf0f5c` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f60"></a> `00bf0f60` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0f64"></a> `00bf0f64` | `c2 00 00 54` | b.cs 0x00bf0f7c | `CONDITIONAL_JUMP`
<a id="insn-00bf0f68"></a> `00bf0f68` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f6c"></a> `00bf0f6c` | `e8 03 09 2a` | mov w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0f70"></a> `00bf0f70` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f74"></a> `00bf0f74` | `02 00 00 14` | b 0x00bf0f7c | `UNCONDITIONAL_JUMP`
<a id="insn-00bf0f78"></a> `00bf0f78` | `e8 03 0a 2a` | mov w8,w10 | `FALL_THROUGH`
<a id="insn-00bf0f7c"></a> `00bf0f7c` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00bf0f80"></a> `00bf0f80` | `3f 01 08 6b` | cmp w9,w8 | `FALL_THROUGH`
<a id="insn-00bf0f84"></a> `00bf0f84` | `e2 01 00 54` | b.cs 0x00bf0fc0 | `CONDITIONAL_JUMP`
<a id="insn-00bf0f88"></a> `00bf0f88` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f8c"></a> `00bf0f8c` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00bf0f90"></a> `00bf0f90` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0f94"></a> `00bf0f94` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf0f98"></a> `00bf0f98` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0f9c"></a> `00bf0f9c` | `22 01 00 54` | b.cs 0x00bf0fc0 | `CONDITIONAL_JUMP`
<a id="insn-00bf0fa0"></a> `00bf0fa0` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf0fa4"></a> `00bf0fa4` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bf0fa8"></a> `00bf0fa8` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf0fac"></a> `00bf0fac` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf0fb0"></a> `00bf0fb0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0fb4"></a> `00bf0fb4` | `62 00 00 54` | b.cs 0x00bf0fc0 | `CONDITIONAL_JUMP`
<a id="insn-00bf0fb8"></a> `00bf0fb8` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bf0fbc"></a> `00bf0fbc` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf0fc0"></a> `00bf0fc0` | `88 00 40 b9` | ldr w8,[x4] | `FALL_THROUGH`
<a id="insn-00bf0fc4"></a> `00bf0fc4` | `69 00 40 b9` | ldr w9,[x3] | `FALL_THROUGH`
<a id="insn-00bf0fc8"></a> `00bf0fc8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0fcc"></a> `00bf0fcc` | `a2 02 00 54` | b.cs 0x00bf1020 | `CONDITIONAL_JUMP`
<a id="insn-00bf0fd0"></a> `00bf0fd0` | `68 00 00 b9` | str w8,[x3] | `FALL_THROUGH`
<a id="insn-00bf0fd4"></a> `00bf0fd4` | `89 00 00 b9` | str w9,[x4] | `FALL_THROUGH`
<a id="insn-00bf0fd8"></a> `00bf0fd8` | `68 00 40 b9` | ldr w8,[x3] | `FALL_THROUGH`
<a id="insn-00bf0fdc"></a> `00bf0fdc` | `49 00 40 b9` | ldr w9,[x2] | `FALL_THROUGH`
<a id="insn-00bf0fe0"></a> `00bf0fe0` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0fe4"></a> `00bf0fe4` | `e2 01 00 54` | b.cs 0x00bf1020 | `CONDITIONAL_JUMP`
<a id="insn-00bf0fe8"></a> `00bf0fe8` | `48 00 00 b9` | str w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0fec"></a> `00bf0fec` | `69 00 00 b9` | str w9,[x3] | `FALL_THROUGH`
<a id="insn-00bf0ff0"></a> `00bf0ff0` | `48 00 40 b9` | ldr w8,[x2] | `FALL_THROUGH`
<a id="insn-00bf0ff4"></a> `00bf0ff4` | `29 00 40 b9` | ldr w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf0ff8"></a> `00bf0ff8` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf0ffc"></a> `00bf0ffc` | `22 01 00 54` | b.cs 0x00bf1020 | `CONDITIONAL_JUMP`
<a id="insn-00bf1000"></a> `00bf1000` | `28 00 00 b9` | str w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf1004"></a> `00bf1004` | `49 00 00 b9` | str w9,[x2] | `FALL_THROUGH`
<a id="insn-00bf1008"></a> `00bf1008` | `28 00 40 b9` | ldr w8,[x1] | `FALL_THROUGH`
<a id="insn-00bf100c"></a> `00bf100c` | `09 00 40 b9` | ldr w9,[x0] | `FALL_THROUGH`
<a id="insn-00bf1010"></a> `00bf1010` | `1f 01 09 6b` | cmp w8,w9 | `FALL_THROUGH`
<a id="insn-00bf1014"></a> `00bf1014` | `62 00 00 54` | b.cs 0x00bf1020 | `CONDITIONAL_JUMP`
<a id="insn-00bf1018"></a> `00bf1018` | `08 00 00 b9` | str w8,[x0] | `FALL_THROUGH`
<a id="insn-00bf101c"></a> `00bf101c` | `29 00 00 b9` | str w9,[x1] | `FALL_THROUGH`
<a id="insn-00bf1020"></a> `00bf1020` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf0efc`](#insn-00bf0efc) 範囲 `[['00bf0efc', '00bf0f13']]`
  - `CONDITIONAL_JUMP` [`00bf0f10`](#insn-00bf0f10) → [`00bf0f24`](#insn-00bf0f24)
  - `FALL_THROUGH` [`00bf0f10`](#insn-00bf0f10) → [`00bf0f14`](#insn-00bf0f14)
- ブロック [`00bf0f14`](#insn-00bf0f14) 範囲 `[['00bf0f14', '00bf0f1b']]`
  - `CONDITIONAL_JUMP` [`00bf0f18`](#insn-00bf0f18) → [`00bf0f54`](#insn-00bf0f54)
  - `FALL_THROUGH` [`00bf0f18`](#insn-00bf0f18) → [`00bf0f1c`](#insn-00bf0f1c)
- ブロック [`00bf0f1c`](#insn-00bf0f1c) 範囲 `[['00bf0f1c', '00bf0f23']]`
  - `UNCONDITIONAL_JUMP` [`00bf0f20`](#insn-00bf0f20) → [`00bf0f6c`](#insn-00bf0f6c)
- ブロック [`00bf0f24`](#insn-00bf0f24) 範囲 `[['00bf0f24', '00bf0f2b']]`
  - `CONDITIONAL_JUMP` [`00bf0f28`](#insn-00bf0f28) → [`00bf0f78`](#insn-00bf0f78)
  - `FALL_THROUGH` [`00bf0f28`](#insn-00bf0f28) → [`00bf0f2c`](#insn-00bf0f2c)
- ブロック [`00bf0f2c`](#insn-00bf0f2c) 範囲 `[['00bf0f2c', '00bf0f43']]`
  - `CONDITIONAL_JUMP` [`00bf0f40`](#insn-00bf0f40) → [`00bf0f7c`](#insn-00bf0f7c)
  - `FALL_THROUGH` [`00bf0f40`](#insn-00bf0f40) → [`00bf0f44`](#insn-00bf0f44)
- ブロック [`00bf0f44`](#insn-00bf0f44) 範囲 `[['00bf0f44', '00bf0f53']]`
  - `UNCONDITIONAL_JUMP` [`00bf0f50`](#insn-00bf0f50) → [`00bf0f7c`](#insn-00bf0f7c)
- ブロック [`00bf0f54`](#insn-00bf0f54) 範囲 `[['00bf0f54', '00bf0f67']]`
  - `CONDITIONAL_JUMP` [`00bf0f64`](#insn-00bf0f64) → [`00bf0f7c`](#insn-00bf0f7c)
  - `FALL_THROUGH` [`00bf0f64`](#insn-00bf0f64) → [`00bf0f68`](#insn-00bf0f68)
- ブロック [`00bf0f68`](#insn-00bf0f68) 範囲 `[['00bf0f68', '00bf0f6b']]`
  - `FALL_THROUGH` [`00bf0f68`](#insn-00bf0f68) → [`00bf0f6c`](#insn-00bf0f6c)
- ブロック [`00bf0f6c`](#insn-00bf0f6c) 範囲 `[['00bf0f6c', '00bf0f77']]`
  - `UNCONDITIONAL_JUMP` [`00bf0f74`](#insn-00bf0f74) → [`00bf0f7c`](#insn-00bf0f7c)
- ブロック [`00bf0f78`](#insn-00bf0f78) 範囲 `[['00bf0f78', '00bf0f7b']]`
  - `FALL_THROUGH` [`00bf0f78`](#insn-00bf0f78) → [`00bf0f7c`](#insn-00bf0f7c)
- ブロック [`00bf0f7c`](#insn-00bf0f7c) 範囲 `[['00bf0f7c', '00bf0f87']]`
  - `CONDITIONAL_JUMP` [`00bf0f84`](#insn-00bf0f84) → [`00bf0fc0`](#insn-00bf0fc0)
  - `FALL_THROUGH` [`00bf0f84`](#insn-00bf0f84) → [`00bf0f88`](#insn-00bf0f88)
- ブロック [`00bf0f88`](#insn-00bf0f88) 範囲 `[['00bf0f88', '00bf0f9b']]`
  - `FALL_THROUGH` [`00bf0f98`](#insn-00bf0f98) → [`00bf0f9c`](#insn-00bf0f9c)
- ブロック [`00bf0f9c`](#insn-00bf0f9c) 範囲 `[['00bf0f9c', '00bf0f9f']]`
  - `CONDITIONAL_JUMP` [`00bf0f9c`](#insn-00bf0f9c) → [`00bf0fc0`](#insn-00bf0fc0)
  - `FALL_THROUGH` [`00bf0f9c`](#insn-00bf0f9c) → [`00bf0fa0`](#insn-00bf0fa0)
- ブロック [`00bf0fa0`](#insn-00bf0fa0) 範囲 `[['00bf0fa0', '00bf0fb7']]`
  - `CONDITIONAL_JUMP` [`00bf0fb4`](#insn-00bf0fb4) → [`00bf0fc0`](#insn-00bf0fc0)
  - `FALL_THROUGH` [`00bf0fb4`](#insn-00bf0fb4) → [`00bf0fb8`](#insn-00bf0fb8)
- ブロック [`00bf0fb8`](#insn-00bf0fb8) 範囲 `[['00bf0fb8', '00bf0fbf']]`
  - `FALL_THROUGH` [`00bf0fbc`](#insn-00bf0fbc) → [`00bf0fc0`](#insn-00bf0fc0)
- ブロック [`00bf0fc0`](#insn-00bf0fc0) 範囲 `[['00bf0fc0', '00bf0fcf']]`
  - `CONDITIONAL_JUMP` [`00bf0fcc`](#insn-00bf0fcc) → [`00bf1020`](#insn-00bf1020)
  - `FALL_THROUGH` [`00bf0fcc`](#insn-00bf0fcc) → [`00bf0fd0`](#insn-00bf0fd0)
- ブロック [`00bf0fd0`](#insn-00bf0fd0) 範囲 `[['00bf0fd0', '00bf0fe7']]`
  - `CONDITIONAL_JUMP` [`00bf0fe4`](#insn-00bf0fe4) → [`00bf1020`](#insn-00bf1020)
  - `FALL_THROUGH` [`00bf0fe4`](#insn-00bf0fe4) → [`00bf0fe8`](#insn-00bf0fe8)
- ブロック [`00bf0fe8`](#insn-00bf0fe8) 範囲 `[['00bf0fe8', '00bf0fff']]`
  - `CONDITIONAL_JUMP` [`00bf0ffc`](#insn-00bf0ffc) → [`00bf1020`](#insn-00bf1020)
  - `FALL_THROUGH` [`00bf0ffc`](#insn-00bf0ffc) → [`00bf1000`](#insn-00bf1000)
- ブロック [`00bf1000`](#insn-00bf1000) 範囲 `[['00bf1000', '00bf1017']]`
  - `CONDITIONAL_JUMP` [`00bf1014`](#insn-00bf1014) → [`00bf1020`](#insn-00bf1020)
  - `FALL_THROUGH` [`00bf1014`](#insn-00bf1014) → [`00bf1018`](#insn-00bf1018)
- ブロック [`00bf1018`](#insn-00bf1018) 範囲 `[['00bf1018', '00bf101f']]`
  - `FALL_THROUGH` [`00bf101c`](#insn-00bf101c) → [`00bf1020`](#insn-00bf1020)
- ブロック [`00bf1020`](#insn-00bf1020) 範囲 `[['00bf1020', '00bf1023']]`

## 命令位置別の参照

- [`00bf0f10`](#insn-00bf0f10) → [`00bf0f24`](#insn-00bf0f24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f18`](#insn-00bf0f18) → [`00bf0f54`](#insn-00bf0f54) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f20`](#insn-00bf0f20) → [`00bf0f6c`](#insn-00bf0f6c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f28`](#insn-00bf0f28) → [`00bf0f78`](#insn-00bf0f78) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f40`](#insn-00bf0f40) → [`00bf0f7c`](#insn-00bf0f7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f50`](#insn-00bf0f50) → [`00bf0f7c`](#insn-00bf0f7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f64`](#insn-00bf0f64) → [`00bf0f7c`](#insn-00bf0f7c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f74`](#insn-00bf0f74) → [`00bf0f7c`](#insn-00bf0f7c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f84`](#insn-00bf0f84) → [`00bf0fc0`](#insn-00bf0fc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0f9c`](#insn-00bf0f9c) → [`00bf0fc0`](#insn-00bf0fc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0fb4`](#insn-00bf0fb4) → [`00bf0fc0`](#insn-00bf0fc0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0fcc`](#insn-00bf0fcc) → [`00bf1020`](#insn-00bf1020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0fe4`](#insn-00bf0fe4) → [`00bf1020`](#insn-00bf1020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf0ffc`](#insn-00bf0ffc) → [`00bf1020`](#insn-00bf1020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf1014`](#insn-00bf1014) → [`00bf1020`](#insn-00bf1020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf0f10`](#insn-00bf0f10)

~~~json
{
  "source": "00bf0f10",
  "target": "00bf0f24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f18`](#insn-00bf0f18)

~~~json
{
  "source": "00bf0f18",
  "target": "00bf0f54",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f20`](#insn-00bf0f20)

~~~json
{
  "source": "00bf0f20",
  "target": "00bf0f6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f28`](#insn-00bf0f28)

~~~json
{
  "source": "00bf0f28",
  "target": "00bf0f78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f40`](#insn-00bf0f40)

~~~json
{
  "source": "00bf0f40",
  "target": "00bf0f7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f50`](#insn-00bf0f50)

~~~json
{
  "source": "00bf0f50",
  "target": "00bf0f7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f64`](#insn-00bf0f64)

~~~json
{
  "source": "00bf0f64",
  "target": "00bf0f7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f74`](#insn-00bf0f74)

~~~json
{
  "source": "00bf0f74",
  "target": "00bf0f7c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f84`](#insn-00bf0f84)

~~~json
{
  "source": "00bf0f84",
  "target": "00bf0fc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0f9c`](#insn-00bf0f9c)

~~~json
{
  "source": "00bf0f9c",
  "target": "00bf0fc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0fb4`](#insn-00bf0fb4)

~~~json
{
  "source": "00bf0fb4",
  "target": "00bf0fc0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0fcc`](#insn-00bf0fcc)

~~~json
{
  "source": "00bf0fcc",
  "target": "00bf1020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0fe4`](#insn-00bf0fe4)

~~~json
{
  "source": "00bf0fe4",
  "target": "00bf1020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf0ffc`](#insn-00bf0ffc)

~~~json
{
  "source": "00bf0ffc",
  "target": "00bf1020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf1014`](#insn-00bf1014)

~~~json
{
  "source": "00bf1014",
  "target": "00bf1020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

# 00bdaa8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd7150`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-8acf159b43f5654ccba1d81235f981b1)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdaa8c",
  "name": "_ZN8firebase4auth10googlecred13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "efc0107f67a72b709e27d4b6b6d5f17929a68e3d82cf55429fede86142ddb33b",
  "source_text_sha256": "efc0107f67a72b709e27d4b6b6d5f17929a68e3d82cf55429fede86142ddb33b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdaa8c",
        "00bdaafb"
      ]
    ],
    "bytes_sha256": "ec9fc666b2089011f63a3a60d0460eae4f8251f09b80ddac7811447a50a5c6a3",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb40](../00c5f/00c5fb40.md)
- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/auth/GoogleAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1096 bytes

~~~c

void _ZN8firebase4auth10googlecred13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156c78 == 0) {
    DAT_01156c78 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/GoogleAuthProvider",0);
  }
                    /* catch() { ... } // from try @ 00bd6998 with catch @ 00bdaad8 */
                    /* catch() { ... } // from try @ 00bd692c with catch @ 00bdaadc */
                    /* catch() { ... } // from try @ 00bd6910 with catch @ 00bdaae4 */
                    /* catch() { ... } // from try @ 00bd68a8 with catch @ 00bdaae8 */
                    /* catch() { ... } // from try @ 00bd688c with catch @ 00bdaaf0 */
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156c78,&DAT_003115a8,1,&DAT_01156c90,
             "com/google/firebase/auth/GoogleAuthProvider");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdaa8c"></a> `00bdaa8c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdaa90"></a> `00bdaa90` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaa94"></a> `00bdaa94` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdaa98"></a> `00bdaa98` | `f4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdaa9c"></a> `00bdaa9c` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdaaa0"></a> `00bdaaa0` | `81 3e 46 f9` | ldr x1,[x20, #0xc78] | `FALL_THROUGH`
<a id="insn-00bdaaa4"></a> `00bdaaa4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdaaa8"></a> `00bdaaa8` | `41 01 00 b5` | cbnz x1,0x00bdaad0 | `CONDITIONAL_JUMP`
<a id="insn-00bdaaac"></a> `00bdaaac` | `43 b7 ff 90` | adrp x3,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bdaab0"></a> `00bdaab0` | `63 1c 2d 91` | add x3,x3,#0xb47 | `FALL_THROUGH`
<a id="insn-00bdaab4"></a> `00bdaab4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdaab8"></a> `00bdaab8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdaabc"></a> `00bdaabc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdaac0"></a> `00bdaac0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdaac4"></a> `00bdaac4` | `27 14 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdaac8"></a> `00bdaac8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdaacc"></a> `00bdaacc` | `80 3e 06 f9` | str x0,[x20, #0xc78] | `FALL_THROUGH`
<a id="insn-00bdaad0"></a> `00bdaad0` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaad4"></a> `00bdaad4` | `a2 b9 ff f0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdaad8"></a> `00bdaad8` | `e4 2b 00 90` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdaadc"></a> `00bdaadc` | `45 b7 ff 90` | adrp x5,0x2c2000 | `FALL_THROUGH`
<a id="insn-00bdaae0"></a> `00bdaae0` | `42 a0 16 91` | add x2,x2,#0x5a8 | `FALL_THROUGH`
<a id="insn-00bdaae4"></a> `00bdaae4` | `84 40 32 91` | add x4,x4,#0xc90 | `FALL_THROUGH`
<a id="insn-00bdaae8"></a> `00bdaae8` | `a5 1c 2d 91` | add x5,x5,#0xb47 | `FALL_THROUGH`
<a id="insn-00bdaaec"></a> `00bdaaec` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdaaf0"></a> `00bdaaf0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdaaf4"></a> `00bdaaf4` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdaaf8"></a> `00bdaaf8` | `12 14 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdaa8c`](#insn-00bdaa8c) 範囲 `[['00bdaa8c', '00bdaaab']]`
  - `CONDITIONAL_JUMP` [`00bdaaa8`](#insn-00bdaaa8) → [`00bdaad0`](#insn-00bdaad0)
  - `FALL_THROUGH` [`00bdaaa8`](#insn-00bdaaa8) → [`00bdaaac`](#insn-00bdaaac)
- ブロック [`00bdaaac`](#insn-00bdaaac) 範囲 `[['00bdaaac', '00bdaacf']]`
  - `FALL_THROUGH` [`00bdaacc`](#insn-00bdaacc) → [`00bdaad0`](#insn-00bdaad0)
- ブロック [`00bdaad0`](#insn-00bdaad0) 範囲 `[['00bdaad0', '00bdaad7']]`
  - `FALL_THROUGH` [`00bdaad4`](#insn-00bdaad4) → [`00bdaad8`](#insn-00bdaad8)
- ブロック [`00bdaad8`](#insn-00bdaad8) 範囲 `[['00bdaad8', '00bdaadb']]`
  - `FALL_THROUGH` [`00bdaad8`](#insn-00bdaad8) → [`00bdaadc`](#insn-00bdaadc)
- ブロック [`00bdaadc`](#insn-00bdaadc) 範囲 `[['00bdaadc', '00bdaae3']]`
  - `FALL_THROUGH` [`00bdaae0`](#insn-00bdaae0) → [`00bdaae4`](#insn-00bdaae4)
- ブロック [`00bdaae4`](#insn-00bdaae4) 範囲 `[['00bdaae4', '00bdaae7']]`
  - `FALL_THROUGH` [`00bdaae4`](#insn-00bdaae4) → [`00bdaae8`](#insn-00bdaae8)
- ブロック [`00bdaae8`](#insn-00bdaae8) 範囲 `[['00bdaae8', '00bdaaef']]`
  - `FALL_THROUGH` [`00bdaaec`](#insn-00bdaaec) → [`00bdaaf0`](#insn-00bdaaf0)
- ブロック [`00bdaaf0`](#insn-00bdaaf0) 範囲 `[['00bdaaf0', '00bdaafb']]`

## 命令位置別の参照

- [`00bdaa8c`](#insn-00bdaa8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaa90`](#insn-00bdaa90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaaa0`](#insn-00bdaaa0) → `01156c78`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaaa8`](#insn-00bdaaa8) → [`00bdaad0`](#insn-00bdaad0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaab0`](#insn-00bdaab0) → `002c2b47`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaac4`](#insn-00bdaac4) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdaacc`](#insn-00bdaacc) → `01156c78`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdaad0`](#insn-00bdaad0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaae0`](#insn-00bdaae0) → `003115a8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaae4`](#insn-00bdaae4) → `01156c90`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdaae8`](#insn-00bdaae8) → `002c2b47`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdaaf8`](#insn-00bdaaf8) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdaa8c`](#insn-00bdaa8c)

~~~json
{
  "source": "00bdaa8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaa90`](#insn-00bdaa90)

~~~json
{
  "source": "00bdaa90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaaa0`](#insn-00bdaaa0)

~~~json
{
  "source": "00bdaaa0",
  "target": "01156c78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaaa8`](#insn-00bdaaa8)

~~~json
{
  "source": "00bdaaa8",
  "target": "00bdaad0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaab0`](#insn-00bdaab0)

~~~json
{
  "source": "00bdaab0",
  "target": "002c2b47",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c2b43",
  "offset": 4,
  "size": 48,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f476f6f",
  "capture_start": "002c2b43",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdaac4`](#insn-00bdaac4)

~~~json
{
  "source": "00bdaac4",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaacc`](#insn-00bdaacc)

~~~json
{
  "source": "00bdaacc",
  "target": "01156c78",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c78",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdaad0`](#insn-00bdaad0)

~~~json
{
  "source": "00bdaad0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaae0`](#insn-00bdaae0)

~~~json
{
  "source": "00bdaae0",
  "target": "003115a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaae4`](#insn-00bdaae4)

~~~json
{
  "source": "00bdaae4",
  "target": "01156c90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdaae8`](#insn-00bdaae8)

~~~json
{
  "source": "00bdaae8",
  "target": "002c2b47",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c2b43",
  "offset": 4,
  "size": 48,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f476f6f",
  "capture_start": "002c2b43",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdaaf8`](#insn-00bdaaf8)

~~~json
{
  "source": "00bdaaf8",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

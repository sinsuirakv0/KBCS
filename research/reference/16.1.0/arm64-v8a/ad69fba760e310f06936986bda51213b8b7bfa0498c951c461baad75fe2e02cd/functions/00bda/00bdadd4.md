# 00bdadd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd7498`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-e9012ae0ceb968dcb56049a7b758c549)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdadd4",
  "name": "_ZN8firebase4auth13playgamescred13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cb021955358285cdb3eb123b2372efc44248bc78b3c8d776312fa6cdf2fa01fe",
  "source_text_sha256": "cb021955358285cdb3eb123b2372efc44248bc78b3c8d776312fa6cdf2fa01fe",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdadd4",
        "00bdae43"
      ]
    ],
    "bytes_sha256": "7087571ecc8435051fd80b3a86c13b557e4394eae74028fcf70bc79022c0fb9d",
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
"%PG%com/google/firebase/auth/PlayGamesAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 931 bytes

~~~c

void _ZN8firebase4auth13playgamescred13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* catch() { ... } // from try @ 00bd5510 with catch @ 00bdade0 */
  if (DAT_01156c98 == 0) {
                    /* catch() { ... } // from try @ 00bd5358 with catch @ 00bdadf8 */
                    /* catch() { ... } // from try @ 00bd5858 with catch @ 00bdae00 */
    DAT_01156c98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PlayGamesAuthProvider",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156c98,&DAT_003115c0,1,&DAT_01156cb0,
             "com/google/firebase/auth/PlayGamesAuthProvider");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdadd4"></a> `00bdadd4` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdadd8"></a> `00bdadd8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdaddc"></a> `00bdaddc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdade0"></a> `00bdade0` | `f4 2b 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdade4"></a> `00bdade4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdade8"></a> `00bdade8` | `81 4e 46 f9` | ldr x1,[x20, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdadec"></a> `00bdadec` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdadf0"></a> `00bdadf0` | `41 01 00 b5` | cbnz x1,0x00bdae18 | `CONDITIONAL_JUMP`
<a id="insn-00bdadf4"></a> `00bdadf4` | `c3 b6 ff d0` | adrp x3,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdadf8"></a> `00bdadf8` | `63 94 14 91` | add x3,x3,#0x525 | `FALL_THROUGH`
<a id="insn-00bdadfc"></a> `00bdadfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdae00"></a> `00bdae00` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdae04"></a> `00bdae04` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdae08"></a> `00bdae08` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdae0c"></a> `00bdae0c` | `55 13 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdae10"></a> `00bdae10` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdae14"></a> `00bdae14` | `80 4e 06 f9` | str x0,[x20, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdae18"></a> `00bdae18` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdae1c"></a> `00bdae1c` | `a2 b9 ff f0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdae20"></a> `00bdae20` | `e4 2b 00 90` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdae24"></a> `00bdae24` | `c5 b6 ff d0` | adrp x5,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdae28"></a> `00bdae28` | `42 00 17 91` | add x2,x2,#0x5c0 | `FALL_THROUGH`
<a id="insn-00bdae2c"></a> `00bdae2c` | `84 c0 32 91` | add x4,x4,#0xcb0 | `FALL_THROUGH`
<a id="insn-00bdae30"></a> `00bdae30` | `a5 94 14 91` | add x5,x5,#0x525 | `FALL_THROUGH`
<a id="insn-00bdae34"></a> `00bdae34` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdae38"></a> `00bdae38` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdae3c"></a> `00bdae3c` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdae40"></a> `00bdae40` | `40 13 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdadd4`](#insn-00bdadd4) 範囲 `[['00bdadd4', '00bdaddf']]`
  - `FALL_THROUGH` [`00bdaddc`](#insn-00bdaddc) → [`00bdade0`](#insn-00bdade0)
- ブロック [`00bdade0`](#insn-00bdade0) 範囲 `[['00bdade0', '00bdadf3']]`
  - `CONDITIONAL_JUMP` [`00bdadf0`](#insn-00bdadf0) → [`00bdae18`](#insn-00bdae18)
  - `FALL_THROUGH` [`00bdadf0`](#insn-00bdadf0) → [`00bdadf4`](#insn-00bdadf4)
- ブロック [`00bdadf4`](#insn-00bdadf4) 範囲 `[['00bdadf4', '00bdadf7']]`
  - `FALL_THROUGH` [`00bdadf4`](#insn-00bdadf4) → [`00bdadf8`](#insn-00bdadf8)
- ブロック [`00bdadf8`](#insn-00bdadf8) 範囲 `[['00bdadf8', '00bdadff']]`
  - `FALL_THROUGH` [`00bdadfc`](#insn-00bdadfc) → [`00bdae00`](#insn-00bdae00)
- ブロック [`00bdae00`](#insn-00bdae00) 範囲 `[['00bdae00', '00bdae17']]`
  - `FALL_THROUGH` [`00bdae14`](#insn-00bdae14) → [`00bdae18`](#insn-00bdae18)
- ブロック [`00bdae18`](#insn-00bdae18) 範囲 `[['00bdae18', '00bdae43']]`

## 命令位置別の参照

- [`00bdadd4`](#insn-00bdadd4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdadd8`](#insn-00bdadd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdade8`](#insn-00bdade8) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdadf0`](#insn-00bdadf0) → [`00bdae18`](#insn-00bdae18) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdadf8`](#insn-00bdadf8) → `002b4525`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdae0c`](#insn-00bdae0c) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdae14`](#insn-00bdae14) → `01156c98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdae18`](#insn-00bdae18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae28`](#insn-00bdae28) → `003115c0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae2c`](#insn-00bdae2c) → `01156cb0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae30`](#insn-00bdae30) → `002b4525`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdae40`](#insn-00bdae40) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdadd4`](#insn-00bdadd4)

~~~json
{
  "source": "00bdadd4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdadd8`](#insn-00bdadd8)

~~~json
{
  "source": "00bdadd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdade8`](#insn-00bdade8)

~~~json
{
  "source": "00bdade8",
  "target": "01156c98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdadf0`](#insn-00bdadf0)

~~~json
{
  "source": "00bdadf0",
  "target": "00bdae18",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdadf8`](#insn-00bdadf8)

~~~json
{
  "source": "00bdadf8",
  "target": "002b4525",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4521",
  "offset": 4,
  "size": 51,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f506c61",
  "capture_start": "002b4521",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdae0c`](#insn-00bdae0c)

~~~json
{
  "source": "00bdae0c",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdae14`](#insn-00bdae14)

~~~json
{
  "source": "00bdae14",
  "target": "01156c98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdae18`](#insn-00bdae18)

~~~json
{
  "source": "00bdae18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae28`](#insn-00bdae28)

~~~json
{
  "source": "00bdae28",
  "target": "003115c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae2c`](#insn-00bdae2c)

~~~json
{
  "source": "00bdae2c",
  "target": "01156cb0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae30`](#insn-00bdae30)

~~~json
{
  "source": "00bdae30",
  "target": "002b4525",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b4521",
  "offset": 4,
  "size": 51,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f506c61",
  "capture_start": "002b4521",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdae40`](#insn-00bdae40)

~~~json
{
  "source": "00bdae40",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

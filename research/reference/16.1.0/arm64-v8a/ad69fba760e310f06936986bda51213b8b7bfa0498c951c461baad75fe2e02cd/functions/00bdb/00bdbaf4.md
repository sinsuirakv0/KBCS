# 00bdbaf4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd81b8`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-56838edf3888279d7702e2c58f1dfd16)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbaf4",
  "name": "_ZN8firebase4auth26phone_auth_options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "fba6a0f186553b20ee9d82946ac066b5933acfc7c4316c178b1b027fbf095b2d",
  "source_text_sha256": "fba6a0f186553b20ee9d82946ac066b5933acfc7c4316c178b1b027fbf095b2d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbaf4",
        "00bdbb63"
      ]
    ],
    "bytes_sha256": "08bdfcf2d1873bfc2df134aae13dbe3b7d47bb62d3ca6411b6d316b365a020c7",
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
"%PG%com/google/firebase/auth/PhoneAuthOptions$Builder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 720 bytes

~~~c

void _ZN8firebase4auth26phone_auth_options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156d28 == 0) {
    DAT_01156d28 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PhoneAuthOptions$Builder",
                              0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156d28,&DAT_00311608,1,&DAT_01156d78,
             "com/google/firebase/auth/PhoneAuthOptions$Builder");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbaf4"></a> `00bdbaf4` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdbaf8"></a> `00bdbaf8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbafc"></a> `00bdbafc` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdbb00"></a> `00bdbb00` | `d4 2b 00 f0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbb04"></a> `00bdbb04` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdbb08"></a> `00bdbb08` | `81 96 46 f9` | ldr x1,[x20, #0xd28] | `FALL_THROUGH`
<a id="insn-00bdbb0c"></a> `00bdbb0c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdbb10"></a> `00bdbb10` | `41 01 00 b5` | cbnz x1,0x00bdbb38 | `CONDITIONAL_JUMP`
<a id="insn-00bdbb14"></a> `00bdbb14` | `23 b6 ff b0` | adrp x3,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bdbb18"></a> `00bdbb18` | `63 90 26 91` | add x3,x3,#0x9a4 | `FALL_THROUGH`
<a id="insn-00bdbb1c"></a> `00bdbb1c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbb20"></a> `00bdbb20` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdbb24"></a> `00bdbb24` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdbb28"></a> `00bdbb28` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdbb2c"></a> `00bdbb2c` | `0d 10 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbb30"></a> `00bdbb30` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdbb34"></a> `00bdbb34` | `80 96 06 f9` | str x0,[x20, #0xd28] | `FALL_THROUGH`
<a id="insn-00bdbb38"></a> `00bdbb38` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbb3c"></a> `00bdbb3c` | `a2 b9 ff d0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdbb40"></a> `00bdbb40` | `c4 2b 00 f0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbb44"></a> `00bdbb44` | `25 b6 ff b0` | adrp x5,0x2a0000 | `FALL_THROUGH`
<a id="insn-00bdbb48"></a> `00bdbb48` | `42 20 18 91` | add x2,x2,#0x608 | `FALL_THROUGH`
<a id="insn-00bdbb4c"></a> `00bdbb4c` | `84 e0 35 91` | add x4,x4,#0xd78 | `FALL_THROUGH`
<a id="insn-00bdbb50"></a> `00bdbb50` | `a5 90 26 91` | add x5,x5,#0x9a4 | `FALL_THROUGH`
<a id="insn-00bdbb54"></a> `00bdbb54` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdbb58"></a> `00bdbb58` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbb5c"></a> `00bdbb5c` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdbb60"></a> `00bdbb60` | `f8 0f 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbaf4`](#insn-00bdbaf4) 範囲 `[['00bdbaf4', '00bdbb13']]`
  - `CONDITIONAL_JUMP` [`00bdbb10`](#insn-00bdbb10) → [`00bdbb38`](#insn-00bdbb38)
  - `FALL_THROUGH` [`00bdbb10`](#insn-00bdbb10) → [`00bdbb14`](#insn-00bdbb14)
- ブロック [`00bdbb14`](#insn-00bdbb14) 範囲 `[['00bdbb14', '00bdbb37']]`
  - `FALL_THROUGH` [`00bdbb34`](#insn-00bdbb34) → [`00bdbb38`](#insn-00bdbb38)
- ブロック [`00bdbb38`](#insn-00bdbb38) 範囲 `[['00bdbb38', '00bdbb63']]`

## 命令位置別の参照

- [`00bdbaf4`](#insn-00bdbaf4) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbaf8`](#insn-00bdbaf8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb08`](#insn-00bdbb08) → `01156d28`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbb10`](#insn-00bdbb10) → [`00bdbb38`](#insn-00bdbb38) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb18`](#insn-00bdbb18) → `002a09a4`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbb2c`](#insn-00bdbb2c) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb34`](#insn-00bdbb34) → `01156d28`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbb38`](#insn-00bdbb38) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb48`](#insn-00bdbb48) → `00311608`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb4c`](#insn-00bdbb4c) → `01156d78`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbb50`](#insn-00bdbb50) → `002a09a4`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbb60`](#insn-00bdbb60) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbaf4`](#insn-00bdbaf4)

~~~json
{
  "source": "00bdbaf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbaf8`](#insn-00bdbaf8)

~~~json
{
  "source": "00bdbaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbb08`](#insn-00bdbb08)

~~~json
{
  "source": "00bdbb08",
  "target": "01156d28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbb10`](#insn-00bdbb10)

~~~json
{
  "source": "00bdbb10",
  "target": "00bdbb38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbb18`](#insn-00bdbb18)

~~~json
{
  "source": "00bdbb18",
  "target": "002a09a4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a09a0",
  "offset": 4,
  "size": 54,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a09a0",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbb2c`](#insn-00bdbb2c)

~~~json
{
  "source": "00bdbb2c",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbb34`](#insn-00bdbb34)

~~~json
{
  "source": "00bdbb34",
  "target": "01156d28",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d28",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbb38`](#insn-00bdbb38)

~~~json
{
  "source": "00bdbb38",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbb48`](#insn-00bdbb48)

~~~json
{
  "source": "00bdbb48",
  "target": "00311608",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbb4c`](#insn-00bdbb4c)

~~~json
{
  "source": "00bdbb4c",
  "target": "01156d78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbb50`](#insn-00bdbb50)

~~~json
{
  "source": "00bdbb50",
  "target": "002a09a4",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a09a0",
  "offset": 4,
  "size": 54,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f50686f",
  "capture_start": "002a09a0",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdbb60`](#insn-00bdbb60)

~~~json
{
  "source": "00bdbb60",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bdc4cc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8b90`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-7c7f16a1c8c516284d2458777cf76860)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdc4cc",
  "name": "_ZN8firebase4auth31oauthprovider_credentialbuilder13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5bcb71f9f39510368b37fc2d17f002e25dff19b0b117dc1c4f4dccc0f8e143f9",
  "source_text_sha256": "5bcb71f9f39510368b37fc2d17f002e25dff19b0b117dc1c4f4dccc0f8e143f9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdc4cc",
        "00bdc53b"
      ]
    ],
    "bytes_sha256": "7f09bfc4c2b1b95e557c9715c441b23f2648e6cf1eb46485b3a2e924e6ee20e1",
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
"%PG%com/google/firebase/auth/OAuthProvider$CredentialBuilder"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 739 bytes

~~~c

void _ZN8firebase4auth31oauthprovider_credentialbuilder13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_01156de0 == 0) {
    DAT_01156de0 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,
                              "com/google/firebase/auth/OAuthProvider$CredentialBuilder",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_01156de0,&DAT_00311650,1,&DAT_01156e10,
             "com/google/firebase/auth/OAuthProvider$CredentialBuilder");
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdc4cc"></a> `00bdc4cc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdc4d0"></a> `00bdc4d0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc4d4"></a> `00bdc4d4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdc4d8"></a> `00bdc4d8` | `d4 2b 00 d0` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdc4dc"></a> `00bdc4dc` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bdc4e0"></a> `00bdc4e0` | `81 f2 46 f9` | ldr x1,[x20, #0xde0] | `FALL_THROUGH`
<a id="insn-00bdc4e4"></a> `00bdc4e4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdc4e8"></a> `00bdc4e8` | `41 01 00 b5` | cbnz x1,0x00bdc510 | `CONDITIONAL_JUMP`
<a id="insn-00bdc4ec"></a> `00bdc4ec` | `03 b7 ff 90` | adrp x3,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bdc4f0"></a> `00bdc4f0` | `63 34 3c 91` | add x3,x3,#0xf0d | `FALL_THROUGH`
<a id="insn-00bdc4f4"></a> `00bdc4f4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc4f8"></a> `00bdc4f8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bdc4fc"></a> `00bdc4fc` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdc500"></a> `00bdc500` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdc504"></a> `00bdc504` | `97 0d 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc508"></a> `00bdc508` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bdc50c"></a> `00bdc50c` | `80 f2 06 f9` | str x0,[x20, #0xde0] | `FALL_THROUGH`
<a id="insn-00bdc510"></a> `00bdc510` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc514"></a> `00bdc514` | `a2 b9 ff b0` | adrp x2,0x311000 | `FALL_THROUGH`
<a id="insn-00bdc518"></a> `00bdc518` | `c4 2b 00 d0` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdc51c"></a> `00bdc51c` | `05 b7 ff 90` | adrp x5,0x2bc000 | `FALL_THROUGH`
<a id="insn-00bdc520"></a> `00bdc520` | `42 40 19 91` | add x2,x2,#0x650 | `FALL_THROUGH`
<a id="insn-00bdc524"></a> `00bdc524` | `84 40 38 91` | add x4,x4,#0xe10 | `FALL_THROUGH`
<a id="insn-00bdc528"></a> `00bdc528` | `a5 34 3c 91` | add x5,x5,#0xf0d | `FALL_THROUGH`
<a id="insn-00bdc52c"></a> `00bdc52c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bdc530"></a> `00bdc530` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc534"></a> `00bdc534` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdc538"></a> `00bdc538` | `82 0d 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdc4cc`](#insn-00bdc4cc) 範囲 `[['00bdc4cc', '00bdc4eb']]`
  - `CONDITIONAL_JUMP` [`00bdc4e8`](#insn-00bdc4e8) → [`00bdc510`](#insn-00bdc510)
  - `FALL_THROUGH` [`00bdc4e8`](#insn-00bdc4e8) → [`00bdc4ec`](#insn-00bdc4ec)
- ブロック [`00bdc4ec`](#insn-00bdc4ec) 範囲 `[['00bdc4ec', '00bdc50f']]`
  - `FALL_THROUGH` [`00bdc50c`](#insn-00bdc50c) → [`00bdc510`](#insn-00bdc510)
- ブロック [`00bdc510`](#insn-00bdc510) 範囲 `[['00bdc510', '00bdc53b']]`

## 命令位置別の参照

- [`00bdc4cc`](#insn-00bdc4cc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc4d0`](#insn-00bdc4d0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc4e0`](#insn-00bdc4e0) → `01156de0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc4e8`](#insn-00bdc4e8) → [`00bdc510`](#insn-00bdc510) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc4f0`](#insn-00bdc4f0) → `002bcf0d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc504`](#insn-00bdc504) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdc50c`](#insn-00bdc50c) → `01156de0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc510`](#insn-00bdc510) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc520`](#insn-00bdc520) → `00311650`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc524`](#insn-00bdc524) → `01156e10`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc528`](#insn-00bdc528) → `002bcf0d`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdc538`](#insn-00bdc538) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdc4cc`](#insn-00bdc4cc)

~~~json
{
  "source": "00bdc4cc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc4d0`](#insn-00bdc4d0)

~~~json
{
  "source": "00bdc4d0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc4e0`](#insn-00bdc4e0)

~~~json
{
  "source": "00bdc4e0",
  "target": "01156de0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156de0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc4e8`](#insn-00bdc4e8)

~~~json
{
  "source": "00bdc4e8",
  "target": "00bdc510",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc4f0`](#insn-00bdc4f0)

~~~json
{
  "source": "00bdc4f0",
  "target": "002bcf0d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcf09",
  "offset": 4,
  "size": 61,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f4f4175",
  "capture_start": "002bcf09",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc504`](#insn-00bdc504)

~~~json
{
  "source": "00bdc504",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc50c`](#insn-00bdc50c)

~~~json
{
  "source": "00bdc50c",
  "target": "01156de0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156de0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc510`](#insn-00bdc510)

~~~json
{
  "source": "00bdc510",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc520`](#insn-00bdc520)

~~~json
{
  "source": "00bdc520",
  "target": "00311650",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc524`](#insn-00bdc524)

~~~json
{
  "source": "00bdc524",
  "target": "01156e10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc528`](#insn-00bdc528)

~~~json
{
  "source": "00bdc528",
  "target": "002bcf0d",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bcf09",
  "offset": 4,
  "size": 61,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f617574682f4f4175",
  "capture_start": "002bcf09",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdc538`](#insn-00bdc538)

~~~json
{
  "source": "00bdc538",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

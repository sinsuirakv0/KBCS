# 00bd7abc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd4180`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-a0da5c8c1f82780380813a34ecc8e028)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7abc",
  "name": "_ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e48c6c3f430cc9c67167c75678f26d283a6e58881e368e1e91f69b2f99bd3f1c",
  "source_text_sha256": "e48c6c3f430cc9c67167c75678f26d283a6e58881e368e1e91f69b2f99bd3f1c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7abc",
        "00bd7afb"
      ]
    ],
    "bytes_sha256": "c4e7ba0c7d6f1eb260d93ddb458b73a48d2c42634a27dfa9fbb620c28d7ee16f",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fb60](../00c5f/00c5fb60.md)

## 関連文字列（未確認候補）

~~~text
"%PG%com/google/firebase/FirebaseNetworkException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 446 bytes

~~~c

long _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE
               (void)

{
  if (DAT_01156b98 == 0) {
    DAT_01156b98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             ();
  }
  return DAT_01156b98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7abc"></a> `00bd7abc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd7ac0"></a> `00bd7ac0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7ac4"></a> `00bd7ac4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd7ac8"></a> `00bd7ac8` | `f3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7acc"></a> `00bd7acc` | `68 ce 45 f9` | ldr x8,[x19, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7ad0"></a> `00bd7ad0` | `e8 00 00 b5` | cbnz x8,0x00bd7aec | `CONDITIONAL_JUMP`
<a id="insn-00bd7ad4"></a> `00bd7ad4` | `43 b7 ff b0` | adrp x3,0x2c0000 | `FALL_THROUGH`
<a id="insn-00bd7ad8"></a> `00bd7ad8` | `63 38 1f 91` | add x3,x3,#0x7ce | `FALL_THROUGH`
<a id="insn-00bd7adc"></a> `00bd7adc` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bd7ae0"></a> `00bd7ae0` | `20 20 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bd7ae4"></a> `00bd7ae4` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd7ae8"></a> `00bd7ae8` | `60 ce 05 f9` | str x0,[x19, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7aec"></a> `00bd7aec` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7af0"></a> `00bd7af0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd7af4"></a> `00bd7af4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd7af8"></a> `00bd7af8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7abc`](#insn-00bd7abc) 範囲 `[['00bd7abc', '00bd7ad3']]`
  - `CONDITIONAL_JUMP` [`00bd7ad0`](#insn-00bd7ad0) → [`00bd7aec`](#insn-00bd7aec)
  - `FALL_THROUGH` [`00bd7ad0`](#insn-00bd7ad0) → [`00bd7ad4`](#insn-00bd7ad4)
- ブロック [`00bd7ad4`](#insn-00bd7ad4) 範囲 `[['00bd7ad4', '00bd7aeb']]`
  - `FALL_THROUGH` [`00bd7ae8`](#insn-00bd7ae8) → [`00bd7aec`](#insn-00bd7aec)
- ブロック [`00bd7aec`](#insn-00bd7aec) 範囲 `[['00bd7aec', '00bd7afb']]`

## 命令位置別の参照

- [`00bd7abc`](#insn-00bd7abc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7ac0`](#insn-00bd7ac0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7acc`](#insn-00bd7acc) → `01156b98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7ad0`](#insn-00bd7ad0) → [`00bd7aec`](#insn-00bd7aec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7ad8`](#insn-00bd7ad8) → `002c07ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd7ae0`](#insn-00bd7ae0) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bd7ae8`](#insn-00bd7ae8) → `01156b98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7aec`](#insn-00bd7aec) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7abc`](#insn-00bd7abc)

~~~json
{
  "source": "00bd7abc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7ac0`](#insn-00bd7ac0)

~~~json
{
  "source": "00bd7ac0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7acc`](#insn-00bd7acc)

~~~json
{
  "source": "00bd7acc",
  "target": "01156b98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7ad0`](#insn-00bd7ad0)

~~~json
{
  "source": "00bd7ad0",
  "target": "00bd7aec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7ad8`](#insn-00bd7ad8)

~~~json
{
  "source": "00bd7ad8",
  "target": "002c07ce",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002c07ca",
  "offset": 4,
  "size": 49,
  "datatype": "string",
  "bytes": "25504725636f6d2f676f6f676c652f66697265626173652f4669726562617365",
  "capture_start": "002c07ca",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bd7ae0`](#insn-00bd7ae0)

~~~json
{
  "source": "00bd7ae0",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd7ae8`](#insn-00bd7ae8)

~~~json
{
  "source": "00bd7ae8",
  "target": "01156b98",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156b98",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bd7aec`](#insn-00bd7aec)

~~~json
{
  "source": "00bd7aec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

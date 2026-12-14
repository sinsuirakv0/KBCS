# 00bd7afc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd41c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0075.md#compare-afd237b447f4635baebedb2a2045f9d5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bd7afc",
  "name": "_ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "dfd5c0f32528d2d1a51e3b280c02247b022177898d59faa317781d5d3c41962a",
  "source_text_sha256": "dfd5c0f32528d2d1a51e3b280c02247b022177898d59faa317781d5d3c41962a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bd7afc",
        "00bd7b3f"
      ]
    ],
    "bytes_sha256": "fb404082a5f3467be478f541d353c1bda58a026e1491a913539b0f1a66d75b17",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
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

## 疑似コード / UTF-8 550 bytes

~~~c

long _ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE
               (undefined8 param_1,undefined8 param_2,undefined4 param_3)

{
  if (DAT_01156b98 == 0) {
    DAT_01156b98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/FirebaseNetworkException",
                              param_3);
  }
  return DAT_01156b98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bd7afc"></a> `00bd7afc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bd7b00"></a> `00bd7b00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7b04"></a> `00bd7b04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bd7b08"></a> `00bd7b08` | `f3 2b 00 f0` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bd7b0c"></a> `00bd7b0c` | `68 ce 45 f9` | ldr x8,[x19, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7b10"></a> `00bd7b10` | `08 01 00 b5` | cbnz x8,0x00bd7b30 | `CONDITIONAL_JUMP`
<a id="insn-00bd7b14"></a> `00bd7b14` | `43 b7 ff b0` | adrp x3,0x2c0000 | `FALL_THROUGH`
<a id="insn-00bd7b18"></a> `00bd7b18` | `e4 03 02 2a` | mov w4,w2 | `FALL_THROUGH`
<a id="insn-00bd7b1c"></a> `00bd7b1c` | `63 38 1f 91` | add x3,x3,#0x7ce | `FALL_THROUGH`
<a id="insn-00bd7b20"></a> `00bd7b20` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bd7b24"></a> `00bd7b24` | `0f 20 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bd7b28"></a> `00bd7b28` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bd7b2c"></a> `00bd7b2c` | `60 ce 05 f9` | str x0,[x19, #0xb98] | `FALL_THROUGH`
<a id="insn-00bd7b30"></a> `00bd7b30` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bd7b34"></a> `00bd7b34` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bd7b38"></a> `00bd7b38` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bd7b3c"></a> `00bd7b3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bd7afc`](#insn-00bd7afc) 範囲 `[['00bd7afc', '00bd7b13']]`
  - `CONDITIONAL_JUMP` [`00bd7b10`](#insn-00bd7b10) → [`00bd7b30`](#insn-00bd7b30)
  - `FALL_THROUGH` [`00bd7b10`](#insn-00bd7b10) → [`00bd7b14`](#insn-00bd7b14)
- ブロック [`00bd7b14`](#insn-00bd7b14) 範囲 `[['00bd7b14', '00bd7b2f']]`
  - `FALL_THROUGH` [`00bd7b2c`](#insn-00bd7b2c) → [`00bd7b30`](#insn-00bd7b30)
- ブロック [`00bd7b30`](#insn-00bd7b30) 範囲 `[['00bd7b30', '00bd7b3f']]`

## 命令位置別の参照

- [`00bd7afc`](#insn-00bd7afc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b00`](#insn-00bd7b00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b0c`](#insn-00bd7b0c) → `01156b98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7b10`](#insn-00bd7b10) → [`00bd7b30`](#insn-00bd7b30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b1c`](#insn-00bd7b1c) → `002c07ce`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bd7b24`](#insn-00bd7b24) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bd7b2c`](#insn-00bd7b2c) → `01156b98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bd7b30`](#insn-00bd7b30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bd7afc`](#insn-00bd7afc)

~~~json
{
  "source": "00bd7afc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7b00`](#insn-00bd7b00)

~~~json
{
  "source": "00bd7b00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7b0c`](#insn-00bd7b0c)

~~~json
{
  "source": "00bd7b0c",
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
- 参照命令 [`00bd7b10`](#insn-00bd7b10)

~~~json
{
  "source": "00bd7b10",
  "target": "00bd7b30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bd7b1c`](#insn-00bd7b1c)

~~~json
{
  "source": "00bd7b1c",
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
- 参照命令 [`00bd7b24`](#insn-00bd7b24)

~~~json
{
  "source": "00bd7b24",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bd7b2c`](#insn-00bd7b2c)

~~~json
{
  "source": "00bd7b2c",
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
- 参照命令 [`00bd7b30`](#insn-00bd7b30)

~~~json
{
  "source": "00bd7b30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

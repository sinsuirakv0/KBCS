# 00bdabfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd72c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-501ea50c5f4be576e71cc94b70777d32)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdabfc",
  "name": "_ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobject",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "08f5d8703ddba74eae517de005a2561b7737d3980c3280e47adf722efbf5d4a4",
  "source_text_sha256": "08f5d8703ddba74eae517de005a2561b7737d3980c3280e47adf722efbf5d4a4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdabfc",
        "00bdac3f"
      ]
    ],
    "bytes_sha256": "116a2a652321c2892e7bf0f17fbb9ecbf0a8d76b91c237747b32432c78f77392",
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
"%PG%com/google/firebase/auth/PlayGamesAuthProvider"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 717 bytes

~~~c

long _ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
                    /* catch() { ... } // from try @ 00bd7c7c with catch @ 00bdac0c */
  if (DAT_01156c98 == 0) {
                    /* catch() { ... } // from try @ 00bd8ef8 with catch @ 00bdac14 */
                    /* catch() { ... } // from try @ 00bd8e74 with catch @ 00bdac18 */
    DAT_01156c98 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"com/google/firebase/auth/PlayGamesAuthProvider",0);
  }
  return DAT_01156c98;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdabfc"></a> `00bdabfc` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bdac00"></a> `00bdac00` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdac04"></a> `00bdac04` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bdac08"></a> `00bdac08` | `f3 2b 00 90` | adrp x19,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdac0c"></a> `00bdac0c` | `68 4e 46 f9` | ldr x8,[x19, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdac10"></a> `00bdac10` | `08 01 00 b5` | cbnz x8,0x00bdac30 | `CONDITIONAL_JUMP`
<a id="insn-00bdac14"></a> `00bdac14` | `c3 b6 ff d0` | adrp x3,0x2b4000 | `FALL_THROUGH`
<a id="insn-00bdac18"></a> `00bdac18` | `63 94 14 91` | add x3,x3,#0x525 | `FALL_THROUGH`
<a id="insn-00bdac1c"></a> `00bdac1c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bdac20"></a> `00bdac20` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bdac24"></a> `00bdac24` | `cf 13 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bdac28"></a> `00bdac28` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bdac2c"></a> `00bdac2c` | `60 4e 06 f9` | str x0,[x19, #0xc98] | `FALL_THROUGH`
<a id="insn-00bdac30"></a> `00bdac30` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdac34"></a> `00bdac34` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bdac38"></a> `00bdac38` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bdac3c"></a> `00bdac3c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdabfc`](#insn-00bdabfc) 範囲 `[['00bdabfc', '00bdac0b']]`
  - `FALL_THROUGH` [`00bdac08`](#insn-00bdac08) → [`00bdac0c`](#insn-00bdac0c)
- ブロック [`00bdac0c`](#insn-00bdac0c) 範囲 `[['00bdac0c', '00bdac13']]`
  - `CONDITIONAL_JUMP` [`00bdac10`](#insn-00bdac10) → [`00bdac30`](#insn-00bdac30)
  - `FALL_THROUGH` [`00bdac10`](#insn-00bdac10) → [`00bdac14`](#insn-00bdac14)
- ブロック [`00bdac14`](#insn-00bdac14) 範囲 `[['00bdac14', '00bdac17']]`
  - `FALL_THROUGH` [`00bdac14`](#insn-00bdac14) → [`00bdac18`](#insn-00bdac18)
- ブロック [`00bdac18`](#insn-00bdac18) 範囲 `[['00bdac18', '00bdac2f']]`
  - `FALL_THROUGH` [`00bdac2c`](#insn-00bdac2c) → [`00bdac30`](#insn-00bdac30)
- ブロック [`00bdac30`](#insn-00bdac30) 範囲 `[['00bdac30', '00bdac3f']]`

## 命令位置別の参照

- [`00bdabfc`](#insn-00bdabfc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac00`](#insn-00bdac00) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac0c`](#insn-00bdac0c) → `01156c98`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdac10`](#insn-00bdac10) → [`00bdac30`](#insn-00bdac30) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdac18`](#insn-00bdac18) → `002b4525`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdac24`](#insn-00bdac24) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bdac2c`](#insn-00bdac2c) → `01156c98`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdac30`](#insn-00bdac30) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdabfc`](#insn-00bdabfc)

~~~json
{
  "source": "00bdabfc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac00`](#insn-00bdac00)

~~~json
{
  "source": "00bdac00",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac0c`](#insn-00bdac0c)

~~~json
{
  "source": "00bdac0c",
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
- 参照命令 [`00bdac10`](#insn-00bdac10)

~~~json
{
  "source": "00bdac10",
  "target": "00bdac30",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdac18`](#insn-00bdac18)

~~~json
{
  "source": "00bdac18",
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
- 参照命令 [`00bdac24`](#insn-00bdac24)

~~~json
{
  "source": "00bdac24",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdac2c`](#insn-00bdac2c)

~~~json
{
  "source": "00bdac2c",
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
- 参照命令 [`00bdac30`](#insn-00bdac30)

~~~json
{
  "source": "00bdac30",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

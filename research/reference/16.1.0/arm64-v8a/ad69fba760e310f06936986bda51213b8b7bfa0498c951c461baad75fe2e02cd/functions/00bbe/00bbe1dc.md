# 00bbe1dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bba8a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0072.md#compare-feacbe787dff34a8320f095343928791)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbe1dc",
  "name": "_ZN8firebase9messaging26illegal_argument_exception13CacheFieldIdsEP7_JNIEnvP8_jobject",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "2ff6499af21abe3038dcaaeda30ceedf041c8186950656887917d231880e8f55",
  "source_text_sha256": "2ff6499af21abe3038dcaaeda30ceedf041c8186950656887917d231880e8f55",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbe1dc",
        "00bbe24b"
      ]
    ],
    "bytes_sha256": "e303b6646c6a35a039db0a4332439e53946f63f2f6be5c5045c77a7201747468",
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
"%PG%java/lang/IllegalArgumentException"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 663 bytes

~~~c

void _ZN8firebase9messaging26illegal_argument_exception13CacheFieldIdsEP7_JNIEnvP8_jobject
               (undefined8 param_1,undefined8 param_2)

{
  if (DAT_011564e8 == 0) {
    DAT_011564e8 = _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassRequirementE
                             (param_1,param_2,0,"java/lang/IllegalArgumentException",0);
  }
  _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc
            (param_1,DAT_011564e8,&DAT_0030fd38,1,&DAT_01156500,"java/lang/IllegalArgumentException"
            );
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbe1dc"></a> `00bbe1dc` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbe1e0"></a> `00bbe1e0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe1e4"></a> `00bbe1e4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbe1e8"></a> `00bbe1e8` | `d4 2c 00 90` | adrp x20,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbe1ec"></a> `00bbe1ec` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bbe1f0"></a> `00bbe1f0` | `81 76 42 f9` | ldr x1,[x20, #0x4e8] | `FALL_THROUGH`
<a id="insn-00bbe1f4"></a> `00bbe1f4` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbe1f8"></a> `00bbe1f8` | `41 01 00 b5` | cbnz x1,0x00bbe220 | `CONDITIONAL_JUMP`
<a id="insn-00bbe1fc"></a> `00bbe1fc` | `23 b7 ff f0` | adrp x3,0x2a5000 | `FALL_THROUGH`
<a id="insn-00bbe200"></a> `00bbe200` | `63 88 2e 91` | add x3,x3,#0xba2 | `FALL_THROUGH`
<a id="insn-00bbe204"></a> `00bbe204` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe208"></a> `00bbe208` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bbe20c"></a> `00bbe20c` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00bbe210"></a> `00bbe210` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00bbe214"></a> `00bbe214` | `53 86 02 94` | bl 0x00c5fb60 | `UNCONDITIONAL_CALL`
<a id="insn-00bbe218"></a> `00bbe218` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bbe21c"></a> `00bbe21c` | `80 76 02 f9` | str x0,[x20, #0x4e8] | `FALL_THROUGH`
<a id="insn-00bbe220"></a> `00bbe220` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbe224"></a> `00bbe224` | `82 ba ff b0` | adrp x2,0x30f000 | `FALL_THROUGH`
<a id="insn-00bbe228"></a> `00bbe228` | `c4 2c 00 90` | adrp x4,0x1156000 | `FALL_THROUGH`
<a id="insn-00bbe22c"></a> `00bbe22c` | `25 b7 ff f0` | adrp x5,0x2a5000 | `FALL_THROUGH`
<a id="insn-00bbe230"></a> `00bbe230` | `42 e0 34 91` | add x2,x2,#0xd38 | `FALL_THROUGH`
<a id="insn-00bbe234"></a> `00bbe234` | `84 00 14 91` | add x4,x4,#0x500 | `FALL_THROUGH`
<a id="insn-00bbe238"></a> `00bbe238` | `a5 88 2e 91` | add x5,x5,#0xba2 | `FALL_THROUGH`
<a id="insn-00bbe23c"></a> `00bbe23c` | `23 00 80 52` | mov w3,#0x1 | `FALL_THROUGH`
<a id="insn-00bbe240"></a> `00bbe240` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbe244"></a> `00bbe244` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbe248"></a> `00bbe248` | `3e 86 02 14` | b 0x00c5fb40 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbe1dc`](#insn-00bbe1dc) 範囲 `[['00bbe1dc', '00bbe1fb']]`
  - `CONDITIONAL_JUMP` [`00bbe1f8`](#insn-00bbe1f8) → [`00bbe220`](#insn-00bbe220)
  - `FALL_THROUGH` [`00bbe1f8`](#insn-00bbe1f8) → [`00bbe1fc`](#insn-00bbe1fc)
- ブロック [`00bbe1fc`](#insn-00bbe1fc) 範囲 `[['00bbe1fc', '00bbe21f']]`
  - `FALL_THROUGH` [`00bbe21c`](#insn-00bbe21c) → [`00bbe220`](#insn-00bbe220)
- ブロック [`00bbe220`](#insn-00bbe220) 範囲 `[['00bbe220', '00bbe24b']]`

## 命令位置別の参照

- [`00bbe1dc`](#insn-00bbe1dc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe1e0`](#insn-00bbe1e0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe1f0`](#insn-00bbe1f0) → `011564e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbe1f8`](#insn-00bbe1f8) → [`00bbe220`](#insn-00bbe220) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe200`](#insn-00bbe200) → `002a5ba2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbe214`](#insn-00bbe214) → [`00c5fb60`](../00c5f/00c5fb60.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb60` · 推定シンボル `None` · 推定型 `None`
- [`00bbe21c`](#insn-00bbe21c) → `011564e8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bbe220`](#insn-00bbe220) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe230`](#insn-00bbe230) → `0030fd38`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe234`](#insn-00bbe234) → `01156500`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbe238`](#insn-00bbe238) → `002a5ba2`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bbe248`](#insn-00bbe248) → [`00c5fb40`](../00c5f/00c5fb40.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fb40` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbe1dc`](#insn-00bbe1dc)

~~~json
{
  "source": "00bbe1dc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe1e0`](#insn-00bbe1e0)

~~~json
{
  "source": "00bbe1e0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe1f0`](#insn-00bbe1f0)

~~~json
{
  "source": "00bbe1f0",
  "target": "011564e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbe1f8`](#insn-00bbe1f8)

~~~json
{
  "source": "00bbe1f8",
  "target": "00bbe220",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe200`](#insn-00bbe200)

~~~json
{
  "source": "00bbe200",
  "target": "002a5ba2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5b9e",
  "offset": 4,
  "size": 39,
  "datatype": "string",
  "bytes": "255047256a6176612f6c616e672f496c6c6567616c417267756d656e74457863",
  "capture_start": "002a5b9e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbe214`](#insn-00bbe214)

~~~json
{
  "source": "00bbe214",
  "target": "00c5fb60",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbe21c`](#insn-00bbe21c)

~~~json
{
  "source": "00bbe21c",
  "target": "011564e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "011564e8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bbe220`](#insn-00bbe220)

~~~json
{
  "source": "00bbe220",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe230`](#insn-00bbe230)

~~~json
{
  "source": "00bbe230",
  "target": "0030fd38",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe234`](#insn-00bbe234)

~~~json
{
  "source": "00bbe234",
  "target": "01156500",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbe238`](#insn-00bbe238)

~~~json
{
  "source": "00bbe238",
  "target": "002a5ba2",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a5b9e",
  "offset": 4,
  "size": 39,
  "datatype": "string",
  "bytes": "255047256a6176612f6c616e672f496c6c6567616c417267756d656e74457863",
  "capture_start": "002a5b9e",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bbe248`](#insn-00bbe248)

~~~json
{
  "source": "00bbe248",
  "target": "00c5fb40",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bcfa4c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcc110`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-d5266ea35425d4a2fb37836a05c4b1f5)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcfa4c",
  "name": "_ZN8firebase4auth4Auth3appEv",
  "size": 56,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5d091b0ac1e4e2de17e851ba733b61c7dae759f81724e54341b7d3ae1144371b",
  "source_text_sha256": "5d091b0ac1e4e2de17e851ba733b61c7dae759f81724e54341b7d3ae1144371b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcfa4c",
        "00bcfa83"
      ]
    ],
    "bytes_sha256": "ebfd1740319649d508960f917b826be6b8e9a2342513f0cf29b3a30db8b76bc0",
    "instruction_count": 14,
    "instruction_bytes": 56,
    "body_bytes": 56,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c626d0](../00c62/00c626d0.md)

## 呼び出し先

- [00c5fc50](../00c5f/00c5fc50.md)

## 関連文字列（未確認候補）

~~~text
"auth_data_ != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 282 bytes

~~~c

undefined8 _ZN8firebase4auth4Auth3appEv(undefined8 *param_1)

{
  undefined8 *puVar1;
  
  puVar1 = (undefined8 *)*param_1;
  if (puVar1 == (undefined8 *)0x0) {
    _ZN8firebase9LogAssertEPKcz("auth_data_ != nullptr");
    puVar1 = (undefined8 *)*param_1;
  }
  return *puVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcfa4c"></a> `00bcfa4c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcfa50"></a> `00bcfa50` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcfa54"></a> `00bcfa54` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcfa58"></a> `00bcfa58` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcfa5c"></a> `00bcfa5c` | `c8 00 00 b5` | cbnz x8,0x00bcfa74 | `CONDITIONAL_JUMP`
<a id="insn-00bcfa60"></a> `00bcfa60` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcfa64"></a> `00bcfa64` | `00 b7 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bcfa68"></a> `00bcfa68` | `00 e8 0e 91` | add x0,x0,#0x3ba | `FALL_THROUGH`
<a id="insn-00bcfa6c"></a> `00bcfa6c` | `79 40 02 94` | bl 0x00c5fc50 | `UNCONDITIONAL_CALL`
<a id="insn-00bcfa70"></a> `00bcfa70` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bcfa74"></a> `00bcfa74` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00bcfa78"></a> `00bcfa78` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcfa7c"></a> `00bcfa7c` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcfa80"></a> `00bcfa80` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcfa4c`](#insn-00bcfa4c) 範囲 `[['00bcfa4c', '00bcfa5f']]`
  - `CONDITIONAL_JUMP` [`00bcfa5c`](#insn-00bcfa5c) → [`00bcfa74`](#insn-00bcfa74)
  - `FALL_THROUGH` [`00bcfa5c`](#insn-00bcfa5c) → [`00bcfa60`](#insn-00bcfa60)
- ブロック [`00bcfa60`](#insn-00bcfa60) 範囲 `[['00bcfa60', '00bcfa73']]`
  - `FALL_THROUGH` [`00bcfa70`](#insn-00bcfa70) → [`00bcfa74`](#insn-00bcfa74)
- ブロック [`00bcfa74`](#insn-00bcfa74) 範囲 `[['00bcfa74', '00bcfa83']]`

## 命令位置別の参照

- [`00bcfa4c`](#insn-00bcfa4c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa50`](#insn-00bcfa50) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa5c`](#insn-00bcfa5c) → [`00bcfa74`](#insn-00bcfa74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa68`](#insn-00bcfa68) → `002b23ba`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bcfa6c`](#insn-00bcfa6c) → [`00c5fc50`](../00c5f/00c5fc50.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fc50` · 推定シンボル `None` · 推定型 `None`
- [`00bcfa78`](#insn-00bcfa78) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcfa4c`](#insn-00bcfa4c)

~~~json
{
  "source": "00bcfa4c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa50`](#insn-00bcfa50)

~~~json
{
  "source": "00bcfa50",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa5c`](#insn-00bcfa5c)

~~~json
{
  "source": "00bcfa5c",
  "target": "00bcfa74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcfa68`](#insn-00bcfa68)

~~~json
{
  "source": "00bcfa68",
  "target": "002b23ba",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b23ba",
  "offset": 0,
  "size": 22,
  "datatype": "string",
  "bytes": "617574685f646174615f20213d206e756c6c70747200",
  "capture_start": "002b23ba",
  "capture_bytes": 22,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bcfa6c`](#insn-00bcfa6c)

~~~json
{
  "source": "00bcfa6c",
  "target": "00c5fc50",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcfa78`](#insn-00bcfa78)

~~~json
{
  "source": "00bcfa78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

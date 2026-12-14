# 00c0beac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c08570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0080.md#compare-00c46c7cb58acce811fefc3abab9b74a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c0beac",
  "name": "FUN_00c0beac",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d4d4cd2c6238d312d8d20c1de861b70a8e346039e0cb92c81ebf2a7209a964c5",
  "source_text_sha256": "d4d4cd2c6238d312d8d20c1de861b70a8e346039e0cb92c81ebf2a7209a964c5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c0beac",
        "00c0bf07"
      ]
    ],
    "bytes_sha256": "6bd28cd67cf541f95e5b2f59179849465bdd1d97c366a7c1ff9a5e6f1e68734d",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5ced0](../00c5c/00c5ced0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 433 bytes

~~~c

void FUN_00c0beac(long *param_1,undefined8 param_2)

{
  byte bVar1;
  long *plVar2;
  long lVar3;
  
  (**(code **)(*param_1 + 0x30))();
  plVar2 = (long *)_ZNKSt6__ndk16locale9use_facetERNS0_2idE
                             (param_2,PTR__ZNSt6__ndk17codecvtIwc9mbstate_tE2idE_00ca0bf8);
  lVar3 = *plVar2;
  param_1[9] = (long)plVar2;
  bVar1 = (**(code **)(lVar3 + 0x38))();
  *(byte *)(param_1 + 0xb) = bVar1 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c0beac"></a> `00c0beac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00c0beb0"></a> `00c0beb0` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00c0beb4"></a> `00c0beb4` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0beb8"></a> `00c0beb8` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00c0bebc"></a> `00c0bebc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c0bec0"></a> `00c0bec0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00c0bec4"></a> `00c0bec4` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00c0bec8"></a> `00c0bec8` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00c0becc"></a> `00c0becc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0bed0"></a> `00c0bed0` | `a1 04 00 b0` | adrp x1,0xca0000 | `FALL_THROUGH`
<a id="insn-00c0bed4"></a> `00c0bed4` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00c0bed8"></a> `00c0bed8` | `21 fc 45 f9` | ldr x1,[x1, #0xbf8] | `FALL_THROUGH`
<a id="insn-00c0bedc"></a> `00c0bedc` | `fd 43 01 94` | bl 0x00c5ced0 | `UNCONDITIONAL_CALL`
<a id="insn-00c0bee0"></a> `00c0bee0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00c0bee4"></a> `00c0bee4` | `60 26 00 f9` | str x0,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00c0bee8"></a> `00c0bee8` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00c0beec"></a> `00c0beec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00c0bef0"></a> `00c0bef0` | `08 00 00 12` | and w8,w0,#0x1 | `FALL_THROUGH`
<a id="insn-00c0bef4"></a> `00c0bef4` | `68 62 01 39` | strb w8,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00c0bef8"></a> `00c0bef8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00c0befc"></a> `00c0befc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00c0bf00"></a> `00c0bf00` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00c0bf04"></a> `00c0bf04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c0beac`](#insn-00c0beac) 範囲 `[['00c0beac', '00c0bf07']]`

## 命令位置別の参照

- [`00c0beb0`](#insn-00c0beb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0beb4`](#insn-00c0beb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0bed8`](#insn-00c0bed8) → `00ca0bf8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00c0bed8`](#insn-00c0bed8) → `01157fe8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE` · 推定型 `undefined8`
- [`00c0bedc`](#insn-00c0bedc) → [`00c5ced0`](../00c5c/00c5ced0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ced0` · 推定シンボル `None` · 推定型 `None`
- [`00c0bef8`](#insn-00c0bef8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00c0befc`](#insn-00c0befc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c0beb0`](#insn-00c0beb0)

~~~json
{
  "source": "00c0beb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0beb4`](#insn-00c0beb4)

~~~json
{
  "source": "00c0beb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0bed8`](#insn-00c0bed8)

~~~json
{
  "source": "00c0bed8",
  "target": "00ca0bf8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0bf8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00c0bed8`](#insn-00c0bed8)

~~~json
{
  "source": "00c0bed8",
  "target": "01157fe8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157fe8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00c0bedc`](#insn-00c0bedc)

~~~json
{
  "source": "00c0bedc",
  "target": "00c5ced0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00c0bef8`](#insn-00c0bef8)

~~~json
{
  "source": "00c0bef8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00c0befc`](#insn-00c0befc)

~~~json
{
  "source": "00c0befc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

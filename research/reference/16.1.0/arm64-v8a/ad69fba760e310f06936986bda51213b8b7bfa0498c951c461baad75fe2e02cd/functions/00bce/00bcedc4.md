# 00bcedc4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb488`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb488.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-7b42db765271fe8342a5208fa5ad74ca)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcedc4",
  "name": "_ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1EPNS0_8internal40ConfigUpdateListenerRegistrationInternalE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a27ec3ccd4f7967671b0f4e956389d897f34f808d470846671154446035ccaf5",
  "source_text_sha256": "a27ec3ccd4f7967671b0f4e956389d897f34f808d470846671154446035ccaf5",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcedc4",
        "00bcee07"
      ]
    ],
    "bytes_sha256": "7c15ee84aed343ca26742fe27a78b5d7a11be6be67cee0a5eba0a43d2ab467c3",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c622b0](../00c62/00c622b0.md)

## 呼び出し先

- [00c5f850](../00c5f/00c5f850.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 818 bytes

~~~c

void _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationC1EPNS0_8internal40ConfigUpdateListenerRegistrationInternalE
               (long *param_1,long *param_2)

{
  long lVar1;
  
  *param_1 = (long)(PTR__ZTVN8firebase13remote_config32ConfigUpdateListenerRegistrationE_00ca0978 +
                   0x10);
  if (param_2 == (long *)0x0) {
    param_1[1] = 0;
    param_1[2] = 0;
  }
  else {
    lVar1 = *param_2;
    param_1[1] = lVar1;
    param_1[2] = (long)param_2;
    if (lVar1 != 0) {
      _ZN8firebase15CleanupNotifier14RegisterObjectEPvPFvS1_E
                (lVar1 + 0x138,param_1,
                 PTR__ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv_00ca0970
                );
      return;
    }
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcedc4"></a> `00bcedc4` | `89 06 00 d0` | adrp x9,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcedc8"></a> `00bcedc8` | `29 bd 44 f9` | ldr x9,[x9, #0x978] | `FALL_THROUGH`
<a id="insn-00bcedcc"></a> `00bcedcc` | `2a 41 00 91` | add x10,x9,#0x10 | `FALL_THROUGH`
<a id="insn-00bcedd0"></a> `00bcedd0` | `e9 03 00 aa` | mov x9,x0 | `FALL_THROUGH`
<a id="insn-00bcedd4"></a> `00bcedd4` | `2a 85 00 f8` | str x10,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-00bcedd8"></a> `00bcedd8` | `41 01 00 b4` | cbz x1,0x00bcee00 | `CONDITIONAL_JUMP`
<a id="insn-00bceddc"></a> `00bceddc` | `29 00 40 f9` | ldr x9,[x1] | `FALL_THROUGH`
<a id="insn-00bcede0"></a> `00bcede0` | `e8 03 00 aa` | mov x8,x0 | `FALL_THROUGH`
<a id="insn-00bcede4"></a> `00bcede4` | `09 84 00 a9` | stp x9,x1,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bcede8"></a> `00bcede8` | `e9 00 00 b4` | cbz x9,0x00bcee04 | `CONDITIONAL_JUMP`
<a id="insn-00bcedec"></a> `00bcedec` | `82 06 00 d0` | adrp x2,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcedf0"></a> `00bcedf0` | `42 b8 44 f9` | ldr x2,[x2, #0x970] | `FALL_THROUGH`
<a id="insn-00bcedf4"></a> `00bcedf4` | `20 e1 04 91` | add x0,x9,#0x138 | `FALL_THROUGH`
<a id="insn-00bcedf8"></a> `00bcedf8` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bcedfc"></a> `00bcedfc` | `95 42 02 14` | b 0x00c5f850 | `CALL_TERMINATOR`
<a id="insn-00bcee00"></a> `00bcee00` | `3f 7d 00 a9` | stp xzr,xzr,[x9] | `FALL_THROUGH`
<a id="insn-00bcee04"></a> `00bcee04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcedc4`](#insn-00bcedc4) 範囲 `[['00bcedc4', '00bceddb']]`
  - `CONDITIONAL_JUMP` [`00bcedd8`](#insn-00bcedd8) → [`00bcee00`](#insn-00bcee00)
  - `FALL_THROUGH` [`00bcedd8`](#insn-00bcedd8) → [`00bceddc`](#insn-00bceddc)
- ブロック [`00bceddc`](#insn-00bceddc) 範囲 `[['00bceddc', '00bcedeb']]`
  - `CONDITIONAL_JUMP` [`00bcede8`](#insn-00bcede8) → [`00bcee04`](#insn-00bcee04)
  - `FALL_THROUGH` [`00bcede8`](#insn-00bcede8) → [`00bcedec`](#insn-00bcedec)
- ブロック [`00bcedec`](#insn-00bcedec) 範囲 `[['00bcedec', '00bcedff']]`
- ブロック [`00bcee00`](#insn-00bcee00) 範囲 `[['00bcee00', '00bcee03']]`
  - `FALL_THROUGH` [`00bcee00`](#insn-00bcee00) → [`00bcee04`](#insn-00bcee04)
- ブロック [`00bcee04`](#insn-00bcee04) 範囲 `[['00bcee04', '00bcee07']]`

## 命令位置別の参照

- [`00bcedc8`](#insn-00bcedc8) → `00ca0978`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcedd4`](#insn-00bcedd4) → `00c968f8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[32]`
- [`00bcedd8`](#insn-00bcedd8) → [`00bcee00`](#insn-00bcee00) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcede8`](#insn-00bcede8) → [`00bcee04`](#insn-00bcee04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcedf0`](#insn-00bcedf0) → `00ca0970`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcedf0`](#insn-00bcedf0) → [`00bcefb0`](00bcefb0.md) · `PARAM` · `ANALYSIS` · 関数 `00bcefb0` · 推定シンボル `_ZN8firebase13remote_config9CleanupFnINS0_32ConfigUpdateListenerRegistrationENS0_8internal20RemoteConfigInternalEE7CleanupEPv` · 推定型 `None`
- [`00bcedfc`](#insn-00bcedfc) → [`00c5f850`](../00c5f/00c5f850.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f850` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcedc8`](#insn-00bcedc8)

~~~json
{
  "source": "00bcedc8",
  "target": "00ca0978",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0978",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcedd4`](#insn-00bcedd4)

~~~json
{
  "source": "00bcedd4",
  "target": "00c968f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c968e8",
  "offset": 16,
  "size": 32,
  "datatype": "undefined1[32]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bcedd8`](#insn-00bcedd8)

~~~json
{
  "source": "00bcedd8",
  "target": "00bcee00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcede8`](#insn-00bcede8)

~~~json
{
  "source": "00bcede8",
  "target": "00bcee04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcedf0`](#insn-00bcedf0)

~~~json
{
  "source": "00bcedf0",
  "target": "00ca0970",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0970",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcedf0`](#insn-00bcedf0)

~~~json
{
  "source": "00bcedf0",
  "target": "00bcefb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcedfc`](#insn-00bcedfc)

~~~json
{
  "source": "00bcedfc",
  "target": "00c5f850",
  "target_space": "ram",
  "resolution": "function"
}
~~~

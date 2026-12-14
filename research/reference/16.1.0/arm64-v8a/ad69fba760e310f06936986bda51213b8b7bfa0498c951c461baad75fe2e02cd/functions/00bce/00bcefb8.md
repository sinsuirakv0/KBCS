# 00bcefb8

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb67c`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-e4a7e67cc98572baa51a8c7cd83d7a17)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcefb8",
  "name": "_ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalC2EPNS1_20RemoteConfigInternalENSt6__ndk18functionIFvvEEE",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "47e47c2fa821b3b59ec7e2e1a410a1b396a23051fa6c81a51aa17fa43cde2390",
  "source_text_sha256": "47e47c2fa821b3b59ec7e2e1a410a1b396a23051fa6c81a51aa17fa43cde2390",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcefb8",
        "00bcf023"
      ]
    ],
    "bytes_sha256": "ea5d35f68c918911dbc0346b08e7d666875b4e62e0429659e88d1ad0267cf2f5",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

- [00c622d0](../00c62/00c622d0.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 608 bytes

~~~c

void _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalC2EPNS1_20RemoteConfigInternalENSt6__ndk18functionIFvvEEE
               (undefined8 *param_1,undefined8 param_2,long *param_3)

{
  long *plVar1;
  undefined8 uVar2;
  
  *param_1 = param_2;
  plVar1 = (long *)param_3[4];
  if (plVar1 == (long *)0x0) {
    param_1[6] = 0;
  }
  else if (param_3 == plVar1) {
    param_1[6] = param_1 + 2;
    (**(code **)(*(long *)param_3[4] + 0x18))();
  }
  else {
    uVar2 = (**(code **)(*plVar1 + 0x10))();
    param_1[6] = uVar2;
  }
  *(undefined1 *)(param_1 + 8) = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcefb8"></a> `00bcefb8` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcefbc"></a> `00bcefbc` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcefc0"></a> `00bcefc0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcefc4"></a> `00bcefc4` | `e8 03 01 aa` | mov x8,x1 | `FALL_THROUGH`
<a id="insn-00bcefc8"></a> `00bcefc8` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bcefcc"></a> `00bcefcc` | `28 04 01 f8` | str x8,[x1], #0x10 | `FALL_THROUGH`
<a id="insn-00bcefd0"></a> `00bcefd0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bcefd4"></a> `00bcefd4` | `40 10 40 f9` | ldr x0,[x2, #0x20] | `FALL_THROUGH`
<a id="insn-00bcefd8"></a> `00bcefd8` | `00 01 00 b4` | cbz x0,0x00bceff8 | `CONDITIONAL_JUMP`
<a id="insn-00bcefdc"></a> `00bcefdc` | `5f 00 00 eb` | cmp x2,x0 | `FALL_THROUGH`
<a id="insn-00bcefe0"></a> `00bcefe0` | `00 01 00 54` | b.eq 0x00bcf000 | `CONDITIONAL_JUMP`
<a id="insn-00bcefe4"></a> `00bcefe4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcefe8"></a> `00bcefe8` | `08 09 40 f9` | ldr x8,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bcefec"></a> `00bcefec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bceff0"></a> `00bceff0` | `60 1a 00 f9` | str x0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bceff4"></a> `00bceff4` | `08 00 00 14` | b 0x00bcf014 | `UNCONDITIONAL_JUMP`
<a id="insn-00bceff8"></a> `00bceff8` | `7f 1a 00 f9` | str xzr,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bceffc"></a> `00bceffc` | `06 00 00 14` | b 0x00bcf014 | `UNCONDITIONAL_JUMP`
<a id="insn-00bcf000"></a> `00bcf000` | `61 1a 00 f9` | str x1,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00bcf004"></a> `00bcf004` | `40 10 40 f9` | ldr x0,[x2, #0x20] | `FALL_THROUGH`
<a id="insn-00bcf008"></a> `00bcf008` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bcf00c"></a> `00bcf00c` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bcf010"></a> `00bcf010` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bcf014"></a> `00bcf014` | `7f 02 01 39` | strb wzr,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bcf018"></a> `00bcf018` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcf01c"></a> `00bcf01c` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcf020"></a> `00bcf020` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcefb8`](#insn-00bcefb8) 範囲 `[['00bcefb8', '00bcefdb']]`
  - `CONDITIONAL_JUMP` [`00bcefd8`](#insn-00bcefd8) → [`00bceff8`](#insn-00bceff8)
  - `FALL_THROUGH` [`00bcefd8`](#insn-00bcefd8) → [`00bcefdc`](#insn-00bcefdc)
- ブロック [`00bcefdc`](#insn-00bcefdc) 範囲 `[['00bcefdc', '00bcefe3']]`
  - `CONDITIONAL_JUMP` [`00bcefe0`](#insn-00bcefe0) → [`00bcf000`](#insn-00bcf000)
  - `FALL_THROUGH` [`00bcefe0`](#insn-00bcefe0) → [`00bcefe4`](#insn-00bcefe4)
- ブロック [`00bcefe4`](#insn-00bcefe4) 範囲 `[['00bcefe4', '00bceff7']]`
  - `UNCONDITIONAL_JUMP` [`00bceff4`](#insn-00bceff4) → [`00bcf014`](#insn-00bcf014)
- ブロック [`00bceff8`](#insn-00bceff8) 範囲 `[['00bceff8', '00bcefff']]`
  - `UNCONDITIONAL_JUMP` [`00bceffc`](#insn-00bceffc) → [`00bcf014`](#insn-00bcf014)
- ブロック [`00bcf000`](#insn-00bcf000) 範囲 `[['00bcf000', '00bcf013']]`
  - `FALL_THROUGH` [`00bcf010`](#insn-00bcf010) → [`00bcf014`](#insn-00bcf014)
- ブロック [`00bcf014`](#insn-00bcf014) 範囲 `[['00bcf014', '00bcf023']]`

## 命令位置別の参照

- [`00bcefb8`](#insn-00bcefb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcefbc`](#insn-00bcefbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcefd8`](#insn-00bcefd8) → [`00bceff8`](#insn-00bceff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcefe0`](#insn-00bcefe0) → [`00bcf000`](#insn-00bcf000) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceff4`](#insn-00bceff4) → [`00bcf014`](#insn-00bcf014) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceffc`](#insn-00bceffc) → [`00bcf014`](#insn-00bcf014) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcf018`](#insn-00bcf018) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcefb8`](#insn-00bcefb8)

~~~json
{
  "source": "00bcefb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcefbc`](#insn-00bcefbc)

~~~json
{
  "source": "00bcefbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcefd8`](#insn-00bcefd8)

~~~json
{
  "source": "00bcefd8",
  "target": "00bceff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcefe0`](#insn-00bcefe0)

~~~json
{
  "source": "00bcefe0",
  "target": "00bcf000",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceff4`](#insn-00bceff4)

~~~json
{
  "source": "00bceff4",
  "target": "00bcf014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceffc`](#insn-00bceffc)

~~~json
{
  "source": "00bceffc",
  "target": "00bcf014",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcf018`](#insn-00bcf018)

~~~json
{
  "source": "00bcf018",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 009bbaac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `009b8964`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b8/009b8964.md) · 移動量 `+0x3148`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0010.md#compare-58cdcb04e897bee646645d09457fbca9)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "009bbaac",
  "name": "FUN_009bbaac",
  "size": 116,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "28e6781233d41ca6e4f8cb575023477bc527570a02962bc67cab2fba658221f1",
  "source_text_sha256": "28e6781233d41ca6e4f8cb575023477bc527570a02962bc67cab2fba658221f1",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "009bbaac",
        "009bbb1f"
      ]
    ],
    "bytes_sha256": "c96cb3665bb513a09a57093a38fc502c0f231f8700d69faf1a7628dbfc970dbb",
    "instruction_count": 29,
    "instruction_bytes": 116,
    "body_bytes": 116,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 641 bytes

~~~c

void FUN_009bbaac(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  long *plVar2;
  
  plVar2 = *(long **)(param_1 + 0x30);
  *param_2 = &PTR_FUN_00c8e260;
  if (plVar2 == (long *)0x0) {
    param_2[6] = 0;
  }
  else {
    if (plVar2 == (long *)(param_1 + 0x10)) {
      param_2[6] = param_2 + 2;
                    /* WARNING: Could not recover jumptable at 0x009bbb1c. Too many branches */
                    /* WARNING: Treating indirect jump as call */
      (**(code **)(**(long **)(param_1 + 0x30) + 0x18))();
      return;
    }
    uVar1 = (**(code **)(*plVar2 + 0x10))(plVar2);
    param_2[6] = uVar1;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-009bbaac"></a> `009bbaac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-009bbab0"></a> `009bbab0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009bbab4"></a> `009bbab4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-009bbab8"></a> `009bbab8` | `08 18 40 f9` | ldr x8,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-009bbabc"></a> `009bbabc` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-009bbac0"></a> `009bbac0` | `89 16 00 f0` | adrp x9,0xc8e000 | `FALL_THROUGH`
<a id="insn-009bbac4"></a> `009bbac4` | `29 81 09 91` | add x9,x9,#0x260 | `FALL_THROUGH`
<a id="insn-009bbac8"></a> `009bbac8` | `29 04 01 f8` | str x9,[x1], #0x10 | `FALL_THROUGH`
<a id="insn-009bbacc"></a> `009bbacc` | `48 01 00 b4` | cbz x8,0x009bbaf4 | `CONDITIONAL_JUMP`
<a id="insn-009bbad0"></a> `009bbad0` | `09 40 00 91` | add x9,x0,#0x10 | `FALL_THROUGH`
<a id="insn-009bbad4"></a> `009bbad4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-009bbad8"></a> `009bbad8` | `60 01 00 54` | b.eq 0x009bbb04 | `CONDITIONAL_JUMP`
<a id="insn-009bbadc"></a> `009bbadc` | `09 01 40 f9` | ldr x9,[x8] | `FALL_THROUGH`
<a id="insn-009bbae0"></a> `009bbae0` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-009bbae4"></a> `009bbae4` | `29 09 40 f9` | ldr x9,[x9, #0x10] | `FALL_THROUGH`
<a id="insn-009bbae8"></a> `009bbae8` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-009bbaec"></a> `009bbaec` | `60 1a 00 f9` | str x0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-009bbaf0"></a> `009bbaf0` | `02 00 00 14` | b 0x009bbaf8 | `UNCONDITIONAL_JUMP`
<a id="insn-009bbaf4"></a> `009bbaf4` | `7f 1a 00 f9` | str xzr,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-009bbaf8"></a> `009bbaf8` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009bbafc"></a> `009bbafc` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-009bbb00"></a> `009bbb00` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-009bbb04"></a> `009bbb04` | `61 1a 00 f9` | str x1,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-009bbb08"></a> `009bbb08` | `00 18 40 f9` | ldr x0,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-009bbb0c"></a> `009bbb0c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-009bbb10"></a> `009bbb10` | `02 0d 40 f9` | ldr x2,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-009bbb14"></a> `009bbb14` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-009bbb18"></a> `009bbb18` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-009bbb1c"></a> `009bbb1c` | `40 00 1f d6` | br x2 | `COMPUTED_JUMP`

## 基本ブロックと分岐先

- ブロック [`009bbaac`](#insn-009bbaac) 範囲 `[['009bbaac', '009bbacf']]`
  - `CONDITIONAL_JUMP` [`009bbacc`](#insn-009bbacc) → [`009bbaf4`](#insn-009bbaf4)
  - `FALL_THROUGH` [`009bbacc`](#insn-009bbacc) → [`009bbad0`](#insn-009bbad0)
- ブロック [`009bbad0`](#insn-009bbad0) 範囲 `[['009bbad0', '009bbadb']]`
  - `CONDITIONAL_JUMP` [`009bbad8`](#insn-009bbad8) → [`009bbb04`](#insn-009bbb04)
  - `FALL_THROUGH` [`009bbad8`](#insn-009bbad8) → [`009bbadc`](#insn-009bbadc)
- ブロック [`009bbadc`](#insn-009bbadc) 範囲 `[['009bbadc', '009bbaf3']]`
  - `UNCONDITIONAL_JUMP` [`009bbaf0`](#insn-009bbaf0) → [`009bbaf8`](#insn-009bbaf8)
- ブロック [`009bbaf4`](#insn-009bbaf4) 範囲 `[['009bbaf4', '009bbaf7']]`
  - `FALL_THROUGH` [`009bbaf4`](#insn-009bbaf4) → [`009bbaf8`](#insn-009bbaf8)
- ブロック [`009bbaf8`](#insn-009bbaf8) 範囲 `[['009bbaf8', '009bbb03']]`
- ブロック [`009bbb04`](#insn-009bbb04) 範囲 `[['009bbb04', '009bbb1f']]`

## 命令位置別の参照

- [`009bbaac`](#insn-009bbaac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbab0`](#insn-009bbab0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbac8`](#insn-009bbac8) → `00c8e260`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`009bbacc`](#insn-009bbacc) → [`009bbaf4`](#insn-009bbaf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbad8`](#insn-009bbad8) → [`009bbb04`](#insn-009bbb04) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbaf0`](#insn-009bbaf0) → [`009bbaf8`](#insn-009bbaf8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbaf8`](#insn-009bbaf8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbafc`](#insn-009bbafc) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbb14`](#insn-009bbb14) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`009bbb18`](#insn-009bbb18) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`009bbaac`](#insn-009bbaac)

~~~json
{
  "source": "009bbaac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbab0`](#insn-009bbab0)

~~~json
{
  "source": "009bbab0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbac8`](#insn-009bbac8)

~~~json
{
  "source": "009bbac8",
  "target": "00c8e260",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c8e260",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`009bbacc`](#insn-009bbacc)

~~~json
{
  "source": "009bbacc",
  "target": "009bbaf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbad8`](#insn-009bbad8)

~~~json
{
  "source": "009bbad8",
  "target": "009bbb04",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbaf0`](#insn-009bbaf0)

~~~json
{
  "source": "009bbaf0",
  "target": "009bbaf8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbaf8`](#insn-009bbaf8)

~~~json
{
  "source": "009bbaf8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbafc`](#insn-009bbafc)

~~~json
{
  "source": "009bbafc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbb14`](#insn-009bbb14)

~~~json
{
  "source": "009bbb14",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`009bbb18`](#insn-009bbb18)

~~~json
{
  "source": "009bbb18",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

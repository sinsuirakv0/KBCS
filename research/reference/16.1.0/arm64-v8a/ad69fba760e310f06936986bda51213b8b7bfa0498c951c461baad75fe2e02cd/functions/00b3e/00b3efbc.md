# 00b3efbc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0140.md#review-b9d07faa0f4955f1f11f48d8c6aaf10f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b3efbc",
  "name": "FUN_00b3efbc",
  "size": 132,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cf91af40cd62985551808f7fdf5db312c72c7daec84f18bac2ee70661fefa073",
  "source_text_sha256": "cf91af40cd62985551808f7fdf5db312c72c7daec84f18bac2ee70661fefa073",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b3efbc",
        "00b3f03f"
      ]
    ],
    "bytes_sha256": "b4e2a632a33e26e2bd42bbaa5dbc7e8b4b806fa0c9588e4e9d796f31160f6307",
    "instruction_count": 33,
    "instruction_bytes": 132,
    "body_bytes": 132,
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

## 疑似コード / UTF-8 834 bytes

~~~c

void FUN_00b3efbc(long *param_1)

{
  long *plVar1;
  long lVar2;
  long *plVar3;
  
  plVar1 = (long *)param_1[10];
  plVar3 = param_1 + 6;
  if (plVar1 == plVar3) {
    lVar2 = 0x20;
  }
  else {
    if (plVar1 == (long *)0x0) goto LAB_00b3effc;
    lVar2 = 0x28;
    plVar3 = plVar1;
  }
  (**(code **)(*plVar3 + lVar2))();
LAB_00b3effc:
  plVar3 = (long *)param_1[4];
  if (plVar3 == param_1) {
    lVar2 = 0x20;
  }
  else {
    if (plVar3 == (long *)0x0) {
      return;
    }
    lVar2 = 0x28;
    param_1 = plVar3;
  }
                    /* catch() { ... } // from try @ 00b3f588 with catch @ 00b3f020 */
                    /* WARNING: Could not recover jumptable at 0x00b3f030. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (**(code **)(*param_1 + lVar2))(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b3efbc"></a> `00b3efbc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00b3efc0"></a> `00b3efc0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3efc4"></a> `00b3efc4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00b3efc8"></a> `00b3efc8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b3efcc"></a> `00b3efcc` | `00 28 40 f9` | ldr x0,[x0, #0x50] | `FALL_THROUGH`
<a id="insn-00b3efd0"></a> `00b3efd0` | `69 c2 00 91` | add x9,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00b3efd4"></a> `00b3efd4` | `1f 00 09 eb` | cmp x0,x9 | `FALL_THROUGH`
<a id="insn-00b3efd8"></a> `00b3efd8` | `80 00 00 54` | b.eq 0x00b3efe8 | `CONDITIONAL_JUMP`
<a id="insn-00b3efdc"></a> `00b3efdc` | `00 01 00 b4` | cbz x0,0x00b3effc | `CONDITIONAL_JUMP`
<a id="insn-00b3efe0"></a> `00b3efe0` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3efe4"></a> `00b3efe4` | `03 00 00 14` | b 0x00b3eff0 | `UNCONDITIONAL_JUMP`
<a id="insn-00b3efe8"></a> `00b3efe8` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3efec"></a> `00b3efec` | `e0 03 09 aa` | mov x0,x9 | `FALL_THROUGH`
<a id="insn-00b3eff0"></a> `00b3eff0` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00b3eff4"></a> `00b3eff4` | `28 69 68 f8` | ldr x8,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3eff8"></a> `00b3eff8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b3effc"></a> `00b3effc` | `69 12 40 f9` | ldr x9,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00b3f000"></a> `00b3f000` | `3f 01 13 eb` | cmp x9,x19 | `FALL_THROUGH`
<a id="insn-00b3f004"></a> `00b3f004` | `a0 00 00 54` | b.eq 0x00b3f018 | `CONDITIONAL_JUMP`
<a id="insn-00b3f008"></a> `00b3f008` | `69 01 00 b4` | cbz x9,0x00b3f034 | `CONDITIONAL_JUMP`
<a id="insn-00b3f00c"></a> `00b3f00c` | `08 05 80 52` | mov w8,#0x28 | `FALL_THROUGH`
<a id="insn-00b3f010"></a> `00b3f010` | `f3 03 09 aa` | mov x19,x9 | `FALL_THROUGH`
<a id="insn-00b3f014"></a> `00b3f014` | `02 00 00 14` | b 0x00b3f01c | `UNCONDITIONAL_JUMP`
<a id="insn-00b3f018"></a> `00b3f018` | `08 04 80 52` | mov w8,#0x20 | `FALL_THROUGH`
<a id="insn-00b3f01c"></a> `00b3f01c` | `69 02 40 f9` | ldr x9,[x19] | `FALL_THROUGH`
<a id="insn-00b3f020"></a> `00b3f020` | `21 69 68 f8` | ldr x1,[x9, x8, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00b3f024"></a> `00b3f024` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b3f028"></a> `00b3f028` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3f02c"></a> `00b3f02c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b3f030"></a> `00b3f030` | `20 00 1f d6` | br x1 | `COMPUTED_JUMP`
<a id="insn-00b3f034"></a> `00b3f034` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b3f038"></a> `00b3f038` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00b3f03c"></a> `00b3f03c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b3efbc`](#insn-00b3efbc) 範囲 `[['00b3efbc', '00b3efdb']]`
  - `CONDITIONAL_JUMP` [`00b3efd8`](#insn-00b3efd8) → [`00b3efe8`](#insn-00b3efe8)
  - `FALL_THROUGH` [`00b3efd8`](#insn-00b3efd8) → [`00b3efdc`](#insn-00b3efdc)
- ブロック [`00b3efdc`](#insn-00b3efdc) 範囲 `[['00b3efdc', '00b3efdf']]`
  - `CONDITIONAL_JUMP` [`00b3efdc`](#insn-00b3efdc) → [`00b3effc`](#insn-00b3effc)
  - `FALL_THROUGH` [`00b3efdc`](#insn-00b3efdc) → [`00b3efe0`](#insn-00b3efe0)
- ブロック [`00b3efe0`](#insn-00b3efe0) 範囲 `[['00b3efe0', '00b3efe7']]`
  - `UNCONDITIONAL_JUMP` [`00b3efe4`](#insn-00b3efe4) → [`00b3eff0`](#insn-00b3eff0)
- ブロック [`00b3efe8`](#insn-00b3efe8) 範囲 `[['00b3efe8', '00b3efef']]`
  - `FALL_THROUGH` [`00b3efec`](#insn-00b3efec) → [`00b3eff0`](#insn-00b3eff0)
- ブロック [`00b3eff0`](#insn-00b3eff0) 範囲 `[['00b3eff0', '00b3effb']]`
  - `FALL_THROUGH` [`00b3eff8`](#insn-00b3eff8) → [`00b3effc`](#insn-00b3effc)
- ブロック [`00b3effc`](#insn-00b3effc) 範囲 `[['00b3effc', '00b3f007']]`
  - `CONDITIONAL_JUMP` [`00b3f004`](#insn-00b3f004) → [`00b3f018`](#insn-00b3f018)
  - `FALL_THROUGH` [`00b3f004`](#insn-00b3f004) → [`00b3f008`](#insn-00b3f008)
- ブロック [`00b3f008`](#insn-00b3f008) 範囲 `[['00b3f008', '00b3f00b']]`
  - `CONDITIONAL_JUMP` [`00b3f008`](#insn-00b3f008) → [`00b3f034`](#insn-00b3f034)
  - `FALL_THROUGH` [`00b3f008`](#insn-00b3f008) → [`00b3f00c`](#insn-00b3f00c)
- ブロック [`00b3f00c`](#insn-00b3f00c) 範囲 `[['00b3f00c', '00b3f017']]`
  - `UNCONDITIONAL_JUMP` [`00b3f014`](#insn-00b3f014) → [`00b3f01c`](#insn-00b3f01c)
- ブロック [`00b3f018`](#insn-00b3f018) 範囲 `[['00b3f018', '00b3f01b']]`
  - `FALL_THROUGH` [`00b3f018`](#insn-00b3f018) → [`00b3f01c`](#insn-00b3f01c)
- ブロック [`00b3f01c`](#insn-00b3f01c) 範囲 `[['00b3f01c', '00b3f01f']]`
  - `FALL_THROUGH` [`00b3f01c`](#insn-00b3f01c) → [`00b3f020`](#insn-00b3f020)
- ブロック [`00b3f020`](#insn-00b3f020) 範囲 `[['00b3f020', '00b3f033']]`
- ブロック [`00b3f034`](#insn-00b3f034) 範囲 `[['00b3f034', '00b3f03f']]`

## 命令位置別の参照

- [`00b3efbc`](#insn-00b3efbc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3efc0`](#insn-00b3efc0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3efd8`](#insn-00b3efd8) → [`00b3efe8`](#insn-00b3efe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3efdc`](#insn-00b3efdc) → [`00b3effc`](#insn-00b3effc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3efe4`](#insn-00b3efe4) → [`00b3eff0`](#insn-00b3eff0) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f004`](#insn-00b3f004) → [`00b3f018`](#insn-00b3f018) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f008`](#insn-00b3f008) → [`00b3f034`](#insn-00b3f034) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f014`](#insn-00b3f014) → [`00b3f01c`](#insn-00b3f01c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f028`](#insn-00b3f028) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f02c`](#insn-00b3f02c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f034`](#insn-00b3f034) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b3f038`](#insn-00b3f038) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b3efbc`](#insn-00b3efbc)

~~~json
{
  "source": "00b3efbc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3efc0`](#insn-00b3efc0)

~~~json
{
  "source": "00b3efc0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3efd8`](#insn-00b3efd8)

~~~json
{
  "source": "00b3efd8",
  "target": "00b3efe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3efdc`](#insn-00b3efdc)

~~~json
{
  "source": "00b3efdc",
  "target": "00b3effc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3efe4`](#insn-00b3efe4)

~~~json
{
  "source": "00b3efe4",
  "target": "00b3eff0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f004`](#insn-00b3f004)

~~~json
{
  "source": "00b3f004",
  "target": "00b3f018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f008`](#insn-00b3f008)

~~~json
{
  "source": "00b3f008",
  "target": "00b3f034",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f014`](#insn-00b3f014)

~~~json
{
  "source": "00b3f014",
  "target": "00b3f01c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f028`](#insn-00b3f028)

~~~json
{
  "source": "00b3f028",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f02c`](#insn-00b3f02c)

~~~json
{
  "source": "00b3f02c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f034`](#insn-00b3f034)

~~~json
{
  "source": "00b3f034",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b3f038`](#insn-00b3f038)

~~~json
{
  "source": "00b3f038",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

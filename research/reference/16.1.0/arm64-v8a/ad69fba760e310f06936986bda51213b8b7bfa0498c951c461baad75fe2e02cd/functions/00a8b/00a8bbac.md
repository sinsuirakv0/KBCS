# 00a8bbac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a88854`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88854.md) · 移動量 `+0x3358`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0022.md#compare-b8f39a273ec7e68343474eb6adba26de)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a8bbac",
  "name": "FUN_00a8bbac",
  "size": 76,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8619c61ff5f1f01b6c13f31d56db179578dff8cd96e8d5faff1b01fe85f00525",
  "source_text_sha256": "8619c61ff5f1f01b6c13f31d56db179578dff8cd96e8d5faff1b01fe85f00525",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a8bbac",
        "00a8bbf7"
      ]
    ],
    "bytes_sha256": "df6ef27c505125914c330dab078631083cb56a25939cac12e0e17ff6b316e26b",
    "instruction_count": 19,
    "instruction_bytes": 76,
    "body_bytes": 76,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a8babc](../00a8b/00a8babc.md)

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 406 bytes

~~~c

void FUN_00a8bbac(undefined8 *param_1)

{
  void *__ptr;
  void *__ptr_00;
  
  __ptr_00 = (void *)*param_1;
  *param_1 = 0;
  if (__ptr_00 != (void *)0x0) {
    if ((*(char *)(param_1 + 2) != '\0') &&
       (__ptr = *(void **)((long)__ptr_00 + 0x28), __ptr != (void *)0x0)) {
      *(void **)((long)__ptr_00 + 0x30) = __ptr;
      _ZdlPv(__ptr);
    }
    _ZdlPv(__ptr_00);
    return;
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a8bbac"></a> `00a8bbac` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00a8bbb0"></a> `00a8bbb0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bbb4"></a> `00a8bbb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a8bbb8"></a> `00a8bbb8` | `13 00 40 f9` | ldr x19,[x0] | `FALL_THROUGH`
<a id="insn-00a8bbbc"></a> `00a8bbbc` | `1f 00 00 f9` | str xzr,[x0] | `FALL_THROUGH`
<a id="insn-00a8bbc0"></a> `00a8bbc0` | `73 01 00 b4` | cbz x19,0x00a8bbec | `CONDITIONAL_JUMP`
<a id="insn-00a8bbc4"></a> `00a8bbc4` | `08 40 40 39` | ldrb w8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bbc8"></a> `00a8bbc8` | `a8 00 00 34` | cbz w8,0x00a8bbdc | `CONDITIONAL_JUMP`
<a id="insn-00a8bbcc"></a> `00a8bbcc` | `60 16 40 f9` | ldr x0,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00a8bbd0"></a> `00a8bbd0` | `60 00 00 b4` | cbz x0,0x00a8bbdc | `CONDITIONAL_JUMP`
<a id="insn-00a8bbd4"></a> `00a8bbd4` | `60 1a 00 f9` | str x0,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-00a8bbd8"></a> `00a8bbd8` | `ca 43 07 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a8bbdc"></a> `00a8bbdc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a8bbe0"></a> `00a8bbe0` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bbe4"></a> `00a8bbe4` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a8bbe8"></a> `00a8bbe8` | `c6 43 07 14` | b 0x00c5cb00 | `CALL_TERMINATOR`
<a id="insn-00a8bbec"></a> `00a8bbec` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a8bbf0"></a> `00a8bbf0` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a8bbf4"></a> `00a8bbf4` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a8bbac`](#insn-00a8bbac) 範囲 `[['00a8bbac', '00a8bbc3']]`
  - `CONDITIONAL_JUMP` [`00a8bbc0`](#insn-00a8bbc0) → [`00a8bbec`](#insn-00a8bbec)
  - `FALL_THROUGH` [`00a8bbc0`](#insn-00a8bbc0) → [`00a8bbc4`](#insn-00a8bbc4)
- ブロック [`00a8bbc4`](#insn-00a8bbc4) 範囲 `[['00a8bbc4', '00a8bbcb']]`
  - `CONDITIONAL_JUMP` [`00a8bbc8`](#insn-00a8bbc8) → [`00a8bbdc`](#insn-00a8bbdc)
  - `FALL_THROUGH` [`00a8bbc8`](#insn-00a8bbc8) → [`00a8bbcc`](#insn-00a8bbcc)
- ブロック [`00a8bbcc`](#insn-00a8bbcc) 範囲 `[['00a8bbcc', '00a8bbd3']]`
  - `CONDITIONAL_JUMP` [`00a8bbd0`](#insn-00a8bbd0) → [`00a8bbdc`](#insn-00a8bbdc)
  - `FALL_THROUGH` [`00a8bbd0`](#insn-00a8bbd0) → [`00a8bbd4`](#insn-00a8bbd4)
- ブロック [`00a8bbd4`](#insn-00a8bbd4) 範囲 `[['00a8bbd4', '00a8bbdb']]`
  - `FALL_THROUGH` [`00a8bbd8`](#insn-00a8bbd8) → [`00a8bbdc`](#insn-00a8bbdc)
- ブロック [`00a8bbdc`](#insn-00a8bbdc) 範囲 `[['00a8bbdc', '00a8bbeb']]`
- ブロック [`00a8bbec`](#insn-00a8bbec) 範囲 `[['00a8bbec', '00a8bbf7']]`

## 命令位置別の参照

- [`00a8bbac`](#insn-00a8bbac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbb0`](#insn-00a8bbb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbc0`](#insn-00a8bbc0) → [`00a8bbec`](#insn-00a8bbec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbc8`](#insn-00a8bbc8) → [`00a8bbdc`](#insn-00a8bbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbd0`](#insn-00a8bbd0) → [`00a8bbdc`](#insn-00a8bbdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbd8`](#insn-00a8bbd8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbe0`](#insn-00a8bbe0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbe4`](#insn-00a8bbe4) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbe8`](#insn-00a8bbe8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbec`](#insn-00a8bbec) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a8bbf0`](#insn-00a8bbf0) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a8bbac`](#insn-00a8bbac)

~~~json
{
  "source": "00a8bbac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbb0`](#insn-00a8bbb0)

~~~json
{
  "source": "00a8bbb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbc0`](#insn-00a8bbc0)

~~~json
{
  "source": "00a8bbc0",
  "target": "00a8bbec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbc8`](#insn-00a8bbc8)

~~~json
{
  "source": "00a8bbc8",
  "target": "00a8bbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbd0`](#insn-00a8bbd0)

~~~json
{
  "source": "00a8bbd0",
  "target": "00a8bbdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbd8`](#insn-00a8bbd8)

~~~json
{
  "source": "00a8bbd8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bbe0`](#insn-00a8bbe0)

~~~json
{
  "source": "00a8bbe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbe4`](#insn-00a8bbe4)

~~~json
{
  "source": "00a8bbe4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbe8`](#insn-00a8bbe8)

~~~json
{
  "source": "00a8bbe8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a8bbec`](#insn-00a8bbec)

~~~json
{
  "source": "00a8bbec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a8bbf0`](#insn-00a8bbf0)

~~~json
{
  "source": "00a8bbf0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

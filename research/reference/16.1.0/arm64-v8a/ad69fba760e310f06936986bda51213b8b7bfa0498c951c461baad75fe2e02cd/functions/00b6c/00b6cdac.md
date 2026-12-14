# 00b6cdac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b69470`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0068.md#compare-1199dd791a8cf979a64688a4e65246db)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b6cdac",
  "name": "_ZN8firebase3App31SetDataCollectionDefaultEnabledEb",
  "size": 116,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "097f5b5202660f00260907523cb028739ed75f303d60218a1eeb3deac227c1cd",
  "source_text_sha256": "097f5b5202660f00260907523cb028739ed75f303d60218a1eeb3deac227c1cd",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b6cdac",
        "00b6ce1f"
      ]
    ],
    "bytes_sha256": "466fe7e0a39033d139999bae3318048cdb6a37514dc0bfa51535f04dadfd3ad1",
    "instruction_count": 29,
    "instruction_bytes": 116,
    "body_bytes": 116,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [0057728c](../00577/0057728c.md)
- [00c5f8f0](../00c5f/00c5f8f0.md)
- [00c5fbb0](../00c5f/00c5fbb0.md)
- [00c60010](../00c60/00c60010.md)

## 関連文字列（未確認候補）

~~~text
"App::SetDataCollectionDefaultEnabled() is not supported by this version of the Firebase Android library. Please update your project's Firebase Android dependencies to firebase-core:16.0.0 or higher and try again."
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 717 bytes

~~~c

void _ZN8firebase3App31SetDataCollectionDefaultEnabledEb(long param_1,uint param_2)

{
  undefined8 uVar1;
  
  if (DAT_01156250 != 0) {
    uVar1 = _ZN8firebase4util19GetThreadsafeJNIEnvEP7_JavaVM(**(undefined8 **)(param_1 + 0x110));
    FUN_0057728c(uVar1,*(undefined8 *)(*(long *)(param_1 + 0x110) + 8),DAT_01156250,param_2 & 1);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(uVar1);
    return;
  }
  _ZN8firebase8LogErrorEPKcz
            (
            "App::SetDataCollectionDefaultEnabled() is not supported by this version of the Firebase Android library. Please update your project\'s Firebase Android dependencies to firebase-core:16.0.0 or higher and try again."
            );
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b6cdac"></a> `00b6cdac` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b6cdb0"></a> `00b6cdb0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b6cdb4"></a> `00b6cdb4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b6cdb8"></a> `00b6cdb8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b6cdbc"></a> `00b6cdbc` | `56 2f 00 d0` | adrp x22,0x1156000 | `FALL_THROUGH`
<a id="insn-00b6cdc0"></a> `00b6cdc0` | `c8 2a 41 f9` | ldr x8,[x22, #0x250] | `FALL_THROUGH`
<a id="insn-00b6cdc4"></a> `00b6cdc4` | `28 02 00 b4` | cbz x8,0x00b6ce08 | `CONDITIONAL_JUMP`
<a id="insn-00b6cdc8"></a> `00b6cdc8` | `08 88 40 f9` | ldr x8,[x0, #0x110] | `FALL_THROUGH`
<a id="insn-00b6cdcc"></a> `00b6cdcc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00b6cdd0"></a> `00b6cdd0` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00b6cdd4"></a> `00b6cdd4` | `00 01 40 f9` | ldr x0,[x8] | `FALL_THROUGH`
<a id="insn-00b6cdd8"></a> `00b6cdd8` | `8e cc 03 94` | bl 0x00c60010 | `UNCONDITIONAL_CALL`
<a id="insn-00b6cddc"></a> `00b6cddc` | `88 8a 40 f9` | ldr x8,[x20, #0x110] | `FALL_THROUGH`
<a id="insn-00b6cde0"></a> `00b6cde0` | `c2 2a 41 f9` | ldr x2,[x22, #0x250] | `FALL_THROUGH`
<a id="insn-00b6cde4"></a> `00b6cde4` | `63 02 00 12` | and w3,w19,#0x1 | `FALL_THROUGH`
<a id="insn-00b6cde8"></a> `00b6cde8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00b6cdec"></a> `00b6cdec` | `01 05 40 f9` | ldr x1,[x8, #0x8] | `FALL_THROUGH`
<a id="insn-00b6cdf0"></a> `00b6cdf0` | `27 29 e8 97` | bl 0x0057728c | `UNCONDITIONAL_CALL`
<a id="insn-00b6cdf4"></a> `00b6cdf4` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b6cdf8"></a> `00b6cdf8` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b6cdfc"></a> `00b6cdfc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00b6ce00"></a> `00b6ce00` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b6ce04"></a> `00b6ce04` | `6b cb 03 14` | b 0x00c5fbb0 | `CALL_TERMINATOR`
<a id="insn-00b6ce08"></a> `00b6ce08` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b6ce0c"></a> `00b6ce0c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b6ce10"></a> `00b6ce10` | `80 ba ff b0` | adrp x0,0x2bd000 | `FALL_THROUGH`
<a id="insn-00b6ce14"></a> `00b6ce14` | `00 d8 3d 91` | add x0,x0,#0xf76 | `FALL_THROUGH`
<a id="insn-00b6ce18"></a> `00b6ce18` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b6ce1c"></a> `00b6ce1c` | `b5 ca 03 14` | b 0x00c5f8f0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b6cdac`](#insn-00b6cdac) 範囲 `[['00b6cdac', '00b6cdc7']]`
  - `CONDITIONAL_JUMP` [`00b6cdc4`](#insn-00b6cdc4) → [`00b6ce08`](#insn-00b6ce08)
  - `FALL_THROUGH` [`00b6cdc4`](#insn-00b6cdc4) → [`00b6cdc8`](#insn-00b6cdc8)
- ブロック [`00b6cdc8`](#insn-00b6cdc8) 範囲 `[['00b6cdc8', '00b6ce07']]`
- ブロック [`00b6ce08`](#insn-00b6ce08) 範囲 `[['00b6ce08', '00b6ce1f']]`

## 命令位置別の参照

- [`00b6cdac`](#insn-00b6cdac) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdb0`](#insn-00b6cdb0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdb4`](#insn-00b6cdb4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdc0`](#insn-00b6cdc0) → `01156250`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b6cdc4`](#insn-00b6cdc4) → [`00b6ce08`](#insn-00b6ce08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdd8`](#insn-00b6cdd8) → [`00c60010`](../00c60/00c60010.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60010` · 推定シンボル `None` · 推定型 `None`
- [`00b6cde0`](#insn-00b6cde0) → `01156250`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b6cdf0`](#insn-00b6cdf0) → [`0057728c`](../00577/0057728c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0057728c` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdf4`](#insn-00b6cdf4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6cdf8`](#insn-00b6cdf8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ce04`](#insn-00b6ce04) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00b6ce08`](#insn-00b6ce08) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ce0c`](#insn-00b6ce0c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ce14`](#insn-00b6ce14) → `002bdf76`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00b6ce1c`](#insn-00b6ce1c) → [`00c5f8f0`](../00c5f/00c5f8f0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8f0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b6cdac`](#insn-00b6cdac)

~~~json
{
  "source": "00b6cdac",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6cdb0`](#insn-00b6cdb0)

~~~json
{
  "source": "00b6cdb0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6cdb4`](#insn-00b6cdb4)

~~~json
{
  "source": "00b6cdb4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6cdc0`](#insn-00b6cdc0)

~~~json
{
  "source": "00b6cdc0",
  "target": "01156250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b6cdc4`](#insn-00b6cdc4)

~~~json
{
  "source": "00b6cdc4",
  "target": "00b6ce08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6cdd8`](#insn-00b6cdd8)

~~~json
{
  "source": "00b6cdd8",
  "target": "00c60010",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b6cde0`](#insn-00b6cde0)

~~~json
{
  "source": "00b6cde0",
  "target": "01156250",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156250",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b6cdf0`](#insn-00b6cdf0)

~~~json
{
  "source": "00b6cdf0",
  "target": "0057728c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b6cdf4`](#insn-00b6cdf4)

~~~json
{
  "source": "00b6cdf4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6cdf8`](#insn-00b6cdf8)

~~~json
{
  "source": "00b6cdf8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ce04`](#insn-00b6ce04)

~~~json
{
  "source": "00b6ce04",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b6ce08`](#insn-00b6ce08)

~~~json
{
  "source": "00b6ce08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ce0c`](#insn-00b6ce0c)

~~~json
{
  "source": "00b6ce0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ce14`](#insn-00b6ce14)

~~~json
{
  "source": "00b6ce14",
  "target": "002bdf76",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bdf76",
  "offset": 0,
  "size": 213,
  "datatype": "string",
  "bytes": "4170703a3a53657444617461436f6c6c656374696f6e44656661756c74456e61",
  "capture_start": "002bdf76",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00b6ce1c`](#insn-00b6ce1c)

~~~json
{
  "source": "00b6ce1c",
  "target": "00c5f8f0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

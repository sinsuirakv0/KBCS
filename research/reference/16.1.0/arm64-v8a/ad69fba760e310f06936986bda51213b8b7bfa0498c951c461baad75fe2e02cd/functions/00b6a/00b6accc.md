# 00b6accc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b67390`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0068.md#compare-6d18cb71cb6df3093911d73a35e0977c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b6accc",
  "name": "_ZN8firebase17version_registrar15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c2be31e6ec13c5f983035790215593bf00ea333b443df3734b1d523754297965",
  "source_text_sha256": "c2be31e6ec13c5f983035790215593bf00ea333b443df3734b1d523754297965",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b6accc",
        "00b6ad37"
      ]
    ],
    "bytes_sha256": "ac404a401339e0195a413f84d22b5cc020463936a208a2b3f30d350632e87c9b",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5fbb0](../00c5f/00c5fbb0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 488 bytes

~~~c

bool _ZN8firebase17version_registrar15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156310 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156308,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156310 = iVar2 == 0;
    bVar1 = (bool)DAT_01156310;
  }
  else {
    bVar1 = false;
  }
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b6accc"></a> `00b6accc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00b6acd0"></a> `00b6acd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b6acd4"></a> `00b6acd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b6acd8"></a> `00b6acd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00b6acdc"></a> `00b6acdc` | `75 2f 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00b6ace0"></a> `00b6ace0` | `a8 42 4c 39` | ldrb w8,[x21, #0x310] | `FALL_THROUGH`
<a id="insn-00b6ace4"></a> `00b6ace4` | `68 00 00 34` | cbz w8,0x00b6acf0 | `CONDITIONAL_JUMP`
<a id="insn-00b6ace8"></a> `00b6ace8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00b6acec"></a> `00b6acec` | `0f 00 00 14` | b 0x00b6ad28 | `UNCONDITIONAL_JUMP`
<a id="insn-00b6acf0"></a> `00b6acf0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00b6acf4"></a> `00b6acf4` | `69 2f 00 90` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00b6acf8"></a> `00b6acf8` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00b6acfc"></a> `00b6acfc` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00b6ad00"></a> `00b6ad00` | `21 85 41 f9` | ldr x1,[x9, #0x308] | `FALL_THROUGH`
<a id="insn-00b6ad04"></a> `00b6ad04` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00b6ad08"></a> `00b6ad08` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00b6ad0c"></a> `00b6ad0c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00b6ad10"></a> `00b6ad10` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00b6ad14"></a> `00b6ad14` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00b6ad18"></a> `00b6ad18` | `a6 d3 03 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00b6ad1c"></a> `00b6ad1c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00b6ad20"></a> `00b6ad20` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00b6ad24"></a> `00b6ad24` | `a0 42 0c 39` | strb w0,[x21, #0x310] | `FALL_THROUGH`
<a id="insn-00b6ad28"></a> `00b6ad28` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00b6ad2c"></a> `00b6ad2c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00b6ad30"></a> `00b6ad30` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00b6ad34"></a> `00b6ad34` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b6accc`](#insn-00b6accc) 範囲 `[['00b6accc', '00b6ace7']]`
  - `CONDITIONAL_JUMP` [`00b6ace4`](#insn-00b6ace4) → [`00b6acf0`](#insn-00b6acf0)
  - `FALL_THROUGH` [`00b6ace4`](#insn-00b6ace4) → [`00b6ace8`](#insn-00b6ace8)
- ブロック [`00b6ace8`](#insn-00b6ace8) 範囲 `[['00b6ace8', '00b6acef']]`
  - `UNCONDITIONAL_JUMP` [`00b6acec`](#insn-00b6acec) → [`00b6ad28`](#insn-00b6ad28)
- ブロック [`00b6acf0`](#insn-00b6acf0) 範囲 `[['00b6acf0', '00b6ad27']]`
  - `FALL_THROUGH` [`00b6ad24`](#insn-00b6ad24) → [`00b6ad28`](#insn-00b6ad28)
- ブロック [`00b6ad28`](#insn-00b6ad28) 範囲 `[['00b6ad28', '00b6ad37']]`

## 命令位置別の参照

- [`00b6accc`](#insn-00b6accc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6acd0`](#insn-00b6acd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6acd4`](#insn-00b6acd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ace0`](#insn-00b6ace0) → `01156310`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b6ace4`](#insn-00b6ace4) → [`00b6acf0`](#insn-00b6acf0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6acec`](#insn-00b6acec) → [`00b6ad28`](#insn-00b6ad28) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ad00`](#insn-00b6ad00) → `01156308`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00b6ad18`](#insn-00b6ad18) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00b6ad24`](#insn-00b6ad24) → `01156310`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00b6ad28`](#insn-00b6ad28) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b6ad2c`](#insn-00b6ad2c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b6accc`](#insn-00b6accc)

~~~json
{
  "source": "00b6accc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6acd0`](#insn-00b6acd0)

~~~json
{
  "source": "00b6acd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6acd4`](#insn-00b6acd4)

~~~json
{
  "source": "00b6acd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ace0`](#insn-00b6ace0)

~~~json
{
  "source": "00b6ace0",
  "target": "01156310",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156310",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b6ace4`](#insn-00b6ace4)

~~~json
{
  "source": "00b6ace4",
  "target": "00b6acf0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6acec`](#insn-00b6acec)

~~~json
{
  "source": "00b6acec",
  "target": "00b6ad28",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ad00`](#insn-00b6ad00)

~~~json
{
  "source": "00b6ad00",
  "target": "01156308",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156308",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b6ad18`](#insn-00b6ad18)

~~~json
{
  "source": "00b6ad18",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00b6ad24`](#insn-00b6ad24)

~~~json
{
  "source": "00b6ad24",
  "target": "01156310",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156310",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00b6ad28`](#insn-00b6ad28)

~~~json
{
  "source": "00b6ad28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b6ad2c`](#insn-00b6ad2c)

~~~json
{
  "source": "00b6ad2c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

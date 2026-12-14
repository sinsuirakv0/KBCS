# 00bdbffc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd86c0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0077.md#compare-9f5b8fc02cde3cec8983dc0dad71606f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbffc",
  "name": "_ZN8firebase4auth21oauthprovider_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e77118698b37a40f609b75ab0ab96ac080b78dbc2eeb262415799b4785439e05",
  "source_text_sha256": "e77118698b37a40f609b75ab0ab96ac080b78dbc2eeb262415799b4785439e05",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbffc",
        "00bdc067"
      ]
    ],
    "bytes_sha256": "fa64d8f672ee565727c40d819c19308fb906bba6a45042362b81b4d396b3bb23",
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

## 疑似コード / UTF-8 497 bytes

~~~c

bool _ZN8firebase4auth21oauthprovider_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156db8 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156db0,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156db8 = iVar2 == 0;
    bVar1 = (bool)DAT_01156db8;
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
<a id="insn-00bdbffc"></a> `00bdbffc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdc000"></a> `00bdc000` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc004"></a> `00bdc004` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc008"></a> `00bdc008` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdc00c"></a> `00bdc00c` | `d5 2b 00 d0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdc010"></a> `00bdc010` | `a8 e2 76 39` | ldrb w8,[x21, #0xdb8] | `FALL_THROUGH`
<a id="insn-00bdc014"></a> `00bdc014` | `68 00 00 34` | cbz w8,0x00bdc020 | `CONDITIONAL_JUMP`
<a id="insn-00bdc018"></a> `00bdc018` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdc01c"></a> `00bdc01c` | `0f 00 00 14` | b 0x00bdc058 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdc020"></a> `00bdc020` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdc024"></a> `00bdc024` | `c9 2b 00 d0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdc028"></a> `00bdc028` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bdc02c"></a> `00bdc02c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bdc030"></a> `00bdc030` | `21 d9 46 f9` | ldr x1,[x9, #0xdb0] | `FALL_THROUGH`
<a id="insn-00bdc034"></a> `00bdc034` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bdc038"></a> `00bdc038` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdc03c"></a> `00bdc03c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdc040"></a> `00bdc040` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdc044"></a> `00bdc044` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdc048"></a> `00bdc048` | `da 0e 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdc04c"></a> `00bdc04c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bdc050"></a> `00bdc050` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdc054"></a> `00bdc054` | `a0 e2 36 39` | strb w0,[x21, #0xdb8] | `FALL_THROUGH`
<a id="insn-00bdc058"></a> `00bdc058` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdc05c"></a> `00bdc05c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdc060"></a> `00bdc060` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdc064"></a> `00bdc064` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbffc`](#insn-00bdbffc) 範囲 `[['00bdbffc', '00bdc017']]`
  - `CONDITIONAL_JUMP` [`00bdc014`](#insn-00bdc014) → [`00bdc020`](#insn-00bdc020)
  - `FALL_THROUGH` [`00bdc014`](#insn-00bdc014) → [`00bdc018`](#insn-00bdc018)
- ブロック [`00bdc018`](#insn-00bdc018) 範囲 `[['00bdc018', '00bdc01f']]`
  - `UNCONDITIONAL_JUMP` [`00bdc01c`](#insn-00bdc01c) → [`00bdc058`](#insn-00bdc058)
- ブロック [`00bdc020`](#insn-00bdc020) 範囲 `[['00bdc020', '00bdc057']]`
  - `FALL_THROUGH` [`00bdc054`](#insn-00bdc054) → [`00bdc058`](#insn-00bdc058)
- ブロック [`00bdc058`](#insn-00bdc058) 範囲 `[['00bdc058', '00bdc067']]`

## 命令位置別の参照

- [`00bdbffc`](#insn-00bdbffc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc000`](#insn-00bdc000) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc004`](#insn-00bdc004) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc010`](#insn-00bdc010) → `01156db8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdc014`](#insn-00bdc014) → [`00bdc020`](#insn-00bdc020) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc01c`](#insn-00bdc01c) → [`00bdc058`](#insn-00bdc058) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc030`](#insn-00bdc030) → `01156db0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdc048`](#insn-00bdc048) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdc054`](#insn-00bdc054) → `01156db8`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdc058`](#insn-00bdc058) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdc05c`](#insn-00bdc05c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbffc`](#insn-00bdbffc)

~~~json
{
  "source": "00bdbffc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc000`](#insn-00bdc000)

~~~json
{
  "source": "00bdc000",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc004`](#insn-00bdc004)

~~~json
{
  "source": "00bdc004",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc010`](#insn-00bdc010)

~~~json
{
  "source": "00bdc010",
  "target": "01156db8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156db8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc014`](#insn-00bdc014)

~~~json
{
  "source": "00bdc014",
  "target": "00bdc020",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc01c`](#insn-00bdc01c)

~~~json
{
  "source": "00bdc01c",
  "target": "00bdc058",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc030`](#insn-00bdc030)

~~~json
{
  "source": "00bdc030",
  "target": "01156db0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156db0",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc048`](#insn-00bdc048)

~~~json
{
  "source": "00bdc048",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdc054`](#insn-00bdc054)

~~~json
{
  "source": "00bdc054",
  "target": "01156db8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156db8",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdc058`](#insn-00bdc058)

~~~json
{
  "source": "00bdc058",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdc05c`](#insn-00bdc05c)

~~~json
{
  "source": "00bdc05c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

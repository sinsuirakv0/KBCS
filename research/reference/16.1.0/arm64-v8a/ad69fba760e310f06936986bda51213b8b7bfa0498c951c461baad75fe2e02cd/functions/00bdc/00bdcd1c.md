# 00bdcd1c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd93e0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/alignment_unresolved-0017.md#compare-e5a2c48743666d9e0347426ae8a0e916)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdcd1c",
  "name": "_ZN8firebase4auth8jniphone15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "e33296ddb2ccf6c887d67c57875deaed388a74ca181a25014d73693848bef04a",
  "source_text_sha256": "e33296ddb2ccf6c887d67c57875deaed388a74ca181a25014d73693848bef04a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdcd1c",
        "00bdcd87"
      ]
    ],
    "bytes_sha256": "9727740f260163c2eb1ed8d765a17cbf09d448a6305c9e219ac8f50a3f8b9688",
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

## 疑似コード / UTF-8 483 bytes

~~~c

bool _ZN8firebase4auth8jniphone15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156e68 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156e60,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156e68 = iVar2 == 0;
    bVar1 = (bool)DAT_01156e68;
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
<a id="insn-00bdcd1c"></a> `00bdcd1c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdcd20"></a> `00bdcd20` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcd24"></a> `00bdcd24` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdcd28"></a> `00bdcd28` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdcd2c"></a> `00bdcd2c` | `d5 2b 00 d0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcd30"></a> `00bdcd30` | `a8 a2 79 39` | ldrb w8,[x21, #0xe68] | `FALL_THROUGH`
<a id="insn-00bdcd34"></a> `00bdcd34` | `68 00 00 34` | cbz w8,0x00bdcd40 | `CONDITIONAL_JUMP`
<a id="insn-00bdcd38"></a> `00bdcd38` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdcd3c"></a> `00bdcd3c` | `0f 00 00 14` | b 0x00bdcd78 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdcd40"></a> `00bdcd40` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdcd44"></a> `00bdcd44` | `c9 2b 00 d0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdcd48"></a> `00bdcd48` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bdcd4c"></a> `00bdcd4c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bdcd50"></a> `00bdcd50` | `21 31 47 f9` | ldr x1,[x9, #0xe60] | `FALL_THROUGH`
<a id="insn-00bdcd54"></a> `00bdcd54` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bdcd58"></a> `00bdcd58` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdcd5c"></a> `00bdcd5c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdcd60"></a> `00bdcd60` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdcd64"></a> `00bdcd64` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdcd68"></a> `00bdcd68` | `92 0b 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdcd6c"></a> `00bdcd6c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bdcd70"></a> `00bdcd70` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdcd74"></a> `00bdcd74` | `a0 a2 39 39` | strb w0,[x21, #0xe68] | `FALL_THROUGH`
<a id="insn-00bdcd78"></a> `00bdcd78` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdcd7c"></a> `00bdcd7c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdcd80"></a> `00bdcd80` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdcd84"></a> `00bdcd84` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdcd1c`](#insn-00bdcd1c) 範囲 `[['00bdcd1c', '00bdcd37']]`
  - `CONDITIONAL_JUMP` [`00bdcd34`](#insn-00bdcd34) → [`00bdcd40`](#insn-00bdcd40)
  - `FALL_THROUGH` [`00bdcd34`](#insn-00bdcd34) → [`00bdcd38`](#insn-00bdcd38)
- ブロック [`00bdcd38`](#insn-00bdcd38) 範囲 `[['00bdcd38', '00bdcd3f']]`
  - `UNCONDITIONAL_JUMP` [`00bdcd3c`](#insn-00bdcd3c) → [`00bdcd78`](#insn-00bdcd78)
- ブロック [`00bdcd40`](#insn-00bdcd40) 範囲 `[['00bdcd40', '00bdcd77']]`
  - `FALL_THROUGH` [`00bdcd74`](#insn-00bdcd74) → [`00bdcd78`](#insn-00bdcd78)
- ブロック [`00bdcd78`](#insn-00bdcd78) 範囲 `[['00bdcd78', '00bdcd87']]`

## 命令位置別の参照

- [`00bdcd1c`](#insn-00bdcd1c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd20`](#insn-00bdcd20) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd24`](#insn-00bdcd24) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd30`](#insn-00bdcd30) → `01156e68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdcd34`](#insn-00bdcd34) → [`00bdcd40`](#insn-00bdcd40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd3c`](#insn-00bdcd3c) → [`00bdcd78`](#insn-00bdcd78) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd50`](#insn-00bdcd50) → `01156e60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdcd68`](#insn-00bdcd68) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd74`](#insn-00bdcd74) → `01156e68`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdcd78`](#insn-00bdcd78) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdcd7c`](#insn-00bdcd7c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdcd1c`](#insn-00bdcd1c)

~~~json
{
  "source": "00bdcd1c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd20`](#insn-00bdcd20)

~~~json
{
  "source": "00bdcd20",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd24`](#insn-00bdcd24)

~~~json
{
  "source": "00bdcd24",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd30`](#insn-00bdcd30)

~~~json
{
  "source": "00bdcd30",
  "target": "01156e68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e68",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcd34`](#insn-00bdcd34)

~~~json
{
  "source": "00bdcd34",
  "target": "00bdcd40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd3c`](#insn-00bdcd3c)

~~~json
{
  "source": "00bdcd3c",
  "target": "00bdcd78",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd50`](#insn-00bdcd50)

~~~json
{
  "source": "00bdcd50",
  "target": "01156e60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e60",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcd68`](#insn-00bdcd68)

~~~json
{
  "source": "00bdcd68",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdcd74`](#insn-00bdcd74)

~~~json
{
  "source": "00bdcd74",
  "target": "01156e68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156e68",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdcd78`](#insn-00bdcd78)

~~~json
{
  "source": "00bdcd78",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdcd7c`](#insn-00bdcd7c)

~~~json
{
  "source": "00bdcd7c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

# 00bdbcb4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd8378`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-cad9a385a8715c7e88d7296334a639ba)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbcb4",
  "name": "_ZN8firebase4auth17phoneauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "8fc03edfd7478793904dc747ae344bb68487d9273072eb689bf54369c05fce2c",
  "source_text_sha256": "8fc03edfd7478793904dc747ae344bb68487d9273072eb689bf54369c05fce2c",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbcb4",
        "00bdbd1f"
      ]
    ],
    "bytes_sha256": "dd822250c4862199bb9c0cf20f95e50b3b45eb5c80c6d7f604001c031e3a97e5",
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

## 疑似コード / UTF-8 493 bytes

~~~c

bool _ZN8firebase4auth17phoneauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156d88 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156d80,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156d88 = iVar2 == 0;
    bVar1 = (bool)DAT_01156d88;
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
<a id="insn-00bdbcb4"></a> `00bdbcb4` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdbcb8"></a> `00bdbcb8` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbcbc"></a> `00bdbcbc` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbcc0"></a> `00bdbcc0` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdbcc4"></a> `00bdbcc4` | `d5 2b 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbcc8"></a> `00bdbcc8` | `a8 22 76 39` | ldrb w8,[x21, #0xd88] | `FALL_THROUGH`
<a id="insn-00bdbccc"></a> `00bdbccc` | `68 00 00 34` | cbz w8,0x00bdbcd8 | `CONDITIONAL_JUMP`
<a id="insn-00bdbcd0"></a> `00bdbcd0` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdbcd4"></a> `00bdbcd4` | `0f 00 00 14` | b 0x00bdbd10 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdbcd8"></a> `00bdbcd8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdbcdc"></a> `00bdbcdc` | `c9 2b 00 f0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdbce0"></a> `00bdbce0` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bdbce4"></a> `00bdbce4` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bdbce8"></a> `00bdbce8` | `21 c1 46 f9` | ldr x1,[x9, #0xd80] | `FALL_THROUGH`
<a id="insn-00bdbcec"></a> `00bdbcec` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bdbcf0"></a> `00bdbcf0` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdbcf4"></a> `00bdbcf4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbcf8"></a> `00bdbcf8` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdbcfc"></a> `00bdbcfc` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdbd00"></a> `00bdbd00` | `ac 0f 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbd04"></a> `00bdbd04` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bdbd08"></a> `00bdbd08` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdbd0c"></a> `00bdbd0c` | `a0 22 36 39` | strb w0,[x21, #0xd88] | `FALL_THROUGH`
<a id="insn-00bdbd10"></a> `00bdbd10` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbd14"></a> `00bdbd14` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbd18"></a> `00bdbd18` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdbd1c"></a> `00bdbd1c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbcb4`](#insn-00bdbcb4) 範囲 `[['00bdbcb4', '00bdbccf']]`
  - `CONDITIONAL_JUMP` [`00bdbccc`](#insn-00bdbccc) → [`00bdbcd8`](#insn-00bdbcd8)
  - `FALL_THROUGH` [`00bdbccc`](#insn-00bdbccc) → [`00bdbcd0`](#insn-00bdbcd0)
- ブロック [`00bdbcd0`](#insn-00bdbcd0) 範囲 `[['00bdbcd0', '00bdbcd7']]`
  - `UNCONDITIONAL_JUMP` [`00bdbcd4`](#insn-00bdbcd4) → [`00bdbd10`](#insn-00bdbd10)
- ブロック [`00bdbcd8`](#insn-00bdbcd8) 範囲 `[['00bdbcd8', '00bdbd0f']]`
  - `FALL_THROUGH` [`00bdbd0c`](#insn-00bdbd0c) → [`00bdbd10`](#insn-00bdbd10)
- ブロック [`00bdbd10`](#insn-00bdbd10) 範囲 `[['00bdbd10', '00bdbd1f']]`

## 命令位置別の参照

- [`00bdbcb4`](#insn-00bdbcb4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbcb8`](#insn-00bdbcb8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbcbc`](#insn-00bdbcbc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbcc8`](#insn-00bdbcc8) → `01156d88`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdbccc`](#insn-00bdbccc) → [`00bdbcd8`](#insn-00bdbcd8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbcd4`](#insn-00bdbcd4) → [`00bdbd10`](#insn-00bdbd10) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbce8`](#insn-00bdbce8) → `01156d80`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdbd00`](#insn-00bdbd00) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbd0c`](#insn-00bdbd0c) → `01156d88`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdbd10`](#insn-00bdbd10) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbd14`](#insn-00bdbd14) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbcb4`](#insn-00bdbcb4)

~~~json
{
  "source": "00bdbcb4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbcb8`](#insn-00bdbcb8)

~~~json
{
  "source": "00bdbcb8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbcbc`](#insn-00bdbcbc)

~~~json
{
  "source": "00bdbcbc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbcc8`](#insn-00bdbcc8)

~~~json
{
  "source": "00bdbcc8",
  "target": "01156d88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d88",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbccc`](#insn-00bdbccc)

~~~json
{
  "source": "00bdbccc",
  "target": "00bdbcd8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbcd4`](#insn-00bdbcd4)

~~~json
{
  "source": "00bdbcd4",
  "target": "00bdbd10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbce8`](#insn-00bdbce8)

~~~json
{
  "source": "00bdbce8",
  "target": "01156d80",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d80",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbd00`](#insn-00bdbd00)

~~~json
{
  "source": "00bdbd00",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbd0c`](#insn-00bdbd0c)

~~~json
{
  "source": "00bdbd0c",
  "target": "01156d88",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156d88",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdbd10`](#insn-00bdbd10)

~~~json
{
  "source": "00bdbd10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbd14`](#insn-00bdbd14)

~~~json
{
  "source": "00bdbd14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

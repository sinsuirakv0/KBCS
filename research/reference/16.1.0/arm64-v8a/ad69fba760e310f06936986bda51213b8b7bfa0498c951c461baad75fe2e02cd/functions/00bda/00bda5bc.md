# 00bda5bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd6c80`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-b6916275064ac7b1d6d8182e2bfe9ecf)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bda5bc",
  "name": "_ZN8firebase4auth10githubcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "5724b880be298331019f80a9df298be0fff79fc0067e6eb8cb69ce613e1a1f17",
  "source_text_sha256": "5724b880be298331019f80a9df298be0fff79fc0067e6eb8cb69ce613e1a1f17",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bda5bc",
        "00bda627"
      ]
    ],
    "bytes_sha256": "4fdc58bb16200cc031086814fb4be294c930121ac4b56c3a37904f6344c239d0",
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

## 疑似コード / UTF-8 486 bytes

~~~c

bool _ZN8firebase4auth10githubcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156c60 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156c58,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156c60 = iVar2 == 0;
    bVar1 = (bool)DAT_01156c60;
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
<a id="insn-00bda5bc"></a> `00bda5bc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bda5c0"></a> `00bda5c0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bda5c4"></a> `00bda5c4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bda5c8"></a> `00bda5c8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bda5cc"></a> `00bda5cc` | `f5 2b 00 90` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bda5d0"></a> `00bda5d0` | `a8 82 71 39` | ldrb w8,[x21, #0xc60] | `FALL_THROUGH`
<a id="insn-00bda5d4"></a> `00bda5d4` | `68 00 00 34` | cbz w8,0x00bda5e0 | `CONDITIONAL_JUMP`
<a id="insn-00bda5d8"></a> `00bda5d8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bda5dc"></a> `00bda5dc` | `0f 00 00 14` | b 0x00bda618 | `UNCONDITIONAL_JUMP`
<a id="insn-00bda5e0"></a> `00bda5e0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bda5e4"></a> `00bda5e4` | `e9 2b 00 90` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bda5e8"></a> `00bda5e8` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bda5ec"></a> `00bda5ec` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bda5f0"></a> `00bda5f0` | `21 2d 46 f9` | ldr x1,[x9, #0xc58] | `FALL_THROUGH`
<a id="insn-00bda5f4"></a> `00bda5f4` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bda5f8"></a> `00bda5f8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bda5fc"></a> `00bda5fc` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bda600"></a> `00bda600` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bda604"></a> `00bda604` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bda608"></a> `00bda608` | `6a 15 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bda60c"></a> `00bda60c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bda610"></a> `00bda610` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bda614"></a> `00bda614` | `a0 82 31 39` | strb w0,[x21, #0xc60] | `FALL_THROUGH`
<a id="insn-00bda618"></a> `00bda618` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bda61c"></a> `00bda61c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bda620"></a> `00bda620` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bda624"></a> `00bda624` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bda5bc`](#insn-00bda5bc) 範囲 `[['00bda5bc', '00bda5d7']]`
  - `CONDITIONAL_JUMP` [`00bda5d4`](#insn-00bda5d4) → [`00bda5e0`](#insn-00bda5e0)
  - `FALL_THROUGH` [`00bda5d4`](#insn-00bda5d4) → [`00bda5d8`](#insn-00bda5d8)
- ブロック [`00bda5d8`](#insn-00bda5d8) 範囲 `[['00bda5d8', '00bda5df']]`
  - `UNCONDITIONAL_JUMP` [`00bda5dc`](#insn-00bda5dc) → [`00bda618`](#insn-00bda618)
- ブロック [`00bda5e0`](#insn-00bda5e0) 範囲 `[['00bda5e0', '00bda617']]`
  - `FALL_THROUGH` [`00bda614`](#insn-00bda614) → [`00bda618`](#insn-00bda618)
- ブロック [`00bda618`](#insn-00bda618) 範囲 `[['00bda618', '00bda627']]`

## 命令位置別の参照

- [`00bda5bc`](#insn-00bda5bc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda5c0`](#insn-00bda5c0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda5c4`](#insn-00bda5c4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda5d0`](#insn-00bda5d0) → `01156c60`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bda5d4`](#insn-00bda5d4) → [`00bda5e0`](#insn-00bda5e0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda5dc`](#insn-00bda5dc) → [`00bda618`](#insn-00bda618) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda5f0`](#insn-00bda5f0) → `01156c58`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bda608`](#insn-00bda608) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bda614`](#insn-00bda614) → `01156c60`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bda618`](#insn-00bda618) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bda61c`](#insn-00bda61c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bda5bc`](#insn-00bda5bc)

~~~json
{
  "source": "00bda5bc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda5c0`](#insn-00bda5c0)

~~~json
{
  "source": "00bda5c0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda5c4`](#insn-00bda5c4)

~~~json
{
  "source": "00bda5c4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda5d0`](#insn-00bda5d0)

~~~json
{
  "source": "00bda5d0",
  "target": "01156c60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c60",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bda5d4`](#insn-00bda5d4)

~~~json
{
  "source": "00bda5d4",
  "target": "00bda5e0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda5dc`](#insn-00bda5dc)

~~~json
{
  "source": "00bda5dc",
  "target": "00bda618",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda5f0`](#insn-00bda5f0)

~~~json
{
  "source": "00bda5f0",
  "target": "01156c58",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c58",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bda608`](#insn-00bda608)

~~~json
{
  "source": "00bda608",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bda614`](#insn-00bda614)

~~~json
{
  "source": "00bda614",
  "target": "01156c60",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156c60",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bda618`](#insn-00bda618)

~~~json
{
  "source": "00bda618",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bda61c`](#insn-00bda61c)

~~~json
{
  "source": "00bda61c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

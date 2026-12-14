# 00bdb2dc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bd79a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0076.md#compare-63ce25cfc9f8cec536962827628a5d75)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdb2dc",
  "name": "_ZN8firebase4auth13oauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "cd6f6ae77c7240cba4237ed4e5800ded0dd60fe8bd18c40ba186b6e323a19967",
  "source_text_sha256": "cd6f6ae77c7240cba4237ed4e5800ded0dd60fe8bd18c40ba186b6e323a19967",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdb2dc",
        "00bdb347"
      ]
    ],
    "bytes_sha256": "dc85df61ec00a7fc31cea5b518a54eb63ce44fa88e9cc63ef373705f2f94b3b1",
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

## 疑似コード / UTF-8 489 bytes

~~~c

bool _ZN8firebase4auth13oauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm
               (long *param_1,undefined8 param_2,undefined8 param_3)

{
  bool bVar1;
  int iVar2;
  
  if (DAT_01156ce0 == '\0') {
    iVar2 = (**(code **)(*param_1 + 0x6b8))(param_1,DAT_01156cd8,param_2,param_3);
    _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(param_1);
    DAT_01156ce0 = iVar2 == 0;
    bVar1 = (bool)DAT_01156ce0;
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
<a id="insn-00bdb2dc"></a> `00bdb2dc` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdb2e0"></a> `00bdb2e0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb2e4"></a> `00bdb2e4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdb2e8"></a> `00bdb2e8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdb2ec"></a> `00bdb2ec` | `d5 2b 00 f0` | adrp x21,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdb2f0"></a> `00bdb2f0` | `a8 82 73 39` | ldrb w8,[x21, #0xce0] | `FALL_THROUGH`
<a id="insn-00bdb2f4"></a> `00bdb2f4` | `68 00 00 34` | cbz w8,0x00bdb300 | `CONDITIONAL_JUMP`
<a id="insn-00bdb2f8"></a> `00bdb2f8` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00bdb2fc"></a> `00bdb2fc` | `0f 00 00 14` | b 0x00bdb338 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdb300"></a> `00bdb300` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdb304"></a> `00bdb304` | `c9 2b 00 f0` | adrp x9,0x1156000 | `FALL_THROUGH`
<a id="insn-00bdb308"></a> `00bdb308` | `e3 03 02 aa` | mov x3,x2 | `FALL_THROUGH`
<a id="insn-00bdb30c"></a> `00bdb30c` | `e2 03 01 aa` | mov x2,x1 | `FALL_THROUGH`
<a id="insn-00bdb310"></a> `00bdb310` | `21 6d 46 f9` | ldr x1,[x9, #0xcd8] | `FALL_THROUGH`
<a id="insn-00bdb314"></a> `00bdb314` | `08 5d 43 f9` | ldr x8,[x8, #0x6b8] | `FALL_THROUGH`
<a id="insn-00bdb318"></a> `00bdb318` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bdb31c"></a> `00bdb31c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdb320"></a> `00bdb320` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00bdb324"></a> `00bdb324` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bdb328"></a> `00bdb328` | `22 12 02 94` | bl 0x00c5fbb0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdb32c"></a> `00bdb32c` | `9f 02 00 71` | cmp w20,#0x0 | `FALL_THROUGH`
<a id="insn-00bdb330"></a> `00bdb330` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdb334"></a> `00bdb334` | `a0 82 33 39` | strb w0,[x21, #0xce0] | `FALL_THROUGH`
<a id="insn-00bdb338"></a> `00bdb338` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdb33c"></a> `00bdb33c` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdb340"></a> `00bdb340` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdb344"></a> `00bdb344` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdb2dc`](#insn-00bdb2dc) 範囲 `[['00bdb2dc', '00bdb2f7']]`
  - `CONDITIONAL_JUMP` [`00bdb2f4`](#insn-00bdb2f4) → [`00bdb300`](#insn-00bdb300)
  - `FALL_THROUGH` [`00bdb2f4`](#insn-00bdb2f4) → [`00bdb2f8`](#insn-00bdb2f8)
- ブロック [`00bdb2f8`](#insn-00bdb2f8) 範囲 `[['00bdb2f8', '00bdb2ff']]`
  - `UNCONDITIONAL_JUMP` [`00bdb2fc`](#insn-00bdb2fc) → [`00bdb338`](#insn-00bdb338)
- ブロック [`00bdb300`](#insn-00bdb300) 範囲 `[['00bdb300', '00bdb337']]`
  - `FALL_THROUGH` [`00bdb334`](#insn-00bdb334) → [`00bdb338`](#insn-00bdb338)
- ブロック [`00bdb338`](#insn-00bdb338) 範囲 `[['00bdb338', '00bdb347']]`

## 命令位置別の参照

- [`00bdb2dc`](#insn-00bdb2dc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb2e0`](#insn-00bdb2e0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb2e4`](#insn-00bdb2e4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb2f0`](#insn-00bdb2f0) → `01156ce0`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdb2f4`](#insn-00bdb2f4) → [`00bdb300`](#insn-00bdb300) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb2fc`](#insn-00bdb2fc) → [`00bdb338`](#insn-00bdb338) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb310`](#insn-00bdb310) → `01156cd8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdb328`](#insn-00bdb328) → [`00c5fbb0`](../00c5f/00c5fbb0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5fbb0` · 推定シンボル `None` · 推定型 `None`
- [`00bdb334`](#insn-00bdb334) → `01156ce0`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdb338`](#insn-00bdb338) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdb33c`](#insn-00bdb33c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdb2dc`](#insn-00bdb2dc)

~~~json
{
  "source": "00bdb2dc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb2e0`](#insn-00bdb2e0)

~~~json
{
  "source": "00bdb2e0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb2e4`](#insn-00bdb2e4)

~~~json
{
  "source": "00bdb2e4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb2f0`](#insn-00bdb2f0)

~~~json
{
  "source": "00bdb2f0",
  "target": "01156ce0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ce0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb2f4`](#insn-00bdb2f4)

~~~json
{
  "source": "00bdb2f4",
  "target": "00bdb300",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb2fc`](#insn-00bdb2fc)

~~~json
{
  "source": "00bdb2fc",
  "target": "00bdb338",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb310`](#insn-00bdb310)

~~~json
{
  "source": "00bdb310",
  "target": "01156cd8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156cd8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb328`](#insn-00bdb328)

~~~json
{
  "source": "00bdb328",
  "target": "00c5fbb0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdb334`](#insn-00bdb334)

~~~json
{
  "source": "00bdb334",
  "target": "01156ce0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156ce0",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdb338`](#insn-00bdb338)

~~~json
{
  "source": "00bdb338",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdb33c`](#insn-00bdb33c)

~~~json
{
  "source": "00bdb33c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

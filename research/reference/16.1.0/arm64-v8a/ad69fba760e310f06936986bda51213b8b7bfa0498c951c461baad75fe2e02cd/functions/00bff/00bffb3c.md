# 00bffb3c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfc200`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0079.md#compare-2105f2f598fefbf520e07458f746a7f6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bffb3c",
  "name": "_ZNSt6__ndk117iostream_categoryEv",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4ea670d155b3c548d70edf5c80441e5735ecc059dcb21f8eae812f67703e97d3",
  "source_text_sha256": "4ea670d155b3c548d70edf5c80441e5735ecc059dcb21f8eae812f67703e97d3",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bffb3c",
        "00bffb8b"
      ]
    ],
    "bytes_sha256": "aea03d52112048d8e198dde5b7861b0af651280aa626ff3f58ffa4dfe867cd75",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5caa0](../00c5c/00c5caa0.md)
- [00c5cac0](../00c5c/00c5cac0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 243 bytes

~~~c

undefined ** _ZNSt6__ndk117iostream_categoryEv(void)

{
  int iVar1;
  
  if (((DAT_01157540 & 1) == 0) && (iVar1 = __cxa_guard_acquire(&DAT_01157540), iVar1 != 0)) {
    __cxa_guard_release(&DAT_01157540);
  }
  return &PTR_PTR_00ca9850;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bffb3c"></a> `00bffb3c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bffb40"></a> `00bffb40` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bffb44"></a> `00bffb44` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bffb48"></a> `00bffb48` | `c8 2a 00 90` | adrp x8,0x1157000 | `FALL_THROUGH`
<a id="insn-00bffb4c"></a> `00bffb4c` | `08 01 15 91` | add x8,x8,#0x540 | `FALL_THROUGH`
<a id="insn-00bffb50"></a> `00bffb50` | `08 fd df 08` | ldarb w8,[x8] | `FALL_THROUGH`
<a id="insn-00bffb54"></a> `00bffb54` | `c8 00 00 36` | tbz w8,#0x0,0x00bffb6c | `CONDITIONAL_JUMP`
<a id="insn-00bffb58"></a> `00bffb58` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bffb5c"></a> `00bffb5c` | `a0 e7 54 10` | adr x0,0xca9850 | `FALL_THROUGH`
<a id="insn-00bffb60"></a> `00bffb60` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bffb64"></a> `00bffb64` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bffb68"></a> `00bffb68` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bffb6c"></a> `00bffb6c` | `c0 2a 00 90` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bffb70"></a> `00bffb70` | `00 00 15 91` | add x0,x0,#0x540 | `FALL_THROUGH`
<a id="insn-00bffb74"></a> `00bffb74` | `cb 73 01 94` | bl 0x00c5caa0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffb78"></a> `00bffb78` | `00 ff ff 34` | cbz w0,0x00bffb58 | `CONDITIONAL_JUMP`
<a id="insn-00bffb7c"></a> `00bffb7c` | `c0 2a 00 90` | adrp x0,0x1157000 | `FALL_THROUGH`
<a id="insn-00bffb80"></a> `00bffb80` | `00 00 15 91` | add x0,x0,#0x540 | `FALL_THROUGH`
<a id="insn-00bffb84"></a> `00bffb84` | `cf 73 01 94` | bl 0x00c5cac0 | `UNCONDITIONAL_CALL`
<a id="insn-00bffb88"></a> `00bffb88` | `f4 ff ff 17` | b 0x00bffb58 | `UNCONDITIONAL_JUMP`

## 基本ブロックと分岐先

- ブロック [`00bffb3c`](#insn-00bffb3c) 範囲 `[['00bffb3c', '00bffb57']]`
  - `CONDITIONAL_JUMP` [`00bffb54`](#insn-00bffb54) → [`00bffb6c`](#insn-00bffb6c)
  - `FALL_THROUGH` [`00bffb54`](#insn-00bffb54) → [`00bffb58`](#insn-00bffb58)
- ブロック [`00bffb58`](#insn-00bffb58) 範囲 `[['00bffb58', '00bffb6b']]`
- ブロック [`00bffb6c`](#insn-00bffb6c) 範囲 `[['00bffb6c', '00bffb7b']]`
  - `CONDITIONAL_JUMP` [`00bffb78`](#insn-00bffb78) → [`00bffb58`](#insn-00bffb58)
  - `FALL_THROUGH` [`00bffb78`](#insn-00bffb78) → [`00bffb7c`](#insn-00bffb7c)
- ブロック [`00bffb7c`](#insn-00bffb7c) 範囲 `[['00bffb7c', '00bffb8b']]`
  - `UNCONDITIONAL_JUMP` [`00bffb88`](#insn-00bffb88) → [`00bffb58`](#insn-00bffb58)

## 命令位置別の参照

- [`00bffb40`](#insn-00bffb40) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb50`](#insn-00bffb50) → `01157540`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bffb54`](#insn-00bffb54) → [`00bffb6c`](#insn-00bffb6c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb5c`](#insn-00bffb5c) → `00ca9850`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bffb60`](#insn-00bffb60) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb70`](#insn-00bffb70) → `01157540`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bffb74`](#insn-00bffb74) → [`00c5caa0`](../00c5c/00c5caa0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5caa0` · 推定シンボル `None` · 推定型 `None`
- [`00bffb78`](#insn-00bffb78) → [`00bffb58`](#insn-00bffb58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bffb80`](#insn-00bffb80) → `01157540`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bffb84`](#insn-00bffb84) → [`00c5cac0`](../00c5c/00c5cac0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cac0` · 推定シンボル `None` · 推定型 `None`
- [`00bffb88`](#insn-00bffb88) → [`00bffb58`](#insn-00bffb58) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bffb40`](#insn-00bffb40)

~~~json
{
  "source": "00bffb40",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb50`](#insn-00bffb50)

~~~json
{
  "source": "00bffb50",
  "target": "01157540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157540",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffb54`](#insn-00bffb54)

~~~json
{
  "source": "00bffb54",
  "target": "00bffb6c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb5c`](#insn-00bffb5c)

~~~json
{
  "source": "00bffb5c",
  "target": "00ca9850",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9850",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bffb60`](#insn-00bffb60)

~~~json
{
  "source": "00bffb60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb70`](#insn-00bffb70)

~~~json
{
  "source": "00bffb70",
  "target": "01157540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157540",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffb74`](#insn-00bffb74)

~~~json
{
  "source": "00bffb74",
  "target": "00c5caa0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffb78`](#insn-00bffb78)

~~~json
{
  "source": "00bffb78",
  "target": "00bffb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bffb80`](#insn-00bffb80)

~~~json
{
  "source": "00bffb80",
  "target": "01157540",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01157540",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bffb84`](#insn-00bffb84)

~~~json
{
  "source": "00bffb84",
  "target": "00c5cac0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bffb88`](#insn-00bffb88)

~~~json
{
  "source": "00bffb88",
  "target": "00bffb58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

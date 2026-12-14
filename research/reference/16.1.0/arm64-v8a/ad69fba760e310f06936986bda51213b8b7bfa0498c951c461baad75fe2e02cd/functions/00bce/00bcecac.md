# 00bcecac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bcb370`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb370.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0073.md#compare-53a5dc2b7e95dfded7acf15d028c0b09)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bcecac",
  "name": "_INIT_289",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "16900c7d705de78c3bde67682b6bfdf5f6a22e4bd83441a2025e81505a4ec3e8",
  "source_text_sha256": "16900c7d705de78c3bde67682b6bfdf5f6a22e4bd83441a2025e81505a4ec3e8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bcecac",
        "00bcecef"
      ]
    ],
    "bytes_sha256": "4f1b19b97c09d3b359c3ff7634860409ddf6c6e2526a9dc22069e0af2a869047",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5ca80](../00c5c/00c5ca80.md)
- [00c5f8d0](../00c5f/00c5f8d0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 552 bytes

~~~c

void _INIT_289(void)

{
  undefined *puVar1;
  undefined *puVar2;
  
  puVar1 = PTR__ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E_00ca09c8;
  puVar2 = PTR__ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E_00ca09c8 +
           4;
  *(undefined4 *)
   PTR__ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E_00ca09c8 = 0;
  _ZN8firebase5MutexC1ENS0_4ModeE(puVar2,1);
  __cxa_atexit(PTR__ZN8firebase8internal14ReferenceCountD2Ev_00ca09e8,puVar1,&PTR_LOOP_00c67be0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bcecac"></a> `00bcecac` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bcecb0"></a> `00bcecb0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcecb4"></a> `00bcecb4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bcecb8"></a> `00bcecb8` | `93 06 00 d0` | adrp x19,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcecbc"></a> `00bcecbc` | `73 e6 44 f9` | ldr x19,[x19, #0x9c8] | `FALL_THROUGH`
<a id="insn-00bcecc0"></a> `00bcecc0` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bcecc4"></a> `00bcecc4` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bcecc8"></a> `00bcecc8` | `1f 44 00 b8` | str wzr,[x0], #0x4 | `FALL_THROUGH`
<a id="insn-00bceccc"></a> `00bceccc` | `01 43 02 94` | bl 0x00c5f8d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bcecd0"></a> `00bcecd0` | `80 06 00 d0` | adrp x0,0xca0000 | `FALL_THROUGH`
<a id="insn-00bcecd4"></a> `00bcecd4` | `00 f4 44 f9` | ldr x0,[x0, #0x9e8] | `FALL_THROUGH`
<a id="insn-00bcecd8"></a> `00bcecd8` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bcecdc"></a> `00bcecdc` | `1f 20 03 d5` | nop | `FALL_THROUGH`
<a id="insn-00bcece0"></a> `00bcece0` | `02 78 4c 10` | adr x2,0xc67be0 | `FALL_THROUGH`
<a id="insn-00bcece4"></a> `00bcece4` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bcece8"></a> `00bcece8` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bcecec"></a> `00bcecec` | `65 37 02 14` | b 0x00c5ca80 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bcecac`](#insn-00bcecac) 範囲 `[['00bcecac', '00bcecef']]`

## 命令位置別の参照

- [`00bcecac`](#insn-00bcecac) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcecb0`](#insn-00bcecb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcecbc`](#insn-00bcecbc) → `00ca09c8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcecc8`](#insn-00bcecc8) → `01156868`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E` · 推定型 `undefined4`
- [`00bcecc8`](#insn-00bcecc8) → `0115686c`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bceccc`](#insn-00bceccc) → [`00c5f8d0`](../00c5f/00c5f8d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f8d0` · 推定シンボル `None` · 推定型 `None`
- [`00bcecd4`](#insn-00bcecd4) → `00ca09e8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcecd4`](#insn-00bcecd4) → [`00bc8864`](../00bc8/00bc8864.md) · `PARAM` · `ANALYSIS` · 関数 `00bc8864` · 推定シンボル `_ZN8firebase8internal14ReferenceCountD2Ev` · 推定型 `None`
- [`00bcecd8`](#insn-00bcecd8) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bcece0`](#insn-00bcece0) → `00c67be0`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bcece4`](#insn-00bcece4) → `01156868`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E` · 推定型 `undefined4`
- [`00bcecec`](#insn-00bcecec) → [`00c5ca80`](../00c5c/00c5ca80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5ca80` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bcecac`](#insn-00bcecac)

~~~json
{
  "source": "00bcecac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcecb0`](#insn-00bcecb0)

~~~json
{
  "source": "00bcecb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcecbc`](#insn-00bcecbc)

~~~json
{
  "source": "00bcecbc",
  "target": "00ca09c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca09c8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcecc8`](#insn-00bcecc8)

~~~json
{
  "source": "00bcecc8",
  "target": "01156868",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156868",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcecc8`](#insn-00bcecc8)

~~~json
{
  "source": "00bcecc8",
  "target": "0115686c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bceccc`](#insn-00bceccc)

~~~json
{
  "source": "00bceccc",
  "target": "00c5f8d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcecd4`](#insn-00bcecd4)

~~~json
{
  "source": "00bcecd4",
  "target": "00ca09e8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca09e8",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcecd4`](#insn-00bcecd4)

~~~json
{
  "source": "00bcecd4",
  "target": "00bc8864",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bcecd8`](#insn-00bcecd8)

~~~json
{
  "source": "00bcecd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bcece0`](#insn-00bcece0)

~~~json
{
  "source": "00bcece0",
  "target": "00c67be0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c67be0",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bcece4`](#insn-00bcece4)

~~~json
{
  "source": "00bcece4",
  "target": "01156868",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01156868",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bcecec`](#insn-00bcecec)

~~~json
{
  "source": "00bcecec",
  "target": "00c5ca80",
  "target_space": "ram",
  "resolution": "function"
}
~~~

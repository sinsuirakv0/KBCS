# 00bbbb0c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb81d0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb81d0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0071.md#compare-ad459086aaf3261dbbffad931319e52a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbbb0c",
  "name": "_ZN8firebase9messaging16PollableListenerD0Ev",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "a1a02aa18bba1d20109f28ec22b2522b906e28a8fbf95e56e5b3234160be4c00",
  "source_text_sha256": "a1a02aa18bba1d20109f28ec22b2522b906e28a8fbf95e56e5b3234160be4c00",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbbb0c",
        "00bbbb5b"
      ]
    ],
    "bytes_sha256": "25b7bf50f35e97cf0c109b7943c6042349e3b5a9efcfbe214762104f6c0f5da3",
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

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c5f710](../00c5f/00c5f710.md)
- [00c61fd0](../00c61/00c61fd0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 397 bytes

~~~c

void _ZN8firebase9messaging16PollableListenerD0Ev(long *param_1)

{
  void *__ptr;
  
  __ptr = (void *)param_1[1];
  *param_1 = (long)(PTR__ZTVN8firebase9messaging16PollableListenerE_00ca0950 + 0x10);
  if (__ptr != (void *)0x0) {
    _ZN8firebase9messaging20PollableListenerImplD2Ev(__ptr);
    _ZdlPv(__ptr);
  }
  _ZN8firebase9messaging8ListenerD2Ev(param_1);
  _ZdlPv(param_1);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbbb0c"></a> `00bbbb0c` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbbb10"></a> `00bbbb10` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbb14"></a> `00bbbb14` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbbb18"></a> `00bbbb18` | `28 07 00 b0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00bbbb1c"></a> `00bbbb1c` | `14 04 40 f9` | ldr x20,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bbbb20"></a> `00bbbb20` | `08 a9 44 f9` | ldr x8,[x8, #0x950] | `FALL_THROUGH`
<a id="insn-00bbbb24"></a> `00bbbb24` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bbbb28"></a> `00bbbb28` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bbbb2c"></a> `00bbbb2c` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbbb30"></a> `00bbbb30` | `b4 00 00 b4` | cbz x20,0x00bbbb44 | `CONDITIONAL_JUMP`
<a id="insn-00bbbb34"></a> `00bbbb34` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbbb38"></a> `00bbbb38` | `26 99 02 94` | bl 0x00c61fd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbb3c"></a> `00bbbb3c` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-00bbbb40"></a> `00bbbb40` | `f0 83 02 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbb44"></a> `00bbbb44` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbb48"></a> `00bbbb48` | `f2 8e 02 94` | bl 0x00c5f710 | `UNCONDITIONAL_CALL`
<a id="insn-00bbbb4c"></a> `00bbbb4c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbbb50"></a> `00bbbb50` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbbb54"></a> `00bbbb54` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbbb58"></a> `00bbbb58` | `ea 83 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbbb0c`](#insn-00bbbb0c) 範囲 `[['00bbbb0c', '00bbbb33']]`
  - `CONDITIONAL_JUMP` [`00bbbb30`](#insn-00bbbb30) → [`00bbbb44`](#insn-00bbbb44)
  - `FALL_THROUGH` [`00bbbb30`](#insn-00bbbb30) → [`00bbbb34`](#insn-00bbbb34)
- ブロック [`00bbbb34`](#insn-00bbbb34) 範囲 `[['00bbbb34', '00bbbb43']]`
  - `FALL_THROUGH` [`00bbbb40`](#insn-00bbbb40) → [`00bbbb44`](#insn-00bbbb44)
- ブロック [`00bbbb44`](#insn-00bbbb44) 範囲 `[['00bbbb44', '00bbbb5b']]`

## 命令位置別の参照

- [`00bbbb0c`](#insn-00bbbb0c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb10`](#insn-00bbbb10) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb20`](#insn-00bbbb20) → `00ca0950`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bbbb2c`](#insn-00bbbb2c) → `00c96278`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[64]`
- [`00bbbb30`](#insn-00bbbb30) → [`00bbbb44`](#insn-00bbbb44) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb38`](#insn-00bbbb38) → [`00c61fd0`](../00c61/00c61fd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61fd0` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb40`](#insn-00bbbb40) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb48`](#insn-00bbbb48) → [`00c5f710`](../00c5f/00c5f710.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f710` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb4c`](#insn-00bbbb4c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbbb58`](#insn-00bbbb58) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbbb0c`](#insn-00bbbb0c)

~~~json
{
  "source": "00bbbb0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbb10`](#insn-00bbbb10)

~~~json
{
  "source": "00bbbb10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbb20`](#insn-00bbbb20)

~~~json
{
  "source": "00bbbb20",
  "target": "00ca0950",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0950",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bbbb2c`](#insn-00bbbb2c)

~~~json
{
  "source": "00bbbb2c",
  "target": "00c96278",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c96268",
  "offset": 16,
  "size": 64,
  "datatype": "undefined1[64]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bbbb30`](#insn-00bbbb30)

~~~json
{
  "source": "00bbbb30",
  "target": "00bbbb44",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbb38`](#insn-00bbbb38)

~~~json
{
  "source": "00bbbb38",
  "target": "00c61fd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbb40`](#insn-00bbbb40)

~~~json
{
  "source": "00bbbb40",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbb48`](#insn-00bbbb48)

~~~json
{
  "source": "00bbbb48",
  "target": "00c5f710",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbbb4c`](#insn-00bbbb4c)

~~~json
{
  "source": "00bbbb4c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbbb58`](#insn-00bbbb58)

~~~json
{
  "source": "00bbbb58",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bbaf8c

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb7650`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7650.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-8dc2164f7fe038f8a50bbb8ff0982de6)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbaf8c",
  "name": "_ZTv0_n24_NSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev",
  "size": 48,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "30bbbfbcd60d04f3c456bbb82c451b1cb476ab73f60a6577a35edc84da553641",
  "source_text_sha256": "30bbbfbcd60d04f3c456bbb82c451b1cb476ab73f60a6577a35edc84da553641",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbaf8c",
        "00bbafbb"
      ]
    ],
    "bytes_sha256": "e4e0511124a33a622e11b720f0996888c82dc4431be8b6d69f769aeb9a95a633",
    "instruction_count": 12,
    "instruction_bytes": 48,
    "body_bytes": 48,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cb00](../00c5c/00c5cb00.md)
- [00c61d30](../00c61/00c61d30.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 246 bytes

~~~c

void _ZTv0_n24_NSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev(long *param_1)

{
  void *__ptr;
  
  __ptr = (void *)((long)param_1 + *(long *)(*param_1 + -0x18));
  _ZNSt6__ndk18ios_baseD1Ev((long)__ptr + 8);
  _ZdlPv(__ptr);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbaf8c"></a> `00bbaf8c` | `f3 0f 1e f8` | str x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbaf90"></a> `00bbaf90` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbaf94"></a> `00bbaf94` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbaf98"></a> `00bbaf98` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bbaf9c"></a> `00bbaf9c` | `08 81 5e f8` | ldur x8,[x8, #-0x18] | `FALL_THROUGH`
<a id="insn-00bbafa0"></a> `00bbafa0` | `13 00 08 8b` | add x19,x0,x8 | `FALL_THROUGH`
<a id="insn-00bbafa4"></a> `00bbafa4` | `60 22 00 91` | add x0,x19,#0x8 | `FALL_THROUGH`
<a id="insn-00bbafa8"></a> `00bbafa8` | `62 9b 02 94` | bl 0x00c61d30 | `UNCONDITIONAL_CALL`
<a id="insn-00bbafac"></a> `00bbafac` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbafb0"></a> `00bbafb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bbafb4"></a> `00bbafb4` | `f3 07 42 f8` | ldr x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbafb8"></a> `00bbafb8` | `d2 86 02 14` | b 0x00c5cb00 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbaf8c`](#insn-00bbaf8c) 範囲 `[['00bbaf8c', '00bbafbb']]`

## 命令位置別の参照

- [`00bbaf8c`](#insn-00bbaf8c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbaf90`](#insn-00bbaf90) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbafa8`](#insn-00bbafa8) → [`00c61d30`](../00c61/00c61d30.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61d30` · 推定シンボル `None` · 推定型 `None`
- [`00bbafac`](#insn-00bbafac) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbafb8`](#insn-00bbafb8) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbaf8c`](#insn-00bbaf8c)

~~~json
{
  "source": "00bbaf8c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbaf90`](#insn-00bbaf90)

~~~json
{
  "source": "00bbaf90",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbafa8`](#insn-00bbafa8)

~~~json
{
  "source": "00bbafa8",
  "target": "00c61d30",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbafac`](#insn-00bbafac)

~~~json
{
  "source": "00bbafac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbafb8`](#insn-00bbafb8)

~~~json
{
  "source": "00bbafb8",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~

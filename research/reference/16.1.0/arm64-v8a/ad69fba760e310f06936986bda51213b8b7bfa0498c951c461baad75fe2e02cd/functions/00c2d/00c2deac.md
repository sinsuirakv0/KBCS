# 00c2deac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00c2a570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/detail_skipped-0006.md#compare-6a255a0395a323ab168b3da03125bf20)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00c2deac",
  "name": "_ZNKSt6__ndk17codecvtIDsc9mbstate_tE9do_lengthERS1_PKcS5_m",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "71cfc545c76cd7a77723250be3f12137ec6f2289f14d09d87c1f3c3dac699b0a",
  "source_text_sha256": "71cfc545c76cd7a77723250be3f12137ec6f2289f14d09d87c1f3c3dac699b0a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00c2deac",
        "00c2dec7"
      ]
    ],
    "bytes_sha256": "831e7dd9e95cc27fa9396fbdd240f607a2531ff4820506061bec0eafd9d342d0",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c2dec8](../00c2d/00c2dec8.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 261 bytes

~~~c

void _ZNKSt6__ndk17codecvtIDsc9mbstate_tE9do_lengthERS1_PKcS5_m
               (undefined8 param_1,undefined8 param_2,undefined8 param_3,undefined8 param_4,
               undefined8 param_5)

{
  FUN_00c2dec8(param_3,param_4,param_5,0x10ffff,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00c2deac"></a> `00c2deac` | `5f 24 03 d5` | bti c | `FALL_THROUGH`
<a id="insn-00c2deb0"></a> `00c2deb0` | `e1 03 03 aa` | mov x1,x3 | `FALL_THROUGH`
<a id="insn-00c2deb4"></a> `00c2deb4` | `e0 03 02 aa` | mov x0,x2 | `FALL_THROUGH`
<a id="insn-00c2deb8"></a> `00c2deb8` | `e2 03 04 aa` | mov x2,x4 | `FALL_THROUGH`
<a id="insn-00c2debc"></a> `00c2debc` | `e3 fd bf 12` | mov w3,#0x10ffff | `FALL_THROUGH`
<a id="insn-00c2dec0"></a> `00c2dec0` | `e4 03 1f 2a` | mov w4,wzr | `FALL_THROUGH`
<a id="insn-00c2dec4"></a> `00c2dec4` | `01 00 00 14` | b 0x00c2dec8 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00c2deac`](#insn-00c2deac) 範囲 `[['00c2deac', '00c2dec7']]`

## 命令位置別の参照

- [`00c2debc`](#insn-00c2debc) → `0010ffff`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `Elf64_Sym[6813]`
- [`00c2dec4`](#insn-00c2dec4) → [`00c2dec8`](00c2dec8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c2dec8` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00c2debc`](#insn-00c2debc)

~~~json
{
  "source": "00c2debc",
  "target": "0010ffff",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "001002f8",
  "offset": 64775,
  "size": 163512,
  "datatype": "Elf64_Sym[6813]",
  "bytes": "0000000000000000000000000000000000000000000000000100000012000000",
  "capture_start": "001002f8",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00c2dec4`](#insn-00c2dec4)

~~~json
{
  "source": "00c2dec4",
  "target": "00c2dec8",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 005ddecc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0083.md#review-d336181973add6adda338564bbbe256a)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "005ddecc",
  "name": "FUN_005ddecc",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d1ee84ee49cebddcc1d818d72797d7190f631130a42b2ecf02b2edfa1658da41",
  "source_text_sha256": "d1ee84ee49cebddcc1d818d72797d7190f631130a42b2ecf02b2edfa1658da41",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "005ddecc",
        "005ddee3"
      ]
    ],
    "bytes_sha256": "b974010b3ea903c6d6011dcd6f7b37dc1fec29fa9542871012ff8fb63d05f1a7",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 618 bytes

~~~c

void FUN_005ddecc(long param_1,undefined8 *param_2)

{
  undefined8 uVar1;
  
  *param_2 = &PTR_FUN_00c762d8;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 005dde10 with catch @ 005dded8
                        */
  uVar1 = *(undefined8 *)(param_1 + 8);
                    /* catch(type#1 @ 00000000) { ... } // from try @ 005dddd4 with catch @ 005ddedc
                        */
  param_2[2] = *(undefined8 *)(param_1 + 0x10);
  param_2[1] = uVar1;
                    /* catch(type#1 @ 00000000) { ... } // from try @ 005ddd5c with catch @ 005ddee0
                        */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-005ddecc"></a> `005ddecc` | `c8 34 00 b0` | adrp x8,0xc76000 | `FALL_THROUGH`
<a id="insn-005dded0"></a> `005dded0` | `08 61 0b 91` | add x8,x8,#0x2d8 | `FALL_THROUGH`
<a id="insn-005dded4"></a> `005dded4` | `28 00 00 f9` | str x8,[x1] | `FALL_THROUGH`
<a id="insn-005dded8"></a> `005dded8` | `00 80 c0 3c` | ldur q0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-005ddedc"></a> `005ddedc` | `20 80 80 3c` | stur q0,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-005ddee0"></a> `005ddee0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`005ddecc`](#insn-005ddecc) 範囲 `[['005ddecc', '005dded7']]`
  - `FALL_THROUGH` [`005dded4`](#insn-005dded4) → [`005dded8`](#insn-005dded8)
- ブロック [`005dded8`](#insn-005dded8) 範囲 `[['005dded8', '005ddedb']]`
  - `FALL_THROUGH` [`005dded8`](#insn-005dded8) → [`005ddedc`](#insn-005ddedc)
- ブロック [`005ddedc`](#insn-005ddedc) 範囲 `[['005ddedc', '005ddedf']]`
  - `FALL_THROUGH` [`005ddedc`](#insn-005ddedc) → [`005ddee0`](#insn-005ddee0)
- ブロック [`005ddee0`](#insn-005ddee0) 範囲 `[['005ddee0', '005ddee3']]`

## 命令位置別の参照

- [`005dded4`](#insn-005dded4) → `00c762d8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`005dded4`](#insn-005dded4)

~~~json
{
  "source": "005dded4",
  "target": "00c762d8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c762d8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~

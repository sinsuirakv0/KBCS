# 00be2eac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bdf570`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf570.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0006.md#compare-b516550435039f5cc4f1c4970fbf3b0f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00be2eac",
  "name": "_ZN8firebase4auth4UserD2Ev",
  "size": 24,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "f170db7bb70ed1c8d1315b27798f809a35e01c0b15e1cefa0ca5b734c11e40a8",
  "source_text_sha256": "f170db7bb70ed1c8d1315b27798f809a35e01c0b15e1cefa0ca5b734c11e40a8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00be2eac",
        "00be2ec3"
      ]
    ],
    "bytes_sha256": "3a9820380d19e35f15bb7e9a34a91e9bfd0741963b308dc202bc92971a36bf22",
    "instruction_count": 6,
    "instruction_bytes": 24,
    "body_bytes": 24,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f6a0](../00c5f/00c5f6a0.md)

## 呼び出し先

- [00c627d0](../00c62/00c627d0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 242 bytes

~~~c

void _ZN8firebase4auth4UserD2Ev(long *param_1)

{
  undefined *puVar1;
  
  puVar1 = PTR__ZTVN8firebase4auth4UserE_00ca0a10;
  param_1[0x13] = 0;
  *param_1 = (long)(puVar1 + 0x10);
  _ZN8firebase4auth17UserInfoInterfaceD2Ev();
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00be2eac"></a> `00be2eac` | `e8 05 00 d0` | adrp x8,0xca0000 | `FALL_THROUGH`
<a id="insn-00be2eb0"></a> `00be2eb0` | `08 09 45 f9` | ldr x8,[x8, #0xa10] | `FALL_THROUGH`
<a id="insn-00be2eb4"></a> `00be2eb4` | `1f 4c 00 f9` | str xzr,[x0, #0x98] | `FALL_THROUGH`
<a id="insn-00be2eb8"></a> `00be2eb8` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00be2ebc"></a> `00be2ebc` | `08 00 00 f9` | str x8,[x0] | `FALL_THROUGH`
<a id="insn-00be2ec0"></a> `00be2ec0` | `44 fe 01 14` | b 0x00c627d0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00be2eac`](#insn-00be2eac) 範囲 `[['00be2eac', '00be2ec3']]`

## 命令位置別の参照

- [`00be2eb0`](#insn-00be2eb0) → `00ca0a10`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00be2ebc`](#insn-00be2ebc) → `00c978f8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[80]`
- [`00be2ec0`](#insn-00be2ec0) → [`00c627d0`](../00c62/00c627d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c627d0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00be2eb0`](#insn-00be2eb0)

~~~json
{
  "source": "00be2eb0",
  "target": "00ca0a10",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca0a10",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00be2ebc`](#insn-00be2ebc)

~~~json
{
  "source": "00be2ebc",
  "target": "00c978f8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c978e8",
  "offset": 16,
  "size": 80,
  "datatype": "undefined1[80]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00be2ec0`](#insn-00be2ec0)

~~~json
{
  "source": "00be2ec0",
  "target": "00c627d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

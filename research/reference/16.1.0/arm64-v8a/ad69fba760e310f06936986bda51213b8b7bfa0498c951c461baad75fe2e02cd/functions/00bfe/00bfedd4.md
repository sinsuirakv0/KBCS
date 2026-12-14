# 00bfedd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb498`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb498.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-8d9a942181260d74f7ddc47d91625666)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfedd4",
  "name": "_ZNSt6__ndk15mutex6unlockEv",
  "size": 28,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c5215a3af7a0c8edcb5003269403bef523ca8a90eb1c665a344f74266dc167b8",
  "source_text_sha256": "c5215a3af7a0c8edcb5003269403bef523ca8a90eb1c665a344f74266dc167b8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfedd4",
        "00bfedef"
      ]
    ],
    "bytes_sha256": "5b0fb8e570a693ad78563462005cbeef8b3ca9c81eb75de4950f71b2d9117bd0",
    "instruction_count": 7,
    "instruction_bytes": 28,
    "body_bytes": 28,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5cd40](../00c5c/00c5cd40.md)

## 呼び出し先

- [00c60300](../00c60/00c60300.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 138 bytes

~~~c

int _ZNSt6__ndk15mutex6unlockEv(pthread_mutex_t *param_1)

{
  int iVar1;
  
  iVar1 = pthread_mutex_unlock(param_1);
  return iVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfedd4"></a> `00bfedd4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfedd8"></a> `00bfedd8` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfeddc"></a> `00bfeddc` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfede0"></a> `00bfede0` | `48 85 01 94` | bl 0x00c60300 | `UNCONDITIONAL_CALL`
<a id="insn-00bfede4"></a> `00bfede4` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfede8"></a> `00bfede8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfedec"></a> `00bfedec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfedd4`](#insn-00bfedd4) 範囲 `[['00bfedd4', '00bfedef']]`

## 命令位置別の参照

- [`00bfedd8`](#insn-00bfedd8) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfede0`](#insn-00bfede0) → [`00c60300`](../00c60/00c60300.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c60300` · 推定シンボル `None` · 推定型 `None`
- [`00bfede4`](#insn-00bfede4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfedd8`](#insn-00bfedd8)

~~~json
{
  "source": "00bfedd8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfede0`](#insn-00bfede0)

~~~json
{
  "source": "00bfede0",
  "target": "00c60300",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfede4`](#insn-00bfede4)

~~~json
{
  "source": "00bfede4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

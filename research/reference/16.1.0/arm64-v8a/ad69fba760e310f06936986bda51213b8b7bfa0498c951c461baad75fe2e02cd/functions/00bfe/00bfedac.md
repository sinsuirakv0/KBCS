# 00bfedac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfb470`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb470.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-ac9a151bd8627a2ae3a741a106cc06a2)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfedac",
  "name": "_ZNSt6__ndk15mutex8try_lockEv",
  "size": 36,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "28c84b37fcdb121278cca28c03496ef0e38461d2bd1f4c6f61aca3bffb58de6a",
  "source_text_sha256": "28c84b37fcdb121278cca28c03496ef0e38461d2bd1f4c6f61aca3bffb58de6a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfedac",
        "00bfedcf"
      ]
    ],
    "bytes_sha256": "f7f42c5026454db6b974a4cd489949f65bb13c28bcd9d29890f606cfaf030e56",
    "instruction_count": 9,
    "instruction_bytes": 36,
    "body_bytes": 36,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c62ec0](../00c62/00c62ec0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 147 bytes

~~~c

bool _ZNSt6__ndk15mutex8try_lockEv(pthread_mutex_t *param_1)

{
  int iVar1;
  
  iVar1 = pthread_mutex_trylock(param_1);
  return iVar1 == 0;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfedac"></a> `00bfedac` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfedb0"></a> `00bfedb0` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00bfedb4"></a> `00bfedb4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfedb8"></a> `00bfedb8` | `42 90 01 94` | bl 0x00c62ec0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfedbc"></a> `00bfedbc` | `1f 00 00 71` | cmp w0,#0x0 | `FALL_THROUGH`
<a id="insn-00bfedc0"></a> `00bfedc0` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bfedc4"></a> `00bfedc4` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00bfedc8"></a> `00bfedc8` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfedcc"></a> `00bfedcc` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfedac`](#insn-00bfedac) 範囲 `[['00bfedac', '00bfedcf']]`

## 命令位置別の参照

- [`00bfedb0`](#insn-00bfedb0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfedb8`](#insn-00bfedb8) → [`00c62ec0`](../00c62/00c62ec0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c62ec0` · 推定シンボル `None` · 推定型 `None`
- [`00bfedc4`](#insn-00bfedc4) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfedb0`](#insn-00bfedb0)

~~~json
{
  "source": "00bfedb0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfedb8`](#insn-00bfedb8)

~~~json
{
  "source": "00bfedb8",
  "target": "00c62ec0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfedc4`](#insn-00bfedc4)

~~~json
{
  "source": "00bfedc4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

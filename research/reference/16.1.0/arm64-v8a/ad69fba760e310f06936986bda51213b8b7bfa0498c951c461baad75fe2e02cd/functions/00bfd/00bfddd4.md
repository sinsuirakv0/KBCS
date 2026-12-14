# 00bfddd4

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bfa498`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa498.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0026.md#compare-dfb0d975b5c82729eac5ddfebcd1bf71)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfddd4",
  "name": "_ZNKSt6__ndk114error_category10equivalentEiRKNS_15error_conditionE",
  "size": 68,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9ca5224392bbcb9f94dc2808e1bb53a996e372a303d9b16069d31fdf78dfcff0",
  "source_text_sha256": "9ca5224392bbcb9f94dc2808e1bb53a996e372a303d9b16069d31fdf78dfcff0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfddd4",
        "00bfde17"
      ]
    ],
    "bytes_sha256": "76d706060e144631a3bc6325226f66a85771a5d55e9e25ee23b12ac7b0288d14",
    "instruction_count": 17,
    "instruction_bytes": 68,
    "body_bytes": 68,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 291 bytes

~~~c

bool _ZNKSt6__ndk114error_category10equivalentEiRKNS_15error_conditionE
               (long *param_1,undefined8 param_2,int *param_3)

{
  int iVar1;
  long extraout_x1;
  
  iVar1 = (**(code **)(*param_1 + 0x18))();
  return *(long *)(param_3 + 2) == extraout_x1 && *param_3 == iVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfddd4"></a> `00bfddd4` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfddd8"></a> `00bfddd8` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bfdddc"></a> `00bfdddc` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfdde0"></a> `00bfdde0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00bfdde4"></a> `00bfdde4` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bfdde8"></a> `00bfdde8` | `f3 03 02 aa` | mov x19,x2 | `FALL_THROUGH`
<a id="insn-00bfddec"></a> `00bfddec` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-00bfddf0"></a> `00bfddf0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bfddf4"></a> `00bfddf4` | `68 06 40 f9` | ldr x8,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bfddf8"></a> `00bfddf8` | `69 02 40 b9` | ldr w9,[x19] | `FALL_THROUGH`
<a id="insn-00bfddfc"></a> `00bfddfc` | `1f 01 01 eb` | cmp x8,x1 | `FALL_THROUGH`
<a id="insn-00bfde00"></a> `00bfde00` | `20 01 40 7a` | ccmp w9,w0,#0x0,eq | `FALL_THROUGH`
<a id="insn-00bfde04"></a> `00bfde04` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bfde08"></a> `00bfde08` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfde0c"></a> `00bfde0c` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bfde10"></a> `00bfde10` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfde14"></a> `00bfde14` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfddd4`](#insn-00bfddd4) 範囲 `[['00bfddd4', '00bfde17']]`

## 命令位置別の参照

- [`00bfddd8`](#insn-00bfddd8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfdddc`](#insn-00bfdddc) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde08`](#insn-00bfde08) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfde0c`](#insn-00bfde0c) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfddd8`](#insn-00bfddd8)

~~~json
{
  "source": "00bfddd8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfdddc`](#insn-00bfdddc)

~~~json
{
  "source": "00bfdddc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde08`](#insn-00bfde08)

~~~json
{
  "source": "00bfde08",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfde0c`](#insn-00bfde0c)

~~~json
{
  "source": "00bfde0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

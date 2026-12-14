# 008bcddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `008ba5fc`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) · 移動量 `+0x27e0`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/no_difference_in_scope-0007.md#compare-65c4a52dac389354efc4b30352c83549)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008bcddc",
  "name": "FUN_008bcddc",
  "size": 8,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "19d1edeab4bb3618cc054a0b2eef1b8359ac8aa02787cca48b93babb553a4aed",
  "source_text_sha256": "19d1edeab4bb3618cc054a0b2eef1b8359ac8aa02787cca48b93babb553a4aed",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008bcddc",
        "008bcde3"
      ]
    ],
    "bytes_sha256": "0d15c1d9a7c781be0a3b517bc9e332ead28dc7efc7a19547c5fb172f81911707",
    "instruction_count": 2,
    "instruction_bytes": 8,
    "body_bytes": 8,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [0062a0fc](../0062a/0062a0fc.md)
- [00638df0](../00638/00638df0.md)
- [006752bc](../00675/006752bc.md)
- [0069731c](../00697/0069731c.md)
- [0069795c](../00697/0069795c.md)
- [00698b60](../00698/00698b60.md)
- [00699c00](../00699/00699c00.md)
- [0069a424](../0069a/0069a424.md)
- [0069ade8](../0069a/0069ade8.md)
- [0069aec8](../0069a/0069aec8.md)
- [0069b49c](../0069b/0069b49c.md)
- [0069b6cc](../0069b/0069b6cc.md)
- [006b1b98](../006b1/006b1b98.md)
- [006fc508](../006fc/006fc508.md)
- [006fdf6c](../006fd/006fdf6c.md)
- [007007a4](../00700/007007a4.md)
- [00702a20](../00702/00702a20.md)
- [00787920](../00787/00787920.md)
- [007f7f4c](../007f7/007f7f4c.md)
- [007f8e48](../007f8/007f8e48.md)
- [007fa764](../007fa/007fa764.md)
- [007fb7c0](../007fb/007fb7c0.md)
- [007fbe30](../007fb/007fbe30.md)
- [007fc1c8](../007fc/007fc1c8.md)
- [007fc9f8](../007fc/007fc9f8.md)
- [007fe9ac](../007fe/007fe9ac.md)
- [00800908](../00800/00800908.md)
- [0080187c](../00801/0080187c.md)
- [008393e4](../00839/008393e4.md)
- [008d3970](../008d3/008d3970.md)
- [008eeb10](../008ee/008eeb10.md)
- [00982608](../00982/00982608.md)
- [009c59b8](../009c5/009c59b8.md)
- [00a01ab8](../00a01/00a01ab8.md)
- [00a04650](../00a04/00a04650.md)
- [00a0480c](../00a04/00a0480c.md)
- [00a04c2c](../00a04/00a04c2c.md)
- [00a059e4](../00a05/00a059e4.md)
- [00a067cc](../00a06/00a067cc.md)
- [00a0835c](../00a08/00a0835c.md)
- [00a08a9c](../00a08/00a08a9c.md)
- [00a7e244](../00a7e/00a7e244.md)
- [00abc4cc](../00abc/00abc4cc.md)
- [00af3230](../00af3/00af3230.md)
- [00af4118](../00af4/00af4118.md)
- [00af5f7c](../00af5/00af5f7c.md)
- [00b12000](../00b12/00b12000.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 87 bytes

~~~c

undefined4 FUN_008bcddc(long param_1)

{
  return *(undefined4 *)(param_1 + 0x60);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008bcddc"></a> `008bcddc` | `00 60 40 b9` | ldr w0,[x0, #0x60] | `FALL_THROUGH`
<a id="insn-008bcde0"></a> `008bcde0` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008bcddc`](#insn-008bcddc) 範囲 `[['008bcddc', '008bcde3']]`

## 命令位置別の参照


## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ


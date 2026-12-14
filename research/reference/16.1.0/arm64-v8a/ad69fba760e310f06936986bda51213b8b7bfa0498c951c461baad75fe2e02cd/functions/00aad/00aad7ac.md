# 00aad7ac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0130.md#review-366671720312d20e16cbb5891019264f)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aad7ac",
  "name": "FUN_00aad7ac",
  "size": 40,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "388458ec2b54179a017d1f622b8ead5effda381d15ee1dd608b5e2ab948adf37",
  "source_text_sha256": "388458ec2b54179a017d1f622b8ead5effda381d15ee1dd608b5e2ab948adf37",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aad7ac",
        "00aad7d3"
      ]
    ],
    "bytes_sha256": "8c8f202562bec964900aa7f1886fd1b245732a7d1598ec05b845b92691ca75e9",
    "instruction_count": 10,
    "instruction_bytes": 40,
    "body_bytes": 40,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00aa8450](../00aa8/00aa8450.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [0087cdf0](../0087c/0087cdf0.md)

## 関連文字列（未確認候補）

~~~text
"BcResNekoManeki"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 155 bytes

~~~c

void FUN_00aad7ac(void)

{
  long lVar1;
  
  lVar1 = FUN_00854db4();
  FUN_0087cdf0(*(undefined8 *)(lVar1 + 0x22b8),"BcResNekoManeki",0,0);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aad7ac"></a> `00aad7ac` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-00aad7b0"></a> `00aad7b0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aad7b4"></a> `00aad7b4` | `80 9d f6 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aad7b8"></a> `00aad7b8` | `00 5c 51 f9` | ldr x0,[x0, #0x22b8] | `FALL_THROUGH`
<a id="insn-00aad7bc"></a> `00aad7bc` | `81 c0 ff d0` | adrp x1,0x2bf000 | `FALL_THROUGH`
<a id="insn-00aad7c0"></a> `00aad7c0` | `21 a8 05 91` | add x1,x1,#0x16a | `FALL_THROUGH`
<a id="insn-00aad7c4"></a> `00aad7c4` | `e2 03 1f aa` | mov x2,xzr | `FALL_THROUGH`
<a id="insn-00aad7c8"></a> `00aad7c8` | `e3 03 1f aa` | mov x3,xzr | `FALL_THROUGH`
<a id="insn-00aad7cc"></a> `00aad7cc` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-00aad7d0"></a> `00aad7d0` | `88 3d f7 17` | b 0x0087cdf0 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aad7ac`](#insn-00aad7ac) 範囲 `[['00aad7ac', '00aad7d3']]`

## 命令位置別の参照

- [`00aad7ac`](#insn-00aad7ac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aad7b4`](#insn-00aad7b4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aad7c0`](#insn-00aad7c0) → `002bf16a`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00aad7cc`](#insn-00aad7cc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aad7d0`](#insn-00aad7d0) → [`0087cdf0`](../0087c/0087cdf0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0087cdf0` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aad7ac`](#insn-00aad7ac)

~~~json
{
  "source": "00aad7ac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aad7b4`](#insn-00aad7b4)

~~~json
{
  "source": "00aad7b4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aad7c0`](#insn-00aad7c0)

~~~json
{
  "source": "00aad7c0",
  "target": "002bf16a",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002bf16a",
  "offset": 0,
  "size": 16,
  "datatype": "string",
  "bytes": "42635265734e656b6f4d616e656b6900",
  "capture_start": "002bf16a",
  "capture_bytes": 16,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00aad7cc`](#insn-00aad7cc)

~~~json
{
  "source": "00aad7cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aad7d0`](#insn-00aad7d0)

~~~json
{
  "source": "00aad7d0",
  "target": "0087cdf0",
  "target_space": "ram",
  "resolution": "function"
}
~~~

# 00bbc0ec

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00bb87b0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb87b0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/inspection-0024.md#compare-afe4fd3a8409f65b6190d48c0905bdab)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bbc0ec",
  "name": "_ZN8firebase9messaging16PollableListener18PollUnregistrationEPb",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "b81748cba5154f3c5645fa5ac5cb390949c24a34e89b16461c64c00e5c11f7e8",
  "source_text_sha256": "b81748cba5154f3c5645fa5ac5cb390949c24a34e89b16461c64c00e5c11f7e8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bbc0ec",
        "00bbc127"
      ]
    ],
    "bytes_sha256": "ec9f38dca8f3c430e5c634b2f6f7a6292a7ba6d2c561c6049cc434ad847da0bf",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c61f80](../00c61/00c61f80.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 447 bytes

~~~c

void _ZN8firebase9messaging16PollableListener18PollUnregistrationEPb
               (undefined8 *param_1,long param_2,byte *param_3)

{
  byte bVar1;
  
  *param_1 = 0;
  param_1[1] = 0;
  param_1[2] = 0;
  bVar1 = _ZN8firebase9messaging20PollableListenerImpl18PollUnregistrationEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
                    (*(undefined8 *)(param_2 + 8),param_1);
  *param_3 = bVar1 & 1;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bbc0ec"></a> `00bbc0ec` | `f4 4f be a9` | stp x20,x19,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00bbc0f0"></a> `00bbc0f0` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc0f4"></a> `00bbc0f4` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bbc0f8"></a> `00bbc0f8` | `1f 7d 00 a9` | stp xzr,xzr,[x8] | `FALL_THROUGH`
<a id="insn-00bbc0fc"></a> `00bbc0fc` | `1f 09 00 f9` | str xzr,[x8, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc100"></a> `00bbc100` | `00 04 40 f9` | ldr x0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bbc104"></a> `00bbc104` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bbc108"></a> `00bbc108` | `f4 03 01 aa` | mov x20,x1 | `FALL_THROUGH`
<a id="insn-00bbc10c"></a> `00bbc10c` | `e1 03 08 aa` | mov x1,x8 | `FALL_THROUGH`
<a id="insn-00bbc110"></a> `00bbc110` | `9c 97 02 94` | bl 0x00c61f80 | `UNCONDITIONAL_CALL`
<a id="insn-00bbc114"></a> `00bbc114` | `08 00 00 12` | and w8,w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bbc118"></a> `00bbc118` | `88 02 00 39` | strb w8,[x20] | `FALL_THROUGH`
<a id="insn-00bbc11c"></a> `00bbc11c` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bbc120"></a> `00bbc120` | `f4 4f c2 a8` | ldp x20,x19,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00bbc124"></a> `00bbc124` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bbc0ec`](#insn-00bbc0ec) 範囲 `[['00bbc0ec', '00bbc127']]`

## 命令位置別の参照

- [`00bbc0ec`](#insn-00bbc0ec) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc0f0`](#insn-00bbc0f0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bbc110`](#insn-00bbc110) → [`00c61f80`](../00c61/00c61f80.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c61f80` · 推定シンボル `None` · 推定型 `None`
- [`00bbc11c`](#insn-00bbc11c) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bbc0ec`](#insn-00bbc0ec)

~~~json
{
  "source": "00bbc0ec",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc0f0`](#insn-00bbc0f0)

~~~json
{
  "source": "00bbc0f0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bbc110`](#insn-00bbc110)

~~~json
{
  "source": "00bbc110",
  "target": "00c61f80",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bbc11c`](#insn-00bbc11c)

~~~json
{
  "source": "00bbc11c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

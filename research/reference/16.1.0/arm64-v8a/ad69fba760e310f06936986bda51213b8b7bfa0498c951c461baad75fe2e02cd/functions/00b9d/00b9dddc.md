# 00b9dddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00b9a4a0`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a4a0.md) · 移動量 `+0x393c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/detail_skipped-0005.md#compare-68f1c274112eb3efc93de152ab62dc3c)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00b9dddc",
  "name": "_ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE9underflowEv",
  "size": 80,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "00fda379a37be9db609d4db873a985c01ecd537c7ab5941f8f16df836c12f761",
  "source_text_sha256": "00fda379a37be9db609d4db873a985c01ecd537c7ab5941f8f16df836c12f761",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00b9dddc",
        "00b9de2b"
      ]
    ],
    "bytes_sha256": "54ccb89d4e6c73efe384ca0a52fb38254e040763749e34324585c4250631d246",
    "instruction_count": 20,
    "instruction_bytes": 80,
    "body_bytes": 80,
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

## 疑似コード / UTF-8 688 bytes

~~~c

ulong _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE9underflowEv
                (long param_1)

{
  byte *pbVar1;
  byte *pbVar2;
  
  pbVar2 = *(byte **)(param_1 + 0x30);
  pbVar1 = *(byte **)(param_1 + 0x58);
  if (*(byte **)(param_1 + 0x58) < pbVar2) {
    *(byte **)(param_1 + 0x58) = pbVar2;
    pbVar1 = pbVar2;
  }
  if ((*(byte *)(param_1 + 0x60) >> 3 & 1) != 0) {
    pbVar2 = *(byte **)(param_1 + 0x20);
    if (*(byte **)(param_1 + 0x20) < pbVar1) {
      *(byte **)(param_1 + 0x20) = pbVar1;
      pbVar2 = pbVar1;
    }
    if (*(byte **)(param_1 + 0x18) < pbVar2) {
      return (ulong)**(byte **)(param_1 + 0x18);
    }
  }
  return 0xffffffff;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00b9dddc"></a> `00b9dddc` | `08 2c 40 f9` | ldr x8,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00b9dde0"></a> `00b9dde0` | `09 18 40 f9` | ldr x9,[x0, #0x30] | `FALL_THROUGH`
<a id="insn-00b9dde4"></a> `00b9dde4` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b9dde8"></a> `00b9dde8` | `62 00 00 54` | b.cs 0x00b9ddf4 | `CONDITIONAL_JUMP`
<a id="insn-00b9ddec"></a> `00b9ddec` | `e8 03 09 aa` | mov x8,x9 | `FALL_THROUGH`
<a id="insn-00b9ddf0"></a> `00b9ddf0` | `09 2c 00 f9` | str x9,[x0, #0x58] | `FALL_THROUGH`
<a id="insn-00b9ddf4"></a> `00b9ddf4` | `09 80 41 39` | ldrb w9,[x0, #0x60] | `FALL_THROUGH`
<a id="insn-00b9ddf8"></a> `00b9ddf8` | `69 01 18 36` | tbz w9,#0x3,0x00b9de24 | `CONDITIONAL_JUMP`
<a id="insn-00b9ddfc"></a> `00b9ddfc` | `09 10 40 f9` | ldr x9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00b9de00"></a> `00b9de00` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00b9de04"></a> `00b9de04` | `62 00 00 54` | b.cs 0x00b9de10 | `CONDITIONAL_JUMP`
<a id="insn-00b9de08"></a> `00b9de08` | `e9 03 08 aa` | mov x9,x8 | `FALL_THROUGH`
<a id="insn-00b9de0c"></a> `00b9de0c` | `08 10 00 f9` | str x8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00b9de10"></a> `00b9de10` | `08 0c 40 f9` | ldr x8,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00b9de14"></a> `00b9de14` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00b9de18"></a> `00b9de18` | `62 00 00 54` | b.cs 0x00b9de24 | `CONDITIONAL_JUMP`
<a id="insn-00b9de1c"></a> `00b9de1c` | `00 01 40 39` | ldrb w0,[x8] | `FALL_THROUGH`
<a id="insn-00b9de20"></a> `00b9de20` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00b9de24"></a> `00b9de24` | `00 00 80 12` | mov w0,#0xffffffff | `FALL_THROUGH`
<a id="insn-00b9de28"></a> `00b9de28` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00b9dddc`](#insn-00b9dddc) 範囲 `[['00b9dddc', '00b9ddeb']]`
  - `CONDITIONAL_JUMP` [`00b9dde8`](#insn-00b9dde8) → [`00b9ddf4`](#insn-00b9ddf4)
  - `FALL_THROUGH` [`00b9dde8`](#insn-00b9dde8) → [`00b9ddec`](#insn-00b9ddec)
- ブロック [`00b9ddec`](#insn-00b9ddec) 範囲 `[['00b9ddec', '00b9ddf3']]`
  - `FALL_THROUGH` [`00b9ddf0`](#insn-00b9ddf0) → [`00b9ddf4`](#insn-00b9ddf4)
- ブロック [`00b9ddf4`](#insn-00b9ddf4) 範囲 `[['00b9ddf4', '00b9ddfb']]`
  - `CONDITIONAL_JUMP` [`00b9ddf8`](#insn-00b9ddf8) → [`00b9de24`](#insn-00b9de24)
  - `FALL_THROUGH` [`00b9ddf8`](#insn-00b9ddf8) → [`00b9ddfc`](#insn-00b9ddfc)
- ブロック [`00b9ddfc`](#insn-00b9ddfc) 範囲 `[['00b9ddfc', '00b9de07']]`
  - `CONDITIONAL_JUMP` [`00b9de04`](#insn-00b9de04) → [`00b9de10`](#insn-00b9de10)
  - `FALL_THROUGH` [`00b9de04`](#insn-00b9de04) → [`00b9de08`](#insn-00b9de08)
- ブロック [`00b9de08`](#insn-00b9de08) 範囲 `[['00b9de08', '00b9de0f']]`
  - `FALL_THROUGH` [`00b9de0c`](#insn-00b9de0c) → [`00b9de10`](#insn-00b9de10)
- ブロック [`00b9de10`](#insn-00b9de10) 範囲 `[['00b9de10', '00b9de1b']]`
  - `CONDITIONAL_JUMP` [`00b9de18`](#insn-00b9de18) → [`00b9de24`](#insn-00b9de24)
  - `FALL_THROUGH` [`00b9de18`](#insn-00b9de18) → [`00b9de1c`](#insn-00b9de1c)
- ブロック [`00b9de1c`](#insn-00b9de1c) 範囲 `[['00b9de1c', '00b9de23']]`
- ブロック [`00b9de24`](#insn-00b9de24) 範囲 `[['00b9de24', '00b9de2b']]`

## 命令位置別の参照

- [`00b9dde8`](#insn-00b9dde8) → [`00b9ddf4`](#insn-00b9ddf4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9ddf8`](#insn-00b9ddf8) → [`00b9de24`](#insn-00b9de24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9de04`](#insn-00b9de04) → [`00b9de10`](#insn-00b9de10) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00b9de18`](#insn-00b9de18) → [`00b9de24`](#insn-00b9de24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00b9dde8`](#insn-00b9dde8)

~~~json
{
  "source": "00b9dde8",
  "target": "00b9ddf4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9ddf8`](#insn-00b9ddf8)

~~~json
{
  "source": "00b9ddf8",
  "target": "00b9de24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9de04`](#insn-00b9de04)

~~~json
{
  "source": "00b9de04",
  "target": "00b9de10",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00b9de18`](#insn-00b9de18)

~~~json
{
  "source": "00b9de18",
  "target": "00b9de24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

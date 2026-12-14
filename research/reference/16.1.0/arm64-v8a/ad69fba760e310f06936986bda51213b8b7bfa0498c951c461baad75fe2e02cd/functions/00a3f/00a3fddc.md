# 00a3fddc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00a3cc34`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3c/00a3cc34.md) · 移動量 `+0x31a8`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0056.md#compare-2dd652ecee5b098defd63813ebec9e85)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00a3fddc",
  "name": "FUN_00a3fddc",
  "size": 64,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "1739382176f63b7d6aadaf2601ea9c612c3a819daf6ee39049951139a840009a",
  "source_text_sha256": "1739382176f63b7d6aadaf2601ea9c612c3a819daf6ee39049951139a840009a",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00a3fddc",
        "00a3fe1b"
      ]
    ],
    "bytes_sha256": "53a332c8412e71760aa43540da30396c110d084412bf931df336d821a19294d1",
    "instruction_count": 16,
    "instruction_bytes": 64,
    "body_bytes": 64,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00a3f020](../00a3f/00a3f020.md)

## 呼び出し先

- [005c3dc8](../005c3/005c3dc8.md)
- [0086dd04](../0086d/0086dd04.md)
- [00c5cb00](../00c5c/00c5cb00.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 316 bytes

~~~c

void FUN_00a3fddc(long param_1)

{
  void *__ptr;
  
  FUN_005c3dc8(param_1 + 0x30,*(undefined8 *)(param_1 + 0x38));
  __ptr = *(void **)(param_1 + 0x18);
  if (__ptr != (void *)0x0) {
    *(void **)(param_1 + 0x20) = __ptr;
    _ZdlPv(__ptr);
  }
  FUN_0086dd04(param_1,*(undefined8 *)(param_1 + 8));
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00a3fddc"></a> `00a3fddc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00a3fde0"></a> `00a3fde0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fde4"></a> `00a3fde4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00a3fde8"></a> `00a3fde8` | `01 1c 40 f9` | ldr x1,[x0, #0x38] | `FALL_THROUGH`
<a id="insn-00a3fdec"></a> `00a3fdec` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00a3fdf0"></a> `00a3fdf0` | `00 c0 00 91` | add x0,x0,#0x30 | `FALL_THROUGH`
<a id="insn-00a3fdf4"></a> `00a3fdf4` | `f5 0f ee 97` | bl 0x005c3dc8 | `UNCONDITIONAL_CALL`
<a id="insn-00a3fdf8"></a> `00a3fdf8` | `60 0e 40 f9` | ldr x0,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00a3fdfc"></a> `00a3fdfc` | `60 00 00 b4` | cbz x0,0x00a3fe08 | `CONDITIONAL_JUMP`
<a id="insn-00a3fe00"></a> `00a3fe00` | `60 12 00 f9` | str x0,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-00a3fe04"></a> `00a3fe04` | `3f 73 08 94` | bl 0x00c5cb00 | `UNCONDITIONAL_CALL`
<a id="insn-00a3fe08"></a> `00a3fe08` | `61 06 40 f9` | ldr x1,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00a3fe0c"></a> `00a3fe0c` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00a3fe10"></a> `00a3fe10` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00a3fe14"></a> `00a3fe14` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00a3fe18"></a> `00a3fe18` | `bb b7 f8 17` | b 0x0086dd04 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00a3fddc`](#insn-00a3fddc) 範囲 `[['00a3fddc', '00a3fdff']]`
  - `CONDITIONAL_JUMP` [`00a3fdfc`](#insn-00a3fdfc) → [`00a3fe08`](#insn-00a3fe08)
  - `FALL_THROUGH` [`00a3fdfc`](#insn-00a3fdfc) → [`00a3fe00`](#insn-00a3fe00)
- ブロック [`00a3fe00`](#insn-00a3fe00) 範囲 `[['00a3fe00', '00a3fe07']]`
  - `FALL_THROUGH` [`00a3fe04`](#insn-00a3fe04) → [`00a3fe08`](#insn-00a3fe08)
- ブロック [`00a3fe08`](#insn-00a3fe08) 範囲 `[['00a3fe08', '00a3fe1b']]`

## 命令位置別の参照

- [`00a3fddc`](#insn-00a3fddc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fde0`](#insn-00a3fde0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fdf4`](#insn-00a3fdf4) → [`005c3dc8`](../005c3/005c3dc8.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005c3dc8` · 推定シンボル `None` · 推定型 `None`
- [`00a3fdfc`](#insn-00a3fdfc) → [`00a3fe08`](#insn-00a3fe08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fe04`](#insn-00a3fe04) → [`00c5cb00`](../00c5c/00c5cb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cb00` · 推定シンボル `None` · 推定型 `None`
- [`00a3fe10`](#insn-00a3fe10) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fe14`](#insn-00a3fe14) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00a3fe18`](#insn-00a3fe18) → [`0086dd04`](../0086d/0086dd04.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0086dd04` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00a3fddc`](#insn-00a3fddc)

~~~json
{
  "source": "00a3fddc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fde0`](#insn-00a3fde0)

~~~json
{
  "source": "00a3fde0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fdf4`](#insn-00a3fdf4)

~~~json
{
  "source": "00a3fdf4",
  "target": "005c3dc8",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a3fdfc`](#insn-00a3fdfc)

~~~json
{
  "source": "00a3fdfc",
  "target": "00a3fe08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fe04`](#insn-00a3fe04)

~~~json
{
  "source": "00a3fe04",
  "target": "00c5cb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00a3fe10`](#insn-00a3fe10)

~~~json
{
  "source": "00a3fe10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fe14`](#insn-00a3fe14)

~~~json
{
  "source": "00a3fe14",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00a3fe18`](#insn-00a3fe18)

~~~json
{
  "source": "00a3fe18",
  "target": "0086dd04",
  "target_space": "ram",
  "resolution": "function"
}
~~~

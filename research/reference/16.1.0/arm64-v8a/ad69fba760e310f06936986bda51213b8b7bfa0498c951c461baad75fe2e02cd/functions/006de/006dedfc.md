# 006dedfc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `006dcd18`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcd18.md) · 移動量 `+0x20e4`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/high-0004.md#compare-fcc63b9655ef391f8250b4e54b5da5d8)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006dedfc",
  "name": "FUN_006dedfc",
  "size": 60,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4099124542732fe5a9402dab6a058a2bf1668d28da9ec57d976df93072a86f5d",
  "source_text_sha256": "4099124542732fe5a9402dab6a058a2bf1668d28da9ec57d976df93072a86f5d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006dedfc",
        "006dee37"
      ]
    ],
    "bytes_sha256": "72ab5b2f64fc184167e41b8e46e6b91d89a3f2828f8af78857092976dbb3a79d",
    "instruction_count": 15,
    "instruction_bytes": 60,
    "body_bytes": 60,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006dfc1c](../006df/006dfc1c.md)

## 呼び出し先

解決済みの記録なし。

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 372 bytes

~~~c

void FUN_006dedfc(long param_1,int param_2)

{
  uint uVar1;
  
  uVar1 = param_2 - 3;
  *(int *)(param_1 + 0x24) = param_2;
  *(undefined8 *)(param_1 + 8) = 0;
  *(undefined8 *)(param_1 + 0x14) = 0;
  if ((uVar1 < 8) && ((0xc3U >> (ulong)(uVar1 & 0x1f) & 1) != 0)) {
    *(undefined4 *)(param_1 + 8) = *(undefined4 *)(&DAT_002e2738 + (ulong)uVar1 * 4);
  }
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006dedfc"></a> `006dedfc` | `00 e4 00 6f` | movi v0.2D,#0x0 | `FALL_THROUGH`
<a id="insn-006dee00"></a> `006dee00` | `28 0c 00 51` | sub w8,w1,#0x3 | `FALL_THROUGH`
<a id="insn-006dee04"></a> `006dee04` | `01 24 00 b9` | str w1,[x0, #0x24] | `FALL_THROUGH`
<a id="insn-006dee08"></a> `006dee08` | `1f 1d 00 71` | cmp w8,#0x7 | `FALL_THROUGH`
<a id="insn-006dee0c"></a> `006dee0c` | `00 04 00 fd` | str d0,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-006dee10"></a> `006dee10` | `00 40 01 fc` | stur d0,[x0, #0x14] | `FALL_THROUGH`
<a id="insn-006dee14"></a> `006dee14` | `08 01 00 54` | b.hi 0x006dee34 | `CONDITIONAL_JUMP`
<a id="insn-006dee18"></a> `006dee18` | `69 18 80 52` | mov w9,#0xc3 | `FALL_THROUGH`
<a id="insn-006dee1c"></a> `006dee1c` | `29 25 c8 1a` | lsr w9,w9,w8 | `FALL_THROUGH`
<a id="insn-006dee20"></a> `006dee20` | `a9 00 00 36` | tbz w9,#0x0,0x006dee34 | `CONDITIONAL_JUMP`
<a id="insn-006dee24"></a> `006dee24` | `29 e0 ff 90` | adrp x9,0x2e2000 | `FALL_THROUGH`
<a id="insn-006dee28"></a> `006dee28` | `29 e1 1c 91` | add x9,x9,#0x738 | `FALL_THROUGH`
<a id="insn-006dee2c"></a> `006dee2c` | `28 59 68 b8` | ldr w8,[x9, w8, UXTW #0x2] | `FALL_THROUGH`
<a id="insn-006dee30"></a> `006dee30` | `08 08 00 b9` | str w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-006dee34"></a> `006dee34` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006dedfc`](#insn-006dedfc) 範囲 `[['006dedfc', '006dee17']]`
  - `CONDITIONAL_JUMP` [`006dee14`](#insn-006dee14) → [`006dee34`](#insn-006dee34)
  - `FALL_THROUGH` [`006dee14`](#insn-006dee14) → [`006dee18`](#insn-006dee18)
- ブロック [`006dee18`](#insn-006dee18) 範囲 `[['006dee18', '006dee23']]`
  - `CONDITIONAL_JUMP` [`006dee20`](#insn-006dee20) → [`006dee34`](#insn-006dee34)
  - `FALL_THROUGH` [`006dee20`](#insn-006dee20) → [`006dee24`](#insn-006dee24)
- ブロック [`006dee24`](#insn-006dee24) 範囲 `[['006dee24', '006dee33']]`
  - `FALL_THROUGH` [`006dee30`](#insn-006dee30) → [`006dee34`](#insn-006dee34)
- ブロック [`006dee34`](#insn-006dee34) 範囲 `[['006dee34', '006dee37']]`

## 命令位置別の参照

- [`006dee14`](#insn-006dee14) → [`006dee34`](#insn-006dee34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006dee20`](#insn-006dee20) → [`006dee34`](#insn-006dee34) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006dee2c`](#insn-006dee2c) → `002e2738`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006dee14`](#insn-006dee14)

~~~json
{
  "source": "006dee14",
  "target": "006dee34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006dee20`](#insn-006dee20)

~~~json
{
  "source": "006dee20",
  "target": "006dee34",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006dee2c`](#insn-006dee2c)

~~~json
{
  "source": "006dee2c",
  "target": "002e2738",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~

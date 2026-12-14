# 006eefac

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0093.md#review-26e7ce52fb3b2d38ab4e1bfccd5410da)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "006eefac",
  "name": "FUN_006eefac",
  "size": 92,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "4a7fd4e31c7fe21bf374474ae4a936e6e9b5dc849b73cbd6c8dc86587b513121",
  "source_text_sha256": "4a7fd4e31c7fe21bf374474ae4a936e6e9b5dc849b73cbd6c8dc86587b513121",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "006eefac",
        "006ef007"
      ]
    ],
    "bytes_sha256": "69e43a35c974478416cae2e31711b143fc303c7416f7884b638dd01fd85b98f0",
    "instruction_count": 23,
    "instruction_bytes": 92,
    "body_bytes": 92,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006f49b8](../006f4/006f49b8.md)

## 呼び出し先

- [00854db4](../00854/00854db4.md)
- [008e831c](../008e8/008e831c.md)
- [008e8324](../008e8/008e8324.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 369 bytes

~~~c

bool FUN_006eefac(void)

{
  long lVar1;
  ulong uVar2;
  
  lVar1 = FUN_00854db4();
  uVar2 = FUN_008e8324(lVar1 + 0x4610b0);
  if ((uVar2 & 1) == 0) {
    lVar1 = FUN_00854db4();
    uVar2 = FUN_008e831c(lVar1 + 0x4610b0);
    if ((uVar2 & 1) == 0) {
      lVar1 = FUN_00854db4();
      return *(double *)(&DAT_00459d60 + lVar1) <= 0.0;
    }
  }
  return false;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-006eefac"></a> `006eefac` | `fd 7b bf a9` | stp x29,x30,[sp, #-0x10]! | `FALL_THROUGH`
<a id="insn-006eefb0"></a> `006eefb0` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-006eefb4"></a> `006eefb4` | `80 97 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006eefb8"></a> `006eefb8` | `08 84 51 91` | add x8,x0,#0x461, LSL #12 | `FALL_THROUGH`
<a id="insn-006eefbc"></a> `006eefbc` | `00 c1 02 91` | add x0,x8,#0xb0 | `FALL_THROUGH`
<a id="insn-006eefc0"></a> `006eefc0` | `d9 e4 07 94` | bl 0x008e8324 | `UNCONDITIONAL_CALL`
<a id="insn-006eefc4"></a> `006eefc4` | `c0 00 00 37` | tbnz w0,#0x0,0x006eefdc | `CONDITIONAL_JUMP`
<a id="insn-006eefc8"></a> `006eefc8` | `7b 97 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006eefcc"></a> `006eefcc` | `08 84 51 91` | add x8,x0,#0x461, LSL #12 | `FALL_THROUGH`
<a id="insn-006eefd0"></a> `006eefd0` | `00 c1 02 91` | add x0,x8,#0xb0 | `FALL_THROUGH`
<a id="insn-006eefd4"></a> `006eefd4` | `d2 e4 07 94` | bl 0x008e831c | `UNCONDITIONAL_CALL`
<a id="insn-006eefd8"></a> `006eefd8` | `80 00 00 36` | tbz w0,#0x0,0x006eefe8 | `CONDITIONAL_JUMP`
<a id="insn-006eefdc"></a> `006eefdc` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-006eefe0"></a> `006eefe0` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-006eefe4"></a> `006eefe4` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-006eefe8"></a> `006eefe8` | `73 97 05 94` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-006eefec"></a> `006eefec` | `08 ac 93 52` | mov w8,#0x9d60 | `FALL_THROUGH`
<a id="insn-006eeff0"></a> `006eeff0` | `a8 08 a0 72` | movk w8,#0x45, LSL #16 | `FALL_THROUGH`
<a id="insn-006eeff4"></a> `006eeff4` | `00 68 68 fc` | ldr d0,[x0,x8] | `FALL_THROUGH`
<a id="insn-006eeff8"></a> `006eeff8` | `08 20 60 1e` | fcmp d0,#0.0 | `FALL_THROUGH`
<a id="insn-006eeffc"></a> `006eeffc` | `e0 87 9f 1a` | cset w0,ls | `FALL_THROUGH`
<a id="insn-006ef000"></a> `006ef000` | `fd 7b c1 a8` | ldp x29,x30,[sp], #0x10 | `FALL_THROUGH`
<a id="insn-006ef004"></a> `006ef004` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`006eefac`](#insn-006eefac) 範囲 `[['006eefac', '006eefc7']]`
  - `CONDITIONAL_JUMP` [`006eefc4`](#insn-006eefc4) → [`006eefdc`](#insn-006eefdc)
  - `FALL_THROUGH` [`006eefc4`](#insn-006eefc4) → [`006eefc8`](#insn-006eefc8)
- ブロック [`006eefc8`](#insn-006eefc8) 範囲 `[['006eefc8', '006eefdb']]`
  - `CONDITIONAL_JUMP` [`006eefd8`](#insn-006eefd8) → [`006eefe8`](#insn-006eefe8)
  - `FALL_THROUGH` [`006eefd8`](#insn-006eefd8) → [`006eefdc`](#insn-006eefdc)
- ブロック [`006eefdc`](#insn-006eefdc) 範囲 `[['006eefdc', '006eefe7']]`
- ブロック [`006eefe8`](#insn-006eefe8) 範囲 `[['006eefe8', '006ef007']]`

## 命令位置別の参照

- [`006eefac`](#insn-006eefac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006eefb4`](#insn-006eefb4) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006eefc0`](#insn-006eefc0) → [`008e8324`](../008e8/008e8324.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008e8324` · 推定シンボル `None` · 推定型 `None`
- [`006eefc4`](#insn-006eefc4) → [`006eefdc`](#insn-006eefdc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006eefc8`](#insn-006eefc8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006eefd4`](#insn-006eefd4) → [`008e831c`](../008e8/008e831c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008e831c` · 推定シンボル `None` · 推定型 `None`
- [`006eefd8`](#insn-006eefd8) → [`006eefe8`](#insn-006eefe8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006eefe0`](#insn-006eefe0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006eefe8`](#insn-006eefe8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`006eeff4`](#insn-006eeff4) → `00459d60`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`006ef000`](#insn-006ef000) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`006eefac`](#insn-006eefac)

~~~json
{
  "source": "006eefac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006eefb4`](#insn-006eefb4)

~~~json
{
  "source": "006eefb4",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006eefc0`](#insn-006eefc0)

~~~json
{
  "source": "006eefc0",
  "target": "008e8324",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006eefc4`](#insn-006eefc4)

~~~json
{
  "source": "006eefc4",
  "target": "006eefdc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006eefc8`](#insn-006eefc8)

~~~json
{
  "source": "006eefc8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006eefd4`](#insn-006eefd4)

~~~json
{
  "source": "006eefd4",
  "target": "008e831c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006eefd8`](#insn-006eefd8)

~~~json
{
  "source": "006eefd8",
  "target": "006eefe8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006eefe0`](#insn-006eefe0)

~~~json
{
  "source": "006eefe0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006eefe8`](#insn-006eefe8)

~~~json
{
  "source": "006eefe8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`006eeff4`](#insn-006eeff4)

~~~json
{
  "source": "006eeff4",
  "target": "00459d60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`006ef000`](#insn-006ef000)

~~~json
{
  "source": "006ef000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

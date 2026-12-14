# 008eefcc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0115.md#review-b07ac7eef46610b4011944711b9ec876)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "008eefcc",
  "name": "FUN_008eefcc",
  "size": 148,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "860b6ec14a32cbc47a821b1f5ab8c6f3e493071f259734124f16738f80012ea9",
  "source_text_sha256": "860b6ec14a32cbc47a821b1f5ab8c6f3e493071f259734124f16738f80012ea9",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "008eefcc",
        "008ef05f"
      ]
    ],
    "bytes_sha256": "420adcca759b2d463ebbb425889ffd7e5e3f8325b7de4cd57e4988fb257591e1",
    "instruction_count": 37,
    "instruction_bytes": 148,
    "body_bytes": 148,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [006dac60](../006da/006dac60.md)

## 呼び出し先

- [008ef060](../008ef/008ef060.md)
- [008ef4cc](../008ef/008ef4cc.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1156 bytes

~~~c

void FUN_008eefcc(long param_1,ulong param_2)

{
  int iVar1;
  
                    /* try { // try from 008eefd4 to 009eefe3 has its CatchHandler @ 008f2960 */
  if (*(int *)(param_1 + 0xee0) == 2) {
    if ((param_2 & 1) == 0) {
      iVar1 = *(int *)(param_1 + 0xcf8);
      if (DAT_00ca9664 == iVar1) {
        return;
      }
    }
    else {
      iVar1 = *(int *)(param_1 + 0xcf8);
    }
                    /* try { // try from 008ef044 to 009ef053 has its CatchHandler @ 008f2960 */
    FUN_008ef4cc(param_1 + 0x9d0,iVar1);
    DAT_00ca9664 = *(int *)(param_1 + 0xcf8);
  }
  else {
                    /* try { // try from 008eefe4 to 009ef043 has its CatchHandler @ 008e2848 */
    if (*(int *)(param_1 + 0xee0) == 0) {
      if ((param_2 & 1) == 0) {
        iVar1 = *(int *)(param_1 + 0x7bc);
        if (DAT_00ca9660 == iVar1) {
          return;
        }
      }
      else {
        iVar1 = *(int *)(param_1 + 0x7bc);
      }
      FUN_008ef060(param_1 + 0x7b8,iVar1);
      DAT_00ca9660 = *(int *)(param_1 + 0x7bc);
    }
  }
                    /* try { // try from 008ef054 to 009ef0af has its CatchHandler @ 008e2848 */
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-008eefcc"></a> `008eefcc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-008eefd0"></a> `008eefd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008eefd4"></a> `008eefd4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-008eefd8"></a> `008eefd8` | `08 e0 4e b9` | ldr w8,[x0, #0xee0] | `FALL_THROUGH`
<a id="insn-008eefdc"></a> `008eefdc` | `1f 09 00 71` | cmp w8,#0x2 | `FALL_THROUGH`
<a id="insn-008eefe0"></a> `008eefe0` | `c0 00 00 54` | b.eq 0x008eeff8 | `CONDITIONAL_JUMP`
<a id="insn-008eefe4"></a> `008eefe4` | `88 03 00 35` | cbnz w8,0x008ef054 | `CONDITIONAL_JUMP`
<a id="insn-008eefe8"></a> `008eefe8` | `d3 1d 00 f0` | adrp x19,0xca9000 | `FALL_THROUGH`
<a id="insn-008eefec"></a> `008eefec` | `e1 00 00 36` | tbz w1,#0x0,0x008ef008 | `CONDITIONAL_JUMP`
<a id="insn-008eeff0"></a> `008eeff0` | `01 bc 47 b9` | ldr w1,[x0, #0x7bc] | `FALL_THROUGH`
<a id="insn-008eeff4"></a> `008eeff4` | `09 00 00 14` | b 0x008ef018 | `UNCONDITIONAL_JUMP`
<a id="insn-008eeff8"></a> `008eeff8` | `d3 1d 00 f0` | adrp x19,0xca9000 | `FALL_THROUGH`
<a id="insn-008eeffc"></a> `008eeffc` | `a1 01 00 36` | tbz w1,#0x0,0x008ef030 | `CONDITIONAL_JUMP`
<a id="insn-008ef000"></a> `008ef000` | `01 f8 4c b9` | ldr w1,[x0, #0xcf8] | `FALL_THROUGH`
<a id="insn-008ef004"></a> `008ef004` | `0f 00 00 14` | b 0x008ef040 | `UNCONDITIONAL_JUMP`
<a id="insn-008ef008"></a> `008ef008` | `68 62 46 b9` | ldr w8,[x19, #0x660] | `FALL_THROUGH`
<a id="insn-008ef00c"></a> `008ef00c` | `01 bc 47 b9` | ldr w1,[x0, #0x7bc] | `FALL_THROUGH`
<a id="insn-008ef010"></a> `008ef010` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-008ef014"></a> `008ef014` | `00 02 00 54` | b.eq 0x008ef054 | `CONDITIONAL_JUMP`
<a id="insn-008ef018"></a> `008ef018` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008ef01c"></a> `008ef01c` | `00 e0 1e 91` | add x0,x0,#0x7b8 | `FALL_THROUGH`
<a id="insn-008ef020"></a> `008ef020` | `10 00 00 94` | bl 0x008ef060 | `UNCONDITIONAL_CALL`
<a id="insn-008ef024"></a> `008ef024` | `88 be 47 b9` | ldr w8,[x20, #0x7bc] | `FALL_THROUGH`
<a id="insn-008ef028"></a> `008ef028` | `68 62 06 b9` | str w8,[x19, #0x660] | `FALL_THROUGH`
<a id="insn-008ef02c"></a> `008ef02c` | `0a 00 00 14` | b 0x008ef054 | `UNCONDITIONAL_JUMP`
<a id="insn-008ef030"></a> `008ef030` | `68 66 46 b9` | ldr w8,[x19, #0x664] | `FALL_THROUGH`
<a id="insn-008ef034"></a> `008ef034` | `01 f8 4c b9` | ldr w1,[x0, #0xcf8] | `FALL_THROUGH`
<a id="insn-008ef038"></a> `008ef038` | `1f 01 01 6b` | cmp w8,w1 | `FALL_THROUGH`
<a id="insn-008ef03c"></a> `008ef03c` | `c0 00 00 54` | b.eq 0x008ef054 | `CONDITIONAL_JUMP`
<a id="insn-008ef040"></a> `008ef040` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-008ef044"></a> `008ef044` | `00 40 27 91` | add x0,x0,#0x9d0 | `FALL_THROUGH`
<a id="insn-008ef048"></a> `008ef048` | `21 01 00 94` | bl 0x008ef4cc | `UNCONDITIONAL_CALL`
<a id="insn-008ef04c"></a> `008ef04c` | `88 fa 4c b9` | ldr w8,[x20, #0xcf8] | `FALL_THROUGH`
<a id="insn-008ef050"></a> `008ef050` | `68 66 06 b9` | str w8,[x19, #0x664] | `FALL_THROUGH`
<a id="insn-008ef054"></a> `008ef054` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-008ef058"></a> `008ef058` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-008ef05c"></a> `008ef05c` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`008eefcc`](#insn-008eefcc) 範囲 `[['008eefcc', '008eefd3']]`
  - `FALL_THROUGH` [`008eefd0`](#insn-008eefd0) → [`008eefd4`](#insn-008eefd4)
- ブロック [`008eefd4`](#insn-008eefd4) 範囲 `[['008eefd4', '008eefe3']]`
  - `CONDITIONAL_JUMP` [`008eefe0`](#insn-008eefe0) → [`008eeff8`](#insn-008eeff8)
  - `FALL_THROUGH` [`008eefe0`](#insn-008eefe0) → [`008eefe4`](#insn-008eefe4)
- ブロック [`008eefe4`](#insn-008eefe4) 範囲 `[['008eefe4', '008eefe7']]`
  - `CONDITIONAL_JUMP` [`008eefe4`](#insn-008eefe4) → [`008ef054`](#insn-008ef054)
  - `FALL_THROUGH` [`008eefe4`](#insn-008eefe4) → [`008eefe8`](#insn-008eefe8)
- ブロック [`008eefe8`](#insn-008eefe8) 範囲 `[['008eefe8', '008eefef']]`
  - `CONDITIONAL_JUMP` [`008eefec`](#insn-008eefec) → [`008ef008`](#insn-008ef008)
  - `FALL_THROUGH` [`008eefec`](#insn-008eefec) → [`008eeff0`](#insn-008eeff0)
- ブロック [`008eeff0`](#insn-008eeff0) 範囲 `[['008eeff0', '008eeff7']]`
  - `UNCONDITIONAL_JUMP` [`008eeff4`](#insn-008eeff4) → [`008ef018`](#insn-008ef018)
- ブロック [`008eeff8`](#insn-008eeff8) 範囲 `[['008eeff8', '008eefff']]`
  - `CONDITIONAL_JUMP` [`008eeffc`](#insn-008eeffc) → [`008ef030`](#insn-008ef030)
  - `FALL_THROUGH` [`008eeffc`](#insn-008eeffc) → [`008ef000`](#insn-008ef000)
- ブロック [`008ef000`](#insn-008ef000) 範囲 `[['008ef000', '008ef007']]`
  - `UNCONDITIONAL_JUMP` [`008ef004`](#insn-008ef004) → [`008ef040`](#insn-008ef040)
- ブロック [`008ef008`](#insn-008ef008) 範囲 `[['008ef008', '008ef017']]`
  - `CONDITIONAL_JUMP` [`008ef014`](#insn-008ef014) → [`008ef054`](#insn-008ef054)
  - `FALL_THROUGH` [`008ef014`](#insn-008ef014) → [`008ef018`](#insn-008ef018)
- ブロック [`008ef018`](#insn-008ef018) 範囲 `[['008ef018', '008ef02f']]`
  - `UNCONDITIONAL_JUMP` [`008ef02c`](#insn-008ef02c) → [`008ef054`](#insn-008ef054)
- ブロック [`008ef030`](#insn-008ef030) 範囲 `[['008ef030', '008ef03f']]`
  - `CONDITIONAL_JUMP` [`008ef03c`](#insn-008ef03c) → [`008ef054`](#insn-008ef054)
  - `FALL_THROUGH` [`008ef03c`](#insn-008ef03c) → [`008ef040`](#insn-008ef040)
- ブロック [`008ef040`](#insn-008ef040) 範囲 `[['008ef040', '008ef043']]`
  - `FALL_THROUGH` [`008ef040`](#insn-008ef040) → [`008ef044`](#insn-008ef044)
- ブロック [`008ef044`](#insn-008ef044) 範囲 `[['008ef044', '008ef053']]`
  - `FALL_THROUGH` [`008ef050`](#insn-008ef050) → [`008ef054`](#insn-008ef054)
- ブロック [`008ef054`](#insn-008ef054) 範囲 `[['008ef054', '008ef05f']]`

## 命令位置別の参照

- [`008eefcc`](#insn-008eefcc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eefd0`](#insn-008eefd0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eefe0`](#insn-008eefe0) → [`008eeff8`](#insn-008eeff8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eefe4`](#insn-008eefe4) → [`008ef054`](#insn-008ef054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eefec`](#insn-008eefec) → [`008ef008`](#insn-008ef008) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eeff4`](#insn-008eeff4) → [`008ef018`](#insn-008ef018) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008eeffc`](#insn-008eeffc) → [`008ef030`](#insn-008ef030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef004`](#insn-008ef004) → [`008ef040`](#insn-008ef040) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef008`](#insn-008ef008) → `00ca9660`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`008ef014`](#insn-008ef014) → [`008ef054`](#insn-008ef054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef020`](#insn-008ef020) → [`008ef060`](../008ef/008ef060.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ef060` · 推定シンボル `None` · 推定型 `None`
- [`008ef028`](#insn-008ef028) → `00ca9660`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`008ef02c`](#insn-008ef02c) → [`008ef054`](#insn-008ef054) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef030`](#insn-008ef030) → `00ca9664`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`008ef03c`](#insn-008ef03c) → [`008ef054`](#insn-008ef054) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef048`](#insn-008ef048) → [`008ef4cc`](../008ef/008ef4cc.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `008ef4cc` · 推定シンボル `None` · 推定型 `None`
- [`008ef050`](#insn-008ef050) → `00ca9664`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined4`
- [`008ef054`](#insn-008ef054) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`008ef058`](#insn-008ef058) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`008eefcc`](#insn-008eefcc)

~~~json
{
  "source": "008eefcc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eefd0`](#insn-008eefd0)

~~~json
{
  "source": "008eefd0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eefe0`](#insn-008eefe0)

~~~json
{
  "source": "008eefe0",
  "target": "008eeff8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eefe4`](#insn-008eefe4)

~~~json
{
  "source": "008eefe4",
  "target": "008ef054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eefec`](#insn-008eefec)

~~~json
{
  "source": "008eefec",
  "target": "008ef008",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eeff4`](#insn-008eeff4)

~~~json
{
  "source": "008eeff4",
  "target": "008ef018",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008eeffc`](#insn-008eeffc)

~~~json
{
  "source": "008eeffc",
  "target": "008ef030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef004`](#insn-008ef004)

~~~json
{
  "source": "008ef004",
  "target": "008ef040",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef008`](#insn-008ef008)

~~~json
{
  "source": "008ef008",
  "target": "00ca9660",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9660",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ef014`](#insn-008ef014)

~~~json
{
  "source": "008ef014",
  "target": "008ef054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef020`](#insn-008ef020)

~~~json
{
  "source": "008ef020",
  "target": "008ef060",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ef028`](#insn-008ef028)

~~~json
{
  "source": "008ef028",
  "target": "00ca9660",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9660",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ef02c`](#insn-008ef02c)

~~~json
{
  "source": "008ef02c",
  "target": "008ef054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef030`](#insn-008ef030)

~~~json
{
  "source": "008ef030",
  "target": "00ca9664",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9664",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ef03c`](#insn-008ef03c)

~~~json
{
  "source": "008ef03c",
  "target": "008ef054",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef048`](#insn-008ef048)

~~~json
{
  "source": "008ef048",
  "target": "008ef4cc",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`008ef050`](#insn-008ef050)

~~~json
{
  "source": "008ef050",
  "target": "00ca9664",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00ca9664",
  "offset": 0,
  "size": 4,
  "datatype": "undefined4",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`008ef054`](#insn-008ef054)

~~~json
{
  "source": "008ef054",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`008ef058`](#insn-008ef058)

~~~json
{
  "source": "008ef058",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

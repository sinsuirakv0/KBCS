# 00aff0bc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 要確認
  - [v16.0.4 → v16.1.0 候補と検査根拠](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/review-0136.md#review-dd6efc85639976aa77ec1ad72506c434)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00aff0bc",
  "name": "FUN_00aff0bc",
  "size": 112,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "3ae42e7c332e69153017902118bda138f000daeb1612cffcdae49c21c0b19fd4",
  "source_text_sha256": "3ae42e7c332e69153017902118bda138f000daeb1612cffcdae49c21c0b19fd4",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00aff0bc",
        "00aff12b"
      ]
    ],
    "bytes_sha256": "96429acc09f7cb9c1d8facae3a3163a4a0e03689e10889c79db7980eb52e9666",
    "instruction_count": 28,
    "instruction_bytes": 112,
    "body_bytes": 112,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00710fe8](../00710/00710fe8.md)
- [00712870](../00712/00712870.md)
- [00713fec](../00713/00713fec.md)

## 呼び出し先

- [005e9a38](../005e9/005e9a38.md)
- [00854db4](../00854/00854db4.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 676 bytes

~~~c

bool FUN_00aff0bc(int param_1,int param_2)

{
  bool bVar1;
  long lVar2;
  ulong uVar3;
  
  lVar2 = FUN_00854db4();
                    /* try { // try from 00aff0e4 to 00bff0fb has its CatchHandler @ 00aff7f4 */
  uVar3 = FUN_005e9a38(lVar2 + (long)param_1 * 0x1f0 + 0x2770);
  if ((uVar3 & 1) == 0) {
    bVar1 = false;
  }
  else {
    lVar2 = FUN_00854db4();
                    /* try { // try from 00aff0fc to 00bff11f has its CatchHandler @ 00aff048 */
    bVar1 = *(int *)(lVar2 + (long)param_1 * 0xcc00 + (long)param_2 * 0x400 + 0x8c320) != 0;
  }
                    /* try { // try from 00aff120 to 00bff137 has its CatchHandler @ 00aff7f0 */
  return bVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00aff0bc"></a> `00aff0bc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00aff0c0"></a> `00aff0c0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff0c4"></a> `00aff0c4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00aff0c8"></a> `00aff0c8` | `f3 03 01 2a` | mov w19,w1 | `FALL_THROUGH`
<a id="insn-00aff0cc"></a> `00aff0cc` | `f4 03 00 2a` | mov w20,w0 | `FALL_THROUGH`
<a id="insn-00aff0d0"></a> `00aff0d0` | `39 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff0d4"></a> `00aff0d4` | `08 3e 80 52` | mov w8,#0x1f0 | `FALL_THROUGH`
<a id="insn-00aff0d8"></a> `00aff0d8` | `09 ee 84 52` | mov w9,#0x2770 | `FALL_THROUGH`
<a id="insn-00aff0dc"></a> `00aff0dc` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff0e0"></a> `00aff0e0` | `00 01 09 8b` | add x0,x8,x9 | `FALL_THROUGH`
<a id="insn-00aff0e4"></a> `00aff0e4` | `55 aa eb 97` | bl 0x005e9a38 | `UNCONDITIONAL_CALL`
<a id="insn-00aff0e8"></a> `00aff0e8` | `60 00 00 37` | tbnz w0,#0x0,0x00aff0f4 | `CONDITIONAL_JUMP`
<a id="insn-00aff0ec"></a> `00aff0ec` | `e0 03 1f 2a` | mov w0,wzr | `FALL_THROUGH`
<a id="insn-00aff0f0"></a> `00aff0f0` | `0c 00 00 14` | b 0x00aff120 | `UNCONDITIONAL_JUMP`
<a id="insn-00aff0f4"></a> `00aff0f4` | `94 7e 40 93` | sxtw x20,w20 | `FALL_THROUGH`
<a id="insn-00aff0f8"></a> `00aff0f8` | `2f 57 f5 97` | bl 0x00854db4 | `UNCONDITIONAL_CALL`
<a id="insn-00aff0fc"></a> `00aff0fc` | `08 80 99 52` | mov w8,#0xcc00 | `FALL_THROUGH`
<a id="insn-00aff100"></a> `00aff100` | `69 7e 40 93` | sxtw x9,w19 | `FALL_THROUGH`
<a id="insn-00aff104"></a> `00aff104` | `88 02 28 9b` | smaddl x8,w20,w8,x0 | `FALL_THROUGH`
<a id="insn-00aff108"></a> `00aff108` | `08 29 09 8b` | add x8,x8,x9, LSL #0xa | `FALL_THROUGH`
<a id="insn-00aff10c"></a> `00aff10c` | `09 64 98 52` | mov w9,#0xc320 | `FALL_THROUGH`
<a id="insn-00aff110"></a> `00aff110` | `09 01 a0 72` | movk w9,#0x8, LSL #16 | `FALL_THROUGH`
<a id="insn-00aff114"></a> `00aff114` | `08 69 69 b8` | ldr w8,[x8, x9, LSL #0x0] | `FALL_THROUGH`
<a id="insn-00aff118"></a> `00aff118` | `1f 01 00 71` | cmp w8,#0x0 | `FALL_THROUGH`
<a id="insn-00aff11c"></a> `00aff11c` | `e0 07 9f 1a` | cset w0,ne | `FALL_THROUGH`
<a id="insn-00aff120"></a> `00aff120` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00aff124"></a> `00aff124` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00aff128"></a> `00aff128` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00aff0bc`](#insn-00aff0bc) 範囲 `[['00aff0bc', '00aff0e3']]`
  - `FALL_THROUGH` [`00aff0e0`](#insn-00aff0e0) → [`00aff0e4`](#insn-00aff0e4)
- ブロック [`00aff0e4`](#insn-00aff0e4) 範囲 `[['00aff0e4', '00aff0eb']]`
  - `CONDITIONAL_JUMP` [`00aff0e8`](#insn-00aff0e8) → [`00aff0f4`](#insn-00aff0f4)
  - `FALL_THROUGH` [`00aff0e8`](#insn-00aff0e8) → [`00aff0ec`](#insn-00aff0ec)
- ブロック [`00aff0ec`](#insn-00aff0ec) 範囲 `[['00aff0ec', '00aff0f3']]`
  - `UNCONDITIONAL_JUMP` [`00aff0f0`](#insn-00aff0f0) → [`00aff120`](#insn-00aff120)
- ブロック [`00aff0f4`](#insn-00aff0f4) 範囲 `[['00aff0f4', '00aff0fb']]`
  - `FALL_THROUGH` [`00aff0f8`](#insn-00aff0f8) → [`00aff0fc`](#insn-00aff0fc)
- ブロック [`00aff0fc`](#insn-00aff0fc) 範囲 `[['00aff0fc', '00aff11f']]`
  - `FALL_THROUGH` [`00aff11c`](#insn-00aff11c) → [`00aff120`](#insn-00aff120)
- ブロック [`00aff120`](#insn-00aff120) 範囲 `[['00aff120', '00aff12b']]`

## 命令位置別の参照

- [`00aff0bc`](#insn-00aff0bc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff0c0`](#insn-00aff0c0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff0d0`](#insn-00aff0d0) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff0e4`](#insn-00aff0e4) → [`005e9a38`](../005e9/005e9a38.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `005e9a38` · 推定シンボル `None` · 推定型 `None`
- [`00aff0e8`](#insn-00aff0e8) → [`00aff0f4`](#insn-00aff0f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff0f0`](#insn-00aff0f0) → [`00aff120`](#insn-00aff120) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff0f8`](#insn-00aff0f8) → [`00854db4`](../00854/00854db4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00854db4` · 推定シンボル `None` · 推定型 `None`
- [`00aff120`](#insn-00aff120) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00aff124`](#insn-00aff124) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00aff0bc`](#insn-00aff0bc)

~~~json
{
  "source": "00aff0bc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff0c0`](#insn-00aff0c0)

~~~json
{
  "source": "00aff0c0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff0d0`](#insn-00aff0d0)

~~~json
{
  "source": "00aff0d0",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff0e4`](#insn-00aff0e4)

~~~json
{
  "source": "00aff0e4",
  "target": "005e9a38",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff0e8`](#insn-00aff0e8)

~~~json
{
  "source": "00aff0e8",
  "target": "00aff0f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff0f0`](#insn-00aff0f0)

~~~json
{
  "source": "00aff0f0",
  "target": "00aff120",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff0f8`](#insn-00aff0f8)

~~~json
{
  "source": "00aff0f8",
  "target": "00854db4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00aff120`](#insn-00aff120)

~~~json
{
  "source": "00aff120",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00aff124`](#insn-00aff124)

~~~json
{
  "source": "00aff124",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~

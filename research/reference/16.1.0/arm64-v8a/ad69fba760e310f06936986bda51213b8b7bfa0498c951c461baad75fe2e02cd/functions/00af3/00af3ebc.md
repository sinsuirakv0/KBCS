# 00af3ebc

版: 16.1.0 / arm64-v8a / libnative-lib.so

SO SHA-256: `ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd`

解析リビジョン `d54b323c1fe3ccbb` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.4**
  - 採用 · [関数詳細 `00af0b90`](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0b90.md) · 移動量 `+0x332c`
  - [v16.0.4 → v16.1.0 当該関数比較](../../../../../../comparisons/arm64-v8a/6cfd95537e948eaa82cd0a0f/1-2/priority-0060.md#compare-a50015ab0ed098982f631687e47c45f4)
  - [v16.0.4の関数一覧](../../../../../16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00af3ebc",
  "name": "FUN_00af3ebc",
  "size": 52,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "39b6263ae87972efd680a536183d76f5e97acf3347c40ea4c44cd2acb4a244fb",
  "source_text_sha256": "39b6263ae87972efd680a536183d76f5e97acf3347c40ea4c44cd2acb4a244fb",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "344e53b1ec7af0bc",
  "structure_program_id": "344e53b1ec7af0bc",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00af3ebc",
        "00af3eef"
      ]
    ],
    "bytes_sha256": "2795376a8fe15916385709d5a78ebf5e07420d97040cec9fe14216063ab5f640",
    "instruction_count": 13,
    "instruction_bytes": 52,
    "body_bytes": 52,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5cae0](../00c5c/00c5cae0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 321 bytes

~~~c

void FUN_00af3ebc(long param_1)

{
  undefined8 *puVar1;
  undefined8 uVar2;
  
                    /* try { // try from 00af3ebc to 00bf3f2b has its CatchHandler @ 00af3d44 */
  puVar1 = (undefined8 *)_Znwm(0x10);
  uVar2 = *(undefined8 *)(param_1 + 8);
  *puVar1 = &PTR_FUN_00c930b8;
  puVar1[1] = uVar2;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00af3ebc"></a> `00af3ebc` | `fd 7b be a9` | stp x29,x30,[sp, #-0x20]! | `FALL_THROUGH`
<a id="insn-00af3ec0"></a> `00af3ec0` | `f3 0b 00 f9` | str x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af3ec4"></a> `00af3ec4` | `fd 03 00 91` | mov x29,sp | `FALL_THROUGH`
<a id="insn-00af3ec8"></a> `00af3ec8` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00af3ecc"></a> `00af3ecc` | `00 02 80 52` | mov w0,#0x10 | `FALL_THROUGH`
<a id="insn-00af3ed0"></a> `00af3ed0` | `04 a3 05 94` | bl 0x00c5cae0 | `UNCONDITIONAL_CALL`
<a id="insn-00af3ed4"></a> `00af3ed4` | `69 06 40 f9` | ldr x9,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00af3ed8"></a> `00af3ed8` | `08 0d 00 90` | adrp x8,0xc93000 | `FALL_THROUGH`
<a id="insn-00af3edc"></a> `00af3edc` | `08 e1 02 91` | add x8,x8,#0xb8 | `FALL_THROUGH`
<a id="insn-00af3ee0"></a> `00af3ee0` | `08 24 00 a9` | stp x8,x9,[x0] | `FALL_THROUGH`
<a id="insn-00af3ee4"></a> `00af3ee4` | `f3 0b 40 f9` | ldr x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00af3ee8"></a> `00af3ee8` | `fd 7b c2 a8` | ldp x29,x30,[sp], #0x20 | `FALL_THROUGH`
<a id="insn-00af3eec"></a> `00af3eec` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00af3ebc`](#insn-00af3ebc) 範囲 `[['00af3ebc', '00af3eef']]`

## 命令位置別の参照

- [`00af3ebc`](#insn-00af3ebc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3ec0`](#insn-00af3ec0) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3ed0`](#insn-00af3ed0) → [`00c5cae0`](../00c5c/00c5cae0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5cae0` · 推定シンボル `None` · 推定型 `None`
- [`00af3ee0`](#insn-00af3ee0) → `00c930b8`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined *`
- [`00af3ee4`](#insn-00af3ee4) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00af3ee8`](#insn-00af3ee8) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00af3ebc`](#insn-00af3ebc)

~~~json
{
  "source": "00af3ebc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3ec0`](#insn-00af3ec0)

~~~json
{
  "source": "00af3ec0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3ed0`](#insn-00af3ed0)

~~~json
{
  "source": "00af3ed0",
  "target": "00c5cae0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00af3ee0`](#insn-00af3ee0)

~~~json
{
  "source": "00af3ee0",
  "target": "00c930b8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c930b8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined *",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00af3ee4`](#insn-00af3ee4)

~~~json
{
  "source": "00af3ee4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00af3ee8`](#insn-00af3ee8)

~~~json
{
  "source": "00af3ee8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
